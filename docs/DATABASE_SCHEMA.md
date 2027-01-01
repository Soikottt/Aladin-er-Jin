# Schema
Applied: users, sessions, publisher_profiles (minimal), audit_logs (append-only).
`publisher_profiles.website_publisher_id` is unique; email is not an identifier.

## Planned
- Synced data: publisher_registration_data, publisher_assignments (history).
- Commercial: verticals, publisher_verticals, payout_records, append-only payout_history, traffic sources.
- Communication: contacts, imports (content hash), messages, meetings.
- Matching: buyer_profiles, buyer_requirements, matching_results, failure reasons.
- Operations: notes, tasks, notifications, import_jobs, import_errors, integration_events.
