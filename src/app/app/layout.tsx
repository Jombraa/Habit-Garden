import type { ReactNode } from "react";
import { BottomNavigation } from "@/components/navigation/bottom-navigation";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <BottomNavigation />
      <main className="app-main">{children}</main>
    </div>
  );
}
