# Custom Toolbar — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/custom-toolbar/page.tsx

---

## 1. Purpose

This sample demonstrates how to build a customized PDF Viewer toolbar UI and drive the EJ2 PDF Viewer via imperative API calls. It replaces the viewer’s built-in toolbar (`enableToolbar={false}`) with several `ToolbarComponent` instances and conditional toolbars for annotation editing, form fields, signatures, and text search. It is not responsible for server-side actions; file open/save uses browser file input and the viewer’s built-in download/print mechanisms.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `matchCase` | `boolean` | `checkBoxChanged(event)` | checkbox toggling | Drives whether `viewer.textSearchModule.searchText(searchText, matchCase)` is case-sensitive. |
| `prevMatchCase` | `boolean` | `initiateTextSearch()` | updated when a new search starts | Tracks last `matchCase` used to decide whether to restart the search. |
| `searchText` | `string` | `inputChange()`, `initiateTextSearch()` | cleared after some searches (e.g., `searchClickHandler`) | Search query used by `viewer.textSearchModule.searchText()`. |
| `isInkEnabled` | `boolean` | `disableInkAnnotation()` / `clickHandler(args)` | toggled via toolbar `ink` item | When enabled, switches annotation mode to Ink and later back to `'None'`. |
| `searchActive` | `boolean` | `initiateTextSearch()` and `nextTextSearch()` / `previousTextSearch()` | `inputChange()` sets false | Controls whether `checkSearchActive()` clears occurrences. |
| `currentPageNumber` | `string` | initialized to `'1'`, then updated by `wireEvent()` and `onPageChange()` | overwritten on each page change | Value shown in the “Page Number” input. |
| `fileName` | `string` | `readFile(evt)` | overwritten on new upload | File name used to set `viewer.downloadFileName` and `viewer.fileName`. |

---

## 3. How It Should Work (Requirements)

### Requirement: Toolbar buttons drive viewer actions

Toolbar interactions should update the PDF viewer state (navigation, zoom, interaction mode, annotation mode, and form designer mode) and update the UI toolbars visibility.

#### Scenario: User clicks zoom/page navigation controls
- **GIVEN** a document is loaded
- **WHEN** the user clicks toolbar item `previous_page` / `next_page` / `fit_to_page` / `zoom_in` / `zoom_out`
- **THEN** the sample calls the corresponding viewer APIs (`viewer.navigation.goToPreviousPage()`, `viewer.magnification.fitToPage()`, `viewer.magnification.zoomIn()`, etc.) and hides conflicting toolbars via DOM style checks.

#### Scenario: User enters a page number and presses Enter
- **GIVEN** the “Page Number” input has focus
- **WHEN** the user presses Enter (`onCurrentPageBoxKeypress` with `event.which === 13`)
- **THEN** the sample calls `viewer.navigation.goToPage(currentPageNumber)` if within bounds, otherwise restores the current value from `viewer.currentPageNumber`.

---

### Requirement: Text search from the custom search UI

The custom search bar should start searches, navigate between matches, and cancel/clear search state.

#### Scenario: User clicks search icon
- **GIVEN** the search input has text
- **WHEN** the user clicks the search icon element `container_search_box-icon`
- **THEN** the sample calls `initiateTextSearch()` which uses `viewer.textSearchModule.cancelTextSearch()` and `viewer.textSearchModule.searchText(searchText, matchCase)`.

#### Scenario: User navigates to next/previous match
- **GIVEN** search results exist
- **WHEN** the user clicks `container_next_occurrence` or `container_prev_occurrence`
- **THEN** the sample calls `viewer.textSearchModule.searchNext()` or `viewer.textSearchModule.searchPrevious()` and updates `searchActive`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Mount the viewer, wire navigation/search UI, and show page count

`React renders CustomToolbar() → <PdfViewerComponent enableToolbar={false} enableNavigationToolbar={false} enableAnnotationToolbar={false} enableCommentPanel={false} documentLoad={documentLoaded} pageChange={onPageChange} resourceUrl=... documentPath=...> → <Inject services={[Magnification, Navigation, LinkAnnotation, BookmarkView, FormFields, FormDesigner, PageOrganizer, ThumbnailView, Print, TextSelection, TextSearch, Annotation]} /> → documentLoaded() (src/app/[theme]/pdfviewer/custom-toolbar/page.tsx) → updatePage elements: '#totalPage' text = 'of ' + viewer.pageCount and '#currentPage' value = '1'`

- **Entry point:** `documentLoaded()`
- **Important flags:** none
- **Special notes:** `componentDidMount()` assigns `viewer` via `ej2_instances` but the active viewer ref is also set via `ref` on `PdfViewerComponent`.

---

### Flow 2: Handle clicks from the custom top toolbar

`User clicks a toolbar item → clickHandler(args) (src/app/[theme]/pdfviewer/custom-toolbar/page.tsx) → (disableInkAnnotation();) viewer APIs → DOM style changes on 'editAnnotationToolbar' / 'textSearchToolbar' / 'formFieldToolbar' → viewer state updates` 

