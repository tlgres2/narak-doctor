# Mini-game expansion (design only, v0.7.2)

Current sanction game is unchanged. Proposed modules:
- infections: verified disease name and statutory class, effective date, reference.
- durations: event, condition, start point, amount/unit, qualifier, source fact ID.
- authorities: actor, action, recipient, jurisdiction, condition, source fact ID.
- enumerations: set, membership, exceptions, source fact ID.
- numbers: measure, value, unit, boundary operator, conditions, source fact ID.

Each mode should expose a question pool and a choice builder to the shared four-lane game engine. Do not reuse sanction-specific distractor logic for other modes. Namespace question IDs and statistics by mode; preserve existing sanction IDs and storage keys. Only verified, quiz-eligible facts may generate new questions. A question must have exactly one correct visible option, preserve qualifying conditions and units, and retain the legal reference. Multi-answer facts require explicit handling or exclusion. Review generated questions before release. No new legal facts or new playable modes in this update.

## v0.8.0 implemented
Infection classification pool (91 records) with fixed lanes, shared engine, independent IDs and best scores; duration/authority/enumeration/number modes remain planned.

## v0.8.1
- durations / authorities: explicit four-option records, shuffled independently, stable IDs TIME- / AUTH-. Source provenance and target-date pending status retained.

v0.8.4: durations 129, authorities 108. Shared annotations link facts to new and relevant existing quiz IDs. PC fixed notes and CODEX importance sorting apply across modes.
