"use client";

import { motion, AnimatePresence } from "framer-motion";
import StepShell from "./StepShell";

interface Props {
  values: string[];
  promiseOther: string;
  onUpdate: (field: string, value: string | string[]) => void;
  onNext: () => void;
  isLast?: boolean;
}

const promises = [
  { value: "internship_certificate", label: "Internship Certificate", icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
  { value: "stipend", label: "Stipend / Salary", icon: "M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" },
  { value: "live_project", label: "Live Project", icon: "M22 12h-4l-3 9L9 3l-3 9H2" },
  { value: "job_placement", label: "Job Placement", icon: "M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" },
  { value: "skill_training", label: "Skill Training", icon: "M12 6V2M8 18l4 4 4-4M8 2l4 4 4-4M2 12h20" },
  { value: "other_promise", label: "Other", icon: "M5 12h.01M12 12h.01M19 12h.01" },
];

export default function StepPromises({ values, promiseOther, onUpdate, onNext, isLast }: Props) {
  const toggle = (val: string) => {
    const next = values.includes(val)
      ? values.filter((v) => v !== val)
      : [...values, val];
    onUpdate("promises", next);
    if (val !== "other_promise") return;
    if (next.includes("other_promise")) return;
    onUpdate("promise_other", "");
  };

  return (
    <StepShell
      step={7}
      total={7}
      title="What was promised? Select all that apply."
      hint="Tap all that were mentioned in the message."
      canProceed={values.length > 0 && (values.includes("other_promise") ? promiseOther.trim().length > 0 : true)}
      onNext={onNext}
      isLast={isLast}
    >
      <div className="grid grid-cols-2 gap-2.5">
        {promises.map((p) => {
          const selected = values.includes(p.value);
          return (
            <button
              key={p.value}
              type="button"
              onClick={() => toggle(p.value)}
              className={`relative flex flex-col items-center gap-1 rounded-xl px-3 py-3 text-xs cursor-pointer transition-all font-sans
                ${selected
                  ? "border-accent bg-[rgba(239,68,68,0.08)] text-white"
                  : "border-border bg-surface text-[#94A3B8] hover:border-[#475569]"
                } border`}
            >
              <span className={`absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center transition-all ${selected ? "bg-accent" : "bg-border"}`}>
                {selected && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" className="w-2.5 h-2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 opacity-60">
                <path d={p.icon} />
              </svg>
              {p.label}
            </button>
          );
        })}
      </div>
      <AnimatePresence>
        {values.includes("other_promise") && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden mt-3"
          >
            <input
              type="text"
              value={promiseOther}
              onChange={(e) => onUpdate("promise_other", e.target.value)}
              placeholder="Specify what was promised"
              className="w-full bg-surface border border-border rounded-xl px-4 py-[0.85rem] text-base text-white outline-none transition-colors focus:border-accent placeholder:text-muted-light"
              autoFocus
            />
          </motion.div>
        )}
      </AnimatePresence>
    </StepShell>
  );
}
