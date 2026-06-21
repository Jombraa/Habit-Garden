"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { CompanionReaction } from "@/components/companion/companion-reaction";
import { HabitCard } from "@/components/habits/habit-card";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { initialHabits } from "@/lib/mock-data";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function subscribeToLocalTime() {
  return () => undefined;
}

function useLocalGreeting() {
  return useSyncExternalStore(subscribeToLocalTime, getGreeting, () => "Hello");
}

export function TodayScreen() {
  const [habits, setHabits] = useState(initialHabits);
  const [lastAction, setLastAction] = useState<"complete" | "undo" | null>(null);
  const greeting = useLocalGreeting();
  const completedCount = habits.filter((habit) => habit.completed).length;
  const allComplete = completedCount === habits.length;
  const message = useMemo(() => {
    if (allComplete) return "A full day of care! Let’s sit among the leaves for a moment.";
    if (lastAction === "complete") return "That counted. Tiny wins make excellent compost.";
    if (lastAction === "undo") return "No worries. Adjusting the plan is part of tending it.";
    return "A little progress is still progress. Pick the easiest one first?";
  }, [allComplete, lastAction]);

  function toggleHabit(id: string) {
    setHabits((current) =>
      current.map((habit) => {
        if (habit.id !== id) return habit;
        setLastAction(habit.completed ? "undo" : "complete");
        return { ...habit, completed: !habit.completed };
      }),
    );
  }

  return (
    <div className="page-stack">
      <AppHeader />
      <section className="today-intro">
        <p className="eyebrow">Sunday, 21 June</p>
        <h1>{greeting}, Aroha <span aria-hidden="true">🌿</span></h1>
        <p>Your garden is waking up. What feels doable today?</p>
      </section>

      <Card tone="indigo" className="level-card">
        <div className="level-card__top">
          <div><span className="level-card__level">7</span><div><span>Current level</span><strong>Curious Cultivator</strong></div></div>
          <span>680 / 800 XP</span>
        </div>
        <ProgressBar value={680} max={800} label="Level 7 experience progress" tone="yellow" />
        <p>120 XP until your next garden plot</p>
      </Card>

      <section aria-labelledby="today-habits-title">
        <div className="section-row">
          <div><p className="eyebrow">Today’s tending</p><h2 id="today-habits-title">Your habits</h2></div>
          <strong aria-live="polite">{completedCount} of {habits.length} done</strong>
        </div>
        <ProgressBar value={completedCount} max={habits.length} label="Daily habit completion" tone="green" />
        <div className="habit-list">
          {habits.length > 0 ? habits.map((habit) => <HabitCard key={habit.id} habit={habit} onToggle={toggleHabit} />) : (
            <Card className="empty-state"><span aria-hidden="true">🌱</span><h3>Plenty of room to grow</h3><p>Add your first habit when you’re ready. One small thing is enough.</p></Card>
          )}
        </div>
      </section>

      <CompanionReaction message={message} mood={allComplete ? "proud" : lastAction === "complete" ? "happy" : "calm"} />
    </div>
  );
}
