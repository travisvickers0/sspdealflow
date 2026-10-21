---
name: SSP Dashboard ownership
description: Relationship to the upstream lead-management app.
---

The user controls sspdashboard.com as a separate application and can make code changes there.

**Why:** The user confirmed ownership when discussing automatically importing new dashboard leads into this site's admin review queue.

**How to apply:** A direct server-to-server integration is an option; do not assume SSP Dashboard is an unmodifiable third-party service. Access to this workspace does not imply access to that app's source.

Dashboard intake must create private pending queue items, never automatically publish listings or backfill historical records. Use source project UUIDs for deduplication and an explicit field allowlist; internal financial fields and documents are excluded by default.

**Why:** The user's integration handoff explicitly sets these privacy and publication boundaries. The upstream repository is a separately maintained snapshot and may lag the dashboard workspace.

**How to apply:** Require deliberate admin publication, preserve local creation during delivery outages, and agree on source creation paths before activating delivery. Treat supplied current-workspace excerpts as potentially newer than GitHub.

Import actual newly created LEAD projects, including manual and bulk creation, not all tracked bids. Tracked-bid records are not eligible merely because they exist.

**Why:** The user said all lead projects are fine but not all tracked bids, because not all are winning houses.

**How to apply:** Trigger on project creation rather than tracked-bid creation. For bid-origin projects, verify a winning purchase before delivery; do not assume promotion alone proves a win. Preserve the no-historical-backfill boundary.
