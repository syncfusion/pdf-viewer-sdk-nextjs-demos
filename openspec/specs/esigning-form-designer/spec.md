# ESigning Form Designer — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/esigning-form-designer/page.tsx

---

## 1. Purpose

This sample enables design of a PDF form intended for e-signatures from two different users. It lets you choose a field type (Signature/Initial/TextBox/Password/CheckBox/RadioButton/DropDown/ListBox), drag/drop the field onto the page, and then switch the “current user” via a dropdown so newly added fields are tagged (author metadata) and styled (background color) per user.

It is not responsible for persisting the designed form to a backend or coordinating multi-user signing beyond tagging and UI styling.

---

## 2. Key Flags & State

- `isMobile` (boolean): uses `Browser.isDevice` to switch toolbar/sidebar layouts.
- `isDropped` (boolean): indicates a drag-start has occurred and the next page click should place the field.
- `currentFieldType` (string): the field type being dragged/placed (e.g., `SignatureField`, `Textbox`).
- `currentUser` (string ref): currently selected signer email; affects metadata and styling.
- `userColor` (string): computed background color used when adding/updating the field.
- `zoomFactor` (number): computed from `viewer.current.viewerBase.getZoomFactor()` to scale draggable clones/bounds.
- `defaultZoomFactor` (any): temporarily set in `useEffect` to control initial draggable sizing logic.
- `currentUserColorId` (string): tracks color identity for the current user (used for border color logic).

---

## 3. How It Should Work (Requirements)

### Requirement: Render a PDF viewer configured for form design

The page should render a `PdfViewerComponent` in design mode and disable most viewer toolbars.

#### Scenario: User loads the route
- **GIVEN** the sample route is opened
- **WHEN** the React component renders
- **THEN** `PdfViewerComponent` is instantiated with `documentPath`, `resourceUrl`, and `enableNavigationToolbar/enableAnnotationToolbar/enableToolbar` disabled.

### Requirement: Enter designer mode and fit page

#### Scenario: Document load event fires
- **GIVEN** the PDF finishes loading
- **WHEN** `documentLoad` callback runs
- **THEN** the viewer calls `viewer.current.magnification.fitToPage()` and sets `viewer.current.designerMode = true`.

### Requirement: Add form fields by dragging tool buttons onto the page

#### Scenario: User drags a field type and clicks a page position
- **GIVEN** the user selects/drags a field button (Signature/Initial/TextBox/etc.)
- **WHEN** the drag starts
- **THEN** `dragStart(fieldType)` sets `isDropped = true` and `currentFieldType = fieldType`.
- **WHEN** the user clicks a page location after starting a drag
- **THEN** `pageClick(args)` checks `isDropped`, computes `{bounds: { X: args.x, Y: args.y, Width, Height }}` based on the field type, and calls `viewer.current.formDesignerModule.addFormField(...)`.

### Requirement: Tag newly created fields by current user

#### Scenario: Field is created and the `formFieldAdd` callback runs
- **GIVEN** a new field is added via `formDesignerModule.addFormField`
- **WHEN** `formFieldAdd` handler (`addFormField`) executes
- **THEN** the last created field is updated with:
  - `customData.author` set to the selected user (`andrew` or `anne`)
  - `backgroundColor` set to a user-specific pastel color
  - the field id is appended to the matching entry in `userDetails[*].fieldIds`.

### Requirement: Allow switching which user’s fields will be added next

#### Scenario: User changes dropdown selection
- **GIVEN** the dropdown selection changes to either Andrew or Anne
- **WHEN** `userChange(args)` runs
- **THEN** `currentUser` becomes the selected email, and border/color tracking is updated accordingly.

### Requirement: Support download of the designed PDF

#### Scenario: User taps/clicks the Download action
- **GIVEN** the viewer is loaded
- **WHEN** the Download button runs
- **THEN** `viewer.current.download()` is called.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Component mount → initialize draggable UI for field buttons

`React component mounts → useEffect([]) → initializeDraggable(textBtn, 'Textbox') ... initializeDraggable(initialBtn, 'InitialField') ... initializeDraggable(listBoxBtn, 'ListBox') → draggable configured with helper + dragArea '#container_pageViewContainer'`

- **Important entry points:** `initializeDraggable(element, field)` and `helperClone(e, fieldType)`.
- **Scaling behavior:** uses `viewer.current.viewerBase.getZoomFactor()` (or `defaultZoomFactor` during initialization) to compute clone sizing and cursor alignment.

### Flow 2: Document load → enable design mode

`PdfViewerComponent.documentLoad → documentLoad() → viewer.current.magnification.fitToPage() → viewer.current.designerMode = true`

### Flow 3: User drag-start and placement

1. `Draggable.dragStart(fieldType) → dragStart(fieldType) → isDropped = true; currentFieldType = fieldType`
2. `Draggable.dragStop → dragStop() → remove helper clone; isDropped = false`
3. `PdfViewerComponent.pageClick(args) → pageClick(args) → if (isDropped) { ... viewer.current.formDesignerModule.addFormField(currentFieldType, { bounds }) }`

