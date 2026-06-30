"use client";

import { validateMessage } from "@/lib/validators";
import StepShell from "./StepShell";

interface Props {
  value: string;
  onUpdate: (field: string, value: string) => void;
  onNext: () => void;
}

export default function StepMessage({ value, onUpdate, onNext }: Props) {
  const len = value.length;
  const valid = validateMessage(value);

  return (
    <StepShell
      step={2}
      total={7}
      title="Paste the exact message you received"
      hint="Every detail helps our team verify faster."
      canProceed={valid}
      onNext={onNext}
    >
      <textarea
        value={value}
        onChange={(e) => onUpdate("message", e.target.value)}
        placeholder="Paste the full message here..."
        rows={6}
        spellCheck={false}
        className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-base text-white outline-none transition-colors focus:border-accent placeholder:text-muted-light resize-y min-h-[140px]"
      />
      <div className={`text-right text-xs mt-1.5 ${len >= 20 ? "text-green-500" : "text-muted"}`}>
        {len} / 20
      </div>
    </StepShell>
  );
}
