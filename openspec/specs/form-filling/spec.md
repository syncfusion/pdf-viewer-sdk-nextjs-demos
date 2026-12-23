# Form Filling — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/form-filling/page.tsx

---

## 1. Purpose

This sample demonstrates PDF Viewer form filling with built-in validation. It renders a `PdfViewerComponent` configured to allow users to edit form fields, and it enforces required-field validation by implementing a `validateFormFields` callback that shows an error popup when required fields are missing.

It is not responsible for custom form designer UI, server-side persistence, or complex workflow orchestration.

---

## 2. Key Flags & State

- `viewer` (local variable): assigned through the `ref` callback; used by `validateFormFields` to inspect `viewer.formFieldCollections` and call `viewer.showNotificationPopup`.

---

## 3. How It Should Work (Requirements)

### Requirement: Render PDF viewer with form filling and validation enabled

#### Scenario: User opens the route
- **GIVEN** the page loads
- **WHEN** the React component renders
- **THEN** the PDF Viewer loads the configured document and enables form-field validation:
  - `enableFormFieldsValidation={true}`
  - `validateFormFields={validateFormFields}`
  - `showNotificationDialog={false}`

### Requirement: Validate required fields via `validateFormFields`

#### Scenario: Required fields are incomplete
- **GIVEN** the user attempts an action that triggers form validation (via viewer’s built-in validation flow)
- **WHEN** `validateFormFields(args)` runs
- **THEN** it:
  - collects required fields from `viewer.formFieldCollections`
  - checks completion based on field type:
    - `Checkbox` requires `isChecked`
    - `RadioButton` requires at least one `isSelected` per radio group name
    - other field types require `value != ''`
  - builds an error message like `Required Field(s): ...`
  - calls `viewer.showNotificationPopup(errorMessage)` when errors exist

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Viewer instantiation → connect validation callback

`FormFilling() → PdfViewerComponent(ref=viewer, documentPath, resourceUrl, validateFormFields, enableFormFieldsValidation) → viewer renders PDF and form fields`

### Flow 2: Validation event → compute required-field errors

`viewer form validation trigger (internal) → validateFormFields(args) → iterate viewer.formFieldCollections → if errors → viewer.showNotificationPopup(errorMessage)`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `FormFilling()` | src/app/[theme]/pdfviewer/form-filling/page.tsx | Viewer won’t load or forms can’t be edited | Page renders | Creates `PdfViewerComponent` with form validation props |
| `validateFormFields(args)` | src/app/[theme]/pdfviewer/form-filling/page.tsx | Required-field errors are wrong/missing | Missing/incorrect form field states in viewer | Inspects `viewer.formFieldCollections` and calls `viewer.showNotificationPopup()` |

---

## 6. Public Settings / API

The sample configures the viewer through props and uses the built-in `validateFormFields` integration.

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf` | Source PDF document |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib` | EJ2 PDF viewer library resources |
| `enableFormFieldsValidation` | `boolean` | `true` | Enables required-field validation behavior inside the viewer |
| `validateFormFields` | `(args) => void` | `validateFormFields` (local) | Callback invoked during validation to compute required-field errors |
| `showNotificationDialog` | `boolean` | `false` | Uses popup notifications instead of a dialog |
| `style.height` | `string` | `640px` | Viewer container height |

Injected EJ2 services via `Inject`:
- `Toolbar`, `Magnification`, `Navigation`, `LinkAnnotation`, `BookmarkView`, `ThumbnailView`, `Print`, `TextSelection`, `TextSearch`, `Annotation`, `FormFields`, `FormDesigner`, `PageOrganizer`.

---

## 7. Testing Checklist

- [ ] PDF loads and form fields are editable — Manual test: open route and ensure fields can be edited.
- [ ] Required-field validation triggers — Manual test: clear a required field and trigger validation; verify a notification appears.
- [ ] Checkbox validation — Manual test: uncheck a required checkbox and validate; verify it’s listed in the error message.
- [ ] Radio-group validation — Manual test: select none in a required radio group and validate; verify group name appears.
- [ ] Value-based validation — Manual test: clear a required non-checkbox/non-radio field and validate; verify it’s listed.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/form-filling/page.tsx | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/form-filling/page.tsx

### Depends on:
- `@syncfusion/ej2-react-pdfviewer` (PDF Viewer + FormDesigner)

### Known issues / risk points:
- `validateFormFields` uses `viewer.formFieldCollections`; if the `ref` assignment timing changes, `viewer` must be defined before validation runs.
- Radio validation relies on `flag` and `radioGroupName` but does not explicitly group by radio group key beyond using `forms[i].name` and the first selected; ensure field model aligns with this expectation.

### Environment notes:
- The sample loads the document from Syncfusion CDN.
- Validation errors are shown via `viewer.showNotificationPopup` (no custom dialog).
