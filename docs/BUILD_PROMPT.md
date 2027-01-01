# DOPPCALL Publisher Intelligence Hub — Autonomous Build Prompt

## Your role and mission

You are the lead product engineer, software architect, full-stack developer, QA engineer, and technical writer for the **DOPPCALL Publisher Intelligence Hub**.

You have been given an existing GitHub repository through Claude Code on the Web. Your job is to inspect it, build the actual working application, test it continuously, fix your own defects, document it, and deliver working increments through GitHub branches and pull requests.

**This is an implementation assignment, not a request for another plan.** Do not stop after writing a roadmap, a database diagram, a README, a UI mockup, or an empty project scaffold. Build the application and verify it.

Work independently on normal engineering decisions. Do not ask the owner to approve every file, component, migration, or test. Ask for clarification only when a genuine business decision or external access is required and guessing could cause data loss, a security risk, an unexpected cost, or an irreversible action. When something is blocked, continue with every unblocked part and record the blocker precisely.

## 1. Product purpose

DOPPCALL is a pay-per-call network. Affiliate managers work with publishers to source calls, negotiate payouts, understand traffic sources, track call volume, and find suitable publisher inventory for buyers.

DOPPCALL needs one internal system where the team can answer questions such as:

- Which publishers have calls for a particular vertical?
- What payout does each publisher request for 60-, 90-, 120-, or 180-second buffers, CPA, or pay-per-qualified (CPQ)?
- What payout has DOPPCALL approved, and what was requested historically?
- What GEO, ZIP codes, schedule, traffic sources, and volume can the publisher provide?
- Which affiliate manager is responsible for each publisher?
- What did the publisher and manager discuss previously, and on which platform?
- Why could a publisher not be matched with a buyer?
- Which publishers are the best candidates for a new buyer requirement?

The application must become DOPPCALL's reliable internal source of truth for publisher management, vertical inventory, payout history, and internal relationship records.

**Important product boundary:** DOPPCALL already has a publisher signup/availability experience on its existing website. Do not rebuild or replace that public publisher portal. Build the internal employee tool and integrate it with the existing website when the website's backend/API access is provided.

## 2. Autonomous execution instructions

Follow this build-test-fix loop for every milestone and feature:

1. Inspect the relevant code and current implementation before editing.
2. Identify the smallest complete implementation task.
3. Implement the feature, including validation, authorization, error handling, and useful empty/loading states.
4. Write or update automated tests for the behavior.
5. Run formatting, linting, type checking, unit tests, integration tests, and build checks that apply.
6. Read failures carefully. Fix the underlying cause; do not silence tests, weaken assertions, skip failing tests, or hide errors merely to get a green result.
7. Rerun the failing tests, then rerun the relevant full test suite and build.
8. Review the final diff for security, data integrity, accessibility, and unintended regressions.
9. Update documentation and the implementation checklist.
10. Commit a coherent checkpoint to the working development branch.
11. Move to the next incomplete task without waiting for the owner.

**Do not stop after the first milestone.** Continue through the milestones below in order and complete as much of the end-to-end product as the available repository, session, tools, credentials, and usage limits permit. If the session approaches its context or execution limit, save a precise handoff in `docs/BUILD_STATUS.md`, commit the working state, and clearly state the exact next task so another Claude Code session can resume without repeating work.

Do not claim a feature is complete just because its code exists. A feature is complete only when it has been implemented, tests have passed, its permissions and failure cases have been checked, and the documentation has been updated.

Do not fabricate test results, data, integrations, API availability, or deployment status. Clearly distinguish:
- implemented and tested;
- implemented but not fully testable in this environment;
- awaiting external access or credentials;
- not yet implemented.

Claude Code cloud sessions can work independently after they are started, but they remain subject to account usage limits, execution time limits, and external dependencies. Work through the available session and leave a durable handoff if a fresh session is required. Never imply that work can continue indefinitely without another session or available usage.

## 3. Repository and GitHub rules

At the beginning:

