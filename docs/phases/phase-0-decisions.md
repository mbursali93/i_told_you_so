# Phase 0: Product decisions

**Goal:** settle what the domain rules, the database and the triggers depend on, before writing that code.

**Done when:** the open items marked "before phase 2" and "before phase 3" are answered, and `CLAUDE.md`
matches the decisions below.

## Decided

| Topic                   | Decision                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| Title and description   | Visible while sealed. The description is optional. The content stays sealed.               |
| Sealed posts            | Others can see that the post exists, who wrote it and its countdown.                       |
| Who sees posts          | Followers only, unless the author has an open profile. Then everyone can.                  |
| Accounts                | Required. No anonymous posts.                                                              |
| Sign-in                 | Several methods, the user picks. Everyone must choose a username.                          |
| Correcting a new post   | The author can change or delete it for about 5 minutes after posting.                      |
| Deleting a sealed post  | Not possible after those first minutes.                                                    |
| Deleting after unlock   | Not possible for about a day after the unlock. After that the author can delete it.        |
| Platform                | Responsive website first. Phone app later.                                                 |
| Themes                  | Night neon, Sunny and Bubblegum. See `docs/design/themes.md`.                              |

Assumed, correct me if wrong: the title is required, and the "who sees posts" rule also covers the title,
description and countdown of sealed posts.

## Still open

| Question                                                                         | Needed before |
| -------------------------------------------------------------------------------- | ------------- |
| Does the author pick a date and time, or only a date (and whose midnight)?       | Phase 2       |
| Shortest and longest time a post can stay sealed?                                | Phase 2       |
| How do the first 5 minutes work? See below.                                      | Phase 2       |
| Exact lengths: is it 5 minutes, and is it 24 hours after unlock?                 | Phase 2       |
| Which auth library? It shapes the `users` table that `posts` refers to.          | Phase 3       |
| How are illegal posts removed, and what happens to posts when an account is deleted? | Phase 3   |
| Which sign-in methods come first?                                                | Phase 4       |
| Are new profiles open or followers-only by default?                              | Phase 4       |
| Is Night neon the default theme, and can users switch?                           | Phase 5       |

Legal removal is a legal question as well as a product one, so take advice where needed.

## How the first 5 minutes could work

To correct a post, the author has to see its content. The core rule says nobody can while it is sealed.

| Option                         | How it works                                                                 | Trade-off                                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| A. Hold it, then publish       | The post waits in a separate table for 5 minutes, then becomes a real post    | `posts` still never allows an `UPDATE`. Others see the post 5 minutes late. Needs a scheduled job. |
| B. Publish now, allow changes  | The post appears at once and the trigger allows changes for 5 minutes         | Instant. Weakens the rule, and the title can change after people have seen it.                 |

**Recommendation:** A. It works like "undo send" in email, and a real post stays impossible to change.
With either option, the shortest sealed time must be longer than the 5 minutes.

**Decision:** _pending_

## A concern about deleting after unlock

If authors can delete a day after unlock, they can erase wrong predictions and keep the right ones. That
weakens "I told you so". A middle way is to remove the content but leave a visible "deleted by the author"
marker.

**Keep a marker:** _pending_

## Changes `CLAUDE.md` needs

These decisions contradict `CLAUDE.md` as written. It has not been edited. Until it is, its rules win, and
the affected parts must not be built.

| `CLAUDE.md` today                                        | Needs to become                                                                    |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Core rule 2: no post can ever be updated                 | Unchanged with option A. With option B: no updates after the first 5 minutes.      |
| Core rule 3: an unlocked post can never be deleted       | Cannot be deleted while sealed, or until a day after unlock                        |
| The trigger rejects every `DELETE` of an unlocked post   | Rejects every `DELETE` until a day after `unlock_at`                               |
| "What this app is": can never be edited or deleted       | Match the rules above                                                              |
| Open decisions                                           | Remove the ones decided here                                                       |
| Project structure                                        | Add `docs/`                                                                        |
