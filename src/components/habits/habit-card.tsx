"use client";

import { BookOpen, Check, Droplets, Footprints, Flame, Moon } from "lucide-react";
import type { Habit } from "@/types/habit";

const iconMap = {
  droplets: Droplets,
  book: BookOpen,
  footprints: Footprints,
  moon: Moon,
};

type HabitCardProps = {
  habit: Habit;
  onToggle: (id: string) => void;
};

export function HabitCard({ habit, onToggle }: HabitCardProps) {
  const Icon = iconMap[habit.icon];
  const actionLabel = habit.completed
    ? `Undo ${habit.name}`
    : `Complete ${habit.name}`;

  return (
    <article className={`habit-card ${habit.completed ? "habit-card--complete" : ""}`}>
      <span className={`habit-card__icon habit-card__icon--${habit.color}`}>
        <Icon aria-hidden="true" size={23} strokeWidth={2.5} />
      </span>
      <div className="habit-card__content">
        <h3>{habit.name}</h3>
        <div className="habit-card__meta">
          <span>{habit.target}</span>
          <span className="habit-card__streak">
            <Flame aria-hidden="true" size={15} fill="currentColor" />
            {habit.streak} days
          </span>
        </div>
      </div>
      <button
        type="button"
        className={`habit-check ${habit.completed ? "habit-check--complete" : ""}`}
        aria-label={actionLabel}
        aria-pressed={habit.completed}
        onClick={() => onToggle(habit.id)}
      >
        <Check aria-hidden="true" size={24} strokeWidth={3} />
      </button>
    </article>
  );
}
