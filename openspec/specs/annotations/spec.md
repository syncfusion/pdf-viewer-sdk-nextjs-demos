# Annotations — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/annotations/page.tsx

---

## 1. Purpose

This sample demonstrates programmatic creation of multiple annotation types in the EJ2 PDF Viewer. On document load, it adds text markup annotations, shape/measurement annotations, stamps (dynamic, sign, and standard business), handwritten signatures, ink, and sticky notes. It is not responsible for editing UI or user-driven persistence; it focuses on initializing a document with predefined annotations via `viewer.annotation.addAnnotation()`. 

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| none | N/A | N/A | N/A | This sample defines no boolean flags or React state. All behavior is driven by `documentLoaded(args)` and the `args.documentName` check. |

---

## 3. How It Should Work (Requirements)

### Requirement: Predefined annotations are added when the document loads

When `annotations-v2.pdf` loads, the viewer should display a set of annotations across multiple pages.

#### Scenario: Document name matches
- **GIVEN** `documentLoad={documentLoaded}` receives an `args` object
- **WHEN** `documentLoaded(args)` evaluates `args.documentName === 'annotations-v2.pdf'`
- **THEN** the sample calls `viewer.annotation.addAnnotation()` for each configured annotation type/settings and renders them on the specified `pageNumber`s.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Add annotations on viewer document load

`PdfViewerComponent loads document → documentLoaded(args) (src/app/[theme]/pdfviewer/annotations/page.tsx) → viewer.annotation.addAnnotation(...) (multiple times) → viewer renders annotations on pages 1-6`

- **Entry point:** `documentLoaded(args)`
- **Important flags:** the `args.documentName` equality check
- **Special notes:** The sample uses the string type argument in `viewer.annotation.addAnnotation("Highlight"|...|"StickyNotes", settings, [stampVariant...])` and passes settings objects typed as `HighlightSettings`, `UnderlineSettings`, etc.

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoaded(args)` | src/app/[theme]/pdfviewer/annotations/page.tsx | An expected annotation is missing | `args.documentName` plus viewer instance | Adds annotations via `viewer.annotation.addAnnotation()` based on the matched document. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/annotations-v2.pdf` | The PDF loaded by the viewer. |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib` | The EJ2 PDF viewer resource location. |

---

## 7. Testing Checklist

- [ ] Initial annotations appear — Manual test: open route and confirm highlight/underline/strikethrough/squiggly, shapes/measurements, stamps, signatures, ink, and sticky notes are visible.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | `src/app/[theme]/pdfviewer/annotations/page.tsx` | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/annotations/page.tsx

### Depends on:
- @syncfusion/ej2-react-pdfviewer (`PdfViewerComponent`, `Inject`, and annotation-related services)

### Known issues:
- None documented in the sample.

### Environment notes:
- This sample is standalone (it uses CDN `documentPath` and no `serviceUrl`).
