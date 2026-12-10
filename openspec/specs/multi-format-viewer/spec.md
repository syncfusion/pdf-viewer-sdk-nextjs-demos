# Multi-Format Viewer — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/multi-format-viewer/page.tsx

---

## 1. Purpose

This sample demonstrates loading multiple file formats (PDF, images, Word/Excel/PowerPoint) into the PDF Viewer. It accepts certain extensions via a file uploader/drag-drop UI, validates file type/size, converts the uploaded file to PDF using a server endpoint, and then loads the converted PDF into the viewer.

It also visualizes upload + conversion + viewer load progress using a linear progress bar.

---

## 2. Key Flags & State

- `allowedExtensions` (string): includes document/image extensions allowed by the uploader.
- `uploadObj` (ref to UploaderComponent): the upload widget; also provides access to its drop area.
- `linear` (ref to ProgressBarComponent): controls the linear progress UI.
- `uploadProgressValue` / `pdfViewerProgressValue` (numbers): progress components that are averaged into a total percent.
- `filesData` (var): holds accepted files metadata for the uploader list.
- `dropAreaRef` (ref div): the element used as a drop area for the uploader.
- `style` state (`React.CSSProperties`): used to adjust progress bar text color (e.g., white on dark themes).
- `viewer` (local variable): obtained from the rendered DOM element `#pdfviewer`’s ej2 instance after upload.

---

## 3. How It Should Work (Requirements)

### Requirement: Accept supported file types and reject unsupported ones

#### Scenario: User selects a file
- **GIVEN** a user selects a file using the uploader/Browse button
- **WHEN** `onSelect(args)` runs
- **THEN** it:
  - shows the progress UI container
  - validates `args.filesData[0].type` against a hardcoded extension list
  - rejects unsupported files by:
    - showing `FailedMessage`
    - hiding `#pdfviewer_container`
    - setting `args.cancel = true`

### Requirement: Enforce file size for non-PDF formats

#### Scenario: User selects a non-PDF file larger than 4MB
- **WHEN** `validFiles[0].type != 'pdf'` and `validFiles[0].size > 4000000`
- **THEN** it shows `fileSizeValidation`, hides viewer container, and cancels selection.

### Requirement: Upload + convert the file to PDF on the server

#### Scenario: A valid file is selected
- **GIVEN** upload is allowed and the file passes validation
- **WHEN** `formSelectedData(validFiles[0], uploadObj.current)` runs
- **THEN** it:
  - creates an `li` entry in the uploader list
  - calls `readURL(liEle, file)`

#### Scenario: Server conversion happens
- **WHEN** `readURL()` reads the file as data URL
- **THEN** it POSTs to `https://document.syncfusion.com/web-services/pdf-viewer/api/pdfviewer/LoadFile` with `{ data: reader.result, type: args.type }`.
- **AND THEN**:
  - on success, it sets `viewer.documentPath = xhr.responseText` (converted PDF URL or blob reference)
  - makes `#pdfviewer_container` visible.

### Requirement: Display upload + load progress

#### Scenario: Upload progress updates
- **WHEN** XHR reports `upload.progress` events
- **THEN** it updates `uploadProgressValue` and recalculates total progress.

#### Scenario: Viewer load progress updates
- **WHEN** `ajaxRequestSuccess` runs with `args.action === 'Load'`
- **THEN** it sets `pdfViewerProgressValue = 50`.

- **WHEN** `documentLoad` runs
- **THEN** it sets `pdfViewerProgressValue = 100`, updates the total percent, then hides the linear progress bar and shows `uploadedMessage`.

### Requirement: Toolbar and interactions are enabled after conversion

- **THEN** the PDF Viewer below uses a configured `toolbarSettings.toolbarItems` list.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Setup → connect uploader drop area + Browse button

`useEffect([]) → rendereComplete() → uploadObj.current.dropArea = dropAreaRef.current → #browse.onclick triggers file picker button click`

### Flow 2: Selection → validate → base64 convert → load converted PDF

`UploaderComponent selected → onSelect(args) → validate extension + size → formSelectedData(file, uploadObj.current) → readURL(liEle, file) → XHR POST LoadFile → on 200 set viewer.documentPath and show viewer container`

### Flow 3: Progress computation

`calculateTotalProgress() → (uploadProgressValue + pdfViewerProgressValue) / 2 → updateProgressBar(totalProgress) → document.getElementById('progress-status').innerHTML`

