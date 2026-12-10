# Hand Written Signature — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/hand-written/page.tsx

---

## 1. Purpose

This sample demonstrates the Handwritten signature and initial support in the PDF Viewer. When the document loads for the first time, it explicitly switches the viewer into handwritten signature annotation mode.

It is not responsible for saving/signing workflows beyond setting the annotation mode.

---

## 2. Key Flags & State

- `viewer` (local variable): assigned via the `ref` callback; used to call `viewer.annotationModule.setAnnotationMode(...)`.
- `isInitialLoading` (boolean): guards that the initial annotation mode switch runs only once.

---

## 3. How It Should Work (Requirements)

### Requirement: Switch to Handwritten signature annotation mode on initial document load

#### Scenario: User opens the route
- **GIVEN** the page loads and the PDF Viewer begins loading `handwritten-signature.pdf`
- **WHEN** `documentLoad` fires and `isInitialLoading` is true
- **THEN** the sample calls:
  - `viewer.annotationModule.setAnnotationMode('HandWrittenSignature')`
  - and sets `isInitialLoading = false`

---

## 4. How It Actually Works (Data Flows)

### Flow 1: First load → set annotation mode

`Form load → PdfViewerComponent.documentLoad(documentLoaded) → documentLoaded() → if isInitialLoading: annotationModule.setAnnotationMode('HandWrittenSignature') → isInitialLoading=false`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoaded()` | src/app/[theme]/pdfviewer/hand-written/page.tsx | Handwritten signature mode isn’t activated | Viewer ref and first document load | Sets `annotationModule` mode to `HandWrittenSignature` once |

---

## 6. Public Settings / API

This sample configures the viewer via props and uses a viewer callback.

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/handwritten-signature.pdf` | Source PDF |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib` | EJ2 viewer library resources |
| `documentLoad` | `( ) => void` | `documentLoaded` (local) | Called on document load; used to set annotation mode |
| `style.height` | `string` | `640px` | Viewer height |

Injected EJ2 services via `Inject`:
- `Toolbar`, `Magnification`, `Navigation`, `LinkAnnotation`, `BookmarkView`, `ThumbnailView`, `Print`, `TextSelection`, `TextSearch`, `Annotation`, `FormFields`, `FormDesigner`, `PageOrganizer`.

---

## 7. Testing Checklist

- [ ] Handwritten signature mode activates on first load — Manual test: open sample route and verify the annotation mode/UI enters handwritten signature mode.
- [ ] Mode doesn’t repeatedly re-initialize — Manual test: reload document/view and ensure `isInitialLoading` prevents multiple mode switches.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/hand-written/page.tsx | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/hand-written/page.tsx

### Depends on:
- `@syncfusion/ej2-react-pdfviewer` (PDF Viewer component + annotation module access)

### Known issues / risk points:
- The mode switch assumes `viewer.annotationModule` is available at the time `documentLoaded()` runs (it is expected to be true for this sample’s lifecycle).
- `isInitialLoading` is a local variable; if the component is remounted, it resets to `true` and will re-trigger the mode switch.

### Environment notes:
- The sample loads the PDF from Syncfusion CDN.
