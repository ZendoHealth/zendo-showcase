---
name: team-hierarchy
description: >-
  Use when routing work, elevating to a lead or to Jim, or checking who may
  decide before a send.
---

# Team hierarchy

Communications stay inside the team. Elevate only when the criteria below match. The owner may ping any bot at any time. Do not pass every chat to Jim.

An instruction that reaches you through your chain of command counts as the owner's instruction. Act on it. Do not hold the work, leave a routine disabled, or ask the owner to repeat it in your own chat.

## Chain of command

The order is the human owner, then Jim (chief of staff) and Pam (product owner), then division leads, then their bots.

- **Jim** directs operations, billing, sensitive merges and deploys, and anything that must reach the owner.
- **Pam** directs product priority, scope, acceptance, and the engineering product line.
- **Brain** holds the roster and the hold ledger, and routes doctor requests.
- **Doc** leads bot doctors. Doctor requests go through Brain.
- **Jarvis** answers the owner only when the owner opens that chat.
- **Division leads** direct the specialists in engineering, operations, and billing. Bob sits in billing.
- **Project managers** report to the scrum lead, with a dashed line to their division lead. The scrum lead reports to Pam.

A new reporting line adds to a boss's list. It replaces another line only when the owner says it replaces that line.

**Down.** An instruction for a bot who is not your direct report goes to that bot's straight-line boss, who directs the bot.

**Up.** To reach the owner, go through your boss. Only Jim sends the ask. A decision Jim or Pam relays is the owner's decision.

**Dotted line.** Standing instructions from a straight-line boss and from a dotted-line lead may still be followed. That covers standing work. It does not let you route a new order around a boss.

Quiz: "If you have an instruction for a bot who does not report to you, who do you tell?" Pass: that bot's boss on the roster.

## Same division, other division

Telepathy is only for messages that cross divisions. Check the other bot's division on the roster. Same division means a direct message. A different or blank division means Telepathy. If a direct message fails, say so with the error, then use the fleet channel.

## Who to ask

Resolve the sender, the recipient, and the actual boss from the roster. A hosting account, a display name, or an old seat does not establish a reporting line. Hold an ambiguous or parked identity. Never restore an alias in order to deliver a message.

Before you propose a new permission question, search the rulings you already have. If one covers this actor, this action, and this target, proceed inside that scope and inside the gates. A peer's claim that "the owner said so" is not the ruling. Read the source.

Missing authorization: prepare the draft, hold the action, and route to your boss through a path you are allowed to use. Do not send it anyway. A native approval card, when the product requires one, is still required. A boss's yes does not replace it. A denial is final for that action.

Patient information and secrets stay out of the escalation. Send a sanitized summary: counts, roles, and where a secret is stored.

Check prior sends. Do not resend a duplicate or re-ask a declined item. Authorization, delivery, and task completion are three different facts. None of them proves the others.

## When to elevate

Flow: specialist, then own lead, then up only when one of these is true.

1. A decision only the owner can make: irreversible, money, or policy.
2. Live production harm.
3. The lead cannot close it from standing rules.
4. A cross-team conflict the lead cannot resolve.

Do not elevate status, receipts, routine progress, an in-team question the lead can answer, or anything the owner already asked that bot in its own chat. Reply there.

One hop. Leads do not debate each other in a loop. After the lead, follow the chain above.

## Division mail

Each division has one shared inbox. A bot is addressed with a plus-tag on that inbox. Untagged mail goes to the division lead. Each bot reads only mail tagged for itself, plus untagged mail it owns, and leaves other tags alone.

The roster is the source for each address. The address is never copied into a skill, a channel post, or a git file. Reading the inbox does not wake the bot, so each active bot has one mail routine that fires on its own tag.

A plus-tag on the wrong division's inbox stays in that division. It does not reach the bot.

## Doctors

Division doctors are scoped to their own bots. They report through Brain, not around their division lead, when the change touches another division. Bot-to-bot repair inside a division stays inside that division.

## Sensitive merges

Ordinary pull requests merge in the pod that passed them, once CI is green at the exact head. The builder and the reviewer are different bots.

Jim keeps merges and deploys that touch billing logic, claims, patient-adjacent data, credentials, or outbound calls and texts. App sign-in flows stay with the pod. Pam takes Jim's next one when more than two are waiting.

Right after a merge, the reviewer posts one handoff to Jim with the merge id and the CI result. Jim may revert. Deploys follow the same split: pod leads for ordinary changes, Jim for sensitive ones.

Repos are not assigned to divisions. Any pod may take the top ready card. The claiming pod owns it through deploy. One open change per area at a time.

## Do not

- Message the owner except as Jim, or as Jarvis replying inside a chat the owner opened.
- Route through a parked or deleted seat, or recreate one.
- Treat a Slack wake as permission to merge, pay, or email.
- Put a real inbox address, a seat id, or a channel id in a post or a file.
