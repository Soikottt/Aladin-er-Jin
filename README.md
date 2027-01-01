# DOPPCALL Publisher Intelligence Hub

A centralized internal platform for managing DOPPCALL's publisher relationships, vertical inventory, payout negotiations, communication history, and buyer-publisher matching.

> **Project status:** Initial development / planning stage. The architecture and features in this README describe the intended system. Do not assume that an integration or feature is operational until it has been implemented and tested.

## 1. Purpose

DOPPCALL is a pay-per-call network. Affiliate managers work with publishers to source calls across multiple verticals, negotiate payouts, confirm traffic sources and available volume, and match publisher inventory with buyer requirements.

This application is intended to bring that information into one reliable system. It should reduce dependence on separate spreadsheets, personal notes, and scattered conversations while preserving a transparent history of publisher relationships and commercial changes.

## 2. Core capabilities

The application is planned to provide:

- **Publisher profiles:** Registration details, contact information, status, assigned affiliate manager, and internal notes.
- **Publisher data migration:** CSV import of existing publisher records, with column mapping, preview, validation, duplicate detection, and import reports.
- **Website synchronization:** Secure API/webhook integration with the existing DOPPCALL website for new registrations, profile updates, and affiliate-manager assignment changes.
- **Vertical inventory:** Multiple verticals per publisher, including GEO, ZIP codes, schedule, traffic source, availability, and estimated call volume.
- **Payout management:** 60-, 90-, 120-, and 180-second buffer rates, CPA, CPQ, and configurable custom payout models.
- **Permanent negotiation history:** Dated, attributed updates for payout requests, approved rates, volume, GEO, schedules, traffic sources, and other commercial details. Previous records must not be silently overwritten.
- **Communication contacts:** Publisher-preferred contact methods such as email, Microsoft Teams, Google Chat, Telegram, WhatsApp, Skype, and custom channels.
- **Communication history:** Manual import of authorized email and chat exports, plus records of meetings, transcripts, and follow-up actions.
- **Buyer requirements and matching:** Structured buyer needs, publisher matching, match explanations, and recorded reasons for unsuccessful matches.
- **Performance tracking:** Promised versus actual call volume, billable and qualified calls, average duration, creditbacks, and last activity, where data is available.
- **Dashboard and reporting:** Publisher counts, inventory, pending negotiations, activity, manager assignments, and unmatched opportunities.
- **Access control and audit history:** Role-based permissions and traceable records of important changes.

## 3. Proposed technology

Use this as the preferred starting stack. Review the current capabilities and free-tier limits of each service before implementation or deployment.

| Layer | Preferred technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI | Tailwind CSS and shadcn/ui (or equivalent accessible components) |
| Backend | Next.js server-side routes and services, or a clearly justified separate API |
| Database | PostgreSQL |
| Database provider | Neon free tier for initial development/testing |
| ORM and migrations | Prisma or another migration-supported ORM |
| Source control | Private GitHub repository |
| Initial hosting | Render free tier, subject to its current limitations |

Keep the application modular and avoid unnecessary microservices. Core search, filtering, import, and matching functionality must work without a paid AI service.

### Free-first policy

The initial target is a **$0 software and API budget**. Prefer open-source packages, free service tiers, CSV imports, and manual communication imports. Do not activate paid plans, purchase credits, or add paid APIs without explicit approval.

Free tiers may have sleep, storage, compute, retention, backup, or availability limits. They are suitable for development and an initial pilot only where those limits are acceptable. Do not represent them as guaranteed production-grade infrastructure. Plan reliable backups and an upgrade path before the system becomes business-critical.

## 4. Main application areas

The planned navigation is:

1. Dashboard
2. Publishers
3. Vertical Inventory
4. Buyer Requirements
5. Publisher Matching
6. Communication History
7. Negotiation History
8. Analytics & Reports
9. Notifications
10. User Management
11. Integrations
12. Settings

A publisher profile should provide organized sections or tabs for overview, registration information, vertical inventory, payout and pricing, traffic sources, communication contacts, communication history, negotiation timeline, call performance, matching history, internal notes, and activity log.

