# Right To Left — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/right-to-left/page.tsx

---

## 1. Purpose

This sample configures the PDF Viewer for right-to-left (RTL) languages by enabling RTL layout and loading Arabic locale strings. It also sets a default annotation `author` value via `annotationSettings`. It does not provide an interactive toggle; RTL is enabled via static `enableRtl` and `locale` props.

---

## 2. Key Flags & State

- No React state.
- `viewer` (ref/local variable) is used only for assignment; there are no callbacks.
- RTL + localization configuration:
  - `enableRtl={true}`
  - `locale='ar-AE'`
  - `L10n.load({ 'ar-AE': { 'PdfViewer': { ... }}})` defines Arabic translations for viewer UI strings.
- Annotation default metadata:
  - `annotationSettings={{ author: 'مقبول' }}`

---

## 3. How It Should Work (Requirements)

### Requirement: Render viewer in RTL mode with Arabic UI text

#### Scenario: Sample route is opened
- **GIVEN** the user opens the RTL route `/:theme/pdfviewer/right-to-left`
- **WHEN** `PdfViewerComponent` renders with `enableRtl=true` and `locale='ar-AE'`
- **THEN** the viewer switches its text direction/layout to RTL and displays UI strings using the Arabic localization from `L10n.load`.

#### Scenario: Annotation metadata is pre-filled
- **GIVEN** the viewer is running with RTL configuration
- **WHEN** annotations are added using the viewer’s annotation features
- **THEN** annotation author metadata should default to `مقبول` (as configured in `annotationSettings.author`).

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Load Arabic localization dictionary

`Module load → L10n.load({'ar-AE': {'PdfViewer': {...}}})`

- **Entry point:** top-level `L10n.load` call (executed during module evaluation)

### Flow 2: Instantiate RTL viewer

`RightToLeft() → <PdfViewerComponent documentPath=rtl-text.pdf resourceUrl=... enableRtl={true} locale='ar-AE' annotationSettings={{author:'مقبول'}}> → <Inject services=[Toolbar, Magnification, Navigation, ..., Annotation, FormFields, FormDesigner, PageOrganizer] />`

- **Entry point:** `RightToLeft()` component render
- **Result:** RTL layout + Arabic UI strings.

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `RightToLeft()` | src/app/[theme]/pdfviewer/right-to-left/page.tsx | Layout isn’t RTL or locale isn’t applied | route opened | Sets `enableRtl=true`, `locale='ar-AE'`, and `annotationSettings.author`. |
| `L10n.load(...)` | src/app/[theme]/pdfviewer/right-to-left/page.tsx | UI strings show English instead of Arabic | module evaluated | Loads Arabic `PdfViewer` translation map for `ar-AE`. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `PdfViewerComponent.documentPath` | string | `https://cdn.syncfusion.com/content/pdf/rtl-text.pdf` | PDF loaded in the viewer. |
| `PdfViewerComponent.resourceUrl` | string | `https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib` | EJ2 viewer library scripts. |
| `enableRtl` | boolean | `true` | Enables RTL layout. |
| `locale` | string | `ar-AE` | Selects localization culture for UI strings. |
| `annotationSettings.author` | string | `مقبول` | Default author metadata applied to annotations. |

EJ2 API usage:

| API | Where | Purpose |
|---|---|---|
| `L10n.load(...)` | module top | Loads locale strings for the PDF Viewer. |

---

## 7. Testing Checklist

- [ ] Open the route and confirm the viewer renders `rtl-text.pdf`.
- [ ] Verify that the viewer UI/layout is right-to-left (toolbar/content alignment, directionality).
- [ ] Verify key UI strings (e.g., Open/Download/Cancel, annotation-related strings) appear in Arabic based on `L10n.load`.
- [ ] Add an annotation and confirm its author metadata defaults to `مقبول`.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/right-to-left/page.tsx | Initial complete spec derived from sample source (RTL + `ar-AE` localization via `L10n.load`). |

---

## 9. Technical Details

### Main files
- src/app/[theme]/pdfviewer/right-to-left/page.tsx

### Depends on
- @syncfusion/ej2-react-pdfviewer (`PdfViewerComponent`, `Inject`, and the `Annotation` service)
- @syncfusion/ej2-base (`L10n`)

### Known risks / gotchas
- Localization ordering:
  - `L10n.load` is executed at module evaluation time; if this file isn’t imported/loaded as expected, Arabic UI strings won’t be available.
- Locale key mismatch:
  - `locale='ar-AE'` must match the key used in `L10n.load` (`'ar-AE'`).

### Deployment/environment notes
- PDF is loaded from CDN via `documentPath`.
- Resource scripts are loaded from CDN via `resourceUrl`.
