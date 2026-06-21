import type { Habit } from "@/types/habit";

export const initialHabits: Habit[] = [
  {
    id: "water",
    name: "Drink a glass of water",
    target: "1 glass",
    streak: 8,
    icon: "droplets",
    color: "sky",
    completed: true,
  },
  {
    id: "read",
    name: "Read something nourishing",
    target: "15 minutes",
    streak: 4,
    icon: "book",
    color: "yellow",
    completed: false,
  },
  {
    id: "walk",
    name: "Take a little wander",
    target: "20 minutes",
    streak: 12,
    icon: "footprints",
    color: "green",
    completed: false,
  },
  {
    id: "wind-down",
    name: "Screen-free wind down",
    target: "30 minutes",
    streak: 2,
    icon: "moon",
    color: "coral",
    completed: false,
  },
];

export const weekProgress = [
  { day: "Mon", completed: 4, total: 4 },
  { day: "Tue", completed: 3, total: 4 },
  { day: "Wed", completed: 4, total: 4 },
  { day: "Thu", completed: 2, total: 4 },
  { day: "Fri", completed: 4, total: 4 },
  { day: "Sat", completed: 3, total: 4 },
  { day: "Sun", completed: 1, total: 4 },
] as const;

export const monthActivity = [
  0, 2, 3, 4, 3, 4, 1, 4, 4, 2, 4, 3, 0, 4, 3, 4, 4, 2, 3, 4, 4, 1, 2, 4,
  3, 4, 2, 0, 3, 1,
];
