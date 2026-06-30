interface Props {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const pct = total > 0 ? ((current - 1) / total) * 100 : 0;
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#1A1A1A]">
      <div
        className="h-full bg-accent transition-all duration-500 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
