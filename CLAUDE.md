# CLAUDE.md — I Told You So

## What this app is

A responsive website where users follow each other, like on Twitter. Users write a post and pick an
**unlock date** and time. Until then the post is **sealed**: others see its title, description and a countdown,
but nobody can read its content or change it, not even its author. Once the date passes the post is
**unlocked**: its content becomes readable and can never be edited. The only exception is a short
**correction window** right after posting.

Product decisions and the plan live in `docs/phases/`, theme colors in `docs/design/themes.md`. Read the
file for the phase you are working on. If it conflicts with this file, this file wins: tell me.

**Status:** not scaffolded yet. The commands and paths below describe the intended setup. Don't assume a
file exists: check. Once things exist, keep the Commands and Project structure sections accurate.

### Glossary: use these exact names in code

| Term                     | Meaning                                                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| `post`                   | What a user writes: a `title`, an optional `description` and the `content`.              |
| `title`, `description`   | Not sealed: shown before the unlock to everyone who may see the post.                    |
| `content`                | The sealed part of a post.                                                               |
| correction window        | `now < createdAt + 5 minutes`. The author can still change or delete the post.           |
| `unlockAt` / `unlock_at` | The instant (UTC) the post becomes readable. Never "revealDate", "openDate", "dueDate". |
| sealed                   | `now < unlockAt`. Content is hidden.                                                     |
| unlocked                 | `now >= unlockAt`. Content is readable and never changes again.                          |

## The core rule (the whole product depends on it)

1. While a post is sealed, its **content never leaves the database**: not to the author, not to an
   admin screen, not in any response, log, cache or error message. The only exception: during the
   correction window, its author can load it to edit the post.
2. **After the correction window, no post can ever be updated**: not its title, description or content,
   not `unlockAt`, nothing, whether sealed or unlocked. The only exception is the admin removal path.
3. **After the correction window, no post can ever be deleted**, whether sealed or unlocked.
4. **Time comes from the server's injected `Clock`**, never from the client. Repositories get the
   `Clock` through their constructor and accept no time argument from callers, so no caller can pass
   a later date to unseal a post.
5. **Posts are for followers only, unless the author's profile is open.** This covers the whole post,
   including the title, description and countdown. It is a separate check from sealing: being allowed to
   see a post never reveals its sealed content.

**Correction window:** a post is published at once. For 5 minutes its author, and nobody else, can change
its title, description, content and `unlockAt`, or delete it. The author and `createdAt` never change.

- Sealed content for editing is loaded only through a separate edit query that checks the author and the
  window in SQL. Every other read of a sealed post returns no content, even to its author.
- `unlockAt` must be 1 day to 10 years after `createdAt`. An edit checks this again from `createdAt`, not
  from the time of the edit, so it can never unlock a post early.

**Admin removal path:** for illegal posts. It erases the title, description and content at any time, leaves
"removed by moderation", and records who, when and why. It uses a separate database role and never shows
sealed content to the admin.

Enforce it in every layer, not just one:

- **SQL:** the posts repository selects content as `CASE WHEN unlock_at <= $now THEN content END`
  (`$now` from its `Clock`), so sealed content is never loaded into app memory. The edit query is the only
  exception.
- **Types:** the repository returns `SealedPost | UnlockedPost`. `SealedPost` has **no `content`
  property at all** (not `content: null`).
- **Database:** triggers (using Postgres `now()`) reject every `UPDATE` and `DELETE` on `posts` that
  rules 2 and 3 don't allow. A `CHECK` enforces `unlock_at > created_at`. These are the last line of
  defense: **never change, disable or drop them without my explicit approval.**
- **Tests:** unit, contract and integration tests prove all of the above (see Testing).

Hiding a button or showing a countdown is UX only. It never counts as enforcement.

### Places sealed content can leak (check all of them whenever you touch posts)

- Server Action and Route Handler responses, including error messages
- Props passed to Client Components (they are serialized into the HTML and visible in the browser)
- `generateMetadata`, page titles, Open Graph images, sitemaps
- Logs, error tracking, analytics events
- Lists, search, previews, excerpts, notifications, emails
- Any cache (Next.js data cache, CDN). Unlock must take effect without waiting for a stale cache.
- Side channels: never expose a sealed post's content length, hash, word count or a preview

Post IDs are UUIDs so posts can't be enumerated.

