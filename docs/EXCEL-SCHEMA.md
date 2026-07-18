# Excel workbook schema

Schema version: `1.0.0`. Sheet names are fixed in English.

| Sheet | Purpose |
|---|---|
| `Projects` | Project records, project status, archive metadata and logical-deletion metadata |
| `Risks` | Stable risk identities and current-version pointers |
| `RiskVersions` | Append-only full risk snapshots |
| `ResponseActions` | Response-action snapshots keyed by risk and risk version |
| `Categories` | Built-in and user categories |
| `Settings` | Business settings as key/value pairs |
| `AuditLog` | Important local activity events |
| `Metadata` | `schemaVersion`, creation and update timestamps |

Dates use ISO 8601. Identifiers are immutable strings. Project status is one of `waiting`, `active`, `onHold`, or `completed`. Logical deletion retains the project, creates closed versions for its active risks, and records enough metadata to restore their previous statuses. Archiving is independent and does not change risk status. The loader first verifies every required sheet and the schema version; a failed load never replaces active in-memory data. Future migrations belong in the isolated parsing layer in `src/excel.ts`.
