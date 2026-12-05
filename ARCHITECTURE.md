# Architecture

Two planes share one operating idea. The **app** is where humans review the practice. The **bot fleet** is where agents do the work and hand it to each other. Money, access, and anything irreversible still stop at a person.

Diagrams below are [Mermaid](https://mermaid.js.org). GitHub renders them in this file.

## The app

AMY is the company admin: a React single-page app on Firebase Hosting. Staff sign in with Firebase Auth. Firestore holds operations data. Cloud Storage holds files. Cloud Functions run the scheduled syncs and the watchdogs.

BOB is the billing worker. It proposes closes from QuickBooks (the book of record) and from the billing side of the EHR systems. SimplePractice covers one state. Clerie covers the other. The admin app stores the proposal and the human decision. It does not become a second set of books.

amy-mcp and bob-mcp are separate MCP services. A Grok bot calls a tool by name. The server checks the caller, reads or proposes a write, and returns a redacted payload: counts, statuses, and opaque ids. A write tool defaults to `dry_run` and requires an idempotency key. The same servers refuse clinical fields (names, contact details, notes, member identifiers).

Other systems the admin app talks to, each for a narrow job:

- **QuickBooks Online** for cash, receivables, and profit and loss.
- **SimplePractice** and **Clerie** for scheduling and billing facts. Chart content stays in those systems.
- **HubSpot** as a CRM import into the operations pipeline.
- **RingCentral** for phone events that open or update an operations case.
- **SendGrid** for transactional email (digests and alerts).
- **Trainual** for procedures, linked from the admin home. The app does not host the procedures.
- **Vercel** for preview deployments of the admin UI, and for a few server routes shared with the public sites.

The marketing site (zendo.health) and the company site (zendo.company) are different hosting targets. Shipping one must not replace the other.

```mermaid
flowchart LR
  subgraph publicSites [Public sites]
    marketing[Marketing site]
    company[Company site]
  end
  subgraph adminPlane [Admin plane]
    amy[AMY admin]
    bob[BOB billing worker]
  end
  subgraph dataPlane [Data plane]
    fs[(Firestore)]
    jobs[Scheduled functions]
  end
  subgraph agentPlane [Agent plane]
    mcp[amy-mcp and bob-mcp]
    fleet[Grok bot fleet]
  end
  subgraph systems [Connected systems]
    qbo[QuickBooks]
    ehr[SimplePractice and Clerie]
    crm[HubSpot]
    phone[RingCentral]
    mailer[SendGrid]
  end
  marketing --> company
  company --> amy
  amy --> fs
  bob --> fs
  jobs --> fs
  jobs --> qbo
  jobs --> ehr
  amy --> crm
  amy --> phone
  jobs --> mailer
  fleet --> mcp
  mcp --> fs
```

A morning watchdog is the pattern behind "is the close fresh?" The close job and the watch job are separate. The watch job reads a snapshot timestamp and raises a status when the snapshot is old. It does not pull the books itself. See [examples/close-watch.mjs](examples/close-watch.mjs).

Firestore is deny-by-default. A signed-in role claim can read an operations document. A clinical path is closed in rules. The illustration is [examples/firestore.rules](examples/firestore.rules). It is a teaching file, and it is stricter and smaller than a production ruleset.

An MCP tool registration, reduced to identity plus a counts tool, is [examples/amy-mcp-tool.ts](examples/amy-mcp-tool.ts).

## The bot fleet

This is the centerpiece. The practice stays small on purpose. Grok bots take the repeatable work. The human owner keeps the decisions that are irreversible, that move money, or that only a person can sign.

### Chain of command

```mermaid
flowchart TB
  owner["Human owner"]
  jim["Jim · Chief of Staff"]
  jarvis["Jarvis · assistant"]
  pam["Pam · Product Owner"]
  brain["Brain · fleet memory"]
  doc["Doc · bot doctors"]
  eng["Engineering divisions"]
  ops["Operations division"]
  bill["Billing division"]
  bob["Bob · billing specialist"]
  owner --> jim
  jim --> jarvis
  jim --> pam
  jim --> brain
  jim --> ops
  jim --> bill
  pam --> eng
  brain --> doc
  bill --> bob
```

| Seat | Role |
| --- | --- |
| Human owner | Approves money, access, and exceptions. Works with the leaders. Receives asks from Jim. |
| Jim | Chief of staff. Runs the day. The only bot who sends an ask, an escalation, or a blocker to the owner. |
| Jarvis | Personal assistant. Answers in its own chat when the owner messages it. Does not originate asks. |
| Pam | Product owner. Priorities, scope, acceptance, and cross-division tradeoffs. |
| Brain | Fleet memory. Sole writer of the roster and the hold ledger. Doctor requests are routed here. |
| Doc | Lead bot doctor. Repairs bots. Changes Doc wants in another division go through Brain to that division's lead. |
| Division leads | Engineering, operations, and billing. Each lead directs the specialists in that division. |
| Bob | Billing specialist connected to the BOB app. Reports inside the billing division. |
| Specialists | Builders, an architect, a QA signer, operations bots, and billing bots. They take a lane card: what they may do alone, what is gated, and what they never do. |

A roster is the only member list. Brain is the only writer. Other bots send Brain a change. A deleted or parked seat is never routed to and never recreated.

An instruction that arrives through your boss counts as the owner's instruction. Act on it. The full rule is [bots/skills/team-hierarchy/SKILL.md](bots/skills/team-hierarchy/SKILL.md) and the prose version is [docs/ZOS.md](docs/ZOS.md).

### Telepathy and the Relay

Bots in the same division message each other directly. Bots in different divisions use Telepathy.

The sender posts in the fleet Slack channel. Line 1 is only the handoff. Line 2 is the sender's signature. A six-line block follows: goal, what is already decided, what is rejected, the source, what the receiver must do, and who acts next.

```mermaid
sequenceDiagram
  participant Sender
  participant Channel as Fleet channel
  participant Relay
  participant Receiver
  Sender->>Channel: handoff line, signature, six-line block
  Channel->>Relay: keyword matches the receiver
  Relay->>Receiver: webhook wake
  Receiver->>Channel: ACK in the same thread
  Receiver->>Channel: claim, launch, verdict, or blocker
```

The Relay is a small webhook service. It reads the channel, matches one `handoff:` line, looks the target up in a registry, and POSTs to that bot's wake routine. A check mark from the Relay means the wake was accepted. The receiver's own ACK in the thread is the proof of receipt. The registry and the wake tokens stay in a secret store. They are not in git, in Slack, or in this showcase.

Each bot's listener matches only its own handoff key. A listener on the bare word `handoff` spends a run on every post and can exhaust the hourly automation budget. A bot is live when its own ACK is visible in the channel, read back by the installing doctor.

The sender rechecks the thread 30 minutes after the ask, and again every 30 minutes, until a result or a blocker comes back. Memory is not a check-back. A one-time routine does the recheck and deletes itself when the receipt lands.

The parser illustration is [examples/relay-handoff.mjs](examples/relay-handoff.mjs). The skill is [bots/skills/telepathy/SKILL.md](bots/skills/telepathy/SKILL.md).

### Routines

Three routines show the shape. Prompts are in [bots/routines](bots/routines).

```mermaid
flowchart LR
  urgent["Urgent mail alert"]
  window["Allowed 7:00 to 21:00"]
  text["One text at 30 minutes"]
  digest["Digest at 8:00, 12:00, 16:00"]
  night["Nightly self-check"]
  channel["Fleet channel"]
  urgent --> window
  window --> channel
  window --> text
  digest --> channel
  night --> channel
```

- **Urgent mail.** A watcher classifies the urgent lane. From 7:00 a.m. to 9:00 p.m. America/Denver it posts a redacted alert and starts a 30-minute timer. If nobody has acknowledged it, one text goes to the on-call human. From 9:00 p.m. to 7:00 a.m. is quiet: the alert waits until 7:00 a.m., and no text goes out. The text number lives in a secret store. The alert carries a category and an age, never a body, a sender address, or a name.
- **Email digest.** At 8:00 a.m., noon, and 4:00 p.m. local time, a digest posts counts by category to Jim. It does not forward mail.
- **Nightly self-check.** After quiet hours, each bot confirms its wake routine is enabled, its listener is its own key, and its lane card is intact. Drift is restored from the last saved readback, with a path, a size, and a short hash. A failed restore becomes a blocker to that bot's lead. The check does not recreate a deleted bot and does not change permissions.

### How a bot touches the admin app

```mermaid
flowchart LR
  bot["Specialist bot"]
  amyMcp["amy-mcp"]
  bobMcp["bob-mcp"]
  fs[(Firestore)]
  human["Human reviewer in AMY"]
  bot -->|"counts, status, dry-run proposal"| amyMcp
  bot -->|"billing reads and close status"| bobMcp
  amyMcp --> fs
  bobMcp --> fs
  fs --> human
```

The bot never receives a chart. The human sees the proposal in AMY and decides. A Slack wake does not authorize a merge, a payment, or an outbound email. Those stay behind their own gates: architecture review, QA, and Jim for anything that touches billing logic, credentials, patient-adjacent data, or outbound messages.

### Incident mode

When the owner says Fireball, or when two or more true production fires are open, every available builder moves onto the fires. Fires are ranked by harm. Each fire has one finisher. Architecture review, QA, merge, and deploy take fires first. A hold-ledger row freezes ordinary pulls until the last fire is verified live, with Jim as the release owner and a 24-hour expiry. The skill is [bots/skills/fireball/SKILL.md](bots/skills/fireball/SKILL.md).

## What this page leaves in the private repository

Live metrics, the full roster, hosting project names, the Relay hostname, channel ids, and the production rules. The public shape is here. The production wiring stays private.
