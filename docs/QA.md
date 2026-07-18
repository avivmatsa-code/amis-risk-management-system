# Manual QA record

Run date: 2026-07-18 — completed.

- Passed Hebrew RTL and English LTR switching, including document `lang` and `dir`.
- Passed Azure, Turquoise, Emerald, Violet, Raspberry and Sunset; inspected values confirmed semantic colors remained fixed.
- Passed layouts at 390, 768, 1280 and 1440 CSS pixels. Mobile action rows use intentional horizontal scrolling.
- Create a workbook, project and risk; save, reopen and confirm identifiers, Hebrew, dates, versions and actions.
- Verify failed workbook import leaves active data unchanged.
- Verify current report, historical snapshot, print layout and report Excel export.
- Verify keyboard focus, labels, dialogs, status text and accessible risk-map alternative.
- Passed production build under `/amis-risk-management-system/`; generated HTML points to `/amis-risk-management-system/assets/`.

Automated result: 13/13 tests passed; ESLint passed with no findings; TypeScript/Vite build passed. Vite reports a non-blocking large-chunk warning (primarily the bundled Excel parser); code splitting is a future performance enhancement.

No real Excel data may be committed. `public/sample-risk-data.xlsx` is synthetic only.
