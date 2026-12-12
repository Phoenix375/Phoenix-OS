# Phoenix OS — Experience and Interaction Specification

**Status:** Design exploration / implementation baseline  
**Date:** 2026-12-11  
**Branch:** `build/phoenix-os-foundation`

## Confirmed product decisions

- **Default launch:** Phoenix Life. After authentication, users land on the personalised Overview.
- **Command access:** Phoenix Command is a dedicated, immersive environment reached from a persistent Phoenix control. Switching between Life and Command preserves the authenticated session and, where available, the active conversation context.
- **Interaction:** Voice and text are equally supported. Neither is a secondary-only experience.
- **Product structure:** Phoenix Life contains the seven user-facing domains: Overview, Academics, Finance, Career, Personal, Life and Analytics. Phoenix AI is a shared intelligence layer, not an eighth domain.
- **Architecture:** Preserve the modular monolith, Supabase ownership/security boundaries and NEXORA's specialist academic boundary. Do not rebuild working capabilities or mutate existing schema without inspection.

## Recovered legacy feature inventory

The supplied `phoenix_growth_os_frontend-10.zip` contains `index.html` and `README.txt`. The README identifies a single-file Phase 1 frontend whose data remains in browser LocalStorage and whose existing v2 storage keys are reused.

The HTML inspection identified these legacy sections and capabilities:

- **Overview:** personalised welcome, daily Spark/discovery card with next-item action, today's priorities, goal summary/progress, Bible reading status, saved review count/average, next step.
- **Daily Review:** three measurable goals, wins, challenge, root cause, improvement, study and screen time, ratings, save/clear, history and export.
- **Daily Diary:** mood, meaning, achievement, moment/reflection, save/clear and previous entries.
- **Bible Growth:** reading plan setup/custom plans, daily passage, reading/reflection prompts, observations, lesson, action, prayer, rating, applied note, saved reflections and export.
- **Analytics:** goal completion, study versus screen time, Bible-reading consistency, latest review area ratings, period selection.
- **Weekly Review:** weekly wins, challenges, lessons, priorities and three measurable goals for the following week.
- **Cross-cutting:** calendar/history views, light/dark theme toggle, tomorrow-goals flow, applied-learning prompt, clear-all flow, CSV/download utilities and LocalStorage persistence.

This inventory is a source-derived legacy baseline, not a claim that these features are currently implemented in the Next.js application. Their current usefulness and data migration requirements must be validated before porting.






## User-selectable appearance: Light and Dark themes

### Theme distinctness, universality and color semantics

The Light and Dark appearances are separate art directions built on one shared interaction and information architecture. They must not be implemented as a CSS inversion.

- Light uses a warm, open, editorial surface system: ivory canvas, white surfaces, forest navigation, restrained teal primary actions and warm neutral borders.
- Dark uses an immersive, low-glare command surface: near-black/blue-black canvas, layered graphite/navy panels, violet primary AI accent and cyan secondary highlights. Avoid pure-black slabs and avoid carrying the light theme's pale green hero treatment into Dark.
- Both modes preserve identical content, navigation, permissions, actions, module availability, charts, empty/error/loading states and responsive behavior. Theme switching changes presentation only; it must never reset, hide, reorder or mutate user data or feature state.
- Use semantic roles for canvas, surface, elevated/sunken surface, primary/secondary text, borders, focus, primary/secondary accents and status. Never assign meaning by raw hex values or by appearance alone.
- Status colors have fixed meanings across every module and theme: success = green, warning = amber, danger = red, information = steel blue, neutral = slate. Each status has foreground and soft-background tokens. Do not reuse a module identity accent to communicate a status. Domain hues are intentionally distinct from this status palette.
- Module identity accents are fixed by domain and remain recognizable in both themes: Academics = indigo, Finance = teal, Career = coral, Personal = magenta, Life = blue, Analytics = violet, Phoenix Command = electric violet. Their brightness and soft surface tint adapt to the theme, but the identity mapping does not change.
- Data visualisation colors use a dedicated categorical six-series palette, distinct from status colors. Keep series identity stable between Light and Dark; adapt luminance for contrast. Charts must also use labels, legends, shapes or patterns so meaning is never color-only.
- Preserve accessible contrast for text, controls, focus rings, selected navigation, disabled states and chart labels. Use visible non-color state cues such as text, icons, borders and patterns.
- Theme preference supports System, Light and Dark, persists locally and follows OS changes only when System is selected. It must be applied before hydration to avoid a flash. Theme controls are available in the global shell across modules and mobile layouts.
- New modules and components must consume semantic tokens and provide parity for all states in both appearances. No module may ship with hard-coded theme-specific text or surface colors where a semantic token exists.


