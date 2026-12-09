# System Overview

## Product model

Phoenix OS is a personal life-management application, not a computer operating system.

Its seven modules are Overview, Academics, Finance, Career, Personal, Life and Analytics. Phoenix AI is a cross-module intelligence layer, not an eighth module.

## Architecture direction

Start with a modular monolith: a single application and deployment boundary with explicit internal module boundaries and shared infrastructure. Do not introduce microservices until demonstrated scale, ownership or deployment needs justify them.

Each module owns its records, validation and domain rules. Shared services provide identity, authorization and common platform capabilities. Analytics reads authorised module data and creates derived insights; it must not become a competing source of truth.

## Phoenix AI

Phoenix AI must use controlled interfaces:

- **Read interface:** retrieves only information the signed-in user is authorised to access.
- **Action interface:** requests narrowly scoped operations exposed by modules.
- **Approval:** consequential actions require explicit user approval.
- **Auditability:** sensitive reads and writes should be traceable according to a documented retention policy.

## NEXORA integration boundary

NEXORA owns academic question banks, assessments, attempts, grading/reporting logic and academic learning workflows. Phoenix OS owns the overall personal experience and cross-module overview.

Define versioned contracts for data shared between the systems. Do not recreate NEXORA assessment logic inside Phoenix OS. Determine whether the first integration is an in-process module boundary or an API boundary only after inspecting the actual NEXORA codebase and deployment constraints.

## Status

This document records the intended architecture. It does not assert that modules, integrations or security controls have been implemented.
