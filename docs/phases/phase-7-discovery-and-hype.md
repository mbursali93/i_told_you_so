# Phase 7: Discovery and hype

**Status:** idea, not planned in detail. Comes after phases 1 to 6.

**Goal:** let people find sealed posts from users they don't follow, build anticipation around them, and
come back when they unlock.

## Features

- **Save a post.** A user saves a post and gets a notification when it unlocks.
- **Hype a post.** Users hype a post, and the most hyped posts rise to the top.
- **Discover page.** Shows posts from users you don't follow, with the most hyped on top.

The public title and description that make people curious are part of the post itself, so they are built in
phases 2, 3 and 5.

## What this means for the rest of the app

- **Discover only shows posts from open profiles.** Followers-only posts never appear there.
- **Hypes and saves live in their own tables**, because changes to `posts` are rejected.
- **Notifications never include sealed content.** They are sent only once the post is unlocked according to
  the server's clock, and only to people who may still see it.
- **Something must run when a post unlocks.** Unlocking is only a time comparison, so nothing fires at that
  moment. Notifications need a scheduled job.
- **Posts can be deleted in their first 5 minutes**, so their hypes and saves must go with them.

## Open questions

- Can a user hype a post once, or more often? Can they take it back?
- Does hype fade over time? Without that, old posts could stay on top forever.
- Does Discover show only sealed posts, or unlocked ones too?
- Are notifications in-app, email, push, or a mix?
- Are hype counts public? Can the author see who saved the post?
- How do we handle fake accounts that inflate hype, and reports of abusive titles or descriptions?