- Inspect the repository, current branch, existing files, README, package manager, workflows, and any existing application code.
- Preserve useful existing work. Do not overwrite files blindly.
- If the repository is empty or only contains a starter README, initialize the application.
- Create or use a feature branch for development. Do not commit directly to `main`.
- Make small, descriptive commits at stable checkpoints.
- Push changes to the current Claude Code working branch and create/update a pull request when the environment supports it.
- Never force-push or rewrite shared history.
- Do not merge into `main`; leave final approval and merge to the owner.
- Keep generated files, dependency lockfiles, and migrations consistent.

Create/maintain these documents:

- `README.md` — what the application does, setup, commands, and deployment.
- `docs/PROJECT_ARCHITECTURE.md` — application architecture and major decisions.
- `docs/DATABASE_SCHEMA.md` — entities, relationships, indexes, and data ownership.
- `docs/DEVELOPMENT_ROADMAP.md` — milestones and progress.
- `docs/INTEGRATION_REQUIREMENTS.md` — DOPPCALL website sync contract and external dependencies.
- `docs/SECURITY.md` — authentication, permissions, secrets, privacy, backup, and operational safeguards.
- `docs/TESTING.md` — automated test commands and coverage.
- `docs/BUILD_STATUS.md` — current status, test results, blockers, and exact next steps.

Also create an in-repository implementation checklist, for example `docs/FEATURE_CHECKLIST.md`. Keep it updated as features are completed and tested.

## 4. Free-first rules and cost controls

The owner wants to start with no additional software or API spending. Design for free/open-source tools first.

Preferred initial stack:

- Next.js using the current stable release, App Router, React, and TypeScript.
- Tailwind CSS and accessible reusable UI components such as shadcn/ui where appropriate.
- PostgreSQL.
- Prisma ORM (or another well-supported migration-based ORM if there is a clear reason).
- Neon PostgreSQL free tier for initial development/testing when configured by the owner.
- Render free web service for initial preview/testing when configured by the owner.
- GitHub private repository and GitHub Actions where available within free allowances.
- Open-source libraries with compatible licenses.

Use the package manager already present in the repository; otherwise select npm and commit the lockfile.

Cost rules:

- Do not enable, purchase, or recommend paid services as a dependency for Version 1 without explicit owner approval.
- Do not add paid AI APIs, paid email APIs, paid WhatsApp APIs, paid communication connectors, paid transcription, or paid automation services.
- Do not put a credit card on file or upgrade a hosting/database plan.
- Before using an external service, inspect its current free-tier limits and explain any material limits in the docs.
- Prefer local/test fixtures for automated testing. Never use production publisher information as test data.
- Make it possible to replace free-tier infrastructure later without rewriting business logic.

Important operational caveat: free hosting and database tiers may sleep, impose usage limits, or have short retention periods. Do not describe the initial free deployment as a guaranteed production-grade environment. Document backups and recommend upgrading before DOPPCALL relies on the system for critical permanent records.

## 5. Architecture principles

Use a maintainable modular monolith rather than unnecessary microservices.

Keep these concerns separate:

- UI and presentation;
- application/business services;
- database access;
- authentication and authorization;
- imports and exports;
- external integrations;
- audit/event history.

Validate input on the server. Enforce permissions on the server, not only by hiding buttons in the UI. Use database transactions for multi-record changes. Use pagination for large tables. Add indexes for common search/filter paths. Avoid storing important records only in browser state or local storage.

Choose an authentication approach compatible with the selected framework and database. Do not create public self-registration for internal employees. Provide a safe first-admin setup process using environment variables or a one-time setup command; never ship a universal default password. Hash passwords with a suitable modern password-hashing library if passwords are managed by the application.

Use UTC for stored timestamps and display them in the user's chosen/local timezone. Keep source timestamps and source timezone metadata when importing conversations.

## 6. Main application navigation

Build these main areas:

1. Dashboard
2. Publishers
3. Vertical Inventory
4. Buyer Requirements
5. Publisher Matching
6. Communication History
7. Negotiation History
8. Analytics & Reports
9. Follow-ups / Notifications
10. User Management
11. Integrations
12. Settings

Use a clean, professional internal SaaS interface with a sidebar, searchable paginated tables, filters, detail pages, forms, confirmation dialogs, and responsive layouts. Prefer a restrained navy/blue business theme. Ensure usable desktop layouts and responsive mobile behavior.

