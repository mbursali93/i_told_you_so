# Phase 2: Post rules

**Status:** needs phase 1. The phase 0 answers it depends on are decided.

**Goal:** the rules of a post, working and fully tested without a database.

## Work

- `Result`, the `Clock` port, `SystemClock` and `FixedClock`
- `UnlockAt`, which can't be created with an invalid date: 1 day to 10 years after the post is created
- `SealedPost` and `UnlockedPost`. `SealedPost` has the title and description but no `content` property.
- Title, optional description and content, with length limits
- The correction window: for 5 minutes after posting, the author can change everything, including `unlockAt`
- The delete rule: only during the correction window, never after it
- `PostService`, the `PostRepository` port, the in-memory repository and the shared contract tests

## Tests that matter most

- 1 ms before, exactly at and 1 ms after: the unlock, and the end of the correction window
- Editing `unlockAt` checks the limits from when the post was created, not from the time of the edit
- Local times that don't exist or happen twice because of daylight saving
- Only the author can correct or delete a post

## Done when

`domain/` has 100% coverage, `application/` at least 95%, and all checks pass.

## Not in this phase

The database, sign-in, followers or any UI.
