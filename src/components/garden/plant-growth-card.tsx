import { LockKeyhole, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";

type PlantGrowthCardProps = {
  name: string;
  stage: string;
  progress: number;
};

export function PlantGrowthCard({ name, stage, progress }: PlantGrowthCardProps) {
  return (
    <Card className="plant-card">
      <div className="plant-card__scene" aria-hidden="true">
        <span className="plant-card__sun" />
        <span className="plant-card__stem" />
        <span className="plant-card__leaf plant-card__leaf--left" />
        <span className="plant-card__leaf plant-card__leaf--right" />
        <span className="plant-card__bloom">✦</span>
        <span className="plant-card__soil" />
      </div>
      <div className="plant-card__content">
        <div className="plant-card__heading">
          <div>
            <p className="eyebrow">Currently growing</p>
            <h2>{name}</h2>
          </div>
          <span className="stage-badge">
            <Sparkles aria-hidden="true" size={15} /> {stage}
          </span>
        </div>
        <ProgressBar
          value={progress}
          label={`${progress}% progress toward the next growth stage`}
          tone="green"
          showValue
        />
        <p className="plant-card__hint">Complete 3 more habits to unfurl a new leaf.</p>
      </div>
    </Card>
  );
}

export function LockedPlot({ name, requirement }: { name: string; requirement: string }) {
  return (
    <div className="locked-plot">
      <span className="locked-plot__icon">
        <LockKeyhole aria-hidden="true" size={20} />
      </span>
      <strong>{name}</strong>
      <span>{requirement}</span>
    </div>
  );
}