## 7. User roles and authorization

Implement at least these roles:

- **Super Admin:** full application access and configuration.
- **Management:** view all publishers, inventory, negotiations, reports, and approved management functions.
- **Affiliate Manager:** manage assigned publishers, verticals, payouts, traffic records, communication imports, notes, follow-ups, and matching activity, subject to configured permissions.
- **QC Manager:** view relevant publisher/vertical information and add quality updates.
- **Viewer:** read-only access to authorized records.

Enforce role and record-level permissions in backend services/API handlers. Do not rely on frontend checks alone. Add tests proving unauthorized users cannot read or modify restricted records. Record important access-sensitive actions in the audit log.

## 8. Publisher management

Each publisher needs an individual profile with the following information where available.

### Registration data from the existing DOPPCALL website

- Original DOPPCALL publisher ID (stable external identifier).
- Company name.
- First name and last name.
- Email and phone number.
- Country code.
- Address, city, state, country, and ZIP/postal code.
- Company website and traffic URLs.
- Monthly website visitors.
- Traffic sources and traffic methods.
- Other networks the publisher works with.
- Offers promoted on other networks.
- Verticals/offers the publisher wants from DOPPCALL.
- Pay-per-call experience in years.
- Preferred industry.
- How the publisher found DOPPCALL.
- Social/business profiles such as Skype, LinkedIn, Facebook, and Telegram where supplied.
- Registration date.
- Account status and email verification status.
- Assigned affiliate manager identifier and display name where supplied.
- Other fields present in the actual website export/form.

Do not assume every field exists in every export. Preserve unmapped source columns in an import mapping/review flow rather than silently discarding them.

### Internal fields

- Internal publisher ID.
- Assigned affiliate manager.
- Internal relationship status: New, Potential, Onboarding, Testing, Active, Paused, Inactive, Blacklisted.
- Internal rating, where approved.
- Last contact date.
- Next follow-up date.
- Internal notes and tags.
- Created/updated timestamps.

One publisher may have many verticals, traffic sources, contact methods, communication threads, payout versions, meeting records, and notes. Do not constrain a publisher to one vertical or one traffic source.

The publisher detail page should have tabs or well-structured sections for:

1. Overview
2. Registration Information
3. Vertical Inventory
4. Payout & Pricing
5. Traffic Sources
6. Communication Contacts
7. Communication History
8. Negotiation Timeline
9. Call Volume & Performance
10. Matching History
11. Internal Notes
12. Activity Log

## 9. DOPPCALL website integration and existing publisher migration

This is a core requirement, but the existing website backend framework and API availability have not yet been confirmed. Do not guess whether the website uses WordPress, Laravel, PHP, or another framework.

The owner has admin access to the DOPPCALL website. The website admin has shown a publisher list with approximately 12,544 records, publisher details, affiliate-manager assignment, and CSV, Excel, and PDF export options. The publisher signup form requires applicants to provide registration/business information before signup.

### 9.1 One-time migration

Build a robust import tool for CSV and Excel/XLSX files. PDF is not a preferred structured migration input; do not attempt to treat a PDF export as the primary data source.

Import process:

1. Upload CSV/XLSX.
2. Detect columns and preview records.
3. Allow field mapping and saving reusable mappings.
4. Validate required fields and data formats.
5. Show a dry-run summary before writing.
6. Detect duplicates and possible matches.
7. Import in safe batches/transactions.
8. Show progress, successes, skipped rows, and errors.
9. Allow error CSV export and safe retry.
10. Keep import history and an audit record.

Preserve the original DOPPCALL publisher ID. It must be the main external matching key. Email must not be treated as a guaranteed unique identifier. Use email/company/name only to flag possible duplicates for human review when the external ID is absent.

The importer must be designed for at least 12,544 records and must not rely on loading an unlimited file into browser memory. Handle duplicate rows and repeated imports idempotently. Do not overwrite internal notes, payout history, vertical records, communication history, or other internal-only data during a re-import.

### 9.2 Registration and publisher update synchronization

