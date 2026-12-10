# Invisible Digital Signature — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/invisible-digital-signature/page.tsx

---

## 1. Purpose

This sample demonstrates digitally signing a PDF document from code behind using Syncfusion PDF Viewer and PDF Library. It validates an uploaded/loaded document’s existing signatures, guides the user through “Complete Signing” once all signature fields are signed, then programmatically adds a digital signature certificate and reloads the signed document.

It focuses on signature validation messaging and viewer reload/download flows.

---

## 2. Key Flags & State

- `successVisible` / `warningVisible` / `errorVisible` (React state): controls visibility of the three `MessageComponent` banners.
- `buttonVisiblity` (boolean): intended to control the “Complete Signing” toolbar item disabled state.
- `downloadVisiblity` (boolean): controls the Download toolbar item disabled state.
- `fileName` (string): set from document load metadata or uploaded file; used for download naming.
- `documentData` (any): holds the uploaded document data (base64 string) passed to server validation.
- `hasDigitalSignature` (boolean): indicates whether the document already has a digital signature (used by `addSignature`); it is initialized but not updated in this sample.
- `viewer` (local variable): assigned via the `PdfViewerComponent` `ref` callback.
- `toolbar` (local variable): assigned via `ToolbarComponent` `ref` callback; used to enable/disable items.

---

## 3. How It Should Work (Requirements)

### Requirement: Show signature validation messages after document load

#### Scenario: Initial document is loaded (or uploaded document is reloaded)
- **GIVEN** the viewer finishes loading a document
- **WHEN** `documentLoaded(args)` runs
- **THEN** the sample:
  - sets `fileName = args.documentName`
  - calls `fetch(ValidateSignature)` with `{ documentData }`
  - disables/enables toolbar items based on response:
    - disables Complete Signing when `body.successVisible || body.warningVisible || body.errorVisible`
    - sets Download enabled based on `!body.downloadVisibility`
  - updates message texts (success/warning/error) and shows/hides UI banners.

### Requirement: Allow user to upload a PDF for validation

#### Scenario: User clicks Open and selects a file
- **GIVEN** a user selects a `.pdf` file from the hidden file input
- **WHEN** `readFile(evt)` executes
- **THEN** the sample:
  - sets `fileName` from `uploadedFile.name`
  - reads the file as base64 via `FileReader`
  - sets `documentData` to the base64 string
  - loads the file into the viewer via `viewer.load(uploadedFileUrl, null)`
  - updates `viewer.fileName` and `viewer.downloadFileName`
  - disables toolbar Download (`toolbar.items[2].disabled = true`) until signing completes

### Requirement: Complete signing adds a digital signature and enables download

#### Scenario: User clicks “Complete Signing”
- **GIVEN** the toolbar sign item is enabled
- **WHEN** `clickHandler` receives `args.item.id === 'pdfviewer_sign'`
- **THEN** the sample:
  - calls `viewer.saveAsBlob()`
  - converts the Blob to base64 using `FileReader`
  - POSTs to `AddSignature` with `{ base64String }`
  - on `200`:
    - stores `documentData = xhr.responseText`
    - reloads the signed document into the viewer via `viewer.load(xhr.responseText, null)`
    - disables Complete Signing (`toolbar.items[1].disabled = true`)
    - enables Download (`toolbar.items[2].disabled = false`)
    - sets `viewer.fileName` and `viewer.downloadFileName` to the chosen `fileName`

### Requirement: Download the document

#### Scenario: User clicks Download
- **WHEN** `clickHandler` receives `args.item.id === 'download'`
- **THEN** it calls `viewer.download()`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Document load → server validate signatures → update toolbar + banners

`PdfViewerComponent.documentLoad(documentLoaded) → documentLoaded(args) → fetch(ValidateSignature) → adjust toolbar items → set MessageComponent state/content`

### Flow 2: Open/Upload → read as base64 → load into viewer

`Toolbar item Open → clickHandler(file_Open) → #fileUpload.click() → readFile(evt) → FileReader base64 → documentData=uploadedFileUrl → viewer.load(uploadedFileUrl) → set fileName + downloadFileName`.

### Flow 3: Signature completion → add digital signature → reload viewer

`Toolbar Complete Signing → clickHandler(pdfviewer_sign) → viewer.saveAsBlob() → base64 → POST AddSignature → viewer.load(responseText) → disable sign + enable download`.

### Flow 4: Signature field changes → enable Complete Signing when all fields are signed

