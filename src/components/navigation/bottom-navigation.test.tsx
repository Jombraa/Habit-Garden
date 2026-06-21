import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BottomNavigation } from "./bottom-navigation";

vi.mock("next/navigation", () => ({
  usePathname: () => "/app/today",
}));

describe("BottomNavigation", () => {
  it("links to every main app destination", () => {
    render(<BottomNavigation />);

    expect(screen.getByRole("link", { name: "Today" })).toHaveAttribute("href", "/app/today");
    expect(screen.getByRole("link", { name: "Journey" })).toHaveAttribute("href", "/app/journey");
    expect(screen.getByRole("link", { name: "Progress" })).toHaveAttribute("href", "/app/progress");
    expect(screen.getByRole("link", { name: "Profile" })).toHaveAttribute("href", "/app/profile");
    expect(screen.getByRole("link", { name: "Today" })).toHaveAttribute("aria-current", "page");
  });
});
