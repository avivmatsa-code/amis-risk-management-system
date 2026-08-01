# AGENTS.md — AMIS Clear UI

## Scope

This repository uses the AMIS Clear UI design standard by Aviv Matsa – Smart Information Systems.

Before changing any user interface, read:

- `docs/design/AMIS-DESIGN-STANDARD.md`
- `docs/design/amis-tokens.css`
- `docs/design/AMIS-SYSTEM-PROFILE.md`

The system profile is mandatory. It must explicitly contain either `profile: mot` or `profile: amis`. If it is missing, conflicting, or ambiguous, stop and ask which profile applies. Never infer the profile from colors, repository ownership, data content, or another application.

## Design Requirements

- Treat AMIS Clear UI v0.5 as the source of truth for visual design.
- Use Fluent 2 only as conceptual inspiration. Do not copy Microsoft branding, product screens, logos, fonts, or branded assets.
- Preserve a clean, spacious, calm, professional information-system appearance.
- Prefer whitespace and hierarchy over excessive cards, borders, and shadows.
- Do not use gradients, glass effects, decorative illustrations, oversized headings, or heavy animation unless explicitly requested.
- Use the provided design tokens. Do not introduce arbitrary colors, spacing values, radii, or shadows when an existing token is suitable.
- Default theme: `azure`. Standard systems support exactly `azure`, `turquoise`, `emerald`, `violet`, `raspberry`, and `sunset`.
- Aviv Matsa personal systems that are not Ministry of Transport systems may also offer `gray`.
- Ministry of Transport systems must not show or use `gray`.
- Migrate saved v0.1 themes: `ocean` to `azure`, `forest` to `emerald`, and `plum` to `violet`.
- Theme names must be displayed only in the current interface language.
- Theme pickers must close immediately after theme selection. Do not require Apply, OK, or Close after choosing a theme.
- Theme changes must not alter semantic status colors or layout.
- Support exactly the languages declared in the system profile, with complete RTL/LTR behavior where applicable.
- Do not add a language selector when the profile declares only one language.
- Use CSS logical properties where possible.
- Use Arial as the default font unless the repository explicitly documents another licensed font.
- For `mot` systems, use only the approved official Ministry logo and institutional names declared in the system profile.
- For `amis` systems, never use the Ministry name, logo, or institutional header.
- Do not invent or add a logo. An `amis` system is text-only until an approved logo is supplied.
- Apply the same identity profile to application screens, printed letters, reports, exported documents, and share images.
- Do not add Help or Report-a-problem options until working content or destinations are supplied.

## Identity Profile Requirements

- `mot`: show the approved Ministry logo, Ministry name, unit/department name, and system name as declared in the profile.
- `amis`: show the application/AMIS identity and never display Ministry branding.
- Development credit must not replace the operating organization's identity.
- A supplied identity asset may be used only in the profile for which it was approved.
- Do not copy identity decisions from another repository.

Read `ORGANIZATIONAL-PROFILES.md` in the standard repository when creating or changing identity, screen headers, print headers, document footers, or logos.

## Header Requirements

The application header should include, when relevant:

- application name;
- a restrained `BETA` badge while the product is beta;
- current date or system date under the application name;
- a language selector only when more than one language is declared in the system profile;
- display settings for choosing the allowed AMIS themes;
- an About action.

Do not show contextual information such as work month, customer, case, file, or period under the application name in the header. Place contextual information in the workspace, filters, summary cards, or internal screen headings.

Do not add tabs solely to make the application appear multi-page.

## Primary Action On Dark Backgrounds

A primary button on a dark header or dark surface must include a visible light border or subtle inner outline. Prefer the tokens `--header-primary-button-border` and `--header-primary-button-inner-outline`.

## About Dialog

Every beta application must provide an About dialog containing:

- application name;
- version number;
- version date;
- Beta status;
- a warning that errors or inaccuracies may occur;
- `Aviv Matsa – Smart Information Systems`;
- a statement that the system was designed and developed by Aviv Matsa with the assistance of AI tools;
- copyright year.

Version display format:

```text
גרסת מערכת: 1.3.2 · 18 ביולי 2026
System version: 1.3.2 · July 18, 2026
```

## Social Share Preview

Every public AMIS application must include:

- a `1200x630` JPG preview image with a new unique filename;
- system name and short slogan-like description in the share language declared by the profile;
- organization identity, logo use, and developer credit exactly as permitted by the profile;
- complete Open Graph and Twitter metadata in `index.html`;
- a public direct URL for the image;
- a fresh cache-busting URL for WhatsApp testing.

Read `SOCIAL-SHARE-PREVIEW.md` in the standard repository when implementing this requirement.

## Navigation

- Single-workspace application: no unnecessary primary navigation or tabs.
- Up to four top-level areas: top navigation may be used.
- Medium or information-rich application: use a collapsible side navigation.
- Tabs are only for related views within the same context.
- About is a dialog, not a primary tab.

## Before Completing A UI Task

1. Verify that `docs/design/AMIS-SYSTEM-PROFILE.md` exists and that every screen and generated document uses the declared identity.
2. Verify that no Ministry logo or institutional title appears in an `amis` system, and that a `mot` system uses only approved Ministry assets.
3. Verify Hebrew RTL and English LTR when both languages are required by the profile.
4. Verify all six standard themes.
5. For Aviv Matsa personal non-Ministry-of-Transport systems, verify Gray when it is enabled.
6. Check 390px, 768px, 1280px, and 1440px widths.
7. Confirm that theme selection closes the picker immediately.
8. Confirm that no unapproved logo, Help option, or Report-a-problem option was invented.
9. Confirm that new colors and spacing use tokens.
10. Confirm semantic success, warning, danger, and info colors do not change by theme.
11. Confirm About includes version number and version date.
12. Confirm social preview image and Open Graph/Twitter metadata are present for public apps.
13. Summarize deviations from the standard.
