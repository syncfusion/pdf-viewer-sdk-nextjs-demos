"use strict";
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[7992],{

/***/ 91957:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   j: () => (/* binding */ PdfRenderedFields),
/* harmony export */   x: () => (/* binding */ FormFieldsBase)
/* harmony export */ });
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(13040);
/* harmony import */ var _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(90690);
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(66340);
/* harmony import */ var _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(25398);
/* harmony import */ var _base_af_format__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7369);





/**
 * FormFieldsBase
 *
 * @hidden
 */
var FormFieldsBase = /** @class */ (function () {
    /**
     * @param {PdfViewer} pdfViewer - The PdfViewer.
     * @param {PdfViewerBase} pdfViewerBase - The PdfViewerBase.
     * @param {boolean} digitalSignatruePresent - The digitalSignatruePresent
     * @private
     * @returns {void}
     */
    function FormFieldsBase(pdfViewer, pdfViewerBase, digitalSignatruePresent) {
        /**
         * @private
         */
        this.PdfRenderedFormFields = [];
        this.pdfViewer = pdfViewer;
        this.pdfViewerBase = pdfViewerBase;
        this.formFieldLoadedDocument = this.pdfViewer.pdfRendererModule.loadedDocument;
        this.mIsDigitalSignaturePresent = digitalSignatruePresent;
    }
    /**
     * @private
     * @param {PdfAnnotationBaseModel} textSignature - This is textSignature
     * @param {PdfDocument} loadedDocument - loadedDocument
     * @param {boolean} isAnnotationFlattern - isAnnotationFlattern
     * @returns {void}
     */
    FormFieldsBase.prototype.drawFreeTextAnnotations = function (textSignature, loadedDocument, isAnnotationFlattern) {
        var stampObjects = textSignature.data;
        var textData = stampObjects.replace(/"/g, '');
        var boundsObject = JSON.parse(textSignature.bounds);
        var page = loadedDocument.getPage(textSignature.pageIndex);
        if (stampObjects !== '') {
            var left = this.convertPixelToPoint(boundsObject.left);
            var top_1 = this.convertPixelToPoint(boundsObject.top);
            var width = this.convertPixelToPoint(boundsObject.width);
            var height = this.convertPixelToPoint(boundsObject.height);
            var annotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFreeTextAnnotation */ .Bik({ x: left, y: top_1, width: width, height: height });
            annotation._dictionary.set('NM', textSignature.signatureName.toString());
            var fontSize = textSignature.fontSize;
            annotation.border.width = 0;
            var fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.helvetica;
            var fontName = textSignature.fontFamily.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontName)) {
                var family = fontName.toString();
                if (family.includes('Times New Roman')) {
                    fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.timesRoman;
                }
                else if (family.includes('Courier')) {
                    fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.courier;
                }
                else if (family.includes('Symbol')) {
                    fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.symbol;
                }
                else if (family.includes('ZapfDingbats')) {
                    fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.zapfDingbats;
                }
            }
            fontSize = Math.floor(this.convertPixelToPoint(fontSize));
            var fontStyle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.regular;
            annotation.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .pa4(fontFamilyEnum, fontSize, fontStyle);
            annotation.text = textData;
            annotation.borderColor = { r: 0, g: 0, b: 0 };
            annotation.textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextAlignment */ .P4W.center;
            annotation._annotFlags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.print;
            if (isAnnotationFlattern) {
                var rotateAngle = this.getRotateAngle(page.rotation);
                annotation.rotationAngle = Math.abs(rotateAngle);
            }
            annotation.setValues('AnnotationType', 'Signature');
            if (isAnnotationFlattern) {
                annotation.flatten = true;
            }
            annotation.setAppearance(true);
            page.annotations.add(annotation);
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} textSignature - This is textSignature
     * @param {PdfDocument} loadedDocument - loadedDocument
     * @param {boolean} isAnnotationFlattern - isAnnotationFlattern
     * @returns {void}
     */
    FormFieldsBase.prototype.updateFreeTextAnnotations = function (textSignature, loadedDocument, isAnnotationFlattern) {
        var stampObjects = textSignature.data;
        var annotationIndex = textSignature.annotationIndex;
        var textData = stampObjects.replace(/"/g, '');
        var boundsObject = JSON.parse(textSignature.bounds);
        var page = loadedDocument.getPage(textSignature.pageIndex);
        var signatureAnnotation;
        var pdfAnnotations = page.annotations;
        var matchedAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex; });
        for (var i = 0; i < pdfAnnotations.count; i++) {
            var currentAnnotation = page.annotations.at(i);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(matchedAnnotation) && currentAnnotation._dictionary.objId
                === matchedAnnotation.annotation._dictionary.objId) {
                signatureAnnotation = currentAnnotation;
                break;
            }
        }
        if (stampObjects !== '') {
            var left = this.convertPixelToPoint(boundsObject.left);
            var top_2 = this.convertPixelToPoint(boundsObject.top);
            var width = this.convertPixelToPoint(boundsObject.width);
            var height = this.convertPixelToPoint(boundsObject.height);
            if (signatureAnnotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFreeTextAnnotation */ .Bik) {
                var annotation = signatureAnnotation;
                annotation.bounds = { x: left, y: top_2, width: width, height: height };
                annotation._dictionary.set('NM', textSignature.signatureName.toString());
                var fontSize = textSignature.fontSize;
                annotation.border.width = 0;
                var fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.helvetica;
                var fontName = textSignature.fontFamily.toString();
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontName)) {
                    var family = fontName.toString();
                    if (family.includes('Times New Roman')) {
                        fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.timesRoman;
                    }
                    else if (family.includes('Courier')) {
                        fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.courier;
                    }
                    else if (family.includes('Symbol')) {
                        fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.symbol;
                    }
                    else if (family.includes('ZapfDingbats')) {
                        fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.zapfDingbats;
                    }
                }
                fontSize = Math.floor(this.convertPixelToPoint(fontSize));
                var fontStyle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.regular;
                annotation.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .pa4(fontFamilyEnum, fontSize, fontStyle);
                annotation.text = textData;
                annotation.borderColor = { r: 0, g: 0, b: 0 };
                annotation.textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextAlignment */ .P4W.center;
                annotation._annotFlags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.print;
                if (isAnnotationFlattern) {
                    var rotateAngle = this.getRotateAngle(page.rotation);
                    annotation.rotationAngle = Math.abs(rotateAngle);
                }
                annotation.setValues('AnnotationType', 'Signature');
                if (isAnnotationFlattern) {
                    annotation.flatten = true;
                }
                annotation.setAppearance(true);
                annotation._dictionary._updated = true;
            }
        }
    };
    /**
     * @private
     * @returns {void}
     */
    FormFieldsBase.prototype.destroy = function () {
        this.formFieldLoadedDocument = null;
        this.defaultAppearanceFields = null;
        this.pageRenderer = null;
        this.mIsDigitalSignaturePresent = null;
        this.showDigitalSignatureAppearance = null;
        this.hideEmptyDigitalSignatureFields = null;
        this.PdfRenderedFormFields = null;
    };
    FormFieldsBase.prototype.getRotateAngle = function (angleString) {
        var angle = 0;
        switch (angleString) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle0:
                angle = 0;
                break;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle180:
                angle = 2;
                break;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle270:
                angle = 3;
                break;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle90:
                angle = 1;
                break;
        }
        return angle;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} signatureImage - signatureImage
     * @param {PdfDocument} loadedDocument - loadedDocument
     * @param {boolean} isAnnotationFlattern - isAnnotationFlattern
     * @returns {void}
     */
    FormFieldsBase.prototype.drawImage = function (signatureImage, loadedDocument, isAnnotationFlattern) {
        var _a;
        var stampObjects = signatureImage.data;
        var boundsObject = JSON.parse(signatureImage.bounds);
        var page = loadedDocument.getPage(signatureImage.pageIndex);
        if (stampObjects !== '') {
            var imageUrl = (stampObjects.toString()).split(',')[1];
            var left = this.convertPixelToPoint(boundsObject.left);
            var top_3 = this.convertPixelToPoint(boundsObject.top);
            var width = this.convertPixelToPoint(boundsObject.width);
            var height = this.convertPixelToPoint(boundsObject.height);
            if (page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle90 || page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle270) {
                _a = [height, width], width = _a[0], height = _a[1];
            }
            var rubberStampAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRubberStampAnnotation */ .tLx({ x: left, y: top_3, width: width, height: height });
            var bitmap = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBitmap */ .evC(imageUrl);
            var graphics = page.graphics;
            var appearance = rubberStampAnnotation.appearance.normal;
            rubberStampAnnotation._dictionary.set('NM', signatureImage.signatureName.toString());
            var rotationAngle = this.getRotateAngle(page.rotation);
            rubberStampAnnotation.rotationAngle = Math.abs(rotationAngle);
            var bounds = {
                x: 0,
                y: 0,
                width: width,
                height: height
            };
            if (isAnnotationFlattern) {
                rubberStampAnnotation.flatten = true;
            }
            if (!isAnnotationFlattern) {
                var state = graphics.save();
                appearance.graphics.drawImage(bitmap, bounds);
                appearance.graphics.restore(state);
            }
            else {
                appearance.graphics.drawImage(bitmap, bounds);
            }
            page.annotations.add(rubberStampAnnotation);
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} signatureImage - signatureImage
     * @param {PdfDocument} loadedDocument - loadedDocument
     * @param {boolean} isAnnotationFlattern - isAnnotationFlattern
     * @returns {void}
     */
    FormFieldsBase.prototype.updateImage = function (signatureImage, loadedDocument, isAnnotationFlattern) {
        var _a;
        var stampObjects = signatureImage.data;
        var annotationIndex = signatureImage.annotationIndex;
        var boundsObject = JSON.parse(signatureImage.bounds);
        var page = loadedDocument.getPage(signatureImage.pageIndex);
        var signatureAnnotation;
        var pdfAnnotations = page.annotations;
        var matchedAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex; });
        for (var i = 0; i < pdfAnnotations.count; i++) {
            var currentAnnotation = page.annotations.at(i);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(matchedAnnotation) && currentAnnotation._dictionary.objId
                === matchedAnnotation.annotation._dictionary.objId) {
                signatureAnnotation = currentAnnotation;
                break;
            }
        }
        if (stampObjects !== '') {
            var imageUrl = (stampObjects.toString()).split(',')[1];
            var left = this.convertPixelToPoint(boundsObject.left);
            var top_4 = this.convertPixelToPoint(boundsObject.top);
            var width = this.convertPixelToPoint(boundsObject.width);
            var height = this.convertPixelToPoint(boundsObject.height);
            if (page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle90 || page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle270) {
                _a = [height, width], width = _a[0], height = _a[1];
            }
            if (signatureAnnotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRubberStampAnnotation */ .tLx) {
                var rubberStampAnnotation = signatureAnnotation;
                rubberStampAnnotation.bounds = { x: left, y: top_4, width: width, height: height };
                var bitmap = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBitmap */ .evC(imageUrl);
                var graphics = page.graphics;
                var appearance = rubberStampAnnotation.appearance.normal;
                rubberStampAnnotation._dictionary.set('NM', signatureImage.signatureName.toString());
                var rotationAngle = this.getRotateAngle(page.rotation);
                rubberStampAnnotation.rotationAngle = Math.abs(rotationAngle);
                if (isAnnotationFlattern) {
                    rubberStampAnnotation.flatten = true;
                }
                var bounds = {
                    x: 0,
                    y: 0,
                    width: width,
                    height: height
                };
                if (!isAnnotationFlattern) {
                    var state = graphics.save();
                    appearance.graphics.drawImage(bitmap, bounds);
                    appearance.graphics.restore(state);
                }
                else {
                    appearance.graphics.drawImage(bitmap, bounds);
                }
                rubberStampAnnotation._dictionary._updated = true;
            }
        }
    };
    /**
     * @private
     * @param {Object} jsonObject - jsonObject
     * @returns {void}
     */
    FormFieldsBase.prototype.saveFormFieldsDesignerData = function (jsonObject) {
        if (Object.prototype.hasOwnProperty.call(jsonObject, 'formDesigner')) {
            var formFields = jsonObject['formDesigner'];
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFields)) {
                var data = JSON.parse(formFields);
                var myList = [];
                var formFieldsPageList = Object.prototype.hasOwnProperty.call(jsonObject, 'formFieldsPageList') ? JSON.parse(jsonObject['formFieldsPageList']) : myList;
                //Removing form fields from the page.
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldLoadedDocument.form)) {
                    var initialCount = this.formFieldLoadedDocument.form._fields.length;
                    //Get the loaded form.
                    var loadedForm = this.formFieldLoadedDocument.form;
                    for (var k = initialCount - 1; k >= 0; k--) {
                        var formFieldPage = loadedForm.fieldAt(k);
                        var signField = null;
                        if (formFieldPage instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfSignatureField */ .Njn) {
                            signField = formFieldPage;
                        }
                        var signed = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signField) ? signField.isSigned : true;
                        //Removing the formfields from a page
                        // if (formFieldsPageList.includes(pageNumber + 1) && (signField === null || !signed)) {
                        // formFieldsPageList is did not removed  when delete non rendered pages form fields.
                        if (signField == null || !signed) {
                            loadedForm.removeField(loadedForm.fieldAt(k));
                        }
                    }
                }
                for (var i = 0; i < data.length; i++) {
                    this.addFormFieldsToDocument(data[parseInt(i.toString(), 10)].FormField);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldLoadedDocument.form)) {
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.defaultAppearanceFields)) {
                    for (var i = 0; i < this.formFieldLoadedDocument.form.count; i++) {
                        var field = this.formFieldLoadedDocument.form.fieldAt(i);
                        if (this.defaultAppearanceFields.indexOf(field.name) === -1) {
                            field.setAppearance(true);
                        }
                    }
                    this.defaultAppearanceFields = null;
                }
                else {
                    this.formFieldLoadedDocument.form.setDefaultAppearance(false);
                }
            }
        }
    };
    FormFieldsBase.prototype.setFont = function (field, currentField) {
        var pdfFontStyle = this.getFontStyle();
        currentField._dictionary.set('FontStyle', pdfFontStyle);
        // eslint-disable-next-line
        var hasUnicode = /[^\u0000-\u007F]/.test(currentField.text);
        if (hasUnicode) {
            currentField.font = this.getTrueFont(field.fontSize, pdfFontStyle);
        }
        else {
            if (field.FontFamily && field.fontSize) {
                currentField.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .pa4(this.getFontFamily(field.FontFamily), this.convertPixelToPoint(field.fontSize), pdfFontStyle);
            }
        }
    };
    /**
     * @private
     * @param {Object} jsonObject - jsonObject
     * @returns {void}
     */
    FormFieldsBase.prototype.saveFormFieldsData = function (jsonObject) {
        if (Object.prototype.hasOwnProperty.call(jsonObject, 'fieldsData')) {
            var formFields = jsonObject['fieldsData'];
            var data = JSON.parse(formFields);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data) && Object.keys(data).length > 0 && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldLoadedDocument.form)) {
                if (this.formFieldLoadedDocument.form._fields.length > 0) {
                    this.formFieldLoadedDocument.form.setDefaultAppearance(false);
                }
                for (var i = 0; i < this.formFieldLoadedDocument.form._fields.length; i++) {
                    var currentField = this.formFieldLoadedDocument.form.fieldAt(i);
                    var currentFieldName = '';
                    var actualFieldName = '';
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentField.name)) {
                        currentFieldName = currentField.name.replace(/[^0-9a-zA-Z]+/g, '').replace(/\s+/g, '');
                        actualFieldName = currentField.name;
                    }
                    if (currentField instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextBoxField */ .PXB) {
                        if (!currentField.password) {
                            if ((Object.prototype.hasOwnProperty.call(data, currentFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + currentFieldName])) || (Object.prototype.hasOwnProperty.call(data, actualFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + actualFieldName]))) {
                                if (Object.prototype.hasOwnProperty.call(data, actualFieldName)) {
                                    currentFieldName = actualFieldName;
                                }
                                var field = data["" + currentFieldName];
                                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(field) && Object.prototype.hasOwnProperty.call(field, 'isReadOnly')) {
                                    currentField.text = field['fieldValue'];
                                    currentField.readOnly = field['isReadOnly'] === true ? true : false;
                                }
                                this.setFont(field, currentField);
                            }
                        }
                        else {
                            if ((Object.prototype.hasOwnProperty.call(data, currentFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + currentFieldName])) || (Object.prototype.hasOwnProperty.call(data, actualFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + actualFieldName]))) {
                                if (Object.prototype.hasOwnProperty.call(data, actualFieldName)) {
                                    currentFieldName = actualFieldName;
                                }
                                var field = data["" + currentFieldName];
                                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(field) && Object.prototype.hasOwnProperty.call(field, 'isReadOnly')) {
                                    currentField.text = field['fieldValue'];
                                    currentField.readOnly = field['isReadOnly'] === true ? true : false;
                                }
                                this.setFont(field, currentField);
                            }
                        }
                    }
                    else if (currentField instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfComboBoxField */ .WTW) {
                        if ((Object.prototype.hasOwnProperty.call(data, currentFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + currentFieldName])) || (Object.prototype.hasOwnProperty.call(data, actualFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + actualFieldName]))) {
                            if (Object.prototype.hasOwnProperty.call(data, actualFieldName)) {
                                currentFieldName = actualFieldName;
                            }
                            var field = data["" + currentFieldName];
                            var count = currentField.itemsCount;
                            var fieldName = '';
                            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(field)) {
                                if (Object.prototype.hasOwnProperty.call(field, 'isReadOnly')) {
                                    currentField.readOnly = field['isReadOnly'] === 'true' ? true : false;
                                }
                                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(field['fieldValue'])) {
                                    fieldName = field['fieldValue'];
                                }
                            }
                            var isExists = false;
                            for (var j = 0; j < count; j++) {
                                var optionArray = void 0;
                                var text = void 0;
                                if (currentField._dictionary.has('Opt')) {
                                    optionArray = currentField._dictionary.get('Opt');
                                    text = optionArray[parseInt(j.toString(), 10)];
                                }
                                else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(currentField.itemAt(j))) {
                                    text = currentField.itemAt(j).text;
                                }
                                if (text === fieldName || (text && text.length > 0 && text[1] === fieldName)) {
                                    currentField.selectedIndex = j;
                                    isExists = true;
                                }
                            }
                            if (currentField.editable && !isExists) {
                                currentField.selectedValue = fieldName;
                            }
                            this.setFont(field, currentField);
                        }
                    }
                    else if (currentField instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfCheckBoxField */ .mOA) {
                        if ((Object.prototype.hasOwnProperty.call(data, currentFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + currentFieldName])) || (Object.prototype.hasOwnProperty.call(data, actualFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + actualFieldName]))) {
                            if (Object.prototype.hasOwnProperty.call(data, actualFieldName)) {
                                currentFieldName = actualFieldName;
                            }
                            var field = data["" + currentFieldName];
                            var fields = field['isSelected'];
                            var fieldValueString = fields.toString();
                            var fieldValue = field['fieldValue'];
                            currentField.exportValue = fieldValue;
                            if (fieldValueString.toLowerCase() === 'true' || fieldValueString.toLowerCase() === 'false') {
                                currentField.checked = fields;
                                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(field) && Object.prototype.hasOwnProperty.call(field, 'isReadOnly')) {
                                    currentField.readOnly = field.readonly;
                                }
                                if (fieldValueString.toLowerCase() === 'false') {
                                    var checkBoxField = currentField;
                                    for (var k = 0; k < checkBoxField.itemsCount; k++) {
                                        checkBoxField.itemAt(k).checked = false;
                                    }
                                    currentField.checked = false;
                                }
                            }
                            else {
                                var integerValue = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fieldValueString) ? -1 : parseInt(fieldValueString, 10);
                                var checkBoxField = currentField;
                                if (checkBoxField.itemsCount > 0) {
                                    if (integerValue === -1) {
                                        for (var n = 0; n < checkBoxField.itemsCount; n++) {
                                            checkBoxField.itemAt(n).checked = false;
                                        }
                                        currentField.checked = false;
                                    }
                                    else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxField.itemAt(integerValue))) {
                                        checkBoxField.itemAt(integerValue).checked = true;
                                    }
                                }
                            }
                        }
                    }
                    else if (currentField instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfListBoxField */ .i5t) {
                        if ((Object.prototype.hasOwnProperty.call(data, currentFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + currentFieldName])) || (Object.prototype.hasOwnProperty.call(data, actualFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + actualFieldName]))) {
                            if (Object.prototype.hasOwnProperty.call(data, actualFieldName)) {
                                currentFieldName = actualFieldName;
                            }
                            var table = data["" + currentFieldName];
                            var count = currentField.itemsCount;
                            var fieldName = '';
                            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(table)) {
                                if (Object.prototype.hasOwnProperty.call(table, 'fieldValue') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(table['fieldValue'])) {
                                    fieldName = table['fieldValue'];
                                }
                                if (Object.prototype.hasOwnProperty.call(table, 'isReadOnly')) {
                                    currentField.readOnly = table['isReadOnly'] === 'true' ? true : false;
                                }
                            }
                            fieldName = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(JSON.parse(fieldName)[0]) ? JSON.parse(fieldName)[0].itemName.replace(/[^0-9a-zA-Z]+/g, '') : '';
                            var selectedIndexes = [];
                            for (var k = 0; k < count; k++) {
                                var text = currentField.itemAt(k).text.replace(/[^0-9a-zA-Z]+/g, '');
                                if (text === fieldName) {
                                    selectedIndexes.push(k);
                                }
                            }
                            currentField.selectedIndex = selectedIndexes;
                            this.setFont(table, currentField);
                        }
                    }
                    else if (currentField instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRadioButtonListField */ .uCU) {
                        if ((Object.prototype.hasOwnProperty.call(data, currentFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + currentFieldName])) || (Object.prototype.hasOwnProperty.call(data, actualFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + actualFieldName]))) {
                            if (Object.prototype.hasOwnProperty.call(data, actualFieldName)) {
                                currentFieldName = actualFieldName;
                            }
                            var field = data["" + currentFieldName];
                            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(field) && Object.prototype.hasOwnProperty.call(field, 'isReadOnly')) {
                                var selectedValue = field['fieldValue'];
                                if (selectedValue) {
                                    for (var i_1 = 0; i_1 < currentField.itemsCount; i_1++) {
                                        var item = currentField.itemAt(i_1);
                                        if (item && (item.value === selectedValue || item._optionValue === selectedValue)) {
                                            currentField.selectedIndex = i_1;
                                            break;
                                        }
                                    }
                                }
                                currentField.readOnly = field['isReadOnly'] === 'true' ? true : false;
                            }
                        }
                    }
                    else if (currentField instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfSignatureField */ .Njn) {
                        if ((Object.prototype.hasOwnProperty.call(data, currentFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + currentFieldName])) || (Object.prototype.hasOwnProperty.call(data, actualFieldName) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(data["" + actualFieldName]))) {
                            if (Object.prototype.hasOwnProperty.call(data, actualFieldName)) {
                                currentFieldName = actualFieldName;
                            }
                            var signatureFields = currentField;
                            if (Object.prototype.hasOwnProperty.call(data, currentFieldName + 'fontName')) {
                                this.drawFieldFreeTextAnnotations(data["" + currentFieldName], signatureFields, currentFieldName, data["" + currentFieldName + 'bounds'], data[currentFieldName + 'fontName'], data[currentFieldName + 'fontSize']);
                            }
                            else if (Object.prototype.hasOwnProperty.call(data, currentFieldName + 'ImageData')) {
                                this.drawFieldImage(data["" + currentFieldName], signatureFields, currentFieldName, data[currentFieldName + 'bounds']);
                            }
                            else if (Object.prototype.hasOwnProperty.call(data, currentFieldName + 'bounds')) {
                                this.drawFieldPath(data["" + currentFieldName], signatureFields, currentFieldName, data[currentFieldName + 'bounds']);
                            }
                            var signatureFieldListCount = signatureFields.itemsCount;
                            if (signatureFieldListCount > 0) {
                                for (var k = 0; k < signatureFieldListCount; k++) {
                                    if (Object.prototype.hasOwnProperty.call(data, currentFieldName + 'fontName' + '_' + k)) {
                                        this.drawFieldFreeTextAnnotations(data["" + currentFieldName], signatureFields, currentFieldName, data[currentFieldName + 'bounds' + '_' + k], data[currentFieldName + 'fontName' + '_' + k], data[currentFieldName + 'fontSize' + '_' + k]);
                                    }
                                    else if (Object.prototype.hasOwnProperty.call(data, currentFieldName + 'ImageData' + '_' + k)) {
                                        this.drawFieldImage(data["" + currentFieldName], signatureFields, currentFieldName, data[currentFieldName + 'bounds' + '_' + k]);
                                    }
                                    else if (Object.prototype.hasOwnProperty.call(data, currentFieldName + 'bounds' + '_' + k)) {
                                        this.drawFieldPath(data["" + currentFieldName], signatureFields, currentFieldName, data[currentFieldName + 'bounds' + '_' + k]);
                                    }
                                }
                            }
                        }
                        if (Object.prototype.hasOwnProperty.call(data, currentFieldName + 'isReadOnly') || Object.prototype.hasOwnProperty.call(data, actualFieldName + 'isReadOnly')) {
                            if (Object.prototype.hasOwnProperty.call(data, actualFieldName + 'isReadOnly')) {
                                currentFieldName = actualFieldName;
                            }
                            currentField.readOnly = data['isReadOnly'] === 'true' ? true : false;
                        }
                    }
                }
            }
        }
    };
    FormFieldsBase.prototype.addFormFieldsToDocument = function (formFieldAttributes) {
        var loadedPage = this.formFieldLoadedDocument.getPage(formFieldAttributes.pageNumber - 1);
        var field;
        switch (formFieldAttributes.formFieldAnnotationType) {
            case 'Textbox':
            case 'PasswordField':
                //Create a password and text box field for name
                field = this.saveTextBoxField(loadedPage, formFieldAttributes);
                break;
            case 'Checkbox':
                // Create Check Box field.
                field = this.SaveCheckBoxField(loadedPage, formFieldAttributes);
                break;
            case 'RadioButton':
                field = this.saveRadioButtonField(formFieldAttributes);
                break;
            case 'DropdownList':
                // Create Drop Down field.
                field = this.saveDropDownField(loadedPage, formFieldAttributes);
                break;
            case 'ListBox':
                field = this.saveListBoxField(loadedPage, formFieldAttributes);
                break;
            case 'SignatureField':
            case 'InitialField':
                //Create PDF Signature and Initial field.
                field = this.saveSignatureField(loadedPage, formFieldAttributes);
                break;
            case 'ButtonField':
            case 'Button':
                // Designer session stores internal annotation type 'Button'; public API uses 'ButtonField'.
                field = this.saveButtonField(loadedPage, formFieldAttributes);
                break;
            case 'BarcodeField':
                field = this.saveBarcodeField(loadedPage, formFieldAttributes);
                break;
        }
        if (field) {
            this.formFieldLoadedDocument.form.add(field);
        }
    };
    FormFieldsBase.prototype.setFontFromKeys = function (text, field, textFont, fontSize, hasUnicode, fontStyle) {
        var font = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_3__/* .PdfViewerUtils */ .A9.tryGetFontFromKeys(textFont, text.toString(), fontSize, fontStyle);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(font)) {
            field.font = font;
            field.setAppearance(true);
        }
        else {
            if (hasUnicode) {
                var trueTypeFont = this.getTrueFont(fontSize, fontStyle);
                var isGlyphPresent = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_3__/* .PdfViewerUtils */ .A9.isSupportedFont(text, font);
                if (isGlyphPresent) {
                    field.font = trueTypeFont;
                }
                else {
                    this.disableFieldAppearance(field);
                }
            }
            else {
                this.disableFieldAppearance(field);
            }
        }
    };
    FormFieldsBase.prototype.setFontAppearance = function (text, fontFamily, fontSize, field, textFont, hasUnicode, fontStyle) {
        var defaultFonts = ['Helvetica', 'Times New Roman', 'Courier', 'Symbol', 'ZapfDingbats'];
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFont) && Object.keys(textFont).length > 0 && defaultFonts.indexOf(fontFamily) === -1) {
            var fontKey = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_3__/* .PdfViewerUtils */ .A9.getFontKey(textFont, fontFamily.toLowerCase());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontKey)) {
                var fontStream = textFont["" + fontKey];
                fontStream = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_3__/* .PdfViewerUtils */ .A9.processFontStream(fontStream);
                var font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTrueTypeFont */ .We$(fontStream, this.convertPixelToPoint(fontSize), fontStyle);
                var glyphPresent = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_3__/* .PdfViewerUtils */ .A9.isSupportedFont(text, font);
                field.setAppearance(glyphPresent);
                if (glyphPresent) {
                    field.font = font;
                }
                else {
                    this.setFontFromKeys(text, field, textFont, fontSize, hasUnicode, fontStyle);
                }
            }
            else {
                this.setFontFromKeys(text, field, textFont, fontSize, hasUnicode, fontStyle);
            }
        }
        else {
            try {
                field.font.measureString(text.toString());
            }
            catch (e) {
                if (hasUnicode) {
                    var trueTypeFont = this.getTrueFont(fontSize, fontStyle);
                    var isGlyphPresent = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_3__/* .PdfViewerUtils */ .A9.isSupportedFont(text, trueTypeFont);
                    if (isGlyphPresent) {
                        field.font = trueTypeFont;
                    }
                    else {
                        this.disableFieldAppearance(field);
                    }
                }
                else {
                    this.disableFieldAppearance(field);
                }
            }
        }
    };
    FormFieldsBase.prototype.disableFieldAppearance = function (field) {
        field.setAppearance(false);
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.defaultAppearanceFields)) {
            this.defaultAppearanceFields = [];
        }
        this.defaultAppearanceFields.push(field.name);
    };
    FormFieldsBase.prototype.saveTextBoxField = function (loadedPage, formFieldAttributes) {
        var textboxName = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.name) ?
            (formFieldAttributes.type === 'Password' ? 'passwordTextbox' : 'textbox') :
            formFieldAttributes.name;
        var textBounds = this.convertFieldBounds(formFieldAttributes);
        var rotationAngle = loadedPage.rotation;
        var isFieldRotated = false;
        if (formFieldAttributes.rotation !== 0) {
            isFieldRotated = true;
        }
        var fieldBounds = this.getBounds(textBounds, loadedPage.size.height, loadedPage.size.width, rotationAngle, isFieldRotated);
        var bound = { x: fieldBounds.X, y: fieldBounds.Y, width: fieldBounds.Width, height: fieldBounds.Height };
        //Create a new text box field
        var textbox = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextBoxField */ .PXB(loadedPage, textboxName, bound);
        var isTransparentBg = formFieldAttributes.backgroundColor.a === 0 ? true : false;
        textbox.backColor = { r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
            b: formFieldAttributes.backgroundColor.b };
        if (formFieldAttributes.backgroundColor.r === 0 && formFieldAttributes.backgroundColor.g === 0 &&
            formFieldAttributes.backgroundColor.b === 0 && formFieldAttributes.backgroundColor.a === 0) {
            textbox.backColor = { r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
                b: formFieldAttributes.backgroundColor.b, isTransparent: isTransparentBg };
        }
        textbox.maxLength = formFieldAttributes.maxLength;
        textbox.insertSpaces = formFieldAttributes.insertSpaces;
        textbox.readOnly = formFieldAttributes.isReadonly;
        textbox.required = formFieldAttributes.isRequired;
        textbox.textAlignment = this.getTextAlignment(formFieldAttributes.textAlign);
        textbox.visibility = this.getFormFieldsVisibility(formFieldAttributes.visibility);
        textbox.text = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.value) ? '' : formFieldAttributes.value;
        textbox.toolTip = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.tooltip) ? '' : formFieldAttributes.tooltip;
        textbox.color = { r: formFieldAttributes.fontColor.r, g: formFieldAttributes.fontColor.g, b: formFieldAttributes.fontColor.b };
        textbox.borderColor = { r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
            b: formFieldAttributes.borderColor.b };
        var isTransparent = formFieldAttributes.borderColor.a === 0 ? true : false;
        // eslint-disable-next-line
        if (formFieldAttributes.borderColor.r == 0 && formFieldAttributes.borderColor.g == 0 &&
            // eslint-disable-next-line
            formFieldAttributes.borderColor.b == 0 && formFieldAttributes.borderColor.a == 0) {
            textbox.borderColor = { r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
                b: formFieldAttributes.borderColor.b, isTransparent: isTransparent };
        }
        textbox.border.width = formFieldAttributes.thickness;
        textbox.multiLine = formFieldAttributes.isMultiline;
        var pdfFontStyle = this.getFontStyle(formFieldAttributes);
        textbox._dictionary.set('FontStyle', pdfFontStyle);
        // eslint-disable-next-line
        var hasUnicode = /[^\u0000-\u007F]/.test(textbox.text);
        var fontFamily = formFieldAttributes.fontFamily;
        textbox.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .pa4(this.getFontFamily(fontFamily), this.convertPixelToPoint(formFieldAttributes.fontSize), pdfFontStyle);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textbox.text.toString())) {
            var textFont = this.pdfViewer.pdfRenderer.FallbackFontCollection;
            this.setFontAppearance(textbox.text.toString(), formFieldAttributes.fontFamily, formFieldAttributes.fontSize, textbox, textFont, hasUnicode, pdfFontStyle);
        }
        if (formFieldAttributes.formFieldAnnotationType === 'PasswordField') {
            textbox.password = true;
        }
        if (!isFieldRotated) {
            textbox.rotate = this.getFormfieldRotation(loadedPage.rotation);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.customData)) {
            var customData = JSON.stringify(formFieldAttributes.customData);
            textbox._dictionary.set('CustomData', customData);
        }
        // DateTime textbox: persist AF format script on PdfTextBoxField.actions.format
        this.applyDateTimeFormatActions(textbox, formFieldAttributes);
        return textbox;
    };
    /**
     * Attaches AF format + keystroke actions to a textbox field on save.
     *
     * Handles all six AF categories:
     *  - Date / Time (the legacy path): emits the format / keystroke / validate triad.
     *  - Number / Percentage / Special / Arbitrary Mask: writes the format and keystroke
     *    scripts verbatim from the field model (no validate script).
     *  - None: clears viewer-owned actions only when the dialog / API explicitly cleared
     *    them. Unsupported scripts (e.g. `app.alert`) are preserved verbatim so a third
     *    party PDF reader can still consume them.
     *
     * @param {PdfTextBoxField} textbox - PDF textbox field
     * @param {any} formFieldAttributes - viewer form field attributes
     * @returns {void}
     */
    FormFieldsBase.prototype.applyDateTimeFormatActions = function (textbox, formFieldAttributes) {
        var isDateField = !!formFieldAttributes.isDateField;
        var actions = formFieldAttributes.actions;
        var script = this.pdfViewerBase.getActionsFormatScript(actions);
        if (!isDateField && !script) {
            return;
        }
        // Derive date/time sub-type from the format script only;
        // the legacy `type` field has been removed.
        var isTimeField = !!(script && /AFTime_Format(?:Ex)?\s*\(/i.test(script));
        var keystrokeScript = this.pdfViewerBase.getActionsKeyPressedScript(actions);
        if (!isDateField && !script && !keystrokeScript) {
            script = isTimeField
                ? 'AFTime_FormatEx("HH:MM")'
                : 'AFDate_FormatEx("m/d/yy")';
        }
        try {
            // Skip when the PDF action surface is unavailable for the field instance
            // (ej2-pdf declares PdfTextBoxField.actions as readonly, so it can only be
            // populated when the loaded field already exposes it).
            if (!textbox.actions) {
                return;
            }
            // Date / Time use the legacy triad (format + keystroke + validate). Number,
            // Percentage, Special and Arbitrary Mask do not have a validate counterpart,
            // so the format and keystroke are written verbatim from the field model.
            if (isDateField) {
                var patternArg = 'm/d/yy';
                var patternMatch = script.match(/AF(?:Date|Time)_Format(?:Ex)?\s*\(\s*"([^"]*)"\s*\)/i);
                if (patternMatch && patternMatch[1]) {
                    patternArg = patternMatch[1];
                }
                else if (isTimeField) {
                    patternArg = 'HH:MM';
                }
                var isTime = isTimeField || /AFTime_Format(?:Ex)?\s*\(/i.test(script);
                var ks = isTime
                    ? 'AFTime_KeystrokeEx("' + patternArg + '")'
                    : 'AFDate_KeystrokeEx("' + patternArg + '")';
                var validateScript = isTime
                    ? 'AFTime_Validate("' + patternArg + '")'
                    : 'AFDate_Validate("' + patternArg + '")';
                textbox.actions.format = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfJavaScriptAction */ .M7$(script);
                textbox.actions.keyPressed = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfJavaScriptAction */ .M7$(ks);
                textbox.actions.validate = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfJavaScriptAction */ .M7$(validateScript);
                return;
            }
            // Non-date path: only write the scripts the field model actually carries.
            // An unsupported / malformed script survives verbatim so a host can still
            // persist it; we never invent a keystroke or validate here.
            if (script) {
                textbox.actions.format = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfJavaScriptAction */ .M7$(script);
            }
            if (keystrokeScript) {
                textbox.actions.keyPressed = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfJavaScriptAction */ .M7$(keystrokeScript);
            }
        }
        catch (e) {
            // Ignore when PDF action surface is unavailable for the field instance.
        }
    };
    /**
     * Promotes loaded textbox to date field when AFDate/AFTime format script is present.
     *
     * @param {PdfTextBoxField} textBox - loaded PDF textbox
     * @param {PdfRenderedFields} formFields - rendered field payload
     * @returns {void}
     */
    FormFieldsBase.prototype.promoteDateTimeFromFormatAction = function (textBox, formFields) {
        var script = '';
        var keystroke = '';
        try {
            script = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .readActionScript */ .mA)(textBox.actions, 'format');
            keystroke = (0,_base_af_format__WEBPACK_IMPORTED_MODULE_4__/* .readActionScript */ .mA)(textBox.actions, 'keyPressed');
        }
        catch (e) {
            script = '';
            keystroke = '';
        }
        if (!script && !keystroke) {
            return;
        }
        var isAfDateTime = /AF(?:Date|Time)_Format(?:Ex)?\s*\(/i.test(script);
        if (isAfDateTime) {
            formFields.IsDateField = true;
            var isTimeOnly = /AFTime_Format(?:Ex)?\s*\(/i.test(script);
            formFields.DateFieldType = isTimeOnly ? 'time' : 'date';
        }
        var actions = {};
        if (script) {
            actions.format = { script: script };
        }
        if (keystroke) {
            actions.keyPressed = { script: keystroke };
        }
        formFields.Actions = actions;
    };
    FormFieldsBase.prototype.saveDropDownField = function (loadedPage, formFieldAttributes) {
        var dropdownListName = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.name) ? 'dropdownList' : formFieldAttributes.name;
        var dropDownListbounds = this.convertFieldBounds(formFieldAttributes);
        var rotationAngle = loadedPage.rotation;
        var isFieldRotated = false;
        if (formFieldAttributes.rotation !== 0) {
            isFieldRotated = true;
        }
        var fieldBounds = this.getBounds(dropDownListbounds, loadedPage.size.height, loadedPage.size.width, rotationAngle, isFieldRotated);
        var bound = { x: fieldBounds.X, y: fieldBounds.Y, width: fieldBounds.Width, height: fieldBounds.Height };
        var comboBox = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfComboBoxField */ .WTW(loadedPage, dropdownListName, bound);
        var hasUnicode = false;
        for (var i = 0; i < formFieldAttributes.option.length; i++) {
            var item = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfListFieldItem */ .eq(formFieldAttributes.option[parseInt(i.toString(), 10)].itemName, formFieldAttributes.option[parseInt(i.toString(), 10)].itemValue);
            comboBox.addItem(item);
            // eslint-disable-next-line
            var flag = /[^\u0000-\u007F]/.test(formFieldAttributes.option[parseInt(i.toString(), 10)].itemName);
            if (flag) {
                hasUnicode = true;
            }
        }
        comboBox.textAlignment = this.getTextAlignment(formFieldAttributes.textAlign);
        var pdfFontStyle = this.getFontStyle(formFieldAttributes);
        comboBox._dictionary.set('FontStyle', pdfFontStyle);
        var fontFamily = formFieldAttributes.fontFamily;
        comboBox.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .pa4(this.getFontFamily(fontFamily), this.convertPixelToPoint(formFieldAttributes.fontSize), pdfFontStyle);
        for (var i = 0; i < formFieldAttributes.option.length; i++) {
            var comboBoxText = formFieldAttributes.option[parseInt(i.toString(), 10)].itemName.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(comboBoxText)) {
                var textFont = this.pdfViewer.pdfRenderer.FallbackFontCollection;
                this.setFontAppearance(comboBoxText, formFieldAttributes.fontFamily, formFieldAttributes.fontSize, comboBox, textFont, hasUnicode, pdfFontStyle);
                break;
            }
        }
        if (comboBox.itemsCount > 0) {
            if (formFieldAttributes.selectedIndex.length > 0) {
                comboBox.selectedIndex = formFieldAttributes.selectedIndex[0];
            }
            else {
                comboBox.selectedIndex = 0;
            }
        }
        comboBox.required = formFieldAttributes.isRequired;
        comboBox.readOnly = formFieldAttributes.isReadonly;
        comboBox.visibility = this.getFormFieldsVisibility(formFieldAttributes.visibility);
        comboBox.backColor = { r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
            b: formFieldAttributes.backgroundColor.b };
        var isTransparentBg = formFieldAttributes.backgroundColor.a === 0 ? true : false;
        if (formFieldAttributes.backgroundColor.r === 0 && formFieldAttributes.backgroundColor.g === 0 &&
            formFieldAttributes.backgroundColor.b === 0 && formFieldAttributes.backgroundColor.a === 0) {
            comboBox.backColor = { r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
                b: formFieldAttributes.backgroundColor.b, isTransparent: isTransparentBg };
        }
        comboBox.borderColor = { r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
            b: formFieldAttributes.borderColor.b };
        var isTransparent = formFieldAttributes.borderColor.a === 0 ? true : false;
        // eslint-disable-next-line
        if (formFieldAttributes.borderColor.r == 0 && formFieldAttributes.borderColor.g == 0 &&
            // eslint-disable-next-line
            formFieldAttributes.borderColor.b == 0 && formFieldAttributes.borderColor.a == 0) {
            comboBox.borderColor = { r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
                b: formFieldAttributes.borderColor.b, isTransparent: isTransparent };
        }
        comboBox.border.width = formFieldAttributes.thickness;
        comboBox.color = { r: formFieldAttributes.fontColor.r, g: formFieldAttributes.fontColor.g, b: formFieldAttributes.fontColor.b };
        if (!isFieldRotated) {
            comboBox.rotate = this.getFormfieldRotation(loadedPage.rotation);
        }
        comboBox.toolTip = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.tooltip) ? '' : formFieldAttributes.tooltip;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.customData)) {
            var customData = JSON.stringify(formFieldAttributes.customData);
            comboBox._dictionary.set('CustomData', customData);
        }
        return comboBox;
    };
    FormFieldsBase.prototype.SaveCheckBoxField = function (loadedPage, formFieldAttributes) {
        var checkboxFieldName = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.name) || formFieldAttributes.name === '' ?
            'checkboxField' : formFieldAttributes.name;
        var checkBounds = this.convertFieldBounds(formFieldAttributes);
        var rotationAngle = loadedPage.rotation;
        var isFieldRotated = false;
        if (formFieldAttributes.rotation !== 0) {
            isFieldRotated = true;
        }
        var fieldBounds = this.getBounds(checkBounds, loadedPage.size.height, loadedPage.size.width, rotationAngle, isFieldRotated);
        var bound = { x: fieldBounds.X, y: fieldBounds.Y, width: fieldBounds.Width, height: fieldBounds.Height };
        //Create a new Check box field
        var checkBoxField = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfCheckBoxField */ .mOA(checkboxFieldName, bound, loadedPage);
        checkBoxField.readOnly = formFieldAttributes.isReadonly;
        checkBoxField.required = formFieldAttributes.isRequired;
        checkBoxField.checked = formFieldAttributes.isChecked;
        checkBoxField.visibility = this.getFormFieldsVisibility(formFieldAttributes.visibility);
        checkBoxField.exportValue = formFieldAttributes.value;
        checkBoxField.backColor = { r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
            b: formFieldAttributes.backgroundColor.b };
        if (formFieldAttributes.backgroundColor.r === 0 && formFieldAttributes.backgroundColor.g === 0 &&
            formFieldAttributes.backgroundColor.b === 0 && formFieldAttributes.backgroundColor.a === 0) {
            checkBoxField.backColor = { r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
                b: formFieldAttributes.backgroundColor.b, isTransparent: true };
        }
        checkBoxField.borderColor = { r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
            b: formFieldAttributes.borderColor.b };
        if (formFieldAttributes.borderColor.r === 0 && formFieldAttributes.borderColor.g === 0 && formFieldAttributes.borderColor.b === 0
            && formFieldAttributes.borderColor.a === 0) {
            checkBoxField.borderColor = { r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
                b: formFieldAttributes.borderColor.b, isTransparent: true };
        }
        checkBoxField.border.width = formFieldAttributes.thickness;
        checkBoxField.toolTip = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.tooltip) ? '' : formFieldAttributes.tooltip;
        if (!isFieldRotated) {
            checkBoxField.rotate = this.getFormfieldRotation(loadedPage.rotation);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.customData)) {
            var customData = JSON.stringify(formFieldAttributes.customData);
            checkBoxField._dictionary.set('CustomData', customData);
        }
        return checkBoxField;
    };
    FormFieldsBase.prototype.saveListBoxField = function (loadedPage, formFieldAttributes) {
        var listBoxName = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.name) ? 'listBox' : formFieldAttributes.name;
        var listBounds = this.convertFieldBounds(formFieldAttributes);
        var rotationAngle = loadedPage.rotation;
        var isFieldRotated = false;
        if (formFieldAttributes.rotation !== 0) {
            isFieldRotated = true;
        }
        var fieldBounds = this.getBounds(listBounds, loadedPage.size.height, loadedPage.size.width, rotationAngle, isFieldRotated);
        var bound = { x: fieldBounds.X, y: fieldBounds.Y, width: fieldBounds.Width, height: fieldBounds.Height };
        var listBox = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfListBoxField */ .i5t(loadedPage, listBoxName, bound);
        var flag = false;
        var hasUnicode = false;
        for (var i = 0; i < formFieldAttributes.option.length; i++) {
            var item = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfListFieldItem */ .eq(formFieldAttributes.option[parseInt(i.toString(), 10)].itemName, formFieldAttributes.option[parseInt(i.toString(), 10)].itemValue);
            listBox.addItem(item);
            // eslint-disable-next-line
            var unicode = /[^\u0000-\u007F]/.test(formFieldAttributes.option[parseInt(i.toString(), 10)].itemName);
            if (unicode) {
                hasUnicode = true;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item && item._dictionary && !flag)) {
                item.textAlignment = this.getTextAlignment(formFieldAttributes.textAlign);
                flag = true;
            }
        }
        if (listBox.itemsCount > 0) {
            var count = formFieldAttributes.selectedIndex.length;
            if (Array.isArray(formFieldAttributes.selectedIndex) && count > 0) {
                if (count === 1) {
                    listBox.selectedIndex = formFieldAttributes.selectedIndex[0];
                }
                else {
                    var selectedIndexes = [];
                    for (var j = 0; j < count; j++) {
                        selectedIndexes.push(formFieldAttributes.selectedIndex[parseInt(j.toString(), 10)]);
                    }
                    listBox.selectedIndex = selectedIndexes;
                }
            }
            else {
                listBox.selectedIndex = 0;
            }
        }
        listBox.textAlignment = this.getTextAlignment(formFieldAttributes.textAlign);
        listBox.multiSelect = true;
        listBox.backColor = { r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
            b: formFieldAttributes.backgroundColor.b };
        if (formFieldAttributes.backgroundColor.r === 0 && formFieldAttributes.backgroundColor.g === 0 &&
            formFieldAttributes.backgroundColor.b === 0 && formFieldAttributes.backgroundColor.a === 0) {
            listBox.backColor = { r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
                b: formFieldAttributes.backgroundColor.b, isTransparent: true };
        }
        listBox.borderColor = { r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
            b: formFieldAttributes.borderColor.b };
        // eslint-disable-next-line
        if (formFieldAttributes.borderColor.r == 0 && formFieldAttributes.borderColor.g == 0 &&
            // eslint-disable-next-line
            formFieldAttributes.borderColor.b == 0 && formFieldAttributes.borderColor.a == 0) {
            listBox.borderColor = { r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
                b: formFieldAttributes.borderColor.b, isTransparent: true };
        }
        listBox.color = { r: formFieldAttributes.fontColor.r, g: formFieldAttributes.fontColor.g, b: formFieldAttributes.fontColor.b };
        listBox.border.width = formFieldAttributes.thickness;
        var pdfFontStyle = this.getFontStyle(formFieldAttributes);
        listBox._dictionary.set('FontStyle', pdfFontStyle);
        var fontFamily = formFieldAttributes.fontFamily;
        listBox.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .pa4(this.getFontFamily(fontFamily), this.convertPixelToPoint(formFieldAttributes.fontSize), pdfFontStyle);
        for (var i = 0; i < formFieldAttributes.option.length; i++) {
            var listBoxText = formFieldAttributes.option[parseInt(i.toString(), 10)].itemName.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxText)) {
                var textFont = this.pdfViewer.pdfRenderer.FallbackFontCollection;
                this.setFontAppearance(listBoxText, formFieldAttributes.fontFamily, formFieldAttributes.fontSize, listBox, textFont, hasUnicode, pdfFontStyle);
                break;
            }
        }
        listBox.readOnly = formFieldAttributes.isReadonly;
        listBox.required = formFieldAttributes.isRequired;
        listBox.visibility = this.getFormFieldsVisibility(formFieldAttributes.visibility);
        listBox.toolTip = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.tooltip) ? '' : formFieldAttributes.tooltip;
        if (!isFieldRotated) {
            listBox.rotate = this.getFormfieldRotation(loadedPage.rotation);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.customData)) {
            var customData = JSON.stringify(formFieldAttributes.customData);
            listBox._dictionary.set('CustomData', customData);
        }
        return listBox;
    };
    FormFieldsBase.prototype.saveRadioButtonField = function (formFieldAttributes) {
        var loadedPage = this.formFieldLoadedDocument.getPage(formFieldAttributes.pageNumber - 1);
        var fieldName = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.radiobuttonItem[0].name) ? 'radiobuttonField' : formFieldAttributes.radiobuttonItem[0].name;
        var field = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRadioButtonListField */ .uCU(loadedPage, fieldName);
        var selectedIndex = 0;
        var isSelectedItem = false;
        var isReadOnly = false;
        var isRequired = false;
        for (var i = 0; i < formFieldAttributes.radiobuttonItem.length; i++) {
            var radiobuttonItem = formFieldAttributes.radiobuttonItem[parseInt(i.toString(), 10)];
            var page = this.formFieldLoadedDocument.getPage(radiobuttonItem.pageNumber - 1);
            var radioButtonName = !((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(radiobuttonItem.value) || radiobuttonItem.value === '') ? radiobuttonItem.value : fieldName;
            var rotationAngle = this.getRotateAngle(page.rotation);
            var bounds = this.convertFieldBounds(radiobuttonItem);
            var isFieldRotated = false;
            if (formFieldAttributes.rotation !== 0) {
                isFieldRotated = true;
            }
            var fieldBounds = this.getBounds(bounds, page.size.height, page.size.width, rotationAngle, isFieldRotated);
            var bound = { x: fieldBounds.X, y: fieldBounds.Y, width: fieldBounds.Width, height: fieldBounds.Height };
            var radioButtonItem = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRadioButtonListItem */ .lhw(radioButtonName, bound, page);
            if (!isFieldRotated) {
                radioButtonItem.rotate = this.getFormfieldRotation(page.rotation);
            }
            if (radiobuttonItem.isReadonly) {
                isReadOnly = true;
            }
            if (radiobuttonItem.isRequired) {
                isRequired = true;
            }
            radioButtonItem.borderColor = { r: radiobuttonItem.borderColor.r, g: radiobuttonItem.borderColor.g,
                b: radiobuttonItem.borderColor.b };
            // eslint-disable-next-line
            if (radiobuttonItem.borderColor.r == 0 && radiobuttonItem.borderColor.g == 0 &&
                // eslint-disable-next-line
                radiobuttonItem.borderColor.b == 0 && radiobuttonItem.borderColor.a == 0) {
                radioButtonItem.borderColor = { r: radiobuttonItem.borderColor.r, g: radiobuttonItem.borderColor.g,
                    b: radiobuttonItem.borderColor.b, isTransparent: true };
            }
            radioButtonItem.border.width = radiobuttonItem.thickness;
            radioButtonItem.backColor = { r: radiobuttonItem.backgroundColor.r, g: radiobuttonItem.backgroundColor.g,
                b: radiobuttonItem.backgroundColor.b };
            if (radiobuttonItem.backgroundColor.r === 0 && radiobuttonItem.backgroundColor.g === 0 &&
                radiobuttonItem.backgroundColor.b === 0 && radiobuttonItem.backgroundColor.a === 0) {
                radioButtonItem.backColor = { r: radiobuttonItem.backgroundColor.r, g: radiobuttonItem.backgroundColor.g,
                    b: radiobuttonItem.backgroundColor.b, isTransparent: true };
            }
            radioButtonItem.visibility = this.getFormFieldsVisibility(radiobuttonItem.visibility);
            field.add(radioButtonItem);
            var selectedRadios = formFieldAttributes.radiobuttonItem
                .filter(function (item) { return item.isUnisonSelected === true; });
            if (selectedRadios.length > 0) {
                field.allowUnisonSelection = true;
            }
            if (radiobuttonItem.isSelected) {
                selectedIndex = i;
                isSelectedItem = true;
            }
        }
        field.readOnly = isReadOnly;
        field.required = isRequired;
        field.toolTip = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.tooltip) ? '' : formFieldAttributes.tooltip;
        if (isSelectedItem) {
            field.selectedIndex = selectedIndex;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.radiobuttonItem[0].customData)) {
            var customData = JSON.stringify(formFieldAttributes.radiobuttonItem[0].customData);
            field._dictionary.set('CustomData', customData);
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.customData)) {
            var customData = JSON.stringify(formFieldAttributes.customData);
            field._dictionary.set('CustomData', customData);
        }
        return field;
    };
    FormFieldsBase.prototype.saveSignatureField = function (loadedPage, formFieldAttributes) {
        var signatureFieldName = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.name) ? 'signatureField' : formFieldAttributes.name;
        var signatureFieldBounds = this.convertFieldBounds(formFieldAttributes);
        var rotationAngle = loadedPage.rotation;
        var isFieldRotated = false;
        if (formFieldAttributes.rotation !== 0) {
            isFieldRotated = true;
        }
        var fieldBounds = this.getBounds(signatureFieldBounds, loadedPage.size.height, loadedPage.size.width, rotationAngle, isFieldRotated);
        var bound = { x: fieldBounds.X, y: fieldBounds.Y, width: fieldBounds.Width, height: fieldBounds.Height };
        var signatureField = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfSignatureField */ .Njn(loadedPage, signatureFieldName, bound);
        //let page: PdfPage = signatureField.page;
        signatureField.toolTip = formFieldAttributes.tooltip;
        signatureField.required = formFieldAttributes.isRequired;
        signatureField.readOnly = formFieldAttributes.isReadonly;
        if (formFieldAttributes.formFieldAnnotationType === 'InitialField') {
            signatureField._dictionary.set('InitialField', true);
        }
        var isTransparentBG = formFieldAttributes.backgroundColor.a === 0 ? true : false;
        if (formFieldAttributes.value === '') {
            signatureField.backColor = { r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
                b: formFieldAttributes.backgroundColor.b };
            if (formFieldAttributes.backgroundColor.r === 0 && formFieldAttributes.backgroundColor.g === 0 &&
                formFieldAttributes.backgroundColor.b === 0 && formFieldAttributes.backgroundColor.a === 0) {
                signatureField.backColor = { r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
                    b: formFieldAttributes.backgroundColor.b, isTransparent: isTransparentBG };
            }
        }
        signatureField.borderColor = { r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
            b: formFieldAttributes.borderColor.b };
        var isTransparent = formFieldAttributes.borderColor.a === 0 ? true : false;
        if (formFieldAttributes.borderColor.r === 0 && formFieldAttributes.borderColor.g === 0 &&
            formFieldAttributes.borderColor.b === 0 && formFieldAttributes.borderColor.a === 0) {
            signatureField.borderColor = { r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
                b: formFieldAttributes.borderColor.b, isTransparent: isTransparent };
        }
        signatureField.border.width = formFieldAttributes.thickness;
        if (formFieldAttributes.visibility === 'hidden') {
            signatureField.visible = false;
        }
        else if (formFieldAttributes.visibility === 'visible') {
            signatureField.visible = true;
        }
        if (formFieldAttributes.signatureType === 'Text') {
            this.drawDesignerFieldFreeTextAnnotations(signatureField, signatureFieldName, formFieldAttributes);
        }
        else if (formFieldAttributes.signatureType === 'Image') {
            this.drawDesignerFieldImage(signatureField, signatureFieldName, formFieldAttributes);
        }
        else if (formFieldAttributes.signatureType === 'Path' || formFieldAttributes.signatureType === 'Draw') {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.value) && formFieldAttributes.value !== '') {
                this.drawDesignerFieldPath(signatureField, signatureFieldName, formFieldAttributes);
            }
        }
        if (!isFieldRotated) {
            signatureField.rotate = this.getFormfieldRotation(loadedPage.rotation);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.customData)) {
            var customData = JSON.stringify(formFieldAttributes.customData);
            signatureField._dictionary.set('CustomData', customData);
        }
        return signatureField;
    };
    FormFieldsBase.prototype.drawDesignerFieldFreeTextAnnotations = function (signatureField, currentFieldName, formFieldAttributes) {
        var boundsObjects = { X: formFieldAttributes.signatureBound.x, Y: formFieldAttributes.signatureBound.y,
            Width: formFieldAttributes.signatureBound.width, Height: formFieldAttributes.signatureBound.height };
        var page = signatureField.page;
        var pageRotationAngle = page.rotation;
        var zoomvalue = formFieldAttributes.zoomValue;
        var signBounds = { X: this.convertPixelToPoint(boundsObjects.X / zoomvalue),
            Y: this.convertPixelToPoint(boundsObjects.Y / zoomvalue), Width: this.convertPixelToPoint(boundsObjects.Width / zoomvalue),
            Height: this.convertPixelToPoint(boundsObjects.Height / zoomvalue) };
        var isFieldRotated = false;
        if (formFieldAttributes.rotation !== 0) {
            isFieldRotated = true;
        }
        signBounds = this.getBounds(signBounds, page.size.height, page.size.width, pageRotationAngle, isFieldRotated);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes)) {
            var left = signBounds.X;
            var top_5 = signBounds.Y;
            var width = signBounds.Width;
            var height = signBounds.Height;
            var freeTextBounds = { X: left, Y: top_5, Width: width, Height: height };
            var annotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFreeTextAnnotation */ .Bik({ x: left, y: top_5, width: width, height: height });
            annotation.setAppearance(true);
            annotation._dictionary.set('T', currentFieldName);
            var font = formFieldAttributes.fontSize;
            var fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.helvetica;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.fontFamily)) {
                fontFamilyEnum = this.getFontFamily(formFieldAttributes.fontFamily);
            }
            var fontStyle = this.getFontStyle(formFieldAttributes);
            // eslint-disable-next-line
            var hasUnicode = /[^\u0000-\u007F]/.test(formFieldAttributes.value);
            if (hasUnicode) {
                annotation.font = this.getTrueFont(this.convertPixelToPoint(font), fontStyle);
            }
            else {
                annotation.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .pa4(fontFamilyEnum, this.convertPixelToPoint(formFieldAttributes.fontSize), fontStyle);
            }
            annotation.text = formFieldAttributes.value;
            this.setFontSize(this.convertPixelToPoint(font), annotation.font, formFieldAttributes.value, freeTextBounds, fontFamilyEnum, fontStyle);
            annotation.border.width = 0;
            annotation.textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextAlignment */ .P4W.center;
            annotation.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.print;
            if (formFieldAttributes.visibility === 'hidden') {
                annotation.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.hidden;
            }
            if (!isFieldRotated) {
                annotation.rotationAngle = Math.abs(this.getRotateAngle(page.rotation));
            }
            annotation.setValues('AnnotationType', 'Signature');
            annotation.setAppearance(true);
            page.annotations.add(annotation);
        }
    };
    FormFieldsBase.prototype.drawDesignerFieldImage = function (signatureField, currentFieldName, formFieldAttributes) {
        var boundsObjects = { X: formFieldAttributes.signatureBound.x, Y: formFieldAttributes.signatureBound.y,
            Width: formFieldAttributes.signatureBound.width, Height: formFieldAttributes.signatureBound.height };
        var page = signatureField.page;
        var pageRotationAngle = page.rotation;
        var zoomvalue = formFieldAttributes.zoomValue;
        var signBounds = { X: this.convertPixelToPoint(boundsObjects.X / zoomvalue),
            Y: this.convertPixelToPoint(boundsObjects.Y / zoomvalue), Width: this.convertPixelToPoint(boundsObjects.Width / zoomvalue),
            Height: this.convertPixelToPoint(boundsObjects.Height / zoomvalue) };
        var isFieldRotated = false;
        if (formFieldAttributes.rotation !== 0) {
            isFieldRotated = true;
        }
        signBounds = this.getBounds(signBounds, page.size.height, page.size.width, pageRotationAngle, isFieldRotated);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes)) {
            var left = signBounds.X;
            var top_6 = signBounds.Y;
            var width = signBounds.Width;
            var height = signBounds.Height;
            var imageUrl = (formFieldAttributes.value.toString()).split(',')[1];
            var rubberStampAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRubberStampAnnotation */ .tLx({ x: left, y: top_6, width: width, height: height });
            var bitmap = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBitmap */ .evC(imageUrl);
            var bounds = {
                x: 0,
                y: 0,
                width: width,
                height: height
            };
            rubberStampAnnotation.appearance.normal.graphics.drawImage(bitmap, bounds);
            if (!isFieldRotated) {
                rubberStampAnnotation.rotationAngle = Math.abs(this.getRotateAngle(page.rotation));
            }
            rubberStampAnnotation._dictionary.set('T', currentFieldName);
            rubberStampAnnotation.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.print;
            if (formFieldAttributes.visibility === 'hidden') {
                rubberStampAnnotation.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.hidden;
            }
            page.annotations.add(rubberStampAnnotation);
        }
    };
    FormFieldsBase.prototype.drawDesignerFieldPath = function (signatureField, currentFieldName, formFieldAttributes) {
        var stampObjects = JSON.parse(formFieldAttributes.value);
        var boundsObjects = { X: formFieldAttributes.signatureBound.x, Y: formFieldAttributes.signatureBound.y,
            Width: formFieldAttributes.signatureBound.width, Height: formFieldAttributes.signatureBound.height };
        var page = signatureField.page;
        var pageRotationAngle = page.rotation;
        var zoomvalue = formFieldAttributes.zoomValue;
        var signBounds = { X: this.convertPixelToPoint(boundsObjects.X / zoomvalue),
            Y: this.convertPixelToPoint(boundsObjects.Y / zoomvalue), Width: this.convertPixelToPoint(boundsObjects.Width / zoomvalue),
            Height: this.convertPixelToPoint(boundsObjects.Height / zoomvalue) };
        var isFieldRotated = false;
        if (formFieldAttributes.rotation !== 0) {
            isFieldRotated = true;
        }
        signBounds = this.getBounds(signBounds, page.size.height, page.size.width, pageRotationAngle, false);
        var annotationRenderer = new _index__WEBPACK_IMPORTED_MODULE_2__/* .AnnotationRenderer */ .$SC(this.pdfViewer, this.pdfViewerBase);
        var pageRotateAngle = annotationRenderer.getInkRotateAngle(page.rotation.toString());
        var fieldRotateAngle = isFieldRotated
            ? formFieldAttributes.rotation : 0;
        var rotationAngle = pageRotateAngle + fieldRotateAngle;
        var pageNumber = 0;
        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
            if (page === this.formFieldLoadedDocument.getPage(k)) {
                break;
            }
            pageNumber++;
        }
        // Need to check and implement the logic of skia sharp to reduced the ink annotation thickness
        if (stampObjects.length > 0) {
            var left = signBounds.X;
            var top_7 = signBounds.Y;
            var width = signBounds.Width;
            var height = signBounds.Height;
            var minimumX = -1;
            var minimumY = -1;
            var maximumX = -1;
            var maximumY = -1;
            var drawingPath = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfPath */ .Qes();
            for (var p = 0; p < stampObjects.length; p++) {
                var val = stampObjects[parseInt(p.toString(), 10)];
                drawingPath.addLine({ x: val.x, y: val.y }, { x: 0, y: 0 });
            }
            var rotatedPath = annotationRenderer.getRotatedPathForMinMax(drawingPath._points, rotationAngle);
            for (var k = 0; k < rotatedPath.points.length; k += 2) {
                var value = rotatedPath.points[parseInt(k.toString(), 10)];
                if (minimumX === -1) {
                    minimumX = value[0];
                    minimumY = value[1];
                    maximumX = value[0];
                    maximumY = value[1];
                }
                else {
                    var point1 = value[0];
                    var point2 = value[1];
                    if (minimumX >= point1) {
                        minimumX = point1;
                    }
                    if (minimumY >= point2) {
                        minimumY = point2;
                    }
                    if (maximumX <= point1) {
                        maximumX = point1;
                    }
                    if (maximumY <= point2) {
                        maximumY = point2;
                    }
                }
            }
            var newDifferenceX = (maximumX - minimumX) / width;
            var newDifferenceY = (maximumY - minimumY) / height;
            var linePoints = [];
            var isNewValues = 0;
            var pageHeight = this.formFieldLoadedDocument.getPage(pageNumber).size.height;
            if (rotationAngle !== 0) {
                for (var j = 0; j < stampObjects.length; j++) {
                    var value = stampObjects[parseInt(j.toString(), 10)];
                    var path = value.command.toString();
                    if (path === 'M' && j !== 0) {
                        isNewValues = j;
                        break;
                    }
                    linePoints.push({ x: parseFloat(value.x.toString()), y: parseFloat(value.y.toString()) });
                }
                var rotatedPoints = annotationRenderer.getRotatedPath(linePoints, rotationAngle);
                linePoints = [];
                for (var z = 0; z < rotatedPoints._points.length; z += 2) {
                    var rotatedPoint = rotatedPoints._points[parseInt(z.toString(), 10)];
                    linePoints.push({
                        x: (rotatedPoint.x - minimumX) / newDifferenceX + left,
                        y: pageHeight - (rotatedPoint.y - minimumY) / newDifferenceY - top_7
                    });
                }
            }
            else {
                for (var k = 0; k < stampObjects.length; k++) {
                    var value = stampObjects[parseInt(k.toString(), 10)];
                    var path = value.command.toString();
                    if (path === 'M' && k !== 0) {
                        isNewValues = k;
                        break;
                    }
                    var newX = ((parseFloat(value.y.toString()) - minimumY) / newDifferenceY);
                    linePoints.push({
                        x: ((parseFloat(value.x.toString()) - minimumX) / newDifferenceX) + left,
                        y: pageHeight - newX - top_7
                    });
                }
            }
            var inkAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfInkAnnotation */ .WBW({ x: left, y: top_7, width: width, height: height }, linePoints);
            inkAnnotation.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.print;
            if (formFieldAttributes.visibility === 'hidden') {
                inkAnnotation.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.hidden;
            }
            inkAnnotation.bounds = { x: signBounds.X, y: signBounds.Y, width: signBounds.Width, height: signBounds.Height };
            inkAnnotation.border.width = 0;
            inkAnnotation.color = { r: 0, g: 0, b: 0 };
            inkAnnotation.setValues('annotationSignature', 'annotationSignature');
            linePoints = [];
            if (isNewValues > 0) {
                if (rotationAngle !== 0) {
                    var pathCollection = [];
                    for (var t = isNewValues; t < stampObjects.length; t++) {
                        var value = stampObjects[parseInt(t.toString(), 10)];
                        var path = value.command.toString();
                        if (path === 'M' && t !== isNewValues) {
                            pathCollection.push(linePoints);
                            linePoints = [];
                        }
                        linePoints.push({
                            x: parseFloat(value.x.toString()),
                            y: parseFloat(value.y.toString())
                        });
                    }
                    if (linePoints.length > 0) {
                        pathCollection.push(linePoints);
                    }
                    // Process each additional stroke: rotate then normalize
                    for (var w = 0; w < pathCollection.length; w++) {
                        var pointsCollections = pathCollection[parseInt(w.toString(), 10)];
                        linePoints = [];
                        if (pointsCollections.length > 0) {
                            var rotatedPoints = annotationRenderer.getRotatedPath(pointsCollections, rotationAngle);
                            for (var z = 0; z < rotatedPoints._points.length; z += 2) {
                                var rotatedPoint = rotatedPoints._points[parseInt(z.toString(), 10)];
                                linePoints.push({
                                    x: (rotatedPoint.x - minimumX) / newDifferenceX + left,
                                    y: pageHeight - (rotatedPoint.y - minimumY) / newDifferenceY - top_7
                                });
                            }
                            inkAnnotation.inkPointsCollection.push(linePoints);
                        }
                    }
                }
                else {
                    // Non-rotated case: collect and normalize directly
                    for (var r = 0; r < stampObjects.length; r++) {
                        var value = stampObjects[parseInt(r.toString(), 10)];
                        var path = value.command.toString();
                        if (path === 'M' && r !== 0) {
                            inkAnnotation.inkPointsCollection.push(linePoints);
                            linePoints = [];
                        }
                        var newX = ((parseFloat(value.y.toString()) - minimumY) / newDifferenceY);
                        linePoints.push({
                            x: ((parseFloat(value.x.toString()) - minimumX) / newDifferenceX) + left,
                            y: pageHeight - newX - top_7
                        });
                    }
                    if (linePoints.length > 0) {
                        inkAnnotation.inkPointsCollection.push(linePoints);
                    }
                }
            }
            inkAnnotation._dictionary.set('T', currentFieldName);
            inkAnnotation.setAppearance(true);
            inkAnnotation.rotationAngle = Math.abs(this.getRotateAngle(page.rotation));
            this.formFieldLoadedDocument.getPage(pageNumber).annotations.add(inkAnnotation);
        }
    };
    FormFieldsBase.prototype.setFontSize = function (fontSize, font, text, freeTextBounds, fontFamilyEnum, fontStyle) {
        var minimumFontSize = 0.25;
        font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .pa4(fontFamilyEnum, fontSize, fontStyle);
        do {
            fontSize = fontSize - 0.001;
            font._size = fontSize;
            if (fontSize < minimumFontSize) {
                font._size = minimumFontSize;
                break;
            }
            var sizeF = font.measureString(text);
            if (sizeF.width < freeTextBounds.Width && sizeF.height < freeTextBounds.Height) {
                font._size = fontSize;
                break;
            }
        } while (fontSize > minimumFontSize);
    };
    FormFieldsBase.prototype.getTrueFont = function (fontSize, fontStyle) {
        var font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTrueTypeFont */ .We$(this.pdfViewer.getArialFontValue(), this.convertPixelToPoint(fontSize), fontStyle);
        return font;
    };
    FormFieldsBase.prototype.convertFieldBounds = function (formFieldAttributes) {
        var zoomValue = formFieldAttributes.zoomValue;
        var lineBound = formFieldAttributes.lineBound;
        return { X: this.convertPixelToPoint(lineBound.X / zoomValue),
            Y: this.convertPixelToPoint(lineBound.Y / zoomValue),
            Width: this.convertPixelToPoint(lineBound.Width / zoomValue),
            Height: this.convertPixelToPoint(lineBound.Height / zoomValue) };
    };
    FormFieldsBase.prototype.getFontFamily = function (font) {
        var fontFamily = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.helvetica;
        switch (font) {
            case 'Courier':
                fontFamily = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.courier;
                break;
            case 'Times New Roman':
                fontFamily = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.timesRoman;
                break;
            case 'Symbol':
                fontFamily = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.symbol;
                break;
            case 'ZapfDingbats':
                fontFamily = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.zapfDingbats;
                break;
        }
        return fontFamily;
    };
    //Need to calculate bound for all rotation
    FormFieldsBase.prototype.getBounds = function (bounds, pageHeight, pageWidth, pageRotation, isFieldRotated) {
        var bound = { X: 0, Y: 0, Width: 0, Height: 0 };
        if (pageRotation === 0) {
            bound = { X: bounds.X, Y: bounds.Y, Width: bounds.Width, Height: bounds.Height };
        }
        else if (pageRotation === 1) {
            if (isFieldRotated) {
                bound = { X: bounds.Y - (bounds.Width / 2 - bounds.Height / 2),
                    Y: pageHeight - bounds.X - bounds.Height - (bounds.Width / 2 - bounds.Height / 2),
                    Width: bounds.Width, Height: bounds.Height };
            }
            else {
                bound = { X: bounds.Y, Y: pageHeight - bounds.X - bounds.Width, Width: bounds.Height, Height: bounds.Width };
            }
        }
        else if (pageRotation === 2) {
            bound = { X: pageWidth - bounds.X - bounds.Width, Y: pageHeight - bounds.Y - bounds.Height,
                Width: bounds.Width, Height: bounds.Height };
        }
        else if (pageRotation === 3) {
            if (isFieldRotated) {
                bound = { X: pageWidth - bounds.Y - bounds.Height - (bounds.Width / 2 - bounds.Height / 2),
                    Y: bounds.X + (bounds.Width / 2 - bounds.Height / 2), Width: bounds.Width, Height: bounds.Height };
            }
            else {
                bound = { X: pageWidth - bounds.Y - bounds.Height, Y: bounds.X, Width: bounds.Height, Height: bounds.Width };
            }
        }
        return bound;
    };
    FormFieldsBase.prototype.getFormfieldRotation = function (rotation) {
        var angle = 0;
        switch (rotation) {
            case 1:
                angle = 90;
                break;
            case 2:
                angle = 180;
                break;
            case 3:
                angle = 270;
                break;
            case 4:
                angle = 360;
                break;
        }
        return angle;
    };
    //Need to check the form field textAlignment property
    FormFieldsBase.prototype.getTextAlignment = function (alignment) {
        var textAlignment;
        switch (alignment.toLowerCase()) {
            case 'left':
                textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextAlignment */ .P4W.left;
                break;
            case 'right':
                textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextAlignment */ .P4W.right;
                break;
            case 'center':
                textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextAlignment */ .P4W.center;
                break;
            case 'justify':
                textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextAlignment */ .P4W.justify;
                break;
        }
        return textAlignment;
    };
    //Need to check the form field visibility property
    FormFieldsBase.prototype.getFormFieldsVisibility = function (visibility) {
        var fieldVisibility;
        switch (visibility) {
            case 'visible':
                fieldVisibility = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFormFieldVisibility */ .pwL.visible;
                break;
            case 'hidden':
                fieldVisibility = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFormFieldVisibility */ .pwL.hidden;
                break;
            case 'visibleNotPrintable':
                fieldVisibility = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFormFieldVisibility */ .pwL.visibleNotPrintable;
                break;
            case 'hiddenPrintable':
                fieldVisibility = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFormFieldVisibility */ .pwL.hiddenPrintable;
                break;
        }
        return fieldVisibility;
    };
    FormFieldsBase.prototype.getFontStyle = function (formFieldAttributes) {
        var fontStyle;
        fontStyle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.regular;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes)) {
            var fontModel = formFieldAttributes.font;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontModel)) {
                if (fontModel.isBold) {
                    fontStyle |= _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.bold;
                }
                if (fontModel.isItalic) {
                    fontStyle |= _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.italic;
                }
                if (fontModel.isUnderline) {
                    fontStyle |= _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.underline;
                }
                if (fontModel.isStrikeout) {
                    fontStyle |= _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.strikeout;
                }
            }
        }
        return fontStyle;
    };
    FormFieldsBase.prototype.convertPixelToPoint = function (value) {
        return (value * 72 / 96);
    };
    FormFieldsBase.prototype.convertPointtoPixel = function (value) {
        return (value * 96 / 72);
    };
    FormFieldsBase.prototype.fontConvert = function (font, field) {
        var fontKey = field.itemAt(0) && field.itemAt(0)._obtainFontDetails() && field.itemAt(0)._obtainFontDetails().name;
        var fontFamily = this.getFontFamilyString(font.fontFamily, this.formFieldLoadedDocument.form, fontKey).toString();
        return {
            Bold: font.isBold,
            FontFamily: fontFamily,
            Height: font.height,
            Italic: font.isItalic,
            Name: fontFamily,
            Size: font.size,
            Strikeout: font.isStrikeout,
            Underline: font.isUnderline,
            Style: font.style
        };
    };
    FormFieldsBase.prototype.parseFontStyle = function (numberValue, fontObject) {
        if ((numberValue & _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.underline) > 0) {
            fontObject.Underline = true;
        }
        if ((numberValue & _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.strikeout) > 0) {
            fontObject.Strikeout = true;
        }
        if ((numberValue & _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.bold) > 0) {
            fontObject.Bold = true;
        }
        if ((numberValue & _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xKJ.italic) > 0) {
            fontObject.Italic = true;
        }
        return fontObject;
    };
    /**
     * @private
     * @returns {void}
     */
    FormFieldsBase.prototype.GetFormFields = function () {
        this.PdfRenderedFormFields = [];
        var loadedForm = this.formFieldLoadedDocument.form;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(loadedForm) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(loadedForm._fields)) {
            loadedForm.orderFormFields();
            for (var i = 0; i < loadedForm.count; i++) {
                var field = loadedForm.fieldAt(i);
                var page = field.page;
                var pageNumber = 0;
                for (var j = 0; j < this.formFieldLoadedDocument.pageCount; j++) {
                    if (page === this.formFieldLoadedDocument.getPage(j)) {
                        break;
                    }
                    pageNumber++;
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(field.page)) {
                    if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextBoxField */ .PXB) {
                        var textBox = field;
                        if (textBox.itemsCount > 0) {
                            this.addTextBoxFieldItems(textBox);
                        }
                        else {
                            this.addTextBoxField(textBox, pageNumber, textBox.bounds, null);
                        }
                    }
                    else if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfComboBoxField */ .WTW) {
                        var comboBoxField = loadedForm.fieldAt(i);
                        if (comboBoxField._kidsCount > 1) {
                            this.addComboBoxFieldItems(comboBoxField);
                        }
                        else {
                            this.addComboBoxField(comboBoxField, pageNumber);
                        }
                    }
                    else if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfCheckBoxField */ .mOA) {
                        var checkbox = field;
                        if (checkbox.itemsCount > 1) {
                            this.addCheckBoxFieldItems(checkbox);
                        }
                        else {
                            this.addCheckBoxField(checkbox, pageNumber, checkbox, null);
                        }
                    }
                    else if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfListBoxField */ .i5t) {
                        var listBoxField = field;
                        if (listBoxField._kidsCount > 1) {
                            this.addListBoxFieldItems(listBoxField);
                        }
                        else {
                            this.addListBoxField(listBoxField, pageNumber);
                        }
                    }
                    else if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRadioButtonListField */ .uCU) {
                        for (var i_2 = 0; i_2 < field.itemsCount; i_2++) {
                            var item = field.itemAt(i_2);
                            if (item) {
                                var page_1 = item.page;
                                if (page_1) {
                                    this.addRadioButtonField(item, page_1._pageIndex, field.name);
                                }
                            }
                        }
                    }
                    else if (loadedForm.fieldAt(i) instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfSignatureField */ .Njn) {
                        var signatureField = loadedForm.fieldAt(i);
                        if (signatureField.isSigned && this.showDigitalSignatureAppearance) {
                            this.mIsDigitalSignaturePresent = true;
                            signatureField.flatten = true;
                        }
                        else if (!signatureField.isSigned || !this.hideEmptyDigitalSignatureFields) {
                            if (signatureField.itemsCount > 0) {
                                this.addSigntureFieldItems(signatureField);
                            }
                            else {
                                this.addSignatureField(signatureField, pageNumber, signatureField);
                            }
                        }
                    }
                    else if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeField */ .fzK) {
                        var barcodeField = field;
                        if (barcodeField.itemsCount > 0) {
                            this.addBarcodeFieldItems(barcodeField);
                        }
                        else {
                            this.addBarcodeField(barcodeField, pageNumber);
                        }
                    }
                    else if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonField */ .ZLj) {
                        var buttonField = field;
                        if (buttonField.itemsCount > 0) {
                            this.addButtonFieldItems(buttonField);
                        }
                        else {
                            this.addButtonField(buttonField, pageNumber, null);
                        }
                    }
                }
            }
        }
        this.retrieveInkAnnotation(this.formFieldLoadedDocument);
    };
    FormFieldsBase.prototype.addTextBoxFieldItems = function (field) {
        if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfTextBoxField */ .PXB) {
            var textBoxField = field;
            if (textBoxField.itemsCount > 0) {
                for (var i = 0; i < textBoxField.itemsCount; i++) {
                    var item = textBoxField.itemAt(i).page;
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item)) {
                        var j = 0;
                        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
                            if (item === this.formFieldLoadedDocument.getPage(j)) {
                                break;
                            }
                            j++;
                        }
                        this.addTextBoxField(textBoxField, j, textBoxField.itemAt(i).bounds, textBoxField.itemAt(i).font);
                    }
                }
            }
        }
    };
    FormFieldsBase.prototype.addTextBoxField = function (textBox, pageNumber, bounds, font) {
        var formFields = new PdfRenderedFields();
        formFields.FieldName = textBox.name;
        formFields.ActualFieldName = textBox.name;
        if (textBox.password) {
            formFields.Name = 'Password';
        }
        else {
            formFields.Name = 'Textbox';
        }
        formFields.ToolTip = textBox.toolTip;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds)) {
            formFields.LineBounds = { X: bounds.x, Y: bounds.y, Width: bounds.width, Height: bounds.height };
        }
        else {
            formFields.LineBounds = { X: textBox.bounds.x, Y: textBox.bounds.y, Width: textBox.bounds.width,
                Height: textBox.bounds.height };
        }
        formFields.TabIndex = textBox.tabIndex;
        formFields.PageIndex = pageNumber;
        formFields.BorderWidth = textBox.border.width;
        formFields.BorderStyle = textBox.border.style;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textBox.backColor)) {
            formFields.BackColor = { R: textBox.backColor.r, G: textBox.backColor.g, B: textBox.backColor.b };
        }
        else {
            formFields.IsTransparent = true;
        }
        formFields.Alignment = textBox.textAlignment;
        formFields.MaxLength = textBox.maxLength;
        formFields.Visible = textBox.visibility;
        formFields.InsertSpaces = textBox.insertSpaces;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(font)) {
            formFields.Font = this.fontConvert(font, textBox);
        }
        else {
            formFields.Font = this.fontConvert(textBox.font, textBox);
        }
        if (textBox._dictionary.has('FontStyle')) {
            var fontStyle = textBox._dictionary.get('FontStyle');
            formFields.Font = this.parseFontStyle(fontStyle, formFields.Font);
        }
        if (textBox._dictionary.has('Id')) {
            formFields.Id = textBox._dictionary.get('Id');
        }
        formFields.Rotation = textBox.rotationAngle;
        formFields.IsReadonly = textBox.readOnly;
        formFields.IsRequired = textBox.required;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textBox.color)) {
            formFields.FontColor = { R: textBox.color.r, G: textBox.color.g, B: textBox.color.b };
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textBox.borderColor)) {
            formFields.BorderColor = { R: textBox.borderColor.r, G: textBox.borderColor.g, B: textBox.borderColor.b };
        }
        else {
            formFields.IsTransparent = true;
        }
        // Promote AFDate/AFTime format scripts to date-capable textbox payload.
        this.promoteDateTimeFromFormatAction(textBox, formFields);
        formFields.Text = textBox.text ? textBox.text : '';
        formFields.Multiline = textBox.multiLine;
        formFields.RotationAngle = this.GetRotateAngle(textBox.page.rotation);
        if (textBox._dictionary.has('CustomData')) {
            formFields.CustomData = JSON.parse(textBox._dictionary.get('CustomData'));
        }
        formFields.TextList = [];
        this.PdfRenderedFormFields.push(formFields);
    };
    FormFieldsBase.prototype.addComboBoxFieldItems = function (field) {
        if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfComboBoxField */ .WTW) {
            var comboBoxField = field;
            if (comboBoxField._kidsCount > 1) {
                for (var i = 0; i < comboBoxField._kidsCount; i++) {
                    var item = comboBoxField.itemAt(i).page;
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item)) {
                        var j = 0;
                        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
                            if (item === this.formFieldLoadedDocument.getPage(j)) {
                                break;
                            }
                            j++;
                        }
                        this.addComboBoxField(comboBoxField, j, comboBoxField.itemAt(i).bounds);
                    }
                }
            }
        }
    };
    FormFieldsBase.prototype.addComboBoxField = function (comboBoxField, pageNumber, bounds) {
        var formFields = new PdfRenderedFields();
        formFields.Name = 'DropDown';
        formFields.ToolTip = comboBoxField.toolTip;
        formFields.FieldName = comboBoxField.name;
        formFields.Font = this.fontConvert(comboBoxField.font, comboBoxField);
        formFields.IsAutoSize = comboBoxField._isAutoFontSize;
        formFields.Selected = comboBoxField.editable;
        if (comboBoxField._dictionary.has('FontStyle')) {
            var fontStyle = comboBoxField._dictionary.get('FontStyle');
            formFields.Font = this.parseFontStyle(fontStyle, formFields.Font);
        }
        if (comboBoxField._dictionary.has('Id')) {
            formFields.Id = comboBoxField._dictionary.get('Id');
        }
        formFields.ActualFieldName = comboBoxField.name;
        formFields.SelectedValue = comboBoxField.selectedValue;
        if (Array.isArray(comboBoxField.selectedValue) && comboBoxField.selectedValue.length === 0) {
            formFields.SelectedValue = '';
        }
        if (comboBoxField._options.length > 0 && (typeof comboBoxField._options[0] !== 'string')) {
            var selectedValue = comboBoxField._options.filter(function (option) { return option[0] === formFields.SelectedValue; });
            if (selectedValue && selectedValue[0]) {
                formFields.SelectedValue = selectedValue[0][1];
            }
        }
        formFields.selectedIndex = comboBoxField.selectedIndex;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds)) {
            formFields.LineBounds = { X: bounds.x, Y: bounds.y, Width: bounds.width, Height: bounds.height };
        }
        else {
            formFields.LineBounds = { X: comboBoxField.bounds.x, Y: comboBoxField.bounds.y, Width: comboBoxField.bounds.width,
                Height: comboBoxField.bounds.height };
        }
        formFields.TabIndex = comboBoxField.tabIndex;
        formFields.PageIndex = pageNumber;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(comboBoxField.backColor)) {
            formFields.BackColor = { R: comboBoxField.backColor.r, G: comboBoxField.backColor.g, B: comboBoxField.backColor.b };
        }
        else {
            formFields.IsTransparent = true;
        }
        formFields.BorderWidth = comboBoxField.border.width;
        formFields.BorderStyle = comboBoxField.border.style;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(comboBoxField.borderColor)) {
            formFields.BorderColor = { R: comboBoxField.borderColor.r, G: comboBoxField.borderColor.g, B: comboBoxField.borderColor.b };
        }
        else {
            formFields.IsTransparent = true;
        }
        formFields.FontColor = { R: comboBoxField.color.r, G: comboBoxField.color.g, B: comboBoxField.color.b };
        formFields.Rotation = comboBoxField.rotationAngle;
        formFields.IsRequired = comboBoxField.required;
        formFields.IsReadonly = comboBoxField.readOnly;
        formFields.Visible = comboBoxField.visibility;
        formFields.RotationAngle = this.GetRotateAngle(comboBoxField.page.rotation);
        formFields.Alignment = comboBoxField.textAlignment;
        if (comboBoxField._dictionary.has('CustomData')) {
            formFields.CustomData = JSON.parse(comboBoxField._dictionary.get('CustomData'));
        }
        formFields.TextList = [];
        if (comboBoxField._dictionary.has('Opt')) {
            var options = comboBoxField._dictionary.get('Opt');
            if (options.length > 0) {
                formFields.ComboBoxList = options.map(function (item) {
                    return (typeof item === 'string' ?
                        { itemName: item, itemValue: item } : (typeof item === 'object' ?
                        { itemName: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item[1]) ? item[1] : '', itemValue: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item[0]) ? item[0] : '' }
                        : { itemName: '', itemValue: '' }));
                });
            }
        }
        for (var i = 0; i < comboBoxField._options.length; i++) {
            var item = comboBoxField._options[parseInt(i.toString(), 10)];
            if (item) {
                if (!formFields.TextList) {
                    formFields.TextList = [];
                }
                formFields.TextList.push({ itemName: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item[1]) ? item[1] : '',
                    itemValue: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item[0]) ? item[0] : '' });
                if (i === 0) {
                    formFields.Alignment = comboBoxField.textAlignment;
                }
            }
        }
        this.PdfRenderedFormFields.push(formFields);
    };
    FormFieldsBase.prototype.addCheckBoxFieldItems = function (field) {
        if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfCheckBoxField */ .mOA) {
            var checkBoxField = field;
            if (checkBoxField.itemsCount > 0) {
                for (var i = 0; i < checkBoxField.itemsCount; i++) {
                    var item = checkBoxField.itemAt(i).page;
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item)) {
                        var j = 0;
                        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
                            if (item === this.formFieldLoadedDocument.getPage(j)) {
                                break;
                            }
                            j++;
                        }
                        this.addCheckBoxField(checkBoxField, j, checkBoxField.itemAt(i), i.toString());
                    }
                }
            }
        }
    };
    FormFieldsBase.prototype.addCheckBoxField = function (chkField, index, chkitem, checkBoxIndex) {
        var formFields = new PdfRenderedFields();
        var bounds = chkitem.bounds;
        formFields.Name = 'CheckBox';
        formFields.ToolTip = chkField.toolTip;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(chkitem)) {
            formFields.LineBounds = { X: bounds.x, Y: bounds.y, Width: bounds.width, Height: bounds.height };
        }
        else {
            formFields.LineBounds = { X: chkField.bounds.x, Y: chkField.bounds.y, Width: chkField.bounds.width,
                Height: chkField.bounds.height };
        }
        formFields.Selected = chkitem.checked;
        formFields.TabIndex = chkField.tabIndex;
        formFields.GroupName = chkField.name;
        formFields.ActualFieldName = chkField.name;
        formFields.PageIndex = index;
        formFields.BorderWidth = chkitem.border.width;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(chkitem.backColor)) {
            formFields.BackColor = { R: chkitem.backColor.r, G: chkitem.backColor.g, B: chkitem.backColor.b };
        }
        else {
            formFields.IsTransparent = true;
        }
        formFields.BorderStyle = chkitem.border.style;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(chkitem.borderColor)) {
            formFields.BorderColor = { R: chkitem.borderColor.r, G: chkitem.borderColor.g, B: chkitem.borderColor.b };
        }
        else {
            formFields.IsTransparent = true;
        }
        formFields.RotationAngle = this.GetRotateAngle(chkField.page.rotation);
        formFields.Rotation = chkField.rotationAngle;
        formFields.IsReadonly = chkField.readOnly;
        formFields.IsRequired = chkField.required;
        formFields.Visible = chkitem.visibility;
        formFields.Value = chkitem.exportValue;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(checkBoxIndex)) {
            formFields.CheckBoxIndex = checkBoxIndex;
            var chekckboxField = chkField.itemAt(parseInt(checkBoxIndex, 10));
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(chekckboxField)) {
                formFields.Selected = chekckboxField.checked;
            }
        }
        formFields.RotationAngle = this.GetRotateAngle(chkField.page.rotation);
        if (chkField._dictionary.has('CustomData')) {
            formFields.CustomData = JSON.parse(chkField._dictionary.get('CustomData'));
        }
        if (chkField._dictionary.has('Id')) {
            formFields.Id = chkField._dictionary.get('Id');
        }
        this.PdfRenderedFormFields.push(formFields);
    };
    FormFieldsBase.prototype.addListBoxFieldItems = function (field) {
        if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfListBoxField */ .i5t) {
            var listBoxField = field;
            if (listBoxField._kidsCount > 1) {
                for (var i = 0; i < listBoxField._kidsCount; i++) {
                    var item = listBoxField.itemAt(i).page;
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item)) {
                        var j = 0;
                        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
                            if (item === this.formFieldLoadedDocument.getPage(j)) {
                                break;
                            }
                            j++;
                        }
                        this.addListBoxField(listBoxField, j, listBoxField.itemAt(i).bounds);
                    }
                }
            }
        }
    };
    FormFieldsBase.prototype.addListBoxField = function (listBoxField, pageNumber, bounds) {
        var formFields = new PdfRenderedFields();
        formFields.Name = 'ListBox';
        formFields.ToolTip = listBoxField.toolTip;
        formFields.Text = listBoxField.name;
        formFields.ActualFieldName = listBoxField.name;
        formFields.SelectedValue = listBoxField.selectedValue ? listBoxField.selectedValue : '';
        if (Array.isArray(listBoxField.selectedValue) && listBoxField.selectedValue.length === 0) {
            formFields.SelectedValue = '';
        }
        if (listBoxField._options.length > 0 && (typeof listBoxField._options[0] !== 'string')) {
            var selectedValue = listBoxField._options.filter(function (option) { return option[0] === formFields.SelectedValue; });
            if (selectedValue && selectedValue[0]) {
                formFields.SelectedValue = selectedValue[0][1];
            }
        }
        formFields.selectedIndex = listBoxField.selectedIndex;
        var itemCount = listBoxField.itemsCount;
        if (itemCount > 0) {
            var selectedIndex = listBoxField.selectedIndex;
            if (Array.isArray(selectedIndex)) {
                for (var i = 0; i < selectedIndex.length; i++) {
                    formFields.SelectedList.push(selectedIndex[parseInt(i.toString(), 10)]);
                }
            }
            else {
                formFields.SelectedList.push(selectedIndex);
            }
        }
        formFields.Font = this.fontConvert(listBoxField.font, listBoxField);
        if (listBoxField._dictionary.has('FontStyle')) {
            var fontStyle = listBoxField._dictionary.get('FontStyle');
            formFields.Font = this.parseFontStyle(fontStyle, formFields.Font);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds)) {
            formFields.LineBounds = { X: bounds.x, Y: bounds.y, Width: bounds.width, Height: bounds.height };
        }
        else {
            formFields.LineBounds = { X: listBoxField.bounds.x, Y: listBoxField.bounds.y, Width: listBoxField.bounds.width,
                Height: listBoxField.bounds.height };
        }
        formFields.TabIndex = listBoxField.tabIndex;
        formFields.PageIndex = pageNumber;
        formFields.BorderWidth = listBoxField.border.width;
        formFields.BorderStyle = listBoxField.border.style;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxField.backColor)) {
            formFields.BackColor = { R: listBoxField.backColor.r, G: listBoxField.backColor.g, B: listBoxField.backColor.b };
        }
        else {
            formFields.IsTransparent = true;
        }
        formFields.FontColor = { R: listBoxField.color.r, G: listBoxField.color.g, B: listBoxField.color.b };
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(listBoxField.borderColor)) {
            formFields.BorderColor = { R: listBoxField.borderColor.r, G: listBoxField.borderColor.g, B: listBoxField.borderColor.b };
        }
        formFields.Rotation = listBoxField.rotationAngle;
        formFields.IsReadonly = listBoxField.readOnly;
        formFields.IsRequired = listBoxField.required;
        formFields.Visible = listBoxField.visibility;
        formFields.MultiSelect = listBoxField.multiSelect;
        //Need to implement selected value
        if (itemCount > 0) {
            if (Array.isArray(listBoxField.selectedIndex) && Array.isArray(listBoxField.selectedValue)) {
                formFields.selectedIndex = listBoxField.selectedIndex[0];
                formFields.SelectedValue = listBoxField.selectedValue[0];
            }
        }
        for (var i = 0; i < listBoxField._options.length; i++) {
            var item = listBoxField._options[parseInt(i.toString(), 10)];
            if (item) {
                if (!formFields.TextList) {
                    formFields.TextList = [];
                }
                if (Array.isArray(item)) {
                    formFields.TextList.push({ itemName: item[1], itemValue: item[0] });
                }
                else if (typeof item === 'string') {
                    formFields.TextList.push({ itemName: item, itemValue: item });
                }
                if (i === 0) {
                    formFields.Alignment = listBoxField.textAlignment;
                }
            }
        }
        formFields.RotationAngle = this.GetRotateAngle(listBoxField.page.rotation);
        if (listBoxField._dictionary.has('CustomData')) {
            formFields.CustomData = JSON.parse(listBoxField._dictionary.get('CustomData'));
        }
        if (listBoxField._dictionary.has('Id')) {
            formFields.Id = listBoxField._dictionary.get('Id');
        }
        this.PdfRenderedFormFields.push(formFields);
    };
    FormFieldsBase.prototype.addRadioButtonField = function (item, index, radioButtonName) {
        var parent = item._field;
        var formFields = new PdfRenderedFields();
        formFields.Name = 'RadioButton';
        formFields.IsUnisonSelected = parent.allowUnisonSelection;
        formFields.ToolTip = parent.toolTip;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(parent.actualName)) {
            formFields.GroupName = parent.actualName;
            formFields.ActualFieldName = radioButtonName;
        }
        formFields.TabIndex = parent.tabIndex;
        formFields.Selected = item.checked ? item.checked : item.selected;
        formFields.LineBounds = { X: item.bounds.x, Y: item.bounds.y, Width: item.bounds.width, Height: item.bounds.height };
        formFields.Value = item.value;
        formFields.PageIndex = index;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item.backColor)) {
            formFields.BackColor = { R: item.backColor.r, G: item.backColor.g, B: item.backColor.b };
        }
        else {
            formFields.IsTransparent = true;
        }
        formFields.BorderWidth = item.border.width;
        formFields.BorderStyle = item.border.style;
        formFields.BorderColor = { R: parent.borderColor.r, G: parent.borderColor.g, B: parent.borderColor.b };
        formFields.Rotation = parent.rotationAngle;
        formFields.IsRequired = parent.required;
        formFields.IsReadonly = parent.readOnly;
        formFields.Visible = parent.visibility;
        formFields.RotationAngle = this.GetRotateAngle(item.page.rotation);
        if (parent._dictionary.has('CustomData')) {
            formFields.CustomData = JSON.parse(parent._dictionary.get('CustomData'));
        }
        if (parent._dictionary.has('Id')) {
            formFields.Id = parent._dictionary.get('Id');
        }
        this.PdfRenderedFormFields.push(formFields);
    };
    /**
     * Maps the engine symbology back onto the viewer symbology string.
     *
     * @param {PdfBarcodeSymbology} symbology - The engine symbology.
     * @returns {BarcodeSymbology} The viewer symbology.
     */
    FormFieldsBase.prototype.getBarcodeSymbologyName = function (symbology) {
        switch (symbology) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeSymbology */ .YFL.QR:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .BarcodeSymbology */ .SWc.QRCode;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeSymbology */ .YFL.DataMatrix:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .BarcodeSymbology */ .SWc.DataMatrix;
            default:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .BarcodeSymbology */ .SWc.PDF417;
        }
    };
    /**
     * Maps the engine value format back onto the viewer value format string.
     *
     * @param {PdfBarcodeValueFormat} valueFormat - The engine value format.
     * @returns {BarcodeValueFormat} The viewer value format (`TabDelimited` | `Xml` | `CustomValue`).
     */
    FormFieldsBase.prototype.getBarcodeValueFormatName = function (valueFormat) {
        switch (valueFormat) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeValueFormat */ .pTq.XML:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .BarcodeValueFormat */ .TyU.Xml;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeValueFormat */ .pTq.CustomScript:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .BarcodeValueFormat */ .TyU.CustomValue;
            default:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .BarcodeValueFormat */ .TyU.TabDelimited;
        }
    };
    /**
     * Maps the engine error correction level back onto the viewer level string.
     *
     * @param {PdfBarcodeSymbology} symbology - The engine symbology.
     * @param {number} level - The engine error correction level.
     * @returns {QRErrorCorrectionLevel | Pdf417ErrorCorrection} The viewer error correction level.
     */
    FormFieldsBase.prototype.getBarcodeErrorCorrectionName = function (symbology, level) {
        if (symbology === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeSymbology */ .YFL.QR) {
            switch (level) {
                case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfQRErrorCorrectionLevel */ .exU.Low:
                    return _index__WEBPACK_IMPORTED_MODULE_2__/* .QRErrorCorrectionLevel */ .C7u.Low;
                case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfQRErrorCorrectionLevel */ .exU.Quartile:
                    return _index__WEBPACK_IMPORTED_MODULE_2__/* .QRErrorCorrectionLevel */ .C7u.Quartile;
                case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfQRErrorCorrectionLevel */ .exU.High:
                    return _index__WEBPACK_IMPORTED_MODULE_2__/* .QRErrorCorrectionLevel */ .C7u.High;
                default:
                    return _index__WEBPACK_IMPORTED_MODULE_2__/* .QRErrorCorrectionLevel */ .C7u.Medium;
            }
        }
        switch (level) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level0:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level0;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level1:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level1;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level2:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level2;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level3:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level3;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level4:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level4;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level5:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level5;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level6:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level6;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level7:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level7;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level8:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level8;
            default:
                return _index__WEBPACK_IMPORTED_MODULE_2__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level5;
        }
    };
    FormFieldsBase.prototype.addBarcodeFieldItems = function (field) {
        if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeField */ .fzK) {
            var barcode = field;
            if (barcode.itemsCount > 0) {
                for (var i = 0; i < barcode.itemsCount; i++) {
                    var item = barcode.itemAt(i).page;
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item)) {
                        var j = 0;
                        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
                            if (item === this.formFieldLoadedDocument.getPage(j)) {
                                break;
                            }
                            j++;
                        }
                        this.addBarcodeField(barcode, j);
                    }
                }
            }
        }
    };
    FormFieldsBase.prototype.addBarcodeField = function (barcodeField, index) {
        var formFields = new PdfRenderedFields();
        var bounds = barcodeField.bounds;
        formFields.Name = 'Barcode';
        formFields.ToolTip = barcodeField.toolTip;
        formFields.FieldName = barcodeField.name;
        formFields.LineBounds = { X: bounds.x, Y: bounds.y, Width: bounds.width, Height: bounds.height };
        formFields.TabIndex = barcodeField.tabIndex;
        formFields.GroupName = barcodeField.name.replace(/[^0-9a-zA-Z]+/g, '');
        formFields.ActualFieldName = barcodeField.name;
        formFields.PageIndex = index;
        formFields.RotationAngle = this.GetRotateAngle(barcodeField.page.rotation);
        formFields.Rotation = barcodeField.rotationAngle;
        formFields.IsReadonly = barcodeField.readOnly;
        formFields.IsRequired = barcodeField.required;
        formFields.Visible = barcodeField.visibility;
        formFields.Value = barcodeField.text;
        formFields.Text = barcodeField.text;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeField.backColor)) {
            formFields.BackColor = { R: barcodeField.backColor.r, G: barcodeField.backColor.g,
                B: barcodeField.backColor.b };
        }
        else {
            formFields.IsTransparent = true;
        }
        formFields.BorderWidth = barcodeField.border.width;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeField.borderColor)) {
            formFields.BorderColor = { R: barcodeField.borderColor.r, G: barcodeField.borderColor.g,
                B: barcodeField.borderColor.b };
            if (barcodeField.borderColor.isTransparent === true) {
                formFields.IsTansparentBorderColor = true;
            }
        }
        else {
            formFields.IsTransparent = true;
        }
        var barcodeOptions = barcodeField.barcodeOptions;
        var symbology = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeOptions) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeOptions.symbology)
            ? _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeSymbology */ .YFL.PDF417 : barcodeOptions.symbology;
        formFields.Symbology = this.getBarcodeSymbologyName(symbology);
        formFields.XDimension = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeOptions) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeOptions.xDimention)
            ? 4 : barcodeOptions.xDimention;
        formFields.ErrorCorrectionLevel = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeOptions) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(barcodeOptions.errorCorrectionLevel)
            ? this.getBarcodeErrorCorrectionName(symbology, symbology === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeSymbology */ .YFL.QR
                ? _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfQRErrorCorrectionLevel */ .exU.Medium : _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level5)
            : this.getBarcodeErrorCorrectionName(symbology, barcodeOptions.errorCorrectionLevel);
        formFields.ValueFormat = this.getBarcodeValueFormatName(barcodeField.valueFormat);
        formFields.IncludeFieldNames = barcodeField.includeFieldNames;
        formFields.Fields = barcodeField.fields;
        formFields.Caption = barcodeField.caption;
        formFields.CompressData = barcodeField.compressData;
        var script = barcodeField.customCalculationScript || '';
        formFields.CustomCalculationScript = script;
        if (formFields.ValueFormat === 'CustomValue') {
            formFields.CustomValue = barcodeField.text;
        }
        if (barcodeField._dictionary.has('CustomData')) {
            formFields.CustomData = JSON.parse(barcodeField._dictionary.get('CustomData'));
        }
        this.PdfRenderedFormFields.push(formFields);
    };
    FormFieldsBase.prototype.addButtonFieldItems = function (field) {
        if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonField */ .ZLj) {
            var btn = field;
            if (btn.itemsCount > 0) {
                for (var i = 0; i < btn.itemsCount; i++) {
                    var item = btn.itemAt(i).page;
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item)) {
                        var j = 0;
                        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
                            if (item === this.formFieldLoadedDocument.getPage(j)) {
                                break;
                            }
                            j++;
                        }
                        // I6/I7: pass the widget index so addButtonField can build a stable
                        // per-widget FieldUniqueKey when multiple widgets share a FieldName.
                        this.addButtonField(btn, j, btn.itemAt(i).font, i);
                    }
                }
            }
        }
    };
    FormFieldsBase.prototype.addButtonField = function (btnField, index, font, widgetIndex) {
        var formFields = new PdfRenderedFields();
        var bounds = btnField.bounds;
        formFields.Name = 'Button';
        formFields.ToolTip = btnField.toolTip;
        formFields.FieldName = btnField.name;
        // I6/I7: when multiple widgets share a FieldName (same page or different pages),
        // distinguish them with a per-widget index + stable unique key.
        var safeIndex = (typeof widgetIndex === 'number' && widgetIndex >= 0) ? widgetIndex : 0;
        formFields.WidgetIndex = safeIndex;
        formFields.FieldUniqueKey = (btnField.name || 'button') + '#' + safeIndex;
        formFields.LineBounds = { X: bounds.x, Y: bounds.y, Width: bounds.width, Height: bounds.height };
        formFields.TabIndex = btnField.tabIndex;
        formFields.GroupName = btnField.name.replace(/[^0-9a-zA-Z]+/g, '');
        formFields.ActualFieldName = btnField.name;
        formFields.PageIndex = index;
        formFields.BorderWidth = btnField.border.width;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(font)) {
            formFields.Font = this.fontConvert(btnField.font, btnField);
        }
        else {
            formFields.Font = this.fontConvert(btnField.font, btnField);
        }
        // Appearance round-trip: FontStyle dict carries bold/italic/underline/strikeout (same as text/combo/list).
        if (btnField._dictionary && btnField._dictionary.has('FontStyle')) {
            var fontStyle = btnField._dictionary.get('FontStyle');
            formFields.Font = this.parseFontStyle(fontStyle, formFields.Font);
        }
        // I4: only mark transparent when fill is explicitly transparent; missing border color alone must not wipe fill.
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(btnField.backColor)) {
            formFields.BackColor = { R: btnField.backColor.r, G: btnField.backColor.g, B: btnField.backColor.b };
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            var backAny = btnField.backColor;
            if (backAny && (backAny.isTransparent === true || backAny.a === 0)) {
                formFields.IsTransparent = true;
            }
        }
        formFields.BorderStyle = btnField.border.style;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(btnField.borderColor)) {
            formFields.BorderColor = { R: btnField.borderColor.r, G: btnField.borderColor.g, B: btnField.borderColor.b };
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            var borderAny = btnField.borderColor;
            if (borderAny && (borderAny.isTransparent === true || borderAny.a === 0)) {
                formFields.IsTansparentBorderColor = true;
            }
        }
        // I4: font color + alignment must load for appearance round-trip (render/designer).
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(btnField.color)) {
            formFields.FontColor = { R: btnField.color.r, G: btnField.color.g, B: btnField.color.b };
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(btnField.textAlignment)) {
            formFields.Alignment = btnField.textAlignment;
        }
        formFields.RotationAngle = this.GetRotateAngle(btnField.page.rotation);
        formFields.Rotation = btnField.rotationAngle;
        formFields.IsReadonly = btnField.readOnly;
        formFields.IsRequired = btnField.required;
        formFields.Visible = btnField.visibility;
        formFields.Value = btnField.text;
        formFields.RotationAngle = this.GetRotateAngle(btnField.page.rotation);
        formFields.Text = btnField.text;
        formFields.IsPrint = true;
        formFields.Actions = this.parseButtonFieldActions(btnField);
        if (btnField._dictionary.has('CustomData')) {
            formFields.CustomData = JSON.parse(btnField._dictionary.get('CustomData'));
        }
        if (btnField._dictionary.has('Id')) {
            formFields.Id = btnField._dictionary.get('Id');
        }
        this.PdfRenderedFormFields.push(formFields);
    };
    /**
     * Parses PdfButtonField AA slots into runtime ActionsSettings (GoTo only).
     *
     * @param {PdfButtonField} btnField - button field from loaded PDF
     * @returns {ActionsSettingsModel} serializable actions map
     */
    FormFieldsBase.prototype.parseButtonFieldActions = function (btnField) {
        var result = {};
        try {
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(btnField)) {
                return result;
            }
            var slotKeys = [
                { slot: 'mouseEnter', key: 'E' },
                { slot: 'mouseLeave', key: 'X' },
                { slot: 'mouseUp', key: 'U' },
                { slot: 'mouseDown', key: 'D' },
                { slot: 'gotFocus', key: 'Fo' },
                { slot: 'lostFocus', key: 'Bl' }
            ];
            for (var i = 0; i < slotKeys.length; i++) {
                var entry = slotKeys[parseInt(i.toString(), 10)];
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                var pdfAction = null;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(btnField.actions)) {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    pdfAction = btnField.actions[entry.slot];
                }
                var mapped = this.mapPdfActionToGoToSettings(pdfAction);
                // Fallback: read widget AA directly when getters/instanceof miss.
                if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(mapped)) {
                    mapped = this.mapWidgetAaGoToSettings(btnField, entry.key);
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(mapped)) {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    result[entry.slot] = mapped;
                }
            }
        }
        catch (e) {
            // Fail-silent: ignore invalid AA dictionaries
        }
        return result;
    };
    /**
     * Maps a PDF action to runtime GoTo action payload. Non-GoTo actions are ignored.
     *
     * @param {PdfAction} pdfAction - field AA action
     * @returns {object} GoTo action settings or null
     */
    FormFieldsBase.prototype.mapPdfActionToGoToSettings = function (pdfAction) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(pdfAction)) {
            return null;
        }
        // Prefer instanceof; duck-type destination if package identity differs.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        var goTo = pdfAction;
        var isGoTo = pdfAction instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfGoToAction */ .mem ||
            (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(goTo.destination) &&
                ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(goTo._dictionary) ||
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    (goTo._dictionary.has && goTo._dictionary.has('S') &&
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        goTo._dictionary.get('S') && goTo._dictionary.get('S').name === 'GoTo')));
        if (!isGoTo || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(goTo.destination)) {
            return null;
        }
        return this.mapDestinationToGoToSettings(goTo.destination);
    };
    /**
     * Reads a single widget AA key and maps GoTo destination without relying on getters.
     *
     * @param {PdfButtonField} btnField - button field
     * @param {string} aaKey - AA dictionary key (U/D/E/X/Fo/Bl)
     * @returns {object} GoTo action settings or null
     */
    FormFieldsBase.prototype.mapWidgetAaGoToSettings = function (btnField, aaKey) {
        try {
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(btnField) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(btnField.itemsCount) || btnField.itemsCount <= 0) {
                return null;
            }
            var widget = btnField.itemAt(0);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(widget) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(widget._dictionary) || !widget._dictionary.has('AA')) {
                return null;
            }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            var aa = widget._dictionary.get('AA');
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(aa) || !aa.has || !aa.has(aaKey)) {
                return null;
            }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            var actionDict = aa.get(aaKey);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(actionDict) || !actionDict.has || !actionDict.has('S')) {
                return null;
            }
            var type = actionDict.get('S');
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(type) || type.name !== 'GoTo' || !actionDict.has('D')) {
                return null;
            }
            if (!actionDict._crossReference && widget._crossReference) {
                actionDict._crossReference = widget._crossReference;
            }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            var dValue = actionDict.get('D');
            return this.mapDestinationArrayToGoToSettings(dValue);
        }
        catch (e) {
            return null;
        }
    };
    /**
     * Maps a PDF destination array [pageRef, XYZ, x, y, zoom] to GoTo settings.
     *
     * @param {any} dValue - destination array or object
     * @returns {object} GoTo action settings or null
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    FormFieldsBase.prototype.mapDestinationArrayToGoToSettings = function (dValue) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dValue)) {
            return null;
        }
        var pageIndex = -1;
        var x = 0;
        var y = 0;
        var zoom = 0;
        if (Array.isArray(dValue)) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            var pageRef = dValue[0];
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldLoadedDocument) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(pageRef)) {
                for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
                    var page = this.formFieldLoadedDocument.getPage(k);
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(page) && page._ref === pageRef) {
                        pageIndex = k;
                        // Library writes Y as page.size.height for top; convert like _obtainDestination.
                        if (typeof dValue[3] === 'number' && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(page.size)) {
                            y = page.size.height - dValue[3];
                        }
                        break;
                    }
                    // Compare by objectNumber if present
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(page) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(page._ref) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(pageRef) &&
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        page._ref.objectNumber === pageRef.objectNumber) {
                        pageIndex = k;
                        if (typeof dValue[3] === 'number' && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(page.size)) {
                            y = page.size.height - dValue[3];
                        }
                        break;
                    }
                }
            }
            if (typeof dValue[2] === 'number') {
                x = dValue[2];
            }
            if (pageIndex < 0 && typeof dValue[3] === 'number') {
                y = dValue[3];
            }
            if (typeof dValue[4] === 'number') {
                zoom = dValue[4];
            }
        }
        if (pageIndex < 0) {
            return null;
        }
        return {
            action: 'GoTo',
            destinationPageNumber: pageIndex + 1,
            destinationLocation: { x: x, y: y },
            zoomValue: zoom
        };
    };
    /**
     * Maps PdfDestination to runtime flat GoToAction payload.
     *
     * @param {PdfDestination} destination - destination from GoTo action
     * @returns {object} GoTo action settings or null
     */
    FormFieldsBase.prototype.mapDestinationToGoToSettings = function (destination) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(destination)) {
            return null;
        }
        var pageIndex = -1;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(destination.pageIndex) && typeof destination.pageIndex === 'number') {
            pageIndex = destination.pageIndex;
        }
        // Loaded destinations may only expose private _index until page objects rehydrate.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (pageIndex < 0 && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(destination._index) &&
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            typeof destination._index === 'number') {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            pageIndex = destination._index;
        }
        if (pageIndex < 0 && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(destination.page) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(this.formFieldLoadedDocument)) {
            for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
                if (destination.page === this.formFieldLoadedDocument.getPage(k)) {
                    pageIndex = k;
                    break;
                }
            }
        }
        if (pageIndex < 0) {
            return null;
        }
        var location = destination.location;
        return {
            action: 'GoTo',
            destinationPageNumber: pageIndex + 1,
            destinationLocation: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(location) ? { x: location.x, y: location.y } : { x: 0, y: 0 },
            zoomValue: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(destination.zoom) ? destination.zoom : 0
        };
    };
    /**
     * Writes runtime ActionsSettings GoTo slots onto PdfButtonField widget AA.
     * ej2-pdf PdfFieldActions._updateAction replaces the entire widget AA with a
     * single key on each setter call, so multi-slot (and reliable single-slot)
     * persistence requires one merged AA dictionary write on the widget.
     *
     * @param {PdfButtonField} button - target PDF button field
     * @param {ActionsSettingsModel | object} actions - runtime actions map
     * @returns {void}
     */
    FormFieldsBase.prototype.applyButtonFieldActions = function (button, actions) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(button) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(actions)) {
            return;
        }
        // Slot → PDF widget AA key (PdfFieldActions mouse*/focus setters).
        var slotKeys = [
            { slot: 'mouseEnter', key: 'E' },
            { slot: 'mouseLeave', key: 'X' },
            { slot: 'mouseUp', key: 'U' },
            { slot: 'mouseDown', key: 'D' },
            { slot: 'gotFocus', key: 'Fo' },
            { slot: 'lostFocus', key: 'Bl' }
        ];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        var pending = [];
        for (var i = 0; i < slotKeys.length; i++) {
            var entry = slotKeys[parseInt(i.toString(), 10)];
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            var action = actions[entry.slot];
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(action)) {
                continue;
            }
            // Flat GoToAction or legacy nested goToAction.
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            var goToAction = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(action.goToAction) ? action.goToAction : action;
            var kind = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(action.action) ? action.action :
                (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(action.actionType) ? action.actionType : 'GoTo');
            if ((kind !== 'GoTo' && kind !== 'goto') || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(goToAction)) {
                continue;
            }
            // Public API uses 1-based destinationPageNumber; legacy destinationPageIndex was 0-based.
            var pageIndex = -1;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(goToAction.destinationPageNumber) &&
                typeof goToAction.destinationPageNumber === 'number') {
                pageIndex = goToAction.destinationPageNumber - 1;
            }
            else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(goToAction.destinationPageIndex) &&
                typeof goToAction.destinationPageIndex === 'number') {
                pageIndex = goToAction.destinationPageIndex;
            }
            if (pageIndex < 0 || pageIndex >= this.formFieldLoadedDocument.pageCount) {
                continue;
            }
            try {
                var destPage = this.formFieldLoadedDocument.getPage(pageIndex);
                var loc = goToAction.destinationLocation;
                var location_1 = {
                    x: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(loc) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(loc.x) ? loc.x : 0,
                    y: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(loc) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(loc.y) ? loc.y : 0
                };
                // Prefer page+location ctor (library samples); then mode/zoom.
                var destination = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfDestination */ .pDi(destPage, location_1);
                destination.mode = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfDestinationMode */ .oNC.location;
                destination.zoom = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(goToAction.zoomValue) ? goToAction.zoomValue : 0;
                var goTo = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfGoToAction */ .mem(destination);
                pending.push({ key: entry.key, goTo: goTo, page: destPage, destination: destination });
                // Keep in-memory actions cache in sync for same-session readback.
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                button.actions['_' + entry.slot] = goTo;
            }
            catch (e) {
                // Fail-silent invalid GoTo build
            }
        }
        if (pending.length === 0) {
            return;
        }
        try {
            // Ensure widget kid exists (new PdfButtonField normally creates one).
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(button.itemsCount) || button.itemsCount <= 0) {
                return;
            }
            var widget = button.itemAt(0);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(widget) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(widget._dictionary)) {
                return;
            }
            // Merge-safe AA: preserve sibling keys (unlike sequential _updateAction wipes).
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            var aaDictionary = widget._dictionary.has('AA') ? widget._dictionary.get('AA') : null;
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(aaDictionary) || !(aaDictionary instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sPi)) {
                aaDictionary = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sPi();
            }
            for (var j = 0; j < pending.length; j++) {
                var item = pending[parseInt(j.toString(), 10)];
                // Mirror ej2-pdf _updateAction D array for location mode so load path
                // (_getPdfAction → _PdfDestinationHelper) can rebuild PdfGoToAction.
                // Y uses page.size.height to match library write convention.
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                var actionDict = item.goTo._dictionary;
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                var pageRef = item.page._ref;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(actionDict) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(pageRef)) {
                    var zoom = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item.destination.zoom) ? item.destination.zoom : 0;
                    var x = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item.destination.location) ? item.destination.location.x : 0;
                    // PDF user-space Y is bottom-up; _obtainDestination converts with
                    // page.size.height - top. Write top so viewer reload restores location.y.
                    var locY = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item.destination.location) ?
                        item.destination.location.y : 0;
                    var top_8 = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(item.page.size) ?
                        (item.page.size.height - locY) : locY;
                    actionDict.update('D', [pageRef, new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TGT('XYZ'), x, top_8, zoom]);
                }
                aaDictionary.set(item.key, actionDict);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(actionDict)) {
                    actionDict._updated = true;
                }
            }
            aaDictionary._updated = true;
            widget._dictionary.update('AA', aaDictionary);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            widget._dictionary._updated = true;
        }
        catch (e) {
            // Fail-silent AA merge write
        }
    };
    FormFieldsBase.prototype.saveButtonField = function (loadedPage, formFieldAttributes) {
        var buttonName = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.name) || formFieldAttributes.name === '' ?
            'buttonField' : formFieldAttributes.name;
        var buttonBounds = this.convertFieldBounds(formFieldAttributes);
        var rotationAngle = loadedPage.rotation;
        var isFieldRotated = false;
        if (formFieldAttributes.rotation !== 0) {
            isFieldRotated = true;
        }
        var fieldBounds = this.getBounds(buttonBounds, loadedPage.size.height, loadedPage.size.width, rotationAngle, isFieldRotated);
        var bound = { x: fieldBounds.X, y: fieldBounds.Y, width: fieldBounds.Width, height: fieldBounds.Height };
        var button = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonField */ .ZLj(loadedPage, buttonName, bound);
        button.text = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.value) ? '' : formFieldAttributes.value;
        button.readOnly = formFieldAttributes.isReadonly;
        button.required = formFieldAttributes.isRequired;
        button.visibility = this.getFormFieldsVisibility(formFieldAttributes.visibility);
        button.toolTip = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.tooltip) ? '' : formFieldAttributes.tooltip;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.backgroundColor)) {
            var isTransparentBg = formFieldAttributes.backgroundColor.a === 0 ? true : false;
            button.backColor = {
                r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
                b: formFieldAttributes.backgroundColor.b
            };
            if (formFieldAttributes.backgroundColor.r === 0 && formFieldAttributes.backgroundColor.g === 0 &&
                formFieldAttributes.backgroundColor.b === 0 && formFieldAttributes.backgroundColor.a === 0) {
                button.backColor = {
                    r: formFieldAttributes.backgroundColor.r, g: formFieldAttributes.backgroundColor.g,
                    b: formFieldAttributes.backgroundColor.b, isTransparent: isTransparentBg
                };
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.borderColor)) {
            var isTransparent = formFieldAttributes.borderColor.a === 0 ? true : false;
            button.borderColor = {
                r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
                b: formFieldAttributes.borderColor.b
            };
            // eslint-disable-next-line
            if (formFieldAttributes.borderColor.r == 0 && formFieldAttributes.borderColor.g == 0 &&
                // eslint-disable-next-line
                formFieldAttributes.borderColor.b == 0 && formFieldAttributes.borderColor.a == 0) {
                button.borderColor = {
                    r: formFieldAttributes.borderColor.r, g: formFieldAttributes.borderColor.g,
                    b: formFieldAttributes.borderColor.b, isTransparent: isTransparent
                };
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.thickness)) {
            button.border.width = formFieldAttributes.thickness;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.fontColor)) {
            button.color = {
                r: formFieldAttributes.fontColor.r, g: formFieldAttributes.fontColor.g,
                b: formFieldAttributes.fontColor.b
            };
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.fontFamily) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.fontSize)) {
            var pdfFontStyle = this.getFontStyle(formFieldAttributes);
            button._dictionary.set('FontStyle', pdfFontStyle);
            button.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .pa4(this.getFontFamily(formFieldAttributes.fontFamily), this.convertPixelToPoint(formFieldAttributes.fontSize), pdfFontStyle);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.textAlign)) {
            button.textAlignment = this.getTextAlignment(formFieldAttributes.textAlign);
        }
        if (!isFieldRotated) {
            button.rotate = this.getFormfieldRotation(loadedPage.rotation);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.customData)) {
            var customData = JSON.stringify(formFieldAttributes.customData);
            button._dictionary.set('CustomData', customData);
        }
        // Designer/API: camelCase actions; loaded/rendered payloads may use PascalCase Actions.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        var actions = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.actions) ?
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formFieldAttributes.actions :
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formFieldAttributes.Actions;
        this.applyButtonFieldActions(button, actions);
        return button;
    };
    FormFieldsBase.prototype.checkTransparent = function (backColor) {
        var IsTransparent = false;
        if (backColor.R === 0 && backColor.G === 0 && backColor.B === 0) {
            IsTransparent = true;
        }
        return IsTransparent;
    };
    FormFieldsBase.prototype.GetRotateAngle = function (angleString) {
        var angle = 0;
        switch (angleString) {
            case 0:
                angle = 0;
                break;
            case 1:
                angle = -90;
                break;
            case 2:
                angle = -180;
                break;
            case 3:
                angle = -270;
                break;
        }
        return angle;
    };
    FormFieldsBase.prototype.drawFieldFreeTextAnnotations = function (resultObjects, signatureFields, currentFieldName, signatureBounds, fontName, fontSizes) {
        var stampObjects = JSON.parse(resultObjects);
        var boundsObjects = JSON.parse(signatureBounds);
        var page = signatureFields.page;
        var pageNumber = 0;
        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
            if (page === this.formFieldLoadedDocument.getPage(k)) {
                break;
            }
            pageNumber++;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampObjects) && stampObjects !== '') {
            var left = this.convertPixelToPoint(boundsObjects['x']);
            var top_9 = this.convertPixelToPoint(boundsObjects['y']);
            var width = this.convertPixelToPoint(boundsObjects['width']);
            var height = this.convertPixelToPoint(boundsObjects['height']);
            var annotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFreeTextAnnotation */ .Bik({ x: left, y: top_9, width: width, height: height });
            annotation.setAppearance(true);
            annotation._dictionary.set('T', currentFieldName);
            var fontSize = fontSizes > 0 ? fontSizes : height / 2;
            var fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.helvetica;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontName)) {
                var family = fontName;
                if (family.includes('Times New Roman')) {
                    fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.timesRoman;
                }
                else if (family.includes('Courier')) {
                    fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.courier;
                }
                else if (family.includes('Symbol')) {
                    fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.symbol;
                }
                else if (family.includes('ZapfDingbats')) {
                    fontFamilyEnum = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.zapfDingbats;
                }
            }
            var fontStyle = this.getFontStyle();
            annotation.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .pa4(fontFamilyEnum, this.convertPixelToPoint(fontSize), fontStyle);
            annotation.text = stampObjects;
            annotation.rotationAngle = this.getRotateAngle(page.rotation);
            annotation.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.print;
            annotation.setValues('AnnotationType', 'Signature');
            annotation.setAppearance(true);
            page.annotations.add(annotation);
        }
    };
    FormFieldsBase.prototype.drawFieldImage = function (resultObjects, signatureFields, currentFieldName, signatureBounds) {
        var stampObjects = JSON.parse(resultObjects);
        var boundsObjects = JSON.parse(signatureBounds);
        var page = signatureFields.page;
        var pageNumber = 0;
        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
            if (page === this.formFieldLoadedDocument.getPage(k)) {
                break;
            }
            pageNumber++;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampObjects) && stampObjects !== '') {
            var imageUrl = (stampObjects.toString()).split(',')[1];
            var left = this.convertPixelToPoint(boundsObjects['x']);
            var top_10 = this.convertPixelToPoint(boundsObjects['y']);
            var width = this.convertPixelToPoint(boundsObjects['width']);
            var height = this.convertPixelToPoint(boundsObjects['height']);
            var rubberStampAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRubberStampAnnotation */ .tLx({ x: left, y: top_10, width: width, height: height });
            var bitmap = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBitmap */ .evC(imageUrl);
            var bounds = {
                x: 0,
                y: 0,
                width: width,
                height: height
            };
            rubberStampAnnotation.appearance.normal.graphics.drawImage(bitmap, bounds);
            rubberStampAnnotation.rotationAngle = this.getRotateAngle(page.rotation);
            rubberStampAnnotation._dictionary.set('T', currentFieldName);
            rubberStampAnnotation.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.print;
            rubberStampAnnotation.setAppearance(true);
            page.annotations.add(rubberStampAnnotation);
        }
    };
    FormFieldsBase.prototype.drawFieldPath = function (resultObjects, signatureFields, currentFieldName, signatureBounds) {
        var stampObjects = JSON.parse(resultObjects);
        var boundsObjects = JSON.parse(signatureBounds);
        var page = signatureFields.page;
        var pageNumber = 0;
        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
            if (page === this.formFieldLoadedDocument.getPage(k)) {
                break;
            }
            pageNumber++;
        }
        if (stampObjects.length > 0) {
            var rotationAngle = this.GetRotateAngle(page.rotation);
            var left = this.convertPixelToPoint(boundsObjects['x']);
            var top_11 = this.convertPixelToPoint(boundsObjects['y']);
            var width = this.convertPixelToPoint(boundsObjects['width']);
            var height = this.convertPixelToPoint(boundsObjects['height']);
            if (rotationAngle !== 0) {
                left = this.convertPixelToPoint(signatureFields.bounds.x);
                top_11 = this.convertPixelToPoint(signatureFields.bounds.y);
                width = this.convertPixelToPoint(signatureFields.bounds.width);
                height = this.convertPixelToPoint(signatureFields.bounds.height);
            }
            var minimumX = -1;
            var minimumY = -1;
            var maximumX = -1;
            var maximumY = -1;
            for (var p = 0; p < stampObjects.length; p++) {
                var value = stampObjects[parseInt(p.toString(), 10)];
                if (minimumX === -1) {
                    minimumX = value.x;
                    minimumY = value.y;
                    maximumX = value.x;
                    maximumY = value.y;
                }
                else {
                    var point1 = value.x;
                    var point2 = value.y;
                    if (minimumX >= point1) {
                        minimumX = point1;
                    }
                    if (minimumY >= point2) {
                        minimumY = point2;
                    }
                    if (maximumX <= point1) {
                        maximumX = point1;
                    }
                    if (maximumY <= point2) {
                        maximumY = point2;
                    }
                }
            }
            var newDifferenceX = (maximumX - minimumX) / width;
            var newDifferenceY = (maximumY - minimumY) / height;
            var linePoints = [];
            var isNewValues = 0;
            if (rotationAngle !== 0) {
                for (var j = 0; j < stampObjects.length; j++) {
                    var value = stampObjects[parseInt(j.toString(), 10)];
                    var path = value.command.toString();
                    if (path === 'M' && j !== 0) {
                        isNewValues = j;
                        break;
                    }
                    linePoints.push({
                        x: parseFloat(value.x.toString()),
                        y: parseFloat(value.y.toString())
                    });
                }
                linePoints = [];
                for (var z = 0; z < stampObjects.length; z++) {
                    var value = stampObjects[parseInt(z.toString(), 10)];
                    linePoints.push({
                        x: ((parseFloat(value.x.toString()) - minimumX) / newDifferenceX) + left,
                        y: this.formFieldLoadedDocument.getPage(pageNumber).size.height -
                            ((parseFloat(value.y.toString()) - minimumY) / newDifferenceY) - top_11
                    });
                }
            }
            else {
                for (var k = 0; k < stampObjects.length; k++) {
                    var value = stampObjects[parseInt(k.toString(), 10)];
                    var path = value.command.toString();
                    if (path === 'M' && k !== 0) {
                        isNewValues = k;
                        break;
                    }
                    var newX = ((parseFloat(value.y.toString()) - minimumY) / newDifferenceY);
                    linePoints.push({
                        x: ((parseFloat(value.x.toString()) - minimumX) / newDifferenceX) + left,
                        y: this.formFieldLoadedDocument.getPage(pageNumber).size.height - newX - top_11
                    });
                }
            }
            var inkAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfInkAnnotation */ .WBW({ x: left, y: top_11, width: width, height: height }, linePoints);
            inkAnnotation.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationFlag */ .gKn.print;
            var bounds = { x: inkAnnotation.bounds.x, y: (page.size.height -
                    (inkAnnotation.bounds.y + inkAnnotation.bounds.height)), width: inkAnnotation.bounds.width,
                height: inkAnnotation.bounds.height };
            inkAnnotation.bounds = bounds;
            inkAnnotation.border.width = 0;
            linePoints = [];
            if (rotationAngle !== 0) {
                var pathCollection = [];
                for (var t = isNewValues; t < stampObjects.length; t++) {
                    var value = stampObjects[parseInt(t.toString(), 10)];
                    var path = value.command.toString();
                    if (path === 'M' && t !== isNewValues) {
                        pathCollection.push(linePoints);
                        linePoints = [];
                    }
                    linePoints.push({ x: parseFloat(value.x.toString()), y: parseFloat(value.y.toString()) });
                }
                if (linePoints.length > 0) {
                    pathCollection.push(linePoints);
                }
                for (var w = 0; w < pathCollection.length; w++) {
                    var pointsCollections = pathCollection[parseInt(w.toString(), 10)];
                    linePoints = [];
                    if (pointsCollections.length > 0) {
                        for (var z = 0; z < stampObjects.length; z++) {
                            var value = stampObjects[parseInt(z.toString(), 10)];
                            linePoints.push({
                                x: ((parseFloat(value.x.toString()) - minimumX) / newDifferenceX) + left,
                                y: this.formFieldLoadedDocument.getPage(pageNumber).size.height -
                                    ((parseFloat(value.y.toString()) - minimumY) / newDifferenceY) - top_11
                            });
                        }
                        inkAnnotation.inkPointsCollection.push(linePoints);
                    }
                    linePoints = [];
                }
            }
            else {
                for (var r = 0; r < stampObjects.length; r++) {
                    var value = stampObjects[parseInt(r.toString(), 10)];
                    var path = value.command.toString();
                    if (path === 'M' && r !== 0) {
                        inkAnnotation.inkPointsCollection.push(linePoints);
                        linePoints = [];
                    }
                    var newX = ((parseFloat(value.y.toString()) - minimumY) / newDifferenceY);
                    linePoints.push({
                        x: ((parseFloat(value.x.toString()) - minimumX) / newDifferenceX) + left,
                        y: this.formFieldLoadedDocument.getPage(pageNumber).size.height - newX - top_11
                    });
                }
                if (linePoints.length > 0) {
                    inkAnnotation.inkPointsCollection.push(linePoints);
                }
            }
            inkAnnotation._dictionary.set('T', currentFieldName);
            inkAnnotation.setAppearance(true);
            this.formFieldLoadedDocument.getPage(pageNumber).annotations.add(inkAnnotation);
        }
    };
    FormFieldsBase.prototype.addSigntureFieldItems = function (field) {
        if (field instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfSignatureField */ .Njn) {
            var signatureField = field;
            if (signatureField.itemsCount > 0) {
                for (var i = 0; i < signatureField.itemsCount; i++) {
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureField.itemAt(i).page)) {
                        var item = signatureField.itemAt(i).page;
                        var j = 0;
                        for (var k = 0; k < this.formFieldLoadedDocument.pageCount; k++) {
                            if (item === this.formFieldLoadedDocument.getPage(j)) {
                                break;
                            }
                            j++;
                        }
                        this.addSignatureField(signatureField, j, signatureField.itemAt(i));
                    }
                }
            }
        }
    };
    FormFieldsBase.prototype.addSignatureField = function (signatureField, index, signatureFieldItem) {
        var formFields = new PdfRenderedFields();
        var bounds = signatureFieldItem.bounds;
        formFields.Name = 'SignatureField';
        formFields.ToolTip = signatureField.toolTip;
        formFields.FieldName = signatureField.name;
        formFields.ActualFieldName = signatureField.name;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureFieldItem)) {
            formFields.LineBounds = { X: bounds.x, Y: bounds.y, Width: bounds.width, Height: bounds.height };
        }
        else {
            formFields.LineBounds = { X: signatureField.bounds.x, Y: signatureField.bounds.y,
                Width: signatureField.bounds.width, Height: signatureField.bounds.height };
        }
        formFields.PageIndex = index;
        formFields.TabIndex = signatureField.tabIndex;
        formFields.BorderWidth = signatureField.border.width;
        formFields.BorderStyle = signatureField.border.style;
        formFields.IsReadonly = signatureField.readOnly;
        formFields.IsRequired = signatureField.required;
        formFields.Visible = signatureField.visibility;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureField.borderColor)) {
            formFields.BorderColor = {
                R: signatureField.borderColor.r, G: signatureField.borderColor.g,
                B: signatureField.borderColor.b
            };
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signatureField.backColor)) {
            formFields.BackColor = { R: signatureField.backColor.r, G: signatureField.backColor.g, B: signatureField.backColor.b };
        }
        else if (formFields.IsReadonly) {
            formFields.IsTransparent = true;
        }
        formFields.IsSignatureField = true;
        formFields.Rotation = signatureField.rotationAngle;
        formFields.RotationAngle = this.GetRotateAngle(signatureField.page.rotation);
        var initialField = signatureField._dictionary.get('InitialField');
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(initialField)) {
            formFields.IsInitialField = initialField;
        }
        if (signatureField._dictionary.has('CustomData')) {
            formFields.CustomData = JSON.parse(signatureField._dictionary.get('CustomData'));
        }
        if (signatureField._dictionary.has('Id')) {
            formFields.Id = signatureField._dictionary.get('Id');
        }
        this.PdfRenderedFormFields.push(formFields);
    };
    FormFieldsBase.prototype.retrieveInkAnnotation = function (loadedDocument) {
        var count = 1;
        for (var i = 0; i < loadedDocument.pageCount; i++) {
            var loadedPage = loadedDocument.getPage(i);
            var oldPageAnnotations = loadedPage.annotations;
            var totalAnnotation = parseInt(oldPageAnnotations.count.toString(), 10);
            for (var j = 0; j < totalAnnotation; j++) {
                var annotation = oldPageAnnotations.at(j);
                if (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfInkAnnotation */ .WBW) {
                    var outputstring = '';
                    var inkAnnot = annotation;
                    var inkListX = [];
                    var inkListY = [];
                    if (inkAnnot._dictionary.has('T') && !inkAnnot._dictionary.has('NM')) {
                        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkAnnot.inkPointsCollection)) {
                            for (var m = 0; m < inkAnnot.inkPointsCollection.length; m++) {
                                var inkList = inkAnnot.inkPointsCollection[parseInt(m.toString(), 10)];
                                for (var k = 0; k < inkList.length; k++) {
                                    var x = void 0;
                                    var y = void 0;
                                    if (loadedPage.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle90) {
                                        x = inkList[k].y;
                                        y = inkList[k].x;
                                    }
                                    else if (loadedPage.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle180) {
                                        x = loadedPage.size.width - inkList[k].x;
                                        y = inkList[k].y;
                                    }
                                    else if (loadedPage.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRotationAngle */ .GdR.angle270) {
                                        x = loadedPage.size.width - inkList[k].y;
                                        y = loadedPage.size.height - inkList[k].x;
                                    }
                                    else {
                                        x = inkList[k].x;
                                        y = loadedPage.size.height - inkList[k].y;
                                    }
                                    if (k === 0) {
                                        outputstring += 'M' + x + ',' + y + ' ';
                                    }
                                    else {
                                        outputstring += 'L' + x + ',' + y + ' ';
                                    }
                                    inkListX.push(x);
                                    inkListY.push(y);
                                }
                            }
                        }
                        var formFields = new PdfRenderedFields();
                        if (inkAnnot._dictionary.has('T')) {
                            formFields.FieldName = inkAnnot._dictionary.get('T');
                        }
                        formFields.FieldName = formFields.FieldName + '_' + count;
                        formFields.Name = 'ink';
                        var rotationAngle = loadedPage.rotation;
                        var isFieldRotated = false;
                        if (annotation.rotationAngle !== 0) {
                            isFieldRotated = true;
                        }
                        var bounds = { X: inkAnnot.bounds.x, Y: inkAnnot.bounds.y, Width: inkAnnot.bounds.width,
                            Height: inkAnnot.bounds.height };
                        formFields.LineBounds = this.getBounds(bounds, loadedPage.size.height, loadedPage.size.width, rotationAngle, !isFieldRotated);
                        formFields.Value = outputstring;
                        formFields.PageIndex = i;
                        formFields.BorderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkAnnot.color) ?
                            { r: inkAnnot.color.r, g: inkAnnot.color.g, b: inkAnnot.color.b } : { R: 0, G: 0, B: 0 };
                        formFields.Rotation = annotation.rotationAngle;
                        this.PdfRenderedFormFields.push(formFields);
                        count++;
                    }
                }
                else if (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFreeTextAnnotation */ .Bik) {
                    var inkAnnot = annotation;
                    if (inkAnnot._dictionary.has('T') && !inkAnnot._dictionary.has('NM') && !inkAnnot._dictionary.has('M')) {
                        var formFields = new PdfRenderedFields();
                        formFields.FieldName = inkAnnot._dictionary.get('T') + '_' + count;
                        var bounds = { X: inkAnnot.bounds.x, Y: inkAnnot.bounds.y, Width: inkAnnot.bounds.width,
                            Height: inkAnnot.bounds.height };
                        formFields.LineBounds = bounds;
                        formFields.Name = 'SignatureText';
                        formFields.FontFamily = this.getFontFamilyString(inkAnnot.font._fontFamily);
                        formFields.FontSize = this.convertPointtoPixel(inkAnnot.font.size);
                        formFields.Value = inkAnnot.text;
                        formFields.PageIndex = i;
                        formFields.BorderColor = inkAnnot.borderColor;
                        this.PdfRenderedFormFields.push(formFields);
                        count++;
                    }
                }
                else if (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfRubberStampAnnotation */ .tLx) {
                    var stampAnnotation = annotation;
                    var pdfRenderedFormFields = [];
                    for (var _i = 0, _a = this.PdfRenderedFormFields; _i < _a.length; _i++) {
                        var formfield = _a[_i];
                        if (formfield.ActualFieldName === stampAnnotation._dictionary._map.T) {
                            pdfRenderedFormFields.push(formfield);
                            break;
                        }
                    }
                    if (stampAnnotation._dictionary.has('T') && !stampAnnotation._dictionary.has('NM') && !stampAnnotation._dictionary.has('M')
                        && pdfRenderedFormFields.length > 0 && this.pdfViewerBase.isSignatureWithInRect(this.pdfViewerBase.canvasRectArray(pdfRenderedFormFields[0].LineBounds), this.pdfViewerBase.canvasRectArray(stampAnnotation.bounds))) {
                        var formFields = new PdfRenderedFields();
                        formFields.FieldName = stampAnnotation._dictionary.get('T') + '_' + count;
                        var dictionary = annotation._dictionary.get('AP');
                        var pageRender = new _index__WEBPACK_IMPORTED_MODULE_2__/* .PageRenderer */ .H5v(this.pdfViewer, this.pdfViewerBase);
                        formFields.LineBounds = {
                            X: stampAnnotation.bounds.x, Y: stampAnnotation.bounds.y,
                            Width: stampAnnotation.bounds.width, Height: stampAnnotation.bounds.height
                        };
                        formFields.Name = 'SignatureImage';
                        formFields.PageIndex = i;
                        this.PdfRenderedFormFields.push(formFields);
                        count++;
                        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(dictionary)) {
                            var pdfReference = annotation._dictionary.get('AP');
                            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(pdfReference) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(pdfReference.dictionary) && pdfReference.dictionary.has('N')) {
                                var apDictionary = pdfReference.dictionary;
                                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(apDictionary)) {
                                    pageRender.findStampImage(annotation);
                                }
                            }
                        }
                        else if (dictionary.has('N')) {
                            var template = annotation.createTemplate();
                            if (template.size.width === 0 || template.size.height === 0 || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(template._appearance)) {
                                pageRender.findStampImage(annotation);
                            }
                            else {
                                formFields.PageIndex = i;
                                pageRender.findStampTemplate(annotation, formFields, formFields.Rotation, pageRender.annotationOrder.length - 1, template, true, formFields.FieldName, this.PdfRenderedFormFields, formFields.PageIndex);
                            }
                        }
                    }
                }
            }
        }
    };
    FormFieldsBase.prototype.getFontFamilyString = function (fontFamily, form, fontKey) {
        switch (fontFamily) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.helvetica:
                return 'Helvetica';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.timesRoman:
                return 'Times New Roman';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.courier:
                return 'Courier';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.symbol:
                return 'Symbol';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qrg.zapfDingbats:
                return 'ZapfDingbats';
            default:
                if (form && form._dictionary.has('DR')) {
                    var baseFontName = void 0;
                    var resources = form._dictionary.get('DR');
                    if (resources && resources.has('Font')) {
                        var fontResources = resources.get('Font');
                        if (fontResources && fontResources.has(fontKey)) {
                            var fontDictionary = fontResources.get(fontKey);
                            if (fontDictionary && fontDictionary.has('BaseFont')) {
                                baseFontName = fontDictionary.get('BaseFont').name;
                                if (baseFontName.indexOf('+') !== -1) {
                                    baseFontName = baseFontName.substring(baseFontName.indexOf('+') + 1);
                                }
                                if (baseFontName.endsWith('-Regular')) {
                                    baseFontName = baseFontName.slice(0, -8);
                                }
                                return baseFontName;
                            }
                        }
                    }
                }
                return 'Helvetica';
        }
    };
    /**
     * Maps the viewer symbology string onto the PDF engine symbology.
     *
     * @param {string} symbology - The viewer symbology.
     * @returns {PdfBarcodeSymbology} The engine symbology.
     */
    FormFieldsBase.prototype.getBarcodeSymbology = function (symbology) {
        switch (symbology) {
            case 'QRCode':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeSymbology */ .YFL.QR;
            case 'DataMatrix':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeSymbology */ .YFL.DataMatrix;
            default:
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeSymbology */ .YFL.PDF417;
        }
    };
    /**
     * Maps the viewer value format string onto the PDF engine value format.
     *
     * @param {string} valueFormat - The viewer value format.
     * @returns {PdfBarcodeValueFormat} The engine value format.
     */
    FormFieldsBase.prototype.getBarcodeValueFormat = function (valueFormat) {
        switch (valueFormat) {
            case 'Xml':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeValueFormat */ .pTq.XML;
            case 'CustomValue':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeValueFormat */ .pTq.CustomScript;
            default:
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeValueFormat */ .pTq.TabDelimited;
        }
    };
    /**
     * Maps the viewer error correction string onto the PDF417 engine level.
     *
     * @param {string} level - The viewer error correction level.
     * @returns {Pdf417ErrorCorrectionLevel} The engine level.
     */
    FormFieldsBase.prototype.getPdf417ErrorCorrectionLevel = function (level) {
        switch (level) {
            case 'Level0':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level0;
            case 'Level1':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level1;
            case 'Level2':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level2;
            case 'Level3':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level3;
            case 'Level4':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level4;
            case 'Level5':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level5;
            case 'Level6':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level6;
            case 'Level7':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level7;
            case 'Level8':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level8;
            default:
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .Pdf417ErrorCorrectionLevel */ .TIS.Level5;
        }
    };
    /**
     * Maps the viewer error correction string onto the QR Code engine level.
     *
     * @param {string} level - The viewer error correction level.
     * @returns {PdfQRErrorCorrectionLevel} The engine level.
     */
    FormFieldsBase.prototype.getQrErrorCorrectionLevel = function (level) {
        switch (level) {
            case 'Low':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfQRErrorCorrectionLevel */ .exU.Low;
            case 'Quartile':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfQRErrorCorrectionLevel */ .exU.Quartile;
            case 'High':
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfQRErrorCorrectionLevel */ .exU.High;
            default:
                return _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfQRErrorCorrectionLevel */ .exU.Medium;
        }
    };
    /**
     * Persists a barcode field as a native `PdfBarcodeField`.
     *
     * @param {PdfPage} loadedPage - The page the field belongs to.
     * @param {any} formFieldAttributes - The stored form field attributes.
     * @returns {PdfBarcodeField} The barcode field.
     */
    FormFieldsBase.prototype.saveBarcodeField = function (loadedPage, formFieldAttributes) {
        var barcodeName = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.name) ? 'barcode' : formFieldAttributes.name;
        var textBounds = this.convertFieldBounds(formFieldAttributes);
        var rotationAngle = loadedPage.rotation;
        var isFieldRotated = false;
        if (formFieldAttributes.rotation !== 0) {
            isFieldRotated = true;
        }
        var fieldBounds = this.getBounds(textBounds, loadedPage.size.height, loadedPage.size.width, rotationAngle, isFieldRotated);
        var bound = { x: fieldBounds.X, y: fieldBounds.Y, width: fieldBounds.Width, height: fieldBounds.Height };
        var symbology = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.symbology) ? 'PDF417' : formFieldAttributes.symbology;
        var barcodeOptions = { symbology: this.getBarcodeSymbology(symbology) };
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.xDimension) && formFieldAttributes.xDimension > 1) {
            barcodeOptions.xDimention = formFieldAttributes.xDimension;
        }
        var errorLevel = formFieldAttributes.errorCorrectionLevel;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(errorLevel)) {
            barcodeOptions.errorCorrectionLevel = symbology === 'PDF417'
                ? this.getPdf417ErrorCorrectionLevel(errorLevel)
                : this.getQrErrorCorrectionLevel(errorLevel);
        }
        var valueFormat = this.getBarcodeValueFormat(formFieldAttributes.valueFormat);
        var customScript = valueFormat === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeValueFormat */ .pTq.CustomScript
            ? this.wrapCustomValueAsScript(formFieldAttributes.customValue)
            : ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.customCalculationScript)
                ? '' : formFieldAttributes.customCalculationScript);
        var barcodeField = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_1__/* .PdfBarcodeField */ .fzK(loadedPage, barcodeName, bound, {
            barcodeOptions: barcodeOptions,
            valueFormat: valueFormat,
            includeFieldNames: formFieldAttributes.includeFieldNames !== false,
            fields: Array.isArray(formFieldAttributes.fields) ? formFieldAttributes.fields : [],
            caption: (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.caption) ? '' : formFieldAttributes.caption,
            compressData: formFieldAttributes.compressData === true,
            customCalculationScript: customScript
        });
        barcodeField.readOnly = true;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.backgroundColor)) {
            barcodeField.backColor = { r: formFieldAttributes.backgroundColor.r,
                g: formFieldAttributes.backgroundColor.g, b: formFieldAttributes.backgroundColor.b };
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.borderColor)) {
            var isTransparentBorder = formFieldAttributes.borderColor.a === 0 ? true : false;
            barcodeField.borderColor = { r: formFieldAttributes.borderColor.r,
                g: formFieldAttributes.borderColor.g, b: formFieldAttributes.borderColor.b,
                isTransparent: isTransparentBorder };
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.thickness)) {
            barcodeField.border.width = formFieldAttributes.thickness;
        }
        barcodeField.required = formFieldAttributes.isRequired;
        barcodeField.visibility = this.getFormFieldsVisibility(formFieldAttributes.visibility);
        barcodeField.toolTip = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.tooltip) ? '' : formFieldAttributes.tooltip;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(formFieldAttributes.customData)) {
            barcodeField._dictionary.set('CustomData', JSON.stringify(formFieldAttributes.customData));
        }
        return barcodeField;
    };
    /**
     *
     * @param {string} customValue - The viewer-side custom value.
     * @returns {string} The wrapped script.
     */
    FormFieldsBase.prototype.wrapCustomValueAsScript = function (customValue) {
        var payload = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(customValue) ? '' : customValue;
        return 'event.value = ' + JSON.stringify(payload) + ';';
    };
    return FormFieldsBase;
}());

