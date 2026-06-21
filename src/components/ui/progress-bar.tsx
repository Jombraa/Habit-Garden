type ProgressBarProps = {
  value: number;
  max?: number;
  label: string;
  tone?: "primary" | "green" | "yellow" | "coral";
  showValue?: boolean;
};

export function ProgressBar({
  value,
  max = 100,
  label,
  tone = "primary",
  showValue = false,
}: ProgressBarProps) {
  const safeValue = Math.min(Math.max(value, 0), max);
  const percentage = max > 0 ? Math.round((safeValue / max) * 100) : 0;

  return (
    <div className="progress-group">
      {showValue && (
        <div className="progress-meta">
          <span>{label}</span>
          <span>{percentage}%</span>
        </div>
      )}
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={safeValue}
        aria-valuetext={`${safeValue} of ${max}`}
      >
        <span
          className={`progress-fill progress-fill--${tone}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