Phoenix OS must support switching between Light and Dark appearance at any time. This is a product requirement, not merely a Figma presentation choice.

- Provide an accessible theme control in the global shell/settings, reachable from every module. The control must clearly show the current theme and allow explicit Light, Dark and System choices.
- Persist the user's explicit preference across sessions and devices where the authenticated profile/settings store is available; use a safe local preference before sign-in and avoid a flash of the wrong theme on load.
- System follows the operating-system preference and updates when that preference changes. Explicit Light/Dark selections override System.
- Apply semantic design tokens consistently across Overview, every module, Phoenix Command, overlays, charts, forms, navigation, dialogs, empty states and focus/hover/disabled states.
- Preserve contrast, readable typography, status meaning and component hierarchy in both themes. Do not implement Dark mode as a simple global inversion.
- The Figma design system currently uses separate `Phoenix / Color — Light` and `Phoenix / Color — Dark` semantic collections because the current Figma file plan supports only one variable mode per collection. Both collections alias the shared primitive palette. The running application must still provide a single coherent theme switch independent of this Figma authoring limitation.

## Phoenix Command workspace — desktop and mobile

The dedicated Phoenix Command environment is the expanded workspace for deeper conversations and multi-step thinking. It must preserve the same conversation thread and context as the Overview AI hub.

Desktop composition:
- Persistent left navigation across all seven modules, with Phoenix Command visibly active and profile controls anchored at the bottom.
- Conversation header with thread identity, privacy state and context/mode indicators.
- A central conversation stream supporting user messages, Phoenix synthesis, structured answer blocks and suggested follow-ups.
- A text-and-voice composer with explicit send and voice controls; voice remains optional and user-initiated.
- A contextual inspector showing connected domains and their actual permission/scope state, relevant source provenance, request activity and privacy controls.
- Distinguish verified source material, model synthesis, unavailable data and actions requiring user approval.

Mobile composition:
- Single-column conversation layout with compact brand/header and a context-access affordance instead of a permanently visible desktop inspector.
- Thread metadata, readable message hierarchy, concise synthesis cards and a fixed text/voice composer.
- Bottom navigation for the primary mobile destinations; full module navigation remains reachable.
- Maintain the same conversation and context when moving between desktop and mobile.

Typography direction: use a distinctive display face (Manrope) for major headings and section hierarchy, paired with Inter for body copy, labels and dense metadata. Preserve generous line-height, restrained all-caps eyebrow labels, clear numeric/ordinal hierarchy and readable contrast. This is the current visual pairing, subject to later design-token formalisation.

The Figma frames Phoenix Command — Conversation Workspace and Phoenix Command — Mobile Conversation are editable design references. Their conversation, source names, timestamps, connected-domain states and activity entries are illustrative only. Production must replace these with live, owner-authorised data and actual service events; never present mock source records or mock processing activity as real.

## Phoenix Intelligence Core — shared interaction states

The Overview AI hub and full Phoenix Command are two surfaces over one conversation and one interaction-state model. The central core communicates four primary states:

1. **Idle / available:** calm, present, no fabricated activity. The user can start with text or voice.
2. **Listening:** voice capture is visibly active, with an unmistakable recording indicator and clear pause/stop control.
3. **Thinking / processing:** show processing only while a real request or authorised tool operation is underway. Context access should be limited to relevant, permitted domains.
4. **Responding / ready:** response content is available; follow-up continues in the same thread and can expand into Phoenix Command without losing context.

Interaction requirements:
- Voice and text are equally supported entry modes and feed the same conversation.
- The user can start, pause and stop voice capture; never imply recording when it is not active.
- Loading, tool activity, success, failure and completion states must reflect actual service events. No decorative animation may claim the system is thinking or connected when it is not.
- The interface must make the scope of connected context legible and must not imply access or permissions that have not been granted.
- Expanding the Overview hub into Phoenix Command preserves the same thread, context and history.

The Figma frame Phoenix Intelligence Core — Interaction States records the four visual states and their behavioural contract. It is a design specification; voice capture, AI processing and tool activity still require real implementation and service integration.

## Overview composition — interactive intelligence command centre

