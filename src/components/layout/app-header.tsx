import { Flame, Sparkles } from "lucide-react";

type AppHeaderProps = {
  title?: string;
  subtitle?: string;
};

export function AppHeader({ title, subtitle }: AppHeaderProps) {
  return (
    <header className="app-header">
      <div>
        {subtitle && <p className="eyebrow">{subtitle}</p>}
        {title && <h1>{title}</h1>}
      </div>
      <div className="app-header__rewards" aria-label="Your rewards">
        <span title="Current streak">
          <Flame aria-hidden="true" size={18} fill="currentColor" /> 12
        </span>
        <span title="Available seeds">
          <Sparkles aria-hidden="true" size={18} /> 240
        </span>
      </div>
    </header>
  );
}
