# Default — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/default/page.tsx

---

## 1. Purpose

<!--
One short paragraph:
- What does this module do?
- What is it NOT responsible for?
- What other modules does it work with?
-->

This sample renders the Essential JS 2 PDF Viewer with the built-in toolbar and core viewer interactions (viewing, zoom, pan, navigation, text selection, and text search). It is not responsible for server-side persistence or editing workflows (no form designer, signatures, redaction, or save/export logic). It works with the EJ2 PDF Viewer React component via client-side `PdfViewerComponent` instantiation and module injection using the `Inject` component.

---

## 2. Key Flags & State

<!--
Every boolean flag or state variable that changes behavior.
This helps you understand how the module works and why bugs occur.
-->

No boolean state flags are defined in this sample. The only local variable is a non-state viewer reference assigned in the `ref` callback.

---

## 3. How It Should Work (Requirements)

<!--
What the module is supposed to do.
Each Requirement has one or more Scenarios that describe expected behavior.
Use GIVEN/WHEN/THEN format so it reads like plain English.
-->

### Requirement: Render PDF viewer with core interactions

The page should show the PDF Viewer with a toolbar and support for viewing, printing, navigation, zooming/panning, and text search/selection.

#### Scenario: User loads the sample route
- **GIVEN** the page loads in the browser
- **WHEN** the React component renders `PdfViewerComponent`
- **THEN** the viewer initializes using the configured `documentPath`, `resourceUrl`, and injected EJ2 services, and displays the PDF content with toolbar and text/search capabilities.

---

## 4. How It Actually Works (Data Flows)

<!--
Step-by-step: what happens from the moment the user clicks/calls something to the final result.
Start with the trigger (button click, API call).
End with the result (page updated, file saved, etc.).
Include file names so you know where to look.
Example: User clicks button → handler (toolbar.ts) → update (state.ts) → render (view.ts) → page shows change
-->

### Flow 1: Initialize and render the default PDF viewer

`User opens route → Default() (src/app/[theme]/pdfviewer/default/page.tsx) → <PdfViewerComponent documentPath=... resourceUrl=...> (src/app/[theme]/pdfviewer/default/page.tsx) → <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer]} /> (src/app/[theme]/pdfviewer/default/page.tsx) → PDF is rendered with toolbar and interactions`

- **Entry point:** `Default()`
- **Important flags:** none
- **Special notes:** `viewer` is assigned via `ref` callback but no imperative viewer methods are called in this sample.

---

## 5. Where to Start Debugging (Entry Points)

<!--
When a bug report comes in, use this table to know which method to inspect first.
Match the symptom to the "Start here when…" column.
-->

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `Default()` | src/app/[theme]/pdfviewer/default/page.tsx | PDF does not render or toolbar/interactions are missing | none | Instantiates `PdfViewerComponent` and injects required EJ2 services via `Inject`. |

---

## 6. Public Settings / API

<!--
All the properties users can configure for this module.
These define the API contract and are critical for features.
-->

This sample does not expose a custom UI to configure viewer settings at runtime; it hardcodes the viewer properties in JSX.

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf` | The PDF file loaded by the viewer. |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib` | The EJ2 PDF viewer library resources location. |
| `style.height` | `string`/`number` | `640px` | The viewer container height. |

---

## 7. Testing Checklist

<!--
Before shipping, verify these scenarios work correctly.
Tied directly to the Scenarios in Section 3.
-->

- [ ] Render default viewer — Manual test: open the sample route and confirm the toolbar, zoom, pan, navigation, text selection, and text search are visible and functional.

---

## 8. Change History

<!--
Every fix, enhancement, or change to this module gets a line here.
This helps track what was changed and why.
-->

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | `src/app/[theme]/pdfviewer/default/page.tsx` | Initial complete spec derived from sample source. |

---

## 9. Technical Details

<!--
Implementation notes, dependencies, known issues, environment differences.
Facts that help understand how the code is organized.
-->

### Main files:
- src/app/[theme]/pdfviewer/default/page.tsx

### Depends on:
- `@syncfusion/ej2-react-pdfviewer` (PDF Viewer React component)

### Known issues:
- none documented in the sample source

### Environment notes:
- This sample is standalone (it uses `documentPath` from CDN and does not configure `serviceUrl`).