The user's wireframe is the baseline for spatial organisation, not a rigid template. The refined desktop direction uses:
- A persistent, compact left module rail for Overview, Academics, Finance, Career, Personal, Life and Analytics, with profile/settings at the lower edge.
- A global top control deck for workspace identity, search, date/time, notifications and appearance controls.
- A prominent central Phoenix Intelligence Hub with an orbital core, contextual awareness, suggested questions and an inline composer.
- **Both voice and text** are first-class interaction modes in the Overview hub. The same conversation can expand into the full Phoenix Command environment; the hub must not become a separate AI or conversation system.
- A right situational-awareness column for today's goals, upcoming/attention items and a compact life pulse.
- A lower cross-domain intelligence layer for patterns, milestones, recent changes and exceptions that cannot be understood from a single module alone.

The Overview is deliberately more information-dense and layered than a generic dashboard. Its complexity should come from connected context, meaningful relationships, hierarchy, timelines and progressive disclosure — never from decorative clutter or duplicated module workflows. Briefings summarise; modules remain the place to create, edit and manage their underlying records. Do not turn Overview into a grid of module shortcuts.

The Figma concept Phoenix Life — Overview v2 / Intelligence Command Centre is the current design checkpoint. Its sample data and statuses are illustrative only; live values and AI states must be sourced from verified, owner-scoped records and real service checks.

## Overview design rule — intelligence, not shortcuts

The Overview is a situational-awareness and briefing surface, not a duplicate module launcher. Do not fill it with redundant links, action buttons, module-specific forms, or generic KPI tiles. Main navigation remains the route into each module for detailed management.

The Overview should surface only decision-useful information:
- A personal greeting and daily Phoenix Message.
- A concise briefing of what changed, what is approaching, and what needs attention.
- Cross-domain signals and relationships when supported by real records.
- Important exceptions, risks, milestones and upcoming commitments.
- A small number of meaningful patterns or insights, with clear provenance and confidence.
- A high-level pulse across life domains; omit empty/unavailable metrics rather than inventing them.

Complexity should come from layered information architecture, visual depth, hierarchy, timeline/context relationships and progressive disclosure — not visual clutter or a dense wall of cards. A user should understand the bigger picture at a glance and enter the relevant module only when they want to manage the details.

The current Phoenix Life desktop concept has been revised accordingly: generic module-management CTA and generic KPI tiles were removed; a Connected Life / Domain Signals briefing and Signals & Momentum timeline were added. This is a design concept only. Its sample statuses are placeholders and must be replaced by verified, owner-scoped module data before implementation.

## Experience model

### Phoenix Life — default landing environment

The Overview should feel like a personal home rather than a generic KPI dashboard. It should combine:

1. Time-aware personal greeting.
2. Daily Phoenix Message / Spark. A daily-changing card with categories such as inspiration, discovery, reflection and practical encouragement. The user can request another item. Personalised content must use permitted context and should identify when a message is general rather than based on personal data.
3. "What matters today" — priorities and next actions drawn from real module records.
4. A personal progress snapshot — goals, review activity, learning/spiritual routines and other enabled domains; omit unavailable metrics rather than fabricate them.
5. A contextual next step and a concise personal insight.
6. A persistent entry point to Phoenix Command.

The legacy Overview's greeting, Spark card, priorities, goal progress, reading status, review statistics and next step should be preserved in spirit and improved, not blindly copied pixel-for-pixel.

### Phoenix Command — dedicated AI environment

Desktop composition:

- Top status bar: authenticated application status, AI provider/engine state and time.
- Left telemetry: verified application services, integrations, authentication and sync status.
- Centre: distinctive animated Phoenix intelligence core with clear states and a conversation/response area.
- Right panel: real session activity, recent operations and available context channels.
- Composer: voice capture control and text input with send action, equally visible.
- Responsive/mobile fallback: prioritise conversation and composer; move telemetry/activity into accessible panels.

Telemetry must reflect actual checks and timestamps. Never invent device CPU/RAM/power values, AI readiness, integrations or activity.

### Voice and text interaction contract

Both modes use the same authenticated command orchestration and permission model.

Voice lifecycle:
- idle
- requesting microphone permission
- listening
- transcribing
- processing
- speaking (optional)
- error / unavailable

Requirements:
- Ask for microphone permission only when the user activates voice.
- Always retain text input as a fully usable fallback.
- Show a live listening indicator/waveform only while microphone/audio input is active.
- Display the transcript before submission when appropriate and allow correction.
- Spoken output is optional and user-controllable.
- Handle permission denial, unsupported browser APIs, network failure and provider errors without blocking text chat.
- Respect browser autoplay restrictions and provide explicit play/stop controls.

