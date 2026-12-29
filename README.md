# AMIS Risk Management System

מערכת אינטרנטית מקומית לניהול סיכונים ברמת פרויקט ופורטפוליו. המערכת פועלת כולה בדפדפן; אין Backend, הזדהות או העלאת תוכן Excel לרשת. מדידת ביקורים וביצועי טעינה כלליים באמצעות Google Analytics ו־Cloudflare Web Analytics היא אופציונלית, לאחר אישור מפורש בלבד; לא נשלחים נתוני סיכונים או תוכן עבודה. קובץ `.xlsx` מקומי הוא מקור הנתונים הרשמי.

## AMIS Clear UI

- Standard repository: https://github.com/avivmatsa-code/amis-clear-ui
- Standard version: **AMIS Clear UI v0.5**
- Source commit: [`07aa649be296241d517184db9f8b8e4b475fd80e`](https://github.com/avivmatsa-code/amis-clear-ui/commit/07aa649be296241d517184db9f8b8e4b475fd80e)
- Standard files are copied without modification to `AGENTS.md` and `docs/design/`; the approved application-specific identity is declared in `docs/design/AMIS-SYSTEM-PROFILE.md`.

The implementation uses the standard tokens, Arial, CSS logical properties, a collapsible side navigation, all six standard themes plus the profile-approved optional Gray theme, immediate picker dismissal after theme selection, fixed semantic/risk colors, Hebrew RTL and English LTR, responsive record cards, restrained panels, visible focus, a dark-surface primary-action treatment, and the required About dialog. No logo, gradients, glass effects, decorative artwork, Help, or inactive fault-reporting links were added.

## Technology

React + TypeScript + Vite provides a maintainable static single-page application that builds correctly for a GitHub Pages subpath. SheetJS reads and writes Excel entirely in the browser. IndexedDB stores a local recovery copy; it never replaces the official Excel file.

## Install, run and test

```bash
pnpm install
pnpm run dev
pnpm run lint
pnpm test
pnpm run build
```

The production base path is `/amis-risk-management-system/`. Preview it with `npm run preview`.

## Excel workflow

1. **New file** creates an empty workbook in memory; it is not yet saved to disk.
2. **Open Excel** validates all required sheets and `schemaVersion` before replacing active data.
3. **Save Excel** opens a Save As dialog with `Risk-Management-Data-File.xlsx` as the default; the user can change the name and location. Browsers without File System Access support use a named download fallback.
4. After every successful change, an IndexedDB recovery copy is written locally and the interface clearly shows that disk changes remain unsaved.
5. On a later visit, a newer recovery copy can be restored or dismissed. It is not presented as a saved Excel file.
6. The File System Access API is not universal; unsupported browsers use an explicit download fallback.

See [Excel schema](docs/EXCEL-SCHEMA.md). Only the fully synthetic `public/sample-risk-data.xlsx` is included for testing.

## GitHub Pages

The workflow `.github/workflows/pages.yml` runs lint, tests and build, uploads `dist`, and deploys to GitHub Pages. In repository **Settings → Pages**, choose **GitHub Actions** as the source if GitHub does not select it automatically.

Expected URL: https://avivmatsa-code.github.io/amis-risk-management-system/

## Limitations

- This local, unauthenticated application is not collaborative. There is no identity verification or conflict resolution.
- The Excel workbook contains all business data; protect it according to its sensitivity.
- Direct selection of a save location depends on File System Access browser support; other browsers save through their download flow.
- Activity-log actor identity is intentionally absent because the application has no authentication.
- Category reordering and editing custom category names are represented in the schema but the first UI exposes activation/deactivation; direct name editing/reordering remains a documented enhancement.
