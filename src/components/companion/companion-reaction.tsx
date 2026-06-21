type CompanionReactionProps = {
  message: string;
  mood?: "calm" | "happy" | "proud";
};

export function CompanionReaction({ message, mood = "calm" }: CompanionReactionProps) {
  return (
    <aside className={`companion companion--${mood}`} aria-live="polite">
      <div className="companion__character" aria-hidden="true">
        <span className="companion__sprout companion__sprout--left" />
        <span className="companion__sprout companion__sprout--right" />
        <span className="companion__eye companion__eye--left" />
        <span className="companion__eye companion__eye--right" />
        <span className="companion__smile" />
      </div>
      <div>
        <p className="eyebrow">Pip says</p>
        <p className="companion__message">{message}</p>
      </div>
    </aside>
  );
}
