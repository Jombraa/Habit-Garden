# Design system

## Character

Habit Garden is warm, polished, playful, and slightly mischievous. Rounded geometry and dimensional shadows make actions tactile; restrained animation adds life without making the interface noisy. The product is appropriate for adults and younger users without becoming childish.

## Core tokens

| Role | Value | Use |
| --- | --- | --- |
| Primary | `#4038A8` | Navigation, key actions, identity |
| Primary bright | `#7267F0` | Progress and highlights |
| Growth | `#62C370` | Completion and plants |
| Reward | `#FFD166` | XP, levels, celebration |
| Coral | `#FF7B72` | Warm accents and companion energy |
| Sky | `#65C7F7` | Focus and secondary rewards |
| Cream | `#FFF9F1` | Page background |
| Lavender | `#F4F1FF` | Gentle surfaces |
| Text | `#202033` | Primary light-mode copy |
| Dark | `#17162C` | Dark-mode background |

Components consume semantic variables rather than raw values. Darker semantic variants are used when the bright reward colours would not provide enough contrast for text.

## Typography and spacing

Nunito Sans is loaded through `next/font` for readable rounded forms. Headings use heavy weights and tight tracking; body copy stays comfortably spaced. The spacing rhythm favours 12, 16, 20, 24, and 32px increments.

## Components

- Buttons are chunky, rounded, at least 50px tall, and use a short dimensional shadow.
- Cards use subtle borders, 18–28px radii, and layered low-contrast shadows.
- Progress bars always expose an accessible label, current value, minimum, and maximum.
- Mobile navigation keeps four destinations visible with safe-area padding.
- Pip is an original seed-like CSS character and not an adaptation of another mascot.

## Motion and access

Motion is limited to short completion pops, subtle transforms, and decorative floating sparkles. `prefers-reduced-motion` collapses animations and transitions. Focus rings are intentionally high visibility; interactive targets meet the 44px mobile minimum.
