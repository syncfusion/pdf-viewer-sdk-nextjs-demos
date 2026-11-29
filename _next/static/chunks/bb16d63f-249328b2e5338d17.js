"use strict";
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[5887],{

/***/ 81397:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   C: () => (/* binding */ FormFields)
/* harmony export */ });
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(66340);
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(13040);
/* harmony import */ var _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(43575);
/* harmony import */ var _syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(17995);
/* harmony import */ var _base_af_format__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7369);
/* harmony import */ var _pdf_base_fontData__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(8638);
/* harmony import */ var _collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(26373);
/* harmony import */ var _pdf_base_barcode_generator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(31272);








/**
 * The `FormFields` module is to render formfields in the PDF document.
 *
 * @hidden
 */
var FormFields = /** @class */ (function () {
    /**
     * @param {PdfViewer} viewer - It describes about the viewer
     * @param {PdfViewerBase} base - It describes about the base
     * @private
     * @returns {void}
     */
    function FormFields(viewer, base) {
        this.maintainTabIndex = {};
        this.maintanMinTabindex = {};
        this.isSignatureField = false;
        this.indicatorPaddingValue = 4;
        this.isKeyDownCheck = false;
        /**
         * @private
         */
        this.readOnlyCollection = [];
        /**
         * @private
         */
        this.isCollaborativeImport = false;
        this.isSignatureRendered = false;
        /**
         * @private
         */
        this.signatureFieldCollection = [];
        this.selectedIndex = [];
        /**
         * @private
         */
        this.renderedPageList = [];
        /**
         * @private
         */
        this.arialFontData = '';
        this.pdfViewer = viewer;
        this.pdfViewerBase = base;
        this.arialFontData = (0,_pdf_base_fontData__WEBPACK_IMPORTED_MODULE_7__/* .getArialFontData */ .V)();
    }
    /**
     * @param {number} pageIndex - It describes about the page index
     * @param {boolean} isImportFormField - It describes about the isImportFormField
     * @private
     * @returns {void}
     */
    FormFields.prototype.renderFormFields = function (pageIndex, isImportFormField) {
        var _this = this;
        if (this.pdfViewer.isFormFieldDocument || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(this.pdfViewer.formFieldsModule.formFieldsData) &&
            this.pdfViewer.formFieldsModule.formFieldsData.length > 0) {
            (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.initializeTelemetryFeature)('Form Field Add/Edit', 'PDFViewer');
        }
        this.maxTabIndex = 0;
        this.minTabIndex = -1;
        if (this.renderedPageList.indexOf(pageIndex) !== -1 && !isImportFormField) {
            this.data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
            if (!this.data || this.data === '[]') {
                this.data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
            }
        }
        else {
            this.data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
        }
        if (this.data) {
            this.formFieldsData = JSON.parse(this.data);
            if (this.formFieldsData[0] === '[') {
                this.formFieldsData = JSON.parse(this.formFieldsData);
            }
            var textLayer = document.getElementById(this.pdfViewer.element.id + '_textLayer_' + pageIndex);
            var canvasElement = document.getElementById(this.pdfViewer.element.id + '_pageCanvas_' + pageIndex);
            var count = void 0;
            if (this.formFieldsData !== null && canvasElement !== null && textLayer !== null) {
                var flag = false;
                for (var i = 0; i < this.formFieldsData.length; i++) {
                    var formField = this.formFieldsData[parseInt(i.toString(), 10)];
                    if (!flag && (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(formField.ActualFieldName) && formField.PageIndex === pageIndex) {
                        count = parseInt(formField.FieldName.slice(formField.FieldName.lastIndexOf('_') + 1), 10);
                        flag = true;
                    }
                }
                if (this.renderedPageList.indexOf(pageIndex) === -1) {
                    this.renderedPageList.push(pageIndex);
                }
                var _loop_1 = function (i) {
                    var currentData = this_1.formFieldsData[parseInt(i.toString(), 10)];
                    if (currentData.FieldName !== '') {
                        if (currentData.IsInitialField) {
                            currentData.Name = 'InitialField';
                        }
                        var font = currentData['Font'];
                        if (this_1.pdfViewer.formDesigner) {
                            if (currentData['PageIndex'] === pageIndex) {
                                var fontFamily = font && font.Name;
                                var fontStyle = void 0;
                                var fontSize = void 0;
                                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) && font.Height) {
                                    if (font.Italic) {
                                        fontStyle = 'Italic';
                                    }
                                    if (font.Bold) {
                                        fontStyle = 'Bold';
                                    }
                                    if (font.Strikeout) {
                                        fontStyle = 'Strikethrough';
                                    }
                                    if (font.Underline) {
                                        fontStyle = 'Underline';
                                    }
                                    fontSize = this_1.ConvertPointToPixel(font.Size);
                                }
                                var textAlignment = currentData.Alignment === 2 ? 'right' : (currentData.Alignment === 1 ? 'center' : 'left');
                                var backgroundColor = currentData['BackColor'];
                                var bounds = currentData['LineBounds'];
                                var backColor = 'rgba(' + backgroundColor.R + ',' + backgroundColor.G + ',' + backgroundColor.B + ',' + 1 + ')';
                                if (currentData.IsTransparent === true) {
                                    backColor = 'rgba(0,0,0,0)';
                                }
                                backColor = this_1.rgbaToHex(backColor);
                                // set default color if field have black color as bg.
                                if (backColor === '#000000ff') {
                                    backColor = '#daeaf7ff';
                                }
                                var fontColor = currentData['FontColor'];
                                var left = this_1.ConvertPointToPixel(bounds.X);
                                var top_1 = this_1.ConvertPointToPixel(bounds.Y);
                                var width = this_1.ConvertPointToPixel(bounds.Width);
                                var height = this_1.ConvertPointToPixel(bounds.Height);
                                var boundArray = { left: left, top: top_1, width: width, height: height };
                                var isFieldRotated = false;
                                var rotateFieldAngle = 0;
                                if (currentData['Rotation'] !== 0) {
                                    if (currentData['RotationAngle'] === -90 || currentData['RotationAngle'] === -270 || currentData['RotationAngle'] === -180) {
                                        boundArray = this_1.getBounds(boundArray, pageIndex, 0, isFieldRotated);
                                    }
                                }
                                else {
                                    isFieldRotated = true;
                                    boundArray = this_1.getBounds(boundArray, pageIndex, 0, isFieldRotated);
                                    rotateFieldAngle = this_1.getAngle(pageIndex);
                                }
                                var foreColor = 'rgba(' + fontColor.R + ',' + fontColor.G + ',' + fontColor.B + ',' + 1 + ')';
                                foreColor = this_1.rgbaToHex(foreColor);
                                var borderColor = currentData['BorderColor'];
                                var borderRGB = void 0;
                                if (currentData.IsTansparentBorderColor) {
                                    borderRGB = 'rgba(' + borderColor.R + ',' + borderColor.G + ',' + borderColor.B + ',' + 0 + ')';
                                }
                                else {
                                    borderRGB = 'rgba(' + borderColor.R + ',' + borderColor.G + ',' + borderColor.B + ',' + 1 + ')';
                                }
                                borderRGB = this_1.rgbaToHex(borderRGB);
                                var borderWidth = currentData['BorderWidth'];
                                this_1.selectedIndex = [];
                                var elementValue = '';
                                if (currentData.Name === 'RadioButton' || currentData.Name === 'CheckBox') {
                                    elementValue = currentData['Text'] ? currentData['Text'] : currentData['Value'];
                                }
                                else {
                                    elementValue = currentData['Text'];
                                }
                                var indicatorSettings = (currentData['Name'] === 'SignatureField') ? this_1.pdfViewer.signatureFieldSettings.signatureIndicatorSettings : this_1.pdfViewer.initialFieldSettings.initialIndicatorSettings;
                                var fieldProperties = {
                                    bounds: { X: boundArray.left, Y: boundArray.top, Width: boundArray.width,
                                        Height: boundArray.height }, pageNumber: currentData['PageIndex'] + 1,
                                    name: currentData['ActualFieldName'] ? currentData['ActualFieldName'] : currentData['FieldName'],
                                    tooltip: currentData['ToolTip'], value: elementValue, insertSpaces: currentData['InsertSpaces'],
                                    isChecked: currentData['Selected'], isSelected: currentData['Selected'], fontFamily: fontFamily,
                                    fontStyle: fontStyle, backgroundColor: backColor, color: foreColor, borderColor: borderRGB,
                                    thickness: borderWidth, fontSize: fontSize, isMultiline: currentData.Multiline,
                                    rotateAngle: rotateFieldAngle,
                                    // R2-FIX-04: propagate date markers so designer-mode rebuild
                                    // routes through the composite branch (text + trailing picker button).
                                    isDateField: currentData.IsDateField === true,
                                    isRequired: currentData['IsRequired'], alignment: textAlignment,
                                    options: this_1.getListValues(currentData), selectedIndex: this_1.selectedIndex,
                                    maxLength: currentData.MaxLength, visibility: currentData.Visible === 1 ? 'hidden' : 'visible',
                                    font: { isItalic: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) ? font.Italic : false, isBold: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) ?
                                            font.Bold : false, isStrikeout: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) ? font.Strikeout : false,
                                        isUnderline: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) ? font.Underline : false },
                                    isTransparent: currentData.IsTransparent,
                                    customData: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['CustomData']) ? typeof currentData['CustomData'] === 'object'
                                        ? currentData['CustomData'] : currentData['CustomData'].trim() !== ''
                                        ? JSON.parse(currentData['CustomData']) : '' : '',
                                    signatureIndicatorSettings: indicatorSettings,
                                    isUnisonSelected: currentData['IsUnisonSelected'],
                                    actions: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['Actions']) ? currentData['Actions'] : undefined
                                };
                                fieldProperties.isReadOnly = currentData['IsReadonly'];
                                if (!currentData.id && this_1.pdfViewer.formFieldCollections[parseInt(i.toString(), 10)] && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['ActualFieldName'])) {
                                    fieldProperties.id = this_1.pdfViewer.formFieldCollections[parseInt(i.toString(), 10)].id;
                                }
                                if (currentData.Name === 'DropDown' || currentData.Name === 'ListBox') {
                                    fieldProperties.value = currentData['SelectedValue'];
                                }
                                if (currentData.Name === 'Barcode') {
                                    fieldProperties.symbology =
                                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['Symbology']) ? currentData['Symbology'] : _index__WEBPACK_IMPORTED_MODULE_0__/* .BarcodeSymbology */ .SWc.PDF417;
                                    fieldProperties.xDimension =
                                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['XDimension']) ? currentData['XDimension'] : 4;
                                    fieldProperties.errorCorrectionLevel =
                                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['ErrorCorrectionLevel']) ? currentData['ErrorCorrectionLevel'] : _index__WEBPACK_IMPORTED_MODULE_0__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level5;
                                    fieldProperties.valueFormat =
                                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['ValueFormat']) ? currentData['ValueFormat'] : _index__WEBPACK_IMPORTED_MODULE_0__/* .BarcodeValueFormat */ .TyU.TabDelimited;
                                    fieldProperties.fields =
                                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['Fields']) ? currentData['Fields'] : [];
                                    fieldProperties.includeFieldNames =
                                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['IncludeFieldNames']) ? currentData['IncludeFieldNames'] : true;
                                    fieldProperties.compressData =
                                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['CompressData']) ? currentData['CompressData'] : false;
                                    fieldProperties.customValue =
                                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['CustomValue']) ? currentData['CustomValue'] : '';
                                    fieldProperties.caption =
                                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['Caption']) ? currentData['Caption'] : '';
                                }
                                var fieldType = this_1.getFormFieldType(currentData);
                                if (currentData.Name !== 'SignatureText' && currentData.Name !== 'SignatureImage') {
                                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(this_1.getFormFieldType(currentData))) {
                                        if (currentData.IsRequired) {
                                            var thickness = fieldProperties.thickness;
                                            thickness = thickness > 0 ? thickness : 1;
                                            fieldProperties.thickness = thickness;
                                        }
                                        var addedElement1 = this_1.pdfViewer.formDesignerModule.
                                            addField(fieldType, fieldProperties, false, fieldProperties.id);
                                        if (addedElement1 && addedElement1.parentElement) {
                                            currentData.id = addedElement1.parentElement.id.split('_')[0];
                                        }
                                        if (addedElement1 && addedElement1.style.visibility === 'hidden') {
                                            addedElement1.childNodes[0].disabled = true;
                                        }
                                    }
                                }
                                if (fieldType === 'SignatureField' || fieldType === 'InitialField') {
                                    this_1.addSignaturePath(currentData, count);
                                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData.Value) && currentData.Value !== '') {
                                        this_1.renderExistingAnnnot(currentData, currentData['PageIndex'] + 1, null, isFieldRotated);
                                        this_1.isSignatureRendered = true;
                                        count++;
                                    }
                                }
                                if (currentData.ActualFieldName == null && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData.FieldName) && this_1.formFieldsData.filter(function (item) { return !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(item.FieldName) && item.FieldName.includes(currentData.FieldName.replace(/_\d$/, '')); }).filter(function (value) { return value.Name !== 'ink'; }).length === 0) {
                                    this_1.renderExistingAnnnot(currentData, currentData['PageIndex'] + 1, null, isFieldRotated);
                                    this_1.pdfViewerBase.signatureModule.storeSignatureData(pageIndex, currentData);
                                    this_1.isSignatureRendered = true;
                                    count++;
                                }
                                this_1.pdfViewerBase.isLoadedFormFieldAdded = true;
                            }
                        }
                        else {
                            if (currentData['PageIndex'] === pageIndex) {
                                var field = this_1.createFormFields(currentData, pageIndex, i, null, count);
                                var inputField = field.currentField;
                                var signCount = field.count;
                                var isFieldRotated = false;
                                if (currentData.ActualFieldName === null && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData.FieldName) && this_1.formFieldsData.filter(function (item) { return !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(item.FieldName) && item.FieldName.includes(currentData.FieldName.replace(/_\d$/, '')); }).filter(function (value) { return value.Name !== 'ink'; }).length === 0) {
                                    this_1.renderExistingAnnnot(currentData, currentData['PageIndex'] + 1, null, isFieldRotated);
                                    this_1.pdfViewerBase.signatureModule.storeSignatureData(pageIndex, currentData);
                                    this_1.isSignatureRendered = true;
                                    count++;
                                }
                                if (inputField) {
                                    var divElement = this_1.createParentElement(currentData, pageIndex);
                                    var bounds = currentData['LineBounds'];
                                    var font_1 = currentData['Font'];
                                    var rotateAngle = 0;
                                    if (currentData['Rotation'] === 0) {
                                        isFieldRotated = true;
                                        rotateAngle = this_1.getAngle(pageIndex);
                                        if (divElement) {
                                            divElement.style.transform = 'rotate(' + rotateAngle + 'deg)';
                                        }
                                        else {
                                            inputField.style.transform = 'rotate(' + rotateAngle + 'deg)';
                                        }
                                    }
                                    else {
                                        if (divElement) {
                                            divElement.style.transform = 'rotate(' + rotateAngle + 'deg)';
                                        }
                                        else {
                                            inputField.style.transform = 'rotate(' + rotateAngle + 'deg)';
                                        }
                                    }
                                    this_1.applyPosition(inputField, bounds, font_1, pageIndex, 0, isFieldRotated);
                                    var isDateTimeComposite = !!inputField._pvDateTimeComposite
                                        || (inputField.classList && inputField.classList.contains('e-pv-datetime-composite'));
                                    var dateTimeTextInput = isDateTimeComposite
                                        ? inputField.querySelector('.e-pv-formfield-input')
                                        : null;
                                    var valueTarget = (dateTimeTextInput || inputField);
                                    valueTarget.InsertSpaces = currentData.InsertSpaces;
                                    if (valueTarget.InsertSpaces) {
                                        var zoomFactor = this_1.pdfViewerBase.getZoomFactor();
                                        var spacing = ((parseInt(inputField.style.width, 10) / valueTarget.maxLength)
                                            - (parseFloat(valueTarget.style.fontSize || inputField.style.fontSize) / 2)) - (0.6 * zoomFactor);
                                        valueTarget.style.letterSpacing = '' + spacing + 'px';
                                        valueTarget.style.fontFamily = 'monospace';
                                        valueTarget.style.paddingLeft = (spacing / 2) + 'px';
                                    }
                                    // I6/I7: Button widgets with shared FieldName get a FieldUniqueKey-based id.
                                    currentData['uniqueID'] = (currentData.Name === 'Button' && currentData.FieldUniqueKey) ?
                                        (this_1.pdfViewer.element.id + '_' +
                                            String(currentData.FieldUniqueKey).replace(/[^0-9a-zA-Z#_-]+/g, '') +
                                            '_input_' + pageIndex + '_' + i) :
                                        (this_1.pdfViewer.element.id + 'input_' + pageIndex + '_' + i);
                                    for (var j = 0; j < this_1.pdfViewer.formFieldCollections.length; j++) {
                                        if ((valueTarget.type === 'text' || valueTarget.type === 'password' || valueTarget.type === 'textarea') && currentData.Name !== 'SignatureField') {
                                            if (currentData['uniqueID'] === this_1.pdfViewer.formFieldCollections[parseInt(j.toString(), 10)].id) {
                                                this_1.pdfViewer.formFieldCollections[parseInt(j.toString(), 10)].value = currentData['Text'];
                                            }
                                        }
                                    }
                                    if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData.Value)) {
                                        currentData.Value = currentData['Text'];
                                    }
                                    if (currentData.ToolTip) {
                                        this_1.setToolTip(currentData.ToolTip, dateTimeTextInput || inputField);
                                    }
                                    this_1.applyCommonProperties(inputField, pageIndex, i, currentData, isFieldRotated);
                                    // Field id stays on text input for value/session maps; wrapper keeps layout id mirror.
                                    if (dateTimeTextInput) {
                                        var fieldId = this_1.pdfViewer.element.id + 'input_' + pageIndex + '_' + i;
                                        inputField.id = fieldId + '_datetime';
                                        dateTimeTextInput.id = fieldId;
                                        dateTimeTextInput.setAttribute('aria-label', this_1.pdfViewer.element.id + 'input_' + pageIndex);
                                    }
                                    this_1.checkIsReadonly(currentData, inputField);
                                    this_1.applyTabIndex(currentData, dateTimeTextInput || inputField, pageIndex);
                                    this_1.checkIsRequiredField(currentData, inputField);
                                    this_1.applyDefaultColor(inputField);
                                    this_1.pdfViewerBase.signatureModule.updateFormFieldsCollection(currentData);
                                    if (divElement) {
                                        divElement.appendChild(inputField);
                                        textLayer.appendChild(divElement);
                                    }
                                    else {
                                        inputField.style.position = 'absolute';
                                        textLayer.appendChild(inputField);
                                    }
                                    if (!isDateTimeComposite) {
                                        inputField.addEventListener('focus', this_1.focusFormFields.bind(this_1));
                                        inputField.addEventListener('blur', this_1.blurFormFields.bind(this_1));
                                        inputField.addEventListener('click', this_1.updateFormFields.bind(this_1));
                                        inputField.addEventListener('change', this_1.changeFormFields.bind(this_1));
                                        inputField.addEventListener('keydown', this_1.updateFormFieldsValue.bind(this_1));
                                        inputField.addEventListener('keyup', this_1.updateSameFieldsValue.bind(this_1));
                                        inputField.addEventListener('keydown', this_1.onAfKeyDown.bind(this_1));
                                        inputField.addEventListener('input', this_1.onAfInput.bind(this_1));
                                        this_1.paintAfDisplay(inputField, currentData);
                                    }
                                    if (inputField.className === 'e-pv-buttonItem' ||
                                        inputField.type === 'button' ||
                                        inputField.type === 'image') {
                                        inputField.addEventListener('mouseenter', function (ev) {
                                            _this.triggerButtonSlotFromDom(ev.target, 'mouseEnter');
                                        });
                                        inputField.addEventListener('mouseleave', function (ev) {
                                            _this.triggerButtonSlotFromDom(ev.target, 'mouseLeave');
                                        });
                                        inputField.addEventListener('mousedown', function (ev) {
                                            _this.triggerButtonSlotFromDom(ev.target, 'mouseDown');
                                        });
                                    }
                                    count = signCount;
                                }
                            }
                        }
                    }
                };
                var this_1 = this;
                for (var i = 0; i < this.formFieldsData.length; i++) {
                    _loop_1(i);
                }
                if (!this.pdfViewer.formDesigner) {
                    this.pdfViewerBase.sessionStorageManager.removeItem(this.pdfViewerBase.documentId + '_formfields');
                    this.pdfViewerBase.setItemInSessionStorage(this.formFieldsData, '_formfields');
                }
            }
        }
        if (this.pdfViewerBase.isFocusField && this.pdfViewerBase.focusField) {
            var currentField = document.getElementById(this.pdfViewerBase.focusField.id);
            if (currentField) {
                if ((this.pdfViewerBase.focusField.type === 'SignatureField' || this.pdfViewerBase.focusField.type === 'InitialField') && this.pdfViewer.formDesignerModule) {
                    var y = this.pdfViewerBase.focusField.bounds.y;
                    var height = this.pdfViewerBase.pageSize[parseInt(pageIndex.toString(), 10)].height;
                    var focusedIndex = this.pdfViewerBase.focusField.pageIndex;
                    this.pdfViewerBase.isFocusField = false;
                    this.pdfViewerBase.focusField = null;
                    this.pdfViewer.bookmark.goToBookmark(focusedIndex, height - y);
                }
                else {
                    currentField.focus();
                }
                this.pdfViewerBase.isFocusField = false;
                this.pdfViewerBase.focusField = null;
            }
        }
    };
    FormFields.prototype.setToolTip = function (tooltipContent, targetElement) {
        //initialize tooltip component
        var tooltip = new _syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_3__/* .Tooltip */ .m_({
            content: (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.initializeCSPTemplate)(function () { return tooltipContent; })
        });
        var target = (targetElement && targetElement.closest && targetElement.closest('.foreign-object')) || targetElement;
        // render initialized tooltip
        tooltip.appendTo(target);
    };
    FormFields.prototype.trim = function (str) {
        return str.replace(/^\s+|\s+$/gm, '');
    };
    FormFields.prototype.rgbaToHex = function (rgba) {
        var inParts = rgba.substring(rgba.indexOf('(')).split(',');
        var r = parseInt(this.trim(inParts[0].substring(1)), 10);
        var g = parseInt(this.trim(inParts[1]), 10);
        var b = parseInt(this.trim(inParts[2]), 10);
        var a = parseFloat(parseFloat(this.trim(inParts[3].substring(0, inParts[3].length - 1))).toFixed(2));
        var outParts = [
            r.toString(16),
            g.toString(16),
            b.toString(16),
            Math.round(a * 255).toString(16).substring(0, 2)
        ];
        // Pad single-digit output values
        outParts.forEach(function (part, i) {
            if (part.length === 1) {
                outParts[parseInt(i.toString(), 10)] = '0' + part;
            }
        });
        return ('#' + outParts.join(''));
    };
    FormFields.prototype.padHex = function (value) {
        return value.length === 1 ? '0' + value : value;
    };
    FormFields.prototype.rgbaObjectToHex = function (color) {
        var r = this.padHex(color.r.toString(16));
        var g = this.padHex(color.g.toString(16));
        var b = this.padHex(color.b.toString(16));
        var a = this.padHex(Math.round((color.a / 100) * 255).toString(16));
        return '#' + r + g + b + a;
    };
    FormFields.prototype.getListValues = function (currentData) {
        var listItem = currentData['TextList'];
        var options = [];
        if (this.getFormFieldType(currentData) === 'DropDown') {
            listItem = currentData['ComboBoxList'];
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(listItem)) {
                for (var i = 0; i < listItem.length; i++) {
                    // Normalize inner values so itemName/itemValue are never undefined or null.
                    var itemValue = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(listItem[parseInt(i.toString(), 10)].itemValue) ?
                        listItem[parseInt(i.toString(), 10)].itemValue :
                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(listItem[parseInt(i.toString(), 10)].ItemValue) ?
                            listItem[parseInt(i.toString(), 10)].ItemValue : '';
                    var itemName = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(listItem[parseInt(i.toString(), 10)].itemName) ?
                        listItem[parseInt(i.toString(), 10)].itemName :
                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(listItem[parseInt(i.toString(), 10)].ItemName) ?
                            listItem[parseInt(i.toString(), 10)].ItemName : '';
                    if (itemName === currentData['SelectedValue']) {
                        this.selectedIndex.push(i);
                    }
                    options.push({ itemName: itemName, itemValue: itemValue });
                }
            }
        }
        else {
            for (var i = 0; i < listItem.length; i++) {
                if (listItem[parseInt(i.toString(), 10)].itemName === currentData['SelectedValue']) {
                    this.selectedIndex.push(i);
                }
                var itemValue = listItem[parseInt(i.toString(), 10)].itemValue ?
                    listItem[parseInt(i.toString(), 10)].itemValue : listItem[parseInt(i.toString(), 10)].ItemValue;
                var itemName = listItem[parseInt(i.toString(), 10)].itemName ? listItem[parseInt(i.toString(), 10)].itemName
                    : listItem[parseInt(i.toString(), 10)].ItemName;
                options.push({ itemName: itemName, itemValue: itemValue });
            }
        }
        if (this.getFormFieldType(currentData) === 'ListBox') {
            this.selectedIndex = currentData['SelectedList'];
        }
        return options;
    };
    FormFields.prototype.createParentElement = function (data, pageIndex) {
        var divElement;
        if (data['Name'] === 'Textbox' || data['Name'] === 'Password') {
            divElement = document.createElement('div');
            if (data.IsTransparent === true) {
                divElement.style.background = 'transparent';
            }
            else {
                divElement.style.background = data['BackColor'];
            }
            if (data.InsertSpaces) {
                divElement.style.background = 'transparent';
            }
            var bounds = data['LineBounds'];
            var font = data['Font'];
            divElement.style.position = 'absolute';
            var isFieldRotated = false;
            if (data['Rotation'] === 0) {
                isFieldRotated = true;
            }
            this.applyPosition(divElement, bounds, font, pageIndex, 0, isFieldRotated);
        }
        return divElement;
    };
    /**
     * @param {number} pageIndex -  It describes about the page index
     * @param {Object} data - Contains page rotation and page size details.
     * @param {number[]} data.pageRotation - Collection of page rotation values.
     * @param {ISize[]} data.pageSizes - Collection of page size information.
     * @private
     * @returns {number} - number
     */
    FormFields.prototype.getAngle = function (pageIndex, data) {
        var angle = 0;
        var pageDetails = this.pdfViewerBase.pageSize[parseInt(pageIndex.toString(), 10)];
        var pageRotation;
        if (!pageDetails && data && data.pageSizes && data.pageSizes[parseInt(pageIndex.toString(), 10)]) {
            pageRotation = data.pageRotation[parseInt(pageIndex.toString(), 10)];
        }
        else if (pageDetails && pageDetails.rotation) {
            pageRotation = pageDetails.rotation;
        }
        if ((pageDetails || data.pageSizes[parseInt(pageIndex.toString(), 10)]) && pageRotation) {
            switch (pageRotation) {
                case 0:
                    angle = 0;
                    break;
                case 1:
                    angle = 90;
                    break;
                case 2:
                    angle = 180;
                    break;
                case 3:
                    angle = 270;
                    break;
            }
        }
        return angle;
    };
    FormFields.prototype.nextField = function () {
        this.signatureFieldNavigate(true);
    };
    FormFields.prototype.previousField = function () {
        this.signatureFieldNavigate(false);
    };
    FormFields.prototype.signatureFieldNavigate = function (nextSign) {
        var isNextSignField = nextSign;
        var signatureFields = this.signatureFieldCollection;
        var collectionData = this.pdfViewer.formFieldCollections;
        if (signatureFields.length === 0) {
            signatureFields = this.pdfViewerBase.signatureModule.getSignField();
        }
        var currentField;
        if (this.currentTarget) {
            if (this.pdfViewer.formDesignerModule) {
                for (var i = 0; i < collectionData.length; i++) {
                    currentField = collectionData[parseInt(i.toString(), 10)];
                    if (this.currentTarget.id === currentField.id) {
                        this.currentTarget = document.getElementById(currentField.id);
                        this.getSignatureIndex(i, collectionData.length, isNextSignField);
                        break;
                    }
                }
            }
            else {
                for (var i = 0; i < signatureFields.length; i++) {
                    currentField = this.pdfViewer.formDesignerModule ? signatureFields[parseInt(i.toString(), 10)].FormField :
                        signatureFields[parseInt(i.toString(), 10)];
                    if (this.currentTarget.id === currentField.uniqueID) {
                        this.currentTarget = document.getElementById(currentField.uniqueID);
                        this.getSignatureIndex(i, signatureFields.length, isNextSignField);
                        break;
                    }
                }
            }
        }
        else {
            if (nextSign) {
                if (this.pdfViewer.formDesignerModule) {
                    currentField = signatureFields[0];
                    if (currentField.id) {
                        this.currentTarget = document.getElementById(currentField.id);
                        this.getSignatureIndex(0, signatureFields.length, isNextSignField, true);
                    }
                }
                else {
                    currentField = signatureFields[0];
                    if (currentField.uniqueID) {
                        this.currentTarget = document.getElementById(currentField.uniqueID);
                        this.getSignatureIndex(0, signatureFields.length, isNextSignField, true);
                    }
                }
            }
        }
    };
    FormFields.prototype.getSignatureIndex = function (currentSignatureIndex, signatureCount, isNextSign, isFirstNavigate) {
        var signatureIndex = currentSignatureIndex;
        if (!isFirstNavigate) {
            if (isNextSign) {
                signatureIndex++;
            }
            else {
                signatureIndex--;
            }
        }
        if (signatureCount === 1) {
            this.renderSignatureField(0);
        }
        else {
            if (signatureIndex < signatureCount && signatureIndex >= 0) {
                this.renderSignatureField(signatureIndex);
            }
            else {
                if (isNextSign) {
                    if (signatureIndex >= signatureCount) {
                        this.renderSignatureField(0);
                    }
                }
                else {
                    if (signatureIndex <= 0) {
                        this.renderSignatureField(signatureCount - 1);
                    }
                }
            }
        }
    };
    FormFields.prototype.renderSignatureField = function (currentSignIndex) {
        var curSignIndex = currentSignIndex;
        var signatureFields = this.signatureFieldCollection;
        var collectionData = this.pdfViewer.formFieldCollections;
        var currentField;
        if (curSignIndex < collectionData.length) {
            for (var i = 0; i < collectionData.length; i++) {
                if (this.pdfViewer.formDesignerModule) {
                    var curSignIndexId = collectionData[parseInt(curSignIndex.toString(), 10)].id;
                    var signatureFieldData = collectionData[parseInt(i.toString(), 10)];
                    if (curSignIndexId === signatureFieldData.id) {
                        var pageIndex = signatureFieldData.pageIndex >= 0 ? signatureFieldData.pageIndex :
                            signatureFieldData.pageNumber;
                        var isRender = this.pdfViewer.annotationModule.findRenderPageList(pageIndex);
                        if (!isRender) {
                            this.pdfViewer.navigation.goToPage(pageIndex + 1);
                            this.renderFormFields(pageIndex, false);
                        }
                        this.currentTarget = document.getElementById(signatureFieldData.id);
                        currentField = signatureFieldData;
                        break;
                    }
                }
                else {
                    var curSignIndexId = this.pdfViewer.formDesignerModule ?
                        signatureFields[parseInt(curSignIndex.toString(), 10)].FormField.uniqueID :
                        signatureFields[parseInt(curSignIndex.toString(), 10)].uniqueID;
                    var signatureFieldData = this.pdfViewer.
                        formDesignerModule ? signatureFields[parseInt(i.toString(), 10)].FormField :
                        signatureFields[parseInt(i.toString(), 10)];
                    if (curSignIndexId === signatureFieldData.uniqueID) {
                        var pageIndex = signatureFieldData.PageIndex >= 0 ? signatureFieldData.PageIndex :
                            signatureFieldData.pageNumber;
                        var isRender = this.pdfViewer.annotationModule.findRenderPageList(pageIndex);
                        if (!isRender) {
                            this.pdfViewer.navigation.goToPage(pageIndex + 1);
                            this.renderFormFields(pageIndex, false);
                        }
                        this.currentTarget = document.getElementById(signatureFieldData.uniqueID);
                        currentField = signatureFieldData;
                        break;
                    }
                }
            }
            if (this.currentTarget === null) {
                var pageIndex = currentField.PageIndex >= 0 ? currentField.PageIndex : currentField.pageNumber;
                this.pdfViewer.navigation.goToPage(pageIndex);
                this.currentTarget = document.getElementById(currentField.uniqueID);
            }
            if (this.currentTarget) {
                if (this.currentTarget.className === 'e-pdfviewer-signatureformfields-signature' && !(this.pdfViewer.formDesignerModule)) {
                    document.getElementById(this.currentTarget.id).focus();
                    this.pdfViewer.select([this.currentTarget.id], null);
                }
                else if (this.currentTarget.className === 'e-pdfviewer-signatureformfields' || this.currentTarget.className === 'e-pdfviewer-signatureformfields-signature') {
                    if (this.pdfViewer.formDesignerModule) {
                        document.getElementById(this.currentTarget.id).parentElement.focus();
                    }
                    else {
                        document.getElementById(this.currentTarget.id).focus();
                    }
                }
            }
        }
    };
    /**
     *
     * @param {Object} pageData - Contains page rotation and page size details.
     * @param {number[]} pageData.pageRotation - Collection of page rotation values.
     * @param {ISize[]} pageData.pageSizes - Collection of page size information.
     * @private
     * @returns {void}
     */
    FormFields.prototype.formFieldCollections = function (pageData) {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
        if (data) {
            var formFieldsData = JSON.parse(data);
            var _loop_2 = function (i) {
                var currentData = formFieldsData[parseInt(i.toString(), 10)];
                var type = currentData['Name'];
                if (this_2.pdfViewer.formDesignerModule) {
                    if (currentData.Name !== 'ink' && currentData.Name !== 'SignatureImage' && currentData.Name !== 'SignatureText') {
                        this_2.retreiveFormFieldsData(currentData, true, pageData);
                    }
                    else {
                        var index = this_2.pdfViewer.formFieldCollections.findIndex(function (field) { return (field.type === 'SignatureField' || field.type === 'InitialField') &&
                            currentData.FieldName && currentData.FieldName.includes(field.name) &&
                            currentData.FieldName.includes(field.name + '_'); });
                        if (index >= 0) {
                            var value = currentData.Value;
                            if (currentData.Name === 'ink') {
                                var collectionData = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .processPathData */ .lW)(value);
                                var csData = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .splitArrayCollection */ .yo)(collectionData);
                                value = JSON.stringify(csData);
                            }
                            this_2.pdfViewer.formFieldCollections[parseInt(index.toString(), 10)].value = value;
                        }
                    }
                }
                else {
                    if (currentData.Name !== 'ink') {
                        var bounds = void 0;
                        if (currentData.LineBounds) {
                            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData.Bounds)) {
                                bounds = this_2.updateBoundsValue(currentData.LineBounds);
                            }
                            else {
                                bounds = currentData.Bounds;
                            }
                        }
                        // Public collection type: map internal PDF Name 'Button' → 'ButtonField' (I4).
                        var publicType = currentData.IsInitialField ? 'InitialField' :
                            (type === 'Button' ? 'ButtonField' : type);
                        // I6/I7: prefer FieldUniqueKey so same-name button widgets stay distinct.
                        var collectionId = (type === 'Button' && currentData.FieldUniqueKey) ?
                            (this_2.pdfViewer.element.id + '_' +
                                String(currentData.FieldUniqueKey).replace(/[^0-9a-zA-Z#_-]+/g, '') +
                                '_input_' + currentData['PageIndex'] + '_' + i) :
                            (this_2.pdfViewer.element.id + 'input_' + currentData['PageIndex'] + '_' + i);
                        var formFieldCollection = {
                            name: this_2.pdfViewerBase.signatureModule.retriveFieldName(currentData),
                            id: collectionId,
                            isReadOnly: false, type: publicType,
                            value: this_2.retriveCurrentValue(currentData), fontName: '', isRequired: currentData.IsRequired, bounds: bounds, pageIndex: currentData.PageIndex,
                            symbology: currentData.Symbology, xDimension: currentData.XDimension,
                            errorCorrectionLevel: currentData.ErrorCorrectionLevel,
                            valueFormat: currentData.ValueFormat,
                            fields: currentData.Fields ? currentData.Fields : [],
                            includeFieldNames: currentData.IncludeFieldNames, compressData: currentData.CompressData,
                            customValue: currentData.CustomValue, caption: currentData.Caption
                        };
                        this_2.pdfViewer.formFieldCollections.push(formFieldCollection);
                    }
                }
            };
            var this_2 = this;
            for (var i = 0; i < formFieldsData.length; i++) {
                _loop_2(i);
            }
        }
    };
    FormFields.prototype.retreiveFormFieldsData = function (currentData, isCollection, data) {
        var fontFamily;
        var fontStyle;
        var fontSize;
        if (currentData.FieldName !== '') {
            if (currentData.IsInitialField) {
                currentData.Name = 'InitialField';
            }
            var font = currentData['Font'];
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) && font.Height) {
                fontFamily = font.Name;
                if (font.Italic) {
                    fontStyle = 'Italic';
                }
                if (font.Bold) {
                    fontStyle = 'Bold';
                }
                if (font.Strikeout) {
                    fontStyle = 'Strikethrough';
                }
                if (font.Underline) {
                    fontStyle = 'Underline';
                }
                fontSize = this.ConvertPointToPixel(font.Size);
            }
            var textAlignment = currentData.Alignment === 2 ? 'right' : (currentData.Alignment === 1 ? 'center' : 'left');
            var backgroundColor = currentData['BackColor'];
            var bounds = currentData['LineBounds'];
            var backColor = 'rgba(' + backgroundColor.R + ',' + backgroundColor.G + ',' + backgroundColor.B + ',' + 1 + ')';
            backColor = this.rgbaToHex(backColor);
            // set default color if field have black color as bg.
            if (currentData.IsTransparent === true) {
                backColor = 'rgba(0,0,0,0)';
            }
            else if (backColor === '#000000ff') {
                backColor = '#daeaf7ff';
            }
            var fontColor = currentData['FontColor'];
            var left = this.ConvertPointToPixel(bounds.X);
            var top_2 = this.ConvertPointToPixel(bounds.Y);
            var width = this.ConvertPointToPixel(bounds.Width);
            var height = this.ConvertPointToPixel(bounds.Height);
            var foreColor = 'rgba(' + fontColor.R + ',' + fontColor.G + ',' + fontColor.B + ',' + 1 + ')';
            foreColor = this.rgbaToHex(foreColor);
            var borderColor = currentData['BorderColor'];
            var borderRGB = 'rgba(' + borderColor.R + ',' + borderColor.G + ',' + borderColor.B + ',' + 1 + ')';
            borderRGB = this.rgbaToHex(borderRGB);
            if (currentData.IsTansparentBorderColor === true) {
                borderRGB = 'rgba(0,0,0,0)';
            }
            var borderWidth = currentData['BorderWidth'];
            this.selectedIndex = [];
            var boundArray = { left: left, top: top_2, width: width, height: height };
            var isFieldRotated = false;
            var rotateFieldAngle = 0;
            if (currentData['Rotation'] !== 0) {
                if (currentData['RotationAngle'] === -90 || currentData['RotationAngle'] === -270 || currentData['RotationAngle'] === -180) {
                    boundArray = this.getBounds(boundArray, currentData.PageIndex, 0, isFieldRotated, data);
                }
            }
            else {
                isFieldRotated = true;
                boundArray = this.getBounds(boundArray, currentData.PageIndex, 0, isFieldRotated, data);
                rotateFieldAngle = this.getAngle(currentData.PageIndex, data);
            }
            var fieldProperties = {
                bounds: { X: boundArray.left, Y: boundArray.top, Width: boundArray.width, Height: boundArray.height },
                pageNumber: currentData['PageIndex'] + 1, name: currentData['ActualFieldName'], id: currentData['Id'], tooltip: currentData['ToolTip'],
                value: currentData['Text'], isChecked: currentData['Selected'], isSelected: currentData['Selected'], fontFamily: fontFamily,
                fontStyle: fontStyle, backgroundColor: backColor, color: foreColor, borderColor: borderRGB,
                thickness: borderWidth,
                fontSize: fontSize, isMultiline: currentData.Multiline,
                isReadOnly: currentData['IsReadonly'], isRequired: currentData['IsRequired'], insertSpaces: currentData['InsertSpaces'],
                alignment: textAlignment, options: this.getListValues(currentData), selectedIndex: this.selectedIndex,
                maxLength: currentData.MaxLength, visibility: currentData.Visible === 1 ? 'hidden' : 'visible',
                pageIndex: currentData['PageIndex'], isTransparent: currentData['IsTransparent'],
                rotateAngle: currentData['RotationAngle'], signatureType: currentData['SignatureType'] ? currentData['SignatureType'] : '',
                signatureIndicatorSettings: currentData['SignatureIndicatorSettings'], zIndex: currentData['zIndex'],
                customData: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['CustomData']) ? typeof currentData['CustomData'] === 'object'
                    ? currentData['CustomData'] : currentData['CustomData'].trim() !== ''
                    ? JSON.parse(currentData['CustomData']) : '' : '',
                isPrint: currentData['IsPrint'] !== false,
                actions: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['Actions']) ? currentData['Actions'] : undefined
            };
            fieldProperties.font = { isItalic: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) ? font.Italic : false,
                isBold: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) ? font.Bold : false, isStrikeout: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) ? font.Strikeout : false,
                isUnderline: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) ? font.Underline : false };
            fieldProperties.isUnisonSelected = currentData['IsUnisonSelected'];
            if (currentData.Name === 'Barcode') {
                fieldProperties.symbology =
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['Symbology']) ? currentData['Symbology'] : _index__WEBPACK_IMPORTED_MODULE_0__/* .BarcodeSymbology */ .SWc.PDF417;
                fieldProperties.xDimension =
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['XDimension']) ? currentData['XDimension'] : 4;
                fieldProperties.errorCorrectionLevel =
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['ErrorCorrectionLevel']) ? currentData['ErrorCorrectionLevel'] : _index__WEBPACK_IMPORTED_MODULE_0__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level5;
                fieldProperties.valueFormat =
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['ValueFormat']) ? currentData['ValueFormat'] : _index__WEBPACK_IMPORTED_MODULE_0__/* .BarcodeValueFormat */ .TyU.TabDelimited;
                fieldProperties.fields =
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['Fields']) ? currentData['Fields'] : [];
                fieldProperties.includeFieldNames =
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['IncludeFieldNames']) ? currentData['IncludeFieldNames'] : true;
                fieldProperties.compressData =
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['CompressData']) ? currentData['CompressData'] : false;
                fieldProperties.customValue =
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['CustomValue']) ? currentData['CustomValue'] : '';
                fieldProperties.caption =
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData['Caption']) ? currentData['Caption'] : '';
            }
            if (this.pdfViewer.enableCollaborativeEditing) {
                (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_5__/* .ensureCollaborationId */ .pi)(fieldProperties);
            }
            if (currentData.Name === 'DropDown' || currentData.Name === 'ListBox') {
                fieldProperties.value = currentData['SelectedValue'];
            }
            if (currentData.Name === 'RadioButton') {
                fieldProperties.value = currentData['Value'];
            }
            var fieldType = this.getFormFieldType(currentData);
            if (fieldType === 'SignatureField' || fieldType === 'InitialField') {
                this.addSignaturePath(currentData);
                if (this.isSignatureField) {
                    fieldProperties.value = currentData.Value;
                }
            }
            var addedElement = this.pdfViewer.formDesignerModule.addField(fieldType, fieldProperties, isCollection, currentData['Id']);
            return addedElement;
        }
        return null;
    };
    FormFields.prototype.updateBoundsValue = function (lineBounds) {
        var bounds = {
            x: this.ConvertPointToPixel(lineBounds.X), y: this.ConvertPointToPixel(lineBounds.Y),
            width: this.ConvertPointToPixel(lineBounds.Width), height: this.ConvertPointToPixel(lineBounds.Height)
        };
        return bounds;
    };
    /**
     * @param {any} formFields - It describes about the form fields
     * @deprecated - This API is obsolete. Use `updateFieldValues` instead.
     * @returns {void}
     */
    FormFields.prototype.updateFormFieldValues = function (formFields) {
        // Only track true readonly fields. Pushing every id permanently forced
        // DateTime composites (and other fields) into the disabled path on re-render.
        if (formFields && formFields.isReadOnly) {
            this.readOnlyCollection.push(formFields.id);
        }
        if (formFields) {
            var currentElement = document.getElementById(formFields.id);
            // Fill DateTime: canonical id is on the text input; wrapper id ends with _datetime.
            if (currentElement && currentElement.classList &&
                currentElement.classList.contains('e-pv-datetime-text') &&
                currentElement.parentElement &&
                currentElement.parentElement.classList.contains('e-pv-datetime-composite')) {
                currentElement = currentElement.parentElement;
            }
            else if (!currentElement && typeof formFields.id === 'string') {
                currentElement = document.getElementById(formFields.id + '_datetime') ||
                    document.getElementById(formFields.id);
            }
            if (currentElement) {
                var isComposite = !!(currentElement.classList &&
                    (currentElement.classList.contains('e-pv-datetime-composite') ||
                        (typeof formFields.id === 'string' && formFields.id.indexOf('_datetime') !== -1)));
                var textTarget = isComposite
                    ? (currentElement.querySelector
                        ? (currentElement.querySelector('.e-pv-formfield-input') || currentElement)
                        : currentElement)
                    : currentElement;
                var pickerBtn = isComposite && currentElement.querySelector
                    ? currentElement.querySelector('.e-pv-datetime-picker-btn')
                    : null;
                var chromeTarget = isComposite ? currentElement : textTarget;
                if (formFields.isReadOnly) {
                    textTarget.disabled = true;
                    textTarget.readOnly = true;
                    textTarget.style.cursor = 'default';
                    textTarget.style.pointerEvents = 'none';
                    if (isComposite) {
                        chromeTarget.style.backgroundColor = '';
                        chromeTarget.style.cursor = 'default';
                        if (pickerBtn) {
                            pickerBtn.disabled = true;
                            pickerBtn.style.cursor = 'default';
                            pickerBtn.style.pointerEvents = 'none';
                        }
                    }
                    else {
                        chromeTarget.style.backgroundColor = '';
                        chromeTarget.style.cursor = 'default';
                    }
                }
                else {
                    if (chromeTarget.style.backgroundColor === '') {
                        chromeTarget.style.backgroundColor = 'rgba(0, 20, 200, 0.2)';
                    }
                    textTarget.disabled = false;
                    textTarget.readOnly = false;
                    textTarget.style.cursor = 'text';
                    textTarget.style.pointerEvents = 'auto';
                    if (isComposite) {
                        chromeTarget.style.cursor = '';
                        chromeTarget.style.pointerEvents = 'auto';
                        if (pickerBtn) {
                            pickerBtn.disabled = false;
                            pickerBtn.style.cursor = 'pointer';
                            pickerBtn.style.pointerEvents = 'auto';
                        }
                        if (textTarget !== chromeTarget) {
                            textTarget.style.backgroundColor = 'transparent';
                        }
                    }
                    else {
                        chromeTarget.style.cursor = '';
                    }
                }
            }
            // Prefer value-bearing text input for session writes when composite.
            var sessionTarget = (currentElement && currentElement.classList &&
                currentElement.classList.contains('e-pv-datetime-composite') &&
                currentElement.querySelector)
                ? (currentElement.querySelector('.e-pv-formfield-input') || currentElement)
                : currentElement;
            this.pdfViewerBase.signatureModule.updateDataInSession(sessionTarget);
        }
    };
    /**
     * @param {FormFieldModel} formFields - It describes about the form fields
     *
     * @returns {void}
     */
    FormFields.prototype.updateFieldValues = function (formFields) {
        // Only track true readonly fields. Pushing every id permanently forced
        // DateTime composites (and other fields) into the disabled path on re-render.
        if (formFields && formFields.isReadOnly) {
            this.readOnlyCollection.push(formFields.id);
        }
        if (formFields) {
            var currentElement = document.getElementById(formFields.id);
            // Fill DateTime: canonical id is on the text input; wrapper id ends with _datetime.
            if (currentElement && currentElement.classList &&
                currentElement.classList.contains('e-pv-datetime-text') &&
                currentElement.parentElement &&
                currentElement.parentElement.classList.contains('e-pv-datetime-composite')) {
                currentElement = currentElement.parentElement;
            }
            else if (!currentElement && typeof formFields.id === 'string') {
                currentElement = document.getElementById(formFields.id + '_datetime') ||
                    document.getElementById(formFields.id);
            }
            if (currentElement) {
                var isComposite = !!(currentElement.classList &&
                    (currentElement.classList.contains('e-pv-datetime-composite') ||
                        (typeof formFields.id === 'string' && formFields.id.indexOf('_datetime') !== -1)));
                var textTarget = isComposite
                    ? (currentElement.querySelector
                        ? (currentElement.querySelector('.e-pv-formfield-input') || currentElement)
                        : currentElement)
                    : currentElement;
                var pickerBtn = isComposite && currentElement.querySelector
                    ? currentElement.querySelector('.e-pv-datetime-picker-btn')
                    : null;
                var chromeTarget = isComposite ? currentElement : textTarget;
                if (formFields.isReadOnly) {
                    textTarget.disabled = true;
                    textTarget.readOnly = true;
                    textTarget.style.cursor = 'default';
                    textTarget.style.pointerEvents = 'none';
                    if (isComposite) {
                        chromeTarget.style.backgroundColor = '';
                        chromeTarget.style.cursor = 'default';
                        if (pickerBtn) {
                            pickerBtn.disabled = true;
                            pickerBtn.style.cursor = 'default';
                            pickerBtn.style.pointerEvents = 'none';
                        }
                    }
                    else {
                        chromeTarget.style.backgroundColor = '';
                        chromeTarget.style.cursor = 'default';
                    }
                }
                else {
                    if (chromeTarget.style.backgroundColor === '') {
                        chromeTarget.style.backgroundColor = 'rgba(0, 20, 200, 0.2)';
                    }
                    textTarget.disabled = false;
                    textTarget.readOnly = false;
                    textTarget.style.cursor = 'text';
                    textTarget.style.pointerEvents = 'auto';
                    if (isComposite) {
                        chromeTarget.style.cursor = '';
                        chromeTarget.style.pointerEvents = 'auto';
                        if (pickerBtn) {
                            pickerBtn.disabled = false;
                            pickerBtn.style.cursor = 'pointer';
                            pickerBtn.style.pointerEvents = 'auto';
                        }
                        if (textTarget !== chromeTarget) {
                            textTarget.style.backgroundColor = 'transparent';
                        }
                    }
                    else {
                        chromeTarget.style.cursor = '';
                    }
                }
            }
            // Prefer value-bearing text input for session writes when composite.
            var sessionTarget = (currentElement && currentElement.classList &&
                currentElement.classList.contains('e-pv-datetime-composite') &&
                currentElement.querySelector)
                ? (currentElement.querySelector('.e-pv-formfield-input') || currentElement)
                : currentElement;
            this.pdfViewerBase.signatureModule.updateDataInSession(sessionTarget);
        }
    };
    /**
     * @param {PdfRenderedFields} currentData - It describes about the current data
     * @private
     * @returns {string} - string
     */
    FormFields.prototype.retriveFieldName = function (currentData) {
        var currentField;
        switch (currentData['Name']) {
            case 'Textbox':
            case 'Password':
            case 'SignatureField':
            case 'InitialField':
                currentField = currentData.FieldName;
                break;
            case 'RadioButton':
            case 'CheckBox':
            case 'DropDown':
            case 'ListBox':
            case 'Button':
            case 'Barcode':
                currentField = currentData.ActualFieldName;
                break;
        }
        return currentField;
    };
    FormFields.prototype.retriveCurrentValue = function (currentData) {
        var currentField;
        switch (currentData['Name']) {
            case 'Textbox':
            case 'Password':
                currentField = currentData.Text;
                break;
            case 'SignatureField':
            case 'RadioButton':
                currentField = currentData.Value;
                break;
            case 'CheckBox':
                currentField = currentData.Selected;
                break;
            case 'DropDown':
                currentField = currentData.SelectedValue;
                break;
            case 'ListBox':
                currentField = currentData.SelectedList;
                break;
        }
        return currentField;
    };
    FormFields.prototype.getSignatureBounds = function (LineBounds, bounds, pageIndex) {
        var pageDetails = this.pdfViewerBase.pageSize[parseInt(pageIndex.toString(), 10)];
        var bound;
        switch (pageDetails.rotation) {
            case 0:
                bound = bounds;
                break;
            case 1:
                bound = { x: bounds.x + LineBounds.Width + (bounds.width / 3.5), y: pageDetails.width - LineBounds.X + (bounds.height / 4) };
                break;
            case 2:
                bound = { x: pageDetails.width - bounds.x - bounds.width, y: pageDetails.height - bounds.y - bounds.height };
                break;
            case 3:
                bound = { x: bounds.y - (bounds.width / 2) + bounds.height, y: bounds.x + (bounds.width / 3) };
                break;
        }
        return bound;
    };
    /**
     * @private
     * @returns {string} - string
     */
    FormFields.prototype.downloadFormFieldsData = function () {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
        if (data) {
            var formFieldsData = JSON.parse(data);
            var datas = {};
            var fieldDatas = void 0;
            var _loop_3 = function (m) {
                var currentData = formFieldsData[parseInt(m.toString(), 10)];
                if (this_3.pdfViewer.printModule && this_3.pdfViewer.printModule.canPrint && currentData.IsPrint === false) {
                    formFieldsData.splice(parseInt(m.toString(), 10), 1);
                    m--;
                    return out_m_1 = m, "continue";
                }
                var isRequired = currentData.IsRequired;
                if (currentData.Name === 'Textbox' || currentData.Name === 'Password' || currentData.Multiline) {
                    if (isRequired && (currentData.Text === '' || currentData.Text === null)) {
                        this_3.pdfViewerBase.validateForm = true;
                        this_3.pdfViewerBase.nonFillableFields[currentData.FieldName] = currentData.Text;
                    }
                    else {
                        delete (this_3.pdfViewerBase.nonFillableFields[currentData.FieldName]);
                    }
                    fieldDatas = { fieldValue: currentData.Text, isReadOnly: currentData.IsReadonly };
                    datas[currentData.FieldName] = fieldDatas;
                }
                else if (currentData.Name === 'RadioButton' && currentData.Selected) {
                    if (isRequired && !currentData.Selected) {
                        this_3.pdfViewerBase.validateForm = true;
                        this_3.pdfViewerBase.nonFillableFields[currentData.GroupName] = currentData.Value;
                    }
                    else {
                        delete (this_3.pdfViewerBase.nonFillableFields[currentData.GroupName]);
                    }
                    fieldDatas = { fieldValue: currentData.Value, isReadOnly: currentData.IsReadonly };
                    datas[currentData.GroupName] = fieldDatas;
                }
                else if (currentData.Name === 'CheckBox') {
                    if (isRequired && currentData.Selected === false) {
                        this_3.pdfViewerBase.validateForm = true;
                        this_3.pdfViewerBase.nonFillableFields[currentData.GroupName] = currentData.Selected;
                    }
                    else {
                        delete (this_3.pdfViewerBase.nonFillableFields[currentData.GroupName]);
                    }
                    var currentCheckBoxIndex = currentData.CheckBoxIndex ? currentData.CheckBoxIndex :
                        currentData.CheckBoxIndex ? currentData.CheckBoxIndex : null;
                    if (currentCheckBoxIndex && currentData.Selected) {
                        fieldDatas = { isSelected: currentCheckBoxIndex, isReadOnly: currentData.IsReadonly,
                            fieldValue: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(currentData.Value) ? currentData.Value : '' };
                        datas[currentData.GroupName] = fieldDatas;
                    }
                    else if (datas[currentData.GroupName] === undefined || datas[currentData.GroupName] === null) {
                        fieldDatas = { isSelected: currentData.Selected, isReadOnly: currentData.IsReadonly, fieldValue: currentData.Value };
                        datas[currentData.GroupName] = fieldDatas;
                    }
                }
                else if (currentData.Name === 'DropDown') {
                    if (isRequired && currentData.SelectedValue === '') {
                        this_3.pdfViewerBase.validateForm = true;
                        this_3.pdfViewerBase.nonFillableFields[currentData.Text] = currentData.SelectedValue;
                    }
                    else {
                        delete (this_3.pdfViewerBase.nonFillableFields[currentData.Text]);
                    }
                    fieldDatas = { fieldValue: currentData.SelectedValue, isReadOnly: currentData.IsReadonly };
                    datas[currentData.FieldName] = fieldDatas;
                }
                else if (currentData.Name === 'ListBox') {
                    var childItems = currentData['TextList'];
                    var childItemsText = [];
                    for (var m_1 = 0; m_1 < currentData.SelectedList.length; m_1++) {
                        var currentElement = currentData.TextList.findIndex(function (item) { return (item.itemName || item.ItemName) === currentData.
                            SelectedValue; });
                        childItemsText.push("" + childItems[parseInt(currentElement.toString(), 10)]);
                    }
                    fieldDatas = { fieldValue: JSON.stringify(childItemsText), isReadOnly: currentData.IsReadonly };
                    datas[currentData.Text] = fieldDatas;
                }
                else if (currentData.Name === 'SignatureField' || currentData.Name === 'InitialField') {
                    var csData = void 0;
                    if (isRequired && (currentData.Value === null || currentData.Value === '')) {
                        this_3.addSignaturePath(currentData);
                    }
                    if (currentData.Value && currentData.Value !== '') {
                        csData = currentData.Value;
                        var fontFamily = currentData.fontFamily ? currentData.fontFamily : currentData.FontFamily;
                        if (fontFamily) {
                            datas[currentData.FieldName + 'fontName'] = fontFamily;
                            datas[currentData.FieldName + 'fontSize'] = currentData.fontSize ? currentData.fontSize : currentData.FontSize;
                        }
                        else if (currentData.Value.split('base64,')[1]) {
                            datas[currentData.FieldName + 'ImageData'] = true;
                        }
                        else {
                            var collectionData = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .processPathData */ .lW)(currentData.Value);
                            csData = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .splitArrayCollection */ .yo)(collectionData);
                        }
                    }
                    if (isRequired && (currentData.Value === null || currentData.Value === '')) {
                        this_3.pdfViewerBase.validateForm = true;
                        this_3.pdfViewerBase.nonFillableFields[currentData.FieldName] = JSON.stringify(csData);
                    }
                    else {
                        delete (this_3.pdfViewerBase.nonFillableFields[currentData.FieldName]);
                    }
                    datas[currentData.FieldName] = JSON.stringify(csData);
                    if (currentData.Bounds) {
                        var bounds = this_3.getSignatureBounds(currentData.LineBounds, currentData.Bounds, currentData.PageIndex);
                        currentData.Bounds.x = bounds.x;
                        currentData.Bounds.y = bounds.y;
                        datas[currentData.FieldName + 'bounds'] = JSON.stringify(currentData.Bounds);
                    }
                    else {
                        var lineBounds = currentData.LineBounds;
                        var bounds = { x: this_3.ConvertPointToPixel(lineBounds.X),
                            y: this_3.ConvertPointToPixel(lineBounds.Y),
                            width: this_3.ConvertPointToPixel(lineBounds.Width), height: this_3.ConvertPointToPixel(lineBounds.Height) };
                        datas[currentData.FieldName + 'bounds'] = JSON.stringify(bounds);
                    }
                    datas[currentData.FieldName + 'isReadOnly'] = currentData.IsReadonly;
                }
                out_m_1 = m;
            };
            var this_3 = this, out_m_1;
            for (var m = 0; m < formFieldsData.length; m++) {
                _loop_3(m);
                m = out_m_1;
            }
            return (JSON.stringify(datas));
        }
        return '';
    };
    FormFields.prototype.focusFormFields = function (event) {
        var currentTarget = event.target;
        if (currentTarget && (currentTarget.className !== 'e-pdfviewer-signatureformfields' && currentTarget.className !== 'e-pdfviewer-signatureformfields e-pv-signature-focus')) {
            // Number / percent / special fields show the formatted value only while not editing.
            // On focus the input goes back to the original unformatted value for easier editing.
            this.restoreAfDisplayOnFocus(currentTarget);
            // DateTime composite: keep text chrome-less; put focus glow on wrapper only.
            var isDateTimeText = !!(currentTarget.classList &&
                currentTarget.classList.contains('e-pv-datetime-text'));
            var chromeTarget = (isDateTimeText && currentTarget.parentElement &&
                currentTarget.parentElement.classList.contains('e-pv-datetime-composite'))
                ? currentTarget.parentElement
                : currentTarget;
            if (isDateTimeText) {
                // Ensure editable on focus after picker / re-render side effects.
                currentTarget.disabled = false;
                currentTarget.readOnly = false;
                currentTarget.style.pointerEvents = 'auto';
                currentTarget.style.border = 'none';
                currentTarget.style.outline = 'none';
                currentTarget.style.boxShadow = 'none';
                currentTarget.style.backgroundColor = 'transparent';
            }
            else {
                var backgroundcolor = currentTarget.style.backgroundColor;
                var currentIndex = backgroundcolor.lastIndexOf(',');
                var currentColor = backgroundcolor.slice(0, currentIndex + 1) + 0 + ')';
                currentTarget.style.backgroundColor = currentColor;
            }
            if (currentTarget.type === 'checkbox') {
                currentTarget.style.webkitAppearance = '';
            }
            var focusBorderColor = chromeTarget.style.borderColor || currentTarget.style.borderColor || '';
            chromeTarget.style.boxShadow = '0 0 5px ' + (focusBorderColor === 'transparent' || focusBorderColor === ''
                ? '#000000' : focusBorderColor);
            if (isDateTimeText) {
                var bg = chromeTarget.style.backgroundColor;
                if (bg && bg.lastIndexOf(',') !== -1) {
                    var idx = bg.lastIndexOf(',');
                    chromeTarget.style.backgroundColor = bg.slice(0, idx + 1) + 0 + ')';
                }
            }
        }
        else if (currentTarget) {
            if (currentTarget.className === 'e-pdfviewer-signatureformfields' || currentTarget.className === 'e-pdfviewer-signatureformfields-signature' || currentTarget.className === 'e-pdfviewer-signatureformfields e-pv-signature-focus' || currentTarget.className === 'e-pdfviewer-signatureformfields-signature  e-pv-signature-focus') {
                this.pdfViewerBase.signatureModule.setFocus(currentTarget.id);
            }
        }
        this.triggerButtonSlotFromDom(event.target, 'gotFocus');
    };
    FormFields.prototype.blurFormFields = function (event) {
        var currentTarget = event.target;
        if (currentTarget.InsertSpaces && this.isKeyDownCheck) {
            var font = parseInt(currentTarget.style.width, 10) - (parseInt(currentTarget.style.height, 10) / 2);
            currentTarget.style.width = '' + font + 'px';
            this.isKeyDownCheck = false;
        }
        // DateTime textbox (IsDateField): validate typed value on blur.
        if (currentTarget && currentTarget.classList && currentTarget.classList.contains('e-pv-datetime-text')) {
            this.validateDateTimeTextOnBlur(currentTarget);
        }
        else {
            this.applyAfFormatOnBlur(currentTarget);
        }
        if (currentTarget.type === 'checkbox') {
            this.pdfViewer.fireFocusOutFormField(currentTarget.name, currentTarget.checked ? 'Yes' : 'No');
        }
        else if (currentTarget.type === 'radio') {
            var name_1 = currentTarget.getAttribute('data-name');
            this.pdfViewer.fireFocusOutFormField(name_1, currentTarget.value);
        }
        else {
            this.pdfViewer.fireFocusOutFormField(currentTarget.name, currentTarget.value);
        }
        var isDateTimeText = !!(currentTarget.classList &&
            currentTarget.classList.contains('e-pv-datetime-text'));
        var chromeTarget = (isDateTimeText && currentTarget.parentElement &&
            currentTarget.parentElement.classList.contains('e-pv-datetime-composite'))
            ? currentTarget.parentElement
            : currentTarget;
        if (isDateTimeText) {
            currentTarget.style.backgroundColor = 'transparent';
            currentTarget.style.boxShadow = 'none';
            currentTarget.style.border = 'none';
            currentTarget.style.outline = 'none';
            var bg = chromeTarget.style.backgroundColor;
            if (bg && bg.lastIndexOf(',') !== -1) {
                var idx = bg.lastIndexOf(',');
                chromeTarget.style.backgroundColor = bg.slice(0, idx + 1) + 0.2 + ')';
            }
            chromeTarget.style.boxShadow = 'none';
        }
        else {
            var backgroundcolor = currentTarget.style.backgroundColor;
            var currentIndex = backgroundcolor.lastIndexOf(',');
            var currentColor = backgroundcolor.slice(0, currentIndex + 1) + 0.2 + ')';
            currentTarget.style.backgroundColor = currentColor;
            currentTarget.style.boxShadow = 'none';
        }
        if ((currentTarget.type === 'checkbox') && !currentTarget.checked) {
            currentTarget.style.webkitAppearance = 'none';
        }
        else {
            currentTarget.style.webkitAppearance = '';
        }
        this.triggerButtonSlotFromDom(currentTarget, 'lostFocus');
    };
    /**
     * Resolves button field from DOM target and runs silent GoTo for non-mouseUp AA slots.
     *
     * @param {HTMLElement} target - DOM event target
     * @param {string} slot - ActionSettings slot name
     * @private
     * @returns {void}
     */
    FormFields.prototype.triggerButtonSlotFromDom = function (target, slot) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(target)) {
            return;
        }
        var input = target;
        var isButtonClass = (input.className || '').indexOf('e-pv-buttonItem') !== -1;
        if (!(isButtonClass || input.type === 'button' || input.type === 'image')) {
            return;
        }
        var field = this.findButtonFieldByDomId(input.id);
        if (field) {
            this.executeButtonGoToAction(field, slot);
        }
    };
    /**
     * True when candidateId is fieldId or a safe designer/runtime child id (fieldId + '_…').
     * Rejects open-prefix collisions (e.g. field "btn" must not match "btn2").
     *
     * @param {string} fieldId - form field id prefix
     * @param {string} candidateId - DOM id or nameTable key
     * @returns {boolean} whether ids match exactly or with '_' boundary
     */
    FormFields.prototype.isButtonFieldIdMatch = function (fieldId, candidateId) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(fieldId) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(candidateId) || fieldId === '' || candidateId === '') {
            return false;
        }
        return fieldId === candidateId || candidateId.indexOf(fieldId + '_') === 0;
    };
    /**
     * Resolves a button FormFieldModel from a DOM input id.
     * DOM ids are fully-qualified (e.g. "viewerId_input_0_3") while collection ids are
     * the prefix ("viewerId"). Matches by exact id first, then fieldId + '_' boundary only.
     *
     * @param {string} domId - HTMLInputElement.id at event time
     * @returns {FormFieldModel | undefined} button field or undefined
     */
    FormFields.prototype.findButtonFieldByDomId = function (domId) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(domId)) {
            return undefined;
        }
        var collections = this.pdfViewer.formFieldCollections;
        for (var m = 0; m < collections.length; m++) {
            var field = collections[parseInt(m.toString(), 10)];
            if (!field || !this.isButtonFormField(field)) {
                continue;
            }
            if (this.isButtonFieldIdMatch(field.id, domId)) {
                return field;
            }
        }
        return undefined;
    };
    FormFields.prototype.isServerMode = function () {
        return !!(this.pdfViewer.serviceUrl);
    };
    /**
     * Keystroke filter for number, percent, and special format scripts.
     *
     * @param {Event} event - input event
     * @returns {void}
     * @private
     */
    FormFields.prototype.onAfKeyDown = function (event) {
        var input = event.target;
        if (!input || !(0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .shouldRunFormat */ .Gc)(this.findAfField(input), this.isServerMode())) {
            return;
        }
        if ((0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .shouldBlockKey */ .qJ)((0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .fieldConfig */ .lg)(this.findAfField(input)), event.key)) {
            event.preventDefault();
        }
    };
    /**
     * Keystroke filter for number, percent, and special format scripts.
     *
     * @param {Event} event - input event
     * @returns {void}
     * @private
     */
    FormFields.prototype.onAfInput = function (event) {
        var input = event.target;
        if (!input || input.dataset.skipKeystroke === '1') {
            return;
        }
        var field = this.findAfField(input);
        if (!(0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .shouldRunFormat */ .Gc)(field, this.isServerMode())) {
            return;
        }
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .fieldConfig */ .lg)(field);
        if ((0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .isSpecialPreset */ .tN)(config)) {
            // The preset mask is not applied while typing. Only the digits are kept
            // and the value is capped at the digit count the preset accepts.
            var digits = (input.value || '').replace(/\D/g, '').slice(0, (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .specialMaxDigits */ .Qn)(config));
            input.value = digits;
            input.dataset.afLast = digits;
            return;
        }
        if (config.mask) {
            this.onAfMaskInput(input, field, config);
            return;
        }
        var previous = input.dataset.afLast != null ? input.dataset.afLast : '';
        var result = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .applyKeystroke */ .g2)(config, previous, 0, previous.length, input.value, false);
        if (!result.accepted) {
            input.value = result.display != null ? result.display : previous;
            return;
        }
        input.dataset.afLast = result.value;
        if (result.display != null) {
            input.value = result.display;
        }
        // "Use red text" for negative numbers must follow the value while editing.
        // The colour was set on focus/blur; recompute here so a typed non-negative
        // value clears the red without waiting for focus-out (and vice versa).
        var baseColor = (field.FontColor || field.fontColor || field.color || '');
        var formattedColor = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .formatValue */ .Fl)(config, result.value);
        input.style.color = formattedColor.color || baseColor;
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
    FormFields.prototype.showMaskValidationError = function (mask) {
        this.pdfViewer.showNotificationDialog = false;
        this.pdfViewer.showNotificationPopup("The value entered does not match the format of the field \"" + mask + "\".");
        this.pdfViewer.showNotificationDialog = true;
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
    FormFields.prototype.onAfMaskInput = function (input, field, config) {
        var logical = input.dataset.afLast != null ? input.dataset.afLast : '';
        var display = input.dataset.afDisplay != null ? input.dataset.afDisplay : input.value;
        var result = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .applyMaskKeystroke */ .g8)(config, logical, display, input.value, input.selectionStart, input.selectionEnd, false);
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
        this.writeAfLogical(field, input, result.value);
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
    FormFields.prototype.restoreAfDisplayOnFocus = function (input) {
        if (!input || input.dataset.afLast == null) {
            return;
        }
        var field = this.findAfField(input);
        if (!(0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .shouldRunFormat */ .Gc)(field, this.isServerMode())) {
            return;
        }
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .fieldConfig */ .lg)(field);
        // The prior logical value is the value stored on the field before the
        // current edit session. A blur that fails validation restores to this
        // value so a half-typed edit never corrupts the stored value.
        input.dataset.afPrior = input.dataset.afLast;
        // An arbitrary mask has no unformatted view. The literals belong to the
        // field, so the masked display is restored instead of the logical value.
        input.value = config.mask
            ? (input.dataset.afDisplay != null ? input.dataset.afDisplay : input.dataset.afLast)
            : input.dataset.afLast;
        var baseColor = (field.FontColor || field.fontColor || field.color || '');
        // The formatted display is replaced by the raw logical value on focus, but the color
        // belongs to the format and not to the display string. A "Use red text" format keeps
        // its red color while the field shows the logical value.
        var formatted = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .formatValue */ .Fl)(config, input.dataset.afLast);
        input.style.color = formatted.color || baseColor;
    };
    /**
     * Formats a text box on blur and keeps the logical value on the field model.
     *
     * For the AFSpecial presets the mask is applied here and not while typing. The
     * typed value is validated against the digit count of the preset first; when the
     * value does not match, a validation error is shown and the value is left as typed.
     *
     * @param {HTMLInputElement} input - text input
     * @returns {void}
     * @private
     */
    FormFields.prototype.applyAfFormatOnBlur = function (input) {
        if (!input) {
            return;
        }
        var field = this.findAfField(input);
        if (!(0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .shouldRunFormat */ .Gc)(field, this.isServerMode())) {
            return;
        }
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .fieldConfig */ .lg)(field);
        var logical = input.dataset.afLast != null ? input.dataset.afLast : input.value;
        if ((0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .isSpecialPreset */ .tN)(config)) {
            var commit = this.validateSpecialPresetOnBlur(input, config);
            if (!commit.valid) {
                return;
            }
            input.dataset.afLast = commit.logical;
            input.value = commit.text;
            var baseColor_1 = (field.FontColor || field.fontColor || field.color || '');
            input.style.color = baseColor_1;
            this.writeAfLogical(field, input, commit.logical);
            return;
        }
        if (config.mask) {
            // The arbitrary mask is applied while typing. On blur the masked display
            // stays and the logical value is committed to the field model. A value
            // that does not fill every placeholder of the mask must surface a
            // validation error so the user can correct it.
            var prior = input.dataset.afPrior != null
                ? input.dataset.afPrior
                : (input.dataset.afLast != null
                    ? input.dataset.afLast
                    : (field.value || ''));
            var commit = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .validateMaskOnCommit */ .FP)(config, logical, prior);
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
            this.writeAfLogical(field, input, input.dataset.afLast);
            return;
        }
        var check = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .applyKeystroke */ .g2)(config, logical, logical.length, logical.length, '', true);
        var committed = check.accepted ? check.value : (input.dataset.afLast || '');
        var formatted = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .formatValue */ .Fl)(config, committed);
        if (formatted.rejected) {
            input.value = input.dataset.afLast || '';
            return;
        }
        input.dataset.afLast = formatted.logical;
        input.value = formatted.text;
        var baseColor = (field.FontColor || field.fontColor || field.color || '');
        input.style.color = formatted.color || baseColor;
        this.writeAfLogical(field, input, formatted.logical);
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
    FormFields.prototype.validateSpecialPresetOnBlur = function (input, config) {
        var typed = input.value == null ? '' : String(input.value);
        var commit = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .validateSpecialValue */ .DU)(config, typed);
        if (!commit.valid && !this.isAfValueCleared(input)) {
            // The mask is not applied. The value is reverted to the value the
            // field held before this edit session, so a failed validation never
            // leaves the wrong input in the field.
            this.restoreAfPriorValue(input);
            this.showSpecialValidationError(commit.expected);
        }
        return commit;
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
    FormFields.prototype.isAfValueCleared = function (input) {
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
    FormFields.prototype.restoreAfPriorValue = function (input) {
        if (!input) {
            return;
        }
        var field = this.findAfField(input);
        var prior = input.dataset.afPrior != null
            ? input.dataset.afPrior
            : (field && field.value != null ? String(field.value) : '');
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .fieldConfig */ .lg)(field);
        // The prior value is the logical value. The display is rebuilt from it so
        // a masked field shows the mask again and a preset field shows its pattern.
        var display = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .formatValue */ .Fl)(config, prior);
        input.value = display.text;
        input.dataset.afLast = display.logical != null ? display.logical : prior;
        input.dataset.afDisplay = display.text;
        if (field) {
            this.writeAfLogical(field, input, input.dataset.afLast);
        }
    };
    /**
     * Shows the validation error for an AFSpecial preset value that does not match.
     *
     * @param {string} expected - description of the accepted digit count
     * @returns {void}
     * @private
     */
    FormFields.prototype.showSpecialValidationError = function (expected) {
        this.pdfViewer.showNotificationDialog = false;
        this.pdfViewer.showNotificationPopup('The value entered does not match the format of the field [' + expected + '].');
        this.pdfViewer.showNotificationDialog = true;
    };
    FormFields.prototype.paintAfDisplayForName = function (fieldName, field) {
        if (!fieldName || typeof document === 'undefined') {
            return;
        }
        var nodes = document.querySelectorAll('input.e-pv-formfield-input');
        for (var i = 0; i < nodes.length; i++) {
            var input = nodes[parseInt(i.toString(), 10)];
            if (input.name === fieldName || (input.id && input.id.indexOf(field.id || field.uniqueID || '___') === 0)) {
                this.paintAfDisplay(input, field);
            }
        }
    };
    FormFields.prototype.paintAfDisplay = function (input, field) {
        if (!input || !(0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .shouldRunFormat */ .Gc)(field, this.isServerMode())) {
            return;
        }
        var config = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .fieldConfig */ .lg)(field);
        var logical = (field.Text != null ? field.Text : (field.Value != null ? field.Value : '')) + '';
        if ((0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .isSpecialPreset */ .tN)(config)) {
            // The preset mask is the resting state of the field. The digits are kept
            // as the logical value so focusing the field restores the unformatted value.
            var commit = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .validateSpecialValue */ .DU)(config, logical);
            input.dataset.afLast = commit.logical;
            input.dataset.afDisplay = commit.valid ? commit.text : logical;
            if (document.activeElement === input) {
                return;
            }
            input.value = commit.valid ? commit.text : logical;
            return;
        }
        input.dataset.afLast = logical;
        if (document.activeElement === input) {
            return;
        }
        var formatted = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .formatValue */ .Fl)(config, logical);
        input.value = formatted.text;
        input.dataset.afDisplay = formatted.text;
        if (formatted.color) {
            input.style.color = formatted.color;
        }
    };
    FormFields.prototype.findAfField = function (input) {
        if (!input || !this.formFieldsData) {
            return null;
        }
        var rows = this.formFieldsData;
        for (var i = 0; i < rows.length; i++) {
            var row = rows[parseInt(i.toString(), 10)];
            var field = row && row.FormField ? row.FormField : row;
            if (!field) {
                continue;
            }
            var id = field.uniqueID || field.id || '';
            if (id && input.id && input.id.indexOf(id) === 0) {
                return field;
            }
            var name_2 = field.FieldName || field.name || '';
            if (name_2 && input.name && name_2 === input.name) {
                return field;
            }
        }
        return null;
    };
    FormFields.prototype.writeAfLogical = function (field, input, logical) {
        if (field.Text !== undefined) {
            field.Text = logical;
        }
        if (field.Value !== undefined) {
            field.Value = logical;
        }
        field.value = logical;
        var collections = this.pdfViewer.formFieldCollections;
        if (collections) {
            for (var i = 0; i < collections.length; i++) {
                var item = collections[parseInt(i.toString(), 10)];
                if (item && (item.name === input.name || item.id === field.uniqueID || item.id === field.id)) {
                    item.value = logical;
                }
            }
        }
    };
    /**
     * Resolves the stable cache key used for DateTime "last valid value" recovery.
     *
     * The fill-mode DateTime `<input>` may sit inside a wrapper whose id ends in
     * `_datetime` while the inner text input id has the canonical form
     * `<viewerId>_input_<page>_<i>`. We resolve bottom-up: prefer inputField.id;
     * fall back to FieldName when available; finally to name so both designer
     * and viewer paths agree on a stable key even when the input element gets
     * recreated across paint/zoom/rerender/property updates.
     *
     * @param {HTMLInputElement} textInput - datetime text input
     * @private
     * @returns {string} - cache key ('' when no stable identity can be derived)
     */
    FormFields.prototype.resolveDateTimeFieldKey = function (textInput) {
        if (!textInput) {
            return '';
        }
        // Prefer the stable logical identity (FieldName / name) over the
        // page-indexed DOM id, which changes across renders / zooms. The
        // composite input's id pattern is `<viewerId>_input_<page>_<i>` plus
        // a `_content_html` wrapper in the designer — neither survives a
        // rerender or property update, while FieldName / name does.
        var name = textInput.name ? textInput.name.trim() : '';
        if (name) {
            return 'name:' + name;
        }
        var id = textInput.id || '';
        if (id) {
            return id;
        }
        return '';
    };
    /**
     * On blur of DateTime composite text:
     *  - empty: no-op
     *  - valid: commit as the field's latest valid value
     *  - invalid: notification + restore previous valid value when one exists,
     *             otherwise clear (new / previously empty field)
     * Package-visible so designer blur can reuse the same fill path.
     *
     * @param {HTMLInputElement} textInput - datetime text input
     * @private
     * @returns {void}
     */
    FormFields.prototype.validateDateTimeTextOnBlur = function (textInput) {
        if (!textInput) {
            return;
        }
        var raw = (textInput.value || '').trim();
        if (!raw) {
            return;
        }
        var pattern = this.resolveDateTimePatternForFill(textInput);
        if (this.isValidDateTimeText(raw, pattern)) {
            return;
        }
        this.pdfViewer.showNotificationDialog = false;
        this.pdfViewer.showNotificationPopup('Invalid date/time. The value entered does not match the required format: ' + pattern);
        this.pdfViewer.showNotificationDialog = true;
        textInput.value = '';
        var composite = textInput.parentElement;
        if (composite && composite.classList && composite.classList.contains('e-pv-datetime-composite')) {
            var nativePicker = composite.querySelector('.e-pv-datetime-native-picker');
            if (nativePicker) {
                // Mirror the restored / cleared state on the native picker so subsequent
                // re-pick + sync keeps the displayed text and the stored value in agreement.
                nativePicker.value = (textInput.value || '').trim();
            }
        }
        this.pdfViewerBase.signatureModule.updateDataInSession(textInput);
    };
    /**
     * Validates whether `textInput` (a designer composite datetime text input)
     * currently holds a value matching its resolved AFDate/AFTime pattern.
     * Returns the pattern alongside the validity flag so callers can surface
     * user-facing errors without re-resolving it.
     *
     * @param {HTMLInputElement | null} textInput - datetime text input
     * @public
     * @returns {{ valid: boolean, pattern: string }} - validity + resolved pattern
     */
    FormFields.prototype.validateDateTimeChange = function (textInput) {
        var defaultPattern = 'm/d/yy';
        if (!textInput) {
            return { valid: true, pattern: defaultPattern };
        }
        var raw = (textInput.value || '').trim();
        if (!raw) {
            return { valid: true, pattern: defaultPattern };
        }
        var pattern = this.resolveDateTimePatternForFill(textInput);
        return { valid: this.isValidDateTimeText(raw, pattern), pattern: pattern };
    };
    /**
     * Resolves AFDate/AFTime pattern for a fill-mode datetime text input.
     *
     * @param {HTMLInputElement} textInput - field text input
     * @private
     * @returns {string} - format pattern
     */
    FormFields.prototype.resolveDateTimePatternForFill = function (textInput) {
        var _this = this;
        var defaultPattern = 'm/d/yy';
        if (!textInput) {
            return defaultPattern;
        }
        var extractPattern = function (script) {
            if (!script) {
                return '';
            }
            var match = script.match(/AF(?:Date|Time)_Format(?:Ex)?\s*\(\s*["']([^"']+)["']\s*\)/i);
            return (match && match[1]) ? match[1] : '';
        };
        var unwrapRow = function (row) {
            if (!row || typeof row !== 'object') {
                return null;
            }
            var wrapper = row;
            if (wrapper.FormField && typeof wrapper.FormField === 'object') {
                return wrapper.FormField;
            }
            return row;
        };
        var isDateRow = function (row) {
            return !!(row && (row.isDateField === true || row.IsDateField === true));
        };
        var readScript = function (row) {
            var actions = row.Actions || row.actions;
            return _this.pdfViewerBase.getActionsFormatScript(actions);
        };
        var matchesInput = function (row) {
            var uniqueID = row.uniqueID || row.id || '';
            var fieldName = row.FieldName || row.name || '';
            if (uniqueID && (uniqueID === textInput.id
                || (textInput.id && textInput.id.indexOf(uniqueID) === 0))) {
                return true;
            }
            if (textInput.name && fieldName && fieldName === textInput.name) {
                return true;
            }
            return false;
        };
        // Prefer in-memory formFieldsData (same source as updateSameFieldsValue).
        if (this.formFieldsData && Array.isArray(this.formFieldsData)) {
            for (var i = 0; i < this.formFieldsData.length; i++) {
                var row = unwrapRow(this.formFieldsData[parseInt(i.toString(), 10)]);
                if (!row || !isDateRow(row) || !matchesInput(row)) {
                    continue;
                }
                return extractPattern(readScript(row)) || defaultPattern;
            }
        }
        // Designer session fallback: items may be wrappers or bare models.
        try {
            var designerSession = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
            if (designerSession) {
                var datas = JSON.parse(designerSession);
                for (var i = 0; i < datas.length; i++) {
                    var row = unwrapRow(datas[parseInt(i.toString(), 10)]);
                    if (!row || !isDateRow(row) || !matchesInput(row)) {
                        continue;
                    }
                    return extractPattern(readScript(row)) || defaultPattern;
                }
            }
        }
        catch (e) {
            // Fall through.
        }
        try {
            var sessionData = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
            if (sessionData) {
                var datas = JSON.parse(sessionData);
                for (var i = 0; i < datas.length; i++) {
                    var row = unwrapRow(datas[parseInt(i.toString(), 10)]);
                    if (!row || !isDateRow(row) || !matchesInput(row)) {
                        continue;
                    }
                    return extractPattern(readScript(row)) || defaultPattern;
                }
            }
        }
        catch (e) {
            // Fall through.
        }
        // Designer collection fallback.
        try {
            if (this.pdfViewer.formDesignerModule && this.pdfViewerBase.formFieldCollection) {
                var collection = this.pdfViewerBase.formFieldCollection;
                for (var j = 0; j < collection.length; j++) {
                    var item = unwrapRow(collection[parseInt(j.toString(), 10)]);
                    if (!item || !isDateRow(item)) {
                        continue;
                    }
                    if (!matchesInput(item)) {
                        // Also accept the textInput.id without trailing _content suffix.
                        var strippedId = textInput.id ? textInput.id.replace(/_content$/, '') : '';
                        if (!item.id || !strippedId || item.id !== strippedId) {
                            continue;
                        }
                    }
                    return extractPattern(readScript(item)) || defaultPattern;
                }
            }
        }
        catch (e2) {
            // default
        }
        return defaultPattern;
    };
    /**
     * Best-effort validation of typed date/time against an Acrobat-like pattern.
     * Empty is valid (caller skips). Literal separators in pattern must match.
     *
     * @param {string} raw - trimmed user text
     * @param {string} pattern - format pattern
     * @private
     * @returns {boolean} - true when acceptable
     */
    FormFields.prototype.isValidDateTimeText = function (raw, pattern) {
        if (!raw) {
            return true;
        }
        var pat = pattern || 'm/d/yy';
        // Build a loose regex from known tokens (order: longest first).
        var escaped = pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        var tokenSpecs = [
            { token: 'mmmm', regex: '(January|February|March|April|May|June|July|August|September|October|November|December)' },
            { token: 'mmm', regex: '(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)' },
            { token: 'yyyy', regex: '\\d{4}' },
            { token: 'yyy', regex: '\\d{3,4}' },
            { token: 'yy', regex: '\\d{2}' },
            { token: 'mm', regex: '\\d{1,2}' },
            { token: 'dd', regex: '\\d{1,2}' },
            { token: 'HH', regex: '\\d{1,2}' },
            { token: 'hh', regex: '\\d{1,2}' },
            { token: 'MM', regex: '\\d{1,2}' },
            { token: 'ss', regex: '\\d{1,2}' },
            { token: 'tt', regex: '(AM|PM|am|pm)' },
            { token: 'm', regex: '\\d{1,2}' },
            { token: 'd', regex: '\\d{1,2}' },
            { token: 'H', regex: '\\d{1,2}' },
            { token: 'h', regex: '\\d{1,2}' },
            { token: 's', regex: '\\d{1,2}' }
        ];
        // Replace case-sensitively where needed: MM minutes vs mm month handled by order after escape.
        // Work on original pattern with placeholders to avoid double-replace.
        var work = pat;
        var holders = [];
        var _loop_4 = function (t) {
            var spec = tokenSpecs[parseInt(t.toString(), 10)];
            var flags = (spec.token === 'mmm' || spec.token === 'mmmm' || spec.token === 'tt') ? 'gi' : 'g';
            // eslint-disable-next-line security/detect-non-literal-regexp
            var re = new RegExp(spec.token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags);
            work = work.replace(re, function () {
                var key = '@@' + holders.length + '@@';
                holders.push(spec.regex);
                return key;
            });
        };
        for (var t = 0; t < tokenSpecs.length; t++) {
            _loop_4(t);
        }
        escaped = work.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        for (var h = 0; h < holders.length; h++) {
            escaped = escaped.replace('@@' + h + '@@', holders[parseInt(h.toString(), 10)]);
        }
        // Allow flexible whitespace around separators.
        escaped = escaped.replace(/\\\s+/g, '\\s*').replace(/\s+/g, '\\s*');
        try {
            // eslint-disable-next-line security/detect-non-literal-regexp
            var full = new RegExp('^\\s*' + escaped + '\\s*$');
            return full.test(raw);
        }
        catch (e) {
            return false;
        }
    };
    FormFields.prototype.updateFormFields = function (event) {
        var currentTarget = event.target;
        if (this.pdfViewerBase.isDeviceiOS && currentTarget.type === 'checkbox') {
            currentTarget.focus();
        }
        if (currentTarget.className === 'e-pdfviewer-ListBox') {
            currentTarget = currentTarget.parentElement;
            this.pdfViewerBase.signatureModule.updateDataInSession(currentTarget);
        }
        else if (currentTarget.className === 'e-pdfviewer-signatureformfields' || currentTarget.className === 'e-pdfviewer-signatureformfields e-pv-signature-focus') {
            this.currentTarget = currentTarget;
        }
        else if (currentTarget.className === 'e-pv-buttonItem' || currentTarget.type === 'button' || currentTarget.type === 'image') {
            this.pdfViewer.fireButtonFieldClickEvent(currentTarget.value, currentTarget.name, currentTarget.id);
        }
        var field = this.findButtonFieldByDomId(currentTarget.id);
        if (field) {
            var isButton = this.isButtonFormField(field) && (currentTarget.className === 'e-pv-buttonItem' ||
                currentTarget.type === 'button' || currentTarget.type === 'image');
            if (this.pdfViewer.formDesignerModule || this.pdfViewer.annotationModule) {
                this.pdfViewer.fireFormFieldClickEvent('formFieldClicked', field);
                if (isButton) {
                    this.executeButtonGoToAction(field, 'mouseUp');
                }
            }
            else if (isButton) {
                this.executeButtonGoToAction(field, 'mouseUp');
            }
        }
        for (var m = 0; m < this.pdfViewer.formFieldCollections.length; m++) {
            if (currentTarget.id === this.pdfViewer.formFieldCollections[parseInt(m.toString(), 10)].id) {
                if (currentTarget.className === 'e-pdfviewer-signatureformfields' || currentTarget.className === 'e-pdfviewer-signatureformfields-signature' || currentTarget.className === 'e-pdfviewer-signatureformfields e-pv-signature-focus' || currentTarget.className === 'e-pdfviewer-signatureformfields-signature  e-pv-signature-focus') {
                    this.pdfViewerBase.signatureModule.setFocus(currentTarget.id);
                }
            }
        }
    };
    /**
     * True when collection type is public ButtonField or legacy internal Button.
     *
     * @param {FormFieldModel} field - form field collection entry
     * @returns {boolean} whether field is a button
     */
    FormFields.prototype.isButtonFormField = function (field) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(field) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(field.type)) {
            return false;
        }
        return field.type === 'ButtonField' || field.type === 'Button';
    };
    /**
     * Resolves 1-based destination page number from a GoTo payload.
     * Prefers `destinationPageNumber`; accepts legacy `destinationPageIndex` (0-based) as fallback.
     *
     * @param {GoToActionModel} goToAction - flat or nested GoTo payload
     * @returns {number} 1-based page number, or NaN when missing
     */
    FormFields.prototype.resolveGoToDestinationPageNumber = function (goToAction) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(goToAction)) {
            return NaN;
        }
        // Accept number or numeric string so designer/runtime payloads navigate consistently.
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(goToAction.destinationPageNumber)) {
            var pageNumber = Number(goToAction.destinationPageNumber);
            if (!isNaN(pageNumber) && isFinite(pageNumber)) {
                return pageNumber;
            }
        }
        return NaN;
    };
    /**
     * Executes button field GoTo action for the given AA slot.
     * Navigation mirrors LinkAnnotation.renderDocumentLink (source of truth).
     *
     * @param {FormFieldModel} field - button form field
     * @param {string} slot - AA action slot name
     * @returns {void}
     */
    FormFields.prototype.executeButtonGoToAction = function (field, slot) {
        try {
            var actions = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(field.actions) ? field.actions :
                field.Actions;
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(actions) && field.id && this.pdfViewer.nameTable) {
                var table = this.pdfViewer.nameTable;
                var prefix = field.id;
                var keys = Object.keys(table);
                for (var i = 0; i < keys.length; i++) {
                    var key = keys[parseInt(i.toString(), 10)];
                    // Boundary-safe match only (exact or prefix + '_'); avoids "btn" → "btn2".
                    if (this.isButtonFieldIdMatch(prefix, key)) {
                        var candidate = table["" + key];
                        if (candidate) {
                            var candidateActions = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(candidate.actions) ?
                                candidate.actions : candidate.Actions;
                            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(candidateActions)) {
                                actions = candidateActions;
                                break;
                            }
                        }
                    }
                }
            }
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(actions) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(actions[slot])) {
                return;
            }
            var action = actions[slot];
            var goToAction = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(action) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(action.goToAction))
                ? action.goToAction : action;
            var kind = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(action)
                ? (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(action.action) ? action.action :
                    (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(action.actionType) ? action.actionType : '')) : '';
            var pageNumber = this.resolveGoToDestinationPageNumber(goToAction);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(goToAction) || (kind !== 'GoTo' && kind !== 'goto' && isNaN(pageNumber))) {
                return;
            }
            if (kind !== '' && kind !== 'GoTo' && kind !== 'goto') {
                return;
            }
            if (isNaN(pageNumber) || typeof pageNumber !== 'number') {
                return;
            }
            // Public API is 1-based page number; internal navigation uses 0-based page index.
            var pageIndex = pageNumber - 1;
            if (pageNumber < 1 || pageNumber > this.pdfViewer.pageCount || pageIndex < 0) {
                return;
            }
            // Parity with DocumentLink destinationLocation (top-down viewer pixels) →
            // pdf-link-annotation.renderLinkElement → LinkAnnotation.renderDocumentLink.
            // destinationLocation.y is top-down from page top (same as DocumentLinkSettings),
            // not PDF bottom-up. (0,0) → page top; (100,100) → 100px from top/left at 100% zoom.
            var zoomFactorRequested = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(goToAction.zoomValue) ?
                goToAction.zoomValue : 0;
            var destLocationX = goToAction.destinationLocation &&
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(goToAction.destinationLocation.x) ?
                goToAction.destinationLocation.x : 0;
            // Top-down Y in viewer page coordinates (matches DocumentLink.destinationLocation.y).
            var destLocationTopDown = goToAction.destinationLocation &&
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(goToAction.destinationLocation.y) ?
                goToAction.destinationLocation.y : 0;
            var pageSize = this.pdfViewerBase && this.pdfViewerBase.pageSize
                ? this.pdfViewerBase.pageSize[parseInt(pageIndex.toString(), 10)] : null;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(pageSize) && this.pdfViewerBase.viewerContainer) {
                var targetZoom = zoomFactorRequested > 0 ? zoomFactorRequested :
                    (this.pdfViewerBase.getZoomFactor ? this.pdfViewerBase.getZoomFactor() : 1);
                var currentZoom = this.pdfViewerBase.getZoomFactor
                    ? this.pdfViewerBase.getZoomFactor() : 1;
                if (this.pdfViewer.magnificationModule && zoomFactorRequested > 0 &&
                    zoomFactorRequested !== currentZoom) {
                    // zoomTo accepts percentage; values <= 4 treated as factors (DocumentLink parity).
                    var zoomPercent = targetZoom > 4 ? currentZoom * 100 : targetZoom * 100;
                    this.pdfViewer.magnificationModule.zoomTo(zoomPercent);
                    targetZoom = this.pdfViewerBase.getZoomFactor
                        ? this.pdfViewerBase.getZoomFactor() : targetZoom;
                }
                var appliedZoom = this.pdfViewerBase.getZoomFactor
                    ? this.pdfViewerBase.getZoomFactor() : targetZoom;
                // Top-down offset from page top (DocumentLink.destinationLocation parity).
                // scrollTop = pageTop*z + y*z; scrollLeft = x*z (viewer page pixels).
                var scrollTop = pageSize.top * appliedZoom +
                    (destLocationTopDown * appliedZoom);
                var scrollLeft = destLocationX * appliedZoom;
                this.pdfViewerBase.viewerContainer.scrollTop = scrollTop;
                this.pdfViewerBase.viewerContainer.scrollLeft = scrollLeft;
            }
            else if (this.pdfViewer.navigationModule) {
                this.pdfViewer.navigation.goToPage(pageNumber);
            }
        }
        catch (e) {
            // Fail-silent for invalid GoTo targets
        }
    };
    FormFields.prototype.updateSameFieldsValue = function (event) {
        if (this.formFieldsData) {
            for (var i = 0; i < this.formFieldsData.length; i++) {
                var currentField = this.formFieldsData[parseInt(i.toString(), 10)];
                if (event.target.name === currentField.FieldName
                    && event.target.id !== currentField.uniqueID) {
                    var currentTarget = document.getElementById(this.formFieldsData[parseInt(i.toString(), 10)].uniqueID);
                    if (currentTarget) {
                        currentTarget.value = event.target.value;
                    }
                    else {
                        currentField.Text = event.target.value;
                        this.pdfViewerBase.signatureModule.updateDataInSession(currentField, null, null, null, null, true);
                    }
                }
            }
        }
    };
    FormFields.prototype.updateFormFieldsValue = function (event) {
        var currentTarget = event.target;
        var fieldIndex;
        var nextFields;
        if (currentTarget.InsertSpaces && !this.isKeyDownCheck) {
            var font = parseInt(currentTarget.style.width, 10) + (parseInt(currentTarget.style.height, 10) / 2);
            currentTarget.style.width = '' + font + 'px';
            this.isKeyDownCheck = true;
        }
        var isTab = event.key === 'Tab' || event.code === 'Tab';
        if (isTab && currentTarget && (currentTarget.className === 'e-pdfviewer-formFields' || currentTarget.className ===
            'e-pdfviewer-signatureformfields e-pv-signature-focus' || currentTarget.className === 'e-pdfviewer-signatureformfields-signature')) {
            var id = currentTarget.id.split('input_')[1].split('_')[0];
            var textLayer = document.getElementById(this.pdfViewer.element.id + '_textLayer_' + parseInt(id, 10));
            var currentFields = textLayer.getElementsByClassName('e-pdfviewer-formFields');
            var istabindexed = true;
            fieldIndex = this.pdfViewer.formFieldCollections.findIndex(function (field) { return field.id === currentTarget.id; });
            if ((!event.shiftKey && event.key === 'Tab')) {
                nextFields = fieldIndex + 1 < this.pdfViewer.formFieldCollections.length ?
                    this.pdfViewer.formFieldCollections[fieldIndex + 1] : this.pdfViewer.formFieldCollections[0];
            }
            this.pdfViewer.focusFormField(nextFields);
            istabindexed = true;
            event.preventDefault();
            var tabindex = currentTarget.tabIndex + 1;
            while (!istabindexed) {
                for (var l = 0; l < currentFields.length; l++) {
                    istabindexed = false;
                    if (currentFields[parseInt(l.toString(), 10)].tabIndex === (tabindex)) {
                        currentFields[parseInt(l.toString(), 10)].focus();
                        istabindexed = true;
                        event.preventDefault();
                        break;
                    }
                }
                if (this.maintainTabIndex["" + id] === tabindex) {
                    istabindexed = true;
                }
                tabindex = tabindex + 1;
            }
        }
        if ((event.shiftKey && event.key === 'Tab')) {
            var fieldIndex_1 = this.pdfViewer.formFieldCollections.findIndex(function (field) { return field.id === currentTarget.id; });
            var nextField = fieldIndex_1 > 0 ? this.pdfViewer.formFieldCollections[fieldIndex_1 - 1] :
                this.pdfViewer.formFieldCollections[this.pdfViewer.formFieldCollections.length - 1];
            this.pdfViewer.focusFormField(nextField);
            event.preventDefault();
        }
        if (event.currentTarget.classList.contains('e-pdfviewer-signatureformfields') ||
            event.currentTarget.classList.contains('e-pdfviewer-signatureformfields-signature')) {
            if (event.key === 'Enter') {
                var currentTarget_1 = event.target;
                for (var m = 0; m < this.pdfViewer.formFieldCollections.length; m++) {
                    if (currentTarget_1.id === this.pdfViewer.formFieldCollections[parseInt(m.toString(), 10)].id) {
                        this.pdfViewerBase.signatureModule.setFocus(currentTarget_1.id);
                        this.pdfViewer.fireFormFieldClickEvent('formFieldClicked', this.pdfViewer.formFieldCollections[parseInt(m.toString(), 10)]);
                    }
                }
            }
            else {
                event.preventDefault();
            }
        }
    };
    FormFields.prototype.changeFormFields = function (event) {
        var currentTarget = event.target;
        if (currentTarget.type === 'checkbox') {
            var data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
            if (data && !this.pdfViewer.formDesignerModule) {
                var FormFieldsData = JSON.parse(data);
                var groupCheckBoxSameName = FormFieldsData.filter(function (sameNameCheckboxField) { return (sameNameCheckboxField.GroupName === currentTarget.name) && sameNameCheckboxField.Name === 'CheckBox'; });
                if (groupCheckBoxSameName.length > 1) {
                    var isChecked = currentTarget.checked;
                    for (var i = 0; i < groupCheckBoxSameName.length; i++) {
                        var currentCheckbox = groupCheckBoxSameName[parseInt(i.toString(), 10)];
                        var targetCheckBox = document.getElementById(currentCheckbox.uniqueID);
                        if (targetCheckBox) {
                            var shouldCheck = isChecked;
                            if (isChecked && currentCheckbox.Value !== currentTarget.value) {
                                shouldCheck = false;
                            }
                            if (currentCheckbox.uniqueID === currentTarget.id) {
                                shouldCheck = currentTarget.checked;
                            }
                            targetCheckBox.checked = shouldCheck;
                            targetCheckBox.style.webkitAppearance = shouldCheck ? 'auto' : 'none';
                        }
                    }
                }
            }
        }
        else if (currentTarget.type === 'radio') {
            var data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
            if (data && !this.pdfViewer.formDesignerModule) {
                var targetId_1 = currentTarget.id;
                // Find the clicked radio button in the form field collections
                var matchedFields = this.pdfViewer.formFieldCollections.filter(function (field) { return field.id === targetId_1; });
                if (matchedFields.length > 0) {
                    var selectedName_1 = matchedFields[0].name;
                    var selectedValue_1 = matchedFields[0].value;
                    var FormFieldsData = JSON.parse(data);
                    // Get all radio buttons with the same name and value from UI collection
                    var groupRadioButtonsSameName = this.pdfViewer.formFieldCollections.filter(function (radioField) {
                        return radioField.name === selectedName_1 &&
                            radioField.value === selectedValue_1 &&
                            radioField.type === 'RadioButton';
                    });
                    if (groupRadioButtonsSameName.length > 0) {
                        // Update session storage data
                        FormFieldsData.forEach(function (field) {
                            if (field.Name === 'RadioButton' &&
                                (field.GroupName === selectedName_1 || field.FieldName === selectedName_1)) {
                                // Determine if this radio button should be selected
                                var shouldBeSelected = field.Value === selectedValue_1;
                                field.Selected = shouldBeSelected;
                                // Update UI only if element exists and state differs
                                if (!shouldBeSelected) {
                                    var radioElement = document.getElementById(field.uniqueID);
                                    if (radioElement) {
                                        radioElement.checked = false;
                                    }
                                }
                            }
                        });
                        // Update UI for all radio buttons with same name and value
                        groupRadioButtonsSameName.forEach(function (currentRadioButton) {
                            var targetRadioButton = document.getElementById(currentRadioButton.id);
                            if (targetRadioButton) {
                                targetRadioButton.checked = true;
                            }
                        });
                        // Save updated data back to session storage
                        this.pdfViewerBase.setItemInSessionStorage(FormFieldsData, '_formfields');
                    }
                }
            }
        }
        this.pdfViewerBase.signatureModule.updateDataInSession(currentTarget);
    };
    /**
     * @private
     * @returns {void}
     */
    FormFields.prototype.removeExistingFormFields = function () {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        var formFieldsData = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(data) ? JSON.parse(data) : null;
        if (formFieldsData) {
            for (var i = 0; i < formFieldsData.length; i++) {
                if (formFieldsData[parseInt(i.toString(), 10)].FormField.formFieldAnnotationType === 'RadioButton') {
                    var buttonItem = [];
                    buttonItem = formFieldsData[parseInt(i.toString(), 10)].FormField.radiobuttonItem;
                    var sameButtonItemId = formFieldsData[parseInt(i.toString(), 10)].FormField.id.split('_')[0];
                    for (var j = 0; j < buttonItem.length; j++) {
                        var otherButton = buttonItem[parseInt(j.toString(), 10)];
                        if (otherButton.id.split('_')[0] !== sameButtonItemId) {
                            this.pdfViewer.formDesignerModule.deleteFormField(otherButton.id.split('_')[0]);
                        }
                    }
                }
                if (formFieldsData[parseInt(i.toString(), 10)].Key) {
                    this.pdfViewer.formDesignerModule.deleteFormField(formFieldsData[parseInt(i.toString(), 10)].Key.split('_')[0]);
                }
            }
        }
    };
    FormFields.prototype.applyCommonProperties = function (inputdiv, pageIndex, index, currentData, isFieldRotated) {
        var inputField = document.getElementById(this.pdfViewer.element.id + 'input_' + pageIndex + '_' + index);
        if (inputField) {
            var textLayer = document.getElementById(this.pdfViewer.element.id + '_textLayer_' + pageIndex);
            if ((inputdiv.type === 'text' || inputdiv.type === 'password' || inputdiv.type === 'textarea') &&
                inputField.parentElement !== textLayer) {
                inputField.parentElement.remove();
            }
            if (!(inputField.className === 'e-pdfviewer-signatureformfields e-pv-signature-focus')) {
                inputField.remove();
            }
        }
        var signIcon = document.getElementById('signIcon_' + pageIndex + '_' + index);
        var left = parseFloat(inputdiv.style.left);
        var top = parseInt(inputdiv.style.top, 10);
        var width = parseFloat(inputdiv.style.width);
        var height = parseFloat(inputdiv.style.height);
        var signIconWidth;
        var signIconHeght;
        var hightDifference;
        var widthDifference;
        var zoomvalue = this.pdfViewerBase.getZoomFactor();
        if (signIcon && !isFieldRotated) {
            signIconWidth = parseFloat(signIcon.style.width);
            signIconHeght = parseFloat(signIcon.style.height);
            if (signIcon.style.transform === 'rotate(90deg)') {
                signIcon.style.transform = 'rotate(0deg)';
                hightDifference = height / 2;
                widthDifference = signIconWidth * zoomvalue;
                signIcon.style.left = ((left - (hightDifference - (signIconWidth * zoomvalue))) + (widthDifference / 2)) + 'px';
            }
            if (signIcon.style.transform === 'rotate(180deg)') {
                signIcon.style.transform = 'rotate(0deg)';
                signIcon.style.left = left + 'px';
                signIcon.style.top = (top) + 'px';
            }
            if (signIcon.style.transform === 'rotate(270deg)') {
                signIcon.style.transform = 'rotate(0deg)';
                hightDifference = height / 2;
                widthDifference = signIconWidth * zoomvalue;
                signIcon.style.left = ((left - (hightDifference - widthDifference)) + (widthDifference / 2)) + 'px';
                signIcon.style.top = (top) + 'px';
            }
        }
        if (currentData.IsSignatureField && this.isSignatureField) {
            inputdiv.className = 'e-pdfviewer-signatureformfields-signature';
            inputdiv.style.pointerEvents = 'none';
        }
        else if (currentData.IsSignatureField) {
            if (currentData.Value) {
                inputdiv.className = 'e-pdfviewer-signatureformfields-signature';
                inputdiv.style.pointerEvents = 'none';
            }
            else {
                inputdiv.className = 'e-pdfviewer-signatureformfields';
            }
        }
        else if (currentData.Name !== 'Button') {
            if (inputdiv.classList && inputdiv.classList.contains('e-pv-datetime-composite')) {
                inputdiv.className = 'e-pv-datetime-composite e-pdfviewer-formFields';
            }
            else {
                inputdiv.className = 'e-pdfviewer-formFields';
            }
        }
        // I6/I7: keep DOM id aligned with uniqueID / collections (FieldUniqueKey for buttons).
        inputdiv.id = currentData.uniqueID ? currentData.uniqueID :
            ((currentData.Name === 'Button' && currentData.FieldUniqueKey) ?
                (this.pdfViewer.element.id + '_' +
                    String(currentData.FieldUniqueKey).replace(/[^0-9a-zA-Z#_-]+/g, '') +
                    '_input_' + pageIndex + '_' + index) :
                (this.pdfViewer.element.id + 'input_' + pageIndex + '_' + index));
        inputdiv.setAttribute('aria-label', this.pdfViewer.element.id + 'input_' + pageIndex);
        inputdiv.style.zIndex = (1000).toString();
    };
    /**
     * @param {PdfRenderedFields} currentData - It describes about the current data
     * @param {number} pageIndex - It describes about the page index
     * @param {number} index - It describes about the index
     * @param {HTMLElement} printContainer - It describes about the print container
     * @param {number} count - It describes about the count
     * @private
     * @returns {HTMLElement} - {currentData: HTMLElement | HTMLInputElement | HTMLSelectElement; count: number;}
     */
    FormFields.prototype.createFormFields = function (currentData, pageIndex, index, printContainer, count) {
        var currentField;
        switch (currentData['Name']) {
            case 'Textbox':
                currentField = this.createTextBoxField(currentData, pageIndex, 'text', printContainer ? true : false);
                break;
            case 'Password':
                currentField = this.createTextBoxField(currentData, pageIndex, 'password', printContainer ? true : false);
                break;
            case 'RadioButton':
                currentField = this.createRadioBoxField(currentData, pageIndex, 'radio');
                break;
            case 'CheckBox':
                currentField = this.createRadioBoxField(currentData, pageIndex, 'checkbox', printContainer);
                break;
            case 'DropDown':
                currentField = this.createDropDownField(currentData, pageIndex, index, printContainer);
                break;
            case 'ListBox':
                currentField = this.createListBoxField(currentData, pageIndex);
                break;
            case 'InitialField':
            case 'SignatureField': {
                currentField = this.createSignatureField(currentData, pageIndex, index, printContainer, count);
                var isFieldRotated = false;
                if (currentData['Rotation'] === 0) {
                    isFieldRotated = true;
                }
                if (currentData.Value && currentData.Value !== '') {
                    this.renderExistingAnnnot(currentData, index, printContainer, isFieldRotated);
                    this.isSignatureRendered = true;
                    count++;
                }
                break;
            }
            case 'Button':
                currentField = this.createButtonField(currentData, pageIndex);
                break;
            case 'Barcode':
                currentField = this.createBarcodeField(currentData, pageIndex);
                break;
            case 'ink':
                if (this.pdfViewer.formDesignerModule) {
                    if (currentData.Value && currentData.Value !== '' && !this.isSignatureRendered) {
                        this.renderExistingAnnnot(currentData, index, printContainer);
                    }
                }
                break;
            case 'SignatureText':
            case 'SignatureImage': {
                var signatureBoundsPixels_1 = {
                    X: this.ConvertPointToPixel(currentData.LineBounds.X),
                    Y: this.ConvertPointToPixel(currentData.LineBounds.Y),
                    Width: this.ConvertPointToPixel(currentData.LineBounds.Width),
                    Height: this.ConvertPointToPixel(currentData.LineBounds.Height)
                };
                // Filter form field collections to only Signature and Initial fields
                var signatureFormFields = this.pdfViewer.formFieldCollections.filter(function (field) {
                    return field.type === 'SignatureField' || field.type === 'InitialField';
                });
                var belongsToFormField = signatureFormFields.some(function (field) {
                    return field.pageIndex === pageIndex &&
                        field.bounds && currentData.LineBounds &&
                        field.bounds.x <= signatureBoundsPixels_1.X &&
                        field.bounds.y <= signatureBoundsPixels_1.Y &&
                        (field.bounds.x + field.bounds.width) >= (signatureBoundsPixels_1.X + signatureBoundsPixels_1.Width) &&
                        (field.bounds.y + field.bounds.height) >= (signatureBoundsPixels_1.Y + signatureBoundsPixels_1.Height);
                });
                if (currentData.Value && currentData.Value !== '' && !this.isSignatureRendered && belongsToFormField) {
                    this.renderExistingAnnnot(currentData, index, printContainer);
                }
                break;
            }
        }
        return { currentField: currentField, count: count };
    };
    FormFields.prototype.getFormFieldType = function (currentData) {
        var currentField;
        switch (currentData['Name']) {
            case 'Textbox':
                currentField = 'Textbox';
                break;
            case 'Password':
                currentField = 'Password';
                break;
            case 'RadioButton':
                currentField = 'RadioButton';
                break;
            case 'CheckBox':
                currentField = 'CheckBox';
                break;
            case 'DropDown':
                currentField = 'DropDown';
                break;
            case 'ListBox':
                currentField = 'ListBox';
                break;
            case 'SignatureField':
                currentField = 'SignatureField';
                if (currentData.IsInitialField) {
                    currentField = 'InitialField';
                }
                break;
            case 'InitialField':
                currentField = 'InitialField';
                break;
            case 'Button':
                currentField = 'ButtonField';
                break;
            case 'Barcode':
                currentField = 'Barcode';
                break;
        }
        return currentField;
    };
    FormFields.prototype.createButtonField = function (data, pageIndex) {
        var inputField = document.createElement('input');
        if (data.Value && (this.isBase64(data.Value) || this.isURL(data.Value))) {
            inputField.type = 'image';
            inputField.src = data.Value;
        }
        else {
            inputField.type = 'button';
        }
        inputField.className = 'e-pv-buttonItem';
        if (data.Text !== '') {
            inputField.value = data.Text;
        }
        else if (data.Value && !(this.isBase64(data.Value) || this.isURL(data.Value))) {
            inputField.value = data.Value;
        }
        else {
            inputField.value = '';
        }
        inputField.name = data.FieldName;
        // Reload appearance: text alignment must match designer/PDF textAlignment (textbox path already does this).
        this.addAlignmentPropety(data, inputField);
        return inputField;
    };
    /**
     * Builds the read-only barcode element rendered for a loaded barcode field.
     *
     * @param {any} data - The rendered field data.
     * @param {number} pageIndex - The page the field belongs to.
     * @returns {HTMLElement} The barcode element.
     */
    FormFields.prototype.createBarcodeField = function (data, pageIndex) {
        var bounds = data.LineBounds
            ? { width: this.ConvertPointToPixel(data.LineBounds.Width), height: this.ConvertPointToPixel(data.LineBounds.Height) }
            : { width: 200, height: 60 };
        var payload = data.Text || data.Value || '';
        var barcode;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(payload)) {
            var symbology_1 = (data && data.Symbology) ? data.Symbology : 'PDF417';
            barcode = (0,_pdf_base_barcode_generator__WEBPACK_IMPORTED_MODULE_6__/* .renderBarcodeField */ .Fw)(payload, bounds, {
                symbology: symbology_1,
                errorCorrection: data.ErrorCorrectionLevel
            });
            queueMicrotask(function () {
                if (!barcode.isConnected) {
                    return;
                }
                (0,_pdf_base_barcode_generator__WEBPACK_IMPORTED_MODULE_6__/* .mountBarcodeGenerator */ .Dq)(barcode, payload, bounds, {
                    symbology: symbology_1,
                    errorCorrection: data.ErrorCorrectionLevel,
                    compressData: data.CompressData === true
                });
            });
        }
        else {
            var placeholder = document.createElement('div');
            placeholder.className = 'e-pv-formfield-barcode-placeholder';
            placeholder.style.width = '100%';
            placeholder.style.height = '100%';
            placeholder.setAttribute('data-barcode-placeholder', 'true');
            barcode = placeholder;
        }
        barcode.setAttribute('name', data.FieldName);
        barcode.setAttribute('data-page-index', pageIndex.toString());
        return barcode;
    };
    /**
     * Returns the boolean value based on the imgae source base64
     *
     * @param {string} imageSrc - Passing the image source.
     * @returns {boolean} - boolean
     */
    FormFields.prototype.isBase64 = function (imageSrc) {
        return /^data:([a-zA-Z]*\/[a-zA-Z+.-]*);base64,/.test(imageSrc);
    };
    /**
     * Returns the boolean value based on the imgae source URL
     *
     * @param {string} imageSrc - Passing the image source.
     * @returns {boolean} - boolean
     */
    FormFields.prototype.isURL = function (imageSrc) {
        try {
            new URL(imageSrc);
            return true;
        }
        catch (_a) {
            return false;
        }
    };
    FormFields.prototype.createTextBoxField = function (data, pageIndex, type, isPrint) {
        var inputField;
        if (data.Visible === 1) {
            return;
        }
        if (data.Multiline) {
            inputField = document.createElement('textarea');
            inputField.style.resize = 'none';
        }
        else if (data.IsDateField && type === 'text') {
            // Fill-mode composite: text + trailing picker (parity with designer isDateField).
            inputField = this.createDateTimeCompositeFillField(data, pageIndex);
            return inputField;
        }
        else {
            inputField = document.createElement('input');
            inputField.type = type;
        }
        if (data.MaxLength > 0) {
            inputField.maxLength = data.MaxLength;
        }
        this.addAlignmentPropety(data, inputField);
        if (data.Text !== '') {
            inputField.value = data.Text;
        }
        else {
            inputField.value = '';
        }
        if (!this.pdfViewer.enableAutoComplete) {
            inputField.autocomplete = 'off';
        }
        inputField.name = data.FieldName;
        if (isPrint && data.BorderWidth !== 0) {
            inputField.style.boxSizing = 'border-box';
            inputField.style.borderWidth = data.BorderWidth + 'px';
        }
        return inputField;
    };
    /**
     * Builds date/time composite control for fill mode textboxes flagged IsDateField.
     *
     * @param {PdfRenderedFields} data - rendered field payload
     * @param {number} pageIndex - page index
     * @private
     * @returns {HTMLElement} - composite wrapper
     */
    FormFields.prototype.createDateTimeCompositeFillField = function (data, pageIndex) {
        var _this = this;
        var wrapper = document.createElement('div');
        wrapper.className = 'e-pv-datetime-composite e-pdfviewer-formFields';
        wrapper.style.display = 'flex';
        wrapper.style.flexDirection = 'row';
        wrapper.style.alignItems = 'stretch';
        wrapper.style.boxSizing = 'border-box';
        wrapper.style.overflow = 'hidden';
        wrapper.style.padding = '0';
        var textInput = document.createElement('input');
        textInput.type = 'text';
        // Keep e-pdfviewer-formFields only on the wrapper so bulk readonly/disable
        // paths do not treat the text node as a second form field.
        textInput.className = 'e-pv-formfield-input e-pv-datetime-text';
        // R-FIX-DTP-02: surface the resolved format as placeholder when value is empty.
        var fillPattern = this.parseFillDateTimeFormatPattern(data) || 'm/d/yy';
        textInput.setAttribute('placeholder', fillPattern);
        textInput.name = data.FieldName;
        textInput.value = data.Text ? data.Text : '';
        if (data.MaxLength > 0) {
            textInput.maxLength = data.MaxLength;
        }
        if (!this.pdfViewer.enableAutoComplete) {
            textInput.autocomplete = 'off';
        }
        this.addAlignmentPropety(data, textInput);
        textInput.style.flex = '1 1 auto';
        textInput.style.minWidth = '0';
        textInput.style.width = 'auto';
        textInput.style.height = '100%';
        textInput.style.border = 'none';
        textInput.style.background = 'transparent';
        textInput.style.outline = 'none';
        textInput.style.boxShadow = 'none';
        // Allow caret/selection; viewer may apply e-disable-text-selection on ancestors.
        textInput.style.userSelect = 'text';
        textInput.style.webkitUserSelect = 'text';
        textInput.style.cursor = 'text';
        textInput.style.pointerEvents = 'auto';
        var fieldType = data.DateFieldType ? String(data.DateFieldType).toLowerCase() : 'date';
        var pickerBtn = document.createElement('button');
        pickerBtn.type = 'button';
        pickerBtn.className = 'e-pv-datetime-picker-btn';
        pickerBtn.setAttribute('aria-label', 'Open date time picker');
        pickerBtn.tabIndex = 0;
        pickerBtn.style.flex = '0 0 auto';
        // Width is finalized from the zoomed field height in scaleDateTimePickerIcon.
        pickerBtn.style.width = '28px';
        pickerBtn.style.minWidth = '0';
        pickerBtn.style.height = '100%';
        pickerBtn.style.padding = '0';
        pickerBtn.style.margin = '0';
        // Match designer composite: no divider chrome between text and picker.
        pickerBtn.style.border = 'none';
        pickerBtn.style.outline = 'none';
        pickerBtn.style.background = 'transparent';
        pickerBtn.style.cursor = 'pointer';
        pickerBtn.style.display = 'flex';
        pickerBtn.style.alignItems = 'center';
        pickerBtn.style.justifyContent = 'center';
        pickerBtn.style.boxSizing = 'border-box';
        var iconSpan = document.createElement('span');
        iconSpan.className = fieldType === 'time'
            ? 'e-pv-datetime-clock-icon e-pv-icon'
            : 'e-pv-datetime-calendar-icon e-pv-icon';
        iconSpan.setAttribute('aria-hidden', 'true');
        iconSpan.style.pointerEvents = 'none';
        iconSpan.style.display = 'inline-block';
        iconSpan.style.width = '16px';
        iconSpan.style.height = '16px';
        pickerBtn.appendChild(iconSpan);
        var nativeType = this.inferFillNativePickerType(data);
        var nativePicker = document.createElement('input');
        nativePicker.type = nativeType;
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
        var openPicker = function () {
            if (data.IsReadonly) {
                return;
            }
            // Read nativePicker.type at click-time so the seed format stays in sync
            // even if the field type changes after initial render.
            var liveNativeType = (nativePicker.type === 'date' || nativePicker.type === 'time' || nativePicker.type === 'datetime-local')
                ? nativePicker.type
                : nativeType;
            // Seed native control from current text so the open picker reflects the field value.
            var seedIso = _this.parseFillDateTimeTextToISO(textInput.value || '', liveNativeType);
            if (seedIso) {
                nativePicker.value = seedIso;
            }
            else {
                nativePicker.value = '';
            }
            try {
                var showPickerFn = nativePicker.showPicker;
                if (typeof showPickerFn === 'function') {
                    showPickerFn.call(nativePicker);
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
            openPicker();
        });
        pickerBtn.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                openPicker();
            }
        });
        nativePicker.addEventListener('change', function () {
            // Format native picker ISO value with the field AFDate/AFTime pattern (designer parity).
            textInput.value = _this.formatFillNativeDateTimeValue(nativePicker.value, data);
            // Keep controls interactive for a later click; do not auto-enter edit mode after pick.
            if (!data.IsReadonly) {
                textInput.disabled = false;
                textInput.readOnly = false;
                textInput.style.pointerEvents = 'auto';
                textInput.style.cursor = 'text';
                textInput.style.outline = 'none';
                textInput.style.boxShadow = 'none';
                textInput.style.background = 'transparent';
                wrapper.style.pointerEvents = 'auto';
                wrapper.style.boxShadow = 'none';
                pickerBtn.disabled = false;
                pickerBtn.style.pointerEvents = 'auto';
                pickerBtn.style.cursor = 'pointer';
            }
            var changeEvent = document.createEvent('Event');
            changeEvent.initEvent('change', true, true);
            textInput.dispatchEvent(changeEvent);
            // Do not focus the text after picker commit (avoids fake focused/caret state).
            // Clear any residual focus chrome and leave the field unfocused until user clicks.
            if (!data.IsReadonly) {
                try {
                    if (document.activeElement === textInput || document.activeElement === nativePicker) {
                        textInput.blur();
                    }
                }
                catch (e) {
                    // ignore blur failures
                }
                textInput.style.boxShadow = 'none';
                textInput.style.outline = 'none';
                wrapper.style.boxShadow = 'none';
            }
        });
        // Bind fill events on the text input (value source), not the wrapper.
        textInput.addEventListener('focus', this.focusFormFields.bind(this));
        textInput.addEventListener('blur', this.blurFormFields.bind(this));
        textInput.addEventListener('click', this.updateFormFields.bind(this));
        textInput.addEventListener('change', this.changeFormFields.bind(this));
        textInput.addEventListener('keydown', this.updateFormFieldsValue.bind(this));
        textInput.addEventListener('keyup', this.updateSameFieldsValue.bind(this));
        textInput.addEventListener('keydown', this.onAfKeyDown.bind(this));
        textInput.addEventListener('input', this.onAfInput.bind(this));
        this.paintAfDisplay(textInput, data);
        textInput.addEventListener('dblclick', function (e) {
            e.stopPropagation();
            textInput.select();
        });
        wrapper.appendChild(textInput);
        wrapper.appendChild(pickerBtn);
        wrapper.appendChild(nativePicker);
        // Avoid double-binding when renderFormFields attaches listeners to the returned root.
        wrapper._pvDateTimeComposite = true;
        void pageIndex;
        return wrapper;
    };
    /**
     * Best-effort parse of fill field text to native picker ISO-like value.
     *
     * @param {string} text - current text value
     * @param {string} nativeType - date | time | datetime-local
     * @private
     * @returns {string} - ISO-like seed or empty
     */
    FormFields.prototype.parseFillDateTimeTextToISO = function (text, nativeType) {
        var raw = (text || '').trim();
        if (!raw) {
            return '';
        }
        var date = new Date(NaN);
        var parsedMs = Date.parse(raw);
        if (!isNaN(parsedMs)) {
            date = new Date(parsedMs);
        }
        else {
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
                date = new Date(year, month - 1, day, hours, minutes, seconds);
            }
            else {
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
                    date = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes, seconds);
                }
            }
        }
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
     * Extracts the date/time format pattern from a fill-mode field's AFDate/AFTime script.
     *
     * @param {PdfRenderedFields} data - rendered field payload
     * @private
     * @returns {string} - format pattern or empty when absent
     */
    FormFields.prototype.parseFillDateTimeFormatPattern = function (data) {
        var script = this.pdfViewerBase.getActionsFormatScript(data.Actions);
        if (!script) {
            return '';
        }
        var match = script.match(/AF(?:Date|Time)_Format(?:Ex)?\s*\(\s*["']([^"']+)["']\s*\)/i);
        return (match && match[1]) ? match[1] : '';
    };
    /**
     * Formats a native date/time picker value using the fill field AFDate/AFTime pattern.
     * Mirrors designer formatNativeDateTimeValue for FormFields-only mode.
     *
     * @param {string} nativeValue - value from native input
     * @param {PdfRenderedFields} data - fill field payload
     * @private
     * @returns {string} - display string
     */
    FormFields.prototype.formatFillNativeDateTimeValue = function (nativeValue, data) {
        if (!nativeValue) {
            return '';
        }
        var pattern = this.parseFillDateTimeFormatPattern(data) || 'm/d/yy';
        var date = null;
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
            return nativeValue.replace('T', ' ');
        }
        return this.applyFillDateTimePattern(date, pattern);
    };
    /**
     * Applies Acrobat-like date/time pattern tokens (designer applyDateTimePattern parity).
     *
     * @param {Date} date - date value
     * @param {string} pattern - format pattern
     * @private
     * @returns {string} - formatted string
     */
    FormFields.prototype.applyFillDateTimePattern = function (date, pattern) {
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
        var result = pattern || 'm/d/yy';
        result = result.replace(/yyyy/g, String(yyyy));
        result = result.replace(/yyy/g, String(yyyy));
        result = result.replace(/yy/g, yy);
        result = result.replace(/mmmm/gi, monthsLong[date.getMonth()]);
        result = result.replace(/mmm/gi, monthsShort[date.getMonth()]);
        result = result.replace(/mm/g, pad(m));
        result = result.replace(/\bm\b/g, String(m));
        result = result.replace(/dd/g, pad(d));
        result = result.replace(/\bd\b/g, String(d));
        result = result.replace(/\bH\b/g, String(H));
        result = result.replace(/HH/g, pad(H));
        result = result.replace(/h:MM:ss tt/g, h12 + ':' + pad(M) + ':' + pad(s) + ' ' + tt);
        result = result.replace(/h:MM tt/g, h12 + ':' + pad(M) + ' ' + tt);
        result = result.replace(/HH:MM:ss/g, pad(H) + ':' + pad(M) + ':' + pad(s));
        result = result.replace(/HH:MM/g, pad(H) + ':' + pad(M));
        result = result.replace(/MM/g, pad(M));
        result = result.replace(/ss/g, pad(s));
        result = result.replace(/\btt\b/gi, tt);
        result = result.replace(/hh/g, pad(h12));
        result = result.replace(/\bh\b/g, String(h12));
        return result;
    };
    /**
     * Infers native picker type for fill-mode date fields.
     *
     * @param {PdfRenderedFields} data - field data
     * @private
     * @returns {string} - date | time | datetime-local
     */
    FormFields.prototype.inferFillNativePickerType = function (data) {
        var fieldType = data.DateFieldType ? String(data.DateFieldType).toLowerCase() : 'date';
        if (fieldType === 'time') {
            return 'time';
        }
        var script = this.pdfViewerBase.getActionsFormatScript(data.Actions);
        var hasHour = /h{1,2}|H{1,2}|tt/i.test(script);
        if (hasHour) {
            return this.supportsDateTimeLocalFill() ? 'datetime-local' : 'date';
        }
        // Default DateTime format is date+time.
        if (!script && fieldType === 'date') {
            return this.supportsDateTimeLocalFill() ? 'datetime-local' : 'date';
        }
        return 'date';
    };
    /**
     * Caches datetime-local support on the viewer once.
     *
     * @private
     * @returns {boolean} - support flag
     */
    FormFields.prototype.supportsDateTimeLocalFill = function () {
        var viewerAny = this.pdfViewer;
        if (typeof viewerAny._supportsDateTimeLocal === 'boolean') {
            return viewerAny._supportsDateTimeLocal;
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
        viewerAny._supportsDateTimeLocal = supported;
        return supported;
    };
    FormFields.prototype.checkIsReadonly = function (data, inputField) {
        var isReadonly = false;
        var isComposite = !!inputField.classList
            && inputField.classList.contains('e-pv-datetime-composite');
        var textInput = isComposite
            ? inputField.querySelector('.e-pv-formfield-input') || inputField
            : inputField;
        var pickerBtn = isComposite
            ? inputField.querySelector('.e-pv-datetime-picker-btn')
            : null;
        for (var n = 0; n < this.readOnlyCollection.length; n++) {
            if (inputField.id === this.readOnlyCollection[parseInt(n.toString(), 10)]
                || textInput.id === this.readOnlyCollection[parseInt(n.toString(), 10)]) {
                isReadonly = true;
                break;
            }
        }
        if (!this.pdfViewer.formDesignerModule && !this.pdfViewer.annotationModule && (data.IsInitialField || data.IsSignatureField)) {
            isReadonly = true;
        }
        if (data.IsReadonly || (!this.pdfViewer.enableFormFields) || isReadonly) {
            textInput.disabled = true;
            textInput.readOnly = true;
            textInput.style.cursor = 'default';
            textInput.style.pointerEvents = 'none';
            if (isComposite) {
                inputField.style.cursor = 'default';
                inputField.style.backgroundColor = 'transparent';
                inputField.style.pointerEvents = 'none';
                if (pickerBtn) {
                    pickerBtn.disabled = true;
                    pickerBtn.style.cursor = 'default';
                    pickerBtn.style.pointerEvents = 'none';
                }
            }
            else {
                inputField.disabled = true;
                inputField.style.cursor = 'default';
                inputField.style.backgroundColor = 'transparent';
            }
        }
        else {
            // Ensure editable when not readonly (clears stale disabled from prior collection hits).
            textInput.disabled = false;
            textInput.readOnly = false;
            textInput.style.pointerEvents = 'auto';
            textInput.style.cursor = '';
            if (isComposite) {
                inputField.style.pointerEvents = 'auto';
                inputField.style.cursor = '';
                if (pickerBtn) {
                    pickerBtn.disabled = false;
                    pickerBtn.style.cursor = 'pointer';
                    pickerBtn.style.pointerEvents = 'auto';
                }
            }
            else {
                inputField.disabled = false;
            }
        }
        if (data.Name === 'SignatureField' || data.Name === 'InitialField') {
            isReadonly = this.pdfViewer.signatureFieldSettings.isReadOnly;
        }
        // I1: Button read-only → transparent fill only; caption/border/font stay configured.
        // Non-button types keep legacy full transparent + disabled styling when read-only.
        var isButton = data.Name === 'Button';
        var isButtonReadOnly = isButton && (data.IsReadonly || isReadonly);
        if (!isButton && (data.IsReadonly || (!this.pdfViewer.enableFormFields) || isReadonly)) {
            inputField.disabled = true;
            inputField.style.cursor = 'default';
            inputField.style.backgroundColor = 'transparent';
        }
        else if (!isButtonReadOnly) {
            var borderColor = data.BackColor;
            if (!isButton) {
                if (isComposite) {
                    inputField.style.backgroundColor = 'rgba(' + borderColor.R + ',' + borderColor.G + ',' + borderColor.B + ',' + 0.2 + ')';
                    textInput.style.backgroundColor = 'transparent';
                }
                else {
                    inputField.style.backgroundColor = 'rgba(' + borderColor.R + ',' + borderColor.G + ',' + borderColor.B + ',' + 0.2 + ')';
                }
            }
            else if (data.IsTransparent) {
                inputField.style.backgroundColor = 'transparent';
            }
            else if (borderColor) {
                var opacity = data.Opacity;
                if (opacity) {
                    inputField.style.backgroundColor = 'rgba(' + borderColor.R + ',' + borderColor.G + ',' + borderColor.B + ',' + opacity + ')';
                }
                else {
                    inputField.style.backgroundColor = 'rgb(' + borderColor.R + ',' + borderColor.G + ',' + borderColor.B + ')';
                }
            }
            var fontColor = data.FontColor;
            if (fontColor) {
                textInput.style.color = 'rgba(' + fontColor.R + ',' + fontColor.G + ',' + fontColor.B + ',' + 1 + ')';
            }
        }
        if (isButtonReadOnly) {
            inputField.style.backgroundColor = 'transparent';
            inputField.disabled = true;
            inputField.style.cursor = 'default';
            var fontColor = data.FontColor;
            if (fontColor) {
                inputField.style.color = 'rgba(' + fontColor.R + ',' + fontColor.G + ',' + fontColor.B + ',' + 1 + ')';
            }
        }
    };
    FormFields.prototype.applyTabIndex = function (data, inputField, pageIndex) {
        inputField.tabIndex = data.TabIndex;
        this.maxTabIndex = Math.max(this.maxTabIndex, inputField.tabIndex);
        if (this.minTabIndex === -1) {
            this.minTabIndex = inputField.tabIndex;
        }
        this.minTabIndex = Math.min(this.minTabIndex, inputField.tabIndex);
        this.maintainTabIndex[pageIndex.toString()] = this.maxTabIndex;
        this.maintanMinTabindex[pageIndex.toString()] = this.minTabIndex;
    };
    FormFields.prototype.checkIsRequiredField = function (data, inputField) {
        if (data.IsRequired) {
            inputField.required = true;
            inputField.style.border = '1px solid red';
        }
        else {
            var borderColor = data.BorderColor;
            inputField.style.border = data.BorderWidth.toString();
            inputField.style.borderColor = 'rgba(' + borderColor.R + ',' + borderColor.G + ',' + borderColor.B + ',' + 1 + ')';
        }
        if (inputField.type !== 'checkbox' && inputField.type !== 'radio') {
            var borderStyle = data.BorderStyle;
            this.addBorderStylePropety(borderStyle, inputField);
        }
        var isComposite = !!inputField.classList
            && inputField.classList.contains('e-pv-datetime-composite');
        if (isComposite && !data.IsRequired) {
            // Revert the style changes applied to inputField
            inputField.style.border = 'none';
            inputField.style.borderStyle = 'none';
            var textInput = inputField.querySelector('.e-pv-formfield-input');
            var pickerBtn = inputField.querySelector('.e-pv-datetime-picker-btn');
            textInput.style.border = "" + data.BorderWidth;
            textInput.style.borderWidth = 'revert';
            pickerBtn.style.borderWidth = 'revert';
            pickerBtn.style.border = "" + data.BorderWidth;
            textInput.style.borderColor = 'rgba(' + data.BorderColor.R + ',' + data.BorderColor.G + ',' + data.BorderColor + ',' + 1 + ')';
            pickerBtn.style.borderColor = 'rgba(' + data.BorderColor + ',' + data.BorderColor + ',' + data.BorderColor + ',' + 1 + ')';
            this.addBorderStylePropety(data.BorderStyle, textInput);
            this.addBorderStylePropety(data.BorderStyle, pickerBtn);
            textInput.style.borderRightStyle = 'none';
            pickerBtn.style.borderLeftStyle = 'none';
        }
    };
    FormFields.prototype.applyDefaultColor = function (inputField) {
        var isComposite = !!inputField.classList
            && inputField.classList.contains('e-pv-datetime-composite');
        var chromeTarget = isComposite ? inputField : inputField;
        var textInput = isComposite
            ? inputField.querySelector('.e-pv-formfield-input') || inputField
            : inputField;
        if ((!isComposite && inputField.type !== 'button') || isComposite) {
            if (chromeTarget.style.backgroundColor === 'rgba(255, 255, 255, 0.2)' || chromeTarget.style.backgroundColor === 'rgba(0, 0, 0, 0.2)' || chromeTarget.style.backgroundColor === 'rgba(218, 234, 247, 0.2)') {
                chromeTarget.style.backgroundColor = 'rgba(0, 20, 200, 0.2)';
            }
        }
        if (textInput.style.color === 'rgba(255, 255, 255, 0.2)') {
            textInput.style.color = 'black';
        }
    };
    FormFields.prototype.addAlignmentPropety = function (data, inputField) {
        var alignment = data.Alignment;
        switch (alignment) {
            case 0:
                inputField.style.textAlign = 'left';
                break;
            case 1:
                inputField.style.textAlign = 'center';
                break;
            case 2:
                inputField.style.textAlign = 'right';
                break;
            case 3:
                inputField.style.textAlign = 'justify';
                break;
        }
    };
    FormFields.prototype.addBorderStylePropety = function (borderStyle, inputField) {
        switch (borderStyle) {
            case 0:
                inputField.style.borderStyle = 'solid';
                break;
            case 1:
                inputField.style.borderStyle = 'dashed';
                break;
            case 2:
                inputField.style.borderStyle = 'outset';
                break;
            case 3:
                inputField.style.borderStyle = 'inset';
                break;
            case 4:
                inputField.style.borderStyle = 'outset';
                break;
            case 5:
                inputField.style.borderStyle = 'dotted';
                break;
            case 6:
                inputField.style.borderStyle = 'inset';
                break;
        }
    };
    FormFields.prototype.createRadioBoxField = function (data, pageIndex, type, printContainer) {
        var inputField = document.createElement('input');
        inputField.type = type;
        if (data.Selected) {
            inputField.checked = true;
        }
        else if (type === 'checkbox' && !printContainer) {
            inputField.style.webkitAppearance = 'none';
        }
        if (type === 'checkbox') {
            inputField.name = data.GroupName;
        }
        else {
            inputField.setAttribute('data-name', data.GroupName);
        }
        inputField.value = data.Value;
        return inputField;
    };
    FormFields.prototype.createDropDownField = function (data, pageIndex, index, printContainer) {
        var inputField = document.createElement('select');
        var childItems = (data.Name === 'DropDown') ? data['ComboBoxList'] : data['TextList'];
        if (data.Selected && !printContainer) {
            var previousField = document.getElementById('editableDropdown' + pageIndex + '_' + index);
            if (previousField) {
                previousField.remove();
            }
            var inputFields = document.createElement('input');
            inputFields.id = 'editableDropdown' + pageIndex + '_' + index;
            inputFields.setAttribute('list', this.pdfViewer.element.id + 'input_' + pageIndex + '_' + index);
            var bounds = data['LineBounds'];
            var font = data['Font'];
            inputFields.style.position = 'absolute';
            inputFields.style.border = '0px';
            this.applyPosition(inputFields, bounds, font, pageIndex, data['Rotation']);
            inputFields.style.backgroundColor = 'rgba(0, 20, 200, 0.2)';
            inputFields.className = 'e-pdfviewer-formFields';
            if (data.selectedIndex === -1) {
                inputFields.value = data.SelectedValue;
            }
            if (printContainer) {
                printContainer.appendChild(inputFields);
            }
            else {
                var textLayer = document.getElementById(this.pdfViewer.element.id + '_textLayer_' + pageIndex);
                textLayer.appendChild(inputFields);
            }
            inputFields.addEventListener('focus', this.focusFormFields.bind(this));
            inputFields.addEventListener('blur', this.blurFormFields.bind(this));
            inputFields.addEventListener('click', this.updateFormFields.bind(this));
            inputFields.addEventListener('change', this.changeFormFields.bind(this));
            inputFields.addEventListener('keydown', this.updateFormFieldsValue.bind(this));
            inputField = document.createElement('DATALIST');
        }
        for (var j = 0; j < childItems.length; j++) {
            var option = document.createElement('option');
            option.className = 'e-dropdownSelect';
            // Normalize inner values so the rendered option never shows "undefined".
            var itemName = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(childItems[parseInt(j.toString(), 10)].itemName) ?
                childItems[parseInt(j.toString(), 10)].itemName :
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(childItems[parseInt(j.toString(), 10)].ItemName) ?
                    childItems[parseInt(j.toString(), 10)].ItemName : '';
            var itemValue = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(childItems[parseInt(j.toString(), 10)].itemValue) ?
                childItems[parseInt(j.toString(), 10)].itemValue :
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(childItems[parseInt(j.toString(), 10)].ItemValue) ?
                    childItems[parseInt(j.toString(), 10)].ItemValue : '';
            if (data.SelectedValue === itemName || data.selectedIndex === j) {
                option.selected = true;
            }
            else {
                option.selected = false;
            }
            option.value = itemValue;
            option.innerHTML = itemName;
            inputField.appendChild(option);
        }
        inputField.name = data.Text ? data.Text : data.FieldName;
        return inputField;
    };
    FormFields.prototype.createListBoxField = function (data, pageIndex) {
        var inputField = document.createElement('select');
        var childItems = data['TextList'];
        if (data.MultiSelect) {
            inputField.multiple = true;
        }
        else {
            inputField.multiple = false;
            inputField.size = childItems.length;
        }
        for (var j = 0; j < childItems.length; j++) {
            var option = document.createElement('option');
            option.className = 'e-pdfviewer-ListBox';
            for (var k = 0; k < data.SelectedList.length; k++) {
                if (data.SelectedList[parseInt(k.toString(), 10)] === j) {
                    option.selected = true;
                }
            }
            var item = childItems[parseInt(j.toString(), 10)];
            option.innerHTML = typeof item === 'string' ? item : (item.itemName || item.ItemName || '');
            inputField.appendChild(option);
        }
        inputField.name = data.Text;
        return inputField;
    };
    FormFields.prototype.createSignatureField = function (data, pageIndex, index, printContainer, count) {
        var inputField = document.createElement('input');
        inputField.type = 'text';
        inputField.name = data.FieldName;
        var zoomvalue = this.pdfViewerBase.getZoomFactor();
        var previousField = document.getElementById('signIcon_' + pageIndex + '_' + index);
        if (previousField && !printContainer) {
            previousField.remove();
        }
        this.pdfViewerBase.isInitialField = data.IsInitialField;
        var signIndicator = this.pdfViewerBase.isInitialField ? 'Initial' : 'Sign';
        //check whether the width for sign indicator has default value or not and then set the default width value for initial field.
        var signatureFieldIndicatorWidth = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings ?
            (this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.width === 19 ?
                (this.pdfViewerBase.isInitialField ? 27 : 19) :
                this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.width) : 19;
        var span = document.createElement('span');
        var textLayer = document.getElementById(this.pdfViewer.element.id + '_textLayer_' + pageIndex);
        var bounds = data['LineBounds'];
        var left = this.ConvertPointToPixel(bounds.X);
        var top = this.ConvertPointToPixel(bounds.Y);
        var indicatorWidth = this.ConvertPointToPixel(bounds.Width);
        var indicatorHeight = this.ConvertPointToPixel(bounds.Height);
        var height = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings ?
            (this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.height > indicatorHeight * zoomvalue / 2 ?
                indicatorHeight * zoomvalue / 2 : this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.height) :
            indicatorHeight * zoomvalue / 2;
        var width = signatureFieldIndicatorWidth > indicatorWidth * zoomvalue / 2 ? indicatorWidth * zoomvalue / 2 :
            signatureFieldIndicatorWidth;
        var size = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings ?
            (this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.fontSize > height / 2 ? 10 :
                this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.fontSize) : 10;
        var fontSize = size > width ? width / 2 : (size > height ? height / 2 : size);
        span.style.position = 'absolute';
        span.id = 'signIcon_' + pageIndex + '_' + index;
        var rotation = this.getAngle(pageIndex);
        var annotBounds = { left: left, top: top, width: width, height: height };
        var fieldBounds = this.getBounds(annotBounds, pageIndex);
        span.style.transform = 'rotate(' + rotation + 'deg)';
        span.style.left = fieldBounds.left * zoomvalue + 'px';
        span.style.top = fieldBounds.top * zoomvalue + 'px';
        if (_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.Browser.isDevice && !this.pdfViewer.enableDesktopMode) {
            span.style.height = 5 + 'px';
            span.style.width = 10 + 'px';
            span.style.fontSize = '3px';
        }
        else {
            span.style.height = height + 'px';
            span.style.width = width + 'px';
            span.style.fontSize = fontSize + 'px';
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isBlazor)()) {
                span.style.fontSize = (fontSize - 1) + 'px';
            }
        }
        if (!((height + this.indicatorPaddingValue) > indicatorHeight * zoomvalue) &&
            !((width + this.indicatorPaddingValue) > indicatorWidth * zoomvalue)) {
            span.style.padding = '2px';
        }
        span.style.textAlign = 'center';
        span.style.boxSizing = 'content-box';
        span.innerHTML = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings ?
            (this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.text ?
                this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.text : signIndicator) : signIndicator;
        span.style.color = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings ? (this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.color ? this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.color : 'black') : 'black';
        span.style.backgroundColor = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings ? (this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.backgroundColor ? this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.backgroundColor : 'orange') : 'orange';
        span.style.opacity = this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings ?
            (this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.opacity ?
                this.pdfViewer.signatureFieldSettings.signatureIndicatorSettings.opacity.toString() : '1') : '1';
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(textLayer)) {
            textLayer.appendChild(span);
        }
        this.addSignaturePath(data, count);
        return inputField;
    };
    FormFields.prototype.addSignaturePath = function (signData, count) {
        this.isSignatureField = false;
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
        if (data) {
            var formFieldsData = JSON.parse(data);
            if (typeof formFieldsData === 'string') {
                formFieldsData = JSON.parse(formFieldsData);
            }
            for (var m = 0; m < formFieldsData.length; m++) {
                var currentData = formFieldsData[parseInt(m.toString(), 10)];
                if (currentData.ActualFieldName === null && count && (currentData.Name === 'ink' || currentData.Name === 'SignatureField' || currentData.Name === 'SignatureImage' || currentData.Name === 'SignatureText') && (this.pdfViewer.formDesigner ? ((currentData.FieldName.split('_')[0]) === (signData.ActualFieldName) || (currentData.FieldName.split('_')[0]) === (signData.FieldName)) : ((currentData.FieldName.split('_')[0] === (signData.FieldName)) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(signData.ActualFieldName)) && currentData.Value && currentData.Value !== '')) {
                    if (signData.PageIndex === currentData.PageIndex) {
                        signData.Value = currentData.Value;
                        signData.FontFamily = currentData.FontFamily;
                        signData.FontSize = currentData.FontSize;
                        this.isSignatureField = true;
                        signData.Bounds = currentData.LineBounds;
                    }
                }
                if (currentData.ActualFieldName === null && count && (currentData.Name === 'ink' || currentData.Name === 'SignatureField' || currentData.Name === 'SignatureImage' || currentData.Name === 'SignatureText') && this.pdfViewer.formDesigner ? currentData.FieldName === signData.ActualFieldName + '_' + count || currentData.FieldName === signData.FieldName + '_' + count : ((currentData.FieldName === signData.FieldName + '_' + count || currentData.FieldName === signData.ActualFieldName + '_' + count) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(signData.ActualFieldName)) && currentData.Value && currentData.Value !== '') {
                    signData.Value = currentData.Value;
                    signData.FontFamily = currentData.FontFamily;
                    signData.FontSize = currentData.FontSize;
                    this.isSignatureField = true;
                    if (!signData.Bounds) {
                        signData.Bounds = currentData.LineBounds;
                    }
                    break;
                }
            }
        }
        return this.isSignatureField;
    };
    FormFields.prototype.getBounds = function (bound, pageIndex, rotation, isFieldRotated, data) {
        var pageDetails = this.pdfViewerBase.pageSize[parseInt(pageIndex.toString(), 10)];
        var pageRotation = rotation;
        if (pageDetails) {
            pageRotation = pageDetails.rotation;
        }
        if (!pageDetails && data && data.pageSizes && data.pageSizes[parseInt(pageIndex.toString(), 10)]) {
            var size = data.pageSizes[parseInt(pageIndex.toString(), 10)];
            pageDetails = {
                width: size.width,
                height: size.height,
                rotation: data.pageRotation[parseInt(pageIndex.toString(), 10)],
                top: this.pdfViewerBase.pageGap
            };
            pageRotation = data.pageRotation[parseInt(pageIndex.toString(), 10)];
        }
        var bounds;
        if (pageRotation > 0) {
            bounds = this.getBoundsPosition(pageRotation, bound, pageDetails, isFieldRotated);
        }
        else {
            bounds = this.getBoundsPosition(pageRotation, bound, pageDetails, isFieldRotated);
        }
        return bounds;
    };
    FormFields.prototype.getBoundsPosition = function (rotation, bound, pageDetails, isFieldRotated) {
        var bounds;
        if (!isFieldRotated) {
            switch (rotation) {
                case 90:
                    bounds = { left: pageDetails.width - bound.top - bound.height, top: bound.left, width: bound.height, height: bound.width };
                    break;
                case 180:
                    bounds = { left: pageDetails.width - bound.left - bound.width, top: pageDetails.height - bound.top - bound.height,
                        width: bound.width, height: bound.height };
                    break;
                case 270:
                    bounds = { left: bound.top, top: pageDetails.height - bound.left - bound.width, width: bound.height, height: bound.width };
                    break;
                case 0:
                    bounds = bound;
                    break;
                case 1:
                    bounds = { left: pageDetails.width - bound.top - bound.height, top: bound.left, width: bound.height, height: bound.width };
                    break;
                case 2:
                    bounds = { left: pageDetails.width - bound.left - bound.width, top: pageDetails.height - bound.top - bound.height,
                        width: bound.width, height: bound.height };
                    break;
                case 3:
                    bounds = { left: bound.top, top: pageDetails.height - bound.left - bound.width, width: bound.height, height: bound.width };
                    break;
            }
            if (!bounds) {
                bounds = bound;
            }
        }
        else {
            switch (rotation) {
                case 0:
                    bounds = bound;
                    break;
                case 1:
                    bounds = { left: pageDetails.width - bound.top - bound.height - (bound.width / 2 - bound.height / 2),
                        top: bound.left + (bound.width / 2 - bound.height / 2), width: bound.width, height: bound.height };
                    break;
                case 2:
                    bounds = { left: pageDetails.width - bound.left - bound.width, top: pageDetails.height - bound.top - bound.height,
                        width: bound.width, height: bound.height };
                    break;
                case 3:
                    bounds = { left: bound.top - (bound.width / 2 - bound.height / 2), top: (pageDetails.height - bound.left -
                            bound.width + (bound.width / 2 - bound.height / 2)), width: bound.width, height: bound.height };
                    break;
            }
            if (!bounds) {
                bounds = bound;
            }
        }
        return bounds;
    };
    FormFields.prototype.applyPosition = function (inputField, bounds, font, pageIndex, rotation, isFieldRotated) {
        if (bounds) {
            var left = this.ConvertPointToPixel(bounds.X);
            var top_3 = this.ConvertPointToPixel(bounds.Y);
            var width = this.ConvertPointToPixel(bounds.Width);
            var height = this.ConvertPointToPixel(bounds.Height);
            var fontHeight = 0;
            var fieldBounds = { left: left, top: top_3, width: width, height: height };
            var annotBounds = this.getBounds(fieldBounds, pageIndex, rotation, isFieldRotated);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(font) && font.Height) {
                inputField.style.fontFamily = font.Name;
                if (font.Italic) {
                    inputField.style.fontStyle = 'italic';
                }
                if (font.Bold) {
                    inputField.style.fontWeight = 'Bold';
                }
                // Underline/strikeout from FontStyle dict (parsed on load) for text and button fields.
                if (font.Underline && font.Strikeout) {
                    inputField.style.textDecoration = 'underline line-through';
                }
                else if (font.Underline) {
                    inputField.style.textDecoration = 'underline';
                }
                else if (font.Strikeout) {
                    inputField.style.textDecoration = 'line-through';
                }
                fontHeight = this.ConvertPointToPixel(font.Size);
            }
            this.pdfViewerBase.setStyleToTextDiv(inputField, annotBounds.left, annotBounds.top, fontHeight, annotBounds.width, annotBounds.height, false);
            var isDateTimeComposite = !!(inputField.classList &&
                inputField.classList.contains('e-pv-datetime-composite'));
            if (isDateTimeComposite) {
                // Font metrics are applied to the wrapper above. Copy them onto the
                // inner text input so fill-mode DateTime text matches the field font.
                var textAppearance = inputField.querySelector('.e-pv-formfield-input');
                if (textAppearance) {
                    if (inputField.style.fontFamily) {
                        textAppearance.style.fontFamily = inputField.style.fontFamily;
                    }
                    if (inputField.style.fontStyle) {
                        textAppearance.style.fontStyle = inputField.style.fontStyle;
                    }
                    if (inputField.style.fontWeight) {
                        textAppearance.style.fontWeight = inputField.style.fontWeight;
                    }
                    if (inputField.style.fontSize) {
                        textAppearance.style.fontSize = inputField.style.fontSize;
                    }
                }
                var zoomValue = this.pdfViewerBase.getZoomFactor();
                var fieldHeightPx = annotBounds.height * zoomValue;
                this.pdfViewerBase.scaleDateTimePickerIcon(inputField, fieldHeightPx);
            }
        }
    };
    FormFields.prototype.renderExistingAnnnot = function (data, index, printContainer, isFieldRotated) {
        if (!printContainer) {
            var bounds = void 0;
            if (data.Bounds && data.Name !== 'ink') {
                bounds = data.Bounds;
            }
            else {
                bounds = data.LineBounds;
            }
            var currentLeft = void 0;
            var currentTop = void 0;
            var currentWidth = void 0;
            var currentHeight = void 0;
            if (bounds.x || bounds.y || bounds.width
                || bounds.height) {
                currentLeft = bounds.x;
                currentTop = bounds.y;
                currentWidth = bounds.width;
                currentHeight = bounds.height;
            }
            else {
                currentLeft = this.ConvertPointToPixel(bounds.X);
                currentTop = this.ConvertPointToPixel(bounds.Y);
                currentWidth = this.ConvertPointToPixel(bounds.Width);
                currentHeight = this.ConvertPointToPixel(bounds.Height);
            }
            var bound = void 0;
            var newBounds = void 0;
            var currentPage = data['PageIndex'];
            if (this.pdfViewerBase.clientSideRendering && (data.Rotation === 1 || data.Rotation === 3)
                && (this.pdfViewerBase.isSignatureImageData(data.Value))) {
                bound = { left: currentLeft, top: currentTop, width: currentHeight, height: currentWidth };
                newBounds = this.updateSignatureImageBounds(bound, currentPage);
            }
            else {
                bound = { left: currentLeft, top: currentTop, width: currentWidth, height: currentHeight };
                newBounds = this.updateSignatureBounds(bound, currentPage, isFieldRotated);
            }
            var annot_1;
            var fontFamily = data.FontFamily ? data.FontFamily : data.fontFamily;
            if ((this.pdfViewerBase.isSignatureImageData(data.Value))) {
                annot_1 = {
                    id: this.pdfViewer.element.id + 'input_' + currentPage + '_' + index, bounds: newBounds, pageIndex: currentPage, data: data.Value, modifiedDate: '',
                    shapeAnnotationType: 'SignatureImage', opacity: 1, rotateAngle: isFieldRotated || (this.pdfViewerBase.clientSideRendering && (data.Rotation === 1 || data.Rotation === 2 || data.Rotation === 3)) ? this.getAngle(currentPage) : 0, annotName: 'SignatureField', comments: [], review: { state: '', stateModel: '', modifiedDate: '', author: '' }
                };
            }
            else if (this.pdfViewerBase.isSignaturePathData(data.Value)) {
                var bound_1 = newBounds;
                var tempBounds = { left: newBounds.x, top: newBounds.y, width: newBounds.width,
                    height: newBounds.height };
                bound_1 = this.updateSignatureBounds(tempBounds, currentPage, false);
                annot_1 = {
                    id: this.pdfViewer.element.id + 'input_' + currentPage + '_' + index, bounds: bound_1, pageIndex: currentPage, data: data.Value, modifiedDate: '',
                    shapeAnnotationType: 'Path', opacity: 1, rotateAngle: 0, annotName: 'SignatureField', comments: [], review: { state: '', stateModel: '', modifiedDate: '', author: '' }
                };
            }
            else {
                annot_1 = {
                    id: this.pdfViewer.element.id + 'input_' + currentPage + '_' + index, bounds: newBounds, pageIndex: currentPage, data: data.Value, modifiedDate: '',
                    shapeAnnotationType: 'SignatureText', opacity: 1, rotateAngle: isFieldRotated ? this.getAngle(currentPage) : 0, annotName: 'SignatureField', comments: [], review: { state: '', stateModel: '', modifiedDate: '', author: '' }, fontFamily: data.FontFamily, fontSize: data.FontSize
                };
                annot_1.fontFamily = fontFamily === 'TimesRoman' ? 'Times New Roman' : fontFamily;
                annot_1.fontSize = data.FontSize ? data.FontSize : data.fontSize;
            }
            if ((data.Name === 'SignatureField' || data.Name === 'InitialField') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(data.id)) {
                var elementId = data.id;
                var signatureFieldElement = document.getElementById(elementId + '_content_html_element');
                var signatureField = this.pdfViewer.nameTable["" + elementId];
                if (signatureField) {
                    annot_1.id = signatureField.id + '_content';
                    var obj_1 = this.pdfViewer.add(annot_1);
                    signatureField.wrapper.children.push(obj_1.wrapper);
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(signatureFieldElement) && this.isSignatureField) {
                    var inputField = signatureFieldElement.children[0].children[0];
                    inputField.style.pointerEvents = 'none';
                    inputField.className = 'e-pdfviewer-signatureformfields-signature';
                    inputField.parentElement.style.pointerEvents = 'none';
                }
                else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(signatureFieldElement) && data.Value) {
                    var inputField = signatureFieldElement.children[0].children[0];
                    inputField.style.pointerEvents = 'none';
                    inputField.className = 'e-pdfviewer-signatureformfields-signature';
                    inputField.parentElement.style.pointerEvents = 'none';
                }
            }
            else {
                var target = document.getElementById(annot_1.id);
                if (target && target.classList.contains('e-pdfviewer-signatureformfields-signature')) {
                    this.pdfViewer.annotation.deleteAnnotationById(annot_1.id);
                }
                this.pdfViewer.add(annot_1);
                if (target) {
                    if (this.pdfViewerBase.signatureModule) {
                        this.pdfViewerBase.signatureModule.updateDataInSession(target, annot_1.data, annot_1.bounds);
                    }
                    this.pdfViewer.fireSignatureAdd(annot_1.pageIndex, annot_1.id, annot_1.shapeAnnotationType, annot_1.bounds, annot_1.opacity, annot_1.strokeColor, annot_1.thickness, annot_1.data);
                }
            }
            data.Bounds = annot_1.bounds;
            if (this.pdfViewer.formDesignerModule) {
                var zoomvalue = this.pdfViewerBase.getZoomFactor();
                annot_1.bounds = { x: currentLeft * zoomvalue, y: currentTop * zoomvalue, width: currentWidth * zoomvalue,
                    height: currentHeight * zoomvalue };
                if (this.pdfViewerBase.signatureModule) {
                    this.pdfViewerBase.signatureModule.updateSignatureDataInSession(annot_1, annot_1.id);
                }
            }
            var canvass = this.pdfViewerBase.getAnnotationCanvas('_annotationCanvas_', currentPage);
            var obj = this.pdfViewer.formFieldCollection.filter(function (field) { return annot_1.id.split('_')[0] === field.id; });
            if (obj.length > 0 && obj[0].visibility !== 'hidden' || !this.pdfViewer.formDesignerModule) {
                this.pdfViewer.renderDrawing(canvass, currentPage);
            }
        }
    };
    FormFields.prototype.updateSignatureImageBounds = function (bound, pageIndex) {
        var pageDetails = this.pdfViewerBase.pageSize[parseInt(pageIndex.toString(), 10)];
        if (pageDetails) {
            if (pageDetails.rotation === 1) {
                return { x: pageDetails.width - bound.top - bound.height - (bound.width / 2 - bound.height / 2),
                    y: bound.left - bound.width + (bound.width / 2 + bound.height / 2), width: bound.height, height: bound.width };
            }
            else if (pageDetails.rotation === 3) {
                return { x: bound.top + bound.width - (bound.width / 2 + bound.height / 2),
                    y: (pageDetails.height - bound.left - bound.width + (bound.width / 2 - bound.height / 2)),
                    width: bound.height, height: bound.width };
            }
            else {
                return { x: bound.left, y: bound.top, width: bound.width, height: bound.height };
            }
        }
        return { x: bound.left, y: bound.top, width: bound.width, height: bound.height };
    };
    /**
     * @param {PdfBoundsModel} bound - It describes about the bound
     * @param {number} pageIndex - It describes about the page index
     * @param {boolean} isFieldRotated - It describes about the isFieldRotated
     * @private
     * @returns {{ x: number, y: number, width: number, height: number }} - { x: number, y: number, width: number, height: number }
     */
    FormFields.prototype.updateSignatureBounds = function (bound, pageIndex, isFieldRotated) {
        var pageDetails = this.pdfViewerBase.pageSize[parseInt(pageIndex.toString(), 10)];
        if (pageDetails) {
            if (!isFieldRotated) {
                if (pageDetails.rotation === 1) {
                    return { x: pageDetails.width - bound.top - bound.height, y: bound.left, width: bound.height, height: bound.width };
                }
                else if (pageDetails.rotation === 2) {
                    return { x: pageDetails.width - bound.left - bound.width, y: pageDetails.height - bound.top - bound.height,
                        width: bound.width, height: bound.height };
                }
                else if (pageDetails.rotation === 3) {
                    return { x: bound.top, y: (pageDetails.height - bound.left - bound.width), width: bound.height, height: bound.width };
                }
                else {
                    return { x: bound.left, y: bound.top, width: bound.width, height: bound.height };
                }
            }
            else {
                if (pageDetails.rotation === 1) {
                    return { x: pageDetails.width - bound.top - bound.height - (bound.width / 2 - bound.height / 2),
                        y: bound.left + (bound.width / 2 - bound.height / 2), width: bound.width, height: bound.height };
                }
                else if (pageDetails.rotation === 2) {
                    return { x: pageDetails.width - bound.left - bound.width, y: pageDetails.height - bound.top - bound.height,
                        width: bound.width, height: bound.height };
                }
                else if (pageDetails.rotation === 3) {
                    return { x: bound.top - (bound.width / 2 - bound.height / 2), y: (pageDetails.height - bound.left - bound.width +
                            (bound.width / 2 - bound.height / 2)), width: bound.width, height: bound.height };
                }
                else {
                    return { x: bound.left, y: bound.top, width: bound.width, height: bound.height };
                }
            }
        }
        else {
            return { x: bound.left, y: bound.top, width: bound.width, height: bound.height };
        }
    };
    FormFields.prototype.resetFormFields = function () {
        var formFieldData = this.pdfViewer.formFieldCollections;
        for (var i = 0; i < formFieldData.length; i++) {
            var currentData = formFieldData[parseInt(i.toString(), 10)];
            this.currentTarget = document.getElementById(currentData.id);
            if (currentData.type === 'Textbox') {
                this.currentTarget.value = currentData.value;
            }
            else if (currentData.type === 'RadioButton') {
                this.currentTarget.checked = currentData.value;
                if (currentData.value) {
                    this.pdfViewerBase.signatureModule.updateDataInSession(this.currentTarget);
                }
            }
            else if (currentData.type === 'DropDown') {
                this.currentTarget.value = currentData.value;
            }
            else if (currentData.type === 'CheckBox') {
                this.currentTarget.checked = currentData.value;
            }
            else if (currentData.type === 'SignatureField') {
                var annotation = this.pdfViewer.nameTable[currentData.id];
                if (annotation) {
                    if (this.currentTarget && this.currentTarget.className === 'e-pdfviewer-signatureformfields-signature') {
                        this.currentTarget.className = 'e-pdfviewer-signatureformfields';
                        this.currentTarget.style.pointerEvents = '';
                        this.pdfViewerBase.signatureModule.updateDataInSession(this.currentTarget, '');
                    }
                    this.pdfViewer.remove(annotation);
                    this.pdfViewer.renderDrawing();
                }
            }
            if (currentData.type !== 'RadioButton' && currentData.type !== 'SignatureField') {
                this.pdfViewerBase.signatureModule.updateDataInSession(this.currentTarget);
            }
        }
    };
    /**
     * @private
     * @returns {void}
     */
    FormFields.prototype.clearFormFieldStorage = function () {
        var sessionSize = this.pdfViewerBase.sessionStorageManager.getWindowSessionStorageSize();
        var maxSessionSize = 4500;
        if (this.pdfViewerBase.isDeviceiOS || this.pdfViewerBase.isMacSafari) {
            maxSessionSize = 2000;
        }
        if (this.pdfViewerBase.isStorageExceed) {
            var storageLength = this.pdfViewerBase.sessionStorageManager.getSessionLength();
            var formFieldsList = [];
            for (var i = 0; i < storageLength; i++) {
                if (this.pdfViewerBase.sessionStorageManager.getKey(i) && this.pdfViewerBase.sessionStorageManager.getKey(i).split('_')[3]) {
                    if (this.pdfViewerBase.sessionStorageManager.getKey(i).split('_')[3] === 'formfields') {
                        this.pdfViewerBase.formFieldStorage[this.pdfViewerBase.sessionStorageManager.getKey(i)] =
                            this.pdfViewerBase.sessionStorageManager.getItem(this.pdfViewerBase.sessionStorageManager.getKey(i));
                        formFieldsList.push(this.pdfViewerBase.sessionStorageManager.getKey(i));
                    }
                    else if (this.pdfViewerBase.sessionStorageManager.getKey(i).split('_')[3] === 'formDesigner') {
                        this.pdfViewerBase.formFieldStorage[this.pdfViewerBase.sessionStorageManager.getKey(i)] =
                            this.pdfViewerBase.sessionStorageManager.getItem(this.pdfViewerBase.sessionStorageManager.getKey(i));
                        formFieldsList.push(this.pdfViewerBase.sessionStorageManager.getKey(i));
                    }
                }
            }
            if (formFieldsList) {
                for (var i = 0; i < formFieldsList.length; i++) {
                    this.pdfViewerBase.sessionStorageManager.removeItem(formFieldsList[parseInt(i.toString(), 10)]);
                }
            }
        }
    };
    /**
     * @param {any} formField - It describes about the form field
     * @deprecated - This API is obsolete. Use `clearFormField` instead.
     * @returns {void}
     */
    FormFields.prototype.clearFormFields = function (formField) {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(data)) {
            data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        }
        if (data) {
            var formFieldsData = void 0;
            if (formField) {
                formFieldsData = [formField];
            }
            else {
                formFieldsData = JSON.parse(data);
            }
            var isFirstRadio = true;
            for (var m = 0; m < formFieldsData.length; m++) {
                var currentData = formFieldsData[parseInt(m.toString(), 10)];
                if (formField) {
                    currentData.uniqueID = formField.id;
                    currentData.Name = formField.type;
                }
                this.currentTarget = document.getElementById(currentData.uniqueID);
                if (currentData.Name === 'Textbox' || currentData.Name === 'PasswordField') {
                    this.currentTarget.value = '';
                }
                else if (currentData.Name === 'RadioButton') {
                    if (isFirstRadio) {
                        this.currentTarget.checked = true;
                        this.pdfViewerBase.signatureModule.updateDataInSession(this.currentTarget);
                        isFirstRadio = false;
                    }
                }
                else if (currentData.Name === 'DropDown' || currentData.Name === 'DropdownList' || currentData.Name === 'ListBox') {
                    this.currentTarget.options.length = 0;
                    var selectedItem = this.pdfViewer.nameTable[this.currentTarget.id.split('_')[0]];
                    selectedItem.options = [];
                }
                else if (currentData.Name === 'CheckBox') {
                    this.currentTarget.checked = false;
                }
                else if (currentData.Name === 'SignatureField' || currentData.Name === 'InitialField') {
                    var annotation = this.pdfViewer.nameTable[currentData.uniqueID];
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(annotation) && annotation.propName !== 'annotations') {
                        annotation = this.pdfViewer.nameTable[currentData.uniqueID + '_content'];
                    }
                    if (annotation) {
                        if (this.currentTarget && this.currentTarget.className === 'e-pdfviewer-signatureformfields-signature') {
                            this.currentTarget.className = 'e-pdfviewer-signatureformfields';
                            this.currentTarget.style.pointerEvents = '';
                            this.currentTarget.parentElement.style.pointerEvents = '';
                            this.pdfViewerBase.signatureModule.updateDataInSession(this.currentTarget, '');
                            if (formField) {
                                formField.value = '';
                                formField.signatureType = [formField.signatureType];
                                formField.signatureType[0] = '';
                            }
                        }
                        this.pdfViewer.annotation.deleteAnnotationById(annotation.id);
                        this.currentTarget = null;
                    }
                }
                if (currentData.Name !== 'SignatureField' && currentData.Name !== 'ink' && currentData.Name !== 'RadioButton') {
                    this.pdfViewerBase.signatureModule.updateDataInSession(this.currentTarget);
                }
            }
        }
    };
    /**
     * @param {FormFieldModel} formField - It describes about the form field
     *
     * @returns {void}
     */
    FormFields.prototype.clearFormField = function (formField) {
        var data = this.pdfViewerBase.getItemFromSessionStorage('_formfields');
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(data)) {
            data = this.pdfViewerBase.getItemFromSessionStorage('_formDesigner');
        }
        if (data) {
            var formFieldsData = void 0;
            if (formField) {
                formFieldsData = [formField];
            }
            else {
                formFieldsData = JSON.parse(data);
            }
            var isFirstRadio = true;
            for (var m = 0; m < formFieldsData.length; m++) {
                var currentData = formFieldsData[parseInt(m.toString(), 10)];
                if (formField) {
                    currentData.uniqueID = formField.id;
                    currentData.Name = formField.type;
                }
                this.currentTarget = document.getElementById(currentData.uniqueID);
                if (currentData.Name === 'Textbox' || currentData.Name === 'PasswordField') {
                    this.currentTarget.value = '';
                }
                else if (currentData.Name === 'RadioButton') {
                    if (isFirstRadio) {
                        this.currentTarget.checked = true;
                        this.pdfViewerBase.signatureModule.updateDataInSession(this.currentTarget);
                        isFirstRadio = false;
                    }
                }
                else if (currentData.Name === 'DropDown' || currentData.Name === 'DropdownList' || currentData.Name === 'ListBox') {
                    this.currentTarget.options.length = 0;
                    var selectedItem = this.pdfViewer.nameTable[this.currentTarget.id.split('_')[0]];
                    selectedItem.options = [];
                }
                else if (currentData.Name === 'CheckBox') {
                    this.currentTarget.checked = false;
                }
                else if (currentData.Name === 'SignatureField' || currentData.Name === 'InitialField') {
                    var annotation = this.pdfViewer.nameTable[currentData.uniqueID];
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(annotation) && annotation.propName !== 'annotations') {
                        annotation = this.pdfViewer.nameTable[currentData.uniqueID + '_content'];
                    }
                    if (annotation) {
                        if (this.currentTarget && this.currentTarget.className === 'e-pdfviewer-signatureformfields-signature') {
                            this.currentTarget.className = 'e-pdfviewer-signatureformfields';
                            this.currentTarget.style.pointerEvents = '';
                            this.currentTarget.parentElement.style.pointerEvents = '';
                            this.pdfViewerBase.signatureModule.updateDataInSession(this.currentTarget, '');
                            if (formField) {
                                formField.value = '';
                                formField.signatureType = [formField.signatureType];
                                formField.signatureType[0] = '';
                            }
                        }
                        this.pdfViewer.annotation.deleteAnnotationById(annotation.id);
                        this.currentTarget = null;
                    }
                }
                if (currentData.Name !== 'SignatureField' && currentData.Name !== 'ink' && currentData.Name !== 'RadioButton') {
                    this.pdfViewerBase.signatureModule.updateDataInSession(this.currentTarget);
                }
            }
        }
    };
    /**
     * @param {number} number - It describes about the number
     * @private
     * @returns {number} - number
     */
    FormFields.prototype.ConvertPointToPixel = function (number) {
        return (number * (96 / 72));
    };
    /**
     * Normalizes bounds object to the format expected by addFormField/updateFormField.
     * Handles both lowercase (x, y, width, height) and uppercase (X, Y, Width, Height) property names.
     *
     * @private
     * @param {IFormFieldBound} bounds - The bounds object to normalize (can be any format)
     * @returns {IFormFieldBound} - Normalized bounds object with uppercase properties, or null if invalid
     */
    FormFields.prototype.normalizeBounds = function (bounds) {
        if (!bounds) {
            return null;
        }
        // Handle both lowercase and uppercase property names
        var x = bounds.x ? bounds.x : bounds.X ? bounds.X : 0;
        var y = bounds.y ? bounds.y : bounds.Y ? bounds.Y : 0;
        var width = bounds.width ? bounds.width : bounds.Width ? bounds.Width : 100;
        var height = bounds.height ? bounds.height : bounds.Height ? bounds.Height : 20;
        // Validate that we have reasonable values
        if (isNaN(x) || isNaN(y) || isNaN(width) || isNaN(height)) {
            console.warn('[FormDesigner] Invalid bounds values:', bounds);
            return null;
        }
        return {
            X: x,
            Y: y,
            Width: width,
            Height: height
        };
    };
    /**
     * Imports remote form field changes and applies them to the PDF viewer.
     * Handles add, update, and delete operations for form fields received from collaboration server.
     *
     * @param {string} formFieldsData - The user should provide a JSON string containing created, updated, and deleted form field changes.
     * @private
     * @returns {void} - Imports and applies the form field changes.
     */
    FormFields.prototype.importFormField = function (formFieldsData) {
        if (this.pdfViewer.annotation && formFieldsData) {
            this.pdfViewer.annotation.redoCollection = [];
            this.pdfViewer.annotation.actionCollection = [];
            this.pdfViewer.annotation.updateToolbar();
        }
        if (this.pdfViewer.formDesigner) {
            var data = JSON.parse(formFieldsData.changes);
            if (!data || !data.created) {
                console.warn('[FormDesigner] importRemoteFormFields: No data or changes object');
                return;
            }
            try {
                var changes = data;
                this.pdfViewer.formFieldsModule.isCollaborativeImport = true;
                // Handle created form fields
                if (changes.created && Array.isArray(changes.created)) {
                    for (var _i = 0, _a = changes.created; _i < _a.length; _i++) {
                        var formField = _a[_i];
                        this.pdfViewer.formDesigner.addRemoteFormField(formField);
                    }
                }
                // Handle updated form fields
                if (changes.updated && Array.isArray(changes.updated)) {
                    for (var _b = 0, _c = changes.updated; _b < _c.length; _b++) {
                        var update = _c[_b];
                        this.pdfViewer.formDesigner.updateRemoteFormField(update);
                    }
                }
                // Handle deleted form fields
                if (changes.deleted && Array.isArray(changes.deleted)) {
                    for (var _d = 0, _e = changes.deleted; _d < _e.length; _d++) {
                        var formField = _e[_d];
                        this.pdfViewer.formDesigner.deleteRemoteFormField(formField);
                    }
                }
            }
            catch (error) {
                console.error('[FormDesigner] Error applying remote form fields:', error);
            }
            finally {
                this.pdfViewer.formFieldsModule.isCollaborativeImport = false;
            }
        }
        else {
            this.pdfViewer.formFieldsModule.isCollaborativeImport = true;
            this.importFormFieldsAsJson(formFieldsData.jsonData);
            this.pdfViewer.formFieldsModule.isCollaborativeImport = false;
        }
    };
    /**
     * Builds the form field details payload for a single operation.
     * Extracts and organizes form field changes without making the API call.
     *
     * @param {FormFieldModel} formField - The user should provide form field change information.
     * @param {string} action - The user should provide the action type (add, modify, or delete).
     * @private
     * @returns {string} - Serialized JSON string representing the form field change.
     */
    FormFields.prototype.exportFormField = function (formField, action) {
        if (this.pdfViewer.formDesignerModule) {
            var changes = {
                created: [],
                updated: [],
                deleted: []
            };
            var sanitizeFormField = this.sanitizeFormField(formField);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(action)) {
                if (action === _index__WEBPACK_IMPORTED_MODULE_0__/* .EditAction */ .ZH2.Add) {
                    changes.created.push(sanitizeFormField);
                }
                else if (action === _index__WEBPACK_IMPORTED_MODULE_0__/* .EditAction */ .ZH2.Modify) {
                    changes.updated.push(sanitizeFormField);
                }
                else if (action === _index__WEBPACK_IMPORTED_MODULE_0__/* .EditAction */ .ZH2.Delete) {
                    changes.deleted.push(sanitizeFormField);
                }
                return JSON.stringify(changes);
            }
            else {
                return JSON.stringify(sanitizeFormField);
            }
        }
        else {
            var field = this.exportFormFieldAsJson(formField);
            return JSON.stringify(field);
        }
    };
    /**
     * Sanitizes a form field object by extracting only serializable properties.
     * Removes circular references and internal properties that cannot be JSON serialized.
     *
     * @param {FormFieldModel}formField - The form field object to sanitize
     * @returns {FormFieldModel} A clean object with only serializable properties
     */
    FormFields.prototype.sanitizeFormField = function (formField) {
        if (!formField) {
            return null;
        }
        // Use FormDesigner's normalizeBounds to ensure bounds are properly extracted with fallback values
        var normalizedBounds = this.normalizeBounds(formField.bounds);
        var type = formField.formFieldAnnotationType ? formField.formFieldAnnotationType : formField.type;
        var fieldId = formField.id && formField.id.indexOf('_content') !== -1 ? formField.id.split('_')[0] : formField.id;
        var sanitized = {
            id: fieldId,
            name: formField.name,
            type: type,
            value: formField.value,
            pageNumber: formField.pageNumber || formField.pageIndex + 1,
            pageIndex: formField.pageIndex,
            bounds: (normalizedBounds ? {
                x: normalizedBounds.X,
                y: normalizedBounds.Y,
                width: normalizedBounds.Width,
                height: normalizedBounds.Height
            } : {
                x: 0,
                y: 0,
                width: 100,
                height: 20
            }),
            fontFamily: formField.fontFamily,
            fontSize: formField.fontSize,
            fontStyle: formField.fontStyle,
            color: formField.color,
            backgroundColor: typeof formField.backgroundColor === 'object' ? this.rgbaObjectToHex(formField.backgroundColor) : formField.backgroundColor,
            borderColor: typeof formField.borderColor === 'object' ? this.rgbaObjectToHex(formField.borderColor) : formField.borderColor,
            thickness: formField.thickness,
            alignment: formField.alignment,
            visibility: formField.visibility,
            isRequired: formField.isRequired,
            isPrint: formField.isPrint,
            tooltip: formField.tooltip,
            customData: formField.customData
        };
        sanitized.formFieldAnnotationType = type;
        sanitized.isReadonly = formField.isReadOnly;
        sanitized.font = {
            isBold: formField.font ?
                formField.font.isBold : false,
            isItalic: formField.font ?
                formField.font.isItalic : false,
            isStrikeout: formField.font ?
                formField.font.isStrikeout : false,
            isUnderline: formField.font ?
                formField.font.isUnderline : false
        };
        sanitized.fontColor = formField.color;
        // Add type-specific properties
        if (type === 'Textbox') {
            sanitized.isMultiline = formField.isMultiline || false;
            sanitized.maxLength = formField.maxLength;
            sanitized.insertSpaces = formField.insertSpaces;
        }
        else if (type === 'Password' || type === 'PasswordField') {
            sanitized.maxLength = formField.maxLength;
            sanitized.type = 'Password';
        }
        else if (type === 'ButtonField' || type === 'Button') {
            sanitized.type = 'ButtonField';
            sanitized.isPrint = formField.isPrint !== false;
            // I4: appearance properties must round-trip through sanitization so the
            // downloaded document preserves border, color, font, alignment, etc.
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(formField.fontFamily)) {
                sanitized.fontFamily = formField.fontFamily;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(formField.fontSize)) {
                sanitized.fontSize = formField.fontSize;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(formField.fontStyle)) {
                sanitized.fontStyle = formField.fontStyle;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(formField.color)) {
                sanitized.color = formField.color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(formField.backgroundColor)) {
                sanitized.backgroundColor = formField.backgroundColor;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(formField.alignment)) {
                sanitized.alignment = formField.alignment;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(formField.borderColor)) {
                sanitized.borderColor = formField.borderColor;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(formField.tooltip)) {
                sanitized.tooltip = formField.tooltip;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(formField.customData)) {
                sanitized.customData = formField.customData;
            }
            var rawActions = formField.actions;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(rawActions)) {
                sanitized.actions = this.sanitizeButtonActions(rawActions);
            }
        }
        else if (type === 'DropdownList' || type === 'ListBox') {
            sanitized.options = (formField.options ? formField.options : formField.option) || [];
            sanitized.type = sanitized.type !== 'DropdownList' ? sanitized.type : 'DropDown';
            sanitized.selectedIndex = formField.selectedIndex;
            sanitized.selectedValue = formField.selectedValue || '';
        }
        else if (type === 'Checkbox') {
            sanitized.isChecked = formField.isChecked || false;
            sanitized.type = 'CheckBox';
        }
        else if (type === 'RadioButton') {
            sanitized.isSelected = formField.isSelected || false;
            sanitized.radiobuttonItem = formField.radiobuttonItem;
        }
        else if (type === 'SignatureField' || type === 'InitialField') {
            sanitized.signatureType = formField.signatureType;
            sanitized.lineBound = formField.lineBound;
            sanitized.signatureBound = formField.signatureBound;
            sanitized.signatureIndicatorSettings = formField.signatureIndicatorSettings;
        }
        return sanitized;
    };
    /**
     * The updateFormFieldsData method updates a form field value based on the specified field name.
     *
     * @param {string} fieldName - The form field name
     * @param {string} fieldValue - The form field value
     * @param {any} data - field
     * @private
     * @returns {any} - upated field value
     */
    FormFields.prototype.updateFormFieldsData = function (fieldName, fieldValue, data) {
        if (data) {
            var field = data.find(function (item) { return item.ActualFieldName === fieldName; });
            if (!field) {
                return;
            }
            field.Value = fieldValue;
            switch (field.Name) {
                case 'Textbox':
                case 'Password': {
                    field.Text = fieldValue;
                    this.paintAfDisplayForName(fieldName, field);
                    break;
                }
                case 'ListBox':
                case 'DropDown': {
                    var selectedIndex = field.TextList.findIndex(function (item) { return item.itemName === fieldValue; });
                    if (selectedIndex !== undefined && selectedIndex >= 0) {
                        field.SelectedValue = fieldValue;
                        field.SelectedList = [selectedIndex];
                    }
                    break;
                }
                case 'CheckBox':
                    field.Selected = fieldValue === 'Yes';
                    break;
                case 'RadioButton':
                    // Keep existing behavior if needed
                    field.Selected = true;
                    break;
            }
        }
        return data;
    };
    /**
     * Keeps only GoTo AA slots for export/import JSON (§3.10).
     * Emits flat GoToAction shape: { action, destinationPageNumber, destinationLocation, zoomValue }.
     *
     * @param {object} actions - raw ActionsSettings
     * @returns {object} cleaned actions map or undefined when empty
     */
    FormFields.prototype.sanitizeButtonActions = function (actions) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(actions)) {
            return undefined;
        }
        var result = {};
        var slots = ['mouseEnter', 'mouseLeave', 'mouseUp', 'mouseDown', 'gotFocus', 'lostFocus'];
        for (var i = 0; i < slots.length; i++) {
            var slot = slots[parseInt(i.toString(), 10)];
            var action = actions[slot];
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(action)) {
                continue;
            }
            var goTo = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(action.goToAction) ?
                action.goToAction : action;
            var kind = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(action.action) ? action.action :
                (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(action.actionType) ? action.actionType : 'GoTo');
            var pageNumber = this.resolveGoToDestinationPageNumber(goTo);
            if ((kind !== 'GoTo' && kind !== 'goto') || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(goTo) || isNaN(pageNumber)) {
                continue;
            }
            var goToAction = {
                action: _index__WEBPACK_IMPORTED_MODULE_0__/* .ActionType */ .X2v.GoTo,
                destinationPageNumber: pageNumber,
                destinationLocation: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(goTo.destinationLocation)
                    ? { x: goTo.destinationLocation.x || 0, y: goTo.destinationLocation.y || 0 }
                    : { x: 0, y: 0 },
                zoomValue: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_1__.isNullOrUndefined)(goTo.zoomValue) ? goTo.zoomValue : 0
            };
            result[slot] = goToAction;
        }
        return Object.keys(result).length > 0 ? result : undefined;
    };
    /**
     * Exports a form field value as JSON for collaborative editing.
     * Returns a flat JSON object where the field name is the key and the field value is the value.
     *
     * JSON Format Example:
     * {
     *   "Password4": "asdsd"
     * }
     *
     * @param {FormFieldModel} field - Form field to export.
     * @returns {string} - JSON-formatted string (stringified object with field name as key and value as value)
     * @example
     * // Export a single form field value as JSON
     * const jsonData = formFieldsModule.exportFormFieldAsJson(modifiedField);
     */
    FormFields.prototype.exportFormFieldAsJson = function (field) {
        var formFieldsData = {};
        var fieldName = field.fieldName ? field.fieldName : (field.id ? field.id : '');
        if (fieldName) {
            // eslint-disable-next-line security/detect-object-injection
            formFieldsData[fieldName] = field.value;
            this.updateFormFieldsData(fieldName, field.value, this.formFieldsData);
        }
        return JSON.stringify(formFieldsData);
    };
    /**
     * Imports form field data in JSON format into the PDF Viewer.
     *
     * JSON Format Example:
     * {
     *   "Radio Button6": "Radio Button6"
     * }
     *
     * @param {string} data - JSON-formatted form field data (string or stringified JSON object)
     * @example
     * // Import form field data as JSON
     * const data = '{"Password4": "asdsd", "Check Box5": "Yes"}';
     * formFieldsModule.importFormFieldsAsJson(data);
     *
     * @returns {void}
     */
    FormFields.prototype.importFormFieldsAsJson = function (data) {
        try {
            // Validate input
            if (!data) {
                console.warn('[FormFields] importFormFieldsAsJson called with empty data');
                return;
            }
            // Ensure the input is a valid JSON string
            var parsedData = void 0;
            if (typeof data === 'string') {
                // Validate JSON format
                try {
                    parsedData = JSON.parse(data);
                }
                catch (parseError) {
                    console.error('[FormFields] Invalid JSON data provided to importFormFieldsAsJson:', parseError);
                    throw new Error('Invalid JSON format for form field import');
                }
            }
            else {
                parsedData = data;
            }
            // Invoke the existing importFormFields method with Json format
            // This ensures consistent behavior and avoids duplicate implementation
            this.pdfViewerBase.importFormFields(parsedData, _index__WEBPACK_IMPORTED_MODULE_0__/* .FormFieldDataFormat */ .qR_.Json);
        }
        catch (error) {
            console.error('[FormFields] Error importing form fields as JSON:', error);
            // Re-throw to allow caller to handle the error
            throw error;
        }
    };
    /**
     * @private
     * @returns {void}
     */
    FormFields.prototype.destroy = function () {
        this.currentTarget = null;
        this.readOnlyCollection = [];
        if (this.pdfViewerBase && this.pdfViewerBase.signatureModule) {
            this.pdfViewerBase.signatureModule.destroy();
        }
    };
    /**
     * @private
     * @returns {string} - string
     */
    FormFields.prototype.getModuleName = function () {
        return 'FormFields';
    };
    return FormFields;
}());



/***/ })

}]);