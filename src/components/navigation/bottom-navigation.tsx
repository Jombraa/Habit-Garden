"use client";

import { BarChart3, Map, Sprout, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { label: "Today", href: "/app/today", icon: Sprout },
  { label: "Journey", href: "/app/journey", icon: Map },
  { label: "Progress", href: "/app/progress", icon: BarChart3 },
  { label: "Profile", href: "/app/profile", icon: UserRound },
] as const;

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="app-navigation" aria-label="Main navigation">
      <div className="app-navigation__brand">
        <span className="app-navigation__brand-mark" aria-hidden="true">HG</span>
        <span>Habit Garden</span>
      </div>
      <div className="app-navigation__items">
        {items.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`nav-item ${active ? "nav-item--active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <Icon aria-hidden="true" size={22} strokeWidth={2.4} />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
