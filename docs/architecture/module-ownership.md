# Module Ownership

| Area | Primary responsibility | Boundary |
|---|---|---|
| Overview | Personal dashboard and high-level summaries | Reads authorised summaries; does not own other modules' business records |
| Academics | Academic experience and integration with NEXORA | NEXORA owns academic content, question banks, assessments, attempts and grading |
| Finance | Personal financial records, budgets and financial activity | Private user financial data; strict access controls |
| Career | Career goals, opportunities, portfolio and progress | Owns career-specific records |
| Personal | Personal development, goals and habits | Owns personal-development records |
| Life | General life organisation and routines | Owns life-management records |
| Analytics | Cross-module insights and trends | Derived/read models only; no competing source of truth |

## Cross-cutting capabilities

Phoenix AI, identity, authorization, notifications, audit events and shared UI foundations are platform capabilities, not additional product modules.

## Ownership rules

1. A module is the authority for its own business rules and writes.
2. Other modules consume data through documented interfaces.
3. Shared identifiers and contracts must be versioned and documented.
4. Cross-module operations must define authorization and failure behavior.
5. Analytics and AI must respect the same user-level permissions as the source modules.
