# Phase 4: Accounts and following

**Status:** needs phase 3 and the "before phase 4" answers in phase 0.

**Goal:** people can sign in, pick a username, follow each other, and see only the posts they may see.

## Work

- Sign-in with several methods
- A required step to choose a unique username before using the app
- Profile data: photo, name, username, bio and join date
- Open and followers-only profiles
- Follow and unfollow, and follower and following counts
- One visibility rule used everywhere posts are read: the viewer is the author, follows the author, or the
  author's profile is open

Visibility and sealing are separate checks. Being allowed to see a post never reveals its sealed content.

## Open questions

- Does following a followers-only profile need the author's approval? Without it, anyone could follow and
  see everything, so I recommend yes.
- What does a non-follower see on a followers-only profile: name and bio, or also the number of posts?
- Can a username be changed later? Which characters and length are allowed?
- If two sign-in methods use the same email, are they the same account?
- Can users block or remove a follower?

## Done when

- Nobody can reach the app's features without a username
- Tests cover each kind of viewer (author, follower, pending follower, stranger, signed out) for both
  profile types

## Not in this phase

Finished page design, Discover, hype or notifications.
