"use strict";
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[8923],{

/***/ 55163:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LG: () => (/* binding */ PdfField),
/* harmony export */   Nj: () => (/* binding */ PdfSignatureField),
/* harmony export */   PX: () => (/* binding */ PdfTextBoxField),
/* harmony export */   WT: () => (/* binding */ PdfComboBoxField),
/* harmony export */   ZL: () => (/* binding */ PdfButtonField),
/* harmony export */   i5: () => (/* binding */ PdfListBoxField),
/* harmony export */   mO: () => (/* binding */ PdfCheckBoxField),
/* harmony export */   pt: () => (/* binding */ PdfListField),
/* harmony export */   tv: () => (/* binding */ _PdfDefaultAppearance),
/* harmony export */   uC: () => (/* binding */ PdfRadioButtonListField)
/* harmony export */ });
/* harmony import */ var _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(52373);
/* harmony import */ var _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(51956);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(34483);
/* harmony import */ var _enumerator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(71256);
/* harmony import */ var _base_stream__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(11738);
/* harmony import */ var _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(74703);
/* harmony import */ var _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(92995);
/* harmony import */ var _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(46428);
/* harmony import */ var _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(37209);
/* harmony import */ var _annotations_pdf_appearance__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(28430);
/* harmony import */ var _graphics_pdf_path__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(84585);
/* harmony import */ var _annotations_annotation_collection__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(70675);
/* harmony import */ var _pdf_action__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(29445);
/* harmony import */ var _security_digital_signature_x509_x509_cipher_handler__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(20687);
/* harmony import */ var _security_digital_signature_asn1_identifier_mapping__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(18949);
/* harmony import */ var _security_digital_signature_asn1_unique_encoding_element__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(78805);
/* harmony import */ var _security_digital_signature_signature_ron_cipher__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(16003);
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(13040);
var __extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();


















/**
 * `PdfField` class represents the base class for form field objects.
 * ```typescript
 * // Load an existing PDF document
 * let document: PdfDocument = new PdfDocument(data, password);
 * // Access the form field at index 0
 * let field: PdfField = document.form.fieldAt(0);
 * // Gets the count of the loaded field items
 * let count: number = field.itemsCount;
 * // Save the document
 * document.save('output.pdf');
 * // Destroy the document
 * document.destroy();
 * ```
 */
var PdfField = /** @class */ (function () {
    function PdfField() {
        /**
         * Enables grouping behavior across related widgets.
         *
         * @private
         */
        this._enableGrouping = false;
        /**
         * Indicates whether the field resides on a duplicated page.
         *
         * @private
         */
        this._isDuplicatePage = false;
        /**
         * Indicates whether the field is visible.
         *
         * @private
         */
        this._visible = true;
        /**
         * Indicates transparent background for the field.
         *
         * @private
         */
        this._isTransparentBackColor = false;
        /**
         * Indicates transparent border for the field.
         *
         * @private
         */
        this._isTransparentBorderColor = false;
        /**
         * Default font used for field content.
         *
         * @private
         */
        this._defaultFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.helvetica, 8);
        /**
         * Font used for field appearance generation.
         *
         * @private
         */
        this._appearanceFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.helvetica, 10, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular);
        /**
         * Default font used for list item text.
         *
         * @private
         */
        this._defaultItemFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.timesRoman, 12);
        /**
         * Indicates whether the field should be flattened.
         *
         * @private
         */
        this._flatten = false;
        /**
         * Font used for circle caption rendering.
         *
         * @private
         */
        this._circleCaptionFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.helvetica, 8, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular);
        /**
         * Indicates whether field updates are in progress.
         *
         * @private
         */
        this._isUpdating = false;
        /**
         * Indicates whether field data is being imported.
         *
         * @private
         */
        this._isImport = false;
        /**
         * Export value used for checkable fields.
         *
         * @private
         */
        this._exportValue = 'Yes';
    }
    Object.defineProperty(PdfField.prototype, "itemsCount", {
        /**
         * Gets the count of the loaded field items (Read only).
         *
         * @returns {number} Items count.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the count of the loaded field items
         * let count: number = field.itemsCount;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._kids ? this._kids.length : 0;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "form", {
        /**
         * Gets the form object of the field (Read only).
         *
         * @returns {PdfForm} Form.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the form object of the field
         * let form: PdfForm = field.form;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._form;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "name", {
        /**
         * Gets the name of the field (Read only).
         *
         * @returns {string} Field name.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the name of the field
         * let name: string = field.name;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (typeof this._name === 'undefined') {
                var names = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getInheritableProperty */ .m8q)(this._dictionary, 'T', false, false, 'Parent');
                if (names && names.length > 0) {
                    if (names.length === 1) {
                        this._name = names[0];
                    }
                    else {
                        this._name = names.slice().reverse().join('.');
                    }
                }
            }
            return this._name;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "actualName", {
        /**
         * Gets the actual name of the field (Read only).
         *
         * @private
         * @returns {string} Actual name.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the actual name of the field
         * let name: string = field.actualName;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (typeof this._actualName === 'undefined' && this._dictionary && this._dictionary.has('T')) {
                var name_1 = this._dictionary.get('T');
                if (name_1 && typeof name_1 === 'string') {
                    this._actualName = name_1;
                }
            }
            return this._actualName;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "mappingName", {
        /**
         * Gets the mapping name to be used when exporting interactive form field data from the document.
         *
         * @returns {string} Mapping name.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the mapping name of the field
         * let name: string = field.mappingName;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (typeof this._mappingName === 'undefined' && this._dictionary.has('TM')) {
                var name_2 = this._dictionary.get('TM');
                if (name_2 && typeof name_2 === 'string') {
                    this._mappingName = name_2;
                }
            }
            return this._mappingName;
        },
        /**
         * Sets the mapping name to be used when exporting interactive form field data from the document.
         *
         * @param {string} value Mapping name.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the mapping name of the field
         * field.mappingName = 'Author';
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (typeof this.mappingName === 'undefined' || this._mappingName !== value) {
                this._mappingName = value;
                this._dictionary.update('TM', value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "toolTip", {
        /**
         * Gets the tool tip of the form field.
         *
         * @returns {string} Tooltip.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the tool tip value of the field
         * let toolTip: string = field.toolTip;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (typeof this._alternateName === 'undefined' && this._dictionary && this._dictionary.has('TU')) {
                var name_3 = this._dictionary.get('TU');
                if (name_3 && typeof name_3 === 'string') {
                    this._alternateName = name_3;
                }
            }
            return this._alternateName;
        },
        /**
         * Sets the tool tip of the form field.
         *
         * @param {string} value Tooltip.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the tool tip value of the field
         * field.toolTip = 'Author of the document';
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (typeof this.toolTip === 'undefined' || this._alternateName !== value) {
                this._alternateName = value;
                this._dictionary.update('TU', value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "visibility", {
        /**
         * Gets the form field visibility.
         *
         * @returns {PdfFormFieldVisibility} Field visibility option.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the form field visibility.
         * let visibility: PdfFormFieldVisibility = field.visibility;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var value;
            if (this._isLoaded) {
                value = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.visible;
                var widget = this.itemAt(this._defaultIndex);
                var flag = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.default;
                if (widget && widget._hasFlags) {
                    flag = widget.flags;
                }
                else if (this._dictionary.has('F')) {
                    flag = this._dictionary.get('F');
                }
                else {
                    return _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.visibleNotPrintable;
                }
                var flagValue = 3;
                if ((flag & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.hidden) === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.hidden) {
                    flagValue = 0;
                }
                if ((flag & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.noView) === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.noView) {
                    flagValue = 1;
                }
                if ((flag & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.print) !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.print) {
                    flagValue &= 2;
                }
                switch (flagValue) {
                    case 0:
                        value = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.hidden;
                        break;
                    case 1:
                        value = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.hiddenPrintable;
                        break;
                    case 2:
                        value = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.visibleNotPrintable;
                        break;
                    case 3:
                        value = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.visible;
                        break;
                }
            }
            else {
                if (typeof this._visibility === 'undefined') {
                    this._visibility = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.visible;
                }
                value = this._visibility;
            }
            return value;
        },
        /**
         * Sets the form field visibility.
         *
         * @param {PdfFormFieldVisibility} value visibility.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the form field visibility.
         * field.visibility = PdfFormFieldVisibility.visible;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            var widget = this.itemAt(this._defaultIndex);
            if (this._isLoaded) {
                if (widget && (!widget._hasFlags || this.visibility !== value)) {
                    (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._updateVisibility */ .p$c)(widget._dictionary, value);
                    this._dictionary._updated = true;
                }
                else if (!this._dictionary.has('F') || this.visibility !== value) {
                    (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._updateVisibility */ .p$c)(this._dictionary, value);
                    this._dictionary._updated = true;
                }
            }
            else {
                if (this.visibility !== value) {
                    this._visibility = value;
                    switch (value) {
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.hidden:
                            widget.flags = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.hidden;
                            break;
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.hiddenPrintable:
                            widget.flags = (_enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.noView | _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.print);
                            break;
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.visible:
                            widget.flags = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.print;
                            break;
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldVisibility */ .pw.visibleNotPrintable:
                            widget.flags = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.default;
                            break;
                    }
                }
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "bounds", {
        /**
         * Gets the bounds.
         *
         * @returns {Rectangle} Bounds.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the bounds of list box field.
         * let bounds: Rectangle = field.bounds;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var value;
            var widget = this.itemAt(this._defaultIndex);
            if (widget) {
                widget._page = this.page;
            }
            if (widget && widget.bounds) {
                value = widget.bounds;
            }
            else if (this._dictionary && this._dictionary.has('Rect')) {
                value = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._calculateBounds */ .lNL)(this._dictionary, this.page);
            }
            if (typeof value === 'undefined' || value === null) {
                value = { x: 0, y: 0, width: 0, height: 0 };
            }
            return value;
        },
        /**
         * Sets the bounds.
         *
         * @param {Rectangle} value bounds.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the bounds.
         * field.bounds = {x: 10, y: 10, width: 100, height: 20};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value.x === 0 && value.y === 0 && value.width === 0 && value.height === 0) {
                throw new Error('Cannot set empty bounds');
            }
            var widget = this.itemAt(this._defaultIndex);
            if (this._isLoaded) {
                if (typeof widget === 'undefined' || this._dictionary.has('Rect')) {
                    this._dictionary.update('Rect', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getUpdatedBounds */ .yG8)([value.x, value.y, value.width, value.height], this.page));
                }
                else {
                    widget._page = this.page;
                    widget.bounds = value;
                }
            }
            else {
                widget._page = this.page;
                widget.bounds = value;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "rotate", {
        /**
         * Gets the rotation angle of the field.
         *
         * @returns {number} angle.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the rotation angle of the form field.
         * let rotate: number = field.rotate;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var widget = this.itemAt(this._defaultIndex);
            var angle;
            if (widget && typeof widget.rotate !== 'undefined') {
                angle = widget.rotate;
            }
            else if (this._mkDictionary && this._mkDictionary.has('R')) {
                angle = this._mkDictionary.get('R');
            }
            else if (this._dictionary.has('R')) {
                angle = this._dictionary.get('R');
            }
            else {
                for (var i = 0; i < this._kidsCount && typeof angle === 'undefined'; i++) {
                    if (i !== this._defaultIndex) {
                        widget = this.itemAt(i);
                        if (widget && typeof widget.rotate !== 'undefined') {
                            angle = widget.rotate;
                        }
                    }
                }
            }
            if (typeof angle === 'undefined') {
                angle = 0;
            }
            return angle;
        },
        /**
         * Sets the rotation angle of the field.
         *
         * @param {number} value rotation angle.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the rotation angle.
         * field.rotate = 90;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            var widget = this.itemAt(this._defaultIndex);
            if (widget) {
                widget.rotate = value;
            }
            else if (!this._dictionary.has('R') || this._dictionary.get('R') !== value) {
                this._dictionary.update('R', value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "color", {
        /**
         * Gets the fore color of the field.
         *
         * @returns {PdfColor} R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the fore color of the field.
         * let color: PdfColor = field.color;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var value = { r: 0, g: 0, b: 0 };
            var widget = this.itemAt(this._defaultIndex);
            if (widget && widget.color) {
                value = widget.color;
            }
            else if (this._defaultAppearance) {
                value = this._da.color;
            }
            return value;
        },
        /**
         * Sets the fore color of the field.
         *
         * @param {PdfColor} value R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the fore color of the field.
         * field.color = {r: 255, g: 0, b: 0};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            var widget = this.itemAt(this._defaultIndex);
            if (widget && widget.color && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(value)) {
                widget.color = value;
            }
            else {
                var isNew = false;
                if (!this._defaultAppearance) {
                    this._da = new _PdfDefaultAppearance('');
                    isNew = true;
                }
                if (isNew || this._da.color !== value) {
                    this._da.color = value;
                    this._dictionary.update('DA', this._da.toString());
                }
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "backColor", {
        /**
         * Gets the background color of the field.
         *
         * @returns {PdfColor} R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the background color of the field.
         * let backColor: PdfColor = field.backColor;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._parseBackColor(false);
        },
        /**
         * Sets the background color of the field.
         *
         * @param {PdfColor} value R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the background color of the field.
         * field.backColor = {r: 255, g: 0, b: 0};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._updateBackColor(value);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "borderColor", {
        /**
         * Gets the border color of the field.
         *
         * @returns {PdfColor} R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the border color of the field.
         * let borderColor: PdfColor = field.borderColor;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._parseBorderColor(true);
        },
        /**
         * Sets the border color of the field.
         *
         * @param {PdfColor} value Array with R, G, B, A color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the border color of the field.
         * field.borderColor = {r: 255, g: 0, b: 0};
         * // Sets the transparent border color of the field.
         * field.borderColor = {r: 255, g: 255, b: 255, isTransparent: true};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._updateBorderColor(value, true);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "readOnly", {
        /**
         * Gets a value indicating whether read only.
         *
         * @returns {boolean} read only or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets a value indicating whether read only.
         * let readOnly: boolean = field.readOnly;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return (this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.readOnly) !== 0;
        },
        /**
         * Sets a value indicating whether read only.
         *
         * @param {boolean} value read only or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets a value indicating whether read only.
         * field.readOnly = true;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value) {
                this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.readOnly;
            }
            else {
                if (this._fieldFlags === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.readOnly) {
                    this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.default;
                }
                this._fieldFlags &= ~_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.readOnly;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "required", {
        /**
         * Gets a value indicating whether the field is required.
         *
         * @returns {boolean} required or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets a value indicating whether the field is required.
         * let required: boolean = field.required;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return (this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.required) !== 0;
        },
        /**
         * Sets a value indicating whether the field is required.
         *
         * @param {boolean} value required or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets a value indicating whether the field is required.
         * field.required = true;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value) {
                this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.required;
            }
            else {
                this._fieldFlags &= ~_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.required;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "visible", {
        /**
         * Gets a value indicating the visibility of the field (Read only).
         *
         * @returns {boolean} visible or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets a value indicating the visibility of the field.
         * let visible: boolean = field.visible;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._isLoaded) {
                var widget = this.itemAt(this._defaultIndex);
                var flag = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.default;
                if (widget && widget._hasFlags) {
                    flag = widget.flags;
                }
                else if (this._dictionary.has('F')) {
                    flag = this._dictionary.get('F');
                }
                return flag !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.hidden;
            }
            else {
                return this._visible;
            }
        },
        /**
         * Sets a value indicating the visibility of the field.
         * Only applicable for newly created PDF form fields.
         *
         * @param {boolean} value or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets a value indicating the visibility of the field
         * field.visible = true;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (!this._isLoaded && this._visible !== value && !value) {
                this._visible = value;
                this.itemAt(this._defaultIndex).flags = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfAnnotationFlag */ .gK.hidden;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "border", {
        /**
         * Gets the width, style and dash of the border of the field.
         *
         * @returns {PdfInteractiveBorder} Border properties.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the width, style and dash of the border of the field.
         * let border: PdfInteractiveBorder = field.border;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var widget = this.itemAt(this._defaultIndex);
            var value;
            if (widget && widget._dictionary.has('BS')) {
                value = widget.border;
            }
            else {
                value = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfInteractiveBorder */ .RI({ style: _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.solid });
                if (!(this instanceof PdfButtonField)) {
                    value._width = 0;
                }
                value._dictionary = this._dictionary;
                if (this._dictionary !== null && typeof this._dictionary !== 'undefined' && this._dictionary.has('BS')) {
                    var border = this._dictionary.get('BS');
                    if (border) {
                        if (border.has('W')) {
                            value._width = border.get('W');
                        }
                        if (border.has('S')) {
                            var borderStyle = border.get('S');
                            if (borderStyle) {
                                switch (borderStyle.name) {
                                    case 'D':
                                        value._style = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.dashed;
                                        break;
                                    case 'B':
                                        value._style = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled;
                                        break;
                                    case 'I':
                                        value._style = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset;
                                        break;
                                    case 'U':
                                        value._style = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.underline;
                                        break;
                                    default:
                                        value._style = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.solid;
                                        break;
                                }
                            }
                        }
                        if (border.has('D')) {
                            value._dash = border.getArray('D');
                        }
                    }
                }
            }
            return value;
        },
        /**
         * Sets the width, style and dash of the border of the field.
         *
         * @param {PdfInteractiveBorder} value Border properties.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the width, style and dash of the border of the field.
         * field.border = new PdfInteractiveBorder({width: 2, style: PdfBorderStyle.solid});
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            var widget = this.itemAt(this._defaultIndex);
            if (widget) {
                widget.border.width = value.width;
                widget.border.style = value.style;
                this._updateBorder(widget._dictionary, value);
            }
            else {
                this._updateBorder(this._dictionary, value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "rotationAngle", {
        /**
         * Gets the rotation of the field (Read only).
         *
         * @returns {PdfRotationAngle} Rotation angle.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the rotation of the field.
         * let rotate: PdfRotationAngle = field.rotationAngle;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var widget = this.itemAt(this._defaultIndex);
            var mkDictionary;
            if (widget) {
                mkDictionary = widget._dictionary.get('MK');
            }
            else {
                mkDictionary = this._mkDictionary;
            }
            if (mkDictionary && mkDictionary.has('R')) {
                var rotationValue = mkDictionary.get('R');
                if (rotationValue !== undefined) {
                    switch (rotationValue) {
                        case 90:
                            return _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90;
                        case 180:
                            return _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle180;
                        case 270:
                            return _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle270;
                        default:
                            return _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0;
                    }
                }
            }
            if (!widget) {
                return _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0;
            }
            return widget.rotationAngle;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "export", {
        /**
         * Gets a value indicating whether the field is allow to export data or not.
         *
         * @returns {boolean} Allow to export data or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets a value indicating whether the field is allow to export data or not.
         * let export: boolean = field.export;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return !((this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.noExport) !== 0);
        },
        /**
         * Sets a value indicating whether the field is allow to export data or not.
         *
         * @param {boolean} value Allow to export data or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets a value indicating whether the field is allow to export data or not.
         * field.export = true;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value) {
                this._fieldFlags &= ~_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.noExport;
            }
            else {
                this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.noExport;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "actions", {
        /**
         * Gets the actions of the field. [Read-Only]
         *
         * @returns {PdfFieldActions} The actions.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the actions of the field
         * let actions: PdfFieldActions = field.actions;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (!this._actions) {
                this._actions = new _pdf_action__WEBPACK_IMPORTED_MODULE_12__/* .PdfFieldActions */ .oi(this);
            }
            return this._actions;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "tabIndex", {
        /**
         * Gets the tab index of annotation in current page.
         *
         * @returns {number} tab index.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the tab index of annotation in current page.
         * let tabIndex: number = field.tabIndex;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._isLoaded) {
                var annots = void 0;
                if (this.page._pageDictionary.has('Annots')) {
                    annots = this.page._pageDictionary.get('Annots');
                }
                if (this._kids && this._kids.length > 0) {
                    for (var _i = 0, _a = this._kids; _i < _a.length; _i++) {
                        var reference = _a[_i];
                        if (reference) {
                            if (this.page._pageDictionary.has('Annots')) {
                                if (annots) {
                                    var index1 = annots.indexOf(reference);
                                    if (index1 !== -1) {
                                        return index1;
                                    }
                                }
                            }
                        }
                    }
                }
                else if (this._dictionary && this._dictionary.has('Subtype') && this._dictionary.get('Subtype').name === 'Widget') {
                    if (this._ref) {
                        if (annots) {
                            var index1 = annots.indexOf(this._ref);
                            if (index1 !== -1) {
                                return index1;
                            }
                        }
                    }
                }
                return -1;
            }
            else {
                return this._tabIndex;
            }
        },
        /**
         * Sets the tab index of a annotation in the current page.
         *
         * @param {number} value index.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the tab index of annotation in current page.
         * field.tabIndex = 5;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._tabIndex = value;
            if (this._isLoaded) {
                var page = this.page;
                if (page &&
                    (page.tabOrder === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldsTabOrder */ .ni.manual ||
                        (this.form && this.form._tabOrder === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFormFieldsTabOrder */ .ni.manual))) {
                    if (page._pageDictionary.has('Annots')) {
                        var annots = page._pageDictionary.get('Annots');
                        var annotationCollection = new _annotations_annotation_collection__WEBPACK_IMPORTED_MODULE_11__/* .PdfAnnotationCollection */ .u(annots, this._crossReference, page);
                        page._annotations = annotationCollection;
                        var index = annots.indexOf(this._ref);
                        if (index < 0) {
                            index = this._annotationIndex;
                        }
                        var annotations = page.annotations._reArrange(this._ref, this._tabIndex, index);
                        page._pageDictionary.update('Annots', annotations);
                        page._pageDictionary._updated = true;
                    }
                }
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "page", {
        /**
         * Gets the page object of the form field (Read only).
         *
         * @returns {PdfPage} Page object.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the page object of the form field.
         * let page: PdfPage = field.page;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (!this._page) {
                var widget = this.itemAt(this._defaultIndex);
                var dictionary = (typeof widget !== 'undefined') ? widget._dictionary : this._dictionary;
                var document_1;
                if (this._crossReference) {
                    document_1 = this._crossReference._document;
                }
                var page = void 0;
                if (dictionary && dictionary.has('P')) {
                    var ref = dictionary.getRaw('P');
                    if (ref && document_1) {
                        for (var i = 0; i < document_1.pageCount; i++) {
                            var entry = document_1.getPage(i);
                            if (entry && entry._ref === ref) {
                                page = entry;
                                break;
                            }
                        }
                    }
                }
                if (!page && document_1) {
                    var widgetRef = (typeof widget !== 'undefined') ? widget._ref : this._ref;
                    if (!page && widgetRef) {
                        page = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._findPage */ .csF)(document_1, widgetRef);
                    }
                    if (!page && this._kids && this._kids.length > 0) {
                        for (var i = 0; i < this._kids.length; i++) {
                            page = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._findPage */ .csF)(document_1, this._kids[i]);
                            if (page) {
                                break;
                            }
                        }
                    }
                }
                this._page = page;
            }
            return this._page;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "flatten", {
        /**
         * Gets the boolean flag indicating whether the form field have been flattened or not.
         *
         * @returns {boolean} Flatten.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Get the first field
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the boolean flag indicating whether the form field have been flattened or not.
         * let flatten: boolean = field.flatten;
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._flatten;
        },
        /**
         * Sets the boolean flag indicating whether the form field have been flattened or not.
         *
         * @param {boolean} value Flatten.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Get the first field
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the boolean flag indicating whether the form field have been flattened or not.
         * field.flatten = true;
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._flatten = value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "_grayBrush", {
        /**
         * Gets a cached gray brush or creates one when needed.
         *
         * @private
         * @returns {PdfBrush} returns the pdfbrush
         */
        get: function () {
            if (!this._gray) {
                this._gray = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc({ r: 128, g: 128, b: 128 });
            }
            return this._gray;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "_silverBrush", {
        /**
         * Gets a cached silver brush or creates one when needed.
         *
         * @private
         * @returns {PdfBrush} returns the pdfbrush
         */
        get: function () {
            if (!this._silver) {
                this._silver = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc({ r: 198, g: 198, b: 198 });
            }
            return this._silver;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "_whiteBrush", {
        /**
         * Gets a cached white brush or creates one when needed.
         *
         * @private
         * @returns {PdfBrush} returns the pdfbrush
         */
        get: function () {
            if (!this._white) {
                this._white = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc({ r: 255, g: 255, b: 255 });
            }
            return this._white;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "_blackBrush", {
        /**
         * Gets a cached black brush or creates one when needed.
         *
         * @private
         * @returns {PdfBrush} returns the pdfbrush
         */
        get: function () {
            if (!this._black) {
                this._black = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc({ r: 0, g: 0, b: 0 });
            }
            return this._black;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "_kidsCount", {
        /**
         * Gets the number of child items associated with the annotation.
         *
         * @private
         * @returns {number} returns the kids count.
         */
        get: function () {
            return this._kids ? this._kids.length : 0;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "_hasBackColor", {
        /**
         * Indicates whether a background color is defined in the annotation or its appearance dictionary.
         *
         * @private
         * @returns {boolean} `true` if a background color is defined; otherwise, `false`.
         */
        get: function () {
            if (this._isLoaded) {
                var mkDictionary = this._mkDictionary;
                if (!mkDictionary) {
                    var item = this.itemAt(this._defaultIndex);
                    if (item && item._dictionary.has('MK')) {
                        mkDictionary = item._dictionary.get('MK');
                    }
                }
                return (mkDictionary && mkDictionary.has('BG'));
            }
            else {
                return !this._isTransparentBackColor;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "_hasBorderColor", {
        /**
         * Indicates whether a border color is defined in the annotation or its appearance dictionary.
         *
         * @private
         * @returns {boolean} `true` if a border color is defined; otherwise, `false`.
         */
        get: function () {
            if (this._isLoaded) {
                var mkDictionary = this._mkDictionary;
                if (!mkDictionary) {
                    var item = this.itemAt(this._defaultIndex);
                    if (item && item._dictionary.has('MK')) {
                        mkDictionary = item._dictionary.get('MK');
                    }
                }
                return (mkDictionary && mkDictionary.has('BC'));
            }
            else {
                return !this._isTransparentBorderColor;
            }
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Determines the effective background color using widget and appearance dictionaries.
     *
     * @private
     * @param {boolean} hasTransparency is true if it has parsed backcolor.
     * @returns {PdfColor} of the background.
     */
    PdfField.prototype._parseBackColor = function (hasTransparency) {
        var value;
        if ((!hasTransparency) || ((this._isLoaded && this._hasBackColor) || (!this._isLoaded && !this._isTransparentBackColor))) {
            var widget = this.itemAt(this._defaultIndex);
            if (widget && widget.backColor) {
                value = widget.backColor;
            }
            else if (this._mkDictionary) {
                var mkDict = this._mkDictionary;
                if (mkDict && mkDict.has('BG')) {
                    var bgArray = mkDict.getArray('BG');
                    if (bgArray) {
                        value = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._parseColor */ .Y3F)(bgArray);
                    }
                }
            }
            if (typeof value === 'undefined' || value === null) {
                value = { r: 255, g: 255, b: 255 };
            }
        }
        return value;
    };
    /**
     * Determines the effective border color using widget and appearance dictionaries.
     *
     * @private
     * @param {boolean} hasTransparency - It returns true if transparency is present.
     * @returns {PdfColor} returns the pdfcolor.
     */
    PdfField.prototype._parseBorderColor = function (hasTransparency) {
        var value;
        if ((!hasTransparency) || ((this._isLoaded && this._hasBorderColor) || (!this._isLoaded && !this._isTransparentBorderColor))) {
            var widget = this.itemAt(this._defaultIndex);
            if (widget && widget.borderColor) {
                value = widget.borderColor;
            }
            else if (this._mkDictionary) {
                var mkDict = this._mkDictionary;
                if (mkDict.has('BC')) {
                    var bgArray = mkDict.getArray('BC');
                    if (bgArray) {
                        value = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._parseColor */ .Y3F)(bgArray);
                    }
                }
            }
            if (value === null || typeof value === 'undefined') {
                value = { r: 0, g: 0, b: 0 };
            }
        }
        return value;
    };
    /**
     * Updates the border style width and dash entries in the appearance dictionary.
     *
     * @private
     * @param {PdfColor} value - The background color.
     * @param {boolean} hasTransparency - It returns true if transparency is present.
     * @returns {void} nothing.
     */
    PdfField.prototype._updateBackColor = function (value, hasTransparency) {
        if (hasTransparency === void 0) { hasTransparency = false; }
        if (hasTransparency && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(value) && value.isTransparent) {
            this._isTransparentBackColor = true;
            if (this._dictionary && this._dictionary.has('BG')) {
                delete this._dictionary._map.BG;
            }
            var mkDictionary = this._mkDictionary;
            if (mkDictionary && mkDictionary.has('BG')) {
                delete mkDictionary._map.BG;
                this._dictionary._updated = true;
            }
            var item = this.itemAt(this._defaultIndex);
            if (item) {
                item.backColor = value;
            }
        }
        else {
            this._isTransparentBackColor = false;
            var widget = this.itemAt(this._defaultIndex);
            if (widget && widget.backColor !== value) {
                widget.backColor = value;
            }
            else {
                var mkDictionary = this._mkDictionary;
                if (typeof mkDictionary === 'undefined') {
                    var dictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
                    dictionary.update('BG', [Number.parseFloat((value.r / 255).toFixed(3)),
                        Number.parseFloat((value.g / 255).toFixed(3)),
                        Number.parseFloat((value.b / 255).toFixed(3))]);
                    this._dictionary.update('MK', dictionary);
                }
                else if (!mkDictionary.has('BG') || (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._parseColor */ .Y3F)(mkDictionary.getArray('BG')) !== value) {
                    mkDictionary.update('BG', [Number.parseFloat((value.r / 255).toFixed(3)),
                        Number.parseFloat((value.g / 255).toFixed(3)),
                        Number.parseFloat((value.b / 255).toFixed(3))]);
                    this._dictionary._updated = true;
                }
            }
        }
    };
    /**
     * Updates the annotation border color handling transparency and appearance entries.
     *
     * @private
     * @param {PdfColor} value - The border color to apply (RGB; may include `isTransparent`).
     * @param {boolean} [hasTransparency=false] - When `true`, treats `value.isTransparent` as a request to clear border color.
     * @returns {void} nothing.
     */
    PdfField.prototype._updateBorderColor = function (value, hasTransparency) {
        if (hasTransparency === void 0) { hasTransparency = false; }
        if (hasTransparency && value.isTransparent) {
            this._isTransparentBorderColor = true;
            if (this._dictionary.has('BC')) {
                delete this._dictionary._map.BC;
            }
            var mkDictionary = this._mkDictionary;
            if (mkDictionary && mkDictionary.has('BC')) {
                delete mkDictionary._map.BC;
                if (this._dictionary.has('BS')) {
                    var bsDictionary = this._dictionary.get('BS');
                    if (bsDictionary && bsDictionary.has('W')) {
                        delete bsDictionary._map.W;
                    }
                }
                this._dictionary._updated = true;
            }
            var item = this.itemAt(this._defaultIndex);
            if (item) {
                item.borderColor = value;
            }
        }
        else {
            this._isTransparentBorderColor = false;
            var widget = this.itemAt(this._defaultIndex);
            if (widget && widget.borderColor !== value) {
                widget.borderColor = value;
            }
            else {
                var mkDictionary = this._mkDictionary;
                if (typeof mkDictionary === 'undefined') {
                    var dictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
                    dictionary.update('BC', [Number.parseFloat((value.r / 255).toFixed(3)),
                        Number.parseFloat((value.g / 255).toFixed(3)),
                        Number.parseFloat((value.b / 255).toFixed(3))]);
                    this._dictionary.update('MK', dictionary);
                }
                else if (!mkDictionary.has('BC') || (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._parseColor */ .Y3F)(mkDictionary.getArray('BC')) !== value) {
                    mkDictionary.update('BC', [Number.parseFloat((value.r / 255).toFixed(3)),
                        Number.parseFloat((value.g / 255).toFixed(3)),
                        Number.parseFloat((value.b / 255).toFixed(3))]);
                    this._dictionary._updated = true;
                }
            }
        }
    };
    /**
     * Gets the field item as `PdfWidgetAnnotation` at the specified index.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data, password);
     * // Access the loaded form field
     * let field: PdfField = document.form.fieldAt(0);
     * // Access the count of the field items.
     * let count: number = field.count;
     * // Access the first item
     * let item: PdfWidgetAnnotation = field.itemAt(0);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {number} index Item index.
     * @returns {PdfWidgetAnnotation} Loaded PDF form field item at the specified index.
     */
    PdfField.prototype.itemAt = function (index) {
        var item;
        if (index >= 0 && index < this._kidsCount) {
            if (this._parsedItems.has(index)) {
                item = this._parsedItems.get(index);
            }
            else {
                var dictionary = void 0;
                var reference = this._kids[index];
                if (reference && reference instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                    dictionary = this._crossReference._fetch(reference);
                }
                if (dictionary) {
                    item = _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfWidgetAnnotation */ .Qf._load(dictionary, this._crossReference);
                    item._ref = reference;
                    this._parsedItems.set(index, item);
                }
            }
        }
        return item;
    };
    /**
     * Gets the form field appearances as PDF templates.
     *
     * @returns {PdfTemplate[]} Returns the appearance templates of the form field.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data);
     * // Get the first form field
     * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
     * // Gets the form field appearances as PDF templates.
     * let template: PdfTemplate[] = field.createTemplate();
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     */
    PdfField.prototype.createTemplate = function () {
        var templates;
        if (this instanceof PdfRadioButtonListField) {
            templates = this._getPdfRadioButtonListFieldTemplates();
        }
        else if (this instanceof PdfCheckBoxField) {
            templates = this._getCheckboxFieldTemplates();
        }
        else {
            templates = this._getFieldsTemplate();
        }
        return templates;
    };
    /**
     * Builds the appearance template list for the field widgets.
     *
     * @private
     * @returns {PdfTemplate[]} Collected appearance templates; empty when no widget could be resolved.
     */
    PdfField.prototype._getFieldsTemplate = function () {
        var templates = [];
        var count = this._kidsCount;
        if (count > 0) {
            for (var i = 0; i < count; i++) {
                var item = this.itemAt(i);
                if (item) {
                    var template = item.createTemplate();
                    if (template) {
                        templates.push(template);
                    }
                }
            }
        }
        else {
            var widget = this.itemAt(this._defaultIndex);
            if (!widget && this._dictionary) {
                widget = _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfWidgetAnnotation */ .Qf._load(this._dictionary, this._crossReference);
            }
            if (widget) {
                var template = widget.createTemplate();
                if (template) {
                    templates.push(template);
                }
            }
        }
        return templates;
    };
    /**
     * Builds the appearance templates for the checkbox field across checked/unchecked states.
     *
     * @private
     * @returns {PdfTemplate[]} Collected checkbox appearance templates; empty when no item qualifies.
     */
    PdfField.prototype._getCheckboxFieldTemplates = function () {
        var templates = [];
        var count = this._kidsCount;
        if (count > 0) {
            for (var i = 0; i < this._kidsCount; i++) {
                var item = this.itemAt(i);
                if (item && item instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfStateItem */ .RM && !this._checkFieldFlag(item._dictionary)) {
                    var state = item.checked ?
                        _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked :
                        _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked;
                    var template = this._getStateTemplate(state, item);
                    if (template) {
                        templates.push(template);
                    }
                }
            }
        }
        else if (this instanceof PdfCheckBoxField) {
            var style = this.checked ?
                _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked :
                _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked;
            var template = this._getStateTemplate(style, this);
            if (template) {
                templates.push(template);
            }
        }
        return templates;
    };
    /**
     * Builds the appearance templates for the radio button list per selected/unselected state.
     *
     * @private
     * @returns {PdfTemplate[]} Collected radio button appearance templates; empty when no item qualifies.
     */
    PdfField.prototype._getPdfRadioButtonListFieldTemplates = function () {
        var templates = [];
        var count = this._kidsCount;
        if (count > 0) {
            if (this instanceof PdfRadioButtonListField) {
                for (var i = 0; i < this._kidsCount; i++) {
                    var item = this.itemAt(i);
                    if (item && item instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfRadioButtonListItem */ .lh && !this._checkFieldFlag(item._dictionary)) {
                        var state = this.selectedIndex === i ?
                            _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked :
                            _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked;
                        var template = this._getStateTemplate(state, item);
                        if (template) {
                            templates.push(template);
                        }
                    }
                }
            }
        }
        else if (this instanceof PdfRadioButtonListField) {
            var style = this.selectedIndex !== -1 ?
                _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked :
                _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked;
            var template = this._getStateTemplate(style, this);
            if (template) {
                templates.push(template);
            }
        }
        return templates;
    };
    /**
     * Resolves the appearance template for the requested check or radio state.
     *
     * @private
     * @param {_PdfCheckFieldState} state - Check field state.
     * @param {PdfStateItem | PdfField} item - Source widget (or its parent field).
     * @returns {PdfTemplate} Appearance template, or `undefined` when no stream matches.
     */
    PdfField.prototype._getStateTemplate = function (state, item) {
        var value = state === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked ? (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getItemValue */ .woD)(item._dictionary) : 'Off';
        var template;
        if (item._dictionary.has('AP')) {
            var dictionary = item._dictionary.get('AP');
            if (dictionary && dictionary.has('N')) {
                var appearance = dictionary.get('N'); // eslint-disable-line
                if (appearance && appearance instanceof _base_stream__WEBPACK_IMPORTED_MODULE_4__/* ._PdfBaseStream */ .dS) {
                    appearance = appearance.dictionary;
                }
                if (appearance && appearance instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP && (value && value !== '' && appearance.has(value))) {
                    var stream = appearance.get(value);
                    var reference = appearance.getRaw(value);
                    if (reference) {
                        stream.reference = reference;
                    }
                    if (stream && stream.dictionary instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
                        var resolvedWidget = (item instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfStateItem */ .RM)
                            ? item
                            : this.itemAt(this._defaultIndex || 0);
                        if (resolvedWidget) {
                            template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T();
                            template._isExported = true;
                            var templateDictionary = stream.dictionary;
                            var hasDictionary = templateDictionary !== undefined && templateDictionary !== null;
                            var matrix = hasDictionary ? templateDictionary.getArray('Matrix') : undefined;
                            var bounds = hasDictionary ? templateDictionary.getArray('BBox') : undefined;
                            if (matrix) {
                                var mMatrix = [];
                                for (var i = 0; i < matrix.length; i++) {
                                    var mValue = matrix[i];
                                    mMatrix[i] = mValue;
                                }
                                if (bounds && bounds.length > 3) {
                                    var rect = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._toRectangle */ .U$G)(bounds);
                                    var rectangle = resolvedWidget._transformBBox(rect, mMatrix);
                                    template._size = { width: rectangle[2], height: rectangle[3] };
                                    template._templateOriginalSize = { width: rect.width, height: rect.height };
                                }
                                if (stream && typeof stream.offset === 'number' && stream.offset !== 0) {
                                    stream.offset = 0;
                                }
                            }
                            else if (bounds && (bounds[2] === resolvedWidget.bounds.width && bounds[3] === resolvedWidget.bounds.height)
                                || (bounds && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._areArrayEqual */ .pT0)(resolvedWidget._dictionary.get('Rect'), bounds))) {
                                if (hasDictionary) {
                                    templateDictionary.update('Matrix', [1, 0, 0, 1, -bounds[0], -bounds[1]]);
                                }
                                if (resolvedWidget._dictionary.has('Vertices')) {
                                    template._size = { width: bounds[2], height: bounds[3] };
                                }
                                else {
                                    template._size = { width: resolvedWidget.bounds.width, height: resolvedWidget.bounds.height };
                                    resolvedWidget._crossReference._cacheMap.set(reference, stream);
                                }
                            }
                            else if (bounds) {
                                var identityMatrix = [1, 0, 0, 1, 0, 0];
                                var templateSize = resolvedWidget._getTransformMatrix(resolvedWidget._dictionary.get('Rect'), bounds, identityMatrix);
                                if (resolvedWidget.bounds.width === templateSize[0] && resolvedWidget.bounds.height === templateSize[3]) {
                                    if (hasDictionary) {
                                        templateDictionary.update('Matrix', [templateSize[0], 0, 0, templateSize[3], 0, 0]);
                                    }
                                    template._size = { width: templateSize[0], height: templateSize[3] };
                                    resolvedWidget._crossReference._cacheMap.set(reference, stream);
                                }
                                else {
                                    if (hasDictionary) {
                                        templateDictionary.update('Matrix', [1, 0, 0, 1, -bounds[0], -bounds[1]]);
                                    }
                                    template._size = bounds
                                        ? { width: bounds[2], height: bounds[3] }
                                        : { width: resolvedWidget.bounds.width, height: resolvedWidget.bounds.height };
                                }
                            }
                            template._exportStream(appearance, resolvedWidget._crossReference, value);
                        }
                    }
                }
            }
        }
        return template;
    };
    /**
     * Sets the flag to indicate the new appearance creation.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data, password);
     * // Set boolean flag to create a new appearance stream for form fields.
     * document.form.fieldAt(0).setAppearance(true);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {boolean} value Set appearance.
     * @returns {void} Nothing.
     */
    PdfField.prototype.setAppearance = function (value) {
        this._setAppearance = value;
    };
    /**
     * Gets the value associated with the specified key.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data, password);
     * // Gets the value associated with the key 'Author'.
     * let value: string = document.form.fieldAt(0).getValue('Author');
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {string} name Key.
     * @returns {string} Value associated with the key.
     */
    PdfField.prototype.getValue = function (name) {
        var value;
        if (this._dictionary && this._dictionary.has(name)) {
            var element = this._dictionary.get(name); // eslint-disable-line
            if (element !== null && typeof element !== 'undefined' && element instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG) {
                value = element.name;
            }
            else if (typeof element === 'string') {
                value = element;
            }
            else {
                throw new Error('PdfException: ' + name + ' is not found');
            }
        }
        else {
            throw new Error('PdfException: ' + name + ' is not found');
        }
        return value;
    };
    /**
     * Sets the value associated with the specified key.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data, password);
     * // Access the form field at index 0
     * let field: PdfField = document.form.fieldAt(0);
     * // Set custom value
     * field.setValue('Author', 'John');
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {string} name Key.
     * @param {string} value Value associated with the key..
     * @returns {void} Nothing.
     */
    PdfField.prototype.setValue = function (name, value) {
        if (name && name !== '' && value && value !== '') {
            this._dictionary.update(name, value);
        }
    };
    /**
     * Remove the form field item from the specified index.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data, password);
     * // Access the form field at index 0
     * let field: PdfField = document.form.fieldAt(0);
     * // Remove the first item of the form field
     * field.removeItemAt(0);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {number} index Item index to remove.
     * @returns {void} Nothing.
     */
    PdfField.prototype.removeItemAt = function (index) {
        if (this._dictionary !== null && typeof this._dictionary !== 'undefined' && this._dictionary.has('Kids') && this.itemsCount > 0) {
            var item = this.itemAt(index);
            if (item && item._ref) {
                var page = item._getPage();
                if (page) {
                    page._removeAnnotation(item._ref);
                }
                this._kids.splice(index, 1);
                this._dictionary.set('Kids', this._kids);
                this._dictionary._updated = true;
                this._parsedItems.delete(index);
                if (this._parsedItems.size > 0) {
                    var parsedItems_1 = new Map();
                    this._parsedItems.forEach(function (value, key) {
                        if (key > index) {
                            parsedItems_1.set(key - 1, value);
                        }
                        else {
                            parsedItems_1.set(key, value);
                        }
                    });
                    this._parsedItems = parsedItems_1;
                }
            }
        }
    };
    /**
     * Remove the specified form field item.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data, password);
     * // Access the form field at index 0
     * let field: PdfField = document.form.fieldAt(0);
     * // Remove the first item of the form field
     * field.removeItem(field.itemAt(0));
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {PdfWidgetAnnotation} item Item to remove.
     * @returns {void} Nothing.
     */
    PdfField.prototype.removeItem = function (item) {
        if (item && item._ref) {
            var index = this._kids.indexOf(item._ref);
            if (index !== -1) {
                this.removeItemAt(index);
            }
        }
    };
    Object.defineProperty(PdfField.prototype, "_fieldFlags", {
        /**
         * Gets the resolved field flag value using inheritable properties with default fallback.
         *
         * @private
         * @returns {_FieldFlag} The resolved field flags.
         */
        get: function () {
            if (typeof this._flags === 'undefined') {
                this._flags = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getInheritableProperty */ .m8q)(this._dictionary, 'Ff', false, true, 'Parent');
                if (typeof this._flags === 'undefined') {
                    this._flags = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.default;
                }
            }
            return this._flags;
        },
        /**
         * Sets the field flag value and updates the field dictionary.
         *
         * @private
         * @param {_FieldFlag} value - The new field flags to apply.
         * @returns {void} nothing.
         */
        set: function (value) {
            if (this._fieldFlags !== value) {
                this._flags = value;
                this._dictionary.update('Ff', value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "_defaultAppearance", {
        /**
         * Gets the default appearance by reading the inheritable appearance string.
         *
         * @private
         * @returns {_PdfDefaultAppearance} The default appearance if defined.
         */
        get: function () {
            if (typeof this._da === 'undefined') {
                var da = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getInheritableProperty */ .m8q)(this._dictionary, 'DA', false, true, 'Parent');
                if (da && da !== '') {
                    this._da = new _PdfDefaultAppearance(da);
                }
            }
            return this._da;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfField.prototype, "_mkDictionary", {
        /**
         * Gets the appearance characteristics dictionary for the widget.
         *
         * @private
         * @returns {_PdfDictionary} The appearance characteristics (MK) dictionary.
         */
        get: function () {
            var value;
            if (this._dictionary && this._dictionary.has('MK')) {
                value = this._dictionary.get('MK');
            }
            return value;
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Updates the border style width and dash entries in the appearance dictionary.
     *
     * @private
     * @param {_PdfDictionary} dictionary - The dictionary to update (usually widget or field dictionary).
     * @param {PdfInteractiveBorder} value - The border settings to apply (width, style, dash).
     * @returns {void} nothing.
     */
    PdfField.prototype._updateBorder = function (dictionary, value) {
        var bs;
        var isNew = false;
        if (dictionary && dictionary.has('BS')) {
            bs = dictionary.get('BS');
        }
        else {
            bs = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
            dictionary.update('BS', bs);
            isNew = true;
        }
        if (typeof value.width !== 'undefined') {
            bs.update('W', value.width);
            dictionary._updated = true;
        }
        else if (isNew) {
            bs.update('W', 0);
        }
        if (typeof value.style !== 'undefined') {
            bs.update('S', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._mapBorderStyle */ .rWx)(value.style));
            dictionary._updated = true;
        }
        else if (isNew) {
            bs.update('S', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._mapBorderStyle */ .rWx)(_enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.solid));
        }
        if (typeof value.dash !== 'undefined') {
            bs.update('D', value.dash);
            dictionary._updated = true;
        }
    };
    /**
     * Returns true when the annotation flags indicate print and no view state.
     *
     * @private
     * @param {_PdfDictionary} dictionary - The annotation/field dictionary.
     * @returns {boolean} `true` if print & no-view flags are set; otherwise, `false`.
     */
    PdfField.prototype._checkFieldFlag = function (dictionary) {
        var flag;
        if (dictionary && dictionary instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
            flag = dictionary.get('F');
        }
        return (typeof flag !== 'undefined' && flag === 6);
    };
    /**
     * Registers the font resource and populates default appearance entries.
     *
     * @private
     * @param {PdfFont} font - The font to register and use for appearances.
     * @returns {void} nothing.
     */
    PdfField.prototype._initializeFont = function (font) {
        var _this = this;
        this._font = font;
        var document = this._crossReference._document;
        var resource;
        if (document) {
            if (document.form._dictionary.has('DR')) {
                resource = document.form._dictionary.get('DR');
            }
            else {
                resource = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
            }
        }
        var fontDict;
        var isReference = false;
        if (resource && resource.has('Font')) {
            var obj = resource.getRaw('Font'); // eslint-disable-line
            if (obj && obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                isReference = true;
                fontDict = this._crossReference._fetch(obj);
            }
            else if (obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
                fontDict = obj;
            }
        }
        if (!fontDict) {
            fontDict = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
            resource.update('Font', fontDict);
        }
        var keyName;
        var reference;
        var hasFont = false;
        if (this._font && (this._font._key !== null && typeof this._font._key !== 'undefined') && this._font._reference) {
            keyName = _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(this._font._key);
            reference = this._font._reference;
            hasFont = true;
        }
        else {
            keyName = _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get((0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getNewGuidString */ .kBO)());
            reference = this._crossReference._getNextReference();
            if (this._font) {
                this._font._key = keyName.name;
                this._font._reference = reference;
            }
        }
        if (reference && !hasFont) {
            if (font instanceof _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfTrueTypeFont */ .We) {
                if (this._font._pdfFontInternals) {
                    this._crossReference._cacheMap.set(reference, this._font._pdfFontInternals);
                    this._font._reference = reference;
                }
            }
            else if (this._font._dictionary) {
                this._crossReference._cacheMap.set(reference, this._font._dictionary);
                fontDict.update(keyName.name, reference);
                resource._updated = true;
                document.form._dictionary.update('DR', resource);
                document.form._dictionary._updated = true;
            }
        }
        fontDict.update(keyName.name, reference);
        resource._updated = true;
        document.form._dictionary.update('DR', resource);
        document.form._dictionary._updated = true;
        this._fontName = keyName.name;
        var defaultAppearance = new _PdfDefaultAppearance();
        defaultAppearance.fontName = this._fontName;
        defaultAppearance.fontSize = this._font._size;
        defaultAppearance.color = this.color ? this.color : { r: 0, g: 0, b: 0 };
        if (this._dictionary.has('Kids')) {
            var widgetDictionary = this._dictionary.getArray('Kids');
            widgetDictionary.forEach(function (dictionary, index) {
                var widget = _this.itemAt(index);
                dictionary.update('DA', defaultAppearance.toString());
                if (widget) {
                    widget._da = defaultAppearance;
                }
            });
        }
        else if (this._dictionary.has('Subtype') && this._dictionary.get('Subtype').name === 'Widget') {
            this._dictionary.update('DA', defaultAppearance.toString());
        }
        if (isReference) {
            resource._updated = true;
        }
    };
    /**
     * Draws a rectangular control background, border and bevel or inset shadows.
     *
     * @private
     * @param {PdfGraphics} g - Graphics context.
     * @param {_PaintParameter} parameter - Drawing parameters.
     * @returns {void} nothing.
     */
    PdfField.prototype._drawRectangularControl = function (g, parameter) {
        g.drawRectangle(parameter.bounds, parameter.backBrush);
        this._drawBorder(g, parameter.bounds, parameter.borderPen, parameter.borderStyle, parameter.borderWidth);
        switch (parameter.borderStyle) {
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset:
                this._drawLeftTopShadow(g, parameter.bounds, parameter.borderWidth, this._grayBrush);
                this._drawRightBottomShadow(g, parameter.bounds, parameter.borderWidth, this._silverBrush);
                break;
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled:
                this._drawLeftTopShadow(g, parameter.bounds, parameter.borderWidth, this._whiteBrush);
                this._drawRightBottomShadow(g, parameter.bounds, parameter.borderWidth, parameter.shadowBrush);
                break;
        }
    };
    /**
     * Renders the control border using rectangle or underline style.
     *
     * @private
     * @param {PdfGraphics} g - Graphics context.
     * @param {Rectangle} bounds - Target bounds.
     * @param {PdfPen} borderPen - Border pen.
     * @param {PdfBorderStyle} style - Border style.
     * @param {number} borderWidth - Border width in points.
     * @returns {void} nothing.
     */
    PdfField.prototype._drawBorder = function (g, bounds, borderPen, style, borderWidth) {
        if (borderPen && borderWidth > 0) {
            if (style === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.underline) {
                g.drawLine(borderPen, { x: bounds.x, y: bounds.x + bounds.height - borderWidth / 2 }, { x: bounds.x + bounds.width, y: bounds.y + bounds.height - borderWidth / 2 });
            }
            else {
                var actual = { x: bounds.x + borderWidth / 2,
                    y: bounds.y + borderWidth / 2,
                    width: bounds.width - borderWidth,
                    height: bounds.height - borderWidth };
                g.drawRectangle(actual, borderPen);
            }
        }
    };
    /**
     * Draws the highlight shadow along the left and top edges of the control.
     *
     * @private
     * @param {PdfGraphics} g - Graphics context.
     * @param {Rectangle} bounds - Target bounds.
     * @param {number} width - Shadow width in points.
     * @param {PdfBrush} brush - Shadow brush.
     * @returns {void} nothing.
     */
    PdfField.prototype._drawLeftTopShadow = function (g, bounds, width, brush) {
        var path = new _graphics_pdf_path__WEBPACK_IMPORTED_MODULE_10__/* .PdfPath */ .Q();
        var points = [];
        points.push({ x: bounds.x + width, y: bounds.y + width });
        points.push({ x: bounds.x + width, y: (bounds.y + bounds.height) - width });
        points.push({ x: bounds.x + 2 * width, y: (bounds.y + bounds.height) - 2 * width });
        points.push({ x: bounds.x + 2 * width, y: bounds.y + 2 * width });
        points.push({ x: (bounds.x + bounds.width) - 2 * width, y: bounds.y + 2 * width });
        points.push({ x: (bounds.x + bounds.width) - width, y: bounds.y + width });
        path.addPolygon(points);
        g.drawPath(path, brush);
    };
    /**
     * Draws the shadow along the right and bottom edges of the control.
     *
     * @private
     * @param {PdfGraphics} g - Graphics context.
     * @param {Rectangle} bounds - Target bounds.
     * @param {number} width - Shadow width in points.
     * @param {PdfBrush} brush - Shadow brush.
     * @returns {void} nothing.
     */
    PdfField.prototype._drawRightBottomShadow = function (g, bounds, width, brush) {
        var path = new _graphics_pdf_path__WEBPACK_IMPORTED_MODULE_10__/* .PdfPath */ .Q();
        var points = [];
        points.push({ x: bounds.x + width, y: (bounds.y + bounds.height) - width });
        points.push({ x: bounds.x + 2 * width, y: (bounds.y + bounds.height) - 2 * width });
        points.push({ x: (bounds.x + bounds.width) - 2 * width, y: (bounds.y + bounds.height) - 2 * width });
        points.push({ x: (bounds.x + bounds.width) - 2 * width, y: bounds.y + 2 * width });
        points.push({ x: bounds.x + bounds.width - width, y: bounds.y + width });
        points.push({ x: (bounds.x + bounds.width) - width, y: (bounds.y + bounds.height) - width });
        path.addPolygon(points);
        g.drawPath(path, brush);
    };
    /**
     * Paints a radio button appearance including fill, border, shadows and mark.
     *
     * @private
     * @param {PdfGraphics} graphics - Graphics context.
     * @param {_PaintParameter} parameter - Drawing parameters.
     * @param {string} checkSymbol - Glyph used for the selected state.
     * @param {_PdfCheckFieldState} state - Visual state to render.
     * @returns {void} nothing.
     */
    PdfField.prototype._drawRadioButton = function (graphics, parameter, checkSymbol, state) {
        if (checkSymbol === 'l') {
            var bounds = parameter.bounds;
            var diameter = bounds.width;
            if (this._enableGrouping) {
                diameter = Math.min(bounds.width, bounds.height);
            }
            switch (state) {
                case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked:
                case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked:
                    graphics.drawEllipse({ x: bounds.x, y: bounds.y, width: diameter, height: bounds.height }, parameter.backBrush);
                    break;
                case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedChecked:
                case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedUnchecked:
                    if ((parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled) || (parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.underline)) {
                        graphics.drawEllipse(bounds, parameter.backBrush);
                    }
                    else {
                        graphics.drawEllipse({ x: bounds.x, y: bounds.y, width: diameter, height: bounds.height }, parameter.shadowBrush);
                    }
                    break;
            }
            this._drawRoundBorder(graphics, bounds, parameter.borderPen, parameter.borderWidth);
            this._drawRoundShadow(graphics, parameter, state);
            if (state === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked || state === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedChecked) {
                var outward = [bounds.x + parameter.borderWidth / 2,
                    bounds.y + parameter.borderWidth / 2,
                    diameter - parameter.borderWidth,
                    bounds.height - parameter.borderWidth];
                graphics.drawEllipse({ x: outward[0] + (outward[2] / 4),
                    y: outward[1] + (outward[2] / 4),
                    width: outward[2] - (outward[2] / 2),
                    height: outward[3] - (outward[2] / 2) }, parameter.foreBrush);
            }
        }
        else {
            this._drawCheckBox(graphics, parameter, checkSymbol, state);
        }
    };
    /**
     * Draws a circular border sized to the bounds and border width.
     *
     * @private
     * @param {PdfGraphics} graphics - Graphics context.
     * @param {Rectangle} bounds - Target bounds.
     * @param {PdfPen} borderPen - Border pen.
     * @param {number} borderWidth - Border width.
     * @returns {void} nothing.
     */
    PdfField.prototype._drawRoundBorder = function (graphics, bounds, borderPen, borderWidth) {
        if (bounds.x !== 0 || bounds.y !== 0 || bounds.width !== 0 || bounds.height !== 0) {
            graphics.drawEllipse({ x: bounds.x + borderWidth / 2, y: bounds.y + borderWidth / 2, width: (this._enableGrouping ?
                    Math.min(bounds.width, bounds.height) : bounds.width) - borderWidth, height: bounds.height - borderWidth }, borderPen);
        }
    };
    /**
     * Draws beveled or inset arc shadows around a circular control.
     *
     * @private
     * @param {PdfGraphics} graphics - Graphics context.
     * @param {_PaintParameter} parameter - Drawing parameters.
     * @param {_PdfCheckFieldState} state - Visual state to render.
     * @returns {void} nothing.
     */
    PdfField.prototype._drawRoundShadow = function (graphics, parameter, state) {
        var borderWidth = parameter.borderWidth;
        var inflateValue = -1.5 * borderWidth;
        var x = parameter.bounds.x + inflateValue;
        var y = parameter.bounds.y + inflateValue;
        var width = parameter.bounds.width + (2 * inflateValue);
        var height = parameter.bounds.height + (2 * inflateValue);
        var shadowBrush = parameter.shadowBrush;
        if (shadowBrush) {
            var shadowColor = shadowBrush._color;
            var leftTop = void 0;
            var rightBottom = void 0;
            switch (parameter.borderStyle) {
                case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled:
                    switch (state) {
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedChecked:
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedUnchecked:
                            leftTop = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(shadowColor, borderWidth);
                            rightBottom = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj({ r: 255, g: 255, b: 255 }, borderWidth);
                            break;
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked:
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked:
                            leftTop = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj({ r: 255, g: 255, b: 255 }, borderWidth);
                            rightBottom = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(shadowColor, borderWidth);
                            break;
                    }
                    break;
                case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset:
                    switch (state) {
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedChecked:
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedUnchecked:
                            leftTop = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj({ r: 0, g: 0, b: 0 }, borderWidth);
                            rightBottom = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj({ r: 0, g: 0, b: 0 }, borderWidth);
                            break;
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked:
                        case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked:
                            leftTop = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj({ r: 128, g: 128, b: 128 }, borderWidth);
                            rightBottom = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj({ r: 192, g: 192, b: 192 }, borderWidth);
                            break;
                    }
                    break;
            }
            if (leftTop && rightBottom) {
                graphics.drawArc({ x: x, y: y, width: width, height: height }, 135, 180, leftTop);
                graphics.drawArc({ x: x, y: y, width: width, height: height }, -45, 180, rightBottom);
            }
        }
    };
    /**
     * Paints a checkbox appearance including background, border, shadows and glyph.
     *
     * @private
     * @param {PdfGraphics} graphics - Graphics context.
     * @param {_PaintParameter} parameter - Drawing parameters.
     * @param {string} checkSymbol - Glyph used for the selected state.
     * @param {_PdfCheckFieldState} state - Visual state to render.
     * @param {PdfFont} [font] - Optional font to use for glyph drawing.
     * @returns {void} nothing.
     */
    PdfField.prototype._drawCheckBox = function (graphics, parameter, checkSymbol, state, font) {
        switch (state) {
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked:
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked:
                if (parameter.borderPen || parameter.backBrush) {
                    graphics.drawRectangle(parameter.bounds, parameter.backBrush);
                }
                break;
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedChecked:
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedUnchecked:
                if ((parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled || parameter.backBrush) ||
                    (parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.underline)) {
                    if (parameter.borderPen || parameter.backBrush) {
                        graphics.drawRectangle(parameter.bounds, parameter.backBrush);
                    }
                }
                else if (parameter.borderPen || parameter.shadowBrush) {
                    graphics.drawRectangle(parameter.bounds, parameter.shadowBrush);
                }
                break;
        }
        var rectangle = parameter.bounds;
        this._drawBorder(graphics, parameter.bounds, parameter.borderPen, parameter.borderStyle, parameter.borderWidth);
        if ((state === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedChecked) || (state === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedUnchecked)) {
            switch (parameter.borderStyle) {
                case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset:
                    this._drawLeftTopShadow(graphics, parameter.bounds, parameter.borderWidth, this._blackBrush);
                    this._drawRightBottomShadow(graphics, parameter.bounds, parameter.borderWidth, this._whiteBrush);
                    break;
                case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled:
                    this._drawLeftTopShadow(graphics, parameter.bounds, parameter.borderWidth, parameter.shadowBrush);
                    this._drawRightBottomShadow(graphics, parameter.bounds, parameter.borderWidth, this._whiteBrush);
                    break;
            }
        }
        else {
            switch (parameter.borderStyle) {
                case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset:
                    this._drawLeftTopShadow(graphics, parameter.bounds, parameter.borderWidth, this._grayBrush);
                    this._drawRightBottomShadow(graphics, parameter.bounds, parameter.borderWidth, this._silverBrush);
                    break;
                case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled:
                    this._drawLeftTopShadow(graphics, parameter.bounds, parameter.borderWidth, this._whiteBrush);
                    this._drawRightBottomShadow(graphics, parameter.bounds, parameter.borderWidth, parameter.shadowBrush);
                    break;
            }
        }
        var yOffset = 0;
        var size = 0;
        switch (state) {
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedChecked:
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked:
                if (!font) {
                    var extraBorder = parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled ||
                        parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset;
                    var borderWidth = parameter.borderWidth;
                    if (extraBorder) {
                        borderWidth *= 2;
                    }
                    var xPosition = Math.max((extraBorder ? 2 * parameter.borderWidth : parameter.borderWidth), 1);
                    var xOffset = Math.min(borderWidth, xPosition);
                    size = (parameter.bounds.width > parameter.bounds.height) ? parameter.bounds.height : parameter.bounds.width;
                    var fontSize = size - 2 * xOffset;
                    font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.zapfDingbats, fontSize);
                    if (parameter.bounds.width > parameter.bounds.height) {
                        yOffset = ((parameter.bounds.height - font._getHeight()) / 2);
                    }
                }
                else {
                    font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.zapfDingbats, font._size);
                }
                if (size === 0) {
                    size = parameter.bounds.height;
                }
                if (parameter.pageRotationAngle !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0 || parameter.rotationAngle > 0) {
                    var state_1 = graphics.save();
                    var size_1 = graphics._size;
                    if (parameter.pageRotationAngle !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) {
                        if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90) {
                            graphics.translateTransform({ x: size_1.height, y: 0 });
                            graphics.rotateTransform(90);
                            var y = size_1.height - (rectangle.x + rectangle.width);
                            var x = rectangle.y;
                            rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                        }
                        else if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle180) {
                            graphics.translateTransform({ x: size_1.width, y: size_1.height });
                            graphics.rotateTransform(-180);
                            var x = size_1.width - (rectangle.x + rectangle.width);
                            var y = size_1.height - (rectangle.y + rectangle.height);
                            rectangle = { x: x, y: y, width: rectangle.width, height: rectangle.height };
                        }
                        else if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle270) {
                            graphics.translateTransform({ x: 0, y: size_1.width });
                            graphics.rotateTransform(270);
                            var x = size_1.width - (rectangle.y + rectangle.height);
                            var y = rectangle.x;
                            rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                        }
                    }
                    if (parameter.rotationAngle > 0) {
                        if (parameter.rotationAngle === 90) {
                            if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90) {
                                graphics.translateTransform({ x: 0, y: size_1.height });
                                graphics.rotateTransform(-90);
                                var x = size_1.height - (rectangle.y + rectangle.height);
                                var y = rectangle.x;
                                rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                            }
                            else {
                                if (rectangle.width > rectangle.height) {
                                    graphics.translateTransform({ x: 0, y: size_1.height });
                                    graphics.rotateTransform(-90);
                                    rectangle = parameter.bounds;
                                }
                                else {
                                    var z = rectangle.x;
                                    rectangle.x = -(rectangle.y + rectangle.height);
                                    rectangle.y = z;
                                    var height = rectangle.height;
                                    rectangle.height = rectangle.width > font._getHeight() ? rectangle.width : font._getHeight();
                                    rectangle.width = height;
                                    graphics.rotateTransform(-90);
                                }
                            }
                        }
                        else if (parameter.rotationAngle === 270) {
                            graphics.translateTransform({ x: size_1.width, y: 0 });
                            graphics.rotateTransform(-270);
                            var x = rectangle.y;
                            var y = size_1.width - (rectangle.x + rectangle.width);
                            rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                        }
                        else if (parameter.rotationAngle === 180) {
                            graphics.translateTransform({ x: size_1.width, y: size_1.height });
                            graphics.rotateTransform(-180);
                            var x = size_1.width - (rectangle.x + rectangle.width);
                            var y = size_1.height - (rectangle.y + rectangle.height);
                            rectangle = { x: x, y: y, width: rectangle.width, height: rectangle.height };
                        }
                        graphics.drawString(checkSymbol, font, { x: rectangle.x, y: rectangle.y - yOffset, width: rectangle.width, height: rectangle.height }, null, parameter.foreBrush, new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(_enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.center, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle));
                        graphics.restore(state_1);
                    }
                    else {
                        graphics.drawString(checkSymbol, font, { x: rectangle.x, y: rectangle.y - yOffset, width: rectangle.width, height: rectangle.height }, null, parameter.foreBrush, new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(_enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.center, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle));
                    }
                    break;
                }
        }
    };
    /**
     * Adds the widget to the kids array and updates cached item mappings.
     *
     * @private
     * @param {PdfWidgetAnnotation} item - The widget annotation to add.
     * @returns {void} nothing.
     */
    PdfField.prototype._addToKid = function (item) {
        if (this._dictionary && this._dictionary.has('Kids')) {
            this._kids = this._dictionary.get('Kids');
        }
        else {
            this._kids = [];
            this._dictionary.update('Kids', this._kids);
            this._parsedItems = new Map();
        }
        if (this._kids.indexOf(item._ref) === -1) {
            var currentIndex = this._kidsCount;
            item._index = currentIndex;
            this._kids.push(item._ref);
            this._parsedItems.set(currentIndex, item);
        }
    };
    /* eslint-disable */
    /**
     * Draws a template on the page respecting page rotation and text mode.
     *
     * @private
     * @param {PdfTemplate} template - The template to draw.
     * @param {PdfPage} page - Target page.
     * @param {{x: number, y: number, width: number, height: number}} bounds - Destination bounds. // eslint-disable-line
     * @returns {void} nothing.
     */
    PdfField.prototype._drawTemplate = function (template, page, bounds) {
        if (template && page) {
            var graphics = page.graphics;
            graphics.save();
            if (page.rotation === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90) {
                graphics.translateTransform({ x: graphics._size.height, y: 0 });
                graphics.rotateTransform(90);
            }
            else if (page.rotation === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle180) {
                graphics.translateTransform({ x: graphics._size.width, y: graphics._size.height });
                graphics.rotateTransform(-180);
            }
            else if (page.rotation === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle270) {
                graphics.translateTransform({ x: 0, y: graphics._size.width });
                graphics.rotateTransform(270);
            }
            graphics._sw._setTextRenderingMode(_graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* ._TextRenderingMode */ .ET.fill);
            graphics.drawTemplate(template, bounds);
            graphics.restore();
        }
    };
    /**
     * Appends a list option to the field and updates the options array entry.
     *
     * @private
     * @param {PdfListFieldItem} item - The list item to append.
     * @param {PdfListField} field - The target list field.
     * @returns {void} nothing.
     */
    PdfField.prototype._addToOptions = function (item, field) {
        if (field instanceof PdfListBoxField) {
            field._listValues.push(item._text);
        }
        field._options.push([item._value, item._text]);
        field._dictionary.set('Opt', field._options);
        field._dictionary._updated = true;
        if (!item._isFont && item._pdfFont) {
            this._initializeFont(item._pdfFont);
        }
    };
    /**
     * Sets the normal appearance for a widget with complete resource and reference handling.
     *
     * @private
     * @param {PdfWidgetAnnotation} widget - The target widget.
     * @param {PdfTemplate} template - The appearance template to set.
     * @returns {void} nothing.
     */
    PdfField.prototype._setNormalAppearance = function (widget, template) {
        if (!widget || !template) {
            return;
        }
        if (!widget.bounds || typeof widget.bounds.width === 'undefined' || typeof widget.bounds.height === 'undefined') {
            return;
        }
        if (!widget._crossReference) {
            return;
        }
        if (!template._content) {
            return;
        }
        var previousNormalReference;
        var existingAppearanceDictionary;
        if (widget._dictionary && widget._dictionary.has('AP')) {
            existingAppearanceDictionary = widget._dictionary.get('AP');
            if (existingAppearanceDictionary && existingAppearanceDictionary.has('N')) {
                previousNormalReference = existingAppearanceDictionary.getRaw('N');
            }
        }
        var sourceCrossReference = template._crossReference;
        var destinationCrossReference = widget._crossReference;
        var destinationTemplate = template;
        if (sourceCrossReference && destinationCrossReference && sourceCrossReference !== destinationCrossReference) {
            try {
                var tempExportDict = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(sourceCrossReference);
                if (template._content && template._content.reference) {
                    tempExportDict.update('N', template._content);
                }
                else if (template._content) {
                    tempExportDict.update('N', template._content);
                }
                template._exportStream(tempExportDict, sourceCrossReference, 'N');
                var destinationBounds = {
                    x: 0, y: 0, width: widget.bounds.width, height: widget.bounds.height
                };
                destinationTemplate = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T(destinationBounds, destinationCrossReference);
                destinationTemplate._appearance = template._appearance;
                destinationTemplate._importStream(true, false);
                if (!destinationTemplate._content) {
                    destinationTemplate = template;
                    return;
                }
            }
            catch (err) {
                return;
            }
        }
        if (destinationTemplate._pendingResources && typeof destinationTemplate._pendingResources === 'string') {
            destinationTemplate._updatePendingResource(destinationCrossReference);
        }
        var appearanceDictionary;
        if (widget._dictionary && widget._dictionary.has('AP')) {
            appearanceDictionary = widget._dictionary.get('AP');
        }
        else {
            appearanceDictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(destinationCrossReference);
            if (widget._dictionary) {
                widget._dictionary.update('AP', appearanceDictionary);
                widget._dictionary._updated = true;
            }
            else {
                if (previousNormalReference && existingAppearanceDictionary) {
                    existingAppearanceDictionary.update('N', previousNormalReference);
                }
                return;
            }
        }
        if (appearanceDictionary && destinationTemplate._content) {
            (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._removeDuplicateReference */ .i0$)(appearanceDictionary, destinationCrossReference, 'N');
            var normalReference = destinationCrossReference._getNextReference();
            destinationCrossReference._cacheMap.set(normalReference, destinationTemplate._content);
            appearanceDictionary.update('N', normalReference);
            appearanceDictionary._updated = true;
            if (widget._dictionary) {
                widget._dictionary._updated = true;
            }
        }
        else {
            if (previousNormalReference && appearanceDictionary) {
                appearanceDictionary.update('N', previousNormalReference);
            }
        }
    };
    /**
     * Adds or replaces an appearance stream entry for the specified state key.
     *
     * @private
     * @param {_PdfDictionary} dictionary - The widget or field dictionary.
     * @param {PdfTemplate} template - The appearance template.
     * @param {string} key - The state key (e.g., 'N', 'D', 'R', or a /Yes-like name).
     * @returns {void} nothing.
     */
    PdfField.prototype._addAppearance = function (dictionary, template, key) {
        var appearance = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP();
        if (dictionary && dictionary.has('AP')) {
            appearance = dictionary.get('AP');
            (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._removeDuplicateReference */ .i0$)(dictionary.get('AP'), this._crossReference, key);
        }
        else {
            appearance = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
            dictionary.update('AP', appearance);
        }
        var reference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(reference, template._content);
        appearance.update(key, reference);
    };
    /**
     * Computes the rotated rectangle for rendering text within a rotated page.
     *
     * @private
     * @param {Rectangle} rect - Original rectangle.
     * @param {Size} size - Page size.
     * @param {PdfRotationAngle} angle - Page rotation angle.
     * @returns {Rectangle} The rotated rectangle.
     */
    PdfField.prototype._rotateTextBox = function (rect, size, angle) {
        var rectangle = { x: 0, y: 0, width: 0, height: 0 };
        if (angle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle180) {
            rectangle = { x: size.width - (rect.x + rect.width),
                y: size.height - (rect.y + rect.height),
                width: rect.width,
                height: rect.height };
        }
        else if (angle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle270) {
            rectangle = { x: rect.y, y: size.width - (rect.x + rect.width), width: rect.height, height: rect.width };
        }
        else if (angle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90) {
            rectangle = { x: size.height - (rect.y + rect.height), y: rect.x, width: rect.height, height: rect.width };
        }
        return rectangle;
    };
    /**
     * Validates the index is within range and throws when out of bounds.
     *
     * @private
     * @param {number} value - Index to validate.
     * @param {number} length - Valid length (upper bound).
     * @returns {void} nothing.
     * @throws {Error} When the index is out of range.
     */
    PdfField.prototype._checkIndex = function (value, length) {
        if (value < 0 || (value !== 0 && value >= length)) {
            throw Error('Index out of range.');
        }
    };
    /**
     * Resolves the current appearance state value from the widget or field.
     *
     * @private
     * @returns {string} The appearance state value, if any.
     */
    PdfField.prototype._getAppearanceStateValue = function () {
        var value;
        if (this._dictionary && this._dictionary.has('Kids')) {
            for (var i = 0; i < this._kidsCount; i++) {
                var item = this.itemAt(i);
                if (item && item._dictionary && item._dictionary.has('AS')) {
                    var state = item._dictionary.get('AS');
                    if (state && state.name !== 'Off') {
                        value = state.name;
                        break;
                    }
                }
            }
        }
        else if (this._dictionary && this._dictionary.has('AS')) {
            var state = this._dictionary.get('AS');
            if (state && state.name !== 'Off') {
                value = state.name;
            }
        }
        return value;
    };
    /**
     * Gets the text alignment from widget or field dictionaries with default fallback.
     *
     * @private
     * @returns {PdfTextAlignment} The effective text alignment.
     */
    PdfField.prototype._getTextAlignment = function () {
        if (this._textAlignment === null || typeof this._textAlignment === 'undefined') {
            if (this._isLoaded) {
                var widget = this.itemAt(this._defaultIndex);
                if (widget && widget._dictionary && widget._dictionary.has('Q')) {
                    this._textAlignment = widget._dictionary.get('Q');
                }
                else if (this._dictionary.has('Q')) {
                    this._textAlignment = this._dictionary.get('Q');
                }
                else {
                    this._textAlignment = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.left;
                }
            }
            else {
                this._textAlignment = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.left;
            }
        }
        return this._textAlignment;
    };
    /**
     * Sets the text alignment on the widget or field dictionary and updates formatting.
     *
     * @private
     * @param {PdfTextAlignment} value - The alignment to set.
     * @returns {void} nothing.
     */
    PdfField.prototype._setTextAlignment = function (value) {
        var widget = this.itemAt(this._defaultIndex);
        if (this._isLoaded && !this.readOnly) {
            if (widget && widget._dictionary) {
                widget._dictionary.update('Q', value);
            }
            else {
                this._dictionary.update('Q', value);
            }
        }
        if (!this._isLoaded && this._textAlignment !== value) {
            if (widget && widget._dictionary) {
                widget._dictionary.update('Q', value);
            }
            else if (this._dictionary) {
                this._dictionary.update('Q', value);
            }
        }
        this._textAlignment = value;
        this._stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(value, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
    };
    /**
     * Materializes and returns the widget collection for the field.
     *
     * @private
     * @returns {PdfWidgetAnnotation[]} The materialized widget annotations.
     */
    PdfField.prototype._parseItems = function () {
        var collection = [];
        for (var i = 0; i < this.itemsCount; i++) {
            collection.push(this.itemAt(i));
        }
        return collection;
    };
    return PdfField;
}());

/**
 * `PdfTextBoxField` class represents the text box field objects.
 * ```typescript
 * // Load an existing PDF document
 * let document: PdfDocument = new PdfDocument(data);
 * // Access text box field
 * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
 * // Save the document
 * document.save('output.pdf');
 * // Destroy the document
 * document.destroy();
 * ```
 */
var PdfTextBoxField = /** @class */ (function (_super) {
    __extends(PdfTextBoxField, _super);
    function PdfTextBoxField(page, name, bounds, properties) {
        var _this = _super.call(this) || this;
        /**
         * Automatically resizes text to fit the field bounds.
         *
         * @private
         */
        _this._autoResizeText = false;
        /**
         * Indicates whether the text content has changed.
         *
         * @private
         */
        _this._isTextChanged = false;
        if (page && name && bounds) {
            _this._initialize(page, name, bounds);
        }
        if (properties) {
            if ('text' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.text)) {
                _this.text = properties.text;
            }
            if ('toolTip' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.toolTip)) {
                _this.toolTip = properties.toolTip;
            }
            if ('color' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.color)) {
                _this.color = properties.color;
            }
            if ('border' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.border)) {
                _this.border = properties.border;
            }
            if ('backColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.backColor)) {
                _this.backColor = properties.backColor;
            }
            if ('borderColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.borderColor)) {
                _this.borderColor = properties.borderColor;
            }
            if ('font' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.font)) {
                _this.font = properties.font;
            }
        }
        return _this;
    }
    /**
     * Parse an existing text box field.
     *
     * @private
     * @param {PdfForm} form Form object.
     * @param {_PdfDictionary} dictionary Field dictionary.
     * @param {_PdfCrossReference} crossReference Cross reference object.
     * @param {_PdfReference} reference Field reference.
     * @returns {PdfTextBoxField} Text box field.
     */
    PdfTextBoxField._load = function (form, dictionary, crossReference, reference) {
        var field = new PdfTextBoxField();
        field._isLoaded = true;
        field._form = form;
        field._dictionary = dictionary;
        field._crossReference = crossReference;
        field._ref = reference;
        if (field._dictionary.has('Kids')) {
            field._kids = field._dictionary.get('Kids');
        }
        field._defaultIndex = 0;
        field._parsedItems = new Map();
        return field;
    };
    Object.defineProperty(PdfTextBoxField.prototype, "text", {
        /**
         * Gets the value of the text box field.
         *
         * @returns {string} Text.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets the text value from text box field
         * let text: string = field.text;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (typeof this._text === 'undefined') {
                if (this._isLoaded) {
                    var text = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getInheritableProperty */ .m8q)(this._dictionary, 'V', false, true, 'Parent');
                    if (text) {
                        this._text = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._stringToPdfString */ .FMZ)(text);
                    }
                    else {
                        var widget = this.itemAt(this._defaultIndex);
                        if (widget) {
                            text = widget._dictionary.get('V');
                            if (text) {
                                this._text = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._stringToPdfString */ .FMZ)(text);
                            }
                        }
                    }
                }
                else {
                    this._text = '';
                }
            }
            return this._text;
        },
        /**
         * Sets the value of the text box field.
         *
         * @param {string} value Text.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets the text value to text box field
         * field.text = 'Syncfusion';
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this._isLoaded) {
                if (!this.readOnly) {
                    if (!(this._dictionary.has('V') && this._dictionary.get('V') === value)) {
                        this._dictionary.update('V', value);
                    }
                    var widget = this.itemAt(this._defaultIndex);
                    if (widget && !(widget._dictionary.has('V') && widget._dictionary.get('V') === value)) {
                        widget._dictionary.update('V', value);
                    }
                    this._text = value;
                    this._isTextChanged = true;
                }
            }
            else if (this._text !== value) {
                this._dictionary.update('V', value);
                this._text = value;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "textAlignment", {
        /**
         * Gets the text alignment in a text box.
         *
         * @returns {PdfTextAlignment} Text alignment.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets the text alignment from text box field
         * let alignment: PdfTextAlignment = field.textAlignment;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._getTextAlignment();
        },
        /**
         * Sets the text alignment in a text box.
         *
         * @param {PdfTextAlignment} value Text alignment.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets the text alignment of form field as center
         * field.textAlignment = PdfTextAlignment.center;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this._textAlignment !== value) {
                this._setTextAlignment(value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "defaultValue", {
        /**
         * Gets the default value of the field.
         *
         * @returns {string} Default value.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets the default value from the text box field
         * let value: string = field.defaultValue;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (typeof this._defaultValue === 'undefined') {
                var text = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getInheritableProperty */ .m8q)(this._dictionary, 'DV', false, true, 'Parent');
                if (text) {
                    this._defaultValue = text;
                }
            }
            return this._defaultValue;
        },
        /**
         * Sets the default value of the field.
         *
         * @param {string} value Default value.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets the default value of the text box field
         * field.defaultValue = 'Syncfusion';
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value !== this.defaultValue) {
                this._dictionary.update('DV', value);
                this._defaultValue = value;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "multiLine", {
        /**
         * Gets a value indicating whether this `PdfTextBoxField` is multiline.
         *
         * @returns {boolean} multiline.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets a value indicating whether this `PdfTextBoxField` is multiline.
         * let multiLine: boolean = field.multiLine;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return (this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.multiLine) !== 0;
        },
        /**
         * Sets a value indicating whether this `PdfTextBoxField` is multiline.
         *
         * @param {boolean} value multiLine or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets a value indicating whether this `PdfTextBoxField` is multiline.
         * field.multiLine = false;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value) {
                this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.multiLine;
            }
            else {
                this._fieldFlags &= ~_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.multiLine;
            }
            if (this._stringFormat) {
                this._stringFormat.lineAlignment = value ? _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.top : _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "password", {
        /**
         * Gets a value indicating whether this `PdfTextBoxField` is password.
         *
         * @returns {boolean} password.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets a value indicating whether this `PdfTextBoxField` is password.
         * let password: boolean = field.password;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return (this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.password) !== 0;
        },
        /**
         * Sets a value indicating whether this `PdfTextBoxField` is password.
         *
         * @param {boolean} value password or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets a value indicating whether this `PdfTextBoxField` is password.
         * field.password = false;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value) {
                this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.password;
            }
            else {
                this._fieldFlags &= ~_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.password;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "scrollable", {
        /**
         * Gets a value indicating whether this `PdfTextBoxField` is scrollable.
         *
         * @returns {boolean} scrollable.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets a value indicating whether this `PdfTextBoxField` is scrollable.
         * let scrollable: boolean = field.scrollable;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return !((this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.doNotScroll) !== 0);
        },
        /**
         * Sets a value indicating whether this `PdfTextBoxField` is scrollable.
         *
         * @param {boolean} value scrollable or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets a value indicating whether this `PdfTextBoxField` is scrollable.
         * field.scrollable = false;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value) {
                this._fieldFlags &= ~_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.doNotScroll;
            }
            else {
                this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.doNotScroll;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "spellCheck", {
        /**
         * Gets a value indicating whether to check spelling.
         *
         * @returns {boolean} spellCheck.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets a value indicating whether to check spelling
         * let spellCheck: boolean = field.spellCheck;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return !((this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.doNotSpellCheck) !== 0);
        },
        /**
         * Sets a value indicating whether to check spelling.
         *
         * @param {boolean} value spellCheck or not.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets a value indicating whether to check spelling
         * field.spellCheck = false;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value) {
                this._fieldFlags &= ~_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.doNotSpellCheck;
            }
            else {
                this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.doNotSpellCheck;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "insertSpaces", {
        /**
         * Meaningful only if the MaxLength property is set and the Multiline, Password properties are false.
         * If set, the field is automatically divided into as many equally spaced positions, or combs,
         * as the value of MaxLength, and the text is laid out into those combs.
         *
         * @returns {boolean} insertSpaces.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets a value indicating whether this `PdfTextBoxField` is insertSpaces.
         * let insertSpaces: boolean = field.insertSpaces;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var flags = this._fieldFlags;
            return ((_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.comb & flags) !== 0) &&
                ((flags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.multiLine) === 0) &&
                ((flags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.password) === 0) &&
                ((flags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.fileSelect) === 0);
        },
        /**
         * Meaningful only if the MaxLength property is set and the Multiline, Password properties are false.
         * If set, the field is automatically divided into as many equally spaced positions, or combs,
         * as the value of MaxLength, and the text is laid out into those combs.
         *
         * @param {boolean} value insertSpaces.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets a value indicating whether this `PdfTextBoxField` is insertSpaces.
         * field.insertSpaces = false;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value) {
                this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.comb;
            }
            else {
                this._fieldFlags &= ~_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.comb;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "highlightMode", {
        /**
         * Gets the highlight mode of the field.
         *
         * @returns {PdfHighlightMode} highlight mode.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets the highlight mode of text box field
         * let mode: PdfHighlightMode = field.highlightMode;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var widget = this.itemAt(this._defaultIndex);
            var mode;
            if (widget && typeof widget.highlightMode !== 'undefined') {
                mode = widget.highlightMode;
            }
            else if (this._dictionary && this._dictionary.has('H')) {
                var name_4 = this._dictionary.get('H');
                mode = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._mapHighlightMode */ .jmS)(name_4.name);
            }
            return (typeof mode !== 'undefined') ? mode : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfHighlightMode */ .iu.noHighlighting;
        },
        /**
         * Sets the highlight mode of the field.
         *
         * @param {PdfHighlightMode} value highlight mode.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets the highlight mode of text box field as outline
         * field.highlightMode = PdfHighlightMode.outline;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            var widget = this.itemAt(this._defaultIndex);
            if (widget && (typeof widget.highlightMode === 'undefined' || widget.highlightMode !== value)) {
                widget.highlightMode = value;
            }
            else if (!this._dictionary.has('H') || (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._mapHighlightMode */ .jmS)(this._dictionary.get('H')) !== value) {
                this._dictionary.update('H', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._reverseMapHighlightMode */ .Fgt)(value));
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "maxLength", {
        /**
         * Gets the maximum length of the field, in characters.
         *
         * @returns {number} maximum length.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets the maximum length of the field, in characters.
         * let maxLength: number = field.maxLength;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (typeof this._maxLength === 'undefined') {
                var length_1 = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getInheritableProperty */ .m8q)(this._dictionary, 'MaxLen', false, true, 'Parent');
                this._maxLength = (typeof length_1 !== 'undefined' && Number.isInteger(length_1)) ? length_1 : 0;
            }
            return this._maxLength;
        },
        /**
         * Sets the maximum length of the field, in characters.
         *
         * @param {number} value maximum length.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets the maximum length of the field, in characters.
         * field.maxLength = 20;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this.maxLength !== value) {
                this._dictionary.update('MaxLen', value);
                this._maxLength = value;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "isAutoResizeText", {
        /**
         * Gets the flag indicating whether the auto resize text enabled or not.
         * Note: Applicable only for newly created PDF fields.
         *
         * @returns {boolean} Enable or disable auto resize text.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets the flag indicating whether the auto resize text enabled or not.
         * let isAutoResize: boolean = field.isAutoResizeText;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._autoResizeText;
        },
        /**
         * Sets the flag indicating whether the auto resize text enabled or not.
         * Note: Applicable only for newly created PDF fields.
         *
         * @param {boolean} value Enable or disable auto resize text.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets the flag indicating whether the auto resize text enabled or not.
         * field.isAutoResizeText = false;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._autoResizeText = value;
            var widget = this.itemAt(this._defaultIndex);
            if (widget) {
                widget._isAutoResize = value;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "font", {
        /**
         * Gets the font of the field.
         *
         * @returns {PdfFont} font.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Gets the font of the field.
         * let font: PdfFont = field.font;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._font) {
                return this._font;
            }
            else {
                var widget = this.itemAt(this._defaultIndex);
                this._font = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._obtainFontDetails */ .W0O)(this._form, widget, this);
            }
            return this._font;
        },
        /**
         * Sets the font of the field.
         *
         * @param {PdfFont} value font.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfTextBoxField = document.form.fieldAt(0) as PdfTextBoxField;
         * // Sets the font of the field
         * field.font = document.embedFont(PdfFontFamily.helvetica, 12, PdfFontStyle.bold);
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value && value instanceof _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFont */ .u6) {
                this._font = value;
                this._initializeFont(value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfTextBoxField.prototype, "backColor", {
        /**
         * Gets the background color of the field.
         *
         * @returns {PdfColor} R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the background color of the field.
         * let backColor: PdfColor = field.backColor;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._parseBackColor(true);
        },
        /**
         * Sets the background color of the field.
         *
         * @param {PdfColor} value Array with R, G, B, A color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the text box field at index 0
         * let firstName: PdfField = document.form.fieldAt(0);
         * // Sets the background color of the field.
         * firstName.backColor = {r: 255, g: 0, b: 0};
         * // Access the text box field at index 1
         * let secondName: PdfField = document.form.fieldAt(1);
         * // Sets the background color of the field to transparent.
         * secondName.backColor = {r: 0, g: 0, b: 0, isTransparent: true};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._updateBackColor(value, true);
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Initializes the field with dictionary entries default values and widget creation.
     *
     * @private
     * @param {PdfPage} page - The page to place the field in.
     * @param {string} name - The field name.
     * @param {Rectangle} bounds - The field bounds.
     * @returns {void} nothing.
     */
    PdfTextBoxField.prototype._initialize = function (page, name, bounds) {
        this._crossReference = page._crossReference;
        this._page = page;
        this._name = name;
        this._text = '';
        this._defaultValue = '';
        this._defaultIndex = 0;
        this._spellCheck = false;
        this._insertSpaces = false;
        this._multiline = false;
        this._password = false;
        this._scrollable = false;
        this._dictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
        this._ref = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(this._ref, this._dictionary);
        this._dictionary.objId = this._ref.toString();
        this._dictionary.update('FT', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get('Tx'));
        this._dictionary.update('T', name);
        this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.doNotSpellCheck;
        this._createItem(bounds);
        this._initializeFont(this._defaultFont);
    };
    /**
     * Creates the widget annotation for the field and initializes appearance settings.
     *
     * @private
     * @param {Rectangle} bounds - Widget bounds.
     * @returns {void} nothing.
     */
    PdfTextBoxField.prototype._createItem = function (bounds) {
        var widget = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonFieldItem */ .ML();
        widget._create(this._page, bounds, this);
        widget.textAlignment = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.left;
        this._stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(widget.textAlignment, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
        widget._dictionary.update('MK', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference));
        widget._mkDictionary.update('BC', [0, 0, 0]);
        widget._mkDictionary.update('BG', [1, 1, 1]);
        widget._mkDictionary.update('CA', this.actualName);
        this._addToKid(widget);
    };
    /**
     * Generates appearances or flattens widgets based on settings and field state.
     *
     * @private
     * @param {boolean} [isFlatten=false] - When `true`, flattens the field appearances.
     * @returns {void} nothing.
     */
    PdfTextBoxField.prototype._doPostProcess = function (isFlatten) {
        if (isFlatten === void 0) { isFlatten = false; }
        if (isFlatten || this._setAppearance || this._form._setAppearance || this._hasNumberFormat()) {
            var count = this._kidsCount;
            if (this._isLoaded) {
                if (count > 0) {
                    for (var i = 0; i < count; i++) {
                        var item = this.itemAt(i);
                        if (item) {
                            this._postProcess(isFlatten, item);
                        }
                    }
                }
                else if ((isFlatten || this._form._setAppearance || this._setAppearance) && !this._checkFieldFlag(this._dictionary)) {
                    this._postProcess(isFlatten);
                }
            }
            else if (isFlatten || this._form._setAppearance || this._setAppearance || this._hasNumberFormat()) {
                for (var i = 0; i < count; i++) {
                    var item = this.itemAt(i);
                    if (item && !this._checkFieldFlag(item._dictionary)) {
                        var template = this._createAppearance(isFlatten, item);
                        if (isFlatten) {
                            var bounds = { x: item.bounds.x,
                                y: item.bounds.y,
                                width: template._size.width,
                                height: template._size.height };
                            this._drawTemplate(template, item._page, bounds);
                        }
                        else {
                            this._addAppearance(item._dictionary, template, 'N');
                        }
                        item._dictionary._updated = !isFlatten;
                    }
                }
            }
            if (isFlatten) {
                this._dictionary._updated = false;
            }
        }
    };
    /**
     * Processes a single widget appearance or flattens it onto the page.
     *
     * @private
     * @param {boolean} isFlatten - When `true`, flattens the appearance on page.
     * @param {PdfWidgetAnnotation} [widget] - Optional widget to process; defaults to the field.
     * @returns {void} nothing.
     */
    PdfTextBoxField.prototype._postProcess = function (isFlatten, widget) {
        var template;
        var bounds;
        var source = widget ? widget : this;
        if ((widget !== null && typeof widget !== 'undefined' && widget._setAppearance && widget._enableGrouping) || this._form._setAppearance || this._setAppearance || (isFlatten && !source._dictionary.has('AP'))) {
            template = this._createAppearance(isFlatten, source);
        }
        else if (source._dictionary.has('AP')) {
            var appearanceStream = void 0;
            var dictionary = source._dictionary.get('AP');
            if (dictionary && dictionary.has('N')) {
                appearanceStream = dictionary.get('N');
                var reference = dictionary.getRaw('N');
                if (reference) {
                    appearanceStream.reference = reference;
                }
                if (appearanceStream) {
                    template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T(appearanceStream, this._crossReference);
                }
            }
        }
        if (template) {
            if (isFlatten) {
                var page = source instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfWidgetAnnotation */ .Qf ? source._getPage() : source.page;
                if (page) {
                    var graphics = page.graphics;
                    graphics.save();
                    if (page.rotation === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90) {
                        graphics.translateTransform({ x: graphics._size.width, y: graphics._size.height });
                        graphics.rotateTransform(90);
                    }
                    else if (page.rotation === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle180) {
                        graphics.translateTransform({ x: graphics._size.width, y: graphics._size.height });
                        graphics.rotateTransform(-180);
                    }
                    else if (page.rotation === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle270) {
                        graphics.translateTransform({ x: graphics._size.width, y: graphics._size.height });
                        graphics.rotateTransform(270);
                    }
                    bounds = { x: source.bounds.x, y: source.bounds.y, width: template._size.width, height: template._size.height };
                    graphics.drawTemplate(template, bounds);
                    graphics.restore();
                }
                source._dictionary._updated = false;
            }
            else {
                this._addAppearance(source._dictionary, template, 'N');
            }
        }
    };
    /**
     * Builds the appearance template for the widget including background border and text.
     *
     * @private
     * @param {boolean} isFlatten - Whether generating for flattening.
     * @param {PdfWidgetAnnotation | PdfTextBoxField} widget - The source widget/field.
     * @returns {PdfTemplate} The generated appearance template.
     */
    PdfTextBoxField.prototype._createAppearance = function (isFlatten, widget) {
        var bounds = widget.bounds;
        var isRotated270 = widget.rotate === 270 && this.page.rotation === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle270;
        var width = isRotated270 ? bounds.height : bounds.width;
        var height = isRotated270 ? bounds.width : bounds.height;
        var template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T([0, 0, width, height], this._crossReference);
        (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._setMatrix */ .nI0)(template, isRotated270 ? widget.rotate : null);
        template._writeTransformation = false;
        var graphics = template.graphics;
        var parameter = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* ._PaintParameter */ .Bw();
        parameter.bounds = { x: 0, y: 0, width: width, height: height };
        var backcolor = widget.backColor;
        if (backcolor && !backcolor.isTransparent) {
            parameter.backBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(backcolor);
        }
        parameter.foreBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(widget.color);
        var border = widget.border;
        if (widget.borderColor) {
            if (border.width === 0) {
                widget.borderColor = { r: 255, g: 255, b: 255 };
            }
            parameter.borderPen = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(widget.borderColor, border.width);
            (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._updateDashedBorderStyle */ .xuM)(border, parameter);
        }
        parameter.borderWidth = border.width;
        parameter.borderStyle = border.style;
        if (backcolor) {
            var shadowColor = [backcolor.r - 64, backcolor.g - 64, backcolor.b - 64];
            var color = { r: shadowColor[0] >= 0 ? shadowColor[0] : 0,
                g: shadowColor[1] >= 0 ? shadowColor[1] : 0,
                b: shadowColor[2] >= 0 ? shadowColor[2] : 0 };
            parameter.shadowBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(color);
        }
        parameter.rotationAngle = widget.rotate;
        parameter.insertSpaces = this.insertSpaces;
        var text = this.text;
        var pdfFont;
        var stringFormat;
        var enableGrouping = false;
        var action = this.actions;
        if (action) {
            var format = action.format;
            if (format) {
                var script = format.script;
                var pattern = this._tryParseAcrobatFormFormat(script);
                if (pattern) {
                    text = this._normalizeDateValue(this.text, pattern);
                }
                else {
                    text = this._applyNumberFormat(script, text);
                }
            }
        }
        if (text === null || typeof text === 'undefined') {
            text = '';
        }
        if (this.password) {
            var password = '';
            for (var i = 0; i < text.length; i++) {
                password += '*';
            }
            text = password;
        }
        if (this.maxLength && text.length > this.maxLength) {
            text = text.substring(0, this.maxLength);
        }
        parameter.required = this.required;
        if (!this.required) {
            graphics._sw._beginMarkupSequence('Tx');
            graphics._initializeCoordinates();
        }
        if (widget !== null && typeof widget !== 'undefined' && widget instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfWidgetAnnotation */ .Qf && widget._enableGrouping) {
            enableGrouping = true;
        }
        if (enableGrouping && widget.font !== null && typeof widget.font !== 'undefined') {
            pdfFont = widget.font;
        }
        else if (typeof this._font === 'undefined' || this._font === null) {
            this._font = this.font ? this.font : this._defaultFont;
        }
        if (enableGrouping && widget.textAlignment !== null && typeof widget.textAlignment !== 'undefined') {
            stringFormat = stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(widget.textAlignment, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
        }
        else if (typeof this._stringFormat === 'undefined' || this._stringFormat === null) {
            if (typeof this.textAlignment === 'undefined' || this.textAlignment === null) {
                this._stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(this.textAlignment, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
            }
            else {
                this._stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(_enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.left, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
            }
        }
        if ((0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isRightToLeftCharacters */ .Ccx)(text)) {
            this._stringFormat.textDirection = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextDirection */ .p$.rightToLeft;
        }
        if (this._isLoaded && !this.multiLine) {
            if (this._stringFormat) {
                this._stringFormat.lineLimit = false;
            }
            else if (stringFormat) {
                stringFormat.lineLimit = false;
            }
        }
        if (enableGrouping) {
            this._drawTextBox(graphics, parameter, text, pdfFont, stringFormat, this.multiLine, this.scrollable, this.maxLength);
        }
        else {
            this._drawTextBox(graphics, parameter, text, this._font, this._stringFormat, this.multiLine, this.scrollable, this.maxLength);
        }
        if (!this.required) {
            graphics._sw._endMarkupSequence();
        }
        return template;
    };
    /**
     * Normalizes a date value using the acrobat format pattern when possible.
     *
     * @private
     * @param {string} textValue - The input text value.
     * @param {string} afFormat - The Acrobat format pattern.
     * @returns {string} The normalized value.
     */
    PdfTextBoxField.prototype._normalizeDateValue = function (textValue, afFormat) {
        if (!textValue || !afFormat) {
            return textValue;
        }
        if (!this._isFullDateFormat(afFormat) &&
            this._textMatchesAcrobatFormat(textValue, afFormat)) {
            return textValue;
        }
        var date = this._parseUnknownDate(textValue);
        if (date) {
            var formatted = this._formatDateUsingAcrobatFormat(date, afFormat);
            if (formatted && formatted.indexOf('undefined') < 0 &&
                this._textMatchesAcrobatFormat(formatted, afFormat)) {
                return formatted;
            }
        }
        return textValue;
    };
    /**
     * Returns whether the text is already a proper value for the Acrobat format.
     * A proper value is painted unchanged. Anything else skips date manipulation.
     *
     * @private
     * @param {string} textValue - The input text value.
     * @param {string} afFormat - The Acrobat format pattern.
     * @returns {boolean} True when the text matches the format exactly.
     */
    PdfTextBoxField.prototype._textMatchesAcrobatFormat = function (textValue, afFormat) {
        if (!textValue || !afFormat) {
            return false;
        }
        var months = 'jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec';
        var tokenPattern = /[A-Za-z]+/g;
        var expression = '^';
        var cursor = 0;
        var match = tokenPattern.exec(afFormat);
        while (match) {
            var token = match[0];
            var tokenExpression = this._acrobatTokenPattern(token, months);
            if (!tokenExpression) {
                return false;
            }
            expression += this._escapeFormatLiteral(afFormat.substring(cursor, match.index));
            expression += tokenExpression;
            cursor = match.index + token.length;
            match = tokenPattern.exec(afFormat);
        }
        expression += this._escapeFormatLiteral(afFormat.substring(cursor)) + '$';
        return new RegExp(expression, 'i').test(textValue.trim());
    };
    /**
     * Returns the source pattern for one Acrobat format token.
     *
     * @private
     * @param {string} token - Acrobat format token.
     * @param {string} months - Month-name alternatives.
     * @returns {string} A regular-expression fragment, or empty when the token is not a format token.
     */
    PdfTextBoxField.prototype._acrobatTokenPattern = function (token, months) {
        if (token === 'yyyy') {
            return '\\d{4}';
        }
        if (token === 'yy') {
            return '\\d{2}';
        }
        if (token === 'mmmm') {
            return '(?:' + months + ')[a-z]*';
        }
        if (token === 'mmm') {
            return '(?:' + months + ')[a-z]{0,6}';
        }
        if (token === 'mm' || token === 'dd' || token === 'HH' || token === 'hh' || token === 'MM' || token === 'ss') {
            return '\\d{2}';
        }
        if (token === 'm' || token === 'd' || token === 'H' || token === 'h' || token === 'M' || token === 's') {
            return '\\d{1,2}';
        }
        if (token === 'tt') {
            return '(?:am|pm)';
        }
        return '';
    };
    /**
     * Escapes a format literal so it is matched as text, not as an expression.
     *
     * @private
     * @param {string} literal - Characters between format tokens.
     * @returns {string} An escaped regular-expression fragment.
     */
    PdfTextBoxField.prototype._escapeFormatLiteral = function (literal) {
        return literal.replace(/[\\^$*+?.()|[\]{}]/g, '\\$&');
    };
    /**
     * Attempts to parse an unknown date value using multiple common date patterns.
     *
     * @private
     * @param {string} text - Date text to parse.
     * @returns {Date} Parsed date if valid; otherwise `undefined`.
     */
    PdfTextBoxField.prototype._parseUnknownDate = function (text) {
        var result;
        if (text) {
            var normalized = text.trim().replace(/[.-]/g, '/');
            // Extracts year, month, day, and optional time (hours, minutes, optional seconds) from a date string formatted as YYYY/MM/DD or similar.
            var dateRegEx = /^(\d{1,4})\/(\d{1,2})\/(\d{1,4})$/;
            var parts = normalized.trim().split(/\s+/);
            var datePart = parts[0];
            var dateMatch = void 0;
            if (datePart) {
                dateMatch = datePart.match(dateRegEx);
            }
            var timePart = parts[1];
            if (dateMatch) {
                var toNumberOrZero = function (value) { return isNaN(Number(value)) ? 0 : Number(value); };
                var firstPart = toNumberOrZero(dateMatch[1]);
                var secondPart = toNumberOrZero(dateMatch[2]);
                var thirdPart = toNumberOrZero(dateMatch[3]);
                if (thirdPart > 31) {
                    var monthIndex = -1;
                    var dayOfMonth = 0;
                    if (firstPart > 12 && secondPart <= 12) {
                        monthIndex = secondPart - 1;
                        dayOfMonth = firstPart;
                    }
                    else if (firstPart <= 12) {
                        monthIndex = firstPart - 1;
                        dayOfMonth = secondPart;
                    }
                    if (monthIndex >= 0 && monthIndex <= 11 && dayOfMonth >= 1 && dayOfMonth <= 31) {
                        var year = thirdPart;
                        var hours = 0;
                        var minutes = 0;
                        var seconds = 0;
                        if (timePart) {
                            var timeSegments = timePart.split(':');
                            if (timeSegments.length >= 2 && timeSegments.length <= 3) {
                                var h = toNumberOrZero(timeSegments[0]);
                                var m = toNumberOrZero(timeSegments[1]);
                                var s = timeSegments[2] ? toNumberOrZero(timeSegments[2]) : 0;
                                if (h >= 0 && h <= 99 &&
                                    m >= 0 && m <= 59 &&
                                    s >= 0 && s <= 59) {
                                    hours = h;
                                    minutes = m;
                                    seconds = s;
                                }
                            }
                        }
                        result = new Date(year, monthIndex, dayOfMonth, hours, minutes, seconds);
                    }
                }
            }
            if (!result) {
                var native = new Date(normalized);
                if (isNaN(native.getTime()) === false) {
                    result = native;
                }
            }
        }
        return result;
    };
    /**
     * Determines whether the specified Acrobat date format represents a complete
     * date containing day, month, and year components.
     *
     * @private
     * @param {string} format - Acrobat date format string.
     * @returns {boolean} `true` if the format contains day, month, and year
     * components; otherwise, `false`.
     */
    PdfTextBoxField.prototype._isFullDateFormat = function (format) {
        if (!format) {
            return false;
        }
        var lower = format.toLowerCase();
        return lower.indexOf('d') !== -1 &&
            lower.indexOf('m') !== -1 &&
            lower.indexOf('y') !== -1;
    };
    /**
     * Formats a date using an acrobat date pattern with mapped tokens.
     *
     * @private
     * @param {Date} date - Date to format.
     * @param {string} format - Acrobat pattern.
     * @returns {string} The formatted string.
     */
    PdfTextBoxField.prototype._formatDateUsingAcrobatFormat = function (date, format) {
        var monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var monthsLong = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        var pad = function (input) {
            var text = input.toString();
            return text.length >= 2 ? text : '0' + text;
        };
        var hours24 = date.getHours();
        var hours12 = hours24 % 12 || 12;
        var map = new Map([
            ['yyyy', date.getFullYear().toString()],
            ['yy', date.getFullYear().toString().substring(2)],
            ['mmmm', monthsLong[date.getMonth()]],
            ['mmm', monthsShort[date.getMonth()]],
            ['mm', pad(date.getMonth() + 1)],
            ['m', (date.getMonth() + 1).toString()],
            ['dd', pad(date.getDate())],
            ['d', date.getDate().toString()],
            ['HH', pad(hours24)],
            ['H', hours24.toString()],
            ['hh', pad(hours12)],
            ['h', hours12.toString()],
            ['MM', pad(date.getMinutes())],
            ['M', date.getMinutes().toString()],
            ['ss', pad(date.getSeconds())],
            ['s', date.getSeconds().toString()],
            ['tt', hours24 < 12 ? 'AM' : 'PM']
        ]);
        return format.replace(/yyyy|mmmm|mmm|mm|dd|HH|hh|MM|ss|yy|H|h|m|d|M|s|tt/g, function (token) {
            var value = map.get(token);
            return value;
        });
    };
    /**
     * Extracts an acrobat format pattern from a JavaScript format function call.
     *
     * @private
     * @param {string} js - The JavaScript source.
     * @returns {string} The extracted format pattern, if any.
     */
    PdfTextBoxField.prototype._hasNumberFormat = function () {
        if (this._isLoaded || !this._actions || !this._actions.format) {
            return false;
        }
        var script = this._actions.format.script;
        return typeof script === 'string' && /AFNumber_Format\s*\(/.test(script);
    };
    /**
     * Applies an Acrobat number format defined by an `AFNumber_Format`
     * JavaScript function call.
     *
     * @private
     * @param {string} js - The JavaScript source.
     * @param {string} value - The value to format.
     * @returns {string} The formatted value, if formatting is applied;
     * otherwise, the original value.
     */
    PdfTextBoxField.prototype._applyNumberFormat = function (js, value) {
        if (typeof js !== 'string' || typeof value !== 'string' || value === '') {
            return value;
        }
        var match = js.match(/AFNumber_Format\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(?:(['"])(.*?)\5|null)\s*,\s*(true|false|1|0)\s*\)/);
        if (!match) {
            return value;
        }
        var number = Number(value.replace(/,/g, ''));
        if (isNaN(number) || !isFinite(number)) {
            return value;
        }
        var decimals = parseInt(match[1], 10);
        var sepStyle = parseInt(match[2], 10);
        var negStyle = parseInt(match[3], 10);
        var currency = (match[6] || '').replace(/\\u([0-9a-fA-F]{4})/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); });
        var prepend = match[7] === 'true' || match[7] === '1';
        var negative = number < 0;
        var parts = Math.abs(number).toFixed(decimals).split('.');
        var groups = [',', '', '.', '', '\''];
        var decimalMarks = ['.', '.', ',', ',', '.'];
        var group = groups[sepStyle] || '';
        var result = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, group);
        if (parts.length > 1) {
            result += (decimalMarks[sepStyle] || '.') + parts[1];
        }
        result = prepend ? currency + result : result + currency;
        if (negative) {
            result = (negStyle === 2 || negStyle === 3) ? '(' + result + ')' : '-' + result;
        }
        return result;
    };
    PdfTextBoxField.prototype._tryParseAcrobatFormFormat = function (js) {
        var result;
        if (typeof js === 'string') {
            var source = js.replace(/\s+/g, ' ').trim();
            var regex = /[a-zA-Z0-9_]*_FormatEx\s*\(\s*(['"])(.*?)\1\s*\)/i;
            var match = source.match(regex);
            if (Array.isArray(match) && match.length > 2 && typeof match[2] === 'string') {
                result = match[2];
            }
        }
        return result;
    };
    /**
     * Draws the text content of a field applying borders background alignment and rotation.
     *
     * @private
     * @param {PdfGraphics} g - Graphics context.
     * @param {_PaintParameter} parameter - Paint parameters.
     * @param {string} text - Text to render.
     * @param {PdfFont} font - Font to use.
     * @param {PdfStringFormat} format - String format.
     * @param {boolean} multiline - Whether multiline is enabled.
     * @param {boolean} scroll - Whether scrolling is enabled.
     * @param {number} [maxLength] - Optional maximum length for comb fields.
     * @returns {void} nothing.
     */
    PdfTextBoxField.prototype._drawTextBox = function (g, parameter, text, font, format, multiline, scroll, maxLength) {
        if (typeof maxLength !== 'undefined') {
            if (parameter.insertSpaces) {
                var width = 0;
                if (typeof maxLength !== 'undefined' && maxLength > 0 && this.borderColor) {
                    width = parameter.bounds.width / maxLength;
                    g.drawRectangle(parameter.bounds, parameter.borderPen, parameter.backBrush);
                    var current = text;
                    for (var i = 0; i < maxLength; i++) {
                        if (format.alignment === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.right) {
                            if (maxLength - current.length <= i) {
                                text = current[i - (maxLength - current.length)];
                            }
                            else {
                                text = '';
                            }
                        }
                        else {
                            if (format.alignment === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.center && current.length < maxLength) {
                                var startlocation = Math.floor(maxLength / 2 - Math.ceil(current.length / 2));
                                if (i >= startlocation && i < startlocation + current.length) {
                                    text = current[i - startlocation];
                                }
                                else {
                                    text = '';
                                }
                            }
                            else {
                                if (current.length > i) {
                                    text = current[i];
                                }
                                else {
                                    text = '';
                                }
                            }
                        }
                        parameter.bounds.width = width;
                        var stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(_enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.center, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
                        this._drawTextBox(g, parameter, text, font, stringFormat, multiline, scroll);
                        parameter.bounds.x = parameter.bounds.x + width;
                        if (parameter.borderWidth) {
                            g.drawLine(parameter.borderPen, { x: parameter.bounds.x, y: parameter.bounds.y }, { x: parameter.bounds.x, y: parameter.bounds.y + parameter.bounds.height });
                        }
                    }
                }
                else {
                    this._drawTextBox(g, parameter, text, font, format, multiline, scroll);
                }
            }
            else {
                this._drawTextBox(g, parameter, text, font, format, multiline, scroll);
            }
        }
        else {
            if (g._isTemplateGraphics && parameter.required) {
                g.save();
                g._initializeCoordinates();
            }
            if (!parameter.insertSpaces) {
                this._drawRectangularControl(g, parameter);
            }
            if (g._isTemplateGraphics && parameter.required) {
                g.restore();
                g.save();
                g._sw._beginMarkupSequence('Tx');
                g._initializeCoordinates();
            }
            var rectangle = parameter.bounds;
            var rotate = this.rotate;
            if (rotate !== null && typeof rotate !== 'undefined' && rotate === 90) {
                rectangle.y = rectangle.width / 2;
            }
            if (parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled || parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset) {
                rectangle.x = rectangle.x + 4 * parameter.borderWidth;
                rectangle.width = rectangle.width - 8 * parameter.borderWidth;
            }
            else {
                rectangle.x = rectangle.x + 2 * parameter.borderWidth;
                rectangle.width = rectangle.width - 4 * parameter.borderWidth;
            }
            if (multiline) {
                var tempheight = (typeof format === 'undefined' || format === null || format.lineSpacing === 0) ?
                    font._getHeight() :
                    format.lineSpacing;
                var ascent = font._getAscent(format);
                var shift = tempheight - ascent;
                if (text.indexOf('\n') !== -1) {
                    if (rectangle.x === 0 && rectangle.y === 1) {
                        rectangle.y = -(rectangle.y - shift);
                    }
                }
                else if (rectangle.x === 0 && rectangle.y === 1) {
                    rectangle.y = -(rectangle.y - shift);
                }
                if (parameter.isAutoFontSize) {
                    if (parameter.borderWidth !== 0) {
                        rectangle.y = rectangle.y + 2.5 * parameter.borderWidth;
                    }
                }
            }
            if ((g._page &&
                typeof g._page.rotation !== 'undefined' &&
                g._page.rotation !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) ||
                parameter.rotationAngle > 0) {
                var state = g.save();
                if (typeof parameter.pageRotationAngle !== 'undefined' && parameter.pageRotationAngle !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) {
                    if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90) {
                        g.translateTransform({ x: g._size.height, y: 0 });
                        g.rotateTransform(90);
                        var y = g._size.height - (rectangle.x + rectangle.width);
                        var x = rectangle.y;
                        rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                    }
                    else if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle180) {
                        g.translateTransform({ x: g._size.width, y: g._size.height });
                        g.rotateTransform(-180);
                        var x = g._size.width - (rectangle.x + rectangle.width);
                        var y = g._size.height - (rectangle.y + rectangle.height);
                        rectangle = { x: x, y: y, width: rectangle.width, height: rectangle.height };
                    }
                    else if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle270) {
                        g.translateTransform({ x: 0, y: g._size.width });
                        g.rotateTransform(270);
                        var x = g._size.width - (rectangle.y + rectangle.height);
                        var y = rectangle.x;
                        rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                    }
                }
                if (parameter.rotationAngle) {
                    if (parameter.rotationAngle === 90) {
                        if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90) {
                            g.translateTransform({ x: 0, y: g._size.height });
                            g.rotateTransform(-90);
                            var x = g._size.height - (rectangle.y + rectangle.height);
                            var y = rectangle.x;
                            rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                            parameter.stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(_enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.center, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
                        }
                        else {
                            if (rectangle.width > rectangle.height) {
                                g.translateTransform({ x: 0, y: g._size.height });
                                g.rotateTransform(-90);
                                rectangle = parameter.bounds;
                                rectangle.y = (rectangle.width / 2) - (8 * parameter.borderWidth);
                            }
                            else {
                                var z = rectangle.x;
                                rectangle.x = -(rectangle.y + rectangle.height);
                                rectangle.y = z;
                                var height = rectangle.height;
                                rectangle.height = rectangle.width > font._getHeight() ? rectangle.width : font._getHeight();
                                rectangle.width = height;
                                g.rotateTransform(-90);
                            }
                        }
                    }
                    else if (parameter.rotationAngle === 270) {
                        rectangle = { x: rectangle.x, y: rectangle.y, width: rectangle.width - (4 * parameter.borderWidth), height: rectangle.height };
                    }
                    else if (parameter.rotationAngle === 180) {
                        g.translateTransform({ x: g._size.width, y: g._size.height });
                        g.rotateTransform(-180);
                        var x = g._size.width - (rectangle.x + rectangle.width);
                        var y = g._size.height - (rectangle.y + rectangle.height);
                        rectangle = { x: x, y: y, width: rectangle.width, height: rectangle.height };
                    }
                }
                g.drawString(text, font, rectangle, null, parameter.foreBrush, format);
                g.restore(state);
            }
            else {
                g.drawString(text, font, rectangle, null, parameter.foreBrush, format);
            }
            if (g._isTemplateGraphics && parameter.required) {
                g._sw._endMarkupSequence();
                g.restore();
            }
        }
    };
    return PdfTextBoxField;
}(PdfField));

/**
 * `PdfButtonField` class represents the button field objects.
 * ```typescript
 * // Load an existing PDF document
 * let document: PdfDocument = new PdfDocument(data);
 * // Gets the first page of the document
 * let page: PdfPage = document.getPage(0);
 * // Access the PDF form
 * let form: PdfForm = document.form;
 * // Create a new button field
 * let field: PdfButtonField = new PdfButtonField(page , 'Button1', {x: 100, y: 40, width: 100, height: 20});
 * // Add the field into PDF form
 * form.add(field);
 * // Save the document
 * document.save('output.pdf');
 * // Destroy the document
 * document.destroy();
 * ```
 */
var PdfButtonField = /** @class */ (function (_super) {
    __extends(PdfButtonField, _super);
    function PdfButtonField(page, name, bounds, properties) {
        var _this = _super.call(this) || this;
        if (page && name && bounds) {
            _this._initialize(page, name, bounds);
        }
        if (properties) {
            if ('text' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.text)) {
                _this.text = properties.text;
            }
            if ('toolTip' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.toolTip)) {
                _this.toolTip = properties.toolTip;
            }
            if ('color' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.color)) {
                _this.color = properties.color;
            }
            if ('border' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.border)) {
                _this.border = properties.border;
            }
            if ('backColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.backColor)) {
                _this.backColor = properties.backColor;
            }
            if ('borderColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.borderColor)) {
                _this.borderColor = properties.borderColor;
            }
            if ('highlightMode' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.highlightMode)) {
                _this.highlightMode = properties.highlightMode;
            }
        }
        return _this;
    }
    Object.defineProperty(PdfButtonField.prototype, "text", {
        /**
         * Gets value of the text box field.
         *
         * @returns {string} Text.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access text box field
         * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
         * // Gets the text value from button field
         * let text: string = field.text;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._isLoaded) {
                if (typeof this._text === 'undefined') {
                    var widget = this.itemAt(this._defaultIndex);
                    if (widget && widget._mkDictionary && widget._mkDictionary.has('CA')) {
                        this._text = widget._mkDictionary.get('CA');
                    }
                    else if (this._mkDictionary && this._mkDictionary.has('CA')) {
                        this._text = this._mkDictionary.get('CA');
                    }
                }
                if (typeof this._text === 'undefined') {
                    var value = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getInheritableProperty */ .m8q)(this._dictionary, 'V', false, true, 'Parent');
                    if (value) {
                        this._text = value;
                    }
                }
            }
            if (typeof this._text === 'undefined') {
                this._text = '';
            }
            return this._text;
        },
        /**
         * Sets value of the text box field.
         *
         * @param {string} value Text.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access button field
         * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
         * // Sets the text value of form field
         * field.text = 'Click to submit';
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this._isLoaded && !this.readOnly) {
                var widget = this.itemAt(this._defaultIndex);
                if (widget && widget._dictionary) {
                    this._assignText(widget._dictionary, value);
                }
                else {
                    this._assignText(this._dictionary, value);
                }
                this._text = value;
            }
            if (!this._isLoaded && this._text !== value) {
                var widget = this.itemAt(this._defaultIndex);
                this._assignText(widget._dictionary, value);
                this._text = value;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfButtonField.prototype, "textAlignment", {
        /**
         * Gets the text alignment in a button field.
         *
         * @returns {PdfTextAlignment} Text alignment.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access button field
         * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
         * // Gets the text alignment from button field
         * let alignment: PdfTextAlignment = field.textAlignment;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._getTextAlignment();
        },
        /**
         * Sets the text alignment in a button field.
         *
         * @param {PdfTextAlignment} value Text alignment.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access button field
         * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
         * // Sets the text alignment of form field as center
         * field.textAlignment = PdfTextAlignment.center;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this._textAlignment !== value) {
                this._setTextAlignment(value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfButtonField.prototype, "highlightMode", {
        /**
         * Gets the highlight mode of the field.
         *
         * @returns {PdfHighlightMode} highlight mode.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access button field
         * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
         * // Gets the highlight mode from button field
         * let highlightMode: PdfHighlightMode = field. highlightMode;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var widget = this.itemAt(this._defaultIndex);
            var mode;
            if (widget && typeof widget.highlightMode !== 'undefined') {
                mode = widget.highlightMode;
            }
            else if (this._dictionary && this._dictionary.has('H')) {
                var highlight = this._dictionary.get('H');
                mode = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._mapHighlightMode */ .jmS)(highlight.name);
            }
            return (typeof mode !== 'undefined') ? mode : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfHighlightMode */ .iu.invert;
        },
        /**
         * Sets the highlight mode of the field.
         *
         * @param {PdfHighlightMode} value highlight mode.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access button field
         * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
         * // Sets the highlight mode of button field as outline
         * field.highlightMode = PdfHighlightMode.outline;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            var widget = this.itemAt(this._defaultIndex);
            if (widget && (typeof widget.highlightMode === 'undefined' || widget.highlightMode !== value)) {
                widget.highlightMode = value;
            }
            else if (!this._dictionary.has('H') || (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._mapHighlightMode */ .jmS)(this._dictionary.get('H')) !== value) {
                this._dictionary.update('H', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._reverseMapHighlightMode */ .Fgt)(value));
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfButtonField.prototype, "appearance", {
        /**
         * Gets the appearance of the field.
         *
         * @returns {PdfAppearance} The appearance of the field.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access button field
         * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
         * // Gets the appearance from button field
         * let appearance: PdfAppearance = field.appearance;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (typeof this._appearance === 'undefined') {
                var item = this._getWidget(this._defaultIndex);
                if (item) {
                    this._appearance = item.appearance;
                }
            }
            return this._appearance;
        },
        /**
         * Sets the appearance of the field.
         *
         * @param {PdfAppearance} value The appearance to assign to the field.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access button field
         * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
         * // Create and assign appearance
         * let appearance: PdfAppearance = new PdfAppearance({ x: 0, y: 0, width: 100, height: 50 }, field._crossReference);
         * field.appearance = appearance;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value && this._appearance !== value) {
                var item = this._getWidget(this._defaultIndex);
                if (item) {
                    item.appearance = value;
                    this._appearance = value;
                }
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfButtonField.prototype, "font", {
        /**
         * Gets the font of the field.
         *
         * @returns {PdfFont} font.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
         * // Gets the font of the field.
         * let font: PdfFont = field.font;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._font) {
                return this._font;
            }
            else {
                var widget = this.itemAt(this._defaultIndex);
                this._font = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._obtainFontDetails */ .W0O)(this._form, widget, this);
            }
            return this._font;
        },
        /**
         * Sets the font of the field.
         *
         * @param {PdfFont} value font.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
         * // Sets the font of the field
         * field.font = document.embedFont(PdfFontFamily.helvetica, 12, PdfFontStyle.bold);
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value && value instanceof _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFont */ .u6) {
                this._font = value;
                this._initializeFont(value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfButtonField.prototype, "backColor", {
        /**
         * Gets the background color of the field.
         *
         * @returns {PdfColor} R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the background color of the field.
         * let backColor: PdfColor = field.backColor;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._parseBackColor(true);
        },
        /**
         * Sets the background color of the field.
         *
         * @param {PdfColor} value Array with R, G, B, A color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the button field at index 0
         * let submitButton: PdfField = document.form.fieldAt(0);
         * // Sets the background color of the field.
         * submitButton.backColor = {r: 255, g: 0, b: 0};
         * // Access the button field at index 1
         * let cancelButton: PdfField = document.form.fieldAt(1);
         * // Sets the background color of the field to transparent.
         * cancelButton.backColor = {r: 0, g: 0, b: 0, isTransparent: true};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._updateBackColor(value, true);
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Updates the appearance characteristics dictionary with the given caption text.
     *
     * @private
     * @param {_PdfDictionary} fieldDictionary - Field or widget dictionary.
     * @param {string} value - Caption text.
     * @returns {void} nothing.
     */
    PdfButtonField.prototype._assignText = function (fieldDictionary, value) {
        var dictionary;
        if (fieldDictionary && fieldDictionary.has('MK')) {
            dictionary = fieldDictionary.get('MK');
        }
        else {
            dictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
            fieldDictionary.set('MK', dictionary);
        }
        dictionary.update('CA', value);
        fieldDictionary._updated = true;
    };
    /**
     * Parse an existing button field.
     *
     * @private
     * @param {PdfForm} form Form object.
     * @param {_PdfDictionary} dictionary Field dictionary.
     * @param {_PdfCrossReference} crossReference Cross reference object.
     * @param {_PdfReference} reference Field reference.
     * @returns {PdfButtonField} Button field.
     */
    PdfButtonField._load = function (form, dictionary, crossReference, reference) {
        var field = new PdfButtonField();
        field._isLoaded = true;
        field._form = form;
        field._dictionary = dictionary;
        field._crossReference = crossReference;
        field._ref = reference;
        if (field._dictionary.has('Kids')) {
            field._kids = field._dictionary.get('Kids');
        }
        field._defaultIndex = 0;
        field._parsedItems = new Map();
        return field;
    };
    /* eslint-disable */
    /**
     * Initializes the button field with core dictionary entries widget creation and font setup.
     *
     * @private
     * @param {PdfPage} page - The page where the field is drawn.
     * @param {string} name - The field name.
     * @param {{x: number, y: number, width: number, height: number}} bounds - The field bounds.
     * @returns {void} nothing.
     */
    PdfButtonField.prototype._initialize = function (page, name, bounds) {
        this._crossReference = page._crossReference;
        this._page = page;
        this._name = name;
        this._defaultIndex = 0;
        this._dictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
        this._ref = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(this._ref, this._dictionary);
        this._dictionary.objId = this._ref.toString();
        this._dictionary.update('FT', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get('Btn'));
        this._dictionary.update('T', name);
        this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.pushButton;
        this._initializeFont(this._defaultFont);
        this._createItem(bounds);
    };
    /**
     * Creates the button widget initializes appearance values and registers the kid.
     *
     * @private
     * @param {{x: number, y: number, width: number, height: number}} bounds - Widget bounds. // eslint-disable-line
     * @returns {void} nothing.
     */
    PdfButtonField.prototype._createItem = function (bounds) {
        var widget = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonFieldItem */ .ML();
        widget._create(this._page, bounds, this);
        widget.textAlignment = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.center;
        this._stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(widget.textAlignment, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
        widget._dictionary.update('MK', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference));
        widget._mkDictionary.update('BC', [0, 0, 0]);
        widget._mkDictionary.update('BG', [.827451, .827451, .827451]);
        widget._mkDictionary.update('CA', (typeof this._name !== 'undefined' && this._name !== null) ? this._name : this._actualName);
        this._addToKid(widget);
    };
    /* eslint-enable */
    /**
     * Builds appearances or flattens widgets based on settings and field state.
     *
     * @private
     * @param {boolean} [isFlatten=false] - When `true`, flattens the field appearances.
     * @returns {void} nothing.
     */
    PdfButtonField.prototype._doPostProcess = function (isFlatten) {
        if (isFlatten === void 0) { isFlatten = false; }
        var hasCustomAppearance = this._hasCustomWidgetAppearance();
        if (!isFlatten && !this._setAppearance && !this._form._setAppearance && !hasCustomAppearance) {
            return;
        }
        var count = this._kidsCount;
        if (this._isLoaded) {
            if (count > 0) {
                for (var i = 0; i < count; i++) {
                    var item = this.itemAt(i);
                    if (item && (isFlatten || this._form._setAppearance || this._setAppearance || this._hasCustomAppearance(item))) {
                        this._postProcess(isFlatten, item);
                    }
                }
            }
            else if ((isFlatten || this._form._setAppearance || this._setAppearance) && !this._checkFieldFlag(this._dictionary)) {
                this._postProcess(isFlatten);
            }
        }
        else {
            for (var i = 0; i < count; i++) {
                var item = this.itemAt(i);
                if (item && !this._checkFieldFlag(item._dictionary)) {
                    if (this._hasCustomAppearance(item)) {
                        this._postProcess(isFlatten, item);
                    }
                    else if (isFlatten || this._form._setAppearance || this._setAppearance) {
                        var template = this._createAppearance(item);
                        if (isFlatten) {
                            var bounds = { x: item.bounds.x, y: item.bounds.y, width: template._size.width,
                                height: template._size.height };
                            this._drawTemplate(template, item._getPage(), bounds);
                        }
                        else {
                            this._addAppearance(item._dictionary, template, 'N');
                            var pressed = this._createAppearance(item, true);
                            if (pressed) {
                                this._addAppearance(item._dictionary, pressed, 'D');
                            }
                        }
                        item._dictionary._updated = !isFlatten;
                    }
                }
            }
        }
        if (isFlatten) {
            this._dictionary._updated = false;
        }
    };
    /**
     * Gets the button field item at the specified index.
     *
     * @param {number} index The zero-based index of the item.
     * @returns {PdfButtonFieldItem} The button field item at the specified index.
     *
     * @example
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data, password);
     * // Access the button field
     * let field: PdfButtonField = document.form.fieldAt(0) as PdfButtonField;
     * // Access the first button field item
     * let item: PdfButtonFieldItem = field.itemAt(0);
     * // Get the appearance of the button field item
     * let appearance: PdfAppearance = item.appearance;
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     */
    PdfButtonField.prototype.itemAt = function (index) {
        var item;
        if (index >= 0 && index < this._kidsCount) {
            if (this._parsedItems.has(index)) {
                var parsedItem = this._parsedItems.get(index);
                if (parsedItem instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonFieldItem */ .ML) {
                    item = parsedItem;
                }
                else if (parsedItem && parsedItem._dictionary) {
                    item = _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonFieldItem */ .ML._load(parsedItem._dictionary, this._crossReference);
                    item._ref = parsedItem._ref;
                    item._page = parsedItem._page;
                    item._index = index;
                    this._parsedItems.set(index, item);
                }
            }
            else {
                var dictionary = void 0;
                var reference = this._kids[index];
                if (reference && reference instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                    dictionary = this._crossReference._fetch(reference);
                }
                if (dictionary) {
                    item = _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonFieldItem */ .ML._load(dictionary, this._crossReference);
                    item._ref = reference;
                    item._index = index;
                    this._parsedItems.set(index, item);
                }
            }
        }
        return item;
    };
    /**
     * Resolves the widget annotation for the button field by index.
     *
     * @private
     * @param {number} [index=0] - The index of the widget to retrieve (default: 0 for non-grouped fields).
     * @returns {PdfWidgetAnnotation} The widget annotation at the specified index.
     */
    PdfButtonField.prototype._getWidget = function (index) {
        if (index === void 0) { index = this._defaultIndex; }
        return this.itemAt(index);
    };
    /**
     * Determines whether the widget has a custom normal appearance.
     *
     * @private
     * @param {PdfWidgetAnnotation} widget Widget annotation.
     * @returns {boolean} True when the normal appearance template exists.
     */
    PdfButtonField.prototype._hasCustomAppearance = function (widget) {
        return Boolean(widget && widget._hasAppearance && widget.appearance._hasNormalTemplate);
    };
    /**
     * Determines whether any widget of the button field has
     * a custom normal appearance.
     *
     * @private
     * @returns {boolean} True when any widget has a custom normal appearance.
     */
    PdfButtonField.prototype._hasCustomWidgetAppearance = function () {
        var count = this._kidsCount;
        for (var i = 0; i < count; i++) {
            var item = this.itemAt(i);
            if (item && this._hasCustomAppearance(item)) {
                return true;
            }
        }
        return false;
    };
    /**
     * Processes one widget to load reuse or rebuild its appearance and optionally flatten.
     *
     * @private
     * @param {boolean} isFlatten - Whether to flatten onto the page.
     * @param {PdfWidgetAnnotation} [widget] - Optional widget to process; defaults to the field.
     * @returns {void} nothing.
     */
    PdfButtonField.prototype._postProcess = function (isFlatten, widget) {
        var template;
        var bounds;
        var source = widget ? widget : this;
        var hasCustomNormal = source instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonFieldItem */ .ML && this._hasCustomAppearance(source);
        if (hasCustomNormal && source instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonFieldItem */ .ML) {
            template = source.appearance.normal;
        }
        else if ((widget !== null && typeof widget !== 'undefined' && widget._setAppearance && widget._enableGrouping) || this._form._setAppearance || this._setAppearance || (isFlatten && !source._dictionary.has('AP'))) {
            template = this._createAppearance(source);
        }
        else if (source._dictionary.has('AP')) {
            var appearanceStream = void 0;
            var appearanceDictionary = source._dictionary.get('AP');
            if (appearanceDictionary && appearanceDictionary.has('N')) {
                appearanceStream = appearanceDictionary.get('N');
                var appearanceReference = appearanceDictionary.getRaw('N');
                if (appearanceReference) {
                    appearanceStream.reference = appearanceReference;
                }
                if (appearanceStream && appearanceStream instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP && source._dictionary.has('AS')) {
                    var appearanceState = source._dictionary.get('AS');
                    if (appearanceState && appearanceState instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG && appearanceStream.has(appearanceState.name)) {
                        var stateReference = appearanceStream.getRaw(appearanceState.name);
                        var stateStream = appearanceStream.get(appearanceState.name);
                        if (stateReference && stateStream && stateStream instanceof _base_stream__WEBPACK_IMPORTED_MODULE_4__/* ._PdfBaseStream */ .dS) {
                            appearanceStream = stateStream;
                            appearanceStream.reference = stateReference;
                        }
                    }
                }
                if (appearanceStream) {
                    template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T(appearanceStream, this._crossReference);
                }
            }
        }
        if (!template) {
            return;
        }
        if (isFlatten) {
            var page = source instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfWidgetAnnotation */ .Qf ? source._getPage() : source.page;
            if (page) {
                bounds = { x: source.bounds.x, y: source.bounds.y, width: template._size.width, height: template._size.height };
                if (hasCustomNormal && this._isLoaded === false) {
                    this._drawTemplate(template, page, bounds);
                }
                else {
                    var graphics = page.graphics;
                    graphics.save();
                    if (page.rotation === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90) {
                        graphics.translateTransform({ x: graphics._size.width, y: graphics._size.height });
                        graphics.rotateTransform(90);
                    }
                    else if (page.rotation === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle180) {
                        graphics.translateTransform({ x: graphics._size.width, y: graphics._size.height });
                        graphics.rotateTransform(-180);
                    }
                    else if (page.rotation === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle270) {
                        graphics.translateTransform({ x: graphics._size.width, y: graphics._size.height });
                        graphics.rotateTransform(270);
                    }
                    graphics.drawTemplate(template, bounds);
                    graphics.restore();
                }
            }
            source._dictionary._updated = false;
        }
        else if (hasCustomNormal && source instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfButtonFieldItem */ .ML) {
            this._setNormalAppearance(source, template);
            if (!this._isLoaded) {
                var pressed = this._createAppearance(source, true);
                if (pressed) {
                    this._addAppearance(source._dictionary, pressed, 'D');
                }
            }
            source._dictionary._updated = true;
        }
        else {
            this._addAppearance(source._dictionary, template, 'N');
        }
    };
    /**
     * Constructs the button appearance template including background border caption and shadows.
     *
     * @private
     * @param {PdfWidgetAnnotation | PdfButtonField} widget - Source widget or field.
     * @param {boolean} [isPressed=false] - Whether to render the pressed state.
     * @returns {PdfTemplate} The generated appearance template.
     */
    PdfButtonField.prototype._createAppearance = function (widget, isPressed) {
        if (isPressed === void 0) { isPressed = false; }
        var bounds = widget.bounds;
        var template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T([0, 0, bounds.width, bounds.height], this._crossReference);
        var parameter = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* ._PaintParameter */ .Bw();
        parameter.bounds = { x: 0, y: 0, width: bounds.width, height: bounds.height };
        var text;
        var font;
        var stringFormat;
        var enableGrouping = false;
        var isSizeZero = false;
        var backcolor = widget.backColor;
        if (backcolor && !backcolor.isTransparent) {
            parameter.backBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(backcolor);
        }
        parameter.foreBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(widget.color);
        var border = widget.border;
        if (widget.borderColor) {
            parameter.borderPen = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(widget.borderColor, border.width);
            (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._updateDashedBorderStyle */ .xuM)(border, parameter);
        }
        parameter.borderWidth = border.width;
        parameter.borderStyle = border.style;
        if (backcolor) {
            var shadowColor = [backcolor.r - 64, backcolor.g - 64, backcolor.b - 64];
            var color = [shadowColor[0] >= 0 ? shadowColor[0] : 0,
                shadowColor[1] >= 0 ? shadowColor[1] : 0,
                shadowColor[2] >= 0 ? shadowColor[2] : 0];
            parameter.shadowBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc({ r: color[0], g: color[1], b: color[2] });
        }
        parameter.rotationAngle = widget.rotate;
        if (widget !== null && typeof widget !== 'undefined' && widget instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfWidgetAnnotation */ .Qf && widget._enableGrouping) {
            enableGrouping = true;
        }
        if (enableGrouping) {
            if (widget._mkDictionary && widget._mkDictionary && widget._mkDictionary.has('CA')) {
                text = widget._mkDictionary.get('CA');
            }
            else {
                text = '';
            }
            if (typeof widget.font !== 'undefined' && widget.font.size !== null && widget.font.size !== 0) {
                font = widget.font;
            }
            stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(widget.textAlignment, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
        }
        else if (typeof this._font === 'undefined' || this._font === null) {
            this._font = this._defaultFont;
        }
        if (this._isLoaded && widget instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfWidgetAnnotation */ .Qf &&
            widget !== null && typeof widget !== 'undefined' && widget._defaultAppearance) {
            var fontName = widget._defaultAppearance.fontName;
            if (fontName === null || typeof fontName === 'undefined') {
                fontName = 'Helvetica';
            }
            var fontSize = widget._defaultAppearance.fontSize;
            if (fontSize === null || typeof fontSize === 'undefined') {
                fontSize = this._defaultFont.size;
            }
            else if (fontSize === 0) {
                isSizeZero = true;
            }
            var previousFont = void 0;
            var currentFont = void 0;
            var font_1;
            this._stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p();
            this._stringFormat.lineAlignment = _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle;
            this._stringFormat.alignment = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.center;
            if (fontSize !== null && typeof fontSize !== 'undefined' && fontName) {
                font_1 = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._mapFont */ .BMy)(fontName, fontSize, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular, widget);
            }
            if (font_1 !== null && typeof font_1 !== 'undefined') {
                currentFont = font_1;
            }
            else {
                currentFont = this._defaultFont;
            }
            var textWidth = currentFont.measureString(this.text, this._stringFormat);
            if (isSizeZero && currentFont && currentFont instanceof _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p) {
                if (this._isLoaded && !widget._dictionary.has('AP')) {
                    var width = widget.bounds.width - 8 * border.width;
                    var height = widget.bounds.height - 8 * border.width;
                    while (textWidth.width < width || textWidth.height < height) {
                        previousFont = currentFont;
                        currentFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(currentFont.fontFamily, currentFont._size + 1);
                        textWidth = currentFont.measureString(this.text, this._stringFormat);
                        if (textWidth.width > width || textWidth.height > height) {
                            currentFont = previousFont;
                            break;
                        }
                    }
                    this._font = currentFont;
                }
            }
        }
        if (enableGrouping) {
            if (isPressed) {
                this._drawPressedButton(template.graphics, parameter, text, font, stringFormat);
            }
            else {
                this._drawButton(template.graphics, parameter, text, font, stringFormat);
            }
        }
        else {
            if (isPressed) {
                this._drawPressedButton(template.graphics, parameter, this.text, this._font, this._stringFormat);
            }
            else {
                this._drawButton(template.graphics, parameter, this.text, this._font, this._stringFormat);
            }
        }
        return template;
    };
    /**
     * Draws the normal button state with background border and caption respecting rotation.
     *
     * @private
     * @param {PdfGraphics} g - Graphics context.
     * @param {_PaintParameter} parameter - Paint parameters.
     * @param {string} text - Caption text.
     * @param {PdfFont} font - Caption font.
     * @param {PdfStringFormat} format - Caption format.
     * @returns {void} nothing.
     */
    PdfButtonField.prototype._drawButton = function (g, parameter, text, font, format) {
        this._drawRectangularControl(g, parameter);
        var rectangle = parameter.bounds;
        if ((g._page &&
            typeof g._page.rotation !== 'undefined' &&
            g._page.rotation !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) ||
            parameter.rotationAngle > 0) {
            var state = g.save();
            if (typeof parameter.pageRotationAngle !== 'undefined' && parameter.pageRotationAngle !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) {
                if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90) {
                    g.translateTransform({ x: g._size.height, y: 0 });
                    g.rotateTransform(90);
                    var y = g._size.height - (rectangle.x + rectangle.width);
                    var x = rectangle.y;
                    rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                }
                else if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle180) {
                    g.translateTransform({ x: g._size.width, y: g._size.height });
                    g.rotateTransform(-180);
                    var x = g._size.width - (rectangle.x + rectangle.width);
                    var y = g._size.height - (rectangle.y + rectangle.height);
                    rectangle = { x: x, y: y, width: rectangle.width, height: rectangle.height };
                }
                else if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle270) {
                    g.translateTransform({ x: 0, y: g._size.width });
                    g.rotateTransform(270);
                    var x = g._size.width - (rectangle.y + rectangle.height);
                    var y = rectangle.x;
                    rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                }
            }
            if (parameter.rotationAngle) {
                if (parameter.rotationAngle === 90) {
                    if (parameter.pageRotationAngle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle90) {
                        g.translateTransform({ x: 0, y: g._size.height });
                        g.rotateTransform(-90);
                        var x = g._size.height - (rectangle.y + rectangle.height);
                        var y = rectangle.x;
                        rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                    }
                    else {
                        if (rectangle.width > rectangle.height) {
                            g.translateTransform({ x: 0, y: g._size.height });
                            g.rotateTransform(-90);
                            var x = g._size.height - (rectangle.y + rectangle.height);
                            var y = rectangle.x;
                            rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                            format._wordWrapType = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfWordWrapType */ .E7.none;
                        }
                        else {
                            var z = rectangle.x;
                            rectangle.x = -(rectangle.y + rectangle.height);
                            rectangle.y = z;
                            var height = rectangle.height;
                            rectangle.height = rectangle.width > font._getHeight() ? rectangle.width : font._getHeight();
                            rectangle.width = height;
                            g.rotateTransform(-90);
                        }
                    }
                }
                else if (parameter.rotationAngle === 270) {
                    g.translateTransform({ x: g._size.width, y: 0 });
                    g.rotateTransform(-270);
                    var x = rectangle.y;
                    var y = g._size.width - (rectangle.x + rectangle.width);
                    rectangle = { x: x, y: y, width: rectangle.height, height: rectangle.width };
                    format._wordWrapType = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfWordWrapType */ .E7.none;
                }
                else if (parameter.rotationAngle === 180) {
                    g.translateTransform({ x: g._size.width, y: g._size.height });
                    g.rotateTransform(-180);
                    var x = g._size.width - (rectangle.x + rectangle.width);
                    var y = g._size.height - (rectangle.y + rectangle.height);
                    rectangle = { x: x, y: y, width: rectangle.width, height: rectangle.height };
                }
            }
            g.drawString(text, font, rectangle, null, parameter.foreBrush, format);
            g.restore(state);
        }
        else {
            g.drawString(text, font, rectangle, null, parameter.foreBrush, format);
        }
    };
    /**
     * Draws the pressed button state with adjusted fill border shadows and caption position.
     *
     * @private
     * @param {PdfGraphics} g - Graphics context.
     * @param {_PaintParameter} parameter - Paint parameters.
     * @param {string} text - Caption text.
     * @param {PdfFont} font - Caption font.
     * @param {PdfStringFormat} format - Caption format.
     * @returns {void} nothing.
     */
    PdfButtonField.prototype._drawPressedButton = function (g, parameter, text, font, format) {
        switch (parameter.borderStyle) {
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset:
                g.drawRectangle(parameter.bounds, parameter.shadowBrush);
                break;
            default:
                g.drawRectangle(parameter.bounds, parameter.backBrush);
                break;
        }
        this._drawBorder(g, parameter.bounds, parameter.borderPen, parameter.borderStyle, parameter.borderWidth);
        var rectangle = { x: parameter.borderWidth,
            y: parameter.borderWidth,
            width: parameter.bounds.width - parameter.borderWidth,
            height: parameter.bounds.height - parameter.borderWidth };
        g.drawString(text, font, rectangle, null, parameter.foreBrush, format);
        switch (parameter.borderStyle) {
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset:
                this._drawLeftTopShadow(g, parameter.bounds, parameter.borderWidth, this._grayBrush);
                this._drawRightBottomShadow(g, parameter.bounds, parameter.borderWidth, this._silverBrush);
                break;
            case _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled:
                this._drawLeftTopShadow(g, parameter.bounds, parameter.borderWidth, parameter.shadowBrush);
                this._drawRightBottomShadow(g, parameter.bounds, parameter.borderWidth, this._whiteBrush);
                break;
            default:
                this._drawLeftTopShadow(g, parameter.bounds, parameter.borderWidth, parameter.shadowBrush);
                break;
        }
    };
    return PdfButtonField;
}(PdfField));

/**
 * `PdfCheckBoxField` class represents the check box field objects.
 * ```typescript
 * // Load an existing PDF document
 * let document: PdfDocument = new PdfDocument(data);
 * // Gets the first page of the document
 * let page: PdfPage = document.getPage(0);
 * // Access the PDF form
 * let form: PdfForm = document.form;
 * // Create a new check box field
 * let field: PdfCheckBoxField = new PdfCheckBoxField('CheckBox1', {x: 100, y: 40, width: 20, height: 20}, page);
 * // Sets the checked flag as true.
 * field.checked = true;
 * // Sets the tool tip value
 * field.toolTip = 'Checked';
 * // Add the field into PDF form
 * form.add(field);
 * // Save the document
 * document.save('output.pdf');
 * // Destroy the document
 * document.destroy();
 * ```
 */
var PdfCheckBoxField = /** @class */ (function (_super) {
    __extends(PdfCheckBoxField, _super);
    function PdfCheckBoxField(name, bounds, page, properties) {
        var _this = _super.call(this) || this;
        if (page && name && bounds) {
            _this._initialize(page, name, bounds);
        }
        if (properties) {
            if ('toolTip' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.toolTip)) {
                _this.toolTip = properties.toolTip;
            }
            if ('color' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.color)) {
                _this.color = properties.color;
            }
            if ('border' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.border)) {
                _this.border = properties.border;
            }
            if ('backColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.backColor)) {
                _this.backColor = properties.backColor;
            }
            if ('borderColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.borderColor)) {
                _this.borderColor = properties.borderColor;
            }
            if ('checked' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.checked)) {
                _this.checked = properties.checked;
            }
        }
        return _this;
    }
    /**
     * Parse an existing check box field.
     *
     * @private
     * @param {PdfForm} form Form object.
     * @param {_PdfDictionary} dictionary Field dictionary.
     * @param {_PdfCrossReference} crossReference Cross reference object.
     * @param {_PdfReference} reference Field reference.
     * @returns {PdfCheckBoxField} Check box field.
     */
    PdfCheckBoxField._load = function (form, dictionary, crossReference, reference) {
        var field = new PdfCheckBoxField();
        field._isLoaded = true;
        field._form = form;
        field._dictionary = dictionary;
        field._crossReference = crossReference;
        field._ref = reference;
        field._defaultIndex = 0;
        field._parsedItems = new Map();
        if (field._dictionary.has('Kids')) {
            field._kids = field._dictionary.get('Kids');
        }
        else {
            var item = _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfStateItem */ .RM._load(dictionary, crossReference, field);
            item._isLoaded = true;
            item._ref = reference;
            field._parsedItems.set(0, item);
        }
        return field;
    };
    /**
     * Gets the item at the specified index.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data);
     * // Gets the first page of the document
     * let page: PdfPage = document.getPage(0);
     * // Access the PDF form
     * let form: PdfForm = document.form;
     * // Access the check box field
     * let field: PdfCheckBoxField = form.fieldAt(0) as PdfCheckBoxField;
     * // Gets the first list item.
     * let item: PdfStateItem = field.itemAt(0);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {number} index Index of the field item.
     * @returns {PdfStateItem} Field item at the index.
     */
    PdfCheckBoxField.prototype.itemAt = function (index) {
        if (index < 0 || (index !== 0 && index >= this._kidsCount)) {
            throw Error('Index out of range.');
        }
        var item;
        if (this._parsedItems.has(index)) {
            item = this._parsedItems.get(index);
        }
        else {
            var dictionary = void 0;
            if (index >= 0 && this._kids && this._kids.length > 0 && index < this._kids.length) {
                var ref = this._kids[index];
                if (ref && ref instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                    dictionary = this._crossReference._fetch(ref);
                }
                if (dictionary) {
                    item = _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfStateItem */ .RM._load(dictionary, this._crossReference, this);
                    item._isLoaded = true;
                    item._ref = ref;
                    this._parsedItems.set(index, item);
                }
            }
        }
        return item;
    };
    Object.defineProperty(PdfCheckBoxField.prototype, "font", {
        /**
         * Gets the font of the field.
         *
         * @returns {PdfFont} font.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfCheckBoxField = document.form.fieldAt(0) as PdfCheckBoxField;
         * // Gets the font of the field.
         * let font: PdfFont = field.font;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._font) {
                return this._font;
            }
            else {
                var widget = this.itemAt(this._defaultIndex);
                this._font = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._obtainFontDetails */ .W0O)(this._form, widget, this);
            }
            return this._font;
        },
        /**
         * Sets the font of the field.
         *
         * @param {PdfFont} value font.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfCheckBoxField = document.form.fieldAt(0) as PdfCheckBoxField;
         * // Sets the font of the field
         * field.font = document.embedFont(PdfFontFamily.helvetica, 12, PdfFontStyle.bold);
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value && value instanceof _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFont */ .u6) {
                this._font = value;
                this._initializeFont(value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfCheckBoxField.prototype, "checked", {
        /**
         * Gets the flag indicating whether the field is checked or not.
         *
         * @returns {boolean} Checked.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the check box field
         * let field: PdfCheckBoxField = form.fieldAt(0) as PdfCheckBoxField;
         * // Gets the flag indicating whether the field is checked or not.
         * let checked: Boolean = field.checked;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return (this._kidsCount > 0) ? this.itemAt(this._defaultIndex).checked : (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._checkField */ .Gf9)(this._dictionary);
        },
        /**
         * Sets the flag indicating whether the field is checked or not.
         *
         * @param {boolean} value Checked.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the check box field
         * let field: PdfCheckBoxField = form.fieldAt(0) as PdfCheckBoxField;
         * // Sets the flag indicating whether the field is checked or not.
         * field.checked = true;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this.checked !== value) {
                if (this._crossReference && this._crossReference._document &&
                    this._crossReference._document._isFormImport && this._kidsCount > 0) {
                    var kidItem = this.itemAt(this._defaultIndex);
                    if (kidItem.checked !== value) {
                        kidItem.checked = value;
                        return;
                    }
                }
                if (this._kidsCount > 0) {
                    for (var i = 0; i < this._kidsCount; i++) {
                        var kidItem = this.itemAt(i);
                        if (kidItem.checked !== value) {
                            kidItem.checked = value;
                        }
                    }
                }
                if (value) {
                    if (this._isLoaded) {
                        var entry = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getItemValue */ .woD)((this._kidsCount > 0) ?
                            this.itemAt(this._defaultIndex)._dictionary : this._dictionary);
                        this._dictionary.update('V', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(entry));
                        this._dictionary.update('AS', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(entry));
                    }
                    else {
                        this._dictionary.update('V', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(this.exportValue));
                        this._dictionary.update('AS', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(this.exportValue));
                    }
                }
                else {
                    if (this._dictionary.has('V')) {
                        delete this._dictionary._map.V;
                    }
                    if (this._dictionary.has('AS')) {
                        delete this._dictionary._map.AS;
                    }
                }
                this._dictionary._updated = true;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfCheckBoxField.prototype, "exportValue", {
        /**
         * Gets the export value of the check box field.
         *
         * @returns {boolean} Checked.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the check box field
         * let field: PdfCheckBoxField = form.fieldAt(0) as PdfCheckBoxField;
         * // Gets the export value of the checkbox field.
         * let value: string = field.exportValue;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._isLoaded && typeof this._exportValue === 'string' && this._exportValue !== 'Yes') {
                return this._exportValue;
            }
            return this._isLoaded ? (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getItemValue */ .woD)(this._dictionary) : this._exportValue;
        },
        /**
         * Sets the export value of the check box field.
         *
         * @param {boolean} value Checked.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the check box field
         * let field: PdfCheckBoxField = form.fieldAt(0) as PdfCheckBoxField;
         * // Sets the export value.
         * field.exportValue = 'Value';
         * // Set the chexk box field as checked
         * field.checked = true;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this.itemAt(this._defaultIndex)) {
                this.itemAt(this._defaultIndex).exportValue = value;
            }
            if (!(this._dictionary.has('V')) && value !== '') {
                this._exportValue = value;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfCheckBoxField.prototype, "textAlignment", {
        /**
         * Gets the text alignment in a check box field.
         *
         * @returns {PdfTextAlignment} Text alignment.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access check box field
         * let field: PdfCheckBoxField = document.form.fieldAt(0) as PdfCheckBoxField;
         * // Gets the text alignment from check box field
         * let alignment: PdfTextAlignment = field.textAlignment;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._getTextAlignment();
        },
        /**
         * Sets the text alignment in a check box field.
         *
         * @param {PdfTextAlignment} value Text alignment.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access check box field
         * let field: PdfCheckBoxField = document.form.fieldAt(0) as PdfCheckBoxField;
         * // Sets the text alignment of form field as center
         * field.textAlignment = PdfTextAlignment.center;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this._textAlignment !== value) {
                this._setTextAlignment(value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfCheckBoxField.prototype, "backColor", {
        /**
         * Gets the background color of the field.
         *
         * @returns {PdfColor} R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the background color of the field.
         * let backColor: PdfColor = field.backColor;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._parseBackColor(true);
        },
        /**
         * Sets the background color of the field.
         *
         * @param {PdfColor} value Array with R, G, B, A color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the check box field at index 0
         * let checkBox1: PdfField = document.form.fieldAt(0);
         * // Sets the background color of the field.
         * checkBox1.backColor = {r: 255, g: 0, b: 0};
         * // Access the check box field at index 1
         * let checkBox2: PdfField = document.form.fieldAt(1);
         * // Sets the background color of the field to transparent.
         * checkBox2.backColor = {r: 0, g: 0, b: 0, isTransparent: true};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._updateBackColor(value, true);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfCheckBoxField.prototype, "borderColor", {
        /**
         * Gets the border color of the field.
         *
         * @returns {PdfColor} R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the border color of the field.
         * let borderColor: PdfColor = field.borderColor;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._parseBorderColor(true);
        },
        /**
         * Sets the border color of the field.
         *
         * @param {PdfColor} value Array with R, G, B, A color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the border color of the field.
         * field.borderColor = {r: 255, g: 0, b: 0};
         * // Sets the background color of the field to transparent.
         * field.backColor = {r: 0, g: 0, b: 0, isTransparent: true};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._updateBorderColor(value, true);
            if (this._isLoaded) {
                this._setAppearance = true;
            }
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Initializes the checkbox field with core dictionary entries and widget creation.
     *
     * @private
     * @param {PdfPage} page - The page where the field is placed.
     * @param {string} name - The field name.
     * @param {Rectangle} bounds - The field bounds.
     * @returns {void} nothing.
     */
    PdfCheckBoxField.prototype._initialize = function (page, name, bounds) {
        this._crossReference = page._crossReference;
        this._page = page;
        this._name = name;
        this._defaultIndex = 0;
        this._dictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
        this._ref = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(this._ref, this._dictionary);
        this._dictionary.objId = this._ref.toString();
        this._dictionary.update('FT', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get('Btn'));
        this._dictionary.update('T', name);
        this._createItem(bounds);
    };
    /**
     * Creates the checkbox widget, sets default appearance, and registers the kid.
     *
     * @private
     * @param {Rectangle} bounds - The widget bounds.
     * @returns {void} nothing.
     */
    PdfCheckBoxField.prototype._createItem = function (bounds) {
        var widget = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfStateItem */ .RM();
        widget._create(this._page, bounds, this);
        widget.textAlignment = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.center;
        this._stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(widget.textAlignment, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
        widget._dictionary.update('MK', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference));
        widget._mkDictionary.update('BC', [0, 0, 0]);
        widget._mkDictionary.update('BG', [1, 1, 1]);
        widget.style = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCheckBoxStyle */ .P1.check;
        widget._dictionary.update('DA', '/TiRo 0 Tf 0 0 0 rg');
        this._addToKid(widget);
    };
    /**
     * Builds appearances or flattens each widget based on state and settings.
     *
     * @private
     * @param {boolean} [isFlatten=false] - When `true`, flattens the widget appearance onto the page.
     * @returns {void} nothing.
     */
    PdfCheckBoxField.prototype._doPostProcess = function (isFlatten) {
        if (isFlatten === void 0) { isFlatten = false; }
        var count = this._kidsCount;
        if (!this._isLoaded) {
            for (var i = 0; i < count; i++) {
                var item = this.itemAt(i);
                if (item) {
                    var state = item.checked ? _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked;
                    item._postProcess(item.checked ? item.exportValue : 'Off');
                    if (isFlatten) {
                        var template = this._createAppearance(item, state);
                        this._drawTemplate(template, item._getPage(), item.bounds);
                    }
                    else {
                        var exportValue = void 0;
                        if (item.exportValue === '') {
                            exportValue = 'Yes';
                        }
                        else {
                            exportValue = item.exportValue;
                        }
                        this._drawAppearance(item, exportValue);
                    }
                    item._dictionary._updated = !isFlatten;
                }
            }
        }
        else if (isFlatten || this._setAppearance || this._dictionary._updated || this._isImport) {
            if (count > 0) {
                for (var i = 0; i < count; i++) {
                    var item = this.itemAt(i);
                    if (item) {
                        if (!this._checkFieldFlag(item._dictionary)) {
                            if (isFlatten) {
                                var template = void 0;
                                var state = item.checked ?
                                    _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked :
                                    _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked;
                                if (this._setAppearance || this._form._setAppearance || !item._dictionary.has('AP')) {
                                    template = this._createAppearance(item, state);
                                }
                                else {
                                    template = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getStateTemplate */ .rbq)(state, item);
                                }
                                this._drawTemplate(template, item._getPage(), item.bounds);
                            }
                            else if (this._setAppearance || this._form._setAppearance || !item._isLoaded) {
                                item._postProcess(item.checked ? item.exportValue : 'Off');
                                this._drawAppearance(item, item.exportValue);
                            }
                        }
                        item._dictionary._updated = !isFlatten;
                    }
                }
            }
            else {
                var style = this.checked ?
                    _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked :
                    _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked;
                this._drawTemplate((0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getStateTemplate */ .rbq)(style, this), this.page, this.bounds);
            }
        }
        this._dictionary._updated = !isFlatten;
    };
    /**
     * Constructs the checkbox appearance template including background, border, and mark.
     *
     * @private
     * @param {PdfStateItem} widget - The widget to build the appearance for.
     * @param {_PdfCheckFieldState} state - The check state to render.
     * @returns {PdfTemplate} The generated appearance template.
     */
    PdfCheckBoxField.prototype._createAppearance = function (widget, state) {
        var bounds = widget.bounds;
        var parameter = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* ._PaintParameter */ .Bw();
        parameter.bounds = { x: 0, y: 0, width: bounds.width, height: bounds.height };
        var backcolor = widget.backColor;
        if (backcolor && !backcolor.isTransparent) {
            parameter.backBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(backcolor);
        }
        parameter.foreBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(widget.color);
        var border = widget.border;
        if (widget.borderColor) {
            parameter.borderPen = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(widget.borderColor, border.width);
        }
        parameter.borderWidth = border.width;
        parameter.borderStyle = border.style;
        if (backcolor) {
            var shadowColor = [backcolor.r - 64, backcolor.g - 64, backcolor.b - 64];
            var color = { r: shadowColor[0] >= 0 ? shadowColor[0] : 0,
                g: shadowColor[1] >= 0 ? shadowColor[1] : 0,
                b: shadowColor[2] >= 0 ? shadowColor[2] : 0 };
            parameter.shadowBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(color);
        }
        parameter.rotationAngle = widget.rotate;
        var template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T(parameter.bounds, this._crossReference);
        var graphics = template.graphics;
        if (widget._styleText) {
            this._drawCheckBox(graphics, parameter, widget._styleText, state);
        }
        else {
            this._drawCheckBox(graphics, parameter, (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._styleToString */ .Bdx)(widget._style), state);
        }
        return template;
    };
    /**
     * Writes the normal  and pressed  appearance streams for a widget's state values.
     *
     * @private
     * @param {PdfStateItem} item - The widget state item whose appearance will be created/updated.
     * @param {string} [itemValue] - Optional on-state name to use (defaults to "Yes" when not provided).
     * @returns {void} nothing.
     */
    PdfCheckBoxField.prototype._drawAppearance = function (item, itemValue) {
        var appearance = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP();
        if (item._dictionary.has('AP')) {
            appearance = item._dictionary.get('AP');
            if (appearance) {
                if (appearance.has('N')) {
                    (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._removeReferences */ .ygd)(appearance.get('N'), this._crossReference, 'Yes', 'Off');
                }
                if (appearance.has('D')) {
                    (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._removeReferences */ .ygd)(appearance.get('D'), this._crossReference, 'Yes', 'Off');
                }
            }
            (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._removeDuplicateReference */ .i0$)(appearance, this._crossReference, 'N');
            (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._removeDuplicateReference */ .i0$)(appearance, this._crossReference, 'D');
        }
        else {
            var reference = this._crossReference._getNextReference();
            appearance = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
            this._crossReference._cacheMap.set(reference, appearance);
            item._dictionary.update('AP', reference);
        }
        var normalChecked = this._createAppearance(item, _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked);
        var normalCheckedReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(normalCheckedReference, normalChecked._content);
        var normalUnchecked = this._createAppearance(item, _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked);
        var normalUncheckedReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(normalUncheckedReference, normalUnchecked._content);
        var normalDictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
        if (itemValue !== null && typeof itemValue !== 'undefined') {
            normalDictionary.update(itemValue, normalCheckedReference);
        }
        else {
            normalDictionary.update('Yes', normalCheckedReference);
        }
        normalDictionary.update('Off', normalUncheckedReference);
        var normalReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(normalReference, normalDictionary);
        appearance.update('N', normalReference);
        var pressChecked = this._createAppearance(item, _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedChecked);
        var pressCheckedReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(pressCheckedReference, pressChecked._content);
        var pressUnchecked = this._createAppearance(item, _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedUnchecked);
        var pressUncheckedReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(pressUncheckedReference, pressUnchecked._content);
        var pressedDictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
        if (itemValue !== null && typeof itemValue !== 'undefined') {
            pressedDictionary.update(itemValue, pressCheckedReference);
        }
        else {
            pressedDictionary.update('Yes', pressCheckedReference);
        }
        pressedDictionary.update('Off', pressUncheckedReference);
        var pressedReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(pressedReference, pressedDictionary);
        appearance.update('D', pressedReference);
        item._dictionary._updated = true;
    };
    return PdfCheckBoxField;
}(PdfField));

/**
 * `PdfRadioButtonListField` class represents the radio button field objects.
 * ```typescript
 * // Load an existing PDF document
 * let document: PdfDocument = new PdfDocument(data);
 * // Gets the first page of the document
 * let page: PdfPage = document.getPage(0);
 * // Access the PDF form
 * let form: PdfForm = document.form;
 * // Create a new radio button list field
 * let field: PdfRadioButtonListField = new PdfRadioButtonListField(page, 'Age');
 * // Create and add first item
 * let first: PdfRadioButtonListItem = field.add('1-9', {x: 100, y: 140, width: 20, height: 20});
 * // Create and add second item
 * let second: PdfRadioButtonListItem = new PdfRadioButtonListItem('10-49', {x: 100, y: 170, width: 20, height: 20}, page);
 * field.add(second);
 * // Sets selected index of the radio button list field
 * field.selectedIndex = 0;
 * // Add the field into PDF form
 * form.add(field);
 * // Save the document
 * document.save('output.pdf');
 * // Destroy the document
 * document.destroy();
 * ```
 */
var PdfRadioButtonListField = /** @class */ (function (_super) {
    __extends(PdfRadioButtonListField, _super);
    function PdfRadioButtonListField(page, name, properties) {
        var _this = _super.call(this) || this;
        /**
         * Selected radio item index, or -1 if none.
         *
         * @private
         */
        _this._selectedIndex = -1;
        /**
         * Allows selecting all items in unison.
         *
         * @private
         */
        _this._allowUnisonSelection = false;
        /**
         * Indicates whether duplicate widgets exist for this field.
         *
         * @private
         */
        _this._hasDuplicates = false;
        if (page && name) {
            _this._initialize(page, name);
        }
        if (properties) {
            if ('items' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.items)) {
                properties.items.forEach(function (item) {
                    _this.add(new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfRadioButtonListItem */ .lh(item.name, item.bounds, _this));
                });
            }
            if ('toolTip' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.toolTip)) {
                _this.toolTip = properties.toolTip;
            }
            if ('color' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.color)) {
                _this.color = properties.color;
            }
            if ('border' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.border)) {
                _this.border = properties.border;
            }
            if ('backColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.backColor)) {
                _this.backColor = properties.backColor;
            }
            if ('borderColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.borderColor)) {
                _this.borderColor = properties.borderColor;
            }
            if ('allowUnisonSelection' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.allowUnisonSelection)) {
                _this.allowUnisonSelection = properties.allowUnisonSelection;
            }
            if ('selectedIndex' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.selectedIndex)) {
                _this.selectedIndex = properties.selectedIndex;
            }
        }
        return _this;
    }
    /**
     * Parse an existing radio button list field.
     *
     * @private
     * @param {PdfForm} form Form object.
     * @param {_PdfDictionary} dictionary Field dictionary.
     * @param {_PdfCrossReference} crossReference Cross reference object.
     * @param {_PdfReference} reference Field reference.
     * @returns {PdfRadioButtonListField} Radio button list field.
     */
    PdfRadioButtonListField._load = function (form, dictionary, crossReference, reference) {
        var field = new PdfRadioButtonListField();
        field._isLoaded = true;
        field._form = form;
        field._dictionary = dictionary;
        field._crossReference = crossReference;
        field._ref = reference;
        if (field._dictionary.has('Kids')) {
            field._kids = field._dictionary.get('Kids');
        }
        field._defaultIndex = 0;
        field._parsedItems = new Map();
        if (field._kidsCount > 0) {
            field._retrieveOptionValue();
        }
        return field;
    };
    Object.defineProperty(PdfRadioButtonListField.prototype, "checked", {
        /**
         * Gets the flag indicating whether the field is checked or not (Read only).
         *
         * @returns {boolean} Checked.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the radio button list field
         * let field: PdfRadioButtonListField = form.fieldAt(0) as PdfRadioButtonListField;
         * // Gets the flag indicating whether the field is checked or not.
         * let checked: boolean = field.checked;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var check = false;
            if (this._kidsCount > 0) {
                check = this.itemAt(this._defaultIndex).checked;
            }
            return check;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfRadioButtonListField.prototype, "selectedIndex", {
        /**
         * Gets the selected item index.
         *
         * @returns {number} Index.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the radio button list field
         * let field: PdfRadioButtonListField = form.fieldAt(0) as PdfRadioButtonListField;
         * // Gets the selected index.
         * let index: number = field.selectedIndex;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._isLoaded && this._selectedIndex === -1) {
                this._selectedIndex = this._obtainSelectedIndex();
            }
            return this._selectedIndex;
        },
        /**
         * Sets the selected item index.
         *
         * @param {number} value Selected index.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Create a new radio button list field
         * let field: PdfRadioButtonListField = new PdfRadioButtonListField(page, 'Age');
         * // Create and add first item
         * let first: PdfRadioButtonListItem = field.add('1-9', {x: 100, y: 140, width: 20, height: 20});
         * // Create and add second item
         * let second: PdfRadioButtonListItem = new PdfRadioButtonListItem('10-49', {x: 100, y: 170, width: 20, height: 20}, page);
         * field.add(second);
         * // Sets selected index of the radio button list field
         * field.selectedIndex = 0;
         * // Add the field into PDF form
         * form.add(field);
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this.selectedIndex !== value) {
                var selectedItem = this.itemAt(value);
                this._hasDuplicates = this._hasDuplicateItems();
                var isAllowUnison = false;
                var isUpdatedWithValue = false;
                if (!this._isLoaded) {
                    isAllowUnison = (this.allowUnisonSelection && this._isUserRequired) ? true : false;
                }
                else {
                    isAllowUnison = this.allowUnisonSelection;
                    if (this.selectedIndex >= 0) {
                        var selectedIndexItem = this.itemAt(this.selectedIndex);
                        if (selectedIndexItem && selectedIndexItem._dictionary && selectedIndexItem._dictionary.has('AS')) {
                            var selectedVal = selectedIndexItem._dictionary.get('AS').name;
                            if (selectedVal === selectedIndexItem.value) {
                                isUpdatedWithValue = true;
                            }
                        }
                    }
                }
                for (var i = 0; i < this._kidsCount; i++) {
                    var item = this.itemAt(i);
                    if ((isAllowUnison && !this._isLoaded) || (isAllowUnison && isUpdatedWithValue && this._isLoaded)) {
                        if (item.value === selectedItem.value) {
                            item._dictionary.update('AS', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(item.value));
                            this._dictionary.update('V', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(item.value));
                            this._dictionary.update('DV', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(item.value));
                        }
                        else {
                            item._dictionary.update('AS', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get('Off'));
                        }
                    }
                    else {
                        if (i === value) {
                            if (!this._hasDuplicates) {
                                item._dictionary.update('AS', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(item.value));
                                this._dictionary.update('V', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(item.value));
                                this._dictionary.update('DV', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(item.value));
                            }
                            else {
                                item._dictionary.update('AS', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(i.toString()));
                                this._dictionary.update('V', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(i.toString()));
                                this._dictionary.update('DV', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(i.toString()));
                            }
                        }
                        else {
                            item._dictionary.update('AS', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get('Off'));
                        }
                    }
                }
                this._selectedIndex = value;
            }
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Determines whether the radio button list contains any duplicate item values.
     * Scans the current items  and reports if any `value` occurs more than once.
     *
     * @private
     * @returns {boolean} Returns `true` if at least one item `value` is duplicated; otherwise, `false`.
     */
    PdfRadioButtonListField.prototype._hasDuplicateItems = function () {
        if (this._kidsCount > 2 || this.itemsCount > 2) {
            var seenValues = new Set();
            var duplicateValues = new Set();
            for (var j = 0; j < this._kidsCount; j++) {
                var items = this.itemAt(j);
                if (seenValues.has(items.value)) {
                    if (!duplicateValues.has(items.value)) {
                        duplicateValues.add(items.value);
                    }
                }
                else {
                    seenValues.add(items.value);
                }
            }
            return duplicateValues.size > 0;
        }
        return false;
    };
    Object.defineProperty(PdfRadioButtonListField.prototype, "allowUnisonSelection", {
        /**
         * Gets a value that specifies whether multiple radio buttons in the same group can be selected simultaneously within the form.
         *
         * @returns {boolean} Indicates if unison selection is enabled.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access the form
         * let form: PdfForm = document.form;
         * // Gets the value indicating if unison selection is enabled
         * let isUnisonSelectionEnabled: boolean = form.allowUnisonSelection;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if ((this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.radiosInUnison) !== 0) {
                this._allowUnisonSelection = true;
            }
            return this._allowUnisonSelection;
        },
        /**
         * Sets a value that specifies whether multiple radio buttons in the same group can be selected simultaneously within the form.
         *
         * @param {boolean} value Enable or disable unison selection. The default value is false.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access the form
         * let form: PdfForm = document.form;
         * // Disable the unison selection.
         * form.allowUnisonSelection = false;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value) {
                this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.radiosInUnison;
            }
            this._isUserRequired = value;
            this._allowUnisonSelection = value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfRadioButtonListField.prototype, "borderColor", {
        /**
         * Gets the border color of the field.
         *
         * @returns {PdfColor} R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the border color of the field.
         * let borderColor: PdfColor = field.borderColor;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._parseBorderColor(!this._isLoaded);
        },
        /**
         * Sets the border color of the field.
         *
         * @param {PdfColor} value Array with R, G, B, A color values in between 0 to 255.
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Sets the border color of the field.
         * field.borderColor = {r: 255, g: 0, b: 0};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._updateBorderColor(value, true);
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Gets the item at the specified index.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data);
     * // Gets the first page of the document
     * let page: PdfPage = document.getPage(0);
     * // Access the PDF form
     * let form: PdfForm = document.form;
     * // Access the radio button list field
     * let field: PdfRadioButtonListField = form.fieldAt(0) as PdfRadioButtonListField;
     * // Gets the first list item.
     * let item: PdfRadioButtonListField = field.itemAt(0);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {number} index Index of the field item.
     * @returns {PdfRadioButtonListItem} Field item at the index.
     */
    PdfRadioButtonListField.prototype.itemAt = function (index) {
        if (index < 0 || (index !== 0 && index >= this._kidsCount)) {
            throw Error('Index out of range.');
        }
        var item;
        if (this._parsedItems.has(index)) {
            item = this._parsedItems.get(index);
        }
        else {
            var dictionary = void 0;
            if (index >= 0 && this._kids && this._kids.length > 0 && index < this._kids.length) {
                var ref = this._kids[index];
                if (ref && ref instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                    dictionary = this._crossReference._fetch(ref);
                }
                if (dictionary) {
                    item = _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfRadioButtonListItem */ .lh._load(dictionary, this._crossReference, this);
                    item._ref = ref;
                    item._index = index;
                    this._parsedItems.set(index, item);
                }
            }
        }
        return item;
    };
    PdfRadioButtonListField.prototype.add = function (value, bounds) {
        if (value instanceof _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfRadioButtonListItem */ .lh) {
            value._field = this;
            value._dictionary.update('Parent', this._ref);
            value._setField(this);
            return this._kidsCount;
        }
        else {
            return new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfRadioButtonListItem */ .lh(value, bounds, this);
        }
    };
    /**
     * Remove the radio button list item from the specified index.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data, password);
     * // Access the form field at index 0
     * let field: PdfField = document.form.fieldAt(0);
     * // Remove the first item of the form field
     * field.removeItemAt(0);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {number} index Item index to remove.
     * @returns {void} Nothing.
     */
    PdfRadioButtonListField.prototype.removeItemAt = function (index) {
        var item = this.itemAt(index);
        if (item && item._ref) {
            var page = item._getPage();
            if (page) {
                page._removeAnnotation(item._ref);
            }
            this._kids.splice(index, 1);
            this._dictionary.set('Kids', this._kids);
            this._dictionary._updated = true;
            this._parsedItems.delete(index);
            if (this._parsedItems.size > 0) {
                var parsedItems_2 = new Map();
                this._parsedItems.forEach(function (value, key) {
                    if (key > index) {
                        parsedItems_2.set(key - 1, value);
                    }
                    else {
                        parsedItems_2.set(key, value);
                    }
                });
                this._parsedItems = parsedItems_2;
            }
            if (this._dictionary.has('Opt')) {
                var options = this._dictionary.getArray('Opt');
                if (options && options.length > 0) {
                    options.splice(index, 1);
                    this._dictionary.set('Opt', options);
                }
            }
        }
    };
    /**
     * Remove the specified radio button list field item.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data, password);
     * // Access the form field at index 0
     * let field: PdfField = document.form.fieldAt(0);
     * // Remove the first item of the form field
     * field.removeItem(field.itemAt(0));
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {PdfRadioButtonListItem} item Item to remove.
     * @returns {void} Nothing.
     */
    PdfRadioButtonListField.prototype.removeItem = function (item) {
        if (item && item._ref) {
            var index = this._kids.indexOf(item._ref);
            if (index !== -1) {
                this.removeItemAt(index);
            }
        }
    };
    /**
     * Initializes the radio button field on the specified page with the given name,
     * creating its dictionary, reference, and default flags.
     *
     * @private
     * @param {PdfPage} page The page on which the field is initialized.
     * @param {string} name The field name to assign to the radio button group.
     * @returns {void}
     */
    PdfRadioButtonListField.prototype._initialize = function (page, name) {
        this._defaultIndex = 0;
        this._crossReference = page._crossReference;
        this._page = page;
        this._name = name;
        this._dictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
        this._ref = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(this._ref, this._dictionary);
        this._dictionary.objId = this._ref.toString();
        this._dictionary.update('FT', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get('Btn'));
        this._dictionary.update('T', name);
        this._parsedItems = new Map();
        this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.radio;
    };
    /**
     * Extracts and assigns option values from the field dictionary's `Opt` entry
     * to corresponding radio button items, if present.
     *
     * @private
     * @returns {void}
     */
    PdfRadioButtonListField.prototype._retrieveOptionValue = function () {
        if (this._dictionary.has('Opt')) {
            var options = this._dictionary.getArray('Opt');
            if (options && options.length > 0) {
                var itemsCount = this._kidsCount;
                var count = options.length <= itemsCount ? options.length : itemsCount;
                for (var i = 0; i < count; i++) {
                    if (options[i]) {
                        this.itemAt(i)._optionValue = options[i];
                    }
                }
            }
        }
    };
    /**
     * Determines the selected radio button index by inspecting inherited field value (`V`)
     * and the item's appearance state (`AS`), ignoring the `Off` state.
     *
     * @private
     * @returns {number} Returns the zero-based index of the selected item, or `-1` if none is selected.
     */
    PdfRadioButtonListField.prototype._obtainSelectedIndex = function () {
        var index = -1;
        for (var i = 0; i < this._kidsCount; ++i) {
            var item = this.itemAt(i);
            if (item) {
                var checkName = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getInheritableProperty */ .m8q)(item._dictionary, 'V', false, true, 'Parent');
                if (checkName && item._dictionary.has('AS')) {
                    var asName = item._dictionary.get('AS');
                    if (asName && asName.name.toLowerCase() !== 'off') {
                        if (checkName instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG && checkName.name.toLowerCase() !== 'off') {
                            if (asName.name === checkName.name || item._optionValue === checkName.name) {
                                index = i;
                                break;
                            }
                        }
                        else if (typeof checkName === 'string' && checkName.toLowerCase() !== 'off') {
                            if (asName.name === checkName || item._optionValue === checkName) {
                                index = i;
                                break;
                            }
                        }
                    }
                }
            }
        }
        return index;
    };
    /**
     * Finalizes item appearances and dictionary updates after selection changes or load,
     * optionally flattening the field to static content.
     *
     * @private
     * @param {boolean} [isFlatten=false] When `true`, draws static appearances and prevents further updates.
     * @returns {void}
     */
    PdfRadioButtonListField.prototype._doPostProcess = function (isFlatten) {
        if (isFlatten === void 0) { isFlatten = false; }
        this._hasDuplicates = this._hasDuplicateItems();
        var count = this._kidsCount;
        if (this._isLoaded) {
            if (count > 0) {
                for (var i = 0; i < count; i++) {
                    var item = this.itemAt(i);
                    if (item && !this._checkFieldFlag(item._dictionary)) {
                        if (isFlatten) {
                            var template = void 0;
                            var state = this.selectedIndex === i ?
                                _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked :
                                _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked;
                            if (this._setAppearance || this._form._setAppearance || !item._dictionary.has('AP')) {
                                template = this._createAppearance(item, state);
                            }
                            else {
                                template = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getStateTemplate */ .rbq)(state, item);
                            }
                            this._drawTemplate(template, item._getPage(), item.bounds);
                        }
                        else if (this._setAppearance || this._form._setAppearance || !item._isLoaded) {
                            item._postProcess(this.allowUnisonSelection ? (this.selectedIndex >= 0 && item.value === this.itemAt(this.selectedIndex).value ? item.value : 'Off') :
                                this._hasDuplicates ? (this.selectedIndex === i ? i.toString() : 'Off') : (this.selectedIndex === i ? item.value : 'Off'));
                            this._drawAppearance(item);
                        }
                        item._dictionary._updated = !isFlatten;
                    }
                }
            }
            else {
                var style = this.selectedIndex !== -1 ?
                    _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked :
                    _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked;
                this._drawTemplate((0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getStateTemplate */ .rbq)(style, this), this.page, this.bounds);
            }
        }
        else {
            for (var i = 0; i < count; i++) {
                var item = this.itemAt(i);
                var state = this.selectedIndex === i ? _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked;
                if (!this._isDuplicatePage) {
                    item._dictionary.update('AS', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get(this.selectedIndex === i ? item.value : 'Off'));
                }
                if (isFlatten) {
                    var template = this._createAppearance(item, state);
                    this._drawTemplate(template, item._getPage(), item.bounds);
                }
                else if (!this._isDuplicatePage) {
                    item._postProcess((this.allowUnisonSelection && this._isUserRequired) ? (this.selectedIndex >= 0 && item.value === this.itemAt(this.selectedIndex).value ? item.value : 'Off') :
                        this._hasDuplicates ? (this.selectedIndex === i ? i.toString() : 'Off') : (this.selectedIndex === i ? item.value : 'Off'));
                    this._drawAppearance(item);
                }
                item._dictionary._updated = !isFlatten;
            }
        }
        this._dictionary._updated = !isFlatten;
    };
    /**
     * Builds a visual appearance template for a radio button item based on the specified state,
     * applying border, background, color, rotation, and style.
     *
     * @private
     * @param {PdfRadioButtonListItem} widget The radio button item for which to create the appearance.
     * @param {_PdfCheckFieldState} state The visual state to render (e.g., checked, unchecked, pressed).
     * @returns {PdfTemplate} The generated appearance template for the requested state.
     */
    PdfRadioButtonListField.prototype._createAppearance = function (widget, state) {
        var bounds = widget.bounds;
        var parameter = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* ._PaintParameter */ .Bw();
        parameter.bounds = { x: 0, y: 0, width: bounds.width, height: bounds.height };
        var backcolor = widget.backColor;
        if (backcolor) {
            parameter.backBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(backcolor);
        }
        parameter.foreBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(widget.color);
        var border = widget.border;
        if (widget.borderColor) {
            parameter.borderPen = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(widget.borderColor, border.width);
        }
        parameter.borderWidth = border.width;
        parameter.borderStyle = border.style;
        if (backcolor) {
            var shadowColor = [backcolor.r - 64, backcolor.g - 64, backcolor.b - 64];
            var color = [shadowColor[0] >= 0 ? shadowColor[0] : 0,
                shadowColor[1] >= 0 ? shadowColor[1] : 0,
                shadowColor[2] >= 0 ? shadowColor[2] : 0];
            parameter.shadowBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc({ r: color[0], g: color[1], b: color[2] });
        }
        parameter.rotationAngle = widget.rotate;
        var template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T(parameter.bounds, this._crossReference);
        var graphics = template.graphics;
        if (widget._styleText) {
            this._drawRadioButton(graphics, parameter, widget._styleText, state);
        }
        else {
            this._drawRadioButton(graphics, parameter, (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._styleToString */ .Bdx)(widget.style), state);
        }
        return template;
    };
    /**
     * Updates the item's appearance streams (`AP`) for normal (`N`) and pressed (`D`) states,
     * generating and wiring templates for the actual value and `Off`.
     *
     * @private
     * @param {PdfRadioButtonListItem} item The radio button item whose appearance is to be updated.
     * @returns {void}
     */
    PdfRadioButtonListField.prototype._drawAppearance = function (item) {
        var appearance = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP();
        if (item._dictionary.has('AP')) {
            appearance = item._dictionary.get('AP');
            if (appearance) {
                if (appearance.has('N')) {
                    (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._removeReferences */ .ygd)(appearance.get('N'), this._crossReference, item.value, 'Off');
                }
                if (appearance.has('D')) {
                    (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._removeReferences */ .ygd)(appearance.get('D'), this._crossReference, item.value, 'Off');
                }
            }
            (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._removeDuplicateReference */ .i0$)(appearance, this._crossReference, 'N');
            (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._removeDuplicateReference */ .i0$)(appearance, this._crossReference, 'D');
        }
        else {
            var reference = this._crossReference._getNextReference();
            appearance = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
            this._crossReference._cacheMap.set(reference, appearance);
            item._dictionary.update('AP', reference);
        }
        var normalChecked = this._createAppearance(item, _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.checked);
        var normalCheckedReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(normalCheckedReference, normalChecked._content);
        var normalUnchecked = this._createAppearance(item, _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.unchecked);
        var normalUncheckedReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(normalUncheckedReference, normalUnchecked._content);
        var normalDictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
        var itemField = item._field;
        var actualValue;
        if (!this._isLoaded) {
            actualValue = (this.allowUnisonSelection && this._isUserRequired && itemField.allowUnisonSelection) ?
                item.value
                : (this._hasDuplicates ? (item._index).toString() : item.value);
        }
        else {
            actualValue = itemField.allowUnisonSelection
                ? item.value
                : (this._hasDuplicates ? (item._index).toString() : item.value);
        }
        if (!actualValue && item._enableGrouping) {
            actualValue = 'check' + item._index;
        }
        normalDictionary.update(actualValue, normalCheckedReference);
        normalDictionary.update('Off', normalUncheckedReference);
        var normalReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(normalReference, normalDictionary);
        appearance.update('N', normalReference);
        var pressChecked = this._createAppearance(item, _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedChecked);
        var pressCheckedReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(pressCheckedReference, pressChecked._content);
        var pressUnchecked = this._createAppearance(item, _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._PdfCheckFieldState */ .d6.pressedUnchecked);
        var pressUncheckedReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(pressUncheckedReference, pressUnchecked._content);
        var pressedDictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
        pressedDictionary.update(actualValue, pressCheckedReference);
        pressedDictionary.update('Off', pressUncheckedReference);
        var pressedReference = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(pressedReference, pressedDictionary);
        appearance.update('D', pressedReference);
        item._dictionary._updated = true;
    };
    return PdfRadioButtonListField;
}(PdfField));

/**
 * Represents the base class for list box and combo box fields.
 *
 * ```typescript
 * // Load an existing PDF document
 * let document: PdfDocument = new PdfDocument(data);
 * // Gets the first page of the document
 * let page: PdfPage = document.getPage(0);
 * // Access the PDF form
 * let form: PdfForm = document.form;
 * // Access the combo box field
 * let comboBoxField: PdfListField = form.fieldAt(0) as PdfListField;
 * // Gets the count of the loaded combo box field items.
 * let comboItemsCount: number = comboBoxField.itemsCount;
 * // Access the list box field
 * let listBoxField: PdfListField = form.fieldAt(1) as PdfListField;
 * // Gets the count of the loaded list box field items.
 * let ListItemsCount: number = listBoxField.itemsCount;
 * // Save the document
 * document.save('output.pdf');
 * // Destroy the document
 * document.destroy();
 * ```
 */
var PdfListField = /** @class */ (function (_super) {
    __extends(PdfListField, _super);
    function PdfListField() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Object.defineProperty(PdfListField.prototype, "itemsCount", {
        /**
         * Gets the count of the loaded field items (Read only).
         *
         * @returns {number} Items count.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the combo box field
         * let comboBoxField: PdfComboBoxField = form.fieldAt(0) as PdfComboBoxField;
         * // Gets the count of the loaded combo box field items.
         * let comboItemsCount: number = comboBoxField.itemsCount;
         * // Access the list box field
         * let listBoxField: PdfListBoxField = form.fieldAt(1) as PdfListBoxField;
         * // Gets the count of the loaded list box field items.
         * let ListItemsCount: number = listBoxField.itemsCount;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._options.length;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfListField.prototype, "bounds", {
        /**
         * Gets the bounds.
         *
         * @returns {Rectangle} Bounds.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the combo box field
         * let comboBoxField: PdfComboBoxField = form.fieldAt(0) as PdfComboBoxField;
         * // Gets the bounds of combo box field.
         * let comboBoxBounds: Rectangle = comboBoxField.bounds;
         * // Access the combo box field
         * let listBoxField: PdfListBoxField = form.fieldAt(1) as PdfListBoxField;
         * // Gets the bounds of list box field.
         * let listBoxBounds: Rectangle = listBoxField.bounds;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var value;
            var widget = this.itemAt(this._defaultIndex);
            if (widget) {
                widget._page = this.page;
            }
            if (widget && widget.bounds) {
                value = widget.bounds;
            }
            else if (this._dictionary.has('Rect')) {
                value = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._calculateBounds */ .lNL)(this._dictionary, this.page);
            }
            if (value) {
                return value;
            }
            else if (this._bounds) {
                return this._bounds;
            }
            return value;
        },
        /**
         * Sets the bounds.
         *
         * @param {Rectangle} value bounds.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the combo box field
         * let comboBoxField: PdfComboBoxField = form.fieldAt(0) as PdfComboBoxField;
         * // Sets the bounds of combo box field.
         * comboBoxField.bounds = {x: 10, y: 10, width: 100, height: 30};
         * // Access the list box field
         * let listBoxField: PdfListBoxField = form.fieldAt(1) as PdfListBoxField;
         * // Sets the bounds of list box field.
         * listBoxField.bounds = {x: 10, y: 50, width: 100, height: 30};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value.x === 0 && value.y === 0 && value.width === 0 && value.height === 0) {
                throw new Error('Cannot set empty bounds');
            }
            var widget = this.itemAt(this._defaultIndex);
            if (this._isLoaded) {
                if (typeof widget === 'undefined' || this._dictionary.has('Rect')) {
                    this._dictionary.update('Rect', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getUpdatedBounds */ .yG8)([value.x, value.y, value.width, value.height], this.page));
                }
                else {
                    widget._page = this.page;
                    widget.bounds = value;
                }
            }
            else {
                if (widget) {
                    widget._page = this.page;
                    widget.bounds = value;
                }
                else {
                    this._bounds = value;
                }
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfListField.prototype, "selectedIndex", {
        /**
         * Gets the selected item index or indexes.
         *
         * @returns {number | number[]} Index.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the combo box field
         * let comboBoxfield: PdfComboBoxField = form.fieldAt(0) as PdfComboBoxField;
         * // Gets the selected item index or indexes from combo box field.
         * let comboBoxIndex: number = comboBoxfield.selectedIndex;
         * // Access the list box field
         * let listBoxField: PdfListBoxField = form.fieldAt(1) as PdfListBoxField;
         * // Gets the selected item index or indexes from list box field.
         * let listBoxIndex: number = listBoxField.selectedIndex;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var value = this._dictionary.get('I');
            if (typeof value === 'undefined') {
                return [];
            }
            else {
                if (value.length === 1) {
                    return value[0];
                }
                else {
                    return value;
                }
            }
        },
        /**
         * Sets the selected item index or indexes.
         *
         * @param {number | number[]} value Selected index.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Create a new list box field
         * let listField: PdfListField = new PdfListBoxField(page, 'list1', {x: 100, y: 60, width: 100, height: 50});
         * // Add list items to the field.
         * listField.addItem(new PdfListFieldItem('English', 'English'));
         * listField.addItem(new PdfListFieldItem('French', 'French'));
         * listField.addItem(new PdfListFieldItem('German', 'German'));
         * // Sets the selected index
         * listField.selectedIndex = 2;
         * // Sets the flag indicates whether the list box allows multiple selections.
         * listField.multiSelect = true;
         * // Add the field into PDF form
         * form.add(listField);
         * // Create a new combo box field
         * let comboField: PdfComboBoxField = new PdfComboBoxField(page, 'list1', {x: 100, y: 160, width: 100, height: 50});
         * // Add list items to the field.
         * comboField.addItem(new PdfListFieldItem('English', 'English'));
         * comboField.addItem(new PdfListFieldItem('French', 'French'));
         * comboField.addItem(new PdfListFieldItem('German', 'German'));
         * // Sets the selected index
         * comboField.selectedIndex = 2;
         * // Sets the flag indicates whether the combo box allows multiple selections.
         * comboField.multiSelect = true;
         * // Add the field into PDF form
         * form.add(comboField);
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            var _this = this;
            var length = this._options.length;
            if (typeof value === 'number') {
                this._checkIndex(value, length);
                this._dictionary.update('I', [value]);
                this._dictionary.update('V', [this._options[value][0]]);
            }
            else {
                var values_1 = [];
                value.forEach(function (entry) {
                    _this._checkIndex(entry, length);
                    values_1.push(_this._options[entry][0]);
                });
                this._dictionary.update('I', value);
                this._dictionary.update('V', values_1);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfListField.prototype, "selectedValue", {
        /**
         * Gets the selected item value or values.
         *
         * @returns {string | string[]} Selected values.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the list box field
         * let listBoxField: PdfListBoxField = form.fieldAt(0) as PdfListBoxField;
         * // Gets the selected item value or values from list box field.
         * if (listBoxField.multiSelect) {
         *     let listBoxValues: string[]; = listBoxField.selectedValue;
         * } else {
         *    let listBoxValues: string = listBoxField.selectedValue;
         * }
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            var _this = this;
            var values = [];
            if (this._dictionary && this._dictionary.has('V')) {
                var value = this._dictionary.getArray('V'); // eslint-disable-line
                if (typeof value !== 'undefined') {
                    if (Array.isArray(value)) {
                        values.push.apply(values, value);
                    }
                    else if (typeof value === 'string') {
                        values.push(value);
                    }
                }
            }
            if (values.length === 0 && this._dictionary && this._dictionary.has('I')) {
                var value = this._dictionary.get('I');
                if (value && value.length > 0) {
                    values.push.apply(values, value.map(function (index) { return _this._options[index][0]; }));
                }
            }
            if (values.length === 1) {
                return values[0];
            }
            else {
                return values;
            }
        },
        /**
         * Sets the selected item value or values.
         *
         * @param {string | string[]} value Selected values.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Create a new list box field
         * let listField: PdfListField = new PdfListBoxField(page, 'list1', {x: 100, y: 60, width: 100, height: 50});
         * // Add list items to the field.
         * listField.addItem(new PdfListFieldItem('English', 'English'));
         * listField.addItem(new PdfListFieldItem('French', 'French'));
         * listField.addItem(new PdfListFieldItem('German', 'German'));
         * // Sets the flag indicates whether the list box allows multiple selections.
         * listField.multiSelect = true;
         * // Sets the selected values
         * listField.selectedValue = ['English', 'German'];
         * // Add the field into PDF form
         * form.add(listField);
         * // Create a new combo box field
         * let comboField: PdfComboBoxField = new PdfComboBoxField(page, 'list1', {x: 100, y: 160, width: 100, height: 50});
         * // Add list items to the field.
         * comboField.addItem(new PdfListFieldItem('English', 'English'));
         * comboField.addItem(new PdfListFieldItem('French', 'French'));
         * comboField.addItem(new PdfListFieldItem('German', 'German'));
         * // Sets the selected value
         * comboField.selectedValue = ['French'];
         * // Add the field into PDF form
         * form.add(comboField);
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            var _this = this;
            if (typeof value === 'string') {
                var index = this._tryGetIndex(value);
                if (index !== -1) {
                    this._dictionary.update('I', [index]);
                    this._dictionary.update('V', [value]);
                }
            }
            else {
                var values_2 = [];
                var indices_1 = [];
                value.forEach(function (entry) {
                    var index = _this._tryGetIndex(entry);
                    if (index !== -1) {
                        indices_1.push(index);
                        values_2.push(entry);
                    }
                });
                if (values_2.length > 0) {
                    this._dictionary.update('I', indices_1);
                    this._dictionary.update('V', values_2);
                }
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfListField.prototype, "multiSelect", {
        /**
         * Gets the flag indicates whether the list field allows multiple selections.
         *
         * @returns {boolean} Value indicates whether the list field allows multiple selections.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the combo box field
         * let comboBoxField: PdfComboBoxField = form.fieldAt(0) as PdfComboBoxField;
         * // Gets the flag indicates whether the combo box allows multiple selections.
         * let comboBoxFlag: Boolean = comboBoxField.multiSelect;
         * // Access the list box field
         * let listBoxField: PdfListBoxField = form.fieldAt(1) as PdfListBoxField;
         * // Gets the flag indicates whether the list box allows multiple selections.
         * let listBoxFlag: boolean = listBoxField.multiSelect;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._isLoaded) {
                return (this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.multiSelect) !== 0;
            }
            else {
                return this._multiSelect;
            }
        },
        /**
         * Sets the flag indicates whether the list field allows multiple selections.
         *
         * @param {boolean} value Indicates whether the list field allows multiple selections.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Create a new list box field
         * let listField: PdfListField = new PdfListBoxField(page, 'list1', {x: 100, y: 60, width: 100, height: 50});
         * // Add list items to the field.
         * listField.addItem(new PdfListFieldItem('English', 'English'));
         * listField.addItem(new PdfListFieldItem('French', 'French'));
         * listField.addItem(new PdfListFieldItem('German', 'German'));
         * // Sets the selected index
         * listField.selectedIndex = 2;
         * // Sets the flag indicates whether the list box allows multiple selections.
         * listField.multiSelect = true;
         * // Add the field into PDF form
         * form.add(listField);
         * // Create a new combo box field
         * let comboField: PdfComboBoxField = new PdfComboBoxField(page, 'list1', {x: 100, y: 160, width: 100, height: 50});
         * // Add list items to the field.
         * comboField.addItem(new PdfListFieldItem('English', 'English'));
         * comboField.addItem(new PdfListFieldItem('French', 'French'));
         * comboField.addItem(new PdfListFieldItem('German', 'German'));
         * // Sets the selected index
         * comboField.selectedIndex = 2;
         * // Sets the flag indicates whether the combo box allows multiple selections.
         * comboField.multiSelect = true;
         * // Add the field into PDF form
         * form.add(comboField);
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this.multiSelect !== value) {
                this._multiSelect = value;
                if (value) {
                    this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.multiSelect;
                }
                else {
                    this._fieldFlags &= ~_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.multiSelect;
                }
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfListField.prototype, "editable", {
        /**
         * Gets the flag indicates whether the list field is editable.
         *
         * @returns {boolean} Value indicates whether the list field is editable.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Access the combo box field
         * let comboBoxField: PdfComboBoxField = form.fieldAt(0) as PdfComboBoxField;
         * // Gets the flag indicates whether the combo box is editable.
         * let comboBoxFlag: Boolean = comboBoxField.editable;
         * // Access the list box field
         * let listBoxField: PdfListBoxField = form.fieldAt(1) as PdfListBoxField;
         * // Gets the flag indicates whether the list box is editable.
         * let listBoxFlag: boolean = listBoxField.editable;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._isLoaded) {
                return (this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.edit) !== 0;
            }
            else {
                return this._editable;
            }
        },
        /**
         * Sets the flag indicates whether the list field is editable.
         *
         * @param {boolean} value Indicates whether the list field is editable.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Gets the first page of the document
         * let page: PdfPage = document.getPage(0);
         * // Access the PDF form
         * let form: PdfForm = document.form;
         * // Create a new list box field
         * let listField: PdfListField = new PdfListBoxField(page, 'list1', {x: 100, y: 60, width: 100, height: 50});
         * // Add list items to the field.
         * listField.addItem(new PdfListFieldItem('English', 'English'));
         * listField.addItem(new PdfListFieldItem('French', 'French'));
         * listField.addItem(new PdfListFieldItem('German', 'German'));
         * // Sets the selected index
         * listField.selectedIndex = 2;
         * // Sets the flag indicates whether the list box is editable.
         * listField.editable = true;
         * // Add the field into PDF form
         * form.add(listField);
         * // Create a new combo box field
         * let comboField: PdfComboBoxField = new PdfComboBoxField(page, 'list1', {x: 100, y: 160, width: 100, height: 50});
         * // Add list items to the field.
         * comboField.addItem(new PdfListFieldItem('English', 'English'));
         * comboField.addItem(new PdfListFieldItem('French', 'French'));
         * comboField.addItem(new PdfListFieldItem('German', 'German'));
         * // Sets the selected index
         * comboField.selectedIndex = 2;
         * // Sets the flag indicates whether the combo box is editable.
         * comboField.editable = true;
         * // Add the field into PDF form
         * form.add(comboField);
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this._editable !== value) {
                this._editable = value;
                if (value) {
                    this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.edit;
                }
                else {
                    this._fieldFlags &= ~_enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.edit;
                }
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfListField.prototype, "font", {
        /**
         * Gets the font of the field.
         *
         * @returns {PdfFont} font.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfListBoxField = document.form.fieldAt(0) as PdfListBoxField;
         * // Gets the font of the field.
         * let font: PdfFont = field.font;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (this._font) {
                return this._font;
            }
            else {
                var widget = this.itemAt(this._defaultIndex);
                this._font = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._obtainFontDetails */ .W0O)(this._form, widget, this);
            }
            return this._font;
        },
        /**
         * Sets the font of the field.
         *
         * @param {PdfFont} value font.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfListBoxField = document.form.fieldAt(0) as PdfListBoxField;
         * // Sets the font of the field
         * field.font = document.embedFont(PdfFontFamily.helvetica, 12, PdfFontStyle.bold);
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (value && value instanceof _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFont */ .u6) {
                this._font = value;
                this._initializeFont(value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfListField.prototype, "textAlignment", {
        /**
         * Gets the text alignment in a combo box field.
         *
         * @returns {PdfTextAlignment} Text alignment.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access combo box field
         * let field: PdfComboBoxField = document.form.fieldAt(0) as PdfComboBoxField;
         * // Gets the text alignment from combo box field
         * let alignment: PdfTextAlignment = field.textAlignment;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._getTextAlignment();
        },
        /**
         * Sets the text alignment in a combo box field.
         *
         * @param {PdfTextAlignment} value Text alignment.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data);
         * // Access combo box field
         * let field: PdfComboBoxField = document.form.fieldAt(0) as PdfComboBoxField;
         * // Sets the text alignment of form field as center
         * field.textAlignment = PdfTextAlignment.center;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            if (this._textAlignment !== value) {
                this._setTextAlignment(value);
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfListField.prototype, "backColor", {
        /**
         * Gets the background color of the field.
         *
         * @returns {PdfColor} R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the background color of the field.
         * let backColor: PdfColor = field.backColor;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._parseBackColor(true);
        },
        /**
         * Sets the background color of the field.
         *
         * @param {PdfColor} value Array with R, G, B, A color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the list field at index 0
         * let list1: PdfField = document.form.fieldAt(0);
         * // Sets the background color of the field.
         * list1.backColor = {r: 255, g: 0, b: 0};
         * // Access the list field at index 1
         * let list2: PdfField = document.form.fieldAt(1);
         * // Sets the background color of the field to transparent.
         * list2.backColor = {r: 0, g: 0, b: 0, isTransparent: true};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._updateBackColor(value, true);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfListField.prototype, "_options", {
        /**
         * Gets the option entries (`Opt`) for the radio button field, initializing the
         * underlying array in the field dictionary if it does not already exist.
         *
         * @private
         * @returns {Array<string[]>} The array of option entries associated with the field.
         */
        get: function () {
            if (!this._optionArray) {
                if (this._dictionary && this._dictionary.has('Opt')) {
                    this._optionArray = this._dictionary.getArray('Opt');
                }
                else {
                    this._optionArray = [];
                    this._dictionary.update('Opt', this._optionArray);
                }
            }
            return this._optionArray;
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Gets the item at the specified index.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data);
     * // Gets the first page of the document
     * let page: PdfPage = document.getPage(0);
     * // Access the PDF form
     * let form: PdfForm = document.form;
     * // Access the list box field
     * let listBox: PdfListBoxField = form.fieldAt(0) as PdfListBoxField;
     * // Gets the first list item.
     * let listBoxItem: PdfListFieldItem = listBox.itemAt(0);
     * // Access the combo box field
     * let comboBox: PdfComboBoxField = form.fieldAt(1) as PdfComboBoxField;
     * // Gets the first list item.
     * let comboBoxItem: PdfListFieldItem = comboBox.itemAt(0);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {number} index Index of the field item.
     * @returns {PdfListFieldItem} Field item at the index.
     */
    PdfListField.prototype.itemAt = function (index) {
        var item;
        if (index < this._kidsCount) {
            if (this._parsedItems.has(index)) {
                item = this._parsedItems.get(index);
            }
            else {
                var dictionary = void 0;
                var reference = this._kids[index];
                if (reference && reference instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                    dictionary = this._crossReference._fetch(reference);
                }
                if (dictionary) {
                    item = _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfListFieldItem */ .eq._load(dictionary, this._crossReference, this);
                    item._index = index;
                    item._ref = reference;
                    if (this._options && this._options.length > 0 && index < this._options.length) {
                        item._text = this._options[index][1];
                    }
                    else {
                        item._text = '';
                    }
                    this._parsedItems.set(index, item);
                }
            }
        }
        else {
            if (this._parsedItems.has(index)) {
                item = this._parsedItems.get(index);
            }
            else if (this._kidsCount > 0 && this._kids && this._kids.length > 0) {
                var dictionary = void 0;
                var reference = void 0;
                if (this._kidsCount === 1) {
                    reference = this._kids[0];
                }
                else {
                    reference = this._kids[index];
                }
                if (reference && reference instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                    dictionary = this._crossReference._fetch(reference);
                }
                if (dictionary) {
                    item = _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfListFieldItem */ .eq._load(dictionary, this._crossReference, this);
                    item._index = index;
                    item._ref = reference;
                    if (this._options && this._options.length > 0 && index < this._options.length) {
                        item._text = this._options[index][1];
                    }
                    else {
                        item._text = '';
                    }
                    this._parsedItems.set(index, item);
                }
            }
        }
        return item;
    };
    /**
     * Add list item.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data);
     * // Gets the first page of the document
     * let page: PdfPage = document.getPage(0);
     * // Access the PDF form
     * let form: PdfForm = document.form;
     * // Create a new list box field
     * let listField: PdfListField = new PdfListBoxField(page, 'list1', {x: 100, y: 60, width: 100, height: 50});
     * // Add list items to the field.
     * listField.addItem(new PdfListFieldItem('English', 'English'));
     * listField.addItem(new PdfListFieldItem('French', 'French'));
     * listField.addItem(new PdfListFieldItem('German', 'German'));
     * // Sets the selected index
     * listField.selectedIndex = 2;
     * // Sets the flag indicates whether the list box allows multiple selections.
     * listField.multiSelect = true;
     * // Add the field into PDF form
     * form.add(listField);
     * // Create a new combo box field
     * let comboField: PdfComboBoxField = new PdfComboBoxField(page, 'list1', {x: 100, y: 160, width: 100, height: 50});
     * // Add list items to the field.
     * comboField.addItem(new PdfListFieldItem('English', 'English'));
     * comboField.addItem(new PdfListFieldItem('French', 'French'));
     * comboField.addItem(new PdfListFieldItem('German', 'German'));
     * // Sets the selected index
     * comboField.selectedIndex = 2;
     * // Sets the flag indicates whether the combo box allows multiple selections.
     * comboField.multiSelect = true;
     * // Add the field into PDF form
     * form.add(comboField);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {PdfListFieldItem} item Item to add.
     * @returns {number} Index of the field item.
     */
    PdfListField.prototype.addItem = function (item) {
        this._addToOptions(item, this);
        return this._listValues.length - 1;
    };
    /**
     * Remove the list item from the specified index.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data);
     * // Gets the first page of the document
     * let page: PdfPage = document.getPage(0);
     * // Access the PDF form
     * let form: PdfForm = document.form;
     * // Access the list box field
     * let listBoxField: PdfListBoxField = form.fieldAt(0) as PdfListBoxField;
     * // Remove the list item from the list box field
     * listBoxField.removeItemAt(1);
     * // Access the combo box field
     * let comboBoxField: PdfComboBoxField = form.fieldAt(1) as PdfComboBoxField;
     * // Remove the list item from the combo box field
     * comboBoxField.removeItemAt(0);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {number} index Item index to remove.
     * @returns {void} Nothing.
     */
    PdfListField.prototype.removeItemAt = function (index) {
        var item = this.itemAt(index);
        if (item && item._ref) {
            this._parsedItems.delete(index);
            if (this._parsedItems.size > 0) {
                var parsedItems_3 = new Map();
                this._parsedItems.forEach(function (value, key) {
                    if (key > index) {
                        parsedItems_3.set(key - 1, value);
                    }
                    else {
                        parsedItems_3.set(key, value);
                    }
                });
                this._parsedItems = parsedItems_3;
            }
            if (this._dictionary && this._dictionary.has('Opt')) {
                var options = this._options;
                if (options && options.length > 0) {
                    options.splice(index, 1);
                    this._dictionary.set('Opt', options);
                    this._optionArray = options;
                    this._dictionary._updated = true;
                }
            }
        }
    };
    /**
     * Remove the list item.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data);
     * // Gets the first page of the document
     * let page: PdfPage = document.getPage(0);
     * // Access the PDF form
     * let form: PdfForm = document.form;
     * // Access the list box field
     * let listBoxField: PdfListBoxField = form.fieldAt(0) as PdfListBoxField;
     * // Remove the list item from the list box field
     * listBoxField.removeItem(listBoxField.itemAt(1));
     * // Access the combo box field
     * let comboBoxField: PdfComboBoxField = form.fieldAt(1) as PdfComboBoxField;
     * // Remove the list item from the combo box field
     * comboBoxField.removeItem(comboBoxField.itemAt(0));
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {PdfListFieldItem} item Item to remove.
     * @returns {void} Nothing.
     */
    PdfListField.prototype.removeItem = function (item) {
        if (item && item.text) {
            var index = void 0;
            for (var i = 0; i < this.itemsCount; i++) {
                var fieldItem = this.itemAt(i);
                if (fieldItem && item === fieldItem && fieldItem.text === item.text) {
                    index = i;
                    break;
                }
            }
            if (index !== -1) {
                this.removeItemAt(index);
            }
        }
    };
    /* eslint-disable */
    /**
     * Initializes the list/choice field on the specified page with the given name and bounds,
     * creating its dictionary, reference, kids collection, and a default widget.
     *
     * @private
     * @param {PdfPage} page The page on which the field is initialized.
     * @param {string} name The field name to assign to the list/choice field.
     * @param {{x: number, y: number, width: number, height: number}} bounds The field bounds in page coordinates. // eslint-disable-line
     * @returns {void}
     */
    PdfListField.prototype._initialize = function (page, name, bounds) {
        this._defaultIndex = 0;
        this._crossReference = page._crossReference;
        this._page = page;
        this._name = name;
        this._dictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
        this._ref = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(this._ref, this._dictionary);
        this._dictionary.objId = this._ref.toString();
        this._dictionary.update('FT', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get('Ch'));
        this._dictionary.update('T', name);
        this._parsedItems = new Map();
        this._listValues = [];
        this._kids = [];
        this.bounds = bounds;
        this._addEmptyWidget();
    };
    /**
     * Resolves and returns the effective font for the field or a specific item by inspecting
     * style entries (`DS`) or default appearance (`DA`), and, if needed, loads an embedded font
     * from document resources.
     *
     * @private
     * @param {PdfListFieldItem} [item] The item whose font should be resolved; when omitted, resolves at the field level.
     * @returns {PdfFont} The resolved PDF font instance.
     */
    PdfListField.prototype._obtainFont = function (item) {
        var fontFamily = '';
        var fontSize = 1;
        if (item && (item._dictionary.has('DS') || item._dictionary.has('DA'))) {
            if (item._dictionary.has('DS')) {
                var collection = item._dictionary.get('DS').split(';');
                collection.forEach(function (entryString) {
                    var entry = entryString.split(':');
                    if (entryString.indexOf('font-family') !== -1) {
                        fontFamily = entry[1];
                    }
                    else if (entryString.indexOf('font-size') !== -1) {
                        if (entry[1].endsWith('pt')) {
                            fontSize = Number.parseFloat(entry[1].replace('pt', ''));
                        }
                    }
                    else if (entryString.indexOf('font-style') === -1 && entryString.indexOf('font') !== -1) {
                        var name_5 = entry[1];
                        var split = name_5.split(' ');
                        split.forEach(function (splitEntry) {
                            if (splitEntry !== '' && !splitEntry.endsWith('pt')) {
                                fontFamily += splitEntry + ' ';
                            }
                            if (splitEntry.endsWith('pt')) {
                                fontSize = Number.parseFloat(splitEntry.replace('pt', ''));
                            }
                        });
                        while (fontFamily !== ' ' && fontFamily.endsWith(' ')) {
                            fontFamily = fontFamily.substring(0, fontFamily.length - 2);
                        }
                        if (fontFamily.indexOf(',') !== -1) {
                            fontFamily = fontFamily.split(',')[0];
                        }
                    }
                });
            }
            else {
                var value = item._dictionary.get('DA');
                if (value && value !== '' && value.indexOf('Tf') !== -1) {
                    var textCollection_1 = value.split(' ');
                    textCollection_1.forEach(function (text, index) {
                        if (text.indexOf('Tf') !== -1) {
                            fontFamily = textCollection_1[index - 2];
                            while (fontFamily !== '' && fontFamily.length > 1 && fontFamily[0] === '/') {
                                fontFamily = fontFamily.substring(1);
                            }
                            fontSize = Number.parseFloat(textCollection_1[index - 1]);
                        }
                    });
                    var height = 0.0;
                    if (fontSize === 0) {
                        var font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.helvetica, height);
                        if (font !== null) {
                            height = this._getFontHeight(font._fontFamily);
                            if (Number.isNaN(height) || height === 0) {
                                height = 12;
                            }
                            font._size = height;
                            fontSize = height;
                        }
                    }
                }
            }
            fontFamily = fontFamily.trim();
            if (fontFamily) {
                fontFamily = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._decodeFontFamily */ .n92)(fontFamily);
            }
            switch (fontFamily) {
                case 'Helv':
                    this._font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.helvetica, fontSize, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular);
                    break;
                case 'Courier':
                case 'Cour':
                    this._font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.courier, fontSize, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular);
                    break;
                case 'Symb':
                    this._font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.symbol, fontSize, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular);
                    break;
                case 'TiRo':
                    this._font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.timesRoman, fontSize, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular);
                    break;
                case 'ZaDb':
                    this._font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.zapfDingbats, fontSize, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular);
                    break;
                default:
                    this._font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.helvetica, fontSize, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular);
                    break;
            }
            if (this._font && this._font._dictionary && this._font._dictionary.has('BaseFont')) {
                var fontName = this._font._dictionary.get('BaseFont').name;
                if (fontName && fontName !== fontFamily) {
                    if (this.form._dictionary.has('DR')) {
                        var resources = this.form._dictionary.get('DR');
                        var fonts = resources.get('Font');
                        if (fonts) {
                            if (fonts.has(fontFamily)) {
                                var fontDictionary = fonts.get(fontFamily);
                                var fontSubtType = fontDictionary.get('Subtype').name; // eslint-disable-line
                                if (fontDictionary && fontFamily && fontDictionary.has('BaseFont')) {
                                    var baseFont = fontDictionary.get('BaseFont');
                                    var textFontStyle = _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular;
                                    if (baseFont && baseFont.name !== null && typeof baseFont.name !== 'undefined') {
                                        textFontStyle = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getFontStyle */ .Qp_)(baseFont.name);
                                        if (fontSubtType && fontSubtType === 'TrueType') {
                                            var fontData = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._createFontStream */ .vwF)(this.form, fontDictionary);
                                            if (fontData && fontData.length > 0) {
                                                var base64String = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._encode */ .MvX)(fontData);
                                                if (base64String && base64String.length > 0) {
                                                    this._font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfTrueTypeFont */ .We(base64String, fontSize, textFontStyle);
                                                }
                                            }
                                        }
                                        else if (fontSubtType && fontSubtType === 'Type0') {
                                            var fontData = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getFontFromDescriptor */ .alC)(fontDictionary);
                                            if (fontData && fontData.length > 0) {
                                                var base64String = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._encode */ .MvX)(fontData);
                                                if (base64String && base64String.length > 0) {
                                                    this._font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfTrueTypeFont */ .We(base64String, fontSize, textFontStyle);
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        return this._font;
    };
    /**
     * Retrieves the selected export value(s) for the list/choice field, preferring the `V`
     * entry and falling back to the index array `I` mapped through the field `Opt` entries.
     *
     * @private
     * @returns {string[]} An array of selected export values; returns an empty array if none.
     */
    PdfListField.prototype._obtainSelectedValue = function () {
        var _this = this;
        var result = [];
        if (this._dictionary.has('V')) {
            var primitive = this._dictionary.get('V'); // eslint-disable-line
            var array = this._dictionary.getArray('V'); // eslint-disable-line
            if (primitive !== null && typeof primitive !== 'undefined') {
                if (typeof primitive === 'string') {
                    result.push(primitive);
                }
                else if (Array.isArray(primitive)) {
                    result.push.apply(result, array);
                }
            }
        }
        else {
            var selectedIndexes = this._dictionary.get('I');
            if (selectedIndexes !== null &&
                typeof selectedIndexes !== 'undefined' &&
                selectedIndexes.length > 0 &&
                selectedIndexes[0] > -1 &&
                this._options &&
                this._options.length > 0) {
                result.push.apply(result, selectedIndexes.map(function (index) { return _this._options[index][0]; }));
            }
        }
        return result;
    };
    /**
     * Finalizes appearances for the field and its widgets, generating or attaching templates
     * and optionally flattening the content into the page.
     *
     * @private
     * @param {boolean} [isFlatten=false] When `true`, draws static appearances onto pages and prevents further updates.
     * @returns {void}
     */
    PdfListField.prototype._doPostProcess = function (isFlatten) {
        if (isFlatten === void 0) { isFlatten = false; }
        if (isFlatten || this._setAppearance || this._form._setAppearance) {
            var count = this._kidsCount;
            if (this._kids && this._kids.length > 0) {
                if (count > 1) {
                    for (var i = 0; i < count; i++) {
                        var item = this.itemAt(i);
                        if (item && !this._checkFieldFlag(item._dictionary)) {
                            var template = this._createAppearance(item);
                            if (isFlatten) {
                                var page = item._getPage();
                                if (page) {
                                    this._drawTemplate(template, page, item.bounds);
                                }
                            }
                            else {
                                this._addAppearance(item._dictionary, template, 'N');
                            }
                            item._dictionary._updated = !isFlatten;
                        }
                    }
                }
                else {
                    var item = this.itemAt(0);
                    var template = this._createAppearance();
                    if (isFlatten) {
                        var page = this.page;
                        if (page) {
                            this._drawTemplate(template, page, this.bounds);
                        }
                    }
                    else {
                        this._addAppearance(item._dictionary, template, 'N');
                    }
                    item._dictionary._updated = !isFlatten;
                }
            }
            else if (this._dictionary) {
                var template = this._createAppearance();
                if (isFlatten) {
                    var page = this.page;
                    if (page) {
                        this._drawTemplate(template, page, this.bounds);
                    }
                }
                else {
                    this._addAppearance(this._dictionary, template, 'N');
                }
            }
            this._dictionary._updated = !isFlatten;
        }
    };
    /**
     * Looks up the zero-based option index whose export value matches the specified value.
     *
     * @private
     * @param {string} value The export value to search for within the field options.
     * @returns {number} The matching option index, or `-1` if not found.
     */
    PdfListField.prototype._tryGetIndex = function (value) {
        var index = -1;
        if (this._options && this._options.length > 0) {
            for (var i = 0; i < this._options.length; i++) {
                if (value === this._options[i][0]) {
                    index = i;
                    break;
                }
            }
        }
        return index;
    };
    /**
     * Adds a default widget annotation to the field with initial appearance-related entries,
     * including `MK`, border/background colors, and a default `DA`.
     *
     * @private
     * @returns {void}
     */
    PdfListField.prototype._addEmptyWidget = function () {
        var widget = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfWidgetAnnotation */ .Qf();
        widget._create(this._page, this.bounds, this);
        this._addToKid(widget);
        widget._dictionary.update('MK', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference));
        widget._mkDictionary.update('BC', [0, 0, 0]);
        widget._mkDictionary.update('BG', [1, 1, 1]);
        widget._dictionary.update('DA', '/TiRo 0 Tf 0 0 0 rg');
    };
    /**
     * Builds the string format for text layout based on field flags (e.g., multiline)
     * and the widget's justification (`Q`) entry.
     *
     * @private
     * @returns {PdfStringFormat} The configured string format including alignment settings.
     */
    PdfListField.prototype._getStringFormat = function () {
        var widget = this.itemAt(this._defaultIndex);
        var stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p();
        stringFormat.lineAlignment =
            (this._fieldFlags & _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.multiLine) > 0
                ? _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.top
                : _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle;
        if (widget && widget._dictionary.has('Q')) {
            var flagValue = widget._dictionary.get('Q');
            if (flagValue !== null && typeof flagValue !== 'undefined') {
                stringFormat.alignment = flagValue;
            }
        }
        return stringFormat;
    };
    return PdfListField;
}(PdfField));

/**
 * `PdfComboBoxField` class represents the combo box field objects.
 * ```typescript
 * // Load an existing PDF document
 * let document: PdfDocument = new PdfDocument(data);
 * // Gets the first page of the document
 * let page: PdfPage = document.getPage(0);
 * // Access the PDF form
 * let form: PdfForm = document.form;
 * // Create a new combo box field
 * let field: PdfComboBoxField = new PdfComboBoxField(page, 'list1', {x: 100, y: 60, width: 100, height: 50});
 * // Add list items to the field.
 * field.addItem(new PdfListFieldItem('English', 'English'));
 * field.addItem(new PdfListFieldItem('French', 'French'));
 * field.addItem(new PdfListFieldItem('German', 'German'));
 * // Sets the selected index
 * field.selectedIndex = 2;
 * // Sets the flag indicates whether the combo box allows multiple selections.
 * field.multiSelect = true;
 * // Add the field into PDF form
 * form.add(field);
 * // Save the document
 * document.save('output.pdf');
 * // Destroy the document
 * document.destroy();
 * ```
 */
var PdfComboBoxField = /** @class */ (function (_super) {
    __extends(PdfComboBoxField, _super);
    function PdfComboBoxField(page, name, bounds, properties) {
        var _this = _super.call(this) || this;
        if (page && name && bounds) {
            _this._initialize(page, name, bounds);
            _this._fieldFlags |= _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._FieldFlag */ .aA.combo;
        }
        if (properties) {
            if ('items' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.items)) {
                properties.items.forEach(function (item) {
                    _this.addItem(new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfListFieldItem */ .eq(item.text, item.value));
                });
            }
            if ('toolTip' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.toolTip)) {
                _this.toolTip = properties.toolTip;
            }
            if ('color' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.color)) {
                _this.color = properties.color;
            }
            if ('border' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.border)) {
                _this.border = properties.border;
            }
            if ('backColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.backColor)) {
                _this.backColor = properties.backColor;
            }
            if ('borderColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.borderColor)) {
                _this.borderColor = properties.borderColor;
            }
            if ('font' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.font)) {
                _this.font = properties.font;
            }
            if ('selectedIndex' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.selectedIndex)) {
                _this.selectedIndex = properties.selectedIndex;
            }
        }
        return _this;
    }
    Object.defineProperty(PdfComboBoxField.prototype, "_isAutoFontSize", {
        /**
         * Gets the boolean flag indicates whether the combo box field is auto size.
         *
         * @private
         * @returns {boolean} Returns the boolean value to check auto size.
         */
        get: function () {
            var _this = this;
            var isAutoFontSize = false;
            if (this._isLoaded && this._form) {
                var acroForm = this._form._dictionary;
                if (acroForm && acroForm.has('DA')) {
                    var fontString_1 = acroForm.get('DA');
                    if (fontString_1) {
                        var defaultAppearance_1 = new _PdfDefaultAppearance(fontString_1);
                        if (defaultAppearance_1.fontSize === 0) {
                            if (this._kids && this._kids.length > 0) {
                                var fontSize = false;
                                if (this._dictionary.has('DA')) {
                                    fontString_1 = this._dictionary.get('DA');
                                    if (fontString_1) {
                                        defaultAppearance_1 = new _PdfDefaultAppearance(fontString_1);
                                        if (defaultAppearance_1 && defaultAppearance_1.fontSize > 0) {
                                            fontSize = true;
                                        }
                                    }
                                }
                                if (!fontSize) {
                                    this._kids.forEach(function (reference) {
                                        var dictionary;
                                        if (reference && reference instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                                            dictionary = _this._crossReference._fetch(reference);
                                        }
                                        if (dictionary) {
                                            if (dictionary.has('DA')) {
                                                fontString_1 = dictionary.get('DA');
                                                var height = 0;
                                                if (fontString_1) {
                                                    defaultAppearance_1 = new _PdfDefaultAppearance(fontString_1);
                                                    if (defaultAppearance_1) {
                                                        height = defaultAppearance_1.fontSize;
                                                    }
                                                }
                                                if (height === 0) {
                                                    isAutoFontSize = true;
                                                }
                                            }
                                            else {
                                                isAutoFontSize = true;
                                            }
                                        }
                                    });
                                }
                            }
                            else {
                                if (this._dictionary.has('DA')) {
                                    fontString_1 = this._dictionary.get('DA');
                                    var height = 0;
                                    if (fontString_1) {
                                        defaultAppearance_1 = new _PdfDefaultAppearance(fontString_1);
                                        if (defaultAppearance_1) {
                                            height = defaultAppearance_1.fontSize;
                                        }
                                    }
                                    if (height === 0) {
                                        isAutoFontSize = true;
                                    }
                                }
                                else {
                                    isAutoFontSize = true;
                                }
                            }
                        }
                    }
                }
            }
            return isAutoFontSize;
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Parse an existing combo box field.
     *
     * @private
     * @param {PdfForm} form Form object.
     * @param {_PdfDictionary} dictionary Field dictionary.
     * @param {_PdfCrossReference} crossReference Cross reference object.
     * @param {_PdfReference} reference Field reference.
     * @returns {PdfComboBoxField} Combo box field.
     */
    PdfComboBoxField._load = function (form, dictionary, crossReference, reference) {
        var field = new PdfComboBoxField();
        field._isLoaded = true;
        field._form = form;
        field._dictionary = dictionary;
        field._crossReference = crossReference;
        field._ref = reference;
        if (field._dictionary.has('Kids')) {
            field._kids = field._dictionary.get('Kids');
        }
        var options = field._dictionary.getArray('Opt');
        if (options !== null && typeof options !== 'undefined') {
            field._listValues = new Array(options.length);
        }
        field._defaultIndex = 0;
        field._parsedItems = new Map();
        if (field._kidsCount > 0) {
            field._retrieveOptionValue();
        }
        return field;
    };
    /**
     * Loads display texts for the fields items from the dictionary `Opt` array and
     * assigns them to the corresponding widget items `_text` property.
     *
     * @private
     * @returns {void}
     */
    PdfComboBoxField.prototype._retrieveOptionValue = function () {
        if (this._dictionary.has('Opt')) {
            var options = this._dictionary.getArray('Opt');
            if (options && options.length > 0) {
                var itemsCount = this._kidsCount;
                var count = options.length <= itemsCount ? options.length : itemsCount;
                for (var i = 0; i < count; i++) {
                    var text = options[i][1];
                    if (text) {
                        this.itemAt(i)._text = text ? text : '';
                    }
                }
            }
        }
    };
    /**
     * Creates the appearance template for the list/combobox field (or a specific widget item),
     * computing effective bounds (respecting page/field rotation), border, background, colors,
     * and string formatting, then renders the widget content.
     *
     * @private
     * @param {PdfListFieldItem} [item] The specific widget item to render; when omitted, renders the field level appearance.
     * @returns {PdfTemplate} The generated appearance template for the current visual state.
     */
    PdfComboBoxField.prototype._createAppearance = function (item) {
        var parameter = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* ._PaintParameter */ .Bw();
        if (item) {
            var bounds = item.bounds;
            var page = item._getPage();
            if (item._isLoaded && page && typeof page.rotation !== 'undefined' && page.rotation !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) {
                parameter.bounds = this._rotateTextBox(bounds, page.size, page.rotation);
            }
            else {
                parameter.bounds = { x: 0, y: 0, width: bounds.width, height: bounds.height };
            }
            var backcolor = item.backColor;
            if (backcolor && !backcolor.isTransparent) {
                parameter.backBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(backcolor);
            }
            parameter.foreBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(item.color ? item.color : this.color);
            var border = item.border;
            if (item.borderColor) {
                parameter.borderPen = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(item.borderColor, border.width);
                (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._updateDashedBorderStyle */ .xuM)(border, parameter);
            }
            parameter.borderStyle = border.style;
            parameter.borderWidth = border.width;
            if (backcolor) {
                var shadowColor = [backcolor.r - 64, backcolor.g - 64, backcolor.b - 64];
                var color = { r: shadowColor[0] >= 0 ? shadowColor[0] : 0,
                    g: shadowColor[1] >= 0 ? shadowColor[1] : 0,
                    b: shadowColor[2] >= 0 ? shadowColor[2] : 0 };
                parameter.shadowBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(color);
            }
            var alignment = typeof item.textAlignment !== 'undefined' ? item.textAlignment : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.left;
            var verticalAlignment = this.multiSelect ? _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.top : _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle;
            parameter.stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(alignment, verticalAlignment);
        }
        else {
            var bounds = this.bounds;
            if (bounds) {
                if (this._isLoaded &&
                    this.page &&
                    typeof this.page.rotation !== 'undefined' &&
                    this.page.rotation !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) {
                    parameter.bounds = this._rotateTextBox(bounds, this.page.size, this.page.rotation);
                }
                else {
                    parameter.bounds = { x: 0, y: 0, width: bounds.width, height: bounds.height };
                }
            }
            var backcolor = this.backColor;
            if (backcolor && !backcolor.isTransparent) {
                parameter.backBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(backcolor);
            }
            parameter.foreBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(this.color);
            var border = this.border;
            if (this.borderColor) {
                parameter.borderPen = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(this.borderColor, border.width);
                (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._updateDashedBorderStyle */ .xuM)(border, parameter);
            }
            parameter.borderStyle = border.style;
            parameter.borderWidth = border.width;
            if (backcolor) {
                var shadowColor = [backcolor.r - 64, backcolor.g - 64, backcolor.b - 64];
                var color = { r: shadowColor[0] >= 0 ? shadowColor[0] : 0,
                    g: shadowColor[1] >= 0 ? shadowColor[1] : 0,
                    b: shadowColor[2] >= 0 ? shadowColor[2] : 0 };
                parameter.shadowBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(color);
            }
            parameter.rotationAngle = this.rotationAngle;
            if (this.rotate !== null && typeof this.rotate !== 'undefined') {
                parameter.rotationAngle = this.rotate;
            }
            var alignment = typeof this.textAlignment !== 'undefined' ? this.textAlignment : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.left;
            var verticalAlignment = this.multiSelect ? _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.top : _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle;
            parameter.stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(alignment, verticalAlignment);
        }
        parameter.required = this.required;
        if (parameter.bounds === null || typeof parameter.bounds === 'undefined') {
            parameter.bounds = { x: 0, y: 0, width: 0, height: 0 };
        }
        var template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T(parameter.bounds, this._crossReference);
        var graphics = template.graphics;
        graphics._sw._clear();
        if (!this.required) {
            graphics._sw._beginMarkupSequence('Tx');
            graphics._initializeCoordinates();
        }
        if (this._isLoaded) {
            var font = void 0;
            if (item) {
                font = this._obtainFont(item);
            }
            if (typeof font === 'undefined' || font === null) {
                font = this.font;
            }
            if (!font || font.size === 0) {
                font = this._appearanceFont;
            }
            this._drawComboBox(graphics, parameter, font, parameter.stringFormat);
        }
        else {
            if (!this._font) {
                this._font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.timesRoman, this._getFontHeight(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontFamily */ .Qr.helvetica));
            }
            this._drawComboBox(graphics, parameter, this._font, parameter.stringFormat);
        }
        if (!this.required) {
            graphics._sw._endMarkupSequence();
        }
        return template;
    };
    /**
     * Draws the combobox/list widget: background, border, clipping, and the currently
     * selected items text (resolved from `I` and `Opt`), honoring padding and rotation.
     *
     * @private
     * @param {PdfGraphics} graphics The graphics context used for rendering.
     * @param {_PaintParameter} [parameter] The paint parameters including bounds, colors, border, rotation, and string format.
     * @param {PdfFont} [font] The font to use for rendering the selected items text.
     * @param {PdfStringFormat} [stringFormat] The text layout configuration (alignment and line alignment).
     * @returns {void}
     */
    PdfComboBoxField.prototype._drawComboBox = function (graphics, parameter, font, stringFormat) {
        if (graphics._isTemplateGraphics && parameter.required) {
            graphics.save();
            graphics._initializeCoordinates();
        }
        this._drawRectangularControl(graphics, parameter);
        if (graphics._isTemplateGraphics && parameter.required) {
            graphics.restore();
            graphics.save();
            graphics._sw._beginMarkupSequence('Tx');
            graphics._initializeCoordinates();
        }
        var options = this._options;
        var selectedIndexes = this._dictionary.get('I');
        var i = -1;
        if (selectedIndexes && selectedIndexes.length > 0) {
            i = selectedIndexes[0];
        }
        if (i >= 0 && i < options.length) {
            var item = options[i]; // eslint-disable-line 
            var offset = [0, 0];
            var borderWidth = parameter.borderWidth;
            var doubleBorderWidth = 2 * borderWidth;
            var defaultPadding = 2;
            var padding = (parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset || parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled);
            if (padding) {
                offset[0] = 2 * doubleBorderWidth;
                offset[1] = 2 * borderWidth;
            }
            else {
                offset[0] = doubleBorderWidth + defaultPadding;
                offset[1] = 1 * borderWidth;
            }
            var brush = parameter.foreBrush;
            var rect = parameter.bounds;
            var width = rect.width - doubleBorderWidth;
            var rectangle = rect;
            if (padding) {
                rectangle.height -= doubleBorderWidth;
            }
            else {
                rectangle.height -= borderWidth;
            }
            graphics.setClip(rectangle, _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFillMode */ .LA.winding);
            if (parameter.rotationAngle === 0) {
                if (padding) {
                    width -= doubleBorderWidth;
                }
                brush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(this.color ? this.color : { r: 0, g: 0, b: 0 });
            }
            var value = void 0;
            if (item && Array.isArray(item)) {
                value = item[1] ? item[1] : item[0];
            }
            else {
                value = item;
            }
            if (value) {
                var itemTextBound = { x: offset[0], y: offset[1], width: width - offset[0], height: rect.height };
                if (parameter.rotationAngle > 0) {
                    var state = graphics.save();
                    if (parameter.rotationAngle === 90) {
                        graphics.translateTransform({ x: 0, y: graphics._size.height });
                        graphics.rotateTransform(-90);
                        var x = graphics._size.height - (rectangle.y + rectangle.height);
                        var y = rectangle.x;
                        rectangle = { x: x, y: y, width: rectangle.height + rectangle.width, height: rectangle.width };
                    }
                    else if (parameter.rotationAngle === 270) {
                        graphics.translateTransform({ x: graphics._size.width, y: 0 });
                        graphics.rotateTransform(-270);
                        var x = rectangle.y;
                        var y = graphics._size.width - (rectangle.x + rectangle.width);
                        rectangle = { x: x, y: y, width: rectangle.height + rectangle.width, height: rectangle.width };
                    }
                    else if (parameter.rotationAngle === 180) {
                        graphics.translateTransform({ x: graphics._size.width, y: graphics._size.height });
                        graphics.rotateTransform(-180);
                        var x = graphics._size.width - (rectangle.x + rectangle.width);
                        var y = graphics._size.height - (rectangle.y + rectangle.height);
                        rectangle = { x: x, y: y, width: rectangle.width, height: rectangle.height };
                    }
                    if (padding) {
                        width -= doubleBorderWidth;
                    }
                    brush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc({ r: 0, g: 0, b: 0 });
                    graphics.drawString(value, font, itemTextBound, null, brush, stringFormat);
                    graphics.restore(state);
                }
                else {
                    graphics.drawString(value, font, itemTextBound, null, brush, stringFormat);
                }
            }
        }
        if (graphics._isTemplateGraphics && parameter.required) {
            graphics._sw._endMarkupSequence();
            graphics.restore();
        }
    };
    /**
     * Computes a suitable font size (height) for rendering the selected value within
     * the field bounds, based on the specified font family and current option text widths.
     * Ensures the text fits the available width/height by scaling within border padding.
     *
     * @private
     * @param {PdfFontFamily} fontFamily The font family to measure and scale.
     * @returns {number} The resolved font size in points that fits the controls content.
     */
    PdfComboBoxField.prototype._getFontHeight = function (fontFamily) {
        var values = this._dictionary.get('I');
        var s;
        var itemFont;
        var format;
        var options;
        var bounds;
        var borderWidth = this.border.width;
        if (this._isLoaded) {
            itemFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(fontFamily, 12);
            format = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(_enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.center, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
            options = this._dictionary.getArray('Opt');
            bounds = this.bounds;
            var widths_1 = [];
            if (values && values.length > 0) {
                values.forEach(function (entry) {
                    widths_1.push(itemFont.measureString(options[entry][1], { width: 0, height: 0 }, format, 0, 0).width);
                });
            }
            else if (options.length > 0) {
                var max = itemFont.measureString(options[0][1], { width: 0, height: 0 }, format, 0, 0).width;
                for (var i = 1; i < options.length; ++i) {
                    var width = itemFont.measureString(options[i][1], { width: 0, height: 0 }, format, 0, 0).width;
                    max = Math.max(max, width);
                    widths_1.push(max);
                }
            }
            s = (widths_1.length > 0) ? ((12 * (bounds.width - 4 * borderWidth)) / ((widths_1.sort())[widths_1.length - 1])) : 12;
        }
        else {
            s = 0;
            if (values && values.length > 0) {
                itemFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(fontFamily, 12);
                format = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(_enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.center, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
                options = this._dictionary.getArray('Opt');
                var selectedValue = this.selectedValue; // eslint-disable-line
                var width = itemFont.measureString((selectedValue !== null && typeof selectedValue === 'string') ? selectedValue :
                    options[values[0]][1], { width: 0, height: 0 }, format, 0, 0).width;
                bounds = this.bounds;
                if (width) {
                    s = (12 * (bounds.width - 4 * borderWidth)) / width;
                }
                else {
                    s = 12;
                }
            }
            else {
                return s;
            }
        }
        var fontSize = 0;
        if (values && values.length > 0) {
            if (s !== 12) {
                itemFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(fontFamily, s);
                var selectedValue = this.selectedValue; // eslint-disable-line
                var text = (selectedValue !== null && typeof selectedValue === 'string') ? selectedValue :
                    options[values[0]][1];
                var textSize = itemFont.measureString(text);
                if (textSize.width > bounds.width || textSize.height > bounds.height) {
                    var width = bounds.width - 4 * borderWidth;
                    var h = bounds.height - 4 * borderWidth;
                    var min = 0.248;
                    for (var i = 1; i <= bounds.height; i++) {
                        itemFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(fontFamily, i);
                        var size = itemFont.measureString(text);
                        if (size.width > bounds.width || size.height > h) {
                            fontSize = i;
                            do {
                                fontSize = fontSize - 0.001;
                                itemFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(fontFamily, fontSize);
                                var textWidth = itemFont.getLineWidth(text, format);
                                if (fontSize < min) {
                                    itemFont._size = min;
                                    break;
                                }
                                size = itemFont.measureString(text, { width: 0, height: 0 }, format, 0, 0);
                                if (textWidth < width && size.height < h) {
                                    itemFont._size = fontSize;
                                    break;
                                }
                            } while (fontSize > min);
                            s = fontSize;
                            break;
                        }
                    }
                }
            }
        }
        else if (s > 12) {
            s = 12;
        }
        return s;
    };
    return PdfComboBoxField;
}(PdfListField));

/**
 * `PdfListBoxField` class represents the list box field objects.
 * ```typescript
 * // Load an existing PDF document
 * let document: PdfDocument = new PdfDocument(data);
 * // Gets the first page of the document
 * let page: PdfPage = document.getPage(0);
 * // Access the PDF form
 * let form: PdfForm = document.form;
 * // Create a new list box field
 * let field: PdfListBoxField = new PdfListBoxField(page, 'list1', {x: 100, y: 60, width: 100, height: 50});
 * // Add list items to the field.
 * field.addItem(new PdfListFieldItem('English', 'English'));
 * field.addItem(new PdfListFieldItem('French', 'French'));
 * field.addItem(new PdfListFieldItem('German', 'German'));
 * // Sets the selected index
 * field.selectedIndex = 2;
 * // Sets the flag indicates whether the list box allows multiple selections.
 * field.multiSelect = true;
 * // Add the field into PDF form
 * form.add(field);
 * // Save the document
 * document.save('output.pdf');
 * // Destroy the document
 * document.destroy();
 * ```
 */
var PdfListBoxField = /** @class */ (function (_super) {
    __extends(PdfListBoxField, _super);
    function PdfListBoxField(page, name, bounds, properties) {
        var _this = _super.call(this) || this;
        if (page && name && bounds) {
            _this._initialize(page, name, bounds);
        }
        if (properties) {
            if ('items' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.items)) {
                properties.items.forEach(function (item) {
                    _this.addItem(new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfListFieldItem */ .eq(item.text, item.value));
                });
            }
            if ('toolTip' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.toolTip)) {
                _this.toolTip = properties.toolTip;
            }
            if ('color' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.color)) {
                _this.color = properties.color;
            }
            if ('border' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.border)) {
                _this.border = properties.border;
            }
            if ('backColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.backColor)) {
                _this.backColor = properties.backColor;
            }
            if ('borderColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.borderColor)) {
                _this.borderColor = properties.borderColor;
            }
            if ('font' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.font)) {
                _this.font = properties.font;
            }
            if ('multiSelect' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.multiSelect)) {
                _this.multiSelect = properties.multiSelect;
            }
            if ('selectedIndex' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.selectedIndex)) {
                _this.selectedIndex = properties.selectedIndex;
            }
        }
        return _this;
    }
    /**
     * Parse an existing list box field of the PDF document.
     *
     * @private
     * @param {number} form maximum length.
     * @param {_PdfDictionary} dictionary maximum length.
     * @param {_PdfCrossReference} crossReference maximum length.
     * @param {_PdfReference} reference maximum length.
     * @returns {PdfListBoxField} List box field.
     */
    PdfListBoxField._load = function (form, dictionary, crossReference, reference) {
        var field = new PdfListBoxField();
        field._isLoaded = true;
        field._form = form;
        field._dictionary = dictionary;
        field._crossReference = crossReference;
        field._ref = reference;
        if (field._dictionary.has('Kids')) {
            field._kids = field._dictionary.get('Kids');
        }
        field._defaultIndex = 0;
        field._parsedItems = new Map();
        if (field._kidsCount > 0) {
            field._retrieveOptionValue();
        }
        return field;
    };
    /**
     * Reads the field's `Opt` array, prepares the internal `_listValues` cache, and
     * assigns display text to each widget item’s `_text`. Also updates the current
     * `_selectedIndex` from the `I` entry when available.
     *
     * @private
     * @returns {void}
     */
    PdfListBoxField.prototype._retrieveOptionValue = function () {
        if (this._dictionary.has('Opt')) {
            var options = this._dictionary.getArray('Opt');
            var itemsCount = this._kidsCount;
            var count = options.length <= itemsCount ? options.length : itemsCount;
            this._listValues = new Array(count);
            if (options && options.length > 0) {
                var index = this._dictionary.get('I');
                if (Array.isArray(index) && index.length > 0) {
                    index = index[0];
                    this._selectedIndex = index;
                }
                for (var i = 0; i < count; i++) {
                    var item = this.itemAt(i);
                    if (item) {
                        if ((0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(index) && this._listValues !== null && typeof this._listValues !== 'undefined') {
                            var value = options[i]; // eslint-disable-line
                            if (Array.isArray(value)) {
                                this._listValues[i] = value[1];
                            }
                            else {
                                this._listValues[i] = value;
                            }
                            if (i === index) {
                                item._text = this._listValues[i];
                                this._selectedIndex = i;
                            }
                            else {
                                item._text = this._listValues[i];
                            }
                        }
                        else {
                            item._text = '';
                        }
                    }
                }
            }
        }
    };
    /**
     * Creates the appearance template for the list box field ,
     * computing effective bounds , border, background,
     * and text formatting, then renders the widget content.
     *
     * @private
     * @param {PdfListFieldItem} [item] The specific widget item to render; when omitted, renders the field-level appearance.
     * @returns {PdfTemplate} The generated appearance template for the current visual state.
     */
    PdfListBoxField.prototype._createAppearance = function (item) {
        var parameter = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* ._PaintParameter */ .Bw();
        if (item) {
            var bounds = item.bounds;
            var page = item._getPage();
            if (item._isLoaded && page && typeof page.rotation !== 'undefined' && page.rotation !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) {
                parameter.bounds = this._rotateTextBox(bounds, page.size, page.rotation);
            }
            else {
                parameter.bounds = { x: 0, y: 0, width: bounds.width, height: bounds.height };
            }
            var backcolor = item.backColor;
            if (backcolor && !backcolor.isTransparent) {
                parameter.backBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(backcolor);
            }
            parameter.foreBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(item.color ? item.color : this.color);
            var border = item.border;
            if (item.borderColor) {
                parameter.borderPen = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(item.borderColor, border.width);
                (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._updateDashedBorderStyle */ .xuM)(border, parameter);
            }
            parameter.borderStyle = border.style;
            parameter.borderWidth = border.width;
            if (backcolor) {
                var shadowColor = [backcolor.r - 64, backcolor.g - 64, backcolor.b - 64];
                var color = { r: shadowColor[0] >= 0 ? shadowColor[0] : 0,
                    g: shadowColor[1] >= 0 ? shadowColor[1] : 0,
                    b: shadowColor[2] >= 0 ? shadowColor[2] : 0 };
                parameter.shadowBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(color);
            }
            if (item._enableGrouping && typeof item.rotate === 'undefined') {
                parameter.rotationAngle = 0;
            }
            else {
                parameter.rotationAngle = item.rotate;
            }
            var alignment = typeof item.textAlignment !== 'undefined' ? item.textAlignment : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.left;
            var verticalAlignment = this.multiSelect ? _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.top : _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle;
            parameter.stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(alignment, verticalAlignment);
        }
        else {
            var bounds = this.bounds;
            if (this._isLoaded &&
                this.page &&
                typeof this.page.rotation !== 'undefined' &&
                this.page.rotation !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) {
                parameter.bounds = this._rotateTextBox(bounds, this.page.size, this.page.rotation);
            }
            else {
                parameter.bounds = { x: 0, y: 0, width: bounds.width, height: bounds.height };
            }
            var backcolor = this.backColor;
            if (backcolor && !backcolor.isTransparent) {
                parameter.backBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(backcolor);
            }
            parameter.foreBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(this.color);
            var border = this.border;
            if (this.borderColor) {
                parameter.borderPen = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(this.borderColor, border.width);
                (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._updateDashedBorderStyle */ .xuM)(border, parameter);
            }
            parameter.borderStyle = border.style;
            parameter.borderWidth = border.width;
            if (backcolor) {
                var shadowColor = [backcolor.r - 64, backcolor.g - 64, backcolor.b - 64];
                var color = { r: shadowColor[0] >= 0 ? shadowColor[0] : 0,
                    g: shadowColor[1] >= 0 ? shadowColor[1] : 0,
                    b: shadowColor[2] >= 0 ? shadowColor[2] : 0 };
                parameter.shadowBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(color);
            }
            parameter.rotationAngle = this.rotationAngle;
            if (this.rotate !== null && typeof this.rotate !== 'undefined') {
                parameter.rotationAngle = this.rotate;
            }
            var alignment = typeof this.textAlignment !== 'undefined' ? this.textAlignment : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.left;
            var verticalAlignment = this.multiSelect ? _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.top : _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle;
            parameter.stringFormat = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(alignment, verticalAlignment);
        }
        parameter.required = this.required;
        var template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T(parameter.bounds, this._crossReference);
        var graphics = template.graphics;
        graphics._sw._clear();
        if (!this.required) {
            graphics._sw._beginMarkupSequence('Tx');
            graphics._initializeCoordinates();
        }
        if (this._isLoaded) {
            var font = this._obtainFont(item);
            if ((typeof font === 'undefined' || font === null) || (!this._isLoaded && font.size === 1)) {
                font = this._appearanceFont;
            }
            this._drawListBox(graphics, parameter, font, parameter.stringFormat);
        }
        else {
            if (!this._font) {
                this._font = this._defaultItemFont;
            }
            this._drawListBox(graphics, parameter, this._font, parameter.stringFormat);
        }
        if (!this.required) {
            graphics._sw._endMarkupSequence();
        }
        return template;
    };
    /**
     * Draws the list box control including background, border, clipping, selection highlight,
     * and each options text, honoring padding and rotation settings.
     *
     * @private
     * @param {PdfGraphics} graphics The graphics context used for rendering.
     * @param {_PaintParameter} [parameter] The paint parameters including bounds, colors, border, rotation, and layout.
     * @param {PdfFont} [font] The font to use for rendering list items.
     * @param {PdfStringFormat} [stringFormat] The text layout configuration (alignment and line alignment).
     * @returns {void}
     */
    PdfListBoxField.prototype._drawListBox = function (graphics, parameter, font, stringFormat) {
        if (graphics._isTemplateGraphics && parameter.required) {
            graphics.save();
            graphics._initializeCoordinates();
        }
        this._drawRectangularControl(graphics, parameter);
        if (graphics._isTemplateGraphics && parameter.required) {
            graphics.restore();
            graphics.save();
            graphics._sw._beginMarkupSequence('Tx');
            graphics._initializeCoordinates();
        }
        var options = this._options;
        var _loop_1 = function (index) {
            var item = options[index];
            var location_1 = [];
            var borderWidth = parameter.borderWidth;
            var doubleBorderWidth = 2 * borderWidth;
            var defaultPadding = 2;
            var padding = (parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.inset || parameter.borderStyle === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfBorderStyle */ .eE.beveled);
            if (padding) {
                location_1.push(2 * doubleBorderWidth);
                location_1.push((index + 2) * borderWidth + font._getHeight() * index);
            }
            else {
                location_1.push(doubleBorderWidth + defaultPadding);
                location_1.push((index + 1) * borderWidth + font._getHeight() * index + (defaultPadding - 1));
            }
            var brush = parameter.foreBrush;
            var rect = parameter.bounds;
            var width = rect.width - doubleBorderWidth;
            var rectangle = rect;
            if (padding) {
                rectangle.height -= doubleBorderWidth;
            }
            else {
                rectangle.height -= borderWidth;
            }
            graphics.setClip(rectangle, _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfFillMode */ .LA.winding);
            var selected = false;
            var selectedIndexes = this_1._dictionary.get('I');
            if (selectedIndexes !== null && typeof selectedIndexes !== 'undefined' && selectedIndexes.length > 0) {
                selectedIndexes.forEach(function (selectedIndex) {
                    selected = selected || (selectedIndex === index);
                });
            }
            if (parameter.rotationAngle === 0) {
                if (selected) {
                    var x = rect.x + borderWidth;
                    if (padding) {
                        x += borderWidth;
                        width -= doubleBorderWidth;
                    }
                    brush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc({ r: 153, g: 193, b: 218 });
                    graphics.drawRectangle({ x: x, y: location_1[1], width: width, height: font._getHeight() }, brush);
                    brush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(this_1.color ? this_1.color : { r: 0, g: 0, b: 0 });
                }
            }
            var value = void 0;
            if (item && typeof item === 'string') {
                value = item;
            }
            else {
                value = item[1] ? item[1] : item[0];
            }
            var itemTextBound = { x: location_1[0], y: location_1[1], width: width - location_1[0], height: font._getHeight() };
            if (parameter.rotationAngle > 0) {
                var state = graphics.save();
                if (parameter.rotationAngle === 90) {
                    graphics.translateTransform({ x: 0, y: graphics._size.height });
                    graphics.rotateTransform(-90);
                    var x = graphics._size.height - (rectangle.y + rectangle.height);
                    var y = rectangle.x;
                    rectangle = { x: x, y: y, width: rectangle.height + rectangle.width, height: rectangle.width };
                }
                else if (parameter.rotationAngle === 270) {
                    graphics.translateTransform({ x: graphics._size.width, y: 0 });
                    graphics.rotateTransform(-270);
                    var x = rectangle.y;
                    var y = graphics._size.width - (rectangle.x + rectangle.width);
                    rectangle = { x: x, y: y, width: rectangle.height + rectangle.width, height: rectangle.width };
                }
                else if (parameter.rotationAngle === 180) {
                    graphics.translateTransform({ x: graphics._size.width, y: graphics._size.height });
                    graphics.rotateTransform(-180);
                    var x = graphics._size.width - (rectangle.x + rectangle.width);
                    var y = graphics._size.height - (rectangle.y + rectangle.height);
                    rectangle = { x: x, y: y, width: rectangle.width, height: rectangle.height };
                }
                if (selected) {
                    var x = rect.x + borderWidth;
                    if (padding) {
                        x += borderWidth;
                        width -= doubleBorderWidth;
                    }
                    brush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc({ r: 153, g: 193, b: 218 });
                    graphics.drawRectangle({ x: x, y: location_1[1], width: width, height: font._getHeight() }, brush);
                    brush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(this_1.color ? this_1.color : { r: 0, g: 0, b: 0 });
                }
                graphics.drawString(value, font, itemTextBound, null, brush, stringFormat);
                graphics.restore(state);
            }
            else {
                graphics.drawString(value, font, itemTextBound, null, brush, stringFormat);
            }
        };
        var this_1 = this;
        for (var index = 0; index < options.length; ++index) {
            _loop_1(index);
        }
        if (graphics._isTemplateGraphics && parameter.required) {
            graphics._sw._endMarkupSequence();
            graphics.restore();
        }
    };
    /**
     * Computes an appropriate font size (height) for rendering list items so that text
     * fits within the field's width accounting for border padding based on measured
     * widths of `_listValues`.
     *
     * @private
     * @param {PdfFontFamily} fontFamily The font family used for measurement and scaling.
     * @returns {number} The resolved font size in points (capped to a maximum of 12).
     */
    PdfListBoxField.prototype._getFontHeight = function (fontFamily) {
        var itemFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfStandardFont */ .p(fontFamily, 12, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_8__/* .PdfFontStyle */ .xK.regular);
        var format = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfStringFormat */ .p(_enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfTextAlignment */ .P4.left, _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_6__/* .PdfVerticalAlignment */ .K.middle);
        var s = 0;
        if ((0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(this._listValues) && this._listValues.length > 0) {
            var max = itemFont.measureString(this._listValues[0], { width: 0, height: 0 }, format, 0, 0).width;
            for (var i = 1; i < this._listValues.length; ++i) {
                var value = itemFont.measureString(this._listValues[i], { width: 0, height: 0 }, format, 0, 0).width;
                max = (max > value) ? max : value;
            }
            s = ((12 * (this.bounds.width - 4 * this.border.width)) / max);
            s = (s > 12) ? 12 : s;
        }
        return s;
    };
    return PdfListBoxField;
}(PdfListField));

/**
 * `PdfSignatureField` class represents the signature field objects.
 * ```typescript
 * // Load an existing PDF document
 * let document: PdfDocument = new PdfDocument(data);
 * // Gets the first page of the document
 * let page: PdfPage = document.getPage(0);
 * // Access the PDF form
 * let form: PdfForm = document.form;
 * // Create a new signature field
 * let field: PdfSignatureField = new PdfSignatureField(page, 'Signature', {x: 10, y: 10, width: 100, height: 50});
 * // Add the field into PDF form
 * form.add(field);
 * // Save the document
 * document.save('output.pdf');
 * // Destroy the document
 * document.destroy();
 * ```
 */
var PdfSignatureField = /** @class */ (function (_super) {
    __extends(PdfSignatureField, _super);
    function PdfSignatureField(page, name, bounds, properties) {
        var _this = _super.call(this) || this;
        _this._rotateAngle = 0;
        /**
         * Indicates whether the field already contains a signature.
         *
         * @private
         */
        _this._isSigned = false;
        /**
         * Stores the revision number associated with the signature.
         *
         * @private
         */
        _this._revision = -1;
        /**
         * Indicates whether the signature has been verified.
         *
         * @private
         */
        _this._verified = false;
        if (page && name && bounds) {
            _this._initialize(page, name, bounds);
        }
        if (properties) {
            if ('toolTip' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.toolTip)) {
                _this.toolTip = properties.toolTip;
            }
            if ('color' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.color)) {
                _this.color = properties.color;
            }
            if ('border' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.border)) {
                _this.border = properties.border;
            }
            if ('backColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.backColor)) {
                _this.backColor = properties.backColor;
            }
            if ('borderColor' in properties && (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._isNullOrUndefined */ .i$I)(properties.borderColor)) {
                _this.borderColor = properties.borderColor;
            }
        }
        return _this;
    }
    Object.defineProperty(PdfSignatureField.prototype, "isSigned", {
        /**
         * Gets the flag to indicate whether the field is signed or not.
         *
         * @returns {boolean} Returns true if the field is signed; otherwise, false.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the loaded signature field
         * let field: PdfSignatureField = document.form.fieldAt(0) as PdfSignatureField;
         * // Get the signed status of the field
         * let isSigned: boolean = field.isSigned;
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            if (!this._isSigned) {
                this._checkSigned();
            }
            return this._isSigned;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfSignatureField.prototype, "backColor", {
        /**
         * Gets the background color of the field.
         *
         * @returns {PdfColor} R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the form field at index 0
         * let field: PdfField = document.form.fieldAt(0);
         * // Gets the background color of the field.
         * let backColor: PdfColor = field.backColor;
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        get: function () {
            return this._parseBackColor(true);
        },
        /**
         * Sets the background color of the field.
         *
         * @param {PdfColor} value Array with R, G, B color values in between 0 to 255.
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the signature field at index 0
         * let field1: PdfField = document.form.fieldAt(0);
         * // Sets the background color of the field.
         * field1.backColor = {r: 255, g: 0, b: 0};
         * // Access the signature field at index 1
         * let field2: PdfField = document.form.fieldAt(1);
         * // Sets the background color of the field to transparent.
         * field2.backColor = {r: 0, g: 0, b: 0, isTransparent: true};
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         */
        set: function (value) {
            this._updateBackColor(value, true);
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Loads a signature field from the specified dictionary and reference, binding it
     * to the owning form and cross-reference, and initializes its kids and caches.
     *
     * @private
     * @param {PdfForm} form The parent form that owns this signature field.
     * @param {_PdfDictionary} dictionary The field dictionary from which to load properties.
     * @param {_PdfCrossReference} crossReference The cross-reference table for object resolution.
     * @param {_PdfReference} reference The indirect reference identifying this field.
     * @returns {PdfSignatureField} The initialized signature field instance in a loaded state.
     */
    PdfSignatureField._load = function (form, dictionary, crossReference, reference) {
        var field = new PdfSignatureField();
        field._isLoaded = true;
        field._form = form;
        field._dictionary = dictionary;
        field._crossReference = crossReference;
        field._ref = reference;
        if (field._dictionary.has('Kids')) {
            field._kids = field._dictionary.get('Kids');
        }
        field._defaultIndex = 0;
        field._parsedItems = new Map();
        return field;
    };
    /**
     * Gets the signature associated with the PDF signature field.
     *
     * ```typescript
     * // Load the document
     * let document: PdfDocument = new PdfDocument(data);
     * // Gets the first page of the document
     * let page: PdfPage = document.getPage(0);
     * // Access the PDF form
     * let form: PdfForm = document.form;
     * // Gets the signature field
     * let field: PdfSignatureField = form.fieldAt(0) as PdfSignatureField;
     * // Gets the PDF signature
     * let signature: PdfSignature = field.getSignature();
     * // Gets the signature options
     * let options: PdfSignatureOptions = signature.getSignatureOptions();
     * // Gets the cryptographic standard of the signature
     * let cryptographicStandard: CryptographicStandard = options.cryptographicStandard;
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @returns {PdfSignature} - The signature instance.
     */
    PdfSignatureField.prototype.getSignature = function () {
        if (!this._signature && this._dictionary.has('V')) {
            this._signature = this._crossReference._document._getSignature(this._dictionary.get('V'), this);
        }
        return this._signature;
    };
    /**
     * Sets the signature for the PDF signature field.
     *
     * ```typescript
     * // Load the document
     * let document: PdfDocument = new PdfDocument(data);
     * // Gets the first page of the document
     * let page: PdfPage = document.getPage(0);
     * // Access the PDF form
     * let form: PdfForm = document.form;
     * // Create a new signature field
     * let field: PdfSignatureField = new PdfSignatureField(page, 'Signature', {x: 10, y: 10, width: 100, height: 50});
     * // Create a new signature using PFX data and private key
     * const sign: PdfSignature = PdfSignature.create(certData, password, { cryptographicStandard: CryptographicStandard.cms, digestAlgorithm: DigestAlgorithm.sha256 });
     * // Sets the signature to the field
     * field.setSignature(sign);
     * // Add the field into PDF form
     * form.add(field);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {PdfSignature} signature - The signature to assign to the field.
     * @returns {void} Nothing.
     */
    PdfSignatureField.prototype.setSignature = function (signature) {
        if (this._crossReference) {
            if (this._widgetAnnot && this._widgetAnnot.bounds) {
                signature._bounds = this._widgetAnnot.bounds;
            }
            if (this._page) {
                signature._page = this._page;
            }
            var form = this._crossReference._document.form;
            form._signatureFlag = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._SignatureFlag */ .Cv.signatureExists | _enumerator__WEBPACK_IMPORTED_MODULE_3__/* ._SignatureFlag */ .Cv.appendOnly;
            signature._signatureField = this;
            signature._signatureDictionary = signature._createDictionary(this._crossReference._document, signature);
            this._signature = signature;
            var ref = this._crossReference._getNextReference();
            this._crossReference._cacheMap.set(ref, signature._signatureDictionary._dictionary);
            signature._reference = ref;
            signature._signatureDictionary._dictionary._isSignature = true;
            this._crossReference._signature = signature._signatureDictionary;
            this._dictionary.update('V', ref);
            this._dictionary.update('Ff', 0);
            this._crossReference._signatureCollection.push(signature);
        }
    };
    /**
     * Gets the appearance of the PDF signature field.
     *
     * ```typescript
     * // Load the document
     * let document: PdfDocument = new PdfDocument(data);
     * // Gets the first page of the document
     * let page: PdfPage = document.getPage(0);
     * // Access the PDF form
     * let form: PdfForm = document.form;
     * // Create a new signature field
     * let field: PdfSignatureField = new PdfSignatureField(page, 'Signature', {x: 10, y: 10, width: 100, height: 50});
     * // Create a new signature using PFX data and private key
     * const sign: PdfSignature = PdfSignature.create(certData, password, { cryptographicStandard: CryptographicStandard.cms, digestAlgorithm: DigestAlgorithm.sha256 });
     * // Sets the signature to the field
     * field.setSignature(sign);
     * // Gets the field Appearance
     * let appearance = field.getAppearance();
     * // Add the field into PDF form
     * form.add(field);
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @returns {PdfAppearance} - The appearance of the PDF signature field.
     */
    PdfSignatureField.prototype.getAppearance = function () {
        if (this._isLoaded) {
            return null;
        }
        if (!this._appearance) {
            var nativeRectangle = { x: 0, y: 0, width: this.bounds.width, height: this.bounds.height };
            this._appearance = new _annotations_pdf_appearance__WEBPACK_IMPORTED_MODULE_9__/* .PdfAppearance */ .v(nativeRectangle, this._widgetAnnot);
            this._appearance.normal = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T(nativeRectangle, this._crossReference);
        }
        return this._appearance;
    };
    /**
     * Gets the revision index of the PDF signature field.
     *
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data);
     * // Access the PDF form
     * let form: PdfForm = document.form;
     * // Gets the signature field
     * let signature: PdfSignatureField = form.fieldAt(0) as PdfSignatureField;
     * // Gets the revision number associated with the signature field
     * let revision: number = signature.getRevision();
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @returns {number} - The revision index of the signature.
     */
    PdfSignatureField.prototype.getRevision = function () {
        if (this.isSigned && this._revision === -1) {
            this._revision = this._getSignedRevision();
        }
        return this._revision;
    };
    /* eslint-disable */
    /**
     * Initializes the signature field on the specified page with the given name and bounds,
     * creating its dictionary, reference, default font, and the initial widget item.
     *
     * @private
     * @param {PdfPage} page The page on which the signature field is created.
     * @param {string} name The field name to assign to the signature field.
     * @param {{x: number, y: number, width: number, height: number}} bounds The field bounds in page coordinates. // eslint-disable-line
     * @returns {void}
     */
    PdfSignatureField.prototype._initialize = function (page, name, bounds) {
        this._crossReference = page._crossReference;
        this._page = page;
        this._name = name;
        this._dictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference);
        this._ref = this._crossReference._getNextReference();
        this._crossReference._cacheMap.set(this._ref, this._dictionary);
        this._dictionary.objId = this._ref.toString();
        this._dictionary.update('FT', _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG.get('Sig'));
        this._dictionary.update('T', name);
        this._defaultIndex = 0;
        this._initializeFont(this._defaultFont);
        this._createItem(bounds);
    };
    /**
     * Creates and adds the signature field’s primary widget annotation using the provided bounds,
     * sets up appearance-related entries (`MK`, `BC`, `BG`, `DA`), and adds it to the Kids array.
     *
     * @private
     * @param {{x: number, y: number, width: number, height: number}} bounds The widget bounds in page coordinates.
     * @returns {void}
     */
    PdfSignatureField.prototype._createItem = function (bounds) {
        this._widgetAnnot = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfWidgetAnnotation */ .Qf();
        this._widgetAnnot._create(this._page, bounds, this);
        this._widgetAnnot._dictionary.update('MK', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP(this._crossReference));
        this._widgetAnnot._mkDictionary.update('BC', [0, 0, 0]);
        this._widgetAnnot._mkDictionary.update('BG', [1, 1, 1]);
        this._widgetAnnot._dictionary.update('DA', this._fontName + " 8 Tf 0 0 0 rg");
        this._addToKid(this._widgetAnnot);
    };
    /* eslint-enable */
    /**
     * Finalizes the signature field after updates by generating or attaching appearances,
     * handling signature locking if required, and optionally flattening the field to static content.
     *
     * @private
     * @param {boolean} [isFlatten=false] When `true`, flattens appearances into the page content.
     * @returns {void}
     */
    PdfSignatureField.prototype._doPostProcess = function (isFlatten) {
        if (isFlatten === void 0) { isFlatten = false; }
        if (this._signature && this._signature._isLocked &&
            !this._signature._certify && !this._signature._signed) {
            this._signature._lockSignature();
        }
        var needAppearance = this._setAppearance || this._form._setAppearance ||
            (this._signature && this._signature._enabledValiadtionAppearance);
        if (isFlatten || needAppearance || this._appearance) {
            var count = this._kidsCount;
            if (count > 0) {
                for (var i = 0; i < count; i++) {
                    var item = this.itemAt(i);
                    if (this._appearance || (this._signature && this._signature._enabledValiadtionAppearance)) {
                        if (this._signature && this._signature._enabledValiadtionAppearance && !this._appearance) {
                            this._appearance = this.getAppearance();
                        }
                        var template = this._appearance.normal;
                        this._rotateAngle = this._widgetAnnot._getRotationAngle();
                        (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._setMatrix */ .nI0)(template, this.rotate);
                        var dictionary = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP();
                        template._content.dictionary._updated = true;
                        var reference = this._crossReference._getNextReference();
                        this._crossReference._cacheMap.set(reference, template._content);
                        template._content.reference = reference;
                        dictionary.set('N', reference);
                        dictionary._updated = true;
                        this._widgetAnnot._dictionary.set('AP', dictionary);
                    }
                    else if (item && item._dictionary && (needAppearance || (isFlatten && !item._dictionary.has('AP')))) {
                        var template = this._createAppearance(item, isFlatten);
                        this._addAppearance(item._dictionary, template, 'N');
                    }
                }
            }
        }
        if (isFlatten) {
            var count = this._kidsCount;
            if (count > 0) {
                var firstItemTemplate = void 0;
                for (var i = 0; i < count; i++) {
                    var item = this.itemAt(i);
                    if (item && item._dictionary) {
                        var page = item.page;
                        if (page) {
                            if (!firstItemTemplate && i === 0) {
                                firstItemTemplate = this._getItemTemplate(item._dictionary);
                            }
                            if (this._appearance) {
                                firstItemTemplate = this._appearance.normal;
                            }
                            this._flattenSignature(item._dictionary, page, item.bounds, firstItemTemplate);
                        }
                    }
                }
            }
            else {
                this._flattenSignature(this._dictionary, this.page, this.bounds);
            }
        }
    };
    /**
     * Builds a visual appearance template for the signature widget, applying border, background,
     * colors, and rotation. When flattening, fills background if specified.
     *
     * @private
     * @param {PdfWidgetAnnotation} widget The signature widget for which to create the appearance.
     * @param {boolean} isFlatten Indicates whether the appearance is being created for flattening.
     * @returns {PdfTemplate} The generated appearance template for the widget.
     */
    PdfSignatureField.prototype._createAppearance = function (widget, isFlatten) {
        var bounds = widget.bounds;
        var template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T([0, 0, bounds.width, bounds.height], this._crossReference);
        (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._setMatrix */ .nI0)(template, null);
        template._writeTransformation = false;
        var graphics = template.graphics;
        var parameter = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_1__/* ._PaintParameter */ .Bw();
        parameter.bounds = { x: 0, y: 0, width: bounds.width, height: bounds.height };
        var backcolor = widget.backColor;
        if (isFlatten && backcolor && !backcolor.isTransparent) {
            parameter.backBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(backcolor);
        }
        parameter.foreBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(widget.color);
        var border = widget.border;
        if (widget.borderColor) {
            parameter.borderPen = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfPen */ .Qj(widget.borderColor, border.width);
        }
        parameter.borderWidth = border.width;
        parameter.borderStyle = border.style;
        if (backcolor) {
            var shadowColor = [backcolor.r - 64, backcolor.g - 64, backcolor.b - 64];
            var color = { r: shadowColor[0] >= 0 ? shadowColor[0] : 0,
                g: shadowColor[1] >= 0 ? shadowColor[1] : 0,
                b: shadowColor[2] >= 0 ? shadowColor[2] : 0 };
            parameter.shadowBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfBrush */ .Dc(color);
        }
        parameter.rotationAngle = widget.rotate;
        graphics.save();
        graphics._initializeCoordinates();
        this._drawRectangularControl(graphics, parameter);
        graphics.restore();
        return template;
    };
    /* eslint-disable */
    /**
     * Draws the signature appearance onto the specified page at the given bounds, using the
     * widget or field appearance stream (`AP`) if present, or a provided template.
     *
     * @private
     * @param {_PdfDictionary} dictionary The widget or field dictionary containing appearance entries.
     * @param {PdfPage} page The page on which to draw the signature appearance.
     * @param {{x: number, y: number, width: number, height: number}} bounds The drawing bounds on the page.
     * @param {PdfTemplate} [signatureTemplate] Optional predefined appearance template to use when `AP` is absent.
     * @returns {void}
     */
    PdfSignatureField.prototype._flattenSignature = function (dictionary, page, bounds, signatureTemplate) {
        var template;
        if (dictionary.has('AP')) {
            var appearanceDictionary = dictionary.get('AP');
            if (appearanceDictionary && appearanceDictionary.has('N')) {
                var appearanceStream = appearanceDictionary.get('N');
                var reference = appearanceDictionary.getRaw('N');
                if (reference && appearanceStream) {
                    appearanceStream.reference = reference;
                }
                if (appearanceStream) {
                    if (signatureTemplate) {
                        template = signatureTemplate;
                    }
                    else {
                        template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T(appearanceStream, this._crossReference);
                    }
                    if (template && page) {
                        var graphics = page.graphics;
                        var state = graphics.save();
                        if (this.isSigned) {
                            template._isSignature = true;
                        }
                        if (page.rotation !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) {
                            var newGraphics = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfGraphics */ .gR(graphics._size, graphics._sw._stream, graphics._crossReference, page);
                            newGraphics.drawTemplate(template, this._calculateTemplateBounds(bounds, page, template, newGraphics));
                        }
                        else {
                            graphics.drawTemplate(template, bounds);
                        }
                        graphics.restore(state);
                    }
                }
            }
        }
        else if (signatureTemplate && page) {
            template = signatureTemplate;
            var graphics = page.graphics;
            var state = graphics.save();
            if (page.rotation !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfRotationAngle */ .Gd.angle0) {
                var newGraphics = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_7__/* .PdfGraphics */ .gR(graphics._size, graphics._sw._stream, graphics._crossReference, page);
                newGraphics.drawTemplate(template, this._calculateTemplateBounds(bounds, page, template, newGraphics));
            }
            else {
                graphics.drawTemplate(template, bounds);
            }
            graphics.restore(state);
        }
    };
    /**
     * Computes transformed template bounds for the current page rotation, applying
     * the appropriate translate/rotate transforms to the graphics context.
     *
     * @private
     * @param {{x: number, y: number, width: number, height: number}} bounds The original widget bounds.
     * @param {PdfPage} page The page whose rotation and size influence the transformed bounds.
     * @param {PdfTemplate} template The template being drawn (used for size/transform).
     * @param {PdfGraphics} graphics The graphics context to which transforms are applied.
     * @returns {{x: number, y: number, width: number, height: number}} The adjusted bounds after transformation.
     */
    PdfSignatureField.prototype._calculateTemplateBounds = function (bounds, page, template, graphics) {
        var x = bounds.x;
        var y = bounds.y;
        if (page) {
            var graphicsRotation = this._obtainGraphicsRotation(page.graphics._matrix);
            if (graphicsRotation === 90) {
                graphics.translateTransform({ x: template._size.height, y: 0 });
                graphics.rotateTransform(90);
                x = bounds.x;
                y = -(page._size.height - bounds.y - bounds.height);
            }
            else if (graphicsRotation === 180) {
                graphics.translateTransform({ x: template._size.width, y: template._size.height });
                graphics.rotateTransform(180);
                x = -(page._size.width - (bounds.x + template._size.width));
                y = -(page._size.height - bounds.y - template._size.height);
            }
            else if (graphicsRotation === 270) {
                graphics.translateTransform({ x: 0, y: template._size.width });
                graphics.rotateTransform(270);
                if (page._size.width > page._size.height && template._content && template._content.dictionary && template._content.dictionary.has('Matrix')) {
                    var matrix = template._content.dictionary.get('Matrix');
                    if (matrix[1] === -1 && matrix[2] === 1) {
                        x = -(page._size.width - bounds.x - template.size.width);
                        y = bounds.y - bounds.height;
                    }
                    else {
                        x = -(page._size.width - bounds.x - bounds.width);
                        y = bounds.y + bounds.x + template._size.width;
                        return { x: x, y: y, width: bounds.height, height: bounds.width };
                    }
                }
                else {
                    x = -(page._size.width - bounds.x - bounds.width);
                    y = bounds.y;
                }
            }
        }
        return { x: x, y: y, width: bounds.width, height: bounds.height };
    };
    /* eslint-enable */
    /**
     * Determines the effective rotation angle (0/90/180/270) of the graphics context
     * based on the provided transformation matrix.
     *
     * @private
     * @param {_PdfTransformationMatrix} matrix The transformation matrix of the graphics context.
     * @returns {number} The normalized rotation angle in degrees.
     */
    PdfSignatureField.prototype._obtainGraphicsRotation = function (matrix) {
        var angle = Math.round(Math.atan2(matrix._matrix._elements[2], matrix._matrix._elements[0]) * 180 / Math.PI);
        switch (angle) {
            case -90:
                angle = 90;
                break;
            case -180:
                angle = 180;
                break;
            case 90:
                angle = 270;
                break;
        }
        return angle;
    };
    /**
     * Retrieves the normal appearance template from the given dictionarys `AP` entry,
     * if present, and binds its reference.
     *
     * @private
     * @param {_PdfDictionary} dictionary The widget or field dictionary to read the appearance from.
     * @returns {PdfTemplate} The extracted appearance template, or `undefined` if not available.
     */
    PdfSignatureField.prototype._getItemTemplate = function (dictionary) {
        var template;
        if (dictionary && dictionary.has('AP')) {
            var appearanceDictionary = dictionary.get('AP');
            if (appearanceDictionary && appearanceDictionary.has('N')) {
                var appearanceStream = appearanceDictionary.get('N');
                var reference = appearanceDictionary.getRaw('N');
                if (reference) {
                    appearanceStream.reference = reference;
                }
                if (appearanceStream) {
                    template = new _graphics_pdf_template__WEBPACK_IMPORTED_MODULE_5__/* .PdfTemplate */ .T(appearanceStream, this._crossReference);
                }
            }
        }
        return template;
    };
    /**
     * Checks the field dictionary for a populated `V` entry to determine if the signature
     * has been applied and updates the internal signed state.
     *
     * @private
     * @returns {void}
     */
    PdfSignatureField.prototype._checkSigned = function () {
        if (this._dictionary && this._dictionary.has('V')) {
            var dictionary = this._dictionary.get('V');
            if (dictionary !== null && typeof dictionary !== 'undefined' && dictionary.size > 0) {
                this._isSigned = true;
            }
        }
    };
    /**
     * Gets the document revision associated with the signed byte range.
     *
     * @returns {number} The signed revision number; otherwise, -1 if the revision cannot be determined.
     * @private
     */
    PdfSignatureField.prototype._getSignedRevision = function () {
        var signatureDictionary = this._dictionary.get('V');
        var range = signatureDictionary.getArray('ByteRange');
        var start = range[0] + range[1];
        var end = range[2] + range[3];
        var revision = -1;
        if (this._crossReference && this._crossReference._document) {
            var eofOffsets = this._crossReference._document.getRevisions();
            if (eofOffsets && Array.isArray(eofOffsets) && eofOffsets.length > 0) {
                for (var i = 0; i < eofOffsets.length; i++) {
                    var offset = eofOffsets[i];
                    if (offset > start && offset === end) {
                        revision = i + 1;
                        break;
                    }
                }
            }
        }
        return revision;
    };
    /**
     * Validates the digital signature and returns the validation result.
     *
     * ```typescript
     * // Load the signed PDF document
     * const document: PdfDocument = new PdfDocument(data);
     * // Access the signature field
     * const field: PdfSignatureField = document.form.fieldAt(0) as PdfSignatureField;
     * // Validate the signature
     * const result: PdfSignatureValidationResult = field.validateSignature();
     * // Check the validation status
     * const isSignatureValid: boolean = result.isSignatureValid;
     * const signatureStatus: SignatureStatus = result.signatureStatus;
     * // Access revocation information
     * const revocationStatus: RevocationStatus = result.revocationResult.ocspRevocationStatus;
     * // Access signer certificates
     * const certificates: PdfSignerCertificate[] = result.signerCertificates;
     * // Destroy the document
     * document.destroy();
     * ```
     *
     * @param {PdfSignatureValidationOptions} [options] The options that control signature validation behavior.
     * @returns {PdfSignatureValidationResult} The result containing signature validity, certificate validation status, revocation information, and any validation errors.
     */
    PdfSignatureField.prototype.validateSignature = function (options) {
        (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_17__.initializeTelemetryFeature)('Signature Validation', 'PDFLibrary');
        var result = {
            cryptographicStandard: undefined,
            digestAlgorithm: undefined,
            isDocumentModified: false,
            validityAtCurrentTime: false,
            validityAtSignedTime: false,
            validityAtTimestampTime: false,
            isCertifiedSignature: false,
            documentPermissions: _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.forbidChanges,
            revocationResult: undefined,
            ltvVerificationInformation: {
                isCrlEmbedded: false,
                isLtvEmbedded: false,
                isOcspEmbedded: false
            },
            signatureAlgorithm: '',
            signatureName: '',
            signatureStatus: _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.unknown,
            validationErrorMessages: [],
            timestampInformation: {
                isDocumentTimestamp: false,
                isValid: false,
                timestampTime: new Date(0),
                timestampPolicyId: '',
                certificate: undefined,
                signerCertificates: undefined
            },
            isSignatureValid: false,
            signerCertificates: []
        };
        try {
            if (!this._signature) {
                this._signature = this.getSignature();
                this._isSigned = true;
            }
            var revocationValidationType = options && options.revocationValidationType ?
                options.revocationValidationType : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationType */ .xQ.ocspAndCrl;
            var validateRevocation = revocationValidationType !== _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationType */ .xQ.none;
            if (this._signature && !this._cmsSigner) {
                this._cmsSigner = this._signature._signatureDictionary._cmsSigner;
            }
            this._trustedRoots = [];
            if (options && options.trustedCertificates && options.trustedCertificates.length > 0) {
                for (var i = 0; i < options.trustedCertificates.length; i++) {
                    var der = options.trustedCertificates[i];
                    if (!(der instanceof Uint8Array) || der.length === 0) {
                        continue;
                    }
                    var certPassword = (options.passwords && options.passwords[i] !== undefined)
                        ? options.passwords[i]
                        : '';
                    var extracted = this._signature._signatureDictionary._extractTrustedCertsFromBytes(der, certPassword); // eslint-disable-line
                    for (var _i = 0, extracted_1 = extracted; _i < extracted_1.length; _i++) {
                        var cert = extracted_1[_i];
                        this._trustedRoots.push(cert);
                    }
                }
            }
            if (!this._verified) {
                this._verified = true;
                this._revocationValidationType = revocationValidationType;
                this._validateRevocation = validateRevocation;
            }
            var innerResult = this._validateSignature(revocationValidationType, validateRevocation, options && options.ocspExternalData, options && options.crlExternalData);
            if (innerResult) {
                Object.assign(result, innerResult);
            }
            if (this._trustedRoots.length > 0) {
                var embedded = this._getEmbeddedCertificates(); // eslint-disable-line
                if (!embedded || embedded.length === 0) {
                    result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.invalid;
                    result.validationErrorMessages.push('Signer certificate not found in signature.');
                    return result;
                }
                var signedDate = this._signature.getSignedDate();
                var trustedVerification = this._validateCertificateWithCollection(embedded, this._trustedRoots, signedDate, result);
                if (trustedVerification && result.signatureStatus === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.unknown) {
                    result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.valid;
                }
                else if (!trustedVerification) {
                    result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.invalid;
                    result.validationErrorMessages.push('Cannot be verified against the trusted certificate store or the certificate chain.');
                }
            }
        }
        catch (e) {
            result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.invalid;
            result.validationErrorMessages.push(e && e.message ? e.message : 'Unknown error during signature validation.');
        }
        return result;
    };
    /**
     * Retrieves the certificates embedded in the CMS signature.
     *
     * @returns {any[]} The collection of embedded certificates; otherwise, undefined if no certificates are available.
     * @private
     */
    PdfSignatureField.prototype._getEmbeddedCertificates = function () {
        if (this._cmsSigner && this._cmsSigner._certificates && this._cmsSigner._certificates.length > 0) {
            return this._cmsSigner._certificates;
        }
        return undefined;
    };
    /**
     * Retrieves the signing certificate from the collection of embedded certificates.
     *
     * @param {any[]} embedded The collection of embedded certificates.
     * @returns {any} The signing certificate; otherwise, undefined if no certificate is available.
     * @private
     */
    PdfSignatureField.prototype._getSignerCertificate = function (embedded) {
        if (embedded && embedded.length > 0) {
            return embedded[0];
        }
        return undefined;
    };
    /**
     * Validates the embedded CMS certificates against a collection of trusted root certificates,
     * mirroring the .NET ValidateCertificateWithCollection logic.
     *
     * @private
     * @param {any[]} embedded The embedded certificates from the CMS signature.
     * @param {any[]} trustedRoots The trusted root certificates provided by the caller.
     * @param {Date} signDate The date at which the signature was signed.
     * @param {PdfSignatureValidationResult} signatureResult The result object to append errors to.
     * @returns {boolean} `true` if any embedded certificate is verified by a trusted root; otherwise `false`.
     */
    PdfSignatureField.prototype._validateCertificateWithCollection = function (embedded, trustedRoots, signDate, signatureResult) {
        if (!embedded || embedded.length === 0 || !trustedRoots || trustedRoots.length === 0) {
            return false;
        }
        for (var i = 0; i < embedded.length; i++) {
            var cert = embedded[i]; // eslint-disable-line
            for (var _i = 0, trustedRoots_1 = trustedRoots; _i < trustedRoots_1.length; _i++) {
                var rootCert = trustedRoots_1[_i];
                if (this._isCertificateTimeValid(rootCert, signDate) &&
                    this._verifyCertificateSignature(cert, rootCert)) {
                    return true;
                }
            }
            var verifiedByChain = false;
            for (var j = 0; j < embedded.length; j++) {
                if (j !== i) {
                    var certNext = embedded[j]; // eslint-disable-line
                    if (this._verifyCertificateSignature(cert, certNext)) {
                        verifiedByChain = true;
                        break;
                    }
                }
            }
            if (!verifiedByChain && i === embedded.length - 1) {
                signatureResult.validationErrorMessages.push('Cannot be verified against the KeyStore or the certificate chain');
            }
        }
        return false;
    };
    /**
     * Builds and validates a certificate chain from the signing certificate to a trusted root certificate.
     *
     * @param {any} leaf The signing certificate from which to start chain validation.
     * @param {any[]} intermediates The intermediate certificates used to build the certificate chain.
     * @param {any[]} roots The trusted root certificates used as trust anchors.
     * @param {Date} validationTime The date and time at which certificate validity should be evaluated.
     * @returns {object} An object containing the trust result,
     * the constructed certificate chain, and a failure reason when validation is unsuccessful.
     * @private
     */
    PdfSignatureField.prototype._buildAndValidateCertificateChain = function (leaf, intermediates, // eslint-disable-line
    roots, validationTime) {
        var _this = this;
        var pool = intermediates.concat(roots); // eslint-disable-line
        var chain = [leaf]; // eslint-disable-line
        var keyUsage = leaf._keyUsage;
        var allowsSigning = keyUsage ? (keyUsage[0] === true || keyUsage[1] === true) : true;
        if (!allowsSigning) {
            return { trusted: false, chain: chain, failureReason: 'Signer keyUsage does not allow digital signing.' };
        }
        if (!this._isCertificateTimeValid(leaf, validationTime)) {
            return { trusted: false, chain: chain, failureReason: 'Signer certificate is expired or not yet valid.' };
        }
        var current = leaf; // eslint-disable-line
        while (!this._isSelfSigned(current)) {
            var issuer = this._findIssuer(current, pool); // eslint-disable-line
            if (!issuer) {
                return { trusted: false, chain: chain, failureReason: 'Issuer certificate not found.' };
            }
            var ok = this._verifyCertificateSignature(current, issuer);
            if (!ok) {
                return { trusted: false, chain: chain, failureReason: 'Certificate signature verification failed.' };
            }
            if (!this._isCertificateTimeValid(issuer, validationTime)) {
                return { trusted: false, chain: chain, failureReason: 'Issuer certificate is expired or not yet valid.' };
            }
            chain.push(issuer);
            current = issuer;
        }
        var root = current; // eslint-disable-line
        var anchored = roots.some(function (r) { return _this._sameCertificate(r, root); }); // eslint-disable-line
        if (!anchored) {
            return { trusted: false, chain: chain, failureReason: 'Chain terminates at an untrusted root.' };
        }
        if (!this._verifyCertificateSignature(root, root)) {
            return { trusted: false, chain: chain, failureReason: 'Root certificate self-signature invalid.' };
        }
        return { trusted: true, chain: chain };
    };
    PdfSignatureField.prototype._findIssuer = function (child, pool) {
        var _this = this;
        var akiKeyId = this._tryGetAuthorityKeyIdentifier(child);
        if (akiKeyId) {
            var match = pool.find(function (c) { return (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesEqual */ .NXO)(_this._tryGetSubjectKeyIdentifier(c), akiKeyId); }); // eslint-disable-line
            if (match) {
                return match;
            }
        }
        var childSigned = child._structure._getSignedCertificate();
        var issuerDn = childSigned._issuer; // eslint-disable-line
        var candidates = pool.filter(function (c) {
            if (!c) {
                return false;
            }
            var signed;
            try {
                signed = c._structure._getSignedCertificate();
            }
            catch (_a) {
                return false;
            }
            if (!signed || !signed._subject) {
                return false;
            }
            return _this._areDistinguishedNamesEqual(issuerDn, signed._subject);
        });
        if (candidates.length === 0) {
            return null;
        }
        var sigBytes = child._structure._getSignatureValue();
        var kSig = sigBytes.length;
        var ordered = candidates.sort(function (a, b) {
            var kA = (a._getPublicKey()._modulus instanceof Uint8Array) ? a._getPublicKey()._modulus.length : 0; // eslint-disable-line
            var kB = (b._getPublicKey()._modulus instanceof Uint8Array) ? b._getPublicKey()._modulus.length : 0; // eslint-disable-line
            var da = Math.abs(kA - kSig);
            var db = Math.abs(kB - kSig);
            return da - db;
        });
        for (var _i = 0, ordered_1 = ordered; _i < ordered_1.length; _i++) {
            var cand = ordered_1[_i];
            if (this._verifyCertificateSignature(child, cand)) {
                return cand;
            }
        }
        return null;
    };
    /**
     * Maps a certificate signature algorithm OID to its corresponding hash algorithm name.
     *
     * @param {string} oid The object identifier (OID) of the certificate signature algorithm.
     * @returns {'SHA1' | 'SHA256' | 'SHA384' | 'SHA512'} The corresponding hash algorithm name; otherwise, null if the OID is not supported.
     * @private
     */
    PdfSignatureField.prototype._mapCertificateSigAlgOidToHash = function (oid) {
        switch (oid) {
            case '1.2.840.113549.1.1.5':
                return 'SHA1';
            case '1.2.840.113549.1.1.11':
                return 'SHA256';
            case '1.2.840.113549.1.1.12':
                return 'SHA384';
            case '1.2.840.113549.1.1.13':
                return 'SHA512';
            default:
                return null;
        }
    };
    /**
     * Verifies that a certificate was signed by the specified issuer certificate.
     *
     * @param {any} child The certificate whose signature is to be verified.
     * @param {any} issuer The issuer certificate containing the public key used for verification.
     * @returns {boolean} true if the certificate signature is valid; otherwise, false.
     * @private
     */
    PdfSignatureField.prototype._verifyCertificateSignature = function (child, issuer) {
        var structure = child._structure;
        var algoOid = structure._getSignatureAlgorithmOid();
        var hashName = this._mapCertificateSigAlgOidToHash(algoOid);
        if (!hashName) {
            return false;
        }
        var tbs = child._getTobeSignedCertificate();
        var signature = structure._getSignatureValue();
        if (!signature || signature.length === 0) {
            return false;
        }
        var pubParam = issuer._getPublicKey(false);
        if (!(pubParam instanceof _security_digital_signature_x509_x509_cipher_handler__WEBPACK_IMPORTED_MODULE_13__/* ._PdfRonCipherParameter */ .f)) {
            return false;
        }
        var icp = this._toICipherParam(pubParam);
        return this._cmsSigner._verifyRsaPkcs1Signature(hashName, tbs, signature, icp);
    };
    /**
     * Determines whether the specified certificate is valid at the given date and time.
     *
     * @param {any} cert The certificate whose validity period is to be checked.
     * @param {Date} at The date and time against which the certificate validity is evaluated.
     * @returns {boolean} true if the certificate is valid at the specified time; otherwise, false.
     * @private
     */
    PdfSignatureField.prototype._isCertificateTimeValid = function (cert, at) {
        var signed = cert._structure._getSignedCertificate();
        var validFrom = signed._startDate && typeof signed._startDate._toDate === 'function'
            ? signed._startDate._toDate()
            : undefined;
        var validTo = signed._endDate && typeof signed._endDate._toDate === 'function'
            ? signed._endDate._toDate()
            : undefined;
        if (!validFrom || !validTo) {
            return false;
        }
        return at.getTime() >= validFrom.getTime() && at.getTime() <= validTo.getTime();
    };
    /**
     * Determines whether the specified certificate is self-signed.
     *
     * @param {any} cert The certificate to evaluate.
     * @returns {boolean} true if the certificate is self-signed and its signature is valid; otherwise, false.
     * @private
     */
    PdfSignatureField.prototype._isSelfSigned = function (cert) {
        var signed = cert._structure._getSignedCertificate();
        var subject = signed._subject; // eslint-disable-line
        var issuer = signed._issuer; // eslint-disable-line
        var dnEqual = this._areDistinguishedNamesEqual(subject, issuer);
        if (!dnEqual) {
            return false;
        }
        return this._verifyCertificateSignature(cert, cert);
    };
    /**
     * Determines whether two certificates represent the same certificate.
     *
     * @param {any} a The first certificate to compare.
     * @param {any} b The second certificate to compare.
     * @returns {boolean} true if the certificates are identical; otherwise, false.
     * @private
     */
    PdfSignatureField.prototype._sameCertificate = function (a, b) {
        var derA = a._getEncoded();
        var derB = b._getEncoded();
        if ((0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesEqual */ .NXO)(derA, derB)) {
            return true;
        }
        var sa = a._structure._getSignedCertificate();
        var sb = b._structure._getSignedCertificate();
        var serialA = sa._serialNumber;
        var serialB = sb._serialNumber;
        var sameDn = this._areDistinguishedNamesEqual(sa._subject, sb._subject);
        var sameSerial = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesEqual */ .NXO)(serialA, serialB);
        return sameDn && sameSerial;
    };
    /**
     * Retrieves the Authority Key Identifier (AKI) from the specified certificate.
     *
     * @param {any} cert The certificate from which to retrieve the Authority Key Identifier.
     * @returns {Uint8Array} The Authority Key Identifier value; otherwise, null if the extension is not present or cannot be parsed.
     * @private
     */
    PdfSignatureField.prototype._tryGetAuthorityKeyIdentifier = function (cert) {
        var exts = cert._getExtensions();
        if (exts) {
            var akiOid = exts._authorityKeyIdentifier;
            var ext = exts._getExtension(akiOid);
            if (!ext || !ext._value) {
                return null;
            }
            var inner = this._unwrapExtensionValue(ext._value);
            if (!inner) {
                return null;
            }
            var seq = void 0;
            try {
                seq = inner._getSequence();
            }
            catch (_a) {
                var nested = new _security_digital_signature_asn1_unique_encoding_element__WEBPACK_IMPORTED_MODULE_15__/* ._PdfUniqueEncodingElement */ .U();
                var innerVal = inner._getValue ? inner._getValue() : new Uint8Array(0); // eslint-disable-line
                nested._fromBytes(innerVal);
                seq = nested._getSequence();
            }
            if (seq && seq.length > 0) {
                for (var _i = 0, seq_1 = seq; _i < seq_1.length; _i++) {
                    var el = seq_1[_i];
                    var isTaggedFn = el._isTagged(); // eslint-disable-line
                    if (typeof isTaggedFn === 'function' && isTaggedFn.call(el)) {
                        var tagNo = -1;
                        var getTagNo = el._getTagNumber; // eslint-disable-line
                        if (typeof getTagNo === 'function') {
                            tagNo = getTagNo.call(el);
                        }
                        if (tagNo === 0) {
                            var kid = null;
                            var getValue = el._getValue(); // eslint-disable-line
                            if (typeof getValue === 'function') {
                                kid = getValue.call(el);
                            }
                            if (kid && kid.length > 0) {
                                return kid;
                            }
                        }
                    }
                }
            }
            return null;
        }
        return null;
    };
    /**
     * Extracts and decodes the inner ASN.1 value from a certificate extension.
     *
     * @param {_PdfAbstractSyntaxElement} extValue The encoded extension value to unwrap.
     * @returns {_PdfAbstractSyntaxElement} The decoded ASN.1 element contained within the extension value; otherwise, undefined if the value is empty.
     * @private
     */
    PdfSignatureField.prototype._unwrapExtensionValue = function (extValue) {
        var innerDer = extValue && typeof extValue._getValue === 'function'
            ? extValue._getValue() : new Uint8Array(0);
        if (innerDer && innerDer.length > 0) {
            var asn1 = new _security_digital_signature_asn1_unique_encoding_element__WEBPACK_IMPORTED_MODULE_15__/* ._PdfUniqueEncodingElement */ .U();
            asn1._fromBytes(innerDer);
            return asn1;
        }
        return undefined;
    };
    /**
     * Retrieves the Subject Key Identifier (SKI) from the specified certificate.
     *
     * @param {any} cert The certificate from which to retrieve the Subject Key Identifier.
     * @returns {Uint8Array} The Subject Key Identifier value; otherwise, null if the extension is not present or cannot be parsed.
     * @private
     */
    PdfSignatureField.prototype._tryGetSubjectKeyIdentifier = function (cert) {
        var exts = cert._getExtensions();
        if (!exts) {
            return null;
        }
        var skiOid = new _security_digital_signature_asn1_identifier_mapping__WEBPACK_IMPORTED_MODULE_14__/* ._PdfObjectIdentifier */ .A()._fromString('2.5.29.14');
        var extElem = cert._getExtension(skiOid);
        if (!extElem) {
            return null;
        }
        var inner = this._unwrapExtensionValue(extElem);
        if (!inner) {
            return null;
        }
        try {
            var keyId = null;
            var getValue = inner._getValue; // eslint-disable-line
            if (typeof getValue === 'function') {
                keyId = getValue.call(inner);
            }
            return (keyId && keyId.length > 0) ? keyId : null;
        }
        catch (_a) {
            return null;
        }
    };
    /**
     * Determines whether two distinguished names are equivalent.
     *
     * @param {any} a The first distinguished name to compare.
     * @param {any} b The second distinguished name to compare.
     * @returns {boolean} true if the distinguished names contain the same normalized values; otherwise, false.
     * @private
     */
    PdfSignatureField.prototype._areDistinguishedNamesEqual = function (a, b) {
        if (!a || !b) {
            return false;
        }
        var normalize = function (val) { return (val || '').toString().trim().toLowerCase(); }; // eslint-disable-line
        var valuesA = (a._values || []).map(normalize); // eslint-disable-line
        var valuesB = (b._values || []).map(normalize); // eslint-disable-line
        if (valuesA.length !== valuesB.length) {
            return false;
        }
        valuesA.sort();
        valuesB.sort();
        for (var i = 0; i < valuesA.length; i++) {
            if (valuesA[i] !== valuesB[i]) {
                return false;
            }
        }
        return true;
    };
    /**
     * Validates the signature content, certificate information, revocation status,
     * timestamp data, and document integrity, and returns the validation result.
     *
     * @param {RevocationType} revocationValidationType The revocation validation method to use.
     * @param {boolean} validateRevocation Indicates whether certificate revocation validation should be performed.
     * @param {Uint8Array} [ocsp] The external OCSP response data used for revocation validation.
     * @param {Uint8Array} [crl] The external CRL data used for revocation validation.
     * @returns {PdfSignatureValidationResult} The result containing signature validation details, certificate information, revocation status, and any validation errors.
     * @private
     */
    PdfSignatureField.prototype._validateSignature = function (revocationValidationType, validateRevocation, ocsp, crl) {
        var result = {
            cryptographicStandard: undefined,
            digestAlgorithm: undefined,
            isDocumentModified: false,
            validityAtCurrentTime: false,
            validityAtSignedTime: false,
            validityAtTimestampTime: false,
            isCertifiedSignature: false,
            documentPermissions: _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.forbidChanges,
            revocationResult: undefined,
            ltvVerificationInformation: {
                isCrlEmbedded: false,
                isLtvEmbedded: false,
                isOcspEmbedded: false
            },
            signatureAlgorithm: '',
            signatureName: '',
            signatureStatus: _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.unknown,
            validationErrorMessages: [],
            timestampInformation: {
                isDocumentTimestamp: false,
                isValid: false,
                timestampTime: new Date(0),
                timestampPolicyId: '',
                certificate: undefined,
                signerCertificates: undefined
            },
            isSignatureValid: false,
            signerCertificates: []
        };
        result.signatureName = this._getFieldName();
        result.cryptographicStandard = this._signature._cryptographicStandard;
        result.digestAlgorithm = this._signature._digestAlgorithm;
        result.isCertifiedSignature = this._signature._certify;
        result.documentPermissions = this._signature._documentPermissions ?
            this._signature._documentPermissions : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.forbidChanges;
        result.signatureAlgorithm = this._cmsSigner._encryptionAlgorithm;
        var certificates = this._cmsSigner._certificates; // eslint-disable-line
        this._detectLtvData(result.ltvVerificationInformation);
        if (!this._verifyChecksum()) {
            result.isDocumentModified = true;
            result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.invalid;
            result.validationErrorMessages.push('The document has been altered or corrupted since the signature was applied');
            return result;
        }
        result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.valid;
        if (this._checkIncrementUpdate()) {
            result.isDocumentModified = true;
            result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.invalid;
            result.validationErrorMessages.push('The document has been altered or corrupted since the signature was applied');
            return result;
        }
        if (validateRevocation) {
            result.revocationResult = this._validateRevocationCore(revocationValidationType, ocsp, crl);
        }
        if (certificates && Array.isArray(certificates) && certificates.length > 0) {
            var isOcspGood = !!(result.revocationResult &&
                (result.revocationResult.ocspRevocationStatus === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationStatus */ .Ls.good ||
                    result.revocationResult.ocspRevocationStatus === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationStatus */ .Ls.none));
            var isCrlGood = !!(result.revocationResult && !result.revocationResult.isRevokedCRL);
            var isOcspEmbedded = result.ltvVerificationInformation.isOcspEmbedded;
            var isCrlEmbedded = result.ltvVerificationInformation.isCrlEmbedded;
            var ocspResponderCert = null; // eslint-disable-line
            var ocspThisUpdate = undefined;
            var ocspNextUpdate = undefined;
            if (validateRevocation && isOcspGood) {
                var ocspBytes = this._extractOcspFromDss();
                if (ocspBytes) {
                    var ocspInfo = this._signature._signatureDictionary._extractOcspResponderInfo(ocspBytes);
                    if (ocspInfo) {
                        ocspResponderCert = ocspInfo.cert;
                        ocspThisUpdate = ocspInfo.validFrom;
                        ocspNextUpdate = ocspInfo.validTo;
                    }
                }
            }
            var crlIssuerCert = null; // eslint-disable-line
            var crlThisUpdate = undefined;
            var crlNextUpdate = undefined;
            if (validateRevocation && isCrlGood) {
                if (certificates.length > 1) {
                    crlIssuerCert = certificates[1];
                }
                var crlBytes = this._extractCrlFromDss();
                if (crlBytes) {
                    var crlTimes = this._extractCrlTimes(crlBytes);
                    if (crlTimes) {
                        crlThisUpdate = crlTimes.thisUpdate;
                        crlNextUpdate = crlTimes.nextUpdate;
                    }
                }
            }
            var orderedCerts = certificates.slice().reverse(); // eslint-disable-line
            for (var ci = 0; ci < orderedCerts.length; ci++) {
                var cert = orderedCerts[ci]; // eslint-disable-line
                var certProps = cert._extractProperties();
                var signerEntry = {
                    certificate: certProps
                };
                if (validateRevocation && isOcspGood && ci === 0) {
                    var ocspCert = ocspResponderCert || cert; // eslint-disable-line
                    var ocspProps = ocspCert._extractProperties();
                    var ocspEntry = {
                        isEmbedded: isOcspEmbedded,
                        certificates: [ocspProps],
                        validFrom: ocspThisUpdate,
                        validTo: ocspNextUpdate
                    };
                    signerEntry.ocspCertificate = ocspEntry;
                }
                if (validateRevocation && isCrlGood && ci === 1) {
                    var issuerCert = crlIssuerCert || cert; // eslint-disable-line
                    var crlProps = issuerCert._extractProperties();
                    var crlEntry = {
                        isEmbedded: isCrlEmbedded,
                        certificates: [crlProps],
                        validFrom: crlThisUpdate,
                        validTo: crlNextUpdate
                    };
                    signerEntry.crlCertificate = crlEntry;
                }
                result.signerCertificates.push(signerEntry);
            }
        }
        if (this._signature && typeof this._signature._verifyTimeStampCore === 'function') {
            result.timestampInformation = this._signature._verifyTimeStampCore();
        }
        if (certificates && Array.isArray(certificates) && certificates.length > 0) {
            var signerCert = certificates[0]; // eslint-disable-line
            var signedCert = signerCert._structure._getSignedCertificate(); // eslint-disable-line
            var validFrom_1 = signedCert._startDate ? signedCert._startDate._toDate() : undefined;
            var validTo_1 = signedCert._endDate ? signedCert._endDate._toDate() : undefined;
            var checkValidity = function (d) {
                if (!d || !validFrom_1 || !validTo_1) {
                    return false;
                }
                return d.getTime() >= validFrom_1.getTime() && d.getTime() <= validTo_1.getTime();
            };
            var isValidOCSPorCRLtime = !!(result.revocationResult &&
                (result.revocationResult.ocspRevocationStatus === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationStatus */ .Ls.good ||
                    result.revocationResult.ocspRevocationStatus === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationStatus */ .Ls.none) &&
                !result.revocationResult.isRevokedCRL);
            var signedDate = (this._signature && typeof this._signature.getSignedDate === 'function')
                ? this._signature.getSignedDate() : (this._signature ? this._signature._signedDate : undefined);
            if (checkValidity(signedDate)) {
                result.validityAtSignedTime = true;
            }
            else if (!isValidOCSPorCRLtime) {
                result.validationErrorMessages.push('The signature is not valid at signing date. Signing time is from the clock on the signer\'s computer');
            }
            if (checkValidity(new Date())) {
                result.validityAtCurrentTime = true;
            }
            else if (!isValidOCSPorCRLtime) {
                result.validationErrorMessages.push('The signature is not valid at current date.');
            }
            if (result.timestampInformation && result.timestampInformation.isValid && result.timestampInformation.timestampTime) {
                var tsTime = result.timestampInformation.timestampTime;
                if (checkValidity(tsTime)) {
                    result.validityAtTimestampTime = true;
                }
                else {
                    result.validationErrorMessages.push('The signature includes an embedded timestamp but it could not be verified.');
                }
            }
        }
        if (result.isDocumentModified) {
            result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.invalid;
        }
        else {
            var isValid = result.validityAtCurrentTime || result.validityAtSignedTime ||
                result.validityAtTimestampTime;
            var revocationResult = result.revocationResult;
            var hasValidRevocation = false;
            if (revocationResult) {
                if ((revocationResult.ocspRevocationStatus === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationStatus */ .Ls.good ||
                    revocationResult.ocspRevocationStatus === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationStatus */ .Ls.none) &&
                    !revocationResult.isRevokedCRL) {
                    hasValidRevocation = true;
                }
            }
            if (isValid && hasValidRevocation) {
                result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.unknown;
                result.isSignatureValid = true;
            }
            else if (!validateRevocation && isValid) {
                result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.unknown;
                result.isSignatureValid = true;
            }
            else {
                result.signatureStatus = _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .SignatureStatus */ .zs.invalid;
            }
        }
        return result;
    };
    /**
     * Retrieves the fully qualified name of the signature field.
     *
     * @returns {string} The fully qualified field name; otherwise, undefined if the field name cannot be determined.
     * @private
     */
    PdfSignatureField.prototype._getFieldName = function () {
        var _this = this;
        var fieldDict = this._signature && this._signature._signatureField
            ? this._signature._signatureField._dictionary : undefined;
        if (!fieldDict) {
            return undefined;
        }
        var name;
        var leaf;
        var fetchParent = function (dic) {
            if (!dic || !dic.has('Parent')) {
                return undefined;
            }
            var parentRaw = dic.get('Parent'); // eslint-disable-line
            if (parentRaw && parentRaw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
                return parentRaw;
            }
            if (parentRaw && parentRaw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG && _this._crossReference) {
                return _this._crossReference._fetch(parentRaw);
            }
            return undefined;
        };
        if (!fieldDict.has('Parent')) {
            if (fieldDict.has('T')) {
                var t = fieldDict.get('T');
                if (typeof t === 'string') {
                    leaf = t;
                }
            }
        }
        else {
            var dic = fetchParent(fieldDict);
            if (dic) {
                while (dic && dic.has('Parent')) {
                    if (dic.has('T')) {
                        var t = dic.get('T');
                        if (typeof t === 'string') {
                            name = (name === null) ? t : t + "." + name;
                        }
                    }
                    var next = fetchParent(dic);
                    if (next && !next.has('T')) {
                        dic = next;
                        break;
                    }
                    dic = next;
                    if (!dic) {
                        break;
                    }
                }
                if (dic && dic.has('T')) {
                    var t = dic.get('T');
                    if (typeof t === 'string') {
                        name = (name === null) ? t : t + "." + name;
                    }
                }
                if (fieldDict.has('T')) {
                    var leafT = fieldDict.get('T');
                    if (typeof leafT === 'string') {
                        name = (name === null) ? leafT : name + "." + leafT;
                    }
                }
            }
            else {
                if (fieldDict.has('T')) {
                    var t = fieldDict.get('T');
                    if (typeof t === 'string') {
                        leaf = t;
                    }
                }
            }
        }
        if (leaf !== null && typeof leaf !== 'undefined') {
            return leaf;
        }
        return name;
    };
    /**
     * Verifies the integrity of the signed content by validating its checksum.
     *
     * @returns {boolean} true if the checksum is valid; otherwise, false.
     * @private
     */
    PdfSignatureField.prototype._verifyChecksum = function () {
        if (this._cmsSigner) {
            try {
                return this._cmsSigner._validateCheckSum();
            }
            catch (_a) {
                return false;
            }
        }
        return false;
    };
    /**
     * Checks whether the document has been modified after the signature was applied
     * by analyzing incremental updates and permitted document changes.
     *
     * @returns {boolean} true if unauthorized modifications are detected; otherwise, false.
     * @private
     */
    PdfSignatureField.prototype._checkIncrementUpdate = function () {
        var xref = this._crossReference;
        if (!xref) {
            return false;
        }
        var trailer = xref._trailer;
        if (trailer && !trailer.has('Prev')) {
            return false;
        }
        var ranges;
        var sig = this._signature; // eslint-disable-line
        if (sig && Array.isArray(sig._ranges) && sig._ranges.length >= 4) {
            ranges = sig._ranges.slice(0, 4);
        }
        else {
            var sigDict = this._dictionary; // eslint-disable-line
            if (sigDict && sigDict.has && sigDict.has('V')) {
                var v = sigDict.get('V'); // eslint-disable-line
                if (v instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
                    sigDict = v;
                }
            }
            if (sigDict instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
                var br = sigDict.getArray('ByteRange'); // eslint-disable-line
                if (Array.isArray(br) && br.length >= 4) {
                    ranges = br.slice(0, 4).map(function (n) { return Number(n); }); // eslint-disable-line
                }
            }
        }
        if (!ranges || ranges.length < 4 || ranges.some(function (n) { return !Number.isFinite(n); })) {
            return true;
        }
        var s1 = ranges[0], l1 = ranges[1], s2 = ranges[2], l2 = ranges[3];
        var hasPermission = !!(sig && sig._certify === true);
        var permission = (sig && sig._documentPermissions !== null)
            ? sig._documentPermissions : _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.forbidChanges;
        var forbidChanges = hasPermission && permission === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.forbidChanges;
        var allowsFormFillOrComments = hasPermission &&
            (permission === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.allowFormFill || permission === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.allowComments);
        var skipObjects = new Set();
        var catalog = xref._root;
        if (catalog && catalog.has('AcroForm')) {
            this._addTopRefIfAny(catalog.getRaw('AcroForm'), skipObjects);
        }
        if (trailer && trailer.has('Info')) {
            this._addTopRefIfAny(trailer.getRaw('Info'), skipObjects);
        }
        var skippedObjects = new Set();
        var appendedFieldObjNums = new Set();
        var laterSignatureObjects = new Set();
        var acroTopRefNum = undefined;
        if (catalog && catalog.has('AcroForm')) {
            var acroRaw = catalog.getRaw('AcroForm'); // eslint-disable-line
            if (acroRaw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                acroTopRefNum = acroRaw.objectNumber;
            }
        }
        var histories = xref._entriesHistory; // eslint-disable-line
        var signedRevisionId = 0;
        if (this._ref && this._ref.objectNumber && histories && histories.length > this._ref.objectNumber) {
            var sigHist = histories[this._ref.objectNumber];
            if (sigHist && sigHist.length > 0) {
                for (var _i = 0, sigHist_1 = sigHist; _i < sigHist_1.length; _i++) {
                    var e = sigHist_1[_i];
                    if (!e || e.free) {
                        continue;
                    }
                    var phys = xref._getPhysicalOffsetForEntry(e);
                    if (Number.isFinite(phys) && this._isInByteRange(phys, s1, l1, s2, l2)) {
                        signedRevisionId = e.revisionId ? e.revisionId : 0;
                        break;
                    }
                }
            }
        }
        if (catalog && catalog.has('AcroForm')) {
            var acroFormRaw = catalog.getRaw('AcroForm'); // eslint-disable-line
            if (acroFormRaw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                var acroFormInSignedRev = xref._fetchReferenceInRevision(acroFormRaw, signedRevisionId); // eslint-disable-line
                this._readAllSubRefs(acroFormInSignedRev, signedRevisionId, xref, skippedObjects);
            }
            else {
                this._readAllSubRefs(acroFormRaw, signedRevisionId, xref, skippedObjects);
            }
        }
        if (catalog && catalog.has('AcroForm')) {
            var acroRaw = catalog.getRaw('AcroForm'); // eslint-disable-line
            if (acroRaw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                var signedAcro = xref._fetchReferenceInRevision(acroRaw, signedRevisionId); // eslint-disable-line
                var currentAcro = xref._fetch(acroRaw); // eslint-disable-line
                var sFields = signedAcro && signedAcro.has('Fields') ? signedAcro.getRaw('Fields') : null; // eslint-disable-line
                var cFields = currentAcro && currentAcro.has('Fields') ? currentAcro.getRaw('Fields') : null; // eslint-disable-line
                if (Array.isArray(sFields) && Array.isArray(cFields) && cFields.length < sFields.length) {
                    return true;
                }
            }
        }
        if (trailer && trailer.has('Info')) {
            var infoRaw = trailer.getRaw('Info'); // eslint-disable-line
            if (infoRaw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                var infoInSignedRev = xref._fetchReferenceInRevision(infoRaw, signedRevisionId); // eslint-disable-line
                this._readAllSubRefs(infoInSignedRev, signedRevisionId, xref, skippedObjects);
            }
            else {
                this._readAllSubRefs(infoRaw, signedRevisionId, xref, skippedObjects);
            }
        }
        var signatureIsLocked = !!(sig && sig._isLocked);
        if (histories && histories.length > 0) {
            var _loop_2 = function (objNum) {
                if (laterSignatureObjects.has(objNum)) {
                    return "continue";
                }
                var hist = histories[objNum];
                if (!hist || hist.length === 0) {
                    return "continue";
                }
                var newestEntry = void 0;
                for (var _i = 0, hist_1 = hist; _i < hist_1.length; _i++) {
                    var e = hist_1[_i];
                    if (e && !e.free) {
                        newestEntry = e;
                        break;
                    }
                }
                if (!newestEntry) {
                    return "continue";
                }
                var signedEntry = void 0;
                var hasOutsideNewer = false;
                for (var _a = 0, hist_2 = hist; _a < hist_2.length; _a++) {
                    var e = hist_2[_a];
                    if (!e || e.free) {
                        continue;
                    }
                    var phys = xref._getPhysicalOffsetForEntry(e);
                    if (!Number.isFinite(phys)) {
                        if (e === newestEntry) {
                            return { value: true };
                        }
                        continue;
                    }
                    if (this_2._isInByteRange(phys, s1, l1, s2, l2)) {
                        signedEntry = e;
                        break;
                    }
                    else {
                        hasOutsideNewer = true;
                    }
                }
                if (!hasOutsideNewer) {
                    return "continue";
                }
                if (forbidChanges) {
                    return { value: true };
                }
                var newDict = this_2._fetchDictAtEntry(objNum, newestEntry, xref);
                if (!newDict) {
                    var ref = _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG.get(objNum, newestEntry.gen || 0);
                    var rawObj = xref._fetchAtEntry(ref, newestEntry, false); // eslint-disable-line
                    if (this_2._isLtvObject(rawObj)) {
                        return "continue";
                    }
                    if (signedEntry) {
                        return "continue";
                    }
                    return { value: true };
                }
                if (newDict.has('Type')) {
                    var t = newDict.get('Type'); // eslint-disable-line
                    var tName = t instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? t.name : undefined; // eslint-disable-line
                    if (tName === 'Catalog') {
                        return "continue";
                    }
                }
                if (skippedObjects.has(objNum) || (newDict && newDict.has && newDict.has('Fields'))) {
                    var lockDecision_1 = this_2._evaluateLockRules(newDict, newestEntry.revisionId ?
                        newestEntry.revisionId : 0, xref);
                    if (lockDecision_1 === true) {
                        return { value: true };
                    }
                    if (lockDecision_1 === false) {
                        return "continue";
                    }
                    var isTopLevelAcroForm = typeof acroTopRefNum === 'number' && objNum === acroTopRefNum;
                    if (hasPermission && isTopLevelAcroForm) {
                        var allowsFormFillOrCommentsLocal = permission === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.allowFormFill ||
                            permission === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.allowComments;
                        if (allowsFormFillOrCommentsLocal && signedEntry) {
                            var oldAcro = this_2._fetchDictAtEntry(objNum, signedEntry, xref);
                            if (oldAcro.has('Fields') && newDict.has('Fields')) {
                                var illegal = xref._readFormReferences(oldAcro, newDict, signedEntry.revisionId ? signedEntry.revisionId : 0, newestEntry.revisionId ? newestEntry.revisionId : 0);
                                if (illegal) {
                                    return { value: true };
                                }
                                return "continue";
                            }
                        }
                    }
                }
                if (!signedEntry) {
                    if (laterSignatureObjects.has(objNum)) {
                        return "continue";
                    }
                    if (this_2._isSigOrTimestampDict(newDict)) {
                        var ref = _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG.get(objNum, newestEntry.gen || 0);
                        this_2._collectLaterSignatureObjects(ref, xref, laterSignatureObjects);
                        return "continue";
                    }
                    if (newDict.has('Type')) {
                        var t = newDict.get('Type'); // eslint-disable-line
                        var tName = t instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? t.name : (typeof t === 'string' ? t : undefined);
                        if (tName === 'Page') {
                            var annots = newDict.getRaw('Annots'); // eslint-disable-line
                            if (Array.isArray(annots) && annots.length > 0) {
                                var onlyWidgetAnnots = true;
                                for (var _b = 0, annots_1 = annots; _b < annots_1.length; _b++) {
                                    var annot = annots_1[_b];
                                    var annotObj = annot instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG ? xref._fetchReferenceInRevision(annot, newestEntry.revisionId ?
                                        newestEntry.revisionId : 0)
                                        : annot;
                                    var annotDict = xref._asDictionary(annotObj);
                                    if (!annotDict) {
                                        onlyWidgetAnnots = false;
                                        break;
                                    }
                                    var subtypeObj = annotDict.get('Subtype'); // eslint-disable-line
                                    var subtypeName = subtypeObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? subtypeObj.name : subtypeObj;
                                    if (subtypeName !== 'Widget') {
                                        onlyWidgetAnnots = false;
                                        break;
                                    }
                                }
                                if (onlyWidgetAnnots) {
                                    return "continue";
                                }
                            }
                            return { value: true };
                        }
                        if (tName === 'Pages') {
                            var kids = newDict.getRaw('Kids'); // eslint-disable-line
                            if (Array.isArray(kids) && kids.length > 0) {
                                var onlyPageKids = true;
                                for (var _c = 0, kids_1 = kids; _c < kids_1.length; _c++) {
                                    var kid = kids_1[_c];
                                    var kidObj = kid instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG ? // eslint-disable-line
                                        xref._fetchReferenceInRevision(kid, newestEntry.revisionId
                                            ? newestEntry.revisionId : 0) : kid;
                                    var kidDict = xref._asDictionary(kidObj);
                                    if (!kidDict) {
                                        onlyPageKids = false;
                                        break;
                                    }
                                    var kidType = kidDict.get('Type'); // eslint-disable-line
                                    var kidTypeName = kidType instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? kidType.name : kidType;
                                    if (kidTypeName !== 'Page' && kidTypeName !== 'Pages') {
                                        onlyPageKids = false;
                                        break;
                                    }
                                }
                                if (onlyPageKids) {
                                    return "continue";
                                }
                            }
                            return { value: true };
                        }
                        if (tName === 'ObjStm' || tName === 'XRef') {
                            return "continue";
                        }
                        if (tName === 'DSS') {
                            var ref = _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG.get(objNum, newestEntry.gen || 0);
                            this_2._collectLaterSignatureObjects(ref, xref, laterSignatureObjects);
                            return "continue";
                        }
                        if (tName === 'Font') {
                            var ref = _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG.get(objNum, newestEntry.gen || 0);
                            this_2._collectLaterSignatureObjects(ref, xref, laterSignatureObjects);
                            return "continue";
                        }
                        if (tName === 'Annot') {
                            var entry = newestEntry.revisionId ? newestEntry.revisionId : 0;
                            if (typeof xref._checkSubTypeSingle === 'function') {
                                var ok = xref._checkSubTypeSingle(newDict, hasPermission, permission, entry, xref); // eslint-disable-line
                                if (ok) {
                                    return "continue";
                                }
                                return { value: true };
                            }
                            return { value: true };
                        }
                        if (tName === 'XObject') {
                            var subtype = newDict.get('Subtype'); // eslint-disable-line
                            var subtypeName = subtype instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? subtype.name : subtype;
                            if (subtypeName === 'Form') {
                                var ref = _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG.get(objNum, newestEntry.gen || 0);
                                this_2._collectLaterSignatureObjects(ref, xref, laterSignatureObjects);
                                return "continue";
                            }
                        }
                    }
                    if (newDict.has('Subtype')) {
                        if (xref._checkSubTypeSingle(newDict, hasPermission, permission, newestEntry.revisionId ?
                            newestEntry.revisionId : 0, xref)) {
                            return "continue";
                        }
                    }
                    var noType = !newDict.has('Type') || !newDict.get('Type'); // eslint-disable-line
                    var noSubtype = !newDict.has('Subtype') || !newDict.get('Subtype'); // eslint-disable-line
                    if (noType && noSubtype && hasPermission && allowsFormFillOrComments) {
                        if (newDict.has('FT')) {
                            return { value: true };
                        }
                        return "continue";
                    }
                    if (newDict.has('FT')) {
                        var ft = newDict.get('FT'); // eslint-disable-line
                        var ftName = ft instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? ft.name : (typeof ft === 'string' ? ft : '');
                        if (ftName === 'Sig') {
                            return "continue";
                        }
                    }
                    var keys_1 = [];
                    newDict.forEach(function (k) { return keys_1.push(k); });
                    if (keys_1.length === 0) {
                        return "continue";
                    }
                    var isDssDictionary = keys_1.every(function (k) {
                        return k === 'OCSPs' ||
                            k === 'CRLs' ||
                            k === 'VRI' ||
                            k === 'Certs';
                    });
                    var isVriDictionary = keys_1.every(function (k) {
                        return /^[A-Fa-f0-9]{40}$/.test(k);
                    });
                    var isVriEntryDictionary = keys_1.every(function (k) {
                        return k === 'OCSP' ||
                            k === 'CRL' ||
                            k === 'Cert';
                    });
                    var isRevocationStream = keys_1.indexOf('Length') !== -1 && keys_1.indexOf('Filter') !== -1 && keys_1.length <= 3; // eslint-disable-line
                    if (isDssDictionary || isVriDictionary || isVriEntryDictionary || isRevocationStream) {
                        var ref = _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG.get(objNum, newestEntry.gen || 0);
                        this_2._collectLaterSignatureObjects(ref, xref, laterSignatureObjects);
                        return "continue";
                    }
                    var isResourceDictionary = keys_1.every(function (k) {
                        return k === 'Font' ||
                            k === 'ExtGState' ||
                            k === 'XObject' ||
                            k === 'ProcSet' ||
                            k === 'ColorSpace' ||
                            k === 'Pattern';
                    });
                    if (isResourceDictionary) {
                        var ref = _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG.get(objNum, newestEntry.gen || 0);
                        this_2._collectLaterSignatureObjects(ref, xref, laterSignatureObjects);
                        return "continue";
                    }
                    return { value: true };
                }
                var oldDict = this_2._fetchDictAtEntry(objNum, signedEntry, xref);
                if (!oldDict) {
                    return { value: true };
                }
                if (this_2._isSigOrTimestampDict(newDict)) {
                    return "continue";
                }
                var lockDecision = this_2._evaluateLockRules(newDict, newestEntry.revisionId ? newestEntry.revisionId : 0, xref); // eslint-disable-line
                if (lockDecision === true) {
                    return { value: true };
                }
                if (lockDecision === false) {
                    return "continue";
                }
                if (newDict.has('Subtype') && xref._checkSubTypeSingle(newDict, hasPermission, permission, newestEntry.revisionId ? newestEntry.revisionId : 0, xref)) {
                    return "continue";
                }
                if (newDict.has('Type')) {
                    var t = newDict.get('Type');
                    var tName = t instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? t.name : undefined;
                    if (tName === 'Page' && typeof xref._verifyPageIsModify === 'function') {
                        if (xref._verifyPageIsModify(oldDict, newDict, hasPermission, permission)) {
                            return { value: true };
                        }
                        return "continue";
                    }
                    if (tName === 'Annot' && typeof xref._checkSubType === 'function') {
                        var subtypeObj = newDict.get('Subtype'); // eslint-disable-line
                        var subtypeName = subtypeObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? subtypeObj.name : (typeof subtypeObj === 'string' ? subtypeObj : undefined); // eslint-disable-line
                        if (subtypeName === 'Widget') {
                            if (hasPermission && (permission === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.allowFormFill ||
                                permission === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .PdfCertificationFlag */ .Dy.allowComments)) {
                                return "continue";
                            }
                            if (signatureIsLocked) {
                                return "continue";
                            }
                            try {
                                var parentRef = newDict.getRaw('Parent') || newDict.getRaw('F') || newDict.getRaw('T'); // eslint-disable-line
                                if (parentRef instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                                    if (appendedFieldObjNums.has(parentRef.objectNumber)) {
                                        return "continue";
                                    }
                                }
                                else if (parentRef && typeof parentRef === 'object') {
                                    try {
                                        var oid = parentRef.objId; // eslint-disable-line
                                        if (oid) {
                                            var m = String(oid).match(/(\d+)/);
                                            if (m && appendedFieldObjNums.has(Number(m[1]))) {
                                                return "continue";
                                            }
                                        }
                                    }
                                    catch (_d) {
                                        /* Ignore */
                                    }
                                }
                            }
                            catch (_e) {
                                /* Ignore */
                            }
                            return { value: true };
                        }
                        var oldEntry = signedEntry.revisionId ? signedEntry.revisionId : 0;
                        var newEntry = newestEntry.revisionId ? newestEntry.revisionId : 0;
                        var ok = xref._checkSubType(newDict, oldDict, hasPermission, permission, oldEntry, newEntry);
                        if (ok) {
                            return "continue";
                        }
                        return { value: true };
                    }
                }
                var hasNoType = !newDict.has('Type') || !newDict.get('Type');
                var hasNoSubtype = !newDict.has('Subtype') || !newDict.get('Subtype');
                if (skippedObjects.has(objNum) || (newDict && newDict.has && newDict.has('Fields'))) {
                    var oldFieldsRaw_1 = oldDict && oldDict.has('Fields') ? oldDict.getRaw('Fields') : null;
                    var newFieldsRaw_1 = newDict && newDict.has('Fields') ? newDict.getRaw('Fields') : null;
                    if (Array.isArray(oldFieldsRaw_1) && Array.isArray(newFieldsRaw_1)) {
                        if (newFieldsRaw_1.length < oldFieldsRaw_1.length) {
                            return { value: true };
                        }
                        if (newFieldsRaw_1.length >= oldFieldsRaw_1.length) {
                            var oldPresent = oldFieldsRaw_1.every(function (oref) {
                                if (oref instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                                    return newFieldsRaw_1.some(function (nref) { return nref instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG && nref.objectNumber === oref.objectNumber; }); // eslint-disable-line
                                }
                                return newFieldsRaw_1.some(function (nref) { return String(nref) === String(oref); }); // eslint-disable-line
                            });
                            if (oldPresent) {
                                var added = newFieldsRaw_1.filter(function (nref) { return !oldFieldsRaw_1.some(function (oref) {
                                    if (oref instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG && nref instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
                                        return oref.objectNumber === nref.objectNumber;
                                    }
                                    return String(oref) === String(nref);
                                }); });
                                if (added.length > 0) {
                                    for (var _f = 0, added_1 = added; _f < added_1.length; _f++) {
                                        var a = added_1[_f];
                                        if (!(a instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG)) {
                                            return { value: true };
                                        }
                                        var fd = xref._fetchReferenceInRevision(a, newestEntry.revisionId ? newestEntry.revisionId : 0); // eslint-disable-line
                                        var fdict = xref._asDictionary(fd);
                                        if (!fdict) {
                                            return { value: true };
                                        }
                                        var ftName = void 0;
                                        if (fdict.has('FT')) {
                                            var ft = fdict.get('FT'); // eslint-disable-line
                                            ftName = ft instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? ft.name : (typeof ft === 'string' ? ft : undefined);
                                        }
                                        if (!ftName && fdict.has('V')) {
                                            var vRaw = fdict.getRaw('V'); // eslint-disable-line
                                            var vObj = vRaw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG ? xref._fetchReferenceInRevision(vRaw, newestEntry.revisionId ? newestEntry.revisionId : 0) : vRaw; // eslint-disable-line
                                            var vDict = xref._asDictionary(vObj); // eslint-disable-line
                                            if (vDict) {
                                                var typeObj = vDict.has('Type') ? vDict.get('Type') : undefined; // eslint-disable-line
                                                var typeName = typeObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? typeObj.name : (typeof typeObj === 'string' ? typeObj : undefined); // eslint-disable-line
                                                if (typeName === 'Sig' || vDict.has('ByteRange') || vDict.has('Contents')) {
                                                    ftName = 'Sig';
                                                }
                                            }
                                        }
                                        if (ftName !== 'Sig') {
                                            return { value: true };
                                        }
                                        appendedFieldObjNums.add(a.objectNumber);
                                    }
                                    return "continue";
                                }
                            }
                        }
                    }
                }
                if (hasNoType && hasNoSubtype && allowsFormFillOrComments) {
                    var isAcroForm = skipObjects.has(objNum); // eslint-disable-line
                    if (isAcroForm && oldDict) {
                        var oldFieldsRaw = oldDict.has('Fields') ? oldDict.getRaw('Fields') : null;
                        var newFieldsRaw = newDict.has('Fields') ? newDict.getRaw('Fields') : null;
                        if (Array.isArray(oldFieldsRaw) && Array.isArray(newFieldsRaw)) {
                            if (newFieldsRaw.length < oldFieldsRaw.length) {
                                return { value: true };
                            }
                        }
                    }
                    return "continue";
                }
                if (skipObjects.has(objNum) && hasNoType && hasNoSubtype && !newDict.has('Fields') && !newDict.has('FT')) {
                    return "continue";
                }
                var changed = xref._compareObjects(oldDict, newDict, // eslint-disable-line
                skippedObjects, objNum, hasPermission, permission, signedEntry.revisionId ? signedEntry.revisionId : 0, newestEntry.revisionId ? newestEntry.revisionId : 0);
                if (changed) {
                    if (hasPermission && allowsFormFillOrComments) {
                        var t = newDict.has('Type') ? newDict.get('Type') : undefined; // eslint-disable-line
                        var tName = t instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? t.name : undefined; // eslint-disable-line
                        if (tName === 'Annot') {
                            var subtypeObj = newDict.get('Subtype');
                            var subtypeName = subtypeObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? subtypeObj.name : subtypeObj;
                            if (subtypeName === 'Widget') {
                                return "continue";
                            }
                        }
                        if (!tName && hasNoType && hasNoSubtype) {
                            return "continue";
                        }
                    }
                    if (signatureIsLocked) {
                        var t = newDict.has('Type') ? newDict.get('Type') : undefined; // eslint-disable-line
                        var tName = t instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? t.name : undefined; // eslint-disable-line
                        if (tName === 'Annot') {
                            var subtypeObj = newDict.get('Subtype'); // eslint-disable-line
                            var subtypeName = subtypeObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? subtypeObj.name : (typeof subtypeObj === 'string' ? subtypeObj : undefined);
                            if (subtypeName === 'Widget') {
                                return "continue";
                            }
                        }
                        if (hasNoType && hasNoSubtype && newDict.has('FT')) {
                            return "continue";
                        }
                    }
                    return { value: true };
                }
            };
            var this_2 = this;
            for (var objNum = 1; objNum < histories.length; objNum++) {
                var state_2 = _loop_2(objNum);
                if (typeof state_2 === "object")
                    return state_2.value;
            }
        }
        return false;
    };
    /**
     * Checks whether a position falls within the signed byte ranges.
     *
     * @param {number} pos The physical offset to test.
     * @param {number} s1 Start of first range.
     * @param {number} l1 Length of first range.
     * @param {number} s2 Start of second range.
     * @param {number} l2 Length of second range.
     * @returns {boolean} true if pos is within either range.
     * @private
     */
    PdfSignatureField.prototype._isInByteRange = function (pos, s1, l1, s2, l2) {
        if (!Number.isFinite(pos)) {
            return false;
        }
        return (pos >= s1 && pos <= (s1 + l1)) ||
            (pos >= s2 && pos <= (s2 + l2));
    };
    /**
     * Adds the object number of a top-level reference to the skip-objects set.
     *
     * @param {any} raw The raw value from a dictionary entry.
     * @param {Set<number>} skipObjects The set to add the object number into.
     * @returns {void}
     * @private
     */
    PdfSignatureField.prototype._addTopRefIfAny = function (raw, skipObjects) {
        if (raw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
            skipObjects.add(raw.objectNumber);
        }
    };
    /**
     * Recursively walks all sub-references reachable from obj in a given revision
     * and records their object numbers in skippedObjects.
     *
     * @param {any} obj The object to walk.
     * @param {number} revId The revision id to use when fetching references.
     * @param {_PdfCrossReference} xref The cross-reference table.
     * @param {Set<number>} skippedObjects The set used to track already-visited objects.
     * @param {number} depth Current recursion depth (default 0).
     * @returns {void}
     * @private
     */
    PdfSignatureField.prototype._readAllSubRefs = function (obj, revId, xref, skippedObjects, depth) {
        if (depth === void 0) { depth = 0; }
        if (!obj) {
            return;
        }
        if (depth > 50) {
            return;
        }
        if (obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
            var n = obj.objectNumber;
            if (skippedObjects.has(n)) {
                return;
            }
            skippedObjects.add(n);
            var fetched = xref._fetchReferenceInRevision(obj, revId); // eslint-disable-line
            this._readAllSubRefs(fetched, revId, xref, skippedObjects, depth + 1);
            return;
        }
        if (obj instanceof _base_stream__WEBPACK_IMPORTED_MODULE_4__/* ._PdfBaseStream */ .dS) {
            this._readAllSubRefs(obj.dictionary, revId, xref, skippedObjects, depth + 1);
            return;
        }
        if (obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
            var keys_3 = [];
            obj.forEach(function (k) { return keys_3.push(k); });
            for (var _i = 0, keys_2 = keys_3; _i < keys_2.length; _i++) {
                var k = keys_2[_i];
                if (k === 'P' || k === 'Parent') {
                    continue;
                }
                var val = obj.get(k); // eslint-disable-line
                this._readAllSubRefs(val, revId, xref, skippedObjects, depth + 1);
            }
            return;
        }
        if (Array.isArray(obj)) {
            for (var _a = 0, obj_1 = obj; _a < obj_1.length; _a++) {
                var it_1 = obj_1[_a];
                this._readAllSubRefs(it_1, revId, xref, skippedObjects, depth + 1);
            }
        }
    };
    /**
     * Recursively collects all objects reachable from obj and records their
     * object numbers in laterSignatureObjects, using the live xref for fetching.
     *
     * @param {any} obj The object to walk.
     * @param {_PdfCrossReference} xref The cross-reference table.
     * @param {Set<number>} laterSignatureObjects The set used to track collected objects.
     * @param {number} depth Current recursion depth (default 0).
     * @returns {void}
     * @private
     */
    PdfSignatureField.prototype._collectLaterSignatureObjects = function (obj, xref, laterSignatureObjects, depth) {
        if (depth === void 0) { depth = 0; }
        if (!obj || depth > 50) {
            return;
        }
        if (obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
            var n = obj.objectNumber;
            var alreadyVisited = laterSignatureObjects.has(n); // eslint-disable-line
            if (!alreadyVisited) {
                laterSignatureObjects.add(n);
            }
            var fetched = xref._fetch(obj); // eslint-disable-line
            if (!alreadyVisited || fetched) {
                this._collectLaterSignatureObjects(fetched, xref, laterSignatureObjects, depth + 1);
            }
            return;
        }
        if (obj instanceof _base_stream__WEBPACK_IMPORTED_MODULE_4__/* ._PdfBaseStream */ .dS) {
            this._collectLaterSignatureObjects(obj.dictionary, xref, laterSignatureObjects, depth);
            return;
        }
        if (obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
            var keys_5 = [];
            obj.forEach(function (k) { return keys_5.push(k); });
            for (var _i = 0, keys_4 = keys_5; _i < keys_4.length; _i++) {
                var k = keys_4[_i];
                if (k === 'P' || k === 'Parent') {
                    continue;
                }
                var raw = obj.getRaw(k); // eslint-disable-line
                this._collectLaterSignatureObjects(raw, xref, laterSignatureObjects, depth + 1);
            }
            return;
        }
        if (Array.isArray(obj)) {
            for (var _a = 0, obj_2 = obj; _a < obj_2.length; _a++) {
                var item = obj_2[_a];
                this._collectLaterSignatureObjects(item, xref, laterSignatureObjects, depth + 1);
            }
        }
    };
    /**
     * Fetches the PDF dictionary for a specific object entry from the cross-reference table.
     *
     * @param {number} objNum The object number.
     * @param {_PdfObjectInformation} entry The specific entry in the object history.
     * @param {_PdfCrossReference} xref The cross-reference table.
     * @returns {_PdfDictionary} The dictionary, or undefined if the entry is free or absent.
     * @private
     */
    PdfSignatureField.prototype._fetchDictAtEntry = function (objNum, entry, xref) {
        if (!entry || entry.free) {
            return undefined;
        }
        var ref = _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG.get(objNum, entry.gen || 0); // eslint-disable-line
        var obj = xref._fetchAtEntry(ref, entry, false); // eslint-disable-line
        return xref._asDictionary(obj);
    };
    /**
     * Returns true if the given dictionary represents a signature or timestamp object.
     *
     * @param {_PdfDictionary} dict The dictionary to test.
     * @returns {boolean} true if the dictionary has Type/Subtype/FT of 'Sig', 'DocTimeStamp', or 'Timestamp'.
     * @private
     */
    PdfSignatureField.prototype._isSigOrTimestampDict = function (dict) {
        var type = dict.has('Type') ? dict.get('Type') : undefined;
        var subtype = dict.has('Subtype') ? dict.get('Subtype') : undefined;
        var ft = dict.has('FT') ? dict.get('FT') : undefined; // eslint-disable-line
        var tName = type instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? type.name : undefined;
        var sName = subtype instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? subtype.name : undefined;
        var ftName = ft instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG ? ft.name : undefined;
        return tName === 'Sig' || sName === 'Sig' || ftName === 'Sig' || tName === 'DocTimeStamp' || tName === 'Timestamp';
    };
    /**
     * Dereferences a value within a specific revision.
     *
     * @param {any} val The value to dereference.
     * @param {number} revId The revision id.
     * @param {_PdfCrossReference} xref The cross-reference table.
     * @returns {any} The dereferenced object or the original value.
     * @private
     */
    PdfSignatureField.prototype._derefInRevision = function (val, revId, xref) {
        if (val instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG) {
            return xref._fetchReferenceInRevision(val, revId);
        }
        return val;
    };
    /**
     * Extracts the string name from a _PdfName or a plain string value.
     *
     * @param {any} val The value to extract the name from.
     * @returns {string} The name string, or undefined if not applicable.
     * @private
     */
    PdfSignatureField.prototype._nameValue = function (val) {
        if (val instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfName */ .TG) {
            return val.name;
        }
        if (typeof val === 'string') {
            return val;
        }
        return undefined;
    };
    /**
     * Evaluates signature field lock rules and reference transform actions to determine
     * whether changes to the dictionary are permitted.
     *
     * @param {_PdfDictionary} dictionary The field or form dictionary to examine.
     * @param {number} revId The revision id used for dereferencing.
     * @param {_PdfCrossReference} xref The cross-reference table.
     * @returns {boolean | null} true if changes are forbidden, false if allowed, null if undetermined.
     * @private
     */
    PdfSignatureField.prototype._evaluateLockRules = function (dictionary, revId, xref) {
        var hasInclude = false;
        var fieldDictArr; // eslint-disable-line
        var lockObj = this._derefInRevision(dictionary.get('Lock'), revId, xref); // eslint-disable-line
        var lockDict = lockObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP ? lockObj : undefined;
        if (lockDict && lockDict.has('Fields')) {
            var fieldsObj = this._derefInRevision(lockDict.get('Fields'), revId, xref); // eslint-disable-line
            if (Array.isArray(fieldsObj)) {
                fieldDictArr = fieldsObj;
                if (fieldDictArr.length > 0) {
                    hasInclude = true;
                }
            }
        }
        if (typeof fieldDictArr === 'undefined' || fieldDictArr === null) {
            if (dictionary.has('V')) {
                var vObj = this._derefInRevision(dictionary.get('V'), revId, xref); // eslint-disable-line
                var vDict = vObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP ? vObj : undefined; // eslint-disable-line
                if (vDict && vDict.has('Reference')) {
                    var refArrObj = this._derefInRevision(vDict.get('Reference'), revId, xref); // eslint-disable-line
                    if (Array.isArray(refArrObj) && refArrObj.length > 0) {
                        for (var _i = 0, refArrObj_1 = refArrObj; _i < refArrObj_1.length; _i++) {
                            var r = refArrObj_1[_i];
                            var refDictObj = this._derefInRevision(r, revId, xref); // eslint-disable-line
                            var refDict = refDictObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP ? refDictObj : undefined;
                            if (!refDict || !refDict.has('TransformParams')) {
                                continue;
                            }
                            var tpObj = this._derefInRevision(refDict.get('TransformParams'), revId, xref); // eslint-disable-line
                            var tpDict = tpObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP ? tpObj : undefined;
                            if (!tpDict || !tpDict.has('Action')) {
                                continue;
                            }
                            var actionObj = this._derefInRevision(tpDict.get('Action'), revId, xref); // eslint-disable-line
                            var action = this._nameValue(actionObj); // eslint-disable-line
                            if (action === 'Include' && !hasInclude) {
                                return true;
                            }
                            if (action === 'Include' && hasInclude) {
                                return false;
                            }
                            if (action === 'All') {
                                return false;
                            }
                        }
                    }
                }
            }
        }
        return null;
    };
    /**
     * Returns true if the given object is a Long-Term Validation (LTV) data object —
     * an array, stream, or dictionary whose keys are exclusively OCSP/CRL/VRI entries.
     *
     * @param {any} obj The object to test.
     * @returns {boolean} true if the object is an LTV object; otherwise, false.
     * @private
     */
    PdfSignatureField.prototype._isLtvObject = function (obj) {
        if (Array.isArray(obj)) {
            return true;
        }
        if (obj instanceof _base_stream__WEBPACK_IMPORTED_MODULE_4__/* ._PdfBaseStream */ .dS) {
            return true;
        }
        if (obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
            var keys_6 = [];
            obj.forEach(function (k) { return keys_6.push(k); });
            return keys_6.every(function (k) {
                return k === 'OCSPs' ||
                    k === 'CRLs' ||
                    k === 'VRI';
            });
        }
        return false;
    };
    /**
     * Validates the revocation status of the signing certificate using the specified
     * revocation validation method and available OCSP or CRL data.
     *
     * @param {RevocationType} revocationValidationType The revocation validation method to use.
     * @param {Uint8Array} [ocsp] The external OCSP response data used when embedded OCSP information is unavailable.
     * @param {Uint8Array} [crl] The external CRL data used when embedded CRL information is unavailable.
     * @returns {RevocationResult} The revocation validation result containing the OCSP status and CRL revocation information.
     * @private
     */
    PdfSignatureField.prototype._validateRevocationCore = function (revocationValidationType, ocsp, crl) {
        var result = { isRevokedCRL: false, ocspRevocationStatus: _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationStatus */ .Ls.none };
        if (revocationValidationType === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationType */ .xQ.none) {
            return result;
        }
        var certificates = this._cmsSigner ? this._cmsSigner._certificates : []; // eslint-disable-line
        if (!certificates || certificates.length === 0) {
            return result;
        }
        var signerCert = certificates[0]; // eslint-disable-line
        var hasOcsp = revocationValidationType === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationType */ .xQ.ocsp ||
            revocationValidationType === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationType */ .xQ.ocspAndCrl;
        var hasCrl = revocationValidationType === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationType */ .xQ.crl ||
            revocationValidationType === _enumerator__WEBPACK_IMPORTED_MODULE_3__/* .RevocationType */ .xQ.ocspAndCrl;
        if (hasOcsp) {
            var ocspData = this._extractOcspFromDss();
            if (!ocspData && ocsp && ocsp.length > 0) {
                ocspData = ocsp;
            }
            if (ocspData) {
                result.ocspRevocationStatus = this._signature._validateLtvOcsp(ocspData);
            }
        }
        if (hasCrl) {
            var crlData = this._extractCrlFromDss();
            if (!crlData && crl && crl.length > 0) {
                crlData = crl;
            }
            if (crlData) {
                result.isRevokedCRL = this._validateLtvCrl(crlData, signerCert);
            }
        }
        return result;
    };
    /**
     * Extracts thisUpdate and nextUpdate times from a raw CRL byte array.
     *
     * @private
     * @param {Uint8Array} crlBytes Raw CRL DER bytes.
     * @returns {Object} CRL validity information, or null if unavailable.
     */
    PdfSignatureField.prototype._extractCrlTimes = function (crlBytes) {
        try {
            var element = new _security_digital_signature_asn1_unique_encoding_element__WEBPACK_IMPORTED_MODULE_15__/* ._PdfUniqueEncodingElement */ .U();
            element._fromBytes(crlBytes);
            var tbsCertList = element._getComponents()[0]; // eslint-disable-line
            if (!tbsCertList) {
                return null;
            }
            var tbsChildren = tbsCertList._getComponents() || []; // eslint-disable-line
            var elemToDate = function (el) {
                if (!el) {
                    return undefined;
                }
                var tagNo = typeof el._getTagNumber === 'function' ? el._getTagNumber() : -1;
                if (tagNo !== 23 && tagNo !== 24) {
                    return undefined;
                }
                var val = el._getValue(); // eslint-disable-line
                var str = '';
                if (typeof val === 'string') {
                    str = val.trim();
                }
                else if (val instanceof Uint8Array) {
                    for (var i = 0; i < val.length; i++) {
                        str += String.fromCharCode(val[i]);
                    }
                    str = str.trim();
                }
                if (!str) {
                    return undefined;
                }
                var m = str.match(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(?:\.\d+)?Z$/); // eslint-disable-line
                if (m) {
                    return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]));
                }
                m = str.match(/^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})Z$/);
                if (m) {
                    var yr = parseInt(m[1], 10);
                    yr += yr < 50 ? 2000 : 1900;
                    return new Date(Date.UTC(yr, +m[2] - 1, +m[3], +m[4], +m[5], +m[6]));
                }
                return undefined;
            };
            var timeElements = tbsChildren.filter(function (child) {
                if (!child || typeof child._getTagNumber !== 'function') {
                    return false;
                }
                var tag = child._getTagNumber();
                return tag === 23 || tag === 24;
            });
            var thisUpdate = elemToDate(timeElements[0]);
            var nextUpdate = elemToDate(timeElements[1]);
            return { thisUpdate: thisUpdate, nextUpdate: nextUpdate };
        }
        catch (_a) {
            return null;
        }
    };
    /**
     * Returns the first element from a PDF array-like object.
     *
     * @param {any} arr The array-like object.
     * @returns {any} The first element if available; otherwise, null.
     * @private
     */
    PdfSignatureField.prototype._getFirstArrayElement = function (arr) {
        if (!arr) {
            return null;
        }
        if (typeof arr.get === 'function') {
            return arr.get(0);
        }
        if (Array.isArray(arr) && arr.length > 0) {
            return arr[0];
        }
        return null;
    };
    /**
     * Gets the number of elements in a PDF array-like object.
     *
     * @param {any} arr The array-like object.
     * @returns {number} The length of the array-like object.
     * @private
     */
    PdfSignatureField.prototype._getArrayLength = function (arr) {
        if (!arr) {
            return 0;
        }
        if (typeof arr.size === 'function') {
            return arr.size();
        }
        if (typeof arr.length === 'number') {
            return arr.length;
        }
        return 0;
    };
    /**
     * Extracts OCSP response bytes from DSS dictionary.
     *
     * @private
     * @returns {Uint8Array} OCSP response bytes or null
     */
    PdfSignatureField.prototype._extractOcspFromDss = function () {
        try {
            var dssDictionary = this._getDssDictionary();
            if (dssDictionary && dssDictionary.has('OCSPs')) {
                var ocspsArray = dssDictionary.get('OCSPs'); // eslint-disable-line
                if (this._getArrayLength(ocspsArray) > 0) {
                    var ocspObject = this._getFirstArrayElement(ocspsArray); // eslint-disable-line
                    var ocspStream = ocspObject instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG
                        ? this._crossReference._fetch(ocspObject)
                        : ocspObject;
                    if (ocspStream && typeof ocspStream.getBytes === 'function') {
                        return ocspStream.getBytes();
                    }
                }
            }
            var vriDict = this._getVriDictionary();
            if (vriDict) {
                var dictAny = vriDict; // eslint-disable-line
                var keys = dictAny._map ? Object.keys(dictAny._map) : [];
                for (var _i = 0, keys_7 = keys; _i < keys_7.length; _i++) {
                    var key = keys_7[_i];
                    var vriEntry = dictAny._map[key]; // eslint-disable-line
                    if (!vriEntry || typeof vriEntry.has !== 'function') {
                        continue;
                    }
                    if (!vriEntry.has('OCSP')) {
                        continue;
                    }
                    var vriOcsp = vriEntry.get('OCSP'); // eslint-disable-line
                    if (this._getArrayLength(vriOcsp) > 0) {
                        var ocspObject = this._getFirstArrayElement(vriOcsp); // eslint-disable-line
                        var ocspStream = ocspObject instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfReference */ .BG
                            ? this._crossReference._fetch(ocspObject)
                            : ocspObject;
                        if (ocspStream && typeof ocspStream.getBytes === 'function') {
                            return ocspStream.getBytes();
                        }
                    }
                }
            }
        }
        catch (e) {
            return null;
        }
        return null;
    };
    /**
     * Resolves a PDF reference object and returns the corresponding PDF object.
     *
     * @param {any} obj The object to resolve.
     * @returns {any} The resolved PDF object; otherwise, the original object or null if the object is not available.
     * @private
     */
    PdfSignatureField.prototype._resolvePdfObject = function (obj) {
        if (!obj) {
            return null;
        }
        if (typeof obj.objectNumber === 'number' && this._crossReference &&
            typeof this._crossReference._fetch === 'function') {
            return this._crossReference._fetch(obj);
        }
        return obj;
    };
    /**
     * Extracts CRL bytes from DSS dictionary.
     *
     * @private
     * @returns {Uint8Array} CRL bytes or null
     */
    PdfSignatureField.prototype._extractCrlFromDss = function () {
        try {
            var dssDictionary = this._getDssDictionary();
            if (dssDictionary && dssDictionary.has('CRLs')) {
                var crlsArray = dssDictionary.get('CRLs'); // eslint-disable-line
                if (this._getArrayLength(crlsArray) > 0) {
                    var crlObject = this._getFirstArrayElement(crlsArray); // eslint-disable-line
                    var crlStream = this._resolvePdfObject(crlObject); // eslint-disable-line
                    if (crlStream && typeof crlStream.getBytes === 'function') {
                        return crlStream.getBytes();
                    }
                }
            }
            var vriDict = this._getVriDictionary();
            if (vriDict) {
                var dictAny = vriDict; // eslint-disable-line
                var entries = dictAny._map
                    ? Object.keys(dictAny._map)
                    : [];
                for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
                    var key = entries_1[_i];
                    var vriEntry = dictAny._map[key]; // eslint-disable-line
                    if (!vriEntry || typeof vriEntry.has !== 'function' ||
                        !vriEntry.has('CRL')) {
                        continue;
                    }
                    var vriCrl = vriEntry.get('CRL'); // eslint-disable-line
                    if (this._getArrayLength(vriCrl) > 0) {
                        var crlObject = this._getFirstArrayElement(vriCrl); // eslint-disable-line
                        var crlStream = this._resolvePdfObject(crlObject); // eslint-disable-line
                        if (crlStream && typeof crlStream.getBytes === 'function') {
                            return crlStream.getBytes();
                        }
                    }
                }
            }
        }
        catch (error) {
            return null;
        }
        return null;
    };
    /**
     * Determines whether the signature is a document timestamp signature.
     *
     * @returns {boolean} true if the signature uses the ETSI.RFC3161 document timestamp format; otherwise, false.
     * @private
     */
    PdfSignatureField.prototype._isDocumentTimestamp = function () {
        return this._signature &&
            this._signature._signatureDictionary._dictionary.get('SubFilter').name === 'ETSI.RFC3161';
    };
    /**
     * Extracts timestamp token from PKCS#7 unsigned attributes.
     *
     * @private
     * @returns {Uint8Array} Raw timestamp token bytes or null if not found
     */
    PdfSignatureField.prototype._extractTimestampToken = function () {
        if (!this._cmsSigner) {
            return null;
        }
        if (this._cmsSigner._hasTimeStamp && this._cmsSigner._timeStampTokenBytes) {
            return this._cmsSigner._timeStampTokenBytes;
        }
        return null;
    };
    /**
     * Extracts timestamp generation time from parsed TSTInfo.
     *
     * @private
     * @param {object} tstInfo Parsed timestamp info structure.
     * @param {Date} tstInfo.genTime Timestamp generation time.
     * @returns {Date} Timestamp generation time in UTC.
     */
    PdfSignatureField.prototype._extractTimestampTime = function (tstInfo) {
        if (!tstInfo || !tstInfo.genTime) {
            throw new Error('TSTInfo does not contain genTime');
        }
        return tstInfo.genTime;
    };
    /**
     * Determines the validation time to use for certificate validity checks.
     * Priority: timestamp time > signed time > current time.
     *
     * @private
     * @param {TimestampInformation} timestampInfo Timestamp information if available
     * @param {Date} signedDate Signed date from signature dictionary
     * @returns {Date} Validation time to use for certificate checks
     */
    PdfSignatureField.prototype._determineValidationTime = function (timestampInfo, signedDate) {
        if (timestampInfo && timestampInfo.isValid && timestampInfo.timestampTime &&
            timestampInfo.timestampTime instanceof Date && timestampInfo.timestampTime.getTime() > 0) {
            return timestampInfo.timestampTime;
        }
        if (signedDate && signedDate instanceof Date) {
            return signedDate;
        }
        return new Date();
    };
    /**
     * Detects and flags embedded LTV data in the PDF document.
     *
     * @private
     * @param {LtvVerificationInformation} ltvInfo LTV information object to populate
     * @returns {void} Nothing
     */
    PdfSignatureField.prototype._detectLtvData = function (ltvInfo) {
        var arrayHasItems = function (arr) {
            if (!arr) {
                return false;
            }
            if (typeof arr.size === 'function') {
                return arr.size() > 0;
            }
            if (typeof arr.length === 'number') {
                return arr.length > 0;
            }
            return false;
        };
        try {
            var dssDictionary = this._getDssDictionary();
            if (!dssDictionary) {
                return;
            }
            var hasOcsp = false;
            var hasCrl = false;
            if (dssDictionary.has('OCSPs')) {
                var ocspsRaw = dssDictionary.get('OCSPs'); // eslint-disable-line
                if (arrayHasItems(ocspsRaw)) {
                    hasOcsp = true;
                }
            }
            if (dssDictionary.has('CRLs')) {
                var crlsRaw = dssDictionary.get('CRLs'); // eslint-disable-line
                if (arrayHasItems(crlsRaw)) {
                    hasCrl = true;
                }
            }
            if (dssDictionary.has('VRI')) {
                var vriDict = this._getVriDictionary();
                if (vriDict) {
                    var dictAny = vriDict; // eslint-disable-line
                    var keys = dictAny._map ? Object.keys(dictAny._map) : [];
                    for (var _i = 0, keys_8 = keys; _i < keys_8.length; _i++) {
                        var key = keys_8[_i];
                        var vriEntry = dictAny._map[key]; // eslint-disable-line
                        if (!vriEntry || typeof vriEntry.has !== 'function') {
                            continue;
                        }
                        if (vriEntry.has('OCSP')) {
                            var vriOcsp = vriEntry.get('OCSP'); // eslint-disable-line
                            if (arrayHasItems(vriOcsp)) {
                                hasOcsp = true;
                            }
                        }
                        if (vriEntry.has('CRL')) {
                            var vriCrl = vriEntry.get('CRL'); // eslint-disable-line
                            if (arrayHasItems(vriCrl)) {
                                hasCrl = true;
                            }
                        }
                    }
                }
            }
            ltvInfo.isOcspEmbedded = hasOcsp;
            ltvInfo.isCrlEmbedded = hasCrl;
            ltvInfo.isLtvEmbedded = hasOcsp || hasCrl;
        }
        catch (_a) {
            ltvInfo.isOcspEmbedded = false;
            ltvInfo.isCrlEmbedded = false;
            ltvInfo.isLtvEmbedded = false;
        }
    };
    /**
     * Retrieves the DSS (Document Security Store) dictionary from PDF catalog.
     *
     * @private
     * @returns {_PdfDictionary} DSS dictionary or null if not present
     */
    PdfSignatureField.prototype._getDssDictionary = function () {
        try {
            var xref = this._crossReference || (this._page ? this._page._crossReference : null);
            if (!xref) {
                return null;
            }
            var catalog = xref._root;
            if (!catalog || !catalog.has('DSS')) {
                return null;
            }
            var dssRaw = catalog.get('DSS'); // eslint-disable-line
            if (dssRaw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
                return dssRaw;
            }
            return null;
        }
        catch (_a) {
            return null;
        }
    };
    /**
     * Retrieves the VRI (Validation-Related Information) dictionary from DSS.
     *
     * @private
     * @returns {_PdfDictionary} VRI dictionary or null if not present
     */
    PdfSignatureField.prototype._getVriDictionary = function () {
        try {
            var dssDictionary = this._getDssDictionary();
            if (!dssDictionary || !dssDictionary.has('VRI')) {
                return null;
            }
            var vriRaw = dssDictionary.get('VRI'); // eslint-disable-line
            if (vriRaw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_0__/* ._PdfDictionary */ .sP) {
                return vriRaw;
            }
            return null;
        }
        catch (error) {
            return null;
        }
    };
    /**
     * Validates embedded CRL data from DSS dictionary.
     *
     * @private
     * @param {Uint8Array} crlBytes CRL data bytes
     * @param {any} cert Certificate to check
     * @returns {boolean} True if certificate is revoked in CRL
     */
    PdfSignatureField.prototype._validateLtvCrl = function (crlBytes, cert) {
        try {
            return this._cmsSigner._checkCertificateSerialInCrl(crlBytes, cert._structure._toBeSignedCertificate._serialNumber.toString());
        }
        catch (error) {
            return false;
        }
    };
    /**
     * Converts an RSA public key parameter into an ICipherParam instance used for
     * cryptographic signature verification.
     *
     * @param {_PdfRonCipherParameter} pub The RSA public key parameter to convert.
     * @returns {_ICipherParam} The converted cipher parameter instance.
     * @throws {Error} Thrown when the RSA public key parameter does not contain a valid modulus or exponent.
     * @private
     */
    PdfSignatureField.prototype._toICipherParam = function (pub) {
        var anyPub = pub; // eslint-disable-line
        if (typeof anyPub._getHashCode === 'function' && typeof anyPub._equals === 'function') {
            return anyPub;
        }
        if (!(pub._modulus instanceof Uint8Array) || !(pub._exponent instanceof Uint8Array)) {
            throw new Error('Invalid RSA public key parameter: missing modulus/exponent.');
        }
        var keyParam = new _security_digital_signature_signature_ron_cipher__WEBPACK_IMPORTED_MODULE_16__/* ._PdfRsaPublicKeyParam */ .F(pub._modulus, pub._exponent);
        if (!pub._isPrivate) {
            keyParam._isPrivate = false;
            keyParam._enableCertificationVerification = true;
        }
        return keyParam;
    };
    return PdfSignatureField;
}(PdfField));

/**
 * Represents a parsed default appearance (`DA`) definition, capturing font name,
 * font size, and RGB color to be used for text rendering.
 *
 * @private
 */
var _PdfDefaultAppearance = /** @class */ (function () {
    function _PdfDefaultAppearance(da) {
        var color;
        var fontName = '';
        var fontSize = 0;
        if (da && typeof da === 'string' && da !== '') {
            var sliced_1 = da.split(' ');
            sliced_1.forEach(function (item, i) {
                switch (item) {
                    case 'g':
                        color = [Number.parseFloat(sliced_1[i - 1])];
                        break;
                    case 'rg':
                        color = [Number.parseFloat(sliced_1[i - 3]), Number.parseFloat(sliced_1[i - 2]), Number.parseFloat(sliced_1[i - 1])];
                        break;
                    case 'k':
                        color = [Number.parseFloat(sliced_1[i - 4]), Number.parseFloat(sliced_1[i - 3]), Number.parseFloat(sliced_1[i - 2]),
                            Number.parseFloat(sliced_1[i - 1])];
                        break;
                    case 'Tf':
                        fontSize = Number.parseFloat(sliced_1[i - 1]);
                        fontName = sliced_1[i - 2].substring(1);
                        if (fontName.includes('#2C')) {
                            fontName.replace('#2C', ',');
                        }
                        break;
                }
            });
        }
        this.fontName = fontName;
        this.fontSize = fontSize;
        this.color = (typeof color !== 'undefined') ? (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._parseColor */ .Y3F)(color) : { r: 0, g: 0, b: 0 };
    }
    _PdfDefaultAppearance.prototype.toString = function () {
        var color = [Number.parseFloat((this.color.r / 255).toFixed(3)),
            Number.parseFloat((this.color.g / 255).toFixed(3)),
            Number.parseFloat((this.color.b / 255).toFixed(3))];
        return '/' +
            this.fontName +
            ' ' +
            this.fontSize +
            ' Tf ' +
            color[0].toString() +
            ' ' +
            color[1].toString() +
            ' ' +
            color[2].toString() +
            ' rg';
    };
    return _PdfDefaultAppearance;
}());



/***/ })

}]);