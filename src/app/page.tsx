import { ArrowRight, Check, Flower2, ShieldCheck, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/brand/logo-mark";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Flower2,
    title: "Small actions, visible growth",
    text: "Each check-in helps your pocket garden bloom—one gentle day at a time.",
    tone: "green",
  },
  {
    icon: Sparkles,
    title: "Motivation with a wink",
    text: "Earn XP, nurture curious plants, and let Pip celebrate the wins with you.",
    tone: "yellow",
  },
  {
    icon: ShieldCheck,
    title: "Kind to imperfect humans",
    text: "No shame spirals. Missed days are a chance to begin again, not a reason to quit.",
    tone: "coral",
  },
] as const;

export default function Home() {
  return (
    <main className="landing">
      <nav className="landing-nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Habit Garden home">
          <LogoMark />
          <span>Habit Garden</span>
        </a>
        <a className="landing-nav__login" href="/login">Sign in</a>
      </nav>

      <section className="hero" id="top">
        <div className="hero__copy">
          <span className="hero__kicker"><Sparkles aria-hidden="true" size={16} /> Grow your good days</span>
          <h1>Tiny habits.<br /><span>A garden of progress.</span></h1>
          <p>
            A playful, forgiving habit tracker that turns everyday effort into a cosy garden worth returning to.
          </p>
          <div className="hero__actions">
            <Button href="/app/today">Start growing <ArrowRight aria-hidden="true" size={19} /></Button>
            <Button href="#how-it-works" variant="secondary">See how it works</Button>
          </div>
          <p className="hero__reassurance"><Check aria-hidden="true" size={16} /> Free to explore · No guilt required</p>
        </div>

        <div className="hero-art" role="img" aria-label="A cheerful seedling growing in a colourful pocket garden">
          <span className="hero-art__sun" />
          <span className="hero-art__cloud hero-art__cloud--one" />
          <span className="hero-art__cloud hero-art__cloud--two" />
          <div className="hero-art__card">
            <span className="hero-art__spark hero-art__spark--one">✦</span>
            <span className="hero-art__spark hero-art__spark--two">✦</span>
            <div className="hero-art__plant">
              <span className="hero-art__stem" />
              <span className="hero-art__leaf hero-art__leaf--one" />
              <span className="hero-art__leaf hero-art__leaf--two" />
              <span className="hero-art__leaf hero-art__leaf--three" />
              <span className="hero-art__pot"><span /></span>
            </div>
            <div className="hero-art__status">
              <span>Today’s growth</span><strong>3 of 4</strong>
              <span className="hero-art__progress"><span /></span>
            </div>
          </div>
          <span className="hero-art__ground" />
        </div>
      </section>

      <section className="features" id="how-it-works" aria-labelledby="features-title">
        <div className="section-heading">
          <p className="eyebrow">A softer way forward</p>
          <h2 id="features-title">Build momentum that feels like yours</h2>
          <p>Simple enough for today. Rewarding enough to come back tomorrow.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text, tone }) => (
            <article className="feature-card" key={title}>
              <span className={`feature-card__icon feature-card__icon--${tone}`}>
                <Icon aria-hidden="true" size={26} strokeWidth={2.3} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-cta">
        <LogoMark size="large" />
        <div><p className="eyebrow">Your first seed is waiting</p><h2>Ready to grow something good?</h2></div>
        <Button href="/app/today" variant="secondary">Open the garden <ArrowRight aria-hidden="true" size={19} /></Button>
      </section>

      <footer className="landing-footer">
        <a className="brand" href="#top"><LogoMark /> Habit Garden</a>
        <p>Made for real life, wobbly days and all.</p>
      </footer>
    </main>
  );
}