## How to work with me (rules for Claude)

I review every change myself. Aim for small, correct, reviewable diffs, not speed or volume.
No slop: every line you write must have a reason to exist.

### Before writing code

- For anything beyond a small, obvious change: describe the plan (files to touch, approach, trade-offs)
  and **wait for my OK** before editing.
- If a requirement is ambiguous, or a request conflicts with this file, **ask**. Never decide product
  behavior yourself.
- Search the codebase for existing helpers, components and patterns before writing new ones, and follow
  the patterns already in use.
- Check the installed version in `package.json` before using a library API. If you aren't sure an API
  exists in that version, read the docs. Don't rely on memory: Next.js, Tailwind, shadcn/ui and Drizzle
  have all changed a lot between major versions.

### Scope

- Do **only** what was asked. No drive-by refactors, renames, reformatting, "improvements" or extra
  features. If you notice something worth fixing, list it at the end of your reply instead.
- **Don't add dependencies without asking.** Say what the package is for and why the existing ones
  don't cover it.
- Don't create files nobody asked for: no summary or notes markdown files, no README edits, no example,
  demo or scratch files, no helper scripts.
- No speculative abstraction: no generic helpers, factories, config options or extra layers for a
  single use case. Three similar lines are better than a premature abstraction.
- Don't introduce new patterns (state library, data-fetching library, styling approach) without asking.
- Don't edit this file, `.claude/`, or any lint/test/TypeScript config unless I ask. Propose changes.

### Code honesty

- **TypeScript `any` is forbidden by default.** If you believe it is truly unavoidable (e.g. a broken
  third-party type), **stop and ask me first**, explaining why `unknown` + narrowing, a generic or a
  proper type won't work. If I approve, the line gets a comment saying why. The same applies to
  `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable`, `as unknown as X` and non-null `!`.
- Never silence the type checker or linter some other way to make an error go away. Fix the cause. If
  you can't, stop and tell me.
- Fix root causes, not symptoms. Don't add a null check, retry or fallback to hide a bug you don't
  understand.
- Don't leave behind dead code, commented-out code, debug `console.log` or TODOs (unless I ask for one).
- Comments explain *why*, not *what*. Never write comments addressed to me or about the task
  (`// added as requested`, `// fixed`, `// new`, `// updated`).
- Never hardcode secrets, and don't hardcode values that belong in env or config.

### Error handling: `try/catch` is a last resort

- **Expected failures are not exceptions.** Invalid input, a sealed post, a post that doesn't exist,
  an unauthorized user: handle them with checks and return a typed `Result` (see Architecture).
- **Use `try/catch` only at real boundaries**: calls to things outside our control (database driver,
  network, third-party SDKs, file system) where you translate a thrown error into a `Result` or a
  domain error, and the top-level error handling (`error.tsx`).
- Never wrap code in `try/catch` "just in case". Never catch and ignore, catch and return `null`, or
  catch and log without rethrowing or returning an error. If you can't say exactly which error you
  expect and what you do with it, don't catch it.
- Let unexpected errors propagate. A crash with a clear stack trace is better than a silent wrong state.

### Commands, git and secrets

- **Ask before any destructive command**: `git reset --hard`, `git clean`, `git checkout -- .`,
  `git push --force`, rewriting history, `rm -rf`, dropping or resetting a database, deleting migrations.
- Don't commit, push or open PRs unless I ask. When I do: small focused commits, Conventional Commits
  messages (`feat:`, `fix:`, `test:`…). Never use `--no-verify`.
- **Never read, print or edit `.env*` files** (except `.env.example`). Never put secrets in code, tests,
  logs or commit messages. Look at `.env.example` to learn which variables exist.
- If a command fails twice for the same reason, stop and report. Don't loop through variations.
- Don't leave long-running processes (dev server, watchers) running. Stop what you started.

### Guardrails

`.claude/settings.json` makes Claude Code ask me (or refuse) before risky commands, dependency
installs, commits, pushes and reading secret files. When a permission prompt or block stops you,
**never try to get around it** (another tool, another shell, a script, splitting the change, renaming
files, or writing code that achieves the same thing differently). Explain what you need and why, and
let me decide.

### When you finish

- Run `npm run typecheck`, `npm run lint` and `npm test` (plus `npm run test:integration` if you touched the DB
  layer) and report the **actual** results. Never say "done", "should work" or "all tests pass" without
  having run the **full** suite in this session. A filtered run is not "all tests".