DOPPCALL website remains the source of truth for publisher registration fields and official manager assignments. The internal tool is the source of truth for internal notes, payout negotiations, vertical inventory, internal traffic evaluations, communication history, buyer matching, and operational performance records.

Design a secure inbound API/webhook contract for these events:

- `publisher.created`
- `publisher.updated`
- `publisher.manager_assigned`
- `publisher.manager_reassigned`
- `publisher.manager_unassigned`
- `publisher.status_changed`

The contract should include a stable external publisher ID, stable external manager/user ID if available, event ID, event timestamp, and the fields relevant to that event.

Implement:

- authenticated requests (for example, bearer secret or HMAC signature with timestamp);
- request schema validation;
- replay protection / timestamp checks where appropriate;
- idempotency using event IDs;
- safe upsert behavior;
- event status and error logging;
- retry-safe processing;
- a test endpoint or test mode;
- sample request/response payloads;
- integration documentation for the DOPPCALL website developer.

Do not expose API secrets in frontend code, logs, or repository files. Use environment variables. Add rate limiting and request-size limits.

### 9.3 Affiliate manager assignment synchronization

When the DOPPCALL admin assigns, changes, or removes an affiliate manager for a publisher, reflect the new assignment in the internal tool. Store a separate assignment history with previous manager, new manager, source event, event timestamp, and receiving/imported timestamp. Map users by stable external user ID when available; do not rely only on display names.

### 9.4 Integration limitation

Do not claim website synchronization is live until a real request has been sent from the existing website backend and verified end to end. If website backend code, API credentials, or developer cooperation are not available, complete the importer, receiving API, event contract, fixtures, automated tests, and developer instructions. Mark the live connection as **awaiting website backend access**.

Do not connect directly to the production website database without explicit authorization. Do not ask the owner to share website admin passwords.

## 10. Vertical inventory and pricing

Allow admins/managers to add custom vertical names. Example verticals include ACA Health Insurance, U65 Health Insurance, Rehab, Mental Health, Roofing, Windows, Pest Control, Plumbing, HVAC, Dumpster, Porta Potty, Moving, Auto Transport, Debt, Final Expense, and Cruise Booking. This list is illustrative, not a closed enum.

Each publisher-vertical relationship can have:

- vertical;
- status: Available, Testing, Negotiating, Paused, Unavailable, Rejected;
- GEO/state/ZIP coverage;
- schedule and timezone;
- start date and last availability confirmation;
- promised/estimated daily volume;
- estimated weekly volume;
- confirmed available volume;
- concurrent call capacity;
- exclusive/non-exclusive status;
- traffic-source links;
- manager notes.

Support multiple pricing arrangements per publisher and vertical:

- 60-second buffer;
- 90-second buffer;
- 120-second buffer;
- 180-second buffer;
- CPA;
- CPQ (pay per qualified call);
- custom payout model.

Each pricing arrangement must distinguish:

- publisher requested/asking amount;
- DOPPCALL approved amount;
- current confirmed amount (if separately confirmed);
- currency;
- payout conditions;
- buffer duration where relevant;
- qualification requirements where relevant;
- effective date;
- status.

Do not assume every publisher supports every model. Validate incompatible fields and allow custom terms where needed.

## 11. Permanent payout, negotiation, and notes history

This is one of the most important business requirements.

Never silently overwrite historical negotiation details. Each payout change, volume change, GEO change, schedule change, traffic-source change, availability confirmation, and important negotiation note must create a new dated record.

Each event should record:

- publisher;
- vertical;
- event category;
- event date/time (server-recorded);
- employee who recorded it;
- previous value/snapshot where applicable;
- new value/snapshot where applicable;
- manager's note;
- source (manual entry, import, or website event).

Use append-only historical records for critical payout and assignment events. If a mistake needs correction, add a correction/reversal event with an explanation rather than silently editing the original record. Restrict deletion of these records to a controlled, audited retention process.

Provide timeline filters for date, publisher, vertical, manager, and category. Display the latest confirmed values clearly while keeping the entire past history accessible.

## 12. Traffic source management

