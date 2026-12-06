import { NextRequest, NextResponse } from "next/server";
import {
  appendChatMessage,
  resolveSessionFromTelegramReply,
} from "@/lib/chat/store";

interface TelegramMessage {
  message_id?: number;
  text?: string;
  caption?: string;
  chat?: { id?: number | string };
  reply_to_message?: {
    message_id?: number;
    text?: string;
    caption?: string;
  };
}

interface TelegramUpdate {
  message?: TelegramMessage;
}

async function sendTelegramReply(
  botToken: string,
  chatId: string | number,
  text: string,
  replyToId?: number
) {
  await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      ...(replyToId ? { reply_to_message_id: replyToId } : {}),
    }),
  });
}

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (expectedSecret) {
    const headerSecret = request.headers.get("x-telegram-bot-api-secret-token");
    if (headerSecret !== expectedSecret) {
      return NextResponse.json({ ok: false }, { status: 401 });
    }
  }

  let update: TelegramUpdate;
  try {
    update = (await request.json()) as TelegramUpdate;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const msg = update.message;
  if (!msg?.chat?.id) {
    return NextResponse.json({ ok: true });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
  const senderChatId = String(msg.chat.id);
  const incomingText = (msg.text || msg.caption || "").trim();

  // Helper command so you can grab your Chat ID right inside Telegram
  if (incomingText === "/id" || incomingText === "/start") {
    if (botToken) {
      await sendTelegramReply(
        botToken,
        senderChatId,
        `Your Telegram Chat ID is: ${senderChatId}\n\nSet TELEGRAM_ADMIN_CHAT_ID=${senderChatId} in Cloudflare Workers Variables.`,
        msg.message_id
      );
    }
    return NextResponse.json({ ok: true });
  }

  // Only allow replies from the configured single Telegram admin account
  if (!adminChatId || senderChatId !== String(adminChatId)) {
    return NextResponse.json({ ok: true });
  }

  if (!incomingText) {
    return NextResponse.json({ ok: true });
  }

  const replyTo = msg.reply_to_message;
  const sessionId = await resolveSessionFromTelegramReply(
    replyTo?.message_id,
    replyTo?.text || replyTo?.caption
  );

  if (!sessionId) {
    if (botToken) {
      await sendTelegramReply(
        botToken,
        senderChatId,
        "Swipe-reply directly to a visitor message ([#SESSION]) so I know which website visitor should receive your reply.",
        msg.message_id
      );
    }
    return NextResponse.json({ ok: true });
  }

  await appendChatMessage(sessionId, {
    id: crypto.randomUUID(),
    sender: "agent",
    text: incomingText,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, routedTo: sessionId });
}
