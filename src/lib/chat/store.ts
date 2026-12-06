import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface ChatMessageItem {
  id: string;
  sender: "visitor" | "agent";
  text: string;
  createdAt: string;
}

interface KvNamespaceLike {
  get(key: string): Promise<string | null>;
  put(
    key: string,
    value: string,
    options?: { expirationTtl?: number }
  ): Promise<void>;
}

const TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const memoryKv = new Map<string, string>();

async function getKv(): Promise<KvNamespaceLike | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx.env as unknown as { CHAT_KV?: KvNamespaceLike };
    return env.CHAT_KV ?? null;
  } catch {
    return null;
  }
}

async function kvGet(key: string): Promise<string | null> {
  const kv = await getKv();
  if (kv) {
    return kv.get(key);
  }
  return memoryKv.get(key) ?? null;
}

async function kvPut(key: string, value: string): Promise<void> {
  const kv = await getKv();
  if (kv) {
    await kv.put(key, value, { expirationTtl: TTL_SECONDS });
    return;
  }
  memoryKv.set(key, value);
}

export async function getChatMessages(
  sessionId: string
): Promise<ChatMessageItem[]> {
  const raw = await kvGet(`chat:${sessionId}`);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as ChatMessageItem[];
  } catch {
    return [];
  }
}

export async function appendChatMessage(
  sessionId: string,
  item: ChatMessageItem
): Promise<ChatMessageItem[]> {
  const existing = await getChatMessages(sessionId);
  const updated = [...existing, item].slice(-50);
  await kvPut(`chat:${sessionId}`, JSON.stringify(updated));
  return updated;
}

export async function linkTelegramMessage(
  telegramMessageId: number,
  sessionId: string
): Promise<void> {
  await kvPut(`tg_msg:${telegramMessageId}`, sessionId);
}

export async function resolveSessionFromTelegramReply(
  replyToMessageId?: number,
  replyToText?: string
): Promise<string | null> {
  if (replyToMessageId) {
    const mapped = await kvGet(`tg_msg:${replyToMessageId}`);
    if (mapped) return mapped;
  }

  if (replyToText) {
    const match = /\[#([A-Za-z0-9_-]{4,24})\]/.exec(replyToText);
    if (match?.[1]) {
      return match[1];
    }
  }

  return null;
}
