"use client";

import { motion, AnimatePresence } from "framer-motion";
import StepShell from "./StepShell";

interface Props {
  mentioned: string;
  companyName: string;
  onUpdate: (field: string, value: string) => void;
  onNext: () => void;
}

export default function StepCompany({ mentioned, companyName, onUpdate, onNext }: Props) {
  const canProceed = mentioned === "yes" ? companyName.trim().length > 0 : !!mentioned;

  return (
    <StepShell
      step={6}
      total={7}
      title="Was a company name clearly mentioned?"
      hint=""
      canProceed={canProceed}
      onNext={onNext}
    >
      <div className="flex gap-2 flex-wrap mb-4">
        {["yes", "no"].map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => {
              onUpdate("company_yes", o);
              if (o === "no") onUpdate("company_name", "");
            }}
            className={`rounded-full px-5 py-2.5 text-sm cursor-pointer font-sans transition-all
              ${mentioned === o
                ? "bg-accent text-white border border-accent"
                : "bg-surface border border-border text-muted hover:text-[#CBD5E1] hover:border-[#475569]"
              }`}
          >
            {o === "yes" ? "Yes" : "No"}
          </button>
        ))}
      </div>
      <AnimatePresence>
        {mentioned === "yes" && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <input
              type="text"
              value={companyName}
              onChange={(e) => onUpdate("company_name", e.target.value)}
              placeholder="Enter company name *"
              className="w-full bg-surface border border-border rounded-xl px-4 py-[0.85rem] text-base text-white outline-none transition-colors focus:border-accent placeholder:text-muted-light"
              autoFocus
            />
          </motion.div>
        )}
      </AnimatePresence>
    </StepShell>
  );
}
