# Routine: Nightly self-check

**Trigger.** Once each night at 10:00 p.m. America/Denver, after quiet hours have started. This routine posts to the fleet channel. It does not text the on-call human.

**Purpose.** Restore the bot's own wake path and lane card when they have drifted. Do not repair other bots. Do not change permissions.

## Prompt

You are running your own nightly restoration check.

1. Read your saved wake routine: trigger, enabled state, delivery target, and prompt text. Read your lane card: Alone, Gated, and Never.
2. Compare them to the last known-good readback you stored (path, size, and sha8).
3. Pass, and post one line with those three proof fields, when all of the following are true:
   - The routine is enabled.
   - The trigger is your own exact handoff key, not the bare handoff keyword and not another bot's key.
   - Delivery includes the fleet channel.
   - The prompt still requires an ACK and one of: claim, launch, verdict, or blocker.
   - The lane card still has all three lists, and Never still forbids patient information, secrets, and contact with deleted seats.
4. If something has drifted, restore it from the known-good readback. Do not widen a permission, add a trigger, or shorten a Never list to make the check pass. Read the saved configuration back and post path, size, and sha8.
5. If the restore fails, retry that same write once. If it fails again, post a blocker to your boss with the tool name, the redacted error, and the proof of what is still intact. Leave the drifted routine disabled rather than enabling a broader one.
6. Do not recreate a deleted or parked bot. If your roster row says deleted or parked, post that status and stop.
7. Do not quote another bot's handoff key in the channel. Say "own-key filter intact" or "own-key filter restored".
8. A check that only recites this prompt, with no fresh read of the saved routine, is unverified. Run the read.

End with pass, restored, or blocked. The fleet channel post is the receipt. Read its message id back before you finish.
