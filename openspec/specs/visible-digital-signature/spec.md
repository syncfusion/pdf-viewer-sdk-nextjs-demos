# Visible Digital Signature — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/visible-digital-signature/page.tsx

---

## 1. Purpose

This sample adds visible digital signatures to a PDF using a certified image/text appearance configuration. It supports:
- creating a new signature rectangle (bounds: X/Y/Width/Height), or
- signing an existing signature field.

It also validates signatures after load via the server and shows success/warning/error messages. Optionally, users can upload/select a signature image and toggle display modes and signer details.

---

## 2. Key Flags & State

- `activeTab` (number): selects workflow
  - `0`: create new signature (uses bounds)
  - `1`: sign existing field (uses `signatureField`)
- `showSignatureImages` (boolean): toggles whether the UI allows selecting/uploading signature images.
- `successVisible` / `warningVisible` / `errorVisible` (boolean): controls the three message banners.
- `downloadVisibility` (boolean): controls disabled state of the Download toolbar item.
- `signDocVisibility` (boolean): controls disabled state of the “Sign Document” button.
- `signatureType` (ref string): sent to server as `signatureType`.
- `digestAlgorithm` (ref string): sent to server as `digestAlgorithm`.
- `displayMode` (ref string): sent to server as `displayMode`; affects whether image is included.
- `signatureField` (ref string): used only when signing an existing field.
- Bounds refs: `x`, `y`, `width`, `height` (ref numbers): used only when creating a new signature.
- `checkboxStates` (object of booleans): controls which signer details are included
  - `signer`, `reason`, `location`, `date`.
- `textBoxValues` (ref record): provides default signer detail values.
- `imageListRef` (imperative handle): stores uploaded image URLs and exposes `getSelectedImageUrl()`.
- `documentData` (ref string): caches base64 of the currently loaded PDF to avoid recomputing.
- `fileName` (ref string): stored and then applied to `viewer.current.fileName` / `downloadFileName`.
- `viewer` (ref to PdfViewerComponent): used to set `documentLoad`, call `saveAsBlob`, and reload after signing.
- `uploaderObj` (ref to UploaderComponent): used to clear files and trigger upload.

---

## 3. How It Should Work (Requirements)

### Requirement: Validate signatures after the PDF loads

#### Scenario: First load validation runs
- **GIVEN** the viewer finishes loading `visible-digital-signature.pdf`
- **WHEN** the sample’s `viewer.current.documentLoad` hook executes
- **THEN** it:
  - sets `signDocVisibility(true)` initially
  - computes base64 for the current PDF via `viewer.current.saveAsBlob()` (cached in `documentData`)
  - POSTs `{ documentData }` to `ValidateSignature`
  - shows the correct banner state based on `body.successVisible/body.warningVisible/body.errorVisible`
  - disables document signing UI when any validation flag is present: `setSignDocVisibility(false)`
  - disables download based on `!body.downloadVisibility`

### Requirement: Upload/select a signature image (optional)

#### Scenario: User enables “Signature image”
- **GIVEN** `showSignatureImages` is enabled via the checkbox
- **WHEN** user selects an image using the uploader UI
- **THEN** `onFileSelect` triggers a controlled upload (`uploaderObj.current.upload`) and cancels the default selection.
- **WHEN** `onFileSuccess` fires
- **THEN** the selected file blob is converted to base64 and appended to `imageListRef`.

#### Scenario: User selects an image from the list
- **WHEN** an image tile is clicked
- **THEN** `ImageList` updates its `selectedIndex` so `getSelectedImageUrl()` returns the active image.

### Requirement: Create a new visible signature (bounds)

#### Scenario: Tab “Create new” (activeTab = 0)
- **GIVEN** the “Create new” tab is selected
- **WHEN** the user configures X/Y/Width/Height
- **THEN** those values are stored in `x/y/width/height` refs.

### Requirement: Sign an existing signature field

#### Scenario: Tab “Existing Field” (activeTab = 1)
- **GIVEN** the “Existing Field” tab is selected
- **WHEN** the user selects a signature field
- **THEN** `signatureField.current` is included in the server request.

### Requirement: Sign Document submits to AddVisibleSignature and reloads

#### Scenario: User clicks “Sign Document”
- **GIVEN** the required UI inputs are set (signature type/digest/display mode; plus signer details/image depending on options)
- **WHEN** `signDocument()` runs
- **THEN** it:
  - calls `viewer.current.saveAsBlob()` and converts to data URL base64
  - POSTs to `AddVisibleSignature` with a JSON body from `getRequestBody(pdfData)`
  - on 200:
    - stores `documentData.current = request.responseText`
    - reloads signed document via `viewer.current.load(request.responseText, null)`
    - sets `viewer.current.fileName` and `viewer.current.downloadFileName` to `fileName.current`
    - disables signing by `setSignDocVisibility(false)`

### Requirement: Download works for the signed document

#### Scenario: User clicks Download toolbar item
- **WHEN** toolbar click handler sees `args.item.id === 'visibleSign_download'`
- **THEN** `viewer.current.download()` executes.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Document load → server ValidateSignature → UI gating

`useEffect → assign viewer.current.documentLoad = async(args) → viewer.current.saveAsBlob() → blobToBase64 → fetch(ValidateSignature) → update success/warning/error + signDocVisibility + downloadVisibility`

