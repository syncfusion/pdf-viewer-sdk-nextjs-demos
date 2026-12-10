# Read Only — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/read-only/page.tsx

---

## 1. Purpose

This sample renders the Essential JS 2 PDF Viewer in a strict read-only configuration: users can view and navigate the PDF, but annotation and form-field interactions are restricted. It is not responsible for persisting edits (there are no save/update endpoints). It relies on the viewer `created` lifecycle to lock all supported form field types and hide context-menu actions.

---

## 2. Key Flags & State

- `viewer` (ref/local variable): holds the `PdfViewerComponent` instance.
- Read-only behavior is controlled imperatively in `created()` by setting `viewer.*FieldSettings.isReadOnly = true` for multiple field types.
- Viewer-level locks:
  - `annotationSettings={{ isLock: true }}`
  - `enableStickyNotesAnnotation={false}`
- Toolbar and context menu UI:
  - `viewer.contextMenuOption = "None"`
  - `viewer.toolbarSettings` is overridden in `created()`.

---

## 3. How It Should Work (Requirements)

### Requirement: Lock annotations and form fields in read-only mode

#### Scenario: User opens the read-only route
- **GIVEN** the route `/:theme/pdfviewer/read-only` is opened
- **WHEN** `PdfViewerComponent` initializes
- **THEN** the viewer loads `restricted-formfield.pdf`, locks annotations (`isLock: true`), disables sticky notes annotations, and sets every configured form-field type to read-only.

#### Scenario: Verify UI restrictions
- **GIVEN** the viewer is in read-only mode
- **WHEN** the user interacts with the viewer UI
- **THEN** the context menu should be disabled (`contextMenuOption = "None"`) and the toolbar should show only the limited set of items configured in `created()`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Instantiate the viewer in locked mode

`ReadOnly() → <PdfViewerComponent documentPath=restricted-formfield.pdf resourceUrl=... enableStickyNotesAnnotation={false} annotationSettings={{isLock:true}} created={created}> → <Inject services=[... Annotation, FormFields, FormDesigner ...] />`

- **Entry point:** `ReadOnly()`
- **Result:** viewer starts with annotations locked.

### Flow 2: created() applies read-only settings and refreshes bindings

`created() → viewer.textFieldSettings.isReadOnly=true → viewer.radioButtonFieldSettings.isReadOnly=true → viewer.DropdownFieldSettings.isReadOnly=true → viewer.checkBoxFieldSettings.isReadOnly=true → viewer.signatureFieldSettings.isReadOnly=true → viewer.listBoxFieldSettings.isReadOnly=true → viewer.passwordFieldSettings.isReadOnly=true → viewer.initialFieldSettings.isReadOnly=true → viewer.contextMenuOption="None" → viewer.toolbarSettings={ showTooltip:true, toolbarItems:[...]} → viewer.dataBind()`

- **Entry point:** `created()`
- **Result:** form-field widgets render as non-editable.

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `ReadOnly()` | src/app/[theme]/pdfviewer/read-only/page.tsx | The PDF doesn’t render or read-only config isn’t applied | route opened | Instantiates `PdfViewerComponent` with locked annotations + sticky notes disabled. |
| `created()` | src/app/[theme]/pdfviewer/read-only/page.tsx | Form fields are still editable or toolbar/context menu looks wrong | viewer initialized | Imperatively sets all field settings to `isReadOnly=true`, disables context menu, overrides toolbar items, calls `dataBind()`. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `PdfViewerComponent.documentPath` | string | `https://cdn.syncfusion.com/content/pdf/restricted-formfield.pdf` | PDF loaded in the viewer. |
| `PdfViewerComponent.resourceUrl` | string | `https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib` | EJ2 PDF viewer library scripts. |
| `enableStickyNotesAnnotation` | boolean | `false` | Disables sticky notes annotation features. |
| `annotationSettings.isLock` | boolean | `true` | Locks annotations (prevents edits). |
| `created` | callback | `created()` | Applies read-only settings to form fields and UI restrictions. |

EJ2 API usage:

| API | Where | Purpose |
|---|---|---|
| `viewer.*FieldSettings.isReadOnly` | `created()` | Locks form field widgets by type. |
| `viewer.contextMenuOption` | `created()` | Disables context menu UI for the viewer. |
| `viewer.toolbarSettings` | `created()` | Limits toolbar items in read-only mode. |
| `viewer.dataBind()` | `created()` | Forces viewer to re-render with updated settings. |

---

## 7. Testing Checklist

- [ ] Open the route and confirm the PDF `restricted-formfield.pdf` renders.
- [ ] Verify annotation editing is disabled (no selection/edit UI for annotations) and sticky notes annotations are not available.
- [ ] For each form field type configured in `created()` (text/radio/dropdown/checkbox/signature/listbox/password/initial), confirm the UI is not editable.
- [ ] Confirm the toolbar shows only: `OpenOption`, `PageNavigationTool`, `MagnificationTool`, `PanTool`, `PrintOption`.
- [ ] Confirm context menu does not appear (`contextMenuOption = "None"`).

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/read-only/page.tsx | Initial complete spec derived from sample source (read-only locking via `created()`). |

---

## 9. Technical Details

### Main files
- src/app/[theme]/pdfviewer/read-only/page.tsx

### Depends on
- @syncfusion/ej2-react-pdfviewer (`PdfViewerComponent`, `Inject` and services)

### Known risks / gotchas
- Imperative lifecycle dependency:
  - If `created()` fails to run (or if the `viewer` ref isn’t available), form fields may remain editable because the `isReadOnly` flags are applied only there.
- Naming consistency:
  - The sample sets `viewer.DropdownFieldSettings` (capital D) and other type-specific settings; any mismatch with EJ2 naming in future versions could break read-only behavior.

### Deployment/environment notes
- Viewer loads the PDF from CDN via `documentPath`.
