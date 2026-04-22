---
name: self-patch-skills
description: repair an existing skill after real usage exposes a bug, omission, stale instruction, poor trigger condition, or missing fallback. use when a skill in antigravity or claude code was invoked but struggled, produced wrong output, missed an edge case, used outdated steps, or required manual correction. also use when tightening a skill after a failure, adding a missing pitfall, narrowing scope, improving trigger language, or patching support files without rewriting the whole skill.
---

# Self-Patch Skills

## Overview

Improve an existing skill after observing real failure, friction, or drift. Prefer the smallest change that prevents the same miss next time.

## Workflow

1. Identify the exact failure.
2. Locate the smallest patch surface.
3. Preserve the existing skill shape unless structural change is necessary.
4. Patch the instruction, example, or support file.
5. Re-check the trigger, pitfall coverage, and verification.

## Failure Diagnosis Rule

Describe the failure precisely before patching.

Capture:

- what the skill was expected to do
- what it actually did
- where the mismatch happened
- whether the failure came from trigger, workflow, decision logic, example quality, or stale detail

Do not patch based on vague discomfort.

## Minimal Patch Rule

Prefer these patch targets in order:

1. trigger description
2. one workflow step
3. one decision point
4. one pitfall note
5. one example or reference file
6. structural rewrite only if the existing skill shape is blocking clarity

Default to surgical edits, not total rewrites.

## Patch Types

### Trigger patch
Use when the wrong skill fired, or the right skill failed to fire.

### Workflow patch
Use when the steps are missing, misordered, or too abstract.

### Decision patch
Use when the skill needs branching logic for environment, file type, or failure mode.

### Pitfall patch
Use when the workflow was technically present but omitted the expensive lesson.

### Reference patch
Use when examples, templates, or detailed notes should live outside the main body.

## Evidence Rule

Patch only from observed evidence such as:

- a failed run
- a user correction
- a repeated manual workaround
- environment drift
- a changed tool or file format

When possible, preserve the exact detail that would have prevented the miss.

## Regression Rule

After patching, ask:

- does the patch fix the observed miss
- does it keep the skill narrow
- did it accidentally make the trigger too broad
- is the verification still valid
- can the next agent follow the updated path without extra context

## Rewrite Threshold

Choose a full rewrite only when one of these is true:

- the current structure hides the real workflow
- multiple sections now contradict each other
- the trigger no longer matches the skill body
- the old skill merged too many workflows into one

Otherwise, patch in place.

## Patch Output Rule

When describing the patch, summarize it in this form:

- issue observed
- exact change made
- why this is the smallest effective fix
- how the next run should behave differently

## Reference

For a practical patch checklist, load `references/patch-checklist.md`.
