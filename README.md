# Zendo

Zendo Health is a small outpatient behavioral-health practice in Utah and Oregon. The name comes from a meditation room: a place you enter on purpose, sit with what is true, and go back to your life.

The public line is the same one on the marketing site: in the Zendo, then the rest of your life.

> Our vision is a mindful and supportive community of connected individuals helping each other find an inner ZEN.

This repository is a public-safe showcase of the platform behind that practice. A company admin app, a billing worker, and a fleet of [Grok](https://x.ai) bots run the week under a written operating system. Agents propose. A small human team approves money, access, and exceptions.

The production application stays in a private repository. This folder was written so it can be copied into a new public repository as its first commit. It has no patient information and no secrets. Read [SECURITY-NOTE.md](SECURITY-NOTE.md) before you publish.

## What was built

**AMY** is the company admin, live at [zendo.company](https://zendo.company). Staff sign in, watch operations, and review what the agents propose. The public marketing site is [zendo.health](https://zendo.health). The two sites are separate products and stay on separate hosting targets.

**BOB** is the billing worker. It reads the book of record and the billing side of the clinical systems, then proposes daily, weekly, and monthly closes. A human approves, edits, or rejects the proposal. BOB does not chart.

**amy-mcp** and **bob-mcp** are [Model Context Protocol](https://modelcontextprotocol.io) servers. Bots call them to read the admin app and, where a write exists, to propose a change. Reads return counts, statuses, and opaque ids. Writes default to a dry run and carry an idempotency key. Clinical payloads stay out of the tool results.

**The bot fleet** is a set of Grok bots organized in divisions. Jim is chief of staff and the only bot who sends an ask to the human owner. Pam owns product priority and acceptance. Jarvis is the personal assistant and answers when the owner opens that chat. Brain keeps the roster and the hold ledger. Doc and the other bot doctors repair bots, and doctor requests go through Brain. Specialists cover engineering, operations, and billing. Bob is the billing specialist tied to the BOB app.

They coordinate with **Telepathy**: a coded `handoff:` line in a private Slack channel. A **Relay** webhook reads that line and wakes the named bot. Routines cover an urgent-mail alert (a 30-minute text follow-up from 7:00 a.m. to 9:00 p.m., quiet overnight), an email digest three times a day, and a nightly self-check.

**ZOS** (the Zendo Operating System) is the charter those bots follow. The cleaned summary is [docs/ZOS.md](docs/ZOS.md). The example skills are in [bots/skills](bots/skills).

## Tech stack

Read from the private app's manifests and deploy layout, then described here without project identifiers.

| Layer | Choice |
| --- | --- |
| Admin UI | React 18, React Router 6, Vite 6, styled-components, Recharts |
| Company hosting | Firebase Hosting for production |
| Previews | Vercel preview deployments, plus a few shared server routes |
| Auth and data | Firebase Auth, Cloud Firestore, Cloud Storage |
| Scheduled work | Cloud Functions for Firebase (Node 22): book sync, close jobs, digests, watchdogs |
| MCP servers | TypeScript, Node 20+, the MCP SDK, Express, Zod, Firebase Admin |
| Email | SendGrid for transactional mail |
| Books | QuickBooks Online, the book of record |
| Clinical systems | SimplePractice and Clerie, used as billing and scheduling sources. This showcase has no chart access |
| CRM and phone | HubSpot import, RingCentral |
| Procedures | Trainual, linked from the admin home |
| Agents | Grok bots, Slack, a Relay webhook, amy-mcp, bob-mcp |

The company site and the marketing site are different hosting targets. A deploy of one must not overwrite the other.

## Screenshots

These are wireframe placeholders. Drop redacted captures on top of them later. See [docs/screenshots/README.md](docs/screenshots/README.md).

![AMY admin home, wireframe placeholder](docs/screenshots/admin-home.svg)

![Close queue, wireframe placeholder](docs/screenshots/finance-close.svg)

![Bot fleet, wireframe placeholder](docs/screenshots/bot-fleet.svg)

## Links

- Company site: [https://zendo.company](https://zendo.company)
- Marketing site: [https://zendo.health](https://zendo.health)
- Architecture, with diagrams: [ARCHITECTURE.md](ARCHITECTURE.md)
- Operating system: [docs/ZOS.md](docs/ZOS.md)
- Example skills and routines: [bots/skills](bots/skills), [bots/routines](bots/routines)
- Illustrative code: [examples](examples)
- License: [MIT](LICENSE)

## How to read this

1. This page, for the shape of the product.
2. [ARCHITECTURE.md](ARCHITECTURE.md), for the app and the bot fleet. The bot diagram is the centerpiece.
3. [docs/ZOS.md](docs/ZOS.md), for the rules a bot is expected to follow.
4. One skill in [bots/skills](bots/skills), then the matching routine in [bots/routines](bots/routines).
5. [examples](examples), for the shape of an MCP tool, a deny-by-default rules file, a close watchdog, and a handoff parser.

## Publish this as its own repository

This directory is the whole public project.

1. Create an empty repository.
2. Copy the **contents** of `showcase/` into that repository, so `README.md` is at the root.
3. Run a secret scanner over the copy and read the diff.
4. Make that copy the first commit. Leave the private application repository, and its history, where it is.

There is nothing to deploy here.
