# Document List — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/document-list/page.tsx

---

## 1. Purpose

This sample shows how to present a list of PDF documents in a grid and open a selected document inside the EJ2 `PdfViewerComponent` contained within a `DialogComponent`. It supports two modes: View (read-only configuration) and Edit (enables toolbars and annotation/form editing). It is not responsible for server persistence; it uses in-memory viewer state and a hardcoded `documentPath` wiring that gets replaced by `viewer.documentPath = documentValue` when the dialog opens.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `isDialogOpen` | `boolean` | `openViewer(...)`, `dialogOpen()`, `dialogClose()` | `dialogClose()` | Controls `DialogComponent` visibility. |
| `isGridOpen` | `boolean` | `openViewer(...)` | overwritten on next `openViewer` call | Intended to control grid visibility (used to set state, though the render condition is not directly shown in this file). |
| `isViewMode` | `boolean` | `openViewer(...)` | overwritten on next `openViewer` call | Represents whether the dialog should behave as View mode (read-only settings). |
| `documentValue` | `any` | `openViewer(modeArg, row)` | overwritten on next `openViewer` call | Selected document URL assigned to `viewer.documentPath` when the dialog opens. |
| `mode` | `any` | `openViewer(...)` | overwritten on next `openViewer` call | Used inside `documentLoaded()` to enable/disable page organizer based on View vs Edit. |

---

## 3. How It Should Work (Requirements)

### Requirement: Selecting a row opens the PDF viewer in View or Edit mode

Clicking View or Edit should open the dialog and configure viewer editing capabilities accordingly.

#### Scenario: Click “View”
- **GIVEN** a row exists in `gridData`
- **WHEN** the user clicks the “View” button (`openViewer('View', row)`) 
- **THEN** the sample sets read-only flags (`viewer.textFieldSettings.isReadOnly = true`, `viewer.contextMenuOption = 'None'`, disables page organizer) and sets `isDialogOpen=true`, `isGridOpen=false`.

#### Scenario: Click “Edit”
- **GIVEN** a row exists in `gridData`
- **WHEN** the user clicks the “Edit” button (`openViewer('Edit', row)`)
- **THEN** the sample sets editable configurations (`viewer.textFieldSettings.isReadOnly = false`, `viewer.contextMenuOption = 'Block'`, enables page organizer) and opens the dialog.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Click View/Edit → configure viewer → open dialog

`User clicks View/Edit button → openViewer(modeArg, row) (src/app/[theme]/pdfviewer/document-list/page.tsx) → setDocumentValue(row.Url) → (viewer instance) viewer.textFieldSettings/... viewer.toolbarSettings/... viewer.contextMenuSettings.contextMenuAction/... viewer.enablePageOrganizer/... → setDialogOpen(true) + setGridOpen(false) → DialogComponent shows PdfViewerComponent`

- **Entry point:** `openViewer(modeArg, row)`
- **Important flags:** `mode` and `isViewMode`
- **Special notes:** `openViewer` reads the viewer instance via `(document.getElementById('container') as any).ej2_instances[0]` and then mutates viewer properties.

---

### Flow 2: Dialog open → load selected URL and adjust navigation pane

`Dialog open (open={dialogOpen}) → dialogOpen() (src/app/[theme]/pdfviewer/document-list/page.tsx) → viewer.documentPath = documentValue → if (viewer.viewerBase && viewer.viewerBase.navigationPane) viewer.viewerBase.navigationPane.adjustPane()`

- **Entry point:** `dialogOpen()`

---

### Flow 3: Viewer document load → enable/disable page organizer per mode

`PdfViewerComponent finishes document load → documentLoaded() (src/app/[theme]/pdfviewer/document-list/page.tsx) → if (mode == 'View' || isViewMode) viewer.enablePageOrganizer = false else viewer.enablePageOrganizer = true`

- **Entry point:** `documentLoaded()`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `openViewer(modeArg, row)` | src/app/[theme]/pdfviewer/document-list/page.tsx | Wrong mode capabilities (View editable or Edit read-only) | `modeArg`, selected `row` | Sets viewer settings for read-only vs edit and opens dialog. |
| `dialogOpen()` | src/app/[theme]/pdfviewer/document-list/page.tsx | Dialog opens but shows wrong document | `documentValue` | Assigns `viewer.documentPath` and adjusts navigation pane. |
| `documentLoaded()` | src/app/[theme]/pdfviewer/document-list/page.tsx | Page organizer enabled/disabled incorrectly | `mode` and `isViewMode` values | Sets `viewer.enablePageOrganizer` based on mode. |

---

## 6. Public Settings / API

This sample doesn’t expose a stable external API. The observable “API surface” is the View/Edit behavior.

| Property | Type | Default | What it controls |
|---|---|---|---|
| View/Edit toggle | `string` | N/A | Passed into `openViewer(modeArg, row)` to determine read-only vs edit. |
| `viewer.documentPath` | `string` | from viewer JSX default | Selected document URL set on `dialogOpen()` via `documentValue`. |
| `viewer.enablePageOrganizer` | `boolean` | varies | Enabled in Edit mode, disabled in View mode. |

---

## 7. Testing Checklist

- [ ] Open in View mode — Manual test: click View and confirm text/form controls are read-only and context menu/action UI is restricted.
- [ ] Open in Edit mode — Manual test: click Edit and confirm toolbars and annotation/form editing are available.
- [ ] Page organizer — Manual test: confirm page organizer is disabled in View and enabled in Edit.
- [ ] Document URL — Manual test: click multiple rows and confirm the dialog loads the correct PDF each time.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | `src/app/[theme]/pdfviewer/document-list/page.tsx` | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/document-list/page.tsx

### Depends on:
- @syncfusion/ej2-react-pdfviewer (`PdfViewerComponent`, `Inject` and injected services)
- @syncfusion/ej2-react-popups (`DialogComponent`)

### Known issues:
- The file sets `isGridOpen` but does not show conditional rendering based on it in the JSX shown.

### Environment notes:
- This sample is standalone (no `serviceUrl` is configured; it uses `documentPath`/viewer properties set on the client). 
