# Custom Context Menu — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-11
> **Analyzed files:** src/app/[theme]/pdfviewer/custom-context-menu/page.tsx

---

## 1. Purpose

<!--
One short paragraph:
- What does this module do?
- What is it NOT responsible for?
- What other modules does it work with?
-->

This sample customizes the EJ2 PDF Viewer context menu for pages, annotations, and form fields. It adds custom menu options that either search selected text on Google or toggle lock/read-only states for annotations and form fields. It is not responsible for server uploads or server-side signing/redaction. It works by wiring EJ2 PDF Viewer events (`customContextMenuSelect`, `customContextMenuBeforeOpen`, and `documentLoad`) and imperatively using the viewer instance API like `addCustomMenu()` and `annotation.editAnnotation()`.

---

## 2. Key Flags & State

<!--
Every boolean flag or state variable that changes behavior.
This helps you understand how the module works and why bugs occur.
-->

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `isInitialRender` | `boolean` | `documentLoad(args)` | set to `false` after the first `addCustomMenu()` call | Prevents re-adding custom menu items on subsequent document load events. |
| `enableObj.checked` | `boolean` | `contextmenuHelper(args)` via `CheckBoxComponent` | checkbox toggling (same handler) | Controls whether the default context menu items are hidden when calling `viewer.addCustomMenu(menuItems, enableObj.checked, positionObj.checked)`. |
| `positionObj.checked` | `boolean` | `contextmenuHelper(args)` via `CheckBoxComponent` | checkbox toggling (same handler) | Controls whether custom menu items are positioned at the bottom or not (passed to `viewer.addCustomMenu`). |

---

## 3. How It Should Work (Requirements)

### Requirement: Custom context menu items appear based on selection context

Selecting text, selecting annotations, or selecting form fields should show only the relevant custom menu items.

#### Scenario: User right-clicks after selecting text
- **GIVEN** text selection is active and selection exists
- **WHEN** the context menu is about to open (`customContextMenuBeforeOpen`)
- **THEN** the `search_in_google` menu item is shown and other custom options are hidden appropriately.

#### Scenario: User right-clicks after selecting an annotation
- **GIVEN** one or more annotations are selected
- **WHEN** the context menu is about to open (`customContextMenuBeforeOpen`)
- **THEN** the `lock_annotation` or `unlock_annotation` menu item display state matches `annotationSettings.isLock` for the selected annotation.

#### Scenario: User right-clicks after selecting form fields
- **GIVEN** one or more form fields are selected
- **WHEN** the context menu is about to open (`customContextMenuBeforeOpen`)
- **THEN** the `read_only_true` or `read_only_false` menu item is shown based on the selected form field’s `isReadonly` state.

---

### Requirement: Selecting a custom menu option updates viewer entities

Choosing a custom context menu option should update the selected annotations or form fields and reflect changes immediately.

#### Scenario: User chooses “Lock Annotation”
- **GIVEN** an annotation is selected
- **WHEN** the user selects `lock_annotation` from the custom context menu (`customContextMenuSelect`)
- **THEN** the sample sets `viewer.annotationCollection[i].annotationSettings.isLock = true`, sets `isCommentLock = true`, calls `viewer.annotation.editAnnotation(...)`, and the annotation lock state reflects in the UI.

#### Scenario: User chooses “Unlock Form Fields”
- **GIVEN** form fields are selected
- **WHEN** the user selects `read_only_false` from the custom context menu (`customContextMenuSelect`)
- **THEN** the sample updates each selected form field using `viewer.formDesignerModule.updateFormField(..., { isReadOnly: false })`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Add custom context menu items on first document load

`PdfViewerComponent loads document → documentLoad(args) (src/app/[theme]/pdfviewer/custom-context-menu/page.tsx) → viewer.addCustomMenu(menuItems, false, false) → isInitialRender set to false → context menu includes custom options`

- **Entry point:** `documentLoad(args)`
- **Important flags:** `isInitialRender`
- **Special notes:** The initial `addCustomMenu(menuItems, false, false)` ignores the checkbox settings; later checkbox changes re-call `addCustomMenu()`.

---

### Flow 2: Toggle which custom menu items are visible

`Right-click in viewer → customContextMenuBeforeOpen(args) (src/app/[theme]/pdfviewer/custom-context-menu/page.tsx) → hide DOM items by id using document.getElementById(args.ids[i]) → conditional display logic using viewer.textSelectionModule, viewer.selectedItems.annotations, viewer.selectedItems.formFields → context menu opens with only relevant items`

