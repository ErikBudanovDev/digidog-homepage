"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { colors, fonts } from "@/components/ui/brand";
import { SectionContainer } from "@/components/ui/section";
import { PrimaryButton, openBookingModal } from "@/components/ui/buttons";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { trackEvent } from "@/lib/analytics";

const QUESTIONS = [
  {
    id: "steps",
    q: "Can someone write the steps down on one page?",
    no: "If the answer is \"it depends\", keep a person in charge of the decision. Automate only the reading and the typing.",
  },
  {
    id: "source",
    q: "Is there one place the data can be trusted (ERP, CRM, a shared sheet)?",
    no: "Clean up the source first. An agent on top of scattered data spreads the mess faster.",
  },
  {
    id: "stable",
    q: "Has the process stayed the same for the last 12 months?",
    no: "Let the process settle first. Automating something that keeps changing is expensive to maintain.",
  },
  {
    id: "fallback",
    q: "If the automation stops, can a person take over the same day?",
    no: "Decide who gets the alert and how the work goes back to manual before you build.",
  },
] as const;

type Answer = "yes" | "no" | null;

const fmt = (n: number, cur: string) =>
  `${cur}${Math.round(n).toLocaleString("en-US")}`;

const Label = ({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) => (
  <label htmlFor={htmlFor} className="block text-[15px] mb-2" style={{ fontFamily: fonts.display, fontWeight: 600, color: colors.navy }}>
    {children}
  </label>
);

const inputCls = "w-full rounded-xl border px-4 py-3 text-[17px] bg-white focus:outline-none focus:ring-2 focus:ring-sky-300";

export default function AutomationCalculator() {
  const [hours, setHours] = useState(10);
  const [rate, setRate] = useState(35);
  const [cur, setCur] = useState("€");
  const [share, setShare] = useState(60);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [tracked, setTracked] = useState(false);

  const yearly = useMemo(() => Math.max(0, hours) * Math.max(0, rate) * 52, [hours, rate]);
  const saved = (yearly * share) / 100;
  const answered = QUESTIONS.filter((q) => answers[q.id]).length;
  const noCount = QUESTIONS.filter((q) => answers[q.id] === "no").length;

  const verdict =
    answered < QUESTIONS.length
      ? null
      : saved < 5000
        ? { tone: "warn", title: "Probably not worth building yet", text: "The possible saving is small. A better spreadsheet, a template or a locked form may be enough. Look again when the volume grows." }
        : noCount === 0
          ? { tone: "good", title: "A good candidate for automation", text: "The process is clear, stable and has a trusted data source. Start with one document type or one request type and keep a person on the final approval." }
          : noCount <= 2
            ? { tone: "warn", title: "Worth it, after some groundwork", text: "The saving is real, but first fix the points marked in the questions. Otherwise the automation will copy today's problems." }
            : { tone: "warn", title: "Fix the process first", text: "Most of the groundwork is missing. Automating now would be expensive to build and to keep running." };

  const answer = (id: string, a: Answer) => {
    setAnswers((s) => ({ ...s, [id]: a }));
    if (!tracked) {
      setTracked(true);
      trackEvent("calculator_used", { tool: "automation_roi" });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-32 md:pt-40 pb-14 md:pb-20" style={{ background: colors.gradientCosmic }}>
        <SectionContainer>
          <div className="max-w-[820px]">
            <p className="text-[13px] md:text-[14px] uppercase tracking-[2px] text-sky-300 mb-5" style={{ fontFamily: fonts.display, fontWeight: 700 }}>
              Free tool · 2 minutes
            </p>
            <h1 className="text-white text-[32px] md:text-[50px] leading-[1.12] mb-6" style={{ fontFamily: fonts.heading, fontWeight: 700 }}>
              Is this process worth automating?
            </h1>
            <p className="text-[17px] md:text-[19px] leading-[1.65]" style={{ fontFamily: fonts.body, color: colors.textSlateLighter }}>
              Put in the hours your team spends on one repetitive task and answer four questions. You get the yearly cost of the manual work and an honest view of whether automation makes sense, or whether a simpler fix is enough.
            </p>
          </div>
        </SectionContainer>
      </section>

      <section className="py-12 md:py-20">
        <SectionContainer>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Inputs */}
            <div className="space-y-8">
              <div>
                <h2 className="text-[22px] md:text-[26px] mb-5" style={{ fontFamily: fonts.heading, fontWeight: 700, color: colors.navy }}>
                  1. What the manual work costs
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="hours">Hours per week, whole team</Label>
                    <input id="hours" type="number" inputMode="decimal" min={0} className={inputCls} style={{ borderColor: colors.borderGray }}
                      value={hours} onChange={(e) => setHours(Number(e.target.value))} />
                  </div>
                  <div>
                    <Label htmlFor="rate">Cost per hour (salary + overhead)</Label>
                    <div className="flex gap-2">
                      <select aria-label="Currency" className={inputCls + " !w-[76px] px-2"} style={{ borderColor: colors.borderGray }} value={cur} onChange={(e) => setCur(e.target.value)}>
                        <option>€</option>
                        <option>$</option>
                        <option>£</option>
                      </select>
                      <input id="rate" type="number" inputMode="decimal" min={0} className={inputCls} style={{ borderColor: colors.borderGray }}
                        value={rate} onChange={(e) => setRate(Number(e.target.value))} />
                    </div>
                  </div>
                </div>
                <div className="mt-5">
                  <Label htmlFor="share">Share of that work an agent could take over: {share}%</Label>
                  <input id="share" type="range" min={10} max={90} step={10} value={share} onChange={(e) => setShare(Number(e.target.value))} className="w-full accent-sky-500" />
                  <p className="text-[14px] mt-1" style={{ fontFamily: fonts.body, color: colors.textSubtle }}>
                    Be conservative. A person still checks the result, and unusual cases stay manual.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-[22px] md:text-[26px] mb-5" style={{ fontFamily: fonts.heading, fontWeight: 700, color: colors.navy }}>
                  2. Is the process ready?
                </h2>
                <ol className="space-y-3 list-none p-0 m-0">
                  {QUESTIONS.map((q) => (
                    <li key={q.id} className="rounded-xl border p-4" style={{ borderColor: colors.borderGray }}>
                      <p className="text-[16px] mb-3" style={{ fontFamily: fonts.body, color: colors.textDark }}>{q.q}</p>
                      <div className="flex gap-2">
                        {(["yes", "no"] as const).map((a) => {
                          const on = answers[q.id] === a;
                          return (
                            <button key={a} type="button" onClick={() => answer(q.id, a)}
                              className="px-5 py-2 rounded-lg border text-[15px]"
                              style={{
                                fontFamily: fonts.display, fontWeight: 600,
                                borderColor: on ? colors.blue : colors.borderGray,
                                background: on ? colors.blue : "#fff",
                                color: on ? "#fff" : colors.navy,
                              }}
                              aria-pressed={on}>
                              {a === "yes" ? "Yes" : "No"}
                            </button>
                          );
                        })}
                      </div>
                      {answers[q.id] === "no" && (
                        <p className="mt-3 text-[14.5px] leading-[1.55]" style={{ fontFamily: fonts.body, color: colors.textSubtle }}>{q.no}</p>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Result */}
            <div className="lg:sticky lg:top-28 rounded-2xl p-6 md:p-8" style={{ background: colors.navyDeep }}>
              <p className="text-[13px] uppercase tracking-[0.14em] text-sky-300/80 mb-2" style={{ fontFamily: fonts.display, fontWeight: 700 }}>Manual work per year</p>
              <p className="text-white text-[40px] md:text-[48px] leading-none mb-1" style={{ fontFamily: fonts.heading, fontWeight: 700 }}>{fmt(yearly, cur)}</p>
              <p className="text-[14px] text-white/60 mb-6" style={{ fontFamily: fonts.body }}>
                {hours} h × {fmt(rate, cur)} × 52 weeks
              </p>
              <p className="text-[13px] uppercase tracking-[0.14em] text-sky-300/80 mb-2" style={{ fontFamily: fonts.display, fontWeight: 700 }}>An agent could save up to</p>
              <p className="text-[34px] md:text-[40px] leading-none mb-6 bg-clip-text text-transparent" style={{ fontFamily: fonts.heading, fontWeight: 700, backgroundImage: "linear-gradient(135deg, #34d399, #22d3ee)" }}>
                {fmt(saved, cur)} / year
              </p>

              {verdict ? (
                <div className="rounded-xl p-4 mb-6" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}>
                  <p className="flex items-center gap-2 text-white text-[18px] mb-2" style={{ fontFamily: fonts.heading, fontWeight: 700 }}>
                    {verdict.tone === "good" ? <CheckCircle2 size={20} className="text-emerald-300 shrink-0" /> : <AlertTriangle size={20} className="text-amber-300 shrink-0" />}
                    {verdict.title}
                  </p>
                  <p className="text-[15px] leading-[1.6] text-white/75" style={{ fontFamily: fonts.body }}>{verdict.text}</p>
                </div>
              ) : (
                <p className="text-[15px] leading-[1.6] text-white/60 mb-6" style={{ fontFamily: fonts.body }}>
                  Answer the four questions to see whether automation makes sense ({answered}/4).
                </p>
              )}

              <PrimaryButton onClick={() => { trackEvent("calculator_cta", { tool: "automation_roi" }); openBookingModal(); }} className="w-full">
                Check it with Erik in 30 minutes
              </PrimaryButton>
              <p className="mt-3 text-[13.5px] text-white/55 text-center" style={{ fontFamily: fonts.body }}>
                Free intro call · one real process · honest yes or no
              </p>
            </div>
          </div>
        </SectionContainer>
      </section>

      <section className="py-14 md:py-20" style={{ background: "#f4f7fd" }}>
        <SectionContainer>
          <div className="max-w-[820px]">
            <h2 className="text-[26px] md:text-[34px] mb-6" style={{ fontFamily: fonts.heading, fontWeight: 700, color: colors.navy }}>How to read the result</h2>
            <div className="space-y-4 text-[16px] leading-[1.7]" style={{ fontFamily: fonts.body, color: colors.textDark }}>
              <p>
                The yearly cost is simple arithmetic: hours per week × cost per hour × 52. It shows what the manual work costs today, not what an automation will save. The second number applies the share you chose and assumes a person still checks the result.
              </p>
              <p>
                The four questions matter more than the number. A large saving on a process that is unclear, keeps changing or has no trusted data source usually turns into an expensive project. In that case the first step is fixing the process, not buying software.
              </p>
              <p>
                When we build an agent, it does the reading, sorting and typing. Rules check every field against your data, and a person approves anything that goes to a customer or into your ERP.{" "}
                <a href="/blog/pdf-orders-into-erp-without-retyping" className="inline-flex items-center gap-1 underline" style={{ color: colors.blue }}>
                  See an example: PDF orders into the ERP <ArrowRight size={15} />
                </a>
              </p>
            </div>
          </div>
        </SectionContainer>
      </section>

      <Footer />
    </div>
  );
}