### Flow 2: Image uploader → base64 collection → selected image drives signing

`UploaderComponent success(onFileSuccess) → blobToBase64(fileBlob) → imageListRef.addImageUrls(imageBase64) → ImageList selectedIndex updates → getSelectedImageUrl used by getRequestBody`

### Flow 3: Sign Document → build request body → AddVisibleSignature → reload

`Sign Document click → signDocument() → viewer.current.saveAsBlob() → FileReader → getRequestBody(pdfData) → XMLHttpRequest POST AddVisibleSignature → viewer.current.load(responseText) → apply filenames → disable sign UI`

### Flow 4: Request body composition (`getRequestBody`)

- Always includes: `pdfdata`, `signatureType`, `displayMode`, `digestAlgorithm`.
- Conditionally includes:
  - `imagedata` when `showSignatureImages` and `displayMode.current != displayModes[2]`.
  - signer details fields based on `checkboxStates`.
  - `signatureBounds` + `isSignatureField=false` when `activeTab===0`.
  - `isSignatureField=true` when `activeTab===1`.

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `viewer.current.documentLoad` | src/app/[theme]/pdfviewer/visible-digital-signature/page.tsx | Validation banners are wrong or sign button is enabled/disabled incorrectly | Viewer loads PDF | Base64 PDF → POST ValidateSignature → sets banner state + gating |
| `onFileSuccess()` | src/app/[theme]/pdfviewer/visible-digital-signature/page.tsx | Uploaded image doesn’t appear or sign uses wrong image | Uploader completes | Converts blob → base64 → `imageListRef.addImageUrls()` |
| `getSelectedImageUrl()` (ImageList) | src/app/[theme]/pdfviewer/visible-digital-signature/page.tsx | Signing uses an unexpected image | Image tile selection | Returns base64 for current `selectedIndex` |
| `getRequestBody(pdfData)` | src/app/[theme]/pdfviewer/visible-digital-signature/page.tsx | Server rejects request or wrong data is applied | Sign Document click inputs | Builds request JSON (bounds/sign field/image/details) |
| `signDocument()` | src/app/[theme]/pdfviewer/visible-digital-signature/page.tsx | Signed document doesn’t appear after clicking Sign | Viewer saveAsBlob + AddVisibleSignature response | POSTs request → reloads viewer with responseText |
| `toolbarClickHandler()` | src/app/[theme]/pdfviewer/visible-digital-signature/page.tsx | Download doesn’t download | Download toolbar click | Calls `viewer.current.download()` |

---

## 6. Public Settings / API

This sample configures the viewer via JSX props and uses callbacks/server endpoints.

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/visible-digital-signature.pdf` | Source PDF |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib` | EJ2 viewer resources |
| `zoomMode` | `string` | `FitToPage` | Initial zoom mode |
| `enableToolbar` | `boolean` | `false` | Disables built-in toolbar (custom download toolbar is used) |
| `enableNavigationToolbar` | `boolean` | `false` | Disables built-in navigation toolbar |
| `enableAnnotationToolbar` | `boolean` | `false` | Disables built-in annotation toolbar |

Injected EJ2 services via `Inject`:
- `Toolbar`, `Magnification`, `Navigation`, `Annotation`, `LinkAnnotation`, `BookmarkView`, `ThumbnailView`, `Print`, `TextSelection`, `TextSearch`, `FormFields`, `FormDesigner`.

Server endpoints:
- `https://document.syncfusion.com/web-services/pdf-viewer/api/pdfviewer/ValidateSignature`
- `https://document.syncfusion.com/web-services/pdf-viewer/api/pdfviewer/AddVisibleSignature`

---

## 7. Testing Checklist

- [ ] Validation banners show correct state — Manual test: use a document state that yields success/warning/error from server.
- [ ] Sign Document button is disabled when validation indicates issues — Manual test: verify `signDocVisibility` behavior.
- [ ] Download is disabled/enabled by server response — Manual test: verify `downloadVisibility`.
- [ ] Create new signature sends correct bounds — Manual test: set X/Y/Width/Height then sign.
- [ ] Existing Field mode signs the selected field — Manual test: switch to “Existing Field” and sign.
- [ ] Signature image integration works when enabled — Manual test: upload an image, ensure it’s used when creating request.
- [ ] Signer detail checkboxes affect request payload — Manual test: toggle signer/reason/location/date and verify output.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/visible-digital-signature/page.tsx | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/visible-digital-signature/page.tsx

### Depends on:
- `@syncfusion/ej2-react-pdfviewer`
- `@syncfusion/ej2-react-uploader` via `UploaderComponent` (through ej2-react-inputs)
- `@syncfusion/ej2-react-notifications` (`MessageComponent`)
- `@syncfusion/ej2-react-navigations` (`ToolbarComponent`)

### Known issues / risk points:
- Signature request body structure must match server expectations; changes in `getRequestBody` can break signing.
- `viewer.current.documentLoad` is assigned in a `useEffect` that depends on `viewer` ref being present; if the ref assignment timing changes, validation may not run.
- Image upload uses async uploader settings (`pdfviewerApiPath`) and relies on uploader callbacks; network failures can leave `imageListRef` empty.

### Environment notes:
- Both validation and signing rely on external Syncfusion server endpoints; browser network/CORS availability is required.
- The sample uses `saveAsBlob()` + data URL conversion; large PDFs may slow conversions.