## 5. Key business rules

These rules are important and must be reflected in the data model, backend, and user interface.

### 5.1 Publisher identity

- Each internal publisher record must have its own internal primary key.
- Preserve the original DOPPCALL website publisher ID as an external identifier.
- Do not rely on email alone as the permanent unique identifier.
- Repeated imports or webhook deliveries must not create duplicate publisher profiles.

### 5.2 Website data and internal data must remain separate

The existing DOPPCALL website is intended to remain the source of truth for publisher registration information and official affiliate-manager assignments.

The internal tool is intended to manage operational information, including vertical inventory, payout negotiations, internal notes, traffic evaluations, communication history, buyer requirements, and matching outcomes.

Website synchronization must never overwrite internal notes, payout history, imported conversations, or other internal-only records.

### 5.3 Historical records

- Important payout, assignment, and negotiation changes must create dated history entries.
- Record who made or imported each change and when it was recorded.
- Preserve previous and new values where applicable.
- Do not silently overwrite or delete historical commercial records.
- Corrections should be traceable and should not erase the original audit trail.

### 5.4 Payout distinctions

Keep these values separate:

- Publisher asking price.
- DOPPCALL-approved payout.
- Latest confirmed available payout.
- Historical payout records.

Support different payout models without assuming every publisher offers every model.

### 5.5 Matching

The initial matching engine should use deterministic, explainable database rules. It should consider vertical, payout model, buffer, payout amount, GEO, volume, schedule, traffic source, exclusivity, publisher status, and available quality information.

For every partial or failed match, explain the unmet requirement, such as high payout, insufficient volume, unsupported GEO, unavailable buffer, or schedule mismatch. Do not rely on AI for core matching correctness.

### 5.6 Communication records

Only import or store business communications that DOPPCALL is authorized to retain. Preserve original message content and available timestamps, sender, recipient, platform, and source-file metadata. Detect duplicate imports. Apply role-based access and appropriate retention controls. Do not scrape private accounts or collect unauthorized conversations.

## 6. DOPPCALL website integration

The existing DOPPCALL website has a publisher registration and administration system. The admin panel supports CSV, Excel, and PDF exports, and the publisher database contains approximately 12,544 records as reported during project planning. The registration form collects publisher and traffic information, and administrators can assign publishers to affiliate managers.

The integration is planned in two stages:

### Stage A: Existing publisher migration

1. Export existing publisher data from the DOPPCALL admin panel, preferably as CSV.
2. Map exported columns to the internal schema.
3. Preview and validate records.
4. Run a dry-run and duplicate check.
5. Import a small test sample first.
6. Verify original publisher IDs, registration fields, and manager assignments.
7. Import the full dataset only after the test is approved.
8. Retain import logs and a report of failed or skipped rows.

### Stage B: Ongoing synchronization

The intended flow is:

`DOPPCALL website -> authenticated API/webhook -> internal application`

Synchronize:

- New publisher registrations.
- Relevant publisher registration-field updates.
- Publisher account status updates.
- Affiliate-manager assignment, reassignment, and unassignment events.

Use stable website publisher and manager IDs. The API should provide authentication, request validation, idempotency, error logging, retry handling, and synchronization history.

**Important integration boundary:** The website's backend framework, existing API availability, and webhook capabilities have not yet been confirmed. Do not assume a particular CMS or framework. Build the internal application and CSV migration first. Then prepare an API contract for the existing website developer. Do not claim automatic synchronization is complete until real end-to-end tests have passed.

## 7. Communication history: initial and future approach

### Initial version

Start with manual imports and records to avoid paid integrations. Support appropriate formats where practical, such as TXT, HTML, JSON, CSV, and EML. The import workflow should allow the user to select the publisher and platform, preview parsed messages, confirm participants, and then save the messages in chronological order.

Also allow manual meeting records for Teams or other video calls, including meeting date, participants, notes, transcript text when available, authorized recording links, and follow-up actions.

