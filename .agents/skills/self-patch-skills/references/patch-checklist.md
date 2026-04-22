# Patch Checklist

## Before Patching

- Identify the exact failing step.
- Decide whether the problem is trigger, workflow, decision logic, or stale detail.
- Check whether the skill already contains the right rule in the wrong place.

## Good Patch Examples

- Add one missing prerequisite command.
- Insert a branch for macOS vs Linux.
- Narrow the description so the skill stops firing on unrelated tasks.
- Add a pitfall that captures a repeated false start.

## Bad Patch Examples

- Rewriting the whole skill because one step was unclear.
- Adding broad theory instead of the exact missing operation.
- Expanding scope to cover unrelated workflows.

## After Patching

- Read the trigger and workflow together.
- Confirm the fix is visible where the failure happened.
- Confirm verification still matches the new behavior.
