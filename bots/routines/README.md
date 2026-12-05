# Example routines

Three scheduled prompts. They show the shape of a Grok bot routine: a trigger, a quiet-hours rule, a redaction rule, and a single outcome.

The phone number for a text, the inbox credentials, and the channel id live in a secret store. They are not written into the prompt.

| Routine | When |
| --- | --- |
| [Urgent mail alert](urgent-mail-alert.md) | On urgent mail. Text follow-up at 30 minutes, only from 7:00 a.m. to 9:00 p.m. |
| [Email digest](email-digest.md) | 8:00 a.m., noon, and 4:00 p.m. practice local time |
| [Nightly self-check](nightly-self-check.md) | After quiet hours, once a night |