/**
 * @private
 */
var PdfRenderedFields = /** @class */ (function () {
    function PdfRenderedFields() {
        this.ActualFieldName = null;
        this.FontColor = { R: 0, G: 0, B: 0 };
        this.BackColor = { R: 0, G: 0, B: 0 };
        this.BorderColor = { R: 0, G: 0, B: 0 };
        this.CheckBoxGroupName = null;
        this.Alignment = 0;
        this.BorderStyle = 0;
        this.BorderWidth = 0;
        this.CheckBoxGroupName = null;
        this.CheckBoxIndex = null;
        this.ComboBoxList = [];
        this.FieldName = null;
        this.Font = null;
        this.FontFamily = null;
        this.FontSize = 0;
        this.FontStyle = 0;
        this.GroupName = null;
        this.InsertSpaces = false;
        this.IsAutoSize = false;
        this.IsInitialField = false;
        this.IsReadonly = false;
        this.IsRequired = false;
        this.IsSignatureField = false;
        this.IsTransparent = false;
        this.MaxLength = 0;
        this.MultiSelect = false;
        this.Multiline = false;
        this.Name = null;
        this.PageIndex = 0;
        this.Rotation = 0;
        this.RotationAngle = 0;
        this.Selected = false;
        this.SelectedList = [];
        this.SelectedValue = null;
        this.TabIndex = 0;
        this.Text = null;
        this.TextList = [];
        this.ToolTip = null;
        this.Value = null;
        this.Visible = 0;
        this.CustomData = null;
    }
    return PdfRenderedFields;
}());



/***/ })

}]);