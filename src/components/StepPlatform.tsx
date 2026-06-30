"use client";

import { motion, AnimatePresence } from "framer-motion";
import StepShell from "./StepShell";

interface Props {
  value: string;
  platformOther: string;
  onUpdate: (field: string, value: string) => void;
  onNext: () => void;
}

const platforms = [
  { value: "whatsapp", label: "WhatsApp", icon: "M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" },
  { value: "telegram", label: "Telegram", icon: "M22 2l-7 20-4-9-9-4 20-7z" },
  { value: "email", label: "Email", icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" },
  { value: "linkedin", label: "LinkedIn", icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z M2 9h4v12H2z M4 4a2 2 0 100 4 2 2 0 000-4z" },
  { value: "instagram", label: "Instagram DM", icon: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z M17.5 6.5h.01M12 2h.01M3 7v10a4 4 0 004 4h10a4 4 0 004-4V7a4 4 0 00-4-4H7a4 4 0 00-4 4z" },
  { value: "other", label: "Other", icon: "M12 12h.01M19 12h.01M5 12h.01" },
];

export default function StepPlatform({ value, platformOther, onUpdate, onNext }: Props) {
  const canProceed = value ? (value === "other" ? platformOther.trim().length > 0 : true) : false;

  return (
    <StepShell
      step={3}
      total={7}
      title="Which platform did this come from?"
      hint="Select one platform."
      canProceed={canProceed}
      onNext={onNext}
    >
      <div className="grid grid-cols-3 gap-2.5">
        {platforms.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => {
              onUpdate("platform", p.value);
              if (p.value !== "other") onUpdate("platform_other", "");
            }}
            className={`flex flex-col items-center gap-1.5 rounded-xl px-3 py-3 text-sm cursor-pointer transition-all font-sans
              ${value === p.value
                ? "border-accent bg-[rgba(239,68,68,0.08)] text-white"
                : "border-border bg-surface text-[#94A3B8] hover:border-[#475569] hover:-translate-y-px"
              } border`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 opacity-60">
              <path d={p.icon} />
            </svg>
            {p.label}
          </button>
        ))}
      </div>
      <AnimatePresence>
        {value === "other" && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden mt-3"
          >
            <input
              type="text"
              value={platformOther}
              onChange={(e) => onUpdate("platform_other", e.target.value)}
              placeholder="Specify platform"
              className="w-full bg-surface border border-border rounded-xl px-4 py-[0.85rem] text-base text-white outline-none transition-colors focus:border-accent placeholder:text-muted-light"
              autoFocus
            />
          </motion.div>
        )}
      </AnimatePresence>
    </StepShell>
  );
}