A publisher may have multiple traffic sources, for example Google Ads, Microsoft Ads, SEO, Facebook Ads, Native Ads, TikTok, Call Center, Direct, and custom types.

Store source name/type, paid or organic, traffic URL/landing page, generation method, direct or sub-affiliate involvement, exclusive/non-exclusive status, verification status, notes, date added, and historical changes. Preserve historical source changes.

## 13. Publisher communication preferences

Provide a communication-contact section with multiple methods per publisher:

- Email
- Microsoft Teams
- Google Chat
- Telegram
- WhatsApp
- Skype
- Other/custom platform

For each contact method allow platform name, email, phone number, username, profile URL/contact URL, preferred/primary flag, verification status, active/inactive state, notes, and last verified date.

Affiliate managers must be able to add, edit, and deactivate contact methods. Do not assume each publisher uses every platform.

## 14. Communication history and manual imports (free-first)

Create a publisher-linked Communication History module. The initial release must use manual imports and manual meeting notes; do not depend on paid Gmail, Outlook, Teams, WhatsApp, Telegram, transcription, or automation APIs.

Allow an authorized manager to select a publisher, select a communication platform, upload an export file, preview parsed data, map fields when required, confirm participants/timezone, and import messages into a chronological thread.

Potential file formats include TXT, HTML, JSON, CSV, and EML. Implement robust parsers for common structured formats and provide a generic field-mapping/preview path for format variations. Do not claim to support every platform export variant unless tested against fixtures. Add representative synthetic fixtures for Telegram exports, WhatsApp text exports, email EML, and generic CSV/JSON chat exports.

Store where available:

- publisher ID;
- platform;
- thread/conversation identifier;
- sender and recipients;
- original message timestamp;
- original timezone or timezone metadata;
- message text/content;
- subject where available;
- direction if identifiable;
- source file name and format;
- import timestamp;
- imported-by employee;
- source message ID or content hash for duplicate detection.

Preserve the original text. Do not silently rewrite or summarize messages. Show messages chronologically and support search by keyword, date, platform, sender, manager, and publisher. Avoid indexing or displaying sensitive content to unauthorized roles. Do not log full message bodies to application logs.

Do not assume attachments are parsed in Version 1. If attachments are unsupported, explain that in the UI and docs. Do not rely on ephemeral server filesystem storage for permanent files. Store parsed records in the database; if original-file retention is implemented, use a documented persistent storage design and apply size/type controls. Otherwise retain safe metadata and clearly state that the original upload is not retained.

### Video meeting records

Allow manual records of Teams or other video meetings:
- meeting date/time and timezone;
- platform;
- participants;
- organizer/owner;
- discussion notes;
- transcript text pasted/uploaded when authorized;
- recording URL when authorized;
- action items and follow-up dates.

Do not automatically record calls, access private meeting content, or transcribe recordings in Version 1.

Future automatic integrations may be added later, but require explicit business authorization, platform permissions, and cost approval. Only import business communications DOPPCALL is authorized to retain, with appropriate notice, consent, privacy, and retention controls.

## 15. Buyer requirements and matching engine

Create buyer records and buyer requirements with:

- buyer name/internal ID;
- vertical;
- buffer or payout model;
- maximum acceptable publisher payout;
- GEO/state/ZIP coverage;
- minimum daily volume;
- schedule/timezone;
- accepted traffic sources;
- exclusive/non-exclusive requirement;
- quality requirements;
- additional notes;
- status and owner.

Build deterministic database-based matching first. Do not require AI for search or matching.

The matching engine should compare vertical, payout model, buffer, payout, GEO, ZIP coverage, volume, schedule, traffic source, exclusivity, publisher status, availability confirmation, and quality flags.

Return:
- **Full match:** all mandatory criteria meet;
- **Partial match:** one or more criteria need confirmation, negotiation, or adjustment;
- **No match:** mandatory criteria fail.

For each match/non-match, show specific reasons, such as payout too high, GEO not covered, volume insufficient, traffic source not accepted, buffer unavailable, schedule mismatch, publisher paused, quality concern, or availability unconfirmed. Do not invent a match score without an explainable calculation. Make mandatory vs optional buyer criteria explicit.