## Shared intelligence and safety boundaries

- Phoenix AI is a shared layer over permission-scoped module read interfaces and controlled action interfaces.
- Module records remain owned by their originating module. Analytics derives authorised views and does not become a second source of truth.
- NEXORA remains the specialist academic system of record for its defined workflows; Phoenix Academics integrates rather than duplicates those workflows.
- Consequential actions require an explicit user confirmation, then an auditable execution result.
- Memory is owner-controlled, reviewable, correctable, exportable and deletable with provenance.
- Never expose service-role credentials or unrestricted database access to the browser or model.
- UI states must distinguish connected, disconnected, unavailable, unverified and not configured.

## Design direction to explore

Explore distinct concepts before selecting a final visual language:

1. **Phoenix Life:** editorial/personal, expressive typography, deliberate hierarchy, warm human moments against a sophisticated dark or adaptive workspace.
2. **Phoenix Command:** immersive, atmospheric, high-contrast intelligence environment; central core, subtle orbital geometry, fine telemetry and meaningful motion.
3. **Shared identity:** one Phoenix brand, consistent type scale, spacing, iconography, accessibility and motion principles across both environments.

The J.A.R.V.I.S.-style reference informs the Command interaction model and sense of ambition; it is not a mandate to copy its exact visual styling. Avoid generic admin templates, gratuitous glass panels, fake charts, decorative-only controls and excessive card grids.

## Figma exploration

File: https://www.figma.com/design/chI8BVePaQXQ01FZYgsMvK

Current editable Figma pages:
- `01 — Phoenix Life`: personalised Overview with daily Spark, priorities, progress and Command entry.
- `02 — Phoenix Command`: central intelligence core, telemetry, activity/context panels and equal voice/text composer.
- `03 — Visual Language`: colour foundations, typography hierarchy, card/button principles and system-state language.

The pages are first-pass design explorations, not approved final designs. The next design pass must improve distinctiveness, responsive layouts, motion, accessibility, reusable components and data-connected states before implementation approval.

## Implementation sequence and gates

### Gate 0 — Discovery complete
- Recover and inspect the legacy archive.
- Audit current Next.js routes/components and existing cloud actions.
- Verify current Supabase schema, grants, RLS, storage and migrations read-only.
- Inspect NEXORA integration contract and actual boundary.
- Record feature parity and data migration decisions.

### Gate 1 — Design approval
- Explore multiple visual directions for Life and Command.
- Complete desktop and mobile layouts.
- Define tokens, typography, component patterns, interaction states and motion.
- Review against the original Phoenix screenshot and the J.A.R.V.I.S.-style reference.
- No broad frontend replacement before the design direction is approved.

### Gate 2 — Experience shell
- Life is default after authentication.
- Persistent Life/Command switching.
- Responsive navigation and accessible layouts.
- Real loading, empty, error, offline and permission states.

### Gate 3 — Phoenix Life vertical slice
- Restore daily greeting and daily Spark.
- Restore Daily Review, Diary, Weekly Review and relevant Bible Growth workflows after schema/data mapping.
- Persist through authenticated server-side application actions.
- Preserve/import existing LocalStorage records only through an explicit, reviewable migration/import flow.
- Add tests for validation, persistence, owner isolation, export and deletion.

### Gate 4 — Phoenix Command vertical slice
- Build the actual command environment and animated stateful core.
- Integrate a server-side AI provider abstraction with streaming and conversation persistence.
- Implement text commands end-to-end before enabling voice.
- Implement voice input and optional speech output through the shared orchestration layer.
- Test denied microphone permission, unsupported browser, no provider, interrupted stream and retry paths.

### Gate 5 — Intelligence, modules and actions
- Add owner-controlled memory and permission-scoped cross-module retrieval.
- Integrate NEXORA without duplicating academic records/workflows.
- Implement module workflows incrementally.
- Add grounded insights and approved, audited actions.

### Gate 6 — Release readiness
- Automated unit, integration, end-to-end, accessibility, performance and security tests.
- Verify cross-user isolation, RLS, backup/restore and deletion/export.
- Preview verification and explicit production release gate.

## Definition of done

A screen is not complete because it looks convincing. Every visible control must work; displayed metrics must be sourced; persistence must be verified; all user data must be owner-scoped; loading/empty/error states must be present; voice must fail gracefully to text; and consequential AI actions must be confirmed and audited.
