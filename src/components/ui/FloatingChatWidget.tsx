"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { MessageSquare, X } from "lucide-react";
import { useState } from "react";
import { LeadForm } from "@/components/ui/LeadForm";

export function FloatingChatWidget() {
  const [dismissedBubble, setDismissedBubble] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {!dismissedBubble ? (
          <div className="relative w-72 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl sm:w-80">
            <button
              type="button"
              aria-label="Dismiss welcome message"
              onClick={() => setDismissedBubble(true)}
              className="absolute right-2.5 top-2.5 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex items-start gap-3 text-left"
            >
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#146ef5] font-mono text-xs font-extrabold text-white">
                A
              </span>
              <div className="pr-3">
                <p className="text-xs leading-relaxed text-slate-700">
                  Hi there, Welcome to <strong>AndroidWebDev</strong>!
                  <br />
                  We&rsquo;re excited to turn your ideas into reality. What kind
                  of development project are you thinking about?
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#146ef5]">
                  Let&rsquo;s chat! &rarr;
                </p>
              </div>
            </button>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open project consultation chat"
          className="relative grid h-14 w-14 place-items-center rounded-full bg-[#146ef5] text-white shadow-xl shadow-blue-600/35 transition hover:scale-105 hover:bg-blue-600"
        >
          <MessageSquare className="h-6 w-6" />
          <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-black">
            1
          </span>
        </button>
      </div>

      <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
          <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-full max-w-lg overflow-y-auto border-l border-white/10 bg-[#080c14] p-6 shadow-2xl focus:outline-none sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
                  Strategy &amp; Architecture Desk
                </p>
                <Dialog.Title className="mt-1 text-2xl font-bold text-white">
                  Tell Us About Your Project
                </Dialog.Title>
                <Dialog.Description className="mt-1 text-xs text-slate-400">
                  Share your goals &amp; budget tier to unlock instant discovery
                  call booking.
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close chat drawer"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>
            <div className="mt-6">
              <LeadForm />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