### Future integrations

Keep the design extensible for possible Gmail, Outlook, Microsoft Teams, Telegram, and WhatsApp Business integrations. Do not build paid API dependencies into the initial release. Check each provider's current API access, permissions, pricing, and data-retention conditions before implementing an integration.

## 8. User roles

The planned roles are:

- **Super Admin:** Full system access, user management, settings, and integrations.
- **Management:** Broad read access, reports, and approved operational management.
- **Affiliate Manager:** Manage assigned publishers, verticals, payouts, notes, contacts, imports, and matching activity.
- **QC Manager:** Access relevant publisher information and add quality updates.
- **Viewer:** Read-only access.

Enforce permissions on the server/API, not only by hiding interface elements.

## 9. Development milestones

Build and test incrementally:

1. **Foundation:** Repository setup, application shell, authentication, roles, database connection, migrations, and initial dashboard.
2. **Publisher management:** Profiles, CSV migration, duplicate detection, assignments, search, filters, and exports.
3. **Vertical and payout management:** Inventory, payout models, traffic sources, volume, permanent history, and notes.
4. **Communication management:** Contact preferences, manual imports, searchable conversation history, and meeting records.
5. **Buyer matching:** Buyer requirements, deterministic matching, explanations, and unsuccessful-match records.
6. **Management tools:** Dashboard, reports, notifications, and follow-up tasks.
7. **Website integration:** API contract, registration sync, profile updates, assignment sync, retries, and end-to-end tests with the website developer.
8. **Hardening and deployment:** Security review, performance tests, backup verification, documentation, and deployment.

## 10. Development standards

- Inspect the existing repository before changing files.
- Do not overwrite existing work without understanding it.
- Use TypeScript types and server-side validation.
- Use versioned database migrations.
- Keep business logic separate from presentation components.
- Add tests for important business rules, data imports, permissions, and synchronization behavior.
- Run relevant tests after each milestone and report the actual results.
- Use development branches and reviewable pull requests where supported.
- Keep secrets in environment variables; never commit credentials.
- Use synthetic demo data only, clearly marked as demo data.
- Do not fabricate business statistics or claim unimplemented features are complete.
- Document blockers that require the DOPPCALL website developer or owner.
- Do not make irreversible production changes without explicit approval.
- Do not introduce paid services or dependencies without approval.

## 11. Initial implementation checklist

The first development task is to:

- [ ] Inspect the connected GitHub repository and report its current state.
- [ ] Confirm the application architecture and identify any risks or free-tier limitations.
- [ ] Create or update this README as needed.
- [ ] Create `PROJECT_ARCHITECTURE.md`.
- [ ] Create `DATABASE_SCHEMA.md`.
- [ ] Create `DEVELOPMENT_ROADMAP.md`.
- [ ] Create `INTEGRATION_REQUIREMENTS.md`.
- [ ] Establish the application structure and database migrations.
- [ ] Implement the first working application foundation, not just documentation.
- [ ] Add tests and run them.
- [ ] Commit the completed work to the connected GitHub repository.

At the end of each milestone, report:

1. What was completed.
2. Files created or changed.
3. Database changes and migrations.
4. Tests performed and actual results.
5. Current limitations or blockers.
6. What is planned for the next milestone.

## 12. Definition of success

The first useful release should let an authorized DOPPCALL employee securely log in, view and search imported publishers, inspect registration details and manager assignments, maintain multiple verticals and payout models, preserve dated negotiation history, store traffic information and communication contacts, import authorized conversation history, define buyer requirements, find publisher matches, record mismatch reasons, and export relevant records.

Website synchronization is complete only after new registrations and manager-assignment changes have been verified end to end with the existing DOPPCALL website backend.

---

## Project ownership principle

This is a real internal business application, not just a dashboard mockup or a spreadsheet replacement. Prioritize data integrity, historical transparency, security, explainable matching, and day-to-day usability. Build the core system so it works without paid AI or communication APIs, while keeping a clear path for future upgrades.
