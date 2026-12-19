# Phase 2: Post rules

**Status:** waiting for the "before phase 2" answers in phase 0.

**Goal:** the rules of a post, working and fully tested without a database.

## Work

- `Result`, the `Clock` port, `SystemClock` and `FixedClock`
- `UnlockAt`, which can't be created with an invalid date
- `SealedPost` and `UnlockedPost`. `SealedPost` has the title and description but no `content` property.
- Title, optional description and content, with length limits
- The correction window after posting, as chosen in phase 0
- The delete rule: never while sealed, and not until a day after unlock
- `PostService`, the `PostRepository` port, the in-memory repository and the shared contract tests

## Tests that matter most

- 1 ms before, exactly at and 1 ms after: the unlock, the end of the correction window, and the moment
  deleting becomes possible
- Local times that don't exist or happen twice because of daylight saving
- Only the author can correct or delete a post

## Done when

`domain/` has 100% coverage, `application/` at least 95%, and all checks pass.

## Not in this phase

The database, sign-in, followers or any UI.
