# AMIS Risk Management System

מערכת אינטרנטית מקומית לניהול סיכונים ברמת פרויקט ופורטפוליו. המערכת פועלת כולה בדפדפן; אין Backend, הזדהות, telemetry או העלאת תוכן Excel לרשת. קובץ `.xlsx` מקומי הוא מקור הנתונים הרשמי.

## AMIS Clear UI

- Standard repository: https://github.com/avivmatsa-code/amis-clear-ui
- Standard version: **AMIS Clear UI v0.2**
- Source commit: [`e93046c6eab7e681b85b4487b46b996f9bd92332`](https://github.com/avivmatsa-code/amis-clear-ui/commit/e93046c6eab7e681b85b4487b46b996f9bd92332)
- Copied without modification to `AGENTS.md` and `docs/design/`.

The implementation uses the standard tokens, Arial, CSS logical properties, a collapsible side navigation, exactly six themes, fixed semantic/risk colors, Hebrew RTL and English LTR, responsive record cards, restrained panels, visible focus, a dark-surface primary-action treatment, and the required About dialog. No logo, gradients, glass effects, decorative artwork, Help, or inactive fault-reporting links were added.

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
3. **Save Excel** downloads a complete updated workbook. Keep it in an appropriately protected location.
4. After every successful change, an IndexedDB recovery copy is written locally and the interface clearly shows that disk changes remain unsaved.
5. On a later visit, a newer recovery copy can be restored or dismissed. It is not presented as a saved Excel file.
6. The File System Access API is not universal; version 0.1.0 therefore uses an explicit download fallback rather than claiming a direct disk save.

See [Excel schema](docs/EXCEL-SCHEMA.md). Only the fully synthetic `public/sample-risk-data.xlsx` is included for testing.

## GitHub Pages

The workflow `.github/workflows/pages.yml` runs lint, tests and build, uploads `dist`, and deploys to GitHub Pages. In repository **Settings → Pages**, choose **GitHub Actions** as the source if GitHub does not select it automatically.

Expected URL: https://avivmatsa-code.github.io/amis-risk-management-system/

## Limitations

- This local, unauthenticated application is not collaborative. There is no identity verification or conflict resolution.
- The Excel workbook contains all business data; protect it according to its sensitivity.
- Browser download is the cross-browser save mechanism; direct overwrite through File System Access is not included in 0.1.0.
- Activity-log actor identity is intentionally absent because the application has no authentication.
- Category reordering and editing custom category names are represented in the schema but the first UI exposes activation/deactivation; direct name editing/reordering remains a documented enhancement.

