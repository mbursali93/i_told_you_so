# Phase 5: Website

**Status:** needs phase 4. The desktop layout can be designed earlier.

**Goal:** a responsive website with the bold look you picked, usable from phone width to desktop.

## Pages

- **Home:** posts from the people you follow, sealed ones with a countdown
- **Profile:** photo, name, username, bio, join date, counts, Follow or Edit profile, and All / Sealed /
  Unlocked tabs
- **Write a post:** title, optional description, content and unlock time
- **Single post:** the page a link opens
- **Sign-in and username**

## Work

- Desktop and tablet layout. The approved mockup only shows phone width.
- Theme colors and the Rubik font from `docs/design/themes.md`
- A fix for the dark nav bar, which disappears against the Night neon background
- Sealed card, unlocked card, countdown and the "Told you so" stamp
- Correcting a new post in its first minutes, and deleting one when allowed

## Rules to keep

- The form says clearly what can't be undone, and that the title and description are visible right away
- The countdown is display only. At zero the page asks the server again.
- Dates show in the viewer's timezone
- Everything works by keyboard, and animations respect the reduced-motion setting

## Open questions

- What order is the home feed in: newest first, or unlocking soonest?
- Does a post return to the top of the feed when it unlocks?

## Done when

Every page works at phone, tablet and desktop width in all themes, and no sealed content appears in the
page source.

## Not in this phase

Hype, save, Discover, notifications or sending posts.
