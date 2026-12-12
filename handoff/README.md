# Legacy URL handoff

See the [final production handoff](PRODUCTION.md) for the exact consumer
settings, current production recovery evidence, and remaining approval gates.
The [daily cutover runbook](CUTOVER.md) supersedes its earlier Pages assembly
proposal and adds the public-only publication stage and rollback escrow.

The minimum-compatibility candidate adds `app.js` and `styles.css` from the
pinned Git commit. The other 15 candidate files match the approved artifact
byte-for-byte when built with its runtime configuration. The old JavaScript
still expects the old report URLs, so retaining it alone does not make a
cached legacy dashboard compatible with cutover.

## URL decisions

| Classification | Paths | Reason |
| --- | --- | --- |
| PRESERVE_PUBLIC | `app.js`, `styles.css` | Public static shell assets. Preserve their exact bytes for existing links and cached pages. |
| MIGRATE_CONSUMER_FIRST | `data/latest-report.md`, `data/current-release.json`, and the active versioned `latest-report.md` and `report-data.json` | Telegram, the old dashboard, and the publishers use the original Markdown, the release pointer, or exact hashes. Filtered files cannot satisfy those contracts at the old URLs. |
| RETIRE_AFTER_APPROVAL | `data/latest-rule-report.md`, the four public release manifest URLs, and the six older versioned Markdown and JSON URLs | These contain internal audit or release metadata. The publishers still need the internal files. Historical links need review and an approved same-edition archive where one exists. |
| SAFE_PUBLIC_REPLACEMENT | No in-place replacement among the audited URLs | The new report pair and dated public editions have distinct URLs. |

All 17 legacy URLs matched the pinned bytes on the existing domain during the
read-only rehearsal. The candidate served the two safe assets and withheld
the other 15. Existing Pages continues to serve those URLs until migration is
approved. The local rollback exercise restored all 17 responses and passed
the existing publisher's pointer and exact-byte verification.

## Proposed consumer changes

**Telegram.** Keep the existing legacy default and cache. In an approved
transition, use `load_public_report` in the cache-miss branch of
`fetch_latest_report` and pass the bot's existing `fetch_text_url` and
`parse_latest_report` functions. Point the Full Report button and the
change-notification Markdown reader at `data/public-market-report.md` at the
same cutover. The adapter checks the edition and cutoff before it gives
approved public values to the existing formatters. Exercise existing clients
with this opt-in behavior before changing defaults. The public projection
provides the sector table. The legacy strongest/most-cautious prose and
signal-changes section need an approved presentation decision if they are
required for parity.

**Publishers.** Keep internal manifest validation, hashes and rollback data.
Both the dedicated and recurring publishers currently use HTTP checks tied
to raw URLs. Change those checks only after approval. Use
`verify_public_assets` with their existing bounded HTTP transport. Supply the
expected edition and per-file SHA-256 values from the trusted build of the
approved public release. Reject any digest mismatch, mixed pair or unexpected
edition. Independently check internal staged assets before pointer
activation. After activation, poll for the matching public artifact and
invoke the existing rollback on failure. A trusted build seal must be made
available to the publisher at this boundary. A checksum fetched from the
same public endpoint as the payload is insufficient.

The two Python modules in this directory are local review adapters. They
are outside the Pages allowlist and have not been wired into either
production consumer.

## Cutover and rollback

1. Approve Telegram and publisher wiring and the trusted build-seal handoff.
   Verify the new consumer mode in staging, including publication order.
2. Approve the disposition of each withheld URL. Decide how old links and
   cached dashboard clients will be handled while the production domain stays
   the same.
3. Verify a recoverable previous production artifact and preserve the
   existing consumer settings. Keep the Pages cutover gate closed until
   approvals and verification are complete.
4. If the new report pair or any consumer check fails, redeploy the approved
   previous artifact and restore prior consumer settings together. Verify
   the old pointer, legacy Markdown and publisher checks before reopening
   traffic.

Production decision: **NO-GO**. The local artifact, adapters and rollback
passed rehearsal. The production wiring and URL dispositions still require
approval.
