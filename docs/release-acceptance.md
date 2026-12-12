# Investor dashboard release acceptance

## Visual and presentation checks

Chrome screenshots at 1440, 820 and 390 pixels were inspected for brand treatment,
information hierarchy, spacing and type. The nine navigation tabs now fit at
all three sizes. Narrow tables scroll inside their labelled regions. The
market history panel replaces its empty state when a chart loads. The
browser smoke test also opened market history, checked empty states, exercised
calendar and news filters, and verified the old navigation anchors.

Headlines show publisher and publication time. Calendar estimates remain
tentative. The published ideas list is empty for the selected report. The five
quantified records appear under Investment Records with their authoritative
verdicts and scenario values, distinct from published recommendations. The sector
dashboard identifies ETF returns as performance proxies.

## Historical URL compatibility matrix

**Transition update.** Keep the production `/data/latest-report.md` URL and
response unchanged. The isolated exporter adds `data/public-market-report.md`,
`data/public-market-report.json` and daily public Markdown archives. The
historical audit below records earlier proposed dispositions. It does not
authorize any URL change.

### Naming transition checks

| Consumer | Result |
| --- | --- |
| Investor dashboard | Chrome loaded the named JSON and Markdown, opened archived editions through their public links, and withheld Markdown when its edition timestamp disagreed with the JSON. |
| Hosted Telegram | The unchanged live URL was read and parsed by the existing bot. A subsequent read reused its report cache. No messages were sent. |
| Local Telegram | The unchanged internal Markdown was read through the existing local reader. |
| Dedicated and recurring publishers | Their existing read-only checks verified the live pointer, versioned report and structured data, and legacy Markdown checksum. |
| Local readiness and scheduled readers | Readiness accepted a fresh checkout with Windows `core.autocrlf=true` after sealed paths were marked `-text`. The exporter hashes exact Git blob bytes from one pinned commit. Existing internal files were left untouched and no scheduled jobs were run. |
| Neon-backed market API | The existing market history request rendered a chart in Chrome from the staged dashboard. No API code changed. |

Final rehearsal checked 17 legacy URLs against production and pinned Git bytes.
A local compatibility overlay served those exact legacy responses beside the
new artifact. The standalone 15-file artifact excludes those legacy assets,
some of which contain internal diagnostics. The overlay was a loopback test,
and the existing production routes must continue to serve those responses
before this artifact can replace Pages.

GitHub recorded successful Pages deployment of `569baaf545a3a40806b7b2a0d2b2642e80bae186`.
The audit probed the union of the deployed Git tree, local Git path history,
the Pages root and generated runtime configuration. Of 80 canonical paths
tested, 68 returned HTTP 200 and 12 returned 404. For the live paths the proposed
dispositions are 7 preserve, 1 redirect and 60 retire after approval. Arbitrary
query strings, fragments and unindexed external links are outside that count.

> **SUPERSEDED — documentation only, no URL action.** This 80-canonical-path audit (7 preserve / 1
> redirect / 60 retire of live paths; 68 x 200 / 12 x 404) is superseded by the single machine-readable
> inventory `handoff/historical-url-disposition-17.csv` (**2 `PRESERVE_PUBLIC`, 4
> `MIGRATE_CONSUMER_FIRST`, 11 `RETIRE_AFTER_APPROVAL` = 17 rows**), with rules and evidence in
> `handoff/PHASE2_PUBLICATION_RULES.md`. Retained as history; it authorises nothing. No URL was retired,
> redirected or added.

| URL or family | Known consumers and references | Proposed disposition |
| --- | --- | --- |
| Site root, `index.html`, `config.js`, original AEGIS PNGs and `.nojekyll` | Dashboard shell, runtime build, Telegram dashboard link and public GitHub README | **PRESERVE**. The artifact retains each file path. The root serves the index. |
| Existing `#overview`, `#cross-asset`, `#short-positioning`, `#report` and `#explorer` | Dashboard navigation, bookmarks and documentation | **PRESERVE**. Existing anchors resolve in the candidate. |
| `legacy/reports/market-intelligence-report-2026-11-08.html` | Archived research report | **REDIRECT** to a reviewed replacement for the same edition. The current archive feed does not include that edition. |
| `data/latest-report.md` | Telegram default `TG_REPORT_URL`, Report Agent publishers and external documentation | **PRESERVE** during transition. Keep the existing Markdown response byte-for-byte. |
| `data/latest-rule-report.md` and historical report Markdown | Report Agent publishers and historical dashboard navigation | Existing paths remain unchanged. Reassess with the affected consumers before any proposal. |
| `data/current-release.json` and versioned `report-data.json` / `release_manifest.json` | The live dashboard, release documentation and production publisher post-push verification | **RETIRE** only after the publisher verifies the allowlisted artifact through an approved replacement. The old publisher checks raw URLs and expected hashes. |
| Legacy `app.js`, `styles.css`, repository-only files, templates, snapshots and risk-layer files | Old page shell, repository documentation and authoring tooling | **RETIRE** after consumer migration and the final cache-window check. Retain repository history. |
| Historical candidates returning 404 | No live resource observed in this audit | **RETIRE** in the inventory only. No deployment change is proposed for these paths. |

The scoped Neon API source search found no direct dependency on the Pages
Markdown or release pointer. The Telegram consumer and publication verifier
were confirmed in source. Public GitHub documentation still lists the Pages
root and raw Markdown path. Search results cannot establish the absence of
other external links.

## Artifact dry run and cutover

The local private HTTPS handoff rehearsal accepted valid authentication and
rejected a missing token, invalid token, redirect and stale snapshot. The
eleven-file archive passed inventory, content exposure and seal verification.
It retains the three original PNG URLs without fetching those files in the
redesigned page. The entry HTML versions CSS, script, configuration and avatar
requests. The investor feed revalidates independently of those asset URLs.

The local switch and rollback rehearsal served the candidate under the
`/market-dashboard/` prefix, exercised HTTP 200 and 304 cache revalidation, and
restored the previous preview bytes. It also reproduced the two incompatible
production consumer paths as 404s in the candidate. No production rollback was
attempted. GitHub Actions listed one unexpired artifact for the deployed
revision during review. Its archive was not downloaded or restored.

**Production decision: NO-GO.** Before enabling the cutover:

1. Approve and configure the private native-feed handoff. Verify the actual
   endpoint in a non-production build.
2. Verify that the production handoff retains Telegram's Markdown URL and
   both publishers' verification responses during the transition.
3. Approve historical URL changes and the replacement for the legacy HTML
   edition. Validate the approved destinations under the Pages project prefix.
4. Confirm availability of the previous deployed Pages artifact or a tested
   rebuild at its deployed revision. Preserve its integrity before cutover.
   If feed, compatibility, or exposure checks fail, redeploy that approved
   prior artifact and leave the canonical release pointer in place.
5. Set `INVESTOR_PAGES_CUTOVER_APPROVED=1` only after the gates pass.
