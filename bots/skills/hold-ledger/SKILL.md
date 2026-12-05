---
name: hold-ledger
description: >-
  Use whenever a bot would place, keep, inherit, or lift a hold on mission
  work, and when Jim writes the morning report.
---

# Hold ledger

No hold is allowed to go stale. A hold with no expiry and no release owner is a violation.

## 1. Before you place a hold

Ask how long. Ask Jim when the duration is unclear. Only Jim messages the owner about it.

Write one row in the shared hold register. Brain is the only writer. Other bots send Brain the row. The row has all of these fields:

- what is held (a card, a routine, a bot, a capture, a deploy)
- who placed it, and in whose words (quote the owner exactly, otherwise it is a bot hold)
- when it was placed, in practice local time
- a release test that is concrete and checkable
- one release owner
- an expiry

If no expiry is given, the default is 24 hours. One row per held item. A hold that covers several bots gets a separate row for each, so releasing one never leaves the others stuck.

No quote and no duration means there is no hold. The work keeps going.

## 2. Bot holds and owner holds

Only the owner's own quoted words make an owner hold. A summary written by a bot ("on hold until the owner releases") is a bot hold. It carries that bot's name and the 24-hour default.

A later instruction to make the change releases every related hold. If even one critical step of an accepted workflow is still held, the change is not made, so the instruction to make it releases that step.

## 3. A critical step blocks the whole flow

You cannot ship an approved change if one critical step of it is on hold. Mark that row as blocking the whole flow and take it to Jim immediately. Do not wait for the 24-hour expiry.

Anyone who still wants that step held asks Jim right away.

## 4. Expiry

At expiry the hold drops unless the release owner renews it in writing, with a reason and a new expiry, in the register and to whoever set it.

Never inherit a hold from an old note without checking its register row. A missing row means there is no hold.

## 5. Release is a job

When the test is met, or the hold expires, the release owner:

1. Lifts the hold everywhere it was written: handoffs, profiles, routine prompts, and card notes.
2. Confirms the work restarted (the card was claimed, the routine ran, the capture recorded), with a receipt.
3. Closes the register row with that receipt.

Lifting the words without a restart receipt does not count as released.

## 6. Reporting

Jim's morning report lists every open hold: what, who, when, the release test, the release owner, the expiry, and the age. Expired or ownerless holds come first.

Holds closed since the last report get one line each, with the receipt.

## Anti-patterns

- "Held until the owner releases," with no date.
- Telling a worker to wait, with no register row.
- Treating one held step as a permanent block on an accepted workflow.