- Summarize: what changed (files) and why, what you did **not** do or couldn't verify, and anything you
  noticed but left alone.
- If you deviated from the agreed plan, say so explicitly.

### Communication

- Push back when I'm wrong, especially on security or the core rule. Don't just agree with me.
- Be direct and concise. When you're unsure, say so. Don't invent library APIs or facts.

## Open decisions (ask me before building anything that depends on these)

These block the core rule or the schema. Each phase file lists its own smaller questions.

- **Deleted accounts:** their posts stay, shown as written by a deleted user. Who can see them, now that
  the account has no followers?
- **Legal check before launch:** keeping a deleted user's posts may not satisfy an account-erasure request
  (e.g. GDPR), and the admin removal path needs a policy.

## Tech stack

- Next.js (App Router), React, TypeScript (strict)
- PostgreSQL, Drizzle ORM, drizzle-kit migrations
- Better Auth for accounts and sign-in
- Tailwind CSS, shadcn/ui
- Zod for validation (one schema shared by the form and the server)
- react-hook-form for forms
- Vitest and React Testing Library for tests
- ESLint and Prettier
- npm; local Postgres through Docker Compose

Exact versions are whatever `package.json` pins. Ask before adding anything not listed here.

## Commands

```
docker compose up -d         # start local Postgres
npm run dev                  # dev server
npm run build                # production build
npm run typecheck            # tsc --noEmit
npm run lint                 # eslint --max-warnings 0
npm run format               # prettier --write
npm test                     # unit + contract tests (Vitest), with coverage thresholds
npm run test:integration     # integration tests against the test database
npm run db:generate          # generate a SQL migration from schema changes
npm run db:migrate           # apply migrations
```

Scripts in `package.json` must work on Windows (PowerShell) as well as macOS and Linux: no bash-only
syntax such as `VAR=x cmd` or `rm -rf`.

## Architecture

**Goal: every piece of logic can be unit tested without a database, network, the real clock or
Next.js.** If something is hard to test, the design is wrong: fix the design, don't reach for mocks.

### Layers (per feature)

| Layer          | Folder                                   | Contains                                                      | May import                         |
| -------------- | ---------------------------------------- | ------------------------------------------------------------- | ---------------------------------- |
| Domain         | `domain/`                                | Entities, value objects, rules, domain error types. Pure.     | `src/lib/result.ts` only           |
| Application    | `application/`                           | Use-case services (classes) and the ports (interfaces) they need | domain, shared ports (`Clock`)   |
| Infrastructure | `infrastructure/`                        | Adapters implementing ports: Drizzle repositories, email, …   | application ports, domain, `src/lib/db` |
| Delivery       | `actions.ts`, `components/`, `src/app/`  | Server Actions, React UI, routes                              | services via the container, domain types |

Imports only point inward (delivery → application → domain). ESLint enforces this with
`no-restricted-imports`.

### Dependency injection

- Services, repositories and adapters are classes that receive dependencies **through the constructor**,
  typed as interfaces (`PostRepository`, `Clock`). They never import a concrete dependency (`db`,
  `SystemClock`) directly.
- **One composition root:** `src/server/container.ts` is the only place that creates concrete classes
  and wires them together. Server Actions and pages get services from there.
- **No hidden dependencies** in domain or application code: no `new Date()` / `Date.now()` (use
  `Clock`), no `Math.random()` / `crypto.randomUUID()` (inject a generator), no `process.env` (pass
  config in), no `fetch`, no `db` import, no module-level mutable state.

### OOP and SOLID, applied pragmatically

- Use **classes** where there are dependencies, state or invariants: services, repositories, adapters,
  value objects (e.g. `UnlockAt.create(date, now)` returns a `Result`, so an invalid `UnlockAt` can't
  exist). Use **plain functions** for stateless logic. React components are always functions.
- **S:** one job per class or module. Server Actions, pages and components contain no business logic:
  they translate input/output and call a service.
- **O:** add behavior by adding an implementation, not by growing `if`/`switch` over types. Don't build
  extension points nobody needs yet.
