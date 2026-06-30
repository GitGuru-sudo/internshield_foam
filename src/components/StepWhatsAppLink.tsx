"use client";

import StepShell from "./StepShell";

interface Props {
  value: string;
  onUpdate: (field: string, value: string) => void;
  onNext: () => void;
}

const options = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "not_sure", label: "Not Sure" },
];

export default function StepWhatsAppLink({ value, onUpdate, onNext }: Props) {
  return (
    <StepShell
      step={4}
      total={7}
      title="Was a WhatsApp/Telegram group link shared?"
      hint="Many scams use group links to lure students."
      canProceed={!!value}
      onNext={onNext}
    >
      <div className="flex gap-2 flex-wrap">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onUpdate("has_whatsapp_link", o.value)}
            className={`rounded-full px-5 py-2.5 text-sm cursor-pointer font-sans transition-all
              ${value === o.value
                ? "bg-accent text-white border border-accent"
                : "bg-surface border border-border text-muted hover:text-[#CBD5E1] hover:border-[#475569]"
              }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </StepShell>
  );
}
