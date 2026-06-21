import { Award, CheckCircle2, Flame, Trophy } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { StatCard } from "@/components/stats/stat-card";
import { Card } from "@/components/ui/card";
import { monthActivity, weekProgress } from "@/lib/mock-data";

export default function ProgressPage() {
  return (
    <div className="page-stack">
      <AppHeader title="Progress" subtitle="Look how far you’ve grown" />
      <p className="page-lead">Patterns, not perfection. Every marked day is something you chose to care for.</p>

      <section className="stat-grid" aria-label="Habit statistics">
        <StatCard icon={Flame} tone="coral" label="Current streak" value="12 days" detail="Personal best in sight" />
        <StatCard icon={Trophy} tone="yellow" label="Longest streak" value="18 days" detail="Six days to match it" />
        <StatCard icon={CheckCircle2} tone="green" label="Habits completed" value="146" detail="Across all time" />
        <StatCard icon={Award} tone="sky" label="Consistency" value="81%" detail="Over the last 30 days" />
      </section>

      <Card className="week-card">
        <div className="section-row"><div><p className="eyebrow">Last seven days</p><h2>This week</h2></div><strong>21 / 28</strong></div>
        <div className="week-chart" aria-label="Daily completions for the last seven days">
          {weekProgress.map(({ day, completed, total }) => {
            const percent = Math.round((completed / total) * 100);
            return (
              <div className="week-chart__day" key={day}>
                <div className="week-chart__bar" aria-hidden="true"><span style={{ height: `${percent}%` }} /></div>
                <strong>{day}</strong><span className="sr-only">{completed} of {total} habits completed</span>
              </div>
            );
          })}
        </div>
        <p className="chart-summary">You completed 21 of 28 planned habits this week, or 75%.</p>
      </Card>

      <Card className="calendar-card">
        <div className="section-row"><div><p className="eyebrow">June 2026</p><h2>Monthly rhythm</h2></div><span className="calendar-legend"><span /> More complete</span></div>
        <div className="calendar-weekdays" aria-hidden="true">{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}</div>
        <ol className="calendar-grid" aria-label="June habit completion calendar">
          {monthActivity.map((count, index) => (
            <li key={index} className={`calendar-day calendar-day--${count}`} aria-label={`June ${index + 1}: ${count} of 4 habits completed`}><span>{index + 1}</span></li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