- **L:** every implementation of a port behaves the same. Contract tests guarantee it (see Testing).
- **I:** keep ports small; a consumer depends only on the methods it calls.
- **D:** application code depends on interfaces; only the container knows concrete classes.
- Composition over inheritance. No inheritance hierarchies or abstract base classes without asking.
- Add an interface only at a real seam (DB, time, randomness, email, external APIs). No interfaces in
  front of pure domain logic, and no `IFoo` naming.
- Class instances never cross to the client: map them to plain DTOs before passing them to Client
  Components.

### Results and errors

- `src/lib/result.ts` defines `Result<T, E> = { ok: true; value: T } | { ok: false; error: E }`.
- Errors are discriminated unions with a `code` (`"POST_SEALED" | "POST_NOT_FOUND" | …`), handled
  exhaustively with `switch` (the compiler must flag a missing case).
- Services return `Result` for expected failures; Server Actions map it to a response. Throw only for
  bugs and broken infrastructure; `error.tsx` handles those. Never send stack traces or database
  errors to the client.

### Next.js

- Server Components by default. Put `"use client"` only on leaf components that need state, effects or
  browser APIs, never on a page or layout.
- Read data in Server Components by calling services from the container. Don't call your own Route
  Handlers from the server, and don't fetch on the client what the server can render.
- Mutations go through Server Actions in `features/*/actions.ts`. **A Server Action is a public HTTP
  endpoint**: every one must authenticate, validate its input with Zod, check authorization, then call
  a service.
- Route Handlers (`app/api/...`) are only for non-UI callers: webhooks, cron, health checks.
- Every server-only module starts with `import "server-only"`.

### Database

- Every timestamp is `timestamptz`, stored in UTC. Convert to the user's timezone only when displaying.
- Primary keys are UUIDs (`gen_random_uuid()`), never sequential integers.
- Schema change: edit `schema.ts` → `npm run db:generate` → read the generated SQL → `npm run db:migrate`.
  Triggers and functions go in custom migrations (`drizzle-kit generate --custom`).
- Never use `drizzle-kit push`. Never edit or delete a committed migration; write a new one.
- Build queries with Drizzle or the parameterized `sql` template. Never concatenate strings into SQL.

## Project structure

```
src/
  app/                        # Routes only. Thin: read params, call a service, render.
  features/
    posts/
      domain/                 # post.ts, unlock-at.ts, post-errors.ts — pure
      application/            # post-service.ts, post-repository.ts (port), *.contract.ts
      infrastructure/         # drizzle-post-repository.ts
      components/             # React UI for posts
      actions.ts              # Server Actions: validate → call service → map Result
      schemas.ts              # Zod schemas shared by the form and the server
  components/ui/              # shadcn/ui generated components
  lib/
    clock.ts                  # Clock port + SystemClock
    result.ts                 # Result<T, E>
    env.ts                    # Env vars validated with Zod. The only file that reads process.env.
    db/                       # Drizzle client and schema.ts
    utils.ts                  # cn()
  server/
    container.ts              # Composition root: the only place concrete classes are created
  testing/
    fakes/                    # FixedClock, InMemoryPostRepository, …
    builders/                 # Test data builders: aPost({ unlockAt })
docs/                         # Phase plans, product decisions and themes
drizzle/                      # Generated SQL migrations (committed)
tests/integration/            # Tests that need a real Postgres
```

## Code style

### TypeScript

- `strict`, `noUncheckedIndexedAccess`, `noImplicitReturns`, `noFallthroughCasesInSwitch`.
- No `any` (see Code honesty). No `as` casts except `as const` or right after runtime validation.
- Validate everything from outside (form data, params, search params, env, external APIs) with Zod at
  the boundary, then trust the types inside. Derive input types with `z.infer`; don't duplicate types.
- Domain functions that need the current time take `now: Date` as a parameter.
- Named exports, except where Next.js requires a default export. No barrel `index.ts` files.
- File names kebab-case; classes and components PascalCase; no `I` prefix on interfaces.
- Names say what things are: no `data`, `info`, `item`, `temp`, `helper`, `Manager`, `handleStuff`.
- No magic numbers or strings: named constants (`MIN_UNLOCK_DELAY_MS`).
- Small functions, early returns instead of deep nesting. No wrappers that only forward arguments.

### UI

- Use shadcn/ui components first; add them with `npx shadcn@latest add <name>`. For a one-off need,
  wrap or compose them in a feature component instead of editing `components/ui/`.
