export type HabitIconName = "droplets" | "book" | "footprints" | "moon";

export type Habit = {
  id: string;
  name: string;
  target: string;
  streak: number;
  icon: HabitIconName;
  color: "green" | "yellow" | "coral" | "sky";
  completed: boolean;
};
