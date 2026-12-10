# Programmatic Operations — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/programmatic-operations/page.tsx

---

## 1. Purpose

<!--
One short paragraph:
- What does this module do?
- What is it NOT responsible for?
- What other modules does it work with?
-->

This sample demonstrates programmatically adding and updating PDF annotations inside the Essential JS 2 PDF Viewer using the `viewer.annotation.addAnnotation` and `viewer.annotation.editAnnotation` APIs. It is not responsible for server-side persistence of edited PDFs, but it does integrate a remote file uploader (Save/Remove) to support custom stamp images as base64. It also wires annotation selection/move/resize events back into the React property panel.

---

## 2. Key Flags & State

<!--
Every boolean state variable that changes behavior.
This helps you understand how the module works and why bugs occur.
-->

- `selectedAnnotation` (ref): holds the current annotation model used to build annotation settings for add/edit.
- `currentEditCommentId` (ref): tracks which reply comment is being edited via the context menu.
- `isDeleteBoundsDisabled` (state): disables Delete Bounds when only one bound exists.
- `isDeleteVertexDisabled` (state): disables Delete Vertex when fewer than 2 vertices exist.
- UI visibility/editing flags (state):
  - `show*` flags controlling which property rows/sections are visible (e.g., bounds/vertex/stroke/free-text/stamp type/custom uploader).
  - `lockAnnotations` (state) and `printAnnotation` (state) reflect on `selectedAnnotation.current.isLocked` and `selectedAnnotation.current.isPrint`.
- Annotation editing mode:
  - `isEditing` (state) controls Add Reply vs Update Reply buttons.
  - `showUpdateAnnotButton`/`showAddAnnotButton` control the footer actions.

---

## 3. How It Should Work (Requirements)

<!--
What the module is supposed to do.
Each Requirement has one or more Scenarios that describe expected behavior.
Use GIVEN/WHEN/THEN format so it reads like plain English.
-->

### Requirement: Pre-load a variety of annotation types

#### Scenario: Sample loads its document
- **GIVEN** the user opens the route `/:theme/pdfviewer/programmatic-operations`
- **WHEN** the PDF viewer fires `documentLoad`
- **THEN** the sample adds pre-defined annotations to the document (text markup, shape, measurement, free text, stamp variations, ink, sticky notes) using `viewer.annotation.addAnnotation`.

### Requirement: Select, inspect, and update existing annotations

#### Scenario: Select an annotation from the viewer
- **GIVEN** the PDF has annotations from `documentLoaded`
- **WHEN** the user clicks an annotation
- **THEN** `annotationSelected` updates `selectedAnnotation` and enables the comment panel, and the right-side property UI is populated with annotation settings.

#### Scenario: Move or resize an annotation
- **GIVEN** an annotation is selected
- **WHEN** the user moves or resizes it
- **THEN** the sample captures `annotationMove`/`annotationResize` events, updates bounds/vertex data inside `selectedAnnotation`, and refreshes the UI state.

#### Scenario: Apply updates
- **GIVEN** the user changes properties in the panel
- **WHEN** the user clicks `Update`
- **THEN** the sample constructs an updated annotation settings object via `annotationUpdate()` and calls `viewer.annotation.editAnnotation(updatedValues)`.

### Requirement: Add new annotations of selected type

#### Scenario: Add an annotation
- **GIVEN** the user selects an `Annotation Type` and provides properties
- **WHEN** the user clicks `Add Annotation`
- **THEN** the sample uses `viewer.annotation.addAnnotation(annotationType, settings[, stampItem])`, including special handling for Line/Arrow/Distance/Polygon-style vertex points and stamp/ink types.

### Requirement: Add/edit/delete annotation replies

#### Scenario: Add a reply
- **GIVEN** `Reply` is enabled and a reply author/content/status is set
- **WHEN** the user clicks `Add Reply`
- **THEN** `updateReply()` appends a reply model to `selectedAnnotation.current.replies` and updates UI.

