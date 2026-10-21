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
