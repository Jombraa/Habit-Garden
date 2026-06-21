import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TodayScreen } from "./today-screen";

describe("TodayScreen", () => {
  it("updates daily progress when a habit is completed", async () => {
    const user = userEvent.setup();
    render(<TodayScreen />);

    const progress = screen.getByRole("progressbar", { name: "Daily habit completion" });
    expect(progress).toHaveAttribute("aria-valuenow", "1");
    expect(screen.getByText("1 of 4 done")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Complete Read something nourishing" }));

    expect(progress).toHaveAttribute("aria-valuenow", "2");
    expect(screen.getByText("2 of 4 done")).toBeInTheDocument();
    expect(screen.getByText(/Tiny wins make excellent compost/i)).toBeInTheDocument();
  });
});
