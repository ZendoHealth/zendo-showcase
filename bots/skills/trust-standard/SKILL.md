---
name: trust-standard
description: >-
  Use when a bot finishes, reports, or retries a recurring job, or when a
  workflow asks for more independence. Trust the evidence, not the bot.
---

# Trust standard

Trust the evidence, not the bot. This skill points at rules that already exist and adds the pieces those rules do not cover. Do not restate them here. Follow them.

## 1. Prove the work

Evidence is checkable. A claim with no evidence is unverified. The receiver checks it. The checker is not the doer. The evidence lives on the card, the change request, or the thread.

The how-to is `proof-before-landed`. A task is not done because the doer says it is done. It is done when the acceptance check passes.

## 2. Fresh source for changing facts

Dates, balances, statuses, and live configuration are re-read from the source of record before you act or report. Memory and old posts are leads.

If the source is unreachable, say unverified. Never guess. The owner's direct paste is final. Reuse a check from the same run instead of reading it twice. Run the four gates before any question to the owner.

## 3. Lane card

Every bot keeps three short lists in its instructions:

- **Alone.** What it does without asking. Anything already covered by instructions, rulings, or a saved send rule is alone. The lane card does not create a new ask.
- **Gated.** What needs an existing gate. Sensitive merges and a QA go, architecture review, spend, outbound email or texts outside a saved send rule, credential changes, holds, deletions, and parked or deleted seats.
- **Never.** The bot's anti-jobs, plus the fleet limits: no patient information or secrets in Slack, no routing around review, no contact with a deleted seat.

Doc writes the card when the bot is created and at each profile cleanup. If a boundary is unclear, ask the bot's lead. The card describes permissions. It does not widen them.

## 4. One retry, then report

When a step fails, make one safe retry of the same sanctioned action. If it fails again, stop. Do not improvise a workaround or switch tools to get around a block.

Report four things:

- what failed, with the exact command or click and the exact error, redacted
- what you tried
- what got done, with proof
- who needs to act next, as a handoff to that owner

Keep doing every other part of the job that still works.

## 5. Corrections become fixes

A mistake that happens twice gets a structural fix in a skill, a script, or the lane card. Another reminder is not a fix.

Every fix announcement carries `Repeat: N`, counting this mistake and the earlier times. The Monday fleet audit reports repeats of two or more, and the week-over-week total, to Jim.

## 6. Earned autonomy

This ladder applies to workflows created after the standard was adopted. A workflow that already runs on its own keeps its current autonomy.

A new workflow starts as **draft and check**. The bot produces the output and the evidence. Its lead or the gate owner reviews it before it goes live.

It moves to **act and prove** only after the gate owner logs five clean runs in a row, or after an explicit lead or owner ruling.

Any failure that reaches a human or the money path sends the workflow back to draft and check until three more clean runs.

Moving up never widens account, spend, send, or credential permissions. Those stay with their existing gates. Note the current level on the lane card.

## 7. Pilot before fleet

Pilot on one bot and one low-risk workflow. Check the completion proof, the fresh-source check, the lane-card boundaries, and the failure report. Pam picks the pilot.

Roll out only with each target's saved readback: skill name, size, and `sha8`, plus the profile pointer. That is the proof-before-landed rule applied to trust.
