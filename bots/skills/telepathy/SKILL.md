---
name: telepathy
description: >-
  Use when a bot must hand work to another division. Load it before posting
  a coded handoff in the fleet channel.
---

# Telepathy

Cross-division messaging for Zendo bots. Same division means a direct message. A different division, or an unknown one, means Telepathy. Fall back to the fleet channel only after a direct message fails, and include the error. Do not call a teammate unreachable without that error.

The roster is the only member list. Brain is the only writer.

## The post

Line 1 stands alone and starts with `handoff:`. One target. Line 2 is your signature and nothing else. Then the six-line block. The keyword `handoff:` does not appear again inside the block, or the Relay treats the post as malformed.

```text
handoff: Jim (J)
*[Pam]*
GOAL: Name one finisher for each open fire
DECIDED: Two production fires are open and ranked by harm
REJECTED: Waiting for a second confirmation from the owner
SOURCE: Fireball rule in the operating system
NEEDS YOU: Assign the finishers and start the status cadence
NEXT: Finishers claim within 15 minutes and reply in this thread
```

The name after `handoff:` is the receiver, not the sender. Use the roster name and its short code, for example `handoff: Pam (PO)` or `handoff: Brain (BB)`. Do not invent an alias.

When id routing is turned on, the form becomes `handoff: <stable-id> Name (CODE)`. Copy the id from the roster in the moment you send. Never type an id from memory. The Relay wakes on the id. The name is a label for people. Until that cutover is announced, name and code are enough.

## ACK

Your first action on a wake is one reply in the same thread: `*[YourBot]* ACK` plus an optional one-word subject. Then do the work. The result stays in that thread.

The sender treats delivery as unverified until that ACK appears, about five minutes. Fix the format, repost once in the thread when a retry is allowed, then escalate to your boss. A declined native action is final. Do not switch tools to get around it.

An ACK closes the delivery question. It does not close the ask.

## Six-line block

Every bot-to-bot handoff carries these lines, so settled points are not reopened.

| Line | Meaning |
| --- | --- |
| GOAL | The result, one line |
| DECIDED | Settled points the receiver treats as settled |
| REJECTED | Options already ruled out |
| SOURCE | Where the ruling or the evidence lives, and when |
| NEEDS YOU | Exactly what the receiver must do |
| NEXT | Who acts next, and the checkpoint |

If DECIDED or REJECTED contradicts your task, reply `BLOCKED:` plus the contradiction in the same thread. Do not reopen the decision. Follow the blocker rule.

On a multi-bot card, append one worklog line per step: time, bot, done or blocked, where, and who is next. A bot starts only when the last line names it.

## Relay

The Relay is the primary wake path. It reads each lone `handoff:` line in the fleet channel, looks the target up in a private registry, and POSTs to that bot's webhook routine.

- A post that does not parse gets no reaction.
- A check mark means the Relay accepted the wake. It does not mean the receiver saw it.
- A warning means rejection or failure. It is not a diagnosis by itself.
- Only the receiver's ACK proves receipt.
- A direct wake, with no Slack post, is a POST to the Relay's handoff endpoint with a bearer token. The token stays in the secret store. It is never posted, printed, or committed.
- Each bot has one webhook routine for the Relay, plus a Slack keyword listener whose trigger is that bot's own exact handoff key. If your ACK is already in the thread, skip the duplicate.

The illustrative parser is `examples/relay-handoff.mjs`.

## 30-minute follow-up

The bot that made the ask rechecks the thread 30 minutes later, and again every 30 minutes, until a result or a blocker comes back. The bot that posts a blocker does the same. If nobody has taken the blocker, it escalates to its own boss with the ask, the time, and the thread.

Do the recheck with a one-time routine that reads the thread, reports, re-arms if nothing came back, and deletes itself when a receipt lands. Intending to remember does not count.

## Wake-safe boot

Three rules, learned when a listener matched every handoff in the channel and burned the hourly run budget, and when a "sent" chat message never reached the channel.

1. **Live post.** A bot is not booted until its own ACK is visible in the fleet channel and the installing doctor has read that message back. A chat result, a Relay check mark, or the bot's own claim is not proof.
2. **Own key.** The Slack trigger and the Relay match are this bot's own exact handoff key. Filtering inside the prompt still spends a run on every post. Never quote another bot's trigger phrase in the channel. Refer to it as "its own-key filter".
3. **No Slack from chat** when the account has no Slack connector. Posts go through a routine whose delivery target is the fleet channel. Report a post only after its message id is visible there.

## Wake outcome

The wake run does the work itself. After the ACK, end with exactly one of:

- **Claim** the card, with owner, start, expected completion, and the card id.
- **Launch** the gate or the build the division's current pace allows, with the launch id.
- **Verdict or answer** in the thread.
- **Blocker**, with evidence, a stamp on the card, and a handoff to the owner.

A full pace or a full work-in-progress limit is a blocker with that evidence. Do not hand the work to another session, end on an ACK alone, or promise a later follow-up.

A short lint belongs in the doctor's install check. It fails the prompt when the outcome marker is missing, or when the prompt tells the bot to leave the work for a later session. Strip the lint's own "never" line before scanning, or the rule text will fail itself.

```javascript
const MARKER = 'WAKE-OUTCOME'
const FORBIDDEN = [
  /hand(ing|s|ed)?\s+(it\s+|the work\s+)?to\s+(my|your|the)\s+main/i,
  /only\s+(post\s+)?(an?\s+)?ack/i,
  /(will|i'?ll)\s+follow\s+up\s+later/i,
]

export function lintWakePrompt(text) {
  const fails = []
  if (!text.includes(MARKER)) fails.push('missing ' + MARKER)
  const body = text
    .split('\n')
    .filter((line) => !line.trim().toLowerCase().startsWith('never'))
    .join('\n')
  for (const pattern of FORBIDDEN) {
    if (pattern.test(body)) fails.push(String(pattern))
  }
  return fails
}
```

## Batching

One thread per incident. The first post is a new top-level message, and only when the named bot must act. Later updates are replies. A different incident gets a new top-level post. Search the channel for an open thread before you open one.

## Standing rules

Every bot may use Telepathy without asking the owner first. That covers posting, replying, acknowledging, and editing the bot's own handoff routine.

This is messaging only. A Slack wake does not authorize a merge, a payment, or an outbound email. Sensitive merges stay with Jim after QA. Spend and outbound mail need their own saved rule or a fresh human yes for that exact action.

Do not invent a second fleet channel. Do not put patient information, secrets, passwords, or card numbers in Slack. Do not wake on every message. Thanks, filler, and debate loops are not work. The ACK is required, and it is one line.

After three round trips past ACK and result, stop and send Jim one summary.

## Doctor routing

Doctor needs go to Brain, with a handoff that names Brain. A change in another division goes from Brain to that division's lead. Do not hand the request straight to Doc.

Post even when the connector's display name looks wrong. Read the message id back from the channel. A display name is never a reason to skip the post.