#### Scenario: Edit or delete a reply
- **GIVEN** a reply exists and the user uses the reply context menu
- **WHEN** the user selects `Edit` or `Delete`
- **THEN** the sample uses `onEditButtonClick`, `updateEditReply`, and `onreplycommentdelete` to modify the local reply array.

### Requirement: Upload a custom stamp image (CustomStamp)

#### Scenario: Upload and apply a custom stamp image
- **GIVEN** the selected annotation type is `CustomStamp` (uploader section visible)
- **WHEN** the user uploads an image
- **THEN** `onFileSuccess` converts the uploaded Blob to base64 and stores it in `selectedAnnotation.current.customStampImageSource` so `Add Annotation`/`Update` can include `customStamps` data.

---

## 4. How It Actually Works (Data Flows)

<!--
Step-by-step: what happens from the moment the user clicks/calls something to the final result.
-->

### Flow 1: Viewer initialization and module injection

`ProgrammaticOperations() → <PdfViewerComponent ref=viewer documentPath=... resourceUrl=... toolbarSettings=... enableAnnotationToolbar={false} documentLoad=documentLoaded annotationSelect=annotationSelectedEvent annotationUnSelect=annotationUnSelectedEvent annotationMove=onAnnotationMoved annotationResize=onAnnotationResized> → <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer]} />`

- **Entry point:** `ProgrammaticOperations()` (component render)
- **What it enables:** viewer toolbar + PDF navigation/text interactions + annotation framework APIs.
- **Key note:** annotation toolbar inside the viewer is disabled (`enableAnnotationToolbar={false}`); the sample manages annotation creation via its property panel.

### Flow 2: documentLoad pre-populates annotations

`documentLoad(documentLoaded) → (if documentName === 'annotations-v3.pdf') { viewer.annotation.addAnnotation(... for many types ...) } → selectedAnnotation.current = new AnnotationBase() → annotationUnSelectedEvent()`

- **Entry point:** `documentLoaded(e: LoadEventArgs)`
- **Result:** annotations are visible immediately after document load.
- **Special cases:**
  - Stamps are added using different `StampItem` enums (`DynamicStampItem`, `SignStampItem`, `StandardBusinessStampItem`).
  - Custom stamp uses `customStamps: [{ customStampName, customStampImageSource }]` with base64 string.
  - Ink stamp uses either predefined `path` strings for ink types.

### Flow 3: Select annotation → build UI model

`User selects annotation → annotationSelectedEvent(args) → selectedAnnotation.current.annotationSelected=true → currentUpdateAnnotIdRef.current=args.annotationId → getAnnotationByID(id) → updateProperties(currentAnnotation) → updatePropertiesInUI() → show/hide panel sections`

- **Entry point:** `annotationSelectedEvent` then `updateProperties` then `updatePropertiesInUI`

### Flow 4: Move/resize annotation → sync UI model

`annotationMove/annotationResize events → onAnnotationMoved/onAnnotationResized → selectedAnnotation.current bounds/vertexPoints updated → updateProperties(currentAnnotation) → updatePropertiesInUI()`

- **Entry point:** `onAnnotationMoved`, `onAnnotationResized`

### Flow 5: Add Annotation button

`Add Annotation click → addNewAnnotation() → annotationSettings() → viewer.annotation.addAnnotation(...)`

- **Entry point:** `addNewAnnotation()`
- **Special handling:***
  - Line/Arrow/Distance set `vertexPoints` and `offset` before calling add.
  - Polygon/Perimeter/Area/Volume ensure default vertex loops exist when none were provided.
  - Stamp logic chooses behavior based on `selectedAnnotation.current.stampType`.
  - CustomStamp converts pixel-to-point for `offset/width/height`, and sets `customStamps`.
  - Ink logic sets `selectedAnnotation.current.path` depending on `inkAnnotationType`.

### Flow 6: Update button

`Update click → updateChangesAnnotation() → annotationToUpdate = getAnnotationByID(currentUpdateAnnotIdRef.current) → updatedValues = annotationUpdate(annotationToUpdate) → viewer.annotation.editAnnotation(updatedValues)`

