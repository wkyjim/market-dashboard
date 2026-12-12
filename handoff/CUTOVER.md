# Daily publication cutover

The [offline acceptance record](PRE-CUTOVER.md) adds the secondary
recovery location, the publisher disable order and the Telegram comparison.

**Production NO-GO pending approval and a live rehearsal.** Two consecutive
public-only report updates passed locally. No live settings or jobs changed.

## Existing automation

- The staged DB_builder job in scripts/auto_macro_db.ps1 runs
  scripts/run_staged_market_intelligence.py. Recurring publication is
  separately authorized. The older hourly_ai_macro_run.py publish mode
  can still push legacy files if enabled.
- Both auto_publish_release.py and publish_report_agent_release.py call
  ReleaseManager.publish_versioned. It stages raw assets in Git and
  rewrites the pointer and legacy latest-report.md alias. Bypass these
  write paths in public-only mode. A Pages allowlist alone cannot stop a
  legacy publisher from exposing the files in public Git.
- The new Pages workflow assembles only the committed public-site tree. It
  refuses raw files, broken archive links and incompatible report editions.
  It checks the existing public market API configuration. It receives
  neither the private manifests nor the native feed token.

## Cutover order

1. **Verify escrow.** Check the ZIP under DB_builder's gitignored
   outputs/rollback-escrow/569baaf folder against its SHA256SUMS. RESTORE.md
   and evidence.json are alongside it. The exact 67-file archive was
   restored locally and is independent of Actions expiration. Keep a copy
   in approved backup storage before going live. A live Pages restore still
   needs approval.
2. **Prepare consumers.** Follow PRODUCTION.md for the Telegram settings and
   both publisher bindings. Use the existing hosted Telegram transport and
   cache, and reject mixed public Markdown and JSON editions. Keep the old
   consumer settings for rollback. Approve notification-state handling.
   The local Telegram reader retains its private source.
3. **Stage the initial Pages tree.** Seed public-site with the approved
   dashboard, public report pair and archives. Validate the tree with the
   assemble command below. The sealed preview has an empty API endpoint.
   Before production approve a seed build using the existing production
   MARKET_API_BASE_URL, verify the API lookup, and freeze those static
   bytes as the daily baseline.
4. **Wire the publication stage.** Replace the public Git write stage after
   research QC. From the dashboard checkout, call the prepare command
   below. Recurring mode invokes the existing read-only
   AutoPublisher.validate gate. Dedicated mode omits the run-directory
   argument only after its existing authorization and private staged-release
   checks pass. Both modes verify exact private release checksums. The
   exporter leaves the private archive, staged release, and internal
   latest-report.md intact. It writes a prepared site and a separate private
   seal outside the public tree.
5. **Authorize Pages, Telegram and URL changes together.** Rehearse first on
   the approved isolated deployment target. Approve the four migration
   routes, 11 retirement dispositions, and the Pages and hosted Telegram
   switch in one window. Keep legacy publisher writes disabled. Set the
   existing INVESTOR_PAGES_CUTOVER_APPROVED control to 1 only after
   approval. Commit the approved public-site tree for the initial
   activation. For each later edition use the stage command below in the
   clean, dedicated publisher checkout. It verifies the private seal and
   stages only the Markdown, JSON and dated archive updates. The existing
   publisher handles the commit and normal push. The private seal stays
   with the publisher.
6. **Verify before declaring success.** Use the existing bounded publisher
   transport with read_trusted_seal and verify_public_assets to check the
   live public pair against its private SHA-256 and expected edition.
   Confirm dashboard, archive, Telegram and approved legacy URL behavior.
   A build or push alone is insufficient. Record the deployed commit and
   verification in the existing private publication location.
7. **Roll back on failure.** Stop further releases, then revert the failed
   public commit. For a first-cutover failure, redeploy the approved previous
   root using the escrowed archive and restore the old consumer settings
   together. Verify root, config, legacy pointer, Markdown and publisher
   checks before resuming. The old backup is only for rollback.

From the dashboard checkout, using existing approved private inputs:

    python handoff/daily_publication.py assemble public-site _site --require-market-api
    python handoff/daily_publication.py prepare --run-dir $ApprovedRun --stage $ApprovedStage --private-data $PrivateCanonicalData --native $LocalNativeExport --previous-site public-site --output $PrivateBundle
    python handoff/daily_publication.py stage $PublisherCheckout $PrivateBundle

## Evidence

Two staged fixtures passed the recurring validator and exporter, followed by
two local Git updates and Pages assembly. Each commit changed exactly the
public Markdown, JSON, and new dated archive. The 17-file baseline grew to
18 and then 19 files. Dashboard bytes and prior dated archives stayed
unchanged. The second edition linked to the first. Private file hashes were
unchanged and both public seals verified. Raw release files were absent from
both staged deployments. No push or deployment was performed.
