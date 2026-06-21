import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProgressBar } from "./progress-bar";

describe("ProgressBar", () => {
  it("exposes its accessible values", () => {
    render(<ProgressBar value={3} max={4} label="Daily habit completion" />);

    expect(screen.getByRole("progressbar", { name: "Daily habit completion" })).toHaveAttribute("aria-valuenow", "3");
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuemax", "4");
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "3 of 4");
  });
});