- `progressBarComponent` uses `load={progressLoad}` to set progress theme based on current `location.pathname` theme route.

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `onSelect(args)` | src/app/[theme]/pdfviewer/multi-format-viewer/page.tsx | File rejected even though extension looks supported | Selected file | Validates extensions/size and initializes upload progress UI |
| `readURL(li, args)` | src/app/[theme]/pdfviewer/multi-format-viewer/page.tsx | Converted PDF never loads | File read + XHR response | Converts file to base64 and POSTs to `LoadFile`; sets `viewer.documentPath` on success |
| `documentLoad(args)` | src/app/[theme]/pdfviewer/multi-format-viewer/page.tsx | Progress bar doesn’t reach 100% or UI never switches to “uploaded” state | Viewer finishes loading | Sets progress to 100 and hides progress bar elements |
| `ajaxRequestSuccess(args)` | src/app/[theme]/pdfviewer/multi-format-viewer/page.tsx | Total progress stays stuck around upload stage | Viewer internal load events | Sets `pdfViewerProgressValue = 50` on action `Load` |
| `progressLoad(args)` | src/app/[theme]/pdfviewer/multi-format-viewer/page.tsx | Progress bar theme/color doesn’t match app theme | Current route path | Derives theme from URL and sets ProgressBar theme |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| Uploader `allowedExtensions` | `string` | hardcoded list | Which file extensions are accepted by the uploader |
| XHR endpoint `LoadFile` | `string` | `https://document.syncfusion.com/.../LoadFile` | Server-side conversion to PDF |
| `PdfViewerComponent.documentLoad` | callback | `documentLoad` | Progress and UI state after viewer finishes loading |
| `PdfViewerComponent.ajaxRequestSuccess` | callback | `ajaxRequestSuccess` | Progress update when viewer begins loading the document |
| Viewer `zoomMode` | `string` | `FitToPage` | Initial zoom mode |

Injected EJ2 services via `Inject`:
- `Toolbar`, `Magnification`, `Navigation`, `LinkAnnotation`, `BookmarkView`, `ThumbnailView`, `Print`, `TextSelection`, `TextSearch`, `Annotation`, `FormFields`, `FormDesigner`, `PageOrganizer`.

---

## 7. Testing Checklist

- [ ] Browse + load works for PDF — Manual test: select a PDF and confirm it loads in the viewer.
- [ ] Conversion works for images — Manual test: upload a PNG/JPG and confirm viewer shows the converted document.
- [ ] Conversion works for Word/Excel/PowerPoint — Manual test: upload `.doc/.docx/.xlsx/.pptx` and confirm viewer loads the converted PDF.
- [ ] Unsupported extension is rejected — Manual test: upload an unsupported file and confirm `FailedMessage` shows.
- [ ] Non-PDF size limit is enforced — Manual test: upload a >4MB DOC/XLS/PPT and confirm size validation message.
- [ ] Progress bar shows correct progress phases — Manual test: confirm total percent updates during upload and reaches 100% after `documentLoad`.
- [ ] Viewer toolbar items appear — Manual test: confirm toolbar displays configured tools after loading.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | src/app/[theme]/pdfviewer/multi-format-viewer/page.tsx | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/multi-format-viewer/page.tsx

### Depends on:
- `@syncfusion/ej2-react-pdfviewer` (viewer + `ajaxRequestSuccess` + `documentLoad`)
- `@syncfusion/ej2-react-inputs` (`UploaderComponent`)
- `@syncfusion/ej2-react-progressbar` (`ProgressBarComponent`)
- `@syncfusion/ej2-base` (`createElement`, `EventHandler`, `Browser`, `select`)

### Known issues / risk points:
- The extension validation uses `validFiles[0].type` against a list that includes extensions like `.doc` etc.; depending on browser MIME `type` values, this can mismatch and reject valid files.
- `viewer` is resolved via `document.getElementById('pdfviewer').ej2_instances[0]` inside `onSelect`/`readURL`; if the DOM is not ready or ids change, conversion may fail.
- `allowedExtensions` includes an apparent typo/missing dot spacing near `.potm .jpeg` (string concatenation risk), which may affect uploader behavior.

### Environment notes:
- Conversion depends on external endpoint `LoadFile` and requires it to be reachable from the browser.
- Large files may slow base64 conversion (`FileReader.readAsDataURL`) and progress updates.
