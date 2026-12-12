# Production handoff for the public dashboard

**NO-GO.** The candidate and recovery archive passed local checks. Production
consumer wiring, the private source transition, and approval to withdraw
historical URLs are outstanding. Live settings, schedules, GitHub Pages and
the Neon API were left alone.

## Configuration to apply only after approval

| Component | Source and settings | Cutover contract |
| --- | --- | --- |
| Hosted Telegram | `market-intelligence-telegram-bot/main.py`, `load_settings`, `fetch_latest_report`, `fetch_report_markdown`, `report_links_markup`. Set `TG_REPORT_URL=https://wkyjim.github.io/market-dashboard/data/public-market-report.md` with the approved adapter. Retain the current `TG_DASHBOARD_URL`, `MARKET_API_BASE_URL` and cache TTL. | Derive the structured sibling `data/public-market-report.json` from the configured project's base URL. Run `telegram_public_report.load_public_report` on cache miss in public mode. Full Report links and notification reads use the same public Markdown. The pair must agree on edition and market cutoff. Restore the old URL and parser together on rollback. |
| Local Telegram reader | `src/db_builder/telegram_bot.py`, `latest_report_path` and `read_report`, existing `TG_REPORT_PATH` / `LATEST_REPORT_PATH` precedence | Keep this existing internal-file consumer on its approved local path. It has no public Markdown dependency. |
| Dedicated publisher | `scripts/publish_report_agent_release.py`, `asset_check`, `_await_pointer`, and post-pointer verification. Keep `--base-url https://wkyjim.github.io/market-dashboard/` and the independent `AEGIS_PUBLICATION_AUTHORIZED` gate. | Proposed opt-in `--public-report-seal <local path>`. Before activation verify the actual internal bytes against the existing manifest. After activation use the approved public edition and exact public digests through the existing bounded HTTP retry transport. |
| Recurring publisher | `scripts/auto_publish_release.py` and `src/db_builder/market_intelligence/auto_publication.py`, `AutoPublisher.check_assets` and `check_live`. Keep the same base URL and the independent `AEGIS_RECURRING_PUBLICATION_AUTHORIZED` gate. | Proposed opt-in `--public-report-seal <local path>`, passed into the existing `asset_checker` and `live_checker` injection points. Verify internal assets locally before activation, then the public pair over HTTP. Preserve the existing failure and rollback behavior. |

These are proposed production bindings. The adapters and seal functions are
executable in review, and the production entry points have yet to be wired.
In both publishers, the expected public edition must come from the approved
internal release used by the exporter. Generate the local seal with
`seal_public_artifact`, load it with `read_trusted_seal`, and pass its digests
to `verify_public_assets`. Keep canonical internal checksums distinct from
public output checksums. Never use a public HTTP response as the source of
the trusted checksums.

Telegram's existing notification hash is SHA-256 over the fetched Markdown
encoded as UTF-8. Changing report URLs will generally change that hash even
for the same market edition. Preserve the old `REPORT_HASH_STATE_PATH` for
rollback. At approval, decide whether the first new-format report should
notify or whether to seed a separate state file with the verified public
Markdown hash. The public adapter retains summary, market observations,
positioning, sector table, flows, news, approved ideas and risks. It withholds
internal audit prose and unpublished recommendations. Legacy sector-extremes
prose and signal changes have no equivalent in this candidate and require a
presentation decision.

## Keep internal files off public Git and Pages

The current repository is public and historical releases are already in its
Git history. Removing those paths from Pages will leave the historical Git
objects accessible. Treat any cleanup of that exposure as separate work
requiring approval. For future editions, keep the complete internal report,
release manifests and source snapshots in the existing protected publisher
workspace and recovery storage.

The exporter supports `INVESTOR_CANONICAL_DATA_DIR` for exact approved release
files in that workspace. The directory holds the existing pointer and its
sealed release files. Source files still undergo exact checksum validation.
Use the existing local native JSON export as the second build argument and
reuse the current market API base URL. Build before public activation, retain
the local seal, and hand only approved static output to the existing Pages
workflow. Update the workflow to package that output rather than read raw
release files from public Git. This production wiring remains approval-gated.
Do not set `INVESTOR_PAGES_CUTOVER_APPROVED=1` until the hooked publisher paths,
new Telegram configuration, and route dispositions are approved and rehearsed.

## Recovery from the actual deployed artifact

GitHub identified deployment **8494805335**, workflow run **48970858227**,
artifact **16615720048**, and deployed revision
`569baaf545a3a40806b7b2a0d2b2642e80bae186`. The downloaded ZIP was
**5,866,907 bytes**, with SHA-256
`1d5b747bf6dd6146d885d941c9c4bf99a22dc61ee7823b52d44583269f64fbfa`,
matching GitHub artifact metadata. ZIP and nested TAR passed
integrity and inventory checks. Of 67 files, 66 matched exact files in that
Git revision. Generated `config.js` matched the live response. The home page
and all 17 legacy URLs matched live bytes. The restored release pointer,
internal manifest digests, and legacy Markdown alias reconciled.

All 67 files from the downloaded artifact were restored in an isolated
loopback directory and fetched byte-for-byte. The hash-verified archive, restored
files and metadata are retained outside the candidate and outside Git. The
archive contains previously exposed internal files and is restricted to
rollback use. No production or GitHub Pages redeployment was performed.

For an approved rollback, verify the recorded archive SHA, recover the
verified static root, upload that root as the Pages artifact in an authorized
rollback workflow run, and restore the previous Telegram and publisher
settings together. Verify root and configuration plus the legacy pointer,
Markdown and raw asset checks before reopening traffic. An actual Pages
restore remains unverified under the current no-deploy instruction.

## Approval checklist

- Approve private handling of future source releases, source-to-candidate
  wiring, and the trusted local checksum handoff for both publishers.
- Approve Telegram settings and presentation, plus historical route and cache
  handling. The [historical URL matrix](historical-url-disposition.csv) lists
  the 11 retirement candidates. The four migration routes remain separately
  gated.
- Approve the rollback workflow and a controlled Pages restoration test.
- Approve cutover separately. No schedules or live settings are changed here.
