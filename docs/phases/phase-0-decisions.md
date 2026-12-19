# Phase 0: Product decisions

**Status:** done. `CLAUDE.md` matches these decisions.

**Goal:** settle what the domain rules, the database and the triggers depend on, before writing that code.

**Done when:** the items needed before phases 2 and 3 are answered, and `CLAUDE.md` matches the decisions
below.

## Decided

| Topic                   | Decision                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| Title and description   | Visible while sealed. The description is optional. The content stays sealed.               |
| Sealed posts            | Others can see that the post exists, who wrote it and its countdown.                       |
| Who sees posts          | Followers only, unless the author has an open profile. Then everyone can.                  |
| Unlock moment           | A date and time, picked in the author's timezone and stored in UTC.                        |
| Time sealed             | At least 1 day, at most 10 years, measured from when the post was created.                 |
| Correcting a new post   | Published at once. The author can change everything, including `unlockAt`, for 5 minutes.   |
| Deleting a post         | Only by its author, only in those first 5 minutes. Never after that, sealed or unlocked.   |
| Illegal posts           | An admin path erases the text at any time, leaves "removed by moderation", and keeps an audit record. |
| Deleted accounts        | Their posts stay, shown as written by a deleted user.                                      |
| Accounts                | Required. No anonymous posts. Everyone must choose a username.                             |
| Auth library            | Better Auth                                                                                |
| Sign-in                 | Google, and email and password, come first. More methods later.                            |
| New profiles            | The user chooses open or followers-only during sign-up. There is no default.               |
| Platform                | Responsive website first. Phone app later.                                                 |
| Themes                  | Night neon (default), Sunny and Bubblegum. Users can switch. See `docs/design/themes.md`.  |

Assumed, correct me if wrong: the title is required, and the "who sees posts" rule also covers the title,
description and countdown of sealed posts.

## How the first 5 minutes work

The window is `now < createdAt + 5 minutes`. At exactly 5 minutes it is closed.

- **Loading the content:** to edit a post, its author has to see the content. This is the only exception to
  "sealed content never leaves the database": the author only, inside the window only, through a separate
  edit query. Every normal read of a sealed post still returns no content, even to its author.
- **Changing `unlockAt`:** the 1 day to 10 years limit is checked again from `createdAt`, not from the time
  of the edit. An edit can therefore never unlock a post early.
- **What never changes:** the author and `createdAt`, even inside the window.

**Accepted trade-off:** followers may see the title, description or countdown change in those 5 minutes.

## Why posts can't be deleted after unlock

Authors could erase wrong predictions and keep the right ones, which weakens "I told you so". This replaces
the earlier idea of allowing it a day after unlock, so no "deleted by the author" marker is needed.

## Risks to check before launch

- **Deleted accounts:** removing the name may not satisfy an erasure request, because the text of a post can
  still identify its author. Get legal advice. The admin path can erase such posts if needed.
- **Illegal posts:** admins can't read sealed content either, so they can only act on the title, the
  description or a legal order.

## To settle in later phases

| Question                                                                            | Phase |
| ----------------------------------------------------------------------------------- | ----- |
| Who can see a deleted user's posts, now that the account has no followers?          | 3     |
| Which email service sends verification and password reset emails?                    | 4     |

Posts can't be updated after the window, so deleting an account must not change rows in `posts`. Phase 3
needs an author record that outlives the account and can have its personal data removed.
