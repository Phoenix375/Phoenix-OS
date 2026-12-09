# ADR 0001: Start with a Modular Monolith

- **Status:** Accepted as the initial architecture direction
- **Date:** 2026-12-09

## Context

Phoenix OS contains multiple related life-management modules, a cross-cutting AI layer and an academic integration with NEXORA. Building independent services immediately would add deployment, networking, observability and data-consistency costs before module boundaries and usage patterns are proven.

## Decision

Begin with a modular monolith: one application boundary with explicit module ownership, shared identity and common infrastructure. Keep module interfaces clear so extraction remains possible if future evidence justifies it.

## Consequences

- Simpler local development and deployment at the beginning.
- Easier shared authentication and cross-module experiences.
- Requires disciplined boundaries to prevent a tightly coupled codebase.
- NEXORA integration must remain explicit; assessment logic must not be duplicated.
- Revisit this decision when scale, independent release needs or team ownership justify service extraction.

## Implementation status

This is a design decision, not proof that the application has already been built in this architecture.