Examples of direct viewer/EJ2 calls present in this flow:
- `viewer.download()` on `save`
- `viewer.navigation.goToPreviousPage()` on `previous_page`
- `viewer.navigation.goToNextPage()` on `next_page`
- `viewer.navigation.goToPage(currentPageNumber)` on Enter in the page input
- `viewer.interactionMode = 'TextSelection'` on `text_selection_tool`
- `viewer.interactionMode = 'Pan'` on `pan_tool`
- `viewer.print.print()` on `print`
- `viewer.annotationModule.setAnnotationMode('Highlight'|'Underline'|'Strikethrough'|'Squiggly')` on highlight tools
- `viewer.annotationModule.setAnnotationMode('Line'|'Arrow'|'Rectangle'|'Circle'|'Polygon'|'Distance')` etc.
- `viewer.annotation.setAnnotationMode('Perimeter'|'Area'|'Radius'|'Volume')`
- `viewer.annotation.setAnnotationMode("Ink")` / `viewer.annotationModule.setAnnotationMode('None')` driven by `isInkEnabled`
- `viewer.formDesignerModule.setFormFieldMode('Textbox'|'Password'|'CheckBox'|'RadioButton'|'DropDown'|'ListBox')`

---

### Flow 3: Load a new PDF from the hidden file input

`User selects a PDF in <input type="file" id="fileUpload"> → readFile(evt) (src/app/[theme]/pdfviewer/custom-toolbar/page.tsx) → FileReader.readAsDataURL(uploadedFile) → onload assigns viewer.documentPath = uploadedFileUrl and viewer.downloadFileName/viewer.fileName → update '#totalPage' text to 'of ' + viewer.pageCount`

- **Entry point:** `readFile(evt)`

---

### Flow 4: Perform, navigate, and clear text search

`User triggers search → initiateTextSearch() (src/app/[theme]/pdfviewer/custom-toolbar/page.tsx) → viewer.textSearchModule.cancelTextSearch() → viewer.textSearchModule.searchText(searchText, matchCase) → searchActive = true → nextTextSearch()/previousTextSearch() call viewer.textSearchModule.searchNext()/searchPrevious() → inputChange() calls viewer?.viewerBase?.clearAllTextSearchOccurrences() and sets searchActive=false → clearTextSearch()/searchClickHandler(e-close) call viewer.textSearchModule.cancelTextSearch() and (viewer as any).textSearch.resetVariablesTextSearch()`

- **Entry point:** `initiateTextSearch()`
- **Important flags:** `searchActive`, `matchCase`, `prevMatchCase`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `clickHandler(args)` | src/app/[theme]/pdfviewer/custom-toolbar/page.tsx | Clicking a toolbar action doesn’t change the viewer | `args.item.id` | Switches on toolbar item ids and calls viewer APIs (navigation/zoom/annotation/form/search/print/save). |
| `documentLoaded()` | src/app/[theme]/pdfviewer/custom-toolbar/page.tsx | Page count or page number input is wrong after load | `viewer.pageCount` | Updates '#totalPage' and initializes '#currentPage'. |
| `onCurrentPageBoxKeypress(event)` | src/app/[theme]/pdfviewer/custom-toolbar/page.tsx | Enter in page number input doesn’t navigate | currentPageBox value | Validates input and calls `viewer.navigation.goToPage(...)` when valid. |
| `initiateTextSearch()` | src/app/[theme]/pdfviewer/custom-toolbar/page.tsx | Search doesn’t return matches or ignores match-case | current text input and matchCase | Cancels previous search and calls `viewer.textSearchModule.searchText(searchText, matchCase)`. |
| `readFile(evt)` | src/app/[theme]/pdfviewer/custom-toolbar/page.tsx | Uploaded file doesn’t load | file selection event | Sets `viewer.documentPath` and file name fields from FileReader result. |

---

## 6. Public Settings / API

This sample has no exported configuration props. The “public” behavior is driven by the toolbar UI items.

| Property | Type | Default | What it controls |
|---|---|---|---|
| `enableToolbar` | `boolean` | `false` | Disables built-in viewer toolbar. |
| `enableNavigationToolbar` | `boolean` | `false` | Disables built-in navigation toolbar so the custom UI is used. |
| `enableAnnotationToolbar` | `boolean` | `false` | Disables built-in annotation UI; toggles `viewer.designerMode` and annotation modes via toolbar buttons. |
| `enableCommentPanel` | `boolean` | `false` | Disables comment panel. |
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/hive-succinctly.pdf` | The default document loaded initially (overridden on file upload). |

---

## 7. Testing Checklist

- [ ] Page load — Manual test: open route and confirm PDF renders, toolbar buttons are visible, and page count displays.
- [ ] Navigation — Manual test: click `previous_page`/`next_page` and verify current page changes.
- [ ] Page number input — Manual test: type a valid page and press Enter; verify it navigates.
- [ ] Zoom — Manual test: click `zoom_in`/`zoom_out` and verify zoom changes.
- [ ] Text search — Manual test: type query, click search, verify matches highlight/selection.
- [ ] Search match navigation — Manual test: use next/previous occurrence buttons.
- [ ] Upload PDF — Manual test: choose a different PDF and verify it loads and page count updates.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | `src/app/[theme]/pdfviewer/custom-toolbar/page.tsx` | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/custom-toolbar/page.tsx

### Depends on:
- @syncfusion/ej2-react-pdfviewer (`PdfViewerComponent`, `Inject`, injected services and viewer instance APIs like `viewer.navigation.*`, `viewer.magnification.*`, `viewer.textSearchModule.*`, `viewer.annotation.*`, `viewer.formDesignerModule.*`)
- @syncfusion/ej2-react-navigations (`ToolbarComponent`, `MenuComponent`)

### Known issues:
- The file includes multiple similar-named handlers (e.g., `onDocumentLoaded` vs `documentLoaded`) and relies on DOM element ids (`currentPage`, `totalPage`, toolbars) for wiring.

### Environment notes:
- This sample is standalone (it uses CDN `documentPath` and does not configure `serviceUrl`).
