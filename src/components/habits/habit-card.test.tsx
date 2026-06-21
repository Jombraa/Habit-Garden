import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { Habit } from "@/types/habit";
import { HabitCard } from "./habit-card";

const habit: Habit = {
  id: "read",
  name: "Read something nourishing",
  target: "15 minutes",
  streak: 4,
  icon: "book",
  color: "yellow",
  completed: false,
};

function InteractiveHabit() {
  const [current, setCurrent] = useState(habit);
  return <HabitCard habit={current} onToggle={() => setCurrent((value) => ({ ...value, completed: !value.completed }))} />;
}

describe("HabitCard", () => {
  it("supports completion and undo", async () => {
    const user = userEvent.setup();
    render(<InteractiveHabit />);

    await user.click(screen.getByRole("button", { name: "Complete Read something nourishing" }));
    expect(screen.getByRole("button", { name: "Undo Read something nourishing" })).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "Undo Read something nourishing" }));
    expect(screen.getByRole("button", { name: "Complete Read something nourishing" })).toHaveAttribute("aria-pressed", "false");
  });
});
