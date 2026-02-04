type ProgressBarProps = {
  /** 0-based index of the current question */
  current: number;
  /** total number of questions */
  total: number;
};

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const pct =
    total > 0 ? Math.min(100, Math.round(((current + 1) / total) * 100)) : 0;

  return (
    <div className="w-full max-w-xl mx-auto mb-6">
      <div className="flex items-center justify-between text-sm text-slate-300 mb-1">
        <span>
          Question {Math.min(current + 1, total)} of {total}
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 rounded bg-slate-700 overflow-hidden">
        <div
          className="h-full bg-blue-500 transition-all"
          style={{ width: `${pct}%` }}
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          role="progressbar"
        />
      </div>
    </div>
  );
}
