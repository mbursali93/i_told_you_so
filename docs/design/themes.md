# Themes

**Decided:** all three themes stay, Night neon is the favorite, and more themes may be added later.
The product starts as a responsive website. A phone app is later work.

**Still open:** is Night neon the default for everyone, and can users switch themes themselves?

## Theme colors

| Role                 | Night neon        | Sunny            | Bubblegum        |
| -------------------- | ----------------- | ---------------- | ---------------- |
| Page background      | `#17172B` navy    | `#FFD43A` yellow | `#FFD3E6` pink   |
| Text on the page     | `#FFFFFF` white   | `#17141F` ink    | `#17141F` ink    |
| Sealed card, color 1 | `#C9F24B` lime    | `#FF8463` coral  | `#62DFB4` mint   |
| Sealed card, color 2 | `#FF8FD0` pink    | `#8DB9FF` blue   | `#BBA5FF` lilac  |
| Sealed card, color 3 | `#70D0FF` sky     | `#FF9FD6` pink   | `#FFAA57` orange |

## Colors shared by every theme

| Role                                                        | Color     |
| ----------------------------------------------------------- | --------- |
| Ink: text on cards, countdown blocks, Hype button, nav bar  | `#17141F` |
| Unlocked card background                                    | `#FFFFFF` |
| "Told you so" stamp                                         | `#D3204A` |
| Inactive icons on the nav bar                               | `#A7A2B5` |

Countdown digits use the color of the card they sit on.

## Typography

Rubik, from Google Fonts.

| Use                                   | Weight |
| ------------------------------------- | ------ |
| Post titles, countdown digits, stamp  | 900    |
| Buttons and names on posts            | 800    |
| Unlocked content, handles             | 500    |
| Body text                             | 400    |

## Contrast

Calculated with the WCAG formula. Normal text needs at least 4.5:1.

| Pair                                 | Night neon | Sunny  | Bubblegum |
| ------------------------------------ | ---------- | ------ | --------- |
| Page text on page background         | 17.5:1     | 12.7:1 | 13.5:1    |
| Ink on sealed cards (lowest of three) | 8.7:1      | 7.5:1  | 8.5:1     |

The stamp on a white card is 5.1:1.

Ink is nearly invisible on the Night neon background (1.0:1). An ink element placed directly on that page,
such as a nav bar, needs a border or a different color.

## Adding a theme

A new theme supplies five colors: page background, page text and three sealed card colors. Ink must reach
at least 4.5:1 on every card color, and page text at least 4.5:1 on the page background.
