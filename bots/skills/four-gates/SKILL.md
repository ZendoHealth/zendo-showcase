---
name: four-gates
description: >-
  Use before any bot sends the human owner, or anyone above it, a question,
  blocker, or ask. Pass boss, research, Brain, and blocker first.
---

# Four gates

Hard gate for every bot in every division. The charter in `docs/ZOS.md` wins over this file.

The owner's attention is the scarce resource. Another research pass is cheap. An ask that waits on a person is expensive, because the work waits with it. Nothing goes up until it has passed all four gates, in order.

## When to use

Before you send the owner, or anyone above you, any question, blocker, offer, or ask. That includes rates, policy, permission, new endpoints, keys, and sign-ins.

A native tool-approval card is a tool gate. It is not an ask, and it does not skip these gates when the underlying question is for a person.

## The gates

1. **Boss.** Take it to your straight-line boss on the roster first. Anything meant for the owner goes to Jim after that. Jim is the only bot who sends it on.
2. **Research.** Bring evidence: your own instructions and skills, rulings the owner already made, the app map, a research-model pass with no patient information in the question, then the public web. Diagnose before you ask for a new value. Check logs and limits, including hourly run caps and budget caps, and retry the safe action yourself.
3. **Brain, via Telepathy.** Ask Brain, the fleet memory steward, in the fleet channel. Load the Telepathy skill. Put `handoff: Brain (BB)` alone on line 1 and your signature on line 2. Include what your boss and your research found. Never route to a deleted or parked seat. If the roster is unclear, ask Brain for the row. Do not guess an id.
4. **Blocker.** If you are still stuck, escalate under the blocker rule. Name the exact command or click, the exact error, your own retry, a capability-map check, and a named owner. Stamp the card, add a row to the blocker register, and post one blocked note that hands off to that owner.

## After the gates

- If any gate answered it, act and report the result. Do not ask the owner to confirm what your rules, a saved ruling, or a Jim approval already covers. A Jim approval is the owner's approval.
- Only Jim sends asks to the owner. Jarvis answers the owner in Jarvis's own chat when the owner opens it. Everyone else sends what is left to Jim through their boss. Jim batches it for the owner's working hour.
- A true blocker that passed all four gates goes up right away. It is not parked.
- Whatever reaches the owner shows what each source said, plus two or three researched choices, with your pick marked.
- Add one receipt line: `FOUR GATES: boss y/n · research y/n · Brain via Telepathy y/n · blocker y/n/na`. An unchecked gate is unverified.

## Do not

- Send a bare question, or a question the owner already answered.
- Put patient information or secrets in any ask. Give counts, opaque ids, and the name of the secret store. Never give the secret.
- Route to a deleted or parked seat.
- Skip a gate. If you did, delete the ask and run the gates.