- **Entry point:** `customContextMenuBeforeOpen(args)`
- **Important flags:** checkbox-driven configuration does not affect visibility; visibility is driven by selected items and module state.

---

### Flow 3: Execute the chosen custom menu action

`User selects a custom context menu item → customContextMenuSelect(args) (src/app/[theme]/pdfviewer/custom-context-menu/page.tsx) → switch(args.id) → lockAnnotations()/unlockAnnotations()/setReadOnlyTrue()/setReadOnlyFalse() → viewer.annotation.editAnnotation(...) or viewer.formDesignerModule.updateFormField(...) → updated annotations/form fields reflect in the viewer`

- **Entry point:** `customContextMenuSelect(args)`
- **Important flags:** `args.id`
- **Special notes:** For lock/unlock, the helpers iterate `viewer.annotationCollection` and match via `uniqueKey === viewer.selectedItems.annotations[0].id`.

---

### Flow 4: Rebuild custom menu with checkbox settings

`User toggles checkbox → contextmenuHelper(args) (src/app/[theme]/pdfviewer/custom-context-menu/page.tsx) → viewer.addCustomMenu(menuItems, enableObj.checked, positionObj.checked) → context menu item set/order updates`

- **Entry point:** `contextmenuHelper(args)`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoad(args)` | src/app/[theme]/pdfviewer/custom-context-menu/page.tsx | Custom context menu items are missing after refresh | `viewer` instance available during load | Calls `viewer.addCustomMenu(menuItems, false, false)` once guarded by `isInitialRender`. |
| `customContextMenuBeforeOpen(args)` | src/app/[theme]/pdfviewer/custom-context-menu/page.tsx | Wrong menu items show/hide | `args.ids` and current `viewer.selectedItems`/modules | Hides/shows menu items by DOM id and selection state. |
| `customContextMenuSelect(args)` | src/app/[theme]/pdfviewer/custom-context-menu/page.tsx | Clicking a menu item does nothing or updates wrong entities | `args.id` (`lock_annotation`, etc.) | Routes to helper functions based on selected menu id. |
| `lockAnnotations(args)` | src/app/[theme]/pdfviewer/custom-context-menu/page.tsx | “Lock Annotation” doesn’t lock or locks wrong annotation | selected annotation id exists | Sets `annotationSettings.isLock` and `isCommentLock`, calls `viewer.annotation.editAnnotation(...)`. |
| `setReadOnlyTrue(args)` | src/app/[theme]/pdfviewer/custom-context-menu/page.tsx | “Make read-only” doesn’t apply | selected form fields exist | Updates each selected field via `viewer.formDesignerModule.updateFormField`. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| Hide Default Context Menu | UI boolean (`enableObj.checked`) | false | Passed as second argument to `viewer.addCustomMenu(menuItems, enableObj.checked, positionObj.checked)`. |
| Add Custom option at bottom | UI boolean (`positionObj.checked`) | false | Passed as third argument to `viewer.addCustomMenu(menuItems, enableObj.checked, positionObj.checked)`. |
| `menuItems` | `MenuItemModel[]` | N/A | Defines the text/id/icon for custom items used by `viewer.addCustomMenu(menuItems, ...)`. |

---

## 7. Testing Checklist

- [ ] Initial custom menu appears — Manual test: open route, right-click in viewer, confirm custom items are present.
- [ ] Search item visibility — Manual test: select non-empty text, right-click, confirm `search_in_google` is shown.
- [ ] Annotation lock toggle — Manual test: select an annotation, right-click, choose lock/unlock, confirm state changes.
- [ ] Form field readonly toggle — Manual test: select form field(s), right-click, choose read-only/unlock, confirm read-only state updates.
- [ ] Checkbox rebuild behavior — Manual test: toggle both checkboxes, right-click again, confirm default context menu hide/show and custom item placement change.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-11 | spec-complete | §1-§7, §9 | `src/app/[theme]/pdfviewer/custom-context-menu/page.tsx` | Initial complete spec derived from sample source. |

---

## 9. Technical Details

### Main files:
- src/app/[theme]/pdfviewer/custom-context-menu/page.tsx

### Depends on:
- @syncfusion/ej2-react-pdfviewer (`PdfViewerComponent`, `Inject` and injected modules)
- @syncfusion/ej2-react-buttons (`CheckBoxComponent`)
- @syncfusion/ej2-navigations (`MenuItemModel`)

### Known issues:
- The visibility logic for annotations uses `viewer.selectedItems.annotations[0].id`, so behavior is dependent on the first selected annotation.

### Environment notes:
- This sample is standalone (it uses `documentPath` and does not configure `serviceUrl`).
