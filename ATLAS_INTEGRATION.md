# Atlas HQ — development handoff

Base: brooklynnbk/Claude, branch claude/personal-app-calendar-habits-orders-6aixpb, snapshot c2a3d39861ee6c7a620915d520ec3fc1a60bbb6f (as shown in GitHub when retrieved).

## Phase 1
- Atlas HQ branding, app title and home-screen manifest.
- Subtle forest/teal accent palette; original installed app icon retained.
- Read-only Daily Focus card based on the existing task, order and scheduled-habit responses. No additional data transfer, no new API requests; reuses the same page state.
- Atlas Wellness identity in the existing Claude-powered health coach. No new provider, model change, database migration or additional access.
- Existing auth, order workflows, Netlify store, backups and coach history retained.

## Phase 2: Instagram order intake (not connected yet)
Use a Meta-authorized professional-account integration. Before development, verify current Meta API access, account type, scopes, and review requirements. Run a webhook receiver with verified request signatures, event replay protection, durable retry/idempotency, and a business-only data context. Extract structured order candidates from relevant recent conversation messages with evidence, not quotes guessed from product prices. Keep pending orders separate from production and revenue totals until reviewed. Include customer handle, line items, quantities, size/finish, agreed total, due date and payment evidence. Leave missing values unknown and prevent duplicate records from updated messages. Preserve the original manually entered order path and existing production status semantics.

Start with owner review and explicit approval; enable unattended creation of clearly confirmed orders only after the owner validates results. Do not send replies, change production states or mark payments verified on customer claims. Store minimal customer data, keep Meta/API secrets server-side, and isolate health data from all business automation.

## Release workflow
Apply this patch to a new branch based on the source branch, not main. Run npm ci, npm run typecheck, npm test, npm run build. Review desktop/mobile on a staging deployment with test data, not the live Blob store. Back up the live app before a release; review and merge only after approval. No production deployment or remote commit has been made by this patch.
