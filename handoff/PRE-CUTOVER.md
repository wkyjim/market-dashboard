# Offline pre-cutover acceptance

Production remains **NO-GO** pending an approved live rehearsal and cutover.

## Second recovery copy

The 5,866,907-byte archive is also stored outside the OneDrive workspace in
`%USERPROFILE%\.codex\private-backups\AEGIS\569baaf`. The copied archive
inherits a Windows ACL restricted to the current account. ZIP integrity and
SHA-256 match the original 67-file archive:

    1d5b747bf6dd6146d885d941c9c4bf99a22dc61ee7823b52d44583269f64fbfa

The archive, SHA256SUMS, RESTORE.md and evidence.json are stored together.
Neither local copy expires with GitHub Actions. Both are on the same host
and volume. No independent-volume or off-host backup was available.

## Publisher activation and disable order

1. Keep research staging running. Before Pages activation, stop and drain
   legacy Git writes from auto_publish_release.py, publish_report_agent_release.py,
   publish_release.py and hourly_ai_macro_run.py's legacy publish mode.
   Confirm both existing authorization variables are unset or 0 for legacy
   invocations. Verify the scheduled command uses staged research and does
   not pass legacy publish or notify flags. Keep legacy write access disabled
   after cutover. Separate the approved public-only invocation from the old
   Git writer permissions.
2. Approve the scoped publisher wiring in CUTOVER.md and the Telegram
   opt-in. The dedicated prepare path was independently exercised against the
   same signed input as the recurring rehearsal. The report-only artifacts
   matched byte-for-byte. The recurring path retains its stage validator.
   The dedicated path must retain its separate authorization and staged
   manifest validation.
3. Approve and seed the API-configured public-site tree. The approved
   17-file preview passed its existing SHA-256 inventory. Its preview API
   setting is empty. The separate staging fixture passed with the existing
   production Neon-backed endpoint, verified against recovered config.js.
4. Approve Pages activation and the historical URL outcomes, then switch
   the hosted Telegram reader and the scoped report publisher together.
   The current Pages workflow uploads the checkout, while the proposed
   workflow uploads only _site assembled from public-site. An isolated raw
   legacy write outside public-site did not reach _site. Pages isolation
   cannot prevent a raw push from becoming visible in public Git. Keep the
   old Git writers disabled. Review the four consumer migrations and
   eleven retirement candidates in the existing disposition matrices.

## Telegram comparison

Compared the recovered deployed Markdown with the approved public pair using
the existing parser and interactive formatters. No notifications were sent.

| Behavior | Existing | Prepared public mode |
| --- | --- | --- |
| Research and formatting | 33 Markdown sections, 11 market rows, 11 sectors, one news item | 8 readable sections, 23 market rows, 11 sectors, ten news items available to the bot. Existing interactive HTML and formatting bounds passed on this edition. Internal detail is withheld. |
| Attribution | Legacy news parser carries headline and extracted summary fields | Public headlines carry the supplied publisher name, timestamp and original URL in the formatted summary. |
| Timing | The caller triggers morning, EOD and report-update endpoints | Preserve caller timing. Public scheduled text carries the HKT send time and distinct research edition. No scheduler change is part of this handoff. |
| Duplicate behavior | An unchanged Markdown hash suppresses a repeat. Reset state can send once. | Use a persistent last-notified edition. Seed it for an already announced edition or approve an intentional first send. Record state only after a successful send. An authorized force can resend the same edition, while an older edition stays blocked. Serialize report-update calls or verify the existing publisher's single-writer guarantee before enabling them. |
| Stale behavior | Scheduled code fetches Markdown and can render an older report | An interactive historical edition is labelled. A scheduled send must provide the edition confirmed by the publisher and withholds a stale flag, older edition or mixed Markdown/JSON. |
| Failure behavior | Transport failure returns the existing report service error | Withhold sends and preserve prior state on transport, parsing or reconciliation failure. Wire the existing 502 mapping for public-read failures. |

The proposed scheduled formatter was checked for morning, EOD and update
messages. Unsupported internal audit sections, legacy strongest/most-cautious
sector prose and signal changes stay withheld. Production integration must
bind the authenticated notification call to the edition already verified
by the publisher. The simulation supplied that value directly and used a
mock sender. Approve the presentation changes and private notification
state before wiring the live bot.

## Commands and live validation after separate approval

For a normal failed daily change, create a revert of the known failed
public-site commit and use the existing approved branch push:

    git revert <failed-public-site-commit>
    git push origin main

For a failed first cutover, verify and unpack the recovered artifact outside
Git:

    Get-FileHash -Algorithm SHA256 $VerifiedRecoveryZip
    Expand-Archive -LiteralPath $VerifiedRecoveryZip -DestinationPath $EmptyProtectedZipDirectory
    tar -xf "$EmptyProtectedZipDirectory/artifact.tar" -C $EmptyProtectedPagesRoot

Upload that exact root in the separately authorized rollback workflow run
and restore the previous consumer settings in the same window. That Pages
activation has not been rehearsed against production. Keep
INVESTOR_PAGES_CUTOVER_APPROVED unset until the rollback workflow, publisher
migration, Telegram behavior and URL dispositions are all approved.

After deployment, check the live dashboard shell and Neon API route, both
public report hashes and edition, archive link, approved outcomes for all 17
legacy routes, and one controlled Telegram delivery. Check a second daily
cycle for static dashboard continuity and duplicate suppression.
