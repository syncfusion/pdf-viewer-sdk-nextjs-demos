# ESigning Pdf Forms — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/esigning-pdf-forms/page.tsx

---

## 1. Purpose

This sample enables two different users to fill out and sign designated form fields inside a PDF. Each user’s fields are shown/hidden based on the selected signer. The sample validates required fields before allowing “Finish Signing”, then flattens the signed PDF via a server endpoint and downloads the result.

It is not responsible for collaborative multi-device persistence; it focuses on per-user UI visibility, validation, and final flatten/download.

---

## 2. Key Flags & State

- `currentUser` (string ref): selected signer email; drives which fields are visible/editable.
- `status` (boolean ref): controls the visibility of the validation dialog.
- `preventChange` (boolean ref): cancels dropdown user switching when validation is active.
- `borderColor` (string ref): used for dropdown item borders (red for Andrew, green for Anne).
- `finishedBackground` (string ref): background applied to all fields after final “Finish Signing”.
- `opacityValue` (string ref): defined but not used in the shown logic.
- `anneBackground` / `andrewBackground` (string refs): background colors applied to visible/editable fields per current user.
- `btnElement` (Button ref): “Finish Signing” button; enabled only when required fields are complete.
- `dialogInstance` (Dialog ref): displays required-field validation messages.
- `userDetails` / `fields` (dropdown model): dropdown data and templates for the two users.

---

## 3. How It Should Work (Requirements)

### Requirement: Render a PDF viewer with form filling UX

#### Scenario: User loads the route
- **GIVEN** the sample route is opened
- **WHEN** the React component renders
- **THEN** the page instantiates `PdfViewerComponent` with the e-sign filling PDF and disables most built-in toolbars:
  - `enableNavigationToolbar={false}`
  - `enableAnnotationToolbar={false}`
  - `enableToolbar={false}`
  - `enableFormDesignerToolbar={false}`

### Requirement: Fit and enter “fill” mode on document load

#### Scenario: `documentLoad` fires
- **GIVEN** the PDF finishes loading
- **WHEN** `documentLoad()` runs
- **THEN** the viewer sets:
  - `viewer.current.designerMode = false`
  - `viewer.current.magnification.fitToPage()`
  - `updateUserFormField()` to show/edit fields for the selected signer

### Requirement: User switch should show their fields only

#### Scenario: Dropdown changes user
- **GIVEN** the dropdown selection changes to Andrew or Anne
- **WHEN** `userChange(args)` runs
- **THEN** it updates:
  - `currentUser.current`
  - `borderColor.current`
  - calls `updateUserFormField()`
  - if `preventChange.current` is true, sets `args.cancel = true`

### Requirement: Validate required fields before finishing

#### Scenario: Form field properties change
- **GIVEN** the viewer’s `formFieldPropertiesChange` event fires
- **WHEN** `fieldChange(args)` executes
- **THEN** it inspects `viewer.current.formFieldCollections` and:
  - builds an internal completeness check per required field type
  - disables the Finish button when required fields are incomplete
  - enables the Finish button only when all required fields are filled

#### Scenario: Required fields are missing when user tries to finish
- **GIVEN** the user has not completed required fields
- **WHEN** `Finish Signing` triggers server flatten flow
- **THEN** the sample shows a validation dialog by updating `dialogInstance.current.content` and calling `dialogInstance.current.show()` inside `validation()`.

### Requirement: Finalize by flattening and downloading

#### Scenario: User clicks “Finish Signing”
- **GIVEN** the viewer has signed/filled fields for the current user
- **WHEN** `finishSigning()` runs
- **THEN** the sample:
  - sets background colors and read-only for all form fields via `formDesignerModule.updateFormField`
  - calls `viewer.current.saveAsBlob()`
  - posts a base64-encoded PDF to `https://document.syncfusion.com/web-services/pdf-viewer/api/pdfviewer/FlattenDownload`
  - receives a flattened PDF base64 string
  - downloads the flattened PDF using an anchor element
  - reloads the viewer via `viewer.current.load(xhr.responseText, null)`
  - disables further signing via `btnElement.current.disabled = true`
  - disables the user dropdown via `userMenu.current.enabled = false`

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Initial load → show correct user’s fields

`React renders → PdfViewerComponent.documentLoad → documentLoad() → viewer.current.designerMode = false → fitToPage() → updateUserFormField()`

- Entry point: `updateUserFormField()` filters fields by `formField.customData.author` (`andrew` vs `anne`).
- It updates per-field:
  - background color
  - read-only state
  - visibility (`visibility: 'hidden'` or `visible'`) based on author and field value.

### Flow 2: Field completion → enable/disable Finish button

`formFieldPropertiesChange → fieldChange(args) → evaluate viewer.current.formFieldCollections → set btnElement.current.disabled`.

- For required fields:
  - `Checkbox`: requires `isChecked`
  - `RadioButton`: requires at least one selected in the radio group
  - `DropdownList`: requires `value.length !== 0`
  - Other types: requires `form.value` and handles empty-string `newValue`.

### Flow 3: User switching → re-evaluate visibility/editability

`Toolbar dropdown change → userChange(args) → updateUserFormField()`

- `updateUserFormField()` has two main branches:
  - If currentUser is Andrew: applies read-only + hides other user fields depending on existing values.
  - If currentUser is Anne: runs `validation(currentFormFieldDetails)` if necessary, applies read-only + shows/hides fields, and updates visibility for other user fields.

### Flow 4: Finish Signing → flatten → download