Allow managers to save matching runs and record final outcomes, including why a publisher was not matched. Keep matching history.

## 16. Call volume and performance records

Keep promised volume separate from actual delivered volume. Support manual entries and CSV imports initially. Fields may include promised daily volume, confirmed available volume, actual calls received, billable calls, non-billable calls, qualified calls, average call duration, creditback percentage, last call date, and last active date.

Do not fabricate Ringba or TrackDrive metrics. Build a future-ready integration interface, but mark live integrations as pending until APIs/credentials and authorization are provided.

## 17. Failed matching and opportunity tracking

Provide structured reasons:

- high payout;
- low volume;
- GEO mismatch;
- unsupported traffic source;
- buffer mismatch;
- quality problem;
- no suitable buyer;
- publisher unresponsive;
- schedule mismatch;
- publisher unavailable;
- other.

Record publisher, buyer, vertical, date, manager, reason, notes, next follow-up, and final outcome. Include reports on recurring reasons opportunities are lost.

## 18. Dashboard, reports, search, and exports

Dashboard metrics must come from actual database records. Do not display fake values as real business metrics. Demo/sample data must be clearly labelled.

Include:
- total, active, new, inactive publishers;
- publishers by vertical and manager;
- available vertical inventory;
- pending negotiations;
- recent payout changes;
- recent publisher updates;
- publishers with quality concerns;
- unmatched buyer opportunities;
- overdue/upcoming follow-ups.

Provide filters by date, manager, vertical, publisher status, GEO, and traffic source.

Global publisher search should support name, company, email, phone, and original publisher ID. Advanced inventory filters should support vertical, buffer, CPA/CPQ, payout range, GEO/state/ZIP, traffic source, volume, schedule, status, last update, and manager. Multiple filters must work together. Add pagination, sorting, saved filters if feasible, and CSV/XLSX export of filtered data subject to permissions.

## 19. Audit trail and notifications

Create audit logs for important changes, including publisher creation/update, manager assignment changes, payout changes, vertical changes, imports, role changes, and integration events. Store actor, timestamp, entity, action, relevant old/new values, and source. Do not log passwords, API tokens, or full private conversation content.

Create in-app notifications for new publisher registration, manager assignment/reassignment, payout request/change, new vertical, availability change, follow-up due, and integration failures. Add follow-up tasks with owner, due date, status, and completion timestamp.

## 20. AI is explicitly deferred

Do not integrate a paid AI API in Version 1. Keep code modular so future natural-language search, conversation summaries, negotiation intelligence, and AI-assisted data entry can be added later. All core search, imports, history, and matching must work without AI.

## 21. Data model expectations

Design a normalized relational schema. At minimum, consider:

- users and roles/permissions;
- publishers and external website identifiers;
- registration source data/import metadata;
- publisher assignments and assignment history;
- vertical catalogue and publisher-vertical inventory;
- payout terms and append-only payout history;
- traffic sources and publisher-source relationships/history;
- publisher notes/activity;
- communication contacts;
- communication import jobs/errors;
- communication threads and messages;
- meeting records/action items;
- buyers and buyer requirements;
- matching runs/results/failure reasons;
- call volume/performance records;
- follow-up tasks and notifications;
- audit logs;
- integration events and webhook idempotency records.

You may improve the schema, but document decisions. Keep synchronized registration fields separate from internal-only business records. Use stable IDs and foreign keys. Add indexes for common filters/search. Use migrations and seed data limited to synthetic development/test records.

## 22. Security, privacy, and data integrity

Implement:
- secure authentication and session handling;
- server-side role/record permissions;
- request validation and output encoding;
- protection against SQL injection and common web vulnerabilities;
- file type, size, and content validation;
- rate limiting for login and webhook endpoints;
- environment variables for all secrets;
- secure error handling;
- audit logs;
- database backup/export instructions;
- no secrets in GitHub;
- no production credentials in tests;
- no production publisher data in fixtures;
- privacy-aware communication imports and retention controls.

Never ask the owner to paste DOPPCALL production passwords into the chat or repository. Do not access production services, change live website configuration, migrate real records, deploy a production build, or trigger real publisher communications without explicit owner approval.

