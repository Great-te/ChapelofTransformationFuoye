import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Bot, ChevronDown, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Message = { role: "assistant" | "user"; text: string };

const welcome: Message = {
  role: "assistant",
  text: "Hello! Welcome to Chapel of Transformation, FUOYE. I’m your AI website assistant. Ask me anything about the Chapel, its services, leaders, events, resources, locations, or information published on this website.",
};

const quickQuestions = ["What is the Chapel's mission?", "When are your services?", "How can I join?", "Who can I contact?"];

export default function ChapelAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, busy, open]);

  const send = async (value: string) => {
    const question = value.trim();
    if (!question || busy) return;
    const history = messages.slice(-10).map((message) => ({
      role: message.role,
      content: message.text,
    }));
    setInput("");
    setMessages((current) => [...current, { role: "user", text: question }]);
    setBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("chapel-chat", {
        body: { question, history },
      });
      if (error) throw error;
      if (!data?.answer || typeof data.answer !== "string") throw new Error("No assistant response");
      setMessages((current) => [...current, { role: "assistant", text: data.answer }]);
    } catch {
      setMessages((current) => [...current, {
        role: "assistant",
        text: "I’m having trouble connecting to the Chapel AI service right now. Please try again shortly, or use the Contact Us section to reach the Chapel team.",
      }]);
    } finally {
      setBusy(false);
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void send(input);
  };

  return (
    <>
      {open && (
        <section className="fixed bottom-24 right-4 z-[100] flex h-[min(620px,calc(100dvh-8rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl sm:right-6" aria-label="Chapel AI assistant">
          <header className="flex items-center justify-between bg-primary px-4 py-4 text-primary-foreground">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary-foreground/15 p-2"><Bot className="h-5 w-5" /></div>
              <div><p className="font-semibold">Chapel AI Assistant</p><p className="text-xs text-primary-foreground/75">Ask about anything on our website</p></div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="rounded-full p-2 hover:bg-primary-foreground/15"><X className="h-5 w-5" /></button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-muted/30 p-4" aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-3 text-sm leading-relaxed ${message.role === "user" ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm border bg-background text-foreground"}`}>
                  {message.text}
                </div>
              </div>
            ))}
            {busy && <div className="w-fit rounded-2xl border bg-background px-4 py-3 text-sm text-muted-foreground">Thinking and checking Chapel information…</div>}
            <div ref={endRef} />
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 border-t bg-background px-3 py-3">
              {quickQuestions.map((question) => (
                <button key={question} type="button" onClick={() => void send(question)} className="rounded-full border px-3 py-1.5 text-xs text-foreground transition-colors hover:border-primary hover:text-primary">{question}</button>
              ))}
            </div>
          )}

          <form onSubmit={submit} className="flex items-center gap-2 border-t bg-background p-3">
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask anything about the Chapel…" aria-label="Your question" className="h-11 min-w-0 flex-1 rounded-full border bg-muted/40 px-4 text-sm outline-none focus:border-primary" />
            <button type="submit" disabled={!input.trim() || busy} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40"><Send className="h-4 w-4" /></button>
          </form>
          <p className="px-3 pb-2 text-center text-[10px] text-muted-foreground">AI answers are based on published Chapel information. For pastoral care, contact the Chapel team.</p>
        </section>
      )}

      <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close Chapel Assistant" : "Open Chapel Assistant"} aria-expanded={open} className="fixed bottom-5 right-4 z-[100] flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-primary-foreground shadow-xl transition-transform hover:scale-105 sm:bottom-6 sm:right-6">
        {open ? <ChevronDown className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="text-sm font-semibold">{open ? "Close" : "Ask Chapel AI"}</span>
        {!open && <Sparkles className="h-4 w-4" />}
      </button>
    </>
  );
}
