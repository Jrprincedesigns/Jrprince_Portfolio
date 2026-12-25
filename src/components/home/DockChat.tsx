"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { contact } from "@/data/home";
import styles from "./DockChat.module.css";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export interface DockChatHandle {
  focus: () => void;
}

/**
 * The portfolio chat, living in the bottom dock. It grows out of the dock when
 * "Chat" is picked and folds back into it when any other dock link is picked,
 * or on Escape or the close button. The conversation is kept while it's
 * closed. Talks to POST /api/chat, which answers from this portfolio's data.
 */
const DockChat = forwardRef<
  DockChatHandle,
  { id: string; open: boolean; onClose: () => void }
>(function DockChat({ id, open, onClose }, ref) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Closed, the card can't be tabbed into or read out.
  useEffect(() => {
    panelRef.current?.toggleAttribute("inert", !open);
  }, [open]);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus({ preventScroll: true }),
  }));

  const started = messages.length > 0;

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  // Grow the box with what's typed, up to five lines.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 132)}px`;
  }, [input]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const next: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setMessages([]);
    setError(null);
    setInput("");
    inputRef.current?.focus();
  }

  return (
    <div
      id={id}
      ref={panelRef}
      className={styles.panel}
      data-open={open}
      role="dialog"
      aria-label="Chat with Lennox's portfolio"
      aria-hidden={!open}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onClose();
        }
      }}
    >
      <div className={styles.inner}>
        {started || loading || error ? (
          <div className={styles.messages} ref={scrollRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={styles.row} data-role={m.role}>
                {m.role === "assistant" && (
                  <span className={styles.spark} aria-hidden="true">
                    ✦
                  </span>
                )}
                <p className={styles.bubble} data-role={m.role}>
                  {m.content}
                </p>
              </div>
            ))}
            {loading && (
              <div className={styles.row} data-role="assistant">
                <span className={styles.spark} aria-hidden="true">
                  ✦
                </span>
                <p className={styles.bubble} data-role="assistant">
                  <span className={styles.typing} aria-label="Thinking">
                    <i />
                    <i />
                    <i />
                  </span>
                </p>
              </div>
            )}
            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}
          </div>
        ) : (
          <ul className={styles.suggestions} aria-label="Suggested questions">
            {contact.suggestions.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  className={styles.chip}
                  data-cta="Chat message"
                  onClick={() => send(s)}
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}

        <form
          className={styles.form}
          aria-label="Message Lennox's portfolio"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <textarea
            ref={inputRef}
            className={styles.input}
            value={input}
            rows={1}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder="What do you want to know about my work?"
            aria-label="Message"
            disabled={loading}
          />

          <div className={styles.toolbar}>
            <div className={styles.group}>
              <button
                type="button"
                className={styles.tool}
                onClick={reset}
                disabled={!started || loading}
                aria-label="New chat"
                title="New chat"
              >
                <svg
                  viewBox="0 0 20 20"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <path
                    d="M10 4v12M4 10h12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className={styles.tool}
                onClick={onClose}
                aria-label="Close chat"
                title="Close"
              >
                <svg
                  viewBox="0 0 20 20"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <path
                    d="M5.5 5.5l9 9M14.5 5.5l-9 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <button
              type="submit"
              className={styles.send}
              data-cta="Chat message"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <svg
                viewBox="0 0 20 20"
                width="16"
                height="16"
                aria-hidden="true"
              >
                <path
                  d="M10 15.5V4.5M5 9.5l5-5 5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

export default DockChat;
