repo: travisvickers0/sspdealflow
branch: main
path: client/src

## Last sync

date: 2026-08-18T18:21:35Z

### Updated in this project

- Read the live route table, design tokens, and Track Record implementation to plan the rebuild merge.
- Confirmed the design in this project uses only tokens already defined in `client/src/index.css`.
- Identified three routes that do not exist upstream yet: About, Development, Submit a Deal.

## Screen map

| Project screen (SSP Deal Flow.dc.html) | Repo files |
|---|---|
| Home | client/src/pages/Home.tsx |
| About | none — new route |
| Track Record | client/src/pages/TrackRecord.tsx, shared/schema.ts (closedDeals) |
| Deals marketplace | client/src/pages/Properties.tsx |
| Deal detail (dark) | client/src/pages/PropertyDetail.tsx |
| How It Works | client/src/pages/HowItWorks.tsx |
| Development | none — new route |
| Submit a Deal | none — new route |
| Request Access | client/src/pages/Qualify.tsx |
| Contact | client/src/pages/Contact.tsx |
| Nav + footer | client/src/components/Layout.tsx |
| Route table | client/src/App.tsx |
| Design tokens | client/src/index.css, DESIGN_SYSTEM.md |
