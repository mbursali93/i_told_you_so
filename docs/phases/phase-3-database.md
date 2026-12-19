# Phase 3: Database

**Status:** needs phase 2, the "before phase 3" answers in phase 0, and the updated `CLAUDE.md`.

**Goal:** store posts in Postgres so that even a bug in the app can't leak or change a sealed one.

## Work

- Schema and migrations for users and posts. The auth library is chosen first, because it shapes `users`.
- The Drizzle post repository, which selects content only when the post is unlocked
- A `CHECK` that `unlock_at` is after `created_at`, plus the sealed-time limits if you want them there too
- Triggers on `posts` for changes and deletes
- The edit query that loads sealed content for its author, only during the correction window
- An author record that outlives a deleted account, so its posts can stay without changing rows in `posts`
- The legal removal path, at least as a design the triggers allow

## Needs your approval

The trigger SQL, before it is applied.

## To settle here

Posts unlock by the app's `Clock`, while triggers use Postgres `now()`. If the two differ by a few seconds,
they briefly disagree about whether a post is unlocked. Decide how much difference is acceptable.

## Done when

- The contract tests from phase 2 pass against both the in-memory and the Drizzle repository
- Raw SQL can't change or delete a protected post
- A query for a sealed post returns no content

## Not in this phase

Sign-in, followers or any UI.
