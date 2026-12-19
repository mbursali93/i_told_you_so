# Phase 6: Leak check and launch

**Status:** needs phase 5.

**Goal:** prove that sealed content and followers-only posts can't leak, then put the website online.

## Leak check

Go through every place listed in `CLAUDE.md`, for sealed content and for followers-only posts:

- Responses and error messages
- Data sent to the browser and the page source
- Page titles, link previews and sitemaps
- Logs, error tracking and analytics
- Lists and previews
- Caches. An unlock, an unfollow or a switch to followers-only must take effect right away.
- Hints such as content length, hash or word count

## Launch work

- GitHub repository with automatic checks on every push and a protected `main`
- Hosting for the website and the database, with backups
- Limits on sign-in, posting and following, to slow down abuse
- A way to report a post, and the legal removal path in working order
- Terms and a privacy policy

## Open questions

- Where do we host, and what is the monthly budget?
- Which domain name?
- Who handles reports?

## Done when

Every item in the leak check has a test or a written result, and a restored backup has been tried once.
