import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Bot, ChevronDown, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Message = { role: "assistant" | "user"; text: string };

const welcome: Message = {
  role: "assistant",
  text: "Hello! Welcome to Chapel of Transformation, FUOYE. I can help with service times, campus locations, events, resources, joining the fellowship, and contacting the church. What would you like to know?",
};

const quickQuestions = ["When are your services?", "Where are you located?", "How can I join?", "I need prayer"];

function includesAny(value: string, words: string[]) {
  return words.some((word) => value.includes(word));
}

async function answerQuestion(question: string): Promise<string> {
  const q = question.toLowerCase();

  if (includesAny(q, ["service", "meeting", "sunday", "wednesday", "friday", "time", "schedule", "when"])) {
    const { data } = await supabase.from("service_times").select("day,time,description").order("display_order");
    if (data?.length) {
      return "Here are the service times currently published by the Chapel:\n" +
        data.map((item) => `• ${item.day}: ${item.time}${item.description ? ` — ${item.description}` : ""}`).join("\n") +
        "\nPlease check the Events section for special programmes and changes.";
    }
    return "Our listed regular programme includes Sunday Service (8:00 AM–11:30 AM), Wednesday Bible Study (5:30 PM–6:30 PM), and Friday Prayer Meeting (5:30 PM–6:30 PM). Please confirm any changes through our official channels.";
  }

  if (includesAny(q, ["where", "location", "address", "oye", "ikole", "campus", "direction", "map"])) {
    const { data } = await supabase.from("branches").select("name,location,service_time").order("display_order");
    if (data?.length) {
      return "Here are the Chapel locations currently listed:\n" +
        data.map((item) => `• ${item.name}: ${item.location}${item.service_time ? ` (${item.service_time})` : ""}`).join("\n") +
        "\nOpen the Our Campuses section on this website for map links.";
    }
    return "Our main fellowship meets at Phase One, Main Auditorium, Federal University Oye-Ekiti. Please use the Our Campuses section for directions and other campus details.";
  }

  if (includesAny(q, ["join", "member", "membership", "new", "first time", "attend", "fellowship"])) {
    return "You are welcome! You can join us at any of our listed services. Visit the Join Our Services section for current service information, or use the official Linktree to connect with the Chapel: https://linktr.ee/cotfuoye.";
  }

  if (includesAny(q, ["event", "programme", "program", "conference", "retreat", "upcoming"])) {
    const today = new Date().toISOString();
    const { data } = await supabase.from("events").select("title,event_date,location,description").gte("event_date", today).order("event_date").limit(5);
    if (data?.length) {
      return "These are the upcoming events currently published:\n" +
        data.map((event) => `• ${event.title}${event.event_date ? ` — ${new Date(event.event_date).toLocaleString()}` : ""}${event.location ? ` at ${event.location}` : ""}${event.description ? `. ${event.description}` : ""}`).join("\n");
    }
    return "There are no upcoming events published at the moment. Please check the Upcoming Events section again or follow our official social channels for announcements.";
  }

  if (includesAny(q, ["resource", "material", "sermon", "message", "download", "bible study", "notes"])) {
    return "Visit Materials & Resources on this website. You can browse the Academic Materials and Spiritual Materials categories and open any available resource.";
  }

  if (includesAny(q, ["prayer", "pray", "counselling", "counsel", "help me", "support"])) {
    return "We would be glad to hear from you. Please use the Contact Us form and select your message details to share a prayer request or ask for support. For urgent pastoral care, contact a Chapel leader directly through the official church channels.";
  }

  if (includesAny(q, ["contact", "email", "phone", "social", "facebook", "instagram", "youtube"])) {
    return "You can reach the Chapel through the Contact Us section on this website. It includes the currently published email, social media links, and a message form. You can also visit https://linktr.ee/cotfuoye.";
  }

  if (includesAny(q, ["who are you", "about", "mission", "vision", "chapel"])) {
    return "Chapel of Transformation is an interdenominational Christian fellowship at the Federal University Oye-Ekiti, committed to the propagation of the Kingdom and perfecting holiness in the fear of God. Explore the About and Leadership sections to learn more.";
  }

  return "I’m the Chapel website assistant. I can answer common questions about service times, campus locations, joining the fellowship, upcoming events, resources, and contact information. For a question that needs a person or is not covered here, please use the Contact Us form so the Chapel team can help.";
}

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
    setInput("");
    setMessages((current) => [...current, { role: "user", text: question }]);
    setBusy(true);
    try {
      const response = await answerQuestion(question);
      setMessages((current) => [...current, { role: "assistant", text: response }]);
    } catch {
      setMessages((current) => [...current, { role: "assistant", text: "I couldn’t retrieve that information right now. Please try again or use the Contact Us section to reach the Chapel team." }]);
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
        <section className="fixed bottom-24 right-4 z-[100] flex h-[min(620px,calc(100dvh-8rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl sm:right-6" aria-label="Chapel website assistant">
          <header className="flex items-center justify-between bg-primary px-4 py-4 text-primary-foreground">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary-foreground/15 p-2"><Bot className="h-5 w-5" /></div>
              <div><p className="font-semibold">Chapel Assistant</p><p className="text-xs text-primary-foreground/75">Website information & guidance</p></div>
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
            {busy && <div className="w-fit rounded-2xl border bg-background px-4 py-3 text-sm text-muted-foreground">Checking Chapel information…</div>}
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
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask a question…" aria-label="Your question" className="h-11 min-w-0 flex-1 rounded-full border bg-muted/40 px-4 text-sm outline-none focus:border-primary" />
            <button type="submit" disabled={!input.trim() || busy} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40"><Send className="h-4 w-4" /></button>
          </form>
          <p className="px-3 pb-2 text-center text-[10px] text-muted-foreground">For pastoral or personal matters, please contact the Chapel team.</p>
        </section>
      )}

      <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close Chapel Assistant" : "Open Chapel Assistant"} aria-expanded={open} className="fixed bottom-5 right-4 z-[100] flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-primary-foreground shadow-xl transition-transform hover:scale-105 sm:bottom-6 sm:right-6">
        {open ? <ChevronDown className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="text-sm font-semibold">{open ? "Close" : "Ask Chapel"}</span>
        {!open && <Sparkles className="h-4 w-4" />}
      </button>
    </>
  );
}
