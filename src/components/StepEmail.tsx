"use client";

import { useState } from "react";
import { validateEmail } from "@/lib/validators";
import StepShell from "./StepShell";

interface Props {
  value: string;
  onUpdate: (field: string, value: string) => void;
  onNext: () => void;
}

export default function StepEmail({ value, onUpdate, onNext }: Props) {
  const [error, setError] = useState(false);
  const [touched, setTouched] = useState(false);
  const valid = touched && validateEmail(value);

  return (
    <StepShell
      step={1}
      total={7}
      title="What's your email?"
      hint="We'll send you updates when your report is verified."
      canProceed={valid}
      onNext={onNext}
    >
      <input
        type="email"
        value={value}
        onChange={(e) => {
          onUpdate("email", e.target.value);
          setTouched(true);
          setError(false);
        }}
        onBlur={() => {
          setTouched(true);
          if (value && !validateEmail(value)) setError(true);
        }}
        placeholder="you@gmail.com"
        autoComplete="email"
        spellCheck={false}
        className={`w-full bg-surface border ${error ? "border-red-500" : valid ? "border-green-500" : "border-border"} rounded-xl px-4 py-[0.85rem] text-base text-white outline-none transition-colors focus:border-accent placeholder:text-muted-light`}
      />
      {error && <p className="text-red-500 text-xs mt-1.5">Only @gmail.com emails are allowed.</p>}
    </StepShell>
  );
}
