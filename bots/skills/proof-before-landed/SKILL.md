---
name: proof-before-landed
description: >-
  Use before claiming a file is saved or a fleet rollout is done. Require
  fresh file proof and a saved readback from every target bot.
---

# Proof before landed

Any claim that a file "landed", "is on disk", or "was saved" includes fresh proof from this turn:

- the path
- the size in bytes
- `sha8`, the first eight hex characters of SHA-256

If you cannot produce that proof in the same turn, say **unverified**. Do not say landed.

False landed claims burn incident hours. A named file that is not on disk is not a screenshot, a spec, or a deploy.

## How

1. Write, download, or copy the file.
2. Immediately stat it and hash it.
3. Report `path=… size=… sha8=…`.
4. Card comments get the same triple. A filename alone is not a claim.
5. A spec or design handoff names the path and the `sha8` you just read. Never reuse a hash from memory or from an earlier message.

## Anti-patterns

- Trusting an earlier turn's path without reading the file again.
- Claiming success from a tool reply that says ok, without seeing the file.
- Using the path you planned to write as if it were the path you wrote.

## Done when

The report carries path, size, and `sha8` from a command run after the write.

## Fleet rollout

A fleet-wide skill or routine rollout is done only after every target bot supplies a saved readback of the required installation. Publishing a shared skill, sending instructions, a transport reaction, an ACK, or a promise is not installation proof.

1. Build the target list from current verified identity, division, and lifecycle. Keep the list explicit. Do not drop a missing target to make the rollout look finished. Deleted seats are never recreated. Parked seats stay parked. This rule grants no reactivation authority.
2. Say exactly what must be present: the skill identity and version, and any required profile or routine reference. For a routine change, read the complete saved configuration before the edit, then read it back after. Leave unrelated text, schedule, trigger, and enabled state alone unless a separate instruction covers them.
3. Each target returns a receipt tied to its stable identity and the required version. A bot's own readback is different from another bot's summary. A matching shared file does not prove a server-side routine reference was saved.
4. Check the receipt against the requirement. Owner-reported evidence and an independent check are different facts. Missing, partial, or mismatched evidence stays pending, with an owner and a checkpoint.
5. If any target lacks proof, report the rollout as partial. Name the coverage and the gaps. Individual installs may be reported on their own. A division ACK does not stand in for every bot.
6. Installation is not execution, and execution is not the business result. Full readback coverage does not prove the routine fired or that the outcome improved. Say what each level of evidence proves.

Use the existing ownership and escalation paths. Do not freeze unrelated work, invent a success count, or bypass an access control to collect a receipt.

## Deploy target check

Before a deploy is reported as deployed or live, compare the function or service names in that run's output (read fresh this turn) to the targets listed on the card.

Attach the read-back: card targets, names present in the output, and any mismatch. A missing or wrong target means the deploy is not done. Do not say deployed, live, or complete because other targets in the same batch succeeded.
