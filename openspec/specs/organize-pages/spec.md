# Organize Pages — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/organize-pages/page.tsx

---

## 1. Purpose

This sample showcases the PDF Viewer Page Organizer capabilities. It opens the page organizer UI the first time the document loads, allowing users to insert/delete/reorder/copy/import/rotate pages and use undo/redo operations, then closes the organizer on subsequent document loads.

---

## 2. Key Flags & State

- `isInitialLoading` (boolean): controls whether the page organizer should be opened automatically.
- `pageOrganizerSettings` (`PageOrganizerSettings`): currently sets `showImageZoomingSlider: true`.
- `viewer` (local ref): assigned via `ref` callback; used to toggle `viewer.isPageOrganizerOpen`.

---

## 3. How It Should Work (Requirements)

### Requirement: Open Page Organizer on the first document load

#### Scenario: First load
- **GIVEN** the sample route is opened
- **WHEN** `documentLoaded()` runs and `isInitialLoading` is true
- **THEN** it sets:
  - `viewer.isPageOrganizerOpen = true`
  - `isInitialLoading = false`

### Requirement: Close Page Organizer on subsequent document loads

#### Scenario: Any later load
- **WHEN** `documentLoaded()` runs and `isInitialLoading` is false
- **THEN** it sets:
  - `viewer.isPageOrganizerOpen = false`

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Initial render → document load toggle

`Default() → PdfViewerComponent(documentLoad=documentLoaded, pageOrganizerSettings=...) → documentLoaded() → viewer.isPageOrganizerOpen toggled based on isInitialLoading`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoaded()` | src/app/[theme]/pdfviewer/organize-pages/page.tsx | Page organizer is not opening (or keeps opening) | Document load events | Sets `viewer.isPageOrganizerOpen` and updates `isInitialLoading` |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf` | Source PDF |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib` | EJ2 viewer library resources |
| `pageOrganizerSettings.showImageZoomingSlider` | `boolean` | `true` | Shows the image zoom slider in organizer UI |
| `documentLoad` | callback | `documentLoaded` | Controls initial organizer open/close |

Injected EJ2 services via `Inject`:
- `Toolbar`, `Magnification`, `Navigation`, `LinkAnnotation`, `BookmarkView`, `ThumbnailView`, `Print`, `TextSelection`, `TextSearch`, `Annotation`, `FormFields`, `FormDesigner`, `PageOrganizer`.

---

## 7. Testing Checklist

- [ ] Page organizer opens on first load — Manual test: open route and confirm the organizer UI appears.
- [ ] Page organizer closes on later load — Manual test: reload the document and confirm organizer does not auto-open.
- [ ] Page organizer UI respects settings — Manual test: confirm image zooming slider is shown.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/organize-pages/page.tsx | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/organize-pages/page.tsx

### Depends on:
- `@syncfusion/ej2-react-pdfviewer` (`PageOrganizer` module + `PdfViewerComponent`)

### Known issues / risk points:
- `documentLoaded()` assumes `viewer` is assigned and that the component’s `documentLoad` event maps to the expected “initial” load; if the viewer triggers multiple loads during initialization, the open/close timing can shift.

### Environment notes:
- The sample loads a PDF from Syncfusion CDN.
