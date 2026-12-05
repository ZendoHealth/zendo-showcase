# Security note

This folder is a sanitized showcase of a private behavioral-health operations platform. It is safe to copy into a new public repository as a first commit.

Included here:

- A description of the admin app, the billing worker, and the bot fleet.
- A rewritten operating charter and example agent skills.
- Short code illustrations that stand alone.

Kept out on purpose:

- Patient information. No client or patient names, dates of birth, member identifiers, diagnoses, clinical notes, claim identifiers, or session records.
- Staff and personal data. No staff names, personal emails, phone numbers, street addresses, or account numbers.
- Money details. No payer contract rates, payroll figures, bank data, or live financial results.
- Secrets. No API keys, tokens, private keys, service-account files, Firebase web config, or live project identifiers.
- Production rules, servers, and job bodies. The samples in `examples/` are rewritten illustrations.

The production admin application stays in a private repository. Publishing this folder does not publish that application, its history, or its data.

Before you copy this folder into a public repository, run a secret scanner over it and read the diff yourself. If a later edit adds a name, an address, a message body, or a credential, remove it before you push.

Do not send credentials or patient data to anyone who offers to "complete" the showcase.