## 23. Testing and quality gates

Testing is mandatory. Build a reliable automated test setup and run it continuously.

At minimum, include:

### Code quality
- formatter;
- linter;
- TypeScript type check;
- production build.

### Unit tests
Test business rules and services for:
- publisher normalization and validation;
- duplicate/external-ID matching;
- CSV/XLSX field mapping;
- import dry-run and idempotency;
- manager assignment history;
- payout history append-only behavior;
- buffer/CPA/CPQ validation;
- GEO and volume matching rules;
- match explanations;
- message parsing and duplicate detection;
- role and permission checks.

### Integration tests
Use an isolated test database. Prefer PostgreSQL-compatible testing. If a PostgreSQL service is not available in the Claude cloud environment, configure GitHub Actions to run integration tests with a PostgreSQL service container, and run all tests that can run in the current environment. Do not pretend a test was run when it was not.

Test:
- database migrations from a clean database;
- repository/service operations;
- API validation and authentication;
- webhook idempotency/retry behavior;
- import transactions and rollback on errors;
- permission enforcement;
- payout/assignment history persistence.

### End-to-end tests
Use Playwright or an equivalent framework where practical. Cover:
1. Internal user login.
2. Create and edit a publisher.
3. Search/filter publishers.
4. Import a small synthetic CSV and review dry-run.
5. Prevent duplicate import.
6. Assign and reassign an affiliate manager and preserve history.
7. Add multiple verticals.
8. Add 60/90/120/180-second and CPA/CPQ payout arrangements.
9. Update a payout and verify the prior value remains in history.
10. Add traffic sources and contact methods.
11. Import synthetic conversation files and view chronological messages.
12. Create a buyer requirement and run matching.
13. Show reasons a publisher partially/no-matches.
14. Enforce role restrictions.
15. Export a filtered dataset.

### Required quality gates

Before marking a milestone complete:
- formatter passes;
- lint passes;
- TypeScript passes;
- relevant unit/integration/E2E tests pass;
- production build passes;
- migrations apply successfully in a clean test database;
- no known critical/high security issue is left unresolved without a documented blocker;
- documentation and checklist are updated.

If an existing test is failing before your change, document it, establish whether it is related, and do not hide it.

Create GitHub Actions CI to run the appropriate lint/type/test/build checks on pull requests and pushes to development branches. Use free/open-source GitHub Actions and avoid paid CI services.

## 24. Milestone execution order

Build through these milestones without stopping after a plan.

### Milestone 1 — Foundation
- inspect and initialize repository;
- app shell/navigation and responsive layout;
- database schema/migrations;
- authentication and first-admin setup;
- roles and permission framework;
- audit-log foundation;
- dashboard using real counts/empty states;
- CI and automated test framework;
- documentation.

### Milestone 2 — Publisher management and migration
- publisher CRUD and detail pages;
- registration fields;
- manager assignments/history;
- CSV/XLSX import preview/mapping/dry-run/batch import/error report;
- duplicate handling using external ID;
- search, filters, pagination, exports;
- tests for large/repeated imports using synthetic data.

### Milestone 3 — Vertical inventory and commercial history
- vertical catalogue;
- publisher-vertical records;
- GEO, schedule, source, volume, status;
- buffer, CPA, CPQ, and custom payout models;
- requested vs approved vs confirmed payout separation;
- append-only payout/negotiation timeline;
- permanent notes and audit history.

### Milestone 4 — Communication records
- contact preferences;
- communication import workflow;
- tested parsers/fixtures for common formats;
- chronological thread and message viewer;
- search/filter;
- duplicate detection;
- meeting notes/transcripts/recording links;
- privacy and permission checks.

### Milestone 5 — Buyer requirements and matching
- buyer profiles/requirements;
- deterministic filter/matching engine;
- mandatory/optional criteria;
- explainable full/partial/no match reasons;
- saved matching runs and failed match reasons.

### Milestone 6 — Dashboard, reporting, tasks, notifications
- operational dashboard;
- filters and reports;
- follow-up tasks;
- in-app notifications;
- exports and management visibility.

