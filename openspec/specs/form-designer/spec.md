# Form Designer — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/form-designer/page.tsx

---

## 1. Purpose

This sample demonstrates creating PDF form fields using the EJ2 PDF Viewer Form Designer. On `documentLoad`, it programmatically adds multiple supported field types (Textboxes, RadioButtons, Initials, CheckBoxes, SignatureField). It is not responsible for persistence or server-side validation flows; it provides client-side validation via `validateFormFields` and uses `viewer.showNotificationPopup()` to surface required-field errors.

---

## 2. Key Flags & State

No boolean state flags or React state are defined. Behavior is driven by the `documentLoad` and `validateFormFields` handlers and the `enableFormFieldsValidation={true}` prop.

---

## 3. How It Should Work (Requirements)

### Requirement: Add predefined form fields when the document loads

When `form-designer.pdf` is loaded, the viewer should contain the configured form fields.

#### Scenario: Document name matches `form-designer.pdf`
- **GIVEN** `documentLoad={documentLoaded}` receives an `args` object
- **WHEN** `args.documentName === 'form-designer.pdf'`
- **THEN** `viewer.formDesignerModule.addFormField(...)` is called repeatedly to create the configured fields.

---

### Requirement: Validate required fields

When form validation runs, required empty fields should produce a notification.

#### Scenario: User submits with missing required fields
- **GIVEN** the viewer form has fields marked required (`forms[i].isRequired == true`)
- **WHEN** `validateFormFields(args)` executes
- **THEN** it computes `errorMessage` and calls `viewer.showNotificationPopup(errorMessage)` when any required field is missing.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Add form fields during document load

`PdfViewerComponent loads document → documentLoaded(args) (src/app/[theme]/pdfviewer/form-designer/page.tsx) → viewer.formDesignerModule.addFormField(...) (TextBox/RadioButton/InitialField/CheckBox/SignatureField/TextBox) → viewer renders the form designer fields`

- **Entry point:** `documentLoaded(args)`
- **Important flags:** the `args.documentName` equality check
- **Special notes:** Every call uses `viewer.formDesignerModule.addFormField(<type>, <fieldConfig> as <FieldSettingsType>)`.

---

### Flow 2: Validate form fields and show notification

`User triggers form validation → validateFormFields(args) (src/app/[theme]/pdfviewer/form-designer/page.tsx) → forms = viewer.formFieldCollections → iterate forms and build errorMessage → if errorMessage != 'Required Field(s): ' then viewer.showNotificationPopup(errorMessage)`

- **Entry point:** `validateFormFields(args)`
- **Important flags:** `forms[i].isRequired`, `forms[i].type` and `forms[i].isChecked`/`isSelected`/`value`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoaded(args)` | src/app/[theme]/pdfviewer/form-designer/page.tsx | Fields don’t appear after load | `args.documentName`, viewer instance | Adds form fields via `viewer.formDesignerModule.addFormField(...)`. |
| `validateFormFields(args)` | src/app/[theme]/pdfviewer/form-designer/page.tsx | Validation message is missing/incorrect | `viewer.formFieldCollections` | Builds `errorMessage` and calls `viewer.showNotificationPopup(errorMessage)`. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/form-designer.pdf` | The initial document for the viewer. |
| `enableFormFieldsValidation` | `boolean` | `true` | Enables validation callback `validateFormFields`. |

---

## 7. Testing Checklist

- [ ] Fields added — Manual test: open route and confirm all configured fields exist.
- [ ] Validation popup — Manual test: clear required fields and trigger validation; verify required-field names appear in popup.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | `src/app/[theme]/pdfviewer/form-designer/page.tsx` | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/form-designer/page.tsx

### Depends on:
- @syncfusion/ej2-react-pdfviewer (`PdfViewerComponent`, `Inject`, `FormFields`, `FormDesigner` services, and `viewer.formDesignerModule` APIs)

### Known issues:
- Validation assumes correct `type` values and `forms[i].value` string comparison to `""`.

### Environment notes:
- This sample is standalone (it uses CDN `documentPath` and does not configure `serviceUrl`).
