"use strict";
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[7171],{

/***/ 18217:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   g: () => (/* binding */ FormDesigner)
/* harmony export */ });
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(13040);
/* harmony import */ var _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(43575);
/* harmony import */ var _syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(17995);
/* harmony import */ var _syncfusion_ej2_navigations__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(46066);
/* harmony import */ var _syncfusion_ej2_splitbuttons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(43880);
/* harmony import */ var _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(38567);
/* harmony import */ var _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(36738);
/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(99006);
/* harmony import */ var _base_types__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(18681);
/* harmony import */ var _base_af_format__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(7369);
/* harmony import */ var _drawing_drawing_util__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(86672);
/* harmony import */ var _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(90690);
/* harmony import */ var _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(25398);
/* harmony import */ var _pdf_base_fontData__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(8638);
/* harmony import */ var _collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(26373);
/* harmony import */ var _pdf_base_barcode_generator__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(31272);
var __assign = (undefined && undefined.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};

















/**
 * The `FormDesigner` module is used to handle form designer actions of PDF viewer.
 */
var FormDesigner = /** @class */ (function () {
    /**
     * @param {PdfViewer} viewer - It describes about the viewer
     * @param {PdfViewerBase} base - It describes about the base
     * @private
     */
    function FormDesigner(viewer, base) {
        this.formFieldTooltips = [];
        /**
         * @private
         */
        this.arialFontData = '';
        this.isFormFieldExistingInCollection = false;
        /** DateTime Format tab — tracks whether the active Custom pattern is valid. */
        this.isDateTimeCustomFormatValid = true;
        /** Set when applyDateTimeFormatFromDialog blocks a commit so onOkClicked
         *  can keep the dialog open instead of hiding it. */
        this.isDateTimeCustomFormatCommitBlocked = false;
        /**
         * Format tab — last Format Type the dialog rendered for. Used by `onFormatTypeChanged`
         * to detect an actual Date↔Time switch without re-reading `formFieldFormatType.value`,
         * which Syncfusion updates BEFORE the `change` event fires (so the live read inside the
         * handler always reflects the new value, never the previous one).
         */
        this.previousFormatTypeKind = null;
        this.buttonActionSelectedSlot = 'mouseUp';
        // I3: last-modified slot — drives the default selection when the Actions tab is opened
        // so the user lands on the slot they most recently configured instead of always mouseUp.
        this.lastButtonActionSlot = 'mouseUp';
        this.buttonActionSelectedType = 'GoTo';
        this.multilineCheckboxCheckedState = false;
        this.formFieldListItemCollection = [];
        this.formFieldListItemDataSource = [];
        this.isInitialField = false;
        this.isSetFormFieldMode = false;
        /**
         * When true, Textbox placement from DateTimeTool applies date-field defaults
         * (isDateField, type date, locked AFDate format). Cleared after drop / non-date tools.
         *
         * @private
         */
        this.isDateTimeToolPlacement = false;
        this.isAddFormFieldProgrammatically = false;
        this.isAddFormFieldUi = false;
        this.increasedSize = 5;
        this.defaultZoomValue = 1;
        this.defaultFontSize = 10;
        this.signIndicatorPadding = 3;
        this.signIndicatorMinimunFontSize = 1;
        this.signatureFieldPropertyChanged = {
            isReadOnlyChanged: false,
            isRequiredChanged: false,
            isVisibilityChanged: false,
            isNameChanged: false,
            isPrintChanged: false,
            isTooltipChanged: false,
            isToolTipChanged: false,
            isThicknessChanged: false,
            isCustomDataChanged: false
        };
        this.initialFieldPropertyChanged = {
            isReadOnlyChanged: false,
            isRequiredChanged: false,
            isVisibilityChanged: false,
            isNameChanged: false,
            isPrintChanged: false,
            isTooltipChanged: false,
            isToolTipChanged: false,
            isThicknessChanged: false,
            isCustomDataChanged: false
        };
        this.textFieldPropertyChanged = {
            isReadOnlyChanged: false,
            isRequiredChanged: false,
            isBackgroundColorChanged: false,
            isBorderColorChanged: false,
            isAlignmentChanged: false,
            isFontSizeChanged: false,
            isNameChanged: false,
            isToolTipChanged: false,
            isThicknessChanged: false,
            isVisibilityChanged: false,
            isPrintChanged: false,
            isSelected: false,
            isFontFamilyChanged: false,
            isFontStyle: false,
            isValueChanged: false,
            isMaXLength: false,
            isColorChanged: false,
            isMultilineChanged: false,
            isCustomDataChanged: false,
            isMaxLengthChanged: false,
            isFontStyleChanged: false
        };
        this.passwordFieldPropertyChanged = {
            isReadOnlyChanged: false,
            isRequiredChanged: false,
            isBackgroundColorChanged: false,
            isBorderColorChanged: false,
            isAlignmentChanged: false,
            isFontSizeChanged: false,
            isNameChanged: false,
            isToolTipChanged: false,
            isThicknessChanged: false,
            isVisibilityChanged: false,
            isPrintChanged: false,
            isSelected: false,
            isFontFamilyChanged: false,
            isFontStyle: false,
            isValueChanged: false,
            isMaXLength: false,
            isColorChanged: false,
            isCustomDataChanged: false,
            isMaxLengthChanged: false,
            isFontStyleChanged: false
        };
        this.checkBoxFieldPropertyChanged = {
            isReadOnlyChanged: false,
            isRequiredChanged: false,
            isBackgroundColorChanged: false,
            isBorderColorChanged: false,
            isNameChanged: false,
            isToolTipChanged: false,
            isThicknessChanged: false,
            isVisibilityChanged: false,
            isPrintChanged: false,
            isCheckedChanged: false,
            isCustomDataChanged: false,
            isValueChanged: false
        };
        this.radioButtonFieldPropertyChanged = {
            isReadOnlyChanged: false,
            isRequiredChanged: false,
            isBackgroundColorChanged: false,
            isBorderColorChanged: false,
            isNameChanged: false,
            isToolTipChanged: false,
            isThicknessChanged: false,
            isVisibilityChanged: false,
            isPrintChanged: false,
            isSelectedChanged: false,
            isCustomDataChanged: false,
            isValueChanged: false
        };
        this.dropdownFieldPropertyChanged = {
            isReadOnlyChanged: false,
            isRequiredChanged: false,
            isBackgroundColorChanged: false,
            isBorderColorChanged: false,
            isAlignmentChanged: false,
            isFontSizeChanged: false,
            isNameChanged: false,
            isToolTipChanged: false,
            isThicknessChanged: false,
            isVisibilityChanged: false,
            isPrintChanged: false,
            isSelected: false,
            isFontFamilyChanged: false,
            isFontStyle: false,
            isColorChanged: false,
            isOptionChanged: false,
            isCustomDataChanged: false,
            isFontStyleChanged: false,
            isValueChanged: false
        };
        this.listBoxFieldPropertyChanged = {
            isReadOnlyChanged: false,
            isRequiredChanged: false,
            isBackgroundColorChanged: false,
            isBorderColorChanged: false,
            isAlignmentChanged: false,
            isFontSizeChanged: false,
            isNameChanged: false,
            isToolTipChanged: false,
            isThicknessChanged: false,
            isVisibilityChanged: false,
            isPrintChanged: false,
            isSelected: false,
            isFontFamilyChanged: false,
            isFontStyle: false,
            isColorChanged: false,
            isOptionChanged: false,
            isCustomDataChanged: false,
            isFontStyleChanged: false,
            isValueChanged: false
        };
        this.barcodeFieldPropertyChanged = {
            isNameChanged: false,
            isToolTipChanged: false,
            isSymbologyChanged: false,
            isXDimensionChanged: false,
            isErrorCorrectionLevelChanged: false,
            isValueFormatChanged: false,
            isFieldsChanged: false,
            isIncludeFieldNamesChanged: false,
            isCompressDataChanged: false,
            isCustomValueChanged: false,
            isCaptionChanged: false
        };
        this.buttonFieldPropertyChanged = {
            isReadOnlyChanged: false,
            isRequiredChanged: false,
            isBackgroundColorChanged: false,
            isBorderColorChanged: false,
            isAlignmentChanged: false,
            isFontSizeChanged: false,
            isNameChanged: false,
            isToolTipChanged: false,
            isThicknessChanged: false,
            isVisibilityChanged: false,
            isPrintChanged: false,
            isFontFamilyChanged: false,
            isValueChanged: false,
            isColorChanged: false,
            isCustomDataChanged: false,
            isFontStyleChanged: false,
            isActionsChanged: false
        };
        /**
         * @private
         */
        this.disableSignatureClickEvent = false;
        /**
         * @private
         */
        this.formFieldIndex = 0;
        /**
         * @private
         */
        this.formFieldIdIndex = 0;
        /**
         * @private
         */
        this.isProgrammaticSelection = false;
        /**
         * @private
         */
        this.isShapeCopied = false;
        /**
         * @private
         */
        this.isFormFieldSizeUpdated = false;
        this.isDrawHelper = false;
        this.isFormFieldUpdated = false;
        this.barcodeResizeStartState = null;
        this.barcodeLastRenderableState = null;
        /**
         * @private
         */
        this.isPropertyDialogOpen = false;
        this.isRerender = false;
        this.pdfViewer = viewer;
        this.pdfViewerBase = base;
        this.arialFontData = (0,_pdf_base_fontData__WEBPACK_IMPORTED_MODULE_15__/* .getArialFontData */ .V)();
    }
    /**
     * @param {string} formFieldAnnotationType - It describes about the form field annotation type
     * @param {PdfFormFieldBaseModel} obj - It describes about the object
     * @param {Event} event - It describes about the event
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.drawHelper = function (formFieldAnnotationType, obj, event) {
        var textLayer = document.getElementById(this.pdfViewer.element.id + '_textLayer_' + this.pdfViewerBase.activeElements.activePageID);
        var canvasElement = document.getElementById(this.pdfViewer.element.id + '_pageCanvas_' + this.pdfViewerBase.activeElements.activePageID);
        if (canvasElement !== null && textLayer !== null) {
            var zoomValue = this.pdfViewerBase.getZoomFactor();
            var HtmlElementAttribute = {
                'id': 'FormField_helper_html_element',
                'class': 'foreign-object'
            };
            var bounds = this.updateFormFieldInitialSize(obj, formFieldAnnotationType);
            var htmlElement = this.createHtmlElement('div', HtmlElementAttribute);
            this.isDrawHelper = true;
            if (formFieldAnnotationType === 'SignatureField' || formFieldAnnotationType === 'InitialField') {
                htmlElement.appendChild(this.createSignatureDialog(this.pdfViewer, obj, bounds));
            }
            else if (formFieldAnnotationType === 'DropdownList') {
                var element = { id: 'dropdown_helper' };
                htmlElement.appendChild(this.createDropDownList(element, obj));
            }
            else if (formFieldAnnotationType === 'ListBox') {
                var element = { id: 'listbox_helper' };
                htmlElement.appendChild(this.createListBox(element, obj));
            }
            else {
                htmlElement.appendChild(this.createInputElement(formFieldAnnotationType, obj, bounds));
            }
            textLayer.appendChild(htmlElement);
            var point = this.pdfViewerBase.getMousePosition(event);
            htmlElement.style.cssText = "height: " + bounds.height * zoomValue + "px;width: " + bounds.width * zoomValue + "px;\n            left: " + point.x * zoomValue + "px;top: " + point.y * zoomValue + "px;position: absolute;opacity: 0.5;";
            // DateTime tool helper only. Other tools share this path and must keep their own sizing.
            if (obj && obj.isDateField) {
                var helperComposite = htmlElement.querySelector('.e-pv-datetime-composite');
                if (helperComposite) {
                    this.pdfViewerBase.scaleDateTimePickerIcon(helperComposite, bounds.height * zoomValue);
                }
            }
        }
    };
    /**
     * @param {string} formFieldAnnotationType - It describes about the form field annotation type
     * @param {DiagramHtmlElement} element - It describes about the diagram html element
     * @param {PdfFormFieldBaseModel} drawingObject - It describes about the drawing object
     * @param {number} pageIndex - It describes about the page index
     * @param {PdfViewer} commandHandler - It describes about the command handler
     * @param {string} fieldId - It describes about the field id
     * @param {boolean} isAddedProgrammatically - It describes about the isAddedProgrammatically
     * @param {boolean} action - It describes about the action
     * @private
     * @returns {HTMLElement} - html element
     */
    FormDesigner.prototype.drawHTMLContent = function (formFieldAnnotationType, element, drawingObject, pageIndex, commandHandler, fieldId, isAddedProgrammatically, action) {
        var textLayer = document.getElementById(this.pdfViewer.element.id + '_textLayer_' + pageIndex);
        var canvasElement = document.getElementById(this.pdfViewer.element.id + '_pageCanvas_' + pageIndex);
        var formFieldElement = document.getElementById('form_field_' + element.id + '_html_element');
        if ((formFieldElement === null || (this.pdfViewer.formFieldsModule && this.pdfViewer.formFieldsModule.isCollaborativeImport)) &&
            element !== null && canvasElement !== null && textLayer) {
            var zoomValue = this.pdfViewerBase.getZoomFactor();
            var parentHtmlElementAttribute = {
                'id': 'form_field_' + element.id + '_html_element',
                'class': 'foreign-object'
            };
            var parentHtmlElement = this.createHtmlElement('div', parentHtmlElementAttribute);
            var HtmlElementAttribute = {
                'id': element.id + '_html_element',
                'class': 'foreign-object'
            };
            var htmlElement = this.createHtmlElement('div', HtmlElementAttribute);
            if (drawingObject.fontFamily === 'TimesRoman') {
                drawingObject.fontFamily = 'Times New Roman';
            }
            if (formFieldAnnotationType === 'SignatureField' || formFieldAnnotationType === 'InitialField') {
                element.template = htmlElement.appendChild(this.createSignatureDialog(commandHandler, drawingObject));
            }
            else if (formFieldAnnotationType === 'DropdownList') {
                element.template = htmlElement.appendChild(this.createDropDownList(element, drawingObject));
            }
            else if (formFieldAnnotationType === 'ListBox') {
                element.template = htmlElement.appendChild(this.createListBox(element, drawingObject));
            }
            else {
                element.template = htmlElement.appendChild(this.createInputElement(formFieldAnnotationType, drawingObject));
            }
            var divElement = document.createElement('div');
            divElement.id = drawingObject.id + '_designer_name';
            divElement.style.fontSize = this.defaultFontSize + 'px';
            divElement.className = 'e-pv-show-designer-name';
            if (this.pdfViewer.designerMode) {
                divElement.innerHTML = drawingObject.name;
                divElement.style.position = 'absolute';
            }
            else {
                divElement.innerHTML = '';
                divElement.style.position = 'initial';
            }
            if (formFieldAnnotationType === 'Checkbox' && (_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.Browser.isDevice)) {
                //Creating outer div for checkbox in mobile device
                var bounds = drawingObject.bounds;
                var outerDivHeight = bounds.height + this.increasedSize;
                var outerDivWidth = bounds.width + this.increasedSize;
                var outerDivAttribute = {
                    'id': drawingObject.id + '_outer_div',
                    'className': 'e-pv-checkbox-outer-div'
                };
                var outerDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', outerDivAttribute);
                outerDiv.style.cssText = "height: " + outerDivHeight * zoomValue + "px;width: " + outerDivWidth * zoomValue + "px;\n                left: " + bounds.x * zoomValue + "px;top: " + bounds.y * zoomValue + "px;position: absolute;opacity: 1;";
                htmlElement.appendChild(divElement);
                outerDiv.addEventListener('click', this.setCheckBoxState.bind(this));
                parentHtmlElement.appendChild(htmlElement);
                textLayer.appendChild(outerDiv);
                outerDiv.appendChild(parentHtmlElement);
            }
            else {
                htmlElement.appendChild(divElement);
                parentHtmlElement.appendChild(htmlElement);
                textLayer.appendChild(parentHtmlElement);
            }
            if (formFieldAnnotationType === 'RadioButton') {
                if (document.getElementsByClassName('e-pv-radiobtn-span').length > 0) {
                    var spanElement = document.getElementsByClassName('e-pv-radiobtn-span');
                    for (var i = 0; i < spanElement.length; i++) {
                        var currentSpanElement = spanElement[parseInt(i.toString(), 10)];
                        if (currentSpanElement.id.split('_')[0] === drawingObject.id) {
                            var bounds = this.getCheckboxRadioButtonBounds(drawingObject);
                            currentSpanElement.style.width = (bounds.width / 2) + 'px';
                            currentSpanElement.style.height = (bounds.height / 2) + 'px';
                            if (parseInt(currentSpanElement.style.width, 10) <= 1 ||
                                parseInt(currentSpanElement.style.height, 10) <= 1) {
                                currentSpanElement.style.width = '1px';
                                currentSpanElement.style.height = '1px';
                                currentSpanElement.style.margin = '1px';
                            }
                        }
                    }
                }
            }
            var point = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(element).topLeft;
            if (formFieldAnnotationType === 'Checkbox' && (_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.Browser.isDevice)) {
                htmlElement.style.cssText = "height: " + element.actualSize.height * zoomValue + "px;\n                width: " + element.actualSize.width * zoomValue + "px;left: " + point.x * zoomValue + "px;top: " + point.y * zoomValue + "px;\n                transform: rotate(" + (element.rotateAngle + element.parentTransform) + "deg);\n                pointer-events: " + (this.pdfViewer.designerMode ? 'none' : 'all') + ";visibility: " + (element.visible ? 'visible' : 'hidden') + ";\n                opacity: " + element.style.opacity + ";";
            }
            else {
                htmlElement.style.cssText = "height: " + element.actualSize.height * zoomValue + "px;\n                width: " + element.actualSize.width * zoomValue + "px;left: " + point.x * zoomValue + "px;top: " + point.y * zoomValue + "px;\n                position: absolute;transform: rotate(" + (element.rotateAngle + element.parentTransform) + "deg);\n                pointer-events: " + (this.pdfViewer.designerMode ? 'none' : 'all') + ";visibility: " + (element.visible ? 'visible' : 'hidden') + ";\n                opacity: " + element.style.opacity + ";";
            }
            this.updateFormDesignerFieldInSessionStorage(point, element, formFieldAnnotationType, drawingObject);
            if (formFieldAnnotationType === 'SignatureField' || formFieldAnnotationType === 'InitialField') {
                if (drawingObject.value && action !== 'Addition') {
                    var elementId = this.pdfViewer.drawing.copiedElementID !== '' ? this.pdfViewer.drawing.copiedElementID + '_content' : element.id;
                    var value = void 0;
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewer.nameTable["" + elementId])) {
                        value = this.pdfViewer.nameTable["" + elementId].value ? this.pdfViewer.nameTable["" + elementId].value : this.pdfViewer.nameTable["" + elementId].data;
                    }
                    else {
                        value = drawingObject.value;
                    }
                    if (value && this.pdfViewer.formFieldsModule) {
                        var signatureType = (value.indexOf('base64')) > -1 ? 'Image' : ((value.startsWith('M') && value.split(',')[1] && value.split(',')[1].split(' ')[1].startsWith('L') || (value.startsWith('M') && value.split(' ')[3].startsWith('L'))) ? 'Path' : 'Type');
                        if (this.pdfViewerBase.isSignaturePathData(value)) {
                            signatureType = 'Path';
                        }
                        if (this.pdfViewerBase.signatureModule) {
                            this.pdfViewerBase.signatureModule.drawSignature(signatureType, value, element.template, drawingObject.fontFamily);
                        }
                    }
                }
            }
            var field = this.getFormFieldAddEventArgs(drawingObject);
            if (!this.pdfViewer.isFormFieldsLoaded || isAddedProgrammatically) {
                this.pdfViewerBase.updateDocumentEditedProperty(true);
            }
            if (this.isSetFormFieldMode || isAddedProgrammatically) {
                this.isDateTimeToolPlacement = false;
                var pageIndex_1 = this.pdfViewerBase.activeElements.activePageID ?
                    this.pdfViewerBase.activeElements.activePageID : field.pageNumber - 1;
                this.pdfViewer.fireFormFieldAddEvent('formFieldAdd', field, pageIndex_1);
                if (this.pdfViewer.formFieldsModule && !this.pdfViewer.formFieldsModule.isCollaborativeImport) {
                    if (field.formFieldAnnotationType === 'RadioButton') {
                        field = this.updateRadioButtonItem(field);
                    }
                    // Fire formFieldChanged event for collaborative editing (only on add action)
                    this.pdfViewer.fireFormFieldChangedEvent(_base_types__WEBPACK_IMPORTED_MODULE_8__/* .EditAction */ .ZH.Add, field);
                }
            }
            this.isSetFormFieldMode = false;
        }
        else {
            var point = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(element).topLeft;
            this.updateFormDesignerFieldInSessionStorage(point, element, formFieldAnnotationType, drawingObject);
            if (isAddedProgrammatically) {
                this.pdfViewerBase.updateDocumentEditedProperty(true);
                var field = this.getFormFieldAddEventArgs(drawingObject);
                this.pdfViewer.fireFormFieldAddEvent('formFieldAdd', field, pageIndex);
                if (this.pdfViewer.formFieldsModule && !this.pdfViewer.formFieldsModule.isCollaborativeImport) {
                    if (field.formFieldAnnotationType === 'RadioButton') {
                        field = this.updateRadioButtonItem(field);
                    }
                    // Fire formFieldChanged event for collaborative editing (only on add action)
                    this.pdfViewer.fireFormFieldChangedEvent(_base_types__WEBPACK_IMPORTED_MODULE_8__/* .EditAction */ .ZH.Add, field);
                }
            }
        }
        return element.template;
    };
    FormDesigner.prototype.updateRadioButtonItem = function (field) {
        if (field.formFieldAnnotationType === 'RadioButton' || field.type === 'RadioButton') {
            var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
            var formFileds = JSON.parse(data);
            for (var z = 0; z < formFileds.length; z++) {
                if (field.id === formFileds[z].Key.split('_')[0] || field.id === formFileds[z].Key) {
                    field.radiobuttonItem = formFileds[z].FormField.radiobuttonItem;
                }
            }
        }
        return field;
    };
    FormDesigner.prototype.getFormFieldAddEventArgs = function (drawingObject) {
        var field = {
            name: drawingObject.name, id: drawingObject.id, value: drawingObject.value, fontFamily: drawingObject.fontFamily,
            isDateField: drawingObject.isDateField,
            actions: drawingObject.actions,
            fontSize: drawingObject.fontSize, fontStyle: drawingObject.fontStyle,
            color: drawingObject.color, backgroundColor: drawingObject.backgroundColor, alignment: drawingObject.alignment,
            isReadonly: drawingObject.isReadonly, visibility: drawingObject.visibility,
            maxLength: drawingObject.maxLength, isRequired: drawingObject.isRequired, isPrint: drawingObject.isPrint,
            rotation: drawingObject.rotateAngle, tooltip: drawingObject.tooltip,
            borderColor: drawingObject.borderColor, thickness: drawingObject.thickness, options: drawingObject.options,
            pageNumber: drawingObject.pageNumber, isChecked: drawingObject.isChecked,
            isSelected: drawingObject.isSelected, customData: drawingObject.customData, bounds: drawingObject.bounds,
            formFieldAnnotationType: drawingObject.formFieldAnnotationType, isMultiline: drawingObject.isMultiline,
            insertSpaces: drawingObject.insertSpaces,
            symbology: drawingObject.symbology || _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeSymbology */ .SW.PDF417,
            xDimension: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.xDimension) ? drawingObject.xDimension : 4,
            errorCorrectionLevel: drawingObject.errorCorrectionLevel || 'Level5',
            valueFormat: drawingObject.valueFormat || 'TabDelimited',
            includeFieldNames: drawingObject.includeFieldNames !== false,
            fields: Array.isArray(drawingObject.fields) ? drawingObject.fields : [],
            caption: drawingObject.caption || '',
            compressData: drawingObject.compressData === true,
            customValue: drawingObject.customValue || ''
        };
        return field;
    };
    /**
     * @param {PointModel} point - It describes about the point
     * @param {DiagramHtmlElement} element - It describes about the element
     * @param {string} formFieldType - It describes about the form field type
     * @param {PdfFormFieldBaseModel} drawingObject - It describes about the drawing object
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateFormDesignerFieldInSessionStorage = function (point, element, formFieldType, drawingObject) {
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        var formDesignObj = {
            id: element.id, lineBound: { X: point.x * zoomValue, Y: point.y * zoomValue, Width: element.actualSize.width * zoomValue,
                Height: element.actualSize.height * zoomValue },
            name: drawingObject.name, zoomValue: zoomValue, pageNumber: drawingObject.pageNumber, value: drawingObject.value,
            formFieldAnnotationType: formFieldType, isMultiline: drawingObject.isMultiline,
            signatureType: drawingObject.signatureType,
            signatureBound: drawingObject.signatureBound,
            fontFamily: drawingObject.fontFamily, fontSize: drawingObject.fontSize, fontStyle: drawingObject.fontStyle,
            isDateField: drawingObject.isDateField, actions: drawingObject.actions,
            fontColor: this.getRgbCode(drawingObject.color),
            borderColor: this.getRgbCode(drawingObject.borderColor), thickness: drawingObject.thickness,
            backgroundColor: this.getRgbCode(drawingObject.backgroundColor),
            textAlign: drawingObject.alignment, isChecked: drawingObject.isChecked, isSelected: drawingObject.isSelected,
            isReadonly: drawingObject.isReadonly, font: {
                isBold: drawingObject.font.isBold, isItalic: drawingObject.font.isItalic, isStrikeout: drawingObject.font.isStrikeout,
                isUnderline: drawingObject.font.isUnderline
            }, selectedIndex: drawingObject.selectedIndex, radiobuttonItem: null,
            option: drawingObject.options ? drawingObject.options : [], visibility: drawingObject.visibility,
            maxLength: drawingObject.maxLength, isRequired: drawingObject.isRequired, isPrint: drawingObject.isPrint,
            rotation: drawingObject.rotateAngle, tooltip: drawingObject.tooltip,
            insertSpaces: drawingObject.insertSpaces, customData: drawingObject.customData,
            isUnisonSelected: drawingObject.isUnisonSelected,
            symbology: drawingObject.symbology || _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeSymbology */ .SW.PDF417,
            xDimension: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.xDimension) ? drawingObject.xDimension : 4,
            errorCorrectionLevel: drawingObject.errorCorrectionLevel || _base_types__WEBPACK_IMPORTED_MODULE_8__/* .Pdf417ErrorCorrectionLevel */ .TI.Level5,
            valueFormat: drawingObject.valueFormat || _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeValueFormat */ .Ty.TabDelimited,
            includeFieldNames: drawingObject.includeFieldNames !== false,
            fields: Array.isArray(drawingObject.fields) ? drawingObject.fields : [],
            caption: drawingObject.caption || '',
            compressData: drawingObject.compressData === true,
            customValue: drawingObject.customValue || ''
        };
        if (formFieldType === 'Button' || formFieldType === 'ButtonField') {
            var buttonDrawing = drawingObject;
            formDesignObj.actions = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonDrawing.actions) ? buttonDrawing.actions : formDesignObj.actions;
        }
        if (formDesignObj.formFieldAnnotationType === 'RadioButton') {
            formDesignObj.radiobuttonItem = [];
            formDesignObj.radiobuttonItem.push({
                id: element.id, lineBound: { X: point.x * zoomValue, Y: point.y * zoomValue,
                    Width: element.actualSize.width * zoomValue, Height: element.actualSize.height * zoomValue },
                name: drawingObject.name, zoomValue: zoomValue, pageNumber: drawingObject.pageNumber,
                value: drawingObject.value, formFieldAnnotationType: formFieldType,
                fontFamily: drawingObject.fontFamily, fontSize: drawingObject.fontSize, fontStyle: drawingObject.fontStyle,
                fontColor: this.getRgbCode(drawingObject.color),
                borderColor: this.getRgbCode(drawingObject.borderColor), thickness: drawingObject.thickness,
                backgroundColor: this.getRgbCode(drawingObject.backgroundColor),
                textAlign: drawingObject.alignment, isChecked: drawingObject.isChecked, isSelected: drawingObject.isSelected,
                isReadonly: drawingObject.isReadonly, visibility: drawingObject.visibility,
                maxLength: drawingObject.maxLength, isRequired: drawingObject.isRequired, isPrint: drawingObject.isPrint,
                rotation: 0, tooltip: drawingObject.tooltip, isUnisonSelected: drawingObject.isUnisonSelected,
                customData: drawingObject.customData
            });
        }
        var isItemAdd = this.getRadioButtonItem(formDesignObj, drawingObject);
        if (!isItemAdd) {
            for (var i = 0; i < this.pdfViewerBase.formFieldCollection.length; i++) {
                var formFieldElement = this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)];
                if (formFieldElement['Key'] === formDesignObj.id) {
                    this.pdfViewerBase.formFieldCollection.splice(i, 1);
                    this.pdfViewerBase.formFieldCollection.push({ Key: element.id, FormField: formDesignObj });
                    this.isFormFieldExistingInCollection = true;
                }
            }
            if (!this.isFormFieldExistingInCollection) {
                this.pdfViewerBase.formFieldCollection.push({ Key: element.id, FormField: formDesignObj });
            }
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            this.isFormFieldExistingInCollection = false;
            if (this.pdfViewerBase.formFieldCollection.length > 0) {
                this.pdfViewerBase.enableFormFieldButton(true);
            }
            else {
                this.pdfViewerBase.enableFormFieldButton(false);
            }
        }
    };
    FormDesigner.prototype.getRadioButtonItem = function (radiobutton, formFieldProperty) {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var isItemAdd = false;
        if (data) {
            var formFieldsData = JSON.parse(data);
            for (var i = 0; i < formFieldsData.length; i++) {
                var currentData = formFieldsData[parseInt(i.toString(), 10)];
                var radiobuttonItem = void 0;
                if (radiobutton.formFieldAnnotationType === 'RadioButton') {
                    if (radiobutton.radiobuttonItem && currentData.FormField.radiobuttonItem) {
                        for (var m = 0; m < currentData.FormField.radiobuttonItem.length; m++) {
                            if (currentData.FormField.radiobuttonItem[parseInt(m.toString(), 10)].id === radiobutton.id) {
                                radiobuttonItem = {
                                    lineBound: radiobutton.lineBound, id: radiobutton.id,
                                    name: radiobutton.name, zoomValue: radiobutton.zoomValue, pageNumber: radiobutton.pageNumber,
                                    value: radiobutton.value, formFieldAnnotationType: radiobutton.formFieldAnnotationType,
                                    fontFamily: radiobutton.fontFamily, fontSize: radiobutton.fontSize,
                                    fontStyle: radiobutton.fontStyle, fontColor: this.getRgbCode(formFieldProperty.color),
                                    borderColor: this.getRgbCode(formFieldProperty.borderColor),
                                    thickness: formFieldProperty.thickness,
                                    backgroundColor: this.getRgbCode(formFieldProperty.backgroundColor),
                                    textAlign: radiobutton.textAlign, isChecked: radiobutton.isChecked,
                                    isSelected: radiobutton.isSelected,
                                    isReadonly: radiobutton.isReadonly, visibility: radiobutton.visibility,
                                    maxLength: radiobutton.maxLength, isRequired: radiobutton.isRequired, isPrint: radiobutton.isPrint,
                                    rotation: 0, tooltip: radiobutton.tooltip, isUnisonSelected: radiobutton.isUnisonSelected
                                };
                                currentData.FormField.radiobuttonItem.splice(m, 1);
                                currentData.FormField.radiobuttonItem.push(radiobuttonItem);
                                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)])) {
                                    if (this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.name ===
                                        currentData.FormField.name) {
                                        this.pdfViewerBase.formFieldCollection[i].FormField.radiobuttonItem =
                                            currentData.FormField.radiobuttonItem;
                                        isItemAdd = true;
                                    }
                                }
                                break;
                            }
                            else {
                                if (radiobutton.formFieldAnnotationType === currentData.FormField.formFieldAnnotationType &&
                                    radiobutton.name === currentData.FormField.name) {
                                    radiobuttonItem = {
                                        lineBound: radiobutton.lineBound, id: radiobutton.id,
                                        name: radiobutton.name, zoomValue: radiobutton.zoomValue, pageNumber: radiobutton.pageNumber,
                                        value: radiobutton.value, formFieldAnnotationType: radiobutton.formFieldAnnotationType,
                                        fontFamily: radiobutton.fontFamily, fontSize: radiobutton.fontSize,
                                        fontStyle: radiobutton.fontStyle, fontColor: this.getRgbCode(formFieldProperty.color),
                                        borderColor: this.getRgbCode(formFieldProperty.borderColor),
                                        thickness: formFieldProperty.thickness,
                                        backgroundColor: this.getRgbCode(formFieldProperty.backgroundColor),
                                        textAlign: radiobutton.textAlign, isChecked: radiobutton.isChecked,
                                        isSelected: radiobutton.isSelected,
                                        isReadonly: radiobutton.isReadonly, visibility: radiobutton.visibility,
                                        maxLength: radiobutton.maxLength, isRequired: radiobutton.isRequired,
                                        isPrint: radiobutton.isPrint, rotation: 0, tooltip: radiobutton.tooltip
                                    };
                                    var isContainsRadiobuttonItem = false;
                                    for (var i_1 = 0; i_1 < currentData.FormField.radiobuttonItem.length; i_1++) {
                                        if (currentData.FormField.radiobuttonItem[parseInt(i_1.toString(), 10)].id ===
                                            radiobuttonItem.id) {
                                            currentData.FormField.radiobuttonItem[parseInt(i_1.toString(), 10)] = radiobuttonItem;
                                            isContainsRadiobuttonItem = true;
                                            break;
                                        }
                                    }
                                    if (!isContainsRadiobuttonItem) {
                                        currentData.FormField.radiobuttonItem.push(radiobuttonItem);
                                    }
                                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)])) {
                                        this.pdfViewerBase.formFieldCollection[i].FormField.radiobuttonItem =
                                            currentData.FormField.radiobuttonItem;
                                        isItemAdd = true;
                                        for (var l = 0; l < this.pdfViewerBase.formFieldCollection.length; l++) {
                                            var formFieldElement = this.pdfViewerBase.formFieldCollection[parseInt(l.toString(), 10)];
                                            if (formFieldElement['Key'] === radiobuttonItem.id) {
                                                this.pdfViewerBase.formFieldCollection.splice(l, 1);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if (isItemAdd) {
                this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            }
        }
        return isItemAdd;
    };
    FormDesigner.prototype.getRgbCode = function (colorString) {
        // eslint-disable-next-line
        if (!colorString.match(/#([a-z0-9]+)/gi) && !colorString.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/)) {
            var colorCode = this.nameToHash(colorString);
            if (colorCode !== '') {
                colorString = colorCode;
            }
        }
        var stringArray = colorString.split(',');
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stringArray[1])) {
            colorString = this.getValue(colorString, 'rgba');
            stringArray = colorString.split(',');
        }
        var r = parseInt(stringArray[0].split('(')[1], 10);
        var g = parseInt(stringArray[1], 10);
        var b = parseInt(stringArray[2], 10);
        var a = parseFloat(stringArray[3]) * 100;
        if (isNaN(a)) {
            a = 0;
        }
        return { r: r, g: g, b: b, a: a };
    };
    /**
     * @param {string} colour -It describes about the color
     * @private
     * @returns {string} - string
     */
    FormDesigner.prototype.nameToHash = function (colour) {
        var colours = {
            'aliceblue': '#f0f8ff', 'antiquewhite': '#faebd7', 'aqua': '#00ffff', 'aquamarine': '#7fffd4', 'azure': '#f0ffff',
            'beige': '#f5f5dc', 'bisque': '#ffe4c4', 'black': '#000000', 'blanchedalmond': '#ffebcd', 'blue': '#0000ff',
            'blueviolet': '#8a2be2', 'brown': '#a52a2a', 'burlywood': '#deb887', 'yellow': '#ffff00', 'yellowgreen': '#9acd32',
            'cadetblue': '#5f9ea0', 'chartreuse': '#7fff00', 'chocolate': '#d2691e', 'coral': '#ff7f50',
            'cornflowerblue': '#6495ed', 'cornsilk': '#fff8dc', 'crimson': '#dc143c',
            'cyan': '#00ffff', 'darkblue': '#00008b', 'darkcyan': '#008b8b', 'darkgoldenrod': '#b8860b', 'darkgray': '#a9a9a9',
            'darkred': '#8b0000', 'darksalmon': '#e9967a', 'darkgreen': '#006400', 'darkkhaki': '#bdb76b',
            'darkmagenta': '#8b008b', 'darkolivegreen': '#556b2f', 'darkorange': '#ff8c00', 'darkorchid': '#9932cc',
            'darkseagreen': '#8fbc8f', 'darkslateblue': '#483d8b', 'darkslategray': '#2f4f4f', 'darkturquoise': '#00ced1',
            'darkviolet': '#9400d3', 'deeppink': '#ff1493', 'deepskyblue': '#00bfff', 'dimgray': '#696969',
            'dodgerblue': '#1e90ff', 'firebrick': '#b22222', 'floralwhite': '#fffaf0',
            'forestgreen': '#228b22', 'fuchsia': '#ff00ff', 'gainsboro': '#dcdcdc', 'ghostwhite': '#f8f8ff',
            'gold': '#ffd700', 'goldenrod': '#daa520', 'gray': '#808080', 'green': '#008000',
            'greenyellow': '#adff2f', 'honeydew': '#f0fff0', 'hotpink': '#ff69b4', 'indianred ': '#cd5c5c',
            'mediumorchid': '#ba55d3', 'mediumpurple': '#9370d8', 'indigo': '#4b0082', 'ivory': '#fffff0',
            'navy': '#000080', 'oldlace': '#fdf5e6', 'olive': '#808000', 'khaki': '#f0e68c',
            'lavender': '#e6e6fa', 'lavenderblush': '#fff0f5', 'lawngreen': '#7cfc00', 'lemonchiffon': '#fffacd',
            'lightblue': '#add8e6', 'lightcoral': '#f08080', 'lightcyan': '#e0ffff',
            'lightgoldenrodyellow': '#fafad2', 'lightgrey': '#d3d3d3', 'lightgreen': '#90ee90',
            'lightpink': '#ffb6c1', 'lightsalmon': '#ffa07a', 'lightseagreen': '#20b2aa',
            'lightskyblue': '#87cefa', 'lightslategray': '#778899', 'lightsteelblue': '#b0c4de',
            'lightyellow': '#ffffe0', 'lime': '#00ff00', 'limegreen': '#32cd32', 'linen': '#faf0e6',
            'magenta': '#ff00ff', 'maroon': '#800000', 'mediumaquamarine': '#66cdaa', 'mediumblue': '#0000cd',
            'mediumseagreen': '#3cb371', 'mediumslateblue': '#7b68ee', 'mediumspringgreen': '#00fa9a',
            'mediumturquoise': '#48d1cc', 'mediumvioletred': '#c71585', 'midnightblue': '#191970',
            'mintcream': '#f5fffa', 'mistyrose': '#ffe4e1', 'moccasin': '#ffe4b5', 'navajowhite': '#ffdead',
            'rebeccapurple': '#663399', 'red': '#ff0000', 'rosybrown': '#bc8f8f', 'royalblue': '#4169e1',
            'olivedrab': '#6b8e23', 'orange': '#ffa500', 'orangered': '#ff4500', 'orchid': '#da70d6',
            'palegoldenrod': '#eee8aa', 'palegreen': '#98fb98', 'paleturquoise': '#afeeee',
            'palevioletred': '#d87093', 'papayawhip': '#ffefd5', 'peachpuff': '#ffdab9', 'peru': '#cd853f',
            'wheat': '#f5deb3', 'white': '#ffffff', 'whitesmoke': '#f5f5f5', 'pink': '#ffc0cb', 'plum': '#dda0dd',
            'steelblue': '#4682b4', 'violet': '#ee82ee', 'powderblue': '#b0e0e6', 'purple': '#800080',
            'saddlebrown': '#8b4513', 'salmon': '#fa8072', 'sandybrown': '#f4a460', 'seagreen': '#2e8b57',
            'seashell': '#fff5ee', 'sienna': '#a0522d', 'silver': '#c0c0c0', 'skyblue': '#87ceeb',
            'slateblue': '#6a5acd', 'slategray': '#708090', 'snow': '#fffafa', 'springgreen': '#00ff7f',
            'tan': '#d2b48c', 'teal': '#008080', 'thistle': '#d8bfd8', 'tomato': '#ff6347', 'turquoise': '#40e0d0'
        };
        if (typeof colours[colour.toLowerCase()] !== 'undefined') {
            return colours[colour.toLowerCase()];
        }
        return '';
    };
    /**
     * @param {string} value - It describes about the value
     * @param {string} type - It describes about the type
     * @private
     * @returns {string} - string
     */
    FormDesigner.prototype.getValue = function (value, type) {
        type = !type ? 'hex' : type.toLowerCase();
        if (value[0] === 'r') {
            var cValue = this.convertRgbToNumberArray(value);
            if (type === 'hex' || type === 'hexa') {
                var hex = this.rgbToHex(cValue);
                return type === 'hex' ? hex.slice(0, 7) : hex;
            }
            else {
                if (type === 'hsv') {
                    // eslint-disable-next-line
                    return this.convertToHsvString(this.rgbToHsv.apply(this, cValue.slice(0, 3)));
                }
                else {
                    if (type === 'hsva') {
                        // eslint-disable-next-line
                        return this.convertToHsvString(this.rgbToHsv.apply(this, cValue));
                    }
                    else {
                        return 'null';
                    }
                }
            }
        }
        else {
            if (value[0] === 'h') {
                // eslint-disable-next-line
                var cValue = this.hsvToRgb.apply(this, this.convertRgbToNumberArray(value));
                if (type === 'rgba') {
                    return this.convertToRgbString(cValue);
                }
                else {
                    if (type === 'hex' || type === 'hexa') {
                        var hex = this.rgbToHex(cValue);
                        return type === 'hex' ? hex.slice(0, 7) : hex;
                    }
                    else {
                        if (type === 'rgb') {
                            return this.convertToRgbString(cValue.slice(0, 3));
                        }
                        else {
                            return 'null';
                        }
                    }
                }
            }
            else {
                value = this.roundValue(value);
                var rgb = this.hexToRgb(value);
                if (type === 'rgb' || type === 'hsv') {
                    rgb = rgb.slice(0, 3);
                }
                if (type === 'rgba' || type === 'rgb') {
                    return this.convertToRgbString(rgb);
                }
                else {
                    if (type === 'hsva' || type === 'hsv') {
                        // eslint-disable-next-line
                        return this.convertToHsvString(this.rgbToHsv.apply(this, rgb));
                    }
                    else {
                        if (type === 'hex') {
                            return value.slice(0, 7);
                        }
                        else {
                            if (type === 'a') {
                                return rgb[3].toString();
                            }
                            else {
                                return 'null';
                            }
                        }
                    }
                }
            }
        }
    };
    FormDesigner.prototype.convertRgbToNumberArray = function (value) {
        return (value.slice(value.indexOf('(') + 1, value.indexOf(')'))).split(',').map(function (n, i) {
            return (i !== 3) ? parseInt(n, 10) : parseFloat(n);
        });
    };
    FormDesigner.prototype.convertToRgbString = function (rgb) {
        return rgb.length ? rgb.length === 4 ? 'rgba(' + rgb.join() + ')' : 'rgb(' + rgb.join() + ')' : '';
    };
    FormDesigner.prototype.convertToHsvString = function (hsv) {
        return hsv.length === 4 ? 'hsva(' + hsv.join() + ')' : 'hsv(' + hsv.join() + ')';
    };
    FormDesigner.prototype.roundValue = function (value) {
        if (!value) {
            return '';
        }
        if (value[0] !== '#') {
            value = '#' + value;
        }
        var len = value.length;
        if (len === 4) {
            value += 'f';
            len = 5;
        }
        if (len === 5) {
            var tempValue = '';
            for (var i = 1, len_1 = value.length; i < len_1; i++) {
                tempValue += (value.charAt(i) + value.charAt(i));
            }
            value = '#' + tempValue;
            len = 9;
        }
        if (len === 7) {
            value += 'ff';
        }
        return value;
    };
    FormDesigner.prototype.hexToRgb = function (hex) {
        if (!hex) {
            return [];
        }
        hex = hex.trim();
        if (hex.length !== 9) {
            hex = this.roundValue(hex);
        }
        var opacity = Number((parseInt(hex.slice(-2), 16) / 255).toFixed(2));
        hex = hex.slice(1, 7);
        var bigInt = parseInt(hex, 16);
        var h = [];
        h.push((bigInt >> 16) & 255);
        h.push((bigInt >> 8) & 255);
        h.push(bigInt & 255);
        h.push(opacity);
        return h;
    };
    FormDesigner.prototype.rgbToHsv = function (r, g, b, opacity) {
        r /= 255;
        g /= 255;
        b /= 255;
        var max = Math.max(r, g, b);
        var min = Math.min(r, g, b);
        var h;
        var v = max;
        var d = max - min;
        var s = max === 0 ? 0 : d / max;
        if (max === min) {
            h = 0;
        }
        else {
            switch (max) {
                case r:
                    h = (g - b) / d + (g < b ? 6 : 0);
                    break;
                case g:
                    h = (b - r) / d + 2;
                    break;
                case b:
                    h = (r - g) / d + 4;
                    break;
            }
            h /= 6;
        }
        var hsv = [Math.round(h * 360), Math.round(s * 1000) / 10, Math.round(v * 1000) / 10];
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(opacity)) {
            hsv.push(opacity);
        }
        return hsv;
    };
    FormDesigner.prototype.hsvToRgb = function (h, s, v, opacity) {
        var r;
        var g;
        var b;
        s /= 100;
        v /= 100;
        if (s === 0) {
            r = g = b = v;
            return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255), opacity];
        }
        h /= 60;
        var i = Math.floor(h);
        var f = h - i;
        var p = v * (1 - s);
        var q = v * (1 - s * f);
        var t = v * (1 - s * (1 - f));
        switch (i) {
            case 0:
                r = v;
                g = t;
                b = p;
                break;
            case 1:
                r = q;
                g = v;
                b = p;
                break;
            case 2:
                r = p;
                g = v;
                b = t;
                break;
            case 3:
                r = p;
                g = q;
                b = v;
                break;
            case 4:
                r = t;
                g = p;
                b = v;
                break;
            default:
                r = v;
                g = p;
                b = q;
        }
        var rgb = [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(opacity)) {
            rgb.push(opacity);
        }
        return rgb;
    };
    FormDesigner.prototype.rgbToHex = function (rgb) {
        return rgb.length ? ('#' + this.hex(rgb[0]) + this.hex(rgb[1]) + this.hex(rgb[2]) +
            (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(rgb[3]) ? (rgb[3] !== 0 ? (Math.round(rgb[3] * 255) + 0x10000).toString(16).slice(-2) : '00') : '')) : '';
    };
    /**
     * @param {number} pageNumber - It describes about the page number
     * @param {HTMLElement} canvas - It describes about the html element
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateCanvas = function (pageNumber, canvas) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(canvas)) {
            canvas = this.pdfViewerBase.getAnnotationCanvas('_annotationCanvas_', pageNumber);
            var zoom = this.pdfViewerBase.getZoomFactor();
            var ratio = this.pdfViewerBase.getZoomRatio(zoom);
            if (canvas) {
                var width = this.pdfViewerBase.pageSize[parseInt(pageNumber.toString(), 10)].width;
                var height = this.pdfViewerBase.pageSize[parseInt(pageNumber.toString(), 10)].height;
                canvas.width = width * ratio;
                canvas.height = height * ratio;
                canvas.style.width = width * zoom + 'px';
                canvas.style.height = height * zoom + 'px';
            }
        }
        this.pdfViewer.drawing.refreshCanvasDiagramLayer(canvas, pageNumber);
    };
    /**
     * @param {number} pageIndex - It describes about the page index
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.rerenderFormFields = function (pageIndex) {
        var _this = this;
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var signatureValueRender = false;
        if (data) {
            var formFieldsData = JSON.parse(data);
            if (formFieldsData[0] === '[') {
                formFieldsData = JSON.parse(formFieldsData);
            }
            var textLayer = document.getElementById(this.pdfViewer.element.id + '_textLayer_' + pageIndex);
            var canvasElement = document.getElementById(this.pdfViewer.element.id + '_pageCanvas_' + pageIndex);
            if (formFieldsData !== null && canvasElement !== null && textLayer !== null) {
                var _loop_1 = function (i) {
                    var currentData = formFieldsData[parseInt(i.toString(), 10)].FormField;
                    var isRadioButtonItem = void 0;
                    if (currentData) {
                        isRadioButtonItem = this_1.isRadioButton(currentData, pageIndex);
                    }
                    if (currentData.pageNumber === pageIndex + 1 || isRadioButtonItem) {
                        var domElementId = document.getElementById('form_field_' + currentData.id + '_html_element');
                        if (!domElementId) {
                            var signatureField = this_1.pdfViewer.nameTable[formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0]];
                            var element_1 = signatureField.wrapper.children[0];
                            var currentVisibility = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureField.visibility) ? signatureField.visibility : 'visible';
                            if (element_1) {
                                if (currentData.formFieldAnnotationType === 'RadioButton') {
                                    for (var j = 0; j < currentData.radiobuttonItem.length; j++) {
                                        signatureField = this_1.pdfViewer.nameTable[currentData.radiobuttonItem[parseInt(j.toString(), 10)].id.split('_')[0]];
                                        element_1 = signatureField.wrapper.children[0];
                                        currentData.radiobuttonItem[parseInt(j.toString(), 10)] =
                                            this_1.renderFormFieldsInZooming(element_1, currentData.radiobuttonItem[parseInt(j.toString(), 10)], signatureField, zoomValue);
                                        this_1.pdfViewerBase.formFieldCollection[i].FormField.
                                            radiobuttonItem[j].lineBound =
                                            currentData.radiobuttonItem[parseInt(j.toString(), 10)].lineBound;
                                        this_1.pdfViewerBase.formFieldCollection[i].FormField.
                                            radiobuttonItem[j].zoomValue = zoomValue;
                                    }
                                }
                                else {
                                    var filteredField = this_1.pdfViewerBase.formFieldCollection.filter(function (field) {
                                        return field.FormField.id === currentData.id;
                                    });
                                    if (currentData && currentData.value === '') {
                                        currentData.value = filteredField[0] ? filteredField[0].FormField.value : '';
                                        currentData.signatureType = filteredField[0] ? filteredField[0].FormField.signatureType : '';
                                    }
                                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentData)) {
                                        currentData.visibility = currentVisibility;
                                        filteredField[0].FormField.visibility = currentVisibility;
                                    }
                                    var zoomCurrentData = this_1.renderFormFieldsInZooming(element_1, currentData, signatureField, zoomValue);
                                    if (currentData.formFieldAnnotationType === 'SignatureField' || currentData.formFieldAnnotationType === 'InitialField') {
                                        // eslint-disable-next-line
                                        var proxy_1 = this_1;
                                        formFieldsData.filter(function (item) {
                                            if (item.FormField.name === currentData.name && item.FormField.id !== currentData.id && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(proxy_1.pdfViewer.nameTable[item.FormField.id]) && proxy_1.pdfViewer.nameTable[item.FormField.id].value !== '') {
                                                currentData.value = proxy_1.pdfViewer.nameTable[item.FormField.id].
                                                    value;
                                                currentData.signatureType = item.FormField.signatureType === 'Text' ? 'Type' : item.FormField.signatureType;
                                                if (currentData.value !== '') {
                                                    currentData.signatureBound = item.FormField.signatureBound;
                                                }
                                            }
                                        });
                                        if (((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(proxy_1.pdfViewer.nameTable[currentData.id])
                                            || proxy_1.pdfViewer.nameTable[currentData.id].value === '') && currentData.value !== '') {
                                            if (this_1.pdfViewerBase.signatureModule) {
                                                this_1.pdfViewerBase.signatureModule.drawSignature(currentData.signatureType, currentData.value, currentData);
                                            }
                                            signatureValueRender = true;
                                        }
                                    }
                                    currentData.lineBound = zoomCurrentData.lineBound;
                                    if (currentData.signatureBound) {
                                        currentData.signatureBound = zoomCurrentData.signatureBound;
                                        this_1.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.signatureBound = currentData.signatureBound;
                                        if ((currentData.formFieldAnnotationType === 'SignatureField' || currentData.formFieldAnnotationType === 'InitialField') && currentData.signatureType === 'Image' && signatureValueRender) {
                                            setTimeout(function () {
                                                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(_this.pdfViewer.nameTable[element_1.id.split('_')[0] + '_content'])) {
                                                    _this.pdfViewer.nameTable[element_1.id.split('_')[0] + '_content'].signatureBound = currentData.signatureBound;
                                                }
                                            }, 10);
                                        }
                                        else {
                                            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this_1.pdfViewer.nameTable[element_1.id.split('_')[0] + '_content'])) {
                                                this_1.pdfViewer.nameTable[element_1.id.split('_')[0] + '_content'].signatureBound = currentData.signatureBound;
                                            }
                                        }
                                    }
                                    this_1.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.lineBound =
                                        currentData.lineBound;
                                    this_1.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.zoomValue = zoomValue;
                                }
                            }
                        }
                    }
                    if (this_1.pdfViewerBase.isFocusField && this_1.pdfViewerBase.focusField) {
                        var currentField = document.getElementById(this_1.pdfViewerBase.focusField.id);
                        if (currentField) {
                            if ((this_1.pdfViewerBase.focusField.type === 'SignatureField' || this_1.pdfViewerBase.focusField.type === 'InitialField') && this_1.pdfViewer.formDesignerModule) {
                                currentField.parentElement.focus();
                            }
                            else {
                                currentField.focus();
                            }
                            this_1.pdfViewerBase.isFocusField = false;
                            this_1.pdfViewerBase.focusField = null;
                        }
                    }
                };
                var this_1 = this;
                for (var i = 0; i < formFieldsData.length; i++) {
                    _loop_1(i);
                }
                this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            }
        }
    };
    FormDesigner.prototype.isRadioButton = function (currentData, currentPageIndex) {
        if (currentData && currentData.formFieldAnnotationType === 'RadioButton' &&
            Array.isArray(currentData.radiobuttonItem) &&
            currentData.radiobuttonItem.length > 0) {
            for (var i = 0; i < currentData.radiobuttonItem.length; i++) {
                if (currentData.radiobuttonItem[parseInt(i.toString(), 10)].pageNumber === currentPageIndex + 1) {
                    return true;
                }
            }
            return false;
        }
        else {
            return false;
        }
    };
    FormDesigner.prototype.renderFormFieldsInZooming = function (element, currentData, signatureField, zoomValue) {
        if (element) {
            this.isRerender = true;
            var parentHtmlElementAttribute = {
                'id': 'form_field_' + element.id + '_html_element',
                'class': 'foreign-object'
            };
            var parentHtmlElement = this.createHtmlElement('div', parentHtmlElementAttribute);
            var HtmlElementAttribute = {
                'id': element.id + '_html_element',
                'class': 'foreign-object'
            };
            var htmlElement = this.createHtmlElement('div', HtmlElementAttribute);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentData)) {
                signatureField.visibility = currentData.visibility;
            }
            if (currentData.formFieldAnnotationType === 'SignatureField' || currentData.formFieldAnnotationType === 'InitialField') {
                this.disableSignatureClickEvent = true;
                signatureField.value = currentData.value;
                signatureField.signatureType = currentData.signatureType;
                signatureField.signatureBound = currentData.signatureBound;
                element.template = htmlElement.appendChild(this.createSignatureDialog(this.pdfViewer, signatureField));
                this.disableSignatureClickEvent = false;
            }
            else if (currentData.formFieldAnnotationType === 'DropdownList') {
                element.template = htmlElement.appendChild(this.createDropDownList(element, signatureField));
            }
            else if (currentData.formFieldAnnotationType === 'ListBox') {
                element.template = htmlElement.appendChild(this.createListBox(element, signatureField));
            }
            else {
                element.template = htmlElement.appendChild(this.createInputElement(currentData.formFieldAnnotationType, signatureField));
            }
            var divElement = document.createElement('div');
            divElement.id = signatureField.id + '_designer_name';
            if (zoomValue > 0.5) {
                divElement.style.fontSize = this.defaultFontSize + 'px';
            }
            else {
                divElement.style.fontSize = '6px';
            }
            divElement.className = 'e-pv-show-designer-name';
            if (this.pdfViewer.designerMode) {
                divElement.innerHTML = signatureField.name;
                divElement.style.position = 'absolute';
            }
            else {
                divElement.innerHTML = '';
                divElement.style.position = 'initial';
            }
            htmlElement.appendChild(divElement);
            parentHtmlElement.appendChild(htmlElement);
            var textLayer = document.getElementById(this.pdfViewer.element.id + '_textLayer_' + (currentData.pageNumber - 1));
            if (textLayer) {
                textLayer.appendChild(parentHtmlElement);
            }
            if (signatureField.formFieldAnnotationType === 'RadioButton') {
                if (document.getElementsByClassName('e-pv-radiobtn-span').length > 0) {
                    // this.renderRadioButtonSpan(spanElement, bounds, zoomValue);
                }
            }
            var point = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(signatureField.wrapper.children[0]).topLeft;
            if (currentData.formFieldAnnotationType === 'Checkbox' && (_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.Browser.isDevice)) {
                //ReCreate outer div while zoom options
                var outerDivHeight = element.actualSize.height + this.increasedSize;
                var outerDivWidth = element.actualSize.width + this.increasedSize;
                var outerDivAttribute = {
                    'id': element.id + '_outer_div',
                    'className': 'e-pv-checkbox-outer-div'
                };
                var outerDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', outerDivAttribute);
                outerDiv.style.cssText = "height: " + outerDivHeight * zoomValue + "px;width: " + outerDivWidth * zoomValue + "px;\n                left: " + point.x * zoomValue + "px;top: " + point.y * zoomValue + "px;position: absolute;opacity: 1;";
                outerDiv.appendChild(parentHtmlElement);
                outerDiv.addEventListener('click', this.setCheckBoxState.bind(this));
                textLayer.appendChild(outerDiv);
                htmlElement.style.cssText = "height: " + element.actualSize.height * zoomValue + "px;\n                width: " + element.actualSize.width * zoomValue + "px;left: " + point.x * zoomValue + "px;top: " + point.y * zoomValue + "px;\n                transform: rotate(" + (element.rotateAngle + element.parentTransform) + "deg);\n                pointer-events: " + (this.pdfViewer.designerMode ? 'none' : 'all') + ";visibility: " + (element.visible ? 'visible' : 'hidden') + ";\n                opacity: " + element.style.opacity + ";";
            }
            else {
                htmlElement.style.cssText = "height: " + element.actualSize.height * zoomValue + "px;\n                width: " + element.actualSize.width * zoomValue + "px;left: " + point.x * zoomValue + "px;top: " + point.y * zoomValue + "px;\n                position: absolute;transform: rotate(" + (element.rotateAngle + element.parentTransform) + "deg);\n                pointer-events: " + (this.pdfViewer.designerMode ? 'none' : 'all') + ";visibility: " + (element.visible ? 'visible' : 'hidden') + ";\n                opacity: " + element.style.opacity + ";";
            }
            currentData.lineBound = { X: point.x * zoomValue, Y: point.y * zoomValue, Width: element.actualSize.width *
                    zoomValue, Height: element.actualSize.height * zoomValue };
            if (currentData.signatureBound && signatureField.wrapper.children[1]) {
                var signPoint = signatureField.wrapper.children[1].bounds;
                currentData.signatureBound.x = signPoint.x * zoomValue;
                currentData.signatureBound.y = signPoint.y * zoomValue;
                currentData.signatureBound.width = signPoint.width * zoomValue;
                currentData.signatureBound.height = signPoint.height * zoomValue;
            }
        }
        this.isRerender = false;
        return currentData;
    };
    /* This method was commented for this task ID EJ2-61222, A method renderRadioButtonSpan was
        implemented and the values which was already taken from getCheckBoxRadioButtonBounds,
        are again calculated based on zoomValues and the size of the radio button was changed.
        This makes the radio button big in size. Refer previous task IDs EJ2-50668 and EJ2-57850 Where these lines were added. */
    /* private renderRadioButtonSpan(spanElement: HTMLCollectionOf<Element>, bounds: any, zoomValue: number): void {
        for (let i: number = 0; i < spanElement.length; i++) {
            (spanElement as any)[i].style.width = Math.floor(bounds.width - 10) + "px";
            (spanElement as any)[i].style.height = Math.floor(bounds.height - 10) + "px";
            if (bounds.width <= 14 && parseInt((spanElement as any)[i].style.width, 10) >= 2) {
                if (parseInt((spanElement as any)[i].style.width, 10) <= 5) {
                    if (bounds.width > 10) {
                        (spanElement as any)[i].style.width = Math.floor(bounds.width / (1 + zoomValue)) + "px";
                        (spanElement as any)[i].style.height = Math.floor(bounds.height / (1 + zoomValue)) + "px";
                        (spanElement as any)[i].style.margin = Math.round(bounds.width / 4) + "px";
                    }
                    else if (bounds.width < 10 && bounds.width > 5) {
                        (spanElement as any)[i].style.width = (bounds.width / 1.85) + "px";
                        (spanElement as any)[i].style.height = (bounds.height / 1.85) + "px";
                    }
                    else if (bounds.width <= 5) {
                        (spanElement as any)[i].style.width = (bounds.width / 1.85) + "px";
                        (spanElement as any)[i].style.height = (bounds.height / 1.85) + "px";
                        (spanElement as any)[i].style.margin = (bounds.width / 3.5) + "px";
                    }
                }
            }
            if (parseInt((spanElement as any)[i].style.width, 10) <= 1 || parseInt((spanElement as any)[i].style.height, 10) <= 1) {
                if ((bounds.width * zoomValue) >= 2) {
                    (spanElement as any)[i].style.width = Math.round(bounds.width / 1.65) + "px";
                    (spanElement as any)[i].style.height = Math.round(bounds.height / 1.65) + "px";
                    (spanElement as any)[i].style.margin = bounds.width / 3.8 + "px";;
                } else {
                    (spanElement as any)[i].style.width = "1px";
                    (spanElement as any)[i].style.height = "1px";
                    (spanElement as any)[i].style.margin = "1px";
                }
            }
            if (bounds.width > 14) {
                (spanElement as any)[i].style.width = (bounds.width / 2) + "px";
                (spanElement[i] as any).style.height = (bounds.height / 2) + "px";
            }
            if (zoomValue <= 1 && zoomValue > 0.70) {
                (spanElement as any)[i].style.width = (bounds.width / 1.85) + "px";
                (spanElement[i] as any).style.height = (bounds.height / 1.85) + "px";
            }

        }
    }
    */
    /**
     * @param {DrawingElement} obj - It describes about the object
     * @param {string} formFieldAnnotationType - It describes about the form field annotation type
     * @private
     * @returns {{ width: number, height: number }} - { width: number, height: number }
     */
    FormDesigner.prototype.updateFormFieldInitialSize = function (obj, formFieldAnnotationType) {
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        switch (formFieldAnnotationType) {
            case 'Textbox':
                obj.width = 200 * zoomValue;
                obj.height = 24 * zoomValue;
                break;
            case 'PasswordField':
                obj.width = 200 * zoomValue;
                obj.height = 24 * zoomValue;
                break;
            case 'SignatureField':
            case 'InitialField':
                obj.width = 200 * zoomValue;
                obj.height = 63 * zoomValue;
                break;
            case 'Checkbox':
                obj.width = 20 * zoomValue;
                obj.height = 20 * zoomValue;
                break;
            case 'RadioButton':
                obj.width = 20 * zoomValue;
                obj.height = 20 * zoomValue;
                break;
            case 'DropdownList':
                obj.width = 200 * zoomValue;
                obj.height = 24 * zoomValue;
                break;
            case 'ListBox':
                obj.width = 198 * zoomValue;
                obj.height = 66 * zoomValue;
                break;
            case 'Button':
                // Product lock DEFAULT-100x40: place/ghost size when bounds not rubber-banded.
                obj.width = 100 * zoomValue;
                obj.height = 40 * zoomValue;
                break;
            case 'BarcodeField':
                obj.width = 200 * zoomValue;
                obj.height = 80 * zoomValue;
                break;
        }
        return { width: obj.width, height: obj.height };
    };
    /**
     * @param {PdfAnnotationBaseModel} actualObject - It describes about the actual object
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateHTMLElement = function (actualObject) {
        var element = actualObject.wrapper.children[0];
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        if (element) {
            var htmlElement = document.getElementById(element.id + '_html_element');
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(htmlElement)) {
                var point = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(actualObject.wrapper.children[0]).topLeft;
                htmlElement.style.cssText = "height: " + element.actualSize.height * zoomValue + "px;\n                width: " + element.actualSize.width * zoomValue + "px;left: " + point.x * zoomValue + "px;top: " + point.y * zoomValue + "px;\n                position: absolute;transform: rotate(" + (element.rotateAngle + element.parentTransform) + "deg);\n                pointer-events: " + (this.pdfViewer.designerMode ? 'none' : 'all') + ";visibility: " + (element.visible ? 'visible' : 'hidden') + ";\n                opacity: " + element.style.opacity + ";";
                var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
                if (actualObject.formFieldAnnotationType === 'RadioButton') {
                    var labelContainer = htmlElement.firstElementChild.firstElementChild;
                    var spanElement = htmlElement.firstElementChild.firstElementChild.lastElementChild;
                    htmlElement.firstElementChild.style.display = 'flex';
                    htmlElement.firstElementChild.style.justifyContent = 'center';
                    htmlElement.firstElementChild.style.alignItems = 'center';
                    var minDimension = Math.min(element.actualSize.width * zoomValue, element.actualSize.height * zoomValue);
                    labelContainer.style.width = labelContainer.style.height = minDimension + 'px';
                    spanElement.style.width = spanElement.style.height = (minDimension / 2) + 'px';
                    if (zoomValue < 1 && parseInt(labelContainer.style.width, 10) <= 20 && parseInt(labelContainer.style.height, 10) <= 20) {
                        spanElement.style.margin = Math.round(parseInt(labelContainer.style.width, 10) / 3.5) + 'px';
                    }
                    else {
                        spanElement.style.margin = Math.round(parseInt(labelContainer.style.width, 10) / 4) + 'px';
                    }
                }
                if (actualObject.formFieldAnnotationType === 'Checkbox') {
                    var labelContainer = htmlElement.firstElementChild.firstElementChild;
                    if (element.actualSize.width > element.actualSize.height) {
                        htmlElement.firstElementChild.style.display = 'inherit';
                        labelContainer.style.width = labelContainer.style.height = '100%';
                    }
                    else {
                        htmlElement.firstElementChild.style.display = 'flex';
                        labelContainer.style.width = labelContainer.style.height = '100%';
                    }
                }
                if (actualObject.formFieldAnnotationType === 'BarcodeField') {
                    var barcodeField = actualObject;
                    if (barcodeField.bounds && element.actualSize) {
                        barcodeField.bounds.width = element.actualSize.width;
                        barcodeField.bounds.height = element.actualSize.height;
                    }
                    var glyphHost = htmlElement.firstElementChild;
                    if (glyphHost && glyphHost.hasAttribute('data-barcode-symbology')) {
                        this.refreshBarcodeGlyph(barcodeField, glyphHost);
                    }
                    else {
                        this.refreshBarcodeGlyph(barcodeField);
                    }
                }
                if (actualObject.formFieldAnnotationType === 'SignatureField' || actualObject.formFieldAnnotationType === 'InitialField') {
                    var signatureDiv = htmlElement.firstElementChild.firstElementChild;
                    var indicatorSpan = signatureDiv.nextElementSibling;
                    var bounds = this.getBounds(indicatorSpan);
                    var options = {
                        height: element.actualSize.height,
                        width: element.actualSize.width,
                        signatureIndicatorSettings: {
                            text: indicatorSpan.textContent,
                            width: bounds.width,
                            height: bounds.height
                        },
                        initialIndicatorSettings: {
                            text: indicatorSpan.textContent,
                            width: bounds.width,
                            height: bounds.height
                        }
                    };
                    this.updateSignatureandInitialIndicator(actualObject, options, signatureDiv);
                }
                var formFieldsData = JSON.parse(data);
                for (var i = 0; i < formFieldsData.length; i++) {
                    if (formFieldsData[parseInt(i.toString(), 10)].FormField.formFieldAnnotationType === 'RadioButton') {
                        for (var j = 0; j < formFieldsData[parseInt(i.toString(), 10)].FormField.radiobuttonItem.length; j++) {
                            if (element.id === formFieldsData[parseInt(i.toString(), 10)].FormField.radiobuttonItem[parseInt(j.toString(), 10)].id) {
                                this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.radiobuttonItem[parseInt(j.toString(), 10)].lineBound =
                                    { X: point.x * zoomValue, Y: point.y * zoomValue, Width: element.actualSize.width *
                                            zoomValue, Height: element.actualSize.height * zoomValue };
                                this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.radiobuttonItem[parseInt(j.toString(), 10)].zoomValue = zoomValue;
                                break;
                            }
                        }
                    }
                    else {
                        if (formFieldsData[parseInt(i.toString(), 10)].Key === element.id) {
                            formFieldsData[parseInt(i.toString(), 10)].FormField.lineBound =
                                { X: point.x * zoomValue, Y: point.y * zoomValue, Width: element.actualSize.width *
                                        zoomValue, Height: element.actualSize.height * zoomValue };
                            if (formFieldsData[parseInt(i.toString(), 10)].FormField.signatureBound) {
                                var x = (point.x * zoomValue) + (element.actualSize.width * zoomValue) / 2;
                                x = x - formFieldsData[parseInt(i.toString(), 10)].FormField.signatureBound.width / 2;
                                var y = (point.y * zoomValue) + (element.actualSize.height * zoomValue) / 2;
                                y = y - formFieldsData[parseInt(i.toString(), 10)].FormField.signatureBound.height / 2;
                                formFieldsData[parseInt(i.toString(), 10)].FormField.signatureBound.x = x;
                                formFieldsData[parseInt(i.toString(), 10)].FormField.signatureBound.y = y;
                                this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.signatureBound =
                                    formFieldsData[parseInt(i.toString(), 10)].FormField.signatureBound;
                                this.pdfViewer.nameTable[element.id.split('_')[0] + '_content'].signatureBound = formFieldsData[parseInt(i.toString(), 10)].FormField.signatureBound;
                            }
                            this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.lineBound =
                                formFieldsData[parseInt(i.toString(), 10)].FormField.lineBound;
                        }
                    }
                }
                this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            }
            // DateTime only: field resize updates the diagram wrapper, not the picker glyph.
            // Reuse the zoom scaler so the icon tracks the live height the same way zoom does.
            if (actualObject.isDateField) {
                var dateTimeComposite = htmlElement.querySelector('.e-pv-datetime-composite');
                if (dateTimeComposite) {
                    var fieldHeightPx = element.actualSize.height * zoomValue;
                    this.pdfViewerBase.scaleDateTimePickerIcon(dateTimeComposite, fieldHeightPx);
                }
            }
        }
    };
    FormDesigner.prototype.getCheckboxRadioButtonBounds = function (drawingObject, bounds, isPrint) {
        var zoomValue = isPrint ? this.defaultZoomValue : this.pdfViewerBase.getZoomFactor();
        var width = 0;
        var height = 0;
        var display = '';
        if (bounds) {
            if (bounds.width > bounds.height) {
                width = height = bounds.height * zoomValue;
                display = 'inherit';
            }
            else {
                width = height = bounds.width * zoomValue;
                display = 'flex';
            }
        }
        else if (drawingObject) {
            if (drawingObject.bounds.width > drawingObject.bounds.height) {
                width = height = drawingObject.bounds.height * zoomValue;
                display = 'inherit';
            }
            else {
                width = height = drawingObject.bounds.width * zoomValue;
                display = 'flex';
            }
        }
        return { width: width, height: height, display: display };
    };
    FormDesigner.prototype.updateSessionFormFieldProperties = function (updatedFormFields) {
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        var element = updatedFormFields.wrapper.children[0];
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = JSON.parse(data);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(element)) {
            for (var i = 0; i < formFieldsData.length; i++) {
                if (formFieldsData[parseInt(i.toString(), 10)].FormField.formFieldAnnotationType === 'RadioButton') {
                    for (var j = 0; j < formFieldsData[parseInt(i.toString(), 10)].FormField.radiobuttonItem.length; j++) {
                        if (element.id === formFieldsData[parseInt(i.toString(), 10)].FormField.radiobuttonItem[parseInt(j.toString(), 10)].id) {
                            var radioButtonItemUpdate = {
                                id: element.id, lineBound: {
                                    X: element.bounds.x * zoomValue, Y: element.bounds.y * zoomValue,
                                    Width: element.bounds.width * zoomValue, Height: element.bounds.height * zoomValue
                                },
                                name: updatedFormFields.name, zoomValue: zoomValue, pageNumber: updatedFormFields.pageNumber,
                                value: updatedFormFields.value, formFieldAnnotationType: updatedFormFields.formFieldAnnotationType,
                                fontFamily: updatedFormFields.fontFamily, fontSize: updatedFormFields.fontSize,
                                fontStyle: updatedFormFields.fontStyle,
                                fontColor: this.getRgbCode(updatedFormFields.color),
                                backgroundColor: this.getRgbCode(updatedFormFields.backgroundColor),
                                borderColor: this.getRgbCode(updatedFormFields.borderColor),
                                thickness: updatedFormFields.thickness, textAlign: updatedFormFields.alignment,
                                isChecked: updatedFormFields.isChecked, isSelected: updatedFormFields.isSelected,
                                isReadonly: updatedFormFields.isReadonly, visibility: updatedFormFields.visibility,
                                maxLength: updatedFormFields.maxLength, isRequired: updatedFormFields.isRequired,
                                isPrint: updatedFormFields.isPrint, rotation: 0, tooltip: updatedFormFields.tooltip,
                                isMultiline: updatedFormFields.isMultiline, insertSpaces: updatedFormFields.insertSpaces,
                                isTransparent: updatedFormFields.isTransparent,
                                zIndex: updatedFormFields.zIndex, customData: updatedFormFields.customData
                            };
                            formFieldsData[parseInt(i.toString(), 10)].FormField.radiobuttonItem[parseInt(j.toString(), 10)] = radioButtonItemUpdate;
                            if (this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)] &&
                                this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField &&
                                this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.radiobuttonItem[parseInt(j.toString(), 10)]) {
                                this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.radiobuttonItem[parseInt(j.toString(), 10)] = radioButtonItemUpdate;
                                this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].
                                    FormField.tooltip = radioButtonItemUpdate.tooltip;
                            }
                            break;
                        }
                    }
                }
                else if (formFieldsData[parseInt(i.toString(), 10)].Key === element.id) {
                    var formDesignObj = {
                        id: element.id, lineBound: {
                            X: element.bounds.x * zoomValue, Y: element.bounds.y * zoomValue,
                            Width: element.bounds.width * zoomValue, Height: element.bounds.height * zoomValue
                        },
                        name: updatedFormFields.name, zoomValue: zoomValue, pageNumber: updatedFormFields.pageNumber,
                        value: updatedFormFields.value, formFieldAnnotationType: updatedFormFields.formFieldAnnotationType,
                        fontFamily: updatedFormFields.fontFamily, fontSize: updatedFormFields.fontSize,
                        fontStyle: updatedFormFields.fontStyle, fontColor: this.getRgbCode(updatedFormFields.color),
                        backgroundColor: this.getRgbCode(updatedFormFields.backgroundColor),
                        borderColor: this.getRgbCode(updatedFormFields.borderColor),
                        thickness: updatedFormFields.thickness, textAlign: updatedFormFields.alignment,
                        isChecked: updatedFormFields.isChecked, isSelected: updatedFormFields.isSelected,
                        isReadonly: updatedFormFields.isReadonly, font: {
                            isBold: updatedFormFields.font.isBold,
                            isItalic: updatedFormFields.font.isItalic, isStrikeout: updatedFormFields.font.isStrikeout,
                            isUnderline: updatedFormFields.font.isUnderline
                        }, selectedIndex: updatedFormFields.selectedIndex,
                        radiobuttonItem: null, option: updatedFormFields.options ? updatedFormFields.options : [],
                        visibility: updatedFormFields.visibility, maxLength: updatedFormFields.maxLength,
                        isRequired: updatedFormFields.isRequired, isPrint: updatedFormFields.isPrint, rotation: 0,
                        tooltip: updatedFormFields.tooltip,
                        isMultiline: updatedFormFields.isMultiline, insertSpaces: updatedFormFields.insertSpaces,
                        isTransparent: updatedFormFields.isTransparent, zIndex: updatedFormFields.zIndex,
                        customData: updatedFormFields.customData,
                        symbology: updatedFormFields.symbology || _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeSymbology */ .SW.PDF417,
                        xDimension: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(updatedFormFields.xDimension) ? updatedFormFields.xDimension : 4,
                        errorCorrectionLevel: updatedFormFields.errorCorrectionLevel || _base_types__WEBPACK_IMPORTED_MODULE_8__/* .Pdf417ErrorCorrectionLevel */ .TI.Level5,
                        valueFormat: updatedFormFields.valueFormat || _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeValueFormat */ .Ty.TabDelimited,
                        includeFieldNames: updatedFormFields.includeFieldNames !== false,
                        fields: Array.isArray(updatedFormFields.fields) ? updatedFormFields.fields : [],
                        caption: updatedFormFields.caption || '',
                        compressData: updatedFormFields.compressData === true,
                        customValue: updatedFormFields.customValue || ''
                    };
                    // Preserve ButtonField AA (GoTo) across designer property-session rewrites.
                    // Designer annotation type is 'Button'; public API type is 'ButtonField'.
                    if (updatedFormFields.formFieldAnnotationType === 'Button' ||
                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(updatedFormFields.actions)) {
                        formDesignObj.actions = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(updatedFormFields.actions) ?
                            updatedFormFields.actions :
                            formFieldsData[parseInt(i.toString(), 10)].FormField.actions;
                    }
                    if (formFieldsData[parseInt(i.toString(), 10)].FormField.formFieldAnnotationType === 'SignatureField' || formFieldsData[parseInt(i.toString(), 10)].FormField.formFieldAnnotationType === 'InitialField') {
                        var updatedSignatureFormFields = updatedFormFields;
                        var formDesignObj_1 = {
                            id: element.id, lineBound: {
                                X: element.bounds.x * zoomValue, Y: element.bounds.y * zoomValue,
                                Width: element.bounds.width * zoomValue, Height: element.bounds.height * zoomValue
                            },
                            name: updatedFormFields.name, zoomValue: zoomValue, pageNumber: updatedFormFields.pageNumber,
                            value: updatedFormFields.value, formFieldAnnotationType: updatedFormFields.formFieldAnnotationType,
                            fontFamily: updatedFormFields.fontFamily, fontSize: updatedFormFields.fontSize,
                            fontStyle: updatedFormFields.fontStyle, fontColor: this.getRgbCode(updatedFormFields.color),
                            backgroundColor: this.getRgbCode(updatedFormFields.backgroundColor),
                            borderColor: this.getRgbCode(updatedFormFields.borderColor),
                            thickness: updatedFormFields.thickness,
                            textAlign: updatedFormFields.alignment, isChecked: updatedFormFields.isChecked,
                            isSelected: updatedFormFields.isSelected,
                            isReadonly: updatedFormFields.isReadonly, font: {
                                isBold: updatedFormFields.font.isBold,
                                isItalic: updatedFormFields.font.isItalic, isStrikeout: updatedFormFields.font.isStrikeout,
                                isUnderline: updatedFormFields.font.isUnderline
                            }, selectedIndex: updatedFormFields.selectedIndex,
                            radiobuttonItem: null, option: updatedFormFields.options ? updatedFormFields.options : [],
                            visibility: updatedFormFields.visibility, maxLength: updatedFormFields.maxLength,
                            isRequired: updatedFormFields.isRequired, isPrint: updatedFormFields.isPrint,
                            rotation: 0, tooltip: updatedFormFields.tooltip,
                            signatureType: updatedFormFields.signatureType, signatureBound: updatedSignatureFormFields.signatureBound,
                            isMultiline: updatedFormFields.isMultiline, insertSpaces: updatedFormFields.insertSpaces,
                            isTransparent: updatedFormFields.isTransparent, zIndex: updatedFormFields.zIndex,
                            customData: updatedFormFields.customData
                        };
                        formFieldsData[parseInt(i.toString(), 10)].FormField = formDesignObj_1;
                        this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField = formDesignObj_1;
                    }
                    else {
                        formFieldsData[parseInt(i.toString(), 10)].FormField = formDesignObj;
                        this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField = formDesignObj;
                    }
                    break;
                }
            }
        }
        if (this.pdfViewerBase.formFieldCollection.length > 0) {
            this.pdfViewerBase.enableFormFieldButton(true);
        }
        else {
            this.pdfViewerBase.enableFormFieldButton(false);
        }
        this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
    };
    /**
     * @param {PdfViewer} commandHandler - It describes about the command handler
     * @param {PdfFormFieldBaseModel} signatureField - It describes about the signature field
     * @param {Object} bounds - It describes about the form field bounds
     * @param {number} bounds.width - It describes about the form field bounds width
     * @param {number} bounds.height - It describes about the form field bounds height
     * @param {boolean} isPrint - It describes about the isPrint
     * @private
     * @returns {HTMLElement} - html element
     */
    FormDesigner.prototype.createSignatureDialog = function (commandHandler, signatureField, bounds, isPrint) {
        this.isInitialField = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureField.isInitialField) ? false : signatureField.isInitialField;
        this.pdfViewerBase.isInitialField = this.isInitialField;
        this.pdfViewerBase.isInitialField = signatureField.isInitialField;
        var element = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div');
        element.className = 'foreign-object';
        element.style.position = 'absolute';
        element.style.width = '100%';
        element.style.height = '100%';
        element.addEventListener('focus', this.focusFormField.bind(this));
        element.addEventListener('blur', this.blurFormField.bind(this));
        var divElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div');
        divElement.style.width = '100%';
        divElement.style.height = '100%';
        divElement.style.position = 'absolute';
        divElement.style.backgroundColor = 'transparent';
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureField.thickness)) {
            divElement.className = 'e-pdfviewer-signatureformfields-signature';
            divElement.style.border = (signatureField.thickness) + 'px solid #303030';
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureField.value) && signatureField.value !== '') {
            divElement.className = 'e-pdfviewer-signatureformfields-signature';
            divElement.style.pointerEvents = 'none';
        }
        else {
            divElement.className = 'e-pdfviewer-signatureformfields';
            divElement.style.pointerEvents = '';
        }
        divElement.id = signatureField.id;
        divElement.disabled = signatureField.isReadonly;
        element.appendChild(divElement);
        var signatureFieldSettings = this.pdfViewer.signatureFieldSettings;
        var initialFieldSettings = this.pdfViewer.initialFieldSettings;
        if (!signatureFieldSettings.signatureIndicatorSettings) {
            signatureFieldSettings.signatureIndicatorSettings = { opacity: 1, backgroundColor: 'orange', width: 19, height: 10, fontSize: 10, text: null, color: 'black' };
        }
        if (!signatureFieldSettings.signatureDialogSettings) {
            signatureFieldSettings.signatureDialogSettings =
                { displayMode: _base_types__WEBPACK_IMPORTED_MODULE_8__/* .DisplayMode */ .q5.Draw | _base_types__WEBPACK_IMPORTED_MODULE_8__/* .DisplayMode */ .q5.Text | _base_types__WEBPACK_IMPORTED_MODULE_8__/* .DisplayMode */ .q5.Upload, hideSaveSignature: false };
        }
        if (!initialFieldSettings.initialIndicatorSettings) {
            initialFieldSettings.initialIndicatorSettings = { opacity: 1, backgroundColor: 'orange', width: 19, height: 10, fontSize: 10, text: null, color: 'black' };
        }
        if (!initialFieldSettings.initialDialogSettings) {
            initialFieldSettings.initialDialogSettings =
                { displayMode: _base_types__WEBPACK_IMPORTED_MODULE_8__/* .DisplayMode */ .q5.Draw | _base_types__WEBPACK_IMPORTED_MODULE_8__/* .DisplayMode */ .q5.Text | _base_types__WEBPACK_IMPORTED_MODULE_8__/* .DisplayMode */ .q5.Upload, hideSaveSignature: false };
        }
        //check whether the width for sign indicator has default value or not and then set the default width value for initial field.
        var indicatorSettings;
        if (signatureField.isInitialField) {
            indicatorSettings = signatureField.signatureIndicatorSettings ?
                signatureField.signatureIndicatorSettings : initialFieldSettings.initialIndicatorSettings;
        }
        else {
            indicatorSettings = signatureField.signatureIndicatorSettings ?
                signatureField.signatureIndicatorSettings : signatureFieldSettings.signatureIndicatorSettings;
        }
        var defaultWidth = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.width ===
            19 ? (signatureField.isInitialField ? 30 : 25) : this.pdfViewer.signatureFieldSettings.
            signatureIndicatorSettings.width;
        var signatureFieldIndicatorWidth = indicatorSettings.width ? indicatorSettings.width :
            (signatureField.signatureIndicatorSettings && signatureField.signatureIndicatorSettings.width) ?
                signatureField.signatureIndicatorSettings.width : defaultWidth;
        var defaultHeight = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.height ===
            10 ? 13 : this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.height;
        var signatureFieldIndicatorHeight = indicatorSettings.height ? indicatorSettings.height :
            (signatureField.signatureIndicatorSettings && signatureField.signatureIndicatorSettings.height) ?
                signatureField.signatureIndicatorSettings.height : defaultHeight;
        var signatureFieldIndicatorBG = indicatorSettings.backgroundColor ? (indicatorSettings.backgroundColor === 'orange' ? '#FFE48559' : indicatorSettings.backgroundColor) : (signatureField.signatureIndicatorSettings && signatureField.signatureIndicatorSettings.backgroundColor) ? signatureField.signatureIndicatorSettings.backgroundColor : '#FFE48559';
        var signatureFieldWidth = signatureField.bounds ? signatureField.bounds.width : bounds.width;
        var signatureFieldHeight = signatureField.bounds ? signatureField.bounds.height : bounds.height;
        var height = signatureFieldIndicatorHeight > signatureFieldHeight / 2 ? signatureFieldHeight / 2 :
            signatureFieldIndicatorHeight;
        var width = signatureFieldIndicatorWidth > signatureFieldWidth / 2 ? signatureFieldWidth / 2 :
            signatureFieldIndicatorWidth;
        var fontSize = 10;
        if (signatureField.signatureIndicatorSettings && signatureField.signatureIndicatorSettings.fontSize) {
            fontSize = signatureField.signatureIndicatorSettings.fontSize > height / 2 ? 10 :
                signatureField.signatureIndicatorSettings.fontSize;
        }
        else {
            fontSize = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.fontSize > height / 2 ?
                10 : this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.fontSize;
        }
        var spanElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('span');
        if (!initialFieldSettings.initialIndicatorSettings) {
            initialFieldSettings.initialIndicatorSettings = { opacity: 1, backgroundColor: 'orange', width: 19, height: 10, fontSize: 10, text: null, color: 'black' };
        }
        if (!initialFieldSettings.initialDialogSettings) {
            initialFieldSettings.initialDialogSettings =
                { displayMode: _base_types__WEBPACK_IMPORTED_MODULE_8__/* .DisplayMode */ .q5.Draw | _base_types__WEBPACK_IMPORTED_MODULE_8__/* .DisplayMode */ .q5.Text | _base_types__WEBPACK_IMPORTED_MODULE_8__/* .DisplayMode */ .q5.Upload, hideSaveSignature: false };
        }
        var fieldText = signatureField.signatureIndicatorSettings ? signatureField.signatureIndicatorSettings.text : null;
        if (signatureField.formFieldAnnotationType === 'InitialField') {
            spanElement.id = 'initialIcon_' + signatureField.pageIndex + '_' + this.setFormFieldIdIndex();
            spanElement.style.fontFamily = 'Helvetica';
            this.setIndicatorText(spanElement, fieldText, this.pdfViewer.initialFieldSettings.initialIndicatorSettings.text, 'Initial');
        }
        else {
            spanElement.style.height = '';
            spanElement.style.width = '';
            spanElement.id = 'signIcon_' + signatureField.pageIndex + '_' + this.setFormFieldIdIndex();
            spanElement.style.fontFamily = 'Helvetica';
            this.setIndicatorText(spanElement, fieldText, this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.text, 'Sign');
        }
        spanElement.style.overflow = 'hidden';
        spanElement.style.whiteSpace = 'nowrap';
        spanElement.style.padding = '2px 3px 2px 1px';
        spanElement.style.boxSizing = 'border-box';
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        spanElement.style.textAlign = 'left';
        spanElement.style.fontSize = (fontSize * zoomValue) + 'px';
        var boundsOfSpan = this.getBounds(spanElement);
        //Set spanelement indicator property
        spanElement.style.backgroundColor = signatureFieldIndicatorBG;
        spanElement.style.color = indicatorSettings.color;
        spanElement.style.opacity = indicatorSettings.opacity.toString();
        spanElement.style.height = signatureFieldIndicatorHeight + "px";
        spanElement.style.width = signatureFieldIndicatorWidth + "px";
        spanElement.style.position = 'absolute';
        var widthNew = this.setHeightWidth(signatureFieldWidth, width, boundsOfSpan.width + fontSize, zoomValue);
        spanElement.style.width = widthNew + 'px';
        var heightNew = this.setHeightWidth(signatureFieldHeight, height, boundsOfSpan.height, zoomValue);
        spanElement.style.height = heightNew + 'px';
        if (zoomValue < 1 && fontSize <= 10 && fontSize > heightNew) {
            var heightValue = parseInt(spanElement.style.height, 10);
            spanElement.style.fontSize = (heightValue - this.signIndicatorPadding) < this.signIndicatorMinimunFontSize ? this.signIndicatorMinimunFontSize + 'px' : heightValue - this.signIndicatorPadding + 'px';
        }
        if (!isPrint) {
            element.appendChild(spanElement);
        }
        this.updateSignatureSettings(this.pdfViewer.initialFieldSettings, this.isInitialField);
        this.updateSignInitialFieldProperties(signatureField, signatureField.isInitialField, this.pdfViewer.isFormDesignerToolbarVisible, this.isSetFormFieldMode);
        if (!this.isDrawHelper && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureField.tooltip) && signatureField.tooltip !== '') {
            this.setToolTip(signatureField.tooltip, element.firstElementChild);
        }
        this.updateSignatureSettings(this.pdfViewer.signatureFieldSettings, this.isInitialField);
        this.updateSignatureFieldProperties(signatureField, element, isPrint);
        this.isDrawHelper = false;
        return element;
    };
    FormDesigner.prototype.setIndicatorText = function (spanElement, fieldText, indicatorText, defaultText) {
        spanElement.innerHTML = fieldText ? fieldText : indicatorText ? indicatorText : defaultText;
    };
    FormDesigner.prototype.getBounds = function (htmlElement) {
        var clonedElement = htmlElement.cloneNode(true);
        clonedElement.style.height = '';
        clonedElement.style.width = '';
        clonedElement.id = clonedElement.id + '_clonedElement';
        document.body.appendChild(clonedElement);
        var clone = document.getElementById(clonedElement.id);
        var bounds = clone.getBoundingClientRect();
        document.body.removeChild(clonedElement);
        return bounds;
    };
    FormDesigner.prototype.updateSignatureandInitialIndicator = function (formFieldObject, options, htmlElement) {
        if (htmlElement !== null) {
            var fieldBounds = htmlElement.getBoundingClientRect();
            var zoomValue = this.pdfViewerBase.getZoomFactor();
            var spanElement = htmlElement.nextElementSibling;
            var objIndicatorSettings = void 0;
            var indicatorSettings = void 0;
            if (formFieldObject.formFieldAnnotationType === 'SignatureField') {
                objIndicatorSettings = formFieldObject.signatureIndicatorSettings;
                indicatorSettings = options.signatureIndicatorSettings;
            }
            if (formFieldObject.formFieldAnnotationType === 'InitialField') {
                objIndicatorSettings = formFieldObject.signatureIndicatorSettings ?
                    formFieldObject.signatureIndicatorSettings : this.pdfViewer.initialFieldSettings.initialIndicatorSettings;
                indicatorSettings = options.initialIndicatorSettings;
            }
            spanElement.style.width = '';
            spanElement.style.height = '';
            if (indicatorSettings && objIndicatorSettings) {
                if (indicatorSettings.text !== undefined) {
                    this.setIndicatorText(spanElement, indicatorSettings.text, indicatorSettings.text, 'Sign');
                    objIndicatorSettings.text = indicatorSettings.text;
                }
                if (indicatorSettings.fontSize) {
                    spanElement.style.fontSize = (indicatorSettings.fontSize > formFieldObject.height / 2 ? 10 : indicatorSettings.fontSize * zoomValue) + "px";
                    objIndicatorSettings.fontSize = indicatorSettings.fontSize;
                }
                var bounds = this.getBounds(spanElement);
                if (indicatorSettings.color) {
                    spanElement.style.color = indicatorSettings.color;
                    objIndicatorSettings.color = this.nameToHash(indicatorSettings.color);
                }
                if (indicatorSettings.backgroundColor) {
                    spanElement.style.backgroundColor = indicatorSettings.backgroundColor;
                    objIndicatorSettings.backgroundColor = this.nameToHash(indicatorSettings.backgroundColor);
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(indicatorSettings.opacity)) {
                    spanElement.style.opacity = indicatorSettings.opacity.toString();
                    objIndicatorSettings.opacity = indicatorSettings.opacity;
                }
                if (indicatorSettings.width || options.width || indicatorSettings.text) {
                    var width = this.setHeightWidth(fieldBounds.width, indicatorSettings.width, bounds.width
                        + formFieldObject.signatureIndicatorSettings.fontSize, zoomValue);
                    spanElement.style.width = width + 'px';
                    objIndicatorSettings.width = width;
                }
                if (indicatorSettings.height || options.height || indicatorSettings.text) {
                    var height = this.setHeightWidth(fieldBounds.height, indicatorSettings.height, bounds.height, zoomValue);
                    spanElement.style.height = height + 'px';
                    objIndicatorSettings.height = height;
                }
            }
            this.updateSignatureFieldProperties(formFieldObject, htmlElement, formFieldObject.isPrint);
            if (formFieldObject.signatureIndicatorSettings && objIndicatorSettings) {
                formFieldObject.signatureIndicatorSettings = objIndicatorSettings;
            }
            return formFieldObject;
        }
        return null;
    };
    FormDesigner.prototype.setHeightWidth = function (fieldBound, indicatorBound, referenceBound, zoomValue) {
        var heightOrWidth;
        if (fieldBound / 2 > indicatorBound && referenceBound < indicatorBound) {
            heightOrWidth = indicatorBound * zoomValue;
        }
        else if (referenceBound <= fieldBound / 2) {
            heightOrWidth = referenceBound * zoomValue;
        }
        else {
            heightOrWidth = fieldBound / 2 * zoomValue;
        }
        return heightOrWidth;
    };
    /**
     * @param {DiagramHtmlElement} dropdownElement -  It describes about the dropdown element
     * @param {PdfFormFieldBaseModel} drawingObject - It describes about the drawing object
     * @param {boolean} isPrint - It describes about the isPrint
     * @private
     * @returns {HTMLElement} - html element
     */
    FormDesigner.prototype.createDropDownList = function (dropdownElement, drawingObject, isPrint) {
        var element = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div');
        element.className = 'foreign-object';
        element.style.position = 'absolute';
        element.style.width = '100%';
        element.style.height = '100%';
        element.style.visibility = drawingObject.visibility;
        var select = document.createElement('select');
        select.addEventListener('change', this.dropdownChange.bind(this));
        select.addEventListener('focus', this.focusFormField.bind(this));
        select.addEventListener('blur', this.blurFormField.bind(this));
        select.id = drawingObject.id;
        select.name = 'editabledropdown' + this.pdfViewerBase.activeElements.activePageID + dropdownElement.id;
        select.setAttribute('aria-label', 'editabledropdown' + this.pdfViewerBase.activeElements.activePageID + dropdownElement.id);
        select.className = 'e-pv-formfield-dropdown';
        select.style.width = '100%';
        select.style.height = '100%';
        select.style.position = 'absolute';
        this.updateDropDownFieldSettings(this.pdfViewer.DropdownFieldSettings);
        this.updateDropdownFieldSettingsProperties(drawingObject, this.pdfViewer.isFormDesignerToolbarVisible, this.isSetFormFieldMode);
        if (drawingObject && drawingObject.isReadonly) {
            element.style.background = 'transparent';
        }
        else {
            element.style.background = drawingObject.backgroundColor;
        }
        var dropDownChildren = drawingObject.options ? drawingObject.options : [];
        this.updateDropdownListProperties(drawingObject, select, isPrint);
        for (var j = 0; j < dropDownChildren.length; j++) {
            var option = document.createElement('option');
            option.className = 'e-pv-formfield-dropdown';
            option.value = dropDownChildren[parseInt(j.toString(), 10)].itemValue;
            option.text = dropDownChildren[parseInt(j.toString(), 10)].itemName;
            this.updateDropdownListProperties(drawingObject, option);
            select.appendChild(option);
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.selectedIndex) || drawingObject.selectedIndex.length === 0) {
            select.selectedIndex = -1;
        }
        else {
            select.selectedIndex = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.selectedIndex) ? drawingObject.selectedIndex[0] : 0;
        }
        element.appendChild(select);
        if (!this.isDrawHelper && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.tooltip) && drawingObject.tooltip !== '') {
            this.setToolTip(drawingObject.tooltip, element.firstElementChild);
        }
        this.isDrawHelper = false;
        return element;
    };
    /**
     * @param {DiagramHtmlElement} listBoxElement - It describes about the list box element
     * @param {PdfFormFieldBaseModel} drawingObject - It describes about the drawing object
     * @param {boolean} isPrint - It describes about the isPrint
     * @private
     * @returns {HTMLElement} - html element
     */
    FormDesigner.prototype.createListBox = function (listBoxElement, drawingObject, isPrint) {
        var element = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div');
        element.className = 'foreign-object';
        element.style.position = 'absolute';
        element.style.width = '100%';
        element.style.height = '100%';
        element.style.visibility = drawingObject.visibility;
        var select = document.createElement('select');
        select.addEventListener('click', this.listBoxChange.bind(this));
        select.addEventListener('focus', this.focusFormField.bind(this));
        select.addEventListener('blur', this.blurFormField.bind(this));
        select.id = drawingObject.id;
        select.name = 'editabledropdown' + this.pdfViewerBase.activeElements.activePageID + listBoxElement.id;
        select.setAttribute('aria-label', 'editabledropdown' + this.pdfViewerBase.activeElements.activePageID + listBoxElement.id);
        select.className = 'e-pv-formfield-listbox';
        select.style.width = '100%';
        select.style.height = '100%';
        select.style.position = 'absolute';
        select.multiple = true;
        this.updateListBoxFieldSettings(this.pdfViewer.listBoxFieldSettings);
        this.updatelistBoxFieldSettingsProperties(drawingObject, this.pdfViewer.isFormDesignerToolbarVisible, this.isSetFormFieldMode);
        if (drawingObject && drawingObject.isReadonly) {
            element.style.background = 'transparent';
        }
        else {
            element.style.background = drawingObject.backgroundColor;
        }
        var dropDownChildren = drawingObject.options ? drawingObject.options : [];
        this.updateListBoxProperties(drawingObject, select, isPrint);
        for (var j = 0; j < dropDownChildren.length; j++) {
            var option = document.createElement('option');
            option.className = 'e-pv-formfield-listbox';
            option.value = dropDownChildren[parseInt(j.toString(), 10)].itemValue;
            option.text = dropDownChildren[parseInt(j.toString(), 10)].itemName;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.selectedIndex)) {
                for (var k = 0; k < drawingObject.selectedIndex.length; k++) {
                    if (j === drawingObject.selectedIndex[parseInt(k.toString(), 10)]) {
                        option.selected = true;
                    }
                }
            }
            select.appendChild(option);
        }
        element.appendChild(select);
        if (!this.isDrawHelper && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.tooltip) && drawingObject.tooltip !== '') {
            this.setToolTip(drawingObject.tooltip, element.firstElementChild);
        }
        this.isDrawHelper = false;
        return element;
    };
    /**
     * @param {string} formFieldAnnotationType - It describes about the form field annotation type
     * @param {PdfFormFieldBaseModel} drawingObject - It describes about the drawing object
     * @param {Object} formFieldBounds - It describes about the form field bounds
     * @param {number} formFieldBounds.width - It describes about the form field bounds width
     * @param {number} formFieldBounds.height - It describes about the form field bounds height
     * @param {boolean} isPrint - It describes about the isPrint
     * @private
     * @returns {HTMLElement} - html element
     */
    FormDesigner.prototype.createInputElement = function (formFieldAnnotationType, drawingObject, formFieldBounds, isPrint) {
        var _this = this;
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        var element = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div');
        element.className = 'foreign-object';
        element.style.position = 'absolute';
        element.style.width = '100%';
        element.style.height = '100%';
        var labelElement;
        var checkboxDiv;
        var innerSpan;
        var inputElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input');
        var textArea = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('textarea');
        inputElement.id = drawingObject.id;
        inputElement.setAttribute('aria-label', this.pdfViewer.element.id + 'formfilldesigner');
        inputElement.style.position = 'absolute';
        if (!this.isRerender) {
            this.updateTextFieldSettings(this.pdfViewer.textFieldSettings);
        }
        if (formFieldAnnotationType === 'Textbox') {
            if (drawingObject.isMultiline) {
                textArea = this.createTextAreaElement(inputElement.id);
                if (!this.isRerender) {
                    this.updateTextFieldSettingProperties(drawingObject, this.pdfViewer.isFormDesignerToolbarVisible, this.isSetFormFieldMode);
                }
                this.updateTextboxProperties(drawingObject, textArea, isPrint);
            }
            else if (drawingObject.isDateField) {
                inputElement = this.createDateTimeCompositeElement(inputElement.id, drawingObject);
                if (!this.isRerender) {
                    this.updateTextFieldSettingProperties(drawingObject, this.pdfViewer.isFormDesignerToolbarVisible, this.isSetFormFieldMode);
                }
                // Pass composite wrapper so chrome (border/bg) applies as one field.
                this.updateTextboxProperties(drawingObject, inputElement, isPrint);
            }
            else {
                inputElement = this.createTextboxElement(inputElement.id);
                if (!this.isRerender) {
                    this.updateTextFieldSettingProperties(drawingObject, this.pdfViewer.isFormDesignerToolbarVisible, this.isSetFormFieldMode);
                }
                this.updateTextboxProperties(drawingObject, inputElement, isPrint);
            }
        }
        else if (formFieldAnnotationType === 'Checkbox') {
            var zoomLevel = isPrint ? this.defaultZoomValue : this.pdfViewerBase.getZoomFactor();
            element.style.display = 'flex';
            element.style.alignItems = 'center';
            var bounds = this.getCheckboxRadioButtonBounds(drawingObject, formFieldBounds, isPrint);
            element.style.display = bounds.display;
            labelElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('label', { className: 'e-pv-checkbox-container' });
            labelElement.style.width = drawingObject.bounds ? (drawingObject.bounds.width * zoomLevel) + 'px' : bounds.width + 'px';
            labelElement.style.height = drawingObject.bounds ? (drawingObject.bounds.height * zoomLevel) + 'px' : bounds.height + 'px';
            if (this.isDrawHelper) {
                labelElement.style.cursor = 'crosshair';
            }
            else {
                labelElement.style.cursor = 'pointer';
            }
            checkboxDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-checkbox-div' });
            if (!_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.Browser.isDevice) {
                checkboxDiv.addEventListener('click', this.setCheckBoxState.bind(this));
                checkboxDiv.addEventListener('focus', this.focusFormField.bind(this));
                checkboxDiv.addEventListener('blur', this.blurFormField.bind(this));
            }
            checkboxDiv.id = drawingObject.id + '_input';
            if (drawingObject.isChecked) {
                innerSpan = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('span', { className: 'e-pv-checkbox-span e-pv-cb-check' });
            }
            else {
                innerSpan = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('span', { className: 'e-pv-checkbox-span e-pv-cb-uncheck' });
            }
            innerSpan.id = drawingObject.id + '_input_span';
            innerSpan.style.pointerEvents = 'none';
            labelElement.id = drawingObject.id + '_input_label';
            var svgNs = 'http://www.w3.org/2000/svg';
            var tickSvg = document.createElementNS(svgNs, 'svg');
            tickSvg.setAttribute('class', 'e-pv-checkbox-tick-svg');
            tickSvg.setAttribute('viewBox', '0 0 24 24');
            tickSvg.setAttribute('fill', 'none');
            tickSvg.setAttribute('stroke', '#111827');
            tickSvg.setAttribute('stroke-width', '2.5');
            tickSvg.setAttribute('stroke-linecap', 'round');
            tickSvg.setAttribute('stroke-linejoin', 'round');
            tickSvg.setAttribute('aria-hidden', 'true');
            tickSvg.style.width = '100%';
            tickSvg.style.height = '100%';
            var tickPath = document.createElementNS(svgNs, 'path');
            tickPath.setAttribute('d', 'M4.5 12.5L9.5 17.5L19.5 6.5');
            tickSvg.appendChild(tickPath);
            tickSvg.style.display = drawingObject.isChecked ? 'block' : 'none';
            if (isPrint) {
                checkboxDiv.style.backgroundColor = 'rgb(218, 234, 247)';
                checkboxDiv.style.border = '1px solid #303030';
                checkboxDiv.style.visibility = 'visible';
                checkboxDiv.style.height = '100%';
                checkboxDiv.style.width = '100%';
                checkboxDiv.style.position = 'absolute';
                tickSvg.style.display = drawingObject.isChecked ? 'block' : 'none';
                inputElement.style.outlineWidth = drawingObject.thickness + 'px';
                inputElement.style.outlineColor = drawingObject.borderColor;
                inputElement.style.outlineStyle = 'solid';
                inputElement.style.background = drawingObject.backgroundColor;
            }
            inputElement.type = 'checkbox';
            inputElement.style.margin = '0px';
            inputElement.style.width = bounds.width + 'px';
            inputElement.style.height = bounds.height + 'px';
            this.updateCheckBoxFieldSettings(this.pdfViewer.checkBoxFieldSettings);
            if (!isPrint) {
                this.updateCheckBoxFieldSettingsProperties(drawingObject, this.pdfViewer.isFormDesignerToolbarVisible, this.isSetFormFieldMode);
            }
            this.updateCheckboxProperties(drawingObject, checkboxDiv);
            inputElement.appendChild(labelElement);
            labelElement.appendChild(checkboxDiv);
            checkboxDiv.appendChild(innerSpan);
            innerSpan.appendChild(tickSvg);
        }
        else if (formFieldAnnotationType === 'PasswordField') {
            inputElement.type = 'password';
            inputElement.className = 'e-pv-formfield-input';
            inputElement.style.width = '100%';
            inputElement.style.height = '100%';
            inputElement.style.borderStyle = 'solid';
            inputElement.addEventListener('click', this.inputElementClick.bind(this));
            inputElement.addEventListener('focus', this.focusFormField.bind(this));
            inputElement.addEventListener('blur', this.blurFormField.bind(this));
            inputElement.addEventListener('change', this.getTextboxValue.bind(this));
            this.updatePasswordFieldSettings(this.pdfViewer.passwordFieldSettings);
            this.updatePasswordFieldSettingProperties(drawingObject, this.pdfViewer.isFormDesignerToolbarVisible, this.isSetFormFieldMode);
            this.updatePasswordFieldProperties(drawingObject, inputElement, isPrint);
        }
        else if (formFieldAnnotationType === 'Button') {
            // Product lock NO-IMAGE-CAPTION: text caption only (no img/imageSource render path).
            inputElement.type = 'button';
            inputElement.className = 'e-pv-formfield-input e-pv-buttonItem';
            inputElement.style.width = '100%';
            inputElement.style.height = '100%';
            inputElement.style.borderStyle = 'solid';
            inputElement.style.cursor = this.isDrawHelper ? 'crosshair' : 'pointer';
            inputElement.value = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.value) ?
                drawingObject.value : '';
            // Wire AA event listeners so designer-added buttons dispatch GoTo actions.
            // Mirrors the listener set used by the server-loaded renderFormFields path.
            // Focus/blur reuse designer chrome (same as Text Box) without changing Tab order navigation.
            if (!isPrint) {
                var formFields_1 = this.pdfViewer.formFieldsModule;
                inputElement.addEventListener('click', function (ev) {
                    formFields_1.updateFormFields(ev);
                });
                inputElement.addEventListener('mouseenter', function (ev) {
                    formFields_1.triggerButtonSlotFromDom(ev.target, 'mouseEnter');
                });
                inputElement.addEventListener('mouseleave', function (ev) {
                    formFields_1.triggerButtonSlotFromDom(ev.target, 'mouseLeave');
                });
                inputElement.addEventListener('mousedown', function (ev) {
                    formFields_1.triggerButtonSlotFromDom(ev.target, 'mouseDown');
                });
                inputElement.addEventListener('focus', function (ev) {
                    _this.focusFormField(ev);
                    formFields_1.triggerButtonSlotFromDom(ev.target, 'gotFocus');
                });
                inputElement.addEventListener('blur', function (ev) {
                    _this.blurFormField(ev);
                    formFields_1.triggerButtonSlotFromDom(ev.target, 'lostFocus');
                });
            }
            // Keep Button focusable like other designer inputs (native tab cycle; no custom Tab walk).
            inputElement.tabIndex = this.formFieldIndex;
            inputElement.style.background = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.backgroundColor) ?
                drawingObject.backgroundColor : '#daeaf7';
            inputElement.style.color = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.color) ? drawingObject.color : 'black';
            inputElement.style.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.borderColor) ?
                drawingObject.borderColor : '#303030';
            inputElement.style.borderWidth = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.thickness) ? drawingObject.thickness : 1) + 'px';
            inputElement.style.fontFamily = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.fontFamily) ? drawingObject.fontFamily : 'Helvetica';
            inputElement.style.fontSize = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.fontSize) ? drawingObject.fontSize : 10) + 'px';
            inputElement.style.textAlign = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.alignment) ?
                drawingObject.alignment.toLowerCase() : 'center';
            // Reload appearance: apply font flags (same pattern as textbox update*Properties).
            this.applyButtonFontStyleFromModel(inputElement, drawingObject);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.visibility)) {
                inputElement.style.visibility = drawingObject.visibility;
            }
            if (drawingObject.isReadonly) {
                inputElement.disabled = true;
            }
            if (!this.isRerender) {
                this.updateButtonFieldSettings(this.pdfViewer.buttonFieldSettings);
                this.updateButtonFieldSettingProperties(drawingObject, this.pdfViewer.isFormDesignerToolbarVisible, this.isSetFormFieldMode);
            }
            // Re-apply caption/style after global buttonFieldSettings may have updated the drawing object.
            inputElement.value = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.value) ?
                drawingObject.value : '';
            inputElement.tabIndex = this.formFieldIndex;
            inputElement.style.background = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.backgroundColor) ?
                drawingObject.backgroundColor : '#daeaf7';
            inputElement.style.color = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.color) ? drawingObject.color : 'black';
            inputElement.style.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.borderColor) ?
                drawingObject.borderColor : '#303030';
            inputElement.style.borderWidth = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.thickness) ? drawingObject.thickness : 1) + 'px';
            inputElement.style.fontFamily = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.fontFamily) ? drawingObject.fontFamily : 'Helvetica';
            inputElement.style.fontSize = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.fontSize) ? drawingObject.fontSize : 10) + 'px';
            inputElement.style.textAlign = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.alignment) ?
                drawingObject.alignment.toLowerCase() : 'center';
            this.applyButtonFontStyleFromModel(inputElement, drawingObject);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.visibility)) {
                inputElement.style.visibility = drawingObject.visibility;
            }
            if (drawingObject.isReadonly) {
                inputElement.disabled = true;
            }
        }
        else if (formFieldAnnotationType === 'BarcodeField') {
            var bounds = formFieldBounds ? {
                width: formFieldBounds.width || formFieldBounds.Width,
                height: formFieldBounds.height || formFieldBounds.Height
            } : (drawingObject.bounds ? {
                width: drawingObject.bounds.width,
                height: drawingObject.bounds.height
            } : { width: 200, height: 80 });
            var glyphBounds_1 = this.getZoomedBarcodeBounds(bounds, zoomValue);
            element.style.width = '100%';
            element.style.height = '100%';
            element.style.backgroundColor = drawingObject.backgroundColor || '#ffffffff';
            element.style.boxSizing = 'border-box';
            element.style.display = 'flex';
            element.style.alignItems = 'center';
            element.style.justifyContent = 'center';
            element.style.padding = '0';
            element.style.margin = '0';
            element.style.overflow = 'hidden';
            element.style.cursor = this.isDrawHelper ? 'crosshair' : 'default';
            element.style.visibility = drawingObject.visibility || 'visible';
            var value_1 = drawingObject.value;
            if (value_1 === '') {
                var resolved = this.resolveBarcodeValue(drawingObject);
                value_1 = (resolved === null || resolved === undefined) ? '' : resolved;
            }
            if (value_1 === '' && this.isDrawHelper) {
                var placeholder = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-formfield-barcode-placeholder' });
                placeholder.style.width = '100%';
                placeholder.style.height = '100%';
                placeholder.style.pointerEvents = 'none';
                placeholder.setAttribute('data-barcode-placeholder', 'true');
                element.appendChild(placeholder);
            }
            else {
                var barcode_1 = (0,_pdf_base_barcode_generator__WEBPACK_IMPORTED_MODULE_14__/* .renderBarcodeField */ .Fw)(value_1, {
                    width: glyphBounds_1.width,
                    height: glyphBounds_1.height
                }, {
                    symbology: drawingObject.symbology || 'QRCode',
                    errorCorrection: drawingObject.errorCorrectionLevel
                });
                barcode_1.style.pointerEvents = 'none';
                element.appendChild(barcode_1);
                queueMicrotask(function () {
                    if (!barcode_1.isConnected) {
                        return;
                    }
                    (0,_pdf_base_barcode_generator__WEBPACK_IMPORTED_MODULE_14__/* .mountBarcodeGenerator */ .Dq)(barcode_1, value_1, {
                        width: glyphBounds_1.width,
                        height: glyphBounds_1.height
                    }, {
                        symbology: drawingObject.symbology || 'QRCode',
                        errorCorrection: drawingObject.errorCorrectionLevel,
                        caption: drawingObject.caption,
                        xDimension: drawingObject.xDimension,
                        compressData: drawingObject.compressData === true
                    });
                });
            }
        }
        else {
            element.style.display = 'flex';
            element.style.justifyContent = 'center';
            element.style.alignItems = 'center';
            var bounds = this.getCheckboxRadioButtonBounds(drawingObject, formFieldBounds, isPrint);
            labelElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('label', { className: 'e-pv-radiobtn-container' });
            labelElement.style.width = bounds.width + 'px';
            labelElement.style.height = bounds.height + 'px';
            labelElement.style.display = 'table';
            labelElement.style.verticalAlign = 'middle';
            labelElement.style.borderWidth = drawingObject.thickness + 'px';
            labelElement.style.boxShadow = drawingObject.borderColor + ' 0px 0px 0px ' + drawingObject.thickness + 'px';
            labelElement.style.borderRadius = '50%';
            labelElement.style.visibility = drawingObject.visibility;
            if (this.isDrawHelper) {
                labelElement.style.cursor = 'crosshair';
            }
            else {
                labelElement.style.cursor = 'pointer';
            }
            if (drawingObject && drawingObject.isReadonly) {
                labelElement.style.background = 'transparent';
            }
            else {
                labelElement.style.background = drawingObject.backgroundColor;
            }
            innerSpan = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('span', { className: 'e-pv-radiobtn-span' });
            innerSpan.id = drawingObject.id + '_input_span';
            innerSpan.style.width = Math.floor(bounds.width / 2) + 'px';
            innerSpan.style.height = Math.floor(bounds.height / 2) + 'px';
            if (zoomValue < 1 && bounds.width <= 20 && bounds.height <= 20) {
                innerSpan.style.margin = Math.round(parseInt(labelElement.style.width, 10) / 3.5) + 'px';
            }
            else {
                innerSpan.style.margin = Math.round(parseInt(labelElement.style.width, 10) / 4) + 'px';
            }
            labelElement.addEventListener('click', this.setRadioButtonState.bind(this));
            labelElement.id = drawingObject.id + '_input_label';
            inputElement.type = 'radio';
            if (!isPrint) {
                inputElement.className = 'e-pv-radio-btn';
            }
            inputElement.style.margin = '0px';
            inputElement.addEventListener('click', function (event) {
                event.stopPropagation();
            });
            inputElement.addEventListener('focus', this.focusFormField.bind(this));
            inputElement.addEventListener('blur', this.blurFormField.bind(this));
            inputElement.style.width = bounds.width + 'px';
            inputElement.style.height = bounds.height + 'px';
            this.updateRadioButtonFieldSettings(this.pdfViewer.radioButtonFieldSettings);
            this.updateRadioButtonFieldSettingProperties(drawingObject, this.pdfViewer.isFormDesignerToolbarVisible, this.isSetFormFieldMode);
            this.updateRadioButtonProperties(drawingObject, inputElement, labelElement);
            labelElement.appendChild(inputElement);
            labelElement.appendChild(innerSpan);
            if (drawingObject.isRequired) {
                labelElement.style.boxShadow = 'red 0px 0px 0px ' + drawingObject.thickness + 'px';
            }
            // if (isPrint) {
            //     inputElement.style.outlineWidth = drawingObject.thickness + 'px';
            //     inputElement.style.outlineColor = drawingObject.borderColor;
            //     inputElement.style.outlineStyle = 'solid';
            //     inputElement.style.background = drawingObject.backgroundColor;
            // }
        }
        if ((formFieldAnnotationType === 'Checkbox' || formFieldAnnotationType === 'RadioButton') && !isPrint) {
            element.appendChild(labelElement);
        }
        else if (formFieldAnnotationType === 'Checkbox' && isPrint) {
            element.appendChild(labelElement);
        }
        else if (formFieldAnnotationType !== 'BarcodeField') {
            if (drawingObject.isMultiline) {
                element.appendChild(textArea);
            }
            else {
                element.appendChild(inputElement);
            }
        }
        if (!this.isDrawHelper && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.tooltip) && drawingObject.tooltip !== '') {
            if (formFieldAnnotationType === 'RadioButton') {
                this.setToolTip(drawingObject.tooltip, labelElement);
            }
            else if (formFieldAnnotationType === 'Textbox' || formFieldAnnotationType === 'PasswordField') {
                var tipTarget = drawingObject.isDateField && element.firstElementChild &&
                    element.firstElementChild.classList.contains('e-pv-datetime-composite')
                    ? (element.firstElementChild.querySelector('.e-pv-formfield-input') || element.firstElementChild)
                    : element.firstElementChild;
                this.setToolTip(drawingObject.tooltip, tipTarget);
            }
            else if (formFieldAnnotationType === 'Checkbox') {
                this.setToolTip(drawingObject.tooltip, element.firstElementChild.lastElementChild);
            }
            else if (formFieldAnnotationType === 'BarcodeField') {
                this.setToolTip(drawingObject.tooltip, element.firstElementChild);
            }
        }
        this.isDrawHelper = false;
        return element;
    };
    FormDesigner.prototype.listBoxChange = function (event) {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = JSON.parse(data);
        var targetField = null;
        var _loop_2 = function (i) {
            if (formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0] === event.currentTarget.id.split('_')[0] ||
                this_2.pdfViewer.nameTable[event.currentTarget.id.split('_')[0]].name === formFieldsData[parseInt(i.toString(), 10)].FormField.name) {
                if (formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0] !== event.currentTarget.id.split('_')[0]) {
                    var inputElement = document.getElementById((formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0] + '_content_html_element')).firstElementChild.firstElementChild;
                    for (var k = 0; k < event.currentTarget.options.length; k++) {
                        inputElement.options[parseInt(k.toString(), 10)].selected =
                            event.currentTarget.options[parseInt(k.toString(), 10)].selected;
                    }
                }
                formFieldsData[parseInt(i.toString(), 10)].FormField.selectedIndex = [];
                var oldValues = this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex;
                for (var j = 0; j < event.currentTarget.selectedOptions.length; j++) {
                    var selectIndex = event.currentTarget.selectedOptions[parseInt(j.toString(), 10)].index;
                    var oldValueIndex = 0;
                    if (this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex &&
                        this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex.length !== 0) {
                        if (this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex[0] >= 0) {
                            oldValueIndex = this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].
                                FormField.selectedIndex.pop();
                        }
                        this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex.push(oldValueIndex);
                    }
                    var oldValue = (formFieldsData[parseInt(i.toString(), 10)].FormField.
                        option)[parseInt(oldValueIndex.toString(), 10)].itemValue;
                    formFieldsData[parseInt(i.toString(), 10)].FormField.selectedIndex.push(selectIndex);
                    this_2.pdfViewer.nameTable[formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0]].selectedIndex = formFieldsData[parseInt(i.toString(), 10)].FormField.selectedIndex;
                    this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex =
                        formFieldsData[parseInt(i.toString(), 10)].FormField.selectedIndex;
                    var newValue = formFieldsData[parseInt(i.toString(), 10)].FormField.option[parseInt(selectIndex.toString(), 10)].itemValue;
                    this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.value = newValue;
                    this_2.updateFormFieldCollections(this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField);
                    targetField = this_2.pdfViewer.formFieldCollections[this_2.pdfViewer.formFieldCollections.findIndex(function (el) { return (el.id + '_content' === formFieldsData[parseInt(i.toString(), 10)].FormField.id); })];
                    this_2.pdfViewer.fireFormFieldPropertiesChangeEvent('formFieldPropertiesChange', formFieldsData[parseInt(i.toString(), 10)].FormField, this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.pageNumber, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                    if (this_2.pdfViewer.formFieldsModule && !this_2.pdfViewer.formFieldsModule.isCollaborativeImport) {
                        formFieldsData[parseInt(i.toString(), 10)].FormField.bounds =
                            formFieldsData[parseInt(i.toString(), 10)].FormField.lineBound;
                        formFieldsData[parseInt(i.toString(), 10)].FormField.value = newValue;
                        this_2.pdfViewer.fireFormFieldChangedEvent(_base_types__WEBPACK_IMPORTED_MODULE_8__/* .EditAction */ .ZH.Modify, formFieldsData[parseInt(i.toString(), 10)].FormField);
                    }
                }
                if (this_2.pdfViewer.annotation) {
                    this_2.pdfViewer.annotation.addAction(this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.pageNumber, null, this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField, 'FormField Value Change', '', oldValues, this_2.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex);
                }
            }
        };
        var this_2 = this;
        for (var i = 0; i < formFieldsData.length; i++) {
            _loop_2(i);
        }
        this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
        this.updateFormFieldSessions(targetField);
    };
    FormDesigner.prototype.dropdownChange = function (event) {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = JSON.parse(data);
        var targetField = null;
        var _loop_3 = function (i) {
            if (formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0] === event.target.id.split('_')[0] ||
                this_3.pdfViewer.nameTable[event.target.id.split('_')[0]].name === formFieldsData[parseInt(i.toString(), 10)].FormField.name) {
                this_3.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex = [];
                var selectIndex = document.getElementById(event.currentTarget.id).selectedIndex;
                var oldValueIndex = 0;
                var selectedIndex = formFieldsData[parseInt(i.toString(), 10)].FormField.selectedIndex;
                if (selectedIndex.length !== 0) {
                    oldValueIndex = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(selectedIndex.length) ? selectedIndex.pop() : selectedIndex;
                    formFieldsData[parseInt(i.toString(), 10)].FormField.selectedIndex.push(oldValueIndex);
                }
                var oldValue = oldValueIndex !== -1 ? (formFieldsData[parseInt(i.toString(), 10)].FormField.
                    option)[parseInt(oldValueIndex.toString(), 10)].itemValue : '';
                this_3.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex.push(selectIndex);
                formFieldsData[parseInt(i.toString(), 10)].FormField.selectedIndex =
                    this_3.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex;
                this_3.pdfViewer.nameTable[formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0]].selectedIndex = this_3.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.selectedIndex;
                var newValue = (formFieldsData[parseInt(i.toString(), 10)].
                    FormField.option)[parseInt(selectIndex.toString(), 10)].itemValue;
                this_3.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.value = newValue;
                if (formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0] !== event.target.id.split('_')[0]) {
                    var inputElement = document.getElementById((formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0] + '_content_html_element')).firstElementChild.firstElementChild;
                    inputElement.selectedIndex = selectIndex;
                }
                this_3.updateFormFieldCollections(this_3.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField);
                targetField = this_3.pdfViewer.formFieldCollections[this_3.pdfViewer.formFieldCollections.findIndex(function (el) { return (el.id + '_content' === formFieldsData[parseInt(i.toString(), 10)].FormField.id); })];
                this_3.pdfViewer.fireFormFieldPropertiesChangeEvent('formFieldPropertiesChange', formFieldsData[parseInt(i.toString(), 10)].FormField, this_3.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.pageNumber, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                if (this_3.pdfViewer.formFieldsModule && !this_3.pdfViewer.formFieldsModule.isCollaborativeImport) {
                    formFieldsData[parseInt(i.toString(), 10)].FormField.bounds =
                        formFieldsData[parseInt(i.toString(), 10)].FormField.lineBound;
                    formFieldsData[parseInt(i.toString(), 10)].FormField.value = newValue;
                    this_3.pdfViewer.fireFormFieldChangedEvent(_base_types__WEBPACK_IMPORTED_MODULE_8__/* .EditAction */ .ZH.Modify, formFieldsData[parseInt(i.toString(), 10)].FormField);
                }
                if (this_3.pdfViewer.annotation) {
                    this_3.pdfViewer.annotation.addAction(this_3.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.pageNumber, null, this_3.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField, 'FormField Value Change', '', oldValueIndex, selectIndex);
                }
            }
        };
        var this_3 = this;
        for (var i = 0; i < formFieldsData.length; i++) {
            _loop_3(i);
        }
        this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
        this.updateFormFieldSessions(targetField);
    };
    FormDesigner.prototype.setCheckBoxState = function (event) {
        if ((_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.Browser.isDevice) ? (event.target.classList.contains('') || event.target.classList.contains('e-pv-checkbox-outer-div') || event.target.classList.contains('e-pv-checkbox-div')) && event.currentTarget.classList.contains('e-pv-checkbox-outer-div') && !this.pdfViewer.designerMode : !this.pdfViewer.designerMode) {
            var isChecked = false;
            var checkTarget = void 0;
            var targetField = null;
            if (_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.Browser.isDevice) {
                checkTarget = document.getElementById(event.target.id.split('_')[0] + '_input');
            }
            else {
                checkTarget = event.target;
            }
            if (event.target.id !== 'undefined_input' && !this.pdfViewer.nameTable[event.target.id.split('_')[0]].isReadonly && !this.pdfViewer.designerMode) {
                if (checkTarget && checkTarget.firstElementChild && checkTarget.firstElementChild.className === 'e-pv-checkbox-span e-pv-cb-check') {
                    checkTarget.firstElementChild.classList.remove('e-pv-cb-check');
                    checkTarget.firstElementChild.classList.add('e-pv-checkbox-span', 'e-pv-cb-uncheck');
                    var tickSvg = checkTarget.firstElementChild ?
                        checkTarget.firstElementChild.querySelector('.e-pv-checkbox-tick-svg') :
                        null;
                    if (tickSvg) {
                        tickSvg.style.display = 'none';
                    }
                    isChecked = false;
                }
                else if (checkTarget.className === 'e-pv-checkbox-span e-pv-cb-check') {
                    checkTarget.classList.remove('e-pv-cb-check');
                    checkTarget.classList.add('e-pv-checkbox-span', 'e-pv-cb-uncheck');
                    var tickSvg = checkTarget.querySelector('.e-pv-checkbox-tick-svg');
                    if (tickSvg) {
                        tickSvg.style.display = 'none';
                    }
                    isChecked = false;
                }
                else {
                    checkTarget.firstElementChild.classList.remove('e-pv-cb-uncheck');
                    checkTarget.firstElementChild.classList.add('e-pv-checkbox-span', 'e-pv-cb-check');
                    var tickSvg = checkTarget.firstElementChild ?
                        checkTarget.firstElementChild.querySelector('.e-pv-checkbox-tick-svg') :
                        null;
                    if (tickSvg) {
                        tickSvg.style.display = 'block';
                    }
                    isChecked = true;
                }
                var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
                var formFieldsData_1 = JSON.parse(data);
                var targetId = event.target.id.split('_')[0];
                var table = this.pdfViewer.nameTable;
                var entryName = void 0;
                if (table && Object.prototype.hasOwnProperty.call(table, targetId)) {
                    // Safe access: key existence verified by hasOwnProperty check above
                    // eslint-disable-next-line security/detect-object-injection
                    entryName = table[targetId];
                }
                var groupName_1 = entryName ? entryName.name : undefined;
                var preSnapshot = this.pdfViewerBase.formFieldCollection
                    .filter(function (f) { return f.FormField.name === groupName_1 && f.FormField.formFieldAnnotationType === 'Checkbox'; })
                    .map(function (f) { return ({ Key: f.Key, id: f.Key.split('_')[0], value: f.FormField.value, isChecked: !!f.FormField.isChecked }); });
                var targetIndexForAction_1 = -1;
                var _loop_4 = function (i) {
                    if (formFieldsData_1[parseInt(i.toString(), 10)].Key.split('_')[0] === event.target.id.split('_')[0] ||
                        this_4.pdfViewer.nameTable[event.target.id.split('_')[0]].name === formFieldsData_1[parseInt(i.toString(), 10)].FormField.name) {
                        var targetChecked = isChecked;
                        if (formFieldsData_1[parseInt(i.toString(), 10)].Key.split('_')[0] !== event.target.id.split('_')[0] &&
                            this_4.pdfViewer.nameTable[event.target.id.split('_')[0]].name === formFieldsData_1[parseInt(i.toString(), 10)].FormField.name) {
                            if (isChecked && this_4.pdfViewer.nameTable[event.target.id.split('_')[0]].value !== formFieldsData_1[parseInt(i.toString(), 10)].FormField.value) {
                                targetChecked = false;
                            }
                        }
                        this_4.pdfViewer.nameTable[formFieldsData_1[parseInt(i.toString(), 10)].Key.split('_')[0]].isChecked = targetChecked;
                        this_4.pdfViewer.nameTable[formFieldsData_1[parseInt(i.toString(), 10)].Key.split('_')[0]].isSelected = targetChecked;
                        var oldValue = this_4.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.isChecked;
                        formFieldsData_1[parseInt(i.toString(), 10)].FormField.isChecked = targetChecked;
                        formFieldsData_1[parseInt(i.toString(), 10)].FormField.isSelected = targetChecked;
                        this_4.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.isChecked =
                            formFieldsData_1[parseInt(i.toString(), 10)].FormField.isChecked;
                        this_4.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.isSelected =
                            formFieldsData_1[parseInt(i.toString(), 10)].FormField.isChecked;
                        if (formFieldsData_1[parseInt(i.toString(), 10)].Key.split('_')[0] !== event.target.id.split('_')[0]) {
                            var checkboxDivElement = document.getElementById(formFieldsData_1[parseInt(i.toString(), 10)].Key.split('_')[0] + '_input');
                            if (checkboxDivElement) {
                                var checkboxElement = checkboxDivElement.firstElementChild;
                                if (targetChecked) {
                                    if (checkboxElement.classList.contains('e-pv-cb-uncheck')) {
                                        checkboxElement.classList.remove('e-pv-cb-uncheck');
                                    }
                                    checkboxElement.classList.add('e-pv-cb-check');
                                    var tickSvg = checkboxElement.querySelector('.e-pv-checkbox-tick-svg');
                                    if (tickSvg) {
                                        tickSvg.style.display = 'block';
                                    }
                                }
                                else {
                                    if (checkboxElement.classList.contains('e-pv-cb-check')) {
                                        checkboxElement.classList.remove('e-pv-cb-check');
                                    }
                                    checkboxElement.classList.add('e-pv-cb-uncheck');
                                    var tickSvg = checkboxElement.querySelector('.e-pv-checkbox-tick-svg');
                                    if (tickSvg) {
                                        tickSvg.style.display = 'none';
                                    }
                                }
                            }
                        }
                        this_4.updateFormFieldCollections(this_4.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField);
                        if (formFieldsData_1[parseInt(i.toString(), 10)].Key.split('_')[0] === event.target.id.split('_')[0]) {
                            targetField = this_4.pdfViewer.formFieldCollections[this_4.pdfViewer.formFieldCollections.findIndex(function (el) { return (el.id + '_content' === formFieldsData_1[parseInt(i.toString(), 10)].FormField.id); })];
                            targetIndexForAction_1 = parseInt(i.toString(), 10);
                        }
                        this_4.pdfViewer.fireFormFieldPropertiesChangeEvent('formFieldPropertiesChange', formFieldsData_1[parseInt(i.toString(), 10)].FormField, this_4.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.pageNumber, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue.toString(), '', targetChecked);
                        if (this_4.pdfViewer.formFieldsModule && !this_4.pdfViewer.formFieldsModule.isCollaborativeImport) {
                            formFieldsData_1[parseInt(i.toString(), 10)].FormField.bounds =
                                formFieldsData_1[parseInt(i.toString(), 10)].FormField.lineBound;
                            this_4.pdfViewer.fireFormFieldChangedEvent(_base_types__WEBPACK_IMPORTED_MODULE_8__/* .EditAction */ .ZH.Modify, formFieldsData_1[parseInt(i.toString(), 10)].FormField);
                        }
                    }
                };
                var this_4 = this;
                for (var i = 0; i < formFieldsData_1.length; i++) {
                    _loop_4(i);
                }
                var postSnapshot = this.pdfViewerBase.
                    formFieldCollection
                    .filter(function (f) { return f.FormField.name === groupName_1 && f.FormField.formFieldAnnotationType === 'Checkbox'; })
                    .map(function (f) { return ({ Key: f.Key, id: f.Key.split('_')[0], value: f.FormField.value, isChecked: !!f.FormField.isChecked }); });
                if (this.pdfViewer.annotation && targetIndexForAction_1 > -1) {
                    var collectionItem = this.pdfViewerBase.formFieldCollection.find(function (_f, idx) {
                        return idx === targetIndexForAction_1;
                    });
                    if (collectionItem && collectionItem.FormField) {
                        var actionAnnotation = collectionItem.FormField;
                        this.pdfViewer.annotation.addAction(actionAnnotation.pageNumber, null, actionAnnotation, 'FormField Value Change', '', preSnapshot, postSnapshot);
                    }
                }
                this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
                this.updateFormFieldSessions(targetField);
            }
        }
    };
    FormDesigner.prototype.setCheckedValue = function (element, isChecked) {
        if (isChecked) {
            element.firstElementChild.classList.remove('e-pv-cb-uncheck');
            element.firstElementChild.classList.add('e-pv-checkbox-span', 'e-pv-cb-check');
            var tickSvg = element.firstElementChild ? element.querySelector('.e-pv-checkbox-tick-svg') : null;
            if (tickSvg) {
                tickSvg.style.display = 'block';
            }
        }
        else {
            element.firstElementChild.classList.remove('e-pv-cb-check');
            element.firstElementChild.classList.add('e-pv-checkbox-span', 'e-pv-cb-uncheck');
            var tickSvg = element.firstElementChild ? element.querySelector('.e-pv-checkbox-tick-svg') : null;
            if (tickSvg) {
                tickSvg.style.display = 'none';
            }
        }
    };
    FormDesigner.prototype.setRadioButtonState = function (event) {
        var _this = this;
        var storedData = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = JSON.parse(storedData || '[]');
        var clickedKey = (event.currentTarget && event.currentTarget.id || '').split('_')[0];
        var viewer = this.pdfViewer;
        var base = this.pdfViewerBase;
        var targetField = null;
        var clicked = null;
        var getElement = function (id) {
            var cut = id.indexOf('_');
            var baseId = cut > -1 ? id.substring(0, cut) : id;
            return document.getElementById(baseId);
        };
        var fireChangeEvent = function (formField, page) {
            viewer.fireFormFieldPropertiesChangeEvent('formFieldPropertiesChange', formField, page, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true);
        };
        var fireChangedEvent = function (updatedField) {
            if (_this.pdfViewer.formFieldsModule && !_this.pdfViewer.formFieldsModule.isCollaborativeImport) {
                if (updatedField.formFieldAnnotationType === 'RadioButton') {
                    updatedField = _this.updateRadioButtonItem(updatedField);
                }
                if (updatedField) {
                    updatedField.bounds = updatedField.lineBound;
                    _this.pdfViewer.fireFormFieldChangedEvent(_base_types__WEBPACK_IMPORTED_MODULE_8__/* .EditAction */ .ZH.Modify, updatedField);
                }
            }
        };
        var updateForm = function (item) { return _this.updateFormFieldCollections(item); };
        formFieldsData.forEach(function (data, index) {
            var formField = data.FormField;
            var radioItems = formField.radiobuttonItem;
            if (!radioItems) {
                return;
            }
            var localClickedItem = radioItems.find(function (it) { return it.id.split('_')[0] === clickedKey; });
            if (!clicked && localClickedItem) {
                clicked = { name: localClickedItem.name, value: localClickedItem.value };
            }
            var undoElements = [];
            var redoElements = [];
            var groupIndex = viewer.formFieldCollections.findIndex(function (el) { return el.id + '_content' === formField.id; });
            var clickedFieldIndex = viewer.formFieldCollections.findIndex(function (el) {
                return el.id === (localClickedItem ? localClickedItem.id : undefined) ||
                    el.id === clickedKey ||
                    el.id + '_content' === formField.id;
            });
            var clickedIsUnison = clickedFieldIndex > -1 &&
                !!viewer.formFieldCollections[clickedFieldIndex].
                    isUnisonSelected;
            if (clickedIsUnison && localClickedItem) {
                radioItems.forEach(function (item, j) {
                    var itemKey = item.id.split('_')[0];
                    var itemFcIndex = viewer.formFieldCollections.findIndex(function (el) {
                        return el.id === item.id ||
                            el.id === itemKey ||
                            el.id + '_content' === item.id;
                    });
                    var itemIsUnison = itemFcIndex > -1 &&
                        !!viewer.formFieldCollections[itemFcIndex].
                            isUnisonSelected;
                    var itemNameEntry = viewer.nameTable[itemKey];
                    if (!itemNameEntry || itemNameEntry.isReadonly) {
                        return;
                    }
                    var formCollectionItem = base.formFieldCollection[index].FormField.
                        radiobuttonItem[j];
                    var element = getElement(item.id);
                    var sameGroup = item.name === localClickedItem.name;
                    if (itemIsUnison && sameGroup && item.value === localClickedItem.value) {
                        var previouslySelectedA = formCollectionItem.isSelected;
                        if (!previouslySelectedA) {
                            undoElements.push(formCollectionItem);
                        }
                        itemNameEntry.isSelected = true;
                        item.isSelected = true;
                        if (element) {
                            element.checked = true;
                        }
                        formCollectionItem.isSelected = true;
                        fireChangeEvent(formField, formField.pageNumber);
                        fireChangedEvent(formCollectionItem);
                        updateForm(formCollectionItem);
                    }
                    else if (itemIsUnison && sameGroup && item.value !== localClickedItem.value) {
                        var previouslySelectedB = formCollectionItem.isSelected;
                        if (previouslySelectedB) {
                            redoElements.push(formCollectionItem);
                        }
                        itemNameEntry.isSelected = false;
                        item.isSelected = false;
                        if (element) {
                            element.checked = false;
                        }
                        formCollectionItem.isSelected = false;
                        fireChangeEvent(formField, formField.pageNumber);
                        fireChangedEvent(formCollectionItem);
                        updateForm(formCollectionItem);
                    }
                });
                if ((undoElements.length || redoElements.length) && viewer.annotation) {
                    viewer.annotation.addAction(formField.pageNumber, null, base.formFieldCollection[index].FormField, 'FormField Value Change', '', undoElements, redoElements);
                }
                if (groupIndex > -1) {
                    targetField = viewer.formFieldCollections[groupIndex];
                }
                return;
            }
            var clickedEntry = viewer.nameTable["" + clickedKey];
            radioItems.forEach(function (item, j) {
                var itemKey = item.id.split('_')[0];
                var isClicked = itemKey === clickedKey;
                var itemEntry = viewer.nameTable[itemKey];
                if (!itemEntry) {
                    return;
                }
                var formCollectionItem = base.formFieldCollection[index].FormField.
                    radiobuttonItem[j];
                var element = getElement(item.id);
                if (isClicked) {
                    if (!clicked) {
                        clicked = { name: item.name, Value: item.value };
                    }
                    if (!itemEntry.isReadonly) {
                        var previouslySelected = formCollectionItem.isSelected;
                        itemEntry.isSelected = true;
                        item.isSelected = true;
                        if (element) {
                            element.checked = true;
                        }
                        if (!previouslySelected) {
                            undoElements.push(formCollectionItem);
                        }
                        formCollectionItem.isSelected = true;
                        fireChangeEvent(formField, formField.pageNumber);
                        fireChangedEvent(formCollectionItem);
                    }
                }
                else {
                    if (clickedEntry && clickedEntry.name === item.name) {
                        var previouslySelected2 = formCollectionItem.isSelected;
                        itemEntry.isSelected = false;
                        item.isSelected = false;
                        if (element) {
                            element.checked = false;
                        }
                        if (previouslySelected2) {
                            redoElements.push(formCollectionItem);
                        }
                        formCollectionItem.isSelected = false;
                        fireChangeEvent(formField, formField.pageNumber);
                        fireChangedEvent(formCollectionItem);
                    }
                }
                updateForm(formCollectionItem);
                var idx = viewer.formFieldCollections.findIndex(function (el) { return el.id + '_content' === formField.id; });
                if (idx > -1) {
                    targetField = viewer.formFieldCollections[idx];
                }
            });
            if ((undoElements.length || redoElements.length) && viewer.annotation) {
                viewer.annotation.addAction(formField.pageNumber, null, base.formFieldCollection[index].FormField, 'FormField Value Change', '', undoElements, redoElements);
            }
        });
        base.setItemInSessionStorage(base.formFieldCollection, '_formDesigner');
        this.updateFormFieldSessions(targetField);
        if (clicked) {
            this.radioButtonStatus(clicked);
        }
        //to get the isSelected and isUnisonSelected property in formfieldCollections
        var radioFields = this.pdfViewer.formFieldCollections.filter(function (item) { return item.type === 'RadioButton'; });
        var firstPart = event.target.id.split('_')[0];
        var currentItem = this.pdfViewer.formFieldCollections.filter(function (item) { return item.type === 'RadioButton' && item.id === firstPart; });
        for (var k = 0; k < radioFields.length; k++) {
            if (radioFields[k].name === currentItem[0].name) {
                if (radioFields[k].value === currentItem[0].value) {
                    radioFields[k].isSelected = currentItem[0].isSelected;
                    radioFields[k].isUnisonSelected = currentItem[0].isUnisonSelected;
                }
                else {
                    radioFields[k].isSelected = false;
                }
            }
        }
    };
    /**
     * @param {any} clickedItem - It describes about the form fields clicked item
     * @param {boolean} value - It describes about the form fields value
     * @param {any} formFields - It describes about the form fields
     * @deprecated - This API is obsolete. Use `radioButtonStatus` instead.
     * @returns {void}
     */
    FormDesigner.prototype.radioButtonState = function (clickedItem, value, formFields) {
        var formFieldsData = [];
        var data = (this.pdfViewerBase.getItemFromSessionStorage('_formfields') || '[]');
        if (!data) {
            formFieldsData = [];
        }
        else if (data.trim().startsWith('"[')) {
            formFieldsData = JSON.parse(JSON.parse(data));
        }
        else if (data.trim().startsWith('[')) {
            formFieldsData = JSON.parse(data);
        }
        var targetName = clickedItem.name;
        var targetValue = clickedItem.value;
        if (!targetName) {
            return;
        }
        formFieldsData.forEach(function (field) {
            if (!field) {
                return;
            }
            var btn = field;
            var btnName = btn.ActualFieldName;
            var btnValue = btn.Value;
            var isUnison = btn.IsUnisonSelected === true || btn.isUnisonSelected === true;
            if (isUnison && btnName === targetName) {
                if (btnValue === targetValue) {
                    btn.Selected = true;
                }
                else {
                    btn.Selected = false;
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(value)) {
                    btn.Selected = value;
                }
            }
        });
        this.pdfViewerBase.setItemInSessionStorage(formFieldsData, '_formfields');
        if (formFields) {
            for (var i = 0; i < formFields.length; i++) {
                if (formFields[i].FormField.formFieldAnnotationType === 'RadioButton') {
                    for (var j = 0; j < formFields[i].FormField.radiobuttonItem.length; j++) {
                        if (formFields[i].FormField.radiobuttonItem[j].name === targetName &&
                            formFields[i].FormField.radiobuttonItem[j].value === targetValue) {
                            var formFieldModel = this.getFormField(formFields[i].FormField.radiobuttonItem[j].id.split('_')[0]);
                            var inputElement = void 0;
                            if (document.getElementById(formFields[i].FormField.radiobuttonItem[j].id.split('_')[0] + '_content_html_element')) {
                                inputElement = document.getElementById(formFields[i].FormField.radiobuttonItem[j].id.split('_')[0] + '_content_html_element').firstElementChild.firstElementChild;
                            }
                            var index = this.getFormFiledIndex(formFields[i].FormField.radiobuttonItem[j].id.split('_')[0]);
                            if (formFields[i].FormField.radiobuttonItem[j].name === targetName &&
                                formFields[i].FormField.radiobuttonItem[j].value === targetValue
                                && inputElement &&
                                formFields[i].FormField.radiobuttonItem[j].isUnisonSelected === true) {
                                formFieldModel.isSelected = value;
                                this.updateIsSelectedPropertyChange(formFieldModel, inputElement.firstElementChild, true, index, formFields);
                            }
                        }
                    }
                }
            }
        }
    };
    /**
     * @param {IFormFieldSessionData} clickedItem - It describes about the form fields clicked item
     * @param {boolean} value - It describes about the form fields value
     * @param {IFormFieldCollection[]} formFields - It describes about the form fields
     *
     * @returns {void}
     */
    FormDesigner.prototype.radioButtonStatus = function (clickedItem, value, formFields) {
        var formFieldsData = [];
        var data = (this.pdfViewerBase.getItemFromSessionStorage('_formfields') || '[]');
        if (!data) {
            formFieldsData = [];
        }
        else if (data.trim().startsWith('"[')) {
            formFieldsData = JSON.parse(JSON.parse(data));
        }
        else if (data.trim().startsWith('[')) {
            formFieldsData = JSON.parse(data);
        }
        var targetName = clickedItem.name;
        var targetValue = clickedItem.value;
        if (!targetName) {
            return;
        }
        formFieldsData.forEach(function (field) {
            if (!field) {
                return;
            }
            var btn = field;
            var btnName = btn.ActualFieldName;
            var btnValue = btn.Value;
            var isUnison = btn.IsUnisonSelected === true || btn.isUnisonSelected === true;
            if (isUnison && btnName === targetName) {
                if (btnValue === targetValue) {
                    btn.Selected = true;
                }
                else {
                    btn.Selected = false;
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(value)) {
                    btn.Selected = value;
                }
            }
        });
        this.pdfViewerBase.setItemInSessionStorage(formFieldsData, '_formfields');
        if (formFields) {
            for (var i = 0; i < formFields.length; i++) {
                if (formFields[i].FormField.formFieldAnnotationType === 'RadioButton') {
                    for (var j = 0; j < formFields[i].FormField.radiobuttonItem.length; j++) {
                        if (formFields[i].FormField.radiobuttonItem[j].name === targetName &&
                            formFields[i].FormField.radiobuttonItem[j].value === targetValue) {
                            var formFieldModel = this.getFormField(formFields[i].FormField.radiobuttonItem[j].id.split('_')[0]);
                            var inputElement = void 0;
                            if (document.getElementById(formFields[i].FormField.radiobuttonItem[j].id.split('_')[0] + '_content_html_element')) {
                                inputElement = document.getElementById(formFields[i].FormField.radiobuttonItem[j].id.split('_')[0] + '_content_html_element').firstElementChild.firstElementChild;
                            }
                            var index = this.getFormFiledIndex(formFields[i].FormField.radiobuttonItem[j].id.split('_')[0]);
                            if (formFields[i].FormField.radiobuttonItem[j].name === targetName &&
                                formFields[i].FormField.radiobuttonItem[j].value === targetValue
                                && inputElement &&
                                formFields[i].FormField.radiobuttonItem[j].isUnisonSelected === true) {
                                formFieldModel.isSelected = value;
                                this.updateIsSelectedPropertyChange(formFieldModel, inputElement.firstElementChild, true, index, formFields);
                            }
                        }
                    }
                }
            }
        }
    };
    FormDesigner.prototype.getTextboxValue = function (event) {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = JSON.parse(data);
        var targetField = null;
        // R-FIX-DTP-02-c: detect whether this change event came from a
        // designer DateTime text input so we can validate before writing.
        var targetEl = event.target;
        var isDateTimeTextInput = !!(targetEl && targetEl.classList &&
            targetEl.classList.contains('e-pv-datetime-text'));
        var _loop_5 = function (i) {
            if (formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0] === event.target.id.split('_')[0] ||
                this_5.pdfViewer.nameTable[event.target.id.split('_')[0]].name === formFieldsData[parseInt(i.toString(), 10)].FormField.name) {
                var oldValue = this_5.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.value;
                // R-FIX-DTP-02-c: short-circuit invalid DateTime values so the
                // element reverts to the previous valid baseline (collection +
                // session unchanged) and the blur handler sees a value pattern,
                // so it does not clear the field. Picker commit goes through
                // applyDateTimePattern output, so it always produces a valid
                // value and never trips this guard.
                if (isDateTimeTextInput && this_5.pdfViewer.formFieldsModule) {
                    var check = this_5.pdfViewer.formFieldsModule.validateDateTimeChange(targetEl);
                    if (!check.valid) {
                        this_5.pdfViewer.showNotificationDialog = false;
                        this_5.pdfViewer.showNotificationPopup('Invalid date/time. The value entered does not match the required format: ' + check.pattern);
                        this_5.pdfViewer.showNotificationDialog = true;
                        targetEl.value = oldValue !== undefined && oldValue !== null ? oldValue : '';
                        var composite = targetEl.parentElement;
                        if (composite && composite.classList && composite.classList.contains('e-pv-datetime-composite')) {
                            var nativePicker = composite.querySelector('.e-pv-datetime-native-picker');
                            if (nativePicker) {
                                nativePicker.value = (targetEl.value || '').trim();
                            }
                        }
                        return { value: void 0 };
                    }
                }
                // A formatted text box keeps the logical value on the field model while
                // the input shows the masked display string. The session and the
                // collection store the logical value, never the display.
                var committedValue = this_5.commitAfValue(targetEl);
                formFieldsData[parseInt(i.toString(), 10)].FormField.value = committedValue;
                if (this_5.pdfViewer.enableHtmlSanitizer) {
                    formFieldsData[parseInt(i.toString(), 10)].FormField.value =
                        _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(formFieldsData[parseInt(i.toString(), 10)].FormField.value);
                }
                this_5.pdfViewer.nameTable[formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0]].value = formFieldsData[parseInt(i.toString(), 10)].FormField.value;
                this_5.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.value =
                    formFieldsData[parseInt(i.toString(), 10)].FormField.value;
                if (formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0] !== event.target.id.split('_')[0]) {
                    var element = document.getElementById(formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0] + '_content_html_element');
                    if (element && element.firstElementChild && element.firstElementChild.firstElementChild) {
                        var inputElement = element.firstElementChild.firstElementChild;
                        // Composite datetime: resolve the real text input inside the wrapper.
                        if (inputElement && inputElement.classList &&
                            inputElement.classList.contains('e-pv-datetime-composite')) {
                            inputElement = inputElement.querySelector('.e-pv-formfield-input') || inputElement;
                        }
                        else if (inputElement && !inputElement.value &&
                            inputElement.querySelector) {
                            var nested = inputElement.querySelector('.e-pv-formfield-input');
                            if (nested) {
                                inputElement = nested;
                            }
                        }
                        inputElement.value = formFieldsData[parseInt(i.toString(), 10)].FormField.value;
                    }
                }
                this_5.updateFormFieldCollections(this_5.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField);
                targetField = this_5.pdfViewer.formFieldCollections[this_5.pdfViewer.formFieldCollections.findIndex(function (el) { return (el.id + '_content' === formFieldsData[parseInt(i.toString(), 10)].FormField.id); })];
                this_5.pdfViewer.fireFormFieldPropertiesChangeEvent('formFieldPropertiesChange', this_5.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField, this_5.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.pageNumber, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, committedValue);
                if (this_5.pdfViewer.formFieldsModule && !this_5.pdfViewer.formFieldsModule.isCollaborativeImport) {
                    var bounds = this_5.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.lineBound;
                    this_5.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.bounds = {
                        x: bounds ? bounds.X : undefined,
                        y: bounds ? bounds.Y : undefined,
                        width: bounds ? bounds.Width : undefined,
                        height: bounds ? bounds.Height : undefined
                    };
                    this_5.pdfViewer.fireFormFieldChangedEvent(_base_types__WEBPACK_IMPORTED_MODULE_8__/* .EditAction */ .ZH.Modify, this_5.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField);
                }
                if (this_5.pdfViewer.annotation) {
                    this_5.pdfViewer.annotation.addAction(this_5.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.pageNumber, null, this_5.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField, 'FormField Value Change', '', oldValue, committedValue);
                }
            }
        };
        var this_5 = this;
        for (var i = 0; i < formFieldsData.length; i++) {
            var state_1 = _loop_5(i);
            if (typeof state_1 === "object")
                return state_1.value;
        }
        this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
        this.updateFormFieldSessions(targetField);
    };
    FormDesigner.prototype.inputElementClick = function (event) {
        event.target.focus();
    };
    FormDesigner.prototype.updateFormFieldSessions = function (field) {
        var fieldData = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
        var formFieldsDatas = JSON.parse(fieldData);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldsDatas) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(field)) {
            for (var x = 0; x < formFieldsDatas.length; x++) {
                if (formFieldsDatas[parseInt(x.toString(), 10)].ActualFieldName === field.name) {
                    if (field.type === 'Textbox' || field.type === 'Password') {
                        formFieldsDatas[parseInt(x.toString(), 10)].Value = field.value;
                    }
                    else if (field.type === 'Checkbox' || field.formFieldAnnotationType === 'Checkbox') {
                        var groupedCheckbox = formFieldsDatas.filter(function (sameNameCheckboxField) { return (sameNameCheckboxField.ActualFieldName === field.name) && sameNameCheckboxField.Name === 'CheckBox'; });
                        if (groupedCheckbox.length > 1) {
                            for (var i = 0; i < groupedCheckbox.length; i++) {
                                var currentFieldData = groupedCheckbox[parseInt(i.toString(), 10)];
                                var currentChecked = field.isChecked;
                                if (field.isChecked && currentFieldData.Value !== field.value) {
                                    currentChecked = false;
                                }
                                currentFieldData.Selected = currentChecked;
                            }
                        }
                        else {
                            formFieldsDatas[parseInt(x.toString(), 10)].Selected = field.isChecked;
                        }
                    }
                    else if (field.type === 'RadioButton') {
                        formFieldsDatas[parseInt(x.toString(), 10)].Selected = field.isSelected;
                    }
                    else if (field.type === 'DropDown') {
                        formFieldsDatas[parseInt(x.toString(), 10)].Value = field.value;
                    }
                    else if (field.type === 'ListBox') {
                        formFieldsDatas[parseInt(x.toString(), 10)].Value = field.value;
                    }
                }
            }
            this.pdfViewerBase.setItemInSessionStorage(formFieldsDatas, '_formfields');
        }
    };
    /**
     * @param {any} event - It describes about the form fields event
     * @deprecated - This API is obsolete. Use `focusFormField` instead.
     * @returns {void}
     */
    FormDesigner.prototype.focusFormFields = function (event) {
        var currentTarget = event.target;
        // Number / percent / special fields show the formatted value only while not editing.
        // On focus the input goes back to the original unformatted value for easier editing.
        this.restoreAfDisplayOnFocus(currentTarget);
        if (currentTarget || currentTarget.className === 'e-pv-checkbox-outer-div') {
            var colorBorder = (currentTarget.style.borderColor === 'transparent' ? '#000000' : currentTarget.style.borderColor);
            currentTarget.style.boxShadow = '0 0 5px ' + colorBorder;
        }
        if (currentTarget && (currentTarget.className === 'e-pv-radiobtn-container' || currentTarget.className === 'e-pv-radio-btn' || currentTarget.className === 'e-pv-radiobtn-span') && currentTarget.style.borderColor === 'transparent') {
            var colorBorder = (currentTarget.style.borderColor === 'transparent' ? '#000000' : currentTarget.style.borderColor);
            currentTarget.parentElement.style.boxShadow = '0px 0px 5px ' + colorBorder;
        }
        if (currentTarget && (currentTarget.className === 'e-pv-radiobtn-container' || currentTarget.className === 'e-pv-radio-btn' || currentTarget.className === 'e-pv-radiobtn-span')) {
            currentTarget.parentElement.style.boxShadow = currentTarget.style.borderColor + '0px 0px 5px ' + currentTarget.style.borderWidth;
        }
        if (currentTarget.classList.contains('e-pv-datetime-text')) {
            currentTarget.style.boxShadow = 'none';
            var colorBorder = (currentTarget.parentElement.style.borderColor === 'transparent' ? '#000000' : currentTarget.parentElement.style.borderColor);
            currentTarget.parentElement.style.boxShadow = '0 0 5px ' + colorBorder;
        }
    };
    /**
     * @param {Event} event - It describes about the form fields event
     *
     * @returns {void}
     */
    FormDesigner.prototype.focusFormField = function (event) {
        var currentTarget = event.target;
        // Number / percent / special fields show the formatted value only while not editing.
        // On focus the input goes back to the original unformatted value for easier editing.
        this.restoreAfDisplayOnFocus(currentTarget);
        if (currentTarget || currentTarget.className === 'e-pv-checkbox-outer-div') {
            var colorBorder = (currentTarget.style.borderColor === 'transparent' ? '#000000' : currentTarget.style.borderColor);
            currentTarget.style.boxShadow = '0 0 5px ' + colorBorder;
        }
        if (currentTarget && (currentTarget.className === 'e-pv-radiobtn-container' || currentTarget.className === 'e-pv-radio-btn' || currentTarget.className === 'e-pv-radiobtn-span') && currentTarget.style.borderColor === 'transparent') {
            var colorBorder = (currentTarget.style.borderColor === 'transparent' ? '#000000' : currentTarget.style.borderColor);
            currentTarget.parentElement.style.boxShadow = '0px 0px 5px ' + colorBorder;
        }
        if (currentTarget && (currentTarget.className === 'e-pv-radiobtn-container' || currentTarget.className === 'e-pv-radio-btn' || currentTarget.className === 'e-pv-radiobtn-span')) {
            currentTarget.parentElement.style.boxShadow = currentTarget.style.borderColor + '0px 0px 5px ' + currentTarget.style.borderWidth;
        }
        if (currentTarget.classList.contains('e-pv-datetime-text')) {
            currentTarget.style.boxShadow = 'none';
            var colorBorder = (currentTarget.parentElement.style.borderColor === 'transparent' ? '#000000' : currentTarget.parentElement.style.borderColor);
            currentTarget.parentElement.style.boxShadow = '0 0 5px ' + colorBorder;
        }
    };
    /**
     * @param {any} event - It describes about the form fields event
     * @deprecated - This API is obsolete. Use `blurFormField` instead.
     * @returns {void}
     */
    FormDesigner.prototype.blurFormFields = function (event) {
        var currentTarget = event.target;
        currentTarget.style.boxShadow = '';
        if (currentTarget.type === 'radio' && currentTarget.style.borderColor === 'transparent') {
            var colorBorder = (currentTarget.style.borderColor === 'transparent' ? '#000000' : currentTarget.style.borderColor);
            currentTarget.parentElement.style.boxShadow = '0px 0px 0px ' + colorBorder;
        }
        if (currentTarget.type === 'radio') {
            currentTarget.parentElement.style.boxShadow = currentTarget.style.borderColor + '0px 0px 0px ' + currentTarget.style.borderWidth;
        }
        // DateTime composite typed-input validation (designer fill state).
        if (currentTarget && currentTarget.classList && currentTarget.classList.contains('e-pv-datetime-text') &&
            this.pdfViewer.formFieldsModule) {
            currentTarget.parentElement.style.boxShadow = '';
            this.pdfViewer.formFieldsModule.validateDateTimeTextOnBlur(currentTarget);
        }
        else {
            this.applyAfFormatOnBlur(currentTarget);
        }
    };
    FormDesigner.prototype.isServerMode = function () {
        return !!(this.pdfViewer.serviceUrl);
    };
    FormDesigner.prototype.fieldModelForInput = function (input) {
        if (!input || !input.id) {
            return null;
        }
        var id = input.id.split('_')[0];
        var table = this.pdfViewer.nameTable;
        return table && table["" + id] ? table["" + id] : null;
    };
    FormDesigner.prototype.normalizeTextBoxActions = function (sourceActions) {
        if (!sourceActions) {
            return null;
        }
        var pair = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .inferActionPair */ .vD)((0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .readActionScript */ .mA)(sourceActions, 'format'), (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .readActionScript */ .mA)(sourceActions, 'keyPressed'));
        var actions = {};
        if (pair.format) {
            actions.format = sourceActions.format && sourceActions.format.script
                ? __assign({}, sourceActions.format, { action: sourceActions.format.action || 'JavaScript', script: pair.format }) : { action: 'JavaScript', script: pair.format };
        }
        else if (sourceActions.format) {
            actions.format = sourceActions.format;
        }
        if (pair.keyPressed) {
            actions.keyPressed = sourceActions.keyPressed && sourceActions.keyPressed.script
                ? __assign({}, sourceActions.keyPressed, { action: sourceActions.keyPressed.action || 'JavaScript', script: pair.keyPressed }) : { action: 'JavaScript', script: pair.keyPressed };
        }
        else if (sourceActions.keyPressed) {
            actions.keyPressed = sourceActions.keyPressed;
        }
        return actions;
    };
    FormDesigner.prototype.onAfKeyDown = function (event) {
        var input = event.target;
        if (!input || !(0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .shouldRunFormat */ .Gc)(this.fieldModelForInput(input), this.isServerMode())) {
            return;
        }
        if ((0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .shouldBlockKey */ .qJ)((0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .fieldConfig */ .lg)(this.fieldModelForInput(input)), event.key)) {
            event.preventDefault();
        }
    };
    FormDesigner.prototype.onAfInput = function (event) {
        var input = event.target;
        if (!input || input.dataset.skipKeystroke === '1') {
            return;
        }
        var field = this.fieldModelForInput(input);
        if (!(0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .shouldRunFormat */ .Gc)(field, this.isServerMode())) {
            return;
        }
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .fieldConfig */ .lg)(field);
        if ((0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .isSpecialPreset */ .tN)(config)) {
            // The preset mask is not applied while typing. Only the digits are kept
            // and the value is capped at the digit count the preset accepts.
            var digits = (input.value || '').replace(/\D/g, '').slice(0, (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .specialMaxDigits */ .Qn)(config));
            input.value = digits;
            input.dataset.afLast = digits;
            field.value = digits;
            return;
        }
        if (config.mask) {
            this.onAfMaskInput(input, field, config);
            return;
        }
        var previous = input.dataset.afLast != null ? input.dataset.afLast : (field.value || '');
        var result = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .applyKeystroke */ .g2)(config, previous, 0, previous.length, input.value, false);
        if (!result.accepted) {
            input.value = result.display != null ? result.display : previous;
            return;
        }
        input.dataset.afLast = result.value;
        if (result.display != null) {
            input.value = result.display;
        }
        field.value = result.value;
        // "Use red text" for negative numbers must follow the value while editing.
        // The colour was set on focus/blur; recompute here so a typed non-negative
        // value clears the red without waiting for focus-out (and vice versa).
        var baseColor = (field.color || field.FontColor || field.fontColor || '');
        var formattedColor = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .formatValue */ .Fl)(config, result.value);
        input.style.color = formattedColor.color || baseColor;
    };
    /**
     * Applies an arbitrary mask to a keystroke of a formatted text box.
     *
     * The candidate is rebuilt from the logical value, the inserted text and the
     * selection range. A character that does not satisfy the placeholder of its
     * slot is rejected and the last accepted display is restored.
     *
     * @param {HTMLInputElement} input - text input
     * @param {any} field - field model
     * @param {AfFormatConfig} config - parsed AF config
     * @returns {void}
     * @private
     */
    FormDesigner.prototype.onAfMaskInput = function (input, field, config) {
        var logical = input.dataset.afLast != null ? input.dataset.afLast : (field.value || '');
        var display = input.dataset.afDisplay != null ? input.dataset.afDisplay : input.value;
        var result = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .applyMaskKeystroke */ .g8)(config, logical, display, input.value, input.selectionStart, input.selectionEnd, false);
        if (!result.accepted) {
            this.showMaskValidationError(config.mask);
            input.value = result.display != null ? result.display : display;
            return;
        }
        input.dataset.afLast = result.value;
        input.dataset.afDisplay = result.display != null ? result.display : result.value;
        if (result.display != null) {
            input.value = result.display;
        }
        field.value = result.value;
    };
    /**
     * Restores the original unformatted value of a formatted text box on focus.
     *
     * Number, percent and special fields keep the logical value in `dataset.afLast` while
     * the input shows the formatted display string. The formatted string is the resting
     * state only, so focusing the field swaps the input back to the original value to
     * make editing easier. The value is display only - the field model and the logical
     * value are left untouched.
     *
     * @param {HTMLInputElement} input - text input
     * @returns {void}
     * @private
     */
    FormDesigner.prototype.restoreAfDisplayOnFocus = function (input) {
        if (!input || input.dataset.afLast == null) {
            return;
        }
        var field = this.fieldModelForInput(input);
        if (!(0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .shouldRunFormat */ .Gc)(field, this.isServerMode())) {
            return;
        }
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .fieldConfig */ .lg)(field);
        // The prior logical value is the value stored on the field before the
        // current edit session. A blur that fails validation restores to this
        // value so a half-typed edit never corrupts the stored value.
        input.dataset.afMaskPrior = input.dataset.afLast;
        // An arbitrary mask has no unformatted view. The literals belong to the
        // field, so the masked display is restored instead of the logical value.
        input.value = config.mask
            ? (input.dataset.afDisplay != null ? input.dataset.afDisplay : input.dataset.afLast)
            : input.dataset.afLast;
        var baseColor = (field.color || field.FontColor || field.fontColor || '');
        // The formatted display is replaced by the raw logical value on focus, but the color
        // belongs to the format and not to the display string. A "Use red text" format keeps
        // its red color while the field shows the logical value.
        var formatted = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .formatValue */ .Fl)(config, input.dataset.afLast);
        input.style.color = formatted.color || baseColor;
    };
    /**
     * Whether the user cleared the field. An empty value is a deliberate action
     * and not a format violation, so it is committed as an empty field and never
     * raises a validation error.
     *
     * @param {HTMLInputElement} input - text input
     * @returns {boolean} true when the field holds no value
     * @private
     */
    FormDesigner.prototype.isAfValueCleared = function (input) {
        if (!input) {
            return true;
        }
        var typed = input.value == null ? '' : String(input.value);
        if (typed.trim() === '') {
            return true;
        }
        // The preset keeps only the digits, so a value that holds no digit is a
        // cleared field even when the input still shows a separator.
        return !(/\d/.test(typed));
    };
    FormDesigner.prototype.applyAfFormatOnBlur = function (input) {
        if (!input) {
            return;
        }
        var field = this.fieldModelForInput(input);
        if (!(0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .shouldRunFormat */ .Gc)(field, this.isServerMode())) {
            return;
        }
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .fieldConfig */ .lg)(field);
        if ((0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .isSpecialPreset */ .tN)(config)) {
            var commit = this.validateSpecialPresetOnBlur(input, config);
            if (!commit.valid) {
                return;
            }
            input.dataset.afLast = commit.logical;
            input.value = commit.text;
            field.value = commit.logical;
            input.style.color = field.color || '';
            return;
        }
        var logical = input.dataset.afLast != null ? input.dataset.afLast : input.value;
        if (config.mask) {
            // The arbitrary mask is applied while typing. On blur the masked display
            // stays and the logical value is committed to the field model. A value
            // that does not fill every placeholder of the mask must surface a
            // validation error so the user can correct it.
            var prior = input.dataset.afMaskPrior != null
                ? input.dataset.afMaskPrior
                : (input.dataset.afLast != null
                    ? input.dataset.afLast
                    : (field.value || ''));
            var commit = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .validateMaskOnCommit */ .FP)(config, logical, prior);
            if (!commit.valid && !this.isAfValueCleared(input)) {
                this.showMaskValidationError(commit.expected);
                // The value is reverted to the value the field held before this
                // edit session, so a failed validation never leaves the wrong
                // input in the field.
                this.restoreAfPriorValue(input);
                return;
            }
            input.dataset.afLast = commit.logical != null ? commit.logical : logical;
            input.dataset.afDisplay = commit.text;
            input.value = commit.text;
            field.value = input.dataset.afLast;
            return;
        }
        var check = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .applyKeystroke */ .g2)(config, logical, logical.length, logical.length, '', true);
        var committed = check.accepted ? check.value : (input.dataset.afLast || '');
        var formatted = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .formatValue */ .Fl)(config, committed);
        if (formatted.rejected) {
            input.value = input.dataset.afLast || '';
            field.value = input.dataset.afLast || '';
            return;
        }
        input.dataset.afLast = formatted.logical != null ? formatted.logical : committed;
        input.value = formatted.text;
        field.value = input.dataset.afLast;
        input.style.color = formatted.color || field.color || '';
    };
    /**
     * Surfaces the arbitrary-mask validation popup. Mirrors the popup
     * pattern used by validateSpecialPresetOnBlur so the user sees a
     * consistent error for both AFSpecial preset and arbitrary-mask fields.
     *
     * @param {string} mask - the mask string the typed value failed to match
     * @returns {void}
     * @private
     */
    FormDesigner.prototype.showMaskValidationError = function (mask) {
        this.pdfViewer.showNotificationDialog = false;
        this.pdfViewer.showNotificationPopup("The value entered does not match the format of the field \"" + mask + "\".");
        this.pdfViewer.showNotificationDialog = true;
    };
    /**
     * Validates the value of an AFSpecial preset field when it loses focus.
     *
     * The value keeps the digits the user typed while the field was focused. On blur
     * the digit count is validated against the preset (ZIP 5, ZIP+4 9, Phone 10 or 7,
     * SSN 9). A value that does not match raises a validation error and the typed
     * digits are kept so the user can correct the value.
     *
     * @param {HTMLInputElement} input - text input
     * @param {AfFormatConfig} config - parsed AF config
     * @returns {AfSpecialCommit} the commit result
     * @private
     */
    FormDesigner.prototype.validateSpecialPresetOnBlur = function (input, config) {
        var typed = input.value == null ? '' : String(input.value);
        var commit = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .validateSpecialValue */ .DU)(config, typed);
        if (!commit.valid) {
            // The mask is not applied. The value is reverted to the value the
            // field held before this edit session, so a failed validation never
            // leaves the wrong input in the field.
            this.restoreAfPriorValue(input);
            this.pdfViewer.showNotificationDialog = false;
            this.pdfViewer.showNotificationPopup('The value entered does not match the format of the field [' + commit.expected + '].');
            this.pdfViewer.showNotificationDialog = true;
        }
        return commit;
    };
    /**
     * Reverts a formatted text box to the value it held before the current edit
     * session. The prior value is captured on focus; when it is not available the
     * value stored on the field model is used. The input, the format cache and the
     * field model are restored together so the display and the stored value agree.
     *
     * @param {HTMLInputElement} input - text input
     * @returns {void}
     * @private
     */
    FormDesigner.prototype.restoreAfPriorValue = function (input) {
        if (!input) {
            return;
        }
        var field = this.fieldModelForInput(input);
        var prior = input.dataset.afMaskPrior != null
            ? input.dataset.afMaskPrior
            : (field && field.value != null ? String(field.value) : '');
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .fieldConfig */ .lg)(field);
        // The prior value is the logical value. The display is rebuilt from it so
        // a masked field shows the mask again and a preset field shows its pattern.
        var display = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .formatValue */ .Fl)(config, prior);
        input.value = display.text;
        input.dataset.afLast = display.logical != null ? display.logical : prior;
        input.dataset.afDisplay = display.text;
        if (field) {
            field.value = input.dataset.afLast;
        }
    };
    FormDesigner.prototype.commitAfValue = function (input) {
        if (!input) {
            return '';
        }
        var field = this.fieldModelForInput(input);
        if (field && (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .shouldRunFormat */ .Gc)(field, this.isServerMode()) && input.dataset.afLast != null) {
            return input.dataset.afLast;
        }
        return input.value;
    };
    FormDesigner.prototype.applyProgrammaticAfValue = function (inputElement, field) {
        if (!inputElement || !field || !(0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .shouldRunFormat */ .Gc)(field, this.isServerMode())) {
            return;
        }
        var input = inputElement;
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .fieldConfig */ .lg)(field);
        var logical = field.value == null ? '' : String(field.value);
        input.dataset.afLast = logical;
        input.dataset.afDisplay = logical;
        input.dataset.skipKeystroke = '1';
        if (typeof document !== 'undefined' && document.activeElement !== input) {
            if ((0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .isSpecialPreset */ .tN)(config)) {
                // The preset mask is the resting state of the field.
                var commit = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .validateSpecialValue */ .DU)(config, logical);
                input.dataset.afLast = commit.logical;
                input.value = commit.valid ? commit.text : logical;
            }
            else {
                var formatted = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .formatValue */ .Fl)(config, logical);
                input.value = formatted.text;
                input.style.color = formatted.color || field.color || '';
            }
            input.dataset.afDisplay = input.value;
        }
        input.dataset.skipKeystroke = '';
    };
    /**
     * @param {Event} event - It describes about the form fields event
     *
     * @returns {void}
     */
    FormDesigner.prototype.blurFormField = function (event) {
        var currentTarget = event.target;
        currentTarget.style.boxShadow = '';
        if (currentTarget.type === 'radio' && currentTarget.style.borderColor === 'transparent') {
            var colorBorder = (currentTarget.style.borderColor === 'transparent' ? '#000000' : currentTarget.style.borderColor);
            currentTarget.parentElement.style.boxShadow = '0px 0px 0px ' + colorBorder;
        }
        if (currentTarget.type === 'radio') {
            currentTarget.parentElement.style.boxShadow = currentTarget.style.borderColor + '0px 0px 0px ' + currentTarget.style.borderWidth;
        }
        // DateTime composite typed-input validation (designer fill state).
        if (currentTarget && currentTarget.classList && currentTarget.classList.contains('e-pv-datetime-text') &&
            this.pdfViewer.formFieldsModule) {
            currentTarget.parentElement.style.boxShadow = '';
            this.pdfViewer.formFieldsModule.validateDateTimeTextOnBlur(currentTarget);
        }
        else {
            // AF format commit (Number / Percentage / Special). The DateTime composite owns
            // its own commit, so every other field type commits the AF format here.
            // Mirrors the viewer-fill path in form-fields.ts.
            this.applyAfFormatOnBlur(currentTarget);
        }
    };
    FormDesigner.prototype.setTextBoxFontStyle = function (fontStyle) {
        return { isBold: (fontStyle & _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Bold) === _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Bold,
            isItalic: (fontStyle & _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Italic) === _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Italic,
            isStrikeout: (fontStyle & _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Strikethrough) === _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Strikethrough,
            isUnderline: (fontStyle & _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Underline) === _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Underline };
    };
    /**
     * Adds form field to the PDF page.
     *
     * @param {FormFieldType} formFieldType - It describes about the form field type
     * @param {TextFieldSettings} options - It describes about the options
     * @param {boolean} isCollection - It describes about the isCollection
     * @param {string} id - It describes about the id
     * @returns {HTMLElement} - html element
     */
    FormDesigner.prototype.addFormField = function (formFieldType, options, isCollection, id) {
        var HTMLElement = this.addField(formFieldType, options, isCollection, id, true);
        (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.initializeTelemetryFeature)('Form Field Add/Edit', 'PDFViewer');
        return HTMLElement;
    };
    /**
     * Adds form field to the PDF page.
     *
     * @param {FormFieldType} formFieldType - It describes about the form field type
     * @param {TextFieldSettings} options - It describes about the options
     * @param {boolean} isCollection - It describes about the isCollection
     * @param {string} id - It describes about the id
     * @param {boolean} isAddedProgrammatically - It describes about the isAddedProgrammatically
     * @private
     * @returns {HTMLElement} - html element
     */
    FormDesigner.prototype.addField = function (formFieldType, options, isCollection, id, isAddedProgrammatically) {
        var _this = this;
        var obj = {
            thickness: 1, bounds: { x: options.bounds.X, y: options.bounds.Y, width: options.bounds.Width, height: options.bounds.Height },
            fontFamily: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fontFamily) ? options.fontFamily : 'Helvetica', fontSize: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fontSize) ? options.fontSize : 10,
            color: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.color) ? options.color : 'black', backgroundColor: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.backgroundColor) ? options.backgroundColor : '#daeaf7ff',
            alignment: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.alignment) ? options.alignment : 'left', isReadonly: options.isReadOnly ? options.isReadOnly : false, rotateAngle: options.rotateAngle ? options.rotateAngle : options.rotationAngle, isTransparent: options.isTransparent, insertSpaces: options.insertSpaces, isChecked: options.isChecked, isMultiline: options.isMultiline, isSelected: options.isSelected, options: options.options, selectedIndex: options.selectedIndex, signatureIndicatorSettings: options.signatureIndicatorSettings, signatureType: options.signatureType, zIndex: options.zIndex
        };
        obj.customData = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.customData) ? options.customData : {};
        obj.fontStyle = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fontStyle) ? options.fontStyle : 'None';
        obj.visibility = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.visibility) ? options.visibility : 'visible';
        obj.value = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.value) ? options.value : '';
        obj.isRequired = options.isRequired ? options.isRequired : false;
        obj.isPrint = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isPrint) ? options.isPrint : true;
        obj.pageNumber = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.pageNumber) ? options.pageNumber : this.pdfViewerBase.currentPageNumber;
        obj.pageIndex = obj.pageNumber - 1;
        obj.font = options.font;
        obj.id = id;
        if (isCollection || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(isCollection)) {
            this.setFormFieldIndex();
        }
        switch (formFieldType) {
            case 'Textbox':
                obj.formFieldAnnotationType = formFieldType;
                obj.isMultiline = options.isMultiline;
                obj.name = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) ? options.name : 'Textbox' + this.formFieldIndex;
                obj.insertSpaces = options.insertSpaces;
                obj.maxLength = options.maxLength;
                obj.thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.thickness) ? options.thickness : 1;
                obj.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.borderColor) ? options.borderColor : '#303030';
                // eslint-disable-next-line no-case-declarations
                var textOpts = options;
                // eslint-disable-next-line no-case-declarations
                var isDateField = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textOpts.isDateField) ? textOpts.isDateField :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isDateField) ?
                        options.isDateField : false);
                obj.isDateField = isDateField;
                if (isDateField) {
                    var sourceActions = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textOpts.actions) ? textOpts.actions :
                        options.actions;
                    var sourceScript = this.pdfViewerBase.getActionsFormatScript(sourceActions);
                    // Derive date/time sub-type from the format script only;
                    // the legacy `type` field has been removed.
                    var isTimeField = !!(sourceScript && /AFTime_Format(?:Ex)?\s*\(/i.test(sourceScript));
                    obj.isMultiline = false;
                    if (sourceScript !== '') {
                        var normalizedFormat = sourceActions && sourceActions.format
                            ? __assign({}, sourceActions.format, { action: sourceActions.format.action || 'JavaScript', script: sourceScript }) : { script: sourceScript };
                        var keyScript = this.pdfViewerBase.getActionsKeyPressedScript(sourceActions);
                        obj.actions = {
                            format: normalizedFormat,
                            keyPressed: keyScript ? { action: 'JavaScript', script: keyScript } : (sourceActions && sourceActions.keyPressed)
                        };
                    }
                    else {
                        var defaultScript = isTimeField ?
                            'AFTime_FormatEx("h:MM tt")' : FormDesigner.defaultDateTimeFormatScript;
                        obj.actions = {
                            format: { script: defaultScript }
                        };
                    }
                }
                else {
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textOpts.actions) || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.actions)) {
                        var sourceActions = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textOpts.actions) ? textOpts.actions :
                            options.actions;
                        obj.actions = this.normalizeTextBoxActions(sourceActions);
                    }
                    else {
                        obj.actions = null;
                    }
                }
                if (options.font) {
                    obj.font = options.font;
                }
                else if (this.pdfViewer.textFieldSettings.fontStyle) {
                    obj.font = this.setTextBoxFontStyle(this.pdfViewer.textFieldSettings.fontStyle);
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.value) || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.value)) {
                    var maxLen = obj.maxLength;
                    var val = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.value) ? options.value : obj.value;
                    obj.value = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(maxLen) && maxLen > 0) ? val.substring(0, maxLen) : val;
                }
                break;
            case 'Password':
                obj.formFieldAnnotationType = 'PasswordField';
                obj.name = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) ? options.name : 'Password' + this.formFieldIndex;
                obj.maxLength = options.maxLength;
                obj.thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.thickness) ?
                    options.thickness : 1;
                obj.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.borderColor) ? options.borderColor : '#303030';
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.value) || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.value)) {
                    var maxLenPwd = obj.maxLength;
                    var pwdVal = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.value) ? options.value : obj.value;
                    obj.value = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(maxLenPwd) && maxLenPwd > 0) ? pwdVal.substring(0, maxLenPwd) : pwdVal;
                }
                break;
            case 'DropDown':
                obj.formFieldAnnotationType = 'DropdownList';
                obj.name = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) ? options.name : 'Dropdown' + this.formFieldIndex;
                obj.options = options.options ? options.options : [];
                for (var i = 0; i < this.pdfViewer.formFieldCollection.length; i++) {
                    var formField = this.pdfViewer.formFieldCollection[parseInt(i.toString(), 10)];
                    if (formField.formFieldAnnotationType === 'DropdownList' && formField.name === obj.name) {
                        obj.options = formField.options;
                        break;
                    }
                }
                obj.selectedIndex = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.selectedIndex) ? options.selectedIndex : [0];
                obj.thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.thickness) ?
                    options.thickness : 1;
                obj.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.borderColor) ? options.borderColor : '#303030';
                if (options.font) {
                    obj.font = options.font;
                }
                else if (this.pdfViewer.DropdownFieldSettings.fontStyle) {
                    obj.font = this.setTextBoxFontStyle(this.pdfViewer.DropdownFieldSettings.fontStyle);
                }
                break;
            case 'ListBox':
                obj.formFieldAnnotationType = formFieldType;
                obj.name = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) ? options.name : 'List Box' + this.formFieldIndex;
                obj.options = options.options ? options.options : [];
                for (var i = 0; i < this.pdfViewer.formFieldCollection.length; i++) {
                    var formField = this.pdfViewer.formFieldCollection[parseInt(i.toString(), 10)];
                    if (formField.formFieldAnnotationType === formFieldType && formField.name === obj.name) {
                        obj.options = formField.options;
                        break;
                    }
                }
                obj.selectedIndex = options.selectedIndex;
                obj.thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.thickness) ?
                    options.thickness : 1;
                obj.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.borderColor) ? options.borderColor : '#303030';
                if (options.font) {
                    obj.font = options.font;
                }
                else if (this.pdfViewer.listBoxFieldSettings.fontStyle) {
                    obj.font = this.setTextBoxFontStyle(this.pdfViewer.listBoxFieldSettings.fontStyle);
                }
                break;
            case 'Barcode': {
                obj.formFieldAnnotationType = 'BarcodeField';
                obj.bounds = { x: options.bounds.X, y: options.bounds.Y, width: options.bounds.Width, height: options.bounds.Height };
                obj.name = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) ? options.name : 'Barcode' + this.formFieldIndex;
                obj.tooltip = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.tooltip) ? options.tooltip : '';
                obj.symbology = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.symbology) ?
                    options.symbology : _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeSymbology */ .SW.PDF417;
                obj.xDimension = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.xDimension) ?
                    options.xDimension : 4;
                obj.errorCorrectionLevel = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.errorCorrectionLevel) ?
                    options.errorCorrectionLevel : _base_types__WEBPACK_IMPORTED_MODULE_8__/* .Pdf417ErrorCorrectionLevel */ .TI.Level5;
                obj.valueFormat = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.valueFormat) ?
                    options.valueFormat : _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeValueFormat */ .Ty.TabDelimited;
                obj.fields = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fields) ?
                    options.fields : [];
                obj.includeFieldNames = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.includeFieldNames) ?
                    options.includeFieldNames : true;
                obj.compressData = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.compressData) ?
                    options.compressData : false;
                obj.customValue = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.customValue) ?
                    options.customValue : '';
                obj.caption = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.caption) ?
                    options.caption : '';
                break;
            }
            case 'CheckBox':
                obj.formFieldAnnotationType = 'Checkbox';
                obj.bounds = { x: options.bounds.X, y: options.bounds.Y, width: options.bounds.Width, height: options.bounds.Height };
                obj.backgroundColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.backgroundColor) ? options.backgroundColor : '#daeaf7ff';
                obj.isReadonly = options.isReadOnly ? options.isReadOnly : false;
                obj.name = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) ? options.name : 'Check Box' + this.formFieldIndex;
                obj.isChecked = options.isChecked ? options.isChecked : false;
                obj.visibility = options.visibility ? options.visibility : 'visible';
                obj.isRequired = options.isRequired ? options.isRequired : false;
                obj.thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.thickness) ?
                    options.thickness : 1;
                obj.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.borderColor) ? options.borderColor : '#303030';
                if (isAddedProgrammatically) {
                    var groupFields = this.pdfViewer.formFieldCollections.filter(function (f) {
                        return (f.type === 'CheckBox' || f.type === 'Checkbox') && f.name === obj.name && f.value === obj.value;
                    });
                    groupFields.forEach(function (f) {
                        if (f.isChecked) {
                            obj.isChecked = true;
                        }
                        else if (obj.isChecked) {
                            f.isChecked = true;
                            var checkboxElement = document.getElementById(f.id + '_input');
                            checkboxElement.firstElementChild.classList.remove('e-pv-cb-uncheck');
                            checkboxElement.firstElementChild.classList.add('e-pv-checkbox-span', 'e-pv-cb-check');
                            var tickSvg = checkboxElement.firstElementChild ?
                                checkboxElement.firstElementChild.querySelector('.e-pv-checkbox-tick-svg') :
                                null;
                            if (tickSvg) {
                                tickSvg.style.display = 'block';
                            }
                        }
                        var base = _this.pdfViewerBase.formFieldCollection.find(function (ff) { return (ff.FormField && ff.FormField.id.split('_')[0] === f.id); });
                        if (base && base.FormField) {
                            base.FormField.isChecked = f.isChecked;
                            _this.updateFormFieldCollections(base.FormField);
                            _this.pdfViewer.nameTable[f.id].isChecked = f.isChecked;
                            _this.pdfViewer.nameTable[f.id].isSelected = f.isChecked;
                        }
                    });
                }
                break;
            case 'RadioButton':
                obj.formFieldAnnotationType = formFieldType;
                obj.bounds = { x: options.bounds.X, y: options.bounds.Y, width: options.bounds.Width, height: options.bounds.Height };
                obj.backgroundColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.backgroundColor) ? options.backgroundColor : '#daeaf7ff';
                obj.isReadonly = options.isReadOnly ? options.isReadOnly : false;
                obj.name = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) ? options.name : 'Radio Button' + this.formFieldIndex;
                obj.isSelected = options.isSelected ? options.isSelected : false;
                obj.visibility = options.visibility ? options.visibility : 'visible';
                obj.isRequired = options.isRequired ? options.isRequired : false;
                obj.thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.thickness) ?
                    options.thickness : 1;
                obj.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.borderColor) ? options.borderColor : '#303030';
                obj.isUnisonSelected = options.isUnisonSelected;
                break;
            case 'SignatureField': {
                obj.formFieldAnnotationType = formFieldType;
                obj.bounds = { x: options.bounds.X, y: options.bounds.Y, width: options.bounds.Width, height: options.bounds.Height };
                obj.isReadonly = this.pdfViewer.signatureFieldSettings.isReadOnly ? this.pdfViewer.signatureFieldSettings.isReadOnly :
                    (options.isReadOnly ? options.isReadOnly : false);
                obj.backgroundColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.backgroundColor) ?
                    _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.setTransparencyToHex(this.colorNametoHashValue(options.backgroundColor)) : obj.isReadonly ? 'trasnparent' : '#daeaf7ff';
                obj.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.borderColor) ?
                    options.borderColor : '#303030';
                obj.fontSize = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fontSize) ?
                    options.fontSize : 10;
                obj.fontStyle = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fontStyle) ? options.fontStyle : 'None';
                obj.name = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) ? options.name : 'Signature' + this.formFieldIndex;
                obj.isRequired = options.isRequired ? options.isRequired : false;
                obj.thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.thickness) ? options.thickness : 1;
                var indicatorSettings = options.signatureIndicatorSettings ?
                    options.signatureIndicatorSettings :
                    (options.initialIndicatorSettings ?
                        options.initialIndicatorSettings : this.pdfViewer.signatureFieldSettings.
                        signatureIndicatorSettings);
                obj.signatureIndicatorSettings = indicatorSettings ? { opacity: indicatorSettings.opacity ? indicatorSettings.opacity : 1,
                    backgroundColor: indicatorSettings.backgroundColor ? indicatorSettings.backgroundColor : 'orange',
                    width: indicatorSettings.width ? indicatorSettings.width : 19,
                    height: indicatorSettings.height ? indicatorSettings.height : 10, fontSize: indicatorSettings.fontSize ?
                        indicatorSettings.fontSize : 10,
                    text: indicatorSettings.text ? indicatorSettings.text : null, color: indicatorSettings.color ? indicatorSettings.color : 'black'
                } : null;
                break;
            }
            case 'InitialField': {
                obj.formFieldAnnotationType = formFieldType;
                obj.bounds = { x: options.bounds.X, y: options.bounds.Y, width: options.bounds.Width, height: options.bounds.Height };
                obj.isReadonly = this.pdfViewer.initialFieldSettings.isReadOnly ?
                    this.pdfViewer.initialFieldSettings.isReadOnly : (options.isReadOnly ?
                    options.isReadOnly : false);
                obj.backgroundColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.backgroundColor) ?
                    _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.setTransparencyToHex(this.colorNametoHashValue(options.backgroundColor)) : obj.isReadonly ? 'trasnparent' :
                    '#daeaf7ff';
                obj.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.borderColor) ?
                    options.borderColor : '#303030';
                obj.fontSize = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fontSize) ?
                    options.fontSize : 10;
                obj.thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.thickness) ? options.thickness : 1;
                obj.fontStyle = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fontStyle) ? options.fontStyle : 'None';
                obj.name = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) ? options.name : 'Initial' + this.formFieldIndex;
                obj.isRequired = options.isRequired ?
                    options.isRequired : false;
                obj.isInitialField = true;
                var indicatorSettingsInitial = options.initialIndicatorSettings ?
                    options.initialIndicatorSettings :
                    (options.signatureIndicatorSettings ?
                        options.signatureIndicatorSettings : this.pdfViewer.initialFieldSettings.
                        initialIndicatorSettings);
                obj.signatureIndicatorSettings = indicatorSettingsInitial ? {
                    opacity: indicatorSettingsInitial.opacity ?
                        indicatorSettingsInitial.opacity : 1,
                    backgroundColor: indicatorSettingsInitial.backgroundColor ? indicatorSettingsInitial.backgroundColor : 'orange',
                    width: indicatorSettingsInitial.width ? indicatorSettingsInitial.width : 19,
                    height: indicatorSettingsInitial.height ? indicatorSettingsInitial.height : 10,
                    fontSize: indicatorSettingsInitial.fontSize ? indicatorSettingsInitial.fontSize : 10,
                    text: indicatorSettingsInitial.text ? indicatorSettingsInitial.text : null, color: indicatorSettingsInitial.color ? indicatorSettingsInitial.color : 'black'
                } : null;
                break;
            }
            case 'ButtonField': {
                var buttonOptions = options;
                var buttonDefaults = this.pdfViewer.buttonFieldSettings;
                obj.formFieldAnnotationType = 'Button';
                obj.name = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) ? options.name : 'Button' + this.formFieldIndex;
                // Product lock DEFAULT-100x40: unset/non-positive width/height → 100×40 (Property default stays 0,0,0,0).
                {
                    var b = obj.bounds || {};
                    var w = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(b.width) ? b.width : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(b.Width) ?
                        b.Width : 0);
                    var h = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(b.height) ? b.height : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(b.Height) ?
                        b.Height : 0);
                    var x = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(b.x) ? b.x : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(b.X) ?
                        b.X : 0);
                    var y = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(b.y) ? b.y : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(b.Y) ?
                        b.Y : 0);
                    obj.bounds = {
                        x: x,
                        y: y,
                        width: (w > 0) ? w : 100,
                        height: (h > 0) ? h : 40
                    };
                }
                var caption = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.text) ? buttonOptions.text :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.value) ? buttonOptions.value :
                        (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.value) && obj.value !== '' ? obj.value :
                            (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.name) ? obj.name : '')));
                obj.value = caption;
                obj.fontFamily = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.fontFamily) ? buttonOptions.fontFamily :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonDefaults.fontFamily) ? buttonDefaults.fontFamily : 'Helvetica');
                obj.fontSize = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.fontSize) ? buttonOptions.fontSize :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonDefaults.fontSize) ? buttonDefaults.fontSize : 10);
                obj.color = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.color) ? buttonOptions.color :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonDefaults.color) ? buttonDefaults.color : 'black');
                obj.backgroundColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.backgroundColor) ? buttonOptions.backgroundColor :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonDefaults.backgroundColor) ? buttonDefaults.backgroundColor : '#daeaf7ff');
                obj.alignment = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.alignment) ? buttonOptions.alignment :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonDefaults.alignment) ? buttonDefaults.alignment : 'Center');
                obj.thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.thickness) ? buttonOptions.thickness :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonDefaults.thickness) ? buttonDefaults.thickness : 1);
                obj.borderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.borderColor) ? buttonOptions.borderColor :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonDefaults.borderColor) ? buttonDefaults.borderColor : '#303030');
                obj.isPrint = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isPrint) ? options.isPrint :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonDefaults.isPrint) ? buttonDefaults.isPrint : true);
                if (buttonOptions.font) {
                    obj.font = buttonOptions.font;
                }
                else if (buttonOptions.fontStyle || buttonDefaults.fontStyle) {
                    obj.font = this.setTextBoxFontStyle((buttonOptions.fontStyle || buttonDefaults.fontStyle));
                }
                obj.actions =
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.actions) ? buttonOptions.actions :
                        (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonDefaults.actions) ? buttonDefaults.actions : null);
                break;
            }
        }
        obj.tooltip = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.tooltip) ? options.tooltip : '';
        if (this.pdfViewer.enableCollaborativeEditing) {
            (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .ensureCollaborationId */ .pi)(obj);
        }
        this.setFormFieldIndex();
        var HTMLElement = null;
        if (isCollection) {
            this.addFieldsCollection(obj);
        }
        else {
            HTMLElement = this.drawFormField(obj, isAddedProgrammatically);
        }
        return HTMLElement;
    };
    /**
     * @param {any} node - It describes about the pdf formfield base model
     * @deprecated - This API is obsolete. Use `addFieldsCollection` instead.
     * @returns {void}
     */
    FormDesigner.prototype.addFieldCollection = function (node) {
        if (!Array.isArray(this.pdfViewer.formFieldCollections)) {
            this.pdfViewer.formFieldCollections = [];
        }
        var formField = {
            id: (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .randomId */ .zE)(), name: node.name, value: node.value,
            type: this.getPublicFormFieldType(node.formFieldAnnotationType), isReadOnly: node.isReadonly, fontFamily: node.fontFamily,
            fontSize: node.fontSize, fontStyle: node.fontStyle, color: node.color,
            backgroundColor: node.backgroundColor,
            isMultiline: node.isMultiline,
            alignment: node.alignment, visibility: node.visibility,
            maxLength: node.maxLength, isRequired: node.isRequired,
            isPrint: node.isPrint, isSelected: node.isSelected,
            insertSpaces: node.insertSpaces, isChecked: node.isChecked,
            tooltip: node.tooltip, bounds: node.bounds, thickness: node.thickness,
            pageIndex: node.pageIndex, borderColor: node.borderColor,
            signatureIndicatorSettings: node.signatureIndicatorSettings,
            rotateAngle: node.rotateAngle, isTransparent: node.isTransparent,
            options: node.options, selectedIndex: node.selectedIndex,
            signatureType: node.signatureType,
            zIndex: node.zIndex,
            pageNumber: node.pageNumber, customData: node.customData
        };
        this.applyButtonCollectionExtras(formField, node);
        this.applyBarcodeCollectionExtras(formField, node);
        if (this.pdfViewer.enableCollaborativeEditing) {
            (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .ensureCollaborationId */ .pi)(formField);
            node.customData = formField.customData;
        }
        if (this.pdfViewer.isClearCollections) {
            this.pdfViewer.formFieldCollections = [];
        }
        this.pdfViewer.formFieldCollections.push(formField);
    };
    /**
     * @param {PdfFormFieldBaseModel} node - It describes about the pdf formfield base model
     *
     * @returns {void}
     */
    FormDesigner.prototype.addFieldsCollection = function (node) {
        if (!Array.isArray(this.pdfViewer.formFieldCollections)) {
            this.pdfViewer.formFieldCollections = [];
        }
        var formField = {
            id: (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .randomId */ .zE)(), name: node.name, value: node.value,
            type: this.getPublicFormFieldType(node.formFieldAnnotationType), isReadOnly: node.isReadonly, fontFamily: node.fontFamily,
            fontSize: node.fontSize, fontStyle: node.fontStyle, color: node.color,
            backgroundColor: node.backgroundColor,
            isMultiline: node.isMultiline,
            alignment: node.alignment, visibility: node.visibility,
            maxLength: node.maxLength, isRequired: node.isRequired,
            isPrint: node.isPrint, isSelected: node.isSelected,
            insertSpaces: node.insertSpaces, isChecked: node.isChecked,
            tooltip: node.tooltip, bounds: node.bounds, thickness: node.thickness,
            pageIndex: node.pageIndex, borderColor: node.borderColor,
            signatureIndicatorSettings: node.signatureIndicatorSettings,
            rotateAngle: node.rotateAngle, isTransparent: node.isTransparent,
            options: node.options, selectedIndex: node.selectedIndex,
            signatureType: node.signatureType,
            zIndex: node.zIndex,
            pageNumber: node.pageNumber, customData: node.customData
        };
        this.applyButtonCollectionExtras(formField, node);
        this.applyBarcodeCollectionExtras(formField, node);
        if (this.pdfViewer.enableCollaborativeEditing) {
            (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .ensureCollaborationId */ .pi)(formField);
            node.customData = formField.customData;
        }
        if (this.pdfViewer.isClearCollections) {
            this.pdfViewer.formFieldCollections = [];
        }
        this.pdfViewer.formFieldCollections.push(formField);
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - It describes about the pdf formfield base model
     * @param {boolean} isAddedProgrammatically - It describes about the isAddedProgrammatically
     * @param {boolean} action - It describes about the action
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.drawFormField = function (obj, isAddedProgrammatically, action) {
        if (!Array.isArray(this.pdfViewer.formFieldCollections)) {
            this.pdfViewer.formFieldCollections = [];
        }
        if (!Array.isArray(this.pdfViewer.formFieldCollection)) {
            this.pdfViewer.formFieldCollection = [];
        }
        var node = this.pdfViewer.add(obj);
        var index = this.pdfViewer.formFieldCollections.findIndex(function (el) { return el.id === node.id; });
        var data;
        if (index > -1) {
            data = this.pdfViewer.formFieldCollections[parseInt(index.toString(), 10)];
            if (this.isFormFieldUpdated) {
                this.updateNodeBasedOnCollections(node, data);
            }
        }
        var formFieldIndex = this.pdfViewer.formFieldCollection.findIndex(function (el) { return el.id === node.id; });
        if (formFieldIndex < 0) {
            this.pdfViewer.formFieldCollection.push(node);
        }
        else if (formFieldIndex > -1) {
            this.pdfViewer.formFieldCollection[parseInt(formFieldIndex.toString(), 10)] = node;
        }
        var formField = {
            id: node.id, name: node.name, value: node.value,
            type: this.getPublicFormFieldType(node.formFieldAnnotationType), isReadOnly: node.isReadonly, fontFamily: node.fontFamily,
            fontSize: node.fontSize, fontStyle: node.fontStyle, color: node.color,
            backgroundColor: node.backgroundColor,
            isMultiline: node.isMultiline,
            alignment: node.alignment, visibility: node.visibility,
            maxLength: node.maxLength, isRequired: node.isRequired,
            isPrint: node.isPrint, isSelected: node.isSelected,
            isChecked: node.isChecked, tooltip: node.tooltip,
            bounds: node.bounds, pageIndex: node.pageIndex, thickness: node.thickness,
            borderColor: node.borderColor,
            signatureIndicatorSettings: node.signatureIndicatorSettings,
            insertSpaces: node.insertSpaces, rotateAngle: node.rotateAngle,
            isTransparent: node.isTransparent, options: node.options,
            selectedIndex: node.selectedIndex, signatureType: node.signatureType,
            zIndex: node.zIndex, pageNumber: node.pageNumber,
            customData: node.customData
        };
        // Prefer original designer obj (actions may be dropped when wrapping node via add())
        this.applyButtonCollectionExtras(formField, obj);
        this.applyButtonCollectionExtras(formField, node);
        this.applyBarcodeCollectionExtras(formField, node);
        if (this.pdfViewer.enableCollaborativeEditing) {
            (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .ensureCollaborationId */ .pi)(formField);
            node.customData = formField.customData;
            obj.customData = formField.customData;
        }
        formField.isUnisonSelected = node.isUnisonSelected;
        if (index > -1) {
            this.pdfViewer.formFieldCollections[parseInt(index.toString(), 10)] = formField;
        }
        else {
            this.pdfViewer.formFieldCollections.push(formField);
        }
        var HTMLElement = this.drawHTMLContent(node.formFieldAnnotationType, node.wrapper.children[0], node, obj.pageNumber - 1, this.pdfViewer, null, isAddedProgrammatically, action);
        return HTMLElement;
    };
    /**
     * Update the node value based on the collections
     *
     * @param {PdfFormFieldBaseModel} node - It describes about the node
     * @param {FormFieldModel} data - It describes about the data
     * @returns {void}
     */
    FormDesigner.prototype.updateNodeBasedOnCollections = function (node, data) {
        node.name = data.name;
        node.value = data.value;
        node.isReadonly = data.isReadOnly;
        node.fontFamily = data.fontFamily;
        node.fontSize = data.fontSize;
        node.fontStyle = data.fontStyle.toString();
        node.color = data.color;
        node.backgroundColor = data.backgroundColor;
        node.alignment = data.alignment;
        node.visibility = data.visibility;
        node.maxLength = data.maxLength;
        node.isRequired = data.isRequired;
        node.isPrint = data.isPrint;
        node.isSelected = data.isSelected;
        node.isChecked = data.isChecked;
        node.tooltip = data.tooltip;
        node.thickness = data.thickness;
        node.borderColor = data.borderColor;
        node.customData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(node, data.customData, this.pdfViewer.enableCollaborativeEditing);
        // Keep designer node AA in sync with formFieldCollections (ButtonField GoTo).
        if (data.type === 'ButtonField' || node.formFieldAnnotationType === 'Button') {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data.actions)) {
                node.actions = data.actions;
            }
        }
        if (node.formFieldAnnotationType === 'BarcodeField') {
            node.symbology = data.symbology;
            node.xDimension = data.xDimension;
            node.errorCorrectionLevel = data.errorCorrectionLevel;
            node.valueFormat = data.valueFormat;
            node.fields = data.fields;
            node.includeFieldNames = data.includeFieldNames;
            node.compressData = data.compressData;
            node.customValue = data.customValue;
            node.caption = data.caption;
        }
    };
    /**
     * Set the form field mode to add the form field on user interaction.
     *
     * @param {FormFieldType} formFieldType - It describes about the form field Id
     * @param {Item} options - It describes about the options
     * @returns {void}
     */
    FormDesigner.prototype.setFormFieldMode = function (formFieldType, options) {
        (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.initializeTelemetryFeature)('Form Field Add/Edit', 'PDFViewer');
        if (this.pdfViewer.selectedItems && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewer.selectedItems.annotations) &&
            this.pdfViewer.selectedItems.annotations.length > 0 && this.pdfViewerBase.activeElements &&
            !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewerBase.activeElements.activePageID)) {
            this.pdfViewer.clearSelection(this.pdfViewerBase.activeElements.activePageID);
        }
        var formFieldElement = document.getElementById('FormField_helper_html_element');
        if (this.pdfViewer.isFormDesignerToolbarVisible && formFieldElement) {
            formFieldElement.remove();
        }
        this.isAddFormFieldUi = true;
        switch (formFieldType) {
            case 'Textbox':
                this.activateTextboxElement(formFieldType);
                this.isSetFormFieldMode = true;
                break;
            case 'Password': {
                var passwordType = 'PasswordField';
                this.activatePasswordField(passwordType);
                this.isSetFormFieldMode = true;
                break;
            }
            case 'CheckBox': {
                var checkboxType = 'Checkbox';
                this.activateCheckboxElement(checkboxType);
                this.isSetFormFieldMode = true;
                break;
            }
            case 'RadioButton':
                this.activateRadioButtonElement(formFieldType);
                this.isSetFormFieldMode = true;
                break;
            case 'DropDown': {
                var dropdownType = 'DropdownList';
                this.activateDropDownListElement(dropdownType, options);
                this.isSetFormFieldMode = true;
                break;
            }
            case 'ListBox':
                this.activateListboxElement(formFieldType, options);
                this.isSetFormFieldMode = true;
                break;
            case 'ButtonField': {
                var buttonType = 'Button';
                this.activateButtonElement(buttonType);
                this.isSetFormFieldMode = true;
                break;
            }
            case 'Barcode': {
                var barcodeType = 'BarcodeField';
                this.activateBarcodeElement(barcodeType);
                this.isSetFormFieldMode = true;
                break;
            }
            case 'SignatureField':
            case 'InitialField':
                this.activateSignatureBoxElement(formFieldType);
                this.isSetFormFieldMode = true;
        }
    };
    /**
     * Reset the form fields into its original state.
     *
     * @param {string} formFieldId - It describes about the form field id
     * @returns {void}
     */
    FormDesigner.prototype.resetFormField = function (formFieldId) {
        var formField = this.getFormField(formFieldId);
        if (formField) {
            switch (formField.formFieldAnnotationType) {
                case 'Textbox':
                    this.resetTextboxProperties(formField);
                    break;
                case 'PasswordField':
                    this.resetPasswordProperties(formField);
                    break;
                case 'Checkbox':
                    this.resetCheckboxProperties(formField);
                    break;
                case 'RadioButton':
                    this.resetRadioButtonProperties(formField);
                    break;
                case 'DropdownList':
                    this.resetDropdownListProperties(formField);
                    break;
                case 'ListBox':
                    this.resetListBoxProperties(formField);
                    break;
                case 'SignatureField':
                case 'InitialField':
                    this.resetSignatureTextboxProperties(formField);
                    break;
                case 'Button':
                    this.resetButtonProperties(formField);
                    break;
                case 'BarcodeField':
                    this.resetBarcodeProperties(formField);
                    break;
            }
            this.updateSessionFormFieldProperties(formField);
        }
    };
    /**
     * Select the form field in the PDF Viewer.
     *
     * @param {string} formFieldId - It describes about the form field id
     * @returns {void}
     */
    FormDesigner.prototype.selectFormField = function (formFieldId) {
        var formField = this.getFormField(formFieldId);
        if (formField) {
            this.isProgrammaticSelection = true;
            this.pdfViewer.select([formField.id]);
            this.isProgrammaticSelection = false;
        }
    };
    /**
     * Update the form field with the given properties and value.
     *
     * @param {string} formFieldId - It describes about the form field Id
     * @param {TextFieldSettings} options - It describes about the options
     * @returns {void}
     */
    FormDesigner.prototype.updateFormField = function (formFieldId, options) {
        var formField = this.getFormField(formFieldId);
        this.isFormFieldUpdated = true;
        var selectedItem = this.pdfViewer.selectedItems.formFields[0];
        if (formField) {
            if (!formField.isReadonly || (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isReadOnly) &&
                !options.isReadOnly) || formField.formFieldAnnotationType === 'BarcodeField') {
                switch (formField.formFieldAnnotationType) {
                    case 'Textbox':
                    case 'PasswordField':
                    case 'DropdownList':
                    case 'ListBox':
                    case 'SignatureField':
                    case 'InitialField':
                    case 'BarcodeField':
                    case 'Button': {
                        var inputElement = document.getElementById(formField.id + '_content_html_element');
                        if (inputElement) {
                            inputElement = inputElement.firstElementChild.firstElementChild;
                            this.isAddFormFieldProgrammatically = true;
                            this.formFieldPropertyChange(formField, options, inputElement, selectedItem);
                        }
                        else {
                            this.updateFormFieldsInCollections(formFieldId, options);
                            this.updateDesignerSession(formFieldId, options);
                            this.rerenderFormFields(formFieldId.pageIndex);
                        }
                        break;
                    }
                    case 'RadioButton': {
                        var radioButtonDivDivElement = document.getElementById(formField.id + '_content_html_element');
                        if (radioButtonDivDivElement) {
                            radioButtonDivDivElement = radioButtonDivDivElement.firstElementChild.firstElementChild.firstElementChild;
                            this.formFieldPropertyChange(formField, options, radioButtonDivDivElement);
                        }
                        else {
                            this.updateFormFieldsInCollections(formFieldId, options);
                            this.updateDesignerSession(formFieldId, options);
                        }
                        break;
                    }
                    case 'Checkbox': {
                        var checkboxDivElement = document.getElementById(formField.id + '_content_html_element');
                        if (checkboxDivElement) {
                            checkboxDivElement = checkboxDivElement.firstElementChild.firstElementChild.lastElementChild;
                            this.formFieldPropertyChange(formField, options, checkboxDivElement);
                        }
                        else {
                            this.updateFormFieldsInCollections(formFieldId, options);
                            this.updateDesignerSession(formFieldId, options);
                        }
                        break;
                    }
                }
            }
        }
        else {
            this.updateFormFieldsInCollections(formFieldId, options);
            this.updateFormFieldsInFieldsSession(formFieldId, options);
        }
        this.isFormFieldUpdated = false;
    };
    /**
     * Update the form field in the form designer session.
     *
     * @param {string} formFieldId - It describes about the form field id
     * @param {TextFieldSettings} options - It describes about the options
     * @returns {void}
     */
    FormDesigner.prototype.updateDesignerSession = function (formFieldId, options) {
        var fieldId = (typeof formFieldId === 'object') ? formFieldId.id : formFieldId;
        var actualObject = this.pdfViewer.nameTable["" + fieldId];
        var bound = actualObject.bounds;
        var wrapper = actualObject.wrapper.children[0];
        var type = actualObject.formFieldAnnotationType;
        var isEdited = false;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.customData) && actualObject.customData !== options.customData) {
            (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(actualObject, options.customData, this.pdfViewer.enableCollaborativeEditing);
            isEdited = true;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) && actualObject.name !== options.name) {
            actualObject.name = options.name;
            isEdited = true;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.borderColor) && actualObject.borderColor !== options.borderColor) {
            actualObject.borderColor = options.borderColor;
            isEdited = true;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.backgroundColor)
            && actualObject.backgroundColor !== options.backgroundColor) {
            actualObject.backgroundColor = options.backgroundColor;
            isEdited = true;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.value) && actualObject.value !== options.value) {
            actualObject.value = options.value;
            isEdited = true;
        }
        if ((type === 'Button' || type === 'ButtonField') &&
            !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.actions)) {
            actualObject.actions = options.actions;
            isEdited = true;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isChecked) && actualObject.Selected !== options.isChecked) {
            actualObject.Selected = options.isChecked;
            isEdited = true;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.bounds) && actualObject.bounds.properties !== options.
            bounds) {
            var _a = options.bounds, X = _a.X, Y = _a.Y, Width = _a.Width, Height = _a.Height;
            var updatedBounds = { x: X, y: Y, width: Width, height: Height };
            if (actualObject.bounds.x !== updatedBounds.x ||
                actualObject.bounds.y !== updatedBounds.y ||
                actualObject.bounds.width !== updatedBounds.width ||
                actualObject.bounds.height !== updatedBounds.height) {
                actualObject.bounds = updatedBounds;
            }
            updatedBounds.x = updatedBounds.x + updatedBounds.width * 0.5;
            updatedBounds.y = updatedBounds.y + updatedBounds.height * 0.5;
            options.bounds = updatedBounds;
            this.pdfViewer.drawing.nodePropertyChange(actualObject, options);
            isEdited = true;
        }
        if (isEdited) {
            this.pdfViewerBase.updateDocumentEditedProperty(isEdited);
        }
        this.updateFormDesignerFieldInSessionStorage(bound, wrapper, type, actualObject);
    };
    /**
     * Update the form field in the form field session.
     *
     * @param {string} formFieldId - It describes about the form field id
     * @param {TextFieldSettings} options - It describes about the options
     * @returns {void}
     */
    FormDesigner.prototype.updateFormFieldsInFieldsSession = function (formFieldId, options) {
        var fieldsData = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
        var isEdited = false;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fieldsData)) {
            var data = JSON.parse(fieldsData);
            var formFieldCollection = this.pdfViewer.formFieldCollections;
            if (typeof formFieldId !== 'object') {
                for (var i = 0; i < formFieldCollection.length; i++) {
                    var currentData = formFieldCollection[parseInt(i.toString(), 10)];
                    if (currentData.id === formFieldId) {
                        formFieldId = currentData;
                    }
                }
            }
            for (var x = 0; x < data.length; x++) {
                if (data[parseInt(x.toString(), 10)].FieldName === formFieldId.name) {
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.customData)
                        && data[parseInt(x.toString(), 10)].CustomData !== options.customData) {
                        data[parseInt(x.toString(), 10)].CustomData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)({ customData: data[parseInt(x.toString(), 10)].CustomData }, options.customData, this.pdfViewer.enableCollaborativeEditing);
                        isEdited = true;
                    }
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.backgroundColor)
                        && data[parseInt(x.toString(), 10)].BackColor !== options.backgroundColor) {
                        var rgbaObj = this.getRgbCode(options.backgroundColor);
                        var rgbaValue = { R: rgbaObj.r, G: rgbaObj.g, B: rgbaObj.b,
                            A: rgbaObj.a };
                        data[parseInt(x.toString(), 10)].BackColor = rgbaValue;
                        isEdited = true;
                    }
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.borderColor)
                        && data[parseInt(x.toString(), 10)].BorderColor !== options.borderColor) {
                        data[parseInt(x.toString(), 10)].BorderColor = this.getRgbCode(options.borderColor);
                        isEdited = true;
                    }
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.name) && data[parseInt(x.toString(), 10)].Name !== options.name) {
                        data[parseInt(x.toString(), 10)].Name = options.name;
                        isEdited = true;
                    }
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.value) && (formFieldId.type === 'PasswordField' || formFieldId.type === 'Textbox')
                        && data[parseInt(x.toString(), 10)].Text !== options.value) {
                        data[parseInt(x.toString(), 10)].Text = options.value;
                        isEdited = true;
                    }
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.value) && formFieldId.type !== 'PasswordField' && formFieldId.type !== 'Textbox'
                        && data[parseInt(x.toString(), 10)].Value !== options.value) {
                        data[parseInt(x.toString(), 10)].Value = options.value;
                        isEdited = true;
                    }
                    // ButtonField: keep dual-case actions on _formfields for save/download AA parity.
                    // PdfRenderedFields.Name is internal 'Button'; public type is 'ButtonField'.
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.actions) &&
                        (formFieldId.type === 'ButtonField' ||
                            formFieldId.type === 'Button' || data[parseInt(x.toString(), 10)].Name === 'Button')) {
                        var buttonActions = options.actions;
                        data[parseInt(x.toString(), 10)].Actions = buttonActions;
                        data[parseInt(x.toString(), 10)].actions = buttonActions;
                        isEdited = true;
                    }
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.text) &&
                        (formFieldId.type === 'ButtonField' ||
                            formFieldId.type === 'Button' || data[parseInt(x.toString(), 10)].Name === 'Button') &&
                        (data[parseInt(x.toString(), 10)].Value !== options.text)) {
                        data[parseInt(x.toString(), 10)].Value = options.text;
                        data[parseInt(x.toString(), 10)].Text = options.text;
                        isEdited = true;
                    }
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isChecked)
                        && data[parseInt(x.toString(), 10)].Selected !== options.isChecked) {
                        data[parseInt(x.toString(), 10)].Selected = options.isChecked;
                        isEdited = true;
                    }
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.bounds)) {
                        var lineBounds = {
                            X: this.pdfViewer.formFieldsModule.ConvertPointToPixel(data[x].LineBounds.X),
                            Y: this.pdfViewer.formFieldsModule.ConvertPointToPixel(data[x].LineBounds.Y),
                            Width: this.pdfViewer.formFieldsModule.ConvertPointToPixel(data[x].LineBounds.Width),
                            Height: this.pdfViewer.formFieldsModule.ConvertPointToPixel(data[x].LineBounds.Height)
                        };
                        if (JSON.stringify(lineBounds) !== JSON.stringify(options.bounds)) {
                            var newLineBounds = {
                                X: _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.convertPixelToPoint(options.bounds.X),
                                Y: _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.convertPixelToPoint(options.bounds.Y),
                                Width: _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.convertPixelToPoint(options.bounds.Width),
                                Height: _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.convertPixelToPoint(options.bounds.Height)
                            };
                            data[x].LineBounds = newLineBounds;
                        }
                        isEdited = true;
                    }
                }
            }
            if (isEdited) {
                this.pdfViewerBase.updateDocumentEditedProperty(isEdited);
            }
            this.pdfViewerBase.setItemInSessionStorage(data, '_formfields');
        }
    };
    /**
     * Update the form field in the form field collections.
     *
     * @param {string} formFieldId - It describes about the form field id
     * @param {TextFieldSettings} options - It describes about the options
     * @returns {void}
     */
    FormDesigner.prototype.updateFormFieldsInCollections = function (formFieldId, options) {
        var formFieldCollection = this.pdfViewer.formFieldCollections;
        var _loop_6 = function (i) {
            var currentData = formFieldCollection[parseInt(i.toString(), 10)];
            var fieldId = (typeof formFieldId === 'object') ? formFieldId.id : formFieldId;
            if (currentData.id === fieldId) {
                this_6.updateFormFieldData(currentData, options);
                var formFieldIndex = this_6.pdfViewer.formFieldCollections.findIndex(function (el) { return el.id === fieldId; });
                this_6.pdfViewer.formFieldCollections[parseInt(formFieldIndex.toString(), 10)] = currentData;
            }
        };
        var this_6 = this;
        for (var i = 0; i < formFieldCollection.length; i++) {
            _loop_6(i);
        }
    };
    /**
     * Update the form field data based on the value
     *
     * @param {FormFieldModel} currentData - It describes about the current data
     * @param {TextFieldSettings} options - It describes about the options
     * @returns {void}
     */
    FormDesigner.prototype.updateFormFieldData = function (currentData, options) {
        if (options.name && currentData.name !== options.name) {
            currentData.name = options.name;
        }
        if (options.bounds) {
            var _a = options.bounds, X = _a.X, Y = _a.Y, Width = _a.Width, Height = _a.Height;
            var updatedBounds = { x: X, y: Y, width: Width, height: Height };
            if (currentData.bounds.x !== updatedBounds.x ||
                currentData.bounds.y !== updatedBounds.y ||
                currentData.bounds.width !== updatedBounds.width ||
                currentData.bounds.height !== updatedBounds.height) {
                currentData.bounds = updatedBounds;
            }
        }
        if (currentData.type !== 'SignatureField' && currentData.type !== 'InitialField') {
            if (options.thickness && currentData.thickness !== options.thickness) {
                currentData.thickness = options.thickness;
            }
            if (options.borderColor) {
                var borderColor = this.colorNametoHashValue(options.borderColor);
                if (currentData.borderColor !== borderColor) {
                    currentData.borderColor = borderColor;
                }
            }
        }
        if (options.backgroundColor) {
            var backColor = this.colorNametoHashValue(options.backgroundColor);
            if (currentData.backgroundColor !== backColor) {
                currentData.backgroundColor = backColor;
                var id = currentData.id;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewer.nameTable["" + id])) {
                    this.pdfViewer.nameTable["" + id].backgroundColor = backColor;
                }
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.customData) && currentData.customData !== options.customData) {
            (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(currentData, options.customData, this.pdfViewer.enableCollaborativeEditing);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isReadOnly) &&
            currentData.isReadOnly !== options.isReadOnly) {
            currentData.isReadOnly = options.isReadOnly;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isRequired) &&
            currentData.isRequired !== options.isRequired) {
            currentData.isRequired = options.isRequired;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isPrint) &&
            currentData.isPrint !== options.isPrint) {
            currentData.isPrint = options.isPrint;
        }
        if (options.visibility && currentData.visibility !== options.visibility) {
            currentData.visibility = options.visibility;
        }
        if (options.tooltip && currentData.tooltip !== options.tooltip) {
            currentData.tooltip = options.tooltip;
        }
        if (currentData.type === 'CheckBox' && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isChecked) && currentData.isChecked !== options.isChecked)) {
            currentData.isChecked = options.isChecked;
        }
        if (currentData.type === 'RadioButton' && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isSelected) && currentData.isSelected !== options.isSelected)) {
            currentData.isSelected = options.isSelected;
        }
        if ((currentData.type === 'DropDown' || currentData.type === 'ListBox') && options.options) {
            currentData.options = options.options;
        }
        if (currentData.type === 'Textbox' || currentData.type === 'SignatureField' || currentData.type === 'InitialField' ||
            currentData.type === 'DropDown' || currentData.type === 'ListBox' ||
            currentData.type === 'Password' || currentData.type === 'ButtonField') {
            if (options.value && currentData.value !== options.value) {
                currentData.value = options.value;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.text) && currentData.value !== options.text) {
                currentData.value = options.text;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.actions)) {
                currentData.actions = options.actions;
            }
            if (options.fontSize && currentData.fontSize !== options.fontSize) {
                currentData.fontSize = options.fontSize;
            }
            if (options.color) {
                var color = this.colorNametoHashValue(options.color);
                if (currentData.color !== color) {
                    currentData.color = color;
                }
            }
            if (currentData.type !== 'SignatureField') {
                if (options.alignment && currentData.alignment !== options.alignment) {
                    currentData.alignment = options.alignment;
                }
                if (options.maxLength && currentData.maxLength !== options.maxLength) {
                    currentData.maxLength = options.maxLength;
                }
            }
            if (currentData.type !== 'Password') {
                if (options.fontFamily && currentData.fontFamily !== options.fontFamily) {
                    currentData.fontFamily = options.fontFamily;
                }
                if (options.fontStyle && currentData.fontStyle !== options.fontStyle) {
                    currentData.fontStyle = options.fontStyle;
                }
            }
        }
    };
    FormDesigner.prototype.formFieldPropertyChange = function (formFieldObject, options, htmlElement, selectedItem) {
        var isValueChanged = false;
        var isFontFamilyChanged = false;
        var isFontSizeChanged = false;
        var isFontStyleChanged = false;
        var isColorChanged = false;
        var isBackgroundColorChanged = false;
        var isBorderColorChanged = false;
        var isBorderWidthChanged = false;
        var isAlignmentChanged = false;
        var isReadOnlyChanged = false;
        var isVisibilityChanged = false;
        var isMaxLengthChanged = false;
        var isRequiredChanged = false;
        var isPrintChanged = false;
        var isToolTipChanged = false;
        var isCustomDataChanged = false;
        var isNameChanged = false;
        var isBoundsChanged = false;
        var oldValue;
        var newValue;
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        if (options.name) {
            if (formFieldObject.name !== options.name) {
                isNameChanged = true;
            }
            formFieldObject.name = options.name;
            var designerName = document.getElementById(formFieldObject.id + '_designer_name');
            designerName.innerHTML = formFieldObject.name;
            designerName.style.fontSize = formFieldObject.fontSize ? (formFieldObject.fontSize * zoomValue) + 'px' : (10 * zoomValue) + 'px';
            htmlElement.name = options.name;
            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].name = formFieldObject.name;
            if (isNameChanged) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue, isNameChanged);
            }
        }
        if (formFieldObject.formFieldAnnotationType) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.thickness)) {
                if (formFieldObject.thickness !== options.thickness) {
                    isBorderWidthChanged = true;
                    oldValue = formFieldObject.thickness;
                    newValue = options.thickness;
                }
                htmlElement.style.borderWidth = options.thickness.toString() + 'px';
                formFieldObject.thickness = options.thickness;
                this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].thickness = options.thickness;
                if (isBorderWidthChanged) {
                    this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, isBorderWidthChanged, false, false, false, false, false, false, false, false, oldValue, newValue);
                }
            }
            if (options.borderColor) {
                var borderColor = this.colorNametoHashValue(options.borderColor);
                if (formFieldObject.borderColor !== borderColor) {
                    isBorderColorChanged = true;
                    oldValue = formFieldObject.borderColor;
                    newValue = borderColor;
                }
                formFieldObject.borderColor = borderColor;
                htmlElement.style.borderColor = borderColor;
                if (formFieldObject.formFieldAnnotationType === 'RadioButton') {
                    htmlElement.parentElement.style.boxShadow = borderColor + ' 0px 0px 0px ' + formFieldObject.thickness + 'px';
                    this.setToolTip(options.tooltip, htmlElement.parentElement);
                }
                this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].borderColor = borderColor;
                if (isBorderColorChanged) {
                    this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, isBorderColorChanged, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                }
            }
        }
        if (options.backgroundColor) {
            var backColor = this.colorNametoHashValue(options.backgroundColor);
            backColor = formFieldObject.formFieldAnnotationType === 'SignatureField' || formFieldObject.formFieldAnnotationType ===
                'InitialField' ? _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.setTransparencyToHex(backColor) : _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.removeAlphaValueFromHex(backColor);
            if (formFieldObject.backgroundColor !== backColor) {
                isBackgroundColorChanged = true;
                oldValue = formFieldObject.backgroundColor;
                newValue = backColor;
            }
            formFieldObject.backgroundColor = backColor;
            if (formFieldObject.formFieldAnnotationType === 'SignatureField' || formFieldObject.formFieldAnnotationType === 'InitialField') {
                htmlElement.parentElement.style.background = backColor;
            }
            else {
                htmlElement.style.background = backColor;
            }
            if (formFieldObject.formFieldAnnotationType === 'RadioButton') {
                htmlElement.parentElement.style.background = formFieldObject.backgroundColor;
            }
            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].backgroundColor = backColor;
            if (isBackgroundColorChanged) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, isBackgroundColorChanged, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
            }
        }
        if (options.bounds) {
            var formBounds = formFieldObject.bounds;
            var optionBounds = options.bounds;
            if (formBounds.x !== optionBounds.X ||
                formBounds.y !== optionBounds.Y ||
                formBounds.width !== optionBounds.Width ||
                formBounds.height !== optionBounds.Height) {
                isBoundsChanged = true;
            }
            options.bounds.X = options.bounds.X + options.bounds.Width * 0.5;
            options.bounds.Y = options.bounds.Y + options.bounds.Height * 0.5;
            formFieldObject.bounds = { x: options.bounds.X, y: options.bounds.Y, width: options.bounds.Width,
                height: options.bounds.Height };
            var formField_1 = this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]];
            formField_1.bounds = { x: options.bounds.X, y: options.bounds.Y, width: options.bounds.Width, height: options.bounds.Height };
            formField_1.wrapper.bounds = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(options.bounds.X, options.bounds.Y, options.bounds.Width, options.bounds.Height);
            this.pdfViewer.drawing.nodePropertyChange(formField_1, {
                bounds: {
                    x: formField_1.wrapper.bounds.x, y: formField_1.wrapper.bounds.y,
                    width: formField_1.wrapper.bounds.width, height: formField_1.wrapper.bounds.height
                }
            });
            var element = formField_1.wrapper.children[0];
            var point = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(formField_1.wrapper.children[0]).topLeft;
            var hEment = document.getElementById(element.id + '_html_element');
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(hEment)) {
                hEment.style.cssText = "height: " + element.actualSize.height * zoomValue + "px;\n                width: " + element.actualSize.width * zoomValue + "px;left: " + point.x * zoomValue + "px;top: " + point.y * zoomValue + "px;\n                position: absolute;transform: rotate(" + (element.rotateAngle + element.parentTransform) + "deg);\n                pointer-events: " + (this.pdfViewer.designerMode ? 'none' : 'all') + ";visibility: " + (element.visible ? 'visible' : 'hidden') + ";\n                opacity: " + element.style.opacity + ";";
            }
            this.isFormFieldSizeUpdated = true;
            this.pdfViewer.select([formFieldObject.id]);
            if (formField_1.formFieldAnnotationType === 'RadioButton' || formField_1.formFieldAnnotationType === 'Checkbox') {
                this.updateHTMLElement(formFieldObject);
            }
            if (formField_1.formFieldAnnotationType === 'BarcodeField') {
                this.refreshBarcodeGlyph(formField_1);
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isRequired)) {
            if (formFieldObject.isRequired !== options.isRequired) {
                isRequiredChanged = true;
                oldValue = formFieldObject.isRequired;
                newValue = options.isRequired;
            }
            formFieldObject.isRequired = options.isRequired;
            this.setRequiredToElement(formFieldObject, htmlElement, options.isRequired);
            this.setRequiredToFormField(formFieldObject, options.isRequired);
            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].isRequired = options.isRequired;
            if (isRequiredChanged) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, false, false, false, false, false, isRequiredChanged, false, false, false, oldValue, newValue);
            }
        }
        if (options.visibility) {
            if (formFieldObject.visibility !== options.visibility) {
                isVisibilityChanged = true;
                oldValue = formFieldObject.visibility;
                newValue = options.visibility;
            }
            formFieldObject.visibility = options.visibility;
            htmlElement.style.visibility = options.visibility;
            if (formFieldObject.formFieldAnnotationType === 'RadioButton' || formFieldObject.formFieldAnnotationType === 'ListBox' ||
                formFieldObject.formFieldAnnotationType === 'DropdownList') {
                htmlElement.parentElement.style.visibility = formFieldObject.visibility;
            }
            if (formFieldObject.formFieldAnnotationType === 'SignatureField' || formFieldObject.formFieldAnnotationType === 'InitialField') {
                htmlElement.parentElement.style.visibility = formFieldObject.visibility;
                var annotation = this.pdfViewer.nameTable[formFieldObject.id.split('_')[0] + '_content'];
                var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
                var formFieldsData = JSON.parse(data);
                var index = this.getFormFiledIndex(formFieldObject.id.split('_')[0]);
                if (formFieldObject.visibility === 'hidden') {
                    if (annotation) {
                        this.hideSignatureValue(formFieldObject, annotation, index, formFieldsData);
                    }
                }
                else {
                    if (annotation) {
                        this.showSignatureValue(formFieldObject, oldValue, annotation, index, formFieldsData);
                    }
                }
            }
            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].visibility = options.visibility;
            if (isVisibilityChanged) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, false, false, false, isVisibilityChanged, false, false, false, false, false, oldValue, newValue);
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isPrint)) {
            if (formFieldObject.isPrint !== options.isPrint) {
                isPrintChanged = true;
                oldValue = formFieldObject.isPrint;
                newValue = options.isPrint;
            }
            formFieldObject.isPrint = options.isPrint;
            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].isPrint = options.isPrint;
            if (isPrintChanged) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, false, false, false, false, false, false, isPrintChanged, false, false, oldValue, newValue);
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.tooltip)) {
            if (formFieldObject.tooltip !== options.tooltip) {
                isToolTipChanged = true;
                oldValue = formFieldObject.tooltip;
                newValue = options.tooltip;
            }
            formFieldObject.tooltip = options.tooltip;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.tooltip)) {
                if (formFieldObject.formFieldAnnotationType === 'RadioButton') {
                    this.setToolTip(options.tooltip, htmlElement.parentElement);
                }
                else {
                    this.setToolTip(options.tooltip, htmlElement);
                }
            }
            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].tooltip = options.tooltip;
            if (isToolTipChanged) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, false, false, false, false, false, false, false, isToolTipChanged, false, oldValue, newValue);
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.customData)) {
            if (formFieldObject.customData !== options.customData) {
                isCustomDataChanged = true;
                oldValue = formFieldObject.customData;
                newValue = options.customData;
            }
            var mergedCustomData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(formFieldObject, options.customData, this.pdfViewer.enableCollaborativeEditing);
            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].customData = mergedCustomData;
            if (isCustomDataChanged) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, isCustomDataChanged, oldValue, newValue);
            }
        }
        if ((formFieldObject.formFieldAnnotationType === 'Checkbox') && ((!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isChecked)) || options.isChecked || options.value)) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isChecked) && formFieldObject.isChecked !==
                this.checkboxCheckedState) {
                isValueChanged = true;
                oldValue = formFieldObject.isChecked;
                newValue = options.isChecked;
            }
            formFieldObject.isChecked = options.isChecked;
            htmlElement.checked = options.isChecked;
            this.setCheckedValue(htmlElement, options.isChecked);
            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].isChecked = options.isChecked;
            if (options.value || options.isChecked) {
                if (formFieldObject.value !== options.value) {
                    isValueChanged = true;
                    oldValue = formFieldObject.value;
                    newValue = options.value;
                }
                formFieldObject.value = options.value;
                this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].value = options.value;
                if (isValueChanged) {
                    this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, isValueChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                }
            }
        }
        if (formFieldObject.formFieldAnnotationType === 'RadioButton' && ((!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isSelected)) || options.isSelected || options.value)) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isSelected) && formFieldObject.isSelected !==
                options.isSelected) {
                isValueChanged = true;
                oldValue = formFieldObject.isSelected;
                newValue = this.checkboxCheckedState;
            }
            formFieldObject.isSelected = options.isSelected;
            htmlElement.checked = options.isSelected;
            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].isSelected =
                options.isSelected;
            if (options.isSelected) {
                var radioKids = (this.pdfViewer.formFieldCollections || []).filter(function (item) { return item.type === 'RadioButton' && item.name === formFieldObject.name; });
                for (var k = 0; k < radioKids.length; k++) {
                    if (radioKids[parseInt(k.toString(), 10)].id !== formFieldObject.id) {
                        radioKids[parseInt(k.toString(), 10)].isSelected = false;
                    }
                }
                var nameTableKeys = Object.keys(this.pdfViewer.nameTable || {});
                for (var k = 0; k < nameTableKeys.length; k++) {
                    var kid = this.pdfViewer.nameTable[nameTableKeys[parseInt(k.toString(), 10)]];
                    if (kid && kid.formFieldAnnotationType === 'RadioButton' && kid.name === formFieldObject.name &&
                        kid.id !== formFieldObject.id) {
                        kid.isSelected = false;
                    }
                }
            }
            if (options.value || options.isSelected) {
                if (formFieldObject.value !== options.value) {
                    isValueChanged = true;
                    oldValue = formFieldObject.value;
                    newValue = options.value;
                }
                formFieldObject.value = options.value;
                this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].value = options.value;
                if (isValueChanged) {
                    this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, isValueChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                }
            }
        }
        if (formFieldObject.formFieldAnnotationType === 'DropdownList' || formFieldObject.formFieldAnnotationType === 'ListBox') {
            if (options.options) {
                formFieldObject.options = options.options;
                formFieldObject.selectedIndex = [];
                formFieldObject.selectedIndex.push(0);
                this.updateDropDownListDataSource(formFieldObject, htmlElement);
                this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].options = formFieldObject.options;
            }
        }
        if (formFieldObject.formFieldAnnotationType === 'Textbox' || formFieldObject.formFieldAnnotationType === 'SignatureField' || formFieldObject.formFieldAnnotationType === 'InitialField' ||
            formFieldObject.formFieldAnnotationType === 'DropdownList' || formFieldObject.formFieldAnnotationType === 'ListBox'
            || formFieldObject.formFieldAnnotationType === 'PasswordField' || formFieldObject.formFieldAnnotationType === 'Button') {
            var buttonOptions = options;
            if (formFieldObject.formFieldAnnotationType === 'Button') {
                var caption = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.text) ? buttonOptions.text :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.value) ? buttonOptions.value : undefined);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(caption) && formFieldObject.value !== caption) {
                    isValueChanged = true;
                    oldValue = formFieldObject.value;
                    newValue = caption;
                    formFieldObject.value = caption;
                    if (htmlElement.tagName === 'INPUT' || htmlElement.tagName === 'BUTTON') {
                        htmlElement.value = caption;
                    }
                    else {
                        htmlElement.textContent = caption;
                    }
                    this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].value = caption;
                    this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, isValueChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonOptions.actions)) {
                    var buttonModel = formFieldObject;
                    oldValue = buttonModel.actions;
                    newValue = buttonOptions.actions;
                    buttonModel.actions = buttonOptions.actions;
                    this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].actions =
                        buttonOptions.actions;
                    this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                }
            }
            if (options.value || options.isMultiline) {
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.value) && formFieldObject.value !==
                    options.value) {
                    isValueChanged = true;
                    oldValue = formFieldObject.value;
                    newValue = options.value;
                }
                formFieldObject.value = options.value ? options.value : formFieldObject.value;
                if (formFieldObject.formFieldAnnotationType === 'Textbox' && options.isMultiline) {
                    this.addMultilineTextbox(formFieldObject, 'e-pv-formfield-input', true);
                    this.multilineCheckboxCheckedState = true;
                    if (document.getElementById(formFieldObject.id + '_content_html_element')) {
                        this.updateTextboxFormDesignerProperties(formFieldObject);
                    }
                    else {
                        this.updateFormFieldPropertiesInCollections(formFieldObject);
                    }
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isMultiline) && formFieldObject.isMultiline !==
                    options.isMultiline) {
                    isValueChanged = true;
                    formFieldObject.isMultiline = options.isMultiline;
                }
                if (!(formFieldObject.formFieldAnnotationType === 'DropdownList' || formFieldObject.formFieldAnnotationType === 'ListBox') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.value)) {
                    htmlElement.value = options.value;
                }
                else if (formFieldObject.formFieldAnnotationType === 'DropdownList' || formFieldObject.formFieldAnnotationType === 'ListBox') {
                    formFieldObject.selectedIndex = [];
                    for (var i = 0; i < htmlElement.options.length; i++) {
                        if (htmlElement.options[parseInt(i.toString(), 10)].text === options.value) {
                            htmlElement.options.selectedIndex = i;
                            formFieldObject.selectedIndex.push(i);
                        }
                    }
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.selectedIndex) && formFieldObject.selectedIndex !==
                        options.selectedIndex) {
                        formFieldObject.selectedIndex = options.selectedIndex;
                        htmlElement.options.selectedIndex = options.selectedIndex;
                    }
                }
                this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].value = options.value ? options.value : formFieldObject.value;
                if (isValueChanged) {
                    this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, isValueChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                }
            }
            else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options) &&
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isMultiline) && !options.isMultiline) {
                this.renderTextbox(selectedItem);
                this.multilineCheckboxCheckedState = true;
                if (selectedItem) {
                    if (document.getElementById(selectedItem.id + '_content_html_element')) {
                        this.updateTextboxFormDesignerProperties(selectedItem);
                    }
                    else {
                        this.updateFormFieldPropertiesInCollections(selectedItem);
                    }
                }
            }
            if (options.fontSize) {
                if (formFieldObject.fontSize !== options.fontSize) {
                    isFontSizeChanged = true;
                    oldValue = formFieldObject.fontSize;
                    newValue = options.fontSize;
                }
                formFieldObject.fontSize = options.fontSize;
                htmlElement.style.fontSize = (options.fontSize * zoomValue) + 'px';
                this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].fontSize = options.fontSize;
                if (isFontSizeChanged) {
                    this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, isFontSizeChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                }
            }
            if (options.color) {
                var color = this.colorNametoHashValue(options.color);
                if (formFieldObject.color !== color) {
                    isColorChanged = true;
                    oldValue = formFieldObject.color;
                    newValue = color;
                }
                formFieldObject.color = color;
                htmlElement.style.color = color;
                this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].color = color;
                if (isColorChanged) {
                    this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, isColorChanged, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                }
            }
            if (formFieldObject.formFieldAnnotationType !== 'SignatureField') {
                if (options.alignment) {
                    if (formFieldObject.alignment !== options.alignment) {
                        isAlignmentChanged = true;
                        oldValue = formFieldObject.alignment;
                        newValue = options.alignment;
                    }
                    formFieldObject.alignment = options.alignment;
                    htmlElement.style.textAlign = options.alignment;
                    this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].alignment = options.alignment;
                    if (isAlignmentChanged) {
                        this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, false, isAlignmentChanged, false, false, false, false, false, false, false, oldValue, newValue);
                    }
                }
                if (options.maxLength) {
                    if (formFieldObject.maxLength !== options.maxLength) {
                        isMaxLengthChanged = true;
                        oldValue = formFieldObject.maxLength;
                        newValue = options.maxLength;
                    }
                    formFieldObject.maxLength = options.maxLength;
                    htmlElement.maxLength = options.maxLength;
                    this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].maxLength = options.maxLength;
                    if (isMaxLengthChanged) {
                        this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, false, false, false, false, isMaxLengthChanged, false, false, false, false, oldValue, newValue);
                    }
                }
            }
            if (formFieldObject.formFieldAnnotationType !== 'PasswordField') {
                if (options.fontFamily) {
                    if (formFieldObject.fontFamily !== options.fontFamily) {
                        isFontFamilyChanged = true;
                        oldValue = formFieldObject.fontFamily;
                        newValue = options.fontFamily;
                    }
                    formFieldObject.fontFamily = options.fontFamily;
                    htmlElement.style.fontFamily = options.fontFamily;
                    this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].fontFamily = options.fontFamily;
                    if (isFontFamilyChanged) {
                        this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, isFontFamilyChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
                    }
                }
                var oldFontStyle = '';
                var newFontStyle = '';
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fontStyle)) {
                    oldFontStyle += formFieldObject.font.isBold ? 'Bold' + ', ' : '';
                    oldFontStyle += formFieldObject.font.isItalic ? 'Italic' + ', ' : '';
                    oldFontStyle += formFieldObject.font.isStrikeout ? 'Strikethrough' + ', ' : '';
                    oldFontStyle += formFieldObject.font.isUnderline ? 'Underline' + ', ' : '';
                    if ((!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fontStyle))
                        && (options.fontStyle === _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.None)) {
                        htmlElement.style.fontWeight = '';
                        htmlElement.style.fontStyle = '';
                        formFieldObject.fontStyle = '';
                        htmlElement.style.textDecoration = '';
                        formFieldObject.font.isBold = false;
                        formFieldObject.font.isItalic = false;
                        formFieldObject.font.isUnderline = false;
                        formFieldObject.font.isStrikeout = false;
                        this.setDropdownFontStyleValue(htmlElement, 'none', '');
                        this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].font.isBold = false;
                        this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].font.isItalic = false;
                        this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].font.isUnderline = false;
                        this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].font.isStrikeout = false;
                        newFontStyle = '';
                    }
                    else {
                        if ((options.fontStyle & _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Bold) !== 0) {
                            htmlElement.style.fontWeight = 'bold';
                            formFieldObject.fontStyle = 'Bold';
                            formFieldObject.font.isBold = true;
                            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].font.isBold = true;
                            this.setDropdownFontStyleValue(htmlElement, 'bold', 'bold');
                        }
                        newFontStyle += formFieldObject.font.isBold ? 'Bold' + ', ' : '';
                        if ((options.fontStyle & _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Italic) !== 0) {
                            htmlElement.style.fontStyle = 'italic';
                            formFieldObject.fontStyle = 'Italic';
                            formFieldObject.font.isItalic = true;
                            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].font.isItalic = true;
                        }
                        newFontStyle += formFieldObject.font.isItalic ? 'Italic' + ', ' : '';
                        if ((options.fontStyle & _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Strikethrough) !== 0) {
                            htmlElement.style.textDecoration = 'line-through';
                            formFieldObject.font.isStrikeout = true;
                            formFieldObject.fontStyle = 'Strikethrough';
                            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].font.isStrikeout = true;
                        }
                        newFontStyle += formFieldObject.font.isStrikeout ? 'Strikethrough' + ', ' : '';
                        if ((options.fontStyle & _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Underline) !== 0) {
                            htmlElement.style.textDecoration = 'underline';
                            formFieldObject.fontStyle = 'Underline';
                            formFieldObject.font.isUnderline = true;
                            this.pdfViewer.nameTable[formFieldObject.id.split('_')[0]].font.isUnderline = true;
                        }
                        newFontStyle += formFieldObject.font.isUnderline ? 'Underline' + ', ' : '';
                    }
                    isFontStyleChanged = true;
                    if (isFontStyleChanged) {
                        this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, isFontStyleChanged, false, false, false, false, false, false, false, false, false, false, false, false, oldFontStyle, newFontStyle);
                    }
                }
            }
        }
        // EJ2-856550 - the multiline true and add value programmattically. after setting the multiline value below code works.
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.isReadOnly)) {
            if (formFieldObject.isReadonly !== options.isReadOnly) {
                isReadOnlyChanged = true;
                oldValue = formFieldObject.isReadonly;
                newValue = options.isReadOnly;
                if (htmlElement.parentElement && options.isReadOnly === true) {
                    htmlElement.parentElement.style.backgroundColor = 'transparent';
                }
            }
            formFieldObject.isReadonly = options.isReadOnly;
            this.setReadOnlyProperty(formFieldObject, htmlElement);
            if (formFieldObject.formFieldAnnotationType === 'RadioButton') {
                htmlElement.parentElement.style.pointerEvents = options.isReadOnly ? 'none' : 'auto';
                var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
                var formFieldsData = JSON.parse(data);
                for (var i = 0; i < formFieldsData.length; i++) {
                    if (formFieldsData[parseInt(i.toString(), 10)].FormField.id.split('_')[0] === formFieldObject.id) {
                        for (var j = 0; j < formFieldsData[parseInt(i.toString(), 10)].FormField.radiobuttonItem.length; j++) {
                            var radiobuttonItem = formFieldsData[parseInt(i.toString(), 10)].FormField.
                                radiobuttonItem[parseInt(j.toString(), 10)];
                            var currentElement = document.getElementById(radiobuttonItem.id + '_html_element').firstElementChild.firstElementChild.firstElementChild;
                            currentElement.parentElement.style.pointerEvents = options.isReadOnly ? 'none' : 'auto';
                            radiobuttonItem.isReadonly = formFieldObject.isReadonly;
                            this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.
                                radiobuttonItem[parseInt(j.toString(), 10)].isReadonly = formFieldObject.isReadonly;
                            this.setReadOnlyProperty(radiobuttonItem, currentElement);
                            this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.
                                radiobuttonItem[parseInt(j.toString(), 10)].backgroundColor = typeof radiobuttonItem.backgroundColor
                                !== 'object' ? this.getRgbCode(radiobuttonItem.backgroundColor) :
                                radiobuttonItem.backgroundColor;
                        }
                        formFieldsData[parseInt(i.toString(), 10)].FormField.isReadonly = formFieldObject.isReadonly;
                        this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.isReadonly =
                            formFieldObject.isReadonly;
                    }
                }
            }
            else {
                htmlElement.style.pointerEvents = options.isReadOnly ? (options.isMultiline ? 'auto' : 'none') : 'auto';
            }
            if (isReadOnlyChanged) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', formFieldObject, false, false, false, false, false, false, false, false, false, isReadOnlyChanged, false, false, false, false, false, false, oldValue, newValue);
            }
        }
        if (formFieldObject.formFieldAnnotationType === 'BarcodeField') {
            this.applyBarcodeFieldSettings(formFieldObject, options, htmlElement);
        }
        if ((formFieldObject.formFieldAnnotationType === 'SignatureField' && options.signatureIndicatorSettings) || (formFieldObject.formFieldAnnotationType === 'InitialField' && options.initialIndicatorSettings)) {
            formFieldObject = this.updateSignatureandInitialIndicator(formFieldObject, options, htmlElement);
        }
        this.updateSessionFormFieldProperties(formFieldObject);
        var formField = {
            id: formFieldObject.id, name: formFieldObject.name,
            value: formFieldObject.value,
            type: this.getPublicFormFieldType(formFieldObject.formFieldAnnotationType),
            isReadOnly: formFieldObject.isReadonly,
            fontFamily: formFieldObject.fontFamily,
            fontSize: formFieldObject.fontSize, fontStyle: formFieldObject.fontStyle,
            color: formFieldObject.color,
            backgroundColor: formFieldObject.backgroundColor,
            alignment: formFieldObject.alignment,
            visibility: formFieldObject.visibility,
            maxLength: formFieldObject.maxLength,
            isRequired: formFieldObject.isRequired,
            isPrint: formFieldObject.isPrint, tooltip: formFieldObject.tooltip,
            bounds: formFieldObject.bounds, thickness: formFieldObject.thickness,
            borderColor: formFieldObject.borderColor, pageIndex: formFieldObject.pageIndex,
            insertSpaces: formFieldObject.insertSpaces,
            isTransparent: formFieldObject.isTransparent,
            options: formFieldObject.options,
            pageNumber: formFieldObject.pageNumber,
            rotateAngle: formFieldObject.rotateAngle,
            selectedIndex: formFieldObject.selectedIndex,
            signatureIndicatorSettings: formFieldObject.signatureIndicatorSettings,
            signatureType: formFieldObject.signatureType,
            zIndex: formFieldObject.zIndex,
            isChecked: formFieldObject.isChecked,
            isMultiline: formFieldObject.isMultiline,
            isSelected: formFieldObject.isSelected,
            customData: formFieldObject.customData
        };
        // Keep ButtonField GoTo AA on collection rebuild after property changes.
        this.applyButtonCollectionExtras(formField, formFieldObject);
        this.applyBarcodeCollectionExtras(formField, formFieldObject);
        var collectionsIdx = this.pdfViewer.formFieldCollections.findIndex(function (el) { return el.id === formField.id; });
        if (collectionsIdx < 0 && formField.id) {
            var formFieldPrefix_1 = formField.id.split('_')[0];
            collectionsIdx = this.pdfViewer.formFieldCollections.findIndex(function (el) { return el.id ===
                formFieldPrefix_1; });
            if (collectionsIdx > -1) {
                formField.id = formFieldPrefix_1;
            }
        }
        if (collectionsIdx > -1) {
            this.pdfViewer.formFieldCollections[collectionsIdx] = formField;
        }
        var designerCollectionIdx = this.pdfViewer.formFieldCollection.
            findIndex(function (el) { return el.id === formFieldObject.id; });
        if (designerCollectionIdx < 0 && formFieldObject.id) {
            var designerPrefix_1 = formFieldObject.id.split('_')[0];
            designerCollectionIdx = this.pdfViewer.formFieldCollection.
                findIndex(function (el) { return el.id === designerPrefix_1; });
        }
        if (designerCollectionIdx > -1) {
            this.pdfViewer.formFieldCollection[designerCollectionIdx] = formFieldObject;
        }
        var isActionsChanged = formFieldObject.formFieldAnnotationType === 'Button' &&
            !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.actions);
        if (isValueChanged || isFontFamilyChanged || isFontSizeChanged || isFontStyleChanged || isColorChanged ||
            isBackgroundColorChanged || isBorderColorChanged || isBorderWidthChanged || isAlignmentChanged || isReadOnlyChanged
            || isVisibilityChanged || isRequiredChanged || isPrintChanged || isToolTipChanged || isCustomDataChanged ||
            isNameChanged || isMaxLengthChanged || isBoundsChanged || isActionsChanged) {
            this.pdfViewerBase.updateDocumentEditedProperty(true);
        }
    };
    FormDesigner.prototype.colorNametoHashValue = function (colorString) {
        var colorCode = colorString;
        // eslint-disable-next-line
        if (!colorCode.match(/#([a-z0-9]+)/gi) && !colorCode.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/)) {
            colorCode = this.nameToHash(colorCode);
        }
        return colorCode !== '' ? colorCode : colorString;
    };
    /**
     * @param {string} formFieldId - It describes about the form field id
     * @private
     * @returns {PdfFormFieldBaseModel} - pdf formfiels base model
     */
    FormDesigner.prototype.getFormField = function (formFieldId) {
        var formField;
        var formFieldCollectionObject;
        if (typeof formFieldId === 'object') {
            formFieldCollectionObject = this.getAnnotationsFromAnnotationCollections(formFieldId.id);
            if (formFieldCollectionObject) {
                formField = this.pdfViewer.nameTable[formFieldCollectionObject.id];
            }
        }
        if (typeof formFieldId === 'string') {
            formFieldCollectionObject = this.getAnnotationsFromAnnotationCollections(formFieldId);
            if (formFieldCollectionObject) {
                formField = this.pdfViewer.nameTable[formFieldCollectionObject.id];
            }
        }
        return formField;
    };
    FormDesigner.prototype.resetTextboxProperties = function (obj) {
        var inputElement = document.getElementById(obj.id + '_content_html_element').firstElementChild.firstElementChild;
        if (inputElement) {
            obj.name = 'textboxField';
            obj.value = '';
            obj.fontFamily = 'Helvetica';
            obj.fontSize = 10;
            obj.fontStyle = 'None';
            obj.color = 'black';
            obj.backgroundColor = '#daeaf7ff';
            obj.alignment = 'left';
            obj.visibility = 'visible';
            obj.isReadonly = false;
            obj.isRequired = false;
            obj.tooltip = '';
            obj.isPrint = true;
            obj.borderColor = '#303030';
            obj.thickness = 1;
            obj.maxLength = 0;
            this.updateTextboxProperties(obj, inputElement);
        }
    };
    /**
     * Resets button designer field to default caption/style (I5). Clears AA actions.
     *
     * @param {PdfFormFieldBaseModel} obj - button form field node
     * @returns {void}
     */
    FormDesigner.prototype.resetButtonProperties = function (obj) {
        var host = document.getElementById(obj.id + '_content_html_element') ||
            document.getElementById(obj.id + '_html_element');
        var inputElement = host &&
            host.querySelector('input.e-pv-buttonItem, input[type="button"]');
        if (inputElement) {
            obj.name = 'buttonField';
            obj.value = '';
            obj.fontFamily = 'Helvetica';
            obj.fontSize = 10;
            obj.fontStyle = 'None';
            obj.color = 'black';
            obj.backgroundColor = '#daeaf7ff';
            obj.alignment = 'center';
            obj.visibility = 'visible';
            obj.isReadonly = false;
            obj.isRequired = false;
            obj.tooltip = '';
            obj.isPrint = true;
            obj.borderColor = '#303030';
            obj.thickness = 1;
            obj.actions = undefined;
            this.updateTextboxProperties(obj, inputElement);
            var nameKey_1 = obj.id ? obj.id.split('_')[0] : '';
            if (nameKey_1 && this.pdfViewer.nameTable[nameKey_1]) {
                this.pdfViewer.nameTable[nameKey_1].actions = undefined;
            }
            var collectionIndex = this.pdfViewer.formFieldCollections.findIndex(function (field) { return field.id === nameKey_1 || field.id === obj.id; });
            if (collectionIndex > -1) {
                this.pdfViewer.formFieldCollections[collectionIndex].actions = undefined;
            }
        }
    };
    FormDesigner.prototype.resetPasswordProperties = function (obj) {
        var inputElement = document.getElementById(obj.id + '_content_html_element').firstElementChild.firstElementChild;
        if (inputElement) {
            obj.name = 'passswordField';
            obj.value = '';
            obj.fontFamily = 'Helvetica';
            obj.fontSize = 10;
            obj.fontStyle = 'None';
            obj.color = 'black';
            obj.backgroundColor = '#daeaf7ff';
            obj.alignment = 'left';
            obj.visibility = 'visible';
            obj.isReadonly = false;
            obj.isRequired = false;
            obj.tooltip = '';
            obj.isPrint = true;
            obj.borderColor = '#303030';
            obj.thickness = 1;
            obj.maxLength = 0;
            this.updatePasswordFieldProperties(obj, inputElement);
        }
    };
    FormDesigner.prototype.resetCheckboxProperties = function (obj) {
        var inputElement = document.getElementById(obj.id + '_content_html_element').firstElementChild.firstElementChild;
        if (inputElement) {
            obj.name = 'checkboxField';
            obj.isChecked = false;
            obj.backgroundColor = '#daeaf7ff';
            obj.visibility = 'visible';
            obj.isReadonly = false;
            obj.isRequired = false;
            obj.tooltip = '';
            obj.isPrint = true;
            obj.borderColor = '#303030';
            obj.thickness = 1;
            this.updateCheckboxProperties(obj, inputElement);
        }
    };
    FormDesigner.prototype.resetRadioButtonProperties = function (obj) {
        var inputElement = document.getElementById(obj.id + '_content_html_element').firstElementChild.firstElementChild;
        if (inputElement) {
            obj.name = 'RadioButtonField';
            obj.isSelected = false;
            obj.backgroundColor = '#daeaf7ff';
            obj.visibility = 'visible';
            obj.isReadonly = false;
            obj.isRequired = false;
            obj.tooltip = '';
            obj.isPrint = true;
            obj.borderColor = '#303030';
            obj.thickness = 1;
            this.updateRadioButtonProperties(obj, inputElement);
        }
    };
    FormDesigner.prototype.resetDropdownListProperties = function (obj) {
        var inputElement = document.getElementById(obj.id + '_content_html_element').firstElementChild.firstElementChild;
        if (inputElement) {
            obj.name = 'dropDownField';
            obj.value = '';
            obj.fontFamily = 'Helvetica';
            obj.fontSize = 10;
            obj.fontStyle = 'None';
            obj.color = 'black';
            obj.backgroundColor = '#daeaf7ff';
            obj.alignment = 'left';
            obj.visibility = 'visible';
            obj.isReadonly = false;
            obj.isRequired = false;
            obj.tooltip = '';
            obj.isPrint = true;
            obj.borderColor = '#303030';
            obj.thickness = 1;
            obj.options = [];
            this.updateDropdownListProperties(obj, inputElement);
            if (obj.options) {
                this.updateDropDownListDataSource(obj, inputElement);
            }
        }
    };
    FormDesigner.prototype.resetListBoxProperties = function (obj) {
        var inputElement = document.getElementById(obj.id + '_content_html_element').firstElementChild.firstElementChild;
        if (inputElement) {
            obj.name = 'listBoxField';
            obj.value = '';
            obj.fontFamily = 'Helvetica';
            obj.fontSize = 10;
            obj.fontStyle = 'None';
            obj.color = 'black';
            obj.backgroundColor = '#daeaf7ff';
            obj.alignment = 'left';
            obj.visibility = 'visible';
            obj.isReadonly = false;
            obj.isRequired = false;
            obj.tooltip = '';
            obj.isPrint = true;
            obj.borderColor = '#303030';
            obj.thickness = 1;
            obj.options = [];
            this.updateListBoxProperties(obj, inputElement);
            if (obj.options) {
                this.updateDropDownListDataSource(obj, inputElement);
            }
        }
    };
    FormDesigner.prototype.resetSignatureTextboxProperties = function (obj) {
        var inputElement = document.getElementById(obj.id + '_content_html_element').firstElementChild;
        if (inputElement) {
            obj.name = 'signatureField';
            obj.value = '';
            obj.fontFamily = 'Helvetica';
            obj.fontSize = 10;
            obj.fontStyle = 'None';
            obj.color = 'black';
            obj.backgroundColor = '#daeaf7ff';
            obj.borderColor = '#303030';
            obj.thickness = 1;
            obj.isRequired = false;
            obj.isReadonly = false;
            obj.tooltip = '';
            obj.isPrint = true;
            obj.visibility = 'visible';
            this.updateSignatureFieldProperties(obj, inputElement);
        }
    };
    /**
     * Deletes the form field from the PDF page.
     *
     * @param {string} formFieldId - It describes about the form field id
     * @param {boolean} addAction - It describes about the addAction
     * @returns {void}
     */
    FormDesigner.prototype.deleteFormField = function (formFieldId, addAction) {
        if (addAction === void 0) { addAction = true; }
        var formField = this.getFormField(formFieldId);
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField) && formFieldId) {
            var data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
            var FormfieldsData = JSON.parse(data);
            this.pdfViewer.formFieldCollection =
                this.pdfViewer.formFieldCollection.filter(function (field) { return formFieldId.id !== field.id; });
            for (var i = 0; i < this.pdfViewer.formFieldCollections.length; i++) {
                if (formFieldId.id === this.pdfViewer.formFieldCollections[parseInt(i.toString(), 10)].id) {
                    for (var j = 0; j < FormfieldsData.length; j++) {
                        if (formFieldId.name === FormfieldsData[parseInt(j.toString(), 10)].FieldName) {
                            FormfieldsData.splice(j, 1);
                            var field = this.pdfViewer.formFieldCollections[parseInt(j.toString(), 10)];
                            this.pdfViewer.formFieldCollections.splice(i, 1);
                            var stringify = JSON.stringify(FormfieldsData);
                            this.pdfViewerBase.sessionStorageManager.setItem(this.pdfViewerBase.documentId + '_formfields', stringify);
                            this.pdfViewer.fireFormFieldRemoveEvent('formFieldRemove', field, field.pageIndex);
                            if (this.pdfViewer.formFieldsModule && !this.pdfViewer.formFieldsModule.isCollaborativeImport) {
                                // Fire formFieldChanged event for collaborative editing
                                this.pdfViewer.fireFormFieldChangedEvent(_base_types__WEBPACK_IMPORTED_MODULE_8__/* .EditAction */ .ZH.Delete, field);
                            }
                            if (addAction && this.pdfViewer.annotation) {
                                this.pdfViewer.annotation.addAction(field.pageIndex, null, field, 'Delete', '', field, field);
                            }
                        }
                    }
                }
            }
        }
        if (formField) {
            this.clearSelection(formFieldId);
            this.pdfViewer.remove(formField);
            this.pdfViewer.renderDrawing();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewer.toolbar) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewer.toolbar.formDesignerToolbarModule)) {
                this.pdfViewer.toolbar.formDesignerToolbarModule.showHideDeleteIcon(false);
            }
            if (this.pdfViewerBase.formFieldCollection.length > 0) {
                this.pdfViewerBase.enableFormFieldButton(true);
            }
            else {
                this.pdfViewerBase.enableFormFieldButton(false);
            }
            if (this.pdfViewer.formFieldsModule && !this.pdfViewer.formFieldsModule.isCollaborativeImport) {
                // Fire formFieldChanged event for collaborative editing
                this.pdfViewer.fireFormFieldChangedEvent(_base_types__WEBPACK_IMPORTED_MODULE_8__/* .EditAction */ .ZH.Delete, formField);
            }
            if (addAction && this.pdfViewer.annotation) {
                this.pdfViewer.annotation.addAction(this.pdfViewerBase.currentPageNumber, null, formField, 'Delete', '', formField, formField);
            }
        }
    };
    /**
     * Clears the selection of the form field in the PDF page.
     *
     * @param {string} formFieldId - It describes about the form field id
     * @returns {void}
     */
    FormDesigner.prototype.clearSelection = function (formFieldId) {
        var formField;
        var formFieldCollectionObject;
        if (typeof formFieldId === 'object') {
            formFieldCollectionObject = this.getAnnotationsFromAnnotationCollections(formFieldId.id);
            formField = this.pdfViewer.nameTable[formFieldCollectionObject.id];
        }
        if (typeof formFieldId === 'string') {
            formFieldCollectionObject = this.getAnnotationsFromAnnotationCollections(formFieldId);
            formField = this.pdfViewer.nameTable[formFieldCollectionObject.id];
        }
        if (formField && (this.pdfViewer.selectedItems && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewer.selectedItems.properties.formFields)
            && this.pdfViewer.selectedItems.properties.formFields.length > 0
            && this.pdfViewer.selectedItems.properties.formFields[0].id === formField.id)) {
            var pageId = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewerBase.activeElements.activePageID) ?
                this.pdfViewerBase.activeElements.activePageID : formField.pageIndex;
            this.pdfViewer.clearSelection(pageId);
        }
    };
    /**
     * @param {string} mode - It describes about the mode
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.setMode = function (mode) {
        if (mode && mode.indexOf('designer') !== -1) {
            this.enableDisableFormFieldsInteraction(true);
            this.pdfViewerBase.disableTextSelectionMode();
        }
        else {
            this.enableDisableFormFieldsInteraction(false);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewer.toolbarModule)) {
                this.pdfViewer.toolbarModule.updateInteractionItems();
            }
        }
    };
    FormDesigner.prototype.enableDisableFormFieldsInteraction = function (enableDesignerMode) {
        var collections = this.pdfViewer.formFieldCollection;
        if (collections && collections.length > 0) {
            for (var i = 0; i < collections.length; i++) {
                var element = document.getElementById(collections[parseInt(i.toString(), 10)].id + '_content_html_element');
                var designerName = document.getElementById(collections[parseInt(i.toString(), 10)].id + '_designer_name');
                if (element) {
                    if (enableDesignerMode) {
                        this.pdfViewer.designerMode = true;
                        element.style.pointerEvents = 'none';
                        // Fields are movable in designer mode; reflect it on the cursor.
                        element.style.cursor = 'move';
                        designerName.innerHTML = collections[parseInt(i.toString(), 10)].name;
                        var zoomValue = this.pdfViewerBase.getZoomFactor();
                        designerName.style.fontSize = this.defaultFontSize + 'px';
                        designerName.style.position = 'absolute';
                        switch (collections[parseInt(i.toString(), 10)].formFieldAnnotationType) {
                            case 'Textbox':
                            case 'PasswordField':
                            case 'DropdownList':
                            case 'ListBox':
                            case 'SignatureField':
                            case 'InitialField':
                            case 'BarcodeField':
                            case 'RadioButton': {
                                var inputElement = document.getElementById(collections[parseInt(i.toString(), 10)].id + '_content_html_element').firstElementChild.firstElementChild;
                                inputElement.style.pointerEvents = 'none';
                                break;
                            }
                            case 'Checkbox': {
                                var checkboxDivElement = document.getElementById(collections[parseInt(i.toString(), 10)].id + '_content_html_element').firstElementChild.firstElementChild.lastElementChild;
                                checkboxDivElement.style.pointerEvents = 'none';
                                break;
                            }
                        }
                    }
                    else {
                        this.pdfViewer.designerMode = false;
                        element.style.pointerEvents = 'all';
                        // Fill mode: fields are interactive, not movable — clear the move cursor.
                        element.style.cursor = 'default';
                        designerName.innerHTML = '';
                        designerName.style.position = 'initial';
                        if (collections[parseInt(i.toString(), 10)].formFieldAnnotationType === 'RadioButton') {
                            this.updateRadioButtonDesignerProperties(collections[parseInt(i.toString(), 10)], true);
                        }
                        if (collections[parseInt(i.toString(), 10)].formFieldAnnotationType === 'Checkbox') {
                            this.updateCheckboxFormDesignerProperties(collections[parseInt(i.toString(), 10)], true);
                        }
                        switch (collections[parseInt(i.toString(), 10)].formFieldAnnotationType) {
                            case 'Textbox':
                            case 'PasswordField':
                            case 'DropdownList':
                            case 'ListBox':
                            case 'SignatureField':
                            case 'InitialField':
                            case 'BarcodeField':
                            case 'RadioButton': {
                                var inputElement = document.getElementById(collections[parseInt(i.toString(), 10)].id + '_content_html_element').firstElementChild.firstElementChild;
                                inputElement.style.pointerEvents = collections[parseInt(i.toString(), 10)].isReadonly ? (collections[parseInt(i.toString(), 10)].isMultiline ? 'auto' : 'none') : 'auto';
                                break;
                            }
                            case 'Checkbox': {
                                var checkboxDivElement = document.getElementById(collections[parseInt(i.toString(), 10)].id + '_content_html_element').firstElementChild.firstElementChild.lastElementChild;
                                checkboxDivElement.style.pointerEvents = collections[parseInt(i.toString(), 10)].isReadonly ? (collections[parseInt(i.toString(), 10)].isMultiline ? 'auto' : 'none') : 'auto';
                                break;
                            }
                        }
                        this.pdfViewer.clearSelection(collections[parseInt(i.toString(), 10)].pageIndex);
                    }
                }
            }
        }
    };
    FormDesigner.prototype.getAnnotationsFromAnnotationCollections = function (annotationId) {
        var collections = this.pdfViewer.formFieldCollection;
        if (collections && annotationId) {
            for (var i = 0; i < collections.length; i++) {
                if (collections[parseInt(i.toString(), 10)].id === annotationId) {
                    return collections[parseInt(i.toString(), 10)];
                }
            }
        }
        return null;
    };
    /**
     * @param {string} formFieldId - It describes about the form field id
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateSignatureValue = function (formFieldId) {
        for (var i = 0; i < this.pdfViewerBase.formFieldCollection.length; i++) {
            if (formFieldId === this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.id) {
                this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.value = '';
                this.pdfViewer.nameTable[this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.id.split('_')[0]].value = '';
                this.pdfViewer.nameTable[this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.id].value = '';
                this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.signatureType = '';
                this.pdfViewer.nameTable[this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.id.split('_')[0]].signatureType = '';
                this.pdfViewer.nameTable[this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.id].signatureType = '';
            }
        }
    };
    /**
     * @param {string} annotationId - It describes about the annotation id
     * @param {string} fieldName - It describes about the field name
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.removeFieldsFromAnnotationCollections = function (annotationId, fieldName) {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = JSON.parse(data);
        var sessiondata = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
        var sessionformFields;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(sessiondata)) {
            sessionformFields = JSON.parse(sessiondata);
        }
        for (var i = 0; i < formFieldsData.length; i++) {
            if (formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0] === annotationId) {
                formFieldsData.splice(i, 1);
                this.pdfViewerBase.formFieldCollection.splice(i, 1);
                break;
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(sessionformFields)) {
            for (var i = 0; i < sessionformFields.length; i++) {
                if (sessionformFields[parseInt(i.toString(), 10)].FieldName === fieldName) {
                    sessionformFields.splice(parseInt(i.toString(), 10), 1);
                    sessionStorage.setItem(this.pdfViewerBase.documentId + '_formfields', JSON.stringify(sessionformFields));
                    break;
                }
            }
        }
        this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
        var storeObject = this.pdfViewer.annotationsCollection.get(this.pdfViewerBase.documentId + '_annotations_shape');
        if (storeObject) {
            var index = this.pdfViewer.annotationModule.getPageCollection(storeObject, this.pdfViewerBase.currentPageNumber - 1);
            if (index != null && storeObject[parseInt(index.toString(), 10)]) {
                for (var m = 0; m < storeObject[parseInt(index.toString(), 10)].annotations.length; m++) {
                    if (annotationId === storeObject[parseInt(index.toString(), 10)].annotations[parseInt(m.toString(), 10)].id) {
                        storeObject[parseInt(index.toString(), 10)].annotations.splice(m, 1);
                        break;
                    }
                }
                this.pdfViewer.annotationsCollection.set(this.pdfViewerBase.documentId + '_annotations_shape', storeObject);
            }
        }
        var collections = this.pdfViewer.formFieldCollection;
        if (collections && annotationId) {
            for (var i = 0; i < collections.length; i++) {
                if (collections[parseInt(i.toString(), 10)].formFieldId === annotationId) {
                    this.pdfViewer.formFieldCollection.splice(i, 1);
                }
            }
        }
    };
    /**
     * @private
     * @returns {number} - number
     */
    FormDesigner.prototype.setFormFieldIndex = function () {
        if (this.pdfViewer.formFieldCollections.length > 0) {
            var lastFormField = this.pdfViewer.formFieldCollections[this.pdfViewer.formFieldCollections.length - 1];
            // eslint-disable-next-line
            var match = lastFormField && lastFormField.name ? lastFormField.name.match(/\d+/) : null;
            var lastFormFieldIndex = lastFormField && lastFormField.name ? (match && !isNaN(parseInt(match[0], 10))
                ? parseInt(match[0], 10)
                : this.pdfViewer.formFieldCollections.length) : null;
            if (this.isAddFormFieldUi) {
                this.formFieldIndex = this.formFieldIndex > this.pdfViewer.formFieldCollections.length ?
                    lastFormFieldIndex + 1 : this.pdfViewer.formFieldCollections.length + 1;
            }
            else {
                this.formFieldIndex = isNaN(lastFormFieldIndex) ? this.formFieldIndex + 1 : lastFormFieldIndex + 1;
            }
        }
        else {
            this.formFieldIndex++;
        }
        return this.formFieldIndex;
    };
    FormDesigner.prototype.setFormFieldIdIndex = function () {
        this.formFieldIdIndex = this.formFieldIdIndex + 1;
        return this.formFieldIdIndex;
    };
    FormDesigner.prototype.activateTextboxElement = function (formFieldType) {
        var fieldIndex = this.setFormFieldIndex();
        var textboxModel = {
            formFieldAnnotationType: formFieldType,
            name: (this.isDateTimeToolPlacement ? 'DateTime' : 'Textbox') + fieldIndex, value: '', fontFamily: 'Helvetica', fontSize: this.defaultFontSize, fontStyle: 'None', color: 'black',
            backgroundColor: '#daeaf7ff', thickness: 1, borderColor: '#303030', alignment: 'left', isReadonly: false, visibility: 'visible', isRequired: false, isPrint: true, rotateAngle: 0, tooltip: '', customData: '', font: { isItalic: false, isBold: false, isStrikeout: false, isUnderline: false }
        };
        if (this.isDateTimeToolPlacement) {
            textboxModel.isDateField = true;
            textboxModel.isMultiline = false;
            textboxModel.actions = {
                format: { script: FormDesigner.defaultDateTimeFormatScript }
            };
        }
        else {
            textboxModel.isDateField = false;
            textboxModel.actions = null;
        }
        this.pdfViewer.drawingObject = textboxModel;
        this.pdfViewer.tool = 'DrawTool';
    };
    /**
     * Arms the draw tool with a QR Code barcode field.
     * @param {FormFieldAnnotationType} formFieldType - The barcode annotation type.
     * @returns {void}
     */
    FormDesigner.prototype.activateBarcodeElement = function (formFieldType) {
        var barcodeModel = {
            formFieldAnnotationType: formFieldType,
            name: 'Barcode' + this.setFormFieldIndex(), value: '', fontFamily: 'Helvetica', fontSize: this.defaultFontSize, fontStyle: 'None', color: 'black',
            backgroundColor: '#ffffffff', thickness: 1, borderColor: '#303030', alignment: 'left', isReadonly: false, visibility: 'visible', isRequired: false, isPrint: true, rotateAngle: 0, tooltip: '', customData: '', font: { isItalic: false, isBold: false, isStrikeout: false, isUnderline: false }
        };
        var barcodeSettings = this.pdfViewer.barcodeFieldSettings;
        barcodeModel.symbology = barcodeSettings.symbology ? barcodeSettings.symbology : _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeSymbology */ .SW.PDF417;
        barcodeModel.xDimension = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeSettings.xDimension) ? barcodeSettings.xDimension : 4;
        barcodeModel.errorCorrectionLevel = barcodeSettings.errorCorrectionLevel ?
            barcodeSettings.errorCorrectionLevel : _base_types__WEBPACK_IMPORTED_MODULE_8__/* .Pdf417ErrorCorrectionLevel */ .TI.Level5;
        barcodeModel.valueFormat = barcodeSettings.valueFormat ? barcodeSettings.valueFormat : _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeValueFormat */ .Ty.TabDelimited;
        barcodeModel.includeFieldNames = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeSettings.includeFieldNames) ?
            barcodeSettings.includeFieldNames : true;
        barcodeModel.fields = barcodeSettings.fields ? barcodeSettings.fields : [];
        barcodeModel.caption = barcodeSettings.caption ? barcodeSettings.caption :
            (this.pdfViewer && this.pdfViewer.fileName ? this.pdfViewer.fileName : '');
        barcodeModel.compressData = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeSettings.compressData) ? barcodeSettings.compressData : false;
        barcodeModel.customValue = barcodeSettings.customValue ? barcodeSettings.customValue : '';
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeSettings.name) && barcodeSettings.name !== '') {
            barcodeModel.name = barcodeSettings.name;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeSettings.tooltip) && barcodeSettings.tooltip !== '') {
            barcodeModel.tooltip = barcodeSettings.tooltip;
        }
        this.pdfViewer.drawingObject = barcodeModel;
        this.pdfViewer.tool = 'DrawTool';
    };
    /**
     * Restores a barcode field to its default appearance and value.
     * @param {PdfFormFieldBaseModel} obj - The barcode field to reset.
     * @returns {void}
     */
    FormDesigner.prototype.resetBarcodeProperties = function (obj) {
        var inputElement = document.getElementById(obj.id + '_content_html_element').firstElementChild;
        if (inputElement) {
            obj.name = 'Barcode';
            obj.value = '';
            obj.symbology = _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeSymbology */ .SW.PDF417;
            obj.fontFamily = 'Helvetica';
            obj.fontSize = 10;
            obj.fontStyle = 'None';
            obj.color = 'black';
            obj.backgroundColor = '#ffffffff';
            obj.borderColor = '#303030';
            obj.thickness = 1;
            obj.isRequired = false;
            obj.isReadonly = false;
            obj.tooltip = '';
            obj.isPrint = true;
            obj.visibility = 'visible';
            obj.xDimension = 4;
            obj.errorCorrectionLevel = _base_types__WEBPACK_IMPORTED_MODULE_8__/* .Pdf417ErrorCorrectionLevel */ .TI.Level5;
            obj.valueFormat = _base_types__WEBPACK_IMPORTED_MODULE_8__/* .BarcodeValueFormat */ .Ty.TabDelimited;
            obj.includeFieldNames = true;
            obj.fields = [];
            obj.caption = '';
            obj.compressData = false;
            obj.customValue = '';
            this.updateBarcodeFieldProperties(obj, inputElement);
        }
    };
    /**
     * Copies the property dialog values onto the selected barcode field.
     * @param {any} selectedItem - The selected form field node.
     * @param {boolean} isUndoRedo - is Undo or Redo.
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateBarcodeFormDesignerProperties = function (selectedItem, isUndoRedo) {
        if (!isUndoRedo) {
            // Live dialog apply: read UI controls onto the model.
            selectedItem.name = this.formFieldName.value;
            selectedItem.tooltip = this.formFieldTooltip.value;
            selectedItem.symbology = this.barcodeSymbologyDropDown ? this.barcodeSymbologyDropDown.value : 'PDF417';
            selectedItem.caption = (this.barcodeCaptionTextBox && this.barcodeCaptionTextBox.value) || '';
            selectedItem.xDimension = (this.barcodeXDimensionInput && this.barcodeXDimensionInput.value) || 4;
            selectedItem.errorCorrectionLevel = (this.barcodeErrorCorrectionDropDown && this.barcodeErrorCorrectionDropDown.value) || selectedItem.errorCorrectionLevel || 'Level5';
            selectedItem.valueFormat = (this.barcodeValueFormatDropDown && this.barcodeValueFormatDropDown.value) || 'TabDelimited';
            selectedItem.includeFieldNames = this.barcodeIncludeFieldNamesCheck ?
                this.barcodeIncludeFieldNamesCheck.checked === true : true;
            selectedItem.compressData = this.barcodeCompressDataCheck ? this.barcodeCompressDataCheck.checked === true : false;
            selectedItem.customValue = (this.barcodeCustomValueTextBox && this.barcodeCustomValueTextBox.value) || '';
            var sourceFields = this.barcodeSourceFieldsMultiSelect && this.barcodeSourceFieldsMultiSelect.value;
            selectedItem.fields = (Array.isArray(sourceFields) ? sourceFields : []);
            if (selectedItem.valueFormat === 'CustomValue') {
                selectedItem.value = '';
            }
            else if (selectedItem.fields.length === 0) {
                selectedItem.value = selectedItem.value || '';
            }
            else {
                selectedItem.value = '';
            }
        }
        // Sync the (possibly mutated) model to the live nameTable, session storage, and formFieldCollection.
        var nameKey = selectedItem.id ? selectedItem.id.split('_')[0] : '';
        var index = nameKey ? this.getFormFiledIndex(nameKey) : -1;
        if (index > -1 && this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)] &&
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField) {
            var liveFF = this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField;
            liveFF.name = selectedItem.name;
            liveFF.tooltip = selectedItem.tooltip;
            liveFF.symbology = selectedItem.symbology;
            liveFF.xDimension = selectedItem.xDimension;
            liveFF.errorCorrectionLevel = selectedItem.errorCorrectionLevel;
            liveFF.valueFormat = selectedItem.valueFormat;
            liveFF.includeFieldNames = selectedItem.includeFieldNames;
            liveFF.fields = selectedItem.fields;
            liveFF.caption = selectedItem.caption;
            liveFF.compressData = selectedItem.compressData;
            liveFF.customValue = selectedItem.customValue;
            liveFF.value = selectedItem.value;
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
        }
        if (nameKey && this.pdfViewer.nameTable[nameKey]) {
            var live = this.pdfViewer.nameTable[nameKey];
            live.name = selectedItem.name;
            live.tooltip = selectedItem.tooltip;
            live.symbology = selectedItem.symbology;
            live.xDimension = selectedItem.xDimension;
            live.errorCorrectionLevel = selectedItem.errorCorrectionLevel;
            live.valueFormat = selectedItem.valueFormat;
            live.includeFieldNames = selectedItem.includeFieldNames;
            live.fields = selectedItem.fields;
            live.caption = selectedItem.caption;
            live.compressData = selectedItem.compressData;
            live.customValue = selectedItem.customValue;
            live.value = selectedItem.value;
        }
        var inputElement = document.getElementById(selectedItem.id + '_content_html_element').firstElementChild;
        if (inputElement) {
            this.updateBarcodeFieldProperties(selectedItem, inputElement);
        }
    };
    /**
     * Redraws the barcode field content from its current value.
     * @param {PdfFormFieldBaseModel} obj - The barcode field.
     * @param {HTMLElement} inputElement - The field content element.
     * @returns {void}
     */
    FormDesigner.prototype.updateBarcodeFieldProperties = function (obj, inputElement) {
        var bounds;
        if (obj.bounds) {
            bounds = { width: obj.bounds.width, height: obj.bounds.height };
        }
        else {
            var fieldId_1 = obj.id.replace('_content', '');
            var field = this.pdfViewer.formFieldCollections.find(function (el) { return el.id === fieldId_1; });
            if (field && field.bounds) {
                bounds = { width: field.bounds.width, height: field.bounds.height };
            }
            else {
                bounds = { width: 200, height: 80 };
            }
            obj.bounds = { width: bounds.width, height: bounds.height };
        }
        var glyphBounds = this.getZoomedBarcodeBounds(bounds, this.pdfViewerBase.getZoomFactor());
        var host = (inputElement.querySelector('[data-barcode-wrapper]')) ? inputElement :
            ((inputElement.parentElement && inputElement.parentElement.classList.contains('foreign-object')) ?
                inputElement.parentElement : inputElement);
        var previous = host.__barcodeGenerator;
        if (previous) {
            try {
                previous.destroy();
            }
            catch (e) { /* ignore */ }
            host.__barcodeGenerator = null;
            host.__barcodeSymbology = null;
        }
        var valueFormat = obj.valueFormat || 'TabDelimited';
        var resolvedFromValue = this.resolveBarcodeValue(obj);
        var resolved = (resolvedFromValue === null || resolvedFromValue === undefined) ? '' : resolvedFromValue;
        var symbology = obj.symbology || 'PDF417';
        var wrapper = (0,_pdf_base_barcode_generator__WEBPACK_IMPORTED_MODULE_14__/* .renderBarcodeField */ .Fw)(resolved, glyphBounds, {
            symbology: symbology,
            errorCorrection: obj.errorCorrectionLevel
        });
        wrapper.style.position = 'absolute';
        var existingWrapper = host.querySelector('[data-barcode-wrapper]');
        if (existingWrapper) {
            existingWrapper.replaceWith(wrapper);
        }
        else {
            host.appendChild(wrapper);
        }
        (0,_pdf_base_barcode_generator__WEBPACK_IMPORTED_MODULE_14__/* .mountBarcodeGenerator */ .Dq)(wrapper, resolved, glyphBounds, {
            symbology: symbology,
            errorCorrection: obj.errorCorrectionLevel,
            caption: obj.caption,
            xDimension: obj.xDimension,
            compressData: obj.compressData === true
        });
        var designerNameId = obj.id.split('_')[0] + '_designer_name';
        var divElement = host.querySelector('#' + designerNameId) ||
            (host.parentElement && host.parentElement.querySelector('#' + designerNameId));
        if (divElement) {
            divElement.style.fontSize = this.defaultFontSize + 'px';
            if (this.pdfViewer.designerMode) {
                divElement.innerHTML = obj.name;
                divElement.style.position = 'absolute';
            }
            else {
                divElement.innerHTML = '';
                divElement.style.position = 'initial';
            }
        }
        else {
            var newDivElement = document.createElement('div');
            newDivElement.id = designerNameId;
            newDivElement.style.fontSize = this.defaultFontSize + 'px';
            newDivElement.className = 'e-pv-show-designer-name';
            if (this.pdfViewer.designerMode) {
                newDivElement.innerHTML = obj.name;
                newDivElement.style.position = 'absolute';
            }
            else {
                newDivElement.innerHTML = '';
                newDivElement.style.position = 'initial';
            }
            host.appendChild(newDivElement);
        }
        if (!this.isDrawHelper && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.tooltip) && obj.tooltip !== '') {
            this.setToolTip(obj.tooltip, wrapper);
        }
        var inner = wrapper.__barcodeGenerator;
        if (inner) {
            host.__barcodeGenerator = inner;
            host.__barcodeSymbology = wrapper.__barcodeSymbology;
        }
        void valueFormat;
    };
    /**
     * Resolves the live value to encode for a barcode field.
     * `CustomValue` returns `customValue`. `TabDelimited` and `Xml` build the
     * payload from the named `fields` against the current form-field values.
     * Returns the resolved string, or `null` when nothing should be rendered.
     * @param {PdfFormFieldBaseModel} obj - The barcode field.
     * @returns {string | null} The resolved payload, or null when no payload is available.
     */
    FormDesigner.prototype.resolveBarcodeValue = function (obj) {
        var valueFormat = obj.valueFormat || 'TabDelimited';
        if (valueFormat === 'CustomValue') {
            return obj.customValue;
        }
        if (!Array.isArray(obj.fields) || obj.fields.length === 0) {
            return obj.value;
        }
        var includeNames = obj.includeFieldNames !== false;
        var names = [];
        var values = [];
        for (var i = 0; i < obj.fields.length; i++) {
            var name_1 = obj.fields[parseInt(i.toString(), 10)];
            if (!name_1) {
                continue;
            }
            if (includeNames) {
                names.push(name_1);
            }
            values.push(this.getLinkedFormFieldValue(name_1));
        }
        if (valueFormat === 'Xml') {
            return this.buildBarcodeXmlPayload(obj, names, values, includeNames);
        }
        if (values.length === 0 || values.every(function (s) { return s === ''; })) {
            return includeNames ? names.join('\t') : '';
        }
        return this.buildBarcodeTabPayload(names, values, includeNames);
    };
    /**
     * Resolves the current value of a linked form field by name.
     * The primary source is `formFieldCollections`; during undo/redo that
     * collection may not be re-synced yet, so `formFieldCollection` and
     * `nameTable` are used as fallbacks so the fresh value wins.
     * @param {string} name - The linked form field name.
     * @returns {string} The resolved value ('' when the field is unknown).
     */
    FormDesigner.prototype.getLinkedFormFieldValue = function (name) {
        var _this = this;
        var field = Object.keys(this.pdfViewer.nameTable || {})
            .map(function (key) { return _this.pdfViewer.nameTable[key]; })
            .find(function (x) { return x && x.name === name; });
        if (!field) {
            field = ((this.pdfViewerBase.formFieldCollection || [])
                .map(function (x) { return x && x.FormField; })
                .find(function (x) { return x && x.name === name; }));
        }
        if (!field) {
            field = (this.pdfViewer.formFieldCollections || []).find(function (x) { return x.name === name; });
        }
        if (!field) {
            return '';
        }
        return this.getFormFieldValue(field);
    };
    /**
     * Resolves the live value of a single form field model.
     * @param {any} field - The form field model.
     * @returns {string} The resolved value.
     */
    FormDesigner.prototype.getFormFieldValue = function (field) {
        var fieldType = field.type || field.formFieldAnnotationType;
        if (fieldType === 'CheckBox' || fieldType === 'Checkbox') {
            return field.isChecked ? (field.value || 'Yes') : 'No';
        }
        if (fieldType === 'RadioButton') {
            return this.getRadioButtonGroupValue(field.name);
        }
        if (fieldType === 'DropDown' || fieldType === 'DropdownList' || fieldType === 'ListBox') {
            return this.getSelectedOptionValues(field);
        }
        if (field.value !== undefined && field.value !== null) {
            return String(field.value);
        }
        return '';
    };
    /**
     * Resolves the selected value of a radio button group. When no kid of the
     * group is selected the export value is `Off`.
     * @param {string} groupName - The shared radio button name.
     * @returns {string} The selected export value, or `Off`.
     */
    FormDesigner.prototype.getRadioButtonGroupValue = function (groupName) {
        var _this = this;
        if (!groupName) {
            return 'Off';
        }
        var selected = Object.keys(this.pdfViewer.nameTable || {})
            .map(function (key) { return _this.pdfViewer.nameTable[key]; })
            .filter(function (x) { return x && x.formFieldAnnotationType === 'RadioButton' && x.name === groupName; })
            .find(function (x) { return Boolean(x.isSelected && x.value); });
        if (!selected) {
            selected = (this.pdfViewer.formFieldCollections || []).filter(function (x) { return x.type === 'RadioButton' && x.name === groupName; }).find(function (x) { return Boolean(x.isSelected && x.value); });
        }
        if (!selected) {
            selected = ((this.pdfViewerBase.formFieldCollection || [])
                .map(function (x) { return x && x.FormField; })
                .filter(function (x) { return x && x.type === 'RadioButton' && x.name === groupName; })
                .find(function (x) { return Boolean(x.isSelected && x.value); }));
        }
        return selected ? String(selected.value) : 'Off';
    };
    /**
     * Resolves the exported values of the selected items of a DropDown/ListBox field.
     * @param {any} field - The DropDown or ListBox form field model.
     * @returns {string} The comma-joined selected item values.
     */
    FormDesigner.prototype.getSelectedOptionValues = function (field) {
        var indices = field.selectedIndex || [];
        var items = field.options || [];
        var labels = [];
        for (var j = 0; j < indices.length; j++) {
            var item = items[parseInt(indices[parseInt(j.toString(), 10)].toString(), 10)];
            if (item && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item.itemValue)) {
                labels.push(item.itemValue);
            }
        }
        return labels.join(',');
    };
    /**
     * Builds the XFDF payload for `Xml` value formats.
     * @param {PdfFormFieldBaseModel} obj - The barcode field.
     * @param {string[]} names - The linked field names.
     * @param {string[]} values - The linked field values.
     * @param {boolean} includeNames - Whether field names are part of the payload.
     * @returns {string} The XFDF payload.
     */
    FormDesigner.prototype.buildBarcodeXmlPayload = function (obj, names, values, includeNames) {
        var _this = this;
        var xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<xfdf xmlns="http://ns.adobe.com/xfdf/" xml:space="preserve">\n' +
            '<f href="' + this.escapeXml(obj.caption || '') + '"/>\n' +
            '<fields>\n';
        if (values.length === 0 || values.every(function (s) { return s === ''; })) {
            names.forEach(function (name) {
                xml += '<field name="' + _this.escapeXml(name) +
                    '"><value></value></field>\n';
            });
        }
        else {
            values.forEach(function (value, index) {
                var fieldName = includeNames
                    ? names[index]
                    : ('Field' + (index + 1));
                xml += '<field name="' + _this.escapeXml(fieldName) +
                    '"><value>' + _this.escapeXml(value) + '</value></field>\n';
            });
        }
        return xml + '</fields>\n</xfdf>\n';
    };
    /**
     * Builds the tab-delimited payload for `TabDelimited` value formats.
     * @param {string[]} names - The linked field names.
     * @param {string[]} values - The linked field values.
     * @param {boolean} includeNames - Whether field names are part of the payload.
     * @returns {string} The tab-delimited payload.
     */
    FormDesigner.prototype.buildBarcodeTabPayload = function (names, values, includeNames) {
        var row = values.join('\t');
        return includeNames ? names.join('\t') + '\r' + row : row;
    };
    FormDesigner.prototype.escapeXml = function (value) {
        return value.replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    };
    /**
     * Refreshes the visible barcode glyph for a single barcode field in place.
     * When the symbology changes the old generator is destroyed and a fresh
     * one is appended; otherwise the existing generator is mutated so the
     * new value / colors / EC level take effect without recreating the host.
     * @param {PdfFormFieldBaseModel} obj - The barcode field.
     * @param {HTMLElement} [host] - Optional explicit host element. When omitted,
     *     the function looks up the field's `_content_html_element`.
     * @returns {void}
     */
    FormDesigner.prototype.refreshBarcodeGlyph = function (obj, host) {
        if (!obj || obj.formFieldAnnotationType !== 'BarcodeField') {
            return;
        }
        var inputElement = host || this.getBarcodeGlyphHost(obj);
        if (!inputElement) {
            return;
        }
        this.updateBarcodeFieldProperties(obj, inputElement);
        if (this.hasValidBarcodeGlyph(inputElement)) {
            this.barcodeLastRenderableState = this.captureBarcodeState(obj);
        }
    };
    /**
     * Resolves the element that hosts the barcode glyph for a field. Committed
     * fields keep their glyph in `<id>_content_html_element`.
     * @param {PdfFormFieldBaseModel} obj - The barcode field.
     * @returns {HTMLElement} The glyph host element, or null.
     */
    FormDesigner.prototype.getBarcodeGlyphHost = function (obj) {
        var elementId = obj.id.includes('_') ? obj.id : obj.id + "_content";
        return document.getElementById(elementId + '_html_element');
    };
    FormDesigner.prototype.getBarcodeResizeStartBounds = function () {
        return this.barcodeResizeStartState && this.barcodeResizeStartState.bounds
            ? this.barcodeResizeStartState.bounds : null;
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - The resized barcode form field.
     * @returns {void}
     * @private
     */
    FormDesigner.prototype.revertBarcodeResizeIfReduced = function (obj) {
        if (!obj || obj.formFieldAnnotationType !== 'BarcodeField') {
            return;
        }
        var startBounds = this.getBarcodeResizeStartBounds();
        var isBoundsReduced = !!(startBounds && obj.bounds &&
            (obj.bounds.width < startBounds.width || obj.bounds.height < startBounds.height));
        if (isBoundsReduced && !this.isBarcodeRenderableAtBounds(obj)) {
            this.revertBarcodeResize(obj);
        }
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - The barcode field.
     * @returns {void}
     * @private
     */
    FormDesigner.prototype.revertBarcodeResize = function (obj) {
        if (!obj) {
            return;
        }
        var fieldId = obj.id.split('_')[0];
        var startState = this.barcodeResizeStartState;
        var lastState = this.barcodeLastRenderableState;
        var snapshot = null;
        if (startState && startState.fieldId === fieldId) {
            snapshot = startState;
        }
        else if (lastState && lastState.fieldId === fieldId) {
            snapshot = lastState;
        }
        this.barcodeResizeStartState = null;
        this.barcodeLastRenderableState = null;
        if (!snapshot) {
            return;
        }
        this.revertBarcodeToSnapshot(obj, snapshot);
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - The barcode field.
     * @returns {void}
     * @private
     */
    FormDesigner.prototype.beginBarcodeResizeTracking = function (obj) {
        if (!obj || obj.formFieldAnnotationType !== 'BarcodeField') {
            return;
        }
        this.barcodeResizeStartState = this.captureBarcodeState(obj);
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - The barcode field.
     * @returns {IBarcodeResizeState} The captured bounds and glyph markup.
     */
    FormDesigner.prototype.captureBarcodeState = function (obj) {
        var child = obj.wrapper && obj.wrapper.children ? obj.wrapper.children[0] : null;
        var elementId = obj.id.includes('_') ? obj.id : obj.id + "_content";
        var htmlElement = document.getElementById(elementId + '_html_element');
        var glyphHost = htmlElement ?
            htmlElement.querySelector('[data-barcode-wrapper]') : null;
        return {
            fieldId: obj.id.split('_')[0],
            bounds: obj.bounds ? { x: obj.bounds.x, y: obj.bounds.y, width: obj.bounds.width, height: obj.bounds.height } : null,
            wrapperBounds: obj.wrapper && obj.wrapper.bounds ?
                new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(obj.wrapper.bounds.x, obj.wrapper.bounds.y, obj.wrapper.bounds.width, obj.wrapper.bounds.height) : null,
            wrapperOffset: obj.wrapper ?
                { x: obj.wrapper.offsetX, y: obj.wrapper.offsetY } : null,
            actualSize: child && child.actualSize ?
                { width: child.actualSize.width, height: child.actualSize.height } : null,
            offset: child ? { x: child.offsetX, y: child.offsetY } : null,
            glyphHTML: glyphHost ? glyphHost.innerHTML : ''
        };
    };
    /**
     * @param {HTMLElement} htmlElement - The field's html element wrapper.
     * @returns {boolean} True when a valid barcode SVG is present.
     */
    FormDesigner.prototype.hasValidBarcodeGlyph = function (htmlElement) {
        if (!htmlElement) {
            return false;
        }
        var svg = htmlElement.querySelector('svg');
        return !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(svg) && svg.clientWidth > 60 && svg.clientHeight > 60 && svg.childNodes.length > 0;
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - The barcode field.
     * @param {IBarcodeResizeState} snapshot - The state captured before the resize refresh.
     * @returns {void}
     * @private
     */
    FormDesigner.prototype.revertBarcodeToSnapshot = function (obj, snapshot) {
        if (!obj || !snapshot) {
            return;
        }
        if (snapshot.bounds) {
            obj.bounds = { x: snapshot.bounds.x, y: snapshot.bounds.y,
                width: snapshot.bounds.width, height: snapshot.bounds.height };
        }
        var child = obj.wrapper && obj.wrapper.children ? obj.wrapper.children[0] : null;
        if (snapshot.wrapperBounds && obj.wrapper) {
            obj.wrapper.bounds = snapshot.wrapperBounds;
            obj.wrapper.offsetX = snapshot.wrapperOffset.x;
            obj.wrapper.offsetY = snapshot.wrapperOffset.y;
            if (obj.wrapper.actualSize) {
                obj.wrapper.actualSize.width = snapshot.wrapperBounds.width;
                obj.wrapper.actualSize.height = snapshot.wrapperBounds.height;
            }
        }
        var baseField = this.pdfViewer.nameTable[obj.id.split('_')[0]];
        if (baseField && baseField !== obj && snapshot.bounds) {
            baseField.bounds = { x: snapshot.bounds.x, y: snapshot.bounds.y,
                width: snapshot.bounds.width, height: snapshot.bounds.height };
        }
        if (snapshot.actualSize && child && child.actualSize) {
            child.actualSize.width = snapshot.actualSize.width;
            child.actualSize.height = snapshot.actualSize.height;
        }
        if (snapshot.offset && child) {
            child.offsetX = snapshot.offset.x;
            child.offsetY = snapshot.offset.y;
        }
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        if (snapshot.actualSize && child) {
            var elementId = obj.id.includes('_') ? obj.id : obj.id + "_content";
            var htmlElement = document.getElementById(elementId + '_html_element');
            if (htmlElement) {
                var point = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(child).topLeft;
                htmlElement.style.cssText = "height: " + snapshot.actualSize.height * zoomValue + "px;\n                    width: " + snapshot.actualSize.width * zoomValue + "px;left: " + point.x * zoomValue + "px;top: " + point.y * zoomValue + "px;\n                    position: absolute;transform: rotate(" + (child.rotateAngle + child.parentTransform) + "deg);\n                    pointer-events: " + (this.pdfViewer.designerMode ? 'none' : 'all') + ";visibility: " + (child.visible ? 'visible' : 'hidden') + ";\n                    opacity: " + child.style.opacity + ";";
                var glyphHost = htmlElement.querySelector('[data-barcode-wrapper]');
                if (glyphHost && snapshot.glyphHTML) {
                    glyphHost.innerHTML = snapshot.glyphHTML;
                }
            }
        }
        this.pdfViewer.drawing.nodePropertyChange(obj, {
            bounds: {
                x: snapshot.wrapperOffset ? snapshot.wrapperOffset.x : obj.wrapper.offsetX,
                y: snapshot.wrapperOffset ? snapshot.wrapperOffset.y : obj.wrapper.offsetY,
                width: snapshot.bounds ? snapshot.bounds.width : obj.bounds.width,
                height: snapshot.bounds ? snapshot.bounds.height : obj.bounds.height
            }
        });
    };
    FormDesigner.prototype.getBarcodeBounds = function (obj) {
        var fallback = { width: 200, height: 80 };
        var base = obj.bounds ?
            { width: obj.bounds.width, height: obj.bounds.height } : fallback;
        return this.getZoomedBarcodeBounds(base, this.pdfViewerBase.getZoomFactor());
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - The barcode field.
     * @returns {boolean} True when the barcode renders at the current bounds.
     * @private
     */
    FormDesigner.prototype.isBarcodeRenderableAtBounds = function (obj) {
        if (!obj || obj.formFieldAnnotationType !== 'BarcodeField') {
            return true;
        }
        var resolvedFromValue = this.resolveBarcodeValue(obj);
        var resolved = (resolvedFromValue === null || resolvedFromValue === undefined) ? '' : resolvedFromValue;
        var base = obj.bounds ?
            { width: obj.bounds.width, height: obj.bounds.height } : { width: 200, height: 80 };
        return (0,_pdf_base_barcode_generator__WEBPACK_IMPORTED_MODULE_14__/* .isBarcodeRenderableAt */ .mp)(resolved, base, {
            symbology: obj.symbology || 'PDF417',
            errorCorrection: obj.errorCorrectionLevel,
            caption: obj.caption,
            xDimension: obj.xDimension,
            compressData: obj.compressData === true
        });
    };
    FormDesigner.prototype.getZoomedBarcodeBounds = function (bounds, zoomValue) {
        return {
            width: bounds.width * zoomValue,
            height: bounds.height * zoomValue
        };
    };
    /**
     * Walks the document for any BarcodeField that links to `fieldName` and
     * refreshes its glyph. Called whenever a form field's value changes so
     * the encoded payload stays in sync with the underlying field values.
     * @param {string} fieldName - The name of the form field that just changed.
     * @returns {void}
     * @private
     */
    FormDesigner.prototype.refreshBarcodeGlyphsForLinkedField = function (fieldName) {
        if (!fieldName || !this.pdfViewerBase) {
            return;
        }
        var barcodeFields = this.getBarcodeFieldsLinkedTo(fieldName);
        for (var i = 0; i < barcodeFields.length; i++) {
            this.refreshBarcodeGlyph(barcodeFields[parseInt(i.toString(), 10)]);
        }
    };
    /**
     * Collects every BarcodeField whose linked `fields` list contains `fieldName`.
     * Lookup uses the same resolution order as the value binding
     * (`formFieldCollection`, then `nameTable`) so undo/redo and programmatic
     * updates resolve the same field object the value was written to.
     * `CustomValue` barcodes never depend on other fields and are skipped.
     * @param {string} fieldName - The name of the form field that just changed.
     * @returns {PdfFormFieldBaseModel[]} The barcode fields to refresh.
     */
    FormDesigner.prototype.getBarcodeFieldsLinkedTo = function (fieldName) {
        var barcodeFields = [];
        var seen = {};
        var addIfLinked = function (ff) {
            if (!ff || ff.formFieldAnnotationType !== 'BarcodeField') {
                return;
            }
            if (ff.valueFormat === 'CustomValue') {
                return;
            }
            if (!Array.isArray(ff.fields) || ff.fields.indexOf(fieldName) === -1) {
                return;
            }
            if (seen[ff.name]) {
                return;
            }
            seen[ff.name] = true;
            barcodeFields.push(ff);
        };
        var collection = this.pdfViewerBase.formFieldCollection || [];
        for (var i = 0; i < collection.length; i++) {
            var ff = collection[parseInt(i.toString(), 10)] &&
                collection[parseInt(i.toString(), 10)].FormField;
            addIfLinked(ff);
        }
        var nameTable = this.pdfViewer.nameTable || {};
        var keys = Object.keys(nameTable);
        for (var i = 0; i < keys.length; i++) {
            addIfLinked(nameTable[keys[parseInt(i.toString(), 10)]]);
        }
        return barcodeFields;
    };
    FormDesigner.prototype.activatePasswordField = function (formFieldType) {
        this.pdfViewer.drawingObject = {
            formFieldAnnotationType: formFieldType,
            name: 'Password' + this.setFormFieldIndex(), value: '', fontFamily: 'Helvetica', fontSize: this.defaultFontSize, fontStyle: 'None', color: 'black',
            alignment: 'left', backgroundColor: '#daeaf7ff', thickness: 1, borderColor: '#303030', isReadonly: false, visibility: 'visible', isRequired: false, isPrint: true, rotateAngle: 0, tooltip: '', font: { isItalic: false, isBold: false, isStrikeout: false, isUnderline: false }
        };
        this.pdfViewer.drawingObject.customData = '';
        this.pdfViewer.tool = 'DrawTool';
    };
    FormDesigner.prototype.activateCheckboxElement = function (formFieldType) {
        this.pdfViewer.drawingObject = {
            formFieldAnnotationType: formFieldType,
            name: 'Check Box' + this.setFormFieldIndex(), isChecked: false, fontSize: this.defaultFontSize, backgroundColor: '#daeaf7ff', color: 'black', thickness: 1, borderColor: '#303030', isReadonly: false, visibility: 'visible', isPrint: true, rotateAngle: 0, tooltip: ''
        };
        this.pdfViewer.drawingObject.customData = '';
        this.pdfViewer.tool = 'DrawTool';
    };
    FormDesigner.prototype.activateRadioButtonElement = function (formFieldType) {
        this.pdfViewer.drawingObject = {
            formFieldAnnotationType: formFieldType,
            name: 'Radio Button' + this.setFormFieldIndex(), isSelected: false, fontSize: this.defaultFontSize, backgroundColor: '#daeaf7ff', color: 'black', thickness: 1, borderColor: '#303030', isReadonly: false, visibility: 'visible', isPrint: true, rotateAngle: 0, tooltip: ''
        };
        this.pdfViewer.drawingObject.customData = '';
        this.pdfViewer.tool = 'DrawTool';
    };
    FormDesigner.prototype.activateDropDownListElement = function (formFieldType, dropDownOptions) {
        this.pdfViewer.drawingObject = {
            formFieldAnnotationType: formFieldType,
            name: 'Dropdown' + this.setFormFieldIndex(), fontFamily: 'Helvetica', fontSize: this.defaultFontSize, fontStyle: 'None', color: 'black', backgroundColor: '#daeaf7ff', thickness: 1, borderColor: '#303030',
            alignment: 'left', isReadonly: false, visibility: 'visible', isRequired: false, isPrint: true, rotateAngle: 0, tooltip: '',
            options: dropDownOptions, isMultiSelect: false, font: { isItalic: false, isBold: false, isStrikeout: false, isUnderline: false }
        };
        this.pdfViewer.drawingObject.customData = '';
        this.pdfViewer.tool = 'DrawTool';
    };
    FormDesigner.prototype.activateListboxElement = function (formFieldType, listBoxOptions) {
        this.pdfViewer.drawingObject = {
            formFieldAnnotationType: formFieldType,
            name: 'List Box' + this.setFormFieldIndex(), fontFamily: 'Helvetica', fontSize: this.defaultFontSize, fontStyle: 'None', color: 'black', backgroundColor: '#daeaf7ff', thickness: 1, borderColor: '#303030',
            alignment: 'left', isReadonly: false, visibility: 'visible', isRequired: false, isPrint: true, rotateAngle: 0, tooltip: '',
            options: listBoxOptions, isMultiSelect: true, font: { isItalic: false, isBold: false, isStrikeout: false, isUnderline: false }
        };
        this.pdfViewer.drawingObject.customData = '';
        this.pdfViewer.tool = 'DrawTool';
    };
    FormDesigner.prototype.activateButtonElement = function (formFieldType) {
        this.pdfViewer.drawingObject = {
            formFieldAnnotationType: formFieldType,
            name: 'Button' + this.setFormFieldIndex(),
            value: 'Button',
            fontFamily: 'Helvetica',
            fontSize: this.defaultFontSize,
            fontStyle: 'None',
            color: 'black',
            backgroundColor: '#daeaf7ff',
            thickness: 1,
            borderColor: '#303030',
            alignment: 'center',
            isReadonly: false,
            visibility: 'visible',
            isRequired: false,
            isPrint: true,
            rotateAngle: 0,
            tooltip: '',
            font: { isItalic: false, isBold: false, isStrikeout: false, isUnderline: false }
        };
        var buttonDrawingObject = this.pdfViewer.drawingObject;
        buttonDrawingObject.actions = undefined;
        this.pdfViewer.drawingObject.customData = '';
        this.pdfViewer.tool = 'DrawTool';
    };
    FormDesigner.prototype.activateSignatureBoxElement = function (formFieldType) {
        var propertyValues = { opacity: 1, backgroundColor: 'rgba(255, 228, 133, 0.35)', width: 19, height: 10, fontSize: this.defaultFontSize, text: null, color: 'black' };
        switch (formFieldType) {
            case 'SignatureField':
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings)) {
                    propertyValues = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings;
                }
                break;
            case 'InitialField':
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.pdfViewer.initialFieldSettings.initialIndicatorSettings)) {
                    propertyValues = this.pdfViewer.initialFieldSettings.initialIndicatorSettings;
                }
                break;
            default:
                break;
        }
        this.pdfViewer.drawingObject = {
            formFieldAnnotationType: formFieldType,
            name: formFieldType === 'InitialField' || this.pdfViewer.isInitialFieldToolbarSelection ? 'Initial' + this.setFormFieldIndex() : 'Signature' + this.setFormFieldIndex(), fontFamily: 'Helvetica', fontSize: this.defaultFontSize, fontStyle: 'None', color: 'black', backgroundColor: '#daeaf7ff', alignment: 'left',
            isReadonly: false, visibility: 'visible', isRequired: false, isPrint: true, rotateAngle: 0, tooltip: '', font: { isItalic: false, isBold: false, isStrikeout: false, isUnderline: false },
            isInitialField: formFieldType === 'InitialField' || this.pdfViewer.isInitialFieldToolbarSelection, signatureIndicatorSettings: { opacity: propertyValues.opacity, backgroundColor: propertyValues.backgroundColor, width: propertyValues.width, height: propertyValues.height, fontSize: propertyValues.fontSize, text: propertyValues.text, color: propertyValues.color }
        };
        this.pdfViewer.drawingObject.customData = '';
        this.pdfViewer.tool = 'DrawTool';
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - It describes about the object
     * @param {HTMLElement} inputElement - It describes about the input element
     * @param {boolean} isPrint - It describes about the isPrint
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateTextboxProperties = function (obj, inputElement, isPrint) {
        var fillColor = '#daeaf7ff';
        // When called with composite wrapper, style chrome on wrapper and text child.
        var isComposite = !!(inputElement && inputElement.classList &&
            inputElement.classList.contains('e-pv-datetime-composite'));
        var compositeWrapper = isComposite ? inputElement : null;
        var textTarget = isComposite
            ? (inputElement.querySelector('.e-pv-formfield-input') || inputElement)
            : inputElement;
        var chromeTarget = compositeWrapper || textTarget;
        textTarget.name = obj.name ? obj.name : 'Textbox' + this.setFormFieldIndex();
        textTarget.value = obj.value ? obj.value : '';
        this.applyProgrammaticAfValue(textTarget, obj);
        var zoomValue = isPrint ? this.defaultZoomValue : this.pdfViewerBase.getZoomFactor();
        if (obj.insertSpaces) {
            var font = ((obj.bounds.width * zoomValue / obj.maxLength) - (obj.fontSize * zoomValue / 2)) - (0.6 * zoomValue);
            textTarget.style.letterSpacing = '' + font + 'px';
            textTarget.style.fontFamily = 'monospace';
            textTarget.style.paddingLeft = (font / 2) + 'px';
        }
        else {
            textTarget.style.fontFamily = obj.fontFamily ? obj.fontFamily : 'Helvetica';
        }
        textTarget.style.fontSize = obj.fontSize ? (obj.fontSize * zoomValue) + 'px' : (10 * zoomValue) + 'px';
        if (isComposite) {
            var fieldHeightPx = obj.bounds && obj.bounds.height ? obj.bounds.height * zoomValue : 0;
            var textFontPx = parseFloat(textTarget.style.fontSize) || 0;
            this.pdfViewerBase.scaleDateTimePickerIcon(chromeTarget, fieldHeightPx > 0 ? fieldHeightPx : textFontPx);
        }
        if (obj.font.isBold) {
            textTarget.style.fontWeight = 'bold';
        }
        if (obj.font.isItalic) {
            textTarget.style.fontStyle = 'italic';
        }
        if (obj.font.isUnderline && obj.font.isStrikeout) {
            textTarget.style.textDecoration = 'underline line-through';
        }
        else if (obj.font.isStrikeout) {
            textTarget.style.textDecoration = 'line-through';
        }
        else if (obj.font.isUnderline) {
            textTarget.style.textDecoration = 'underline';
        }
        if (obj.isTransparent && obj.borderColor === '#ffffffff') {
            chromeTarget.style.backgroundColor = 'transparent';
            chromeTarget.style.borderColor = 'transparent';
        }
        else {
            chromeTarget.style.backgroundColor = obj.backgroundColor ? obj.backgroundColor : '#daeaf7ff';
            chromeTarget.style.borderColor = obj.borderColor ? obj.borderColor : '#303030';
        }
        textTarget.style.color = obj.color ? obj.color : 'black';
        chromeTarget.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        if (isComposite) {
            chromeTarget.style.borderStyle = 'solid';
            chromeTarget.style.boxSizing = 'border-box';
            // Single outer chrome: text input has no own border.
            textTarget.style.border = 'none';
            textTarget.style.borderWidth = '0';
            textTarget.style.backgroundColor = 'transparent';
            textTarget.style.outline = 'none';
            textTarget.style.boxShadow = 'none';
            var pickerBtn = chromeTarget.querySelector('.e-pv-datetime-picker-btn');
            if (pickerBtn) {
                pickerBtn.style.borderLeftColor = obj.borderColor ? obj.borderColor : '#303030';
                pickerBtn.style.pointerEvents = obj.isReadonly ? 'none' : 'auto';
                pickerBtn.tabIndex = obj.isReadonly ? -1 : 0;
                // R2-FIX-09: re-assert 100% height so the button tracks the wrapper after resize.
                pickerBtn.style.height = '100%';
            }
        }
        textTarget.style.textAlign = obj.alignment ? obj.alignment.toLowerCase() : 'left';
        textTarget.style.direction = this.pdfViewer.enableRtl ? 'rtl' : '';
        chromeTarget.style.visibility = obj.visibility ? obj.visibility : 'visible';
        textTarget.style.pointerEvents = obj.isReadonly ? (obj.isMultiline ? 'default' : 'none') : 'default';
        textTarget.style.resize = obj.isMultiline && !this.pdfViewer.isFormDesignerToolbarVisible ? 'none' : 'default';
        if (obj.isReadonly) {
            textTarget.disabled = true;
            textTarget.style.cursor = 'default';
            chromeTarget.style.backgroundColor = obj.backgroundColor !== fillColor ? obj.backgroundColor : 'transparent';
        }
        if (obj.isRequired) {
            textTarget.required = true;
            chromeTarget.style.border = '1px solid red';
            chromeTarget.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.maxLength)) {
            textTarget.maxLength = obj.maxLength === 0 ? 524288 : obj.maxLength;
        }
        textTarget.tabIndex = this.formFieldIndex;
        textTarget.setAttribute('aria-label', this.pdfViewer.element.id + 'formfilldesigner');
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - It describes about the object
     * @param {HTMLElement} inputElement - It describes about the input element
     * @param {boolean} isPrint - It describes about the isPrint
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updatePasswordFieldProperties = function (obj, inputElement, isPrint) {
        var fillColor = '#daeaf7ff';
        inputElement.name = obj.name ? obj.name : 'Password' + this.setFormFieldIndex();
        inputElement.value = obj.value ? obj.value : '';
        inputElement.style.fontFamily = obj.fontFamily ? obj.fontFamily : 'Helvetica';
        var zoomValue = isPrint ? this.defaultZoomValue : this.pdfViewerBase.getZoomFactor();
        inputElement.style.fontSize = obj.fontSize ? (obj.fontSize * zoomValue) + 'px' : (10 * zoomValue) + 'px';
        if (obj.font.isBold) {
            inputElement.style.fontWeight = 'bold';
        }
        if (obj.font.isItalic) {
            inputElement.style.fontStyle = 'italic';
        }
        if (obj.font.isStrikeout) {
            inputElement.style.textDecoration = 'line-through';
        }
        if (obj.font.isUnderline) {
            inputElement.style.textDecoration = 'underline';
        }
        inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        inputElement.style.color = obj.color ? obj.color : 'black';
        inputElement.style.backgroundColor = obj.backgroundColor ? obj.backgroundColor : '#daeaf7ff';
        inputElement.style.borderColor = obj.borderColor ? obj.borderColor : '#303030';
        inputElement.style.textAlign = obj.alignment ? obj.alignment.toLowerCase() : 'left';
        inputElement.style.direction = this.pdfViewer.enableRtl ? 'rtl' : '';
        inputElement.style.visibility = obj.visibility ? obj.visibility : 'visible';
        inputElement.style.pointerEvents = obj.isReadonly ? 'none' : 'default';
        if (obj.isReadonly) {
            inputElement.disabled = true;
            inputElement.style.cursor = 'default';
            inputElement.style.backgroundColor = obj.backgroundColor !== fillColor ? obj.backgroundColor : 'transparent';
        }
        if (obj.isRequired) {
            inputElement.required = true;
            inputElement.style.border = '1px solid red';
            inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.maxLength)) {
            inputElement.maxLength = obj.maxLength === 0 ? 524288 : obj.maxLength;
        }
        inputElement.tabIndex = this.formFieldIndex;
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - It describes about the object
     * @param {HTMLElement} inputElement - It describes about the input element
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateCheckboxProperties = function (obj, inputElement) {
        var fillColor = '#daeaf7ff';
        inputElement.name = obj.name ? obj.name : 'Check Box' + this.setFormFieldIndex();
        inputElement.checked = obj.isChecked ? true : false;
        if (obj.isTransparent && obj.borderColor === '#ffffffff') {
            inputElement.style.backgroundColor = 'transparent';
            inputElement.style.borderColor = 'transparent';
        }
        else {
            inputElement.style.backgroundColor = obj.backgroundColor ? obj.backgroundColor : '#daeaf7ff';
            inputElement.style.borderColor = obj.borderColor ? obj.borderColor : '#303030';
        }
        inputElement.style.visibility = obj.visibility ? obj.visibility : 'visible';
        inputElement.style.pointerEvents = obj.isReadonly ? 'none' : 'default';
        inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        if (obj.isReadonly) {
            inputElement.disabled = true;
            inputElement.style.cursor = 'default';
            inputElement.style.backgroundColor = obj.backgroundColor !== fillColor ? obj.backgroundColor : 'transparent';
        }
        if (obj.isRequired) {
            inputElement.required = true;
            inputElement.style.border = '1px solid red';
            inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        }
        inputElement.tabIndex = this.formFieldIndex;
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - It describes about the object
     * @param {HTMLElement} inputElement - It describes about the input element
     * @param {HTMLElement} labelElement - It describes about the label element
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateRadioButtonProperties = function (obj, inputElement, labelElement) {
        var fillColor = '#daeaf7ff';
        if (!obj.isUnisonSelected) {
            inputElement.name = obj.name ? obj.name : 'Radio Button' + this.setFormFieldIndex();
        }
        inputElement.checked = obj.isSelected ? true : false;
        inputElement.style.backgroundColor = obj.backgroundColor ? obj.backgroundColor : '#daeaf7ff';
        inputElement.style.borderColor = obj.borderColor ? obj.borderColor : '#303030';
        inputElement.style.visibility = obj.visibility ? obj.visibility : 'visible';
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(labelElement)) {
            labelElement.style.pointerEvents = obj.isReadonly ? 'none' : 'default';
        }
        else {
            inputElement.style.pointerEvents = obj.isReadonly ? 'none' : 'default';
        }
        inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        if (obj.isReadonly) {
            inputElement.disabled = true;
            inputElement.style.cursor = 'default';
            inputElement.style.backgroundColor = obj.backgroundColor !== fillColor ? obj.backgroundColor : 'transparent';
            labelElement.style.backgroundColor = obj.backgroundColor !== fillColor ? obj.backgroundColor : 'transparent';
        }
        if (obj.isRequired) {
            inputElement.required = true;
            inputElement.style.border = '1px solid red';
            inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        }
        inputElement.tabIndex = this.formFieldIndex;
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - It describes about the object
     * @param {HTMLElement} inputElement - It describes about the input element
     * @param {boolean} isPrint - It describes about the isPrint
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateDropdownListProperties = function (obj, inputElement, isPrint) {
        var fillColor = '#daeaf7ff';
        inputElement.name = obj.name ? obj.name : 'Dropdown' + this.setFormFieldIndex();
        inputElement.value = obj.value ? obj.value : '';
        inputElement.style.fontFamily = obj.fontFamily ? obj.fontFamily : 'Helvetica';
        var zoomValue = isPrint ? this.defaultZoomValue : this.pdfViewerBase.getZoomFactor();
        inputElement.style.fontSize = obj.fontSize ? (obj.fontSize * zoomValue) + 'px' : (10 * zoomValue) + 'px';
        if (obj.font.isBold) {
            inputElement.style.fontWeight = 'bold';
        }
        if (obj.font.isItalic) {
            inputElement.style.fontStyle = 'italic';
        }
        if (obj.font.isStrikeout) {
            inputElement.style.textDecoration = 'line-through';
        }
        if (obj.font.isUnderline) {
            inputElement.style.textDecoration = 'underline';
        }
        inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        inputElement.style.color = obj.color ? obj.color : 'black';
        inputElement.style.backgroundColor = obj.backgroundColor ? obj.backgroundColor : '#daeaf7ff';
        inputElement.style.borderColor = obj.borderColor ? obj.borderColor : '#303030';
        inputElement.style.textAlign = obj.alignment ? obj.alignment.toLowerCase() : 'left';
        inputElement.style.visibility = obj.visibility ? obj.visibility : 'visible';
        inputElement.style.pointerEvents = obj.isReadonly ? 'none' : 'default';
        if (obj.isReadonly) {
            inputElement.disabled = true;
            inputElement.style.cursor = 'default';
            inputElement.style.backgroundColor = obj.backgroundColor !== fillColor ? obj.backgroundColor : 'transparent';
        }
        if (obj.isRequired) {
            inputElement.required = true;
            inputElement.style.border = '1px solid red';
            inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        }
        inputElement.tabIndex = this.formFieldIndex;
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - It describes about the object
     * @param {HTMLElement} inputElement - It describes about the input element
     * @param {boolean} isPrint - It describes about the isPrint
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateListBoxProperties = function (obj, inputElement, isPrint) {
        var fillColor = '#daeaf7ff';
        inputElement.name = obj.name ? obj.name : 'List Box' + this.setFormFieldIndex();
        inputElement.value = obj.value ? obj.value : '';
        inputElement.style.fontFamily = obj.fontFamily ? obj.fontFamily : 'Helvetica';
        var zoomValue = isPrint ? this.defaultZoomValue : this.pdfViewerBase.getZoomFactor();
        inputElement.style.fontSize = obj.fontSize ? (obj.fontSize * zoomValue) + 'px' : (10 * zoomValue) + 'px';
        if (obj.font.isBold) {
            inputElement.style.fontWeight = 'bold';
        }
        if (obj.font.isItalic) {
            inputElement.style.fontStyle = 'italic';
        }
        if (obj.font.isStrikeout) {
            inputElement.style.textDecoration = 'line-through';
        }
        if (obj.font.isUnderline) {
            inputElement.style.textDecoration = 'underline';
        }
        inputElement.style.color = obj.color ? obj.color : 'black';
        inputElement.style.backgroundColor = obj.backgroundColor ? obj.backgroundColor : '#daeaf7ff';
        inputElement.style.borderColor = obj.borderColor ? obj.borderColor : '#303030';
        inputElement.style.textAlign = obj.alignment ? obj.alignment.toLowerCase() : 'left';
        inputElement.style.visibility = obj.visibility ? obj.visibility : 'visible';
        inputElement.style.pointerEvents = obj.isReadonly ? 'none' : 'default';
        inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        if (obj.isReadonly) {
            inputElement.disabled = true;
            inputElement.style.cursor = 'default';
            inputElement.style.backgroundColor = obj.backgroundColor !== fillColor ? obj.backgroundColor : 'transparent';
        }
        if (obj.isRequired) {
            inputElement.required = true;
            inputElement.style.border = '1px solid red';
            inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        }
        inputElement.tabIndex = this.formFieldIndex;
    };
    /**
     * @param {PdfFormFieldBaseModel} obj - It describes about the object
     * @param {HTMLElement} inputElement - It describes about the input element
     * @param {boolean} isPrint - It describes about the isPrint
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateSignatureFieldProperties = function (obj, inputElement, isPrint) {
        inputElement.name = obj.name ? obj.name : 'Signature' + this.setFormFieldIndex();
        inputElement.value = obj.value ? obj.value : '';
        inputElement.style.fontFamily = obj.fontFamily ? obj.fontFamily : 'Helvetica';
        inputElement.style.visibility = obj.visibility ? obj.visibility : 'visible';
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        inputElement.style.fontSize = obj.fontSize ? (obj.fontSize * zoomValue) + 'px' : (10 * zoomValue) + 'px';
        if (obj.font.isBold) {
            inputElement.style.fontWeight = 'bold';
        }
        if (obj.font.isItalic) {
            inputElement.style.fontStyle = 'italic';
        }
        if (obj.font.isStrikeout) {
            inputElement.style.textDecoration = 'line-through';
        }
        if (obj.font.isUnderline) {
            inputElement.style.textDecoration = 'underline';
        }
        inputElement.style.color = obj.color ? obj.color : 'black';
        inputElement.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
        var background = obj.backgroundColor ? obj.backgroundColor : '#FFE48559';
        background = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.setTransparencyToHex(background);
        if (obj.isTransparent && obj.borderColor === '#ffffffff') {
            inputElement.style.backgroundColor = 'transparent';
            inputElement.style.borderColor = 'transparent';
            if (inputElement.firstElementChild) {
                inputElement.firstElementChild.style.borderColor = 'transparent';
            }
        }
        else {
            inputElement.style.backgroundColor = isPrint ? 'transparent' : background;
            inputElement.style.borderColor = obj.borderColor ? obj.borderColor : '#303030';
            if (inputElement.firstElementChild) {
                inputElement.firstElementChild.style.borderColor = obj.borderColor ? obj.borderColor : '#303030';
            }
        }
        if (inputElement.firstElementChild) {
            inputElement.firstElementChild.style.borderWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(obj.thickness) ? obj.thickness + 'px' : '1px';
            inputElement.firstElementChild.style.pointerEvents = obj.isReadonly ? 'none' : 'default';
        }
        if (obj.isReadonly) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inputElement.firstElementChild)) {
                inputElement.firstElementChild.disabled = true;
                inputElement.style.backgroundColor = 'transparent';
            }
            inputElement.style.cursor = 'default';
        }
        if (obj.isRequired) {
            inputElement.required = true;
            if (inputElement.firstElementChild) {
                var thickness = (obj.thickness > 0) ? obj.thickness : 1;
                inputElement.firstElementChild.style.border = thickness + 'px solid red';
            }
            else {
                inputElement.style.border = '1px solid red';
            }
            inputElement.style.borderWidth = obj.thickness ? obj.thickness + 'px' : '1px';
        }
        inputElement.tabIndex = this.formFieldIndex;
    };
    /**
     * @param {string} elementType - It describes about the elementt type
     * @param {object} attribute - It describes about the attribut
     * @private
     * @returns {HTMLElement} - html element
     */
    FormDesigner.prototype.createHtmlElement = function (elementType, attribute) {
        var element = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)(elementType);
        this.setAttributeHtml(element, attribute);
        return element;
    };
    FormDesigner.prototype.setAttributeHtml = function (element, attributes) {
        var keys = Object.keys(attributes);
        for (var i = 0; i < keys.length; i++) {
            if (keys[parseInt(i.toString(), 10)] !== 'style') {
                element.setAttribute(keys[parseInt(i.toString(), 10)], attributes[keys[parseInt(i.toString(), 10)]]);
            }
            else {
                this.applyStyleAgainstCsp(element, attributes[keys[parseInt(i.toString(), 10)]]);
            }
        }
    };
    FormDesigner.prototype.applyStyleAgainstCsp = function (svg, attributes) {
        var keys = attributes.split(';');
        for (var i = 0; i < keys.length; i++) {
            var attribute = keys[parseInt(i.toString(), 10)].split(':');
            if (attribute.length === 2) {
                svg.style[attribute[0].trim()] = attribute[1].trim();
            }
        }
    };
    FormDesigner.prototype.getFieldBounds = function (bound, pageIndex) {
        var pageDetails = this.pdfViewerBase.pageSize[parseInt(pageIndex.toString(), 10)];
        bound = { X: bound.X ? bound.X : bound.x,
            Y: bound.Y ? bound.Y : bound.y,
            Width: bound.Width ? bound.Width : bound.width,
            Height: bound.Height ? bound.Height : bound.height };
        var bounds;
        if (pageDetails) {
            switch (pageDetails.rotation) {
                case 0:
                    bounds = bound;
                    break;
                case 1:
                    bounds = { X: bound.Y - (bound.Width / 2 - bound.Height / 2), Y: pageDetails.width - bound.X - bound.Height -
                            (bound.Width / 2 - bound.Height / 2), Width: bound.Width, Height: bound.Height };
                    break;
                case 2:
                    bounds = { X: pageDetails.width - bound.X - bound.Width, Y: pageDetails.height - bound.Y - bound.Height,
                        Width: bound.Width, Height: bound.Height };
                    break;
                case 3:
                    bounds = { X: (pageDetails.height - bound.Y - bound.Width + (bound.Width / 2 - bound.Height / 2)),
                        Y: bound.X + (bound.Width / 2 - bound.Height / 2), Width: bound.Height, Height: bound.Width };
                    break;
            }
        }
        if (!bounds) {
            bounds = bound;
        }
        return bounds;
    };
    /**
     * @private
     * @returns {string} - string
     */
    FormDesigner.prototype.downloadFormDesigner = function () {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        if (this.pdfViewer.formFieldCollections.length === 0) {
            data = '[]';
        }
        if (data || (this.pdfViewer.formDesignerModule && this.pdfViewer.formFieldCollections.length > 0)) {
            var formFieldsData = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data) ? JSON.parse(data) : [];
            // Get Formfields present in non rendered pages
            this.updateMissingFormFields(formFieldsData);
            var _loop_7 = function (i) {
                var currentData = formFieldsData[parseInt(i.toString(), 10)].FormField;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentData)) {
                    if (this_7.pdfViewer.printModule && this_7.pdfViewer.printModule.canPrint && currentData.isPrint === false) {
                        formFieldsData.splice(parseInt(i.toString(), 10), 1);
                        i--;
                        return out_i_1 = i, "continue";
                    }
                    if ((currentData.formFieldAnnotationType === 'SignatureField' || currentData.formFieldAnnotationType === 'InitialField') && ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentData.signatureBound))) {
                        var filteredField = this_7.pdfViewer.formFieldCollections.filter(function (field) {
                            return field.id === currentData.id.split('_')[0];
                        });
                        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(filteredField)) {
                            filteredField = this_7.pdfViewer.formFieldCollections.filter(function (field) {
                                return field.id === currentData.id.replace(/_content$/, '');
                            });
                        }
                        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentData.signatureType) && currentData.signatureType === '') {
                            currentData.signatureType = filteredField[0].signatureType;
                        }
                        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentData.value) && currentData.value === '') {
                            currentData.value = filteredField[0].value;
                        }
                        if (currentData.signatureType === 'Image') {
                            var imageUrl = (currentData.value.toString()).split(',')[1];
                            var image = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_11__/* .PdfBitmap */ .evC(imageUrl);
                            var boundsObjects = {
                                x: currentData.lineBound.X, y: currentData.lineBound.Y,
                                width: currentData.lineBound.Width, height: currentData.lineBound.Height
                            };
                            //Draw image in page graphics
                            if (this_7.pdfViewer.signatureFitMode === 'Default') {
                                var padding = Math.min(boundsObjects.height / this_7.pdfViewerBase.signatureModule.paddingDifferenceValue, boundsObjects.width / this_7.pdfViewerBase.signatureModule.paddingDifferenceValue);
                                var maxHeight = boundsObjects.height - padding;
                                var maxWidth = boundsObjects.width - padding;
                                var imageWidth = image.width;
                                var imageHeight = image.height;
                                var beforeWidth = boundsObjects.width;
                                var beforeHeight = boundsObjects.height;
                                var ratio = Math.min(maxWidth / imageWidth, maxHeight / imageHeight);
                                boundsObjects.width = imageWidth * ratio;
                                boundsObjects.height = imageHeight * ratio;
                                boundsObjects.x = boundsObjects.x + (beforeWidth - boundsObjects.width) / 2;
                                boundsObjects.y = boundsObjects.y + (beforeHeight - boundsObjects.height) / 2;
                            }
                            currentData.signatureBound = boundsObjects;
                            image = null;
                        }
                        else if (currentData.signatureType === 'Path' || currentData.signatureType === 'Draw') {
                            var boundsObjects = {
                                x: currentData.lineBound.X, y: currentData.lineBound.Y,
                                width: currentData.lineBound.Width, height: currentData.lineBound.Height
                            };
                            if (this_7.pdfViewer.signatureFitMode === 'Default') {
                                var zoomvalue = this_7.pdfViewerBase.getZoomFactor();
                                currentData.LineBounds =
                                    { X: _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.convertPixelToPoint(currentData.lineBound.X),
                                        Y: _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.convertPixelToPoint(currentData.lineBound.Y),
                                        Width: _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.convertPixelToPoint(currentData.lineBound.Width),
                                        Height: _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.convertPixelToPoint(currentData.lineBound.Height) };
                                if (typeof filteredField[0].value === 'string' && filteredField[0].value.trim().startsWith('[')) {
                                    filteredField[0].value = this_7.pdfViewerBase.signatureValue(filteredField[0].value);
                                }
                                var signatureBounds = this_7.pdfViewerBase.signatureModule.
                                    updateSignatureAspectRatio(filteredField[0].value, false, null, currentData);
                                if (this_7.pdfViewer.formFieldsModule) {
                                    boundsObjects = this_7.pdfViewerBase.signatureModule.
                                        getSignBounds(i, currentData.rotation, currentData.pageNumber, zoomvalue, currentData.lineBound.X, currentData.lineBound.Y, signatureBounds.width, signatureBounds.height, true);
                                }
                                boundsObjects.x = boundsObjects.x + signatureBounds.left;
                                boundsObjects.y = boundsObjects.y + signatureBounds.top;
                            }
                            currentData.signatureBound = boundsObjects;
                            if (currentData.signatureType === 'Draw') {
                                this_7.pdfViewer.formFieldCollections.some(function (field) {
                                    if (field.name === currentData.name && (field.type === 'SignatureField' || field.type === 'InitialField')) {
                                        currentData.signatureBound = field.
                                            signatureBounds;
                                        return true;
                                    }
                                    return false;
                                });
                            }
                            var collectionData = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .processPathData */ .lW)(filteredField[0].value);
                            var csData = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .splitArrayCollection */ .yo)(collectionData);
                            currentData.value = JSON.stringify(csData);
                        }
                        else if (currentData.signatureType === 'Type' || currentData.signatureType === 'Text') {
                            var zoomvalue = this_7.pdfViewerBase.getZoomFactor();
                            if (this_7.pdfViewer.formFieldsModule) {
                                var bounds = this_7.pdfViewerBase.signatureModule.
                                    getSignBounds(i, currentData.rotation, currentData.pageNumber, zoomvalue, currentData.lineBound.X, currentData.lineBound.Y, currentData.lineBound.Width, currentData.lineBound.Height);
                                if (this_7.pdfViewer.signatureFitMode === 'Default') {
                                    bounds = this_7.pdfViewerBase.signatureModule.getDefaultBoundsforSign(bounds);
                                }
                                currentData.signatureBound = bounds;
                                currentData.signatureType = 'Text';
                                var fontSize = bounds.height / this_7.pdfViewerBase.signatureModule.signatureFontSizeConstent;
                                var textWidth = this_7.pdfViewer.viewerBase.
                                    getTextWidth(currentData.value, fontSize, currentData.fontFamily);
                                var widthRatio = 1;
                                if (textWidth > bounds.width) {
                                    widthRatio = bounds.width / textWidth;
                                }
                                currentData.fontSize = this_7.pdfViewer.viewerBase.getFontSize(Math.floor((fontSize * widthRatio)));
                            }
                        }
                    }
                }
                currentData.Multiline = currentData.isMultiline;
                if (currentData.isRequired) {
                    if (currentData.formFieldAnnotationType === 'Textbox' || currentData.formFieldAnnotationType === 'PasswordField' || currentData.Multiline) {
                        if (currentData.value === null || currentData.value === '') {
                            this_7.pdfViewerBase.validateForm = true;
                            this_7.pdfViewerBase.nonFillableFields[currentData.name] = currentData.value;
                        }
                        else {
                            delete (this_7.pdfViewerBase.nonFillableFields[currentData.name]);
                        }
                    }
                    else if (currentData.formFieldAnnotationType === 'RadioButton') {
                        if (currentData.radiobuttonItem) {
                            var isSelected = false;
                            for (var j = 0; j < currentData.radiobuttonItem.length; j++) {
                                if (currentData.radiobuttonItem[parseInt(j.toString(), 10)].isSelected) {
                                    isSelected = true;
                                    break;
                                }
                            }
                            if (!isSelected) {
                                this_7.pdfViewerBase.validateForm = true;
                                this_7.pdfViewerBase.nonFillableFields[currentData.name] = isSelected;
                            }
                            else {
                                delete (this_7.pdfViewerBase.nonFillableFields[currentData.name]);
                            }
                        }
                    }
                    else if (currentData.formFieldAnnotationType === 'Checkbox') {
                        if (currentData.isChecked === false) {
                            this_7.pdfViewerBase.validateForm = true;
                            this_7.pdfViewerBase.nonFillableFields[currentData.name] = currentData.isChecked;
                        }
                        else {
                            delete (this_7.pdfViewerBase.nonFillableFields[currentData.name]);
                        }
                    }
                    else if (currentData.formFieldAnnotationType === 'DropdownList' || currentData.formFieldAnnotationType === 'ListBox') {
                        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentData.selectedIndex) || currentData.selectedIndex.length === 0) {
                            this_7.pdfViewerBase.validateForm = true;
                            this_7.pdfViewerBase.nonFillableFields[currentData.name] = "" + currentData.selectedIndex;
                        }
                        else {
                            delete (this_7.pdfViewerBase.nonFillableFields[currentData.name]);
                        }
                    }
                    else if (currentData.formFieldAnnotationType === 'SignatureField' || currentData.formFieldAnnotationType === 'InitialField') {
                        if (currentData.value === null || currentData.value === '') {
                            this_7.pdfViewerBase.validateForm = true;
                            this_7.pdfViewerBase.nonFillableFields[currentData.name] = currentData.value;
                        }
                        else {
                            delete (this_7.pdfViewerBase.nonFillableFields[currentData.name]);
                        }
                    }
                }
                if (currentData) {
                    if (currentData.formFieldAnnotationType === 'SignatureField' || currentData.formFieldAnnotationType === 'InitialField') {
                        if (currentData.signatureType === 'Text' && !this_7.pdfViewerBase.signatureModule.checkDefaultFont(currentData.fontFamily)) {
                            this_7.getTextToImage(currentData);
                        }
                        if (this_7.pdfViewerBase.clientSideRendering && currentData.signatureType === 'Image') {
                            formFieldsData[parseInt(i.toString(), 10)].FormField.signatureBound =
                                this_7.getBoundsForSignatureImage(formFieldsData[parseInt(i.toString(), 10)].FormField.signatureBound, formFieldsData[parseInt(i.toString(), 10)].FormField.pageNumber - 1);
                        }
                    }
                }
                out_i_1 = i;
            };
            var this_7 = this, out_i_1;
            for (var i = 0; i < formFieldsData.length; i++) {
                _loop_7(i);
                i = out_i_1;
            }
            return (JSON.stringify(formFieldsData));
        }
        else {
            return null;
        }
    };
    FormDesigner.prototype.getBoundsForSignatureImage = function (bound, pageIndex) {
        var pageDetails = this.pdfViewerBase.pageSize[parseInt(pageIndex.toString(), 10)];
        if (pageDetails) {
            if (pageDetails.rotation === 1) {
                return { x: bound.x + bound.width - bound.height,
                    y: bound.y, width: bound.height, height: bound.width };
            }
            else if (pageDetails.rotation === 3) {
                return { x: bound.x, y: bound.y - bound.width + bound.height, width: bound.height, height: bound.width };
            }
            else {
                return bound;
            }
        }
        else {
            return bound;
        }
    };
    /**
     * @private
     * @param {IFormFieldCollection[]} formFieldsData - It describes about the fields in session
     * @returns {void}
     */
    FormDesigner.prototype.updateMissingFormFields = function (formFieldsData) {
        var _this = this;
        if (formFieldsData && formFieldsData.length !== this.pdfViewer.formFieldCollections.length) {
            var formFieldNotContains = this.pdfViewer.formFieldCollections.filter(function (_a) {
                var id1 = _a.id;
                return !_this.pdfViewer.formFieldCollection.some(function (_a) {
                    var id2 = _a.id;
                    return id2 === id1;
                });
            });
            var _loop_8 = function (k) {
                var items = this_8.pdfViewer.formDesignerModule.loadedFormFieldValue(formFieldNotContains[parseInt(k.toString(), 10)]);
                if (items.formFieldAnnotationType === 'RadioButton') {
                    if (formFieldNotContains[parseInt(k.toString(), 10)].isUnisonSelected) {
                        var unison = formFieldNotContains[parseInt(k.toString(), 10)].isUnisonSelected;
                        items.radiobuttonItem[0].isUnisonSelected = unison;
                    }
                    var index = formFieldsData.findIndex(function (field) { return field.FormField.name === items.name; });
                    if (index && index >= 0) {
                        formFieldsData[parseInt(index.toString(), 10)].FormField.radiobuttonItem.push(items);
                    }
                    else {
                        formFieldsData.push({ Key: items.id + '_content', FormField: items });
                    }
                }
                else {
                    formFieldsData.push({ Key: items.id + '_content', FormField: items });
                }
            };
            var this_8 = this;
            for (var k = 0; k < formFieldNotContains.length; k++) {
                _loop_8(k);
            }
        }
    };
    FormDesigner.prototype.getTextToImage = function (currentData) {
        var signTypeCanvas = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('canvas');
        signTypeCanvas.width = currentData.lineBound.Width / this.pdfViewerBase.getZoomFactor() || 150;
        signTypeCanvas.height = currentData.lineBound.Height / this.pdfViewerBase.getZoomFactor() || currentData.fontSize * 2;
        var canvasContext = signTypeCanvas.getContext('2d');
        var x = signTypeCanvas.width / 2;
        var y = (signTypeCanvas.height / 2) + currentData.fontSize / 2 - 10;
        canvasContext.textAlign = 'center';
        canvasContext.font = currentData.fontSize + 'px ' + currentData.fontFamily;
        canvasContext.fillText(currentData.value, x, y);
        currentData.value = JSON.stringify(signTypeCanvas.toDataURL('image/png'));
        currentData.signatureType = 'Image';
    };
    /**
     * @param {FormFieldModel} currentData - It describes about the current data
     * @private
     * @returns {IFormField} - IFormField
     */
    FormDesigner.prototype.loadedFormFieldValue = function (currentData) {
        var backgroundColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentData.backgroundColor) ? this.getRgbCode(currentData.backgroundColor) : null;
        var bounds = currentData.bounds;
        var backColor = currentData.backgroundColor ? { r: backgroundColor.r,
            g: backgroundColor.g,
            b: backgroundColor.b, a: backgroundColor.a } : { r: 218, g: 234, b: 247, a: 100 };
        var fontColor = this.hexToRgb(currentData.color);
        var foreColor = currentData.color ? { r: fontColor[0], g: fontColor[1],
            b: fontColor[2], a: 100 } :
            { r: 0, g: 0, b: 0, a: 100 };
        var borderColor = this.hexToRgb(currentData.borderColor);
        var borderRGB = currentData.borderColor ? { r: borderColor[0], g: borderColor[1],
            b: borderColor[2], a: 100 } :
            { r: 48, g: 48, b: 48, a: 100 };
        var value;
        var options = [];
        var dropListoptions = [];
        var selectedIndex = [];
        var finalSignBounds;
        var signType = '';
        this.data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.data)) {
            this.formFieldsData = JSON.parse(this.data);
            if ((currentData.type === 'DropDown' || currentData.type === 'ListBox')) {
                var dropListData = this.formFieldsData.filter(function (fieldData) { return (currentData.name === fieldData.FieldName); });
                if (dropListData.length > 0) {
                    dropListoptions = dropListData[0].TextList;
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropListData[0].selectedIndex)) {
                        selectedIndex.push(dropListData[0].selectedIndex);
                    }
                    else {
                        selectedIndex.push(dropListData[0].SelectedList[0]);
                    }
                    for (var i = 0; i < dropListoptions.length; i++) {
                        options.push({ itemName: dropListoptions[parseInt(i.toString(), 10)],
                            itemValue: dropListoptions[parseInt(i.toString(), 10)] });
                    }
                }
            }
            if ((currentData.type === 'InitialField' || currentData.type === 'SignatureField')) {
                this.formFieldsData = JSON.parse(this.data);
                if (this.formFieldsData[0] === '[') {
                    this.formFieldsData = JSON.parse(this.formFieldsData);
                }
                var signData_1 = this.formFieldsData.filter(function (signfieldName) { return (currentData.name === signfieldName.FieldName); });
                if (signData_1.length > 0) {
                    var boundsData = this.formFieldsData.filter(function (datafieldName) { return (datafieldName.Name === 'ink' || datafieldName.Name === 'SignatureField' || datafieldName.Name === 'SignatureImage' || datafieldName.Name === 'SignatureText') && (signData_1[0].FieldName === datafieldName.FieldName.split('_')[0]); });
                    for (var i = 0; i < boundsData.length; i++) {
                        if ((signData_1[0].FieldName !== boundsData[parseInt(i.toString(), 10)].FieldName)) {
                            value = boundsData[parseInt(i.toString(), 10)].Value;
                            currentData.fontFamily = boundsData[parseInt(i.toString(), 10)].FontFamily;
                            currentData.fontSize = boundsData[parseInt(i.toString(), 10)].FontSize;
                            if (!signData_1[0].Bounds) {
                                var signBounds = boundsData[parseInt(i.toString(), 10)].LineBounds;
                                var currentLeft = void 0;
                                var currentTop = void 0;
                                var currentWidth = void 0;
                                var currentHeight = void 0;
                                var currentPage = boundsData[parseInt(i.toString(), 10)].PageIndex;
                                if (signBounds.x || signBounds.y
                                    || signBounds.width || signBounds.height) {
                                    currentLeft = signBounds.x;
                                    currentTop = signBounds.y;
                                    currentWidth = signBounds.width;
                                    currentHeight = signBounds.height;
                                }
                                else {
                                    if (this.pdfViewer.formFieldsModule) {
                                        currentLeft = this.pdfViewer.formFieldsModule.ConvertPointToPixel(signBounds.X);
                                        currentTop = this.pdfViewer.formFieldsModule.ConvertPointToPixel(signBounds.Y);
                                        currentWidth = this.pdfViewer.formFieldsModule.ConvertPointToPixel(signBounds.Width);
                                        currentHeight = this.pdfViewer.formFieldsModule.ConvertPointToPixel(signBounds.Height);
                                    }
                                }
                                var bound = { left: currentLeft, top: currentTop, width: currentWidth,
                                    height: currentHeight };
                                if (this.pdfViewer.formFieldsModule) {
                                    finalSignBounds = this.pdfViewer.formFieldsModule.updateSignatureBounds(bound, currentPage, false);
                                }
                            }
                            if (boundsData[parseInt(i.toString(), 10)].Name === 'SignatureImage') {
                                signType = 'Image';
                            }
                            if (boundsData[parseInt(i.toString(), 10)].Name === 'ink') {
                                signType = 'Path';
                            }
                            if (boundsData[parseInt(i.toString(), 10)].Name === 'SignatureText') {
                                signType = 'Text';
                            }
                            if (signType === 'Path') {
                                var collectionData = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .processPathData */ .lW)(boundsData[parseInt(i.toString(), 10)].Value);
                                var csData = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .splitArrayCollection */ .yo)(collectionData);
                                value = JSON.stringify(csData);
                            }
                            break;
                        }
                    }
                }
            }
        }
        var fieldProperties = {
            lineBound: { X: bounds.x, Y: bounds.y,
                Width: bounds.width, Height: bounds.height },
            pageNumber: currentData.pageIndex + 1, name: currentData.name, tooltip: currentData.tooltip,
            value: value ? value : currentData.value, radiobuttonItem: [],
            signatureType: currentData.signatureType ? currentData.signatureType : signType, id: currentData.id,
            insertSpaces: currentData.insertSpaces ? currentData.insertSpaces : false,
            isChecked: currentData.isChecked ? currentData.isChecked : false,
            isPrint: currentData.isPrint ? currentData.isPrint : false,
            isSelected: currentData.isSelected ? currentData.isSelected : false, fontFamily: currentData.fontFamily,
            fontStyle: currentData.fontStyle, backgroundColor: backColor, fontColor: foreColor,
            borderColor: borderRGB,
            thickness: currentData.thickness,
            fontSize: currentData.fontSize, isMultiline: currentData.isMultiline ? currentData.isMultiline : false,
            rotation: currentData.rotateAngle, isReadOnly: currentData.isReadOnly ? currentData.isReadOnly : false,
            isRequired: currentData.isRequired ? currentData.isRequired : false, textAlign: currentData.alignment,
            formFieldAnnotationType: currentData.type,
            zoomValue: 1, option: options, maxLength: currentData.maxLength ? currentData.maxLength : 0,
            visibility: currentData.visibility, font: { isItalic: false, isBold: false, isStrikeout: false, isUnderline: false },
            customData: currentData.customData
        };
        if (finalSignBounds) {
            fieldProperties.signatureBound = finalSignBounds;
        }
        if (selectedIndex.length > 0) {
            fieldProperties.selectedIndex = selectedIndex;
        }
        if (currentData.type === 'RadioButton') {
            var field = {
                lineBound: { X: bounds.X, Y: bounds.Y, Width: bounds.Width, Height: bounds.Height },
                pageNumber: currentData.pageIndex + 1, name: currentData.name, tooltip: currentData.tooltip,
                value: currentData.value, id: currentData.id,
                isChecked: currentData.isChecked ? currentData.isChecked : false, isSelected: currentData.isSelected ?
                    currentData.isSelected : false,
                fontFamily: currentData.fontFamily, fontStyle: currentData.fontStyle,
                backgroundColor: backColor,
                fontColor: foreColor, borderColor: borderRGB, thickness: currentData.thickness,
                fontSize: currentData.fontSize, rotation: 0,
                isReadonly: currentData.isReadOnly ? currentData.isReadOnly : false, isRequired: currentData.isRequired ?
                    currentData.isRequired : false,
                isPrint: currentData.isPrint ? currentData.isPrint : false,
                textAlign: currentData.alignment, formFieldAnnotationType: currentData.type, zoomValue: 1,
                maxLength: currentData.maxLength ? currentData.maxLength : 0, visibility: currentData.visibility,
                customData: currentData.customData
            };
            fieldProperties.radiobuttonItem.push(field);
        }
        else {
            fieldProperties.radiobuttonItem = [];
        }
        return fieldProperties;
    };
    /**
     * @param {HTMLElement} pageDiv - It describes about the pageDiv
     * @param {number} pageWidth - It describes about the pageWidth
     * @param {number} pageHeight - It describes about the pageHeight
     * @param {number} pageNumber - It describes about the pageNumber
     * @param {string} displayMode - It describes about the displayMode
     * @private
     * @returns {HTMLElement} - html element
     */
    FormDesigner.prototype.createAnnotationLayer = function (pageDiv, pageWidth, pageHeight, pageNumber, displayMode) {
        var canvas = this.pdfViewerBase.getElement('_annotationCanvas_' + pageNumber);
        if (canvas) {
            this.updateAnnotationCanvas(canvas, pageWidth, pageHeight, pageNumber);
            return canvas;
        }
        else {
            var annotationCanvas = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('canvas', { id: this.pdfViewer.element.id + '_annotationCanvas_' + pageNumber, className: 'e-pv-annotation-canvas' });
            this.updateAnnotationCanvas(annotationCanvas, pageWidth, pageHeight, pageNumber);
            pageDiv.appendChild(annotationCanvas);
            return annotationCanvas;
        }
    };
    /**
     * @param {number} width - It describes about the width
     * @param {number} height - It describes about the height
     * @param {number} pageNumber - It describes about the page number
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.resizeAnnotations = function (width, height, pageNumber) {
        var canvas = this.pdfViewerBase.getAnnotationCanvas('_annotationCanvas_', pageNumber);
        if (canvas) {
            var pageDetails = this.pdfViewerBase.pageSize[Number.parseInt(String(pageNumber), 10)];
            if (pageDetails && this.pdfViewerBase.getAnnotationCanvasMetrics) {
                var metrics = this.pdfViewerBase.getAnnotationCanvasMetrics(pageDetails.width, pageDetails.height);
                canvas.width = metrics.canvasWidth;
                canvas.height = metrics.canvasHeight;
                canvas.style.width = metrics.styleWidth + 'px';
                canvas.style.height = metrics.styleHeight + 'px';
            }
            else {
                canvas.style.width = width + 'px';
                canvas.style.height = height + 'px';
            }
            this.pdfViewerBase.applyElementStyles(canvas, pageNumber);
        }
    };
    /**
     * @param {Event} event - It describes about the event
     * @private
     * @returns {number} - number
     */
    FormDesigner.prototype.getEventPageNumber = function (event) {
        var eventTarget = event.target;
        if (eventTarget.classList.contains('e-pv-hyperlink')) {
            eventTarget = eventTarget.parentElement;
        }
        else if (eventTarget.parentElement.classList.contains('foreign-object') || (eventTarget.parentElement.classList.contains('e-pv-radiobtn-container'))) {
            eventTarget = eventTarget.closest('.e-pv-text-layer');
        }
        var pageString = eventTarget.id.split('_text_')[1] || eventTarget.id.split('_textLayer_')[1] || eventTarget.id.split('_annotationCanvas_')[1] || eventTarget.id.split('_pageDiv_')[1];
        if (isNaN(pageString)) {
            event = this.pdfViewerBase.annotationEvent;
            if (event) {
                eventTarget = event.target;
                pageString = eventTarget.id.split('_text_')[1] || eventTarget.id.split('_textLayer_')[1] || eventTarget.id.split('_annotationCanvas_')[1] || eventTarget.id.split('_pageDiv_')[1];
            }
        }
        return parseInt(pageString, 10);
    };
    FormDesigner.prototype.getPropertyPanelHeaderContent = function (formFieldType) {
        switch (formFieldType) {
            case 'Textbox':
                return this.pdfViewer.localeObj.getConstant('Textbox');
            case 'PasswordField':
                return this.pdfViewer.localeObj.getConstant('Password');
            case 'Checkbox':
                return this.pdfViewer.localeObj.getConstant('Check Box');
            case 'RadioButton':
                return this.pdfViewer.localeObj.getConstant('Radio Button');
            case 'DropdownList':
                return this.pdfViewer.localeObj.getConstant('Dropdown');
            case 'ListBox':
                return this.pdfViewer.localeObj.getConstant('List Box');
            case 'InitialField':
                return this.pdfViewer.localeObj.getConstant('Initial');
            case 'SignatureField':
                return this.pdfViewer.localeObj.getConstant('Signature');
            case 'Button':
                return this.pdfViewer.localeObj.getConstant('Button');
            case 'BarcodeField':
                return this.pdfViewer.localeObj.getConstant('Barcode');
        }
    };
    /**
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.createPropertiesWindow = function () {
        var _this = this;
        var elementID = this.pdfViewer.element.id;
        var propertyWinMinHeight;
        var dialogDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: elementID + '_properties_window', className: 'e-pv-properties-form-field-window' });
        var appearanceTab = this.createAppearanceTab();
        this.pdfViewerBase.pageContainer.appendChild(dialogDiv);
        if (this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'BarcodeField') {
            propertyWinMinHeight = '505px';
        }
        else if (this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType !== 'DropdownList' && this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType !== 'ListBox') {
            propertyWinMinHeight = '430px';
        }
        else {
            propertyWinMinHeight = '505px';
        }
        var selectedForHeader = this.pdfViewer.selectedItems.formFields[0];
        var headerTypeLabel = this.getPropertyPanelHeaderContent(selectedForHeader.formFieldAnnotationType);
        if (selectedForHeader && selectedForHeader.isDateField) {
            var dateTimeLocale = this.pdfViewer.localeObj.getConstant('Date Time');
            headerTypeLabel = (dateTimeLocale && dateTimeLocale !== '') ? dateTimeLocale : 'DateTime';
        }
        this.propertiesDialog = new _syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_2__/* .Dialog */ .lG({
            showCloseIcon: true, closeOnEscape: false, isModal: true, header: '<div class="e-pv-form-field-property-header"> ' + headerTypeLabel + ' ' + this.pdfViewer.localeObj.getConstant('Properties') + '</div>',
            minHeight: propertyWinMinHeight, target: this.pdfViewer.element, content: appearanceTab, beforeOpen: function () {
                _this.isPropertyDialogOpen = true;
            }, allowDragging: true, close: function () {
                _this.destroyPropertiesWindow();
                _this.isPropertyDialogOpen = false;
            }
        });
        if (!_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.Browser.isDevice || this.pdfViewer.enableDesktopMode) {
            this.propertiesDialog.buttons = [
                { buttonModel: { content: this.pdfViewer.localeObj.getConstant('Cancel') }, click: this.onCancelClicked.bind(this) },
                { buttonModel: { content: this.pdfViewer.localeObj.getConstant('OK'), isPrimary: true }, click: this.onOkClicked.bind(this) }
            ];
        }
        else {
            this.propertiesDialog.buttons = [
                { buttonModel: { content: this.pdfViewer.localeObj.getConstant('Cancel') }, click: this.onCancelClicked.bind(this) },
                { buttonModel: { content: this.pdfViewer.localeObj.getConstant('OK'), isPrimary: true }, click: this.onOkClicked.bind(this) }
            ];
        }
        if (this.pdfViewer.enableRtl) {
            this.propertiesDialog.enableRtl = true;
        }
        var propertySpliterBottom = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div');
        propertySpliterBottom.className = 'e-pv-properties-bottom-spliter';
        dialogDiv.appendChild(propertySpliterBottom);
        this.propertiesDialog.appendTo(dialogDiv);
    };
    FormDesigner.prototype.onOkClicked = function (args) {
        var selectedItem = this.pdfViewer.selectedItems.formFields[0];
        var clonedItem = (0,_drawing_drawing_util__WEBPACK_IMPORTED_MODULE_10__/* .cloneObject */ .h2)(selectedItem);
        this.isAddFormFieldProgrammatically = false;
        if (selectedItem) {
            switch (selectedItem.formFieldAnnotationType) {
                case 'Textbox':
                case 'PasswordField': {
                    if (this.formFieldMultiline && this.formFieldMultiline.checked && selectedItem.formFieldAnnotationType === 'Textbox' && this.multilineCheckboxCheckedState) {
                        this.renderMultilineText(selectedItem);
                    }
                    else if (selectedItem.formFieldAnnotationType === 'Textbox' && this.multilineCheckboxCheckedState && !selectedItem.isDateField) {
                        this.renderTextbox(selectedItem);
                    }
                    if (selectedItem.formFieldAnnotationType === 'PasswordField') {
                        this.updateTextboxFormDesignerProperties(selectedItem);
                    }
                    if (selectedItem.formFieldAnnotationType === 'Textbox') {
                        var textboxCollection = this.checkTextboxName(selectedItem);
                        if (textboxCollection && textboxCollection.length > 0) {
                            for (var i = 0; i < textboxCollection.length; i++) {
                                var item = textboxCollection[parseInt(i.toString(), 10)];
                                if (item.id === selectedItem.id) {
                                    if (selectedItem.isMultiline) {
                                        this.renderMultilineText(item);
                                    }
                                    else if (!selectedItem.isDateField) {
                                        this.renderTextbox(item);
                                    }
                                    if (document.getElementById(item.id + '_content_html_element')) {
                                        this.updateTextboxFormDesignerProperties(item);
                                    }
                                    else {
                                        this.updateFormFieldPropertiesInCollections(item);
                                    }
                                }
                            }
                        }
                    }
                    this.multilineCheckboxCheckedState = false;
                    var point = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(selectedItem.wrapper.children[0]).topLeft;
                    this.updateFormDesignerFieldInSessionStorage(point, selectedItem.wrapper.children[0], selectedItem.formFieldAnnotationType, selectedItem);
                    break;
                }
                case 'Checkbox': {
                    this.updateCheckboxFormDesignerProperties(selectedItem, false);
                    var point1 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(selectedItem.wrapper.children[0]).topLeft;
                    this.updateFormDesignerFieldInSessionStorage(point1, selectedItem.wrapper.children[0], selectedItem.formFieldAnnotationType, selectedItem);
                    break;
                }
                case 'RadioButton': {
                    this.updateRadioButtonDesignerProperties(selectedItem, false);
                    var point2 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(selectedItem.wrapper.children[0]).topLeft;
                    this.updateFormDesignerFieldInSessionStorage(point2, selectedItem.wrapper.children[0], selectedItem.formFieldAnnotationType, selectedItem);
                    break;
                }
                case 'SignatureField':
                case 'InitialField': {
                    this.updateSignatureTextboxProperties(selectedItem);
                    var point3 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(selectedItem.wrapper.children[0]).topLeft;
                    this.updateFormDesignerFieldInSessionStorage(point3, selectedItem.wrapper.children[0], selectedItem.formFieldAnnotationType, selectedItem);
                    break;
                }
                case 'DropdownList': {
                    this.updateDropdownFormDesignerProperties(selectedItem);
                    var point4 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(selectedItem.wrapper.children[0]).topLeft;
                    this.updateFormDesignerFieldInSessionStorage(point4, selectedItem.wrapper.children[0], selectedItem.formFieldAnnotationType, selectedItem);
                    break;
                }
                case 'BarcodeField': {
                    this.updateBarcodeFormDesignerProperties(selectedItem);
                    var barcodePoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(selectedItem.wrapper.children[0]).topLeft;
                    this.updateFormDesignerFieldInSessionStorage(barcodePoint, selectedItem.wrapper.children[0], selectedItem.formFieldAnnotationType, selectedItem);
                    break;
                }
                case 'ListBox': {
                    this.updateListBoxFormDesignerProperties(selectedItem);
                    var point5 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(selectedItem.wrapper.children[0]).topLeft;
                    this.updateFormDesignerFieldInSessionStorage(point5, selectedItem.wrapper.children[0], selectedItem.formFieldAnnotationType, selectedItem);
                    break;
                }
                case 'Button': {
                    this.updateButtonFormDesignerProperties(selectedItem);
                    var point6 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(selectedItem.wrapper.children[0]).topLeft;
                    this.updateFormDesignerFieldInSessionStorage(point6, selectedItem.wrapper.children[0], selectedItem.formFieldAnnotationType, selectedItem);
                    break;
                }
            }
            this.updateFormFieldCollections(selectedItem);
            var cloneChangedNode = (0,_drawing_drawing_util__WEBPACK_IMPORTED_MODULE_10__/* .cloneObject */ .h2)(selectedItem);
            if (this.pdfViewer.annotation) {
                this.pdfViewer.annotation.addAction(this.pdfViewerBase.currentPageNumber, null, selectedItem, 'FormDesigner Properties Change', '', clonedItem, cloneChangedNode);
            }
        }
        // Keep the dialog open when Custom format validation failed so the
        // user can correct the pattern. Clear the flag for the next attempt.
        if (this.isDateTimeCustomFormatCommitBlocked) {
            this.isDateTimeCustomFormatCommitBlocked = false;
            return;
        }
        this.propertiesDialog.hide();
    };
    /**
     * Update the form fields properties to the collection while rendering the page
     *
     * @param {PdfFormFieldBaseModel} item - It describes about the item
     * @returns {void}
     */
    FormDesigner.prototype.updateFormFieldPropertiesInCollections = function (item) {
        var formFieldCollection = this.pdfViewer.formFieldCollections;
        var itemIdPrefix = item && item.id ? item.id.split('_')[0] : '';
        var _loop_9 = function (i) {
            var currentData = formFieldCollection[parseInt(i.toString(), 10)];
            // Collection id is usually the designer node prefix; node id may be prefix_content / full element id.
            var idMatched = currentData.id === item.id ||
                (!!itemIdPrefix && currentData.id === itemIdPrefix);
            if (idMatched && currentData.name === item.name) {
                if (this_9.formFieldName && this_9.formFieldName.value) {
                    currentData.name = this_9.formFieldName.value;
                }
                if (this_9.formFieldValue && (item.value !== this_9.formFieldValue.value)) {
                    currentData.value = this_9.formFieldValue.value;
                }
                if (this_9.formFieldAlign && (item.alignment !== this_9.formFieldAlign)) {
                    currentData.alignment = this_9.formFieldAlign;
                }
                if (this_9.formFieldPrinting && (item.isPrint !== this_9.formFieldPrinting.checked)) {
                    currentData.isPrint = this_9.formFieldPrinting.checked;
                }
                if (this_9.formFieldTooltip && (item.tooltip !== this_9.formFieldTooltip.value)) {
                    currentData.tooltip = this_9.formFieldTooltip.value;
                }
                if (this_9.formFieldVisibility && (item.visibility !== this_9.formFieldVisibility.value)) {
                    currentData.visibility = this_9.formFieldVisibility;
                }
                if (this_9.formFieldFontFamily && this_9.formFieldFontFamily.value) {
                    currentData.fontFamily = this_9.formFieldFontFamily.value;
                }
                if (this_9.formFieldFontSize && this_9.formFieldFontSize.value) {
                    currentData.fontSize = parseInt(this_9.formFieldFontSize.value.toString(), 10);
                }
                if (this_9.fontColorValue && (item.color !== this_9.fontColorValue)) {
                    currentData.color = this_9.fontColorValue;
                }
                if (this_9.backgroundColorValue && (item.backgroundColor !== this_9.backgroundColorValue)) {
                    currentData.backgroundColor = this_9.backgroundColorValue;
                }
                if (this_9.borderColorValue && (item.borderColor !== this_9.borderColorValue)) {
                    currentData.borderColor = this_9.borderColorValue;
                }
                if (this_9.formFieldBorderWidth && item.thickness !== parseInt(this_9.formFieldBorderWidth, 10)) {
                    currentData.thickness = parseInt(this_9.formFieldBorderWidth, 10);
                }
                if (this_9.formFieldReadOnly && (item.isReadonly !== this_9.formFieldReadOnly.checked)) {
                    currentData.isReadOnly = this_9.formFieldReadOnly.checked;
                }
                if (this_9.formFieldRequired && (item.isRequired !== this_9.formFieldRequired.checked)) {
                    currentData.isRequired = this_9.formFieldRequired.checked;
                }
                if (i !== 0 && i < this_9.pdfViewer.formFieldCollection.length) {
                    currentData.fontStyle = this_9.pdfViewer.formFieldCollection[i - 1].fontStyle;
                }
                else {
                    currentData.fontStyle = this_9.pdfViewer.formFieldCollection[i + 1].fontStyle;
                }
                // ButtonField: keep AA (GoTo) actions on collection when property dialog / API syncs general props.
                // item.id may be designer node id (prefix_content); collection id is usually the prefix.
                if (item.formFieldAnnotationType === 'Button' || currentData.type === 'ButtonField' ||
                    currentData.type === 'Button') {
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item.actions)) {
                        currentData.actions = item.actions;
                    }
                }
                var formFieldIndex = this_9.pdfViewer.formFieldCollections.findIndex(function (el) { return el.id === item.id; });
                if (formFieldIndex > -1) {
                    this_9.pdfViewer.formFieldCollections[parseInt(formFieldIndex.toString(), 10)] = currentData;
                }
                else {
                    var nameKey_2 = item.id ? item.id.split('_')[0] : '';
                    var prefixIndex = nameKey_2 ?
                        this_9.pdfViewer.formFieldCollections.findIndex(function (el) {
                            return el.id === nameKey_2;
                        }) : -1;
                    if (prefixIndex > -1) {
                        this_9.pdfViewer.formFieldCollections[parseInt(prefixIndex.toString(), 10)] = currentData;
                    }
                }
            }
        };
        var this_9 = this;
        for (var i = 0; i < formFieldCollection.length; i++) {
            _loop_9(i);
        }
    };
    FormDesigner.prototype.checkTextboxName = function (selectedItem) {
        var textboxObjectCollection = [];
        for (var i = 0; i < this.pdfViewer.formFieldCollection.length; i++) {
            var item = this.pdfViewer.formFieldCollection[parseInt(i.toString(), 10)];
            if (item.name === selectedItem.name && item.formFieldAnnotationType === 'Textbox') {
                textboxObjectCollection.push(item);
            }
        }
        return textboxObjectCollection;
    };
    FormDesigner.prototype.renderMultilineText = function (selectedItem, isUndoRedo) {
        if (isUndoRedo) {
            this.reRenderMultilineTextbox(selectedItem, 'e-pv-formfield-input');
        }
        else {
            this.addMultilineTextbox(selectedItem, 'e-pv-formfield-input', true);
        }
    };
    FormDesigner.prototype.renderTextbox = function (selectedItem, isUndoRedo) {
        if (isUndoRedo) {
            this.reRenderMultilineTextbox(selectedItem, 'e-pv-formfield-textarea');
        }
        else {
            this.addMultilineTextbox(selectedItem, 'e-pv-formfield-textarea', false);
        }
    };
    FormDesigner.prototype.addMultilineTextbox = function (selectedItem, className, isMultiline) {
        if (selectedItem) {
            var wrapperElement = selectedItem.wrapper.children[0];
            selectedItem.isMultiline = isMultiline;
            if (document.getElementById(wrapperElement.id + '_html_element')) {
                var htmlElement = document.getElementById(wrapperElement.id + '_html_element').children[0];
                var textAreaId = htmlElement.children[0].id;
                document.getElementById(htmlElement.children[0].id).remove();
                if (className.indexOf('e-pv-formfield-textarea') !== -1) {
                    var inputElement = this.createTextboxElement(textAreaId);
                    inputElement.style.backgroundColor = selectedItem.backgroundColor;
                    wrapperElement.template = htmlElement.appendChild(inputElement);
                }
                else {
                    var textArea = this.createTextAreaElement(textAreaId);
                    textArea.style.backgroundColor = selectedItem.backgroundColor;
                    textArea.value = selectedItem.value;
                    wrapperElement.template = htmlElement.appendChild(textArea);
                }
                var index = this.getFormFiledIndex(selectedItem.id.split('_')[0]);
                this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.isMultiline = selectedItem.isMultiline;
                this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].isMultiline = selectedItem.isMultiline;
            }
        }
    };
    /**
     * DateTime fields render text inside a composite wrapper. Appearance styles
     * (font, color, alignment) must target the inner text input, not the wrapper.
     * Border and background stay on the wrapper. Other field types are unchanged.
     *
     * @param {HTMLElement} element - element passed by the properties dialog
     * @returns {HTMLElement} - text input for DateTime fields, otherwise the original element
     */
    FormDesigner.prototype.getDateTimeTextAppearanceTarget = function (element) {
        if (element && element.classList && element.classList.contains('e-pv-datetime-composite')) {
            var textInput = element.querySelector('.e-pv-formfield-input');
            if (textInput) {
                return textInput;
            }
        }
        return element;
    };
    FormDesigner.prototype.reRenderMultilineTextbox = function (selectedItem, className) {
        var wrapperElement = document.getElementById(selectedItem.id + '_content_html_element');
        if (wrapperElement) {
            var textareaElement = wrapperElement.firstElementChild.firstElementChild;
            var textareaId = textareaElement.id;
            textareaElement.remove();
            if (className.indexOf('e-pv-formfield-textarea') !== -1) {
                var textboxElement = this.createTextboxElement(textareaId);
                wrapperElement.firstElementChild.appendChild(textboxElement);
            }
            else {
                var textboxElement = this.createTextAreaElement(textareaId);
                wrapperElement.firstElementChild.appendChild(textboxElement);
            }
        }
    };
    FormDesigner.prototype.createTextAreaElement = function (id) {
        var textArea = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('textarea');
        textArea.id = id;
        textArea.className = 'e-pv-formfield-textarea';
        textArea.style.width = '100%';
        textArea.style.height = '100%';
        textArea.style.borderStyle = 'solid';
        textArea.addEventListener('click', this.inputElementClick.bind(this));
        textArea.addEventListener('change', this.getTextboxValue.bind(this));
        return textArea;
    };
    FormDesigner.prototype.createTextboxElement = function (id) {
        var inputElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input');
        inputElement.id = id;
        inputElement.type = 'text';
        inputElement.className = 'e-pv-formfield-input';
        inputElement.autocomplete = this.pdfViewer.enableAutoComplete ? 'on' : 'off';
        inputElement.style.width = '100%';
        inputElement.style.height = '100%';
        inputElement.style.position = 'absolute';
        inputElement.style.borderStyle = 'solid';
        inputElement.addEventListener('click', this.inputElementClick.bind(this));
        inputElement.addEventListener('change', this.getTextboxValue.bind(this));
        inputElement.addEventListener('focus', this.focusFormField.bind(this));
        inputElement.addEventListener('blur', this.blurFormField.bind(this));
        inputElement.addEventListener('keydown', this.onAfKeyDown.bind(this));
        inputElement.addEventListener('input', this.onAfInput.bind(this));
        return inputElement;
    };
    /**
     * Ensures host datetime-local support is detected once and cached on the viewer.
     *
     * @private
     * @returns {boolean} - whether datetime-local is supported
     */
    FormDesigner.prototype.supportsDateTimeLocal = function () {
        var viewerAny = this.pdfViewer;
        if (typeof viewerAny._supportsDateTimeLocal === 'boolean') {
            this._supportsDateTimeLocal = viewerAny._supportsDateTimeLocal;
            return this._supportsDateTimeLocal;
        }
        if (typeof this._supportsDateTimeLocal === 'boolean') {
            viewerAny._supportsDateTimeLocal = this._supportsDateTimeLocal;
            return this._supportsDateTimeLocal;
        }
        var supported = false;
        try {
            var testInput = document.createElement('input');
            testInput.setAttribute('type', 'datetime-local');
            supported = testInput.type === 'datetime-local';
        }
        catch (e) {
            supported = false;
        }
        this._supportsDateTimeLocal = supported;
        viewerAny._supportsDateTimeLocal = supported;
        return supported;
    };
    /**
     * Parses format pattern from AFDate/AFTime script string.
     *
     * @param {PdfFormFieldBaseModel} obj - field model
     * @private
     * @returns {string} - format pattern
     */
    FormDesigner.prototype.parseDateTimeFormatPattern = function (obj) {
        var actions = obj && obj.actions;
        var script = this.pdfViewerBase.getActionsFormatScript(actions);
        if (!script) {
            return 'm/d/yy';
        }
        var match = script.match(/AF(?:Date|Time)_Format(?:Ex)?\s*\(\s*["']([^"']+)["']\s*\)/i);
        if (match && match[1]) {
            return match[1];
        }
        return 'm/d/yy';
    };
    /**
     * Infers native picker family from type + format tokens.
     *
     * @param {PdfFormFieldBaseModel} obj - field model
     * @private
     * @returns {'date' | 'time' | 'datetime-local'} - native input type
     */
    FormDesigner.prototype.inferNativeDateTimePicker = function (obj) {
        // Derive date/time sub-type from the format script only; the legacy `type` field has been removed.
        var sourceScript = (obj && obj.actions) ? this.pdfViewerBase.getActionsFormatScript(obj.actions) : '';
        var isTimeField = !!(sourceScript && /AFTime_Format(?:Ex)?\s*\(/i.test(sourceScript));
        if (isTimeField) {
            return 'time';
        }
        var pattern = this.parseDateTimeFormatPattern(obj);
        // Date+time patterns include hour markers or am/pm.
        var hasHour = /h{1,2}|H{1,2}|tt/i.test(pattern);
        if (hasHour) {
            return this.supportsDateTimeLocal() ? 'datetime-local' : 'date';
        }
        return 'date';
    };
    /**
     * Builds composite (text + trailing picker button) for isDateField textboxes.
     *
     * @param {string} id - field content id
     * @param {PdfFormFieldBaseModel} drawingObject - field model
     * @private
     * @returns {HTMLElement} - composite wrapper
     */
    FormDesigner.prototype.createDateTimeCompositeElement = function (id, drawingObject) {
        var _this = this;
        var wrapper = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div');
        wrapper.id = id + '_datetime_composite';
        wrapper.className = 'e-pv-datetime-composite';
        wrapper.style.width = '100%';
        wrapper.style.height = '100%';
        wrapper.style.position = 'absolute';
        wrapper.style.display = 'flex';
        wrapper.style.flexDirection = 'row';
        wrapper.style.alignItems = 'stretch';
        wrapper.style.boxSizing = 'border-box';
        wrapper.style.overflow = 'hidden';
        var textInput = this.createTextboxElement(id);
        textInput.style.position = 'relative';
        textInput.style.flex = '1 1 auto';
        textInput.style.width = 'auto';
        textInput.style.minWidth = '0';
        // R-FIX-DTP-NATIVE-LOOK: drop the solid border so the datetime composite
        // matches the native browser <input type="date|time|datetime-local"> look
        // (no visible box, no inner outline/box-shadow).
        textInput.style.border = 'none';
        textInput.style.outline = 'none';
        textInput.style.boxShadow = 'none';
        textInput.style.background = 'transparent';
        textInput.classList.add('e-pv-datetime-text');
        // R-FIX-DTP-02-c: set the stable logical id (FieldName) on the text
        // input so DateTime last-valid-value recovery can key off `name` and
        // survive rerender / zoom / property updates that change page-indexed
        // DOM ids.
        if (drawingObject && drawingObject.name) {
            textInput.setAttribute('name', drawingObject.name);
        }
        // R-FIX-DTP-02: surface the resolved format as placeholder when value is empty.
        var dateTimePattern = this.parseDateTimeFormatPattern(drawingObject) || 'm/d/yy';
        textInput.setAttribute('placeholder', dateTimePattern);
        // Do not open native picker on text focus (SoT picker rules).
        textInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                textInput.blur();
            }
        });
        // R2-FIX-02: double-click selects all text inside the input.
        textInput.addEventListener('dblclick', function (e) {
            e.stopPropagation();
            textInput.select();
        });
        var pickerBtn = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('button');
        pickerBtn.type = 'button';
        pickerBtn.id = id + '_datetime_picker_btn';
        pickerBtn.className = 'e-pv-datetime-picker-btn';
        pickerBtn.setAttribute('aria-label', 'Open date time picker');
        pickerBtn.tabIndex = 0;
        pickerBtn.style.flex = '0 0 auto';
        // Width is finalized in updateTextboxProperties from the zoomed field height.
        pickerBtn.style.width = '28px';
        pickerBtn.style.minWidth = '0';
        pickerBtn.style.height = '100%';
        pickerBtn.style.padding = '0';
        pickerBtn.style.margin = '0';
        pickerBtn.style.border = 'none';
        pickerBtn.style.outline = 'none';
        pickerBtn.style.background = 'transparent';
        pickerBtn.style.cursor = 'pointer';
        pickerBtn.style.display = 'flex';
        pickerBtn.style.alignItems = 'center';
        pickerBtn.style.justifyContent = 'center';
        pickerBtn.style.boxSizing = 'border-box';
        // Derive date/time sub-type from the format script only; the legacy `type` field has been removed.
        var sourceScript = (drawingObject && drawingObject.actions) ?
            this.pdfViewerBase.getActionsFormatScript(drawingObject.actions) : '';
        var isTimeField = !!(sourceScript && /AFTime_Format(?:Ex)?\s*\(/i.test(sourceScript));
        var iconSpan = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('span');
        iconSpan.className = isTimeField
            ? 'e-pv-datetime-clock-icon e-pv-icon'
            : 'e-pv-datetime-calendar-icon e-pv-icon';
        iconSpan.setAttribute('aria-hidden', 'true');
        iconSpan.style.pointerEvents = 'none';
        iconSpan.style.display = 'inline-block';
        iconSpan.style.width = '16px';
        iconSpan.style.height = '16px';
        pickerBtn.appendChild(iconSpan);
        // Hidden native picker driven only by button activation.
        var nativeType = this.inferNativeDateTimePicker(drawingObject);
        var nativePicker = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input');
        nativePicker.type = nativeType;
        nativePicker.id = id + '_datetime_native';
        nativePicker.className = 'e-pv-datetime-native-picker';
        nativePicker.tabIndex = -1;
        nativePicker.setAttribute('aria-hidden', 'true');
        nativePicker.style.position = 'absolute';
        nativePicker.style.opacity = '0';
        nativePicker.style.width = '1px';
        nativePicker.style.height = '1px';
        // R-FIX-DTP-01: anchor hidden native picker at wrapper BOTTOM so the
        // browser's native popup opens BELOW the visible text input by default
        // (browser falls back to "above" only when space below is insufficient).
        nativePicker.style.top = 'auto';
        nativePicker.style.bottom = '0';
        nativePicker.style.left = '0';
        nativePicker.style.pointerEvents = 'none';
        nativePicker.style.border = '0';
        nativePicker.style.padding = '0';
        nativePicker.style.margin = '0';
        // Inert picker affordance while designer layout mode is active.
        if (this.pdfViewer.designerMode) {
            pickerBtn.style.cursor = 'default';
            pickerBtn.setAttribute('aria-disabled', 'true');
        }
        var openNativePicker = function () {
            if (drawingObject && drawingObject.isReadonly) {
                return;
            }
            // R-FIX-09: no-op while form designer layout mode is on.
            if (_this.pdfViewer.designerMode) {
                return;
            }
            var pattern = _this.parseDateTimeFormatPattern(drawingObject);
            // Read nativePicker.type at click-time so the seed format stays in sync with
            // applyDateTimeFormatFromDialog, which may have reassigned nativePicker.type.
            var liveNativeType = (nativePicker.type === 'date' || nativePicker.type === 'time' || nativePicker.type === 'datetime-local')
                ? nativePicker.type
                : nativeType;
            var seedIso = _this.parseDateTimeTextToISO(textInput.value || '', pattern, liveNativeType);
            if (seedIso) {
                nativePicker.value = seedIso;
            }
            else {
                nativePicker.value = '';
            }
            try {
                if (typeof nativePicker.showPicker === 'function') {
                    nativePicker.showPicker();
                }
                else {
                    nativePicker.focus();
                    nativePicker.click();
                }
            }
            catch (e) {
                nativePicker.focus();
            }
        };
        pickerBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            openNativePicker();
        });
        pickerBtn.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                openNativePicker();
            }
        });
        nativePicker.addEventListener('change', function () {
            var formatted = _this.formatNativeDateTimeValue(nativePicker.value, drawingObject);
            textInput.value = formatted;
            // Keep text editable after picker commit (readonly only when model says so).
            if (!(drawingObject && drawingObject.isReadonly)) {
                textInput.disabled = false;
                textInput.readOnly = false;
            }
            // Reuse textbox change pipeline so model/session/events stay consistent.
            var changeEvent = document.createEvent('Event');
            changeEvent.initEvent('change', true, true);
            Object.defineProperty(changeEvent, 'target', { writable: false, value: textInput });
            _this.getTextboxValue(changeEvent);
        });
        // Stacked fallback host exists when datetime-local unsupported and format needs both.
        if (nativeType === 'date' && !this.supportsDateTimeLocal() &&
            /h{1,2}|H{1,2}|tt/i.test(this.parseDateTimeFormatPattern(drawingObject))) {
            wrapper.setAttribute('data-datetime-fallback', 'stacked');
        }
        wrapper.appendChild(textInput);
        wrapper.appendChild(pickerBtn);
        wrapper.appendChild(nativePicker);
        return wrapper;
    };
    /**
     * Parses display text against pattern into a Date (best-effort).
     *
     * @param {string} text - field display text
     * @param {string} pattern - active format pattern
     * @private
     * @returns {Date} - parsed date or invalid Date
     */
    FormDesigner.prototype.parseDateTimeTextToDate = function (text, pattern) {
        var raw = (text || '').trim();
        if (!raw) {
            return new Date(NaN);
        }
        var parsedMs = Date.parse(raw);
        if (!isNaN(parsedMs)) {
            // R-FIX-DTP-03: V8/Chromium returns year 2001 when Date.parse consumes
            // a year-less input like "9/25" or "Sep-26" — the input has fewer than
            // three separator-delimited parts so there is nowhere to encode a year.
            // The display text for patterns such as m/d, mm/yy, d-mmm, mmm-yy
            // strips the year, so re-opening the picker must not seed it with
            // 2001. Substitute the current year only when the parsed result
            // carries the V8 quirk (no separator-encoded year); legitimate 2-digit
            // years (e.g. m/d/yy "9/25/01") still pass through because V8 returns
            // 2001 from a 3-part input, which is preserved here.
            var parsedDate = new Date(parsedMs);
            var separatorCount = (raw.match(/[/.\-\s]/g) || []).length;
            if (parsedDate.getFullYear() === 2001 && separatorCount < 2) {
                var now = new Date();
                return new Date(now.getFullYear(), parsedDate.getMonth(), parsedDate.getDate(), parsedDate.getHours(), parsedDate.getMinutes(), parsedDate.getSeconds(), parsedDate.getMilliseconds());
            }
            return parsedDate;
        }
        // Numeric slash/dash forms: try m/d/y and y-m-d loosely.
        // eslint-disable-next-line security/detect-unsafe-regex
        var slash = raw.match(/^(\d{1,4})[/\-.](\d{1,2})[/\-.](\d{1,4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM|am|pm)?)?/);
        if (slash) {
            var year = void 0;
            var month = void 0;
            var day = void 0;
            var a = Number(slash[1]);
            var b = Number(slash[2]);
            var c = Number(slash[3]);
            if (String(slash[1]).length === 4) {
                year = a;
                month = b;
                day = c;
            }
            else if (String(slash[3]).length === 4) {
                year = c;
                month = a;
                day = b;
            }
            else {
                year = c < 100 ? 2000 + c : c;
                month = a;
                day = b;
            }
            var hours = slash[4] ? Number(slash[4]) : 0;
            var minutes = slash[5] ? Number(slash[5]) : 0;
            var seconds = slash[6] ? Number(slash[6]) : 0;
            var ampm = slash[7] ? String(slash[7]).toUpperCase() : '';
            if (ampm === 'PM' && hours < 12) {
                hours += 12;
            }
            if (ampm === 'AM' && hours === 12) {
                hours = 0;
            }
            var d = new Date(year, month - 1, day, hours, minutes, seconds);
            if (!isNaN(d.getTime())) {
                return d;
            }
        }
        // eslint-disable-next-line security/detect-unsafe-regex
        var timeOnly = raw.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM|am|pm)?$/);
        if (timeOnly) {
            var today = new Date();
            var hours = Number(timeOnly[1]);
            var minutes = Number(timeOnly[2]);
            var seconds = timeOnly[3] ? Number(timeOnly[3]) : 0;
            var ampm = timeOnly[4] ? String(timeOnly[4]).toUpperCase() : '';
            if (ampm === 'PM' && hours < 12) {
                hours += 12;
            }
            if (ampm === 'AM' && hours === 12) {
                hours = 0;
            }
            return new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes, seconds);
        }
        void pattern;
        return new Date(NaN);
    };
    /**
     * Converts field display text to a native picker ISO-like value.
     *
     * @param {string} text - field text
     * @param {string} pattern - format pattern
     * @param {string} nativeType - date | time | datetime-local
     * @private
     * @returns {string} - ISO-like value or empty
     */
    FormDesigner.prototype.parseDateTimeTextToISO = function (text, pattern, nativeType) {
        var date = this.parseDateTimeTextToDate(text, pattern);
        if (!date || isNaN(date.getTime())) {
            return '';
        }
        var pad = function (n) { return (n < 10 ? '0' : '') + n; };
        var yyyy = String(date.getFullYear());
        var mm = pad(date.getMonth() + 1);
        var dd = pad(date.getDate());
        var HH = pad(date.getHours());
        var MM = pad(date.getMinutes());
        if (nativeType === 'time') {
            return HH + ':' + MM;
        }
        if (nativeType === 'datetime-local') {
            return yyyy + '-' + mm + '-' + dd + 'T' + HH + ':' + MM;
        }
        return yyyy + '-' + mm + '-' + dd;
    };
    /**
     * Formats a native picker ISO-like value into the field display pattern (best-effort).
     *
     * @param {string} nativeValue - value from native input
     * @param {PdfFormFieldBaseModel} obj - field model
     * @private
     * @returns {string} - display string
     */
    FormDesigner.prototype.formatNativeDateTimeValue = function (nativeValue, obj) {
        if (!nativeValue) {
            return '';
        }
        var pattern = this.parseDateTimeFormatPattern(obj);
        var date = null;
        // datetime-local: yyyy-MM-ddTHH:mm ; date: yyyy-MM-dd ; time: HH:mm[:ss]
        if (nativeValue.indexOf('T') !== -1) {
            date = new Date(nativeValue);
        }
        else if (/^\d{4}-\d{2}-\d{2}$/.test(nativeValue)) {
            var parts = nativeValue.split('-');
            date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        }
        else if (/^\d{2}:\d{2}/.test(nativeValue)) {
            var today = new Date();
            var tParts = nativeValue.split(':');
            date = new Date(today.getFullYear(), today.getMonth(), today.getDate(), Number(tParts[0]), Number(tParts[1]), tParts[2] ? Number(tParts[2]) : 0);
        }
        else {
            date = new Date(nativeValue);
        }
        if (!date || isNaN(date.getTime())) {
            return nativeValue;
        }
        return this.applyDateTimePattern(date, pattern);
    };
    /**
     * Validates a Custom DateTime format pattern against the same token set
     * actually honored by {@link applyDateTimePattern} / the predefined catalogs.
     *
     * Rejects empty, whitespace-only, and unrecognized patterns so users cannot
     * commit arbitrary strings such as "abcd". Type-aware: Date must contain a
     * date-relevant token, Time must contain a time-relevant token.
     *
     * @private
     * @param {string} pattern - candidate custom pattern
     * @param {string} fieldType - 'date' | 'time'
     * @returns {boolean} - true when pattern is fully understood by the formatter
     */
    FormDesigner.prototype.isValidDateTimeCustomFormat = function (pattern, fieldType) {
        if (!pattern) {
            return false;
        }
        var trimmed = String(pattern).trim();
        if (!trimmed) {
            return false;
        }
        // Allowed separators between tokens. By the custom date/time format
        // specification there are no arbitrary letter/digit literals — only
        // these separator characters may appear outside a token. Any run of
        // letters or digits that is not a recognized token is invalid (this
        // is what rejects inputs like "aad", "aah", "abcH", etc.).
        var separators = '/\\-,:. \t';
        // Token list mirrors applyDateTimePattern. Order matters: longest
        // first so multi-char tokens (yyyy, mmmm, mm, ...) are consumed
        // before single-char (m, d, h, H, M, s, t). For "HH"/"hh"/"MM"/
        // "ss"/"tt" — both single-letter H and double-letter HH are valid
        // tokens; longest-match consumed first disambiguates HH from H.
        var tokens = [
            'yyyy', 'yyy', 'mmmm', 'mmm',
            'mm', 'dd', 'HH', 'hh', 'ss',
            'yy', 'MM', 'tt',
            'm', 'd', 'h', 'H', 'M', 's', 't'
        ];
        // Position-aware scan: at every cursor position we either consume a
        // token (longest match wins) or accept exactly one allowed separator
        // character. Anything else is invalid. The scan runs exactly once
        // along the input, so a stray letter run cannot be carried along by
        // a later valid token (this is what was broken before).
        var matchedTokens = [];
        var i = 0;
        var len = trimmed.length;
        while (i < len) {
            var ch = trimmed.charAt(i);
            // Allowed separator — consume one character and continue.
            if (separators.indexOf(ch) !== -1) {
                i++;
                continue;
            }
            // Try longest-token-first match at this position.
            var matched = '';
            for (var k = 0; k < tokens.length; k++) {
                var tok = tokens[parseInt(k.toString(), 10)];
                if (trimmed.substr(i, tok.length) === tok) {
                    matched = tok;
                    break;
                }
            }
            if (matched) {
                matchedTokens.push(matched);
                i += matched.length;
                continue;
            }
            // Unrecognized character (e.g. 'a', 'b', '#', '@', ...). Reject.
            return false;
        }
        // At least one recognized token must appear, otherwise the input is
        // empty of meaning (rejects purely-separator inputs like "::" or "-").
        if (matchedTokens.length === 0) {
            return false;
        }
        // Type relevance — Date requires date tokens; Time requires time tokens.
        var isTime = String(fieldType || '').toLowerCase() === 'time';
        if (isTime) {
            // No date-only tokens (m, d, y, mmm, mmmm) allowed for Time.
            for (var j = 0; j < matchedTokens.length; j++) {
                var t = matchedTokens[parseInt(j.toString(), 10)];
                if (t === 'm' || t === 'd' || t === 'yy' || t === 'yyy' ||
                    t === 'yyyy' || t === 'mmm' || t === 'mmmm') {
                    return false;
                }
            }
            // Require at least one time token (h, H, M, s, t, HH, hh, MM, ss, tt).
            var hasTimeToken = matchedTokens.some(function (t) {
                return t === 'h' || t === 'H' || t === 'M' || t === 's' || t === 't' ||
                    t === 'HH' || t === 'hh' || t === 'MM' || t === 'ss' || t === 'tt';
            });
            return hasTimeToken;
        }
        // Date type: require at least one date token (m, d, y, mmm, mmmm, mm, dd).
        var hasDateToken = matchedTokens.some(function (t) {
            return t === 'm' || t === 'd' || t === 'yy' || t === 'yyy' ||
                t === 'yyyy' || t === 'mmm' || t === 'mmmm' || t === 'mm' || t === 'dd';
        });
        return hasDateToken;
    };
    /**
     * Returns a concise validation message for a Custom DateTime pattern.
     *
     * @private
     * @param {string} fieldType - 'date' | 'time'
     * @returns {string} - validation message
     */
    FormDesigner.prototype.getDateTimeCustomFormatValidationMessage = function (fieldType) {
        if (String(fieldType || '').toLowerCase() === 'time') {
            return 'Enter a valid custom time format.';
        }
        return 'Enter a valid custom date format.';
    };
    /**
     * Toggles the e-error styling on the Custom format input + wrapper and
     * shows/hides the validation message element accordingly.
     *
     * @private
     * @param {boolean} isValid - whether the active pattern is valid
     * @param {string} fieldType - 'date' | 'time'
     * @returns {void}
     */
    FormDesigner.prototype.setDateTimeCustomFormatValidationUi = function (isValid, fieldType) {
        this.isDateTimeCustomFormatValid = isValid;
        var inputElement = this.formFieldDateTimeCustom
            ? this.formFieldDateTimeCustom.element : null;
        if (inputElement) {
            var group = inputElement.closest('.e-input-group')
                || inputElement.parentElement;
            if (isValid) {
                inputElement.classList.remove('e-error');
                if (group) {
                    group.classList.remove('e-error');
                }
            }
            else {
                inputElement.classList.add('e-error');
                if (group) {
                    group.classList.add('e-error');
                }
            }
        }
        if (this.formFieldDateTimeCustomError) {
            if (isValid) {
                this.formFieldDateTimeCustomError.style.display = 'none';
                this.formFieldDateTimeCustomError.textContent = '';
            }
            else {
                this.formFieldDateTimeCustomError.style.display = '';
                this.formFieldDateTimeCustomError.textContent =
                    this.getDateTimeCustomFormatValidationMessage(fieldType);
            }
        }
    };
    /**
     * Applies a limited Acrobat-like pattern to a Date (preview/commit helper).
     *
     * @param {Date} date - date value
     * @param {string} pattern - format pattern
     * @private
     * @returns {string} - formatted string
     */
    FormDesigner.prototype.applyDateTimePattern = function (date, pattern) {
        var pad = function (n, len) {
            if (len === void 0) { len = 2; }
            var s = String(n);
            while (s.length < len) {
                s = '0' + s;
            }
            return s;
        };
        var monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var monthsLong = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
            'August', 'September', 'October', 'November', 'December'];
        var yyyy = date.getFullYear();
        var yy = pad(yyyy % 100);
        var m = date.getMonth() + 1;
        var d = date.getDate();
        var H = date.getHours();
        var M = date.getMinutes();
        var s = date.getSeconds();
        var h12 = (H % 12) === 0 ? 12 : (H % 12);
        var tt = H < 12 ? 'AM' : 'PM';
        var result = pattern;
        // Longer tokens first.
        result = result.replace(/yyyy/g, String(yyyy));
        result = result.replace(/yyy/g, String(yyyy));
        result = result.replace(/yy/g, yy);
        result = result.replace(/mmmm/gi, monthsLong[date.getMonth()]);
        result = result.replace(/mmm/gi, monthsShort[date.getMonth()]);
        result = result.replace(/mm/g, pad(m));
        result = result.replace(/\bm\b/g, String(m));
        result = result.replace(/dd/g, pad(d));
        result = result.replace(/\bd\b/g, String(d));
        // 24-hour unpadded (H) must precede 24-hour padded (HH), matching the
        // longest-first ordering used by the rest of this formatter.
        result = result.replace(/\bH\b/g, String(H));
        result = result.replace(/HH/g, pad(H));
        result = result.replace(/h:MM:ss tt/g, h12 + ':' + pad(M) + ':' + pad(s) + ' ' + tt);
        result = result.replace(/h:MM tt/g, h12 + ':' + pad(M) + ' ' + tt);
        result = result.replace(/HH:MM:ss/g, pad(H) + ':' + pad(M) + ':' + pad(s));
        result = result.replace(/HH:MM/g, pad(H) + ':' + pad(M));
        result = result.replace(/MM/g, pad(M));
        result = result.replace(/ss/g, pad(s));
        result = result.replace(/\btt\b/gi, tt);
        // 12-hour padded (hh) must precede 12-hour unpadded (h) so the longer
        // token is consumed first; matches the longest-first ordering above.
        result = result.replace(/hh/g, pad(h12));
        result = result.replace(/\bh\b/g, String(h12));
        return result;
    };
    /**
     * @param {PdfFormFieldBaseModel} formFieldObject - It describes about the form field object
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateFormFieldCollections = function (formFieldObject) {
        var rawType = formFieldObject.type ?
            formFieldObject.type : formFieldObject.formFieldAnnotationType;
        var formField = {
            id: formFieldObject.id.split('_')[0], name: formFieldObject.name, value: formFieldObject.value,
            type: this.getPublicFormFieldType(rawType), isReadOnly: formFieldObject.isReadonly,
            fontFamily: formFieldObject.fontFamily, isMultiline: formFieldObject.isMultiline,
            fontSize: formFieldObject.fontSize, fontStyle: formFieldObject.fontStyle, color: formFieldObject.color ? formFieldObject.color : this.convertRgbToHex(formFieldObject.fontColor), backgroundColor: typeof formFieldObject.backgroundColor === 'string' ? formFieldObject.backgroundColor : formFieldObject.backgroundColor,
            alignment: formFieldObject.alignment ?
                formFieldObject.alignment : formFieldObject.textAlign,
            visibility: formFieldObject.visibility,
            maxLength: formFieldObject.maxLength,
            isRequired: formFieldObject.isRequired,
            isPrint: formFieldObject.isPrint, isSelected: formFieldObject.isSelected, isChecked: formFieldObject.isChecked,
            tooltip: formFieldObject.tooltip,
            bounds: formFieldObject.bounds ? formFieldObject.bounds : formFieldObject.lineBound,
            thickness: formFieldObject.thickness,
            borderColor: typeof formFieldObject.borderColor === 'string' ?
                formFieldObject.borderColor :
                this.convertRgbToHex(formFieldObject.borderColor),
            pageIndex: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldObject.pageNumber) ? formFieldObject.pageNumber - 1 : formFieldObject.pageIndex,
            insertSpaces: formFieldObject.insertSpaces,
            isTransparent: formFieldObject.isTransparent ?
                formFieldObject.isTransparent : false,
            options: formFieldObject.option ? formFieldObject.option :
                formFieldObject.options, pageNumber: formFieldObject.pageNumber,
            rotateAngle: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldObject.rotateAngle) ?
                formFieldObject.rotateAngle : formFieldObject.rotation,
            selectedIndex: formFieldObject.selectedIndex,
            signatureIndicatorSettings: formFieldObject.signatureIndicatorSettings,
            signatureType: formFieldObject.signatureType,
            zIndex: formFieldObject.zIndex,
            customData: formFieldObject.customData,
            isUnisonSelected: formFieldObject.isUnisonSelected
        };
        this.applyButtonCollectionExtras(formField, formFieldObject);
        this.applyBarcodeCollectionExtras(formField, formFieldObject);
        var collectionIndex = this.pdfViewer.formFieldCollections.findIndex(function (el) { return el.id === formField.id; });
        if (collectionIndex < 0 && formField.id) {
            var prefix_1 = formField.id.split('_')[0];
            collectionIndex = this.pdfViewer.formFieldCollections.findIndex(function (el) { return el.id ===
                prefix_1; });
        }
        if (collectionIndex > -1) {
            this.pdfViewer.formFieldCollections[collectionIndex] = formField;
        }
    };
    /**
     * Maps internal drawing annotation type to public FormFieldType (Button → ButtonField).
     *
     * @param {string} annotationType - internal formFieldAnnotationType
     * @returns {FormFieldType} public form field type
     */
    FormDesigner.prototype.getPublicFormFieldType = function (annotationType) {
        if (annotationType === 'Button') {
            return 'ButtonField';
        }
        if (annotationType === 'BarcodeField') {
            return 'Barcode';
        }
        return annotationType;
    };
    /**
     * Copies button-only collection properties (actions) onto FormFieldModel.
     *
     * @param {FormFieldModel} formField - collection entry
     * @param {PdfFormFieldBaseModel} node - drawing / designer model
     * @returns {void}
     */
    FormDesigner.prototype.applyButtonCollectionExtras = function (formField, node) {
        if (formField.type !== 'ButtonField' && node.formFieldAnnotationType !== 'Button') {
            return;
        }
        formField.actions = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(node.actions) ? node.actions : formField.actions;
    };
    FormDesigner.prototype.applyBarcodeCollectionExtras = function (formField, node) {
        if (formField.type !== 'Barcode' && node.formFieldAnnotationType !== 'BarcodeField') {
            return;
        }
        formField.symbology = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(node.symbology) ? node.symbology : formField.symbology;
        formField.xDimension = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(node.xDimension) ? node.xDimension : formField.xDimension;
        formField.errorCorrectionLevel = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(node.errorCorrectionLevel) ?
            node.errorCorrectionLevel : formField.errorCorrectionLevel;
        formField.valueFormat = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(node.valueFormat) ? node.valueFormat : formField.valueFormat;
        formField.fields = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(node.fields) ? node.fields : formField.fields;
        formField.includeFieldNames = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(node.includeFieldNames) ? node.includeFieldNames : formField.includeFieldNames;
        formField.compressData = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(node.compressData) ? node.compressData : formField.compressData;
        formField.customValue = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(node.customValue) ? node.customValue : formField.customValue;
        formField.caption = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(node.caption) ? node.caption : formField.caption;
    };
    /**
     * Get the Hex value from the RGB value.
     *
     * @param {any} color - It describes about the color
     * @deprecated - This API is obsolete. Use `convertRgbToHex` instead.
     * @returns {void}
     */
    FormDesigner.prototype.getRgbToHex = function (color) {
        return ('#' + this.hex(color.r) + this.hex(color.g) + this.hex(color.b));
    };
    /**
     * Get the Hex value from the RGB value.
     *
     * @param {string} color - It describes about the color
     * @returns {void}
     */
    FormDesigner.prototype.convertRgbToHex = function (color) {
        return ('#' + this.hex(color.r) + this.hex(color.g) + this.hex(color.b));
    };
    /**
     * @param {PdfFormFieldBaseModel} selectedItem - It describes about the selected item
     * @param {boolean} isUndoRedo - It describes about the isUndoRedo
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateDropdownFormDesignerProperties = function (selectedItem, isUndoRedo) {
        var dropdownElement = document.getElementById(selectedItem.id + '_content_html_element').firstElementChild.firstElementChild;
        if (this.pdfViewer.designerMode || isUndoRedo) {
            var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
            var formFieldsData_2 = JSON.parse(data);
            var index_1 = this.getFormFiledIndex(selectedItem.id.split('_')[0]);
            selectedItem.options = this.createDropdownDataSource(selectedItem);
            this.updateDropDownListDataSource(selectedItem, dropdownElement);
            selectedItem.selectedIndex = [];
            if (index_1 > -1) {
                formFieldsData_2[parseInt(index_1.toString(), 10)].FormField.option = selectedItem.options;
                this.pdfViewerBase.formFieldCollection[parseInt(index_1.toString(), 10)].FormField.option = selectedItem.options;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(selectedItem.options) && selectedItem.options.length > 0) {
                    if (formFieldsData_2[parseInt(index_1.toString(), 10)] &&
                        formFieldsData_2[parseInt(index_1.toString(), 10)].FormField.value) {
                        var selectedIndex = selectedItem.options.findIndex(function (x) {
                            return x.itemValue === formFieldsData_2[parseInt(index_1.toString(), 10)].FormField.value;
                        });
                        selectedItem.selectedIndex.push(selectedIndex);
                    }
                    else {
                        selectedItem.selectedIndex.push(0);
                    }
                }
            }
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].options = selectedItem.options;
            if (selectedItem.formFieldAnnotationType === 'DropdownList') {
                for (var i = 0; i < this.pdfViewer.formFieldCollection.length; i++) {
                    var formField = this.pdfViewer.formFieldCollection[parseInt(i.toString(), 10)];
                    if ((formField.formFieldAnnotationType === 'DropdownList') && formField.name === selectedItem.name &&
                        formField.id !== selectedItem.id) {
                        formField.options = selectedItem.options;
                        this.pdfViewer.nameTable[formField.id.split('_')[0]].options = selectedItem.options;
                        var groupedFieldIndex = this.getFormFiledIndex(formField.id.split('_')[0]);
                        if (groupedFieldIndex > -1) {
                            formFieldsData_2[parseInt(groupedFieldIndex.toString(), 10)].FormField.option = selectedItem.options;
                            this.pdfViewerBase.formFieldCollection[parseInt(groupedFieldIndex.toString(), 10)].FormField.option = selectedItem.options;
                        }
                        var groupedElement = document.getElementById(formField.id + '_content_html_element');
                        if (groupedElement && groupedElement.firstElementChild && groupedElement.firstElementChild.firstElementChild) {
                            this.updateDropDownListDataSource(formField, groupedElement.firstElementChild.firstElementChild);
                        }
                    }
                }
            }
            if ((this.formFieldName && this.formFieldName.value) || isUndoRedo) {
                this.updateNamePropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if (this.formFieldValue && formFieldsData_2[parseInt(index_1.toString(), 10)] &&
                formFieldsData_2[parseInt(index_1.toString(), 10)].FormField.value || isUndoRedo) {
                this.updateValuePropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if (this.formFieldPrinting || isUndoRedo) {
                this.updateIsPrintPropertyChange(selectedItem, isUndoRedo, index_1, formFieldsData_2);
            }
            if ((this.formFieldTooltip) || isUndoRedo) {
                this.updateTooltipPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if (this.formFieldVisibility || isUndoRedo) {
                this.updateVisibilityPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if ((this.formFieldFontFamily && this.formFieldFontFamily.value) || isUndoRedo) {
                this.updateFontFamilyPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if ((this.formFieldFontSize && this.formFieldFontSize.value) || isUndoRedo) {
                this.updateFontSizePropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            this.updateFontStylePropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            if (this.formFieldAlign || isUndoRedo) {
                this.updateAlignmentPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if (this.fontColorValue || isUndoRedo) {
                this.updateColorPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if (this.backgroundColorValue || isUndoRedo) {
                this.updateBackgroundColorPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if (this.borderColorValue || isUndoRedo) {
                this.updateBorderColorPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldBorderWidth) || isUndoRedo) {
                this.updateBorderThicknessPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if (this.formFieldReadOnly || isUndoRedo) {
                this.updateIsReadOnlyPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
            if (this.formFieldRequired || isUndoRedo) {
                this.updateIsRequiredPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_1, formFieldsData_2);
            }
        }
        if (isUndoRedo) {
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
        }
    };
    /**
     * @param {PdfFormFieldBaseModel} selectedItem - It describes about the selected item
     * @param {boolean} isUndoRedo - It describes about the isUndoRedo
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateListBoxFormDesignerProperties = function (selectedItem, isUndoRedo) {
        var dropdownElement = document.getElementById(selectedItem.id + '_content_html_element').firstElementChild.firstElementChild;
        if (this.pdfViewer.designerMode || isUndoRedo) {
            var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
            var formFieldsData_3 = JSON.parse(data);
            var index_2 = this.getFormFiledIndex(selectedItem.id.split('_')[0]);
            var previousOptions = JSON.parse(JSON.stringify(selectedItem.options || []));
            selectedItem.options = this.createDropdownDataSource(selectedItem);
            this.updateDropDownListDataSource(selectedItem, dropdownElement);
            selectedItem.selectedIndex = [];
            if (index_2 > -1) {
                formFieldsData_3[parseInt(index_2.toString(), 10)].FormField.option = selectedItem.options;
                this.pdfViewerBase.formFieldCollection[parseInt(index_2.toString(), 10)].FormField.option = selectedItem.options;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(selectedItem.options) && selectedItem.options.length > 0) {
                    if (formFieldsData_3[parseInt(index_2.toString(), 10)] && formFieldsData_3[parseInt(index_2.toString(), 10)].FormField.value) {
                        selectedItem.selectedIndex.push(selectedItem.options.findIndex(function (x) {
                            return x.itemValue === formFieldsData_3[parseInt(index_2.toString(), 10)].FormField.value;
                        }));
                    }
                    else {
                        selectedItem.selectedIndex.push(0);
                    }
                }
            }
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].options = selectedItem.options;
            if ((this.formFieldName && this.formFieldName.value) || isUndoRedo) {
                this.updateNamePropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3, previousOptions);
            }
            if (this.formFieldPrinting || isUndoRedo) {
                this.updateIsPrintPropertyChange(selectedItem, isUndoRedo, index_2, formFieldsData_3);
            }
            if ((this.formFieldTooltip) || isUndoRedo) {
                this.updateTooltipPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            if (this.formFieldVisibility || isUndoRedo) {
                this.updateVisibilityPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            if ((this.formFieldFontFamily && this.formFieldFontFamily.value) || isUndoRedo) {
                this.updateFontFamilyPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            if ((this.formFieldFontSize && this.formFieldFontSize.value) || isUndoRedo) {
                this.updateFontSizePropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            this.updateFontStylePropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            if (this.formFieldAlign || isUndoRedo) {
                this.updateAlignmentPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            if (this.fontColorValue || isUndoRedo) {
                this.updateColorPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            if (this.backgroundColorValue || isUndoRedo) {
                this.updateBackgroundColorPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            if (this.borderColorValue || isUndoRedo) {
                this.updateBorderColorPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldBorderWidth) || isUndoRedo) {
                this.updateBorderThicknessPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            if (this.formFieldReadOnly || isUndoRedo) {
                this.updateIsReadOnlyPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            if (this.formFieldRequired || isUndoRedo) {
                this.updateIsRequiredPropertyChange(selectedItem, dropdownElement, isUndoRedo, index_2, formFieldsData_3);
            }
            var groupedListBoxes = formFieldsData_3.filter(function (fieldData) {
                return fieldData && fieldData.FormField &&
                    fieldData.FormField.formFieldAnnotationType === 'ListBox' &&
                    fieldData.FormField.name === selectedItem.name &&
                    fieldData.FormField.id !== selectedItem.id;
            });
            for (var i = 0; i < groupedListBoxes.length; i++) {
                var groupedField = groupedListBoxes[parseInt(i.toString(), 10)];
                groupedField.FormField.option = selectedItem.options;
                var groupedIdBase = (groupedField.FormField.id || '').split('_')[0];
                var groupedIndex = this.getFormFiledIndex(groupedIdBase);
                if (groupedIndex > -1) {
                    this.pdfViewerBase.formFieldCollection[groupedIndex].FormField.option = selectedItem.options;
                }
                if (this.pdfViewer.nameTable && this.pdfViewer.nameTable[groupedIdBase]) {
                    this.pdfViewer.nameTable[groupedIdBase].options = selectedItem.options;
                }
                var groupedDropdownRoot = document.getElementById(groupedField.FormField.id + '_html_element');
                if (groupedDropdownRoot) {
                    var groupedSelect = groupedDropdownRoot.querySelector('select.e-pv-formfield-listbox, select.e-pv-formfield-dropdown') ||
                        (groupedDropdownRoot.firstElementChild &&
                            groupedDropdownRoot.firstElementChild.firstElementChild);
                    if (groupedSelect) {
                        this.updateDropDownListDataSource(selectedItem, groupedSelect);
                    }
                }
            }
            if (!isUndoRedo) {
                this.pdfViewerBase.setItemInSessionStorage(formFieldsData_3, '_formDesigner');
            }
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].options = selectedItem.options;
            if (isUndoRedo) {
                this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            }
        }
    };
    FormDesigner.prototype.updateDropDownListDataSource = function (selectedItem, dropdownElement) {
        while (dropdownElement.firstChild) {
            dropdownElement.firstChild.remove();
        }
        for (var j = 0; j < selectedItem.options.length; j++) {
            var option = document.createElement('option');
            option.className = 'e-pv-formfield-dropdown';
            option.value = selectedItem.options[parseInt(j.toString(), 10)].itemValue;
            option.text = selectedItem.options[parseInt(j.toString(), 10)].itemName;
            dropdownElement.appendChild(option);
        }
    };
    FormDesigner.prototype.createDropdownDataSource = function (selectedItem) {
        var ulItem = document.getElementById(this.pdfViewer.element.id + '_ul_list_item');
        this.formFieldListItemDataSource = [];
        if (ulItem && ulItem.children && ulItem.children.length > 0) {
            for (var i = 0; i < ulItem.children.length; i++) {
                var liItem = ulItem.children[parseInt(i.toString(), 10)];
                var name_2 = (liItem.textContent || '').trim();
                var value = (liItem.getAttribute('data-value') || name_2).trim();
                this.formFieldListItemDataSource.push({ itemName: name_2, itemValue: value });
            }
        }
        else if (selectedItem && selectedItem.options.length > 0) {
            this.formFieldListItemDataSource = selectedItem.options;
        }
        return this.formFieldListItemDataSource;
    };
    /**
     * @param {PdfFormFieldBaseModel} selectedItem - It describes about the selected Item
     * @param {boolean} isUndoRedo - It describes about the isUndoRedo
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateSignatureTextboxProperties = function (selectedItem, isUndoRedo) {
        var inputElement = document.getElementById(selectedItem.id + '_content_html_element').firstElementChild.firstElementChild;
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = JSON.parse(data);
        var index = this.getFormFiledIndex(selectedItem.id.split('_')[0]);
        if (this.pdfViewer.designerMode || isUndoRedo) {
            if ((this.formFieldName && this.formFieldName.value) || isUndoRedo) {
                this.updateNamePropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.formFieldPrinting || isUndoRedo) {
                this.updateIsPrintPropertyChange(selectedItem, isUndoRedo, index, formFieldsData);
            }
            if ((this.formFieldTooltip) || isUndoRedo) {
                this.updateTooltipPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldBorderWidth) || isUndoRedo) {
                this.updateBorderThicknessPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.formFieldVisibility || isUndoRedo) {
                this.updateVisibilityPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.formFieldReadOnly || isUndoRedo) {
                this.updateIsReadOnlyPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.formFieldRequired || isUndoRedo) {
                this.updateIsRequiredPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
        }
        if (isUndoRedo) {
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
        }
    };
    /**
     * @param {PdfFormFieldBaseModel} selectedItem - It describes about the selected item
     * @param {boolean} updateValue - It describes about the update value
     * @param {boolean} isUndoRedo - isUndoRedo
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateCheckboxFormDesignerProperties = function (selectedItem, updateValue, isUndoRedo) {
        var checkBoxElement = document.getElementById(selectedItem.id + '_content_html_element').firstElementChild.firstElementChild.lastElementChild;
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = JSON.parse(data);
        var index = this.getFormFiledIndex(selectedItem.id.split('_')[0]);
        if ((this.formFieldName && this.formFieldName.value) || isUndoRedo) {
            this.updateNamePropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if (this.formFieldValue || isUndoRedo) {
            this.updateValuePropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData, updateValue);
        }
        if (this.backgroundColorValue || isUndoRedo) {
            this.updateBackgroundColorPropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if (this.borderColorValue || isUndoRedo) {
            this.updateBorderColorPropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldBorderWidth) || isUndoRedo) {
            this.updateBorderThicknessPropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if (this.formFieldChecked) {
            this.checkboxCheckedState = this.formFieldChecked.checked;
        }
        if (this.formFieldPrinting || isUndoRedo) {
            this.updateIsPrintPropertyChange(selectedItem, isUndoRedo, index, formFieldsData);
        }
        if ((this.formFieldTooltip) || isUndoRedo) {
            this.updateTooltipPropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if (this.formFieldVisibility || isUndoRedo) {
            this.updateVisibilityPropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.checkboxCheckedState) || isUndoRedo) {
            this.updateIsCheckedPropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if ((this.pdfViewer.designerMode && this.borderColorValue) || isUndoRedo) {
            this.updateBorderColorPropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if ((this.pdfViewer.designerMode && this.formFieldBorderWidth) || isUndoRedo) {
            this.updateBorderThicknessPropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if (this.formFieldReadOnly || isUndoRedo) {
            this.updateIsReadOnlyPropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if (this.formFieldRequired || isUndoRedo) {
            this.updateIsRequiredPropertyChange(selectedItem, checkBoxElement, isUndoRedo, index, formFieldsData);
        }
        if (isUndoRedo) {
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
        }
    };
    /**
     * @param {PdfFormFieldBaseModel} selectedItem - It describes about the selected item
     * @param {boolean} updateValue - It describes about the update value
     * @param {boolean} isUndoRedo - It describes about the isUndoRedo
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateRadioButtonDesignerProperties = function (selectedItem, updateValue, isUndoRedo) {
        var radioButton = document.getElementById(selectedItem.id + '_content_html_element').firstElementChild.firstElementChild.firstElementChild;
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = JSON.parse(data);
        var index = this.getFormFiledIndex(selectedItem.id.split('_')[0]);
        if ((this.formFieldName && this.formFieldName.value) || isUndoRedo) {
            this.updateNamePropertyChange(selectedItem, radioButton, isUndoRedo, index, formFieldsData);
        }
        if (this.formFieldValue || isUndoRedo) {
            this.updateValuePropertyChange(selectedItem, radioButton, isUndoRedo, index, formFieldsData, updateValue);
        }
        if (this.formFieldChecked) {
            this.checkboxCheckedState = this.formFieldChecked.checked;
        }
        if (this.formFieldPrinting || isUndoRedo) {
            this.updateIsPrintPropertyChange(selectedItem, isUndoRedo, index, formFieldsData);
        }
        if ((this.formFieldTooltip) || isUndoRedo) {
            this.updateTooltipPropertyChange(selectedItem, radioButton, isUndoRedo, index, formFieldsData);
        }
        if (this.formFieldVisibility || isUndoRedo) {
            this.updateVisibilityPropertyChange(selectedItem, radioButton, isUndoRedo, index, formFieldsData);
        }
        if ((this.pdfViewer.designerMode && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldBorderWidth)) || isUndoRedo) {
            this.updateBorderThicknessPropertyChange(selectedItem, radioButton, isUndoRedo, index, formFieldsData);
        }
        if (this.backgroundColorValue || isUndoRedo) {
            this.updateBackgroundColorPropertyChange(selectedItem, radioButton, isUndoRedo, index, formFieldsData);
        }
        if (this.borderColorValue || isUndoRedo) {
            this.updateBorderColorPropertyChange(selectedItem, radioButton, isUndoRedo, index, formFieldsData);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.checkboxCheckedState) || isUndoRedo) {
            this.updateIsSelectedPropertyChange(selectedItem, radioButton, isUndoRedo, index, formFieldsData);
        }
        if (this.formFieldReadOnly || isUndoRedo) {
            this.updateIsReadOnlyPropertyChange(selectedItem, radioButton, isUndoRedo, index, formFieldsData);
        }
        if (this.formFieldRequired || isUndoRedo) {
            this.updateIsRequiredPropertyChange(selectedItem, radioButton, isUndoRedo, index, formFieldsData);
        }
        if (isUndoRedo) {
            var formField = this.pdfViewer.nameTable[selectedItem.id.split('_')[0]];
            var point2 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .cornersPointsBeforeRotation */ .Vz)(formField.wrapper.children[0]).topLeft;
            this.updateFormDesignerFieldInSessionStorage(point2, formField.wrapper.children[0], formField.formFieldAnnotationType, formField);
        }
    };
    /**
     * Applies Properties-dialog (and undo/redo) updates for Button fields in one place:
     * general designer properties plus Actions/GoTo settings, keeping model, UI, nameTable,
     * formFieldCollections, and session-backed collections in sync.
     *
     * @param {PdfFormFieldBaseModel} selectedItem - Button field being updated
     * @param {boolean} isUndoRedo - When true, property path uses model values (undo/redo)
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateButtonFormDesignerProperties = function (selectedItem, isUndoRedo) {
        this.updateTextboxFormDesignerProperties(selectedItem, isUndoRedo);
        // Preserve focusability after property refresh (does not alter global Tab navigation logic).
        try {
            var htmlHost = document.getElementById(selectedItem.id + '_content_html_element') ||
                document.getElementById(selectedItem.id + '_html_element');
            var buttonInput = htmlHost &&
                htmlHost.querySelector('input[type="button"], input.e-pv-buttonItem');
            if (buttonInput && (buttonInput.tabIndex < 0 || buttonInput.tabIndex === undefined)) {
                buttonInput.tabIndex = this.formFieldIndex;
            }
        }
        catch (e) {
            // Property panel may run before DOM attach; create path still sets tabIndex.
        }
        if (!isUndoRedo) {
            this.applyButtonActionSettingsToField(selectedItem);
        }
        else if (selectedItem && selectedItem.actions) {
            var nameKey_3 = selectedItem.id ? selectedItem.id.split('_')[0] : '';
            if (nameKey_3 && this.pdfViewer.nameTable[nameKey_3]) {
                this.pdfViewer.nameTable[nameKey_3].actions = selectedItem.actions;
            }
            var collectionIndex = this.pdfViewer.formFieldCollections.findIndex(function (field) { return field.id === nameKey_3 || field.id === selectedItem.id; });
            if (collectionIndex > -1) {
                this.pdfViewer.formFieldCollections[collectionIndex].actions = selectedItem.actions;
            }
        }
    };
    /**
     * @param {PdfFormFieldBaseModel} selectedItem - It describes about the selected item
     * @param {boolean} isUndoRedo - It describes about the isUndoRedo
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateTextboxFormDesignerProperties = function (selectedItem, isUndoRedo) {
        var inputElement = document.getElementById(selectedItem.id + '_content_html_element').firstElementChild.firstElementChild;
        var isMaxLengthChanged = false;
        var oldValue;
        var newValue;
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = JSON.parse(data);
        var index = this.getFormFiledIndex(selectedItem.id.split('_')[0]);
        if (this.pdfViewer.designerMode || isUndoRedo || this.isAddFormFieldProgrammatically) {
            if ((this.formFieldName && this.formFieldName.value) || isUndoRedo) {
                this.updateNamePropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.isAddFormFieldProgrammatically ? selectedItem.value : this.formFieldValue || isUndoRedo) {
                this.updateValuePropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.formFieldPrinting || isUndoRedo) {
                this.updateIsPrintPropertyChange(selectedItem, isUndoRedo, index, formFieldsData);
            }
            if ((this.formFieldTooltip) || isUndoRedo) {
                this.updateTooltipPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.formFieldVisibility || isUndoRedo) {
                this.updateVisibilityPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            // DateTime text lives on the inner input; styling the composite wrapper is not visible.
            if (selectedItem.isDateField) {
                inputElement = this.getDateTimeTextAppearanceTarget(inputElement);
            }
            if ((this.isAddFormFieldProgrammatically ? selectedItem.fontFamily : this.formFieldFontFamily &&
                this.formFieldFontFamily.value) || isUndoRedo) {
                this.updateFontFamilyPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if ((this.isAddFormFieldProgrammatically ? selectedItem.fontSize : this.formFieldFontSize &&
                this.formFieldFontSize.value) || isUndoRedo) {
                this.updateFontSizePropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            // Format tab: persist the Format Type selection (Number / Percentage / Special / Date / Time / None)
            // for non-multiline textboxes. The dialog has a Format Type dropdown whenever the
            // tab is shown; the legacy DateTime path runs in addition when the field is a date field.
            if (!selectedItem.isMultiline && selectedItem.formFieldAnnotationType === 'Textbox'
                && this.formFieldFormatType && !isUndoRedo) {
                var formatApplied = this.applyFormatFromDialog(selectedItem, index, formFieldsData);
                if (!formatApplied) {
                    return;
                }
            }
            // DateTime Format tab: write type + actions.format and reformat the existing value.
            if (selectedItem.isDateField && !isUndoRedo) {
                // Capture the prior format pattern BEFORE applyDateTimeFormatFromDialog
                // overwrites selectedItem.actions, so we can interpret the existing
                // display value with the pattern the user typed it under.
                var priorValue = selectedItem.value;
                var priorPattern = this.parseDateTimeFormatPattern(selectedItem);
                var applied = this.applyDateTimeFormatFromDialog(selectedItem, index, formFieldsData);
                if (!applied) {
                    // Custom format validation failed — keep the dialog open, skip
                    // the reformat pass so an invalid pattern is never persisted.
                    return;
                }
                // Reformat the displayed value with the newly selected Type/Format so it
                // reflects the change immediately (no further picker interaction required).
                // Strategy: parse the prior display value using the prior pattern (NOT
                // an ISO hint — the value was user-visible text in the prior format,
                // e.g. "15-Jan-26", "January 15, 2026", "1/15/26 2:30 PM"), then emit it
                // in the new pattern. Fall back to the existing raw value if parsing
                // fails so user-typed values are not destroyed when the new pattern is
                // incompatible.
                if (typeof priorValue === 'string' && priorValue.length > 0) {
                    var newPattern = this.parseDateTimeFormatPattern(selectedItem);
                    var parsedPrior = this.parseDateTimeTextToDate(priorValue, priorPattern);
                    var reformatted = '';
                    if (parsedPrior && !isNaN(parsedPrior.getTime()) && newPattern) {
                        reformatted = this.applyDateTimePattern(parsedPrior, newPattern);
                    }
                    if (reformatted && reformatted !== priorValue) {
                        selectedItem.value = reformatted;
                        var textInput = document.getElementById(selectedItem.id);
                        if (textInput && ((textInput.classList && textInput.classList.contains('e-pv-formfield-input')) ||
                            (textInput.parentElement && textInput.parentElement.classList &&
                                textInput.parentElement.classList.contains('e-pv-datetime-composite')))) {
                            textInput.value = reformatted;
                        }
                        if (index > -1 && formFieldsData && formFieldsData[parseInt(index.toString(), 10)] &&
                            formFieldsData[parseInt(index.toString(), 10)].FormField) {
                            formFieldsData[parseInt(index.toString(), 10)].FormField.value = reformatted;
                        }
                        var baseCollection = this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)];
                        if (baseCollection && baseCollection.FormField) {
                            baseCollection.FormField.value = reformatted;
                        }
                        var nameKey = selectedItem.id ? selectedItem.id.split('_')[0] : '';
                        // eslint-disable-next-line security/detect-object-injection
                        if (nameKey && this.pdfViewer.nameTable[nameKey]) {
                            // eslint-disable-next-line security/detect-object-injection
                            this.pdfViewer.nameTable[nameKey].value = reformatted;
                        }
                    }
                }
            }
            this.updateFontStylePropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            if (this.formFieldAlign || isUndoRedo || this.multilineCheckboxCheckedState) {
                this.updateAlignmentPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.maxLengthItem || isUndoRedo) {
                if (this.maxLengthItem && (selectedItem.maxLength !== this.maxLengthItem.value)) {
                    isMaxLengthChanged = true;
                    oldValue = selectedItem.maxLength;
                    newValue = this.maxLengthItem.value;
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.maxLengthItem)) {
                    var maxLength = this.maxLengthItem.value === 0 ? 524288 : this.maxLengthItem.value;
                    if (isUndoRedo && selectedItem.maxLength !== 0) {
                        inputElement.maxLength = selectedItem.maxLength;
                    }
                    else {
                        inputElement.maxLength = maxLength;
                        selectedItem.maxLength = this.maxLengthItem.value;
                    }
                    var currentValue = selectedItem.value;
                    if (inputElement.maxLength > 0 && currentValue
                        && currentValue.length > inputElement.maxLength) {
                        var newValue_1 = currentValue.substring(0, inputElement.maxLength);
                        inputElement.value = newValue_1;
                        selectedItem.value = newValue_1;
                    }
                }
                if (index > -1) {
                    formFieldsData[parseInt(index.toString(), 10)].FormField.maxLength = selectedItem.maxLength;
                    this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.maxLength = selectedItem.maxLength;
                }
                this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].maxLength = selectedItem.maxLength;
                if (isMaxLengthChanged) {
                    this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, false, false, false, false, false, isMaxLengthChanged, false, false, false, false, oldValue, newValue);
                }
            }
            if (this.fontColorValue || isUndoRedo || this.multilineCheckboxCheckedState) {
                this.updateColorPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.backgroundColorValue || isUndoRedo || this.multilineCheckboxCheckedState) {
                this.updateBackgroundColorPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.borderColorValue || isUndoRedo || this.multilineCheckboxCheckedState) {
                this.updateBorderColorPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldBorderWidth) || isUndoRedo) {
                this.updateBorderThicknessPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.formFieldReadOnly || isUndoRedo) {
                this.updateIsReadOnlyPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
            if (this.isAddFormFieldProgrammatically || this.formFieldRequired || isUndoRedo) {
                this.updateIsRequiredPropertyChange(selectedItem, inputElement, isUndoRedo, index, formFieldsData);
            }
        }
        if (!this.pdfViewer.designerMode) {
            if (this.formFieldVisibility && this.formFieldVisibility.value) {
                selectedItem.visibility = this.formFieldVisibility.value;
                var visibleItem = document.getElementById(selectedItem.id + '_content_html_element').firstElementChild.firstElementChild;
                visibleItem.style.visibility = selectedItem.visibility;
            }
        }
        this.updateFormFieldCollections(selectedItem);
        if (isUndoRedo) {
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
        }
    };
    /**
     * @param {PdfFormFieldBaseModel} selectedItem - It describes about the selected item
     * @param {Element} element - It describes about the element
     * @param {boolean} isUndoRedo - It describes about the isUndoRedo
     * @param {number} index - It describes about the index
     * @param {IFormFieldCollection[]} formFieldsData - It describes about the form fields data
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateIsCheckedPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        if (this.pdfViewer.designerMode || isUndoRedo) {
            var isValueChanged = false;
            var oldValue = void 0;
            var newValue = void 0;
            if (selectedItem.isChecked !== this.checkboxCheckedState) {
                isValueChanged = true;
                oldValue = selectedItem.isChecked;
                newValue = this.checkboxCheckedState;
            }
            if (!isUndoRedo) {
                selectedItem.isChecked = this.checkboxCheckedState;
            }
            if (index > -1) {
                formFieldsData[parseInt(index.toString(), 10)].FormField.isChecked = selectedItem.isChecked;
                formFieldsData[parseInt(index.toString(), 10)].FormField.isSelected = selectedItem.isChecked;
                this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.isChecked = selectedItem.isChecked;
                this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.isSelected = selectedItem.isChecked;
            }
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].isChecked = selectedItem.isChecked;
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].isSelected = selectedItem.isChecked;
            if (isValueChanged) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, isValueChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
            }
            if (isUndoRedo) {
                var groupedCheckbox = formFieldsData.filter(function (sameNameCheckboxField) { return (sameNameCheckboxField.FormField.name === selectedItem.name) && sameNameCheckboxField.FormField.formFieldAnnotationType === 'Checkbox' && sameNameCheckboxField.FormField.value === selectedItem.value; });
                var _loop_10 = function (i) {
                    var currentFieldData = groupedCheckbox[parseInt(i.toString(), 10)];
                    var currentChecked = selectedItem.isChecked;
                    this_10.pdfViewer.nameTable[currentFieldData.Key.split('_')[0]].isChecked = currentChecked;
                    this_10.pdfViewer.nameTable[currentFieldData.Key.split('_')[0]].isSelected = currentChecked;
                    currentFieldData.FormField.isChecked = currentChecked;
                    currentFieldData.FormField.isSelected = currentChecked;
                    var FormFieldIndex = formFieldsData.findIndex(function (f) {
                        return f.Key === currentFieldData.Key;
                    });
                    if (FormFieldIndex > -1) {
                        var collectionItem = this_10.pdfViewerBase.formFieldCollection.find(function (col) {
                            return col && col.Key === currentFieldData.Key;
                        });
                        if (collectionItem && collectionItem.FormField) {
                            collectionItem.FormField.isChecked = currentChecked;
                            collectionItem.FormField.isSelected = currentChecked;
                        }
                    }
                    var currentDivCheckbox = document.getElementById(currentFieldData.Key.split('_')[0] + '_input');
                    if (currentDivCheckbox) {
                        var currentCheckbox = currentDivCheckbox.firstElementChild;
                        if (currentChecked) {
                            if (currentCheckbox.classList.contains('e-pv-cb-uncheck')) {
                                currentCheckbox.classList.remove('e-pv-cb-uncheck');
                            }
                            currentCheckbox.classList.add('e-pv-cb-check');
                            var tickSvg = currentCheckbox.querySelector('.e-pv-checkbox-tick-svg');
                            if (tickSvg) {
                                tickSvg.style.display = 'block';
                            }
                        }
                        else {
                            if (currentCheckbox.classList.contains('e-pv-cb-check')) {
                                currentCheckbox.classList.remove('e-pv-cb-check');
                            }
                            currentCheckbox.classList.add('e-pv-cb-uncheck');
                            var tickSvg = currentCheckbox.querySelector('.e-pv-checkbox-tick-svg');
                            if (tickSvg) {
                                tickSvg.style.display = 'none';
                            }
                        }
                    }
                };
                var this_10 = this;
                for (var i = 0; i < groupedCheckbox.length; i++) {
                    _loop_10(i);
                }
                this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
                this.updateFormFieldSessions(selectedItem);
            }
            else {
                var groupedCheckbox = formFieldsData.filter(function (sameNameCheckboxField) { return (sameNameCheckboxField.FormField.name === selectedItem.name) && sameNameCheckboxField.FormField.formFieldAnnotationType === 'Checkbox'; });
                var _loop_11 = function (i) {
                    var currentFieldData = groupedCheckbox[parseInt(i.toString(), 10)];
                    var currentChecked = selectedItem.isChecked;
                    if (selectedItem.isChecked && selectedItem.value !== currentFieldData.FormField.value) {
                        currentChecked = false;
                    }
                    this_11.pdfViewer.nameTable[currentFieldData.Key.split('_')[0]].isChecked = currentChecked;
                    this_11.pdfViewer.nameTable[currentFieldData.Key.split('_')[0]].isSelected = currentChecked;
                    currentFieldData.FormField.isChecked = currentChecked;
                    currentFieldData.FormField.isSelected = currentChecked;
                    var FormFieldIndex = formFieldsData.findIndex(function (f) {
                        return f.Key === currentFieldData.Key;
                    });
                    if (FormFieldIndex > -1) {
                        var collectionItem = this_11.pdfViewerBase.formFieldCollection.find(function (col) {
                            return col && col.Key === currentFieldData.Key;
                        });
                        if (collectionItem && collectionItem.FormField) {
                            collectionItem.FormField.isChecked = currentChecked;
                            collectionItem.FormField.isSelected = currentChecked;
                        }
                    }
                    var currentDivCheckbox = document.getElementById(currentFieldData.Key.split('_')[0] + '_input');
                    if (currentDivCheckbox) {
                        var currentCheckbox = currentDivCheckbox.firstElementChild;
                        if (currentChecked) {
                            if (currentCheckbox.classList.contains('e-pv-cb-uncheck')) {
                                currentCheckbox.classList.remove('e-pv-cb-uncheck');
                            }
                            currentCheckbox.classList.add('e-pv-cb-check');
                            var tickSvg = currentCheckbox.querySelector('.e-pv-checkbox-tick-svg');
                            if (tickSvg) {
                                tickSvg.style.display = 'block';
                            }
                        }
                        else {
                            if (currentCheckbox.classList.contains('e-pv-cb-check')) {
                                currentCheckbox.classList.remove('e-pv-cb-check');
                            }
                            currentCheckbox.classList.add('e-pv-cb-uncheck');
                            var tickSvg = currentCheckbox.querySelector('.e-pv-checkbox-tick-svg');
                            if (tickSvg) {
                                tickSvg.style.display = 'none';
                            }
                        }
                    }
                };
                var this_11 = this;
                for (var i = 0; i < groupedCheckbox.length; i++) {
                    _loop_11(i);
                }
                this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
                this.updateFormFieldSessions(selectedItem);
            }
        }
    };
    /**
     * @param {PdfFormFieldBaseModel} selectedItem - It describes about the selected item
     * @param {Element} element - It describes about the element
     * @param {boolean} isUndoRedo - It describes about the isUndoRedo
     * @param {number} index - It describes about the index
     * @param {IFormFieldCollection[]} formFieldsData - It describes about the form fields data
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateIsSelectedPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        if (this.pdfViewer.designerMode || isUndoRedo) {
            var isValueChanged = false;
            var oldValue = void 0;
            var newValue = void 0;
            if (selectedItem.isSelected !== this.checkboxCheckedState) {
                isValueChanged = true;
                oldValue = selectedItem.isSelected;
                newValue = this.checkboxCheckedState;
            }
            if (!isUndoRedo) {
                selectedItem.isSelected = this.checkboxCheckedState;
            }
            if (index > -1) {
                formFieldsData[parseInt(index.toString(), 10)].FormField.isSelected = selectedItem.isSelected;
                for (var i = 0; i < formFieldsData[parseInt(index.toString(), 10)].FormField.radiobuttonItem.length; i++) {
                    if (formFieldsData[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].id.split('_')[0] === selectedItem.id.split('_')[0]) {
                        formFieldsData[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].isSelected = selectedItem.isSelected;
                        this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].isSelected = selectedItem.isSelected;
                    }
                }
            }
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].isSelected = selectedItem.isSelected;
            if (isValueChanged) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, isValueChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
            }
            element.checked = selectedItem.isSelected;
        }
        if (!this.pdfViewer.designerMode || isUndoRedo) {
            element.checked = selectedItem.isSelected;
            if (index > -1) {
                formFieldsData[parseInt(index.toString(), 10)].FormField.isSelected = selectedItem.isSelected;
                this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.isSelected = selectedItem.isSelected;
                for (var i = 0; i < formFieldsData[parseInt(index.toString(), 10)].FormField.radiobuttonItem.length; i++) {
                    if (formFieldsData[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].id.split('_')[0] === selectedItem.id.split('_')[0]) {
                        formFieldsData[parseInt(index.toString(), 10)].FormField.
                            radiobuttonItem[parseInt(i.toString(), 10)].isSelected = selectedItem.isSelected;
                        this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].isSelected = selectedItem.isSelected;
                    }
                }
            }
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].isSelected = selectedItem.isSelected;
        }
    };
    /**
     * @param {PdfFormFieldBaseModel} selectedItem - It describes about the selected item
     * @param {Element} element - It describes about the element
     * @param {boolean} isUndoRedo - It describes about the isUndoRedo
     * @param {number} index - It describes about the index
     * @param {IFormFieldCollection[]} formFieldsData - It describes about the form fields data
     * @param {boolean} updateValue - It describes about the update value
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateValuePropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData, updateValue) {
        var isValueChanged = false;
        var oldValue;
        var newValue;
        if (selectedItem.formFieldAnnotationType !== 'DropdownList' && this.formFieldValue && (selectedItem.value !== this.formFieldValue.value)) {
            isValueChanged = true;
            oldValue = selectedItem.value;
            newValue = this.formFieldValue.value;
        }
        else if (selectedItem.formFieldAnnotationType === 'DropdownList' && this.formFieldValue && (selectedItem.value !== formFieldsData[parseInt(index.toString(), 10)].FormField.value)) {
            isValueChanged = true;
            oldValue = selectedItem.value;
            newValue = formFieldsData[parseInt(index.toString(), 10)].FormField.value;
        }
        if (isUndoRedo) {
            element.value = selectedItem.value;
        }
        else {
            if (updateValue) {
                isValueChanged = false;
            }
            else if (!this.isAddFormFieldProgrammatically) {
                if (selectedItem.formFieldAnnotationType === 'DropdownList') {
                    selectedItem.value = formFieldsData[parseInt(index.toString(), 10)].FormField.value;
                }
                else {
                    selectedItem.value = this.formFieldValue ? this.formFieldValue.value : selectedItem.value;
                }
                if (selectedItem.formFieldAnnotationType === 'DropdownList') {
                    element.value = formFieldsData[parseInt(index.toString(), 10)].FormField.value;
                }
                else {
                    element.value = this.formFieldValue ? this.formFieldValue.value : selectedItem.value;
                }
            }
            // EJ2-856550 - to get select item while add multiline programatically.
            else {
                if (selectedItem.formFieldAnnotationType === 'DropdownList') {
                    selectedItem.value = formFieldsData[parseInt(index.toString(), 10)].FormField.value;
                }
                if (selectedItem.formFieldAnnotationType === 'DropdownList') {
                    element.value = formFieldsData[parseInt(index.toString(), 10)].FormField.value;
                }
                else {
                    element.value = selectedItem.value;
                }
            }
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.value = selectedItem.value;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.value = selectedItem.value;
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].value = selectedItem.value;
        if (isUndoRedo && selectedItem.name) {
            this.refreshBarcodeGlyphsForLinkedField(selectedItem.name);
        }
        if (isValueChanged) {
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, isValueChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateFontStylePropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isFontStyleChanged = false;
        var oldValue = '';
        var newValue = '';
        var result = this.updateFontStyle(element, selectedItem, isUndoRedo, index, formFieldsData);
        isFontStyleChanged = result[0];
        oldValue = result[1];
        newValue = result[2];
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.fontStyle = selectedItem.fontStyle;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.fontStyle = selectedItem.fontStyle;
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].fontStyle = selectedItem.fontStyle;
        if (isFontStyleChanged) {
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, isFontStyleChanged, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateBorderThicknessPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isBorderWidthChanged = false;
        var oldValue;
        var newValue;
        var borderWidth = parseInt(this.formFieldBorderWidth, 10);
        if (selectedItem.thickness !== borderWidth) {
            isBorderWidthChanged = true;
            oldValue = selectedItem.thickness;
            newValue = borderWidth ? borderWidth : selectedItem.thickness;
        }
        if (isUndoRedo) {
            element.style.borderWidth = selectedItem.thickness.toString();
        }
        else {
            element.style.borderWidth = this.formFieldBorderWidth ? this.formFieldBorderWidth + 'px' : selectedItem.thickness + 'px';
            selectedItem.thickness = borderWidth;
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.thickness = selectedItem.thickness;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.thickness = selectedItem.thickness;
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].thickness = selectedItem.thickness;
        if (isBorderWidthChanged) {
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, false, isBorderWidthChanged, false, false, false, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateBorderColorPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isBorderColorChanged = false;
        var oldValue;
        var newValue;
        if (selectedItem.borderColor !== this.borderColorValue) {
            isBorderColorChanged = true;
            oldValue = selectedItem.borderColor;
            newValue = this.borderColorValue ? this.borderColorValue : selectedItem.borderColor;
        }
        if (this.pdfViewer.enableHtmlSanitizer && this.borderColorValue) {
            this.borderColorValue = _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(this.borderColorValue);
        }
        if (isUndoRedo) {
            element.style.borderColor = selectedItem.borderColor;
        }
        else {
            element.style.borderColor = this.borderColorValue ? this.borderColorValue :
                selectedItem.borderColor;
            selectedItem.borderColor = this.borderColorValue ? this.borderColorValue : selectedItem.borderColor;
        }
        if (selectedItem.formFieldAnnotationType === 'RadioButton') {
            element.parentElement.style.boxShadow = this.borderColorValue + ' 0px 0px 0px ' + selectedItem.thickness + 'px';
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.borderColor = this.getRgbCode(selectedItem.borderColor);
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.borderColor =
                this.getRgbCode(selectedItem.borderColor);
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].borderColor = selectedItem.borderColor;
        if (isBorderColorChanged) {
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, isBorderColorChanged, false, false, false, false, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateBackgroundColorPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isBackgroundColorChanged = false;
        var oldValue;
        var newValue;
        if (selectedItem.backgroundColor !== this.backgroundColorValue) {
            isBackgroundColorChanged = true;
            oldValue = selectedItem.backgroundColor;
            newValue = this.backgroundColorValue ? this.backgroundColorValue : selectedItem.backgroundColor;
        }
        if (this.pdfViewer.enableHtmlSanitizer && this.backgroundColorValue) {
            this.backgroundColorValue = _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(this.backgroundColorValue);
        }
        if (isUndoRedo) {
            if (selectedItem.formFieldAnnotationType === 'RadioButton') {
                element.parentElement.style.background = selectedItem.backgroundColor;
            }
            else {
                element.style.background = selectedItem.backgroundColor;
            }
        }
        else {
            if (selectedItem.formFieldAnnotationType === 'RadioButton') {
                element.parentElement.style.background = this.backgroundColorValue ?
                    this.backgroundColorValue : selectedItem.backgroundColor;
            }
            else {
                element.style.background = this.backgroundColorValue ? this.backgroundColorValue :
                    selectedItem.backgroundColor;
            }
            selectedItem.backgroundColor = this.backgroundColorValue ? this.backgroundColorValue : selectedItem.backgroundColor;
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.backgroundColor = this.getRgbCode(selectedItem.backgroundColor);
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.backgroundColor =
                this.getRgbCode(selectedItem.backgroundColor);
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].backgroundColor = selectedItem.backgroundColor;
        if (isBackgroundColorChanged) {
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, isBackgroundColorChanged, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateColorPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isColorChanged = false;
        var oldValue;
        var newValue;
        if (selectedItem.color !== this.fontColorValue) {
            isColorChanged = true;
            oldValue = selectedItem.color;
            newValue = this.fontColorValue ? this.fontColorValue : selectedItem.color;
        }
        if (this.pdfViewer.enableHtmlSanitizer && this.fontColorValue) {
            this.fontColorValue = _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(this.fontColorValue);
        }
        if (isUndoRedo) {
            element.style.color = selectedItem.color;
        }
        else {
            element.style.color = this.fontColorValue ? this.fontColorValue : selectedItem.color;
            selectedItem.color = this.fontColorValue ? this.fontColorValue : selectedItem.color;
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.color = this.getRgbCode(selectedItem.color);
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.color = this.getRgbCode(selectedItem.color);
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].color = selectedItem.color;
        if (isColorChanged) {
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, isColorChanged, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateAlignmentPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isAlignmentChanged = false;
        var oldValue;
        var newValue;
        if (selectedItem.alignment !== this.formFieldAlign) {
            isAlignmentChanged = true;
            oldValue = selectedItem.alignment;
            newValue = this.formFieldAlign ? this.formFieldAlign : selectedItem.alignment;
        }
        if (isUndoRedo) {
            element.style.textAlign = selectedItem.alignment;
            if ((selectedItem.formFieldAnnotationType === 'ListBox' || selectedItem.formFieldAnnotationType === 'DropdownList') && element.children.length > 0) {
                element.style.textAlignLast = selectedItem.alignment;
                for (var i = 0; i < element.children.length; i++) {
                    var dropDownChild = element.children[parseInt(i.toString(), 10)];
                    dropDownChild.style.textAlignLast = selectedItem.alignment;
                    dropDownChild.style.textAlign = selectedItem.alignment;
                }
            }
        }
        else {
            element.style.textAlign = this.formFieldAlign ? this.formFieldAlign : selectedItem.alignment;
            selectedItem.alignment = this.formFieldAlign ? this.formFieldAlign : selectedItem.alignment;
            if ((selectedItem.formFieldAnnotationType === 'ListBox' || selectedItem.formFieldAnnotationType === 'DropdownList') && element.children.length > 0) {
                element.style.textAlignLast = this.formFieldAlign ? this.formFieldAlign : selectedItem.alignment;
                for (var i = 0; i < element.children.length; i++) {
                    var dropDownChild = element.children[parseInt(i.toString(), 10)];
                    dropDownChild.style.textAlignLast = this.formFieldAlign ? this.formFieldAlign : selectedItem.alignment;
                    dropDownChild.style.textAlign = this.formFieldAlign ? this.formFieldAlign : selectedItem.alignment;
                }
            }
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.alignment = selectedItem.alignment;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.alignment = selectedItem.alignment;
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].alignment = selectedItem.alignment;
        if (isAlignmentChanged) {
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, false, false, isAlignmentChanged, false, false, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateFontSizePropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isFontSizeChanged = false;
        var oldValue;
        var newValue;
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        var fontSize = this.formFieldFontSize ? parseInt(this.formFieldFontSize.value.toString(), 10) :
            (selectedItem && selectedItem.fontSize) ? parseInt(selectedItem.fontSize.toString(), 10) : 10;
        var selectedFontSize = selectedItem.fontSize;
        if (selectedFontSize !== fontSize) {
            isFontSizeChanged = true;
            oldValue = selectedItem.fontSize;
            newValue = fontSize;
        }
        if (isUndoRedo) {
            element.style.fontSize = (selectedItem.fontSize * zoomValue) + 'px'.toString();
        }
        else {
            selectedItem.fontSize = fontSize;
            element.style.fontSize = this.formFieldFontSize ? (parseInt(this.formFieldFontSize.value.toString(), 10) + 'px') : parseInt(selectedItem.fontSize.toString(), 10) + 'px';
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.fontSize = selectedItem.fontSize;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.fontSize = selectedItem.fontSize;
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].fontSize = selectedItem.fontSize;
        if (isFontSizeChanged) {
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, isFontSizeChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateFontFamilyPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isFontFamilyChanged = false;
        var oldValue;
        var newValue;
        var fontFamily = this.pdfViewer.enableHtmlSanitizer ? _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(this.formFieldFontFamily ? this.formFieldFontFamily.value.toString() : '') : (this.formFieldFontFamily ? this.formFieldFontFamily.value.toString() : '');
        if (selectedItem.fontFamily !== fontFamily) {
            isFontFamilyChanged = true;
            oldValue = selectedItem.fontFamily;
            newValue = fontFamily;
        }
        if (isUndoRedo) {
            element.style.fontFamily = selectedItem.fontFamily;
        }
        // EJ2-856550 - to ge selectItem fontfamily when font family empty string in add multiline programattically.
        else if (fontFamily === '') {
            fontFamily = selectedItem.fontFamily;
            element.style.fontFamily = fontFamily;
        }
        else {
            selectedItem.fontFamily = fontFamily;
            element.style.fontFamily = fontFamily;
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.fontFamily = selectedItem.fontFamily;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.fontFamily = selectedItem.fontFamily;
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].fontFamily = selectedItem.fontFamily;
        if (isFontFamilyChanged) {
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, isFontFamilyChanged, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateVisibilityPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isVisibilityChanged = false;
        var oldValue;
        var newValue;
        if (this.formFieldVisibility && (selectedItem.visibility !== this.formFieldVisibility.value)) {
            isVisibilityChanged = true;
            oldValue = selectedItem.visibility;
            newValue = this.formFieldVisibility.value;
        }
        if (!isUndoRedo) {
            selectedItem.visibility = this.formFieldVisibility.value;
        }
        element.style.visibility = selectedItem.visibility;
        if (selectedItem.formFieldAnnotationType === 'RadioButton' || selectedItem.formFieldAnnotationType === 'ListBox' ||
            selectedItem.formFieldAnnotationType === 'DropdownList') {
            element.parentElement.style.visibility = selectedItem.visibility;
        }
        if (selectedItem.formFieldAnnotationType === 'SignatureField' || selectedItem.formFieldAnnotationType === 'InitialField') {
            var signElement = document.getElementById(selectedItem.id + '_content_html_element').firstElementChild.children[1];
            signElement.style.visibility = selectedItem.visibility;
            signElement.parentElement.style.visibility = selectedItem.visibility;
            var annotation = this.pdfViewer.nameTable[selectedItem.id.split('_')[0] + '_content'];
            if (selectedItem.visibility === 'hidden') {
                if (annotation) {
                    this.hideSignatureValue(selectedItem, annotation, index, formFieldsData);
                }
            }
            else {
                if (annotation) {
                    this.showSignatureValue(selectedItem, oldValue, annotation, index, formFieldsData);
                }
            }
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.visibility = selectedItem.visibility;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.visibility = selectedItem.visibility;
        }
        // selectedItem.visibility = this.formFieldVisibility.value;
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].visibility = selectedItem.visibility;
        if (isVisibilityChanged) {
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, false, false, false, false, isVisibilityChanged, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.hideSignatureValue = function (selectedItem, annotation, index, formFieldsData) {
        selectedItem.wrapper.children.splice(selectedItem.wrapper.children.indexOf(annotation.wrapper.children[0]), 1);
        this.pdfViewer.remove(annotation);
        this.pdfViewer.renderDrawing();
    };
    FormDesigner.prototype.showSignatureValue = function (selectedItem, oldValue, annotation, index, formFieldsData) {
        if (annotation.shapeAnnotationType === 'SignatureText') {
            selectedItem.value = annotation.data;
            selectedItem.signatureType = 'Text';
            formFieldsData[parseInt(index.toString(), 10)].FormField.signatureType = 'Text';
            formFieldsData[parseInt(index.toString(), 10)].FormField.value = annotation.data;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.value = annotation.data;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.signatureType = 'Text';
        }
        else if (annotation.shapeAnnotationType === 'SignatureImage') {
            selectedItem.value = annotation.data;
            selectedItem.signatureType = 'Image';
            formFieldsData[parseInt(index.toString(), 10)].FormField.signatureType = 'Image';
            formFieldsData[parseInt(index.toString(), 10)].FormField.value = annotation.data;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.value = annotation.data;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.signatureType = 'Image';
        }
        else {
            formFieldsData[parseInt(index.toString(), 10)].FormField.signatureType = 'Path';
            selectedItem.signatureType = 'Path';
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.signatureType = 'Path';
            var collectionData = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .processPathData */ .lW)(annotation.data);
            var csData = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .splitArrayCollection */ .yo)(collectionData);
            selectedItem.value = JSON.stringify(csData);
            formFieldsData[parseInt(index.toString(), 10)].FormField.value = JSON.stringify(csData);
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.value = JSON.stringify(csData);
        }
        selectedItem.signatureBound = annotation.signatureBound;
        if (oldValue === 'hidden') {
            this.pdfViewer.add(annotation);
            selectedItem.wrapper.children.push(annotation.wrapper);
            var canvass = this.pdfViewerBase.getAnnotationCanvas('_annotationCanvas_', selectedItem.pageIndex);
            this.pdfViewer.renderDrawing(canvass, selectedItem.pageIndex);
        }
        this.pdfViewer.renderDrawing();
    };
    FormDesigner.prototype.updateTooltipPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isToolTipChanged = false;
        var oldValue;
        var newValue;
        if (this.formFieldTooltip && (selectedItem.tooltip !== this.formFieldTooltip.value)) {
            isToolTipChanged = true;
            oldValue = selectedItem.tooltip;
            newValue = this.formFieldTooltip.value;
        }
        if (this.pdfViewer.enableHtmlSanitizer && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldTooltip) && this.formFieldTooltip.value) {
            this.formFieldTooltip.value = _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(this.formFieldTooltip.value);
        }
        if (isUndoRedo) {
            this.formFieldTooltip = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI();
            this.formFieldTooltip.value = selectedItem.tooltip;
        }
        else {
            selectedItem.tooltip = this.formFieldTooltip ? this.formFieldTooltip.value : selectedItem.tooltip;
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.tooltip = selectedItem.tooltip;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.tooltip = selectedItem.tooltip;
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].tooltip = this.formFieldTooltip.value;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldTooltip.value) && this.formFieldTooltip.value !== '') {
            this.setToolTip(this.formFieldTooltip.value, selectedItem.formFieldAnnotationType === 'RadioButton' ? element.parentElement : element);
        }
        if (isToolTipChanged) {
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, false, false, false, false, false, false, false, false, isToolTipChanged, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateNamePropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData, previousOptions) {
        var designerName = document.getElementById(selectedItem.id + '_designer_name');
        var zoomValue = this.pdfViewerBase.getZoomFactor();
        if (this.pdfViewer.enableHtmlSanitizer && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldName) && this.formFieldName.value) {
            this.formFieldName.value = _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(this.formFieldName.value);
        }
        designerName.style.fontSize = this.defaultFontSize + 'px';
        if (isUndoRedo) {
            designerName.innerHTML = selectedItem.name;
        }
        else {
            selectedItem.name = this.formFieldName ? this.formFieldName.value : selectedItem.name;
            designerName.innerHTML = selectedItem.name;
        }
        var oldFieldName;
        if (index > -1) {
            var oldValue = void 0;
            var newValue = void 0;
            var optionsLength = selectedItem.options.length;
            oldValue = optionsLength > 1 ? selectedItem.options.slice(0, optionsLength - 1) : '';
            newValue = selectedItem.options[optionsLength - 1];
            if ((formFieldsData[parseInt(index.toString(), 10)].FormField.formFieldAnnotationType === 'DropdownList' || formFieldsData[parseInt(index.toString(), 10)].FormField.formFieldAnnotationType === 'ListBox') && (formFieldsData[parseInt(index.toString(), 10)].FormField.name === selectedItem.name) && formFieldsData[parseInt(index.toString(), 10)].FormField.option.length > 0) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue, true, formFieldsData[parseInt(index.toString(), 10)].FormField.name);
            }
            if (this.formFieldName && (selectedItem.name !== formFieldsData[parseInt(index.toString(), 10)].FormField.name)) {
                oldValue = formFieldsData[parseInt(index.toString(), 10)].FormField.name;
                newValue = selectedItem.name;
            }
            if (formFieldsData[parseInt(index.toString(), 10)].FormField.name !== selectedItem.name) {
                this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, oldValue, newValue, true, formFieldsData[parseInt(index.toString(), 10)].FormField.name);
            }
            formFieldsData[parseInt(index.toString(), 10)].FormField.name = selectedItem.name;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.name = selectedItem.name;
        }
        element.name = selectedItem.name;
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].name = selectedItem.name;
        if (selectedItem.formFieldAnnotationType === 'DropdownList') {
            for (var i = 0; i < this.pdfViewer.formFieldCollection.length; i++) {
                var formField = this.pdfViewer.formFieldCollection[parseInt(i.toString(), 10)];
                if ((formField.formFieldAnnotationType === 'DropdownList') && formField.name === selectedItem.name && formField.id !== selectedItem.id) {
                    selectedItem.options = formField.options;
                    this.updateDropDownListDataSource(selectedItem, element);
                    break;
                }
            }
        }
        if (selectedItem.formFieldAnnotationType === 'ListBox') {
            if (oldFieldName !== selectedItem.name) {
                var currentOptions = selectedItem.options || [];
                var isOptionEdited = JSON.stringify(currentOptions) !== JSON.stringify(previousOptions || []);
                if (isOptionEdited) {
                    return;
                }
                var sourceField = formFieldsData.find(function (fieldData, i) {
                    return fieldData &&
                        fieldData.FormField &&
                        fieldData.FormField.formFieldAnnotationType === 'ListBox' &&
                        fieldData.FormField.name === selectedItem.name &&
                        fieldData.FormField.id !== selectedItem.id &&
                        fieldData.FormField.option &&
                        fieldData.FormField.option.length > 0 &&
                        i !== index;
                });
                if (sourceField) {
                    selectedItem.options = JSON.parse(JSON.stringify(sourceField.FormField.option));
                    if (index > -1) {
                        formFieldsData[index].FormField.option = selectedItem.options;
                        this.pdfViewerBase.formFieldCollection[index].FormField.option = selectedItem.options;
                    }
                    var selectedElement = document.getElementById(selectedItem.id + '_content_html_element');
                    if (selectedElement &&
                        selectedElement.firstElementChild &&
                        selectedElement.firstElementChild.firstElementChild) {
                        this.updateDropDownListDataSource(selectedItem, selectedElement.firstElementChild.firstElementChild);
                    }
                    this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].options = selectedItem.options;
                    return;
                }
            }
            if (!selectedItem.options || selectedItem.options.length === 0) {
                var sameSource = formFieldsData.find(function (fieldData) {
                    return fieldData &&
                        fieldData.FormField &&
                        fieldData.FormField.formFieldAnnotationType === 'ListBox' &&
                        fieldData.FormField.name === selectedItem.name &&
                        fieldData.FormField.id !== selectedItem.id &&
                        fieldData.FormField.option &&
                        fieldData.FormField.option.length > 0;
                });
                if (sameSource) {
                    selectedItem.options = JSON.parse(JSON.stringify(sameSource.FormField.option));
                    if (index > -1) {
                        formFieldsData[index].FormField.option = selectedItem.options;
                        this.pdfViewerBase.formFieldCollection[index].FormField.option = selectedItem.options;
                    }
                    var selectedElement = document.getElementById(selectedItem.id + '_content_html_element');
                    if (selectedElement &&
                        selectedElement.firstElementChild &&
                        selectedElement.firstElementChild.firstElementChild) {
                        this.updateDropDownListDataSource(selectedItem, selectedElement.firstElementChild.firstElementChild);
                    }
                    this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].options = selectedItem.options;
                }
            }
        }
    };
    // Implemented this method to set the "ReadOnly" in the grouping elements. Task: 855079.
    FormDesigner.prototype.setReadOnlyProperty = function (selectedItem, element) {
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].isReadonly = selectedItem.isReadonly;
        this.setReadOnlyToElement(selectedItem, element, selectedItem.isReadonly);
        this.setReadOnlyToFormField(selectedItem, selectedItem.isReadonly);
    };
    FormDesigner.prototype.updateIsReadOnlyPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isReadOnlyChanged = false;
        var oldValue;
        var newValue;
        if (this.formFieldReadOnly && (selectedItem.isReadonly !== this.formFieldReadOnly.checked)) {
            isReadOnlyChanged = true;
            oldValue = selectedItem.isReadonly;
            newValue = this.formFieldReadOnly.checked;
        }
        if (isUndoRedo) {
            this.formFieldReadOnly = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV();
            this.formFieldReadOnly.checked = selectedItem.isReadonly;
        }
        else {
            selectedItem.isReadonly = this.formFieldReadOnly.checked;
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.isReadonly = selectedItem.isReadonly;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.isReadonly = selectedItem.
                isReadonly;
            if (this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem) {
                for (var i = 0; i < this.pdfViewerBase.
                    formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem.length; i++) {
                    this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].isReadonly = selectedItem.isReadonly;
                    this.pdfViewer.nameTable[this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].id.split('_')[0]].isReadonly = selectedItem.isReadonly;
                    var currentElement = document.getElementById(this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].id.split('_')[0]);
                    var currentItem = this.pdfViewerBase.
                        formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)];
                    this.setReadOnlyProperty(currentItem, currentElement);
                    if (isReadOnlyChanged) {
                        this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].backgroundColor =
                            typeof (currentItem.backgroundColor) === 'string' ? this.getRgbCode(currentItem.backgroundColor) : currentItem.backgroundColor;
                    }
                }
                this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            }
        }
        if (isReadOnlyChanged) {
            this.setReadOnlyProperty(selectedItem, element);
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, false, false, false, isReadOnlyChanged, false, false, false, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateIsRequiredPropertyChange = function (selectedItem, element, isUndoRedo, index, formFieldsData) {
        var isRequiredChanged = false;
        var oldValue;
        var newValue;
        if (this.formFieldRequired && (selectedItem.isRequired !== this.formFieldRequired.checked)) {
            isRequiredChanged = true;
            oldValue = selectedItem.isRequired;
            newValue = this.formFieldRequired.checked;
        }
        if (isUndoRedo) {
            this.formFieldRequired = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV();
            this.formFieldRequired.checked = selectedItem.isRequired;
        }
        else {
            selectedItem.isRequired = this.formFieldRequired ? this.formFieldRequired.checked : selectedItem.isRequired;
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.isRequired = selectedItem.isRequired;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.isRequired = selectedItem.isRequired;
            if (this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem) {
                for (var i = 0; i < this.pdfViewerBase.
                    formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem.length; i++) {
                    this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].isRequired = selectedItem.isRequired;
                    this.pdfViewer.nameTable[this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.radiobuttonItem[parseInt(i.toString(), 10)].id.split('_')[0]].isRequired = selectedItem.isRequired;
                }
                this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            }
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].isRequired = selectedItem.isRequired;
        this.setRequiredToElement(selectedItem, element, selectedItem.isRequired);
        this.setRequiredToFormField(selectedItem, selectedItem.isRequired);
        if (isRequiredChanged) {
            this.pdfViewerBase.setItemInSessionStorage(this.pdfViewerBase.formFieldCollection, '_formDesigner');
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, false, false, false, false, false, false, isRequiredChanged, false, false, false, oldValue, newValue);
        }
    };
    FormDesigner.prototype.updateIsPrintPropertyChange = function (selectedItem, isUndoRedo, index, formFieldsData) {
        var isPrintChanged = false;
        var oldValue;
        var newValue;
        if (this.formFieldPrinting && (selectedItem.isPrint !== this.formFieldPrinting.checked)) {
            isPrintChanged = true;
            oldValue = selectedItem.isPrint;
            newValue = this.formFieldPrinting.checked;
        }
        if (isUndoRedo) {
            this.formFieldPrinting = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV();
            this.formFieldPrinting.checked = selectedItem.isPrint;
        }
        else {
            selectedItem.isPrint = this.formFieldPrinting.checked;
        }
        if (index > -1) {
            formFieldsData[parseInt(index.toString(), 10)].FormField.isPrint = selectedItem.isPrint;
            this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.isPrint = selectedItem.isPrint;
        }
        this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].isPrint = selectedItem.isPrint;
        if (isPrintChanged) {
            this.updateFormFieldPropertiesChanges('formFieldPropertiesChange', selectedItem, false, false, false, false, false, false, false, false, false, false, false, false, false, isPrintChanged, false, false, oldValue, newValue);
        }
    };
    /**
     * @param {number} id - It describes about the id
     * @private
     * @returns {number} - number
     */
    FormDesigner.prototype.getFormFiledIndex = function (id) {
        if (this.pdfViewerBase.formFieldCollection == null || this.pdfViewerBase.formFieldCollection.length === 0) {
            return -1;
        }
        var index = this.pdfViewerBase.formFieldCollection.findIndex(function (el) { return el.Key.split('_')[0] === id; });
        if (index > -1) {
            return index;
        }
        else {
            for (var i = 0; i < this.pdfViewerBase.formFieldCollection.length; i++) {
                if (this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.formFieldAnnotationType === 'RadioButton' && this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.radiobuttonItem) {
                    for (var k = 0; k < this.pdfViewerBase.
                        formFieldCollection[parseInt(i.toString(), 10)].FormField.radiobuttonItem.length; k++) {
                        if (this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)].FormField.
                            radiobuttonItem[parseInt(k.toString(), 10)].id.split('_')[0] === id) {
                            return i;
                        }
                    }
                }
            }
        }
        return -1;
    };
    FormDesigner.prototype.updateFontStyle = function (inputElement, selectedItem, isUndoRedo, index, formFieldsData) {
        var isFontStyleChanged = false;
        var oldValue = '';
        var newValue = '';
        if (this.formFieldBold) {
            if (selectedItem.fontStyle !== 'Bold') {
                isFontStyleChanged = true;
                oldValue += selectedItem.font.isBold ? 'Bold' + ', ' : '';
            }
            if (isUndoRedo) {
                if (selectedItem.font.isBold) {
                    this.setFontStyleValues(selectedItem, 'Bold', this.formFieldBold, inputElement, true, 'bold', index, formFieldsData);
                }
                else {
                    this.setFontStyleValues(selectedItem, 'None', this.formFieldBold, inputElement, false, '', index, formFieldsData);
                }
            }
            else if (this.formFieldBold === 'bold') {
                this.setFontStyleValues(selectedItem, 'Bold', this.formFieldBold, inputElement, true, 'bold', index, formFieldsData);
            }
            else {
                this.setFontStyleValues(selectedItem, 'None', 'bold', inputElement, false, '', index, formFieldsData);
            }
        }
        else if (selectedItem.font.isBold) {
            this.setFontStyleValues(selectedItem, 'None', 'bold', inputElement, false, '', index, formFieldsData);
        }
        newValue += selectedItem.font.isBold ? 'Bold' + ', ' : '';
        if (this.formFieldItalic) {
            if (selectedItem.fontStyle !== 'Italic') {
                isFontStyleChanged = true;
                oldValue += selectedItem.font.isItalic ? 'Italic' + ', ' : '';
            }
            if (isUndoRedo) {
                if (selectedItem.font.isItalic) {
                    this.setFontStyleValues(selectedItem, 'Italic', this.formFieldItalic, inputElement, true, 'italic', index, formFieldsData);
                }
                else {
                    this.setFontStyleValues(selectedItem, 'None', this.formFieldItalic, inputElement, false, '', index, formFieldsData);
                }
            }
            else if (this.formFieldItalic === 'italic') {
                this.setFontStyleValues(selectedItem, 'Italic', this.formFieldItalic, inputElement, true, 'italic', index, formFieldsData);
            }
            else {
                this.setFontStyleValues(selectedItem, 'None', 'italic', inputElement, false, '', index, formFieldsData);
            }
        }
        else if (selectedItem.font.isItalic) {
            this.setFontStyleValues(selectedItem, 'None', 'italic', inputElement, false, '', index, formFieldsData);
        }
        newValue += selectedItem.font.isItalic ? 'Italic' + ', ' : '';
        if (this.formFieldUnderline) {
            if (selectedItem.fontStyle !== 'Underline') {
                isFontStyleChanged = true;
                oldValue += selectedItem.font.isUnderline ? 'Underline' + ', ' : '';
            }
            if (isUndoRedo) {
                if (selectedItem.font.isUnderline) {
                    this.setFontStyleValues(selectedItem, 'Underline', this.formFieldUnderline, inputElement, true, 'underline', index, formFieldsData);
                }
                else {
                    this.setFontStyleValues(selectedItem, 'None', this.formFieldUnderline, inputElement, false, '', index, formFieldsData);
                }
            }
            else if (this.formFieldUnderline === 'underline') {
                this.setFontStyleValues(selectedItem, 'Underline', this.formFieldUnderline, inputElement, true, 'underline', index, formFieldsData);
            }
            else {
                this.setFontStyleValues(selectedItem, 'None', 'underline', inputElement, false, '', index, formFieldsData);
            }
        }
        else if (selectedItem.font.isUnderline) {
            this.setFontStyleValues(selectedItem, 'None', 'underline', inputElement, false, '', index, formFieldsData);
        }
        newValue += selectedItem.font.isUnderline ? 'Underline' + ', ' : '';
        if (this.formFieldStrikeOut) {
            if (selectedItem.fontStyle !== 'Strikethrough') {
                isFontStyleChanged = true;
                oldValue += selectedItem.font.isStrikeout ? 'Strikethrough' + ', ' : '';
            }
            if (isUndoRedo) {
                if (selectedItem.font.isStrikeout) {
                    this.setFontStyleValues(selectedItem, 'Strikethrough', this.formFieldStrikeOut, inputElement, true, 'line-through', index, formFieldsData);
                }
                else {
                    this.setFontStyleValues(selectedItem, 'None', this.formFieldStrikeOut, inputElement, false, '', index, formFieldsData);
                }
            }
            else if (this.formFieldStrikeOut === 'line-through') {
                this.setFontStyleValues(selectedItem, 'Strikethrough', this.formFieldStrikeOut, inputElement, true, 'line-through', index, formFieldsData);
            }
            else {
                this.setFontStyleValues(selectedItem, 'None', 'line-through', inputElement, false, '', index, formFieldsData);
            }
        }
        else if (selectedItem.font.isStrikeout) {
            this.setFontStyleValues(selectedItem, 'None', 'line-through', inputElement, false, '', index, formFieldsData);
        }
        newValue += selectedItem.font.isStrikeout ? 'Strikethrough' + ', ' : '';
        if (oldValue === newValue) {
            isFontStyleChanged = false;
        }
        return [isFontStyleChanged, oldValue, newValue];
    };
    FormDesigner.prototype.setFontStyleValues = function (selectedItem, selectedItemFontStyle, fontStyleType, inputElement, isFontStyleEnabled, fontStyleValue, index, formFieldsData) {
        if (fontStyleType === 'bold') {
            selectedItem.fontStyle = selectedItemFontStyle;
            selectedItem.font.isBold = isFontStyleEnabled;
            inputElement.style.fontWeight = fontStyleValue;
            this.setDropdownFontStyleValue(inputElement, fontStyleType, fontStyleValue);
            if (index > -1) {
                formFieldsData[parseInt(index.toString(), 10)].FormField.font.isBold = isFontStyleEnabled;
                this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.font.isBold = isFontStyleEnabled;
            }
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].font.isBold = isFontStyleEnabled;
        }
        else if (fontStyleType === 'italic') {
            inputElement.style.fontStyle = fontStyleValue;
            this.setDropdownFontStyleValue(inputElement, fontStyleType, fontStyleValue);
            selectedItem.fontStyle = selectedItemFontStyle;
            selectedItem.font.isItalic = isFontStyleEnabled;
            if (index > -1) {
                formFieldsData[parseInt(index.toString(), 10)].FormField.font.isItalic = isFontStyleEnabled;
                this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.font.isItalic = isFontStyleEnabled;
            }
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].font.isItalic = isFontStyleEnabled;
        }
        else if (fontStyleType === 'underline') {
            this.setDropdownFontStyleValue(inputElement, fontStyleType, fontStyleValue);
            inputElement.style.textDecoration = fontStyleValue;
            selectedItem.fontStyle = selectedItemFontStyle;
            selectedItem.font.isUnderline = isFontStyleEnabled;
            if (index > -1) {
                formFieldsData[parseInt(index.toString(), 10)].FormField.font.isUnderline = isFontStyleEnabled;
                this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.font.isUnderline = isFontStyleEnabled;
            }
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].font.isUnderline = isFontStyleEnabled;
        }
        else if (fontStyleType === 'line-through') {
            this.setDropdownFontStyleValue(inputElement, fontStyleType, fontStyleValue);
            if (!(this.formFieldUnderline === 'underline') || (this.formFieldUnderline === 'underline' && isFontStyleEnabled)) {
                inputElement.style.textDecoration = fontStyleValue;
            }
            selectedItem.fontStyle = selectedItemFontStyle;
            selectedItem.font.isStrikeout = isFontStyleEnabled;
            if (index > -1) {
                formFieldsData[parseInt(index.toString(), 10)].FormField.font.isStrikeout = isFontStyleEnabled;
                this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)].FormField.font.isStrikeout = isFontStyleEnabled;
            }
            this.pdfViewer.nameTable[selectedItem.id.split('_')[0]].font.isStrikeout = isFontStyleEnabled;
        }
    };
    FormDesigner.prototype.setDropdownFontStyleValue = function (dropdownElement, fontStyleType, value) {
        var dropdownElements = Array.from(dropdownElement.children);
        if (dropdownElements.length > 0) {
            for (var i = 0; i < dropdownElements.length; i++) {
                if (fontStyleType === 'bold') {
                    dropdownElements[parseInt(i.toString(), 10)].style.fontWeight = value;
                }
                else if (fontStyleType === 'italic') {
                    dropdownElements[parseInt(i.toString(), 10)].style.fontStyle = value;
                }
                else if (fontStyleType === 'underline') {
                    dropdownElements[parseInt(i.toString(), 10)].style.textDecoration = value;
                }
                else if (fontStyleType === 'line-through') {
                    dropdownElements[parseInt(i.toString(), 10)].style.textDecoration = value;
                }
                else if (fontStyleType === 'none') {
                    dropdownElements[parseInt(i.toString(), 10)].style.fontWeight = value;
                }
            }
        }
    };
    /**
     * @param {string} name - It describes about the name
     * @param {PdfFormFieldBaseModel} selectedItem - It describes about the selected item
     * @param {boolean} isValueChanged - It describes about the isValueChanged
     * @param {boolean} isFontFamilyChanged - It describes about the isFontFamilyChanged
     * @param {boolean} isFontSizeChanged - It describes about the isFontSizeChanged
     * @param {boolean} isFontStyleChanged - It describes about the isFontStyleChanged
     * @param {boolean} isColorChanged - It describes about the isColorChanged
     * @param {boolean} isBackgroundColorChanged - It describes about the isBackgroundColorChanged
     * @param {boolean} isBorderColorChanged - It describes about the isBorderColorChanged
     * @param {boolean} isBorderWidthChanged - It describes about the isBorderWidthChanged
     * @param {boolean} isAlignmentChanged - It describes about the isAlignmentChanged
     * @param {boolean} isReadOnlyChanged - It describes about the isReadOnlyChanged
     * @param {boolean} isVisibilityChanged - It describes about the isVisibilityChanged
     * @param {boolean} isMaxLengthChanged - It describes about the isMaxLengthChanged
     * @param {boolean} isRequiredChanged - It describes about the isRequiredChanged
     * @param {boolean} isPrintChanged - It describes about the isPrintChanged
     * @param {boolean} isToolTipChanged - It describes about the isToolTipChanged
     * @param {boolean} isCustomDataChanged - It describes about the isCustomDataChanged
     * @param {string | number | boolean | string[] | number[] | object} oldValue - It describes about the old value
     * @param {string | number | boolean | string[] | number[] | object} newValue - It describes about the new value
     * @param {boolean} isNamechanged - It describes about the isNameChanged
     * @param {string} previousName - It describes about the previous name
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateFormFieldPropertiesChanges = function (name, selectedItem, isValueChanged, isFontFamilyChanged, isFontSizeChanged, isFontStyleChanged, isColorChanged, isBackgroundColorChanged, isBorderColorChanged, isBorderWidthChanged, isAlignmentChanged, isReadOnlyChanged, isVisibilityChanged, isMaxLengthChanged, isRequiredChanged, isPrintChanged, isToolTipChanged, isCustomDataChanged, oldValue, newValue, isNamechanged, previousName) {
        if (isValueChanged && selectedItem && selectedItem.name) {
            this.refreshBarcodeGlyphsForLinkedField(selectedItem.name);
        }
        var field = {
            name: selectedItem.name, id: selectedItem.id, value: selectedItem.value,
            fontFamily: selectedItem.fontFamily, fontSize: selectedItem.fontSize,
            fontStyle: selectedItem.fontStyle,
            color: selectedItem.color, backgroundColor: selectedItem.backgroundColor,
            alignment: selectedItem.alignment, isReadonly: selectedItem.isReadonly,
            visibility: selectedItem.visibility,
            maxLength: selectedItem.maxLength, isRequired: selectedItem.isRequired,
            isPrint: selectedItem.isPrint, rotation: selectedItem.rotateAngle,
            tooltip: selectedItem.tooltip, options: selectedItem.options,
            isChecked: selectedItem.isChecked, isSelected: selectedItem.isSelected,
            previousName: previousName, currentName: selectedItem.name, customData: selectedItem.customData
        };
        this.pdfViewer.fireFormFieldPropertiesChangeEvent('formFieldPropertiesChange', field, selectedItem.pageIndex, isValueChanged, isFontFamilyChanged, isFontSizeChanged, isFontStyleChanged, isColorChanged, isBackgroundColorChanged, isBorderColorChanged, isBorderWidthChanged, isAlignmentChanged, isReadOnlyChanged, isVisibilityChanged, isMaxLengthChanged, isRequiredChanged, isPrintChanged, isToolTipChanged, isCustomDataChanged, oldValue, newValue, isNamechanged);
        if (this.pdfViewer.formFieldsModule && !this.pdfViewer.formFieldsModule.isCollaborativeImport) {
            var fields = {
                name: selectedItem.name, id: selectedItem.id, value: selectedItem.value,
                fontFamily: selectedItem.fontFamily, fontSize: selectedItem.fontSize,
                fontStyle: selectedItem.fontStyle, borderColor: selectedItem.borderColor,
                color: selectedItem.color, backgroundColor: selectedItem.backgroundColor,
                alignment: selectedItem.alignment,
                isReadOnly: selectedItem.isReadonly,
                maxLength: selectedItem.maxLength, isRequired: selectedItem.isRequired,
                isPrint: selectedItem.isPrint, bounds: selectedItem.bounds,
                tooltip: selectedItem.tooltip, options: selectedItem.options,
                isChecked: selectedItem.isChecked, customData: selectedItem.customData,
                type: selectedItem.formFieldAnnotationType, insertSpaces: selectedItem.insertSpaces,
                isMultiline: selectedItem.isMultiline, isSelected: selectedItem.isSelected,
                isTransparent: selectedItem.isTransparent, pageIndex: selectedItem.pageIndex,
                pageNumber: selectedItem.pageNumber, rotateAngle: selectedItem.rotateAngle,
                selectedIndex: selectedItem.selectedIndex,
                signatureIndicatorSettings: selectedItem.signatureIndicatorSettings,
                signatureType: selectedItem.signatureType ? [selectedItem.signatureType] : [],
                thickness: selectedItem.thickness,
                visibility: selectedItem.visibility
            };
            fields.lineBound = selectedItem.lineBound;
            fields.signatureBound = selectedItem.signatureBound;
            fields.font = selectedItem.font;
            if (fields.type === 'RadioButton') {
                fields = this.updateRadioButtonItem(fields);
            }
            this.pdfViewer.fireFormFieldChangedEvent(_base_types__WEBPACK_IMPORTED_MODULE_8__/* .EditAction */ .ZH.Modify, fields);
        }
    };
    FormDesigner.prototype.onCancelClicked = function () {
        this.propertiesDialog.hide();
    };
    FormDesigner.prototype.select = function (e) {
        if (e.isSwiped) {
            e.cancel = true; // Prevent swiping between tab items
        }
    };
    FormDesigner.prototype.createAppearanceTab = function () {
        var elementID = this.pdfViewer.element.id;
        var appearanceDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: elementID + '_properties_appearance' });
        if (this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'BarcodeField' || (this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType !== 'DropdownList' && this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType !== 'ListBox')) {
            appearanceDiv.style.height = '260px';
        }
        else {
            appearanceDiv.style.height = '336px';
        }
        var propertySpliter = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div');
        propertySpliter.className = 'e-pv-properties-header-spliter';
        appearanceDiv.appendChild(propertySpliter);
        var tabContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-tab-style-prop' });
        appearanceDiv.appendChild(tabContainer);
        // <div style="/* border-color: red; *//* border-width: 2px; *//* background: red; *//* height: 1px; */width: 100%;position: absolute;padding-top: 35px;/* border-bottom-color: black; *//* border-bottom-width: 2px; *//* border: solid; */border-bottom-style: solid;border-bottom-width: 1px;left: 0;border-bottom-color: #E0E0E0;"></div>
        if (this.pdfViewer.selectedItems && (this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'ListBox' || this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'DropdownList')) {
            this.tabControl = new _syncfusion_ej2_navigations__WEBPACK_IMPORTED_MODULE_3__/* .Tab */ .oz({
                items: [
                    {
                        header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('General') + '</div>' }, content: this.createGeneralProperties()
                    },
                    {
                        header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('Appearance') + '</div>' }, content: this.createAppearanceProperties()
                    },
                    {
                        header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('Options') + '</div>' }, content: this.createOptionProperties()
                    }
                ],
                selecting: this.select
            }, tabContainer);
        }
        else if (this.pdfViewer.selectedItems && (this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'SignatureField' || this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'InitialField')) {
            this.tabControl = new _syncfusion_ej2_navigations__WEBPACK_IMPORTED_MODULE_3__/* .Tab */ .oz({
                items: [
                    {
                        header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('General') + '</div>' }, content: this.createGeneralProperties()
                    }
                ],
                selecting: this.select
            }, tabContainer);
        }
        else if (this.pdfViewer.selectedItems && this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'Button') {
            // Product lock UI-ACTIONS: Button property panel = General | Appearance | Actions only.
            this.tabControl = new _syncfusion_ej2_navigations__WEBPACK_IMPORTED_MODULE_3__/* .Tab */ .oz({
                items: [
                    {
                        header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('General') + '</div>' }, content: this.createGeneralProperties()
                    },
                    {
                        header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('Appearance') + '</div>' }, content: this.createAppearanceProperties()
                    },
                    {
                        header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('Actions').toUpperCase() + '</div>' }, content: this.createButtonGoToProperties(this.pdfViewer.selectedItems.formFields[0])
                    }
                ],
                selecting: this.select
            }, tabContainer);
        }
        else if (this.pdfViewer.selectedItems && this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'BarcodeField') {
            this.tabControl = new _syncfusion_ej2_navigations__WEBPACK_IMPORTED_MODULE_3__/* .Tab */ .oz({
                items: [
                    {
                        header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('General') + '</div>' }, content: this.createGeneralProperties()
                    },
                    {
                        header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('Options') + '</div>' }, content: this.createBarcodeProperties()
                    },
                    {
                        header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('ValueTitle') + '</div>' }, content: this.createBarcodeOptionsProperties()
                    }
                ],
                selecting: this.select
            }, tabContainer);
        }
        else {
            var tabItems = [
                {
                    header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('General') + '</div>' }, content: this.createGeneralProperties()
                },
                {
                    header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('Appearance') + '</div>' }, content: this.createAppearanceProperties()
                }
            ];
            // Textbox (single-line, non-password, standalone): Format tab.
            if (this.pdfViewer.selectedItems && this.pdfViewer.selectedItems.formFields[0] &&
                this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'Textbox' &&
                !this.pdfViewer.selectedItems.formFields[0].isMultiline &&
                !this.pdfViewer.serviceUrl) {
                tabItems.push({
                    header: { 'text': '<div class="e-pv-form-field-property-header-general"> ' + this.pdfViewer.localeObj.getConstant('Format') + '</div>' },
                    content: this.createFormatProperties()
                });
            }
            this.tabControl = new _syncfusion_ej2_navigations__WEBPACK_IMPORTED_MODULE_3__/* .Tab */ .oz({
                items: tabItems,
                selecting: this.select
            }, tabContainer);
        }
        tabContainer.children[1].style.height = '100%';
        return appearanceDiv;
    };
    FormDesigner.prototype.createGeneralProperties = function () {
        var selectedItem = this.pdfViewer.selectedItems.formFields ?
            this.pdfViewer.selectedItems.formFields[0] : null;
        var visibilityItems = ['visible', 'hidden'];
        var elementID = this.pdfViewer.element.id;
        var generalPropertiesDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: elementID + '_general_prop_appearance' });
        var textStyleContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-text-edit-prop' });
        generalPropertiesDiv.appendChild(textStyleContainer);
        var formFieldNameMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-name-main-div' });
        var formFieldNameDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-name-edit-prop' });
        var formFieldNameContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-name-edit-input e-input' });
        formFieldNameDiv.appendChild(formFieldNameContainer);
        formFieldNameMainDiv.appendChild(formFieldNameDiv);
        this.formFieldName = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({ type: 'text', floatLabelType: 'Always', placeholder: this.pdfViewer.localeObj.getConstant('Name'), value: selectedItem.name, cssClass: 'e-pv-properties-formfield-name' }, formFieldNameContainer);
        textStyleContainer.appendChild(formFieldNameMainDiv);
        var formFieldTooltipMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-tooltip-main-div' });
        var formFieldTooltipDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-tooltip-edit-prop' });
        var formFieldTooltipContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-tooltip-prop-input e-input' });
        formFieldTooltipDiv.appendChild(formFieldTooltipContainer);
        formFieldTooltipMainDiv.appendChild(formFieldTooltipDiv);
        this.formFieldTooltip = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({ type: 'text', floatLabelType: 'Always', placeholder: this.pdfViewer.localeObj.getConstant('Tooltip'), value: selectedItem.tooltip, cssClass: 'e-pv-properties-formfield-tooltip' }, formFieldTooltipContainer);
        textStyleContainer.appendChild(formFieldTooltipMainDiv);
        var visibilityContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-visibility-style-prop' });
        generalPropertiesDiv.appendChild(visibilityContainer);
        var formFieldValueMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-value-main-div' });
        var formFieldValueDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-value-edit-prop' });
        var formFieldValueContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-value-input e-input' });
        formFieldValueDiv.appendChild(formFieldValueContainer);
        formFieldValueMainDiv.appendChild(formFieldValueDiv);
        if (this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'PasswordField') {
            this.formFieldValue = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({ type: 'password', floatLabelType: 'Always', placeholder: this.pdfViewer.localeObj.getConstant('Value'), value: selectedItem.value, cssClass: 'e-pv-properties-formfield-value' }, formFieldValueContainer);
        }
        else {
            this.formFieldValue = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({ type: 'text', floatLabelType: 'Always', placeholder: this.pdfViewer.localeObj.getConstant('Value'), value: selectedItem.value, cssClass: 'e-pv-properties-formfield-value' }, formFieldValueContainer);
        }
        if (this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType !== 'Textbox' &&
            this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType !== 'PasswordField' &&
            this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType !== 'RadioButton' &&
            this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType !== 'Checkbox' &&
            this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType !== 'Button' &&
            this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType !== 'BarcodeField') {
            this.formFieldValue.enabled = false;
            this.formFieldValue.value = '';
        }
        if (this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'BarcodeField') {
            this.formFieldValue.enabled = true;
        }
        visibilityContainer.appendChild(formFieldValueMainDiv);
        var formFieldVisibilityMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-visibility-main-div' });
        var formFieldVisibilityDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-visibility-edit-prop' });
        var formFieldVisibilityContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-formfield-visibility' });
        formFieldVisibilityDiv.appendChild(formFieldVisibilityContainer);
        formFieldVisibilityMainDiv.appendChild(formFieldVisibilityDiv);
        var selectedIndex = selectedItem.visibility === 'visible' ? 0 : 1;
        this.formFieldVisibility = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({ dataSource: visibilityItems, floatLabelType: 'Always', index: selectedIndex, value: selectedItem.visibility, placeholder: this.pdfViewer.localeObj.getConstant('Form Field Visibility'), cssClass: 'e-pv-properties-formfield-visibility' }, formFieldVisibilityContainer);
        visibilityContainer.appendChild(formFieldVisibilityMainDiv);
        // Barcode General tab keeps only Name and Tooltip; hide the Value / Visibility / checkbox rows for barcode only.
        if (selectedItem.formFieldAnnotationType === 'BarcodeField') {
            visibilityContainer.style.display = 'none';
        }
        var checkboxMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-checkbox-main-div-prop' });
        var readOnly = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-checkbox-readonly-input e-input' });
        checkboxMainDiv.appendChild(readOnly);
        this.formFieldReadOnly = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV({ label: this.pdfViewer.localeObj.getConstant('Read Only'), checked: selectedItem.isReadonly, cssClass: 'e-pv-properties-form-field-checkbox' }, readOnly);
        if (this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'Checkbox' || this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType === 'RadioButton') {
            var checkedState = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-checkbox-checked-input e-input' });
            checkboxMainDiv.appendChild(checkedState);
            this.formFieldChecked = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV({ label: this.pdfViewer.localeObj.getConstant('Checked'), cssClass: 'e-pv-properties-form-field-checkbox', checked: selectedItem.isChecked || selectedItem.isSelected, change: this.checkBoxChange.bind(this) }, checkedState);
        }
        var required = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-checkbox-required-input e-input' });
        checkboxMainDiv.appendChild(required);
        this.formFieldRequired = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV({ label: this.pdfViewer.localeObj.getConstant('Required'), checked: selectedItem.isRequired, cssClass: 'e-pv-properties-form-field-checkbox' }, required);
        var showPrinting = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-checkbox-printing-input e-input' });
        checkboxMainDiv.appendChild(showPrinting);
        this.formFieldPrinting = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV({ label: this.pdfViewer.localeObj.getConstant('Show Printing'), checked: selectedItem.isPrint, cssClass: 'e-pv-properties-form-field-checkbox' }, showPrinting);
        if (selectedItem.formFieldAnnotationType === 'Textbox') {
            var multilineTextbox = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-checkbox-multiline-input e-input' });
            checkboxMainDiv.appendChild(multilineTextbox);
            this.formFieldMultiline = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV({ label: this.pdfViewer.localeObj.getConstant('Multiline'), checked: selectedItem.isMultiline, cssClass: 'e-pv-properties-form-field-checkbox', change: this.multilineCheckboxChange.bind(this) }, multilineTextbox);
            // UI lock only for date fields — do not force-mutate model.
            if (selectedItem.isDateField) {
                this.formFieldMultiline.disabled = true;
            }
        }
        generalPropertiesDiv.appendChild(checkboxMainDiv);
        // Barcode General tab keeps only Name and Tooltip; hide the checkbox row for barcode only.
        if (selectedItem.formFieldAnnotationType === 'BarcodeField') {
            checkboxMainDiv.style.display = 'none';
        }
        return generalPropertiesDiv;
    };
    /**
     * Actions tab for Button: six AA slots, action-type dropdown, and a per-type editor host
     * (RSD §4.3 UI-ACTIONS, scalable to additional action types).
     *
     * @param {PdfFormFieldBaseModel} selectedItem - selected button field
     * @returns {HTMLElement} Actions tab root
     */
    FormDesigner.prototype.createButtonGoToProperties = function (selectedItem) {
        var _this = this;
        this.buttonActionPanelField = selectedItem;
        // I3: resolve initial slot.
        // Priority: lastButtonActionSlot if it still has an action configured; else
        // the most recently configured slot in selectedItem.actions; else 'mouseUp'.
        this.buttonActionSelectedSlot = this.resolveInitialButtonActionSlot(selectedItem);
        this.lastButtonActionSlot = this.buttonActionSelectedSlot;
        // Ensure GoTo property editors are shown (Action Type currently only supports GoTo).
        this.buttonActionSelectedType = 'GoTo';
        var goToContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-button-goto-prop' });
        var slotItems = [
            { text: this.pdfViewer.localeObj.getConstant('Mouse Up'), value: 'mouseUp' },
            { text: this.pdfViewer.localeObj.getConstant('Mouse Down'), value: 'mouseDown' },
            { text: this.pdfViewer.localeObj.getConstant('Mouse Enter'), value: 'mouseEnter' },
            { text: this.pdfViewer.localeObj.getConstant('Mouse Leave'), value: 'mouseLeave' },
            { text: this.pdfViewer.localeObj.getConstant('Got Focus'), value: 'gotFocus' },
            { text: this.pdfViewer.localeObj.getConstant('Lost Focus'), value: 'lostFocus' }
        ];
        // Figma: Actions + Action Type side-by-side. Layout via .e-pv-properties-button-* theme rules.
        var actionsRow = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-button-actions-row' });
        var slotDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-button-action-slot' });
        var slotInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-button-action-slot-input' });
        slotDiv.appendChild(slotInput);
        actionsRow.appendChild(slotDiv);
        this.buttonActionSlotDropDown = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: slotItems,
            fields: { text: 'text', value: 'value' },
            value: this.buttonActionSelectedSlot,
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Actions'),
            width: '100%',
            change: function (args) {
                _this.commitCurrentSlotGoToFromEditors();
                _this.buttonActionSelectedSlot = args && args.value ? String(args.value) : 'mouseUp';
                // I3: track the slot the user most recently selected.
                _this.lastButtonActionSlot = _this.buttonActionSelectedSlot;
                _this.loadButtonActionSlotIntoEditors(_this.buttonActionSelectedSlot);
            }
        }, slotInput);
        // Action Type dropdown — extensible. Future action types append to this dataSource
        // and add a matching branch in renderActionEditorsForType / load / commit.
        var actionTypeItems = [
            { text: this.pdfViewer.localeObj.getConstant('Go To Action'), value: 'GoTo' }
        ];
        var actionTypeDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-button-action-type' });
        var actionTypeInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-button-action-type-input' });
        actionTypeDiv.appendChild(actionTypeInput);
        actionsRow.appendChild(actionTypeDiv);
        goToContainer.appendChild(actionsRow);
        this.buttonActionTypeDropDown = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: actionTypeItems,
            fields: { text: 'text', value: 'value' },
            value: 'GoTo',
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Action Type'),
            width: '100%',
            change: function (args) {
                var nextType = args && args.value ? String(args.value) : 'None';
                // Leaving GoTo: commit current editors first so other slots are not lost.
                if (_this.buttonActionSelectedType === 'GoTo' && nextType !== 'GoTo') {
                    _this.commitCurrentSlotGoToFromEditors();
                }
                _this.buttonActionSelectedType = nextType;
                if (nextType === 'None') {
                    _this.clearSelectedButtonActionSlot();
                }
                _this.renderActionEditorsForType(_this.buttonActionSelectedType, _this.buttonActionEditorHost);
                if (nextType !== 'None') {
                    _this.loadButtonActionSlotIntoEditors(_this.buttonActionSelectedSlot);
                }
            }
        }, actionTypeInput);
        // Host for action-specific editors; populated by renderActionEditorsForType.
        this.buttonActionEditorHost = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-button-action-editor-host' });
        goToContainer.appendChild(this.buttonActionEditorHost);
        this.renderActionEditorsForType(this.buttonActionSelectedType, this.buttonActionEditorHost);
        this.loadButtonActionSlotIntoEditors(this.buttonActionSelectedSlot);
        return goToContainer;
    };
    /**
     * I5: apply a per-slot delta (old/new value map) captured by addAction.
     * The delta uses the same per-slot snapshot shape produced in
     * applyButtonActionSettingsToField: { [slot]: action | null }.
     *
     * @param {PdfFormFieldBaseModel} field - button field
     * @param {object} delta - per-slot snapshot { [slot]: action | null }
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.applyButtonActionSlotDelta = function (field, delta) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(field) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(delta)) {
            return;
        }
        var actions = (field.actions
            ? __assign({}, field.actions) : {});
        for (var slot in delta) {
            if (!Object.prototype.hasOwnProperty.call(delta, slot)) {
                continue;
            }
            // Only AA slots, defensive.
            if (slot !== 'mouseUp' && slot !== 'mouseDown' && slot !== 'mouseEnter' &&
                slot !== 'mouseLeave' && slot !== 'gotFocus' && slot !== 'lostFocus') {
                continue;
            }
            var actionSlot = slot;
            switch (actionSlot) {
                case 'mouseUp':
                    if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(delta.mouseUp)) {
                        delete actions.mouseUp;
                    }
                    else {
                        actions.mouseUp = delta.mouseUp;
                    }
                    break;
                case 'mouseDown':
                    if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(delta.mouseDown)) {
                        delete actions.mouseDown;
                    }
                    else {
                        actions.mouseDown = delta.mouseDown;
                    }
                    break;
                case 'mouseEnter':
                    if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(delta.mouseEnter)) {
                        delete actions.mouseEnter;
                    }
                    else {
                        actions.mouseEnter = delta.mouseEnter;
                    }
                    break;
                case 'mouseLeave':
                    if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(delta.mouseLeave)) {
                        delete actions.mouseLeave;
                    }
                    else {
                        actions.mouseLeave = delta.mouseLeave;
                    }
                    break;
                case 'gotFocus':
                    if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(delta.gotFocus)) {
                        delete actions.gotFocus;
                    }
                    else {
                        actions.gotFocus = delta.gotFocus;
                    }
                    break;
                case 'lostFocus':
                    if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(delta.lostFocus)) {
                        delete actions.lostFocus;
                    }
                    else {
                        actions.lostFocus = delta.lostFocus;
                    }
                    break;
            }
        }
        field.actions = actions;
        // Mirror to nameTable and formFieldCollections.
        var nameKey = field.id ? field.id.split('_')[0] : '';
        if (nameKey && this.pdfViewer.nameTable[nameKey]) {
            this.pdfViewer.nameTable[nameKey].actions = actions;
        }
        var collectionIndex = this.pdfViewer.formFieldCollections.findIndex(function (f) { return f.id === nameKey || f.id === field.id; });
        if (collectionIndex > -1) {
            this.pdfViewer.formFieldCollections[collectionIndex].actions = actions;
        }
    };
    /**
     * I3: resolve the slot to display when the Actions tab is opened.
     * Priority: lastButtonActionSlot if it still has an action; else the last slot present in
     * selectedItem.actions (insertion order); else 'mouseUp'.
     *
     * @param {PdfFormFieldBaseModel} selectedItem - selected button field
     * @returns {string} initial slot name
     */
    FormDesigner.prototype.resolveInitialButtonActionSlot = function (selectedItem) {
        var knownSlots = ['mouseUp', 'mouseDown', 'mouseEnter', 'mouseLeave', 'gotFocus', 'lostFocus'];
        if (selectedItem && selectedItem.actions) {
            var actionsMap = selectedItem.actions;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(actionsMap[this.lastButtonActionSlot])) {
                return this.lastButtonActionSlot;
            }
            for (var i = knownSlots.length - 1; i >= 0; i--) {
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(actionsMap[knownSlots[parseInt(i.toString(), 10)]])) {
                    return knownSlots[parseInt(i.toString(), 10)];
                }
            }
        }
        return this.lastButtonActionSlot || 'mouseUp';
    };
    /**
     * Render per-action-type editors into the host. Tier 1 reuse: a single registry per type
     * so adding a new action type requires only a new entry — no UI redesign.
     *
     * @param {string} type - Action kind (for example `'GoTo'`)
     * @param {HTMLElement} host - Container that hosts the editors
     * @returns {void}
     */
    FormDesigner.prototype.renderActionEditorsForType = function (type, host) {
        if (!host) {
            return;
        }
        while (host.firstChild) {
            host.removeChild(host.firstChild);
        }
        // Dispose previous GoTo editors before re-render.
        if (this.buttonDestinationPageItem) {
            this.buttonDestinationPageItem.destroy();
        }
        if (this.buttonDestinationXItem) {
            this.buttonDestinationXItem.destroy();
        }
        if (this.buttonDestinationYItem) {
            this.buttonDestinationYItem.destroy();
        }
        if (this.buttonZoomValueItem) {
            this.buttonZoomValueItem.destroy();
        }
        this.buttonDestinationPageItem = null;
        this.buttonDestinationXItem = null;
        this.buttonDestinationYItem = null;
        this.buttonZoomValueItem = null;
        if (type === 'GoTo') {
            // Actions tab GoTo editors: float labels match Actions / Action Type (floatLabelType Always).
            // Page (full width) → Position (X/Y) + Zoom side-by-side with shared vertical rhythm.
            var elementID = this.pdfViewer.element.id;
            var propertiesHeading = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
                className: 'e-pv-link-dialog-section-title e-pv-properties-button-goto-section-title'
            });
            propertiesHeading.textContent = this.pdfViewer.localeObj.getConstant('Properties');
            host.appendChild(propertiesHeading);
            var pageFieldDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
                className: 'e-pv-properties-button-goto-page-field'
            });
            var pageInputEl = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', {
                id: elementID + '_button_goto_page_input',
                className: 'e-pv-properties-button-goto-page-input'
            });
            pageFieldDiv.appendChild(pageInputEl);
            host.appendChild(pageFieldDiv);
            var pageCount = this.pdfViewer.pageCount > 0 ? this.pdfViewer.pageCount : 1;
            this.buttonDestinationPageItem = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .NumericTextBox */ .uI({
                value: 1,
                format: 'n0',
                min: 1,
                max: pageCount,
                step: 1,
                showSpinButton: true,
                floatLabelType: 'Always',
                placeholder: this.pdfViewer.localeObj.getConstant('Enter the Page number'),
                cssClass: 'e-pv-properties-button-goto-page-ntb',
                width: '100%'
            }, pageInputEl);
            var propertiesRow = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
                className: 'e-pv-properties-button-goto-properties-row'
            });
            var positionContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
                className: 'e-pv-properties-button-goto-position-container'
            });
            // Hierarchy: position-container > label + position-row (X/Y). Static label (not e-label-top)
            // so it does not absolute-overlap Zoom. Reuse e-pv-properties-formfield-label for the same
            // font-size / family / weight as other form-field property labels (and float labels theme).
            var positionLabel = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('label', {
                className: 'e-pv-properties-formfield-label e-pv-properties-button-goto-field-label'
            });
            positionLabel.textContent = this.pdfViewer.localeObj.getConstant('Position');
            positionContainer.appendChild(positionLabel);
            var positionRow = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
                className: 'e-pv-properties-button-goto-position-row'
            });
            var xGroup = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
                className: 'e-pv-properties-button-goto-field-group e-pv-properties-button-goto-x-group'
            });
            var xPrefix = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('span', {
                className: 'e-pv-properties-button-goto-axis-prefix'
            });
            xPrefix.textContent = 'X:';
            xGroup.appendChild(xPrefix);
            var xInputEl = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', {
                id: elementID + '_button_goto_x_input',
                className: 'e-pv-properties-button-goto-x-input'
            });
            xGroup.appendChild(xInputEl);
            this.buttonDestinationXItem = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({
                type: 'text',
                value: '0',
                cssClass: 'e-pv-properties-button-goto-xy-textbox',
                width: '100%'
            }, xInputEl);
            positionRow.appendChild(xGroup);
            var yGroup = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
                className: 'e-pv-properties-button-goto-field-group e-pv-properties-button-goto-y-group'
            });
            var yPrefix = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('span', {
                className: 'e-pv-properties-button-goto-axis-prefix'
            });
            yPrefix.textContent = 'Y:';
            yGroup.appendChild(yPrefix);
            var yInputEl = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', {
                id: elementID + '_button_goto_y_input',
                className: 'e-pv-properties-button-goto-y-input'
            });
            yGroup.appendChild(yInputEl);
            this.buttonDestinationYItem = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({
                type: 'text',
                value: '0',
                cssClass: 'e-pv-properties-button-goto-xy-textbox',
                width: '100%'
            }, yInputEl);
            positionRow.appendChild(yGroup);
            positionContainer.appendChild(positionRow);
            var zoomRow = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
                className: 'e-pv-properties-button-goto-zoom-row'
            });
            var zoomSelectEl = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', {
                id: elementID + '_button_goto_zoom_input',
                attrs: { type: 'text' }
            });
            zoomRow.appendChild(zoomSelectEl);
            // Zoom dropdown stores percent labels; model zoomValue is factor (percent/100).
            // floatLabelType Always matches Actions / Action Type label styling.
            this.buttonZoomValueItem = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
                dataSource: [
                    { text: '10%', value: 10 }, { text: '25%', value: 25 }, { text: '50%', value: 50 },
                    { text: '75%', value: 75 }, { text: '100%', value: 100 }, { text: '125%', value: 125 },
                    { text: '150%', value: 150 }, { text: '200%', value: 200 }, { text: '400%', value: 400 }
                ],
                fields: { text: 'text', value: 'value' },
                value: 100,
                floatLabelType: 'Always',
                placeholder: this.pdfViewer.localeObj.getConstant('Zoom'),
                cssClass: 'e-pv-properties-button-goto-zoom-ddl',
                popupHeight: '200px',
                width: '100%'
            }, zoomSelectEl);
            propertiesRow.appendChild(positionContainer);
            propertiesRow.appendChild(zoomRow);
            host.appendChild(propertiesRow);
        }
    };
    /**
     * Read GoTo triad for the given AA slot into property editors.
     * Empty/missing slot still shows GoTo editors with defaults (page 1, x/y 0, zoom 100%).
     *
     * @param {string} slot - AA slot key (mouseUp, mouseDown, ...)
     * @returns {void}
     */
    FormDesigner.prototype.loadButtonActionSlotIntoEditors = function (slot) {
        var field = this.buttonActionPanelField ||
            (this.pdfViewer.selectedItems.formFields ? this.pdfViewer.selectedItems.formFields[0] : null);
        var existingActions = field && field.actions ? field.actions : null;
        // Flat GoToAction on the slot; legacy nested goToAction still accepted on read.
        var slotAction = existingActions ?
            existingActions[slot] : null;
        // Action Type dropdown only lists GoTo; keep editors visible for empty slots too.
        var detectedType = 'GoTo';
        if (slotAction) {
            var kind = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(slotAction.action) ? slotAction.action :
                (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(slotAction.actionType) ? slotAction.actionType : 'GoTo');
            detectedType = kind === 'goto' ? 'GoTo' : (kind || 'GoTo');
            if (detectedType !== 'GoTo') {
                detectedType = 'GoTo';
            }
        }
        this.buttonActionSelectedType = detectedType;
        if (this.buttonActionTypeDropDown) {
            this.buttonActionTypeDropDown.value = detectedType;
            this.buttonActionTypeDropDown.dataBind();
            this.renderActionEditorsForType(this.buttonActionSelectedType, this.buttonActionEditorHost);
        }
        if (this.buttonActionSelectedType !== 'GoTo') {
            return;
        }
        var existingGoTo = slotAction
            ? (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(slotAction.goToAction) ? slotAction.goToAction : slotAction)
            : {};
        if (this.buttonDestinationPageItem) {
            // Prefer 1-based destinationPageNumber; legacy destinationPageIndex was 0-based.
            var pageNumber = 1;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(existingGoTo.destinationPageNumber) &&
                !isNaN(Number(existingGoTo.destinationPageNumber))) {
                pageNumber = Number(existingGoTo.destinationPageNumber);
            }
            var pageCount = this.pdfViewer.pageCount > 0 ? this.pdfViewer.pageCount : 1;
            if (pageNumber < 1) {
                pageNumber = 1;
            }
            else if (pageNumber > pageCount) {
                pageNumber = pageCount;
            }
            this.buttonDestinationPageItem.value = pageNumber;
            this.buttonDestinationPageItem.dataBind();
        }
        if (this.buttonDestinationXItem) {
            var xVal = existingGoTo.destinationLocation &&
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(existingGoTo.destinationLocation.x) ?
                Number(existingGoTo.destinationLocation.x) : 0;
            this.buttonDestinationXItem.value = String(!isNaN(xVal) ? xVal : 0);
            this.buttonDestinationXItem.dataBind();
        }
        if (this.buttonDestinationYItem) {
            var yVal = existingGoTo.destinationLocation &&
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(existingGoTo.destinationLocation.y) ?
                Number(existingGoTo.destinationLocation.y) : 0;
            this.buttonDestinationYItem.value = String(!isNaN(yVal) ? yVal : 0);
            this.buttonDestinationYItem.dataBind();
        }
        if (this.buttonZoomValueItem) {
            var zoomPercent = 100;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(existingGoTo.zoomValue) &&
                !isNaN(Number(existingGoTo.zoomValue))) {
                var z = Number(existingGoTo.zoomValue);
                // Model stores factor; dropdown uses percent.
                zoomPercent = z > 0 && z <= 10 ? Math.round(z * 100) : Math.round(z);
            }
            this.buttonZoomValueItem.value = zoomPercent;
            this.buttonZoomValueItem.dataBind();
        }
    };
    FormDesigner.prototype.commitCurrentSlotGoToFromEditors = function () {
        if (!this.buttonDestinationPageItem && !this.buttonDestinationXItem &&
            !this.buttonDestinationYItem && !this.buttonZoomValueItem) {
            return;
        }
        if (this.buttonActionSelectedType !== 'GoTo') {
            return;
        }
        var field = this.buttonActionPanelField ||
            (this.pdfViewer.selectedItems.formFields ? this.pdfViewer.selectedItems.formFields[0] : null);
        if (!field) {
            return;
        }
        var slot = this.buttonActionSelectedSlot || 'mouseUp';
        var pageCount = this.pdfViewer.pageCount > 0 ? this.pdfViewer.pageCount : 1;
        var pageNumber = this.buttonDestinationPageItem &&
            !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.buttonDestinationPageItem.value) ?
            Number(this.buttonDestinationPageItem.value) : 1;
        if (isNaN(pageNumber) || pageNumber < 1) {
            pageNumber = 1;
        }
        else if (pageNumber > pageCount) {
            pageNumber = pageCount;
        }
        // Round to whole page number for consistent 1-based navigation.
        pageNumber = Math.round(pageNumber);
        var x = this.buttonDestinationXItem && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.buttonDestinationXItem.value)
            ? Number(this.buttonDestinationXItem.value) : 0;
        var y = this.buttonDestinationYItem && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.buttonDestinationYItem.value)
            ? Number(this.buttonDestinationYItem.value) : 0;
        var zoomPercent = this.buttonZoomValueItem && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.buttonZoomValueItem.value)
            ? Number(this.buttonZoomValueItem.value) : 100;
        // Persist zoom as factor (dropdown percent / 100), same as link annotation apply path.
        var zoom = !isNaN(zoomPercent) && zoomPercent > 0 ? zoomPercent / 100 : 1;
        var actions = field.actions
            ? __assign({}, field.actions) : {};
        actions[slot] = {
            action: 'GoTo',
            destinationPageNumber: pageNumber,
            destinationLocation: {
                x: !isNaN(x) ? x : 0,
                y: !isNaN(y) ? y : 0
            },
            zoomValue: zoom
        };
        field.actions = actions;
        this.buttonActionPanelField = field;
    };
    /**
     * Clear GoTo action for the currently selected AA slot and reset editors.
     *
     * Note: removed from UI per product spec — slot actions are managed via the action-type
     * dropdown (choose `GoTo` to attach, switch to a different supported type or remove the
     * action via existing form-field delete workflows). Retained for backward callers only.
     *
     * @returns {void}
     */
    FormDesigner.prototype.clearSelectedButtonActionSlot = function () {
        var field = this.buttonActionPanelField ||
            (this.pdfViewer.selectedItems.formFields ? this.pdfViewer.selectedItems.formFields[0] : null);
        if (!field) {
            return;
        }
        var slot = this.buttonActionSelectedSlot || 'mouseUp';
        var actions = field.actions
            ? __assign({}, field.actions) : {};
        // I2: delete the slot key (not set null) so other slots stay independent. The
        // per-slot undo capture sees the slot as removed and restore writes it back.
        delete actions[slot];
        // If all six slots are gone, drop the actions object entirely.
        if (Object.keys(actions).length === 0) {
            field.actions = undefined;
        }
        else {
            field.actions = actions;
        }
        this.buttonActionPanelField = field;
        if (this.buttonDestinationPageItem) {
            this.buttonDestinationPageItem.value = 1;
            this.buttonDestinationPageItem.dataBind();
        }
        if (this.buttonDestinationXItem) {
            this.buttonDestinationXItem.value = '0';
            this.buttonDestinationXItem.dataBind();
        }
        if (this.buttonDestinationYItem) {
            this.buttonDestinationYItem.value = '0';
            this.buttonDestinationYItem.dataBind();
        }
        if (this.buttonZoomValueItem) {
            this.buttonZoomValueItem.value = 100;
            this.buttonZoomValueItem.dataBind();
        }
    };
    /**
     * Commit GoTo editors into the working field model and sync nameTable + collections.
     * I2: None clears only the selected slot. I3: lastButtonActionSlot. I5: undo only if slot changed.
     *
     * @param {PdfFormFieldBaseModel} selectedItem - selected button field
     * @returns {void}
     */
    FormDesigner.prototype.applyButtonActionSettingsToField = function (selectedItem) {
        if (!selectedItem || selectedItem.formFieldAnnotationType !== 'Button') {
            return;
        }
        // Prefer the panel working copy when present so editor commits stay consistent.
        if (this.buttonActionPanelField) {
            selectedItem = this.buttonActionPanelField;
        }
        var slot = this.buttonActionSelectedSlot || 'mouseUp';
        var beforeSlot = {};
        var beforeActions = selectedItem.actions;
        if (beforeActions && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(beforeActions[slot])) {
            beforeSlot[slot] =
                JSON.parse(JSON.stringify(beforeActions[slot]));
        }
        // I3: track the slot the most recent programmatic write touched so re-opening the
        // dialog lands on the same slot.
        this.lastButtonActionSlot = slot;
        // I2: None means delete this slot only; do not re-commit GoTo from editors.
        if (this.buttonActionSelectedType === 'None') {
            this.clearSelectedButtonActionSlot();
        }
        else {
            this.commitCurrentSlotGoToFromEditors();
        }
        // After commit/clear, selectedItem.actions may now hold the new slot state.
        // I5: per-slot undo capture only when the selected slot actually changed.
        var afterSlot = {};
        var afterActions = selectedItem.actions;
        if (afterActions && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(afterActions[slot])) {
            afterSlot[slot] = afterActions[slot];
        }
        var slotChanged = JSON.stringify(beforeSlot) !== JSON.stringify(afterSlot);
        try {
            if (this.pdfViewer.annotation && slotChanged) {
                var pageNumber = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(selectedItem.pageIndex)
                    ? Number(selectedItem.pageIndex) + 1
                    : (this.pdfViewerBase && this.pdfViewerBase.currentPageNumber
                        ? this.pdfViewerBase.currentPageNumber : 1);
                this.pdfViewer.annotation.addAction(pageNumber, null, selectedItem, 'FormDesigner Properties Change', 'buttonAction:' + slot, beforeSlot, afterSlot);
            }
        }
        catch (e) {
            // fail-silent: undo capture is best-effort
        }
        var actions = selectedItem.actions
            ? __assign({}, selectedItem.actions) : (this.buttonActionPanelField && this.buttonActionPanelField.actions
            ? __assign({}, this.buttonActionPanelField.actions) : {});
        selectedItem.actions = (actions && Object.keys(actions).length > 0) ? actions : undefined;
        // I6/I7: prefer full field id (and content id) over name prefix so duplicate FieldName widgets stay independent.
        var idCandidates = [];
        if (selectedItem.id) {
            idCandidates.push(selectedItem.id);
            idCandidates.push(selectedItem.id.split('_')[0]);
            if (selectedItem.id.indexOf('_content') === -1) {
                idCandidates.push(selectedItem.id + '_content');
            }
        }
        for (var n = 0; n < idCandidates.length; n++) {
            var nameKey = idCandidates[parseInt(n.toString(), 10)];
            if (nameKey && this.pdfViewer.nameTable[nameKey]) {
                this.pdfViewer.nameTable[nameKey].actions = selectedItem.actions;
            }
        }
        var collectionIndex = this.pdfViewer.formFieldCollections.findIndex(function (field) { return field.id === selectedItem.id ||
            (selectedItem.id && field.id === selectedItem.id.split('_')[0]); });
        if (collectionIndex > -1) {
            this.pdfViewer.formFieldCollections[collectionIndex].actions = selectedItem.actions;
        }
    };
    FormDesigner.prototype.checkBoxChange = function (args) {
        this.checkboxCheckedState = args.checked;
    };
    FormDesigner.prototype.multilineCheckboxChange = function (args) {
        this.multilineCheckboxCheckedState = true;
    };
    FormDesigner.prototype.setToolTip = function (tooltipContent, targetElement) {
        //initialize tooltip component
        var tooltip = new _syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_2__/* .Tooltip */ .m_({
            content: (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.initializeCSPTemplate)(function () { return tooltipContent; })
        });
        var isTextInput = targetElement && (targetElement.tagName === 'INPUT' || targetElement.tagName === 'TEXTAREA');
        targetElement = isTextInput && targetElement.parentElement ? targetElement.parentElement : targetElement;
        // render initialized tooltip
        tooltip.appendTo(targetElement);
        tooltip.beforeOpen = this.tooltipBeforeOpen.bind(this);
        this.formFieldTooltips.push(tooltip);
    };
    FormDesigner.prototype.tooltipBeforeOpen = function (args) {
        var currentFormField = this.pdfViewer.nameTable[args.target.id.split('_')[0] !== '' ? args.target.id.split('_')[0] : !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(args.target.firstElementChild) ? args.target.firstElementChild.id.split('_')[0] : ''];
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentFormField)) {
            args.element.children[0].innerHTML = currentFormField.tooltip;
            if (args.element.children[0].innerHTML !== '') {
                args.element.style.display = 'block';
            }
            else {
                args.element.style.display = 'none';
            }
        }
    };
    FormDesigner.prototype.createAppearanceProperties = function () {
        var selectedItem = this.pdfViewer.selectedItems.formFields ?
            this.pdfViewer.selectedItems.formFields[0] : null;
        var fontFamilyItems = ['Helvetica', 'Courier', 'Times New Roman', 'Symbol', 'ZapfDingbats'];
        var fontSizeItems = ['6px', '8px', '10px', '12px', '14px', '16px', '18px', '20px', '24px', '28px', '32px', '36px', '40px'];
        var selectedFontSize = selectedItem.fontSize + 'px';
        if (fontSizeItems.indexOf(selectedFontSize) === -1) {
            fontSizeItems.push(selectedFontSize);
            fontSizeItems.sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); });
        }
        var elementID = this.pdfViewer.element.id;
        var appearancePropertiesDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: elementID + '_formatting_text_prop_appearance' });
        var formatTextStyleContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-text-style-prop' });
        appearancePropertiesDiv.appendChild(formatTextStyleContainer);
        this.createLabelElement(this.pdfViewer.localeObj.getConstant('Formatting'), formatTextStyleContainer, true, 'e-pv-properties-formfield-label', elementID + '_properties_formfield_formatting');
        var fontItemsContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-font-items-container' });
        var fontFamilyDropdownContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-font-family-container' });
        var formatdropdownContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-font-family-prop' });
        fontFamilyDropdownContainer.appendChild(formatdropdownContainer);
        fontItemsContainer.appendChild(fontFamilyDropdownContainer);
        var textFont;
        if (this.pdfViewer.pdfRenderer) {
            textFont = this.pdfViewer.pdfRenderer.FallbackFontCollection;
        }
        var isDefaultFont = this.getFontFamily(selectedItem.fontFamily);
        if (!isDefaultFont && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFont) && Object.keys(textFont).length > 0) {
            fontFamilyItems.push(selectedItem.fontFamily);
        }
        var fontFamily;
        if (fontFamilyItems.indexOf(selectedItem.fontFamily) !== -1) {
            fontFamily = selectedItem.fontFamily;
        }
        this.formFieldFontFamily = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({ dataSource: fontFamilyItems, value: fontFamily || 'Helvetica', cssClass: 'e-pv-properties-formfield-fontfamily' }, formatdropdownContainer);
        this.setToolTip(this.pdfViewer.localeObj.getConstant('Font family'), fontFamilyDropdownContainer);
        var fontSizeContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-font-size-container' });
        var fontSizeDropdownContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-font-family-prop' });
        fontSizeContainer.appendChild(fontSizeDropdownContainer);
        fontItemsContainer.appendChild(fontSizeContainer);
        this.formFieldFontSize = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({ dataSource: fontSizeItems, value: selectedItem.fontSize + 'px', cssClass: 'e-pv-properties-formfield-fontsize' }, fontSizeDropdownContainer);
        this.setToolTip(this.pdfViewer.localeObj.getConstant('Font size'), fontSizeContainer);
        var fontStyleContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-font-style' });
        fontStyleContainer.onclick = this.fontStyleClicked.bind(this);
        fontStyleContainer.appendChild(this.addClassFontItem('_formField_bold', 'e-pv-bold-icon', selectedItem.font.isBold));
        fontStyleContainer.appendChild(this.addClassFontItem('_formField_italic', 'e-pv-italic-icon', selectedItem.font.isItalic));
        fontStyleContainer.appendChild(this.addClassFontItem('_formField_underline_textinput', 'e-pv-underlinetext-icon', selectedItem.font.isUnderline));
        fontStyleContainer.appendChild(this.addClassFontItem('_formField_strikeout', 'e-pv-strikeout-icon', selectedItem.font.isStrikeout));
        fontItemsContainer.appendChild(fontStyleContainer);
        this.getFontStyle(selectedItem.font);
        appearancePropertiesDiv.appendChild(fontItemsContainer);
        var fontColorContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-font-color-container' });
        var fontAlignContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-font-align' });
        fontAlignContainer.onclick = this.fontAlignClicked.bind(this);
        var alignment = selectedItem.alignment.toLowerCase();
        fontAlignContainer.appendChild(this.addClassFontItem('_formField_left_align', 'e-pv-left-align-icon', alignment === 'left' ? true : false));
        fontAlignContainer.appendChild(this.addClassFontItem('_formField_center_align', 'e-pv-center-align-icon', alignment === 'center' ? true : false));
        fontAlignContainer.appendChild(this.addClassFontItem('_formField_right_align', 'e-pv-right-align-icon', alignment === 'right' ? true : false));
        this.getAlignment(alignment);
        fontColorContainer.appendChild(fontAlignContainer);
        this.fontColorElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-formfield-textcolor-icon', id: this.pdfViewer.element.id + 'formField_textColor' });
        this.fontColorElement.setAttribute('role', 'combobox');
        this.fontColorPalette = this.createColorPicker(this.fontColorElement.id, selectedItem.color);
        if (selectedItem.color !== 'black') {
            this.fontColorValue = selectedItem.color;
        }
        else {
            this.fontColorValue = null;
        }
        this.fontColorPalette.change = this.onFontColorChange.bind(this);
        this.fontColorDropDown = this.createDropDownButton(this.fontColorElement, 'e-pv-annotation-textcolor-icon', this.fontColorPalette.element.parentElement);
        fontColorContainer.appendChild(this.fontColorElement);
        this.setToolTip(this.pdfViewer.localeObj.getConstant('Font color'), this.fontColorDropDown.element);
        this.updateColorInIcon(this.fontColorElement, this.pdfViewer.selectedItems.formFields[0].color);
        if (selectedItem.formFieldAnnotationType === 'Checkbox' || selectedItem.formFieldAnnotationType === 'RadioButton') {
            this.fontColorPalette.disabled = true;
            this.fontColorDropDown.disabled = true;
            this.fontColorElement.style.pointerEvents = 'none';
            this.fontColorElement.style.opacity = '0.5';
            fontAlignContainer.style.pointerEvents = 'none';
            fontAlignContainer.style.opacity = '0.5';
            this.formFieldFontSize.enabled = false;
            this.formFieldFontFamily.enabled = false;
            fontFamilyDropdownContainer.style.pointerEvents = 'none';
            fontSizeContainer.style.pointerEvents = 'none';
            fontStyleContainer.style.pointerEvents = 'none';
            fontStyleContainer.style.opacity = '0.5';
        }
        var maxLengthGroup = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-formfield-maxlength-group', id: this.pdfViewer.element.id + 'formField_maxlength_group' });
        var maxLengthContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-formfield-maxlength-icon', id: this.pdfViewer.element.id + 'formField_maxlength' });
        maxLengthGroup.appendChild(maxLengthContainer);
        this.createLabelElement(this.pdfViewer.localeObj.getConstant('Max Length'), maxLengthContainer, true, 'e-pv-properties-formfield-label', elementID + '_properties_formfield_maxlength');
        var maxLengthDropdownContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-formfield-maxlength', id: this.pdfViewer.element.id + 'formField_maxlength_container' });
        var maxLengthItemDropdown = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-formfield-maxlength-input e-input' });
        maxLengthItemDropdown.setAttribute('aria-label', 'Max Length');
        maxLengthDropdownContainer.appendChild(maxLengthItemDropdown);
        maxLengthGroup.appendChild(maxLengthDropdownContainer);
        this.maxLengthItem = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .NumericTextBox */ .uI({ format: 'n', value: selectedItem.maxLength !== 0 ? selectedItem.maxLength : 0, min: 0 }, maxLengthItemDropdown);
        fontColorContainer.appendChild(maxLengthGroup);
        this.setToolTip(this.pdfViewer.localeObj.getConstant('Max Length'), this.maxLengthItem.element);
        if (selectedItem.formFieldAnnotationType !== 'Textbox' && selectedItem.formFieldAnnotationType !== 'PasswordField') {
            this.maxLengthItem.enabled = false;
            maxLengthContainer.style.pointerEvents = 'none';
        }
        // UI lock only for date fields — Max Length disabled in Format dialog.
        if (selectedItem.isDateField) {
            this.maxLengthItem.enabled = false;
            maxLengthContainer.style.pointerEvents = 'none';
            maxLengthGroup.style.opacity = '0.5';
        }
        appearancePropertiesDiv.appendChild(fontColorContainer);
        var colorContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-color-container-style-prop' });
        var backgroundColorContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-fill-color-style-prop' });
        appearancePropertiesDiv.appendChild(backgroundColorContainer);
        this.createLabelElement(this.pdfViewer.localeObj.getConstant('Fill'), backgroundColorContainer, true, 'e-pv-properties-formfield-label', elementID + '_properties_formfield_fontcolor');
        this.colorDropDownElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-formfield-fontcolor-icon', id: this.pdfViewer.element.id + 'formField_fontColor' });
        this.colorDropDownElement.setAttribute('role', 'combobox');
        this.colorPalette = this.createColorPicker(this.colorDropDownElement.id, selectedItem.backgroundColor);
        this.colorPalette.change = this.onColorPickerChange.bind(this);
        this.colorDropDown = this.createDropDownButton(this.colorDropDownElement, 'e-pv-annotation-color-icon', this.colorPalette.element.parentElement);
        this.setToolTip(this.pdfViewer.localeObj.getConstant('Fill Color'), this.colorDropDown.element);
        backgroundColorContainer.appendChild(this.colorDropDownElement);
        colorContainer.appendChild(backgroundColorContainer);
        this.updateColorInIcon(this.colorDropDownElement, this.pdfViewer.selectedItems.formFields[0].backgroundColor);
        var strokeColorContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-stroke-color-style-prop' });
        this.createLabelElement(this.pdfViewer.localeObj.getConstant('Border'), strokeColorContainer, true, 'e-pv-properties-formfield-label', elementID + '_properties_formfield_strokecolor');
        this.strokeDropDownElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-formfield-strokecolor-icon', id: this.pdfViewer.element.id + 'formField_strokeColor' });
        this.strokeDropDownElement.setAttribute('role', 'combobox');
        this.strokeColorPicker = this.createColorPicker(this.strokeDropDownElement.id, selectedItem.borderColor);
        this.strokeColorPicker.change = this.onStrokePickerChange.bind(this);
        this.strokeDropDown = this.createDropDownButton(this.strokeDropDownElement, 'e-pv-annotation-stroke-icon', this.strokeColorPicker.element.parentElement);
        this.setToolTip(this.pdfViewer.localeObj.getConstant('Border Color'), this.strokeDropDown.element);
        strokeColorContainer.appendChild(this.strokeDropDownElement);
        colorContainer.appendChild(strokeColorContainer);
        this.updateColorInIcon(this.strokeDropDownElement, this.pdfViewer.selectedItems.formFields[0].borderColor);
        var strokeThicknessContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-stroke-thickness-style-prop' });
        this.createLabelElement(this.pdfViewer.localeObj.getConstant('Thickness'), strokeThicknessContainer, true, 'e-pv-properties-formfield-label', elementID + '_properties_formfield_strokethickness');
        this.thicknessElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-formfield-strokethickness-icon', id: this.pdfViewer.element.id + 'formField_strokethickness' });
        this.thicknessElement.setAttribute('role', 'combobox');
        var thicknessContainer = this.createThicknessSlider(this.thicknessElement.id);
        this.thicknessDropDown = this.createDropDownButton(this.thicknessElement, 'e-pv-annotation-thickness-icon', thicknessContainer);
        this.thicknessDropDown.beforeOpen = this.thicknessDropDownBeforeOpen.bind(this);
        this.thicknessDropDown.open = this.thicknessPropertyDropDownOpen.bind(this);
        this.setToolTip(this.pdfViewer.localeObj.getConstant('Thickness'), this.thicknessDropDown.element);
        this.thicknessSlider.change = this.thicknessChange.bind(this);
        this.thicknessSlider.changed = this.thicknessChange.bind(this);
        strokeThicknessContainer.appendChild(this.thicknessElement);
        colorContainer.appendChild(strokeThicknessContainer);
        appearancePropertiesDiv.appendChild(colorContainer);
        return appearancePropertiesDiv;
    };
    /**
     * Builds DateTime Format tab content (Format + Custom only).
     *
     * The shared read-only Preview textbox lives on Row 1 of the Format tab
     * (rendered by createFormatProperties) so Date / Time no longer own their own
     * Preview row. Layout:
     *   Row 1: Format | Custom
     *
     * @private
     * @returns {HTMLElement} - format tab content
     */
    FormDesigner.prototype.createDateTimeFormatProperties = function () {
        var selectedItem = this.pdfViewer.selectedItems.formFields
            ? this.pdfViewer.selectedItems.formFields[0] : null;
        var elementID = this.pdfViewer.element.id;
        // Derive date/time sub-type from the format script only; the legacy `type` field has been removed.
        var sourceScript = (selectedItem && selectedItem.actions) ?
            this.pdfViewerBase.getActionsFormatScript(selectedItem.actions) : '';
        var isTimeField = !!(sourceScript && /AFTime_Format(?:Ex)?\s*\(/i.test(sourceScript));
        var typeValue = isTimeField ? 'time' : 'date';
        var catalog = typeValue === 'time'
            ? FormDesigner.timeFormatCatalog : FormDesigner.dateFormatCatalog;
        var pattern = this.parseDateTimeFormatPattern(selectedItem);
        var catalogIndex = catalog.indexOf(pattern);
        var isCustomInitial = catalogIndex < 0;
        var formatDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: elementID + '_datetime_format_prop' });
        // Row 1 — Format | Custom share the format-tab row class. Custom cell stays hidden until
        // the user picks `Custom` (visibility toggled via onDateTimeFormatChanged / onDateTimeCustomInput).
        var row = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-row' });
        var formatMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
            className: 'e-pv-properties-format-tab-type-main-div'
        });
        var formatEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-edit-prop' });
        var formatInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-tab-format e-input' });
        formatEditDiv.appendChild(formatInput);
        formatMainDiv.appendChild(formatEditDiv);
        row.appendChild(formatMainDiv);
        // Custom cell keeps the stable hook for onDateTimeCustomInput / onDateTimeFormatChanged show-hide.
        var customRow = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
            className: 'e-pv-properties-format-tab-preview-main-div e-pv-properties-format-tab-custom-row'
        });
        var customEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-custom-edit-prop' });
        var customInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-tab-custom e-input' });
        customEditDiv.appendChild(customInput);
        customRow.appendChild(customEditDiv);
        var customError = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('label', {
            id: elementID + '_formField_dateTimeCustomError'
        });
        customError.className = 'e-error e-pv-properties-format-tab-custom-error';
        customError.setAttribute('role', 'alert');
        customError.setAttribute('aria-live', 'polite');
        customError.style.display = 'none';
        customRow.appendChild(customError);
        customRow.style.visibility = isCustomInitial ? 'visible' : 'hidden';
        row.appendChild(customRow);
        formatDiv.appendChild(row);
        var formatDataSource = catalog.map(function (p) {
            return { text: p, value: p };
        });
        formatDataSource.push({ text: FormDesigner.customFormatLabel, value: FormDesigner.customFormatLabel });
        var initialFormatValue = catalogIndex >= 0 ? pattern : FormDesigner.customFormatLabel;
        this.formFieldDateTimeFormat = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: formatDataSource,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Format Pattern'),
            value: initialFormatValue,
            cssClass: 'e-pv-properties-formfield-format-tab-format',
            change: this.onDateTimeFormatChanged.bind(this)
        }, formatInput);
        this.formFieldDateTimeCustom = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({
            type: 'text',
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Custom'),
            value: isCustomInitial ? pattern : '',
            enabled: isCustomInitial,
            cssClass: 'e-pv-properties-formfield-format-tab-custom',
            input: this.onDateTimeCustomInput.bind(this),
            change: this.onDateTimeCustomInput.bind(this)
        }, customInput);
        this.formFieldDateTimeCustomError = customError;
        // Initialize validation UI from the initial value so an existing
        // custom pattern that is invalid is flagged immediately, while a
        // known-valid pattern (e.g. loaded from actions.format) stays clean.
        var initialValidity = isCustomInitial
            ? this.isValidDateTimeCustomFormat(String(pattern || ''), typeValue)
            : true;
        this.setDateTimeCustomFormatValidationUi(initialValidity, typeValue);
        // No Preview textbox here — the shared Preview on Row 1 (formFieldFormatPreview) is used.
        return formatDiv;
    };
    /**
     * Resolves active format pattern from Format tab controls.
     *
     * @private
     * @returns {string} - format pattern
     */
    FormDesigner.prototype.resolveDateTimeFormatPatternFromUi = function () {
        if (!this.formFieldDateTimeFormat) {
            return 'm/d/yy';
        }
        var selected = String(this.formFieldDateTimeFormat.value || '');
        if (selected === FormDesigner.customFormatLabel) {
            var custom = this.formFieldDateTimeCustom
                ? String(this.formFieldDateTimeCustom.value || '').trim() : '';
            if (custom) {
                return custom;
            }
            // Custom selected but empty — fall back to a pattern that matches the active Type
            // so the Preview reflects a time-only value when Type=Time.
            return this.isDateTimeTypeTime() ? FormDesigner.timeFormatCatalog[0] : FormDesigner.dateFormatCatalog[0];
        }
        return selected || (this.isDateTimeTypeTime() ? FormDesigner.timeFormatCatalog[0] : FormDesigner.dateFormatCatalog[0]);
    };
    /**
     * Returns true when the active Format-tab Type is set to 'time'.
     *
     * The outer Format Type dropdown owns the Date / Time selection; the date/time
     * subsection no longer renders a second Type control.
     *
     * @private
     * @returns {boolean} - whether Type=Time
     */
    FormDesigner.prototype.isDateTimeTypeTime = function () {
        var typeValue = String(this.formFieldFormatType
            ? this.formFieldFormatType.value || '' : '').toLowerCase();
        return typeValue === 'time';
    };
    /**
     * Builds AFDate/AFTime script for current Type + pattern.
     *
     * @param {string} pattern - format pattern
     * @param {string} fieldType - date | time
     * @private
     * @returns {string} - JS format script
     */
    FormDesigner.prototype.buildDateTimeFormatScript = function (pattern, fieldType) {
        var safePattern = (pattern || '').replace(/"/g, '');
        if (fieldType === 'time') {
            return 'AFTime_FormatEx("' + safePattern + '")';
        }
        return 'AFDate_FormatEx("' + safePattern + '")';
    };
    /**
     * Sample preview string for the active pattern.
     *
     * @param {string} pattern - format pattern
     * @private
     * @returns {string} - preview text
     */
    FormDesigner.prototype.buildDateTimeFormatPreview = function (pattern) {
        try {
            var selectedItem = this.pdfViewer.selectedItems.formFields
                ? this.pdfViewer.selectedItems.formFields[0] : null;
            var fieldValue = selectedItem && selectedItem.value ? String(selectedItem.value).trim() : '';
            var sample = new Date();
            if (fieldValue) {
                var parsed = this.parseDateTimeTextToDate(fieldValue, pattern || 'm/d/yy');
                if (parsed && !isNaN(parsed.getTime())) {
                    sample = parsed;
                }
            }
            return this.applyDateTimePattern(sample, pattern || 'm/d/yy');
        }
        catch (e) {
            return '';
        }
    };
    /**
     * Type dropdown change — swap Format catalog Date/Time.
     *
     * @param {object} args - dropdown change args
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.onDateTimeTypeChanged = function (args) {
        if (!this.formFieldDateTimeFormat) {
            return;
        }
        var typeValue = args && args.value ? String(args.value) : 'date';
        var catalog = typeValue === 'time'
            ? FormDesigner.timeFormatCatalog : FormDesigner.dateFormatCatalog;
        var formatDataSource = catalog.map(function (p) {
            return { text: p, value: p };
        });
        formatDataSource.push({ text: FormDesigner.customFormatLabel, value: FormDesigner.customFormatLabel });
        this.formFieldDateTimeFormat.dataSource = formatDataSource;
        this.formFieldDateTimeFormat.value = catalog[0];
        this.formFieldDateTimeFormat.dataBind();
        if (this.formFieldDateTimeCustom) {
            this.formFieldDateTimeCustom.enabled = false;
            this.formFieldDateTimeCustom.value = '';
            var customElement = this.formFieldDateTimeCustom.element
                ? this.formFieldDateTimeCustom.element.closest('.e-pv-properties-format-tab-custom-row') : null;
            if (customElement) {
                customElement.style.visibility = 'hidden';
            }
        }
        // Reset validation state and refresh the preview for the new Type.
        this.setDateTimeCustomFormatValidationUi(true, typeValue);
        this.refreshDateTimeFormatPreview();
    };
    /**
     * Format dropdown change — show Custom only when Custom selected.
     *
     * @param {object} args - dropdown change args
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.onDateTimeFormatChanged = function (args) {
        var selected = args && args.value ? String(args.value) : '';
        var isCustom = selected === FormDesigner.customFormatLabel;
        if (this.formFieldDateTimeCustom) {
            this.formFieldDateTimeCustom.enabled = isCustom;
            if (!isCustom) {
                this.formFieldDateTimeCustom.value = '';
            }
            var customElement = this.formFieldDateTimeCustom.element
                ? this.formFieldDateTimeCustom.element.closest('.e-pv-properties-format-tab-custom-row') : null;
            if (customElement) {
                customElement.style.visibility = isCustom ? 'visible' : 'hidden';
            }
        }
        // Switching away from Custom always clears any previous invalid state.
        if (!isCustom) {
            this.setDateTimeCustomFormatValidationUi(true, this.isDateTimeTypeTime() ? 'time' : 'date');
        }
        this.refreshDateTimeFormatPreview();
    };
    /**
     * Custom pattern input — refresh shared Preview and validation UI.
     *
     * During 'input' (live typing), Syncfusion TextBox does not sync its
     * `.value` property until 'change' (blur/commit). Reading the live
     * DOM input keeps the Preview accurate on every keystroke.
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.onDateTimeCustomInput = function () {
        if (!this.formFieldDateTimeCustom || !this.formFieldDateTimeCustom.element) {
            return;
        }
        var liveCustom = String(this.formFieldDateTimeCustom.element.value || '').trim();
        var fieldType = this.isDateTimeTypeTime() ? 'time' : 'date';
        // Treat empty as valid at input-time so the user can clear the field
        // without a red error flashing; OK-time validation still rejects empty.
        var isValid = !liveCustom ? true : this.isValidDateTimeCustomFormat(liveCustom, fieldType);
        this.setDateTimeCustomFormatValidationUi(isValid, fieldType);
        if (!this.formFieldFormatPreview) {
            return;
        }
        var selected = this.formFieldDateTimeFormat
            ? String(this.formFieldDateTimeFormat.value || '') : '';
        var usingCustom = selected === FormDesigner.customFormatLabel;
        if (usingCustom && !isValid) {
            // Suppress a misleading Preview when the pattern is invalid.
            this.formFieldFormatPreview.value = '';
            return;
        }
        var pattern = (usingCustom && liveCustom)
            ? liveCustom
            : (selected || (this.isDateTimeTypeTime()
                ? FormDesigner.timeFormatCatalog[0] : FormDesigner.dateFormatCatalog[0]));
        this.formFieldFormatPreview.value = this.buildDateTimeFormatPreview(pattern);
    };
    /**
     * Updates the shared Row 1 Preview from the current Format UI state.
     *
     * When Format = Custom and the typed value is invalid, the Preview is
     * intentionally cleared so users are not misled by a sample rendered
     * against an unsupported pattern.
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.refreshDateTimeFormatPreview = function () {
        if (!this.formFieldFormatPreview || !this.formFieldDateTimeFormat) {
            return;
        }
        var fieldType = this.isDateTimeTypeTime() ? 'time' : 'date';
        var selected = String(this.formFieldDateTimeFormat.value || '');
        var usingCustom = selected === FormDesigner.customFormatLabel;
        if (usingCustom) {
            var liveCustom = this.formFieldDateTimeCustom && this.formFieldDateTimeCustom.element
                ? String(this.formFieldDateTimeCustom.element.value || '').trim() : '';
            var isValid = !liveCustom
                ? true
                : this.isValidDateTimeCustomFormat(liveCustom, fieldType);
            this.setDateTimeCustomFormatValidationUi(isValid, fieldType);
            if (!isValid) {
                this.formFieldFormatPreview.value = '';
                return;
            }
        }
        else {
            // Reset Custom validation state when switching back to a catalog entry.
            this.setDateTimeCustomFormatValidationUi(true, fieldType);
        }
        this.formFieldFormatPreview.value = this.buildDateTimeFormatPreview(this.resolveDateTimeFormatPatternFromUi());
    };
    /**
     * Builds the Format tab content for single-line Textbox fields.
     *
     * The tab is shared across all six categories. A Format Type dropdown at the top
     * switches between the Number / Percentage / Special subsections, the existing
     * DateTime subsection (re-used verbatim for Date and Time), and an empty subsection
     * for None. The shared read-only Preview textbox sits on the same row as the Format
     * Type dropdown so it stays visible while the subsection below swaps.
     *
     * @private
     * @returns {HTMLElement} - format tab content root
     */
    FormDesigner.prototype.createFormatProperties = function () {
        var selectedItem = this.pdfViewer.selectedItems.formFields ?
            this.pdfViewer.selectedItems.formFields[0] : null;
        var elementID = this.pdfViewer.element.id;
        var formatDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: elementID + '_format_prop' });
        formatDiv.classList.add('e-pv-properties-format-tab');
        // Row 1 — Format Type + Preview always render on the same row, regardless of subsection.
        var firstRow = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
            className: 'e-pv-properties-format-tab-row'
        });
        var typeMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
            className: 'e-pv-properties-format-tab-type-main-div'
        });
        var typeEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var typeInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-tab-type e-input' });
        typeEditDiv.appendChild(typeInput);
        typeMainDiv.appendChild(typeEditDiv);
        firstRow.appendChild(typeMainDiv);
        var previewMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
            className: 'e-pv-properties-format-tab-preview-main-div'
        });
        this.formFieldFormatPreviewWrapper = previewMainDiv;
        var previewEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-preview-edit-prop' });
        var previewInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-tab-preview e-input' });
        previewEditDiv.appendChild(previewInput);
        previewMainDiv.appendChild(previewEditDiv);
        firstRow.appendChild(previewMainDiv);
        formatDiv.appendChild(firstRow);
        // Subsection container hosts Number / Percentage / Special / DateTime controls only.
        this.formFieldFormatSubsection = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-subsection' });
        // Read the current category from the field model so the dialog opens on
        // the matching subsection with its previous selections.
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .fieldConfig */ .lg)(selectedItem);
        var initialKind = this.resolveFormatTypeFromConfig(config, selectedItem);
        // Seed the Preview cell visibility from the opening category so the cell is
        // already in its final state before the Format Type dropdown is created.
        this.formFieldFormatPreviewWrapper.style.visibility = (initialKind === 'none') ? 'hidden' : 'visible';
        this.buildNumberSubsection();
        this.buildPercentSubsection();
        this.buildSpecialSubsection();
        this.buildDateTimeSubsection();
        formatDiv.appendChild(this.formFieldFormatSubsection);
        // Seed the subsection controls from the parsed config so a field with existing
        // Number / Percentage / Special scripts opens with the right values.
        this.seedFormatSubsectionControls(config);
        // Format Type dropdown options in the order the spec mandates:
        // None, Number, Percentage, Date, Time, Special.
        this.formFieldFormatType = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: [
                { text: this.pdfViewer.localeObj.getConstant('None'), value: 'none' },
                { text: this.pdfViewer.localeObj.getConstant('Number'), value: 'number' },
                { text: this.pdfViewer.localeObj.getConstant('Percentage'), value: 'percent' },
                { text: this.pdfViewer.localeObj.getConstant('Date'), value: 'date' },
                { text: this.pdfViewer.localeObj.getConstant('Time'), value: 'time' },
                { text: this.pdfViewer.localeObj.getConstant('Special'), value: 'special' }
            ],
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Type'),
            value: initialKind,
            cssClass: 'e-pv-properties-formfield-format-tab-type',
            change: this.onFormatTypeChanged.bind(this)
        }, typeInput);
        this.formFieldFormatPreview = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({
            type: 'text',
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Preview'),
            value: '',
            readonly: true,
            cssClass: 'e-pv-properties-formfield-format-tab-preview'
        }, previewInput);
        // Seed the tracker with the opening category so the seeded catalog / pattern
        // are NOT rebuilt by the bootstrap call below (matches the pre-regression intent).
        this.previousFormatTypeKind = initialKind;
        this.onFormatTypeChanged({ value: initialKind });
        return formatDiv;
    };
    /**
     * Resolves the dialog Format Type id from a parsed AF config and the selected field.
     *
     * The legacy `isDateField` flag and the parsed AF kind both contribute. A field
     * marked `isDateField` always opens on Date or Time (matching the previous behavior);
     * non-date fields open on the kind parsed from their actions scripts.
     *
     * @private
     * @param {AfFormatConfig} config - parsed AF config
     * @param {PdfFormFieldBaseModel} selectedItem - selected field
     * @returns {AfFormatKind} - dialog category id ('none' | 'number' | 'percent' | 'date' | 'time' | 'special')
     */
    FormDesigner.prototype.resolveFormatTypeFromConfig = function (config, selectedItem) {
        if (selectedItem && selectedItem.isDateField) {
            return config && config.kind === 'time' ? 'time' : 'date';
        }
        if (config && (config.kind === 'number' || config.kind === 'percent' || config.kind === 'special'
            || config.kind === 'date' || config.kind === 'time')) {
            return config.kind;
        }
        return 'none';
    };
    /**
     * Builds the Number subsection host with all controls. The host is appended to the
     * Format tab subsection container; it is shown only when Format Type = Number.
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.buildNumberSubsection = function () {
        var subsection = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-number-subsection' });
        this.formFieldNumberSubsection = subsection;
        // Row 1: Decimal Places + Separator Style.
        var rowOne = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-row' });
        var decimalsMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-type-main-div' });
        var decimalsEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var decimalsInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-number-decimals e-input' });
        decimalsEditDiv.appendChild(decimalsInput);
        decimalsMainDiv.appendChild(decimalsEditDiv);
        rowOne.appendChild(decimalsMainDiv);
        var separatorMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-preview-main-div' });
        var separatorEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var separatorInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-number-separator e-input' });
        separatorEditDiv.appendChild(separatorInput);
        separatorMainDiv.appendChild(separatorEditDiv);
        rowOne.appendChild(separatorMainDiv);
        subsection.appendChild(rowOne);
        // Row 2: Currency Symbol + Symbol Location.
        var rowTwo = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-row' });
        var currencyMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-type-main-div' });
        var currencyEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var currencyInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-number-currency e-input' });
        currencyEditDiv.appendChild(currencyInput);
        currencyMainDiv.appendChild(currencyEditDiv);
        rowTwo.appendChild(currencyMainDiv);
        var locationMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-preview-main-div' });
        var locationEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var locationInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-number-location e-input' });
        locationEditDiv.appendChild(locationInput);
        locationMainDiv.appendChild(locationEditDiv);
        rowTwo.appendChild(locationMainDiv);
        subsection.appendChild(rowTwo);
        // Row 3: Negative Number Style checkboxes — placed side-by-side like the other
        // rows so the "Show parentheses " and "Use red text" checkboxes align with the
        // column rhythm defined by Type | Preview and Currency Symbol | Symbol Location.
        // The column wrappers reuse the same format-tab-type-main-div / format-tab-preview-main-div
        // classes as the dropdown rows so each checkbox column participates in the same
        // vertical rhythm as the dropdown columns above it (no extra top whitespace).
        var negativeRow = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-row' });
        var parensMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-type-main-div' });
        var parensEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var parensHost = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-number-parens e-input' });
        parensEditDiv.appendChild(parensHost);
        parensMainDiv.appendChild(parensEditDiv);
        negativeRow.appendChild(parensMainDiv);
        var redMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-preview-main-div' });
        var redEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var redHost = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-number-red e-input' });
        redEditDiv.appendChild(redHost);
        redMainDiv.appendChild(redEditDiv);
        negativeRow.appendChild(redMainDiv);
        subsection.appendChild(negativeRow);
        this.formFieldFormatSubsection.appendChild(subsection);
        // Build the Syncfusion controls now that the DOM hosts exist.
        var decimalsOptions = [];
        for (var i = 0; i <= 10; i++) {
            decimalsOptions.push({ text: String(i), value: String(i) });
        }
        this.formFieldNumberDecimals = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: decimalsOptions,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Decimal Places'),
            value: String(_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .DEFAULT_DECIMALS */ .fI),
            cssClass: 'e-pv-properties-formfield-format-number-decimals',
            change: this.onFormatNumberChanged.bind(this)
        }, decimalsInput);
        var separatorOptions = _base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .SEPARATOR_STYLE_CATALOG */ .AY.map(function (entry) { return ({ text: entry.sample, value: entry.id }); });
        this.formFieldNumberSeparator = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: separatorOptions,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Separator Style'),
            value: (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .separatorIdOf */ .AR)(0),
            cssClass: 'e-pv-properties-formfield-format-number-separator',
            change: this.onFormatNumberChanged.bind(this)
        }, separatorInput);
        var currencyOptions = _base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .CURRENCY_SYMBOL_CATALOG */ .pF.map(function (entry) { return ({ text: entry.text, value: entry.id }); });
        this.formFieldNumberCurrency = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: currencyOptions,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Currency Symbol'),
            value: 'none',
            cssClass: 'e-pv-properties-formfield-format-number-currency',
            change: this.onFormatNumberChanged.bind(this)
        }, currencyInput);
        var locationOptions = _base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .CURRENCY_LOCATION_CATALOG */ .U1.map(function (entry) { return ({ text: entry.label, value: entry.id }); });
        this.formFieldNumberLocation = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: locationOptions,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Symbol Location'),
            value: 'beforeSpace',
            cssClass: 'e-pv-properties-formfield-format-number-location',
            enabled: false,
            change: this.onFormatNumberChanged.bind(this)
        }, locationInput);
        this.formFieldNumberParens = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV({
            label: this.pdfViewer.localeObj.getConstant('Show parentheses'),
            cssClass: 'e-pv-properties-form-field-checkbox',
            change: this.onFormatNumberChanged.bind(this)
        }, parensHost);
        this.formFieldNumberRed = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV({
            label: this.pdfViewer.localeObj.getConstant('Use red text'),
            cssClass: 'e-pv-properties-form-field-checkbox',
            change: this.onFormatNumberChanged.bind(this)
        }, redHost);
    };
    /**
     * Builds the Percentage subsection host.
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.buildPercentSubsection = function () {
        var subsection = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-percent-subsection' });
        this.formFieldPercentSubsection = subsection;
        var rowOne = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-row' });
        var decimalsMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-type-main-div' });
        var decimalsEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var decimalsInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-percent-decimals e-input' });
        decimalsEditDiv.appendChild(decimalsInput);
        decimalsMainDiv.appendChild(decimalsEditDiv);
        rowOne.appendChild(decimalsMainDiv);
        var separatorMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-preview-main-div' });
        var separatorEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var separatorInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-percent-separator e-input' });
        separatorEditDiv.appendChild(separatorInput);
        separatorMainDiv.appendChild(separatorEditDiv);
        rowOne.appendChild(separatorMainDiv);
        subsection.appendChild(rowOne);
        this.formFieldFormatSubsection.appendChild(subsection);
        var decimalsOptions = [];
        for (var i = 0; i <= 10; i++) {
            decimalsOptions.push({ text: String(i), value: String(i) });
        }
        this.formFieldPercentDecimals = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: decimalsOptions,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Decimal Places'),
            value: String(_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .DEFAULT_DECIMALS */ .fI),
            cssClass: 'e-pv-properties-formfield-format-percent-decimals',
            change: this.onFormatPercentChanged.bind(this)
        }, decimalsInput);
        var separatorOptions = _base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .SEPARATOR_STYLE_CATALOG */ .AY.map(function (entry) { return ({ text: entry.sample, value: entry.id }); });
        this.formFieldPercentSeparator = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: separatorOptions,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Separator Style'),
            value: (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .separatorIdOf */ .AR)(0),
            cssClass: 'e-pv-properties-formfield-format-percent-separator',
            change: this.onFormatPercentChanged.bind(this)
        }, separatorInput);
    };
    /**
     * Builds the Special subsection host.
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.buildSpecialSubsection = function () {
        var subsection = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-special-subsection' });
        this.formFieldSpecialSubsection = subsection;
        // Single row mirroring the date/time Format | Custom layout:
        //   Special Type (left, type-main-div) | Mask (right, preview-main-div)
        // The Mask cell uses visibility: hidden / visible so the right-hand
        // column's grid space stays reserved even when the Mask field is not
        // in use (same pattern as the date Custom cell). The Mask column uses
        // the preview-main-div class so the theme's column widths for
        // Format | Custom apply to Special Type | Mask.
        var row = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-row' });
        var typeMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-tab-type-main-div' });
        var typeEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var typeInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-special-type e-input' });
        typeEditDiv.appendChild(typeInput);
        typeMainDiv.appendChild(typeEditDiv);
        row.appendChild(typeMainDiv);
        var maskMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', {
            className: 'e-pv-properties-format-tab-preview-main-div e-pv-properties-format-tab-special-mask-cell'
        });
        var maskEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-type-edit-prop' });
        var maskInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-format-special-mask e-input' });
        maskEditDiv.appendChild(maskInput);
        maskMainDiv.appendChild(maskEditDiv);
        row.appendChild(maskMainDiv);
        subsection.appendChild(row);
        this.formFieldFormatSubsection.appendChild(subsection);
        var typeOptions = _base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .SPECIAL_TYPE_CATALOG */ .ZY.map(function (entry) { return ({ text: entry.label, value: entry.id }); });
        this.formFieldSpecialType = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: typeOptions,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Special Type'),
            value: 'zip',
            cssClass: 'e-pv-properties-formfield-format-special-type',
            change: this.onFormatSpecialChanged.bind(this)
        }, typeInput);
        this.formFieldSpecialMask = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({
            type: 'text',
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Mask'),
            value: '',
            cssClass: 'e-pv-properties-formfield-format-special-mask',
            enabled: false,
            input: this.onFormatSpecialChanged.bind(this),
            change: this.onFormatSpecialChanged.bind(this)
        }, maskInput);
        // Visibility: hidden keeps the right-hand column's space reserved.
        maskMainDiv.style.visibility = 'hidden';
    };
    /**
     * Builds the DateTime subsection host by reusing the existing date/time controls.
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.buildDateTimeSubsection = function () {
        var subsection = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-format-datetime-subsection' });
        this.formFieldFormatDateTimeSubsection = subsection;
        this.formFieldFormatDateTimeSubsection.appendChild(this.createDateTimeFormatProperties());
        this.formFieldFormatSubsection.appendChild(subsection);
        // The outer Format Type dropdown covers date vs time, so the date/time subsection
        // does not render its own Type column. The Format Type dropdown drives the format
        // catalog through onFormatTypeChanged, so both stay in sync.
    };
    /**
     * Format Type dropdown change handler.
     *
     * Shows or hides the matching subsection and refreshes the Preview textbox.
     * Date and Time delegate to the existing date/time handlers so the Custom
     * validation UI and the live date preview stay in sync.
     *
     * @private
     * @param {Object} args - dropdown change args
     * @param {string} [args.value] - dropdown value
     * @returns {void}
     */
    FormDesigner.prototype.onFormatTypeChanged = function (args) {
        var kind = args && args.value ? String(args.value) : 'none';
        if (this.formFieldNumberSubsection) {
            this.formFieldNumberSubsection.style.display = (kind === 'number') ? '' : 'none';
        }
        if (this.formFieldPercentSubsection) {
            this.formFieldPercentSubsection.style.display = (kind === 'percent') ? '' : 'none';
        }
        if (this.formFieldSpecialSubsection) {
            this.formFieldSpecialSubsection.style.display = (kind === 'special') ? '' : 'none';
        }
        if (this.formFieldFormatDateTimeSubsection) {
            this.formFieldFormatDateTimeSubsection.style.display = (kind === 'date' || kind === 'time') ? '' : 'none';
        }
        if (this.formFieldFormatPreviewWrapper) {
            // 'None' applies no format, so there is no sample to preview and the
            // Preview cell is hidden. visibility keeps the column space reserved
            // (same pattern as the Date Custom cell), so the Format Type dropdown
            // does not shift when the type changes.
            this.formFieldFormatPreviewWrapper.style.visibility = (kind === 'none') ? 'hidden' : 'visible';
        }
        if (this.formFieldNumberLocation) {
            var currencyId = this.formFieldNumberCurrency && this.formFieldNumberCurrency.value
                ? String(this.formFieldNumberCurrency.value) : 'none';
            this.formFieldNumberLocation.enabled = currencyId !== 'none';
        }
        if (kind === 'date' || kind === 'time') {
            // The Format Type dropdown owns the Date / Time selection, so it drives the
            // format catalog swap to keep Format / Custom aligned. The guard compares
            // against the previously-rendered kind (not the live dropdown value, which
            // Syncfusion already updated before this `change` event fires) so a real
            // Date↔Time switch triggers the catalog rebuild and the seeded pattern on dialog
            // open is preserved.
            if (this.previousFormatTypeKind !== kind) {
                this.onDateTimeTypeChanged({ value: kind });
            }
            // Date / Time share the Row 1 Preview with every other kind.
            this.refreshDateTimeFormatPreview();
        }
        else {
            // The Preview textbox on Row 1 is visible for every Format Type except
            // 'None'; refresh its value so the sample matches the selection.
            this.refreshFormatPreview();
        }
        // Track the kind this handler actually rendered for so the next `change`
        // event can tell Date↔Time apart from a no-op (e.g. bootstrap call above).
        // `kind` is a plain string here; it is one of the six AfFormatKind literals at
        // runtime (the dropdown dataSource, the bootstrap default `'none'`, and the
        // AfFormatKind union keep this honest).
        this.previousFormatTypeKind = kind;
    };
    /**
     * Number subsection change handler. Refreshes the Preview.
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.onFormatNumberChanged = function () {
        if (this.formFieldNumberLocation) {
            var currencyId = this.formFieldNumberCurrency && this.formFieldNumberCurrency.value
                ? String(this.formFieldNumberCurrency.value) : 'none';
            this.formFieldNumberLocation.enabled = currencyId !== 'none';
        }
        this.refreshFormatPreview();
    };
    /**
     * Percentage subsection change handler. Refreshes the Preview.
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.onFormatPercentChanged = function () {
        this.refreshFormatPreview();
    };
    /**
     * Special subsection change handler. Shows the Mask row only when Arbitrary Mask is
     * selected, then refreshes the Preview.
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.onFormatSpecialChanged = function () {
        if (this.formFieldSpecialType && this.formFieldSpecialMask) {
            var specialId = String(this.formFieldSpecialType.value || 'zip');
            var info = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .specialInfoOf */ .dw)(specialId);
            var maskCell = this.formFieldSpecialMask.element
                ? this.formFieldSpecialMask.element.closest('.e-pv-properties-format-tab-special-mask-cell')
                : null;
            if (maskCell) {
                maskCell.style.visibility = info.isMask ? 'visible' : 'hidden';
            }
            this.formFieldSpecialMask.enabled = info.isMask;
            if (!info.isMask) {
                this.formFieldSpecialMask.value = '';
            }
        }
        this.refreshFormatPreview();
    };
    /**
     * Recomputes the Preview textbox from the active subsection.
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.refreshFormatPreview = function () {
        if (!this.formFieldFormatPreview || !this.formFieldFormatType) {
            return;
        }
        var kind = String(this.formFieldFormatType.value || 'none');
        // The color is recomputed on every refresh so a color from the previous
        // selection is never left behind on the Preview.
        this.setFormatPreviewColor('');
        if (kind === 'none') {
            this.formFieldFormatPreview.value = '';
            return;
        }
        var config = this.buildConfigFromDialog(kind);
        if (kind === 'date' || kind === 'time') {
            // Date / Time delegate to the date/time preview path so the Custom validation
            // and the existing sample rendering stay authoritative.
            this.refreshDateTimeFormatPreview();
            return;
        }
        if (!config) {
            this.formFieldFormatPreview.value = '';
            return;
        }
        var sample = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .previewSampleValue */ .cY)(config);
        var formatted = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .formatValue */ .Fl)(config, sample);
        this.formFieldFormatPreview.value = formatted.text;
        // The Negative Number Style "Use red text" option colors the Preview the same
        // way the field colors its negative values.
        this.setFormatPreviewColor(formatted.color || '');
    };
    /**
     * Applies the text color of the Format tab Preview textbox.
     *
     * An empty color removes the inline color so the Preview falls back to the
     * theme default instead of keeping the color of the previous selection.
     *
     * @private
     * @param {string} color - CSS color for the Preview text
     * @returns {void}
     */
    FormDesigner.prototype.setFormatPreviewColor = function (color) {
        if (!this.formFieldFormatPreview || !this.formFieldFormatPreview.element) {
            return;
        }
        this.formFieldFormatPreview.element.style.color = color;
    };
    /**
     * Reads the mask the user typed into the Special | Mask textbox.
     *
     * Syncfusion TextBox does not update its `.value` property during the 'input'
     * event; the live keystroke value lives only on the DOM input element until
     * 'change' fires (on blur/commit). Reading the live DOM input keeps the Preview
     * accurate on every keystroke instead of only after the field loses focus.
     *
     * @private
     * @returns {string} the mask the user typed
     */
    FormDesigner.prototype.getSpecialMaskInputValue = function () {
        if (!this.formFieldSpecialMask) {
            return '';
        }
        var element = this.formFieldSpecialMask.element;
        if (element && element.value != null) {
            return String(element.value);
        }
        return String(this.formFieldSpecialMask.value || '');
    };
    /**
     * Builds an AF config from the current subsection UI selections.
     *
     * @private
     * @param {string} kind - subsection kind (number | percent | special)
     * @returns {AfFormatConfig} parsed config matching the dialog selections
     */
    FormDesigner.prototype.buildConfigFromDialog = function (kind) {
        var base = {
            kind: 'none', decimals: 0, separator: 0, negative: 0, currency: '', prepend: false,
            specialType: -1, mask: '', formatScript: '', keystrokeScript: '', currencySpacing: 'none'
        };
        if (kind === 'number') {
            var decimals = parseInt(String((this.formFieldNumberDecimals && this.formFieldNumberDecimals.value)
                || String(_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .DEFAULT_DECIMALS */ .fI)), 10);
            var separator = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .separatorValueOf */ .K_)(String((this.formFieldNumberSeparator && this.formFieldNumberSeparator.value)
                || 'commaPeriod'));
            var currencyId = String((this.formFieldNumberCurrency && this.formFieldNumberCurrency.value) || 'none');
            var currency = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .currencyTextOf */ .wR)(currencyId);
            var locationId = String((this.formFieldNumberLocation && this.formFieldNumberLocation.value) || 'beforeSpace');
            var location_1 = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .currencyLocationOf */ .Wy)(locationId);
            var parens = !!(this.formFieldNumberParens && this.formFieldNumberParens.checked);
            var red = !!(this.formFieldNumberRed && this.formFieldNumberRed.checked);
            var negative = (parens && red) ? 3 : (parens ? 2 : (red ? 1 : 0));
            return __assign({}, base, { kind: 'number', decimals: isNaN(decimals) ? _base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .DEFAULT_DECIMALS */ .fI : decimals, separator: separator, negative: negative, currency: currency, prepend: location_1.prepend, currencySpacing: location_1.spacing });
        }
        if (kind === 'percent') {
            var decimals = parseInt(String((this.formFieldPercentDecimals && this.formFieldPercentDecimals.value)
                || String(_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .DEFAULT_DECIMALS */ .fI)), 10);
            var separator = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .separatorValueOf */ .K_)(String((this.formFieldPercentSeparator && this.formFieldPercentSeparator.value)
                || 'commaPeriod'));
            return __assign({}, base, { kind: 'percent', decimals: isNaN(decimals) ? _base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .DEFAULT_DECIMALS */ .fI : decimals, separator: separator });
        }
        if (kind === 'special') {
            var specialId = String((this.formFieldSpecialType && this.formFieldSpecialType.value) || 'zip');
            var info = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .specialInfoOf */ .dw)(specialId);
            if (info.isMask) {
                var mask = this.getSpecialMaskInputValue();
                return __assign({}, base, { kind: 'special', specialType: -1, mask: mask });
            }
            return __assign({}, base, { kind: 'special', specialType: info.value });
        }
        return base;
    };
    /**
     * Seeds Number / Percentage / Special subsection controls from the parsed AF config.
     *
     * Called once when the dialog opens. The dropdowns default to the catalog defaults
     * (Decimal Places = 2, Separator Style = commaPeriod, Currency = None, Symbol Location =
     * Before with space, Negative Style = minus / not red, Special Type = Zip Code); this
     * helper only overrides them when the field carries a recognized AF script.
     *
     * @private
     * @param {AfFormatConfig} config - parsed AF config
     * @returns {void}
     */
    FormDesigner.prototype.seedFormatSubsectionControls = function (config) {
        if (!config) {
            return;
        }
        if (config.kind === 'number') {
            if (this.formFieldNumberDecimals) {
                this.formFieldNumberDecimals.value = String(config.decimals != null ? config.decimals : _base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .DEFAULT_DECIMALS */ .fI);
            }
            if (this.formFieldNumberSeparator) {
                this.formFieldNumberSeparator.value = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .separatorIdOf */ .AR)(config.separator || 0);
            }
            if (this.formFieldNumberCurrency) {
                this.formFieldNumberCurrency.value = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .currencyIdOf */ .UQ)(config.currency || '');
            }
            if (this.formFieldNumberLocation) {
                this.formFieldNumberLocation.value = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .currencyLocationIdOf */ .rx)(!!config.prepend, config.currencySpacing === 'space' ? 'space' : 'none');
                this.formFieldNumberLocation.enabled = !!config.currency;
            }
            if (this.formFieldNumberParens) {
                this.formFieldNumberParens.checked = config.negative === 2 || config.negative === 3;
            }
            if (this.formFieldNumberRed) {
                this.formFieldNumberRed.checked = config.negative === 1 || config.negative === 3;
            }
            return;
        }
        if (config.kind === 'percent') {
            if (this.formFieldPercentDecimals) {
                this.formFieldPercentDecimals.value = String(config.decimals != null ? config.decimals : _base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .DEFAULT_DECIMALS */ .fI);
            }
            if (this.formFieldPercentSeparator) {
                this.formFieldPercentSeparator.value = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .separatorIdOf */ .AR)(config.separator || 0);
            }
            return;
        }
        if (config.kind === 'special') {
            if (this.formFieldSpecialType) {
                this.formFieldSpecialType.value = config.mask
                    ? 'arbitraryMask'
                    : (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .specialIdOf */ .Gi)(config.specialType, false);
            }
            if (this.formFieldSpecialMask) {
                this.formFieldSpecialMask.value = config.mask || '';
                this.formFieldSpecialMask.enabled = !!config.mask;
                var maskCell = this.formFieldSpecialMask.element
                    ? this.formFieldSpecialMask.element.closest('.e-pv-properties-format-tab-special-mask-cell')
                    : null;
                if (maskCell) {
                    maskCell.style.visibility = config.mask ? 'visible' : 'hidden';
                }
            }
        }
    };
    /**
     * Applies Format tab Type/actions.format on OK for isDateField textboxes.
     * Preserves value string verbatim (no auto-reformat).
     *
     * @param {PdfFormFieldBaseModel} selectedItem - selected field
     * @param {number} index - session form field index
     * @param {any} formFieldsData - session JSON array
     * @private
     * @returns {boolean} - true when commit succeeded; false when blocked by validation
     */
    FormDesigner.prototype.applyFormatFromDialog = function (selectedItem, index, formFieldsData) {
        if (!selectedItem || !this.formFieldFormatType) {
            return true;
        }
        var kind = String(this.formFieldFormatType.value || 'none');
        // The format kind decides the field's *shape*: Date / Time render a datetime
        // composite (text + picker), every other kind renders a plain textbox. The
        // element is built once, at creation time, from `isDateField` — so a kind
        // change has to rebuild it, otherwise the field keeps rendering (and
        // behaving) as its previous kind.
        var wasDateField = selectedItem.isDateField === true;
        var willBeDateField = kind === 'date' || kind === 'time';
        // Date / Time delegate to the existing applyDateTimeFormatFromDialog so the Custom
        // validation, format pattern and picker type all stay authoritative. The Format Type
        // dropdown is the source of truth; the legacy Type dropdown inside the date/time
        // subsection was already synced by onFormatTypeChanged.
        if (willBeDateField) {
            selectedItem.isDateField = true;
            var applied = this.applyDateTimeFormatFromDialog(selectedItem, index, formFieldsData);
            if (!applied) {
                // Custom format validation failed — keep the flag as it was so the
                // field is not left half-converted.
                selectedItem.isDateField = wasDateField;
                return false;
            }
            this.syncDateFieldFlag(selectedItem, index, formFieldsData, true);
            if (wasDateField !== true) {
                this.rebuildTextboxElementForFormat(selectedItem, true);
            }
            return true;
        }
        // Non-date categories always clear the date flag. The isDateField path is owned by
        // the DateTime subsystem and only its OK path is allowed to write its triad.
        selectedItem.isDateField = false;
        if (kind === 'none') {
            this.persistFormatActions(selectedItem, index, formFieldsData, null, null, 'none');
            this.syncDateFieldFlag(selectedItem, index, formFieldsData, false);
            if (wasDateField === true) {
                this.rebuildTextboxElementForFormat(selectedItem, false);
            }
            return true;
        }
        var config = this.buildConfigFromDialog(kind);
        if (!config) {
            return true;
        }
        var built = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .buildScripts */ .l_)(config);
        this.persistFormatActions(selectedItem, index, formFieldsData, built.format, built.keyPressed, kind === 'special' && config.mask ? 'mask' : kind);
        this.syncDateFieldFlag(selectedItem, index, formFieldsData, false);
        if (wasDateField === true) {
            this.rebuildTextboxElementForFormat(selectedItem, false);
        }
        return true;
    };
    /**
     * Fans the `isDateField` flag out to the session row, the base collection row and
     * the name table, mirroring what `persistFormatActions` does for `actions`. Without
     * this the flag lives only on the in-memory object, so the field reverts to its
     * previous kind as soon as the field model is re-hydrated (dialog reopen, page
     * navigation, session restore).
     *
     * @private
     * @param {PdfFormFieldBaseModel} selectedItem - selected field
     * @param {number} index - session form field index
     * @param {any} formFieldsData - session JSON array
     * @param {boolean} isDateField - the new date/time flag value
     * @returns {void}
     */
    FormDesigner.prototype.syncDateFieldFlag = function (selectedItem, index, formFieldsData, isDateField) {
        if (!selectedItem) {
            return;
        }
        selectedItem.isDateField = isDateField;
        if (index > -1 && formFieldsData && formFieldsData[parseInt(index.toString(), 10)]) {
            var sessionFormField = formFieldsData[parseInt(index.toString(), 10)].FormField;
            sessionFormField['isDateField'] = isDateField;
            var baseCollection = this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)];
            if (baseCollection && baseCollection.FormField) {
                var collectionFormField = baseCollection.FormField;
                collectionFormField['isDateField'] = isDateField;
            }
        }
        var nameKey = selectedItem.id ? selectedItem.id.split('_')[0] : '';
        // eslint-disable-next-line security/detect-object-injection
        if (nameKey && this.pdfViewer.nameTable[nameKey]) {
            // eslint-disable-next-line security/detect-object-injection
            this.pdfViewer.nameTable[nameKey].isDateField = isDateField;
        }
    };
    /**
     * Rebuilds a textbox field's element so it matches the field's current kind.
     * A datetime field is a composite (text input + picker button + hidden native
     * picker); every other kind is a plain text input. The element is created once,
     * at field-creation time, so switching the Format Type has to swap it here.
     *
     * @private
     * @param {PdfFormFieldBaseModel} selectedItem - selected field
     * @param {boolean} isDateField - true builds the datetime composite, false a plain textbox
     * @returns {void}
     */
    FormDesigner.prototype.rebuildTextboxElementForFormat = function (selectedItem, isDateField) {
        if (!selectedItem) {
            return;
        }
        // `updateTextboxFormDesignerProperties` resolves the field element as
        // `<id>_content_html_element` -> first child -> first child.
        var contentRoot = document.getElementById(selectedItem.id + '_content_html_element');
        if (!contentRoot || !contentRoot.firstElementChild) {
            return;
        }
        var hostElement = contentRoot.firstElementChild.firstElementChild;
        if (!hostElement) {
            return;
        }
        // Nothing to swap when the field already has the right shape.
        var hasComposite = !!(hostElement.classList &&
            hostElement.classList.contains('e-pv-datetime-composite'));
        if (isDateField === hasComposite) {
            return;
        }
        var elementId = hostElement.id;
        var currentValue = selectedItem.value ? String(selectedItem.value) :
            (hostElement.value || '');
        hostElement.remove();
        var newElement;
        if (isDateField) {
            newElement = this.createDateTimeCompositeElement(elementId, selectedItem);
        }
        else {
            newElement = this.createTextboxElement(elementId);
        }
        newElement.style.backgroundColor = selectedItem.backgroundColor;
        contentRoot.firstElementChild.appendChild(newElement);
        // Re-apply font / border / alignment / readonly / required chrome, which the
        // element factory does not carry over from the element it replaces.
        this.updateTextboxProperties(selectedItem, newElement);
        if (currentValue) {
            newElement.value = currentValue;
        }
    };
    /**
     * Writes the format / keyPressed scripts back onto the selected field, the session
     * JSON row, the base collection row and the name table. The viewer-side
     * `_afCurrencySpacing` marker is preserved on the field model so reopening the dialog
     * restores the user's location/space selection. The marker's lifetime is the in-memory
     * field model; the AF scripts emitted on save do not carry the marker (matches the
     * apostrophe-separator approach).
     *
     * @private
     * @param {PdfFormFieldBaseModel} selectedItem - selected field
     * @param {number} index - session form field index
     * @param {any} formFieldsData - session JSON array
     * @param {string | null} formatScript - format script to persist
     * @param {string | null} keyScript - keystroke script to persist
     * @param {string} kindTag - subsection tag (number | percent | special | mask | none)
     * @returns {void}
     */
    FormDesigner.prototype.persistFormatActions = function (selectedItem, index, formFieldsData, formatScript, keyScript, kindTag) {
        var actions = {};
        if (formatScript) {
            actions.format = { script: formatScript };
        }
        if (keyScript) {
            actions.keyPressed = { script: keyScript };
        }
        var spacing = (kindTag === 'number' && this.formFieldNumberLocation)
            ? (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .currencyLocationOf */ .Wy)(String(this.formFieldNumberLocation.value || 'beforeSpace')).spacing
            : 'none';
        // Apostrophe separator (1'234.56): the AF script carries separator 4, so the
        // saved field keeps the grouping. The `_afSeparator` marker is kept alongside
        // `_afCurrencySpacing` so a field that carries the choice without a script
        // (for example a field restored from an older session) still recognises it.
        var sepMarkerValue = (kindTag === 'number' && this.formFieldNumberSeparator)
            ? (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .separatorValueOf */ .K_)(String(this.formFieldNumberSeparator.value || 'commaPeriod'))
            : (kindTag === 'percent' && this.formFieldPercentSeparator)
                ? (0,_base_af_format__WEBPACK_IMPORTED_MODULE_9__/* .separatorValueOf */ .K_)(String(this.formFieldPercentSeparator.value || 'commaPeriod'))
                : 0;
        var sepMarker = (kindTag === 'number' || kindTag === 'percent') && sepMarkerValue === 4
            ? { kind: kindTag, value: 4 }
            : null;
        // Viewer-side marker; AF scripts do not encode spacing so it survives only inside
        // the in-memory field model.
        selectedItem._afCurrencySpacing = spacing;
        selectedItem._afSeparator = sepMarker;
        var actionsPayload = (formatScript || keyScript) ? actions : null;
        selectedItem.actions = actionsPayload;
        if (index > -1 && formFieldsData && formFieldsData[parseInt(index.toString(), 10)]) {
            var sessionFormField = formFieldsData[parseInt(index.toString(), 10)].FormField;
            sessionFormField['actions'] = actionsPayload;
            sessionFormField._afCurrencySpacing = spacing;
            sessionFormField._afSeparator = sepMarker;
            var baseCollection = this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)];
            if (baseCollection && baseCollection.FormField) {
                var collectionFormField = baseCollection.FormField;
                collectionFormField['actions'] = actionsPayload;
                collectionFormField._afCurrencySpacing = spacing;
                collectionFormField._afSeparator = sepMarker;
            }
        }
        var nameKey = selectedItem.id ? selectedItem.id.split('_')[0] : '';
        // eslint-disable-next-line security/detect-object-injection
        if (nameKey && this.pdfViewer.nameTable[nameKey]) {
            // eslint-disable-next-line security/detect-object-injection
            this.pdfViewer.nameTable[nameKey].actions = actionsPayload;
            // eslint-disable-next-line security/detect-object-injection
            this.pdfViewer.nameTable[nameKey]._afCurrencySpacing = spacing;
            // eslint-disable-next-line security/detect-object-injection
            this.pdfViewer.nameTable[nameKey]._afSeparator = sepMarker;
        }
        // Same-name peers: re-render each peer's displayed value against the new scripts.
        this.refreshSameNameFormatPeers(selectedItem);
        // Re-render the selected field's own input so the displayed value reflects the new
        // scripts (e.g. switching None -> Number must repaint any existing value in the new
        // format). The afDisplay dataset is reset so the next blur rebuilds the formatted text.
        this.refreshSelectedFieldDisplay(selectedItem);
    };
    /**
     * Re-renders the selected field's input against the current format scripts.
     *
     * The dialog commit replaces the actions on the field model; the runtime only formats the
     * displayed value on render or on blur. This helper triggers the same re-format as a fresh
     * `updateTextboxProperties` call, without the full property-update pass.
     *
     * @private
     * @param {PdfFormFieldBaseModel} selectedItem - selected field
     * @returns {void}
     */
    FormDesigner.prototype.refreshSelectedFieldDisplay = function (selectedItem) {
        if (!selectedItem) {
            return;
        }
        var target = document.getElementById(selectedItem.id);
        if (!target) {
            return;
        }
        if (target.classList && target.classList.contains('e-pv-datetime-composite')) {
            target = target.querySelector('.e-pv-formfield-input') || target;
        }
        // Reset af cache so the next blur rebuilds; the rendered value updates immediately.
        delete target.dataset.afLast;
        delete target.dataset.afDisplay;
        this.applyProgrammaticAfValue(target, selectedItem);
    };
    /**
     * Re-applies the current format to every other field that shares `selectedItem.name`.
     *
     * The runtime formats the visible value on render via `applyProgrammaticAfValue`; this
     * helper only triggers a re-render so the peers pick up the new actions on the field
     * model.
     *
     * @private
     * @param {PdfFormFieldBaseModel} selectedItem - selected field
     * @returns {void}
     */
    FormDesigner.prototype.refreshSameNameFormatPeers = function (selectedItem) {
        if (!selectedItem || !this.pdfViewer.nameTable) {
            return;
        }
        var name = selectedItem.name;
        if (!name) {
            return;
        }
        var table = this.pdfViewer.nameTable;
        for (var key in table) {
            if (Object.prototype.hasOwnProperty.call(table, key)) {
                // The key comes from the own keys of the name table, so the lookup
                // cannot reach a property outside the table.
                // eslint-disable-next-line security/detect-object-injection
                var peer = table[key];
                if (peer && peer.name === name && peer !== selectedItem) {
                    // Resolve the actual text input: peer.id points to the input for plain
                    // text boxes but to the composite wrapper for date/time fields. Drill
                    // through the wrapper so applyProgrammaticAfValue sees a real input.
                    var target = document.getElementById(peer.id);
                    if (target && target.classList && target.classList.contains('e-pv-datetime-composite')) {
                        target = target.querySelector('.e-pv-formfield-input') || target;
                    }
                    if (target) {
                        this.applyProgrammaticAfValue(target, peer);
                    }
                }
            }
        }
    };
    /**
     * Applies Format tab Type/actions.format on OK for isDateField textboxes.
     *
     * @param {PdfFormFieldBaseModel} selectedItem - selected field
     * @param {number} index - session form field index
     * @param {any} formFieldsData - session JSON array
     * @private
     * @returns {boolean} - true when commit succeeded; false when blocked by validation
     */
    FormDesigner.prototype.applyDateTimeFormatFromDialog = function (selectedItem, index, formFieldsData) {
        if (!selectedItem || !selectedItem.isDateField) {
            return true;
        }
        var fieldType = this.isDateTimeTypeTime() ? 'time' : 'date';
        // Validate Custom format before persisting. Empty / invalid patterns
        // must not be committed; the dialog stays open so the user can fix it.
        var selectedFormat = this.formFieldDateTimeFormat
            ? String(this.formFieldDateTimeFormat.value || '') : '';
        if (selectedFormat === FormDesigner.customFormatLabel) {
            var custom = this.formFieldDateTimeCustom && this.formFieldDateTimeCustom.element
                ? String(this.formFieldDateTimeCustom.element.value || '').trim() : '';
            if (!this.isValidDateTimeCustomFormat(custom, fieldType)) {
                // Surface the validation UI in case the user clicked OK without
                // blurring the Custom input (and therefore missed the live flag).
                this.setDateTimeCustomFormatValidationUi(false, fieldType);
                this.isDateTimeCustomFormatCommitBlocked = true;
                return false;
            }
        }
        this.isDateTimeCustomFormatCommitBlocked = false;
        var pattern = this.resolveDateTimeFormatPatternFromUi();
        var script = this.buildDateTimeFormatScript(pattern, fieldType);
        // The legacy `type` field has been removed; the format script alone
        // is the source of truth for date vs time, so only actions need to
        // be persisted on selectedItem.
        selectedItem.actions = {
            format: { script: script }
        };
        if (index > -1 && formFieldsData && formFieldsData[parseInt(index.toString(), 10)]) {
            var sessionFormField = formFieldsData[parseInt(index.toString(), 10)].FormField;
            sessionFormField['actions'] = selectedItem.actions;
            var baseCollection = this.pdfViewerBase.formFieldCollection[parseInt(index.toString(), 10)];
            if (baseCollection && baseCollection.FormField) {
                var collectionFormField = baseCollection.FormField;
                collectionFormField['actions'] = selectedItem.actions;
            }
        }
        var nameKey = selectedItem.id ? selectedItem.id.split('_')[0] : '';
        // eslint-disable-next-line security/detect-object-injection
        if (nameKey && this.pdfViewer.nameTable[nameKey]) {
            // eslint-disable-next-line security/detect-object-injection
            this.pdfViewer.nameTable[nameKey].actions = selectedItem.actions;
        }
        // Refresh picker icon/native type when composite is present; keep value string.
        var contentRoot = document.getElementById(selectedItem.id + '_content_html_element');
        if (contentRoot) {
            var icon = contentRoot.querySelector('.e-pv-datetime-calendar-icon, .e-pv-datetime-clock-icon');
            if (icon) {
                icon.className = fieldType === 'time'
                    ? 'e-pv-datetime-clock-icon e-pv-icon'
                    : 'e-pv-datetime-calendar-icon e-pv-icon';
            }
            var nativePicker = contentRoot.querySelector('.e-pv-datetime-native-picker');
            if (nativePicker) {
                try {
                    nativePicker.type = this.inferNativeDateTimePicker(selectedItem);
                }
                catch (e) {
                    // Keep previous native type if browser rejects switch.
                }
            }
            // R-FIX-DTP-02: keep placeholder in sync with the format the user just chose.
            var textInput = contentRoot.querySelector('.e-pv-datetime-text');
            if (textInput) {
                var livePattern = this.parseDateTimeFormatPattern(selectedItem) || 'm/d/yy';
                textInput.setAttribute('placeholder', livePattern);
            }
        }
        return true;
    };
    FormDesigner.prototype.thicknessPropertyDropDownOpen = function (args) {
        this.calculatePropertiesPopupPosition(args);
    };
    FormDesigner.prototype.calculatePropertiesPopupPosition = function (args) {
        var popup = args.element.parentElement;
        var dialogRect = (document.getElementById(this.pdfViewer.element.id + '_properties_window').getBoundingClientRect());
        var popupRect = popup.getBoundingClientRect();
        if (popupRect.right > dialogRect.right - 10) {
            popup.style.left = (parseFloat(popup.style.left) - (popupRect.right - dialogRect.right + 10)) + 'px';
        }
    };
    FormDesigner.prototype.thicknessChange = function (args) {
        if (this.pdfViewer.selectedItems.formFields.length === 1) {
            this.formFieldBorderWidth = args.value.toString();
            this.updateThicknessIndicator();
        }
    };
    FormDesigner.prototype.thicknessDropDownBeforeOpen = function () {
        if (this.pdfViewer.selectedItems.formFields.length === 1) {
            this.formFieldBorderWidth = this.pdfViewer.selectedItems.formFields[0].thickness.toString();
            this.thicknessSlider.value = this.pdfViewer.selectedItems.formFields[0].thickness;
        }
        this.updateThicknessIndicator();
    };
    FormDesigner.prototype.updateThicknessIndicator = function () {
        this.thicknessIndicator.textContent = this.thicknessSlider.value + ' pt';
    };
    FormDesigner.prototype.createOptionProperties = function () {
        var _this = this;
        var elementID = this.pdfViewer.element.id;
        var optionPropertiesDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: elementID + '_option_prop_appearance' });
        var listItemAddContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-list-add-div' });
        var formFieldListItemMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-list-item-main-div' });
        this.createLabelElement(this.pdfViewer.localeObj.getConstant('List Item'), formFieldListItemMainDiv, true, 'e-pv-properties-formfield-label', elementID + '_properties_formfield_listitem');
        var formFieldListItemDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-list-item-edit-prop' });
        var formFieldListItemContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-list-item-input e-input' });
        formFieldListItemContainer.setAttribute('aria-label', 'Item Name');
        formFieldListItemContainer.addEventListener('keyup', function (args) {
            _this.formFieldAddButton.disabled = true;
            var nameText = args.target.value;
            _this.formFieldListItemName.value = nameText;
            if (_this.formFieldExportValueBox) {
                _this.formFieldExportValueBox.value = nameText;
                _this.formFieldExportValueBox.dataBind();
            }
            if (nameText) {
                if (_this.formFieldListItemCollection.length > 0) {
                    var exists = false;
                    for (var i = 0; i < _this.formFieldListItemCollection.length; i++) {
                        if (_this.formFieldListItemCollection[i] === nameText) {
                            exists = true;
                            break;
                        }
                    }
                    _this.formFieldAddButton.disabled = exists;
                    _this.formFieldAddButton.dataBind();
                }
                else {
                    _this.formFieldAddButton.disabled = false;
                    _this.formFieldAddButton.dataBind();
                }
            }
        });
        formFieldListItemDiv.appendChild(formFieldListItemContainer);
        formFieldListItemMainDiv.appendChild(formFieldListItemDiv);
        this.formFieldListItemName = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({ type: 'text', cssClass: 'e-pv-properties-formfield-listitem' }, formFieldListItemContainer);
        listItemAddContainer.appendChild(formFieldListItemMainDiv);
        optionPropertiesDiv.appendChild(listItemAddContainer);
        var buttonDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-list-btn-div' });
        var buttonAddInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('button', { className: 'e-btn' });
        buttonAddInput.addEventListener('click', this.addListItemOnClick.bind(this));
        buttonDiv.appendChild(buttonAddInput);
        this.formFieldAddButton = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .Button */ .$n({ content: this.pdfViewer.localeObj.getConstant('Add'), disabled: true, cssClass: 'e-pv-properties-dropdown-btn' }, buttonAddInput);
        listItemAddContainer.appendChild(buttonDiv);
        var exportValueContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-export-value-div' });
        var formFieldexportValueMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-export-value-main-div' });
        this.createLabelElement(this.pdfViewer.localeObj.getConstant('Export Value'), formFieldexportValueMainDiv, true, 'e-pv-properties-formfield-label', elementID + '_properties_formfield_exportValue');
        var formFieldExportItemDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-export-value-edit-prop' });
        var formFieldExportItemContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-export-value-input e-input' });
        formFieldExportItemContainer.setAttribute('aria-label', 'Item Value');
        formFieldExportItemDiv.appendChild(formFieldExportItemContainer);
        formFieldexportValueMainDiv.appendChild(formFieldExportItemDiv);
        this.formFieldExportValueBox = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({ type: 'text', cssClass: 'e-pv-properties-formfield-exportvalue' }, formFieldExportItemContainer);
        exportValueContainer.appendChild(formFieldexportValueMainDiv);
        optionPropertiesDiv.appendChild(exportValueContainer);
        var dropdownListItemContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-option-dropdown-list-div' });
        var formFieldDropdownListMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-option-dropdown-list-item-div' });
        var selectedElement = this.pdfViewer.selectedItems.formFields[0];
        if (selectedElement.formFieldAnnotationType === 'DropdownList') {
            this.createLabelElement(this.pdfViewer.localeObj.getConstant('Dropdown Item List'), formFieldDropdownListMainDiv, true, 'e-pv-properties-formfield-label', elementID + '_properties_formfield_dropdown_listitem');
        }
        else {
            this.createLabelElement(this.pdfViewer.localeObj.getConstant('List Box Item List'), formFieldDropdownListMainDiv, true, 'e-pv-properties-formfield-label', elementID + '_properties_formfield_dropdown_listitem');
        }
        dropdownListItemContainer.appendChild(formFieldDropdownListMainDiv);
        var btnTextAreaContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-btn-textarea-container' });
        var textAreaContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-formfield-textarea', styles: 'width:300px;height:123px;border:1px solid #E0E0E0;margin-right:15px;overflow:auto' });
        var listElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('ul', { id: this.pdfViewer.element.id + '_ul_list_item', className: 'e-pv-form-designer-ul-list-items' });
        var listCount = this.createListElement(listElement);
        textAreaContainer.appendChild(listElement);
        btnTextAreaContainer.appendChild(textAreaContainer);
        var buttonGroup = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-group-btn-div' });
        var deleteButtonDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-delete-btn-div' });
        var buttonDeleteInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('button', { className: 'e-btn' });
        buttonDeleteInput.addEventListener('click', this.deleteListItem.bind(this));
        deleteButtonDiv.appendChild(buttonDeleteInput);
        this.formFieldDeleteButton = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .Button */ .$n({ content: this.pdfViewer.localeObj.getConstant('Delete Item'), disabled: listCount > 0 ? false : true, cssClass: 'e-pv-properties-dropdown-btn' }, buttonDeleteInput);
        buttonGroup.appendChild(deleteButtonDiv);
        var upButtonDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-up-btn-div' });
        var buttonUpInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('button', { className: 'e-btn' });
        buttonUpInput.addEventListener('click', this.moveUpListItem.bind(this));
        upButtonDiv.appendChild(buttonUpInput);
        this.formFieldUpButton = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .Button */ .$n({ content: this.pdfViewer.localeObj.getConstant('Up'), disabled: listCount > 1 ? false : true, cssClass: 'e-pv-properties-dropdown-btn' }, buttonUpInput);
        buttonGroup.appendChild(upButtonDiv);
        var downButtonDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-down-btn-div' });
        var buttonDownInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('button', { className: 'e-btn' });
        buttonDownInput.addEventListener('click', this.moveDownListItem.bind(this));
        downButtonDiv.appendChild(buttonDownInput);
        this.formFieldDownButton = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .Button */ .$n({ content: this.pdfViewer.localeObj.getConstant('Down'), disabled: true, cssClass: 'e-pv-properties-dropdown-btn' }, buttonDownInput);
        buttonGroup.appendChild(downButtonDiv);
        btnTextAreaContainer.appendChild(buttonGroup);
        dropdownListItemContainer.appendChild(btnTextAreaContainer);
        optionPropertiesDiv.appendChild(dropdownListItemContainer);
        return optionPropertiesDiv;
    };
    /**
     * Builds the Barcode tab for the property dialog.
     * Layout: Barcode Type (full row), Foreground/Background colors (row),
     * X Dimension (row), Border / Thickness (row), Error Correction (row).
     * @private
     * @returns {HTMLElement} - barcode tab content host
     */
    FormDesigner.prototype.createBarcodeProperties = function () {
        var selectedItem = this.pdfViewer.selectedItems.formFields
            ? this.pdfViewer.selectedItems.formFields[0] : null;
        var elementID = this.pdfViewer.element.id;
        var barcodeDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: elementID + '_barcode_prop_appearance' });
        var styleContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-barcode-style-prop' });
        barcodeDiv.appendChild(styleContainer);
        var typeMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-barcode-type-main-div' });
        var typeEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-barcode-type-edit-prop' });
        var typeInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-barcode-type e-input' });
        typeEditDiv.appendChild(typeInput);
        typeMainDiv.appendChild(typeEditDiv);
        styleContainer.appendChild(typeMainDiv);
        var currentType = (selectedItem && selectedItem.symbology) ? selectedItem.symbology : 'PDF417';
        var typeDataSource = [
            { text: this.pdfViewer.localeObj.getConstant('PDF417'), value: 'PDF417' },
            { text: this.pdfViewer.localeObj.getConstant('QRCode'), value: 'QRCode' },
            { text: this.pdfViewer.localeObj.getConstant('DataMatrix'), value: 'DataMatrix' }
        ];
        this.barcodeSymbologyDropDown = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: typeDataSource,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Barcode Type'),
            value: currentType,
            cssClass: 'e-pv-properties-formfield-barcodetype',
            change: this.onBarcodeSymbologyChange.bind(this)
        }, typeInput);
        var barcodeStyleContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-barcode-edit-prop' });
        styleContainer.appendChild(barcodeStyleContainer);
        var xDimensionMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-xdimension-main-div' });
        var xDimensionEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-xdimension-edit-prop' });
        var xDimensionInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-barcode-xdimension e-input' });
        xDimensionEditDiv.appendChild(xDimensionInput);
        xDimensionMainDiv.appendChild(xDimensionEditDiv);
        barcodeStyleContainer.appendChild(xDimensionMainDiv);
        var xDimValue = (selectedItem && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(selectedItem.xDimension)) ? selectedItem.xDimension : 4;
        this.barcodeXDimensionInput = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .NumericTextBox */ .uI({
            format: 'n',
            value: xDimValue,
            min: 1,
            max: 12,
            step: 1,
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('X Dimension'),
            cssClass: 'e-pv-properties-formfield-barcodedimension'
        }, xDimensionInput);
        var ecMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-eclevel-main-div' });
        var ecEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-eclevel-edit-prop' });
        var ecInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-barcode-eclevel e-input' });
        ecEditDiv.appendChild(ecInput);
        ecMainDiv.appendChild(ecEditDiv);
        barcodeStyleContainer.appendChild(ecMainDiv);
        var symbologyForEc = (selectedItem && selectedItem.symbology) ? selectedItem.symbology : 'PDF417';
        var isQr = symbologyForEc === 'QRCode';
        var ecDataSource = isQr ? [
            { text: this.pdfViewer.localeObj.getConstant('Low'), value: 'Low' },
            { text: this.pdfViewer.localeObj.getConstant('Medium'), value: 'Medium' },
            { text: this.pdfViewer.localeObj.getConstant('Quartile'), value: 'Quartile' },
            { text: this.pdfViewer.localeObj.getConstant('High'), value: 'High' }
        ] : this.getBarcodeLevelDataSource();
        var storedEc = (selectedItem && selectedItem.errorCorrectionLevel) ? selectedItem.errorCorrectionLevel : '';
        var initialEc = storedEc || (isQr ? 'Medium' : 'Level5');
        this.barcodeErrorCorrectionDropDown = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: ecDataSource,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Error Correction Level'),
            value: initialEc,
            enabled: !isQr && symbologyForEc === 'DataMatrix' ? false : true,
            cssClass: 'e-pv-properties-formfield-barcodeec'
        }, ecInput);
        var compressMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-barcode-compress-main-div' });
        var compressContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-barcode-compress-checkbox' });
        compressMainDiv.appendChild(compressContainer);
        styleContainer.appendChild(compressMainDiv);
        this.barcodeCompressDataCheck = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV({
            label: this.pdfViewer.localeObj.getConstant('Compress Data Before Encoding to Barcode'),
            checked: !!(selectedItem && selectedItem.compressData === true),
            cssClass: 'e-pv-properties-formfield-barcodecompress'
        }, compressContainer);
        return barcodeDiv;
    };
    FormDesigner.prototype.getBarcodeLevelDataSource = function () {
        var levelText = this.pdfViewer.localeObj.getConstant('Level');
        return Array.from({ length: 9 }, function (_item, index) { return ({
            text: levelText + index,
            value: 'Level' + index
        }); });
    };
    /**
     * Builds the Options tab for the barcode property dialog.
     *
     * Layout: Value Format (TabDelimited / Xml / CustomValue), Source Fields
     * multi-select, Custom Value text box, Include Field Names and Compress Data.
     * @private
     * @returns {HTMLElement} - barcode options tab content host
     */
    FormDesigner.prototype.createBarcodeOptionsProperties = function () {
        var selectedItem = this.pdfViewer.selectedItems.formFields
            ? this.pdfViewer.selectedItems.formFields[0] : null;
        var elementID = this.pdfViewer.element.id;
        var optionDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: elementID + '_barcode_option_prop_appearance' });
        var styleContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-barcode-option-prop' });
        optionDiv.appendChild(styleContainer);
        var formatMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-barcode-value-source-main-div' });
        var formatEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-barcode-value-source-edit-prop' });
        var formatInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-barcode-value-format e-input' });
        formatEditDiv.appendChild(formatInput);
        formatMainDiv.appendChild(formatEditDiv);
        styleContainer.appendChild(formatMainDiv);
        this.barcodeValueFormatHost = formatMainDiv;
        var formatDataSource = [
            { text: this.pdfViewer.localeObj.getConstant('Tab Delimited'), value: 'TabDelimited' },
            { text: this.pdfViewer.localeObj.getConstant('Xml'), value: 'Xml' },
            { text: this.pdfViewer.localeObj.getConstant('Custom Value'), value: 'CustomValue' }
        ];
        var initialValueFormat = (selectedItem && selectedItem.valueFormat) ? selectedItem.valueFormat : 'TabDelimited';
        this.barcodeValueFormatDropDown = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownList */ .O8({
            dataSource: formatDataSource,
            fields: { text: 'text', value: 'value' },
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Encode'),
            value: initialValueFormat,
            cssClass: 'e-pv-properties-formfield-barcodevaluesource',
            change: this.onBarcodeValueFormatChange.bind(this)
        }, formatInput);
        var linkedMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-barcode-linkedfields-main-div' });
        var linkedEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-barcode-linkedfields-edit-prop' });
        var linkedInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-barcode-sourcefields e-input' });
        linkedEditDiv.appendChild(linkedInput);
        linkedMainDiv.appendChild(linkedEditDiv);
        styleContainer.appendChild(linkedMainDiv);
        var sourceFieldNames = (this.collectAvailableFormFieldNames() || []).filter(function (name) {
            return !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(name) && name !== '';
        });
        var initialFields = (selectedItem && Array.isArray(selectedItem.fields)) ? selectedItem.fields : [];
        this.barcodeSourceFieldsMultiSelect = new _syncfusion_ej2_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .MultiSelect */ .KF({
            dataSource: sourceFieldNames,
            value: initialFields,
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Select Field for Calculation'),
            mode: 'CheckBox',
            cssClass: 'e-pv-properties-formfield-barcodesourcefields',
            showSelectAll: true,
            allowFiltering: false
        }, linkedInput);
        this.barcodeSourceFieldsHost = linkedMainDiv;
        var customValueMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-barcode-value-main-div' });
        var customValueEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-barcode-value-edit-prop' });
        var customValueInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-barcode-customvalue e-input' });
        customValueEditDiv.appendChild(customValueInput);
        customValueMainDiv.appendChild(customValueEditDiv);
        styleContainer.appendChild(customValueMainDiv);
        var initialCustomValue = (selectedItem && selectedItem.customValue) ? selectedItem.customValue : '';
        this.barcodeCustomValueTextBox = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({
            type: 'text',
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Custom Value'),
            value: initialCustomValue,
            cssClass: 'e-pv-properties-formfield-barcodecustomvalue'
        }, customValueInput);
        this.barcodeCustomValueHost = customValueMainDiv;
        var includeNamesMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-barcode-includenames-main-div' });
        var includeNamesContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-barcode-includenames-checkbox' });
        includeNamesMainDiv.appendChild(includeNamesContainer);
        styleContainer.appendChild(includeNamesMainDiv);
        this.barcodeIncludeFieldNamesHost = includeNamesMainDiv;
        this.barcodeIncludeFieldNamesCheck = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_7__/* .CheckBox */ .oV({
            label: this.pdfViewer.localeObj.getConstant('Include Field Names'),
            checked: !selectedItem || selectedItem.includeFieldNames !== false,
            cssClass: 'e-pv-properties-formfield-barcodeincludenames'
        }, includeNamesContainer);
        // Reference (PDF file name default) — bound to the caption setting.
        var referenceMainDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-form-field-barcode-reference-main-div' });
        var referenceEditDiv = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-properties-barcode-reference-edit-prop' });
        var referenceInput = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { className: 'e-pv-properties-barcode-reference e-input' });
        referenceEditDiv.appendChild(referenceInput);
        referenceMainDiv.appendChild(referenceEditDiv);
        styleContainer.appendChild(referenceMainDiv);
        var initialReference = (selectedItem && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(selectedItem.caption)) ? selectedItem.caption : '';
        this.barcodeCaptionTextBox = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .TextBox */ .fI({
            type: 'text',
            floatLabelType: 'Always',
            placeholder: this.pdfViewer.localeObj.getConstant('Reference'),
            value: initialReference,
            cssClass: 'e-pv-properties-formfield-barcodecaption'
        }, referenceInput);
        this.applyBarcodeValueFormatState(initialValueFormat);
        return optionDiv;
    };
    FormDesigner.prototype.applyBarcodeValueFormatState = function (format) {
        var isCustom = format === 'CustomValue';
        var isXml = format === 'Xml';
        this.setBarcodeHostEnabled(this.barcodeCustomValueHost, isCustom);
        this.setBarcodeHostEnabled(this.barcodeSourceFieldsHost, !isCustom);
        this.setBarcodeHostEnabled(this.barcodeIncludeFieldNamesHost, !isCustom);
        if (this.barcodeCustomValueTextBox) {
            this.barcodeCustomValueTextBox.enabled = isCustom;
        }
        if (this.barcodeSourceFieldsMultiSelect) {
            this.barcodeSourceFieldsMultiSelect.enabled = !isCustom;
        }
        if (this.barcodeIncludeFieldNamesCheck) {
            // Xml forces Include Field Names to true (and disables the control).
            // TabDelimited keeps the default (checked + enabled).
            // CustomValue hides the host entirely.
            this.barcodeIncludeFieldNamesCheck.disabled = isCustom || isXml;
            this.barcodeIncludeFieldNamesCheck.checked = !isCustom;
        }
    };
    FormDesigner.prototype.setBarcodeHostEnabled = function (host, visible) {
        if (!host) {
            return;
        }
        host.style.display = visible ? 'block' : 'none';
        host.style.opacity = visible ? '1' : '0.5';
        host.style.pointerEvents = visible ? 'auto' : 'none';
    };
    FormDesigner.prototype.onBarcodeValueFormatChange = function (args) {
        var value = args && args.value ? args.value : (this.barcodeValueFormatDropDown &&
            this.barcodeValueFormatDropDown.value);
        this.applyBarcodeValueFormatState(value);
    };
    FormDesigner.prototype.onBarcodeSymbologyChange = function (args) {
        var symbology = args && args.value ? args.value
            : (this.barcodeSymbologyDropDown && this.barcodeSymbologyDropDown.value);
        if (!this.barcodeErrorCorrectionDropDown) {
            return;
        }
        if (symbology === 'QRCode') {
            this.barcodeErrorCorrectionDropDown.dataSource = [
                { text: this.pdfViewer.localeObj.getConstant('Low'), value: 'Low' },
                { text: this.pdfViewer.localeObj.getConstant('Medium'), value: 'Medium' },
                { text: this.pdfViewer.localeObj.getConstant('Quartile'), value: 'Quartile' },
                { text: this.pdfViewer.localeObj.getConstant('High'), value: 'High' }
            ];
            this.barcodeErrorCorrectionDropDown.enabled = true;
            this.barcodeErrorCorrectionDropDown.value = 'Medium';
        }
        else if (symbology === 'DataMatrix') {
            this.barcodeErrorCorrectionDropDown.enabled = false;
        }
        else {
            this.barcodeErrorCorrectionDropDown.enabled = true;
            this.barcodeErrorCorrectionDropDown.dataSource = this.getBarcodeLevelDataSource();
            this.barcodeErrorCorrectionDropDown.value = 'Level5';
        }
        this.barcodeErrorCorrectionDropDown.dataBind();
    };
    FormDesigner.prototype.collectAvailableFormFieldNames = function () {
        var names = [];
        if (this.pdfViewerBase && this.pdfViewerBase.formFieldCollection) {
            var current = this.pdfViewer.selectedItems
                && this.pdfViewer.selectedItems.formFields ? this.pdfViewer.selectedItems.formFields[0] : null;
            var currentName = current ? current.name : '';
            // Barcode, signature, and initial fields carry no user-entered value and
            // must not appear as a source of the barcode multi-box.
            var allowedFieldTypes = ['Textbox', 'PasswordField', 'Checkbox', 'RadioButton', 'DropdownList', 'ListBox'];
            for (var i = 0; i < this.pdfViewerBase.formFieldCollection.length; i++) {
                var entry = this.pdfViewerBase.formFieldCollection[parseInt(i.toString(), 10)];
                var fieldName = entry && entry.FormField ? entry.FormField.name : '';
                var fieldType = entry && entry.FormField ? entry.FormField.formFieldAnnotationType : '';
                if (fieldName && fieldName !== currentName && allowedFieldTypes.indexOf(fieldType) !== -1) {
                    names.push(fieldName);
                }
            }
        }
        return names;
    };
    FormDesigner.prototype.addListItemOnClick = function () {
        var itemName = (this.formFieldListItemName && this.formFieldListItemName.value || '').trim();
        var itemValue = (this.formFieldExportValueBox && this.formFieldExportValueBox.value || itemName).trim();
        if (!itemName) {
            return;
        }
        this.formFieldListItemCollection.push(itemName);
        var ulElement = document.getElementById(this.pdfViewer.element.id + '_ul_list_item');
        if (ulElement.children && ulElement.children.length > 0) {
            for (var i = 0; i < ulElement.children.length; i++) {
                var element = ulElement.children[parseInt(i.toString(), 10)];
                if (element.classList.contains('e-pv-li-select')) {
                    element.classList.remove('e-pv-li-select');
                }
            }
        }
        var createLiElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('li', { className: 'e-pv-formfield-li-element' });
        createLiElement.addEventListener('click', this.listItemOnClick.bind(this));
        createLiElement.innerHTML = itemName;
        createLiElement.setAttribute('data-value', itemValue);
        createLiElement.classList.add('e-pv-li-select');
        ulElement.appendChild(createLiElement);
        this.formFieldDeleteButton.disabled = false;
        this.formFieldAddButton.disabled = true;
        if (createLiElement.previousElementSibling) {
            this.formFieldUpButton.disabled = false;
            this.formFieldUpButton.dataBind();
        }
        if (!createLiElement.nextElementSibling) {
            this.formFieldDownButton.disabled = true;
            this.formFieldDownButton.dataBind();
        }
        this.formFieldAddButton.dataBind();
        this.formFieldDeleteButton.dataBind();
    };
    FormDesigner.prototype.listItemOnClick = function (args) {
        var ulElement = document.getElementById(this.pdfViewer.element.id + '_ul_list_item');
        if (ulElement.children && ulElement.children.length > 0) {
            for (var i = 0; i < ulElement.children.length; i++) {
                var element = ulElement.children[parseInt(i.toString(), 10)];
                if (element.classList.contains('e-pv-li-select')) {
                    element.classList.remove('e-pv-li-select');
                }
            }
        }
        if (args.target) {
            args.target.classList.add('e-pv-li-select');
        }
        if (args.target.nextElementSibling) {
            this.formFieldDownButton.disabled = false;
        }
        else {
            this.formFieldDownButton.disabled = true;
        }
        if (args.target.previousElementSibling) {
            this.formFieldUpButton.disabled = false;
        }
        else {
            this.formFieldUpButton.disabled = true;
        }
        this.formFieldDownButton.dataBind();
        this.formFieldUpButton.dataBind();
    };
    FormDesigner.prototype.deleteListItem = function () {
        var ulElement = document.getElementById(this.pdfViewer.element.id + '_ul_list_item');
        if (ulElement.children && ulElement.children.length > 0) {
            for (var i = 0; i < ulElement.children.length; i++) {
                var element = ulElement.children[parseInt(i.toString(), 10)];
                if (element.classList.contains('e-pv-li-select')) {
                    element.classList.remove('e-pv-li-select');
                    this.formFieldListItemCollection.splice(i, 1);
                    if (element.previousElementSibling) {
                        element.previousElementSibling.classList.add('e-pv-li-select');
                        if (!element.previousElementSibling.previousElementSibling) {
                            this.formFieldUpButton.disabled = true;
                            this.formFieldUpButton.dataBind();
                        }
                    }
                    else if (element.nextElementSibling) {
                        element.nextElementSibling.classList.add('e-pv-li-select');
                        if (!element.nextElementSibling.nextElementSibling) {
                            this.formFieldDownButton.disabled = true;
                            this.formFieldDownButton.dataBind();
                        }
                    }
                    element.remove();
                }
            }
        }
        if (ulElement.children && ulElement.children.length === 0) {
            this.formFieldDeleteButton.disabled = true;
            this.formFieldUpButton.disabled = true;
            this.formFieldDownButton.disabled = true;
        }
        if (ulElement.children && ulElement.children.length === 1) {
            this.formFieldDeleteButton.disabled = false;
            this.formFieldUpButton.disabled = true;
            this.formFieldDownButton.disabled = true;
        }
        this.formFieldDeleteButton.dataBind();
        this.formFieldUpButton.dataBind();
        this.formFieldDownButton.dataBind();
    };
    FormDesigner.prototype.moveUpListItem = function () {
        var ulElement = document.getElementById(this.pdfViewer.element.id + '_ul_list_item');
        if (ulElement.children && ulElement.children.length > 0) {
            for (var i = 0; i < ulElement.children.length; i++) {
                var element = ulElement.children[parseInt(i.toString(), 10)];
                if (element.classList.contains('e-pv-li-select')) {
                    if (element.previousElementSibling) {
                        element.parentNode.insertBefore(element, element.previousElementSibling);
                        if (!element.previousElementSibling) {
                            this.formFieldUpButton.disabled = true;
                        }
                    }
                    else {
                        this.formFieldUpButton.disabled = true;
                    }
                    this.formFieldUpButton.dataBind();
                    if (element.nextElementSibling) {
                        this.formFieldDownButton.disabled = false;
                        this.formFieldDownButton.dataBind();
                    }
                }
            }
        }
    };
    FormDesigner.prototype.moveDownListItem = function () {
        var element;
        var ulElement = document.getElementById(this.pdfViewer.element.id + '_ul_list_item');
        if (ulElement.children && ulElement.children.length > 0) {
            for (var i = 0; i < ulElement.children.length; i++) {
                element = ulElement.children[parseInt(i.toString(), 10)];
                if (element.classList.contains('e-pv-li-select')) {
                    if (element.nextElementSibling) {
                        element.parentNode.insertBefore(element.nextElementSibling, element);
                        break;
                    }
                    else {
                        this.formFieldDownButton.disabled = true;
                    }
                }
            }
        }
        if (!element.nextElementSibling) {
            this.formFieldDownButton.disabled = true;
            this.formFieldDownButton.dataBind();
        }
        if (element.previousElementSibling) {
            this.formFieldUpButton.disabled = false;
            this.formFieldUpButton.dataBind();
        }
    };
    FormDesigner.prototype.createListElement = function (ulElement) {
        var selectedElement = this.pdfViewer.selectedItems.formFields[0];
        if (selectedElement) {
            if (selectedElement.options && selectedElement.options.length > 0) {
                for (var i = 0; i < selectedElement.options.length; i++) {
                    var opt = selectedElement.options[parseInt(i.toString(), 10)];
                    var createLiElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('li', { className: 'e-pv-formfield-li-element' });
                    createLiElement.addEventListener('click', this.listItemOnClick.bind(this));
                    createLiElement.addEventListener('focus', this.focusFormField.bind(this));
                    createLiElement.addEventListener('blur', this.blurFormField.bind(this));
                    createLiElement.innerHTML = opt.itemName;
                    createLiElement.setAttribute('data-value', opt.itemValue);
                    ulElement.appendChild(createLiElement);
                }
                ulElement.children[ulElement.children.length - 1].classList.add('e-pv-li-select');
            }
        }
        return ulElement.children.length;
    };
    FormDesigner.prototype.createThicknessSlider = function (idString) {
        var outerContainer = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { className: 'e-pv-annotation-thickness-popup-container' });
        document.body.appendChild(outerContainer);
        var label = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('span', { id: idString + '_label', className: 'e-pv-annotation-thickness-label' });
        label.textContent = this.pdfViewer.localeObj.getConstant('Line Thickness');
        var sliderElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: idString + '_slider' });
        this.thicknessSlider = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .Slider */ .Ap({ type: 'MinRange', cssClass: 'e-pv-annotation-thickness-slider', max: 12, min: 0 });
        this.thicknessIndicator = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: idString + '_thickness_indicator', className: 'e-pv-annotation-thickness-indicator' });
        this.thicknessIndicator.textContent = '0 pt';
        if (!this.pdfViewer.enableRtl) {
            outerContainer.appendChild(label);
            outerContainer.appendChild(sliderElement);
            this.thicknessSlider.appendTo(sliderElement);
            outerContainer.appendChild(this.thicknessIndicator);
        }
        else {
            outerContainer.appendChild(this.thicknessIndicator);
            outerContainer.appendChild(sliderElement);
            this.thicknessSlider.enableRtl = true;
            this.thicknessSlider.appendTo(sliderElement);
            outerContainer.appendChild(label);
        }
        this.thicknessSlider.element.parentElement.classList.add('e-pv-annotation-thickness-slider-container');
        return outerContainer;
    };
    FormDesigner.prototype.createColorPicker = function (idString, color) {
        var inputElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('input', { id: idString + '_target' });
        document.body.appendChild(inputElement);
        var colorPicker = new _syncfusion_ej2_inputs__WEBPACK_IMPORTED_MODULE_5__/* .ColorPicker */ .sk({
            inline: true, mode: 'Palette', cssClass: 'e-show-value', enableOpacity: false,
            value: color, showButtons: false, modeSwitcher: false
        });
        if (this.pdfViewer.enableRtl) {
            colorPicker.enableRtl = true;
        }
        colorPicker.appendTo(inputElement);
        return colorPicker;
    };
    FormDesigner.prototype.fontStyleClicked = function (args) {
        if (args.target) {
            if (args.target.id.indexOf('formField_bold') !== -1) {
                var item = (args.target.id.indexOf('formField_bold_div') !== -1) ? args.target : args.target.parentElement;
                if (item.classList.contains('e-pv-li-select')) {
                    this.isBold = true;
                }
                this.isBold = !this.isBold;
                if (this.isBold) {
                    this.formFieldBold = 'bold';
                    item.classList.add('e-pv-li-select');
                }
                else {
                    this.formFieldBold = 'normal';
                    item.classList.remove('e-pv-li-select');
                }
            }
            else if (args.target.id.indexOf('formField_italic') !== -1) {
                var item = (args.target.id.indexOf('formField_italic_div') !== -1) ? args.target : args.target.parentElement;
                if (item.classList.contains('e-pv-li-select')) {
                    this.isItalic = true;
                }
                this.isItalic = !this.isItalic;
                if (this.isItalic) {
                    this.formFieldItalic = 'italic';
                    item.classList.add('e-pv-li-select');
                }
                else {
                    this.formFieldItalic = 'normal';
                    item.classList.remove('e-pv-li-select');
                }
            }
            else if (args.target.id.indexOf('formField_underline') !== -1) {
                var item = (args.target.id.indexOf('formField_underline_textinput_div') !== -1) ? args.target : args.target.parentElement;
                if (item.classList.contains('e-pv-li-select')) {
                    this.isUnderline = true;
                }
                this.isUnderline = !this.isUnderline;
                if (this.isUnderline) {
                    this.formFieldUnderline = 'underline';
                    this.isStrikeThrough = false;
                    item.classList.add('e-pv-li-select');
                }
                else {
                    this.formFieldUnderline = 'none';
                    item.classList.remove('e-pv-li-select');
                }
            }
            else if (args.target.id.indexOf('formField_strikeout') !== -1) {
                var item = (args.target.id.indexOf('formField_strikeout_div') !== -1) ? args.target : args.target.parentElement;
                if (item.classList.contains('e-pv-li-select')) {
                    this.isStrikeThrough = true;
                }
                this.isStrikeThrough = !this.isStrikeThrough;
                if (this.isStrikeThrough) {
                    this.formFieldStrikeOut = 'line-through';
                    this.isUnderline = false;
                    item.classList.add('e-pv-li-select');
                }
                else {
                    this.formFieldStrikeOut = 'none';
                    item.classList.remove('e-pv-li-select');
                }
            }
        }
    };
    FormDesigner.prototype.clearFontAlignIconSelection = function (currentElement) {
        for (var i = 0; i < currentElement.children.length; i++) {
            if (currentElement.children[parseInt(i.toString(), 10)].classList.contains('e-pv-li-select')) {
                currentElement.children[parseInt(i.toString(), 10)].classList.remove('e-pv-li-select');
            }
        }
    };
    FormDesigner.prototype.fontAlignClicked = function (args) {
        if (args.target) {
            args.target.classList.remove('e-pv-li-select');
            if (args.target.id.indexOf('_formField_left_align') !== -1) {
                var item = (args.target.id.indexOf('_formField_left_align_div') !== -1) ? args.target : args.target.parentElement;
                this.formFieldAlign = 'left';
                this.clearFontAlignIconSelection(args.currentTarget);
                item.classList.add('e-pv-li-select');
            }
            else if (args.target.id.indexOf('_formField_right_align') !== -1) {
                var item = (args.target.id.indexOf('_formField_right_align_div') !== -1) ? args.target : args.target.parentElement;
                this.formFieldAlign = 'right';
                this.clearFontAlignIconSelection(args.currentTarget);
                item.classList.add('e-pv-li-select');
            }
            else {
                var item = (args.target.id.indexOf('_formField_center_align_div') !== -1) ? args.target : args.target.parentElement;
                this.formFieldAlign = 'center';
                this.clearFontAlignIconSelection(args.currentTarget);
                item.classList.add('e-pv-li-select');
            }
        }
    };
    FormDesigner.prototype.onFontColorChange = function (args) {
        this.fontColorValue = (args.currentValue.hex === '') ? '#ffffff00' : args.currentValue.hex;
        this.updateColorInIcon(this.fontColorElement, this.fontColorValue);
        this.fontColorDropDown.toggle();
    };
    FormDesigner.prototype.onColorPickerChange = function (args) {
        this.backgroundColorValue = (args.currentValue.hex === '') ? '#ffffff00' : args.currentValue.hex;
        this.updateColorInIcon(this.colorDropDownElement, this.backgroundColorValue);
        this.colorDropDown.toggle();
    };
    /**
     * @param {HTMLElement} element - It describes about the element
     * @param {string} color - It describes about the color
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateColorInIcon = function (element, color) {
        element.childNodes[0].style.borderBottomColor = color;
    };
    FormDesigner.prototype.onStrokePickerChange = function (args) {
        this.borderColorValue = (args.currentValue.hex === '') ? '#ffffff00' : args.currentValue.hex;
        this.updateColorInIcon(this.strokeDropDownElement, this.borderColorValue);
        this.strokeDropDown.toggle();
    };
    FormDesigner.prototype.createDropDownButton = function (element, iconClass, target) {
        var popup = document.getElementById(target.id + '-popup');
        if (popup) {
            popup.remove();
        }
        var dropDownButton = new _syncfusion_ej2_splitbuttons__WEBPACK_IMPORTED_MODULE_4__/* .DropDownButton */ .QF({ iconCss: iconClass + ' e-pv-icon', target: target });
        if (this.pdfViewer.enableRtl) {
            dropDownButton.enableRtl = true;
        }
        dropDownButton.appendTo(element);
        return dropDownButton;
    };
    /**
     * @param {string} idString - It describes about the id string
     * @param {string} className - It describes about the class name
     * @param {boolean} isSelectedStyle - It describes about the isSelectedStyle
     * @private
     * @returns {HTMLElement} - html element
     */
    FormDesigner.prototype.addClassFontItem = function (idString, className, isSelectedStyle) {
        var element = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: this.pdfViewer.element.id + idString + '_div' });
        element.classList.add(className + '-div');
        var spanElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('span', { id: this.pdfViewer.element.id + idString + '_span' });
        spanElement.classList.add(className);
        spanElement.classList.add('e-pv-icon');
        switch (className) {
            case 'e-pv-bold-icon':
                this.setToolTip(this.pdfViewer.localeObj.getConstant('Bold'), element);
                break;
            case 'e-pv-italic-icon':
                this.setToolTip(this.pdfViewer.localeObj.getConstant('Italic'), element);
                break;
            case 'e-pv-underlinetext-icon':
                this.setToolTip(this.pdfViewer.localeObj.getConstant('Underlines'), element);
                break;
            case 'e-pv-strikeout-icon':
                this.setToolTip(this.pdfViewer.localeObj.getConstant('Strikethroughs'), element);
                break;
            case 'e-pv-left-align-icon':
                this.setToolTip(this.pdfViewer.localeObj.getConstant('Align left'), element);
                break;
            case 'e-pv-center-align-icon':
                this.setToolTip(this.pdfViewer.localeObj.getConstant('Center'), element);
                break;
            case 'e-pv-right-align-icon':
                this.setToolTip(this.pdfViewer.localeObj.getConstant('Align right'), element);
                break;
        }
        if (isSelectedStyle) {
            element.classList.add('e-pv-li-select');
        }
        element.appendChild(spanElement);
        return element;
    };
    FormDesigner.prototype.createLabelElement = function (labelText, parentElement, isLabelNeeded, className, idString) {
        var container = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: idString + '_container', className: className + '-container' });
        var label = null;
        if (isLabelNeeded) {
            label = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.createElement)('div', { id: idString + '_label', className: className });
            label.textContent = labelText;
            container.appendChild(label);
        }
        parentElement.appendChild(label);
    };
    FormDesigner.prototype.setReadOnlyToFormField = function (selectedItem, isReadOnly) {
        for (var i = 0; i < this.pdfViewer.formFieldCollection.length; i++) {
            var formField = this.pdfViewer.formFieldCollection[parseInt(i.toString(), 10)];
            if (formField.formFieldAnnotationType === selectedItem.formFieldAnnotationType &&
                formField.name === selectedItem.name && (formField.id === selectedItem.id || formField.id + '_content' === selectedItem.id)) {
                formField.isReadonly = isReadOnly;
                switch (formField.formFieldAnnotationType) {
                    case 'Textbox':
                    case 'PasswordField':
                    case 'DropdownList':
                    case 'ListBox':
                    case 'SignatureField':
                    case 'InitialField':
                    case 'BarcodeField':
                    case 'RadioButton': {
                        var inputElement = document.getElementById(formField.id + '_content_html_element').firstElementChild.firstElementChild;
                        this.setReadOnlyToElement(formField, inputElement, isReadOnly);
                        break;
                    }
                    case 'Checkbox': {
                        var checkboxDivElement = document.getElementById(formField.id + '_content_html_element').firstElementChild.firstElementChild.lastElementChild;
                        this.setReadOnlyToElement(formField, checkboxDivElement, isReadOnly);
                        break;
                    }
                    case 'Button': {
                        // I1: designer Read Only must reach button DOM the same way as other types.
                        var buttonElement = null;
                        var buttonHtmlHost = document.getElementById(formField.id + '_content_html_element');
                        if (buttonHtmlHost) {
                            buttonElement = buttonHtmlHost.querySelector('input.e-pv-buttonItem, input[type="button"], button');
                            if (!buttonElement && buttonHtmlHost.firstElementChild) {
                                buttonElement = buttonHtmlHost.firstElementChild.firstElementChild;
                            }
                        }
                        if (buttonElement) {
                            this.setReadOnlyToElement(formField, buttonElement, isReadOnly);
                        }
                        break;
                    }
                }
            }
        }
    };
    /**
     * @param {FormFieldModel[]} signatureFieldCollection - It describes about the signature field collection
     * @private
     * @returns {FormFieldModel[]} - FormFieldModel[]
     */
    FormDesigner.prototype.getFormDesignerSignField = function (signatureFieldCollection) {
        var collectiondata = this.pdfViewer.formFieldCollections;
        var dataCollection;
        for (var i = 0; i < collectiondata.length; i++) {
            dataCollection = collectiondata[parseInt(i.toString(), 10)].type;
            if (dataCollection === 'SignatureField' || dataCollection === 'InitialField') {
                signatureFieldCollection.push(collectiondata[parseInt(i.toString(), 10)]);
            }
        }
        return signatureFieldCollection;
    };
    FormDesigner.prototype.setRequiredToFormField = function (selectedItem, isRequired) {
        for (var i = 0; i < this.pdfViewer.formFieldCollection.length; i++) {
            var formField = this.pdfViewer.formFieldCollection[parseInt(i.toString(), 10)];
            if (formField.formFieldAnnotationType === selectedItem.formFieldAnnotationType &&
                formField.name === selectedItem.name && formField.id === selectedItem.id) {
                formField.isRequired = isRequired;
                switch (formField.formFieldAnnotationType) {
                    case 'Textbox':
                    case 'PasswordField':
                    case 'DropdownList':
                    case 'SignatureField':
                    case 'InitialField':
                    case 'BarcodeField': {
                        var inputElement = document.getElementById(formField.id + '_content_html_element').firstElementChild.firstElementChild;
                        this.setRequiredToElement(formField, inputElement, isRequired);
                        break;
                    }
                    case 'RadioButton': {
                        var radioButtonDivDivElement = document.getElementById(formField.id + '_content_html_element').firstElementChild.firstElementChild.firstElementChild;
                        this.setRequiredToElement(formField, radioButtonDivDivElement, isRequired);
                        this.updateFormFieldCollections(formField);
                        break;
                    }
                    case 'Checkbox': {
                        var checkboxDivElement = document.getElementById(formField.id + '_content_html_element').firstElementChild.firstElementChild.lastElementChild;
                        this.setRequiredToElement(formField, checkboxDivElement, isRequired);
                        break;
                    }
                    default:
                        break;
                }
            }
        }
    };
    // Implemented this method to verify the background color of the selected item. Task: 855151
    FormDesigner.prototype.isTransparentBackground = function (backgroundColor) {
        if (typeof (backgroundColor) === 'object') {
            backgroundColor = JSON.stringify(backgroundColor);
        }
        return backgroundColor === '#00000000' || backgroundColor === 'transparent' || backgroundColor === 'rgba(0,0,0,0)' || backgroundColor === '{"r":0,"g":0,"b":0,"a":0}';
    };
    FormDesigner.prototype.setReadOnlyToElement = function (selectedItem, inputElement, isReadOnly) {
        var fillColor = '#daeaf7ff';
        var color = { r: 218, g: 234, b: 247, a: 100 };
        if (selectedItem.formFieldAnnotationType === 'DropdownList' || selectedItem.formFieldAnnotationType === 'ListBox') {
            inputElement.parentElement.style.backgroundColor = inputElement.style.backgroundColor;
        }
        if (!isReadOnly && inputElement.disabled) {
            inputElement.disabled = false;
        }
        if (isReadOnly) {
            inputElement.disabled = true;
        }
        if (isReadOnly) {
            if (selectedItem.formFieldAnnotationType === 'RadioButton') {
                inputElement.parentElement.style.cursor = 'default';
            }
            else if (selectedItem.formFieldAnnotationType === 'SignatureField' || selectedItem.formFieldAnnotationType === 'InitialField') {
                var thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(selectedItem.thickness) ? 1 : selectedItem.thickness;
                inputElement.parentElement.style.borderWidth = thickness + "px";
            }
            else {
                inputElement.style.cursor = 'default';
            }
        }
        if (isReadOnly && this.isAddFormFieldProgrammatically) {
            this.previousBackgroundColor = selectedItem.backgroundColor;
        }
        if (selectedItem.formFieldAnnotationType === 'RadioButton') {
            inputElement.style.backgroundColor = selectedItem.isReadonly ?
                ((selectedItem.backgroundColor !== fillColor &&
                    JSON.stringify(selectedItem.backgroundColor) !== JSON.stringify(color)) ? selectedItem.backgroundColor : 'transparent') :
                (this.isTransparentBackground(selectedItem.backgroundColor) ?
                    fillColor : selectedItem.backgroundColor);
        }
        else if (selectedItem.formFieldAnnotationType === 'SignatureField' || selectedItem.formFieldAnnotationType === 'InitialField') {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(selectedItem) && selectedItem.value === '') {
                var background = selectedItem.backgroundColor ? selectedItem.backgroundColor : '#FFE48559';
                inputElement.parentElement.style.backgroundColor = isReadOnly ?
                    background : _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_12__/* .PdfViewerUtils */ .A9.setTransparencyToHex(background);
            }
        }
        else {
            inputElement.style.backgroundColor = selectedItem.isReadonly ? (selectedItem.backgroundColor !== fillColor ? selectedItem.backgroundColor : 'transparent') : (this.isTransparentBackground(selectedItem.backgroundColor) ? fillColor : (selectedItem.backgroundColor !== this.previousBackgroundColor) ? selectedItem.backgroundColor : this.previousBackgroundColor);
        }
        // Have configured the backgroundColor of the selectedItem to ensure that transparency is maintained when downloading and loading in the viewer. Task: 855151
        selectedItem.backgroundColor = selectedItem.isReadonly ?
            ((selectedItem.backgroundColor !== fillColor && JSON.stringify(selectedItem.backgroundColor) !== JSON.stringify(color)) ? selectedItem.backgroundColor : 'transparent') :
            (this.isTransparentBackground(selectedItem.backgroundColor) ?
                fillColor : (selectedItem.backgroundColor !== this.previousBackgroundColor) ?
                selectedItem.backgroundColor : this.previousBackgroundColor);
    };
    FormDesigner.prototype.setRequiredToElement = function (selectedItem, inputElement, isRequired) {
        if (isRequired) {
            inputElement.required = true;
            inputElement.style.border = '1px solid red';
            if (selectedItem.formFieldAnnotationType === 'RadioButton') {
                var thickness = selectedItem.thickness === 0 ? 1 : selectedItem.thickness;
                inputElement.parentElement.style.boxShadow = 'red 0px 0px 0px ' + thickness + 'px';
            }
            else if (selectedItem.formFieldAnnotationType === 'SignatureField' || selectedItem.formFieldAnnotationType === 'InitialField') {
                var thickness = (selectedItem.thickness > 0) ? selectedItem.thickness : 1;
                inputElement.style.border = thickness + 'px solid red';
            }
        }
        else {
            inputElement.required = false;
            if (selectedItem.formFieldAnnotationType === 'SignatureField' || selectedItem.formFieldAnnotationType === 'InitialField') {
                inputElement.style.borderWidth = selectedItem.thickness + "px";
            }
            else {
                inputElement.style.borderWidth = selectedItem.thickness + 'px';
            }
            inputElement.style.borderColor = selectedItem.borderColor;
            if (selectedItem.formFieldAnnotationType === 'RadioButton') {
                inputElement.parentElement.style.boxShadow = selectedItem.borderColor + ' 0px 0px 0px ' + selectedItem.thickness + 'px';
            }
        }
    };
    /**
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.destroyPropertiesWindow = function () {
        this.formFieldListItemCollection = [];
        this.formFieldListItemDataSource = [];
        this.formFieldFontFamily = null;
        this.formFieldFontSize = null;
        this.formFieldAlign = null;
        this.fontColorValue = null;
        this.backgroundColorValue = null;
        this.borderColorValue = null;
        this.formFieldBorderWidth = null;
        this.formFieldName = null;
        this.formFieldChecked = null;
        this.formFieldReadOnly = null;
        this.formFieldRequired = null;
        this.formFieldTooltip = null;
        this.formFieldPrinting = null;
        this.formFieldMultiline = null;
        this.formFieldVisibility = null;
        if (this.strokeColorPicker) {
            this.strokeColorPicker.destroy();
            this.strokeColorPicker = null;
        }
        if (this.strokeDropDown) {
            this.strokeDropDown.destroy();
            this.strokeDropDown = null;
        }
        if (this.strokeDropDownElement) {
            this.strokeDropDownElement = null;
        }
        if (this.colorDropDownElement) {
            this.colorDropDownElement = null;
        }
        if (this.colorPalette) {
            this.colorPalette.destroy();
            this.colorPalette = null;
        }
        if (this.colorDropDown) {
            this.colorDropDown.destroy();
            this.colorDropDown = null;
        }
        if (this.thicknessElement) {
            this.thicknessElement = null;
        }
        if (this.thicknessDropDown) {
            this.thicknessDropDown.destroy();
            this.thicknessDropDown = null;
        }
        if (this.fontColorDropDown) {
            this.fontColorDropDown.destroy();
            this.fontColorDropDown = null;
        }
        if (this.fontColorPalette) {
            this.fontColorPalette.destroy();
            this.fontColorPalette = null;
        }
        if (this.maxLengthItem) {
            this.maxLengthItem.destroy();
            this.maxLengthItem = null;
        }
        this.formFieldMaxLengthGroup = null;
        if (this.barcodeSymbologyDropDown) {
            this.barcodeSymbologyDropDown.destroy();
            this.barcodeSymbologyDropDown = null;
        }
        if (this.barcodeXDimensionInput) {
            this.barcodeXDimensionInput.destroy();
            this.barcodeXDimensionInput = null;
        }
        if (this.barcodeErrorCorrectionDropDown) {
            this.barcodeErrorCorrectionDropDown.destroy();
            this.barcodeErrorCorrectionDropDown = null;
        }
        this.barcodeSymbologyDropDown = null;
        if (this.barcodeValueFormatDropDown) {
            this.barcodeValueFormatDropDown.destroy();
            this.barcodeValueFormatDropDown = null;
        }
        this.barcodeValueFormatHost = null;
        if (this.barcodeValueTextBox) {
            this.barcodeValueTextBox.destroy();
            this.barcodeValueTextBox = null;
        }
        if (this.barcodeIncludeFieldNamesCheck) {
            this.barcodeIncludeFieldNamesCheck.destroy();
            this.barcodeIncludeFieldNamesCheck = null;
        }
        if (this.barcodeCompressDataCheck) {
            this.barcodeCompressDataCheck.destroy();
            this.barcodeCompressDataCheck = null;
        }
        if (this.barcodeCustomValueTextBox) {
            this.barcodeCustomValueTextBox.destroy();
            this.barcodeCustomValueTextBox = null;
        }
        this.barcodeCustomValueHost = null;
        if (this.barcodeSourceFieldsMultiSelect) {
            this.barcodeSourceFieldsMultiSelect.destroy();
            this.barcodeSourceFieldsMultiSelect = null;
        }
        this.barcodeSourceFieldsHost = null;
        this.barcodeIncludeFieldNamesHost = null;
        if (this.formFieldDateTimeFormat) {
            this.formFieldDateTimeFormat.destroy();
            this.formFieldDateTimeFormat = null;
        }
        if (this.formFieldDateTimeCustom) {
            this.formFieldDateTimeCustom.destroy();
            this.formFieldDateTimeCustom = null;
        }
        this.formFieldDateTimeCustomError = null;
        this.isDateTimeCustomFormatValid = true;
        this.barcodeResizeStartState = null;
        this.barcodeLastRenderableState = null;
        this.isDateTimeCustomFormatCommitBlocked = false;
        this.previousFormatTypeKind = null;
        // Format tab controls (must be torn down after the legacy date/time ones so the
        // dropdowns do not leak listeners when the dialog is reopened).
        this.destroyFormatTabControls();
        var dialogElement = this.pdfViewerBase.getElement('_properties_window');
        if (dialogElement) {
            dialogElement.parentElement.removeChild(dialogElement);
        }
    };
    /**
     * Destroys the Format tab Syncfusion controls and clears DOM references.
     *
     * The legacy date/time controls are torn down above; this helper only handles the new
     * Format tab controls (Format Type, Number / Percentage / Special dropdowns, Preview).
     *
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.destroyFormatTabControls = function () {
        var dropdowns = [
            this.formFieldFormatType,
            this.formFieldNumberDecimals,
            this.formFieldNumberSeparator,
            this.formFieldNumberCurrency,
            this.formFieldNumberLocation,
            this.formFieldPercentDecimals,
            this.formFieldPercentSeparator,
            this.formFieldSpecialType
        ];
        for (var _i = 0, dropdowns_1 = dropdowns; _i < dropdowns_1.length; _i++) {
            var d = dropdowns_1[_i];
            if (d) {
                d.destroy();
            }
        }
        var checkboxes = [this.formFieldNumberParens, this.formFieldNumberRed];
        for (var _a = 0, checkboxes_1 = checkboxes; _a < checkboxes_1.length; _a++) {
            var cb = checkboxes_1[_a];
            if (cb) {
                cb.destroy();
            }
        }
        var textBoxes = [this.formFieldSpecialMask, this.formFieldFormatPreview];
        for (var _b = 0, textBoxes_1 = textBoxes; _b < textBoxes_1.length; _b++) {
            var tb = textBoxes_1[_b];
            if (tb) {
                tb.destroy();
            }
        }
        this.formFieldFormatType = null;
        this.formFieldNumberDecimals = null;
        this.formFieldNumberSeparator = null;
        this.formFieldNumberCurrency = null;
        this.formFieldNumberLocation = null;
        this.formFieldNumberParens = null;
        this.formFieldNumberRed = null;
        this.formFieldPercentDecimals = null;
        this.formFieldPercentSeparator = null;
        this.formFieldSpecialType = null;
        this.formFieldSpecialMask = null;
        this.formFieldFormatPreview = null;
        this.formFieldFormatPreviewWrapper = null;
        this.formFieldFormatSubsection = null;
        this.formFieldNumberSubsection = null;
        this.formFieldPercentSubsection = null;
        this.formFieldSpecialSubsection = null;
        this.formFieldFormatDateTimeSubsection = null;
    };
    /**
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.destroy = function () {
        this.destroyPropertiesWindow();
        if (this.formFieldTooltips != null) {
            for (var i = 0; i < this.formFieldTooltips.length; i++) {
                this.formFieldTooltips[parseInt(i.toString(), 10)].destroy();
            }
            this.formFieldTooltips = [];
        }
    };
    FormDesigner.prototype.hex = function (x) {
        return ('0' + x.toString(16)).slice(-2);
    };
    /**
     * @private
     * @returns {string} - string
     */
    FormDesigner.prototype.getModuleName = function () {
        return 'FormDesigner';
    };
    FormDesigner.prototype.updateAnnotationCanvas = function (canvas, pageWidth, pageHeight, pageNumber) {
        var ratio = this.pdfViewerBase.getZoomRatio();
        canvas.width = pageWidth * ratio;
        canvas.height = pageHeight * ratio;
        canvas.style.width = pageWidth + 'px';
        canvas.style.height = pageHeight + 'px';
        canvas.style.position = 'absolute';
        canvas.style.zIndex = '1';
        this.pdfViewerBase.applyElementStyles(canvas, pageNumber);
    };
    FormDesigner.prototype.getFontFamily = function (fontFamily) {
        var fontFamilyNames = ['Helvetica', 'Courier', 'Times New Roman', 'Symbol', 'ZapfDingbats'];
        return fontFamilyNames.indexOf(fontFamily) > -1 ? true : false;
    };
    FormDesigner.prototype.updateTextFieldSettingProperties = function (drawingObject, isFormDesignerToolbarVisible, isSetFormFieldMode) {
        var textFieldSettings = this.pdfViewer.textFieldSettings;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.isReadOnly) && this.textFieldPropertyChanged.isReadOnlyChanged &&
            textFieldSettings.isReadOnly !== false) {
            drawingObject.isReadonly = textFieldSettings.isReadOnly;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.isRequired) && this.textFieldPropertyChanged.isRequiredChanged &&
            textFieldSettings.isRequired !== false) {
            drawingObject.isRequired = textFieldSettings.isRequired;
        }
        if (textFieldSettings.value && this.textFieldPropertyChanged.isValueChanged) {
            var newValue = textFieldSettings.value;
            var max = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.maxLength) && textFieldSettings.maxLength !== 0)
                ? textFieldSettings.maxLength
                : 0;
            var finalValue = (max > 0 && newValue && newValue.length > max)
                ? newValue.substring(0, max)
                : newValue;
            drawingObject.value = this.pdfViewer.enableHtmlSanitizer
                ? _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(finalValue)
                : finalValue;
        }
        if ((textFieldSettings.backgroundColor && textFieldSettings.backgroundColor !== 'white') && this.textFieldPropertyChanged.isBackgroundColorChanged) {
            drawingObject.backgroundColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(textFieldSettings.backgroundColor) : textFieldSettings.backgroundColor;
        }
        if ((textFieldSettings.borderColor && textFieldSettings.borderColor !== 'black') && this.textFieldPropertyChanged.isBorderColorChanged) {
            drawingObject.borderColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(textFieldSettings.borderColor) : textFieldSettings.borderColor;
        }
        if ((textFieldSettings.alignment && textFieldSettings.alignment !== 'Left') && this.textFieldPropertyChanged.isAlignmentChanged) {
            drawingObject.alignment = textFieldSettings.alignment;
        }
        if ((textFieldSettings.color && textFieldSettings.color !== 'black') &&
            this.textFieldPropertyChanged.isColorChanged) {
            drawingObject.color = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(textFieldSettings.color) : textFieldSettings.color;
        }
        if ((textFieldSettings.fontFamily && textFieldSettings.fontFamily !== 'Helvetica') && this.textFieldPropertyChanged.isFontFamilyChanged) {
            drawingObject.fontFamily = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(textFieldSettings.fontFamily) : textFieldSettings.fontFamily;
        }
        if ((textFieldSettings.fontSize && textFieldSettings.fontSize !== 10) && this.textFieldPropertyChanged.isFontSizeChanged) {
            drawingObject.fontSize = textFieldSettings.fontSize;
        }
        if (textFieldSettings.fontStyle && this.textFieldPropertyChanged.isFontStyleChanged) {
            drawingObject.fontStyle = this.getFontStyleName(textFieldSettings.fontStyle, drawingObject);
        }
        if (textFieldSettings.name && this.textFieldPropertyChanged.isNameChanged) {
            drawingObject.name = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(textFieldSettings.name) : textFieldSettings.name;
        }
        if (textFieldSettings.tooltip && this.textFieldPropertyChanged.isToolTipChanged) {
            drawingObject.tooltip = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(textFieldSettings.tooltip) : textFieldSettings.tooltip;
        }
        if ((textFieldSettings.thickness && textFieldSettings.thickness !== 1) && this.textFieldPropertyChanged.isThicknessChanged) {
            drawingObject.thickness = textFieldSettings.thickness;
        }
        if (textFieldSettings.maxLength && this.textFieldPropertyChanged.isMaxLengthChanged && textFieldSettings.maxLength !== 0) {
            drawingObject.maxLength = textFieldSettings.maxLength;
        }
        if (textFieldSettings.visibility && this.textFieldPropertyChanged.isVisibilityChanged && textFieldSettings.visibility !== 'visible') {
            drawingObject.visibility = textFieldSettings.visibility;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.isPrint) && this.textFieldPropertyChanged.isPrintChanged) {
            drawingObject.isPrint = textFieldSettings.isPrint;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.isMultiline) && this.textFieldPropertyChanged.isMultilineChanged &&
            textFieldSettings.isMultiline !== false) {
            drawingObject.isMultiline = textFieldSettings.isMultiline;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.customData) && this.textFieldPropertyChanged.isCustomDataChanged &&
            textFieldSettings.customData !== '') {
            drawingObject.customData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(drawingObject, textFieldSettings.customData, this.pdfViewer.enableCollaborativeEditing);
        }
    };
    FormDesigner.prototype.updateButtonFieldSettingProperties = function (drawingObject, isFormDesignerToolbarVisible, isSetFormFieldMode) {
        var buttonFieldSettings = this.pdfViewer.buttonFieldSettings;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.isReadOnly) && this.buttonFieldPropertyChanged.isReadOnlyChanged &&
            buttonFieldSettings.isReadOnly !== false) {
            drawingObject.isReadonly = buttonFieldSettings.isReadOnly;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.isRequired) && this.buttonFieldPropertyChanged.isRequiredChanged &&
            buttonFieldSettings.isRequired !== false) {
            drawingObject.isRequired = buttonFieldSettings.isRequired;
        }
        if (this.buttonFieldPropertyChanged.isValueChanged) {
            // Prefer text, then value; skip empty strings so designer defaults do not
            // wipe the auto-generated caption (ButtonN) set in activateButtonElement.
            var caption = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.text) && buttonFieldSettings.text !== '') ?
                buttonFieldSettings.text :
                ((!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.value) && buttonFieldSettings.value !== '') ?
                    buttonFieldSettings.value : undefined);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(caption) && caption !== '') {
                drawingObject.value = this.pdfViewer.enableHtmlSanitizer ?
                    _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(caption) : caption;
            }
        }
        if ((buttonFieldSettings.backgroundColor && buttonFieldSettings.backgroundColor !== 'white' &&
            buttonFieldSettings.backgroundColor !== '#daeaf7ff') &&
            this.buttonFieldPropertyChanged.isBackgroundColorChanged) {
            drawingObject.backgroundColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(buttonFieldSettings.backgroundColor) : buttonFieldSettings.backgroundColor;
        }
        if ((buttonFieldSettings.borderColor && buttonFieldSettings.borderColor !== 'black') &&
            this.buttonFieldPropertyChanged.isBorderColorChanged) {
            drawingObject.borderColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(buttonFieldSettings.borderColor) : buttonFieldSettings.borderColor;
        }
        if ((buttonFieldSettings.alignment && buttonFieldSettings.alignment !== 'Left') &&
            this.buttonFieldPropertyChanged.isAlignmentChanged) {
            drawingObject.alignment = buttonFieldSettings.alignment;
        }
        if ((buttonFieldSettings.color && buttonFieldSettings.color !== 'black') &&
            this.buttonFieldPropertyChanged.isColorChanged) {
            drawingObject.color = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(buttonFieldSettings.color) : buttonFieldSettings.color;
        }
        if ((buttonFieldSettings.fontFamily && buttonFieldSettings.fontFamily !== 'Helvetica') &&
            this.buttonFieldPropertyChanged.isFontFamilyChanged) {
            drawingObject.fontFamily = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(buttonFieldSettings.fontFamily) : buttonFieldSettings.fontFamily;
        }
        if ((buttonFieldSettings.fontSize && buttonFieldSettings.fontSize !== 10) &&
            this.buttonFieldPropertyChanged.isFontSizeChanged) {
            drawingObject.fontSize = buttonFieldSettings.fontSize;
        }
        if (buttonFieldSettings.fontStyle && this.buttonFieldPropertyChanged.isFontStyleChanged) {
            drawingObject.fontStyle = this.getFontStyleName(buttonFieldSettings.fontStyle, drawingObject);
        }
        if (buttonFieldSettings.name && buttonFieldSettings.name !== '' && this.buttonFieldPropertyChanged.isNameChanged) {
            drawingObject.name = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(buttonFieldSettings.name) : buttonFieldSettings.name;
        }
        if (buttonFieldSettings.tooltip && this.buttonFieldPropertyChanged.isToolTipChanged) {
            drawingObject.tooltip = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(buttonFieldSettings.tooltip) : buttonFieldSettings.tooltip;
        }
        if ((buttonFieldSettings.thickness && buttonFieldSettings.thickness !== 1) &&
            this.buttonFieldPropertyChanged.isThicknessChanged) {
            drawingObject.thickness = buttonFieldSettings.thickness;
        }
        if (buttonFieldSettings.visibility && this.buttonFieldPropertyChanged.isVisibilityChanged &&
            buttonFieldSettings.visibility !== 'visible') {
            drawingObject.visibility = buttonFieldSettings.visibility;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.isPrint) && this.buttonFieldPropertyChanged.isPrintChanged) {
            drawingObject.isPrint = buttonFieldSettings.isPrint;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.customData) && this.buttonFieldPropertyChanged.isCustomDataChanged &&
            buttonFieldSettings.customData !== '') {
            drawingObject.customData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(drawingObject, buttonFieldSettings.customData, this.pdfViewer.enableCollaborativeEditing);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.actions) && this.buttonFieldPropertyChanged.isActionsChanged) {
            drawingObject.actions = buttonFieldSettings.actions;
        }
    };
    FormDesigner.prototype.updatePasswordFieldSettingProperties = function (drawingObject, isFormDesignerToolbarVisible, isSetFormFieldMode) {
        var passwordFieldSettings = this.pdfViewer.passwordFieldSettings;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.isReadOnly) && this.passwordFieldPropertyChanged.isReadOnlyChanged &&
            passwordFieldSettings.isReadOnly !== false) {
            drawingObject.isReadonly = passwordFieldSettings.isReadOnly;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.isRequired) && this.passwordFieldPropertyChanged.isRequiredChanged &&
            passwordFieldSettings.isRequired !== false) {
            drawingObject.isRequired = passwordFieldSettings.isRequired;
        }
        if (passwordFieldSettings.value && this.passwordFieldPropertyChanged.isValueChanged) {
            var newValue = passwordFieldSettings.value;
            var max = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.maxLength) && passwordFieldSettings.maxLength !== 0)
                ? passwordFieldSettings.maxLength
                : 0;
            if (max > 0 && newValue && newValue.length > max) {
                drawingObject.value = newValue.substring(0, max);
            }
            else {
                drawingObject.value = newValue;
            }
        }
        if ((passwordFieldSettings.backgroundColor && passwordFieldSettings.backgroundColor !== 'white') && this.passwordFieldPropertyChanged.isBackgroundColorChanged) {
            drawingObject.backgroundColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(passwordFieldSettings.backgroundColor) : passwordFieldSettings.backgroundColor;
        }
        if ((passwordFieldSettings.borderColor && passwordFieldSettings.borderColor !== 'black') && this.passwordFieldPropertyChanged.isBorderColorChanged) {
            drawingObject.borderColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(passwordFieldSettings.borderColor) : passwordFieldSettings.borderColor;
        }
        if ((passwordFieldSettings.alignment && passwordFieldSettings.alignment !== 'Left') && this.passwordFieldPropertyChanged.isAlignmentChanged) {
            drawingObject.alignment = passwordFieldSettings.alignment;
        }
        if ((passwordFieldSettings.color && passwordFieldSettings.color !== 'black') && this.passwordFieldPropertyChanged.isColorChanged) {
            drawingObject.color = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(passwordFieldSettings.color) : passwordFieldSettings.color;
        }
        if ((passwordFieldSettings.fontFamily && passwordFieldSettings.fontFamily !== 'Helvetica') && this.passwordFieldPropertyChanged.isFontFamilyChanged) {
            drawingObject.fontFamily = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(passwordFieldSettings.fontFamily) : passwordFieldSettings.fontFamily;
        }
        if ((passwordFieldSettings.fontSize && passwordFieldSettings.fontSize !== 10) &&
            this.passwordFieldPropertyChanged.isFontSizeChanged) {
            drawingObject.fontSize = passwordFieldSettings.fontSize;
        }
        if (passwordFieldSettings.fontStyle && this.passwordFieldPropertyChanged.isFontStyleChanged) {
            drawingObject.fontStyle = this.getFontStyleName(passwordFieldSettings.fontStyle, drawingObject);
        }
        if (passwordFieldSettings.name && this.passwordFieldPropertyChanged.isNameChanged) {
            drawingObject.name = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(passwordFieldSettings.name) : passwordFieldSettings.name;
        }
        if (passwordFieldSettings.tooltip && this.passwordFieldPropertyChanged.isToolTipChanged) {
            drawingObject.tooltip = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(passwordFieldSettings.tooltip) : passwordFieldSettings.tooltip;
        }
        if ((passwordFieldSettings.thickness && passwordFieldSettings.thickness !== 1) &&
            this.passwordFieldPropertyChanged.isThicknessChanged) {
            drawingObject.thickness = passwordFieldSettings.thickness;
        }
        if (passwordFieldSettings.maxLength && this.passwordFieldPropertyChanged.isMaxLengthChanged &&
            passwordFieldSettings.maxLength !== 0) {
            drawingObject.maxLength = passwordFieldSettings.maxLength;
        }
        if (passwordFieldSettings.visibility && this.passwordFieldPropertyChanged.isVisibilityChanged &&
            passwordFieldSettings.visibility !== 'visible') {
            drawingObject.visibility = passwordFieldSettings.visibility;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.isPrint) && this.passwordFieldPropertyChanged.isPrintChanged) {
            drawingObject.isPrint = passwordFieldSettings.isPrint;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.customData) && this.passwordFieldPropertyChanged.isCustomDataChanged &&
            passwordFieldSettings.customData !== '') {
            drawingObject.customData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(drawingObject, passwordFieldSettings.customData, this.pdfViewer.enableCollaborativeEditing);
        }
    };
    FormDesigner.prototype.updateCheckBoxFieldSettingsProperties = function (drawingObject, isFormDesignerToolbarVisible, isSetFormFieldMode) {
        var checkBoxFieldSettings = this.pdfViewer.checkBoxFieldSettings;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.isReadOnly) && this.checkBoxFieldPropertyChanged.isReadOnlyChanged &&
            checkBoxFieldSettings.isReadOnly !== false) {
            drawingObject.isReadonly = checkBoxFieldSettings.isReadOnly;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.isRequired) && this.checkBoxFieldPropertyChanged.isRequiredChanged &&
            checkBoxFieldSettings.isRequired !== false) {
            drawingObject.isRequired = checkBoxFieldSettings.isRequired;
        }
        if (checkBoxFieldSettings.value && this.checkBoxFieldPropertyChanged.isValueChanged) {
            drawingObject.value = checkBoxFieldSettings.value;
        }
        if ((checkBoxFieldSettings.backgroundColor && checkBoxFieldSettings.backgroundColor !== 'white') && this.checkBoxFieldPropertyChanged.isBackgroundColorChanged) {
            drawingObject.backgroundColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(checkBoxFieldSettings.backgroundColor) : checkBoxFieldSettings.backgroundColor;
        }
        if ((checkBoxFieldSettings.borderColor && checkBoxFieldSettings.borderColor !== 'black') && this.checkBoxFieldPropertyChanged.isBorderColorChanged) {
            drawingObject.borderColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(checkBoxFieldSettings.borderColor) : checkBoxFieldSettings.borderColor;
        }
        if (checkBoxFieldSettings.name && this.checkBoxFieldPropertyChanged.isNameChanged) {
            drawingObject.name = _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(checkBoxFieldSettings.name);
        }
        if (checkBoxFieldSettings.tooltip && this.checkBoxFieldPropertyChanged.isToolTipChanged) {
            drawingObject.tooltip = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(checkBoxFieldSettings.tooltip) : checkBoxFieldSettings.tooltip;
        }
        if ((checkBoxFieldSettings.thickness && checkBoxFieldSettings.thickness !== 1) &&
            this.checkBoxFieldPropertyChanged.isThicknessChanged) {
            drawingObject.thickness = checkBoxFieldSettings.thickness;
        }
        if (checkBoxFieldSettings.visibility && this.checkBoxFieldPropertyChanged.isVisibilityChanged &&
            checkBoxFieldSettings.visibility !== 'visible') {
            drawingObject.visibility = checkBoxFieldSettings.visibility;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.isPrint) && this.checkBoxFieldPropertyChanged.isPrintChanged) {
            drawingObject.isPrint = checkBoxFieldSettings.isPrint;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.isChecked) && this.checkBoxFieldPropertyChanged.isCheckedChanged &&
            checkBoxFieldSettings.isChecked !== false) {
            drawingObject.isChecked = checkBoxFieldSettings.isChecked;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.customData) && this.checkBoxFieldPropertyChanged.isCustomDataChanged &&
            checkBoxFieldSettings.customData !== '') {
            drawingObject.customData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(drawingObject, checkBoxFieldSettings.customData, this.pdfViewer.enableCollaborativeEditing);
        }
    };
    FormDesigner.prototype.updateRadioButtonFieldSettingProperties = function (drawingObject, isFormDesignerToolbarVisible, isSetFormFieldMode) {
        var radioButtonFieldSettings = this.pdfViewer.radioButtonFieldSettings;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.isReadOnly) && this.radioButtonFieldPropertyChanged.isReadOnlyChanged &&
            radioButtonFieldSettings.isReadOnly !== false) {
            drawingObject.isReadonly = radioButtonFieldSettings.isReadOnly;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.isRequired) && this.radioButtonFieldPropertyChanged.isRequiredChanged &&
            radioButtonFieldSettings.isRequired !== false) {
            drawingObject.isRequired = radioButtonFieldSettings.isRequired;
        }
        if (radioButtonFieldSettings.value && this.radioButtonFieldPropertyChanged.isValueChanged) {
            drawingObject.value = radioButtonFieldSettings.value;
        }
        if ((radioButtonFieldSettings.backgroundColor && radioButtonFieldSettings.backgroundColor !== 'white') &&
            this.radioButtonFieldPropertyChanged.isBackgroundColorChanged) {
            drawingObject.backgroundColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(radioButtonFieldSettings.backgroundColor) : radioButtonFieldSettings.backgroundColor;
        }
        if ((radioButtonFieldSettings.borderColor && radioButtonFieldSettings.borderColor !== 'black') &&
            this.radioButtonFieldPropertyChanged.isBorderColorChanged) {
            drawingObject.borderColor = this.pdfViewer.enableHtmlSanitizer ? _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.
                sanitize(radioButtonFieldSettings.borderColor) : radioButtonFieldSettings.borderColor;
        }
        if (radioButtonFieldSettings.name && this.radioButtonFieldPropertyChanged.isNameChanged) {
            drawingObject.name = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(radioButtonFieldSettings.name) : radioButtonFieldSettings.name;
        }
        if (radioButtonFieldSettings.tooltip && this.radioButtonFieldPropertyChanged.isToolTipChanged) {
            drawingObject.tooltip = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(radioButtonFieldSettings.tooltip) : radioButtonFieldSettings.tooltip;
        }
        if ((radioButtonFieldSettings.thickness && radioButtonFieldSettings.thickness !== 1) &&
            this.radioButtonFieldPropertyChanged.isThicknessChanged) {
            drawingObject.thickness = radioButtonFieldSettings.thickness;
        }
        if (radioButtonFieldSettings.visibility && this.radioButtonFieldPropertyChanged.isVisibilityChanged &&
            radioButtonFieldSettings.visibility !== 'visible') {
            drawingObject.visibility = radioButtonFieldSettings.visibility;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.isPrint) && this.radioButtonFieldPropertyChanged.isPrintChanged) {
            drawingObject.isPrint = radioButtonFieldSettings.isPrint;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.isSelected) && this.radioButtonFieldPropertyChanged.isSelectedChanged &&
            radioButtonFieldSettings.isSelected !== false) {
            drawingObject.isSelected = radioButtonFieldSettings.isSelected;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.customData) && this.radioButtonFieldPropertyChanged.isCustomDataChanged &&
            radioButtonFieldSettings.customData !== '') {
            drawingObject.customData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(drawingObject, radioButtonFieldSettings.customData, this.pdfViewer.enableCollaborativeEditing);
        }
    };
    FormDesigner.prototype.updateDropdownFieldSettingsProperties = function (drawingObject, isFormDesignerToolbarVisible, isSetFormFieldMode) {
        var dropdownFieldSettings = this.pdfViewer.DropdownFieldSettings;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.isReadOnly) && this.dropdownFieldPropertyChanged.isReadOnlyChanged &&
            dropdownFieldSettings.isReadOnly !== false) {
            drawingObject.isReadonly = dropdownFieldSettings.isReadOnly;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.isRequired) && this.dropdownFieldPropertyChanged.isRequiredChanged &&
            dropdownFieldSettings.isRequired !== false) {
            drawingObject.isRequired = dropdownFieldSettings.isRequired;
        }
        if ((dropdownFieldSettings.backgroundColor && dropdownFieldSettings.backgroundColor !== 'white') && this.dropdownFieldPropertyChanged.isBackgroundColorChanged) {
            drawingObject.backgroundColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(dropdownFieldSettings.backgroundColor) : dropdownFieldSettings.backgroundColor;
        }
        if ((dropdownFieldSettings.borderColor && dropdownFieldSettings.borderColor !== 'black') && this.dropdownFieldPropertyChanged.isBorderColorChanged) {
            drawingObject.borderColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(dropdownFieldSettings.borderColor) : dropdownFieldSettings.borderColor;
        }
        if ((dropdownFieldSettings.alignment && dropdownFieldSettings.alignment !== 'Left') && this.dropdownFieldPropertyChanged.isAlignmentChanged) {
            drawingObject.alignment = dropdownFieldSettings.alignment;
        }
        if ((dropdownFieldSettings.color && dropdownFieldSettings.color !== 'black') && this.dropdownFieldPropertyChanged.isColorChanged) {
            drawingObject.color = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(dropdownFieldSettings.color) : dropdownFieldSettings.color;
        }
        if ((dropdownFieldSettings.fontFamily && dropdownFieldSettings.fontFamily !== 'Helvetica') && this.dropdownFieldPropertyChanged.isFontFamilyChanged) {
            drawingObject.fontFamily = _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(dropdownFieldSettings.fontFamily);
        }
        if ((dropdownFieldSettings.fontSize && dropdownFieldSettings.fontSize !== 10) &&
            this.dropdownFieldPropertyChanged.isFontSizeChanged) {
            drawingObject.fontSize = dropdownFieldSettings.fontSize;
        }
        if (dropdownFieldSettings.fontStyle && this.dropdownFieldPropertyChanged.isFontStyleChanged) {
            drawingObject.fontStyle = this.getFontStyleName(dropdownFieldSettings.fontStyle, drawingObject);
        }
        if (dropdownFieldSettings.name && this.dropdownFieldPropertyChanged.isNameChanged) {
            drawingObject.name = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(dropdownFieldSettings.name) : dropdownFieldSettings.name;
        }
        if (dropdownFieldSettings.tooltip && this.dropdownFieldPropertyChanged.isToolTipChanged) {
            drawingObject.tooltip = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(dropdownFieldSettings.tooltip) : dropdownFieldSettings.tooltip;
        }
        if ((dropdownFieldSettings && dropdownFieldSettings.thickness !== 1) && this.dropdownFieldPropertyChanged.isThicknessChanged) {
            drawingObject.thickness = dropdownFieldSettings.thickness;
        }
        if (dropdownFieldSettings.visibility && this.dropdownFieldPropertyChanged.isVisibilityChanged &&
            dropdownFieldSettings.visibility !== 'visible') {
            drawingObject.visibility = dropdownFieldSettings.visibility;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.isPrint) && this.dropdownFieldPropertyChanged.isPrintChanged) {
            drawingObject.isPrint = dropdownFieldSettings.isPrint;
        }
        if (dropdownFieldSettings.options && dropdownFieldSettings.options.length > 0) {
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.selectedIndex)) {
                drawingObject.selectedIndex = [0];
            }
            if (this.dropdownFieldPropertyChanged.isOptionChanged) {
                drawingObject.options = drawingObject.options && drawingObject.options.length > 0 ?
                    drawingObject.options : dropdownFieldSettings.options;
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.customData) && this.dropdownFieldPropertyChanged.isCustomDataChanged &&
            dropdownFieldSettings.customData !== '') {
            drawingObject.customData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(drawingObject, dropdownFieldSettings.customData, this.pdfViewer.enableCollaborativeEditing);
        }
    };
    FormDesigner.prototype.updatelistBoxFieldSettingsProperties = function (drawingObject, isFormDesignerToolbarVisible, isSetFormFieldMode) {
        var listBoxFieldSettings = this.pdfViewer.listBoxFieldSettings;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.isReadOnly) && this.listBoxFieldPropertyChanged.isReadOnlyChanged &&
            listBoxFieldSettings.isReadOnly !== false) {
            drawingObject.isReadonly = listBoxFieldSettings.isReadOnly;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.isRequired) && this.listBoxFieldPropertyChanged.isRequiredChanged &&
            listBoxFieldSettings.isRequired !== false) {
            drawingObject.isRequired = listBoxFieldSettings.isRequired;
        }
        if ((listBoxFieldSettings.backgroundColor && listBoxFieldSettings.backgroundColor !== 'white') && this.listBoxFieldPropertyChanged.isBackgroundColorChanged) {
            drawingObject.backgroundColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(listBoxFieldSettings.backgroundColor) : listBoxFieldSettings.backgroundColor;
        }
        if ((listBoxFieldSettings.borderColor && listBoxFieldSettings.borderColor !== 'black') && this.listBoxFieldPropertyChanged.isBorderColorChanged) {
            drawingObject.borderColor = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(listBoxFieldSettings.borderColor) : listBoxFieldSettings.borderColor;
        }
        if ((listBoxFieldSettings.alignment && listBoxFieldSettings.alignment !== 'Left') && this.listBoxFieldPropertyChanged.isAlignmentChanged) {
            drawingObject.alignment = listBoxFieldSettings.alignment;
        }
        if ((listBoxFieldSettings.color && listBoxFieldSettings.color !== 'black') && this.listBoxFieldPropertyChanged.isColorChanged) {
            drawingObject.color = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(listBoxFieldSettings.color) : listBoxFieldSettings.color;
        }
        if ((listBoxFieldSettings.fontFamily && listBoxFieldSettings.fontFamily !== 'Helvetica') && this.listBoxFieldPropertyChanged.isFontFamilyChanged) {
            drawingObject.fontFamily = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(listBoxFieldSettings.fontFamily) : listBoxFieldSettings.fontFamily;
        }
        if ((listBoxFieldSettings.fontSize && listBoxFieldSettings.fontSize !== 10) && this.listBoxFieldPropertyChanged.isFontSizeChanged) {
            drawingObject.fontSize = listBoxFieldSettings.fontSize;
        }
        if (listBoxFieldSettings.fontStyle && this.listBoxFieldPropertyChanged.isFontStyleChanged) {
            drawingObject.fontStyle = this.getFontStyleName(listBoxFieldSettings.fontStyle, drawingObject);
        }
        if (listBoxFieldSettings.name && this.listBoxFieldPropertyChanged.isNameChanged) {
            drawingObject.name = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(listBoxFieldSettings.name) : listBoxFieldSettings.name;
        }
        if (listBoxFieldSettings.tooltip && this.listBoxFieldPropertyChanged.isToolTipChanged) {
            drawingObject.tooltip = this.pdfViewer.enableHtmlSanitizer ?
                _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(listBoxFieldSettings.tooltip) : listBoxFieldSettings.tooltip;
        }
        if ((listBoxFieldSettings.thickness && listBoxFieldSettings.thickness !== 1) &&
            this.listBoxFieldPropertyChanged.isThicknessChanged) {
            drawingObject.thickness = listBoxFieldSettings.thickness;
        }
        if (listBoxFieldSettings.visibility && this.listBoxFieldPropertyChanged.isVisibilityChanged &&
            listBoxFieldSettings.visibility !== 'visible') {
            drawingObject.visibility = listBoxFieldSettings.visibility;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.isPrint) && this.listBoxFieldPropertyChanged.isPrintChanged) {
            drawingObject.isPrint = listBoxFieldSettings.isPrint;
        }
        if (listBoxFieldSettings.options && listBoxFieldSettings.options.length > 0) {
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(drawingObject.selectedIndex)) {
                drawingObject.selectedIndex = [0];
            }
            if (this.listBoxFieldPropertyChanged.isOptionChanged) {
                drawingObject.options = drawingObject.options && drawingObject.options.length > 0 ?
                    drawingObject.options : listBoxFieldSettings.options;
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.customData)
            && this.listBoxFieldPropertyChanged.isCustomDataChanged &&
            listBoxFieldSettings.customData !== '') {
            drawingObject.customData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(drawingObject, listBoxFieldSettings.customData, this.pdfViewer.enableCollaborativeEditing);
        }
    };
    FormDesigner.prototype.updateSignInitialFieldProperties = function (signatureField, isInitialField, isFormDesignerToolbarVisible, isSetFormFieldMode) {
        var initialFieldSettings = this.pdfViewer.initialFieldSettings;
        var signatureFieldSettings = this.pdfViewer.signatureFieldSettings;
        if (isInitialField) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(initialFieldSettings.isReadOnly) && this.initialFieldPropertyChanged.isReadOnlyChanged &&
                initialFieldSettings.isReadOnly !== false) {
                signatureField.isReadonly = initialFieldSettings.isReadOnly;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(initialFieldSettings.isRequired) &&
                this.initialFieldPropertyChanged.isRequiredChanged && !this.pdfViewer.magnificationModule.isFormFieldPageZoomed &&
                initialFieldSettings.isRequired !== false) {
                signatureField.isRequired = initialFieldSettings.isRequired;
            }
            if (initialFieldSettings.visibility && this.initialFieldPropertyChanged.isVisibilityChanged &&
                !this.pdfViewer.magnificationModule.isFormFieldPageZoomed && initialFieldSettings.visibility !== 'visible') {
                signatureField.visibility = initialFieldSettings.visibility;
            }
            if (initialFieldSettings.tooltip && this.initialFieldPropertyChanged.isTooltipChanged &&
                !this.pdfViewer.magnificationModule.isFormFieldPageZoomed) {
                signatureField.tooltip = this.pdfViewer.enableHtmlSanitizer ?
                    _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(initialFieldSettings.tooltip) : initialFieldSettings.tooltip;
            }
            if ((!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(initialFieldSettings.thickness) && isSetFormFieldMode === true) &&
                this.initialFieldPropertyChanged.isThicknessChanged) {
                signatureField.thickness = initialFieldSettings.thickness;
            }
            if (initialFieldSettings.name && this.initialFieldPropertyChanged.isNameChanged &&
                !this.pdfViewer.magnificationModule.isFormFieldPageZoomed) {
                signatureField.name = this.pdfViewer.enableHtmlSanitizer ?
                    _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(initialFieldSettings.name) : initialFieldSettings.name;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(initialFieldSettings.isPrint) &&
                this.initialFieldPropertyChanged.isPrintChanged && !this.pdfViewer.magnificationModule.isFormFieldPageZoomed) {
                signatureField.isPrint = initialFieldSettings.isPrint;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(initialFieldSettings.customData) && this.initialFieldPropertyChanged.isCustomDataChanged &&
                initialFieldSettings.customData !== '') {
                signatureField.customData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(signatureField, initialFieldSettings.customData, this.pdfViewer.enableCollaborativeEditing);
            }
        }
        else {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureFieldSettings.isReadOnly) && this.signatureFieldPropertyChanged.isReadOnlyChanged &&
                signatureFieldSettings.isReadOnly !== false) {
                signatureField.isReadonly = signatureFieldSettings.isReadOnly;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureFieldSettings.isRequired) &&
                this.signatureFieldPropertyChanged.isRequiredChanged && !this.pdfViewer.magnificationModule.isFormFieldPageZoomed &&
                signatureFieldSettings.isRequired !== false) {
                signatureField.isRequired = signatureFieldSettings.isRequired;
            }
            if (signatureFieldSettings.visibility && this.signatureFieldPropertyChanged.isVisibilityChanged &&
                !this.pdfViewer.magnificationModule.isFormFieldPageZoomed && signatureFieldSettings.visibility !== 'visible') {
                signatureField.visibility = signatureFieldSettings.visibility;
            }
            if (signatureFieldSettings.tooltip && this.signatureFieldPropertyChanged.isTooltipChanged &&
                !this.pdfViewer.magnificationModule.isFormFieldPageZoomed) {
                signatureField.tooltip = this.pdfViewer.enableHtmlSanitizer ?
                    _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(signatureFieldSettings.tooltip) : signatureFieldSettings.tooltip;
            }
            if ((!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureFieldSettings.thickness) && isSetFormFieldMode === true) &&
                this.signatureFieldPropertyChanged.isThicknessChanged) {
                signatureField.thickness = signatureFieldSettings.thickness;
            }
            if (signatureFieldSettings.name && this.signatureFieldPropertyChanged.isNameChanged &&
                !this.pdfViewer.magnificationModule.isFormFieldPageZoomed) {
                signatureField.name = this.pdfViewer.enableHtmlSanitizer ?
                    _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.SanitizeHtmlHelper.sanitize(signatureFieldSettings.name) : signatureFieldSettings.name;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureFieldSettings.isPrint) && this.signatureFieldPropertyChanged.isPrintChanged &&
                !this.pdfViewer.magnificationModule.isFormFieldPageZoomed) {
                signatureField.isPrint = signatureFieldSettings.isPrint;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureFieldSettings.customData) && this.signatureFieldPropertyChanged.isCustomDataChanged &&
                signatureFieldSettings.customData !== '') {
                signatureField.customData = (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .applyCustomData */ .Mh)(signatureField, signatureFieldSettings.customData, this.pdfViewer.enableCollaborativeEditing);
            }
        }
    };
    /**
     * @param {SignatureFieldSettings} newSignatureFieldSettings - It describes about the new signature field settings
     * @param {boolean} isInitialField - It describes about the isInitialField
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateSignatureSettings = function (newSignatureFieldSettings, isInitialField) {
        isInitialField = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(isInitialField) ? isInitialField : false;
        if (isInitialField) {
            this.initialFieldPropertyChanged.isReadOnlyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.isReadOnly);
            this.initialFieldPropertyChanged.isRequiredChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.isRequired);
            this.initialFieldPropertyChanged.isVisibilityChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.visibility);
            this.initialFieldPropertyChanged.isTooltipChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.tooltip);
            this.initialFieldPropertyChanged.isNameChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.name);
            this.initialFieldPropertyChanged.isPrintChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.isPrint);
            this.initialFieldPropertyChanged.isThicknessChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.thickness);
            this.initialFieldPropertyChanged.isCustomDataChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.customData);
        }
        else {
            this.signatureFieldPropertyChanged.isReadOnlyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.isReadOnly);
            this.signatureFieldPropertyChanged.isRequiredChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.isRequired);
            this.signatureFieldPropertyChanged.isVisibilityChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.visibility);
            this.signatureFieldPropertyChanged.isTooltipChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.tooltip);
            this.signatureFieldPropertyChanged.isNameChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.name);
            this.signatureFieldPropertyChanged.isPrintChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.isPrint);
            this.signatureFieldPropertyChanged.isThicknessChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.thickness);
            this.signatureFieldPropertyChanged.isCustomDataChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(newSignatureFieldSettings.customData);
        }
    };
    /**
     * @param {TextFieldSettings} textFieldSettings - It describes about the text field settings
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateTextFieldSettings = function (textFieldSettings) {
        this.textFieldPropertyChanged.isReadOnlyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.isReadOnly);
        this.textFieldPropertyChanged.isRequiredChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.isRequired);
        this.textFieldPropertyChanged.isValueChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.value);
        this.textFieldPropertyChanged.isBackgroundColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.backgroundColor);
        this.textFieldPropertyChanged.isBorderColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.borderColor);
        this.textFieldPropertyChanged.isAlignmentChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.alignment);
        this.textFieldPropertyChanged.isColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.color);
        this.textFieldPropertyChanged.isFontFamilyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.fontFamily);
        this.textFieldPropertyChanged.isFontSizeChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.fontSize);
        this.textFieldPropertyChanged.isFontStyleChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.fontStyle);
        this.textFieldPropertyChanged.isNameChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.name);
        this.textFieldPropertyChanged.isToolTipChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.tooltip);
        this.textFieldPropertyChanged.isThicknessChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.thickness);
        this.textFieldPropertyChanged.isMaxLengthChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.maxLength);
        this.textFieldPropertyChanged.isVisibilityChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.visibility);
        this.textFieldPropertyChanged.isPrintChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.isPrint);
        this.textFieldPropertyChanged.isMultilineChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.isMultiline);
        this.textFieldPropertyChanged.isCustomDataChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFieldSettings.customData);
    };
    /**
     * @param {ButtonFieldSettings} buttonFieldSettings - It describes about the button field settings
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateButtonFieldSettings = function (buttonFieldSettings) {
        this.buttonFieldPropertyChanged.isReadOnlyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.isReadOnly);
        this.buttonFieldPropertyChanged.isRequiredChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.isRequired);
        // Nested buttonFieldSettings always has framework defaults ('' name/value, '#daeaf7'/white bg).
        // Only treat non-default values as intentional property overrides.
        var bg = buttonFieldSettings.backgroundColor;
        this.buttonFieldPropertyChanged.isBackgroundColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bg) && bg !== '' &&
            bg.toLowerCase() !== 'white' && bg.toLowerCase() !== '#ffffff' && bg.toLowerCase() !== '#fff' &&
            bg.toLowerCase() !== '#daeaf7ff';
        this.buttonFieldPropertyChanged.isBorderColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.borderColor);
        this.buttonFieldPropertyChanged.isAlignmentChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.alignment);
        this.buttonFieldPropertyChanged.isColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.color);
        this.buttonFieldPropertyChanged.isFontFamilyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.fontFamily);
        this.buttonFieldPropertyChanged.isFontSizeChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.fontSize);
        this.buttonFieldPropertyChanged.isFontStyleChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.fontStyle);
        this.buttonFieldPropertyChanged.isNameChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.name) &&
            buttonFieldSettings.name !== '';
        this.buttonFieldPropertyChanged.isToolTipChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.tooltip);
        this.buttonFieldPropertyChanged.isThicknessChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.thickness);
        this.buttonFieldPropertyChanged.isVisibilityChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.visibility);
        this.buttonFieldPropertyChanged.isPrintChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.isPrint);
        this.buttonFieldPropertyChanged.isValueChanged =
            (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.value) && buttonFieldSettings.value !== '') ||
                (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.text) && buttonFieldSettings.text !== '');
        this.buttonFieldPropertyChanged.isCustomDataChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.customData);
        this.buttonFieldPropertyChanged.isActionsChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(buttonFieldSettings.actions);
    };
    /**
     * @param {PasswordFieldSettings} passwordFieldSettings - It describes about the password field settings
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updatePasswordFieldSettings = function (passwordFieldSettings) {
        this.passwordFieldPropertyChanged.isReadOnlyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.isReadOnly);
        this.passwordFieldPropertyChanged.isRequiredChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.isRequired);
        this.passwordFieldPropertyChanged.isValueChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.value);
        this.passwordFieldPropertyChanged.isBackgroundColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.backgroundColor);
        this.passwordFieldPropertyChanged.isBorderColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.borderColor);
        this.passwordFieldPropertyChanged.isAlignmentChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.alignment);
        this.passwordFieldPropertyChanged.isColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.color);
        this.passwordFieldPropertyChanged.isFontFamilyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.fontFamily);
        this.passwordFieldPropertyChanged.isFontSizeChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.fontSize);
        this.passwordFieldPropertyChanged.isFontStyleChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.fontStyle);
        this.passwordFieldPropertyChanged.isNameChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.name);
        this.passwordFieldPropertyChanged.isToolTipChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.tooltip);
        this.passwordFieldPropertyChanged.isThicknessChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.thickness);
        this.passwordFieldPropertyChanged.isMaxLengthChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.maxLength);
        this.passwordFieldPropertyChanged.isVisibilityChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.visibility);
        this.passwordFieldPropertyChanged.isPrintChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.isPrint);
        this.passwordFieldPropertyChanged.isCustomDataChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(passwordFieldSettings.customData);
    };
    /**
     * @param {CheckBoxFieldSettings} checkBoxFieldSettings - It describes about the checkbox field settings
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateCheckBoxFieldSettings = function (checkBoxFieldSettings) {
        this.checkBoxFieldPropertyChanged.isReadOnlyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.isReadOnly);
        this.checkBoxFieldPropertyChanged.isRequiredChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.isRequired);
        this.checkBoxFieldPropertyChanged.isBackgroundColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.backgroundColor);
        this.checkBoxFieldPropertyChanged.isBorderColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.borderColor);
        this.checkBoxFieldPropertyChanged.isNameChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.name);
        this.checkBoxFieldPropertyChanged.isValueChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.value);
        this.checkBoxFieldPropertyChanged.isToolTipChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.tooltip);
        this.checkBoxFieldPropertyChanged.isThicknessChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.thickness);
        this.checkBoxFieldPropertyChanged.isVisibilityChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.visibility);
        this.checkBoxFieldPropertyChanged.isPrintChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.isPrint);
        this.checkBoxFieldPropertyChanged.isCheckedChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.isChecked);
        this.checkBoxFieldPropertyChanged.isCustomDataChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxFieldSettings.customData);
    };
    /**
     * @param {RadioButtonFieldSettings} radioButtonFieldSettings - It describes about the radio button field settings
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateRadioButtonFieldSettings = function (radioButtonFieldSettings) {
        this.radioButtonFieldPropertyChanged.isReadOnlyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.isReadOnly);
        this.radioButtonFieldPropertyChanged.isRequiredChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.isRequired);
        this.radioButtonFieldPropertyChanged.isBackgroundColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.backgroundColor);
        this.radioButtonFieldPropertyChanged.isBorderColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.borderColor);
        this.radioButtonFieldPropertyChanged.isNameChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.name);
        this.radioButtonFieldPropertyChanged.isValueChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.value);
        this.radioButtonFieldPropertyChanged.isToolTipChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.tooltip);
        this.radioButtonFieldPropertyChanged.isThicknessChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.thickness);
        this.radioButtonFieldPropertyChanged.isVisibilityChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.visibility);
        this.radioButtonFieldPropertyChanged.isPrintChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.isPrint);
        this.radioButtonFieldPropertyChanged.isSelectedChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.isSelected);
        this.radioButtonFieldPropertyChanged.isCustomDataChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radioButtonFieldSettings.customData);
    };
    /**
     * @param {DropdownFieldSettings} dropdownFieldSettings - It describes about the dropdown field settings
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateDropDownFieldSettings = function (dropdownFieldSettings) {
        this.dropdownFieldPropertyChanged.isReadOnlyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.isReadOnly);
        this.dropdownFieldPropertyChanged.isRequiredChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.isRequired);
        this.dropdownFieldPropertyChanged.isValueChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.value);
        this.dropdownFieldPropertyChanged.isBackgroundColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.backgroundColor);
        this.dropdownFieldPropertyChanged.isBorderColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.borderColor);
        this.dropdownFieldPropertyChanged.isAlignmentChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.alignment);
        this.dropdownFieldPropertyChanged.isColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.color);
        this.dropdownFieldPropertyChanged.isFontFamilyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.fontFamily);
        this.dropdownFieldPropertyChanged.isFontSizeChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.fontSize);
        this.dropdownFieldPropertyChanged.isFontStyleChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.fontStyle);
        this.dropdownFieldPropertyChanged.isNameChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.name);
        this.dropdownFieldPropertyChanged.isToolTipChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.tooltip);
        this.dropdownFieldPropertyChanged.isThicknessChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.thickness);
        this.dropdownFieldPropertyChanged.isVisibilityChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.visibility);
        this.dropdownFieldPropertyChanged.isPrintChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.isPrint);
        this.dropdownFieldPropertyChanged.isOptionChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.options);
        this.dropdownFieldPropertyChanged.isCustomDataChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dropdownFieldSettings.customData);
    };
    /**
     * @param {ListBoxFieldSettings} listBoxFieldSettings - It describes about the listBoxField settings
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateListBoxFieldSettings = function (listBoxFieldSettings) {
        this.listBoxFieldPropertyChanged.isReadOnlyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.isReadOnly);
        this.listBoxFieldPropertyChanged.isRequiredChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.isRequired);
        this.listBoxFieldPropertyChanged.isBackgroundColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.backgroundColor);
        this.listBoxFieldPropertyChanged.isBorderColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.borderColor);
        this.listBoxFieldPropertyChanged.isAlignmentChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.alignment);
        this.listBoxFieldPropertyChanged.isColorChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.color);
        this.listBoxFieldPropertyChanged.isFontFamilyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.fontFamily);
        this.listBoxFieldPropertyChanged.isFontSizeChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.fontSize);
        this.listBoxFieldPropertyChanged.isFontStyleChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.fontStyle);
        this.listBoxFieldPropertyChanged.isNameChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.name);
        this.listBoxFieldPropertyChanged.isToolTipChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.tooltip);
        this.listBoxFieldPropertyChanged.isThicknessChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.thickness);
        this.listBoxFieldPropertyChanged.isVisibilityChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.visibility);
        this.listBoxFieldPropertyChanged.isPrintChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.isPrint);
        this.listBoxFieldPropertyChanged.isOptionChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.options);
        this.listBoxFieldPropertyChanged.isCustomDataChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxFieldSettings.customData);
    };
    /**
     * Applies bold/italic/underline/strikeout from drawingObject.font onto a button input.
     * Mirrors updateTextboxFieldProperties so reload restores caption font styles.
     *
     * @param {HTMLElement} inputElement - Button input element.
     * @param {PdfFormFieldBaseModel} drawingObject - Field model with font flags.
     * @returns {void}
     */
    FormDesigner.prototype.applyButtonFontStyleFromModel = function (inputElement, drawingObject) {
        var font = drawingObject && drawingObject.font;
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(font)) {
            return;
        }
        inputElement.style.fontWeight = font.isBold ? 'bold' : '';
        inputElement.style.fontStyle = font.isItalic ? 'italic' : '';
        if (font.isUnderline && font.isStrikeout) {
            inputElement.style.textDecoration = 'underline line-through';
        }
        else if (font.isStrikeout) {
            inputElement.style.textDecoration = 'line-through';
        }
        else if (font.isUnderline) {
            inputElement.style.textDecoration = 'underline';
        }
        else {
            inputElement.style.textDecoration = '';
        }
    };
    /**
     * @param {BarcodeFieldSettings} barcodeFieldSettings - It describes about the barcode field settings
     * @private
     * @returns {void}
     */
    FormDesigner.prototype.updateBarcodeFieldSettings = function (barcodeFieldSettings) {
        this.barcodeFieldPropertyChanged.isNameChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.name);
        this.barcodeFieldPropertyChanged.isToolTipChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.tooltip);
        this.barcodeFieldPropertyChanged.isSymbologyChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.symbology);
        this.barcodeFieldPropertyChanged.isXDimensionChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.xDimension);
        this.barcodeFieldPropertyChanged.isErrorCorrectionLevelChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.errorCorrectionLevel);
        this.barcodeFieldPropertyChanged.isValueFormatChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.valueFormat);
        this.barcodeFieldPropertyChanged.isFieldsChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.fields);
        this.barcodeFieldPropertyChanged.isIncludeFieldNamesChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.includeFieldNames);
        this.barcodeFieldPropertyChanged.isCompressDataChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.compressData);
        this.barcodeFieldPropertyChanged.isCustomValueChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.customValue);
        this.barcodeFieldPropertyChanged.isCaptionChanged = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeFieldSettings.caption);
    };
    /**
     * Applies the supplied barcode settings onto an existing barcode field.
     * Only the supplied properties are changed; the remaining ones keep their value.
     * @param {PdfFormFieldBaseModel} formFieldObject - The barcode field to update.
     * @param {BarcodeFieldSettings} options - The barcode settings to apply.
     * @param {HTMLElement} htmlElement - The barcode content element.
     * @returns {void}
     */
    FormDesigner.prototype.applyBarcodeFieldSettings = function (formFieldObject, options, htmlElement) {
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options)) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.symbology)) {
                formFieldObject.symbology = options.symbology;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.xDimension)) {
                formFieldObject.xDimension = options.xDimension;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.errorCorrectionLevel)) {
                formFieldObject.errorCorrectionLevel = options.errorCorrectionLevel;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.valueFormat)) {
                formFieldObject.valueFormat = options.valueFormat;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.fields)) {
                formFieldObject.fields = options.fields;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.includeFieldNames)) {
                formFieldObject.includeFieldNames = options.includeFieldNames;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.compressData)) {
                formFieldObject.compressData = options.compressData;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.customValue)) {
                formFieldObject.customValue = options.customValue;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(options.caption)) {
                formFieldObject.caption = options.caption;
            }
            this.updateBarcodeFieldProperties(formFieldObject, htmlElement);
        }
    };
    FormDesigner.prototype.getFontStyleName = function (fontStyle, drawingObject) {
        var fontStyleName = 'None';
        if (fontStyle === 1) {
            drawingObject.font.isBold = true;
            fontStyleName = 'Bold';
        }
        if (fontStyle === 2) {
            drawingObject.font.isItalic = true;
            fontStyleName = 'Italic';
        }
        if (fontStyle === 3) {
            drawingObject.font.isBold = true;
            drawingObject.font.isItalic = true;
            fontStyleName = 'Bold Italic';
        }
        if (fontStyle === 4) {
            drawingObject.font.isUnderline = true;
            fontStyleName = 'Underline';
        }
        if (fontStyle === 5) {
            drawingObject.font.isBold = true;
            drawingObject.font.isUnderline = true;
            fontStyleName = 'Bold Underline';
        }
        if (fontStyle === 6) {
            drawingObject.font.isUnderline = true;
            drawingObject.font.isItalic = true;
            fontStyleName = 'Underline Italic';
        }
        if (fontStyle === 7) {
            drawingObject.font.isBold = true;
            drawingObject.font.isItalic = true;
            drawingObject.font.isUnderline = true;
            fontStyleName = 'Bold Italic Underline';
        }
        if (fontStyle === 8) {
            drawingObject.font.isStrikeout = true;
            fontStyleName = 'Strikethrough';
        }
        if (fontStyle === 9) {
            drawingObject.font.isBold = true;
            drawingObject.font.isStrikeout = true;
            fontStyleName = 'Bold Strikethrough';
        }
        if (fontStyle === 10) {
            drawingObject.font.isItalic = true;
            drawingObject.font.isStrikeout = true;
            fontStyleName = 'Italic Strikethrough';
        }
        if (fontStyle === 11) {
            drawingObject.font.isBold = true;
            drawingObject.font.isItalic = true;
            drawingObject.font.isStrikeout = true;
            fontStyleName = 'Bold Italic Strikethrough';
        }
        if (fontStyle === 12) {
            drawingObject.font.isUnderline = true;
            drawingObject.font.isStrikeout = true;
            fontStyleName = 'Underline Strikethrough';
        }
        if (fontStyle === 13) {
            drawingObject.font.isBold = true;
            drawingObject.font.isUnderline = true;
            drawingObject.font.isStrikeout = true;
            fontStyleName = 'Bold Underline Strikethrough';
        }
        if (fontStyle === 14) {
            drawingObject.font.isItalic = true;
            drawingObject.font.isUnderline = true;
            drawingObject.font.isStrikeout = true;
            fontStyleName = 'Italic Underline Strikethrough';
        }
        if (fontStyle === 15) {
            drawingObject.font.isBold = true;
            drawingObject.font.isItalic = true;
            drawingObject.font.isUnderline = true;
            drawingObject.font.isStrikeout = true;
            fontStyleName = 'Bold Italic Underline Strikethrough';
        }
        return fontStyleName;
    };
    FormDesigner.prototype.getAlignment = function (alignment) {
        var align;
        if (alignment === 'left') {
            align = 'left';
        }
        else if (alignment === 'right') {
            align = 'right';
        }
        else if (alignment === 'center') {
            align = 'center';
        }
        this.formFieldAlign = align;
    };
    FormDesigner.prototype.getFontStyle = function (font) {
        if (font.isBold) {
            this.formFieldBold = 'bold';
        }
        else {
            this.formFieldBold = 'normal';
        }
        if (font.isItalic) {
            this.formFieldItalic = 'italic';
        }
        else {
            this.formFieldItalic = 'normal';
        }
        if (font.isUnderline) {
            this.formFieldUnderline = 'underline';
        }
        else {
            this.formFieldUnderline = 'none';
        }
        if (font.isStrikeout) {
            this.formFieldStrikeOut = 'line-through';
        }
        else {
            this.formFieldStrikeOut = 'none';
        }
    };
    /**
     * Reads customData.collaborationId from a form field payload.
     *
     * @param {FormFieldModel} formField - Form field payload
     * @returns {string} collaboration id, or an empty string when missing
     */
    FormDesigner.prototype.getCollaborationId = function (formField) {
        var customData = formField && formField.customData;
        return customData && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(customData.collaborationId) ? customData.collaborationId : '';
    };
    /**
     * Finds the local form field that shares the remote collaboration id.
     * Falls back to field id so older payloads still resolve.
     *
     * @param {FormFieldModel} formField - Remote form field payload
     * @returns {PdfFormFieldBaseModel} matching local field, or undefined
     */
    FormDesigner.prototype.findFieldByCollaborationId = function (formField) {
        var collaborationId = this.getCollaborationId(formField);
        var collections = this.pdfViewer.formFieldCollection || [];
        if (collaborationId) {
            var matched = collections.find(function (field) {
                var fieldData = field.customData;
                return fieldData && fieldData.collaborationId === collaborationId;
            });
            if (matched) {
                return matched;
            }
            var publicMatch_1 = (this.pdfViewer.formFieldCollections || []).find(function (field) {
                var fieldData = field.customData;
                return fieldData && fieldData.collaborationId === collaborationId;
            });
            if (publicMatch_1) {
                return collections.find(function (field) { return field.id === publicMatch_1.id; });
            }
        }
        if (formField && formField.id) {
            return collections.find(function (field) { return field.id === formField.id; });
        }
        return undefined;
    };
    /**
     * Adds a remote form field to the viewer.
     * Called when a collaborator creates a new form field.
     *
     * @private
     * @param {FormFieldModel} formField - Form field object to add
     * @returns {void}
     */
    FormDesigner.prototype.addRemoteFormField = function (formField) {
        try {
            if (!formField || !formField.type) {
                console.warn('[FormDesigner] Invalid form field object for add');
                return;
            }
            // Convert form field object to settings object expected by addFormField
            var normalizedBounds = this.pdfViewer.formFieldsModule.normalizeBounds(formField.bounds);
            var settings = {
                bounds: normalizedBounds || {
                    X: 0,
                    Y: 0,
                    Width: 100,
                    Height: 20
                },
                name: formField.name,
                value: formField.value,
                pageNumber: formField.pageNumber || formField.pageIndex + 1,
                fontFamily: formField.fontFamily,
                fontSize: formField.fontSize,
                fontStyle: formField.fontStyle,
                color: formField.color,
                backgroundColor: formField.backgroundColor,
                isReadOnly: formField.isReadonly,
                alignment: formField.alignment,
                visibility: formField.visibility,
                isRequired: formField.isRequired,
                isPrint: formField.isPrint,
                tooltip: formField.tooltip,
                customData: formField.customData,
                borderColor: formField.borderColor,
                thickness: formField.thickness
            };
            // Add type-specific properties
            if (formField.type === 'Textbox') {
                settings.isMultiline = formField.isMultiline || false;
                settings.maxLength = formField.maxLength;
                settings.insertSpaces = formField.insertSpaces;
            }
            else if (formField.type === 'Password') {
                settings.maxLength = formField.maxLength;
            }
            else if (formField.type === 'DropdownList') {
                settings.options = formField.options || [];
                settings.selectedIndex = formField.selectedIndex || [0];
            }
            else if (formField.type === 'ListBox') {
                settings.options = formField.options || [];
                settings.selectedIndex = formField.selectedIndex || [0];
            }
            else if (formField.type === 'Checkbox') {
                settings.isChecked = formField.isChecked || false;
            }
            else if (formField.type === 'RadioButton') {
                settings.isSelected = formField.isSelected || false;
            }
            else if (formField.type === 'SignatureField') {
                settings.signatureIndicatorSettings = formField.signatureIndicatorSettings;
            }
            else if (formField.type === 'ButtonField' ||
                formField.type === 'Button') {
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.actions)) {
                    settings.actions = formField.actions;
                }
            }
            if (this.pdfViewer.enableCollaborativeEditing) {
                (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_13__/* .ensureCollaborationId */ .pi)(settings);
            }
            this.addFormField(formField.type, settings, false);
        }
        catch (error) {
            console.error('[FormDesigner] Error adding remote form field:', error);
        }
    };
    /**
     * Updates a remote form field in the viewer.
     * Called when a collaborator modifies a form field.
     * Uses the public updateFormField API to apply changes.
     *
     * @private
     * @param {FormFieldModel} formField - Remote form field object with updated properties
     * @returns {void}
     */
    FormDesigner.prototype.updateRemoteFormField = function (formField) {
        try {
            var localField = this.findFieldByCollaborationId(formField);
            if (!formField || (!formField.id && !localField)) {
                console.warn('[FormDesigner] Invalid form field object for update');
                return;
            }
            var targetId_1 = localField ? localField.id : formField.id;
            // Build update options from the remote form field data
            var updateOptions = {};
            // Add properties that changed
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.name)) {
                updateOptions.name = formField.name;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.value)) {
                updateOptions.value = formField.value;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.bounds)) {
                updateOptions.bounds = {
                    X: formField.bounds.x ? formField.bounds.x : formField.bounds.X,
                    Y: formField.bounds.y ? formField.bounds.y : formField.bounds.Y,
                    Width: formField.bounds.width ? formField.bounds.width : formField.bounds.Width,
                    Height: formField.bounds.height ? formField.bounds.height : formField.bounds.
                        Height
                };
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.fontFamily)) {
                updateOptions.fontFamily = formField.fontFamily;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.fontSize)) {
                updateOptions.fontSize = formField.fontSize;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.fontStyle)) {
                updateOptions.fontStyle = formField.fontStyle;
                if (formField.font.isBold) {
                    updateOptions.fontStyle = _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Bold;
                }
                else if (formField.font.isItalic) {
                    updateOptions.fontStyle = _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Italic;
                }
                else if (formField.font.isUnderline) {
                    updateOptions.fontStyle = _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Underline;
                }
                else if (formField.font.isStrikeout) {
                    updateOptions.fontStyle = _base_types__WEBPACK_IMPORTED_MODULE_8__/* .FontStyle */ .zz.Strikethrough;
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.color)) {
                updateOptions.color = formField.color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.backgroundColor)) {
                updateOptions.backgroundColor = formField.backgroundColor;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.borderColor)) {
                updateOptions.borderColor = formField.borderColor;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.thickness)) {
                updateOptions.thickness = formField.thickness;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.alignment)) {
                updateOptions.alignment = formField.alignment;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.isReadonly)) {
                updateOptions.isReadOnly = formField.isReadonly;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.isPrint)) {
                updateOptions.isPrint = formField.isPrint;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.tooltip)) {
                updateOptions.tooltip = formField.tooltip;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.isRequired)) {
                updateOptions.isRequired = formField.isRequired;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.isMultiline)) {
                updateOptions.isMultiline = formField.isMultiline;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.insertSpaces)) {
                updateOptions.insertSpaces = formField.insertSpaces;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.maxLength)) {
                updateOptions.maxLength = formField.maxLength;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.visibility)) {
                updateOptions.visibility = formField.visibility;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.isChecked)) {
                updateOptions.isChecked = formField.isChecked;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.isSelected)) {
                updateOptions.isSelected = formField.isSelected;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.options)) {
                updateOptions.options = formField.options;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.selectedIndex)) {
                updateOptions.selectedIndex = formField.selectedIndex;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.signatureType)) {
                updateOptions.signatureType = formField.signatureType;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.signatureIndicatorSettings)) {
                updateOptions.signatureIndicatorSettings = formField.signatureIndicatorSettings;
            }
            // Public FormFieldType is 'ButtonField'; designer annotation type is 'Button'.
            if ((formField.type === 'ButtonField' ||
                formField.formFieldAnnotationType === 'Button') &&
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formField.actions)) {
                updateOptions.actions = formField.actions;
            }
            var currentdField = localField || this.pdfViewer.formFieldCollection.find(function (field) { return field.id === targetId_1; });
            if (currentdField && currentdField.value !== formField.value && (formField.type === 'SignatureField' || formField.formFieldAnnotationType === 'SignatureField' ||
                formField.type === 'InitialField' || formField.formFieldAnnotationType === 'InitialField')) {
                var signatureField = Object.assign({}, formField, { id: targetId_1 });
                if (formField.value !== '') {
                    this.pdfViewer.updateFormFieldValue(signatureField);
                }
                else {
                    this.pdfViewer.formFieldsModule.clearFormField(signatureField);
                }
            }
            else {
                // Use the public updateFormField API to apply all changes
                this.updateFormField(targetId_1, updateOptions);
            }
        }
        catch (error) {
            console.error('[FormDesigner] Error updating remote form field:', error);
        }
    };
    /**
     * Deletes a remote form field from the viewer.
     * Called when a collaborator deletes a form field.
     *
     * @private
     * @param {FormFieldModel} formField - Form field object to delete
     * @returns {void}
     */
    FormDesigner.prototype.deleteRemoteFormField = function (formField) {
        try {
            var localField = this.findFieldByCollaborationId(formField);
            if (!formField || (!formField.id && !localField)) {
                console.warn('[FormDesigner] Invalid form field object for delete');
                return;
            }
            this.deleteFormField({ id: localField ? localField.id : formField.id }, false);
        }
        catch (error) {
            console.error('[FormDesigner] Error deleting remote form field:', error);
        }
    };
    /** Default format script for DateTimeTool-placed textboxes (SoT locked default). */
    FormDesigner.defaultDateTimeFormatScript = 'AFDate_FormatEx("m/d/yy")';
    /** Locked Date catalog for Format tab (UI only — 23 items). */
    FormDesigner.dateFormatCatalog = [
        'm/d', 'm/d/yy', 'm/d/yyyy', 'mm/dd/yy', 'mm/dd/yyyy', 'mm/yy', 'mm/yyyy',
        'd-mmm', 'd-mmm-yy', 'd-mmm-yyyy', 'dd-mmm-yy', 'dd-mmm-yyyy',
        'yy-mm-dd', 'yyyy-mm-dd', 'mmm-yy', 'mmm-yyy', 'mmm-yyyy',
        'mmm d , yyyy', 'mmmm d, yyyy',
        'm/d/yy h:MM tt', 'm/d/yyyy h:MM tt', 'm/d/yy HH:MM', 'm/d/yyyy HH:MM'
    ];
    /** Locked Time catalog for Format tab (UI only — 4 items). */
    FormDesigner.timeFormatCatalog = [
        'HH:MM', 'h:MM tt', 'HH:MM:ss', 'h:MM:ss tt'
    ];
    FormDesigner.customFormatLabel = 'Custom';
    return FormDesigner;
}());



/***/ })

}]);