interface Props {
  onHelp: () => void;
}

const messages = [
  "Internship + Skill Development Program",
  "Summer Training & Placement Drive 2026",
  "Training • Internship • Placement Assistance",
];

export default function LandingPage({ onHelp }: Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 text-center">
      <div className="w-14 h-14 mb-6 rounded-2xl flex items-center justify-center" style={{ background: "rgba(59,130,246,0.1)" }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(59,130,246,0.08)"/>
        </svg>
      </div>
      <h1 className="text-[clamp(1.75rem,5vw,2.75rem)] font-bold tracking-tight leading-tight mb-3">
        Seen a message like <span style={{ color: "#EF4444" }}>these</span>?
      </h1>
      <p className="text-muted max-w-lg mx-auto mb-10 text-base leading-relaxed">
        Internship scams are flooding student groups. Spot them, report them, and help keep your campus safe.
      </p>
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {messages.map((msg) => (
          <div
            key={msg}
            className="bg-surface border border-border rounded-xl px-5 py-3 text-sm font-semibold text-[#F1F5F9] whitespace-nowrap transition-colors hover:border-accent"
          >
            {msg}
          </div>
        ))}
      </div>
      <button
        onClick={onHelp}
        className="inline-flex items-center gap-2.5 bg-accent text-white border-none rounded-full px-8 py-3 text-base font-semibold cursor-pointer transition-all hover:bg-accent-hover hover:shadow-[0_0_0_3px_rgba(239,68,68,0.25)]"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
        Help
      </button>
    </div>
  );
}