### Milestone 7 — DOPPCALL website integration package
- documented API contract and sample payloads;
- secure webhook endpoints;
- idempotency and event logs;
- synthetic end-to-end webhook tests;
- manager ID mapping;
- clear website-developer handover instructions.

Live integration with DOPPCALL must remain labelled pending until its actual backend/API is available and a real, authorized test event has been verified. Continue all other work while waiting.

### Milestone 8 — Hardening and delivery
- full regression suite;
- security review;
- accessibility/usability review;
- performance review with thousands of synthetic publisher records;
- backup/restore documentation;
- deployment configuration for Render and Neon;
- environment variable template with placeholders only;
- production readiness checklist;
- user guide for affiliate managers and admins;
- final documentation and handover.

## 25. Performance and usability expectations

The application should remain usable with at least 12,544 publisher records and multiple vertical, payout, history, and communication records per publisher.

Use server-side pagination, filtering, and sorting. Avoid fetching all publisher/message rows into the browser. Add suitable composite indexes. Use debounced search where appropriate. Keep table interactions predictable and provide clear empty/loading/error states.

Test large imports using generated synthetic records, not real DOPPCALL data.

## 26. Deployment and environment setup

Prepare deployment configuration for Render and Neon, but do not deploy to production or create paid resources.

Provide:
- `.env.example` containing variable names and safe placeholders only;
- database migration command;
- seed command for synthetic demo data;
- build/start commands;
- Render deployment instructions;
- Neon database setup instructions;
- backup/export guidance;
- rollback/migration notes.

Make sure secrets are excluded from Git via `.gitignore`. Never put real credentials in documentation or sample files.

## 27. Final acceptance criteria

The Version 1 internal tool is ready for owner review only when the following are implemented and verified:

1. Internal staff can log in securely.
2. Roles and backend permissions work.
3. Publisher records can be created, viewed, edited, searched, filtered, paginated, and exported.
4. CSV/XLSX migration supports previews, mapping, dry-run, duplicates, batch processing, error reports, and safe re-import.
5. Original DOPPCALL publisher IDs are preserved.
6. Affiliate manager assignment and reassignment history is retained.
7. Each publisher can have multiple verticals and traffic sources.
8. 60/90/120/180-second buffer, CPA, CPQ, and custom payout arrangements are supported.
9. Requested, approved, confirmed, and historical payouts are clearly distinct.
10. Payout and negotiation history cannot be silently overwritten.
11. Communication contacts can be stored for multiple platforms.
12. Synthetic communication exports can be imported, searched, and viewed chronologically for the formats explicitly documented as supported.
13. Meeting notes and transcripts can be stored.
14. Buyer requirements can be created.
15. Deterministic publisher matching produces explainable results and mismatch reasons.
16. Follow-ups, notifications, audit logs, and management dashboard work.
17. CI runs quality checks.
18. Automated tests cover the critical business flows.
19. Production build and clean database migrations pass.
20. Documentation explains setup, limitations, backup, and operation.
21. DOPPCALL website synchronization contract and test receiver are ready; live status is accurately reported as pending if website backend access has not been provided.
22. No unapproved paid dependency or production credential has been introduced.

## 28. Start now — required first actions

Begin immediately:

1. Inspect the repository and identify its current state.
2. Read the existing README and all relevant project files.
3. Create/update `docs/BUILD_STATUS.md` and `docs/FEATURE_CHECKLIST.md`.
4. Make a concise technical decision record for the selected architecture.
5. Implement Milestone 1, not just describe it.
6. Run the quality gates and fix failures.
7. Commit the working changes to a development branch and open/update a pull request where supported.
8. Continue into Milestone 2 and subsequent milestones in order, following the same build-test-fix cycle.

At the end of each milestone, report:
- what was actually implemented;
- key files and migrations changed;
- test commands run and their actual results;
- known limitations;
- external dependencies still pending;
- commit/branch/pull request reference;
- exact next tasks.

**The owner expects you to build the working product end to end. Do not return only a plan, a mockup, or a list of suggested files. Begin implementation now and keep iterating until every achievable acceptance criterion is complete.**
