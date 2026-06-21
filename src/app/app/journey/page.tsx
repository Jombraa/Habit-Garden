import { AppHeader } from "@/components/layout/app-header";
import { CompanionReaction } from "@/components/companion/companion-reaction";
import { LockedPlot, PlantGrowthCard } from "@/components/garden/plant-growth-card";

export default function JourneyPage() {
  return (
    <div className="page-stack">
      <AppHeader title="Your garden journey" subtitle="Keep growing" />
      <p className="page-lead">Every habit you tend adds a little life to this corner of your world.</p>
      <PlantGrowthCard name="Moonbell Fern" stage="Sprout stage" progress={68} />

      <section aria-labelledby="plots-title">
        <div className="section-row"><div><p className="eyebrow">Up ahead</p><h2 id="plots-title">Garden plots</h2></div><span className="subtle-label">1 of 4 open</span></div>
        <div className="plots-grid">
          <div className="open-plot" aria-label="Herb corner, unlocked">
            <span className="open-plot__plants" aria-hidden="true">♧ ♧ ♧</span>
            <strong>Herb corner</strong><span>Unlocked</span>
          </div>
          <LockedPlot name="Firefly pond" requirement="Unlock at level 9" />
          <LockedPlot name="Mushroom nook" requirement="Complete 100 habits" />
          <LockedPlot name="Stargazer bench" requirement="Reach a 21-day streak" />
        </div>
      </section>

      <CompanionReaction message="I found a very promising pebble. The pond might need it later." mood="happy" />
    </div>
  );
}