`Finish Signing click → finishSigning() → viewer.current.saveAsBlob() → convertBlobToBase64() → XMLHttpRequest POST FlattenDownload → receive base64 → createBlobFromBase64() → downloadDocument(blobUrl) → viewer.current.load(flattenedPdfText, null)`

- The download filename is based on `viewer.current.fileName` and normalized to end with `.pdf`.

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoad()` | src/app/[theme]/pdfviewer/esigning-pdf-forms/page.tsx | Fields are not visible/editable on load | PDF loaded + initial currentUser set | Fits page, sets designerMode false, and calls `updateUserFormField()` |
| `updateUserFormField()` | src/app/[theme]/pdfviewer/esigning-pdf-forms/page.tsx | Switching user shows wrong fields or editability | currentUser, field.customData.author, field values | Updates background, read-only, and visibility based on per-author rules |
| `fieldChange(args)` | src/app/[theme]/pdfviewer/esigning-pdf-forms/page.tsx | Finish button is enabled/disabled incorrectly | required flags + formFieldCollections | Validates required completeness per field type and toggles `btnElement.current.disabled` |
| `validation(args)` | src/app/[theme]/pdfviewer/esigning-pdf-forms/page.tsx | Validation dialog doesn’t show required-field errors | form field array passed into validation | Builds “Required Field(s)” message and shows `dialogInstance` |
| `userChange(args)` | src/app/[theme]/pdfviewer/esigning-pdf-forms/page.tsx | Dropdown switching is blocked or doesn’t apply changes | dropdown selection + `preventChange` | Updates currentUser/borderColor, updates fields, and can cancel args |
| `finishSigning()` | src/app/[theme]/pdfviewer/esigning-pdf-forms/page.tsx | Flattening/download fails or user stays editable | user clicks Finish | Applies final styles, saves blob, POSTs to FlattenDownload, downloads, reloads, disables UI |
| `convertBlobToBase64()` / `createBlobFromBase64()` | src/app/[theme]/pdfviewer/esigning-pdf-forms/page.tsx | Flatten response fails to convert | blob/base64 data | Converts blob↔base64 and creates a downloadable PDF blob |

---

## 6. Public Settings / API

This sample configures the viewer via JSX props and uses viewer callbacks/events.

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/eSign_filling.pdf` | PDF document loaded by viewer |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib` | EJ2 viewer library resources |
| `downloadFileName` | `string` | `eSign_filling.pdf` | Default filename used by viewer; final download name is derived in `downloadDocument()` |
| `enableNavigationToolbar` | `boolean` | `false` | Disables navigation toolbar |
| `enableAnnotationToolbar` | `boolean` | `false` | Disables annotation toolbar |
| `enableToolbar` | `boolean` | `false` | Disables built-in top toolbar |
| `enableFormDesignerToolbar` | `boolean` | `false` | Disables form designer toolbar |
| `documentLoad` | `( ) => void` | — | Runs `documentLoad()` to fit and set field visibility |
| `formFieldPropertiesChange` | `( ) => void` | — | Runs `fieldChange()` to validate required fields and enable/disable Finish |
| `style.height` | `string` | `640px` | Viewer container height |

Injected EJ2 services via `Inject`:
- `Toolbar`, `Magnification`, `Navigation`, `LinkAnnotation`, `BookmarkView`, `ThumbnailView`, `Print`, `TextSelection`, `TextSearch`, `Annotation`, `FormFields`, `FormDesigner`, `PageOrganizer`.

---

## 7. Testing Checklist

- [ ] Initial load shows Andrew’s fields (by default) — Manual test: open sample route and confirm fields tagged for Andrew are visible and others hidden.
- [ ] Dropdown user switch toggles visibility/editability — Manual test: switch to Anne and confirm only Anne’s fields are editable/visible.
- [ ] Finish button enables only after required fields are complete — Manual test: leave a required field empty and verify Finish remains disabled.
- [ ] Validation dialog shows correct required-field messages — Manual test: trigger missing required fields path and confirm `dialogInstance.current.content` lists missing fields.
- [ ] Finish Signing flattens and downloads PDF — Manual test: click Finish and verify `FlattenDownload` returns a valid flattened PDF and viewer reloads it.
- [ ] After finishing, dropdown and signing are disabled — Manual test: confirm `btnElement.current.disabled = true` and `userMenu.current.enabled = false`.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/esigning-pdf-forms/page.tsx | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/esigning-pdf-forms/page.tsx

### Depends on:
- `@syncfusion/ej2-react-pdfviewer` (PDF Viewer + FormDesigner)
- `@syncfusion/ej2-react-buttons`
- `@syncfusion/ej2-react-dropdowns` (user selection)
- `@syncfusion/ej2-react-navigations` (toolbar)
- `@syncfusion/ej2-react-popups` (DialogComponent)
- `@syncfusion/ej2-react-pdfviewer` form designer APIs (`saveAsBlob`, `load`, `formDesigner.updateFormField`, `formDesignerModule.updateFormField`)

### Known issues / risk points:
- `updateUserFormField()` relies on DOM lookup by id `field.id + '_content_html_element'` to hide/show based on rendered content; if field DOM structure changes, visibility logic may break.
- The server flatten endpoint (`FlattenDownload`) is a hardcoded URL; network/CORS issues will break finalize/download.
- The required-field validation logic duplicates logic in `validation()` and `fieldChange()`; divergence could cause inconsistent UX.

### Environment notes:
- The sample depends on the flatten API being reachable from the browser.
- It reloads the viewer with `viewer.current.load(xhr.responseText, null)` after receiving server response.
