# AMIS Clear UI — Organizational Identity Profiles v0.5

## Purpose

This document prevents identity, logo, and header rules from leaking between unrelated applications. Every application must declare exactly one profile before UI, print, export, or share-image work begins.

## Required Application File

Each application repository must contain:

```text
docs/design/AMIS-SYSTEM-PROFILE.md
```

Minimum content:

```yaml
profile: REQUIRED_mot_or_amis
system_name_he: ""
system_name_en: ""
organization_name_he: ""
organization_name_en: ""
unit_name_he: ""
unit_name_en: ""
logo_mode: REQUIRED_official_supplied_or_none
logo_asset: ""
languages: []
share_language: ""
developer_credit_mode: REQUIRED_about-only_secondary_or_hidden
```

The `REQUIRED_...` values and an empty `languages` list are deliberate fail-closed placeholders. Replace them with exactly one allowed value before implementation. Remove fields that are not relevant only after an explicit decision; for example, an English name may remain blank in a Hebrew-only system. Do not leave the profile type ambiguous.

## Profile: Ministry of Transport (`mot`)

Use this profile only for a system operated for or on behalf of the Israeli Ministry of Transport and Road Safety.

Required rules:

- Use only the approved official Ministry logo declared in the profile.
- Display the official Ministry name and the relevant division, department, or unit name.
- Keep the system name visually distinct from the organization name.
- Do not present “Aviv Matsa – Smart Information Systems” as the owning brand in the primary header.
- Development credit may appear only in About or another secondary location allowed by the profile.
- Hebrew-only operation is valid when that is the system requirement. Do not add English controls automatically.
- Printed letters and reports must repeat the approved Ministry identity in their header and use the declared unit/contact details in their footer.
- Never reuse a Ministry logo, title, or print header in a non-Ministry application.

## Profile: AMIS / Non-Ministry (`amis`)

Use this profile for personal systems, public tools, or organizational systems that are not Ministry of Transport systems.

Required rules:

- Do not display the Ministry name, Ministry logo, unit names, or a header that could imply Ministry ownership.
- Use the application name and the approved AMIS/personal identity declared in the profile.
- The default is text-only identity. Use a logo only when an approved asset is explicitly supplied and recorded.
- Development credit may be shown according to the declared credit mode.
- Language support follows the profile. Do not add or remove languages merely because another AMIS application uses them.
- Printed reports, letters, exports, and share images must use the same non-Ministry identity.

## Header Matrix

| Element | `mot` | `amis` |
|---|---|---|
| Primary organization | Ministry name | Application/owning organization |
| Logo | Approved official Ministry logo | Approved supplied logo or none |
| Unit name | Required when applicable | Optional |
| System name | Required | Required |
| Developer credit in primary header | No | Only if explicitly approved |
| Ministry branding | Required as declared | Forbidden |
| English UI | Only when required | According to profile |

## Printed Documents

Every generated report or letter must use the same declared profile as the application.

For `mot`:

- official logo;
- Ministry and unit name;
- document title and locally formatted issue date;
- unit/contact footer.

For `amis`:

- system or owning-organization identity;
- no Ministry logo or title;
- approved credit/contact footer when applicable.

Do not mix identity profiles within a document. A document sent to a Ministry customer is not automatically a `mot` document; the operating system's declared profile controls the identity.

## Fail-Closed Rule

If the profile file is missing, contains conflicting values, references an unavailable logo, or does not identify the operating organization clearly:

1. Stop identity and header implementation.
2. Preserve existing assets without copying them elsewhere.
3. Ask the user which profile applies and request the approved names/logo.
4. Continue only after the profile is explicit.

Never infer identity from:

- repository owner or URL;
- color theme;
- dataset contents;
- customer names;
- a screenshot from another application;
- a previous application built by the same developer.

## Review Checklist

- The profile file exists and declares exactly one profile.
- Screen header, print header, footer, About, exports, and share image agree.
- No Ministry identity appears in an `amis` application.
- No invented or unofficial identity appears in a `mot` application.
- Logo assets are approved and accessible.
- Organization, unit, and system names are not conflated.
- Language controls match the declared languages.
- Development credit appears only in the declared location.