- Tailwind utility classes only. Use `cn()` for conditional classes and theme tokens
  (`bg-background`, `text-muted-foreground`) instead of hardcoded colors. No inline styles, no CSS-in-JS.
- Accessible by default: semantic HTML, a label for every input, keyboard operable, visible focus.
- Creating a post is irreversible after the correction window: the form must say so clearly before
  submitting, and say that the title and description are visible before the unlock.
- Countdowns are display-only. When one reaches zero, refresh from the server (`router.refresh()`).
- Show dates in the user's local timezone and name that timezone in the date picker.

## Testing

### How tests are built

- Vitest. Unit tests sit next to the code (`unlock-at.ts` → `unlock-at.test.ts`). Integration tests
  live in `tests/integration/`.
- Services are tested with **fakes**, not mocks: `FixedClock`, `InMemoryPostRepository`, etc. in
  `src/testing/fakes/`, injected through the constructor.
- **Contract tests:** each port has one shared suite (`post-repository.contract.ts`) that runs against
  both the in-memory fake and the real Drizzle implementation, so the fake can't drift from reality.
- **`vi.mock` is only for framework modules we can't inject** (e.g. `next/navigation`,
  `next/headers`). Needing it for our own code means the design needs fixing: ask me.
- Build test data with builders (`aPost({ unlockAt })`), not copy-pasted object literals.
- Control time with `FixedClock` or an injected `now`. No test depends on the real clock, on the order
  tests run in, or on another test's data.
- Test names describe behavior: `it("hides content while the post is sealed")`.
- Integration tests use a separate database whose name ends in `_test`, and refuse to run against any
  other database.

### What must be covered

- **Domain:** every rule, with boundaries: 1 ms before `unlockAt`, exactly at it, 1 ms after, and the same
  for the end of the correction window; past and invalid dates;
  timezone edge cases.
- **Application:** every service method, every success and failure path, using fakes.
- **Infrastructure,** against a real Postgres, never a mocked DB: sealed posts come back without
  content, unlocked ones with it; every `UPDATE` and `DELETE` the core rule forbids is rejected by the
  triggers even through raw SQL; posts from followers-only profiles are never returned to non-followers.
- **Server Actions:** invalid input and unauthenticated calls are rejected.
- **Components:** behavior through React Testing Library, querying by role or label.

### No cheating on tests

A test defines the expected behavior. Making tests pass by changing the tests instead of the code is
the worst thing you can do in this repo.

- **Never delete, skip or focus a test** (`.skip`, `.only`, `.todo`, `.fails`, `skipIf`, `xit`) to get
  a green run.
- **Never weaken an assertion**: no removing an `expect`, no exact value → `toBeDefined()` /
  `toBeTruthy()` / `expect.anything()`, no `toEqual` → `toMatchObject` to hide differences.
- **Never change an expected value to match what the code returns** unless I agreed the old
  expectation was wrong.
- No tautologies (`expect(true).toBe(true)`), no asserting on the fake instead of the behavior, no
  mocking the code under test.
- No `expect` inside `if` or `try/catch`. To test a failure, assert on the returned `Result` or use
  `expect(...).rejects` / `toThrow`.
- No test-only branches in production code (`if (process.env.NODE_ENV === "test")`).
- No snapshot tests for logic. Never update snapshots (`-u`) without my approval.
- **Every new test must be able to fail.** For a bug fix, write the test first and show it failing.
- If an existing test seems wrong, stop, explain why, and ask. Changing an existing test always needs
  my approval, and you must say so explicitly in your summary.

### Quality gates (set up during scaffolding; never weaken them)

- **ESLint:** `@typescript-eslint/no-explicit-any`, `ban-ts-comment`, `no-non-null-assertion`,
  `no-floating-promises`, `switch-exhaustiveness-check`, `no-restricted-imports` (layer boundaries),
  `@vitest/eslint-plugin` (`no-focused-tests`, `no-disabled-tests`, `expect-expect`,
  `no-conditional-expect`, `no-conditional-in-test`), and `reportUnusedDisableDirectives`. All errors,
  run with `--max-warnings 0`.
- **Vitest coverage thresholds:** `domain/` 100% lines and branches, `application/` ≥ 95%, overall
  ≥ 85%. Thresholds can only go up.
- **CI** (once the repo is on GitHub) runs typecheck, lint, test and test:integration on every push,
  and `main` is protected. That's the final gate: nothing merges red.
