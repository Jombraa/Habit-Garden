type LogoMarkProps = {
  size?: "small" | "large";
};

export function LogoMark({ size = "small" }: LogoMarkProps) {
  return (
    <span className={`logo-mark logo-mark--${size}`} aria-hidden="true">
      <span className="logo-mark__leaf logo-mark__leaf--left" />
      <span className="logo-mark__leaf logo-mark__leaf--right" />
      <span className="logo-mark__seed" />
    </span>
  );
}
