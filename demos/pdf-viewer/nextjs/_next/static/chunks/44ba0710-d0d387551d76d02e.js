"use strict";
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[7768],{

/***/ 78065:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   H: () => (/* binding */ Drawing)
/* harmony export */ });
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(66340);
/* harmony import */ var _pdf_annotation__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(99509);
/* harmony import */ var _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(43575);
/* harmony import */ var _selector__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(14376);
/* harmony import */ var _drawing_util__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(86672);
/* harmony import */ var _connector_util__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(7699);
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(13040);
/* harmony import */ var _html_element__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(55621);
/* harmony import */ var _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(25398);









/**
 * Renderer module is used to render basic diagram elements
 *
 * @hidden
 */
var Drawing = /** @class */ (function () {
    function Drawing(viewer) {
        this.isDynamicStamps = false;
        this.isDragAnnotation = false;
        /**
         * @private
         */
        this.copiedElementID = '';
        /**
         * @private
         */
        this.isPasted = false;
        /**
         * @private
         */
        this.isLineInHorizontalBounds = true;
        /**
         * @private
         */
        this.isLineInVerticalBounds = true;
        this.pdfViewer = viewer;
        this.renderer = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingRenderer */ .YK('this.pdfViewer.element.id', false);
        this.svgRenderer = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .SvgRenderer */ .ul();
    }
    /**
     * @private
     * @param {PdfViewer} viewer - Specified the pdfViewer element.
     * @returns {void}
     */
    Drawing.prototype.renderLabels = function (viewer) {
        var annotations = viewer.annotations;
        if (annotations) {
            for (var i = 0; i < annotations.length; i++) {
                var annotation = annotations[parseInt(i.toString(), 10)];
                this.initObject(annotation);
            }
        }
    };
    Drawing.prototype.createNewZindexTable = function (pageId) {
        var zIndexTable = new _pdf_annotation__WEBPACK_IMPORTED_MODULE_1__/* .ZOrderPageTable */ .cX();
        this.pdfViewer.zIndex++;
        zIndexTable.pageId = this.pdfViewer.zIndex;
        this.pdfViewer.zIndexTable.push(zIndexTable);
        return zIndexTable;
    };
    /**
     * @private
     * @param {number} pageId - Specified the page Id.
     * @returns {ZOrderPageTable} - Returns the ZOrder page table.
     */
    Drawing.prototype.getPageTable = function (pageId) {
        var zIndexTable;
        if (this.pdfViewer.zIndexTable.length !== undefined) {
            var notFound = true;
            for (var i = 0; i < this.pdfViewer.zIndexTable.length; i++) {
                if (this.pdfViewer.zIndexTable[parseInt(i.toString(), 10)].pageId === pageId) {
                    notFound = false;
                    zIndexTable = this.pdfViewer.zIndexTable[parseInt(i.toString(), 10)];
                    break;
                }
            }
            if (notFound) {
                zIndexTable = this.createNewZindexTable(pageId);
                zIndexTable.pageId = pageId;
            }
        }
        else {
            zIndexTable = this.createNewZindexTable(pageId);
        }
        return zIndexTable;
    };
    /**
     * @private
     * @param {number} index - Specified the page index value.
     * @param {PdfAnnotationBaseModel} obj - Specified the annotation object.
     * @returns {void}
     */
    Drawing.prototype.setZIndex = function (index, obj) {
        if (obj.pageIndex !== undefined) {
            var pageTable = this.getPageTable(obj.pageIndex);
            var ispageobject = false;
            if (obj.shapeAnnotationType !== 'Polygon') {
                for (var i = 0; i < pageTable.objects.length; i++) {
                    if (obj.id === pageTable.objects[parseInt(i.toString(), 10)].id) {
                        pageTable.objects.splice(parseInt(i.toString(), 10), 1);
                        pageTable.objects.splice(parseInt(i.toString(), 10), 0, obj);
                        ispageobject = true;
                        break;
                    }
                }
            }
            if (!ispageobject) {
                if (obj.zIndex === -1) {
                    pageTable.zIndex++;
                    obj.zIndex = pageTable.zIndex;
                    pageTable.objects.push(obj);
                }
                else {
                    var tabelLength = pageTable.objects.length;
                    obj.zIndex = tabelLength++;
                    pageTable.objects.push(obj);
                }
            }
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel | PdfFormFieldBaseModel} obj - Specified the annotation object.
     * @returns {PdfAnnotationBaseModel | PdfFormFieldBaseModel} - Returns the annotaion or form fields model.
     */
    Drawing.prototype.initObject = function (obj) {
        //Move the common properties like zindex and id to an abstract class
        this.setZIndex(this.pdfViewer.zIndex, obj);
        (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .createMeasureElements */ .qh)();
        if (!(0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(obj)) {
            this.initNode(obj);
        }
        else {
            this.initLine(obj);
            if (obj.wrapper.children[1] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
                obj.wrapper.children[1].isEJ2 = true;
                if (obj.shapeAnnotationType === 'FreeText') {
                    obj.wrapper.children[1].isFreeText = true;
                }
            }
            obj.wrapper.measure(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Size */ .or(undefined, undefined));
            obj.wrapper.arrange(obj.wrapper.desiredSize);
        }
        if (obj.wrapper === null) {
            //Init default wrapper
        }
        this.pdfViewer.nameTable[obj.id] = obj;
        if (obj.shapeAnnotationType === 'Stamp' && (obj.annotationAddMode === 'Existing Annotation' ||
            obj.annotationAddMode === 'Imported Annotation') && obj.id !== 'diagram_helper'
            && !this.isPasted && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationModule) && !this.pdfViewer.annotationModule.isUndoRedoAction) {
            this.nodePropertyChange(obj, {
                bounds: {
                    width: obj.bounds.width,
                    height: obj.bounds.height
                }
            });
        }
        //Add some methodologies to add the children of group to name table
        return obj;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotation object.
     * @returns {void}
     */
    Drawing.prototype.initNode = function (obj) {
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationModule) && this.pdfViewer.annotationModule.isUndoRedoAction && obj.shapeAnnotationType === 'Stamp') {
            var id = obj.id;
            var stampObject = this.pdfViewer.nameTable["" + id].wrapper.children;
            this.stampPreviousSize = JSON.parse(JSON.stringify(stampObject));
            this.stampPreviousWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(obj.wrapper.actualSize) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(obj.wrapper.actualSize.width) ?
                obj.wrapper.actualSize.width : null;
            this.stampPerviousHeight = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(obj.wrapper.actualSize) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(obj.wrapper.actualSize.height) ?
                obj.wrapper.actualSize.height : null;
        }
        if (this.isPasted && obj.shapeAnnotationType === 'Stamp') {
            this.stampOriginalWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(obj.wrapper.actualSize) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(obj.wrapper.actualSize.width) ?
                obj.wrapper.actualSize.width : null;
            this.stampOriginalHeight = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(obj.wrapper.actualSize) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(obj.wrapper.actualSize.height) ?
                obj.wrapper.actualSize.height : null;
        }
        var canvas = this.initContainer(obj);
        var content;
        if (!canvas.children) {
            canvas.children = [];
        }
        if (!content) {
            content = this.init(obj, canvas);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationModule) && obj.shapeAnnotationType === 'FreeText'
            && obj.calloutLines && obj.calloutLines.length > 0) {
            var container = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Canvas */ .Hl();
            var segment = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
            segment.id = obj.id + '_path';
            var srcDecorator = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
            segment = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getSegmentElement */ .cT)(obj, segment, container);
            var points = [];
            points = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getConnectorPoints */ .Pv)(obj);
            points = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .clipDecorators */ .ZM)(obj, points);
            var bounds = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Rect */ .rw.toBounds(points);
            container.width = bounds.width;
            container.height = bounds.height;
            container.offsetX = bounds.x + container.pivot.x * bounds.width;
            container.offsetY = bounds.y + container.pivot.y * bounds.height;
            var anglePoints = obj.vertexPoints;
            srcDecorator = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getDecoratorElement */ .Y9)(obj, points[0], anglePoints[1], true);
            srcDecorator.id = obj.id + '_srcDec';
            segment.style['fill'] = 'transparent';
            container.style.strokeColor = 'transparent';
            container.style.fill = 'transparent';
            container.style.strokeWidth = 0;
            container.children = [];
            (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .setElementStype */ .YM)(obj, segment);
            container.children.push(segment);
            container.children.push(srcDecorator);
            for (var i = 0; i < container.children.length; i++) {
                var child = container.children[parseInt(i.toString(), 10)];
                if (child.id.includes('srcDec') || child.id.includes('tarDec')) {
                    if (!(obj.sourceDecoraterShapes === 'Butt' || obj.taregetDecoraterShapes === 'Butt')) {
                        child.width = 12 * obj.thickness;
                    }
                    child.height = 12 * obj.thickness;
                }
            }
            container.id = obj.id;
            container.offsetX = segment.offsetX;
            container.offsetY = segment.offsetY;
            container.width = segment.width;
            container.height = segment.height;
            points = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getConnectorPoints */ .Pv)(obj);
            container.measure(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Size */ .or(container.width, container.height));
            container.arrange(container.desiredSize);
            obj.calloutLinesWrapper = container;
        }
        canvas.rotateAngle = obj.rotateAngle;
        if (obj.wrapper.children[1] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
            obj.wrapper.children[1].isEJ2 = true;
            if (obj.shapeAnnotationType === 'FreeText') {
                obj.wrapper.children[1].isFreeText = true;
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(obj) && obj.shapeAnnotationType === 'Stamp' && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(obj.wrapper.children[2]) && obj.wrapper.children[2] && obj.wrapper.children[2] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
            obj.wrapper.children[2].isEJ2 = true;
        }
        canvas.measure(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Size */ .or(obj.wrapper.width, obj.wrapper.height));
        canvas.arrange(canvas.desiredSize);
        if (this.isDynamicStamps) {
            this.pdfViewer.annotation.stampAnnotationModule.updateSessionStorage(obj, null, 'dynamicStamp');
            this.isDynamicStamps = false;
        }
        if (obj.wrapper instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI) {
            if (obj.shapeAnnotationType === 'Stamp') {
                obj.bounds.width = obj.wrapper.bounds.width;
                obj.bounds.height = obj.wrapper.bounds.height;
                obj.bounds.x = obj.wrapper.bounds.x;
                obj.bounds.y = obj.wrapper.bounds.y;
            }
        }
    };
    /**
     * Allows to initialize the UI of a node
     */
    /**
     * @private
     * @param {PdfAnnotationBaseModel | PdfFormFieldBaseModel} obj - Specified the annotation object.
     * @param {Container} canvas - Specified the canvas element.
     * @returns {DrawingElement} - Returns the drawing element.
     */
    Drawing.prototype.init = function (obj, canvas) {
        var content;
        content = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI();
        var pathContent;
        var basicElement;
        var isStamp = false;
        var annotationSettings = this.pdfViewer.annotationModule ? this.pdfViewer.annotationModule.findAnnotationSettings(obj) : {};
        var annotationMaxHeight = 0;
        var annotationMaxWidth = 0;
        var annotationMinHeight = 0;
        var annotationMinWidth = 0;
        if (annotationSettings.minWidth || annotationSettings.maxWidth || annotationSettings.minHeight || annotationSettings.maxHeight) {
            annotationMaxHeight = annotationSettings.maxHeight ? annotationSettings.maxHeight : 2000;
            annotationMaxWidth = annotationSettings.maxWidth ? annotationSettings.maxWidth : 2000;
            annotationMinHeight = annotationSettings.minHeight ? annotationSettings.minHeight : 0;
            annotationMinWidth = annotationSettings.minWidth ? annotationSettings.minWidth : 0;
        }
        var isAnnotationSet = false;
        if (annotationMinHeight || annotationMinWidth || annotationMaxHeight || annotationMaxWidth) {
            isAnnotationSet = true;
        }
        if (obj.formFieldAnnotationType) {
            content = this.initFormFields(obj, content, canvas);
        }
        else {
            content = this.initAnnotationObject(obj, pathContent, content, canvas, isStamp, basicElement, isAnnotationSet, annotationMaxHeight, annotationMaxWidth, annotationMinWidth, annotationMinHeight);
        }
        content.id = obj.id + '_content';
        content.relativeMode = 'Object';
        if (obj.shapeAnnotationType !== 'Stamp') {
            if (obj.bounds.width !== undefined) {
                content.width = obj.bounds.width;
                if (isAnnotationSet) {
                    if ((content.width < annotationMinWidth) || (content.width > annotationMaxWidth)) {
                        if (content.width < annotationMinWidth) {
                            content.width = annotationMinWidth;
                        }
                        if (content.width > annotationMaxWidth) {
                            content.width = annotationMaxWidth;
                        }
                    }
                }
            }
            content.horizontalAlignment = 'Stretch';
            if (obj.bounds.height !== undefined) {
                content.height = obj.bounds.height;
                if (isAnnotationSet) {
                    if ((content.height < annotationMinHeight) || (content.width > annotationMaxHeight)) {
                        if (content.height < annotationMinHeight) {
                            content.height = annotationMinHeight;
                        }
                        if (content.height > annotationMaxHeight) {
                            content.height = annotationMaxHeight;
                        }
                    }
                }
            }
            (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .setElementStype */ .YM)(obj, content);
            if (this.pdfViewer.viewerBase.drawSignatureWithTool && obj.shapeAnnotationType === 'SignatureText') {
                content.style.strokeWidth = 0;
            }
        }
        content.isRectElement = true;
        content.verticalAlignment = 'Stretch';
        // Carry cloud-border metadata onto the wrapper so the canvas renderer can pick it up.
        content.borderStyle = obj.borderStyle;
        content.cloudIntensity = obj.cloudIntensity;
        return content;
    };
    Drawing.prototype.initFormFields = function (obj, content, canvas) {
        switch (obj.formFieldAnnotationType) {
            case 'Textbox':
            case 'PasswordField':
            case 'Checkbox':
            case 'RadioButton':
            case 'DropdownList':
            case 'ListBox':
            case 'Button':
            case 'SignatureField':
            case 'InitialField':
            case 'BarcodeField': {
                var htmlContent = new _html_element__WEBPACK_IMPORTED_MODULE_7__/* .DiagramHtmlElement */ .d();
                content = htmlContent;
                content.id = obj.id + '_content';
                canvas.children.push(content);
                break;
            }
        }
        return content;
    };
    Drawing.prototype.initAnnotationObject = function (obj, pathContent, content, canvas, isStamp, basicElement, isAnnotationSet, annotationMaxHeight, annotationMaxWidth, annotationMinWidth, annotationMinHeight) {
        switch (obj.shapeAnnotationType) {
            case 'Ellipse':
                pathContent = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
                pathContent.data = 'M80.5,12.5 C80.5,19.127417 62.59139,24.5 40.5,24.5 C18.40861,24.5 0.5,19.127417 0.5,12.5' +
                    'C0.5,5.872583 18.40861,0.5 40.5,0.5 C62.59139,0.5 80.5,5.872583 80.5,12.5 z';
                content = pathContent;
                canvas.children.push(content);
                if (obj.enableShapeLabel) {
                    var textLabel = this.textElement(obj);
                    textLabel.content = obj.labelContent;
                    textLabel.style.color = obj.fontColor;
                    textLabel.style.strokeColor = obj.labelBorderColor;
                    textLabel.style.fill = obj.labelFillColor;
                    textLabel.style.fontSize = obj.fontSize;
                    textLabel.style.fontFamily = obj.fontFamily;
                    textLabel.style.opacity = obj.labelOpacity;
                    canvas.children.push(textLabel);
                }
                break;
            case 'Path':
                pathContent = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
                pathContent.data = obj.data;
                content = pathContent;
                canvas.children.push(content);
                break;
            case 'HandWrittenSignature':
            case 'Ink':
                pathContent = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
                pathContent.data = obj.data;
                pathContent.style.strokeColor = obj.strokeColor;
                pathContent.style.strokeWidth = obj.thickness;
                pathContent.style.opacity = obj.opacity;
                // R-18 / Phase 3 architectural fix (mirror of TextMarkup pattern):
                // for Freehand Highlight (Ink with enableInkHighlight = true) the
                // stroke is painted directly on _blendAnnotationsIntoCanvas_ by
                // InkAnnotation.renderExistingInkSignature. The diagram wrapper's
                // PathElement is made transparent here so that any re-render via
                // refreshCanvasDiagramLayer / refreshDiagramElements (including
                // selection-driven redraws, property changes, and undo/redo)
                // cannot repaint an opaque stroke onto _annotationCanvas_ and
                // cover the page text. The wrapper itself stays in the EJ2
                // nameTable / z-index table so the adorner layer (selection
                // border + thumbs) is still positioned correctly.
                //
                // The flag is also propagated onto the wrapper and the inner
                // PathElement so future render paths that read it can recognise
                // the FH variant without reaching back to the model.
                if (obj.enableInkHighlight) {
                    canvas.enableInkHighlight = true;
                    pathContent.enableInkHighlight = true;
                }
                content = pathContent;
                canvas.children.push(content);
                break;
            case 'Polygon':
                pathContent = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
                pathContent.data = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getPolygonPath */ .Ul)(obj.vertexPoints);
                content = pathContent;
                canvas.children.push(content);
                break;
            case 'Stamp': {
                isStamp = true;
                this.isDynamicStamps = true;
                var copiedObject = void 0;
                if (this.isPasted) {
                    var id = this.pdfViewer.clipboardData.clipObject[0].id;
                    copiedObject = this.pdfViewer.nameTable["" + id];
                }
                if (obj.isDynamicStamp) {
                    canvas.horizontalAlignment = 'Left';
                    basicElement = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI();
                    content = basicElement;
                    content.cornerRadius = 10;
                    content.style.fill = obj.stampFillColor;
                    content.style.strokeColor = obj.stampStrokeColor;
                    canvas.children.push(content);
                    var textele = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP();
                    textele.style.fontFamily = 'Helvetica';
                    textele.style.fontSize = 14;
                    textele.style.italic = true;
                    textele.style.bold = true;
                    textele.style.color = obj.fillColor;
                    textele.rotateValue = undefined;
                    textele.content = obj.dynamicText;
                    textele.style.textAlign = 'Left';
                    textele.relativeMode = 'Point';
                    textele.margin.left = 5;
                    textele.margin.bottom = 3;
                    textele.setOffsetWithRespectToBounds(0, 0.75, null);
                    if (isAnnotationSet) {
                        var targetWidth = obj.bounds.width;
                        var iconPadding = targetWidth * 0.02;
                        var iconInnerWidth = Math.max(0, targetWidth - 2 * iconPadding);
                        textele.style.fontSize = this.fontSizeCalculation(obj, textele, iconInnerWidth, textele.content);
                    }
                    if (obj.annotationAddMode === 'Existing Annotation' || obj.annotationAddMode === 'Imported Annotation') {
                        var targetWidth = obj.bounds.width;
                        var targetHeight = obj.bounds.height;
                        var iconPadding = targetWidth * 0.02;
                        var iconInnerWidth = Math.max(0, targetWidth - 2 * iconPadding);
                        textele.style.fontSize = this.fontSizeCalculation(obj, textele, iconInnerWidth, textele.content);
                        var metrics = this.measureTextMetrics(obj, textele.content, textele.style.fontSize, textele.style.fontFamily);
                        var bottomOffset = (targetHeight * 0.25 - metrics.height) / 8;
                        textele.margin.bottom = Math.max(0, bottomOffset);
                        if (textele.margin.bottom < 1) {
                            textele.margin.bottom = 5;
                        }
                        textele.margin.left = (targetWidth - metrics.width) / 2;
                    }
                    if (this.isPasted) {
                        textele.style.fontSize = copiedObject.wrapper.children[1].style.fontSize;
                        textele.margin.left = copiedObject.wrapper.children[1].margin.left;
                    }
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationModule) && this.pdfViewer.annotationModule.isUndoRedoAction) {
                        textele.style.fontSize = this.stampPreviousSize[1].style.fontSize;
                    }
                    if (obj.id !== 'diagram_helper') {
                        canvas.children.push(textele);
                    }
                    var textele1 = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP();
                    textele1.style.fontFamily = 'Helvetica';
                    textele1.style.fontSize = obj.fontSize;
                    textele1.style.italic = true;
                    textele1.style.bold = true;
                    textele1.style.color = obj.fillColor;
                    textele1.rotateValue = undefined;
                    textele1.content = obj.icon.toUpperCase();
                    textele1.style.textAlign = 'Left';
                    textele1.relativeMode = 'Point';
                    textele1.margin.left = 5;
                    textele1.margin.top = 4;
                    textele1.setOffsetWithRespectToBounds(0, 0.1, null);
                    if (isAnnotationSet) {
                        var targetWidth = obj.bounds.width;
                        var iconWidth = targetWidth;
                        if (textele1.content === 'REVISED' || textele1.content === 'REVIEWED' ||
                            textele1.content === 'RECEIVED' || textele1.content === 'APPROVED') {
                            iconWidth = iconWidth / 2;
                        }
                        else if (textele1.content === 'CONFIDENTIAL' || textele1.content === 'NOT APPROVED') {
                            iconWidth = iconWidth * (3 / 4);
                        }
                        var iconPadding = iconWidth * 0.02;
                        var iconInnerWidth = Math.max(0, iconWidth - 2 * iconPadding);
                        textele1.style.fontSize = this.fontSizeCalculation(obj, textele1, iconInnerWidth, textele1.content);
                    }
                    if (obj.annotationAddMode === 'Existing Annotation' || obj.annotationAddMode === 'Imported Annotation') {
                        var targetWidth = obj.bounds.width;
                        var targetHeight = obj.bounds.height;
                        var iconWidth = targetWidth;
                        if (textele1.content === 'REVISED' || textele1.content === 'REVIEWED' ||
                            textele1.content === 'RECEIVED' || textele1.content === 'APPROVED') {
                            iconWidth = iconWidth / 2;
                        }
                        else if (textele1.content === 'CONFIDENTIAL' || textele1.content === 'NOT APPROVED') {
                            iconWidth = iconWidth * (3 / 4);
                        }
                        var iconPadding = iconWidth * 0.02;
                        var iconInnerWidth = Math.max(0, iconWidth - 2 * iconPadding);
                        textele1.style.fontSize = this.fontSizeCalculation(obj, textele1, iconInnerWidth, textele1.content);
                        var metrics = this.measureTextMetrics(obj, textele1.content, textele1.style.fontSize, textele1.style.fontFamily);
                        var topOffset = (targetHeight * 0.75 - metrics.height) / 10;
                        textele1.margin.top = Math.max(0, topOffset);
                        if (textele1.content === 'CONFIDENTIAL' || textele1.content === 'NOT APPROVED') {
                            textele1.margin.left = (targetWidth - (metrics.width * (4 / 3))) / 2;
                        }
                        else {
                            textele1.margin.left = (targetWidth - (metrics.width * 2)) / 2;
                        }
                    }
                    if (this.isPasted) {
                        textele1.style.fontSize = copiedObject.wrapper.children[2].style.fontSize;
                        textele1.margin.left = copiedObject.wrapper.children[2].margin.left;
                        textele1.margin.top = copiedObject.wrapper.children[2].margin.top;
                        content.width = this.stampOriginalWidth;
                        content.height = this.stampOriginalHeight;
                    }
                    else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationModule) && this.pdfViewer.annotationModule.isUndoRedoAction) {
                        textele1.style.fontSize = this.stampPreviousSize[2].style.fontSize;
                        content.width = this.stampPreviousWidth;
                        content.height = this.stampPerviousHeight;
                    }
                    else {
                        content.width = obj.bounds.width;
                        content.height = obj.bounds.height;
                    }
                    content.style.opacity = obj.opacity;
                    textele1.id = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .randomId */ .zE)() + '_stamp';
                    if (obj.id !== 'diagram_helper') {
                        canvas.children.push(textele1);
                    }
                }
                else {
                    canvas.horizontalAlignment = 'Left';
                    basicElement = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI();
                    content = basicElement;
                    content.cornerRadius = 10;
                    content.style.fill = obj.stampFillColor;
                    content.style.strokeColor = obj.stampStrokeColor;
                    canvas.children.push(content);
                    if (obj.icon === 'Accepted' || obj.icon === 'Rejected') {
                        content.style.fill = 'transparent';
                        content.style.strokeColor = 'transparent';
                        var pathContent1 = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
                        pathContent1.id = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .randomId */ .zE)() + '_stamp';
                        pathContent1.data = obj.data;
                        pathContent1.width = obj.bounds.width;
                        if (isAnnotationSet && (obj.bounds.width > annotationMaxWidth)) {
                            pathContent1.width = annotationMaxWidth;
                            obj.bounds.width = annotationMaxWidth;
                        }
                        pathContent1.height = obj.bounds.height;
                        if (isAnnotationSet && (obj.bounds.height > annotationMaxHeight)) {
                            pathContent1.height = annotationMaxHeight;
                            obj.bounds.height = annotationMaxHeight;
                        }
                        var content1 = pathContent1;
                        pathContent1.style.fill = obj.fillColor;
                        pathContent1.style.strokeColor = obj.strokeColor;
                        pathContent1.style.opacity = obj.opacity;
                        content.width = obj.bounds.width;
                        content.height = obj.bounds.height;
                        content.style.opacity = obj.opacity;
                        canvas.children.push(content1);
                    }
                    else {
                        var textele1 = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP();
                        textele1.style.fontFamily = 'Helvetica';
                        textele1.style.fontSize = obj.fontSize;
                        textele1.style.italic = true;
                        textele1.style.bold = true;
                        textele1.style.color = obj.fillColor;
                        textele1.rotateValue = undefined;
                        textele1.style.textAlign = 'Left';
                        textele1.content = obj.icon.toUpperCase();
                        textele1.relativeMode = 'Point';
                        textele1.setOffsetWithRespectToBounds(0, 0.1, null);
                        if (isAnnotationSet) {
                            var targetWidth = obj.bounds.width;
                            var paddingX = targetWidth * 0.05;
                            var innerWidth_1 = Math.max(0, targetWidth - 2 * paddingX);
                            textele1.style.fontSize = this.fontSizeCalculation(obj, textele1, innerWidth_1, textele1.content);
                        }
                        var metrics = this.measureTextMetrics(obj, textele1.content, textele1.style.fontSize, textele1.style.fontFamily);
                        textele1.margin.top = 5;
                        textele1.margin.left = ((obj.bounds.width) - metrics.width) / 2;
                        if (obj.annotationAddMode === 'Existing Annotation' || obj.annotationAddMode === 'Imported Annotation') {
                            var targetWidth = obj.bounds.width;
                            var targetHeight = obj.bounds.height;
                            var paddingX = targetWidth * 0.05;
                            var innerWidth_2 = Math.max(0, targetWidth - 2 * paddingX);
                            textele1.style.fontSize = this.fontSizeCalculation(obj, textele1, innerWidth_2, textele1.content);
                            var metrics_1 = this.measureTextMetrics(obj, textele1.content, textele1.style.fontSize, textele1.style.fontFamily);
                            var leftOffset = (targetWidth - metrics_1.width) / 2;
                            textele1.margin.left = Math.max(0, leftOffset);
                            textele1.margin.top = (targetHeight - metrics_1.height) / 2;
                        }
                        if (this.isPasted) {
                            textele1.style.fontSize = copiedObject.wrapper.children[1].style.fontSize;
                            textele1.margin.left = copiedObject.wrapper.children[1].margin.left;
                            // Preserve original top margin on paste to keep alignment consistent
                            textele1.margin.top = copiedObject.wrapper.children[1].margin.top;
                            // Preserve bottom margin as well for single-line stamps
                            textele1.margin.bottom = copiedObject.wrapper.children[1].margin.bottom;
                            content.width = this.stampOriginalWidth;
                            content.height = this.stampOriginalHeight;
                        }
                        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationModule) && this.pdfViewer.annotationModule.isUndoRedoAction) {
                            textele1.style.fontSize = this.stampPreviousSize[1].style.fontSize;
                            textele1.margin.top = this.stampPreviousSize[1].margin.top -
                                (this.stampPreviousSize[1].margin.top * 0.5);
                            textele1.margin.left = this.stampPreviousSize[1].margin.left;
                            content.width = this.stampPreviousWidth;
                            content.height = this.stampPerviousHeight;
                        }
                        else {
                            content.width = obj.bounds.width;
                            content.height = obj.bounds.height;
                        }
                        content.style.opacity = obj.opacity;
                        textele1.id = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .randomId */ .zE)() + '_stamp';
                        if (obj.id !== 'diagram_helper') {
                            canvas.children.push(textele1);
                        }
                    }
                }
                break;
            }
            case 'Image':
            case 'SignatureImage': {
                var pathContent11 = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ImageElement */ .C$();
                pathContent11.source = obj.data;
                content = pathContent11;
                content.style.strokeWidth = 0;
                canvas.children.push(content);
                break;
            }
            case 'Rectangle':
            case 'Redaction':
                basicElement = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI();
                content = basicElement;
                if (obj.shapeAnnotationType === 'Rectangle') {
                    content.thickness = obj.thickness;
                }
                canvas.children.push(content);
                if (obj.enableShapeLabel) {
                    var textLabel = this.textElement(obj);
                    textLabel.content = obj.labelContent;
                    textLabel.style.color = obj.fontColor;
                    textLabel.style.strokeColor = obj.labelBorderColor;
                    textLabel.style.fill = obj.labelFillColor;
                    textLabel.style.fontSize = obj.fontSize;
                    textLabel.style.fontFamily = obj.fontFamily;
                    textLabel.style.opacity = obj.labelOpacity;
                    canvas.children.push(textLabel);
                }
                break;
            case 'Link':
                basicElement = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI();
                content = basicElement;
                content.thickness = obj.thickness;
                canvas.children.push(content);
                break;
            case 'Perimeter': {
                pathContent = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
                pathContent.data = 'M80.5,12.5 C80.5,19.127417 62.59139,24.5 40.5,24.5 C18.40861,24.5 0.5,19.127417 0.5,12.5' +
                    'C0.5,5.872583 18.40861,0.5 40.5,0.5 C62.59139,0.5 80.5,5.872583 80.5,12.5 z';
                content = pathContent;
                (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .setElementStype */ .YM)(obj, pathContent);
                canvas.children.push(content);
                basicElement = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI();
                basicElement.id = 'perimeter_' + (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .randomId */ .zE)();
                basicElement.height = .2;
                basicElement.width = .2;
                basicElement.transform = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .RotateTransform */ .kA.Self;
                basicElement.horizontalAlignment = 'Stretch';
                this.setNodePosition(basicElement, obj);
                basicElement.rotateAngle = obj.rotateAngle;
                (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .setElementStype */ .YM)(obj, basicElement);
                canvas.children.push(basicElement);
                var textele = this.textElement(obj);
                textele = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP();
                textele.content = textele.content = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .findPointsLength */ .bj)([
                    { x: obj.bounds.x, y: obj.bounds.y },
                    { x: obj.bounds.x + obj.bounds.width, y: obj.bounds.y + obj.bounds.height }
                ]).toString();
                textele.rotateValue = { y: -10, angle: obj.rotateAngle };
                canvas.children.push(textele);
                break;
            }
            case 'Radius': {
                pathContent = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
                pathContent.data = 'M80.5,12.5 C80.5,19.127417 62.59139,24.5 40.5,24.5 C18.40861,24.5 0.5,19.127417 0.5,12.5' +
                    'C0.5,5.872583 18.40861,0.5 40.5,0.5 C62.59139,0.5 80.5,5.872583 80.5,12.5 z';
                content = pathContent;
                (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .setElementStype */ .YM)(obj, pathContent);
                canvas.children.push(content);
                basicElement = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI();
                basicElement.id = 'radius_' + (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .randomId */ .zE)();
                basicElement.height = .2;
                basicElement.width = obj.bounds.width / 2;
                basicElement.transform = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .RotateTransform */ .kA.Self;
                this.setNodePosition(basicElement, obj);
                basicElement.rotateAngle = obj.rotateAngle;
                (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .setElementStype */ .YM)(obj, basicElement);
                canvas.children.push(basicElement);
                var radiusTextEle = this.textElement(obj);
                if (obj.enableShapeLabel) {
                    radiusTextEle.style.color = obj.fontColor;
                    radiusTextEle.style.strokeColor = obj.labelBorderColor;
                    radiusTextEle.style.fill = obj.labelFillColor;
                    radiusTextEle.style.fontSize = obj.fontSize;
                    radiusTextEle.style.fontFamily = obj.fontFamily;
                    radiusTextEle.style.opacity = obj.labelOpacity;
                }
                var length_1 = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .findPointsLength */ .bj)([
                    { x: obj.bounds.x, y: obj.bounds.y },
                    { x: obj.bounds.x + obj.bounds.width, y: obj.bounds.y + obj.bounds.height }
                ]);
                if (!this.pdfViewer.enableImportAnnotationMeasurement && obj.notes && obj.notes !== '') {
                    radiusTextEle.content = obj.notes;
                }
                else if (obj.enableShapeLabel && obj.labelContent) {
                    radiusTextEle.content = obj.labelContent;
                }
                else {
                    radiusTextEle.content = this.pdfViewer.annotation.measureAnnotationModule.setConversion((obj.bounds.width / 2) *
                        this.pdfViewer.annotation.measureAnnotationModule.pixelToPointFactor, obj);
                }
                radiusTextEle.rotateValue = { y: -10, x: obj.bounds.width / 4, angle: obj.rotateAngle };
                canvas.children.push(radiusTextEle);
                break;
            }
            case 'StickyNotes': {
                var pathContent2 = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ImageElement */ .C$();
                pathContent2.source = obj.data;
                pathContent2.width = obj.bounds.width;
                pathContent2.height = obj.bounds.height;
                pathContent2.style.strokeColor = obj.strokeColor;
                pathContent2.style.strokeWidth = 0;
                content = pathContent2;
                canvas.children.push(content);
                break;
            }
            case 'SignatureText': {
                var rectElements = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI();
                rectElements.style.strokeWidth = 0;
                content = rectElements;
                content.style.strokeWidth = 0;
                canvas.style.strokeWidth = 0;
                canvas.children.push(content);
                var signatureText = this.textElement(obj);
                signatureText.style.fontFamily = obj.fontFamily;
                signatureText.style.fontSize = obj.fontSize;
                signatureText.style.textAlign = 'Left';
                signatureText.rotateValue = undefined;
                signatureText.content = obj.data;
                signatureText.style.strokeWidth = 0;
                canvas.children.push(signatureText);
                break;
            }
            case 'FreeText': {
                var rectElement = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI();
                content = rectElement;
                content.borderStyle = obj.borderStyle;
                content.cloudIntensity = obj.cloudIntensity;
                canvas.children.push(content);
                var freeTextEle = this.textElement(obj);
                freeTextEle = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP();
                freeTextEle.style.fontFamily = obj.fontFamily;
                freeTextEle.style.fontSize = obj.fontSize;
                freeTextEle.style.textAlign = 'Left';
                if (obj.textAlign.toLowerCase() === 'center') {
                    freeTextEle.style.textAlign = 'Center';
                }
                else if (obj.textAlign.toLowerCase() === 'right') {
                    freeTextEle.style.textAlign = 'Right';
                }
                else if (obj.textAlign.toLowerCase() === 'justify') {
                    freeTextEle.style.textAlign = 'Justify';
                }
                freeTextEle.style.color = obj.fontColor;
                freeTextEle.style.bold = obj.font.isBold;
                freeTextEle.style.italic = obj.font.isItalic;
                if (obj.font.isUnderline !== undefined) {
                    if (obj.font.isUnderline === true) {
                        if (obj.font.isStrikeout) {
                            freeTextEle.style.textDecoration = 'Underline LineThrough';
                        }
                        else {
                            freeTextEle.style.textDecoration = 'Underline';
                        }
                    }
                    else {
                        if (obj.font.isStrikeout) {
                            if (freeTextEle.style.textDecoration === 'Underline LineThrough') {
                                freeTextEle.style.textDecoration = 'LineThrough';
                            }
                            else {
                                freeTextEle.style.textDecoration = 'None';
                            }
                        }
                    }
                }
                if (obj.font.isStrikeout !== undefined) {
                    if (obj.font.isStrikeout === true) {
                        if (obj.font.isUnderline) {
                            freeTextEle.style.textDecoration = 'Underline LineThrough';
                        }
                        else {
                            freeTextEle.style.textDecoration = 'LineThrough';
                        }
                    }
                    else {
                        if (!obj.font.isUnderline) {
                            if (freeTextEle.style.textDecoration === 'Underline LineThrough') {
                                freeTextEle.style.textDecoration = 'Underline';
                            }
                            else {
                                freeTextEle.style.textDecoration = 'None';
                            }
                        }
                    }
                }
                freeTextEle.rotateValue = undefined;
                freeTextEle.content = obj.dynamicText;
                freeTextEle.style.opacity = obj.opacity;
                freeTextEle.style.strokeWidth = obj.thickness;
                if (obj.isSignatureText) {
                    freeTextEle.margin.left = 4;
                    freeTextEle.margin.right = 5;
                    freeTextEle.margin.top = 5 * (obj.fontSize / 16);
                }
                else {
                    freeTextEle.margin.left = 0;
                    freeTextEle.margin.right = 0;
                    freeTextEle.margin.top = 0;
                }
                this.isPasted = false;
                if (this.pdfViewer.freeTextSettings.enableAutoFit) {
                    freeTextEle.style.textWrapping = 'Wrap';
                }
                else {
                    freeTextEle.style.textWrapping = 'WrapWithOverflow';
                }
                freeTextEle.relativeMode = 'Point';
                freeTextEle.setOffsetWithRespectToBounds(0, 0, null);
                freeTextEle.relativeMode = 'Point';
                canvas.children.push(freeTextEle);
                break;
            }
        }
        content.id = obj.id + '_content';
        content.relativeMode = 'Object';
        if (!isStamp) {
            if (obj.bounds.width !== undefined) {
                content.width = obj.bounds.width;
                if (isAnnotationSet) {
                    if ((content.width < annotationMinWidth) || (content.width > annotationMaxWidth)) {
                        if (content.width < annotationMinWidth) {
                            content.width = annotationMinWidth;
                        }
                        if (content.width > annotationMaxWidth) {
                            content.width = annotationMaxWidth;
                        }
                    }
                }
            }
            content.horizontalAlignment = 'Stretch';
            if (obj.bounds.height !== undefined) {
                content.height = obj.bounds.height;
                if (isAnnotationSet) {
                    if ((content.height < annotationMinHeight) || (content.width > annotationMaxHeight)) {
                        if (content.height < annotationMinHeight) {
                            content.height = annotationMinHeight;
                        }
                        if (content.height > annotationMaxHeight) {
                            content.height = annotationMaxHeight;
                        }
                    }
                }
            }
            (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .setElementStype */ .YM)(obj, content);
        }
        content.isRectElement = true;
        content.verticalAlignment = 'Stretch';
        return content;
    };
    Drawing.prototype.textElement = function (obj) {
        var textele = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP();
        (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .setElementStype */ .YM)(obj, textele);
        textele.horizontalAlignment = 'Center';
        textele.verticalAlignment = obj.shapeAnnotationType === 'SignatureText' ? 'Center' : 'Top';
        textele.relativeMode = 'Object';
        textele.setOffsetWithRespectToBounds(.5, .5, 'Absolute');
        return textele;
    };
    /**
     * @private
     * @param {DrawingElement} obj - Specified the drawing element.
     * @param {PdfAnnotationBaseModel} node - Specified the node element.
     * @returns {void}
     */
    Drawing.prototype.setNodePosition = function (obj, node) {
        if (node.shapeAnnotationType === 'Perimeter') {
            obj.offsetX = node.bounds.x + node.bounds.width / 2;
            obj.offsetY = node.bounds.y + node.bounds.height / 2;
        }
        else if (node.shapeAnnotationType === 'Radius') {
            var trasPoint = {
                x: node.bounds.x + (node.bounds.width / 2) +
                    (node.bounds.width / 4), y: node.bounds.y + (node.bounds.height / 2)
            };
            var center = { x: (node.bounds.x + (node.bounds.width / 2)), y: (node.bounds.y + (node.bounds.height / 2)) };
            var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix, node.rotateAngle, center.x, center.y);
            var rotatedPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, trasPoint);
            var newPoint1 = { x: rotatedPoint.x, y: rotatedPoint.y };
            obj.offsetX = newPoint1.x;
            obj.offsetY = newPoint1.y;
            obj.width = node.bounds.width / 2;
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotation object.
     * @returns {Container} - Returns the container element.
     */
    Drawing.prototype.initContainer = function (obj) {
        if (!obj.id) {
            obj.id = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .randomId */ .zE)();
        }
        // Creates canvas element
        var canvas = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Canvas */ .Hl();
        canvas.id = obj.id;
        canvas.offsetX = obj.bounds.x + (obj.bounds.width * 0.5);
        canvas.offsetY = obj.bounds.y + (obj.bounds.height * 0.5);
        canvas.style.fill = 'transparent';
        canvas.style.strokeColor = 'transparent';
        canvas.rotateAngle = obj.rotateAngle;
        canvas.annotationType = obj.shapeAnnotationType;
        obj.wrapper = canvas;
        return canvas;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotation object.
     * @returns {Canvas} - Returns the canvas element.
     */
    Drawing.prototype.initLine = function (obj) {
        if (!obj.id) {
            obj.id = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .randomId */ .zE)();
        }
        var container = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Canvas */ .Hl();
        var segment = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
        segment.id = obj.id + '_path';
        var srcDecorator = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
        var targetDecorator = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN();
        if (obj.vertexPoints.length) {
            obj.sourcePoint = obj.vertexPoints[0];
            obj.targetPoint = obj.vertexPoints[obj.vertexPoints.length - 1];
            for (var i = 0; i < obj.vertexPoints.length; i++) {
                if (i !== 0 && i !== obj.vertexPoints.length - 1) {
                    obj.segments.push(obj.vertexPoints[parseInt(i.toString(), 10)]);
                }
            }
        }
        segment = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getSegmentElement */ .cT)(obj, segment);
        var points = [];
        points = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getConnectorPoints */ .Pv)(obj);
        //  points = this.clipDecorators(this, points);
        var leaders = [];
        var labels = [];
        if (obj.shapeAnnotationType === 'Distance') {
            leaders = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .initLeaders */ .nu)(obj, points);
            labels = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .initDistanceLabel */ .E)(obj, points, this.pdfViewer.annotation.measureAnnotationModule, this.pdfViewer);
        }
        if ((obj.shapeAnnotationType === 'Line' || obj.shapeAnnotationType === 'LineWidthArrowHead') && obj.measureType === 'Perimeter') {
            labels = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .initPerimeterLabel */ .qo)(obj, points, this.pdfViewer.annotation.measureAnnotationModule, this.pdfViewer);
        }
        if (obj.enableShapeLabel === true && !(obj.shapeAnnotationType === 'Distance') && !(obj.measureType === 'Perimeter')) {
            var angle = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Point */ .bR.findAngle(points[0], points[1]);
            var textele = this.textElement(obj);
            textele.id = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .randomId */ .zE)();
            if (!this.pdfViewer.enableImportAnnotationMeasurement && obj.notes && obj.notes !== '') {
                textele.content = obj.notes;
            }
            else {
                textele.content = obj.labelContent;
            }
            textele.style.strokeColor = obj.labelBorderColor;
            textele.style.fill = obj.labelFillColor;
            textele.style.fontSize = obj.fontSize;
            textele.style.color = obj.fontColor;
            textele.style.fontFamily = obj.fontFamily;
            textele.style.opacity = obj.labelOpacity;
            textele.rotateValue = { y: -10, angle: angle };
            labels.push(textele);
        }
        points = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .clipDecorators */ .ZM)(obj, points);
        var bounds = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Rect */ .rw.toBounds(points);
        container.width = bounds.width;
        container.height = bounds.height;
        container.offsetX = bounds.x + container.pivot.x * bounds.width;
        container.offsetY = bounds.y + container.pivot.y * bounds.height;
        var anglePoints = obj.vertexPoints;
        if (obj.shapeAnnotationType === 'Line' || obj.shapeAnnotationType === 'LineWidthArrowHead' || obj.shapeAnnotationType === 'Distance') {
            srcDecorator = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getDecoratorElement */ .Y9)(obj, points[0], anglePoints[1], true);
            targetDecorator = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getDecoratorElement */ .Y9)(obj, points[points.length - 1], anglePoints[anglePoints.length - 2], false);
        }
        srcDecorator.id = obj.id + '_srcDec';
        targetDecorator.id = obj.id + '_tarDec';
        if (obj.shapeAnnotationType === 'Polygon') {
            segment.data = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getPolygonPath */ .Ul)(obj.vertexPoints);
        }
        segment.style['fill'] = 'transparent';
        container.style.strokeColor = 'transparent';
        container.style.fill = 'transparent';
        container.style.strokeWidth = 0;
        container.children = [];
        (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .setElementStype */ .YM)(obj, segment);
        segment.borderStyle = obj.borderStyle;
        segment.cloudIntensity = obj.cloudIntensity;
        container.children.push(segment);
        if (leaders.length > 0) {
            for (var i = 0; i < leaders.length; i++) {
                container.children.push(leaders[parseInt(i.toString(), 10)]);
            }
        }
        if (labels.length > 0) {
            for (var i = 0; i < labels.length; i++) {
                container.children.push(labels[parseInt(i.toString(), 10)]);
            }
        }
        container.children.push(srcDecorator);
        container.children.push(targetDecorator);
        if (obj.shapeAnnotationType === 'LineWidthArrowHead') {
            for (var i = 0; i < container.children.length; i++) {
                var child = container.children[parseInt(i.toString(), 10)];
                if (child.id.includes('srcDec') || child.id.includes('tarDec')) {
                    if (!(obj.sourceDecoraterShapes === 'Butt' || obj.taregetDecoraterShapes === 'Butt')) {
                        child.width = 12 * obj.thickness;
                    }
                    child.height = 12 * obj.thickness;
                }
            }
        }
        container.id = obj.id;
        container.offsetX = segment.offsetX;
        container.offsetY = segment.offsetY;
        container.width = segment.width;
        container.height = segment.height;
        container.annotationType = obj.shapeAnnotationType;
        points = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getConnectorPoints */ .Pv)(obj);
        obj.wrapper = container;
        return container;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotation object.
     * @returns {PdfAnnotationBaseModel} - Returns the added annotaion object.
     */
    Drawing.prototype.add = function (obj) {
        var allowServerDataBind = this.pdfViewer.allowServerDataBinding;
        this.pdfViewer.enableServerDataBinding(false);
        if (obj.formFieldAnnotationType && this.pdfViewer.formDesignerModule) {
            obj = new _pdf_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfFormFieldBase */ .Ev(this.pdfViewer, 'formFields', obj, true);
            obj = this.initObject(obj);
            this.pdfViewer.formFields.push(obj);
        }
        else {
            obj = new _pdf_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationBase */ .fB(this.pdfViewer, 'annotations', obj, true);
            obj = this.initObject(obj);
            this.pdfViewer.annotations.push(obj);
        }
        this.pdfViewer.enableServerDataBinding(allowServerDataBind, true);
        return obj;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotation object.
     * @returns {void}
     */
    Drawing.prototype.remove = function (obj) {
        var allowServerDataBind = this.pdfViewer.allowServerDataBinding;
        this.pdfViewer.enableServerDataBinding(false);
        var index = obj.pageIndex;
        for (var i = 0; i < this.pdfViewer.annotations.length; i++) {
            var annotation = this.pdfViewer.annotations[parseInt(i.toString(), 10)];
            if ((annotation.id && (annotation.id === obj.id || annotation.id.split('_')[0] === obj.id)) || (annotation.wrapper && annotation.wrapper.id === obj.id)) {
                this.pdfViewer.annotations.splice(i, 1);
                var objects = this.getPageObjects(obj.pageIndex);
                for (var j = 0; j < objects.length; j++) {
                    if (objects[parseInt(j.toString(), 10)].id === obj.id) {
                        objects.splice(j, 1);
                        if (obj.shapeAnnotationType === 'Path' || obj.shapeAnnotationType === 'SignatureImage' || obj.shapeAnnotationType === 'SignatureText') {
                            this.refreshCanvasDiagramLayer(undefined, index, obj.id);
                        }
                        else {
                            this.pdfViewer.renderDrawing(undefined, index);
                        }
                    }
                }
                // need to add code snippet to remove from z index table
            }
        }
        for (var i = 0; i < this.pdfViewer.formFields.length; i++) {
            var element = this.pdfViewer.formFields[parseInt(i.toString(), 10)];
            if (element.id === obj.id || element.wrapper.id === obj.id) {
                this.pdfViewer.formFields.splice(i, 1);
                if (this.pdfViewer.formDesignerModule && obj.formFieldAnnotationType) {
                    this.pdfViewer.formFieldCollection.splice(i, 1);
                }
                var objects = this.getPageObjects(obj.pageIndex);
                for (var j = 0; j < objects.length; j++) {
                    if (objects[parseInt(j.toString(), 10)].id === obj.id) {
                        objects.splice(j, 1);
                        break;
                    }
                    if (objects[parseInt(j.toString(), 10)] && objects[parseInt(j.toString(), 10)].id &&
                        objects[parseInt(j.toString(), 10)].id.indexOf(obj.id) !== -1) {
                        objects.splice(j, 1);
                    }
                }
            }
        }
        if (obj.formFieldAnnotationType === 'Textbox' || obj.formFieldAnnotationType === 'Checkbox' || obj.formFieldAnnotationType === 'RadioButton'
            || obj.formFieldAnnotationType === 'PasswordField' || obj.formFieldAnnotationType === 'DropdownList' || obj.formFieldAnnotationType === 'ListBox'
            || obj.formFieldAnnotationType === 'Button' || obj.formFieldAnnotationType === 'SignatureField' || obj.formFieldAnnotationType === 'InitialField'
            || obj.formFieldAnnotationType === 'BarcodeField') {
            var inputField = document.getElementById('form_field_' + obj.id + '_content_html_element');
            if (inputField) {
                inputField.remove();
                this.pdfViewer.renderDrawing(undefined, index);
            }
            for (var i = 0; i < this.pdfViewer.formFieldCollections.length; i++) {
                var element = this.pdfViewer.formFieldCollections[parseInt(i.toString(), 10)];
                if (element.id === obj.id) {
                    this.pdfViewer.formFieldCollections.splice(i, 1);
                }
            }
            for (var i = 0; i < this.pdfViewer.viewerBase.formFieldCollection.length; i++) {
                // eslint-disable-next-line
                if (obj.id == this.pdfViewer.viewerBase.formFieldCollection[i].Key) {
                    this.pdfViewer.viewerBase.formFieldCollection.splice(i, 1);
                }
            }
            var field = {
                // eslint-disable-next-line
                name: obj.name, id: obj.id, value: obj.value, fontFamily: obj.fontFamily, fontSize: obj.fontSize, fontStyle: obj.fontStyle,
                // eslint-disable-next-line
                color: obj.color, backgroundColor: obj.backgroundColor, alignment: obj.alignment, isReadonly: obj.isReadonly, visibility: obj.visibility,
                // eslint-disable-next-line
                maxLength: obj.maxLength, isRequired: obj.isRequired, isPrint: obj.isPrint, rotation: obj.rotateAngle, tooltip: obj.tooltip,
                // eslint-disable-next-line
                options: obj.options, isChecked: obj.isChecked, isSelected: obj.isSelected,
                // eslint-disable-next-line
                customData: obj.customData, lineBound: obj.bounds,
                // eslint-disable-next-line
                pageNumber: obj.pageIndex, insertSpaces: obj.insertSpaces,
                // eslint-disable-next-line
                formFieldAnnotationType: obj.formFieldAnnotationType,
                // eslint-disable-next-line
                borderColor: obj.borderColor, thickness: obj.thickness, isTransparent: obj.isTransparent
            };
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(field) && field.id !== 'diagram_helper') {
                this.pdfViewer.fireFormFieldRemoveEvent('formFieldRemove', field, obj.pageIndex);
                this.pdfViewer.formDesignerModule.removeFieldsFromAnnotationCollections(obj.id, field.name);
            }
        }
        this.pdfViewer.enableServerDataBinding(allowServerDataBind, true);
    };
    /**
     * @private
     * @param {number} pageIndex - Specified the page index.
     * @returns {PdfAnnotationBaseModel[]} - Returns the annotation base model collections.
     */
    Drawing.prototype.getPageObjects = function (pageIndex) {
        var pageTable = this.getPageTable(pageIndex);
        return pageTable.objects;
    };
    /**
     * Build the ImageElement used to paint an annotation from its cached PDF
     * appearance image.
     *
     * @param {any} nameTableAnnot - The annotation entry from pdfViewer.nameTable
     * @param {DrawingElement} renderElement - The wrapper whose offset and pivot to mirror
     * @private
     * @returns {ImageElement} The image element to paint
     */
    Drawing.prototype.buildAppearanceImageElement = function (nameTableAnnot, renderElement) {
        var imageElement = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ImageElement */ .C$();
        imageElement.style.fill = 'transparent';
        imageElement.style.strokeColor = 'transparent';
        imageElement.style.strokeWidth = 0;
        imageElement.source = nameTableAnnot.templateAppearanceImage.src;
        imageElement.offsetX = renderElement.offsetX;
        imageElement.offsetY = renderElement.offsetY;
        imageElement.actualSize = renderElement.actualSize;
        var isLineShape = nameTableAnnot.shapeAnnotationType === 'Line' ||
            nameTableAnnot.shapeAnnotationType === 'LineWidthArrowHead' ||
            nameTableAnnot.shapeAnnotationType === 'Polygon' || nameTableAnnot.shapeAnnotationType === 'Distance';
        if (isLineShape && nameTableAnnot.bounds) {
            imageElement.actualSize = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Size */ .or(nameTableAnnot.bounds.width, nameTableAnnot.bounds.height);
            imageElement.offsetX = nameTableAnnot.bounds.x + (nameTableAnnot.bounds.width * 0.5);
            imageElement.offsetY = nameTableAnnot.bounds.y + (nameTableAnnot.bounds.height * 0.5);
        }
        imageElement.rotateAngle = renderElement.rotateAngle;
        imageElement.parentTransform = renderElement.parentTransform;
        imageElement.pivot = renderElement.pivot;
        imageElement.stretch = 'Stretch';
        return imageElement;
    };
    /**
     * Repaints the given annotation wrappers onto the given canvas WITHOUT
     * clearing the canvas first. Exposes the underlying
     * `refreshDiagramElements` primitive so callers outside `Drawing` can
     * perform partial repaints (e.g. the Ink live-preview regional redraw
     * in ink-annotation.ts) without going through the full-canvas
     * `refreshCanvasDiagramLayer` path.
     *
     * @private
     * @param {HTMLCanvasElement} canvas - The target canvas.
     * @param {DrawingElement[]} wrappers - The wrappers to repaint.
     * @returns {void}
     */
    Drawing.prototype.repaintAnnotations = function (canvas, wrappers) {
        (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .refreshDiagramElements */ .KU)(canvas, wrappers, this.renderer);
    };
    /**
     * @private
     * @param {HTMLCanvasElement} diagramLayer - Specified the diagram layer element.
     * @param {number} pageIndex - Specified the page index.
     * @param {string} objectId - Specified the object id.
     * @returns {void}
     */
    Drawing.prototype.refreshCanvasDiagramLayer = function (diagramLayer, pageIndex, objectId) {
        var _this = this;
        if (!diagramLayer) {
            diagramLayer = this.pdfViewer.viewerBase.getAnnotationCanvas('_annotationCanvas_', pageIndex);
        }
        if (diagramLayer) {
            var zoom = void 0;
            if (diagramLayer.id === this.pdfViewer.element.id + '_print_annotation_layer_' + pageIndex) {
                zoom = 1;
            }
            else {
                zoom = this.pdfViewer.viewerBase.getZoomFactor();
            }
            var width = diagramLayer.width / zoom;
            var height = diagramLayer.height / zoom;
            // Clear using actual canvas pixel size (independent of zoom/renderScale).
            var ctx = diagramLayer.getContext('2d');
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            if (zoom < 1) {
                ctx.lineWidth = ctx.lineWidth / zoom;
            }
            // Apply zoom transform scaled down when the annotation canvas backing store was capped.
            var devicePixelRatio_1 = this.pdfViewer.viewerBase.getWindowDevicePixelRatio();
            var zoomRatio = zoom * devicePixelRatio_1;
            if (!_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.Browser.isDevice || (_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.Browser.isDevice && zoom <= 0.7)) {
                ctx.setTransform(zoomRatio, 0, 0, zoomRatio, 0, 0);
            }
            else {
                ctx.setTransform(zoom, 0, 0, zoom, 0, 0);
            }
            ctx.clearRect(0, 0, width, height);
            var objects = this.getPageObjects(pageIndex);
            var uniqueObjects = objects.filter(function (obj, index, self) {
                if (obj.id.split('_')[0] === 'free') {
                    return true;
                }
                else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(_this.pdfViewer.formDesignerModule)) {
                    return index === self.findIndex(function (t) { return t.id.split('_')[0] === obj.id.split('_')[0]; });
                }
                return index === self.findIndex(function (t) { return t.id === obj.id; });
            });
            for (var i = 0; i < uniqueObjects.length; i++) {
                var renderElement = void 0;
                var currentObject = uniqueObjects[parseInt(i.toString(), 10)];
                // Check if comment filter is active and should skip rendering this annotation
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationModule) &&
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationModule.getCurrentFilterState)) {
                    var filterState = this.pdfViewer.annotationModule.getCurrentFilterState();
                    if (filterState && filterState.applyToDocument) {
                        // Check if annotation was added while filter was active - bypass filter if so
                        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationModule.isNewlyAddedAnnotation) &&
                            this.pdfViewer.annotationModule.isNewlyAddedAnnotation(currentObject.id)) {
                            // New annotation - don't skip rendering
                        }
                        else {
                            // Use pre-computed hidden annotation IDs for efficient filtering
                            var hiddenIds = this.pdfViewer.annotationModule.getHiddenAnnotationIds();
                            var hiddenAnnotationIds = Array.isArray(hiddenIds) ? hiddenIds : [];
                            var annotationIdentifier = currentObject.annotationId || currentObject.annotName;
                            // Skip rendering if annotation is in the hidden IDs set
                            if (hiddenAnnotationIds.indexOf(annotationIdentifier) > -1) {
                                continue;
                            }
                        }
                    }
                }
                if (diagramLayer.id === this.pdfViewer.element.id + '_print_annotation_layer_' + pageIndex) {
                    if (currentObject.isPrint) {
                        var printAnnot = this.pdfViewer.nameTable[currentObject.id];
                        renderElement = printAnnot.wrapper;
                        if (printAnnot.hasPdfAppearance && printAnnot.templateAppearanceImage && !printAnnot.isAppearanceStale) {
                            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .refreshDiagramElements */ .KU)(diagramLayer, [this.buildAppearanceImageElement(printAnnot, renderElement)], this.renderer);
                            continue;
                        }
                        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(renderElement)) {
                            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .refreshDiagramElements */ .KU)(diagramLayer, [renderElement], this.renderer);
                        }
                    }
                }
                else {
                    renderElement = this.pdfViewer.nameTable[currentObject.id].wrapper;
                    var uniqueObjectId = currentObject.id;
                    var uniqueObject = this.pdfViewer.nameTable["" + uniqueObjectId];
                    var appearanceKey = currentObject.templateAppearanceId || currentObject.annotName;
                    // eslint-disable-next-line security/detect-object-injection
                    var cacheEntry = this.pdfViewer.annotationModule.appearanceCache[appearanceKey];
                    if (cacheEntry && cacheEntry.appearanceImage && !uniqueObject.templateAppearanceImage &&
                        !uniqueObject.isAppearanceStale) {
                        uniqueObject.templateAppearanceImage = cacheEntry.appearanceImage;
                        uniqueObject.templateAppearanceId = appearanceKey;
                        if (cacheEntry.hasAP || currentObject.hasPdfAppearance) {
                            uniqueObject.hasPdfAppearance = true;
                        }
                    }
                    if (uniqueObject.hasPdfAppearance && uniqueObject.templateAppearanceImage && !uniqueObject.isAppearanceStale) {
                        (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .refreshDiagramElements */ .KU)(diagramLayer, [this.buildAppearanceImageElement(uniqueObject, renderElement)], this.renderer);
                        continue;
                    }
                    // R-18 / Phase 3 fix (per-wrapper): when the current wrapper is
                    // a Freehand Highlight annotation (Ink with enableInkHighlight = true,
                    // propagated onto the wrapper in initAnnotationObject at
                    // drawing.ts:428-431), redirect this single wrapper's draw to
                    // the blend canvas (_blendAnnotationsIntoCanvas_) which has
                    // mix-blend-mode: multiply so the page text remains visible.
                    //
                    // This is the per-wrapper override of the page-level routing
                    // introduced in annotation.ts:5833-5876. The page-level fix
                    // routes the entire page to the blend canvas when the page
                    // contains any FH annotation. That is too coarse for mixed
                    // pages (Ink + FH on the same page) — plain Ink would also be
                    // drawn on the blend canvas and darken the page underneath
                    // (multiply blend). This guard re-routes plain Ink wrappers
                    // back to the annotation canvas (the diagramLayer argument)
                    // while keeping FH wrappers on the blend canvas.
                    //
                    // Transform sync: the blend canvas is created with
                    // setTransform(1, 0, 0, 1, 0, 0) (mirroring the
                    // TextMarkup pattern at text-markup-annotation.ts:519-527),
                    // while the annotation canvas transform is set at the top
                    // of this function (lines 1266-1272) to the current
                    // zoomRatio. If an FH wrapper is routed to the blend
                    // canvas without resetting its transform, the wrapper is
                    // drawn at zoom=1 while the page underneath is rendered at
                    // the current zoom — the FH stroke appears visually
                    // shifted.
                    //
                    // Fix: read the annotation canvas's transform (via
                    // annotationCtx.getTransform()) and apply it onto the
                    // blend canvas's context. This keeps both canvases on the
                    // same scale and translation, so the FH stroke stays
                    // aligned with the page underneath across selection,
                    // move, resize, undo/redo, refresh, and zoom.
                    //
                    // Reuse tier 3 (state flag) — uses enableInkHighlight
                    // propagated in initAnnotationObject (drawing.ts:428-431)
                    // and now also placed on the annot literal in
                    // renderExistingInkSignature (ink-annotation.ts:655) so
                    // it survives pdfViewer.add -> nameTable for the
                    // load/import/reload path.
                    //
                    // Subject-based fallback (render-time defense-in-depth):
                    // For Apryse-authored, Adobe round-trip, and other external
                    // PDFs that do not use the Syncfusion 'IT' = 'InkHighlight'
                    // marker, the EJ2 wrapper's subject is the stable interop
                    // signal. The product's Freehand Highlight tool writes
                    // Subject = 'Freehand Highlight' or 'Free Hand Highlight'
                    // depending on toolbar mode. We accept both variants plus
                    // minor whitespace variants with a single case-insensitive
                    // regex.
                    //
                    // The subject fallback is gated on shapeAnnotationType ===
                    // 'Ink' so that non-Ink annotations with a similar subject
                    // (a future Freehand Underline, a user-renamed subject,
                    // etc.) are never treated as Freehand Highlight and never
                    // routed to the blend canvas.
                    var targetCanvas = diagramLayer;
                    var isFreehandHighlight = uniqueObject.enableInkHighlight === true ||
                        (uniqueObject.shapeAnnotationType === 'Ink' &&
                            !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(uniqueObject.subject) &&
                            /Free\s*Hand\s*Highlight/i.test(uniqueObject.subject));
                    var annotationCanvas = this.pdfViewer.viewerBase.getAnnotationCanvas('_annotationCanvas_', pageIndex);
                    var isAnnotationLayer = !!diagramLayer && !!annotationCanvas && diagramLayer.id === annotationCanvas.id;
                    if (isFreehandHighlight) {
                        var blendCanvas = this.pdfViewer.viewerBase.getElement('_blendAnnotationsIntoCanvas_' + pageIndex);
                        // Recreate blend canvas if it was removed during page navigation
                        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(blendCanvas)) {
                            var pageDiv = document.getElementById(this.pdfViewer.element.id + '_pageDiv_' + pageIndex);
                            var pageSize = this.pdfViewer.viewerBase.pageSize[parseInt(pageIndex.toString(), 10)];
                            if (pageDiv && pageSize && pageSize.width && pageSize.height) {
                                blendCanvas =
                                    this.pdfViewer.annotationModule
                                        .createBlendAnnotationsIntoCanvas(pageDiv, pageSize.width, pageSize.height, pageIndex);
                            }
                        }
                        if (blendCanvas) {
                            targetCanvas = blendCanvas;
                            if (annotationCanvas && isAnnotationLayer) {
                                var annotationCtx = annotationCanvas.getContext('2d');
                                var blendCtx = targetCanvas.getContext('2d');
                                var transform = annotationCtx.getTransform();
                                blendCtx.setTransform(transform.a, transform.b, transform.c, transform.d, transform.e, transform.f);
                            }
                        }
                    }
                    if ((renderElement && this.shouldRefreshElement(uniqueObject)) ||
                        (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.formDesignerModule)) {
                        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(uniqueObject.properties.data) && uniqueObject.properties.data.includes('base64')) {
                            var image = new Image();
                            image.src = uniqueObject.properties.data;
                            if (window.customStampCollection == null && window.customStampCollection === undefined) {
                                window.customStampCollection = new Map();
                            }
                            if (window.customStampCollection && !window.customStampCollection.get(renderElement.id)) {
                                window.customStampCollection.set(renderElement.id, image);
                            }
                        }
                        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(uniqueObject.properties.value) && uniqueObject.properties.value.includes('base64')) {
                            var image = new Image();
                            image.src = uniqueObject.properties.value;
                            if (window.signatureCollection == null && window.signatureCollection === undefined) {
                                window.signatureCollection = new Map();
                            }
                            if (window.signatureCollection && !window.signatureCollection.get(renderElement.id)) {
                                window.signatureCollection.set(renderElement.id, image);
                            }
                        }
                        if (uniqueObject.shapeAnnotationType === 'Rectangle') {
                            renderElement.children[0].isRectangle = true;
                        }
                        if (renderElement.children[1] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
                            renderElement.children[1].isEJ2 = true;
                        }
                        if (uniqueObject.shapeAnnotationType === 'FreeText' && !uniqueObject.isSignatureText) {
                            renderElement.children[0].isEJ2 = true;
                            renderElement.children[1].isEJ2 = true;
                            if (uniqueObject.calloutLines && uniqueObject.calloutLines.length > 0) {
                                (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .refreshDiagramElements */ .KU)(targetCanvas, [uniqueObject.calloutLinesWrapper], this.renderer);
                            }
                        }
                        if (uniqueObject.shapeAnnotationType === 'Stamp') {
                            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(renderElement.children[0]) &&
                                renderElement.children[0] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .DrawingElement */ .zI) {
                                renderElement.children[0].isEJ2 = true;
                            }
                            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(renderElement.children[1]) &&
                                renderElement.children[0] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
                                renderElement.children[1].isEJ2 = true;
                            }
                            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(renderElement.children[2]) &&
                                renderElement.children[0] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
                                renderElement.children[2].isEJ2 = true;
                            }
                        }
                        if ((uniqueObject.shapeAnnotationType === 'FreeText' && !uniqueObject.isSignatureText) || uniqueObject.shapeAnnotationType === 'Stamp') {
                            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .refreshDiagramElements */ .KU)(targetCanvas, [renderElement], this.renderer, null, uniqueObject.shapeAnnotationType);
                        }
                        else {
                            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .refreshDiagramElements */ .KU)(targetCanvas, [renderElement], this.renderer);
                        }
                    }
                }
            }
        }
        // R-18 / Phase 3 architectural fix (mirror of TextMarkup pattern):
        // repaint Freehand Highlight strokes on the blend canvas after the
        // EJ2 diagram layer refresh. The wrapper's PathElement is transparent
        // for FH (set in initAnnotationObject), so refreshDiagramElements
        // above does not redraw the visible stroke. clearAnnotationCanvas
        // resets canvas.width/height which clears the blend canvas pixels,
        // so any render path that re-triggers clearAnnotationCanvas (resize,
        // zoom, property change) needs to repaint FH strokes here. The
        // refresh is scoped: only pages with at least one FH annotation are
        // touched, and the blend canvas is cleared once before the strokes.
    };
    Drawing.prototype.shouldRefreshElement = function (uniqueObject) {
        var parentObject = this.pdfViewer.nameTable[uniqueObject.id.split('_')[0]];
        return ((!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(parentObject) && uniqueObject.visibility === 'visible') ||
            (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(uniqueObject.subject) && uniqueObject.annotName !== 'SignatureField' && (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(uniqueObject.visibility)) ||
            (uniqueObject.propName === 'annotations' &&
                uniqueObject.shapeAnnotationType !== 'Path' &&
                uniqueObject.shapeAnnotationType !== 'SignatureText' &&
                uniqueObject.shapeAnnotationType !== 'SignatureImage') ||
            (uniqueObject.shapeAnnotationType === 'SignatureImage' &&
                uniqueObject.propName !== 'formFields') ||
            (uniqueObject.shapeAnnotationType === 'SignatureText' &&
                uniqueObject.propName !== 'formFields') || ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(parentObject) && uniqueObject.id === 'diagram_helper'));
    };
    /**
     * @private
     * @param {number} index - Specified the page index.
     * @returns {void}
     */
    Drawing.prototype.clearHighlighter = function (index) {
        var adornerSvg = this.getAdornerLayerSvg(this.pdfViewer.element.id + index + '_diagramAdornerLayer', index);
        if (adornerSvg) {
            var highlighter = adornerSvg.getElementById(adornerSvg.id + '_highlighter');
            if (highlighter) {
                highlighter.parentNode.removeChild(highlighter);
            }
        }
    };
    /**
     * @private
     * @param {string} diagramId - Specified the diagram id.
     * @param {number} index - Specified the page index.
     * @returns {SVGSVGElement} Return the svg element.
     */
    Drawing.prototype.getSelectorElement = function (diagramId, index) {
        var adornerLayer = null;
        var adornerSvg = this.getAdornerLayerSvg(diagramId, index);
        if (adornerSvg) {
            adornerLayer = adornerSvg.getElementById(diagramId + index + '_SelectorElement');
        }
        return adornerLayer;
    };
    /**
     * @private
     * @param {string} diagramId - Specified the diagram id.
     * @param {number} index - Specified the page index.
     * @returns {SVGSVGElement} Return the svg element.
     */
    Drawing.prototype.getAdornerLayerSvg = function (diagramId, index) {
        var adornerLayerSvg = null;
        var diagramElement = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .getDiagramElement */ .AV)(diagramId + index + '_diagramAdornerLayer');
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(diagramElement)) {
            this.pdfViewer.viewerBase.getAnnotationCanvas('_annotationCanvas_', index);
            diagramElement = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .getDiagramElement */ .AV)(diagramId + index + '_diagramAdornerLayer');
        }
        var elementcoll;
        if (diagramElement) {
            elementcoll = diagramElement.getElementsByClassName('e-adorner-layer' + index);
            adornerLayerSvg = elementcoll[0];
        }
        return adornerLayerSvg;
    };
    /**
     * @private
     * @param {number} index - Specified the page index.
     * @returns {void}
     */
    Drawing.prototype.clearSelectorLayer = function (index) {
        var adornerSvg = this.getAdornerLayerSvg(this.pdfViewer.element.id, index);
        if (adornerSvg) {
            var adornerLayerId = this.pdfViewer.adornerSvgLayer ? this.pdfViewer.adornerSvgLayer.id : '';
            var selectionRect = adornerLayerId ?
                adornerSvg.getElementById(adornerLayerId + '_selected_region') : null;
            if (selectionRect) {
                selectionRect.parentNode.removeChild(selectionRect);
            }
            this.clearHighlighter(index);
            var selectorElement = this.getSelectorElement(this.pdfViewer.element.id, index);
            if (selectorElement) {
                var childNodes = selectorElement.childNodes;
                var child = void 0;
                for (var i = childNodes.length; i > 0; i--) {
                    child = childNodes[i - 1];
                    child.parentNode.removeChild(child);
                }
            }
        }
    };
    /**
     * @private
     * @param {number} select - Specified the select value.
     * @param {AnnotationSelectorSettingsModel} currentSelector - Specified the annotation selector element.
     * @param {PdfAnnotationBaseModel} helper - Specified the annotation helper element.
     * @param {boolean} isSelect - Specified the is select or not.
     * @returns {void}
     */
    Drawing.prototype.renderSelector = function (select, currentSelector, helper, isSelect) {
        if (!helper || isSelect) {
            var size = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Size */ .or();
            var selectorModel = this.pdfViewer.selectedItems;
            this.clearSelectorLayer(select);
            if (this.pdfViewer.toolbarModule && this.pdfViewer.toolbarModule.annotationToolbarModule) {
                this.pdfViewer.toolbarModule.annotationToolbarModule.isRedactAnnotSelected = false;
            }
            if (selectorModel.wrapper) {
                if (selectorModel.wrapper.children[1] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
                    selectorModel.wrapper.children[1].isEJ2 = true;
                    if (selectorModel.annotations[0].shapeAnnotationType === 'FreeText') {
                        selectorModel.wrapper.children[1].isFreeText = true;
                    }
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(selectorModel.annotations[0]) && selectorModel.annotations[0].shapeAnnotationType === 'Stamp' && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(selectorModel.wrapper.children[2]) && selectorModel.wrapper.children[2] && selectorModel.wrapper.children[2] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
                    selectorModel.wrapper.children[2].isEJ2 = true;
                }
                selectorModel.wrapper.measure(size);
                var zoom = this.pdfViewer.viewerBase.getZoomFactor();
                selectorModel.wrapper.arrange(selectorModel.wrapper.desiredSize);
                selectorModel.width = selectorModel.wrapper.actualSize.width;
                selectorModel.height = selectorModel.wrapper.actualSize.height;
                selectorModel.offsetX = selectorModel.wrapper.offsetX;
                selectorModel.offsetY = selectorModel.wrapper.offsetY;
                if (selectorModel.annotations.length === 1) {
                    selectorModel.rotateAngle = selectorModel.annotations[0].rotateAngle;
                    selectorModel.wrapper.rotateAngle = selectorModel.annotations[0].rotateAngle;
                    //selectorModel.pivot = selectorModel.annotations[0].pivot;
                }
                var selectorElement = void 0;
                if (selectorModel.formFields.length) {
                    for (var i = 0; i < selectorModel.formFields.length; i++) {
                        var node = selectorModel.formFields[parseInt(i.toString(), 10)];
                        selectorElement = this.getSelectorElement(this.pdfViewer.element.id, select);
                        if (selectorElement && node.pageIndex === select && this.pdfViewer.designerMode) {
                            this.renderResizeHandle(node.wrapper.children[0], selectorElement, selectorModel.thumbsConstraints, zoom, undefined, undefined, undefined, false, true, null, null, currentSelector);
                        }
                        if (this.pdfViewer.formDesignerModule && node.formFieldAnnotationType) {
                            if (!this.pdfViewer.viewerBase.isFormFieldSelect && !this.pdfViewer.viewerBase.isFormFieldMouseDown &&
                                !this.pdfViewer.viewerBase.isFormFieldMouseMove) {
                                this.pdfViewer.viewerBase.isFormFieldSelect = true;
                                var field = {
                                    name: node.name, id: node.id, value: node.value,
                                    fontFamily: node.fontFamily, fontSize: node.fontSize, fontStyle: node.fontStyle,
                                    color: node.color,
                                    backgroundColor: node.backgroundColor,
                                    alignment: node.alignment, isReadonly: node.isReadonly,
                                    visibility: node.visibility,
                                    maxLength: node.maxLength, isRequired: node.isRequired,
                                    isPrint: node.isPrint, rotation: node.rotateAngle, tooltip: node.tooltip,
                                    options: node.options, isChecked: node.isChecked,
                                    isSelected: node.isSelected, bounds: node.bounds,
                                    pageNumber: node.pageIndex, insertSpaces: node.insertSpaces,
                                    formFieldAnnotationType: node.formFieldAnnotationType,
                                    customData: node.customData, borderColor: node.borderColor,
                                    thickness: node.thickness, isTransparent: node.isTransparent
                                };
                                if (!this.pdfViewer.formDesignerModule.isFormFieldSizeUpdated) {
                                    this.pdfViewer.fireFormFieldSelectEvent('formFieldSelect', field, node.pageIndex, this.pdfViewer.formDesignerModule.isProgrammaticSelection);
                                }
                                this.pdfViewer.formDesignerModule.isFormFieldSizeUpdated = false;
                            }
                        }
                    }
                }
                if (selectorModel.annotations.length) {
                    for (var j = 0; j < selectorModel.annotations.length; j++) {
                        var node = selectorModel.annotations[parseInt(j.toString(), 10)];
                        selectorElement = this.getSelectorElement(this.pdfViewer.element.id, select);
                        if (selectorElement && node.pageIndex === select) {
                            if (node.shapeAnnotationType === 'Distance' || node.shapeAnnotationType === 'Line' ||
                                node.shapeAnnotationType === 'LineWidthArrowHead' || node.shapeAnnotationType === 'Polygon') {
                                this.renderEndPointHandle(node, node.wrapper, selectorElement, selectorModel.thumbsConstraints, { scale: zoom, tx: 0, ty: 0 }, undefined, undefined, true, currentSelector);
                            }
                            else {
                                if (node.shapeAnnotationType === 'StickyNotes') {
                                    this.renderResizeHandle(node.wrapper.children[0], selectorElement, selectorModel.thumbsConstraints, zoom, undefined, undefined, undefined, false, true, null, null, currentSelector);
                                }
                                else {
                                    if (this.pdfViewer.tool !== 'Stamp') {
                                        var isSignature = node.shapeAnnotationType === 'Path' || node.formFieldAnnotationType === 'SignatureField' || node.formFieldAnnotationType === 'InitialField';
                                        this.renderResizeHandle(node.wrapper.children[0], selectorElement, selectorModel.thumbsConstraints, zoom, undefined, undefined, undefined, node.shapeAnnotationType === 'Stamp', false, isSignature, (node.shapeAnnotationType === 'FreeText' || node.shapeAnnotationType === 'HandWrittenSignature' || node.shapeAnnotationType === 'SignatureImage' || node.shapeAnnotationType === 'Image' || node.shapeAnnotationType === 'SignatureText'), currentSelector);
                                        if (node.shapeAnnotationType === 'FreeText' && node.calloutLines && node.calloutLines.length > 1) {
                                            this.renderEndPointHandle(node, node.calloutLinesWrapper, selectorElement, selectorModel.thumbsConstraints, { scale: zoom, tx: 0, ty: 0 }, undefined, undefined, true, currentSelector);
                                        }
                                    }
                                }
                            }
                            if (!this.pdfViewer.viewerBase.isNewSignatureAdded && (node.shapeAnnotationType === 'HandWrittenSignature' || node.shapeAnnotationType === 'SignatureText' || node.shapeAnnotationType === 'SignatureImage')) {
                                this.pdfViewer.annotationModule.selectSignature(node.signatureName, node.pageIndex, node);
                            }
                            if (this.pdfViewer.formDesignerModule && node.formFieldAnnotationType) {
                                if (!this.pdfViewer.viewerBase.isFormFieldSelect && !this.pdfViewer.viewerBase.isFormFieldMouseDown &&
                                    !this.pdfViewer.viewerBase.isFormFieldMouseMove) {
                                    this.pdfViewer.viewerBase.isFormFieldSelect = true;
                                    var field = {
                                        value: node.value, fontFamily: node.fontFamily, fontSize: node.fontSize,
                                        fontStyle: node.fontStyle,
                                        color: node.color,
                                        backgroundColor: node.backgroundColor,
                                        alignment: node.alignment, isReadonly: node.isReadonly,
                                        visibility: node.visibility,
                                        maxLength: node.maxLength, isRequired: node.isRequired,
                                        isPrint: node.isPrint, rotation: node.rotateAngle, tooltip: node.tooltip,
                                        options: node.options, isChecked: node.isChecked,
                                        isSelected: node.isSelected, bounds: node.bounds
                                    };
                                    if (!this.pdfViewer.formDesignerModule.isFormFieldSizeUpdated) {
                                        this.pdfViewer.fireFormFieldSelectEvent('formFieldSelect', field, node.pageIndex, this.pdfViewer.formDesignerModule.isProgrammaticSelection);
                                    }
                                    this.pdfViewer.formDesignerModule.isFormFieldSizeUpdated = false;
                                }
                            }
                            if ((node.annotName !== '' || node.signatureName === 'ink') && node.annotName !== 'SignatureText') {
                                if (helper && (node === helper) && !node.formFieldAnnotationType) {
                                    if (!this.pdfViewer.viewerBase.isAddComment && !this.pdfViewer.viewerBase.isAnnotationSelect &&
                                        !this.pdfViewer.viewerBase.isAnnotationMouseDown &&
                                        !this.pdfViewer.viewerBase.isAnnotationMouseMove && !this.pdfViewer.viewerBase.isInkAdded &&
                                        !this.pdfViewer.viewerBase.isNewStamp) {
                                        this.pdfViewer.viewerBase.isAnnotationSelect = true;
                                        this.pdfViewer.annotationModule.annotationSelect(node.annotName, node.pageIndex, node);
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    };
    /**
     * Rotates the given nodes/connectors by the given angle
     *
     * @private
     * @param {PdfAnnotationBaseModel | SelectorModel} obj - Specified the objects to be rotated.
     * @param {number} angle - Specified the angle by which the objects have to be rotated.
     * @param {PointModel} pivot - Specified the reference point with reference to which the objects have to be rotated.
     * @param {AnnotationSelectorSettingsModel} currentSelector - Specified the current selector value.
     * @returns {void}
     */
    Drawing.prototype.rotate = function (obj, angle, pivot, currentSelector) {
        var checkBoundaryConstraints;
        if (obj) {
            pivot = pivot || { x: obj.wrapper.offsetX, y: obj.wrapper.offsetY };
            if (obj instanceof _selector__WEBPACK_IMPORTED_MODULE_3__/* .Selector */ .M) {
                obj.rotateAngle += angle;
                obj.wrapper.rotateAngle += angle;
                var objects = [];
                objects = objects.concat(obj.annotations);
                this.rotateObjects(obj, objects, angle, pivot, null, currentSelector);
            }
            else {
                this.rotateObjects(obj, [obj], angle, pivot);
            }
        }
        return checkBoundaryConstraints;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel | SelectorModel} parent - Specified the annotation object.
     * @param {PdfAnnotationBaseModel[]} objects - Specified the annotation objects.
     * @param {number} angle - Specified the annotation angle.
     * @param {PointModel} pivot - Specified the pivot value.
     * @param {boolean} includeParent - Specified the include parent value.
     * @param {AnnotationSelectorSettingsModel} currentSelector - Specified the current selector value.
     * @returns {void}
     */
    Drawing.prototype.rotateObjects = function (parent, objects, angle, pivot, includeParent, currentSelector) {
        pivot = pivot || {};
        var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
        (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix, angle, pivot.x, pivot.y);
        for (var _i = 0, objects_1 = objects; _i < objects_1.length; _i++) {
            var obj = objects_1[_i];
            if (obj instanceof _pdf_annotation__WEBPACK_IMPORTED_MODULE_1__/* .PdfAnnotationBase */ .fB) {
                if (includeParent !== false || parent !== obj) {
                    obj.rotateAngle += angle;
                    obj.rotateAngle = (obj.rotateAngle + 360) % 360;
                    var newOffset = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, { x: obj.wrapper.offsetX, y: obj.wrapper.offsetY });
                    obj.wrapper.offsetX = newOffset.x;
                    obj.wrapper.offsetY = newOffset.y;
                    this.nodePropertyChange(obj, { rotateAngle: obj.rotateAngle });
                }
                this.renderSelector(obj.pageIndex, currentSelector);
            }
        }
    };
    Drawing.prototype.getParentSvg = function (element, targetElement, canvas) {
        if (element && element.id) {
            if (targetElement && targetElement === 'selector') {
                return this.pdfViewer.adornerSvgLayer;
            }
        }
        return canvas;
    };
    Drawing.prototype.shownBorder = function () {
        var isSelectInAllowed = false;
        if (this.pdfViewer.annotationModule) {
            var annotation = this.pdfViewer.selectedItems.annotations[0];
            var allowedInteraction = this.pdfViewer.annotationModule.updateAnnotationAllowedInteractions(annotation);
            var isLock = this.pdfViewer.annotationModule.checkIsLockSettings(annotation);
            isSelectInAllowed = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(allowedInteraction) && (!(allowedInteraction.length === 1 && allowedInteraction[0] === 'None') || !isLock);
        }
        return isSelectInAllowed;
    };
    /**
     * @private
     * @param {DrawingElement} selector - Specified the annotation selector object.
     * @param {HTMLCanvasElement | SVGElement} canvas - Specified the canvas element.
     * @param {any} currentSelector - Specified the current selector value.
     * @param {Transforms} transform - Specfied the transform value.
     * @param {number} enableNode - Specified the node number.
     * @param {boolean} isBorderTickness - Specified is thickness or not.
     * @param {boolean} isSwimlane - Specified is swimlane annotation or not.
     * @param {boolean} isSticky - Specified is sticky annotation or not.
     * @param {Rect} selectorRect - Specified the pre-resolved selector rectangle.
     * Used by Ink / Freehand Highlight, whose PathElement geometry is path-only
     * and does not enclose a thick stroke. The existing transform.scale
     * multiplication below still applies, so this rect stays in annotation units.
     * @returns {void}
     */
    Drawing.prototype.renderBorder = function (selector, canvas, currentSelector, transform, enableNode, isBorderTickness, isSwimlane, isSticky, selectorRect) {
        var wrapper = selector;
        var options = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .getBaseShapeAttributes */ .iX)(wrapper, transform);
        if (selectorRect) {
            options.x = selectorRect.x;
            options.y = selectorRect.y;
            options.width = selectorRect.width;
            options.height = selectorRect.height;
        }
        transform = transform || { scale: 1, tx: 0, ty: 0 };
        if (!isSticky) {
            options.x *= transform.scale;
            options.y *= transform.scale;
            options.width *= transform.scale;
            options.height *= transform.scale;
            options.fill = 'transparent';
            var shapeType = this.pdfViewer.selectedItems.annotations[0].shapeAnnotationType;
            var selectorSettings = void 0;
            if (currentSelector == null || currentSelector === '') {
                var sel = (this.pdfViewer.selectedItems && this.pdfViewer.selectedItems.annotations &&
                    this.pdfViewer.selectedItems.annotations.length > 0) ? this.pdfViewer.selectedItems.annotations[0] : null;
                if (sel && sel.annotationSelectorSettings) {
                    selectorSettings = sel.annotationSelectorSettings;
                }
                var currentSelector_1 = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(selectorSettings);
                this.pdfViewer.viewerBase.updateSelector(currentSelector_1, shapeType);
            }
            if (currentSelector && (typeof (currentSelector) !== 'object') && currentSelector !== '') {
                var annotationSelector = JSON.parse(currentSelector);
                var borderColor = annotationSelector.selectionBorderColor === '' ? 'black' : annotationSelector.selectionBorderColor;
                options.stroke = borderColor;
                options.strokeWidth = currentSelector.selectionBorderThickness === 1 ? 1 : annotationSelector.selectionBorderThickness;
                var lineDash = annotationSelector.selectorLineDashArray.length === 0 ?
                    [6, 3] : annotationSelector.selectorLineDashArray;
                if (lineDash.length > 2) {
                    lineDash = [lineDash[0], lineDash[1]];
                }
                options.dashArray = lineDash.toString();
            }
            else if (currentSelector && currentSelector !== '') {
                var borderColor = currentSelector.selectionBorderColor === '' ? 'black' : currentSelector.selectionBorderColor;
                options.stroke = borderColor;
                options.strokeWidth = currentSelector.selectionBorderThickness === 1 ? 1 : currentSelector.selectionBorderThickness;
                var lineDash = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(currentSelector.selectorLineDashArray) &&
                    (currentSelector.selectorLineDashArray.length === 0)) ? [6, 3] : currentSelector.selectorLineDashArray;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(lineDash) && lineDash.length > 2) {
                    lineDash = [lineDash[0], lineDash[1]];
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(lineDash)) {
                    options.dashArray = lineDash.toString();
                }
            }
            else {
                if (!this.pdfViewer.designerMode) {
                    if ((shapeType === 'HandWrittenSignature' || shapeType === 'SignatureText' || shapeType === 'SignatureImage') || shapeType === 'Ink') {
                        var formField = this.pdfViewer.nameTable[selector.id.split('_')[0]];
                        var isFormFieldSign = this.pdfViewer.viewerBase.checkSignatureFormField(selector.id);
                        // if (isFormFieldSign && options.width + 21 !== formField.bounds.width && options.height + 21 !== formField.bounds.height) {
                        //     if (this.pdfViewer.signatureFitMode === 'Default') {
                        //         let selectorBounds: any = this.pdfViewer.formFieldsModule.getDefaultBoundsforSign(formField.bounds);
                        //         options.x = selectorBounds.x; options.y = selectorBounds.y; options.width = selectorBounds.width; options.height = selectorBounds.height;
                        //     } else {
                        //         options.x = formField.bounds.x; options.y = formField.bounds.y; options.width = formField.bounds.width; options.height = formField.bounds.height;
                        //     }
                        // }
                        this.getSignBorder(shapeType, options, isFormFieldSign);
                    }
                    else {
                        this.getBorderSelector(shapeType, options);
                    }
                }
            }
            options.class = 'e-pv-diagram-border';
            if (isSwimlane) {
                options.class += ' e-diagram-lane';
            }
            options.id = 'borderRect';
            options.id = 'borderRect';
            if (!enableNode) {
                options.class += ' e-disabled';
            }
            if (isBorderTickness) {
                options.class += ' e-thick-border';
            }
            options.cornerRadius = 0;
        }
        else {
            options.x *= transform.scale;
            options.y *= transform.scale;
            options.width *= transform.scale;
            options.height *= transform.scale;
            var shapeType = this.pdfViewer.selectedItems.annotations.length > 0 ?
                this.pdfViewer.selectedItems.annotations[0].shapeAnnotationType
                : this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType;
            if (currentSelector && (typeof (currentSelector) !== 'object') && currentSelector !== '') {
                var annotationSelector = JSON.parse(currentSelector);
                var borderColor = annotationSelector.selectionBorderColor === '' ? 'black' : annotationSelector.selectionBorderColor;
                options.stroke = borderColor;
                options.strokeWidth = currentSelector.selectionBorderThickness === 1 ? 1 : annotationSelector.selectionBorderThickness;
                var lineDash = annotationSelector.selectorLineDashArray.length === 0 ?
                    [6, 3] : annotationSelector.selectorLineDashArray;
                if (lineDash.length > 2) {
                    lineDash = [lineDash[0], lineDash[1]];
                }
                options.dashArray = lineDash.toString();
            }
            else if (currentSelector && currentSelector !== '') {
                var borderColor = currentSelector.selectionBorderColor === '' ? 'black' : currentSelector.selectionBorderColor;
                options.stroke = borderColor;
                options.strokeWidth = currentSelector.selectionBorderThickness === 1 ? 1 : currentSelector.selectionBorderThickness;
                var lineDash = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(currentSelector.selectorLineDashArray) &&
                    (currentSelector.selectorLineDashArray.length === 0)) ? [6, 3] : currentSelector.selectorLineDashArray;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(lineDash) && lineDash.length > 2) {
                    lineDash = [lineDash[0], lineDash[1]];
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(lineDash)) {
                    options.dashArray = lineDash.toString();
                }
            }
            else {
                this.getBorderSelector(shapeType, options);
            }
        }
        var checkBorder = this.shownBorder();
        if (checkBorder) {
            var parentSvg = this.getParentSvg(selector, 'selector');
            this.svgRenderer.drawRectangle(canvas, options, this.pdfViewer.element.id, undefined, true, parentSvg);
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} type - Specified the annotation object.
     * @param {BaseAttributes} options - Specified the options value.
     * @param {boolean} isFormFieldSign - Specified is form field sign or not.
     * @returns {void}
     */
    Drawing.prototype.getSignBorder = function (type, options, isFormFieldSign) {
        if (!isFormFieldSign && (type === 'HandWrittenSignature' || type === 'SignatureText' || type === 'SignatureImage') && this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings) {
            var borderColor = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings.selectionBorderColor) || this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings.selectionBorderColor === '' ? '#0000ff' : this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings.selectionBorderColor;
            options.stroke = borderColor;
            var thickness = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.
                annotationSelectorSettings.selectionBorderThickness) ? 1 : this.pdfViewer.handWrittenSignatureSettings.
                annotationSelectorSettings.selectionBorderThickness;
            options.strokeWidth = thickness;
            var lineDash = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.
                annotationSelectorSettings.selectorLineDashArray) || this.pdfViewer.handWrittenSignatureSettings.
                annotationSelectorSettings.selectorLineDashArray.length === 0 ? [4] : this.pdfViewer.handWrittenSignatureSettings.
                annotationSelectorSettings.selectorLineDashArray;
            if (lineDash.length > 2) {
                lineDash = [lineDash[0], lineDash[1]];
            }
            options.dashArray = lineDash.toString();
        }
        else if (type === 'Ink' && this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings) {
            var borderColor = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.selectionBorderColor) || this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.selectionBorderColor === '' ? '#0000ff' : this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.selectionBorderColor;
            options.stroke = borderColor;
            var thickness = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.
                selectionBorderThickness) ? 1 : this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.selectionBorderThickness;
            options.strokeWidth = thickness;
            var lineDash = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.
                selectorLineDashArray) || this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.
                selectorLineDashArray.length === 0 ? [4] : this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.
                selectorLineDashArray;
            if (lineDash.length > 2) {
                lineDash = [lineDash[0], lineDash[1]];
            }
            options.dashArray = lineDash.toString();
        }
        else {
            var annotationSelector = this.pdfViewer.annotationSelectorSettings;
            var borderColor = annotationSelector.selectionBorderColor === '' ? 'black' : annotationSelector.selectionBorderColor;
            options.stroke = borderColor;
            options.strokeWidth = annotationSelector.selectionBorderThickness === 1 ? 1 : annotationSelector.selectionBorderThickness;
            var lineDash = annotationSelector.selectorLineDashArray.length === 0 ?
                [6, 3] : annotationSelector.selectorLineDashArray;
            if (lineDash.length > 2) {
                lineDash = [lineDash[0], lineDash[1]];
            }
            options.dashArray = lineDash.toString();
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} type - Specified the annotation object.
     * @param {BaseAttributes} options - Specified the base attributes.
     * @returns {void}
     */
    Drawing.prototype.getBorderSelector = function (type, options) {
        var annotationSelector = this.pdfViewer.annotationSelectorSettings;
        var borderColor = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.selectionBorderColor) || annotationSelector.selectionBorderColor === '' ? 'black' : annotationSelector.selectionBorderColor;
        options.stroke = borderColor;
        options.strokeWidth = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.selectionBorderThickness) ||
            annotationSelector.selectionBorderThickness === 1 ? 1 : annotationSelector.selectionBorderThickness;
        var lineDash = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.selectorLineDashArray) ||
            annotationSelector.selectorLineDashArray.length === 0 ? [6, 3] : annotationSelector.selectorLineDashArray;
        if (lineDash.length > 2) {
            lineDash = [lineDash[0], lineDash[1]];
        }
        options.dashArray = lineDash.toString();
        if (type === 'Rectangle' && this.pdfViewer.rectangleSettings.annotationSelectorSettings) {
            var borderColor_1 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderColor) || this.pdfViewer.annotationSelectorSettings.selectionBorderColor === '' ? 'black' : this.pdfViewer.annotationSelectorSettings.selectionBorderColor ? this.pdfViewer.annotationSelectorSettings.selectionBorderColor : this.pdfViewer.rectangleSettings.annotationSelectorSettings.selectionBorderColor;
            options.stroke = borderColor_1;
            // eslint-disable-next-line max-len
            var thickness = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderThickness) ? 1 : this.pdfViewer.annotationSelectorSettings.selectionBorderThickness ? this.pdfViewer.annotationSelectorSettings.selectionBorderThickness : this.pdfViewer.rectangleSettings.annotationSelectorSettings.selectionBorderThickness;
            options.strokeWidth = thickness;
            // eslint-disable-next-line max-len
            var lineDash_1 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectorLineDashArray) || this.pdfViewer.annotationSelectorSettings.selectorLineDashArray.length === 0 ? [4] : this.pdfViewer.annotationSelectorSettings.selectorLineDashArray ? this.pdfViewer.annotationSelectorSettings.selectorLineDashArray : this.pdfViewer.rectangleSettings.annotationSelectorSettings.selectorLineDashArray;
            if (lineDash_1.length > 2) {
                lineDash_1 = [lineDash_1[0], lineDash_1[1]];
            }
            options.dashArray = lineDash_1.toString();
        }
        else if ((type === 'Textbox' || type === 'Checkbox' || type === 'RadioButton' || type === 'SignatureField' || type === 'InitialField' || type === 'DropdownList' || type === 'ListBox' || type === 'PasswordField' || type === 'Button' || type === 'BarcodeField') && this.pdfViewer.rectangleSettings.annotationSelectorSettings) {
            var borderColor_2 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderColor) || this.pdfViewer.annotationSelectorSettings.selectionBorderColor === '' ? 'black' : this.pdfViewer.annotationSelectorSettings.selectionBorderColor ? this.pdfViewer.annotationSelectorSettings.selectionBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings.selectionBorderColor)) ? this.pdfViewer.rectangleSettings.annotationSelectorSettings.selectionBorderColor : 'black';
            options.stroke = borderColor_2;
            // eslint-disable-next-line max-len
            var thickness = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderThickness) ? 1 : this.pdfViewer.annotationSelectorSettings.selectionBorderThickness ? this.pdfViewer.annotationSelectorSettings.selectionBorderThickness : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings.selectionBorderThickness)) ? this.pdfViewer.rectangleSettings.annotationSelectorSettings.selectionBorderThickness : 1;
            options.strokeWidth = thickness;
            // eslint-disable-next-line max-len
            var lineDash_2 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectorLineDashArray) || this.pdfViewer.annotationSelectorSettings.selectorLineDashArray.length === 0 ? [4] : this.pdfViewer.annotationSelectorSettings.selectorLineDashArray ? this.pdfViewer.annotationSelectorSettings.selectorLineDashArray : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings.selectorLineDashArray)) ? this.pdfViewer.rectangleSettings.annotationSelectorSettings.selectorLineDashArray : [4];
            if (lineDash_2.length > 2) {
                lineDash_2 = [lineDash_2[0], lineDash_2[1]];
            }
            options.dashArray = lineDash_2.toString();
        }
        else if (type === 'Ellipse' && this.pdfViewer.circleSettings.annotationSelectorSettings) {
            var borderColor_3 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderColor) || this.pdfViewer.annotationSelectorSettings.selectionBorderColor === '' ? 'black' : this.pdfViewer.annotationSelectorSettings.selectionBorderColor ? this.pdfViewer.annotationSelectorSettings.selectionBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings.selectionBorderColor)) ? this.pdfViewer.circleSettings.annotationSelectorSettings.selectionBorderColor : 'black';
            options.stroke = borderColor_3;
            // eslint-disable-next-line max-len
            var thickness = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderThickness) ? 1 : this.pdfViewer.annotationSelectorSettings.selectionBorderThickness ? this.pdfViewer.annotationSelectorSettings.selectionBorderThickness : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings.selectionBorderThickness)) ? this.pdfViewer.circleSettings.annotationSelectorSettings.selectionBorderThickness : 1;
            options.strokeWidth = thickness;
            // eslint-disable-next-line max-len
            var lineDash_3 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectorLineDashArray) || this.pdfViewer.annotationSelectorSettings.selectorLineDashArray.length === 0 ? [4] : this.pdfViewer.annotationSelectorSettings.selectorLineDashArray ? this.pdfViewer.annotationSelectorSettings.selectorLineDashArray : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings.selectorLineDashArray)) ? this.pdfViewer.circleSettings.annotationSelectorSettings.selectorLineDashArray : [4];
            if (lineDash_3.length > 2) {
                lineDash_3 = [lineDash_3[0], lineDash_3[1]];
            }
            options.dashArray = lineDash_3.toString();
        }
        else if (type === 'Radius' && this.pdfViewer.radiusSettings.annotationSelectorSettings) {
            var borderColor_4 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderColor) || this.pdfViewer.annotationSelectorSettings.selectionBorderColor === '' ? 'black' : this.pdfViewer.annotationSelectorSettings.selectionBorderColor ? this.pdfViewer.annotationSelectorSettings.selectionBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings.selectionBorderColor)) ? this.pdfViewer.radiusSettings.annotationSelectorSettings.selectionBorderColor : 'black';
            options.stroke = borderColor_4;
            // eslint-disable-next-line max-len
            var thickness = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderThickness) ? 1 : this.pdfViewer.annotationSelectorSettings.selectionBorderThickness ? this.pdfViewer.annotationSelectorSettings.selectionBorderThickness : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings.selectionBorderThickness)) ? this.pdfViewer.radiusSettings.annotationSelectorSettings.selectionBorderThickness : 1;
            options.strokeWidth = thickness;
            // eslint-disable-next-line max-len
            var lineDash_4 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectorLineDashArray) || this.pdfViewer.annotationSelectorSettings.selectorLineDashArray.length === 0 ? [4] : this.pdfViewer.annotationSelectorSettings.selectorLineDashArray ? this.pdfViewer.annotationSelectorSettings.selectorLineDashArray : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings.selectorLineDashArray)) ? this.pdfViewer.radiusSettings.annotationSelectorSettings.selectorLineDashArray : [4];
            if (lineDash_4.length > 2) {
                lineDash_4 = [lineDash_4[0], lineDash_4[1]];
            }
            options.dashArray = lineDash_4.toString();
        }
        else if (type === 'FreeText' && this.pdfViewer.freeTextSettings.annotationSelectorSettings) {
            var borderColor_5 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderColor) || this.pdfViewer.annotationSelectorSettings.selectionBorderColor === '' ? 'black' : this.pdfViewer.annotationSelectorSettings.selectionBorderColor ? this.pdfViewer.annotationSelectorSettings.selectionBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings.selectionBorderColor)) ? this.pdfViewer.freeTextSettings.annotationSelectorSettings.selectionBorderColor : 'black';
            options.stroke = borderColor_5;
            // eslint-disable-next-line max-len
            var thickness = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderThickness) ? 1 : this.pdfViewer.annotationSelectorSettings.selectionBorderThickness ? this.pdfViewer.annotationSelectorSettings.selectionBorderThickness : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings.selectionBorderThickness)) ? this.pdfViewer.freeTextSettings.annotationSelectorSettings.selectionBorderThickness : 1;
            options.strokeWidth = thickness;
            // eslint-disable-next-line max-len
            var lineDash_5 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectorLineDashArray) || this.pdfViewer.annotationSelectorSettings.selectorLineDashArray.length === 0 ? [4] : this.pdfViewer.annotationSelectorSettings.selectorLineDashArray ? this.pdfViewer.annotationSelectorSettings.selectorLineDashArray : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings.selectorLineDashArray)) ? this.pdfViewer.freeTextSettings.annotationSelectorSettings.selectorLineDashArray : [4];
            if (lineDash_5.length > 2) {
                lineDash_5 = [lineDash_5[0], lineDash_5[1]];
            }
            options.dashArray = lineDash_5.toString();
        }
        else if (type === 'StickyNotes' && this.pdfViewer.stickyNotesSettings.annotationSelectorSettings) {
            var borderColor_6 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderColor) || this.pdfViewer.annotationSelectorSettings.selectionBorderColor === '' ? 'black' : this.pdfViewer.annotationSelectorSettings.selectionBorderColor ? this.pdfViewer.annotationSelectorSettings.selectionBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stickyNotesSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stickyNotesSettings.annotationSelectorSettings.selectionBorderColor)) ? this.pdfViewer.stickyNotesSettings.annotationSelectorSettings.selectionBorderColor : 'black';
            options.stroke = borderColor_6;
            // eslint-disable-next-line max-len
            var thickness = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderThickness) ? 1 : this.pdfViewer.annotationSelectorSettings.selectionBorderThickness ? this.pdfViewer.annotationSelectorSettings.selectionBorderThickness : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stickyNotesSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stickyNotesSettings.annotationSelectorSettings.selectionBorderThickness)) ? this.pdfViewer.stickyNotesSettings.annotationSelectorSettings.selectionBorderThickness : 1;
            options.strokeWidth = thickness;
            // eslint-disable-next-line max-len
            var lineDash_6 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectorLineDashArray) || this.pdfViewer.annotationSelectorSettings.selectorLineDashArray.length === 0 ? [6, 3] : this.pdfViewer.annotationSelectorSettings.selectorLineDashArray ? this.pdfViewer.annotationSelectorSettings.selectorLineDashArray : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stickyNotesSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stickyNotesSettings.annotationSelectorSettings.selectorLineDashArray)) ? this.pdfViewer.stickyNotesSettings.annotationSelectorSettings.selectorLineDashArray : [4];
            if (lineDash_6.length > 2) {
                lineDash_6 = [lineDash_6[0], lineDash_6[1]];
            }
            options.dashArray = lineDash_6.toString();
        }
        else if ((type === 'Stamp' || type === 'Image') && this.pdfViewer.stampSettings.annotationSelectorSettings) {
            var borderColor_7 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderColor) || this.pdfViewer.annotationSelectorSettings.selectionBorderColor === '' ? '#0000ff' : this.pdfViewer.annotationSelectorSettings.selectionBorderColor ? this.pdfViewer.annotationSelectorSettings.selectionBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings.selectionBorderColor)) ? this.pdfViewer.stampSettings.annotationSelectorSettings.selectionBorderColor : '#0000ff';
            options.stroke = borderColor_7;
            // eslint-disable-next-line max-len
            var thickness = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectionBorderThickness) ? 1 : this.pdfViewer.annotationSelectorSettings.selectionBorderThickness ? this.pdfViewer.annotationSelectorSettings.selectionBorderThickness : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings.selectionBorderThickness)) ? this.pdfViewer.stampSettings.annotationSelectorSettings.selectionBorderThickness : 1;
            options.strokeWidth = thickness;
            // eslint-disable-next-line max-len
            var lineDash_7 = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.selectorLineDashArray) || this.pdfViewer.annotationSelectorSettings.selectorLineDashArray.length === 0 ? [4] : this.pdfViewer.annotationSelectorSettings.selectorLineDashArray ? this.pdfViewer.annotationSelectorSettings.selectorLineDashArray : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings.selectorLineDashArray)) ? this.pdfViewer.stampSettings.annotationSelectorSettings.selectorLineDashArray : [4];
            if (lineDash_7.length > 2) {
                lineDash_7 = [lineDash_7[0], lineDash_7[1]];
            }
            options.dashArray = lineDash_7.toString();
        }
    };
    /**
     * @private
     * @param {string} id - Specified the annotaion id.
     * @param {DrawingElement} selector - Specified the drawing element.
     * @param {number} cx - Specified the cx number.
     * @param {number} cy - Specified the cy number.
     * @param {HTMLCanvasElement | SVGElement} canvas - Specified the html canvas element.
     * @param {boolean} visible - Specified the annotation visible or not.
     * @param {number} enableSelector - Specified the enable selector value.
     * @param {Transforms} t - Specified the transforms value.
     * @param {boolean} connected - Specified is connected or not.
     * @param {boolean} canMask - Specified is mask or not.
     * @param {object} ariaLabel - Specified the aria label object.
     * @param {number} count - Specified the count value.
     * @param {string} className - Specified the class name.
     * @param {AnnotationSelectorSettingsModel} currentSelector - Specified the annotation selector settings.
     * @returns {void}
     */
    Drawing.prototype.renderCircularHandle = function (id, selector, cx, cy, canvas, visible, enableSelector, t, connected, canMask, ariaLabel, count, className, currentSelector) {
        var wrapper = selector;
        var radius = 7;
        var newPoint = { x: cx, y: cy };
        t = t || { scale: 1, tx: 0, ty: 0 };
        if (wrapper.rotateAngle !== 0 || wrapper.parentTransform !== 0) {
            var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix, wrapper.rotateAngle + wrapper.parentTransform, wrapper.offsetX, wrapper.offsetY);
            newPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, newPoint);
        }
        var options = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .getBaseShapeAttributes */ .iX)(wrapper);
        var shapeType;
        if (this.pdfViewer.selectedItems.annotations.length > 0 && this.pdfViewer.selectedItems.annotations[0].measureType) {
            shapeType = this.pdfViewer.selectedItems.annotations[0].measureType;
        }
        else if (this.pdfViewer.selectedItems.formFields.length > 0) {
            shapeType = this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType;
        }
        else {
            shapeType = this.pdfViewer.selectedItems.annotations[0].shapeAnnotationType;
        }
        this.getResizerColors(shapeType, options, currentSelector, t);
        this.getShapeSize(shapeType, options, currentSelector, t);
        options.strokeWidth = 1;
        if (count !== undefined) {
            radius = 5;
            options.id = 'segmentEnd_' + count;
        }
        options.centerX = (newPoint.x + t.tx) * t.scale;
        options.centerY = (newPoint.y + t.ty) * t.scale;
        options.angle = 0;
        options.id = id;
        options.visible = visible;
        options.class = className;
        options.opacity = 1;
        if (connected) {
            options.class += ' e-connected';
        }
        if (canMask) {
            options.visible = false;
        }
        options.x = (newPoint.x * t.scale) - (options.width / 2);
        options.y = (newPoint.y * t.scale) - (options.height / 2);
        var parentSvg = this.getParentSvg(selector, 'selector');
        if (this.getShape(shapeType, currentSelector) === 'Square') {
            this.svgRenderer.drawRectangle(canvas, options, id, undefined, true, parentSvg);
        }
        else if (this.getShape(shapeType, currentSelector) === 'Circle') {
            this.svgRenderer.drawCircle(canvas, options, 1);
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} type - Specified the annotaion object.
     * @param {CircleAttributes} options - Specified the circle attributes value.
     * @param {any} currentSelector - Specified the current selector value.
     * @param {Transforms} t - Specified the transforms value.
     * @returns {void}
     */
    Drawing.prototype.getShapeSize = function (type, options, currentSelector, t) {
        if (currentSelector && typeof (currentSelector) !== 'object' && currentSelector !== '') {
            var annotationSelector = JSON.parse(currentSelector);
            options.radius = ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerSize) || annotationSelector.resizerSize ===
                8 ? 8 : annotationSelector.resizerSize) / 2;
            options.width = ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerSize) || annotationSelector.resizerSize ===
                8 ? 8 : annotationSelector.resizerSize) * t.scale;
            options.height = ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerSize) || annotationSelector.resizerSize ===
                8 ? 8 : annotationSelector.resizerSize) * t.scale;
        }
        else if (currentSelector && currentSelector !== '') {
            options.radius = ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(currentSelector.resizerSize) || currentSelector.resizerSize ===
                8 ? 8 : currentSelector.resizerSize) / 2;
            options.width = ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(currentSelector.resizerSize) || currentSelector.resizerSize ===
                8 ? 8 : currentSelector.resizerSize) * t.scale;
            options.height = ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(currentSelector.resizerSize) || currentSelector.resizerSize ===
                8 ? 8 : currentSelector.resizerSize) * t.scale;
        }
        else {
            var annotationSelector = this.pdfViewer.annotationSelectorSettings;
            options.radius = ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerSize) || annotationSelector.resizerSize ===
                8 ? 8 : annotationSelector.resizerSize) / 2;
            options.width = ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerSize) || annotationSelector.resizerSize ===
                8 ? 8 : annotationSelector.resizerSize) * t.scale;
            options.height = ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerSize) || annotationSelector.resizerSize ===
                8 ? 8 : annotationSelector.resizerSize) * t.scale;
            var currentType = typeof (type) === 'string' ? type : type.shapeAnnotationType;
            var settingsMap = {
                'Line': this.pdfViewer.lineSettings,
                'LineWidthArrowHead': this.pdfViewer.arrowSettings,
                'Rectangle': this.pdfViewer.rectangleSettings,
                'Ellipse': this.pdfViewer.circleSettings,
                'Distance': this.pdfViewer.distanceSettings,
                'Polygon': this.pdfViewer.polygonSettings,
                'Radius': this.pdfViewer.radiusSettings,
                'Area': this.pdfViewer.areaSettings,
                'Volume': this.pdfViewer.volumeSettings,
                'Ink': this.pdfViewer.inkAnnotationSettings,
                'Stamp': this.pdfViewer.stampSettings,
                'Image': this.pdfViewer.stampSettings,
                'FreeText': this.pdfViewer.freeTextSettings,
                'HandWrittenSignature': this.pdfViewer.handWrittenSignatureSettings,
                'SignatureText': this.pdfViewer.handWrittenSignatureSettings,
                'SignatureImage': this.pdfViewer.handWrittenSignatureSettings,
                'Perimeter': this.pdfViewer.perimeterSettings
            };
            var settings = settingsMap["" + currentType];
            if (settings && settings.annotationSelectorSettings) {
                var resizerSize = this.pdfViewer.annotationSelectorSettings.resizerSize || 8;
                var annotationResizerSize = settings.annotationSelectorSettings.resizerSize;
                options.radius = (annotationResizerSize && annotationResizerSize !== 8)
                    ? annotationResizerSize / 2 : resizerSize / 2;
                var resizerValue = (annotationResizerSize && annotationResizerSize !== 8)
                    ? annotationResizerSize * t.scale : resizerSize * t.scale;
                options.width = resizerValue;
                options.height = resizerValue;
            }
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} type - Specified the annotation object.
     * @param {any} currentSelector - Specified the current selector value.
     * @returns {AnnotationSelectorSettingsModel} - Specified the annotation selector settings model.
     */
    Drawing.prototype.getShape = function (type, currentSelector) {
        var shapeType;
        {
            if (currentSelector && typeof (currentSelector) !== 'object' && currentSelector !== '') {
                var annotationSelector = JSON.parse(currentSelector);
                shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerShape) || annotationSelector.resizerShape === 'Square' ? 'Square' : annotationSelector.resizerShape;
            }
            else if (currentSelector && currentSelector !== '') {
                shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(currentSelector.resizerShape) || currentSelector.resizerShape === 'Square' ? 'Square' : currentSelector.resizerShape;
            }
            else {
                var annotationSelector = this.pdfViewer.annotationSelectorSettings;
                shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerShape) || annotationSelector.resizerShape === 'Square' ? 'Square' : annotationSelector.resizerShape;
                if (type === 'Line' && this.pdfViewer.lineSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.lineSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.lineSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.lineSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'LineWidthArrowHead' && this.pdfViewer.arrowSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.arrowSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.arrowSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.arrowSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'Rectangle' && this.pdfViewer.rectangleSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.rectangleSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'Ellipse' && this.pdfViewer.circleSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.circleSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'Polygon' && this.pdfViewer.polygonSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.polygonSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.polygonSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.polygonSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'Distance' && this.pdfViewer.distanceSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.distanceSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.distanceSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.distanceSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'Radius' && this.pdfViewer.radiusSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.radiusSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if ((type === 'Stamp' || type === 'Image') && this.pdfViewer.stampSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.stampSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'FreeText' && this.pdfViewer.freeTextSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.freeTextSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if ((type === 'HandWrittenSignature' || type === 'SignatureText' || type === 'SignatureImage') && this.pdfViewer.handWrittenSignatureSettings && this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'Perimeter' && this.pdfViewer.perimeterSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.perimeterSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.perimeterSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.perimeterSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'Area' && this.pdfViewer.areaSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.areaSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.areaSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.areaSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'Volume' && this.pdfViewer.volumeSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.volumeSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.volumeSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.volumeSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
                else if (type === 'Ink' && this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings) {
                    shapeType = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerShape) || this.pdfViewer.annotationSelectorSettings.resizerShape !== 'Square' ? this.pdfViewer.annotationSelectorSettings.resizerShape : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.resizerShape)) ? this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.resizerShape : 'Square';
                }
            }
            return shapeType;
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} type - Specified the annotaion object.
     * @param {CircleAttributes} options - Specified the circle attributes value.
     * @param {any} currentSelector - Specified the current selector value.
     * @param {Transforms} t - Specified the transforms value.
     * @returns {void}
     */
    Drawing.prototype.getResizerColors = function (type, options, currentSelector, t) {
        if (currentSelector && typeof (currentSelector) !== 'object' && currentSelector !== '') {
            var annotationSelector = JSON.parse(currentSelector);
            options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerBorderColor) || annotationSelector.resizerBorderColor === 'black' ? 'black' : annotationSelector.resizerBorderColor;
            options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerFillColor) || annotationSelector.resizerFillColor === '#FF4081' ? '#FF4081' : annotationSelector.resizerFillColor;
        }
        else if (currentSelector && currentSelector !== '') {
            options.stroke = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(currentSelector.resizerBorderColor) ? currentSelector.resizerBorderColor : 'black';
            options.fill = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(currentSelector.resizerFillColor) ? currentSelector.resizerFillColor : '#FF4081';
        }
        else {
            var annotationSelector = this.pdfViewer.annotationSelectorSettings;
            options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerBorderColor) || annotationSelector.resizerBorderColor === 'black' ? 'black' : annotationSelector.resizerBorderColor;
            options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerFillColor) || annotationSelector.resizerFillColor === '#FF4081' ? '#FF4081' : annotationSelector.resizerFillColor;
            if (type === 'Line' && this.pdfViewer.lineSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.lineSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.lineSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.lineSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.lineSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.lineSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.lineSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'LineWidthArrowHead' && this.pdfViewer.arrowSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.arrowSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.arrowSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.arrowSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.arrowSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.arrowSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.arrowSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'Rectangle' && this.pdfViewer.rectangleSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.rectangleSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.rectangleSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'Ellipse' && this.pdfViewer.circleSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.circleSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.circleSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'Distance' && this.pdfViewer.distanceSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.distanceSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.distanceSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.distanceSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.distanceSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.distanceSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.distanceSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'Polygon' && this.pdfViewer.polygonSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.polygonSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.polygonSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.polygonSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.polygonSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.polygonSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.polygonSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'Radius' && this.pdfViewer.radiusSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.radiusSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.radiusSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if ((type === 'Stamp' || type === 'Image') && this.pdfViewer.stampSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.stampSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.stampSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'FreeText' && this.pdfViewer.freeTextSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.freeTextSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.freeTextSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if ((type === 'HandWrittenSignature' || type === 'SignatureText' || type === 'SignatureImage') && this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'Perimeter' && this.pdfViewer.perimeterSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.perimeterSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.perimeterSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.perimeterSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.perimeterSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.perimeterSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.perimeterSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'Area' && this.pdfViewer.areaSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.areaSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.areaSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.areaSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.areaSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.areaSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.areaSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'Volume' && this.pdfViewer.volumeSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.volumeSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.volumeSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.volumeSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.volumeSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.volumeSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.volumeSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
            else if (type === 'Ink' && this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings) {
                options.stroke = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerBorderColor) || this.pdfViewer.annotationSelectorSettings.resizerBorderColor !== 'black' ? this.pdfViewer.annotationSelectorSettings.resizerBorderColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.resizerBorderColor)) ? this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.resizerBorderColor : 'black';
                options.fill = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationSelectorSettings.resizerFillColor) || this.pdfViewer.annotationSelectorSettings.resizerFillColor !== '#FF4081' ? this.pdfViewer.annotationSelectorSettings.resizerFillColor : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.resizerFillColor)) ? this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.resizerFillColor : 'FF4081';
            }
        }
    };
    /**
     * @private
     * @param {DrawingElement} wrapper - Specified the drawing element.
     * @param {HTMLCanvasElement | SVGElement} canvas - Specified the canvas element.
     * @param {Transforms} transform - Specified the transform value.
     * @param {SelectorConstraints} selectorConstraints - Specified the selector constraints value.
     * @param {boolean} canMask - Specified the is mask or not.
     * @returns {void}
     */
    Drawing.prototype.renderRotateThumb = function (wrapper, canvas, transform, selectorConstraints, canMask) {
        var newPoint;
        var top = wrapper.offsetY - wrapper.actualSize.height * wrapper.pivot.y;
        var left = wrapper.offsetX - wrapper.actualSize.width * wrapper.pivot.x;
        var pivotX = left + wrapper.pivot.x * wrapper.actualSize.width;
        var pivotY = top;
        pivotX = (pivotX + transform.tx) * transform.scale;
        pivotY = (pivotY + transform.ty) * transform.scale;
        newPoint = { x: pivotX, y: pivotY - 25 };
        if (wrapper.rotateAngle !== 0 || wrapper.parentTransform !== 0) {
            var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix, wrapper.rotateAngle + wrapper.parentTransform, (transform.tx + wrapper.offsetX) * transform.scale, (transform.ty + wrapper.offsetY) * transform.scale);
            newPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, newPoint);
        }
        var options = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .getBaseShapeAttributes */ .iX)(wrapper);
        options.stroke = 'black';
        options.strokeWidth = 1;
        options.opacity = 1;
        options.fill = '#FF4081';
        options.centerX = newPoint.x;
        options.centerY = newPoint.y;
        options.radius = 4;
        options.angle = 0;
        options.visible = true;
        options.class = 'e-diagram-rotate-handle';
        options.id = 'rotateThumb';
        var checkBorder = this.shownBorder();
        if (checkBorder) {
            this.svgRenderer.drawCircle(canvas, options, _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.Rotate, { 'aria-label': 'Thumb to rotate the selected object' });
        }
        var circleHandle = canvas.querySelector('#' + options.id);
        if (circleHandle) {
            circleHandle.setAttribute('role', 'separator');
        }
    };
    /**
     * Resolves the rectangle used to draw the selection border and position the
     * resize handles.
     *
     * For Ink and Freehand Highlight the PathElement geometry is path-only (see
     * measurePath), so a thick stroke is not enclosed by its own selector. Both
     * types therefore use the annotation's stored bounds inflated by half the
     * current stroke width on each side. Every other annotation type keeps the
     * original element.actualSize behaviour unchanged.
     *
     * The inflation lives ONLY in the selector rect, not in annotationBase.bounds
     * or in PathElement.absoluteBounds. Keeping the bounds model path-pure
     * preserves the invariant that PathElement.actualSize == absoluteBounds
     * after measure() / arrange(); updatePath() rescales the stroke geometry
     * whenever those diverge (path-element.ts:133-137), so padding the model
     * would visibly stretch the drawn path. Rendering-only inflation here keeps
     * the stroke geometry intact while still enclosing the visible stroke.
     *
     * @private
     * @param {DrawingElement} element - Specified the drawing element.
     * @returns {Rect} - Returns the selector rectangle.
     */
    Drawing.prototype.getSelectorBounds = function (element) {
        var selectedAnnotation = (this.pdfViewer.selectedItems && this.pdfViewer.selectedItems.annotations &&
            this.pdfViewer.selectedItems.annotations.length > 0) ? this.pdfViewer.selectedItems.annotations[0] : null;
        if (selectedAnnotation && (selectedAnnotation.shapeAnnotationType === 'Ink') && selectedAnnotation.bounds) {
            var inkBounds = selectedAnnotation.bounds;
            var inkWidth = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(inkBounds.width) ? inkBounds.width :
                (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(inkBounds.Width) ? inkBounds.Width : null);
            var inkHeight = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(inkBounds.height) ? inkBounds.height :
                (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(inkBounds.Height) ? inkBounds.Height : null);
            var inkX = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(inkBounds.x) ? inkBounds.x : inkBounds.X;
            var inkY = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(inkBounds.y) ? inkBounds.y : inkBounds.Y;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(inkWidth) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(inkHeight) &&
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(inkX) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(inkY)) {
                // Render-time half-stroke padding. PathElement.actualSize stays
                // path-pure (see above), so the corner / hit-test geometry is
                // unchanged and only the selector border + handle positions
                // reflect the visible stroke extent.
                var halfStroke = this.getInkHalfStroke(selectedAnnotation);
                if (halfStroke > 1) {
                    return new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Rect */ .rw(inkX - halfStroke, inkY - halfStroke, inkWidth + (2 * halfStroke), inkHeight + (2 * halfStroke));
                }
                return new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Rect */ .rw(inkX, inkY, inkWidth, inkHeight);
            }
        }
        // Not an Ink / Freehand Highlight annotation: the caller must fall back
        // to the original element.actualSize based calculations.
        return null;
    };
    /**
     * Resolves the half-stroke padding used by getSelectorBounds() for Ink and
     * Freehand Highlight. Reads thickness from the selected annotation first,
     * then falls back to inkAnnotationSettings, so the selector expands to
     * match whatever thickness the user committed.
     *
     * @private
     * @param {any} selectedAnnotation - Specified the selected annotation.
     * @returns {number} - Returns the half-stroke padding in annotation units.
     */
    Drawing.prototype.getInkHalfStroke = function (selectedAnnotation) {
        var thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(selectedAnnotation.thickness) ? selectedAnnotation.thickness : null;
        if ((!thickness || thickness <= 0) && selectedAnnotation.wrapper && selectedAnnotation.wrapper.children &&
            selectedAnnotation.wrapper.children[0] &&
            !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(selectedAnnotation.wrapper.children[0].style.strokeWidth)) {
            thickness = selectedAnnotation.wrapper.children[0].style.strokeWidth;
        }
        if ((!thickness || thickness <= 0) && this.pdfViewer.inkAnnotationSettings &&
            this.pdfViewer.inkAnnotationSettings.thickness) {
            thickness = this.pdfViewer.inkAnnotationSettings.thickness;
        }
        thickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(thickness) && thickness > 0 ? thickness : 1;
        return thickness / 2;
    };
    /**
     * @private
     * @param {DrawingElement} element - Specified the drawing element.
     * @param {HTMLCanvasElement | SVGElement} canvas - Specified the canvas element.
     * @param {ThumbsConstraints} constraints - Specified the thumbs constraints element.
     * @param {number} currentZoom - Specified the current zoom value.
     * @param {boolean} canMask - Specified the is mask or not.
     * @param {number} enableNode - Specified the node number.
     * @param {boolean} nodeConstraints - Specified the node constraints or not.
     * @param {boolean} isStamp - Specified is stamp or not.
     * @param {boolean} isSticky - Specified is sticky or not.
     * @param {boolean} isPath - Specified is path or not.
     * @param {boolean} isFreeText - Specified is free text or not.
     * @param {AnnotationSelectorSettingsModel} currentSelector - Specified the current selector settings value.
     * @returns {void}
     */
    Drawing.prototype.renderResizeHandle = function (element, canvas, constraints, currentZoom, canMask, enableNode, nodeConstraints, isStamp, isSticky, isPath, isFreeText, currentSelector) {
        // Selector bounds for Ink / Freehand Highlight.
        //
        // getBaseShapeAttributes() builds the selector rect from
        // element.actualSize, which for an Ink PathElement comes from
        // PathElement.measure() -> measurePath(). measurePath is getBBox() on
        // the raw path data and never sees strokeWidth, so actualSize is
        // path-only and a thick stroke renders outside its own selector.
        //
        // getSelectorBounds() resolves this by returning the annotation bounds
        // inflated by half the current stroke width on each side. The bounds
        // model itself stays path-pure so updatePath() never rescales the
        // stroke geometry. Every other annotation type keeps the existing
        // element.actualSize path byte-for-byte.
        var inkSelectorRect = this.getSelectorBounds(element);
        var left;
        var top;
        var height;
        var width;
        var borderRect = null;
        if (inkSelectorRect) {
            left = inkSelectorRect.left;
            top = inkSelectorRect.top;
            height = inkSelectorRect.height;
            width = inkSelectorRect.width;
            borderRect = inkSelectorRect;
        }
        else {
            // Original (pre Freehand Highlight) calculations, restored verbatim.
            left = element.offsetX - element.actualSize.width * element.pivot.x;
            top = element.offsetY - element.actualSize.height * element.pivot.y;
            height = element.actualSize.height;
            width = element.actualSize.width;
        }
        var transform = { scale: currentZoom, tx: 0, ty: 0 };
        if (isStamp) {
            this.renderPivotLine(element, canvas, transform);
            this.renderRotateThumb(element, canvas, transform);
        }
        if (isFreeText) {
            isStamp = true;
        }
        this.renderBorder(element, canvas, currentSelector, transform, enableNode, nodeConstraints, true, isSticky, borderRect);
        var nodeWidth = element.actualSize.width * currentZoom;
        var nodeHeight = element.actualSize.height * currentZoom;
        var shapeType = this.pdfViewer.selectedItems.annotations.length > 0 ?
            this.pdfViewer.selectedItems.annotations[0].shapeAnnotationType :
            this.pdfViewer.selectedItems.formFields[0].formFieldAnnotationType;
        var allowPermission = false;
        if (!(this.pdfViewer.formDesignerModule && this.pdfViewer.designerMode)) {
            var annotation = this.pdfViewer.selectedItems.annotations[0];
            var allowedInteraction = this.pdfViewer.annotationModule.updateAnnotationAllowedInteractions(annotation);
            var isLock = this.pdfViewer.annotationModule.checkIsLockSettings(annotation);
            if ((isLock || annotation.annotationSettings.isLock) && this.getAllowedInteractions(allowedInteraction)) {
                allowPermission = true;
            }
        }
        var resizerLocation = this.getResizerLocation(shapeType, currentSelector);
        if (resizerLocation < 1 || resizerLocation > 3) {
            resizerLocation = 3;
        }
        var isNodeShape = false;
        if (this.pdfViewer.selectedItems.annotations[0] && (this.pdfViewer.selectedItems.annotations[0].shapeAnnotationType === 'Ellipse' || this.pdfViewer.selectedItems.annotations[0].shapeAnnotationType === 'Radius' || this.pdfViewer.selectedItems.annotations[0].shapeAnnotationType === 'Rectangle' || this.pdfViewer.selectedItems.annotations[0].shapeAnnotationType === 'Redaction' || this.pdfViewer.selectedItems.annotations[0].shapeAnnotationType === 'Ink')) {
            isNodeShape = true;
        }
        if (!this.pdfViewer.viewerBase.checkSignatureFormField(element.id) && !nodeConstraints && !isSticky &&
            !isPath && !allowPermission) {
            if (isStamp || (isNodeShape && (nodeWidth >= 40 && nodeHeight >= 40) &&
                (resizerLocation === 1 || resizerLocation === 3))) {
                //Hide corners when the size is less than 40
                this.renderCircularHandle('resizeNorthWest', element, left, top, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeNorthWest, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on top left side direction' }, undefined, 'e-pv-diagram-resize-handle e-northwest', currentSelector);
                this.renderCircularHandle('resizeNorthEast', element, left + width, top, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeNorthEast, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on top right side direction' }, undefined, 'e-pv-diagram-resize-handle e-northeast', currentSelector);
                this.renderCircularHandle('resizeSouthWest', element, left, top + height, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeSouthWest, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on bottom left side direction' }, undefined, 'e-pv-diagram-resize-handle e-southwest', currentSelector);
                this.renderCircularHandle('resizeSouthEast', element, left + width, top + height, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeSouthEast, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on bottom right side direction' }, undefined, 'e-pv-diagram-resize-handle e-southeast', currentSelector);
            }
            if ((!isStamp && !isNodeShape) || (isNodeShape && (resizerLocation === 2 ||
                resizerLocation === 3 ||
                (!(nodeWidth >= 40 && nodeHeight >= 40) && resizerLocation === 1)))) {
                this.renderCircularHandle('resizeNorth', element, left + width / 2, top, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeNorth, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on top side direction' }, undefined, 'e-pv-diagram-resize-handle e-north', currentSelector);
                this.renderCircularHandle('resizeSouth', element, left + width / 2, top + height, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeSouth, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on bottom side direction' }, undefined, 'e-pv-diagram-resize-handle e-south', currentSelector);
                this.renderCircularHandle('resizeWest', element, left, top + height / 2, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeWest, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on left side direction' }, undefined, 'e-pv-diagram-resize-handle e-west', currentSelector);
                this.renderCircularHandle('resizeEast', element, left + width, top + height / 2, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeEast, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on right side direction' }, undefined, 'e-pv-diagram-resize-handle e-east', currentSelector);
            }
        }
        if ((shapeType === 'Textbox' || shapeType === 'Checkbox' || shapeType === 'RadioButton' || shapeType === 'SignatureField' || shapeType === 'InitialField' || shapeType === 'DropdownList' ||
            shapeType === 'ListBox' || shapeType === 'PasswordField' || shapeType === 'Button' || shapeType === 'BarcodeField')) {
            this.renderCircularHandle('resizeNorth', element, left + width / 2, top, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeNorth, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on top side direction' }, undefined, 'e-pv-diagram-resize-handle e-north', currentSelector);
            this.renderCircularHandle('resizeSouth', element, left + width / 2, top + height, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeSouth, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on bottom side direction' }, undefined, 'e-pv-diagram-resize-handle e-south', currentSelector);
            this.renderCircularHandle('resizeWest', element, left, top + height / 2, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeWest, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on left side direction' }, undefined, 'e-pv-diagram-resize-handle e-west', currentSelector);
            this.renderCircularHandle('resizeEast', element, left + width, top + height / 2, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ResizeEast, transform, undefined, canMask, { 'aria-label': 'Thumb to resize the selected object on right side direction' }, undefined, 'e-pv-diagram-resize-handle e-east', currentSelector);
        }
    };
    Drawing.prototype.getAllowedInteractions = function (allowedInteraction) {
        if (allowedInteraction && allowedInteraction.length > 0) {
            for (var i = 0; i < allowedInteraction.length; i++) {
                if (allowedInteraction[0] !== 'None' && allowedInteraction[parseInt(i.toString(), 10)] === 'Resize') {
                    return false;
                }
            }
        }
        return true;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} type - Specified the annotation base model.
     * @param {any} currentSelector - Specified the current selector value
     * @returns {AnnotationResizerLocation} - Returns the annotation resizer location value.
     */
    Drawing.prototype.getResizerLocation = function (type, currentSelector) {
        var resizerLocation;
        {
            if (currentSelector && typeof (currentSelector) !== 'object' && currentSelector !== '') {
                var annotationSelector = JSON.parse(currentSelector);
                resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerLocation) ||
                    annotationSelector.resizerLocation === 3 ? 3 : annotationSelector.resizerLocation;
            }
            else if (currentSelector && currentSelector !== '') {
                resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(currentSelector.resizerLocation) ||
                    currentSelector.resizerLocation === 3 ? 3 : currentSelector.resizerLocation;
            }
            else {
                var annotationSelector = this.pdfViewer.annotationSelectorSettings;
                resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSelector.resizerLocation) ||
                    annotationSelector.resizerLocation === 3 ? 3 : annotationSelector.resizerLocation;
                if (type === 'Line' && this.pdfViewer.lineSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.lineSettings.annotationSelectorSettings.resizerLocation) ||
                        this.pdfViewer.lineSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.lineSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.lineSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.lineSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if (type === 'LineWidthArrowHead' && this.pdfViewer.arrowSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.arrowSettings.annotationSelectorSettings.resizerLocation) ||
                        this.pdfViewer.arrowSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.arrowSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.arrowSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.arrowSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if (type === 'Rectangle' && this.pdfViewer.rectangleSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings.resizerLocation) ||
                        this.pdfViewer.rectangleSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.rectangleSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.rectangleSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if (type === 'Redaction' && this.pdfViewer.redactionSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.redactionSettings.annotationSelectorSettings.resizerLocation) ||
                        this.pdfViewer.redactionSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.redactionSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.redactionSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.redactionSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if (type === 'Ellipse' && this.pdfViewer.circleSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings.resizerLocation) ||
                        this.pdfViewer.circleSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.circleSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.circleSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if (type === 'Polygon' && this.pdfViewer.polygonSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.polygonSettings.annotationSelectorSettings.resizerLocation) ||
                        this.pdfViewer.polygonSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.polygonSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.polygonSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.polygonSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if (type === 'Distance') {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.distanceSettings.annotationSelectorSettings.resizerLocation) ||
                        this.pdfViewer.distanceSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.distanceSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.distanceSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.distanceSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if (type === 'Radius' && this.pdfViewer.radiusSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings.resizerLocation) ||
                        this.pdfViewer.radiusSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.radiusSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.radiusSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if (type === 'Stamp' && this.pdfViewer.stampSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings.resizerLocation) ||
                        this.pdfViewer.stampSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.stampSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.stampSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if (type === 'FreeText' && this.pdfViewer.freeTextSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings.resizerLocation) ||
                        this.pdfViewer.freeTextSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.freeTextSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.freeTextSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if ((type === 'HandWrittenSignature' || type === 'SignatureText' || type === 'SignatureImage') && this.pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.
                        annotationSelectorSettings.resizerLocation) || this.pdfViewer.handWrittenSignatureSettings.
                        annotationSelectorSettings.resizerLocation === 3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.
                        pdfViewer.handWrittenSignatureSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.handWrittenSignatureSettings.
                            annotationSelectorSettings.resizerLocation)) ? this.pdfViewer.
                        handWrittenSignatureSettings.annotationSelectorSettings.resizerLocation : 3;
                }
                else if (type === 'Ink' && this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings) {
                    resizerLocation = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.resizerLocation)
                        || this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.resizerLocation ===
                            3 ? 3 : (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings)
                        && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.resizerLocation))
                        ? this.pdfViewer.inkAnnotationSettings.annotationSelectorSettings.resizerLocation : 3;
                }
            }
            return resizerLocation;
        }
    };
    /**
     * @private
     * @param {DrawingElement} element - Specified the drawing element.
     * @param {HTMLCanvasElement | SVGAElement} canvas - Specified the canvas element.
     * @param {Transforms} transform - Specified the transform values.
     * @param {SelectorConstraints} selectorConstraints - Specified the selector constraints value.
     * @param {boolean} canMask - Specified is mask value or not.
     * @returns {void}
     */
    Drawing.prototype.renderPivotLine = function (element, canvas, transform, selectorConstraints, canMask) {
        var wrapper = element;
        var dashArray = '2,3';
        var visible = true;
        if (canMask) {
            visible = false;
        }
        var options = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .getBaseShapeAttributes */ .iX)(wrapper, transform);
        options.fill = 'None';
        options.stroke = 'black';
        options.strokeWidth = 1;
        options.dashArray = dashArray;
        options.visible = visible;
        var scale = transform.scale;
        options.x *= scale;
        options.y *= scale;
        options.width *= scale;
        options.height *= scale;
        options.id = 'pivotLine';
        options.class = 'e-diagram-pivot-line';
        var startPoint = { x: wrapper.actualSize.width * wrapper.pivot.x * scale, y: -20 };
        var endPoint = { x: wrapper.actualSize.width * wrapper.pivot.x * scale, y: 0 };
        options.startPoint = startPoint;
        options.endPoint = endPoint;
        var checkBorder = this.shownBorder();
        if (checkBorder) {
            this.svgRenderer.drawLine(canvas, options);
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} selector - Specified the annotation element.
     * @param {DrawingElement} wrapper - Specified the drawing element used to render the segment thumbs.
     * @param {HTMLCanvasElement | SVGElement} canvas - Specified the canvas element.
     * @param {ThumbsConstraints} constraints - Specified the thumbs constraints value.
     * @param {Transforms} transform - Specified the transform values.
     * @param {boolean} connectedSource - Specified is connected source or not.
     * @param {boolean} connectedTarget - Specified is connected target or not.
     * @param {boolean} isSegmentEditing - Specified is segment editing or not.
     * @param {AnnotationSelectorSettingsModel} currentSelector - Specified the current selector value.
     * @returns {void}
     */
    Drawing.prototype.renderEndPointHandle = function (selector, wrapper, canvas, constraints, transform, connectedSource, connectedTarget, isSegmentEditing, currentSelector) {
        transform = transform || { tx: 0, ty: 0, scale: 1 };
        var sourcePoint = selector.sourcePoint;
        var targetPoint = selector.targetPoint;
        var i;
        var checkBorder = this.shownBorder();
        if (checkBorder) {
            for (i = 0; i < selector.vertexPoints.length; i++) {
                var segment = selector.vertexPoints[parseInt(i.toString(), 10)];
                this.renderCircularHandle(('segementThumb_' + (i + 1)), wrapper, segment.x, segment.y, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ConnectorSource, transform, connectedSource, null, null, i, 'e-pv-diagram-resize-handle', currentSelector);
            }
        }
        var leaderCount = 0;
        if (selector.shapeAnnotationType === 'Distance') {
            for (i = 0; i < selector.wrapper.children.length; i++) {
                var segment = selector.wrapper.children[parseInt(i.toString(), 10)];
                var newPoint1 = void 0;
                var angle = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Point */ .bR.findAngle(selector.sourcePoint, selector.targetPoint);
                if (segment.id.indexOf('leader') > -1) {
                    var center = selector.wrapper.children[0].bounds.center;
                    if (leaderCount === 0) {
                        newPoint1 = { x: selector.sourcePoint.x, y: selector.sourcePoint.y - selector.leaderHeight };
                        center = sourcePoint;
                    }
                    else {
                        newPoint1 = { x: selector.targetPoint.x, y: selector.targetPoint.y - selector.leaderHeight };
                        center = targetPoint;
                    }
                    var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
                    (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix, angle, center.x, center.y);
                    if (checkBorder) {
                        var rotatedPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, { x: newPoint1.x, y: newPoint1.y });
                        this.renderCircularHandle(('leaderThumb_' + (i + 1)), wrapper, rotatedPoint.x, rotatedPoint.y, canvas, true, constraints & _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .ThumbsConstraints */ .Ur.ConnectorSource, transform, connectedSource, null, null, i, 'e-pv-diagram-resize-handle', currentSelector);
                    }
                    leaderCount++;
                }
            }
        }
    };
    /**
     * @private
     * @returns {void}
     */
    Drawing.prototype.initSelectorWrapper = function () {
        var selectorModel = this.pdfViewer.selectedItems;
        selectorModel.init(this);
    };
    /**
     * @private
     * @param {string[]} objArray - Specified the annotation object array.
     * @param {any} currentSelector - Specified the current selector value.
     * @param {boolean} multipleSelection - Specified the multiple selection or not.
     * @param {boolean} preventUpdate - Specified the prevent update or not.
     * @returns {void}
     */
    Drawing.prototype.select = function (objArray, currentSelector, multipleSelection, preventUpdate) {
        var selectorModel = this.pdfViewer.selectedItems;
        var _loop_1 = function (i) {
            var obj = this_1.pdfViewer.nameTable[objArray[parseInt(i.toString(), 10)]];
            if (obj.formFieldAnnotationType && this_1.pdfViewer.designerMode) {
                selectorModel.formFields.push(obj);
                this_1.initSelectorWrapper();
                selectorModel.wrapper.children.push(obj.wrapper);
                this_1.renderSelector(obj.pageIndex, currentSelector, obj, true);
            }
            else if (obj && !obj.formFieldAnnotationType) {
                if (!(obj instanceof _selector__WEBPACK_IMPORTED_MODULE_3__/* .Selector */ .M) && obj.wrapper.visible && this_1.pdfViewer.annotationModule) {
                    var annotationSettings = void 0;
                    if (obj.annotationSettings) {
                        annotationSettings = obj.annotationSettings;
                        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSettings) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSettings.isLock)) {
                            annotationSettings.isLock = JSON.parse(annotationSettings.isLock);
                        }
                    }
                    else if (!obj.formFieldAnnotationType) {
                        annotationSettings = this_1.pdfViewer.annotationModule.findAnnotationSettings(obj, true);
                        obj.annotationSettings = annotationSettings;
                    }
                    var isLock = !obj.formFieldAnnotationType ? (annotationSettings ? annotationSettings.isLock : false) : false;
                    if (annotationSettings && annotationSettings.isLock && this_1.pdfViewer.annotationModule.checkAllowedInteractions('Select', obj)) {
                        isLock = false;
                    }
                    var isSign = obj.shapeAnnotationType === 'Path' || obj.shapeAnnotationType === 'SignatureText'
                        || obj.shapeAnnotationType === 'SignatureImage';
                    var isReadOnly_1 = false;
                    this_1.pdfViewer.formFieldCollection.filter(function (field) { return field.id === obj.id.split('_')[0]; })
                        .forEach(function (field) { return isReadOnly_1 = field.isReadonly; });
                    if (!(isReadOnly_1 && isSign)) {
                        selectorModel.annotations.push(obj);
                        var checkBorder = this_1.shownBorder();
                        if (checkBorder && !isLock) {
                            this_1.initSelectorWrapper();
                            selectorModel.wrapper.rotateAngle = selectorModel.rotateAngle = 0;
                            selectorModel.wrapper.children.push(obj.wrapper);
                            if (!preventUpdate) {
                                this_1.renderSelector(obj.pageIndex, currentSelector, obj, true);
                            }
                        }
                    }
                }
            }
        };
        var this_1 = this;
        for (var i = 0; i < objArray.length; i++) {
            _loop_1(i);
        }
    };
    /**
     * @private
     * @param {number} tx - Specified the tx value.
     * @param {number} ty - Specified the ty value.
     * @param {number} pageIndex - Specified the page index value.
     * @param {any} currentSelector - Specified the current selector value.
     * @param {PdfAnnotationBaseModel} helper - Specified the helper object.
     * @returns {boolean} - boolean value
     */
    Drawing.prototype.dragSelectedObjects = function (tx, ty, pageIndex, currentSelector, helper) {
        var obj = this.pdfViewer.selectedItems;
        this.drag(obj, tx, ty, currentSelector, helper);
        return true;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotaion object.
     * @param {number} tx - Specified the tx value.
     * @param {number} ty - Specified the ty value.
     * @param {any} currentSelector - Specified the current selector value.
     * @param {PdfAnnotationBaseModel} helper - Specified the helper object.
     * @returns {void}
     */
    Drawing.prototype.drag = function (obj, tx, ty, currentSelector, helper) {
        if (obj instanceof _selector__WEBPACK_IMPORTED_MODULE_3__/* .Selector */ .M) {
            if (obj.annotations.length) {
                for (var _i = 0, _a = obj.annotations; _i < _a.length; _i++) {
                    var node = _a[_i];
                    this.drag(node, tx, ty, currentSelector, helper);
                    this.renderSelector(node.pageIndex, currentSelector, helper);
                }
            }
            else if (obj.formFields.length) {
                for (var _b = 0, _c = obj.formFields; _b < _c.length; _b++) {
                    var node = _c[_b];
                    this.drag(node, tx, ty, currentSelector, helper);
                    this.renderSelector(node.pageIndex, currentSelector, helper);
                }
            }
        }
        else {
            this.dragAnnotation(obj, tx, ty);
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotaion object.
     * @param {number} tx - Specified the tx value.
     * @param {number} ty - Specified the ty value.
     * @returns {void}
     */
    Drawing.prototype.dragAnnotation = function (obj, tx, ty) {
        //bug (EJ2-62649) : fixed an issue with difficulty on moving/ resizing free text annotation that added in edge of viewer
        var newDiff = this.moveInsideViewer(obj, tx, ty);
        obj.wrapper.offsetX += newDiff.tx;
        obj.wrapper.offsetY += newDiff.ty;
        if ((0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(obj) || obj.shapeAnnotationType === 'Polygon' || (obj.shapeAnnotationType === 'FreeText' && obj.calloutLinesWrapper)) {
            var wrapper = obj.wrapper;
            if (obj.shapeAnnotationType === 'FreeText' && obj.calloutLinesWrapper) {
                wrapper = obj.calloutLinesWrapper;
                wrapper.offsetX += newDiff.tx;
                wrapper.offsetY += newDiff.ty;
            }
            if (obj.wrapper.children.length) {
                var nodes = obj.wrapper.children;
                for (var i = 0; i < nodes.length; i++) {
                    nodes[parseInt(i.toString(), 10)].offsetX += newDiff.tx;
                    nodes[parseInt(i.toString(), 10)].offsetY += newDiff.ty;
                }
            }
            this.dragControlPoint(obj, newDiff.tx, newDiff.ty, true);
        }
        this.isDragAnnotation = true;
        this.nodePropertyChange(obj, { bounds: { x: obj.wrapper.offsetX, y: obj.wrapper.offsetY } });
        obj.wrapper.measureChildren = false;
        var canvas = this.pdfViewer.viewerBase.getAnnotationCanvas('_annotationCanvas_', obj.pageIndex);
        this.pdfViewer.renderDrawing(canvas, obj.pageIndex);
        this.isDragAnnotation = false;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotaion object.
     * @param {number} tx - Specified the tx value.
     * @param {number} ty - Specified the ty value.
     * @param {boolean} preventUpdate - Specified the prevent update or not.
     * @param {number} segmentNumber - Specified the segment value.
     * @returns {boolean} - Returns true or false.
     */
    Drawing.prototype.dragControlPoint = function (obj, tx, ty, preventUpdate, segmentNumber) {
        var connector = this.pdfViewer.nameTable[obj.id];
        for (var i = 0; i < connector.vertexPoints.length; i++) {
            (connector.vertexPoints[parseInt(i.toString(), 10)]).x += tx;
            (connector.vertexPoints[parseInt(i.toString(), 10)]).y += ty;
        }
        if (!preventUpdate) {
            this.updateEndPoint(connector);
        }
        return true;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} connector - Specified the connector object.
     * @returns {void}
     */
    Drawing.prototype.updateEndPoint = function (connector) {
        this.nodePropertyChange(connector, { vertexPoints: connector.vertexPoints });
        this.renderSelector(connector.pageIndex);
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} actualObject - Specified the actual annotaion object.
     * @param {PdfAnnotationBaseModel} node - Specified the node annotation object.
     * @param {boolean} isNeedToRender - Specified to render drawing.
     * @returns {void}
     */
    Drawing.prototype.nodePropertyChange = function (actualObject, node, isNeedToRender) {
        var updateConnector = false;
        var i;
        var update;
        if (actualObject.shapeAnnotationType === 'FreeText' && actualObject.calloutLinesWrapper) {
            if (node.vertexPoints && node.vertexPoints.length >= 3 && actualObject.bounds && actualObject.bounds.width > 0
                && actualObject.bounds.height > 0 && !this.pdfViewer.viewerBase.isCalloutResizeAnnotation) {
                var knee = node.vertexPoints[1];
                var newAnchor = this.computeCalloutBoxAnchor({ x: actualObject.bounds.x, y: actualObject.bounds.y }, actualObject.bounds.width, actualObject.bounds.height, knee);
                node.vertexPoints[2] = newAnchor;
                actualObject.vertexPoints[2] = newAnchor;
                if (Array.isArray(actualObject.calloutLines) && actualObject.calloutLines.length >= 3) {
                    actualObject.calloutLines[2] = { x: newAnchor.x, y: newAnchor.y };
                }
            }
            else if (node.bounds && actualObject.vertexPoints && actualObject.vertexPoints.length > 0 &&
                (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(node.vertexPoints)) {
                if (!this.isDragAnnotation && this.pdfViewer && this.pdfViewer.viewerBase &&
                    this.pdfViewer.viewerBase.isCalloutResizeAnnotation) {
                    var vp = actualObject.vertexPoints;
                    var ob = actualObject.bounds;
                    var oldBox = { x: ob.x, y: ob.y, width: ob.width, height: ob.height };
                    var newBox = {
                        x: node.bounds.x !== undefined ? node.bounds.x : actualObject.wrapper.offsetX,
                        y: node.bounds.y !== undefined ? node.bounds.y : actualObject.wrapper.offsetY,
                        width: node.bounds.width || actualObject.bounds.width,
                        height: node.bounds.height || actualObject.bounds.height
                    };
                    if (vp.length >= 3) {
                        var a = void 0;
                        if (vp[2].y > actualObject.wrapper.offsetY && vp[2].x === actualObject.wrapper.offsetX) {
                            a = this.anchorForSide('Bottom', newBox);
                        }
                        else {
                            var side = this.getAnchorSide(vp[2], oldBox);
                            a = this.anchorForSide(side, newBox);
                        }
                        vp[2] = { x: a.x, y: a.y };
                        var cl = actualObject.calloutLines;
                        if (Array.isArray(cl) && cl.length >= 3) {
                            cl[2] = { x: a.x, y: a.y };
                        }
                    }
                }
                node.vertexPoints = actualObject.vertexPoints;
            }
        }
        if (node.bounds) {
            if (node.bounds.width !== undefined) {
                actualObject.bounds.width = actualObject.wrapper.width = node.bounds.width;
            }
            if (node.bounds.height !== undefined) {
                actualObject.bounds.height = actualObject.wrapper.height = node.bounds.height;
            }
            if (node.bounds.x !== undefined) {
                actualObject.bounds.x = node.bounds.x - (actualObject.bounds.width * 0.5);
                actualObject.wrapper.offsetX = node.bounds.x;
                update = true;
                updateConnector = true;
            }
            if (node.bounds.y !== undefined) {
                actualObject.bounds.y = node.bounds.y - (actualObject.bounds.height * 0.5);
                actualObject.wrapper.offsetY = node.bounds.y;
                update = true;
                updateConnector = true;
            }
            if (node.leaderHeight !== undefined) {
                actualObject.leaderHeight = node.leaderHeight;
                this.updateConnector(actualObject, actualObject.vertexPoints);
            }
            if (actualObject.wrapper.children.length) {
                var children = actualObject.wrapper.children;
                for (var i_1 = 0; i_1 < children.length; i_1++) {
                    if (children[parseInt(i_1.toString(), 10)].id) {
                        var names = children[parseInt(i_1.toString(), 10)].id.split('_');
                        if (names.length && (names.indexOf('perimeter') > -1 || names.indexOf('radius') > -1)) {
                            this.setNodePosition(children[parseInt(i_1.toString(), 10)], actualObject);
                        }
                        else if (names.length && (names.indexOf('srcDec') > -1)) {
                            children[parseInt(i_1.toString(), 10)].offsetX = actualObject.vertexPoints[0].x;
                            children[parseInt(i_1.toString(), 10)].offsetY = actualObject.vertexPoints[0].y;
                        }
                        else if (names.length && names.indexOf('tarDec') > -1) {
                            children[parseInt(i_1.toString(), 10)].offsetX =
                                actualObject.vertexPoints[actualObject.vertexPoints.length - 1].x;
                            children[parseInt(i_1.toString(), 10)].offsetY =
                                actualObject.vertexPoints[actualObject.vertexPoints.length - 1].y;
                        }
                        else if (names.length && (names.indexOf('stamp') > -1)) {
                            var ratio = 0;
                            var heightRatio = 2;
                            if (actualObject.wrapper.width !== undefined && actualObject.wrapper.height !== undefined) {
                                ratio = 20;
                                heightRatio = 2.9;
                            }
                            if (actualObject.isDynamicStamp) {
                                var element = children[1];
                                var iconElement = children[parseInt(i_1.toString(), 10)];
                                var targetWidth = void 0;
                                var targetHeight = void 0;
                                if (actualObject.rotateAngle === 0 || (actualObject.rotateAngle > 0 && ratio !== 0)) {
                                    if (ratio !== 0) {
                                        targetWidth = actualObject.bounds.width;
                                        targetHeight = actualObject.bounds.height;
                                    }
                                    else {
                                        targetWidth = actualObject.wrapper.bounds.width;
                                        targetHeight = actualObject.wrapper.bounds.height;
                                    }
                                    var iconWidth = targetWidth;
                                    if (iconElement.content === 'REVISED' || iconElement.content === 'REVIEWED' || iconElement.content === 'RECEIVED' || iconElement.content === 'APPROVED') {
                                        iconWidth = iconWidth / 2;
                                    }
                                    else if (iconElement.content === 'CONFIDENTIAL' || iconElement.content === 'NOT APPROVED') {
                                        iconWidth = iconWidth * (3 / 4);
                                    }
                                    var elementPpadding = targetWidth * 0.02;
                                    var elementInnerWidth = Math.max(0, targetWidth - 2 * elementPpadding);
                                    var iconPadding = iconWidth * 0.02;
                                    var iconInnerWidth = Math.max(0, iconWidth - 2 * iconPadding);
                                    element.style.fontSize = this.
                                        fontSizeCalculation(actualObject, element, elementInnerWidth, element.content);
                                    iconElement.style.fontSize = this.
                                        fontSizeCalculation(actualObject, iconElement, iconInnerWidth, iconElement.content);
                                    var metrics = this.measureTextMetrics(actualObject, iconElement.content, iconElement.style.fontSize, iconElement.style.fontFamily);
                                    var topOffset = (targetHeight * 0.75 - metrics.height) / 4;
                                    iconElement.margin.top = Math.max(0, topOffset);
                                    if (iconElement.content === 'CONFIDENTIAL' || iconElement.content === 'NOT APPROVED') {
                                        iconElement.margin.left = (targetWidth - (metrics.width * (4 / 3))) / 2;
                                    }
                                    else {
                                        iconElement.margin.left = (targetWidth - (metrics.width * 2)) / 2;
                                    }
                                    iconElement.desiredSize.width = metrics.width;
                                    iconElement.desiredSize.height = metrics.height;
                                    var elementMetrics = this.measureTextMetrics(actualObject, element.content, element.style.fontSize, element.style.fontFamily);
                                    var bottomOffset = (targetHeight * 0.25 - elementMetrics.height) / 8;
                                    element.margin.bottom = Math.max(0, bottomOffset);
                                    if (element.margin.bottom < 1) {
                                        element.margin.bottom = 1;
                                    }
                                    element.margin.left = (targetWidth - elementMetrics.width) / 2;
                                    element.desiredSize.height = elementMetrics.height;
                                }
                            }
                            else {
                                var element = children[parseInt(i_1.toString(), 10)];
                                if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(element.content)) {
                                    children[parseInt(i_1.toString(), 10)].width = actualObject.bounds.width;
                                    children[parseInt(i_1.toString(), 10)].height = actualObject.bounds.height;
                                    children[parseInt(i_1.toString(), 10)].offsetX = actualObject.wrapper.offsetX;
                                    children[parseInt(i_1.toString(), 10)].offsetY = actualObject.wrapper.offsetX;
                                    children[parseInt(i_1.toString(), 10)].isDirt = true;
                                }
                                else {
                                    var targetWidth = void 0;
                                    var targetHeight = void 0;
                                    if (actualObject.rotateAngle === 0 || (actualObject.rotateAngle > 0 && ratio !== 0)) {
                                        if (ratio !== 0) {
                                            targetWidth = actualObject.bounds.width;
                                            targetHeight = actualObject.bounds.height;
                                        }
                                        else {
                                            targetWidth = actualObject.wrapper.bounds.width;
                                            targetHeight = actualObject.wrapper.bounds.height;
                                        }
                                        var paddingX = targetWidth * 0.04;
                                        if (element.content === 'DRAFT') {
                                            paddingX = targetWidth * 0.06;
                                        }
                                        var innerWidth_3 = Math.max(0, targetWidth - 2 * paddingX);
                                        element.style.fontSize = this.
                                            fontSizeCalculation(actualObject, element, innerWidth_3, element.content);
                                        var metrics = this.measureTextMetrics(actualObject, element.content, element.style.fontSize, element.style.fontFamily);
                                        var topOffset = (targetHeight - metrics.height) / 2;
                                        element.margin.top = Math.max(0, topOffset);
                                        var leftOffset = (targetWidth - metrics.width) / 2;
                                        element.margin.left = Math.max(0, leftOffset);
                                        element.desiredSize.width = metrics.width;
                                        element.desiredSize.height = metrics.height;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        if (node.sourceDecoraterShapes !== undefined) {
            actualObject.sourceDecoraterShapes = node.sourceDecoraterShapes;
            this.updateConnector(actualObject, actualObject.vertexPoints);
        }
        if (node.isReadonly !== undefined && actualObject.shapeAnnotationType === 'FreeText') {
            actualObject.isReadonly = node.isReadonly;
        }
        if (node.annotationSelectorSettings !== undefined) {
            actualObject.annotationSelectorSettings = node.annotationSelectorSettings;
        }
        if (node.taregetDecoraterShapes !== undefined) {
            actualObject.taregetDecoraterShapes = node.taregetDecoraterShapes;
            update = true;
            this.updateConnector(actualObject, actualObject.vertexPoints);
        }
        if (node.fillColor !== undefined) {
            actualObject.fillColor = node.fillColor;
            actualObject.wrapper.children[0].style.fill = node.fillColor;
            if ((actualObject.enableShapeLabel || actualObject.measureType) && actualObject.wrapper && actualObject.wrapper.children) {
                var children = actualObject.wrapper.children;
                for (var i_2 = 0; i_2 < children.length; i_2++) {
                    if (children[parseInt(i_2.toString(), 10)].textNodes) {
                        if (actualObject.enableShapeLabel) {
                            actualObject.labelFillColor = node.fillColor;
                            children[parseInt(i_2.toString(), 10)].style.fill = node.fillColor;
                        }
                        if (actualObject.measureType) {
                            children[parseInt(i_2.toString(), 10)].style.fill = node.fillColor;
                        }
                    }
                }
            }
            if (actualObject.shapeAnnotationType === 'FreeText' && actualObject.calloutLinesWrapper && actualObject.calloutLinesWrapper.children) {
                for (var i_3 = 0; i_3 < actualObject.calloutLinesWrapper.children.length; i_3++) {
                    var child = actualObject.calloutLinesWrapper.children[parseInt(i_3.toString(), 10)];
                    if (child.id && child.id.indexOf('_path') !== -1) {
                        continue;
                    }
                    child.style.fill = node.fillColor;
                }
                actualObject.calloutLinesWrapper.measure(actualObject.calloutLinesWrapper.desiredSize);
                actualObject.calloutLinesWrapper.arrange(actualObject.calloutLinesWrapper.desiredSize);
            }
            update = true;
        }
        if (node.markerFillColor !== undefined) {
            actualObject.markerFillColor = node.markerFillColor;
            var fillColor = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .updateColorWithOpacity */ .au)(node.markerFillColor, actualObject.markerOpacity);
            actualObject.wrapper.children[0].style.fill = fillColor;
        }
        if (node.markerBorderColor !== undefined) {
            actualObject.markerBorderColor = node.markerBorderColor;
            actualObject.wrapper.children[0].style.strokeColor = actualObject.markerBorderColor;
        }
        if (node.markerOpacity !== undefined) {
            actualObject.markerOpacity = node.markerOpacity;
            var fillColor = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .updateColorWithOpacity */ .au)(actualObject.markerFillColor, actualObject.markerOpacity);
            actualObject.wrapper.children[0].style.fill = fillColor;
        }
        if (node.overlayText !== undefined) {
            actualObject.overlayText = node.overlayText;
        }
        if (actualObject.enableShapeLabel && node.labelFillColor !== undefined) {
            if (actualObject.enableShapeLabel && actualObject.wrapper && actualObject.wrapper.children) {
                var children = actualObject.wrapper.children;
                for (var i_4 = 0; i_4 < children.length; i_4++) {
                    if (children[parseInt(i_4.toString(), 10)].textNodes) {
                        actualObject.labelFillColor = node.labelFillColor;
                        children[parseInt(i_4.toString(), 10)].style.fill = node.labelFillColor;
                    }
                }
            }
        }
        if (node.opacity !== undefined) {
            if (actualObject.shapeAnnotationType === 'Stamp' || actualObject.shapeAnnotationType === 'FreeText') {
                actualObject.wrapper.children[1].style.opacity = node.opacity;
                if (actualObject.wrapper.children[2]) {
                    actualObject.wrapper.children[2].style.opacity = node.opacity;
                }
            }
            else {
                if (actualObject.shapeAnnotationType === 'StickyNotes') {
                    this.pdfViewer.nameTable[actualObject.annotName].wrapper.children[0].style.opacity = node.opacity;
                }
            }
            actualObject.opacity = node.opacity;
            actualObject.wrapper.children[0].style.opacity = node.opacity;
            if (actualObject.shapeAnnotationType === 'FreeText' && actualObject.calloutLinesWrapper && actualObject.calloutLinesWrapper.children) {
                for (var i_5 = 0; i_5 < actualObject.calloutLinesWrapper.children.length; i_5++) {
                    actualObject.calloutLinesWrapper.children[parseInt(i_5.toString(), 10)].style.opacity = node.opacity;
                }
            }
            if (actualObject.enableShapeLabel && actualObject.wrapper && actualObject.wrapper.children) {
                var children = actualObject.wrapper.children;
                for (var i_6 = 0; i_6 < children.length; i_6++) {
                    if (children[parseInt(i_6.toString(), 10)].textNodes) {
                        children[parseInt(i_6.toString(), 10)].style.opacity = node.labelOpacity;
                    }
                }
            }
            update = true;
            updateConnector = true;
        }
        if (actualObject.enableShapeLabel && node.labelOpacity !== undefined) {
            if (actualObject.enableShapeLabel && actualObject.wrapper && actualObject.wrapper.children) {
                var children = actualObject.wrapper.children;
                for (var i_7 = 0; i_7 < children.length; i_7++) {
                    if (children[parseInt(i_7.toString(), 10)].textNodes) {
                        children[parseInt(i_7.toString(), 10)].style.opacity = node.labelOpacity;
                    }
                }
            }
        }
        if (node.rotateAngle !== undefined) {
            actualObject.rotateAngle = node.rotateAngle;
            actualObject.wrapper.rotateAngle = node.rotateAngle;
            update = true;
            updateConnector = true;
        }
        if (node.strokeColor !== undefined) {
            actualObject.strokeColor = node.strokeColor;
            actualObject.wrapper.children[0].style.strokeColor = node.strokeColor;
            update = true;
            if (actualObject.shapeAnnotationType === 'Radius' && actualObject.wrapper.children[1]) {
                actualObject.wrapper.children[1].style.strokeColor = node.strokeColor;
            }
            if (actualObject.shapeAnnotationType === 'FreeText' && actualObject.calloutLinesWrapper && actualObject.calloutLinesWrapper.children) {
                for (var i_8 = 0; i_8 < actualObject.calloutLinesWrapper.children.length; i_8++) {
                    actualObject.calloutLinesWrapper.children[parseInt(i_8.toString(), 10)].style.strokeColor = node.strokeColor;
                }
                actualObject.calloutLinesWrapper.measure(actualObject.calloutLinesWrapper.desiredSize);
                actualObject.calloutLinesWrapper.arrange(actualObject.calloutLinesWrapper.desiredSize);
            }
            updateConnector = true;
        }
        if (node.fontColor !== undefined) {
            actualObject.fontColor = node.fontColor;
            if (actualObject.shapeAnnotationType === 'FreeText' && actualObject.wrapper && actualObject.wrapper.children && actualObject.wrapper.children.length) {
                var children = actualObject.wrapper.children;
                children[1].style.color = node.fontColor;
                if (actualObject.textAlign === 'Justify') {
                    children[1].horizontalAlignment = 'Center';
                }
                else {
                    children[1].horizontalAlignment = 'Auto';
                }
            }
            if (actualObject.enableShapeLabel && actualObject.wrapper && actualObject.wrapper.children) {
                var children = actualObject.wrapper.children;
                for (var i_9 = 0; i_9 < children.length; i_9++) {
                    if (children[parseInt(i_9.toString(), 10)].textNodes) {
                        children[parseInt(i_9.toString(), 10)].style.color = node.fontColor;
                    }
                }
            }
            update = true;
            updateConnector = true;
        }
        if (node.fontFamily !== undefined) {
            actualObject.fontFamily = node.fontFamily;
            if (actualObject.shapeAnnotationType === 'FreeText' && actualObject.wrapper && actualObject.wrapper.children && actualObject.wrapper.children.length) {
                var children = actualObject.wrapper.children;
                children[1].style.fontFamily = node.fontFamily;
            }
            if (actualObject.enableShapeLabel && actualObject.wrapper && actualObject.wrapper.children) {
                var children = actualObject.wrapper.children;
                for (var i_10 = 0; i_10 < children.length; i_10++) {
                    if (children[parseInt(i_10.toString(), 10)].textNodes) {
                        children[parseInt(i_10.toString(), 10)].style.fontFamily = node.fontFamily;
                    }
                }
            }
            update = true;
            updateConnector = true;
        }
        if (node.fontSize !== undefined) {
            if ((actualObject.shapeAnnotationType === 'FreeText' || actualObject.shapeAnnotationType === 'SignatureText') && actualObject.wrapper && actualObject.wrapper.children && actualObject.wrapper.children.length) {
                var children = actualObject.wrapper.children;
                children[1].style.fontSize = node.fontSize;
                if (actualObject.shapeAnnotationType === 'SignatureText') {
                    actualObject.wrapper.children[1].bounds.width = actualObject.bounds.width;
                    actualObject.wrapper.children[1].desiredSize.width = actualObject.bounds.width;
                    actualObject.wrapper.children[1].actualSize.width = actualObject.bounds.width;
                    children[1].horizontalAlignment = 'Center';
                    children[1].verticalAlignment = 'Center';
                    children[1].setOffsetWithRespectToBounds(0, 0, 'Absolute');
                }
            }
            if (actualObject.enableShapeLabel && actualObject.wrapper && actualObject.wrapper.children) {
                var children = actualObject.wrapper.children;
                for (var i_11 = 0; i_11 < children.length; i_11++) {
                    if (children[parseInt(i_11.toString(), 10)].textNodes) {
                        children[parseInt(i_11.toString(), 10)].style.fontSize = node.fontSize;
                    }
                }
            }
            if (this.pdfViewer.enableToolbar && this.pdfViewer.toolbarModule) {
                this.pdfViewer.toolbarModule.annotationToolbarModule.updateFontSizeInIcon(node.fontSize);
            }
            else if (this.pdfViewer.annotationModule && actualObject.fontSize !== node.fontSize) {
                this.pdfViewer.annotationModule.handleFontSizeUpdate(node.fontSize);
            }
            update = true;
            updateConnector = true;
        }
        if (node.font !== undefined) {
            if (actualObject.shapeAnnotationType === 'FreeText' && actualObject.wrapper && actualObject.wrapper.children && actualObject.wrapper.children.length) {
                var children = actualObject.wrapper.children;
                if (node.font.isBold !== undefined) {
                    children[1].style.bold = node.font.isBold;
                    actualObject.font.isBold = node.font.isBold;
                }
                if (node.font.isItalic !== undefined) {
                    children[1].style.italic = node.font.isItalic;
                    actualObject.font.isItalic = node.font.isItalic;
                }
                if (node.font.isUnderline !== undefined) {
                    if (node.font.isUnderline === true) {
                        if (actualObject.font.isStrikeout) {
                            children[1].style.textDecoration = 'Underline LineThrough';
                        }
                        else {
                            children[1].style.textDecoration = 'Underline';
                        }
                    }
                    else {
                        if (!node.font.isStrikeout) {
                            if (children[1].style.textDecoration === 'Underline LineThrough') {
                                children[1].style.textDecoration = 'LineThrough';
                            }
                            else {
                                children[1].style.textDecoration = 'None';
                            }
                        }
                    }
                    actualObject.font.isUnderline = node.font.isUnderline;
                }
                if (node.font.isStrikeout !== undefined) {
                    if (node.font.isStrikeout === true) {
                        if (actualObject.font.isUnderline) {
                            children[1].style.textDecoration = 'Underline LineThrough';
                        }
                        else {
                            children[1].style.textDecoration = 'LineThrough';
                        }
                    }
                    else {
                        if (!node.font.isUnderline) {
                            if (children[1].style.textDecoration === 'Underline LineThrough') {
                                children[1].style.textDecoration = 'Underline';
                            }
                            else {
                                children[1].style.textDecoration = 'None';
                            }
                        }
                    }
                    actualObject.font.isStrikeout = node.font.isStrikeout;
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(node.font.isStrikeout) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(node.font.isUnderline)) {
                    if (node.font.isStrikeout && node.font.isUnderline) {
                        children[1].style.textDecoration = 'Underline LineThrough';
                    }
                    else if (node.font.isStrikeout) {
                        children[1].style.textDecoration = 'LineThrough';
                    }
                    else if (node.font.isUnderline) {
                        children[1].style.textDecoration = 'Underline';
                    }
                }
            }
            update = true;
            updateConnector = true;
        }
        if (node.textAlign !== undefined) {
            var currentAnnotation = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.selectedItems.annotations) && this.pdfViewer.selectedItems.annotations.length > 0) ?
                this.pdfViewer.selectedItems.annotations[0] : actualObject;
            var clonedObject = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(currentAnnotation);
            var redoClonedObject = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(currentAnnotation);
            if (actualObject.textAlign !== node.textAlign) {
                actualObject.textAlign = node.textAlign;
                redoClonedObject.textAlign = node.textAlign;
                if (actualObject.shapeAnnotationType === 'FreeText' && actualObject.wrapper && actualObject.wrapper.children && actualObject.wrapper.children.length) {
                    var children = actualObject.wrapper.children;
                    children[1].style.textAlign = node.textAlign;
                    if (children[1].childNodes.length >= 1) {
                        if (actualObject.textAlign === 'Justify') {
                            children[1].horizontalAlignment = 'Left';
                            children[1].setOffsetWithRespectToBounds(0, 0, null);
                        }
                        else if (actualObject.textAlign === 'Right') {
                            children[1].horizontalAlignment = 'Right';
                            children[1].setOffsetWithRespectToBounds(1, 0, null);
                        }
                        else if (actualObject.textAlign === 'Left') {
                            children[1].horizontalAlignment = 'Left';
                            children[1].setOffsetWithRespectToBounds(0, 0, null);
                        }
                        else if (actualObject.textAlign === 'Center') {
                            children[1].horizontalAlignment = 'Center';
                            children[1].setOffsetWithRespectToBounds(0.51, 0, null);
                        }
                    }
                    else {
                        children[1].horizontalAlignment = 'Auto';
                    }
                    if (!this.pdfViewer.annotation.isUndoRedoAction) {
                        this.pdfViewer.annotation.addAction(this.pdfViewer.viewerBase.getActivePage(false), null, currentAnnotation, 'textAlign', '', clonedObject, redoClonedObject);
                    }
                }
                update = true;
                updateConnector = true;
            }
        }
        if (node.thickness !== undefined) {
            actualObject.thickness = node.thickness;
            actualObject.wrapper.children[0].style.strokeWidth = node.thickness;
            if (actualObject.wrapper.children[1] && actualObject.wrapper.children[0].style.strokeColor !== '#ffffff00'
                && actualObject.wrapper.children[0].style.strokeColor !== 'transparent') {
                actualObject.wrapper.children[1].style.strokeWidth = node.thickness;
            }
            if (actualObject.shapeAnnotationType === 'FreeText' && actualObject.calloutLinesWrapper && actualObject.calloutLinesWrapper.children) {
                for (var i_12 = 0; i_12 < actualObject.calloutLinesWrapper.children.length; i_12++) {
                    var child = actualObject.calloutLinesWrapper.children[parseInt(i_12.toString(), 10)];
                    child.style.strokeWidth = node.thickness;
                    if (child.id && (child.id.includes('srcDec') || child.id.includes('tarDec'))) {
                        child.width = 12 * node.thickness;
                        child.height = 12 * node.thickness;
                    }
                }
                actualObject.calloutLinesWrapper.measure(actualObject.calloutLinesWrapper.desiredSize);
                actualObject.calloutLinesWrapper.arrange(actualObject.calloutLinesWrapper.desiredSize);
            }
            if (actualObject.shapeAnnotationType === 'Line' || actualObject.shapeAnnotationType === 'LineWidthArrowHead') {
                for (var i_13 = 0; i_13 < actualObject.wrapper.children.length; i_13++) {
                    var child = actualObject.wrapper.children[parseInt(i_13.toString(), 10)];
                    if (child.id.includes('srcDec') || child.id.includes('tarDec')) {
                        child.width = 12 * node.thickness;
                        child.height = 12 * node.thickness;
                    }
                }
            }
            if (actualObject.shapeAnnotationType === 'Radius' && actualObject.wrapper.children[1]) {
                actualObject.wrapper.children[1].style.strokeWidth = node.thickness;
            }
            if (actualObject.shapeAnnotationType === 'Rectangle') {
                actualObject.wrapper.children[0].thickness = node.thickness;
            }
            if (actualObject.shapeAnnotationType === 'Link') {
                actualObject.wrapper.children[0].thickness = node.thickness;
            }
            update = true;
            updateConnector = true;
        }
        if (node.borderDashArray !== undefined) {
            actualObject.borderDashArray = node.borderDashArray;
            actualObject.wrapper.children[0].style.strokeDashArray = node.borderDashArray;
        }
        if (node.borderStyle !== undefined) {
            actualObject.borderStyle = node.borderStyle;
            if (actualObject.wrapper) {
                actualObject.wrapper.children[0].borderStyle = node.borderStyle;
                actualObject.wrapper.borderStyle = node.borderStyle;
            }
        }
        if (node.cloudIntensity !== undefined) {
            actualObject.cloudIntensity = node.cloudIntensity;
            if (actualObject.wrapper) {
                actualObject.wrapper.cloudIntensity = node.cloudIntensity;
                actualObject.wrapper.children[0].cloudIntensity = node.cloudIntensity;
            }
        }
        if (node.author !== undefined) {
            actualObject.author = node.author;
        }
        if (node.modifiedDate !== undefined) {
            actualObject.modifiedDate = node.modifiedDate;
        }
        if (node.subject !== undefined) {
            actualObject.subject = node.subject;
        }
        if (node.vertexPoints !== undefined) {
            actualObject.vertexPoints = node.vertexPoints;
            this.pdfViewer.nameTable[actualObject.id].vertexPoints = node.vertexPoints;
            this.updateConnector(actualObject, node.vertexPoints);
        }
        if (node.leaderHeight !== undefined && actualObject.shapeAnnotationType !== 'Polygon') {
            actualObject.leaderHeight = node.leaderHeight;
            this.updateConnector(actualObject, actualObject.vertexPoints);
        }
        if (node.notes !== undefined) {
            actualObject.notes = node.notes;
        }
        if (node.annotName !== undefined) {
            actualObject.annotName = node.annotName;
        }
        if (node.destinationLocation) {
            if (node.destinationLocation.x !== undefined) {
                actualObject.destinationLocation.x = node.destinationLocation.x;
            }
            if (node.destinationLocation.y !== undefined) {
                actualObject.destinationLocation.y = node.destinationLocation.y;
            }
        }
        if (node.destinationPageIndex !== undefined) {
            actualObject.destinationPageIndex = node.destinationPageIndex;
        }
        if (node.zoomValue !== undefined) {
            actualObject.zoomValue = node.zoomValue;
        }
        if (node.url !== undefined) {
            actualObject.url = node.url;
        }
        if (actualObject.shapeAnnotationType === 'Distance') {
            for (i = 0; i < actualObject.wrapper.children.length; i++) {
                var segment = actualObject.wrapper.children[parseInt(i.toString(), 10)];
                var points = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getConnectorPoints */ .Pv)(actualObject);
                if (segment.id.indexOf('leader1') > -1) {
                    this.setLineDistance(actualObject, points, segment, false);
                }
                if (segment.id.indexOf('leader2') > -1) {
                    this.setLineDistance(actualObject, points, segment, true);
                }
            }
            this.updateConnector(actualObject, actualObject.vertexPoints);
        }
        if (actualObject.shapeAnnotationType === 'Polygon' && node.vertexPoints) {
            actualObject.data = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .getPolygonPath */ .Ul)(actualObject.vertexPoints);
            var path = actualObject.wrapper.children[0];
            path.data = actualObject.data;
            path.canMeasurePath = true;
        }
        if ((0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(actualObject)) {
            for (var i_14 = 0; i_14 < actualObject.wrapper.children.length; i_14++) {
                var childElement = actualObject.wrapper.children[parseInt(i_14.toString(), 10)];
                if (!childElement.textNodes) {
                    (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .setElementStype */ .YM)(actualObject, actualObject.wrapper.children[parseInt(i_14.toString(), 10)]);
                }
                if (actualObject.enableShapeLabel === true) {
                    if (actualObject.wrapper.children[parseInt(i_14.toString(), 10)] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
                        actualObject.wrapper.children[parseInt(i_14.toString(), 10)].style.fill = actualObject.labelFillColor;
                    }
                    if ((actualObject.wrapper.children[parseInt(i_14.toString(), 10)] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN && actualObject.measureType === 'Perimeter' &&
                        !(childElement.id && (childElement.id.toLowerCase().endsWith('srcdec') || childElement.id.toLowerCase().endsWith('tardec'))))) {
                        actualObject.wrapper.children[parseInt(i_14.toString(), 10)].style.fill = 'transparent';
                    }
                }
                else {
                    if ((actualObject.wrapper.children[parseInt(i_14.toString(), 10)] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .PathElement */ .aN && actualObject.measureType === 'Perimeter' &&
                        !(childElement.id && (childElement.id.toLowerCase().endsWith('srcdec') || childElement.id.toLowerCase().endsWith('tardec')))) ||
                        actualObject.wrapper.children[parseInt(i_14.toString(), 10)] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
                        actualObject.wrapper.children[parseInt(i_14.toString(), 10)].style.fill = 'transparent';
                    }
                }
            }
        }
        if (actualObject && (actualObject.shapeAnnotationType === 'FreeText' || actualObject.enableShapeLabel === true)) {
            if (actualObject.wrapper && actualObject.wrapper.children && actualObject.wrapper.children.length) {
                var children = actualObject.wrapper.children;
                for (var i_15 = 0; i_15 < children.length; i_15++) {
                    if (children[parseInt(i_15.toString(), 10)].textNodes) {
                        if (actualObject.shapeAnnotationType === 'FreeText') {
                            if (node.dynamicText) {
                                children[parseInt(i_15.toString(), 10)].content = node.dynamicText;
                                actualObject.dynamicText = node.dynamicText;
                            }
                            else {
                                children[parseInt(i_15.toString(), 10)].content = actualObject.dynamicText;
                            }
                            children[parseInt(i_15.toString(), 10)].width = actualObject.bounds.width;
                        }
                        else if (actualObject.enableShapeLabel === true && actualObject.measureType) {
                            if (node.labelContent) {
                                children[parseInt(i_15.toString(), 10)].content = node.labelContent;
                                actualObject.labelContent = node.labelContent;
                            }
                            else {
                                children[parseInt(i_15.toString(), 10)].content = actualObject.labelContent;
                            }
                            actualObject.notes = children[parseInt(i_15.toString(), 10)].content;
                        }
                        else if (actualObject.enableShapeLabel === true) {
                            if (node.labelContent) {
                                children[parseInt(i_15.toString(), 10)].content = node.labelContent;
                                actualObject.labelContent = node.labelContent;
                            }
                            else {
                                children[parseInt(i_15.toString(), 10)].content = actualObject.labelContent;
                            }
                            actualObject.notes = children[parseInt(i_15.toString(), 10)].content;
                        }
                        children[parseInt(i_15.toString(), 10)].isDirt = true;
                    }
                    else if (actualObject.shapeAnnotationType === 'FreeText') {
                        if (actualObject.dynamicText === '' && !this.isDragAnnotation && !actualObject.calloutLinesWrapper) {
                            children[parseInt(i_15.toString(), 10)].style.fill = 'transparent';
                            children[parseInt(i_15.toString(), 10)].style.color = 'transparent';
                            children[parseInt(i_15.toString(), 10)].style.strokeColor = 'transparent';
                        }
                    }
                    /** set text node width less than the parent */
                }
            }
        }
        if (actualObject && actualObject.shapeAnnotationType === 'SignatureText' && actualObject.wrapper) {
            if (actualObject.wrapper.children && actualObject.wrapper.children.length > 1) {
                actualObject.wrapper.children[1].isDirt = true;
            }
        }
        if (actualObject.wrapper.children[1] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
            actualObject.wrapper.children[1].isEJ2 = true;
            if (actualObject.shapeAnnotationType === 'FreeText') {
                actualObject.wrapper.children[1].isFreeText = true;
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(actualObject) && actualObject.shapeAnnotationType === 'Stamp' &&
            !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(actualObject.wrapper.children[2]) && actualObject.wrapper.children[2] &&
            actualObject.wrapper.children[2] instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .TextElement */ .SP) {
            actualObject.wrapper.children[2].isEJ2 = true;
        }
        if (actualObject && actualObject.shapeAnnotationType === 'FreeText' && this.pdfViewer.annotationModule.stickyNotesAnnotationModule.textFromCommentPanel) {
            actualObject.wrapper.width = undefined;
            actualObject.wrapper.height = undefined;
            actualObject.wrapper.measure(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Size */ .or(actualObject.bounds.width, actualObject.bounds.height));
            this.pdfViewer.annotationModule.stickyNotesAnnotationModule.textFromCommentPanel = false;
        }
        else {
            actualObject.wrapper.measure(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Size */ .or(actualObject.wrapper.bounds.width, actualObject.wrapper.bounds.height));
        }
        actualObject.wrapper.arrange(actualObject.wrapper.desiredSize);
        if (actualObject.shapeAnnotationType === 'FreeText' && actualObject.calloutLinesWrapper) {
            actualObject.calloutLinesWrapper.measure(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Size */ .or(actualObject.calloutLinesWrapper.bounds.width, actualObject.calloutLinesWrapper.bounds.height));
            actualObject.calloutLinesWrapper.arrange(actualObject.calloutLinesWrapper.desiredSize);
            actualObject.calloutLines = actualObject.vertexPoints;
        }
        if (actualObject && actualObject.formFieldAnnotationType) {
            if (actualObject.wrapper && actualObject.wrapper.children && actualObject.wrapper.children.length) {
                var children = actualObject.wrapper.children[0];
                children.actualSize.width = actualObject.wrapper.desiredSize.width;
                children.actualSize.height = actualObject.wrapper.desiredSize.height;
            }
        }
        if (actualObject && actualObject.shapeAnnotationType === 'FreeText') {
            if (actualObject.wrapper && actualObject.wrapper.children && actualObject.wrapper.children.length) {
                var children = actualObject.wrapper.children;
                if (children[1].childNodes.length >= 1) {
                    if (actualObject.textAlign === 'Justify') {
                        children[1].horizontalAlignment = 'Left';
                        children[1].setOffsetWithRespectToBounds(0, 0, null);
                    }
                    else if (actualObject.textAlign === 'Right') {
                        children[1].horizontalAlignment = 'Right';
                        children[1].setOffsetWithRespectToBounds(1, 0, null);
                    }
                    else if (actualObject.textAlign === 'Left') {
                        children[1].horizontalAlignment = 'Left';
                        children[1].setOffsetWithRespectToBounds(0, 0, null);
                    }
                    else if (actualObject.textAlign === 'Center') {
                        children[1].horizontalAlignment = 'Center';
                        children[1].setOffsetWithRespectToBounds(0.51, 0, null);
                    }
                }
                else {
                    children[1].horizontalAlignment = 'Auto';
                }
                for (var i_16 = 0; i_16 < children.length; i_16++) {
                    if (children[i_16].textNodes && children[i_16].textNodes.length > 0) {
                        children[i_16].isDirt = true;
                        var childNodeHeight = children[i_16].textNodes.length * children[i_16].textNodes[0].dy;
                        var heightDiff = actualObject.bounds.height - childNodeHeight;
                        if (heightDiff > 0 && heightDiff < children[i_16].textNodes[0].dy) {
                            childNodeHeight = childNodeHeight + children[i_16].textNodes[0].dy;
                        }
                        if (childNodeHeight > actualObject.bounds.height) {
                            var contString = '';
                            for (var index = 0; index < children[i_16].textNodes.length; index++) {
                                var childHeight = children[i_16].textNodes[0].dy * (index + 1);
                                contString = contString + children[i_16].textNodes[index].text;
                            }
                            if (heightDiff < 0) {
                                children[i_16].content = contString;
                            }
                        }
                    } /** set text node width less than the parent */
                    children[i_16].width = actualObject.bounds.width;
                }
            }
            actualObject.wrapper.measure(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Size */ .or(actualObject.bounds.width, actualObject.bounds.height));
            actualObject.wrapper.arrange(actualObject.wrapper.desiredSize);
        }
        if (isNeedToRender || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(isNeedToRender)) {
            this.pdfViewer.renderDrawing(undefined, actualObject.pageIndex);
        }
        if (actualObject && actualObject.shapeAnnotationType === 'FreeText') {
            if (actualObject.wrapper && actualObject.wrapper.children && actualObject.wrapper.children.length) {
                var children = actualObject.wrapper.children;
                if (children[1].childNodes.length >= 1 && actualObject.textAlign === 'Justify') {
                    children[1].horizontalAlignment = 'Left';
                    children[1].setOffsetWithRespectToBounds(0, 0, null);
                }
            }
        }
    };
    /**
     * Computes the box-anchor midpoint for a Callout given the actual textbox
     * top-left corner, width, height, and the current knee position.
     *
     * @param {PointModel} boxTopLeft - Top-left corner of the textbox in PDF coords.
     * @param {number} boxW - Textbox width.
     * @param {number} boxH - Textbox height.
     * @param {PointModel} knee - Current knee position in PDF coords.
     * @returns {PointModel} - The perimeter midpoint nearest the knee.
     * @private
     */
    Drawing.prototype.computeCalloutBoxAnchor = function (boxTopLeft, boxW, boxH, knee) {
        var halfW = boxW / 2;
        var halfH = boxH / 2;
        var cx = boxTopLeft.x + halfW;
        var cy = boxTopLeft.y + halfH;
        var dx = cx - knee.x;
        var dy = cy - knee.y;
        if (Math.abs(dx) * halfH >= Math.abs(dy) * halfW) {
            return dx > 0 ? { x: boxTopLeft.x, y: cy } : { x: boxTopLeft.x + boxW, y: cy };
        }
        return dy > 0 ? { x: cx, y: boxTopLeft.y } : { x: cx, y: boxTopLeft.y + boxH };
    };
    /**
     * Determines which side of the textbox the callout anchor point currently sits on.
     *
     * @private
     * @param {PointModel} anchor - The current anchor point (end of the callout line).
     * @param {object} box - The textbox bounds, where `x` and `y` are the box centre.
     * @param {number} b.x - The X coordinate of the box centre.
     * @param {number} b.y - The Y coordinate of the box centre.
     * @param {number} b.width - The width of the box.
     * @param {number} b.height - The height of the box.
     * @returns {'Left' | 'Right' | 'Top' | 'Bottom'} - The side of the box the anchor lies on.
     */
    Drawing.prototype.getAnchorSide = function (anchor, box) {
        var cx = box.x + box.width / 2;
        var cy = box.y + box.height / 2;
        var dLeft = Math.abs(anchor.x - box.x);
        var dRight = Math.abs(anchor.x - (box.x + box.width));
        var dTop = Math.abs(anchor.y - box.y);
        var dBottom = Math.abs(anchor.y - (box.y + box.height));
        var min = Math.min(dLeft, dRight, dTop, dBottom);
        return min === dLeft ? 'Left' : min === dRight ? 'Right' : min === dTop ? 'Top' : 'Bottom';
    };
    /**
     * Returns the anchor point at the centre of the given side of the textbox.
     *
     * @private
     * @param {'Left' | 'Right' | 'Top' | 'Bottom'} side - The textbox side to attach the anchor to.
     * @param {object} b - The textbox bounds, where `x` and `y` are the box centre.
     * @param {number} b.x - The X coordinate of the box centre.
     * @param {number} b.y - The Y coordinate of the box centre.
     * @param {number} b.width - The width of the box.
     * @param {number} b.height - The height of the box.
     * @returns {PointModel} - The midpoint of the requested side of the box.
     */
    Drawing.prototype.anchorForSide = function (side, b) {
        switch (side) {
            case 'Left': return { x: b.x - b.width / 2, y: b.y };
            case 'Right': return { x: b.x + b.width / 2, y: b.y };
            case 'Top': return { x: b.x, y: b.y - b.height / 2 };
            default: return { x: b.x, y: b.y + b.height / 2 };
        }
    };
    Drawing.prototype.measureTextMetrics = function (actualObject, text, fontSize, fontFamily) {
        var canvas = this.pdfViewer.viewerBase.getAnnotationCanvas('_annotationCanvas_', actualObject.pageIndex);
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(canvas)) {
            canvas = document.createElement('canvas');
        }
        var ctx = canvas.getContext('2d');
        ctx.font = 'bold' + " " + fontSize + "px " + fontFamily;
        var metrics = ctx.measureText(text);
        var width = metrics.width;
        // Height from font metrics if available, fallback to line-height ~1.2 * fontSize
        var ascent = (metrics.actualBoundingBoxAscent !== null && metrics.actualBoundingBoxAscent !== undefined)
            ? metrics.actualBoundingBoxAscent
            : fontSize * 0.8;
        var descent = (metrics.actualBoundingBoxDescent !== null && metrics.actualBoundingBoxDescent !== undefined)
            ? metrics.actualBoundingBoxDescent
            : fontSize * 0.2;
        var height = ascent + descent;
        canvas = null;
        return { width: width, height: height, ascent: ascent, descent: descent };
    };
    Drawing.prototype.fontSizeCalculation = function (actualObject, element, boundsWidth, text) {
        var canvas = this.pdfViewer.viewerBase.getAnnotationCanvas('_annotationCanvas_', actualObject.pageIndex);
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(canvas)) {
            canvas = document.createElement('canvas');
        }
        var context = canvas.getContext('2d');
        var textwidth = 0;
        var newsize = 0;
        var fontStyle = '';
        if (element.style.italic && element.style.bold) {
            fontStyle = 'bold italic ';
        }
        else if (element.style.bold) {
            fontStyle = 'bold ';
        }
        else if (element.style.italic) {
            fontStyle = 'italic ';
        }
        while (boundsWidth > textwidth) {
            context.font = fontStyle + newsize + 'px ' + element.style.fontFamily;
            textwidth = context.measureText(text).width;
            newsize += 0.1;
        }
        newsize -= 0.1;
        canvas = null;
        return newsize;
    };
    Drawing.prototype.setLineDistance = function (actualObject, points, segment, leader) {
        var node1;
        if (leader) {
            node1 = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .initLeader */ .qN)(actualObject, points[1], points[0], leader);
        }
        else {
            node1 = (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .initLeader */ .qN)(actualObject, points[0], points[1], leader);
        }
        segment.data = node1.data;
        segment.offsetX = node1.offsetX;
        segment.offsetY = node1.offsetY;
        segment.rotateAngle = node1.rotateAngle;
        segment.width = node1.width;
        segment.height = node1.height;
        segment.pivot = node1.pivot;
        segment.canMeasurePath = true;
        segment.isDirt = true;
    };
    /**
     * @private
     * @param {number} sx - Specified the sx value.
     * @param {number} sy - Specified the sy value.
     * @param {PointModel} pivot - Specified the pivot value.
     * @returns {boolean} - Returns true or false.
     */
    Drawing.prototype.scaleSelectedItems = function (sx, sy, pivot) {
        var obj = this.pdfViewer.selectedItems;
        return this.scale(obj, sx, sy, pivot);
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel | SelectorModel} obj - Specified the annotaion object.
     * @param {number} sx - Specified the sx value.
     * @param {number} sy - Specified the sy value.
     * @param {PointModel} pivot - Specified the pivot value.
     * @returns {boolean} - Returns true or false.
     */
    Drawing.prototype.scale = function (obj, sx, sy, pivot) {
        var checkBoundaryConstraints = true;
        if (obj instanceof _selector__WEBPACK_IMPORTED_MODULE_3__/* .Selector */ .M) {
            if (obj.annotations && obj.annotations.length) {
                for (var _i = 0, _a = obj.annotations; _i < _a.length; _i++) {
                    var node = _a[_i];
                    checkBoundaryConstraints = this.scaleAnnotation(node, sx, sy, pivot, obj);
                }
            }
            else if (obj.formFields && obj.formFields.length) {
                for (var _b = 0, _c = obj.formFields; _b < _c.length; _b++) {
                    var node = _c[_b];
                    checkBoundaryConstraints = this.scaleAnnotation(node, sx, sy, pivot, obj);
                }
            }
        }
        else {
            checkBoundaryConstraints = this.scaleAnnotation(obj, sx, sy, pivot, undefined);
        }
        return checkBoundaryConstraints;
    };
    /**
     * @private
     * @param {number} sw - Specified the sw value.
     * @param {number} sh - Specified the sh value.
     * @param {PointModel} pivot - Specified the pivot value.
     * @param {IElement} obj - Specified the annotation object.
     * @param {DrawingElement} element - Specified the annotation element.
     * @param {IElement} refObject - Specified the annotation reference object.
     * @returns {void}
     */
    Drawing.prototype.scaleObject = function (sw, sh, pivot, obj, element, refObject) {
        sw = sw < 0 ? 1 : sw;
        sh = sh < 0 ? 1 : sh;
        if (sw !== 1 || sh !== 1) {
            var width = void 0;
            var height = void 0;
            if (!(0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(obj)) {
                var node = obj;
                var isResize = void 0;
                var bound = void 0;
                width = node.wrapper.actualSize.width * sw;
                height = node.wrapper.actualSize.height * sh;
                if (isResize) {
                    width = Math.max(width, (bound.right - node.wrapper.bounds.x));
                    height = Math.max(height, (bound.bottom - node.wrapper.bounds.y));
                }
                sw = width / node.wrapper.actualSize.width;
                sh = height / node.wrapper.actualSize.height;
            }
            var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
            if (!refObject) {
                refObject = obj;
            }
            var refWrapper = refObject.wrapper;
            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix, -refWrapper.rotateAngle, pivot.x, pivot.y);
            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .scaleMatrix */ .U3)(matrix, sw, sh, pivot.x, pivot.y);
            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix, refWrapper.rotateAngle, pivot.x, pivot.y);
            if (!(0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(obj)) {
                var node = obj;
                var newPosition = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, { x: node.wrapper.offsetX, y: node.wrapper.offsetY });
                if (width > 0) {
                    node.wrapper.width = width;
                    node.wrapper.offsetX = newPosition.x;
                }
                if (height > 0) {
                    node.wrapper.height = height;
                    node.wrapper.offsetY = newPosition.y;
                }
                this.nodePropertyChange(obj, {
                    bounds: { width: node.wrapper.width, height: node.wrapper.height, x: node.wrapper.offsetX, y: node.wrapper.offsetY }
                });
            }
        }
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotaion object.
     * @param {number} sw - Specified the sw value.
     * @param {number} sh - Specified the sh value.
     * @param {PointModel} pivot - Specified the pivot value.
     * @param {IElement} refObject - Specified the reference object.
     * @returns {boolean} - Returns true or false.
     */
    Drawing.prototype.scaleAnnotation = function (obj, sw, sh, pivot, refObject) {
        var node = this.pdfViewer.nameTable[obj.id];
        var element = node.wrapper;
        if (!refObject) {
            refObject = obj;
        }
        var refWrapper = refObject.wrapper;
        var x = refWrapper.offsetX - refWrapper.actualSize.width * refWrapper.pivot.x;
        var y = refWrapper.offsetY - refWrapper.actualSize.height * refWrapper.pivot.y;
        var refPoint = this.getShapePoint(x, y, refWrapper.actualSize.width, refWrapper.actualSize.height, refWrapper.rotateAngle, refWrapper.offsetX, refWrapper.offsetY, pivot);
        if (element.actualSize.width !== undefined && element.actualSize.height !== undefined) {
            this.scaleObject(sw, sh, refPoint, node, element, refObject);
        }
        var constraints = this.checkBoundaryConstraints(undefined, undefined, obj.pageIndex, obj.wrapper.bounds);
        if (!constraints) {
            this.scaleObject(1 / sw, 1 / sh, refPoint, node, element, refObject);
            //bug (EJ2-62649) : fixed an issue with difficulty on moving/ resizing free text annotation that added in edge of viewer
            if (obj.shapeAnnotationType === 'FreeText' && (obj.id.slice(0, 9) === 'free_text' || obj.id.slice(0, 8) === 'freetext')) {
                var newDiff = this.moveInsideViewer(obj);
                this.nodePropertyChange(obj, {
                    bounds: {
                        width: obj.wrapper.width, height: obj.wrapper.height, x: obj.wrapper.offsetX + newDiff.tx,
                        y: obj.wrapper.offsetY + newDiff.ty
                    }
                });
            }
        }
        return constraints;
    };
    //bug (EJ2-62649) : Implemnted method for calculating optimal bound for free text annotation that outside viewer container
    Drawing.prototype.moveInsideViewer = function (obj, tx, ty) {
        tx = tx || 0;
        ty = ty || 0;
        if (!obj || obj.shapeAnnotationType !== 'FreeText') {
            return {
                tx: tx,
                ty: ty
            };
        }
        var canvas = this.pdfViewer.viewerBase.getAnnotationCanvas('_annotationCanvas_', obj.pageIndex);
        if (!canvas) {
            return {
                tx: tx,
                ty: ty
            };
        }
        var zoom = this.pdfViewer.viewerBase.getZoomFactor();
        var pageW = canvas.clientWidth / zoom;
        var pageH = canvas.clientHeight / zoom;
        var b = obj.wrapper.bounds;
        if (obj.calloutLinesWrapper && obj.calloutLinesWrapper.bounds) {
            var cw = obj.calloutLinesWrapper.bounds;
            b = {
                left: Math.min(b.left, cw.left),
                right: Math.max(b.right, cw.right),
                top: Math.min(b.top, cw.top),
                bottom: Math.max(b.bottom, cw.bottom)
            };
        }
        var maxTxRight = (pageW - 3) - b.right;
        var maxTxLeft = 1 - b.left;
        var maxTyDown = (pageH - 3) - b.bottom;
        var maxTyUp = 1 - b.top;
        if (tx > maxTxRight) {
            tx = maxTxRight;
        }
        if (tx < maxTxLeft) {
            tx = maxTxLeft;
        }
        if (ty > maxTyDown) {
            ty = maxTyDown;
        }
        if (ty < maxTyUp) {
            ty = maxTyUp;
        }
        return {
            tx: tx,
            ty: ty
        };
    };
    /**
     * @private
     * @param {number} tx - Specified the tx value.
     * @param {number} ty - Specified the ty value.
     * @param {number} pageIndex - Specified the page index value.
     * @param {Rect} nodeBounds - Specified the node bounds value.
     * @param {boolean} isStamp - Specified the annotation is stamp or not.
     * @param {boolean} isSkip - Specified the annotaion is skip or not.
     * @param {IElement} obj - Specified the annotation object.
     * @returns {boolean} - Returns true or false.
     */
    Drawing.prototype.checkBoundaryConstraints = function (tx, ty, pageIndex, nodeBounds, isStamp, isSkip, obj) {
        var selectorBounds = !nodeBounds ? this.pdfViewer.selectedItems.wrapper.bounds : undefined;
        var bounds = nodeBounds;
        var canvas = this.pdfViewer.viewerBase.getAnnotationCanvas('_annotationCanvas_', pageIndex);
        var heightDifference = 1;
        if (canvas) {
            var width = canvas.clientWidth / this.pdfViewer.viewerBase.getZoomFactor();
            var height = canvas.clientHeight / this.pdfViewer.viewerBase.getZoomFactor();
            var lineAnnotation = obj;
            if (lineAnnotation && (lineAnnotation.shapeAnnotationType === 'Line' || lineAnnotation.shapeAnnotationType === 'Distance' ||
                lineAnnotation.shapeAnnotationType === 'Polygon' || lineAnnotation.measureType === 'Perimeter' ||
                lineAnnotation.shapeAnnotationType === 'LineWidthArrowHead')) {
                if (lineAnnotation.vertexPoints) {
                    for (var i = 0; i < lineAnnotation.vertexPoints.length; i++) {
                        var point = lineAnnotation.vertexPoints[i];
                        var x = point.x + (tx || 0);
                        var y = point.y + (ty || 0);
                        if (x > width - 3 || x < 1 || y > height - 3 || y < 1) {
                            return false;
                        }
                    }
                }
                return true;
            }
            var right = (nodeBounds ? bounds.right : selectorBounds.right) + (tx || 0);
            var left = (nodeBounds ? bounds.left : selectorBounds.left) + (tx || 0);
            var top_1 = (nodeBounds ? bounds.top : selectorBounds.top) + (ty || 0);
            var bottom = (nodeBounds ? bounds.bottom : selectorBounds.bottom) + (ty || 0);
            if (isStamp) {
                heightDifference = 50;
                if (this.pdfViewer.viewerBase.eventArgs && this.pdfViewer.viewerBase.eventArgs.source) {
                    if (this.RestrictStamp(this.pdfViewer.viewerBase.eventArgs.source)) {
                        return false;
                    }
                }
            }
            if (right <= width - 3 && left >= 1 && bottom <= height - 3 && top_1 >= heightDifference) {
                this.isLineInHorizontalBounds = true;
                this.isLineInVerticalBounds = true;
                return true;
            }
            if (isSkip) {
                heightDifference = 10;
                if (right <= width - 10 && left >= 10 && bottom <= height - 10 && top_1 >= heightDifference) {
                    this.isLineInHorizontalBounds = true;
                    this.isLineInVerticalBounds = true;
                    return true;
                }
            }
            if (isSkip) {
                if (!(right <= width - 10 && left >= 10)) {
                    this.isLineInHorizontalBounds = false;
                }
                if (!(bottom <= height - 10 && top_1 >= heightDifference)) {
                    this.isLineInVerticalBounds = false;
                }
            }
            else {
                if (!(right <= width - 3 && left >= 1)) {
                    this.isLineInHorizontalBounds = false;
                }
                if (!(bottom <= height - 3 && top_1 >= heightDifference)) {
                    this.isLineInVerticalBounds = false;
                }
            }
        }
        return false;
    };
    Drawing.prototype.RestrictStamp = function (source) {
        if (source && source.pageIndex !== undefined && this.pdfViewer.viewerBase.activeElements &&
            source.pageIndex !== this.pdfViewer.viewerBase.activeElements.activePageID) {
            return true;
        }
        return false;
    };
    /**
     * @private
     * @param {DrawingElement} shapeElement - Specified the shape element.
     * @returns {Rect} - Returns the rectangle object.
     */
    Drawing.prototype.getShapeBounds = function (shapeElement) {
        var shapeBounds = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Rect */ .rw();
        var shapeCorners = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .cornersPointsBeforeRotation */ .Vz)(shapeElement);
        var shapeMiddleLeft = shapeCorners.middleLeft;
        var shapeTopCenter = shapeCorners.topCenter;
        var shapeBottomCenter = shapeCorners.bottomCenter;
        var shapeMiddleRight = shapeCorners.middleRight;
        var shapeTopLeft = shapeCorners.topLeft;
        var shapeTopRight = shapeCorners.topRight;
        var shapeBottomLeft = shapeCorners.bottomLeft;
        var shapeBottomRight = shapeCorners.bottomRight;
        shapeElement.corners = {
            topLeft: shapeTopLeft, topCenter: shapeTopCenter, topRight: shapeTopRight, middleLeft: shapeMiddleLeft,
            middleRight: shapeMiddleRight, bottomLeft: shapeBottomLeft, bottomCenter: shapeBottomCenter, bottomRight: shapeBottomRight
        };
        if (shapeElement.rotateAngle !== 0 || shapeElement.parentTransform !== 0) {
            var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix, shapeElement.rotateAngle + shapeElement.parentTransform, shapeElement.offsetX, shapeElement.offsetY);
            shapeElement.corners.topLeft = shapeTopLeft = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, shapeTopLeft);
            shapeElement.corners.topCenter = shapeTopCenter = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, shapeTopCenter);
            shapeElement.corners.topRight = shapeTopRight = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, shapeTopRight);
            shapeElement.corners.middleLeft = shapeMiddleLeft = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, shapeMiddleLeft);
            shapeElement.corners.middleRight = shapeMiddleRight = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, shapeMiddleRight);
            shapeElement.corners.bottomLeft = shapeBottomLeft = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, shapeBottomLeft);
            shapeElement.corners.bottomCenter = shapeBottomCenter = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, shapeBottomCenter);
            shapeElement.corners.bottomRight = shapeBottomRight = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, shapeBottomRight);
            //Set corners based on rotate angle
        }
        shapeBounds = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Rect */ .rw.toBounds([shapeTopLeft, shapeTopRight, shapeBottomLeft, shapeBottomRight]);
        shapeElement.corners.left = shapeBounds.left;
        shapeElement.corners.right = shapeBounds.right;
        shapeElement.corners.top = shapeBounds.top;
        shapeElement.corners.bottom = shapeBounds.bottom;
        shapeElement.corners.center = shapeBounds.center;
        shapeElement.corners.width = shapeBounds.width;
        shapeElement.corners.height = shapeBounds.height;
        return shapeBounds;
    };
    /**
     * @private
     * @param {number} x - Specified the x value.
     * @param {number} y - Specified the y value.
     * @param {number} w - Specified the w value.
     * @param {number} h - Specified the h value.
     * @param {number} angle - Specified the angle value.
     * @param {number} offsetX - Specified the offset x value.
     * @param {number} offsetY - Specified the offset y value.
     * @param {PointModel} cornerPoint - Specified the corner point value.
     * @returns {PointModel} - Returns the point model.
     */
    Drawing.prototype.getShapePoint = function (x, y, w, h, angle, offsetX, offsetY, cornerPoint) {
        var pivotPoint = { x: 0, y: 0 };
        var transformMatrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
        (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(transformMatrix, angle, offsetX, offsetY);
        switch (cornerPoint.x) {
            case 1:
                switch (cornerPoint.y) {
                    case 1:
                        pivotPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(transformMatrix, ({ x: x + w, y: y + h }));
                        break;
                    case 0:
                        pivotPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(transformMatrix, ({ x: x + w, y: y }));
                        break;
                    case 0.5:
                        pivotPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(transformMatrix, ({ x: x + w, y: y + h / 2 }));
                        break;
                }
                break;
            case 0:
                switch (cornerPoint.y) {
                    case 0.5:
                        pivotPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(transformMatrix, ({ x: x, y: y + h / 2 }));
                        break;
                    case 1:
                        pivotPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(transformMatrix, ({ x: x, y: y + h }));
                        break;
                    case 0:
                        pivotPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(transformMatrix, ({ x: x, y: y }));
                        break;
                }
                break;
            case 0.5:
                switch (cornerPoint.y) {
                    case 0:
                        pivotPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(transformMatrix, ({ x: x + w / 2, y: y }));
                        break;
                    case 0.5:
                        pivotPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(transformMatrix, ({ x: x + w / 2, y: y + h / 2 }));
                        break;
                    case 1:
                        pivotPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(transformMatrix, ({ x: x + w / 2, y: y + h }));
                        break;
                }
                break;
        }
        return { x: pivotPoint.x, y: pivotPoint.y };
    };
    /**
     * @private
     * @param {string} endPoint - Specified the end point value.
     * @param {IElement} obj - Specified the annotaion object.
     * @param {PointModel} point - Specified the annotation points.
     * @param {PointModel} segment - Specified the annotaion segment.
     * @param {IElement} target - Specified the target element.
     * @param {string} targetPortId - Specified the target port id.
     * @param {any} currentSelector - Specified the current selector value.
     * @returns {boolean} - Returns true or false.
     */
    Drawing.prototype.dragConnectorEnds = function (endPoint, obj, point, segment, target, targetPortId, currentSelector) {
        var selectorModel;
        var connector;
        var tx;
        var ty;
        if (obj instanceof _selector__WEBPACK_IMPORTED_MODULE_3__/* .Selector */ .M) {
            selectorModel = obj;
            connector = selectorModel.annotations[0];
        }
        else {
            connector = obj;
        }
        point = { x: point.x / this.pdfViewer.viewerBase.getZoomFactor(), y: point.y / this.pdfViewer.viewerBase.getZoomFactor() };
        if (this.checkBoundaryConstraints(undefined, undefined, connector.pageIndex, connector.wrapper.bounds, null, null, obj)) {
            if (connector.shapeAnnotationType === 'Distance') {
                var leader = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLeader */ .oT)(connector, endPoint);
                if (endPoint === 'Leader0') {
                    if (this.pdfViewer.viewerBase.tool instanceof _index__WEBPACK_IMPORTED_MODULE_0__/* .LineTool */ .Tzz) {
                        connector.vertexPoints[0].x = point.x;
                        connector.vertexPoints[0].y = point.y;
                    }
                    else {
                        tx = point.x - leader.point.x;
                        ty = point.y - leader.point.y;
                        connector.vertexPoints[0].x += tx;
                        connector.vertexPoints[0].y += ty;
                    }
                }
                else if (endPoint === 'Leader1') {
                    var length_2 = connector.vertexPoints.length - 1;
                    if (this.pdfViewer.viewerBase.tool instanceof _index__WEBPACK_IMPORTED_MODULE_0__/* .LineTool */ .Tzz) {
                        connector.vertexPoints[parseInt(length_2.toString(), 10)].x = point.x;
                        connector.vertexPoints[parseInt(length_2.toString(), 10)].y = point.y;
                    }
                    else {
                        tx = point.x - leader.point.x;
                        ty = point.y - leader.point.y;
                        connector.vertexPoints[parseInt(length_2.toString(), 10)].x += tx;
                        connector.vertexPoints[parseInt(length_2.toString(), 10)].y += ty;
                    }
                }
                else {
                    var angle = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Point */ .bR.findAngle(connector.sourcePoint, connector.targetPoint);
                    var center = obj.wrapper.children[0].bounds.center;
                    var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
                    (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix, -angle, center.x, center.y);
                    var rotatedPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, { x: point.x, y: point.y });
                    if (endPoint.split('_')[0] === 'ConnectorSegmentPoint') {
                        var matrix_1 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
                        (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix_1, -angle, center.x, center.y);
                        var rotatedPoint1 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix_1, connector.vertexPoints[0]);
                        var rotatedPoint2 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix_1, connector.vertexPoints[connector.vertexPoints.length - 1]);
                        ty = rotatedPoint.y - rotatedPoint1.y;
                        if (connector.leaderHeight === 0 && connector.leaderHeight != null) {
                            connector.leaderHeight = this.pdfViewer.distanceSettings.leaderLength;
                        }
                        else {
                            connector.leaderHeight += ty;
                            rotatedPoint1.y += ty;
                            rotatedPoint2.y += ty;
                            var matrix_2 = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
                            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix_2, angle, center.x, center.y);
                            connector.vertexPoints[0] = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix_2, rotatedPoint1);
                            connector.vertexPoints[connector.vertexPoints.length - 1] = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix_2, rotatedPoint2);
                        }
                    }
                }
            }
            else if (endPoint.split('_')[0] === 'ConnectorSegmentPoint') {
                var i = Number(endPoint.split('_')[1]);
                tx = point.x - connector.vertexPoints[parseInt(i.toString(), 10)].x;
                ty = point.y - connector.vertexPoints[parseInt(i.toString(), 10)].y;
                connector.vertexPoints[parseInt(i.toString(), 10)].x += tx;
                connector.vertexPoints[parseInt(i.toString(), 10)].y += ty;
                if (connector.vertexPoints.length > 2 && obj.measureType !== 'Perimeter' &&
                    (!connector.calloutLines || connector.calloutLines.length === 0)) {
                    if (parseFloat(endPoint.split('_')[1]) === 0) {
                        connector.vertexPoints[connector.vertexPoints.length - 1].x += tx;
                        connector.vertexPoints[connector.vertexPoints.length - 1].y += ty;
                    }
                    else if (parseFloat(endPoint.split('_')[1]) === connector.vertexPoints.length - 1) {
                        connector.vertexPoints[0].x += tx;
                        connector.vertexPoints[0].y += ty;
                    }
                }
            }
            this.pdfViewer.viewerBase.isCalloutResizeAnnotation = false;
            this.nodePropertyChange(connector, { vertexPoints: connector.vertexPoints });
            this.renderSelector(connector.pageIndex, currentSelector);
        }
        this.pdfViewer.renderDrawing();
        return true;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotation object.
     * @param {number} tx - Specified the tx value.
     * @param {number} ty - Specified the y value.
     * @param {number} i - Specified the index value.
     * @returns {boolean} - Returns true or false.
     */
    Drawing.prototype.dragSourceEnd = function (obj, tx, ty, i) {
        var connector = this.pdfViewer.nameTable[obj.id];
        connector.vertexPoints[parseInt(i.toString(), 10)].x += tx;
        connector.vertexPoints[parseInt(i.toString(), 10)].y += ty;
        this.pdfViewer.renderDrawing();
        return true;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} connector - Specified the connector object.
     * @param {PointModel[]} points - Specified the points value.
     * @returns {void}
     */
    Drawing.prototype.updateConnector = function (connector, points) {
        var targetPoint;
        connector.vertexPoints = points;
        var wrapper = (connector.shapeAnnotationType === 'FreeText' && connector.calloutLinesWrapper) ? connector.calloutLinesWrapper : connector.wrapper;
        var element = wrapper.children[0];
        (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .updateSegmentElement */ .rY)(connector, points, element, wrapper);
        var anglePoint = connector.vertexPoints;
        //  points = this.clipDecorators(connector, points);
        element.canMeasurePath = true;
        for (var i = 0; i < wrapper.children.length; i++) {
            element = wrapper.children[parseInt(i.toString(), 10)];
            if (connector.shapeAnnotationType !== 'Polygon') {
                if (element.id.indexOf('srcDec') > -1) {
                    (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .updateDecoratorElement */ .Lk)(connector, element, points[0], anglePoint[1], true);
                }
                targetPoint = connector.targetPoint;
                if (element.id.indexOf('tarDec') > -1) {
                    (0,_connector_util__WEBPACK_IMPORTED_MODULE_5__/* .updateDecoratorElement */ .Lk)(connector, element, points[points.length - 1], anglePoint[anglePoint.length - 2], false);
                }
            }
        }
    };
    /**
     * @private
     * @returns {object} - Returns the object.
     */
    Drawing.prototype.copy = function () {
        var annotationSettings;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(this.pdfViewer.annotationModule)) {
            annotationSettings = this.pdfViewer.annotationModule.findAnnotationSettings(this.pdfViewer.selectedItems.annotations[0]);
        }
        if (((this.pdfViewer.formDesignerModule && !this.pdfViewer.formDesigner.isPropertyDialogOpen) ||
            this.pdfViewer.annotationModule) && (this.pdfViewer.designerMode || this.pdfViewer.enableAnnotation) &&
            (this.pdfViewer.selectedItems.formFields.length !== 0 || (this.pdfViewer.selectedItems.annotations.length !== 0 &&
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(annotationSettings) && !annotationSettings.isLock))) {
            this.pdfViewer.clipboardData.pasteIndex = 1;
            this.pdfViewer.clipboardData.clipObject = this.copyObjects();
            this.copiedElementID = this.pdfViewer.clipboardData.clipObject[0].id;
        }
        var isSearchboxDialogOpen;
        var viewerElement = document.getElementById(this.pdfViewer.element.id);
        var searchBoxId = viewerElement.querySelector('#' + this.pdfViewer.element.id + '_search_box');
        if (searchBoxId) {
            isSearchboxDialogOpen = searchBoxId.style.display !== 'none';
        }
        if (this.pdfViewer.formDesigner && this.pdfViewer.formDesigner.isPropertyDialogOpen || isSearchboxDialogOpen) {
            this.pdfViewer.clipboardData.clipObject = {};
        }
        return this.pdfViewer.clipboardData.clipObject;
    };
    /**
     * @private
     * @returns {object[]} - Returns the object array.
     */
    Drawing.prototype.copyObjects = function () {
        var selectedItems = [];
        var obj = [];
        this.pdfViewer.clipboardData.childTable = {};
        if (this.pdfViewer.selectedItems.annotations.length > 0) {
            selectedItems = this.pdfViewer.selectedItems.annotations;
            for (var j = 0; j < selectedItems.length; j++) {
                var element = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)((selectedItems[parseInt(j.toString(), 10)]));
                obj.push(element);
            }
        }
        if (this.pdfViewer.selectedItems.formFields.length > 0) {
            selectedItems = this.pdfViewer.selectedItems.formFields;
            for (var j = 0; j < selectedItems.length; j++) {
                var element = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)((selectedItems[parseInt(j.toString(), 10)]));
                obj.push(element);
            }
        }
        if (this.pdfViewer.clipboardData.pasteIndex === 0) {
            for (var _i = 0, selectedItems_1 = selectedItems; _i < selectedItems_1.length; _i++) {
                var item = selectedItems_1[_i];
                if (this.pdfViewer.nameTable[item.id]) {
                    if (!item.formFieldAnnotationType) {
                        if (item.annotName) {
                            this.pdfViewer.annotationModule.deleteAnnotationById(item.annotName);
                        }
                        else {
                            this.pdfViewer.annotationModule.deleteAnnotation();
                        }
                    }
                    else {
                        this.pdfViewer.clearSelection(item.pageIndex);
                        this.pdfViewer.formDesignerModule.deleteFormField(item.id);
                    }
                }
            }
            //this.endGroupAction();
        }
        this.sortByZIndex(obj, 'zIndex');
        return obj;
    };
    Drawing.prototype.getNewObject = function (obj) {
        var newObj;
        var newobjs = [];
        this.pdfViewer.clipboardData.pasteIndex = 1;
        for (var i = 0; i < obj.length; i++) {
            newObj = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(obj[parseInt(i.toString(), 10)]);
            newobjs.push(newObj);
        }
        return newobjs;
    };
    Drawing.prototype.isWithinBounds = function (pageCurrentRect, events) {
        var clientX = events.clientX, clientY = events.clientY;
        var left = pageCurrentRect.left, right = pageCurrentRect.right, top = pageCurrentRect.top, bottom = pageCurrentRect.bottom;
        return left < clientX && clientX < right && top < clientY && clientY < bottom;
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel[]} obj - Specified the annotation object.
     * @param {number} index - Specified the annotation index.
     * @returns {void}
     */
    Drawing.prototype.paste = function (obj, index) {
        var zoomfactor = this.pdfViewer.viewerBase.getZoomFactor();
        var allowServerDataBind = this.pdfViewer.allowServerDataBinding;
        this.pdfViewer.enableServerDataBinding(false);
        var fieldId;
        this.isPasted = true;
        if (obj || this.pdfViewer.clipboardData.clipObject) {
            var clippedData = this.pdfViewer.clipboardData.clipObject;
            var copiedItems = obj ? this.getNewObject(obj) :
                this.getNewObject(clippedData);
            if (copiedItems) {
                var objectTable = {};
                if (this.pdfViewer.clipboardData.pasteIndex !== 0) {
                    this.pdfViewer.clearSelection(index);
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(copiedItems[0])) {
                    if (this.pdfViewer.currentPageNumber === copiedItems[0].pageIndex + 1) {
                        for (var _i = 0, copiedItems_1 = copiedItems; _i < copiedItems_1.length; _i++) {
                            var copy = copiedItems_1[_i];
                            fieldId = copy.id;
                            copy.id += (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .randomId */ .zE)();
                            var fieldName = this.splitFormFieldName(copy);
                            var maxNumber = 0; // this.pdfViewer.formFieldCollection.length;
                            if (this.pdfViewer.formDesigner) {
                                this.pdfViewer.formDesigner.setFormFieldIndex();
                                maxNumber = this.pdfViewer.formDesigner.formFieldIndex;
                                copy.name = fieldName + maxNumber;
                            }
                            objectTable[copy.id] = copy;
                        }
                        var _loop_2 = function (j) {
                            var copy = copiedItems[parseInt(j.toString(), 10)];
                            var pageDiv = this_2.pdfViewer.viewerBase.getElement('_pageDiv_' + copy.pageIndex);
                            var events = window.event;
                            var pageCurrentRect = pageDiv.getBoundingClientRect();
                            if (events && !events.clientX && !events.clientY) {
                                events = { clientX: this_2.pdfViewer.viewerBase.mouseLeft, clientY: this_2.pdfViewer.viewerBase.mouseTop };
                            }
                            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isBlazor)()) {
                                events = this_2.pdfViewer.viewerBase.mouseDownEvent;
                            }
                            if ((0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(copy)) {
                                this_2.calculateCopyPosition(copy, pageDiv, events);
                            }
                            else if (copy.shapeAnnotationType === 'FreeText' && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(copy.calloutLines) &&
                                copy.calloutLines.length >= 2) {
                                var origBoundsX = copy.bounds.x;
                                var origBoundsY = copy.bounds.y;
                                var targetX = (events.clientX - pageCurrentRect.left) / zoomfactor;
                                var targetY = (events.clientY - pageCurrentRect.top) / zoomfactor;
                                if (pageDiv) {
                                    if ((pageCurrentRect.right - events.clientX) < copy.bounds.width * zoomfactor) {
                                        targetX = (pageDiv.clientWidth - copy.bounds.width * zoomfactor) / zoomfactor;
                                    }
                                    if ((pageCurrentRect.bottom - events.clientY) <= copy.bounds.height * zoomfactor) {
                                        targetY = (pageDiv.clientHeight - copy.bounds.height * zoomfactor) / zoomfactor;
                                    }
                                }
                                var dx_1 = targetX - origBoundsX;
                                var dy_1 = targetY - origBoundsY;
                                copy.bounds.x = targetX;
                                copy.bounds.y = targetY;
                                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(copy.vertexPoints)) {
                                    copy.vertexPoints = copy.vertexPoints.map(function (p) {
                                        return { x: p.x + dx_1, y: p.y + dy_1 };
                                    });
                                }
                                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(copy.calloutLines)) {
                                    copy.calloutLines = copy.calloutLines.map(function (p) {
                                        return { x: p.x + dx_1, y: p.y + dy_1 };
                                    });
                                }
                            }
                            else {
                                if (pageDiv) {
                                    if ((pageCurrentRect.right - events.clientX) < copy.bounds.width * zoomfactor) {
                                        copy.bounds.x = (pageDiv.clientWidth - copy.bounds.width * zoomfactor) / zoomfactor;
                                    }
                                    else {
                                        copy.bounds.x = (events.clientX - pageCurrentRect.left) / zoomfactor;
                                    }
                                    if ((pageCurrentRect.bottom - events.clientY) > copy.bounds.height * zoomfactor) {
                                        copy.bounds.y = (events.clientY - pageCurrentRect.top) / zoomfactor;
                                    }
                                    else {
                                        copy.bounds.y = (pageDiv.clientHeight - copy.bounds.height * zoomfactor) / zoomfactor;
                                    }
                                }
                            }
                            if (this_2.isWithinBounds(pageCurrentRect, events)) {
                                var newNode_1 = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(copy);
                                if (this_2.pdfViewer.viewerBase.contextMenuModule.previousAction !== 'Cut') {
                                    newNode_1.id += (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .randomId */ .zE)();
                                    if (this_2.pdfViewer.annotationModule && newNode_1.shapeAnnotationType !== 'HandWrittenSignature' &&
                                        newNode_1.shapeAnnotationType !== 'SignatureText' && newNode_1.shapeAnnotationType !== 'SignatureImage') {
                                        newNode_1.annotName = newNode_1.id;
                                        this_2.pdfViewer.annotationModule.stickyNotesAnnotationModule.
                                            updateAnnotationCollection(newNode_1, copiedItems[0], false);
                                    }
                                    if (newNode_1.shapeAnnotationType === 'SignatureText' || newNode_1.shapeAnnotationType === 'HandWrittenSignature' || newNode_1.shapeAnnotationType === 'SignatureImage') {
                                        newNode_1.signatureName = newNode_1.id;
                                        newNode_1.status = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_8__/* .AnnotationStatus */ .e$.NewlyAdded;
                                        this_2.pdfViewer.viewerBase.signatureModule.storeSignatureData(newNode_1.pageIndex, newNode_1);
                                    }
                                    if (!newNode_1.formFieldAnnotationType && newNode_1.shapeAnnotationType !== 'SignatureText' && newNode_1.shapeAnnotationType !== 'HandWrittenSignature' && newNode_1.shapeAnnotationType !== 'SignatureImage') {
                                        this_2.pdfViewer.annotation.addAction(this_2.pdfViewer.viewerBase.getActivePage(false), null, newNode_1, 'Addition', '', newNode_1, newNode_1);
                                        if (newNode_1.measureType === 'Distance' || newNode_1.measureType === 'Perimeter' || newNode_1.measureType === 'Area' ||
                                            newNode_1.measureType === 'Radius' || newNode_1.measureType === 'Volume') {
                                            var matchedRatioObject = this_2.pdfViewer.annotationModule.measureAnnotationModule.
                                                scaleRatioCollection.find(function (item) { return newNode_1.id.startsWith(item.id); });
                                            if (matchedRatioObject) {
                                                var clonedItem = JSON.parse(JSON.stringify(matchedRatioObject));
                                                clonedItem.annotName = newNode_1.id;
                                                this_2.pdfViewer.annotationModule.measureAnnotationModule.
                                                    scaleRatioCollection.push(clonedItem);
                                            }
                                        }
                                    }
                                }
                                else {
                                    if (this_2.pdfViewer.annotationModule) {
                                        this_2.pdfViewer.annotationModule.stickyNotesAnnotationModule.
                                            updateAnnotationCollection(newNode_1, copiedItems[0], true);
                                    }
                                    if (newNode_1.shapeAnnotationType === 'SignatureText' || newNode_1.shapeAnnotationType === 'HandWrittenSignature' || newNode_1.shapeAnnotationType === 'SignatureImage') {
                                        newNode_1.status = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_8__/* .AnnotationStatus */ .e$.NewlyAdded;
                                        this_2.pdfViewer.viewerBase.signatureModule.storeSignatureData(newNode_1.pageIndex, newNode_1);
                                    }
                                    if (!newNode_1.formFieldAnnotationType && newNode_1.shapeAnnotationType !== 'SignatureText' && newNode_1.shapeAnnotationType !== 'HandWrittenSignature' && newNode_1.shapeAnnotationType !== 'SignatureImage') {
                                        this_2.pdfViewer.annotation.addAction(this_2.pdfViewer.viewerBase.getActivePage(false), null, newNode_1, 'Addition', '', newNode_1, newNode_1);
                                    }
                                }
                                var addedAnnot = this_2.add(newNode_1);
                                if (addedAnnot && addedAnnot.shapeAnnotationType === 'Ink') {
                                    var inkAnnot = addedAnnot;
                                    var transformPath = function (pathData, dx, dy) {
                                        return pathData.replace(/(\d+\.?\d*),(\d+\.?\d*)/g, function (_, x, y) {
                                            return (parseFloat(x) + dx) + ',' + (parseFloat(y) + dy);
                                        });
                                    };
                                    var original = this_2.pdfViewer.clipboardData.clipObject[0];
                                    var dx = inkAnnot.bounds.x - original.bounds.x;
                                    var dy = inkAnnot.bounds.y - original.bounds.y;
                                    if (dx !== 0 || dy !== 0) {
                                        inkAnnot.data = transformPath(original.data, dx, dy);
                                        var nameTableObj = this_2.pdfViewer.nameTable[inkAnnot.id];
                                        if (nameTableObj) {
                                            nameTableObj.data = inkAnnot.data;
                                        }
                                        var storeObject = this_2.pdfViewer.annotationsCollection.get(this_2.pdfViewer.viewerBase.documentId + '_annotations_ink');
                                        if (storeObject) {
                                            var pageCollection = this_2.pdfViewer.annotationModule.getPageCollection(storeObject, inkAnnot.pageIndex);
                                            if (pageCollection != null &&
                                                storeObject[pageCollection] &&
                                                storeObject[pageCollection].annotations) {
                                                var pageAnnotations = storeObject[pageCollection].annotations;
                                                for (var i = 0; i < pageAnnotations.length; i++) {
                                                    if (pageAnnotations[i].id === inkAnnot.id ||
                                                        pageAnnotations[i].annotName === inkAnnot.annotName) {
                                                        pageAnnotations[i].data = inkAnnot.data;
                                                        pageAnnotations[i].vertexPoints = inkAnnot.vertexPoints;
                                                        break;
                                                    }
                                                }
                                            }
                                        }
                                        this_2.pdfViewer.annotationModule.inkAnnotationModule.modifySignatureInkCollection('modify', inkAnnot.pageIndex, inkAnnot);
                                    }
                                }
                                if (this_2.pdfViewer.formDesigner && addedAnnot.formFieldAnnotationType && this_2.pdfViewer.annotation) {
                                    this_2.pdfViewer.annotation.addAction(this_2.pdfViewer.viewerBase.getActivePage(true), null, addedAnnot, 'Addition', '', addedAnnot, addedAnnot);
                                }
                                if ((newNode_1.shapeAnnotationType === 'FreeText' || newNode_1.enableShapeLabel) && addedAnnot) {
                                    if (newNode_1.textAlign !== null) {
                                        if (newNode_1.textAlign === 'Justify') {
                                            addedAnnot.wrapper.children[1].horizontalAlignment = 'Left';
                                            addedAnnot.wrapper.children[1].setOffsetWithRespectToBounds(0, 0, null);
                                        }
                                        else if (newNode_1.textAlign === 'Right') {
                                            addedAnnot.wrapper.children[1].horizontalAlignment = 'Right';
                                            addedAnnot.wrapper.children[1].setOffsetWithRespectToBounds(1, 0, null);
                                        }
                                        else if (newNode_1.textAlign === 'Left') {
                                            addedAnnot.wrapper.children[1].horizontalAlignment = 'Left';
                                            addedAnnot.wrapper.children[1].setOffsetWithRespectToBounds(0, 0, null);
                                        }
                                        else if (newNode_1.textAlign === 'Center') {
                                            addedAnnot.wrapper.children[1].horizontalAlignment = 'Center';
                                            addedAnnot.wrapper.children[1].setOffsetWithRespectToBounds(0.51, 0, null);
                                        }
                                    }
                                    else {
                                        addedAnnot.wrapper.children[1].horizontalAlignment = 'Auto';
                                    }
                                    this_2.nodePropertyChange(addedAnnot, {});
                                }
                                else if (addedAnnot && newNode_1.shapeAnnotationType === 'Stamp') {
                                    // Force a deterministic text layout recompute for stamps so paste matches
                                    // the same calculation used after resize/move in nodePropertyChange.
                                    this_2.nodePropertyChange(addedAnnot, {
                                        bounds: {
                                            width: newNode_1.wrapper.actualSize.width,
                                            height: newNode_1.wrapper.actualSize.height
                                        }
                                    });
                                }
                                if (addedAnnot.formFieldAnnotationType && addedAnnot.pageIndex === index) {
                                    this_2.pdfViewer.formFieldCollection.push(addedAnnot);
                                    // eslint-disable-next-line max-len
                                    // Public collection type: internal 'Button' → 'ButtonField' (I4); copy AA actions on paste (I8).
                                    var pasteAnnotType = addedAnnot.formFieldAnnotationType;
                                    var pastePublicType = (pasteAnnotType === 'Button' ?
                                        'ButtonField' : pasteAnnotType);
                                    var formField = {
                                        id: addedAnnot.id, name: addedAnnot.name,
                                        value: addedAnnot.value,
                                        type: pastePublicType,
                                        isReadOnly: addedAnnot.isReadonly, fontFamily: addedAnnot.fontFamily,
                                        fontSize: addedAnnot.fontSize, fontStyle: addedAnnot.fontStyle,
                                        color: addedAnnot.color,
                                        backgroundColor: addedAnnot.backgroundColor,
                                        alignment: addedAnnot.alignment,
                                        visibility: addedAnnot.visibility,
                                        maxLength: addedAnnot.maxLength,
                                        isRequired: addedAnnot.isRequired,
                                        isPrint: addedAnnot.isPrint, isSelected: addedAnnot.isSelected,
                                        isChecked: addedAnnot.isChecked,
                                        tooltip: addedAnnot.tooltip,
                                        bounds: addedAnnot.bounds,
                                        thickness: addedAnnot.thickness,
                                        borderColor: addedAnnot.borderColor,
                                        signatureIndicatorSettings: addedAnnot.signatureIndicatorSettings,
                                        insertSpaces: addedAnnot.insertSpaces,
                                        isMultiline: addedAnnot.isMultiline,
                                        isTransparent: addedAnnot.isTransparent,
                                        options: addedAnnot.options, pageIndex: addedAnnot.pageIndex,
                                        pageNumber: addedAnnot.pageNumber,
                                        rotateAngle: addedAnnot.rotateAngle,
                                        signatureType: addedAnnot.signatureType,
                                        zIndex: addedAnnot.zIndex,
                                        selectedIndex: addedAnnot.selectedIndex,
                                        symbology: addedAnnot.symbology,
                                        xDimension: addedAnnot.xDimension,
                                        errorCorrectionLevel: addedAnnot
                                            .errorCorrectionLevel,
                                        valueFormat: addedAnnot.valueFormat,
                                        fields: addedAnnot.fields ?
                                            addedAnnot.fields : [],
                                        includeFieldNames: addedAnnot.includeFieldNames,
                                        compressData: addedAnnot.compressData,
                                        customValue: addedAnnot.customValue,
                                        caption: addedAnnot.caption
                                    };
                                    if (addedAnnot.options &&
                                        addedAnnot.options.length > 0) {
                                        formField.options = addedAnnot.options;
                                    }
                                    if (pasteAnnotType === 'Button' &&
                                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(addedAnnot.actions)) {
                                        formField.actions = addedAnnot.actions;
                                        var nameKey = addedAnnot.id ? addedAnnot.id.split('_')[0] : addedAnnot.id;
                                        if (nameKey && this_2.pdfViewer.nameTable["" + nameKey]) {
                                            this_2.pdfViewer.nameTable["" + nameKey].actions =
                                                addedAnnot.actions;
                                        }
                                        if (this_2.pdfViewer.nameTable[addedAnnot.id]) {
                                            this_2.pdfViewer.nameTable[addedAnnot.id].actions =
                                                addedAnnot.actions;
                                        }
                                    }
                                    this_2.pdfViewer.formFieldCollections.push(formField);
                                    this_2.pdfViewer.formDesigner.drawHTMLContent(addedAnnot.formFieldAnnotationType, addedAnnot.wrapper.children[0], addedAnnot, addedAnnot.pageIndex, this_2.pdfViewer, fieldId);
                                }
                                var selectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(newNode_1 && newNode_1.annotationSelectorSettings);
                                this_2.pdfViewer.viewerBase.updateSelector(selectorSettings, newNode_1.shapeAnnotationType);
                                this_2.pdfViewer.select([newNode_1.id], selectorSettings);
                                if (newNode_1.shapeAnnotationType === 'Redaction') {
                                    this_2.pdfViewer.toolbarModule.redactionToolbarModule.showHideRedactIcon(true);
                                }
                                if (!addedAnnot.formFieldAnnotationType) {
                                    this_2.pdfViewer.annotationModule.triggerAnnotationAddEvent(newNode_1);
                                }
                            }
                        };
                        var this_2 = this;
                        for (var j = 0; j < copiedItems.length; j++) {
                            _loop_2(j);
                        }
                    }
                }
            }
            this.pdfViewer.renderDrawing(undefined, index);
            this.pdfViewer.viewerBase.showAnnotationPropertiesToolbar(true);
            this.pdfViewer.clipboardData.pasteIndex++;
        }
        this.pdfViewer.enableServerDataBinding(allowServerDataBind, true);
        this.isPasted = false;
    };
    Drawing.prototype.splitFormFieldName = function (obj) {
        var field = null;
        if (obj) {
            switch (obj.formFieldAnnotationType) {
                case 'Textbox':
                    field = obj.isDateField ? 'DateTime' : 'Textbox';
                    break;
                case 'PasswordField':
                    field = 'Password';
                    break;
                case 'Checkbox':
                    field = 'Check Box';
                    break;
                case 'RadioButton':
                    field = 'Radio Button';
                    break;
                case 'DropdownList':
                    field = 'Dropdown';
                    break;
                case 'ListBox':
                    field = 'List Box';
                    break;
                case 'Button':
                    field = 'Button';
                    break;
                case 'SignatureField':
                    field = 'Signature';
                    break;
                case 'InitialField':
                    field = 'Initial';
                    break;
                case 'BarcodeField':
                    field = 'Barcode';
                    break;
            }
        }
        return field;
    };
    Drawing.prototype.calculateCopyPosition = function (copy, pageDiv, events) {
        var zoomfactor = this.pdfViewer.viewerBase.getZoomFactor();
        var x1;
        var y1;
        var x2;
        var y2;
        for (var i = 0; i < copy.vertexPoints.length; i++) {
            if (pageDiv) {
                if (i === 0) {
                    var pageCurrentRect = pageDiv.getBoundingClientRect();
                    x1 = copy.vertexPoints[parseInt(i.toString(), 10)].x;
                    y1 = copy.vertexPoints[parseInt(i.toString(), 10)].y;
                    copy.vertexPoints[parseInt(i.toString(), 10)].x = (events.clientX - pageCurrentRect.left) / zoomfactor;
                    copy.vertexPoints[parseInt(i.toString(), 10)].y = (events.clientY - pageCurrentRect.top) / zoomfactor;
                    x2 = copy.vertexPoints[parseInt(i.toString(), 10)].x;
                    y2 = copy.vertexPoints[parseInt(i.toString(), 10)].y;
                }
                else {
                    copy.vertexPoints[parseInt(i.toString(), 10)].x += x2 - x1;
                    copy.vertexPoints[parseInt(i.toString(), 10)].y += y2 - y1;
                }
            }
        }
        if (pageDiv) {
            var pageWidth = pageDiv.offsetWidth / zoomfactor;
            var pageHeight = pageDiv.offsetHeight / zoomfactor;
            var modifiedPoints = copy.vertexPoints.slice();
            if (copy.shapeAnnotationType === 'Distance' && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__.isNullOrUndefined)(copy.leaderHeight)) {
                this.calculateLeaderEndPoint(modifiedPoints, copy.leaderHeight);
            }
            var minLeft_1 = Infinity;
            var minTop_1 = Infinity;
            var maxRight_1 = -Infinity;
            var maxBottom_1 = -Infinity;
            modifiedPoints.forEach(function (point) {
                minLeft_1 = Math.min(minLeft_1, point.x);
                minTop_1 = Math.min(minTop_1, point.y);
                maxRight_1 = Math.max(maxRight_1, point.x);
                maxBottom_1 = Math.max(maxBottom_1, point.y);
            });
            var shiftX_1 = 0;
            var shiftY_1 = 0;
            // Check horizontal boundaries
            if (minLeft_1 < 0) {
                shiftX_1 = -minLeft_1; // Shift right
            }
            else if (maxRight_1 > pageWidth) {
                shiftX_1 = pageWidth - maxRight_1; // Shift left
            }
            // Check vertical boundaries
            if (minTop_1 < 0) {
                shiftY_1 = -minTop_1; // Shift down
            }
            else if (maxBottom_1 > pageHeight) {
                shiftY_1 = pageHeight - maxBottom_1; // Shift up
            }
            // Apply calculated shifts to all vertex points
            if (shiftX_1 !== 0 || shiftY_1 !== 0) {
                copy.vertexPoints.forEach(function (point) {
                    point.x = Math.floor(point.x + shiftX_1);
                    point.y = Math.floor(point.y + shiftY_1);
                });
            }
        }
    };
    Drawing.prototype.calculateLeaderEndPoint = function (vertexPoints, leaderHeight) {
        var angle = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .Point */ .bR.findAngle(vertexPoints[0], vertexPoints[1]);
        for (var i = 0; i < 2; i++) {
            var point = vertexPoints[parseInt(i.toString(), 10)];
            var newPoint = { x: point.x, y: point.y - leaderHeight };
            var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .identityMatrix */ .uz)();
            (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .rotateMatrix */ .Jl)(matrix, angle, point.x, point.y);
            var rotatedPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_2__/* .transformPointByMatrix */ .bG)(matrix, { x: newPoint.x, y: newPoint.y });
            vertexPoints.push(rotatedPoint);
        }
    };
    /**
     * @private
     * @param {number} index - Specified the annotaion index.
     * @returns {void}
     */
    Drawing.prototype.cut = function (index) {
        var allowServerDataBind = this.pdfViewer.allowServerDataBinding;
        this.pdfViewer.enableServerDataBinding(false);
        if (this.pdfViewer.annotationModule) {
            this.pdfViewer.annotationModule.removedAnnotationCollection = [];
        }
        if (((this.pdfViewer.formDesignerModule && !this.pdfViewer.formDesigner.isPropertyDialogOpen) ||
            this.pdfViewer.selectedItems.annotations.length > 0) && (this.pdfViewer.designerMode ||
            this.pdfViewer.selectedItems.annotations.length > 0) && (this.pdfViewer.selectedItems.formFields.length !== 0 ||
            this.pdfViewer.selectedItems.annotations.length !== 0)) {
            this.pdfViewer.clipboardData.pasteIndex = 0;
            this.pdfViewer.clipboardData.clipObject = this.copyObjects();
            this.pdfViewer.renderDrawing(undefined, index);
            this.pdfViewer.enableServerDataBinding(allowServerDataBind, true);
            this.copiedElementID = this.pdfViewer.clipboardData.clipObject[0].id;
        }
        var isSearchboxDialogOpen;
        var viewerElement = document.getElementById(this.pdfViewer.element.id);
        var searchBoxId = viewerElement.querySelector('#' + this.pdfViewer.element.id + '_search_box');
        if (searchBoxId) {
            isSearchboxDialogOpen = searchBoxId.style.display !== 'none';
        }
        if (this.pdfViewer.formDesigner && this.pdfViewer.formDesigner.isPropertyDialogOpen || isSearchboxDialogOpen) {
            this.pdfViewer.clipboardData.clipObject = {};
        }
    };
    /**
     * @private
     * @param {object[]} nodeArray - Specified the node array.
     * @param {string} sortID - Specified the sort id.
     * @returns {object[]} - Returns the node array.
     */
    Drawing.prototype.sortByZIndex = function (nodeArray, sortID) {
        var id = sortID ? sortID : 'zIndex';
        nodeArray = nodeArray.sort(function (a, b) {
            return a["" + id] - b["" + id];
        });
        return nodeArray;
    };
    return Drawing;
}());



/***/ })

}]);