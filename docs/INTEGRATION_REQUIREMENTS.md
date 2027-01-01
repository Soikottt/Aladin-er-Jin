# Website integration (draft, not built)
`POST /api/integrations/website/events`, HTTPS, HMAC-SHA256 signature over timestamp and body.
```json
{"event_id":"demo-evt-1","type":"publisher.assigned","occurred_at":"2027-01-02T10:00:00Z",
 "publisher_id":"DEMO-1","manager_id":"DEMO-M2","changed_by":"DEMO-ADMIN"}
```
Types: publisher.created, publisher.updated, publisher.status_changed, publisher.assigned, publisher.unassigned.
`event_id` makes delivery idempotent; failed deliveries are retried with backoff.

## Needed from the website developer
Backend technology, webhook or API ability, stable publisher and manager IDs, a test environment, a sample CSV header row with fake data.
