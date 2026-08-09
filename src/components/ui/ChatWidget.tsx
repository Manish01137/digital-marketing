"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";

type Step = "menu" | "services" | "work" | "form" | "done";

interface ChatMessage {
  id: string;
  from: "bot" | "user";
  text: string;
}

const uid = () => Math.random().toString(36).slice(2);

const GREETING = "Hey — I'm the Glowrithm Media assistant. What can I help you with?";

export default function ChatWidget() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [step, setStep] = useState<Step>("menu");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: uid(), from: "bot", text: GREETING },
  ]);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "error">("idle");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, step]);

  function pickReply(userText: string, botText: string, next: Step) {
    setMessages((m) => [
      ...m,
      { id: uid(), from: "user", text: userText },
      { id: uid(), from: "bot", text: botText },
    ]);
    setStep(next);
  }

  function goToMenu() {
    setStep("menu");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormStatus("sending");
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: fd.get("email"),
          phone: "",
          service_interested_in: "Chat widget",
          message: fd.get("message"),
        }),
      });
      if (!res.ok) throw new Error("submit failed");

      setFormStatus("idle");
      setMessages((m) => [
        ...m,
        { id: uid(), from: "user", text: name || "Sent my details" },
        { id: uid(), from: "bot", text: "Got it — thanks! Someone from the team will reach out soon." },
      ]);
      setStep("done");
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setHasOpenedOnce(true);
        }}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-redprimary text-white shadow-lg shadow-redprimary/30 transition-transform hover:scale-105"
      >
        {!hasOpenedOnce && (
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full bg-redprimary opacity-20"
          />
        )}
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            role="dialog"
            aria-label="Glowrithm Media chat assistant"
            className="fixed right-6 bottom-24 z-50 flex h-130 w-90 max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-bordercustom bg-bgsecondary shadow-2xl shadow-black/60"
          >
            <div className="flex items-center gap-3 border-b border-bordercustom bg-bgcard px-5 py-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-redprimary/15 font-heading font-bold text-redprimary">
                G
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-textprimary">
                  Glowrithm Media Assistant
                </p>
                <p className="flex items-center gap-1.5 text-xs text-textsecondary">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Usually replies
                  instantly
                </p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.from === "user"
                        ? "rounded-br-sm bg-redprimary text-white"
                        : "rounded-bl-sm bg-bgcard text-textprimary"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {step === "form" && (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-2 rounded-2xl rounded-bl-sm border border-bordercustom bg-bgcard p-4"
                >
                  <input
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full rounded-lg border border-bordercustom bg-bgprimary px-3 py-2 text-sm text-textprimary outline-none focus:border-redprimary"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Email"
                    className="w-full rounded-lg border border-bordercustom bg-bgprimary px-3 py-2 text-sm text-textprimary outline-none focus:border-redprimary"
                  />
                  <textarea
                    name="message"
                    required
                    rows={2}
                    placeholder="What do you need help with?"
                    className="w-full resize-none rounded-lg border border-bordercustom bg-bgprimary px-3 py-2 text-sm text-textprimary outline-none focus:border-redprimary"
                  />
                  <button
                    type="submit"
                    disabled={formStatus === "sending"}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-redprimary py-2 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send size={14} /> Send
                  </button>
                  {formStatus === "error" && (
                    <p className="text-xs text-redprimary">Something went wrong — try again.</p>
                  )}
                </form>
              )}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-bordercustom px-4 py-3">
              {step === "menu" && (
                <>
                  <QuickReplyButton
                    label="Our Services"
                    onClick={() =>
                      pickReply(
                        "Our Services",
                        "We work across two tracks: Creative & Content (social, video, design) and Growth & Technology (paid ads, SEO, web/app dev, automation). Which one's closer to what you need?",
                        "services"
                      )
                    }
                  />
                  <QuickReplyButton
                    label="See Our Work"
                    onClick={() =>
                      pickReply(
                        "See Our Work",
                        "Here's a look at what we've shipped for other brands.",
                        "work"
                      )
                    }
                  />
                  <QuickReplyButton
                    label="Get a Quote"
                    onClick={() =>
                      pickReply(
                        "Get a Quote",
                        "Happy to help — drop your details below and we'll get back to you shortly.",
                        "form"
                      )
                    }
                  />
                </>
              )}

              {step === "services" && (
                <>
                  <QuickReplyButton
                    label="Creative & Content"
                    onClick={() => router.push("/services/creative")}
                  />
                  <QuickReplyButton
                    label="Growth & Technology"
                    onClick={() => router.push("/services/growth-tech")}
                  />
                  <QuickReplyButton label="⟵ Back" onClick={goToMenu} />
                </>
              )}

              {step === "work" && (
                <>
                  <QuickReplyButton
                    label="View Portfolio"
                    onClick={() => router.push("/portfolio")}
                  />
                  <QuickReplyButton label="⟵ Back" onClick={goToMenu} />
                </>
              )}

              {step === "done" && <QuickReplyButton label="⟵ Back to menu" onClick={goToMenu} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function QuickReplyButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-bordercustom px-3 py-1.5 text-xs font-medium text-textprimary transition-colors hover:border-redprimary hover:text-redprimary"
    >
      {label}
    </button>
  );
}