### Flow 4: After field creation → per-user metadata + styling

`PdfViewerComponent.formFieldAdd → addFormField(args) → determine userColor based on currentUser → update the last field via viewer.current.formDesigner.updateFormField(...) → update userDetails[fieldIds] → adjust sign icon font size depending on viewer.current.zoomPercentage`

- Uses DOM selection: `document.querySelectorAll('[id*="signIcon"]')` and modifies `style.fontSize` when zoom is < 65, between 65-85, etc.

### Flow 5: User dropdown and download

- `DropDownListComponent.select → userChange(args) → currentUser/currentUserColorId/borderColor.current updated`
- `ToolbarComponent click → downLoadFile() → viewer.current.download()`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoad()` | src/app/[theme]/pdfviewer/esigning-form-designer/page.tsx | Designer mode not enabled / page not fitted | PDF finishes loading | Calls `fitToPage()` and sets `designerMode = true` |
| `initializeDraggable()` / `helperClone()` | src/app/[theme]/pdfviewer/esigning-form-designer/page.tsx | Drag-and-drop won’t start or clones are mis-sized | `ref` buttons mounted + viewer zoom state | Creates `new Draggable(..., helper: helperClone, dragStart/dragStop callbacks)` |
| `pageClick(args)` | src/app/[theme]/pdfviewer/esigning-form-designer/page.tsx | Clicking page doesn’t add a field | A drag was initiated and `isDropped` is true | Computes bounds by `currentFieldType` and calls `formDesignerModule.addFormField()` |
| `addFormField(args)` | src/app/[theme]/pdfviewer/esigning-form-designer/page.tsx | New fields don’t get correct author/background styling | A field was added and `formFieldAdd` fires | Updates last created field, sets customData author, updates userDetails, adjusts sign icon font |
| `userChange(args)` | src/app/[theme]/pdfviewer/esigning-form-designer/page.tsx | Dropdown selection doesn’t affect next fields | Dropdown interaction | Updates `currentUser` and related color/border state |
| `downLoadFile()` | src/app/[theme]/pdfviewer/esigning-form-designer/page.tsx | Download doesn’t work | Viewer is instantiated | Calls `viewer.current.download()` |

---

## 6. Public Settings / API

This sample configures the PDF Viewer via JSX props and injected services.

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/PDFViewer/Fill+and+Sign.pdf` | Source PDF loaded by the viewer |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib` | EJ2 viewer library resources |
| `enableNavigationToolbar` | `boolean` | `false` | Disables navigation toolbar |
| `enableAnnotationToolbar` | `boolean` | `false` | Disables annotation toolbar |
| `enableToolbar` | `boolean` | `false` | Disables built-in top toolbar |
| `documentLoad` | `(args?) => void` | — | Enables designer mode and page fitting |
| `formFieldAdd` | `(args?) => void` | — | Updates newly added form field metadata/styling |
| `pageClick` | `(args?) => void` | — | Places form fields based on drag state |
| `downloadFileName` | `string` | `eSign_designMode.pdf` | Name of downloaded designed PDF |
| `style.height` | `string` | `640px` (desktop) / `500px` (mobile) | Viewer container height |

Injected EJ2 services via `Inject`:
- `Toolbar`, `Magnification`, `Navigation`, `LinkAnnotation`, `BookmarkView`, `ThumbnailView`, `Print`, `TextSelection`, `TextSearch`, `Annotation`, `FormFields`, `FormDesigner`, `PageOrganizer`.

---

## 7. Testing Checklist

- [ ] Designer mode starts on document load — Manual test: open the sample route and confirm it behaves like a designer (fields can be added).
- [ ] Dragging a field and placing it works — Manual test: drag Signature onto the page, click a location, verify a field appears.
- [ ] Field bounds vary by field type — Manual test: compare Signature/Initial size vs CheckBox/Radio vs ListBox.
- [ ] Switching users changes author/background for newly created fields — Manual test: add a field as Andrew (red-ish), switch to Anne, add another field (green-ish).
- [ ] Sign icon sizing adapts to zoom — Manual test: zoom in/out and verify sign icon font size changes.
- [ ] Download works — Manual test: click Download and verify `eSign_designMode.pdf` downloads.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/esigning-form-designer/page.tsx | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/esigning-form-designer/page.tsx

### Depends on:
- `@syncfusion/ej2-react-pdfviewer` (PDF Viewer component + FormDesigner)
- `@syncfusion/ej2-base` (`Draggable`, `Browser`)
- `@syncfusion/ej2-react-buttons`, `@syncfusion/ej2-react-dropdowns`, `@syncfusion/ej2-react-navigations`

### Known issues:
- Field placement relies on `isDropped` being true during the subsequent `pageClick` event; if touch/mouse event ordering differs, fields may not add.
- `helperClone` has a raw inline style with a likely malformed background color string in one branch (`'rgba(0, 128, 0, 0.06'` missing `)`), which could affect clone styling.

### Environment notes:
- The sample is standalone and loads the PDF from CDN.
- Download uses the viewer’s built-in client-side `download()`.
