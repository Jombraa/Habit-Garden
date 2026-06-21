import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Habit Garden",
    short_name: "Habit Garden",
    description: "Grow your good days, one tiny habit at a time.",
    start_url: "/app/today",
    display: "standalone",
    background_color: "#FFF9F1",
    theme_color: "#4038A8",
    orientation: "portrait-primary",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon-maskable.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
