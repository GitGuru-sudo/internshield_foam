"use client";

import { ReactNode } from "react";

interface Props {
  step: number;
  total: number;
  title: string;
  hint: string;
  canProceed: boolean;
  onNext: () => void;
  isLast?: boolean;
  children: ReactNode;
}

export default function StepShell({
  step,
  total,
  title,
  hint,
  canProceed,
  onNext,
  isLast,
  children,
}: Props) {
  return (
    <div className="max-w-[520px] mx-auto w-full">
      <div className="text-[0.7rem] text-muted uppercase tracking-wider font-semibold mb-2">
        Step {step} of {total}
      </div>
      <h2 className="text-[clamp(1.1rem,3vw,1.3rem)] font-semibold leading-snug mb-1">
        {title}
      </h2>
      {hint && <p className="text-muted text-sm mb-5">{hint}</p>}
      {!hint && <div className="mb-5" />}
      {children}
      <div className="flex justify-end mt-6">
        <button
          type="button"
          disabled={!canProceed}
          onClick={onNext}
          className={`rounded-full px-7 py-2.5 text-sm font-semibold font-sans cursor-pointer transition-all
            ${canProceed
              ? "bg-accent text-white hover:bg-accent-hover hover:shadow-[0_0_0_3px_rgba(239,68,68,0.25)]"
              : "bg-[#2A2A2A] text-[#525252] cursor-not-allowed"
            }`}
        >
          {isLast ? "Submit Report" : "Next"}
        </button>
      </div>
    </div>
  );
}
