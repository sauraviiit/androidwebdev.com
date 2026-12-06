import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  appendChatMessage,
  getChatMessages,
  linkTelegramMessage,
} from "@/lib/chat/store";

const SendMessageSchema = z.object({
  sessionId: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9_-]{4,24}$/, "Invalid session ID"),
  message: z.string().trim().min(1).max(1500),
  pageUrl: z.string().trim().max(300).optional().default("/"),
  visitorName: z.string().trim().max(80).optional().default(""),
});

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_MESSAGES = 15;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = ipHits.get(ip);
  if (!existing || now > existing.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_MAX_MESSAGES) return false;
  existing.count += 1;
  return true;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("sessionId") || "";

  if (!/^[A-Za-z0-9_-]{4,24}$/.test(sessionId)) {
    return NextResponse.json(
      { ok: false, error: "Invalid sessionId" },
      { status: 400 }
    );
  }

  const messages = await getChatMessages(sessionId);
  const telegramConfigured = Boolean(
    process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_ADMIN_CHAT_ID
  );

  return NextResponse.json({
    ok: true,
    messages,
    telegramConfigured,
  });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages. Please wait a moment." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON" },
      { status: 400 }
    );
  }

  const parsed = SendMessageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  const { sessionId, message, pageUrl, visitorName } = parsed.data;
  const item = {
    id: crypto.randomUUID(),
    sender: "visitor" as const,
    text: message,
    createdAt: new Date().toISOString(),
  };

  const messages = await appendChatMessage(sessionId, item);

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
  let telegramDelivered = false;

  if (botToken && adminChatId) {
    const headerLine = visitorName
      ? `💬 Visitor [#${sessionId}] (${visitorName})`
      : `💬 Visitor [#${sessionId}]`;

    const tgText = [
      headerLine,
      `Page: ${pageUrl}`,
      ``,
      message,
      ``,
      `↩️ Swipe-reply to this message to reply directly to [#${sessionId}].`,
    ].join("\n");

    try {
      const tgRes = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: adminChatId,
            text: tgText,
          }),
        }
      );

      if (tgRes.ok) {
        const tgJson = (await tgRes.json()) as {
          ok?: boolean;
          result?: { message_id?: number };
        };
        if (tgJson.result?.message_id) {
          await linkTelegramMessage(tgJson.result.message_id, sessionId);
        }
        telegramDelivered = true;
      }
    } catch {
      telegramDelivered = false;
    }
  }

  return NextResponse.json(
    {
      ok: true,
      messages,
      telegramDelivered,
    },
    { status: 201 }
  );
}
