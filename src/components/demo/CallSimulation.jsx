import { useEffect, useRef, useState } from "react";
import { Phone, Play, Pause, RotateCcw, Check, CalendarCheck, FileText, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const SCRIPT = [
  {
    role: "ai",
    text: "Thank you for calling Northgate Dental, this is Ava. How can I help you today?",
    intent: "Incoming call",
    action: "Answering the call",
  },
  { role: "patient", text: "Hi — I'd like to book a cleaning sometime next week." },
  {
    role: "ai",
    text: "Happy to help with that. Are you a new or returning patient with us?",
    intent: "New patient booking",
    action: "Identifying the patient",
  },
  { role: "patient", text: "New. A friend recommended you." },
  {
    role: "ai",
    text: "Welcome. Could I get your full name and date of birth?",
    action: "Creating a patient record",
  },
  { role: "patient", text: "Jordan Ellis, March 4th 1991." },
  {
    role: "ai",
    text: "Thanks Jordan. Dr. Patel has Tuesday at 10:30am or Thursday at 2:15pm. Which suits you better?",
    intent: "Scheduling request",
    action: "Checking provider availability",
  },
  { role: "patient", text: "Thursday afternoon works." },
  {
    role: "ai",
    text: "You're booked for Thursday at 2:15pm. I'll text you a two-minute intake form to complete before you arrive.",
    action: "Appointment booked",
  },
  { role: "patient", text: "Perfect, thank you." },
  {
    role: "ai",
    text: "See you Thursday, Jordan. Have a good afternoon.",
    action: "Call summary sent to the front desk",
  },
];

function Waveform({ active }) {
  return (
    <div className="flex h-8 items-center gap-[3px]">
      {Array.from({ length: 26 }).map((_, i) => (
        <span
          key={i}
          className={cn("w-[2px] rounded-full bg-evergreen-300", active && "wave-bar")}
          style={{
            height: `${8 + ((i * 7) % 20)}px`,
            animationDelay: `${(i % 9) * 0.08}s`,
            opacity: active ? 1 : 0.35,
          }}
        />
      ))}
    </div>
  );
}

export default function CallSimulation({ title = "Live call demonstration" }) {
  const [step, setStep] = useState(1);
  const [playing, setPlaying] = useState(false);
  const scrollRef = useRef(null);
  const done = step >= SCRIPT.length;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setStep((s) => {
        if (s >= SCRIPT.length) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [step]);

  const visible = SCRIPT.slice(0, step);
  const intent = [...visible].reverse().find((m) => m.intent)?.intent ?? "Listening";
  const action = [...visible].reverse().find((m) => m.action)?.action ?? "Greeting the caller";
  const booked = visible.some((m) => m.action === "Appointment booked");

  return (
    <div className="overflow-hidden rounded-[26px] border border-evergreen-100 bg-white shadow-soft">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative bg-evergreen-950 p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-evergreen-100">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span className="text-[12px] font-medium">Incoming call</span>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-medium text-evergreen-100">
              <span className={cn("h-1.5 w-1.5 rounded-full", playing ? "bg-evergreen-300" : "bg-sand-200")} />
              {playing ? "Live" : done ? "Ended" : "Ringing"}
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-evergreen-100 font-display text-[15px] font-medium text-evergreen-900">
                JE
              </span>
              <div>
                <p className="text-[14px] font-medium text-white">Jordan Ellis</p>
                <p className="text-[11.5px] text-evergreen-300">(555) 014-2277 · New patient</p>
              </div>
            </div>
            <Waveform active={playing} />
          </div>

          <div
            ref={scrollRef}
            className="mt-5 h-[248px] space-y-3 overflow-y-auto pr-1 no-scrollbar"
          >
            {visible.map((m, i) => (
              <div key={i} className={cn("flex", m.role === "patient" ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-[86%] rounded-[14px] px-3.5 py-2.5 text-[12.5px] leading-relaxed",
                    m.role === "patient"
                      ? "rounded-br-[4px] bg-evergreen-100 text-evergreen-900"
                      : "rounded-bl-[4px] bg-white/10 text-evergreen-50"
                  )}
                >
                  {m.role === "ai" ? (
                    <p className="mb-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-evergreen-300">
                      Ava · AI receptionist
                    </p>
                  ) : null}
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <p className="text-[11px] text-evergreen-300">
              {done ? "Call ended · 2m 14s" : playing ? "In progress · 00:4" + step : "Ready when you are"}
            </p>
            <div className="flex items-center gap-2">
              {done ? (
                <button
                  type="button"
                  onClick={() => { setStep(1); setPlaying(true); }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12px] font-medium text-evergreen-950 transition hover:bg-evergreen-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Replay
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12px] font-medium text-evergreen-950 transition hover:bg-evergreen-50"
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {playing ? "Pause" : step === 1 ? "Start call" : "Resume"}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <p className="eyebrow">AI workspace</p>
            <span className="text-[10.5px] text-evergreen-400">Scripted demo</span>
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-[14px] border border-evergreen-100 bg-evergreen-50/60 px-4 py-3">
              <p className="text-[10px] uppercase tracking-[0.16em] text-evergreen-500">Detected intent</p>
              <p className="mt-1 text-[13.5px] font-medium text-evergreen-950">{intent}</p>
            </div>

            <div className="rounded-[14px] border border-evergreen-100 px-4 py-3">
              <p className="text-[10px] uppercase tracking-[0.16em] text-evergreen-500">Current action</p>
              <p className="mt-1 flex items-center gap-2 text-[13.5px] font-medium text-evergreen-950">
                {done ? (
                  <Check className="h-3.5 w-3.5 text-evergreen-600" />
                ) : (
                  <Loader2 className={cn("h-3.5 w-3.5 text-evergreen-500", playing && "animate-spin")} />
                )}
                {action}
              </p>
            </div>

            <div
              className={cn(
                "rounded-[14px] border px-4 py-3 transition",
                booked ? "border-evergreen-200 bg-evergreen-50/60" : "border-dashed border-evergreen-100 opacity-60"
              )}
            >
              <p className="text-[10px] uppercase tracking-[0.16em] text-evergreen-500">Appointment</p>
              <p className="mt-1 flex items-center gap-2 text-[13.5px] font-medium text-evergreen-950">
                <CalendarCheck className="h-3.5 w-3.5 text-evergreen-600" />
                {booked ? "Thursday · 2:15 PM · Dr. Patel" : "Waiting for availability"}
              </p>
            </div>

            <div
              className={cn(
                "flex items-center justify-between rounded-[14px] border px-4 py-3 transition",
                booked ? "border-evergreen-100" : "border-dashed border-evergreen-100 opacity-60"
              )}
            >
              <span className="flex items-center gap-2 text-[12.5px] text-evergreen-800">
                <FileText className="h-3.5 w-3.5 text-evergreen-500" />
                Intake form
              </span>
              <span className="text-[11.5px] font-medium text-evergreen-600">{booked ? "Sent by SMS" : "Pending"}</span>
            </div>
          </div>

          <div className="mt-5 rounded-[14px] bg-evergreen-950 px-4 py-3">
            <p className="text-[10px] uppercase tracking-[0.16em] text-evergreen-400">Call summary</p>
            <p className="mt-1 text-[12px] leading-relaxed text-evergreen-100">
              {done
                ? "New patient booked for hygiene with Dr. Patel. Intake link delivered. Front desk notified."
                : "The summary is written automatically when the call ends."}
            </p>
          </div>

          <p className="mt-4 text-[10.5px] leading-relaxed text-evergreen-400">
            Demonstration only. Cedarline is not placing real calls and does not use live voice AI in this preview.
          </p>
        </div>
      </div>
    </div>
  );
}