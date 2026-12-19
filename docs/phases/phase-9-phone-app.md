# Phase 9: Phone app

**Status:** idea, not planned in detail. Comes after the website is live.

**Goal:** bring the app to phones, using the bold phone mockup as the starting point.

## What this means for the rest of the app

- A native app can't use the website's pages directly, so it would need an API. `CLAUDE.md` currently limits
  Route Handlers to non-UI callers, so that rule would need your approval to change.
- The app must never receive sealed content, not even hidden, because anyone can inspect what it downloads.
- A phone's clock can be wrong or changed. Only the server decides when a post unlocks.

## Open questions

- An installable version of the website, or a native app? The first is far less work.
- iPhone, Android or both?
- Are phone notifications the main reason for the app?
