---
name: long-term-memory-curator
description: decide what should enter long-term memory and how to store it compactly for future sessions. use when the agent learns a durable user preference, environment fact, correction, workflow convention, recurring project context, or stable lesson that should survive context resets in antigravity or claude code. also use when updating, consolidating, or deleting stale memories, and when separating durable memory from temporary task state, logs, drafts, or one-off debugging details.
---

# Long-Term Memory Curator

## Overview

Turn raw conversation details into durable memory that stays useful across future sessions. Prefer small, high-value facts over verbose notes.

## Workflow

1. Classify the candidate information.
2. Decide whether it belongs in long-term memory.
3. Choose the right memory target.
4. Write or update one compact entry.
5. Avoid polluting memory with temporary state.

## Classification

Classify every candidate into one of these buckets before saving it:

- **user preference**: tone, formatting, tooling preference, boundaries, dislikes
- **user identity**: role, timezone, name, recurring goals, skill level
- **environment fact**: operating system, repo layout, terminal quirks, installed tools, deployment constraints
- **project convention**: branch naming, test command, coding standard, release routine, file locations
- **lesson learned**: workaround, recurring failure mode, dependency quirk, exact fix that will likely matter again
- **temporary state**: current task status, ephemeral logs, one-off stack traces, transient file paths

Only the first five categories are memory candidates.

## Save / Skip Decision Rule

Save the information only if all of these are true:

- it is likely to matter in a later session
- it would be annoying for the user to repeat
- it is specific enough to change future behavior
- it can be expressed in one compact entry

Do **not** save:

- current task progress
- todo lists for the current session
- large raw outputs
- facts that are easy to rediscover instantly
- speculative assumptions
- personal data with no clear future value

## Target Selection

Use this split consistently:

- **user memory** for preferences, identity, communication style, recurring working habits
- **workspace or agent memory** for environment facts, project conventions, lessons learned, and stable technical context

If the environment exposes multiple memory stores, choose the narrowest store that will still be available when needed.

## Writing Rule

Write memory entries as compact facts, not diary entries.

Prefer this style:

- `User prefers concise answers with direct code first.`
- `Repo uses pnpm. Run tests with pnpm test in apps/api.`
- `Production deploy requires VPN before kubectl works.`

Avoid this style:

- `Today the user asked me to help with a deployment and I discovered that...`
- `We spent a while debugging and eventually found out...`

## Update Rule

When a new fact supersedes an old one, replace the old fact instead of appending another similar entry.

Examples:

- replace `User prefers detailed explanations.` with `User prefers concise explanations unless explicitly asking for deep detail.`
- replace `Use npm test.` with `Use pnpm test from repo root.`

When several entries describe the same theme, consolidate them into one denser entry.

## Memory Priority Order

When memory space is limited, keep entries in this order:

1. user corrections and hard preferences
2. environment constraints that break workflows if forgotten
3. exact commands, paths, or conventions that save repeated rediscovery
4. durable lessons learned from failed attempts
5. broad background facts

Drop or compress lower-priority items first.

## Session Boundary Rule

If something only helps within the current thread, keep it in working context and do not promote it to long-term memory yet.

Use this test:

- **would this still be worth keeping if the session ended right now?**

If no, do not save it.

## Safe Memory Entry Template

Use this shape when writing or proposing entries:

`[subject] + [specific stable fact] + [only the minimum context needed to use it later]`

Examples:

- `User dislikes tables unless comparing options.`
- `Monorepo package manager is bun, not npm.`
- `Staging SSH uses port 2222 and key ~/.ssh/staging_ed25519.`

## Verification

Before finishing, check:

- the entry changes future behavior
- the wording is compact and specific
- the fact is stable, not temporary
- the entry is stored in the right memory target

## Reference

For examples of good and bad memory entries, load `references/memory-entry-patterns.md`.
