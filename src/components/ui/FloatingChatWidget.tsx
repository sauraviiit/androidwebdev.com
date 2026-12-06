"use client";

import {
  ArrowLeft,
  ChevronDown,
  ExternalLink,
  Home,
  MessageSquare,
  Send,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ChatMessageItem } from "@/lib/chat/store";

const SESSION_STORAGE_KEY = "awd_chat_session_v1";

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "GUEST001";
  try {
    const existing = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (existing && /^[A-Za-z0-9_-]{4,24}$/.test(existing)) {
      return existing;
    }
    const fresh = crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
    window.localStorage.setItem(SESSION_STORAGE_KEY, fresh);
    return fresh;
  } catch {
    return "GUEST001";
  }
}

export function FloatingChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "messages">("home");
  const [unreadCount, setUnreadCount] = useState(1);
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [inputText, setInputText] = useState("");
  const [sending, setSending] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const sessionIdRef = useRef<string>("");
  const lastAgentCountRef = useRef<number>(0);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    sessionIdRef.current = getOrCreateSessionId();
  }, []);

  // Poll for live Telegram replies while the chat widget is open
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    async function fetchMessages() {
      const sid = sessionIdRef.current || getOrCreateSessionId();
      try {
        const res = await fetch(
          `/api/chat?sessionId=${encodeURIComponent(sid)}`,
          { cache: "no-store" }
        );
        if (!res.ok || cancelled) return;
        const json = (await res.json()) as {
          ok?: boolean;
          messages?: ChatMessageItem[];
        };
        if (!json.ok || !json.messages || cancelled) return;

        const agentCount = json.messages.filter(
          (m) => m.sender === "agent"
        ).length;
        if (agentCount > lastAgentCountRef.current && activeTab !== "messages") {
          setUnreadCount(agentCount - lastAgentCountRef.current);
        }
        lastAgentCountRef.current = agentCount;
        setMessages(json.messages);
      } catch {
        // Ignore transient network failures during polling
      }
    }

    void fetchMessages();
    const timer = window.setInterval(fetchMessages, 3500);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [isOpen, activeTab]);

  useEffect(() => {
    if (activeTab === "messages") {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, activeTab]);

  function openMessagesTab() {
    setActiveTab("messages");
    setUnreadCount(0);
  }

  async function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || sending) return;

    const sid = sessionIdRef.current || getOrCreateSessionId();
    setSending(true);
    setErrorText(null);
    setInputText("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: sid,
          message: trimmed,
          pageUrl: window.location.pathname,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        messages?: ChatMessageItem[];
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setErrorText(json.error || "Could not send message. Please retry.");
        setInputText(trimmed);
      } else if (json.messages) {
        setMessages(json.messages);
      }
    } catch {
      setErrorText("Network error. Please try again.");
      setInputText(trimmed);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="AndroidWebDev Live Chat"
          className="flex h-[540px] max-h-[calc(100vh-6rem)] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white text-slate-900 shadow-2xl"
        >
          {activeTab === "home" ? (
            <div className="flex flex-1 flex-col overflow-y-auto bg-gradient-to-b from-[#0669bf] via-[#1374cc] via-45% to-[#f4f7fb] to-70%">
              {/* Top Gradient Header */}
              <div className="px-6 pt-5 pb-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-full border-2 border-white/40 bg-slate-950 font-mono text-sm font-extrabold text-white shadow">
                    A
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close chat widget"
                    className="rounded-full p-1.5 text-white/85 transition hover:bg-white/15 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h2 className="mt-7 text-[1.75rem] font-extrabold leading-[1.18] tracking-tight text-white">
                  Welcome to
                  <br />
                  AndroidWebDev!
                  <br />
                  How can we Help you?
                </h2>
              </div>

              {/* Action Cards */}
              <div className="space-y-3 px-4 pb-6">
                <button
                  type="button"
                  onClick={openMessagesTab}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Send us a message
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      We typically reply in under a minute
                    </p>
                  </div>
                  <Send className="h-4 w-4 shrink-0 text-[#146ef5]" />
                </button>

                <Link
                  href="/cost-calculator"
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="text-sm font-semibold text-slate-900">
                    Calculate Your App / AI Cost!
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#146ef5]" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-1 flex-col overflow-hidden bg-[#f8fafc]">
              {/* Messages Header */}
              <div className="flex items-center justify-between bg-[#0b6bc2] px-4 py-3.5 text-white">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab("home")}
                    aria-label="Back to chat home"
                    className="rounded-lg p-1 text-white/85 hover:bg-white/15"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <div>
                    <p className="text-sm font-bold leading-tight">
                      AndroidWebDev Support
                    </p>
                    <p className="text-[11px] text-blue-100">
                      Direct Telegram Bridge &middot; Replies appear here
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat widget"
                  className="rounded-full p-1 text-white/85 hover:bg-white/15"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Message Thread */}
              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 shadow-sm">
                  Hi there! Send your project question below — it goes straight
                  to our lead engineer on Telegram, and your private reply will
                  appear right in this window.
                </div>

                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${
                      m.sender === "visitor" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                        m.sender === "visitor"
                          ? "rounded-tr-sm bg-[#146ef5] text-white"
                          : "rounded-tl-sm border border-slate-200 bg-white text-slate-800"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                <div ref={scrollEndRef} />
              </div>

              {/* Composer */}
              <form
                onSubmit={handleSend}
                className="border-t border-slate-200 bg-white p-3"
              >
                {errorText ? (
                  <p className="mb-1.5 text-[11px] font-medium text-rose-600">
                    {errorText}
                  </p>
                ) : null}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Write a message..."
                    maxLength={1500}
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#146ef5] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={sending || !inputText.trim()}
                    aria-label="Send message"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#146ef5] text-white transition hover:bg-blue-600 disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Bottom Tab Bar (Home / Messages) */}
          <div className="grid grid-cols-2 border-t border-slate-200 bg-white py-2">
            <button
              type="button"
              onClick={() => setActiveTab("home")}
              className={`flex flex-col items-center gap-1 py-1 text-xs font-semibold ${
                activeTab === "home" ? "text-[#0b6bc2]" : "text-slate-500"
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </button>

            <button
              type="button"
              onClick={openMessagesTab}
              className={`relative flex flex-col items-center gap-1 py-1 text-xs font-semibold ${
                activeTab === "messages" ? "text-[#0b6bc2]" : "text-slate-500"
              }`}
            >
              <div className="relative">
                <MessageSquare className="h-4 w-4" />
                {unreadCount > 0 ? (
                  <span className="absolute -right-2.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
                    {unreadCount}
                  </span>
                ) : null}
              </div>
              <span>Messages</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Minimize chat" : "Open live chat"}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#146ef5] text-white shadow-xl shadow-blue-600/35 transition hover:scale-105 hover:bg-blue-600"
      >
        {isOpen ? (
          <ChevronDown className="h-6 w-6" />
        ) : (
          <>
            <MessageSquare className="h-6 w-6" />
            {unreadCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-black">
                {unreadCount}
              </span>
            ) : null}
          </>
        )}
      </button>
    </div>
  );
}