- **Entry point:** `updateChangesAnnotation()` then `annotationUpdate()`
- **How comments/replies are incorporated:** `annotationUpdate()` calls `updateAnnotationComments(currentAnnotation)` which sets `note/notes` and determines `commentType` and reply comment deltas.

### Flow 7: Reply context menu and reply editing

`Reply context menu open → openContextMenu(event) → ContextMenu select → contextMenuItemSelected() → onEditButtonClick() / onreplycommentdelete() → updateEditReply() or local replies update`

- **Entry points:** `openContextMenu`, `contextMenuItemSelected`, `updateEditReply`, `onreplycommentdelete`

### Flow 8: Custom stamp uploader → base64 → add/update stamp

`Uploader created/uploaded → onUploaderCreated() attaches dropArea → user uploads image → onFileSuccess(Blob) converts to base64 → selectedAnnotation.current.customStampImageSource updated → Add Annotation/Update includes customStamps[]`

- **Entry points:** `onFileSuccess`, `convertBlobToBase64`, `annotationSettings()`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoaded` | src/app/[theme]/pdfviewer/programmatic-operations/page.tsx | Preloaded annotations are missing/incorrect | viewer loaded + `e.documentName` | Adds all sample annotations via `viewer.annotation.addAnnotation` and resets selection/UI. |
| `annotationSelectedEvent` | src/app/[theme]/pdfviewer/programmatic-operations/page.tsx | Clicking an annotation doesn’t populate the panel | an annotation exists + correct click | Fetches annotation by `annotationId` and calls `updateProperties()` + `updatePropertiesInUI()`. |
| `onAnnotationMoved` / `onAnnotationResized` | src/app/[theme]/pdfviewer/programmatic-operations/page.tsx | Moving/resizing doesn’t reflect in UI | annotation selected | Updates `selectedAnnotation.current.bounds`/vertex data and re-syncs UI. |
| `addNewAnnotation` | src/app/[theme]/pdfviewer/programmatic-operations/page.tsx | New annotations render wrong type/shape | user selected properties | Builds settings for each annotation type and calls `viewer.annotation.addAnnotation`. |
| `updateChangesAnnotation` | src/app/[theme]/pdfviewer/programmatic-operations/page.tsx | Update doesn’t apply | annotation selected + currentEditAnnotIdRef | Locates annotation and calls `viewer.annotation.editAnnotation(updatedValues)`. |
| `annotationUpdate` / `updateAnnotationComments` | src/app/[theme]/pdfviewer/programmatic-operations/page.tsx | Updated bounds/comments/replies are inconsistent | mismatch in note/reply counts | Transforms UI model into correct EJ2 annotation payload. |
| `onFileSuccess` | src/app/[theme]/pdfviewer/programmatic-operations/page.tsx | Custom stamp image doesn’t apply | CustomStamp uploader used | Converts uploaded blob to base64 and stores it in `selectedAnnotation.current.customStampImageSource`. |
| `updateReply` / `updateEditReply` | src/app/[theme]/pdfviewer/programmatic-operations/page.tsx | Reply add/edit doesn’t persist to updated annotation | replies exist + Update flow | Updates local replies array; `Update` then pushes to annotation via `updateAnnotationComments()`. |

---

## 6. Public Settings / API

This module does not expose a public prop API; it hardcodes viewer configuration in JSX.

| Property | Type | Default | What it controls |
|---|---|---|---|
| `PdfViewerComponent.documentPath` | string | https://cdn.syncfusion.com/content/pdf/annotations-v3.pdf | PDF loaded into the viewer. |
| `PdfViewerComponent.resourceUrl` | string | https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib | EJ2 PDF Viewer script resources. |
| `PdfViewerComponent.toolbarSettings.toolbarItems` | object | (hardcoded) | Toolbar items shown in the viewer. |
| `enableAnnotationToolbar` | boolean | false | Disables built-in annotation toolbar UI; sample uses its own property panel. |
| `documentLoad` | callback | `documentLoaded` | Preloads annotation set on documentName match. |

EJ2 API usage (imperative):

| API | Where | Purpose |
|---|---|---|
| `viewer.annotation.addAnnotation(type, settings, ...)` | `documentLoaded`, `addNewAnnotation` | Adds preloaded and user-created annotations. |
| `viewer.annotation.editAnnotation(updatedValues)` | `updateChangesAnnotation` | Applies updated payload to existing annotation. |
| `viewer.annotationCollection` | `getAnnotationByID` | Finds an annotation object by `annotationId`. |

---

## 7. Testing Checklist

- [ ] Render route and verify all preloaded annotations appear (at least one of each type: markup, shapes, measurements, stamps, ink, sticky notes).
- [ ] Click an annotation and confirm the property panel updates `Annotation Type`, geometry fields (x/y/width/height), and comment fields.
- [ ] Move and resize an annotation and confirm the UI bounds/vertex data refresh.
- [ ] Modify properties (e.g., stroke thickness/color, opacity) and click `Update`; verify changes appear on the annotation.
- [ ] For each annotation family, test `Add Annotation`:
  - text markup (Highlight/Underline/Strikethrough/Squiggly)
  - shape (Rectangle/Circle/Radius)
  - line/arrow/distance
  - polygon family (Polygon/Perimeter/Area/Volume)
  - free text
  - ink types
- [ ] Stamp tests:
  - `Dynamic` stamp with `stampComment`
  - `Sign Here` stamp with `stampComment`
  - `Standard Business` stamp with `stampComment`
- [ ] Custom stamp tests:
  - upload a PNG/JPG/JPEG via uploader
  - verify base64 image appears and the stamp renders
  - remove uploaded file and verify stamp image resets visually (preview image back to logo)
- [ ] Replies:
  - add a reply, then `Edit` it via context menu, then `Update` the annotation
  - delete a reply via context menu and verify it disappears after `Update`
- [ ] Lock/print tests:
  - toggle `Lock Annotation` and ensure allowed interactions are enforced in the edit payload
  - toggle `Print Annotation` and ensure `isPrint` changes in the updated annotation payload

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/programmatic-operations/page.tsx | Initial complete spec derived from sample source (programmatic annotation add/edit + replies + custom stamp upload). |

---

## 9. Technical Details

### Main files
- src/app/[theme]/pdfviewer/programmatic-operations/page.tsx

### Depends on
- @syncfusion/ej2-react-pdfviewer (`PdfViewerComponent`, `Inject`, and `viewer.annotation` APIs)
- @syncfusion/ej2-react-inputs (`UploaderComponent`, `ColorPickerComponent`, etc.)
- @syncfusion/ej2-react-buttons and @syncfusion/ej2-react-dropdowns for the property panel UI

### Known risks / gotchas
- Coordinate and unit conversions:
  - `CustomStamp` converts `offset/width/height` from pixel-ish values to point-ish values using `convertPixelToPoint(72/96)` before add/update.
- Bounds/vertex payload mapping:
  - `annotationUpdate()` builds `bounds[]` for markup annotations and uses different fields for ink/line/polygon variants; mismatches can result in partially updated geometry.
- Comments/replies synchronization:
  - `updateAnnotationComments()` attempts to infer add vs edit based on `note/notes` and reply count deltas; if the underlying EJ2 annotation comment structure differs, `commentType`/ids may not line up.
- Context menu assumptions:
  - reply `Edit/Delete` uses `contextMenuItemSelected` and `currentEditCommentId`; ensure `onMouseDown` sets it before select fires.
- Uploader endpoint reachability:
  - uploader uses hardcoded Save/Remove URLs (`document.syncfusion.com`); failures prevent custom stamp image persistence.

### Deployment/environment notes
- Viewer loads the PDF from CDN (`documentPath`).
- Custom stamp uploader uses remote endpoints; CORS/network issues can break upload preview.
