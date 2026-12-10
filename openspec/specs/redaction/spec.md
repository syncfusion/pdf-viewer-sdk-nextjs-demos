# Redaction — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/redaction/page.tsx

---

## 1. Purpose

This sample enables PDF redaction features in the Essential JS 2 PDF Viewer by turning on the redaction toolbar and configuring toolbar items to include redaction edit mode. It does not implement any custom server calls in React code; redaction behavior is handled by the viewer’s built-in redaction tool. It works with the viewer lifecycle callbacks (`created`, `documentLoad`) to ensure redaction UI is visible.

---

## 2. Key Flags & State

- `viewer` (ref/local variable): used to call toolbar methods.
- No React state flags.
- Toolbar configuration:
  - `viewer.toolbarSettings` is overridden in `created()` with a toolbar item set that includes `RedactionEditTool`.
- Redaction UI visibility:
  - `viewer.toolbar.showRedactionToolbar(true)` is called inside `documentLoad`.

---

## 3. How It Should Work (Requirements)

### Requirement: Show redaction toolbar and allow redaction

#### Scenario: Document loads and redaction toolbar becomes available
- **GIVEN** the redaction route is opened
- **WHEN** `PdfViewerComponent` fires `documentLoad`
- **THEN** the sample shows the redaction toolbar (via `viewer.toolbar.showRedactionToolbar(true)`) and users can mark areas/pages for redaction.

#### Scenario: User performs redaction
- **GIVEN** the redaction UI is visible
- **WHEN** the user marks sensitive content and triggers the redaction action (via viewer redaction UI)
- **THEN** the viewer performs redaction and updates the displayed document according to the viewer’s built-in redaction workflow.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Initialize viewer and configure toolbar in created()

`Redaction() → <PdfViewerComponent documentPath=pdf-succinctly.pdf resourceUrl=... created={created} documentLoad={documentLoad}> → created() → viewer.toolbarSettings={..., 'RedactionEditTool', ...} → viewer.dataBind()`

- **Entry point:** `created()`
- **Result:** toolbar items include redaction tools.

### Flow 2: Make redaction toolbar visible on document load

`documentLoad() → viewer.toolbar.showRedactionToolbar(true)`

- **Entry point:** `documentLoad`
- **Result:** the redaction UI is displayed after document is ready.

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `created()` | src/app/[theme]/pdfviewer/redaction/page.tsx | Redaction tool buttons aren’t visible on the toolbar | viewer initialized | Applies `viewer.toolbarSettings` including `RedactionEditTool` then calls `viewer.dataBind()`. |
| `documentLoad()` | src/app/[theme]/pdfviewer/redaction/page.tsx | Redaction toolbar UI isn’t shown after PDF loads | PDF finished loading | Calls `viewer.toolbar.showRedactionToolbar(true)`. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `PdfViewerComponent.documentPath` | string | `https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf` | Source PDF. |
| `PdfViewerComponent.resourceUrl` | string | `https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib` | EJ2 viewer scripts. |
| `created` | callback | `created()` | Sets toolbar item configuration and calls `dataBind()`. |
| `documentLoad` | callback | `documentLoad()` | Shows redaction toolbar UI. |
| `style.height` | string/number | `640px` | Viewer container height. |

EJ2 API usage:

| API | Where | Purpose |
|---|---|---|
| `viewer.toolbarSettings = {...}` | `created()` | Defines toolbar items including redaction edit tool. |
| `viewer.toolbar.showRedactionToolbar(true)` | `documentLoad()` | Makes redaction toolbar visible. |
| `viewer.dataBind()` | `created()` | Applies toolbar changes to the viewer UI. |

---

## 7. Testing Checklist

- [ ] Open the route and confirm the PDF renders.
- [ ] Confirm toolbar includes `RedactionEditTool`.
- [ ] Confirm redaction toolbar UI is visible after document load.
- [ ] Mark a region on a page for redaction using viewer UI.
- [ ] Trigger the redaction action and confirm redacted content is permanently removed (per the viewer’s redaction behavior).
- [ ] Verify any subsequent interactions still work after redaction (pan/zoom/navigation).

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/redaction/page.tsx | Initial complete spec derived from sample source (toolbar + redaction toolbar visibility). |

---

## 9. Technical Details

### Main files
- src/app/[theme]/pdfviewer/redaction/page.tsx

### Depends on
- @syncfusion/ej2-react-pdfviewer (`PdfViewerComponent`, `Inject`, toolbar and redaction-related toolbar actions)

### Known risks / gotchas
- Redaction correctness depends on the viewer’s internal redaction workflow.
  - If the viewer expects additional configuration (for example, redaction save/reload behavior) not provided in this sample, redaction may fail silently or not update as expected.
- Lifecycle ordering:
  - Redaction toolbar visibility is set in `documentLoad`; if `documentLoad` doesn’t fire (document name mismatch, viewer error), the redaction UI won’t appear.

### Deployment/environment notes
- PDF is loaded from CDN (`documentPath`).
- Uses `resourceUrl` from CDN; ensure network access for EJ2 scripts and PDF asset.
