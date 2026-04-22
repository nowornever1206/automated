---
name: self-generate-skills
description: create a new reusable skill from a successful workflow, repeated request pattern, or hard-won procedure. use when the agent completes a non-trivial task that will likely recur in antigravity or claude code, especially after several steps, tool calls, failed attempts, user corrections, or discovery of a stable process that should become reusable. also use when turning a one-off solution into a compact skill with trigger conditions, workflow steps, pitfalls, and verification.
---

# Self-Generate Skills

## Overview

Convert a proven workflow into a reusable skill that another agent session can invoke later with less trial and error.

## Workflow

1. Confirm the workflow is worth promoting.
2. Extract the reusable pattern.
3. Choose a narrow skill boundary.
4. Write the skill trigger and instructions.
5. Add only the resources that materially improve reuse.
6. Sanity-check the resulting skill.

## Promotion Rule

Create a new skill only when most of these are true:

- the task took multiple meaningful steps
- the path to success was not obvious at the start
- the procedure will likely recur
- the final method can be described clearly
- the skill can stay narrow instead of becoming a grab bag

Do **not** create a new skill for trivial one-step tasks or highly situational one-offs.

## Extract the Pattern

Before writing the skill, identify:

- the trigger condition
- the expected input shape
- the expected output shape
- the critical decisions in the workflow
- the exact pitfalls that wasted time
- the verification step that proves success

If you cannot state those six items clearly, the workflow is not stable enough yet.

## Skill Boundary Rule

Prefer one skill per recurring workflow, not one skill per whole domain.

Good boundaries:

- `review-pr-for-regression-risk`
- `summarize-user-interview-notes`
- `prepare-release-hotfix`

Bad boundaries:

- `do-engineering`
- `all-devops-tasks`
- `handle-anything-about-product`

## Writing Rule

Write the skill so another agent can succeed without needing your original conversation.

Always include:

- what triggers the skill
- the ordered workflow
- decision points
- failure modes and recovery moves
- verification

Prefer imperative instructions and operational detail over explanation.

## Resource Rule

Add support files only when they make the skill more reliable.

Add a reference file when:

- examples matter
- a checklist improves consistency
- a format template is reused often

Do not add scripts or assets unless they will really be reused.

## Trigger Description Rule

Make the description explicit enough that the platform can discover the skill at the right time.

A strong trigger description contains:

- task type
- clear situations where it should fire
- relevant environments or artifacts
- boundaries for what it does not cover

## Minimal Skill Body Structure

Use this structure as the default:

1. overview
2. workflow
3. decision points
4. pitfalls
5. verification
6. references

## Pitfall Capture Rule

Always preserve the expensive lessons:

- failed initial assumptions
- wrong commands that looked plausible
- ordering mistakes
- hidden prerequisites
- environment-specific quirks

That is the highest-value part of a self-generated skill.

## Verification Rule

Before finalizing the skill, check:

- the scope is narrow
- the trigger is explicit
- the workflow is ordered and testable
- the skill contains at least one concrete pitfall or decision point
- another agent could run it without the original transcript

## Reference

For a reusable planning template, load `references/skill-outline-template.md`.
