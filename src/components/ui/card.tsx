import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  tone?: "white" | "lavender" | "indigo";
};

export function Card({ children, tone = "white", className = "", ...props }: CardProps) {
  return (
    <div className={`card card--${tone} ${className}`} {...props}>
      {children}
    </div>
  );
}