`PdfViewerComponent.addSignature(addSignature) → addSignature() → retrieveFormFields() → count SignatureField and signed SignatureField values → if all signed and !hasDigitalSignature → buttonVisiblity=false and enable toolbar item[1]`.

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoaded(args)` | src/app/[theme]/pdfviewer/invisible-digital-signature/page.tsx | Validation messages or toolbar enable/disable are wrong | Viewer document is loaded and `documentData` exists | Calls ValidateSignature and updates message state + toolbar item states |
| `readFile(evt)` | src/app/[theme]/pdfviewer/invisible-digital-signature/page.tsx | Uploaded file doesn’t validate or won’t load | User uploads a PDF | Reads base64, sets `documentData`, and calls `viewer.load` |
| `clickHandler(args)` for `pdfviewer_sign` | src/app/[theme]/pdfviewer/invisible-digital-signature/page.tsx | AddSignature API fails or viewer doesn’t reload | Complete Signing is clicked | Calls saveAsBlob → POST AddSignature → viewer.load(responseText) → update toolbar |
| `clickHandler(args)` for `download` | src/app/[theme]/pdfviewer/invisible-digital-signature/page.tsx | Download button doesn’t download the signed PDF | Download item clicked | Calls `viewer.download()` |
| `addSignature()` | src/app/[theme]/pdfviewer/invisible-digital-signature/page.tsx | “Complete Signing” never becomes enabled after signing fields | Signature fields change | Counts SignatureField completeness and toggles sign toolbar enablement |

---

## 6. Public Settings / API

The sample configures viewer via props and uses callback props for loading and signature field changes.

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/InvisibleDigitalSignature.pdf` | Initial document |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib` | EJ2 viewer resources |
| `enableToolbar` | `boolean` | `false` | Disables built-in toolbar (custom toolbar is used) |
| `enableNavigationToolbar` | `boolean` | `false` | Disables built-in nav toolbar |
| `enableAnnotationToolbar` | `boolean` | `false` | Disables built-in annotation toolbar |
| `documentLoad` | `(args) => void` | `documentLoaded` | Validates signatures after load |
| `addSignature` | `( ) => void` | `addSignature` | Triggered while adding signature in signature field |
| `style.height` | `string` | `640px` | Viewer height |

Injected EJ2 services via `Inject`:
- `Magnification`, `FormFields`, `FormDesigner`, `Navigation`, `LinkAnnotation`, `BookmarkView`, `ThumbnailView`, `Print`, `Annotation`, `TextSearch`, `PageOrganizer`.

---

## 7. Testing Checklist

- [ ] Initial load validation runs — Manual test: open sample and verify messages appear based on server response.
- [ ] Open upload flow works — Manual test: upload a PDF, confirm viewer reloads and toolbar states update.
- [ ] Complete Signing enabled only when appropriate — Manual test: sign all signature fields, then confirm sign toolbar item becomes enabled.
- [ ] AddSignature API reloads signed document — Manual test: click Complete Signing and confirm viewer content updates.
- [ ] Download works after signing — Manual test: ensure Download becomes enabled and downloads the signed PDF.
- [ ] Error/warning/success banner correctness — Manual test: use documents triggering each server response state.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/invisible-digital-signature/page.tsx | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/invisible-digital-signature/page.tsx

### Depends on:
- `@syncfusion/ej2-react-pdfviewer` (PDF Viewer + signature/addSignature integration)
- `@syncfusion/ej2-react-navigations` (`ToolbarComponent`)
- `@syncfusion/ej2-react-notifications` (`MessageComponent`)
- `@syncfusion/ej2-react-buttons` (button components used by the toolbar items)

### Known issues / risk points:
- `documentLoaded()` posts `{ documentData }` but `documentData` is only set in `readFile()`; on initial page load it may be `undefined` unless `documentData` is set elsewhere.
- In `addSignature()`, `hasDigitalSignature` is never set to `true`, so the check is effectively only against the initial `false` state.
- `clickHandler` stores `documentData = xhr.responseText` after `AddSignature` but the variable naming suggests it should remain base64; mixing response formats can break later validation.
- `errorVisible` state path looks inconsistent (`seterrorVisible(false)` in the error branch), which may prevent error banners from displaying.

### Environment notes:
- Both `ValidateSignature` and `AddSignature` rely on external server endpoints being reachable from the browser.
- Because viewer reload uses `viewer.load(xhr.responseText, null)`, the response format must match viewer expectations (raw PDF base64/text).
