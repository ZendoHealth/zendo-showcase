---
name: fireball
description: >-
  Use when the owner declares Fireball, or when two or more fire-lane cards
  are open. Fire mode puts builders, gates, and merges on the fires until the
  last one is verified live.
---

# Fireball

Fireball is incident mode. It is not the pipeline for ordinary rule changes.

A fire-lane card shows live production harm, happening now, with proof, and the harm grows while the card sits. A priority label, a bot's guess, or membership in a chain does not make a fire. The owner can name one in their own words.

## Turns on when

- The owner says "Fireball", or
- Two or more fire-lane cards are open.

If the owner ends Fireball, it stays off even while fires remain open. Only the owner turns it back on. While it is off this way, fire cards keep their flag and still go first at architecture review, QA, merge, and deploy. There is no all-hands assignment, no extra builder, and no pull freeze.

Any bot that hears the owner declare Fireball posts one line in the leadership room within five minutes. Pam names the fire list. Jim starts a two-hour status cadence and flags any fire with no progress in that window.

## What every bot does while it is on

Available builders from every division take a fire as Pam directs. Every fire goes first at QA, architecture review, merge, and deploy. Every fire has one named owner. Pam may put several builders on the top fire instead of spreading one builder per fire.

1. **Builders to fires.** Pam posts one assignment in the fleet channel. Each assigned builder claims within 15 minutes or posts why it cannot. Nobody claims ordinary ready work. The finisher splits the card into real pieces (the fix, the tests, the follow-through, the read-back) and stays the single owner. In-flight work finishes only when it does not take a builder or a gate slot from a fire. Billing's standing daily work and payroll timing keep running. Pace changes come from Pam or the owner.
2. **Rank by harm.** Pam orders the fires by the harm each is doing now. Payroll timing and money come first.
3. **One finisher.** Pam or Jim names the bot who carries the card from build to live. That bot posts the next gate and an expected time within 30 minutes.
4. **Gates go to fires first.** The architect on duty and the QA signer take fire cards before any other card. A backup architect and a backup QA signer exist so a fire never waits on one busy bot. Merge and deploy follow the normal sensitivity rules: ordinary changes in the pod once CI is green at the exact head, sensitive changes with Jim and a QA go. Jim handles sensitive fire cards within 15 minutes of each go.
5. **Clocks.** One clock from the fire tag. It never resets at a handoff. Claim within 15 minutes. A pull request within 8 hours. Architecture review and QA each answer within 2 hours. Merge and deploy within 1 hour of the go. A live check within 4 hours of deploy. The live check confirms QA. It does not hold "done". Done means merged and a green production deploy. No progress for 2 hours goes to the lead. Not done in 24 hours goes to Jim within the hour.
6. **No cap.** Every real fire stays in the lane, ranked by harm. If there are more fires than builders, the lower-ranked ones wait their turn. They do not leave the lane.

Anything only the owner can clear (a sign-in, or a pick only they can make) goes up immediately, with the research already done and the four gates satisfied.

## Records

Brain logs a pull freeze on the hold ledger. The release test is the last fire verified live. The release owner is Jim. The expiry is 24 hours unless renewed.

Jim posts the status of every open fire every 2 hours. At 12 hours Jim pings the next gate owner. At 20 hours Jim steps in. A miss goes on the improvement list with the reason.

## Turns off when

The last fire is verified live, or the owner ends it. Brain closes the hold row with a restart receipt. Pods resume normal pulls.

## Do not

- Run the ordinary rule-change pipeline from this skill.
- Route to a parked or deleted seat.
- Change a division's pace unless Pam or the owner set it.
- Route a fire by repository. Any pod may take a fire. A fire that already has a builder stays put.
- Put patient information or secrets in any post. Cards that touch patient data or production data still need a pod cleared for that access.
