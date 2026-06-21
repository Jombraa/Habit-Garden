import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

type StatCardProps = {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone: "green" | "yellow" | "coral" | "sky";
};

export function StatCard({ label, value, detail, icon: Icon, tone }: StatCardProps) {
  return (
    <Card className="stat-card">
      <span className={`stat-card__icon stat-card__icon--${tone}`}>
        <Icon aria-hidden="true" size={21} strokeWidth={2.5} />
      </span>
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
      <span className="stat-card__detail">{detail}</span>
    </Card>
  );
}
