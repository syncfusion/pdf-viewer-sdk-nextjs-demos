"use strict";
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[4264],{

/***/ 40390:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   $S: () => (/* binding */ AnnotationRenderer),
/* harmony export */   Ie: () => (/* binding */ AnnotBounds),
/* harmony export */   O0: () => (/* binding */ MeasureShapeAnnotationBase),
/* harmony export */   Vw: () => (/* binding */ LinkAnnotationBase),
/* harmony export */   oG: () => (/* binding */ ShapeAnnotationBase)
/* harmony export */ });
/* unused harmony exports PointBase, FreeTextAnnotationBase, InkSignatureAnnotation, RedactionAnnotationBase, SignatureAnnotationBase, PopupAnnotationBase, TextMarkupAnnotationBase, PdfLayer, AnnotPoint, AnnotColor, FontBase, Path, RectangleBase */
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(13040);
/* harmony import */ var _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(43575);
/* harmony import */ var _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(90690);
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(66340);
/* harmony import */ var _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(25398);





/**
 * AnnotationRenderer
 *
 * @hidden
 */
var AnnotationRenderer = /** @class */ (function () {
    /**
     * @param {PdfViewer} pdfViewer - The PdfViewer.
     * @param {PdfViewerBase} pdfViewerBase - The PdfViewerBase.
     * @private
     */
    function AnnotationRenderer(pdfViewer, pdfViewerBase) {
        this.annotNames = new Set();
        this.formats = ['M/d/yyyy h:mm:ss tt', 'M/d/yyyy, h:mm:ss tt', 'M/d/yyyy h:mm tt',
            'MM/dd/yyyy hh:mm:ss', 'M/d/yyyy h:mm:ss',
            'M/d/yyyy hh:mm tt', 'M/d/yyyy hh tt',
            'M/d/yyyy h:mm', 'M/d/yyyy h:mm',
            'MM/dd/yyyy hh:mm', 'M/dd/yyyy hh:mm', 'dd/M/yyyy h:mm:ss tt', 'dd/M/yyyy, h:mm:ss tt',
            'M/d/yy, h:mm:ss tt', 'yyyy/MM/dd, h:mm:ss tt', 'dd/MMM/yy, h:mm:ss tt',
            'yyyy-MM-dd, h:mm:ss tt', 'dd-MMM-yy, h:mm:ss tt', 'MM-dd-yy, h:mm:ss tt', 'YYYY-MM-DDTHH:mm:ss.sssZ', '±YYYYYY-MM-DDTHH:mm:ss.sssZ', 'yyyy-MM-ddTHH:mm:ss.fffZ'];
        this.pdfViewer = pdfViewer;
        this.pdfViewerBase = pdfViewerBase;
    }
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @param {boolean} isSpecificExport - export specific shape annotation
     * @private
     * @returns {any} - returns shape annotation
     */
    AnnotationRenderer.prototype.addShape = function (details, page, isSpecificExport) {
        var shapeAnnotation = details;
        var isLock = this.checkAnnotationLock(shapeAnnotation);
        var lastAnnotation = null;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.shapeAnnotationType) && shapeAnnotation.shapeAnnotationType === 'Line') {
            var points = JSON.parse(shapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var startPoint = { x: linePoints[0].x, y: linePoints[0].y };
            var endPoint = { x: linePoints[1].x, y: linePoints[1].y };
            var lineAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineAnnotation */ ._rs(startPoint, endPoint);
            lastAnnotation = lineAnnotation;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.note)) {
                lineAnnotation.text = shapeAnnotation.note.toString();
            }
            lineAnnotation.author = shapeAnnotation.author && shapeAnnotation.author.toString();
            lineAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.subject)) {
                lineAnnotation.subject = shapeAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(shapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                lineAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(shapeAnnotation.fillColor);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fillColor.r) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fillColor.g) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fillColor.b) &&
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fillColor.a) && fillColor.a > 0) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    lineAnnotation.innerColor = innerColor;
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                lineAnnotation.opacity = shapeAnnotation.opacity;
            }
            var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
            lineBorder.width = shapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(shapeAnnotation.borderStyle);
            lineBorder.dash = shapeAnnotation.borderDashArray;
            lineAnnotation.border = lineBorder;
            lineAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            lineAnnotation.lineEndingStyle.begin = this.getLineEndingStyle(shapeAnnotation.lineHeadStart);
            lineAnnotation.lineEndingStyle.end = this.getLineEndingStyle(shapeAnnotation.lineHeadEnd);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                lineAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = shapeAnnotation.comments;
            var bounds = JSON.parse(shapeAnnotation.bounds);
            lineAnnotation.bounds = bounds;
            lineAnnotation.bounds.x = bounds.left;
            lineAnnotation.bounds.y = bounds.top;
            if (commentsDetails.length > 0) {
                for (var i = 0; i < commentsDetails.length; i++) {
                    lineAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], lineAnnotation.bounds));
                }
            }
            var reviewDetails = shapeAnnotation.review;
            lineAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, lineAnnotation.bounds));
            this.preserveIsLockProperty(shapeAnnotation, lineAnnotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                lineAnnotation.setValues('CustomData', JSON.stringify(shapeAnnotation.customData));
            }
            if (shapeAnnotation.allowedInteractions && shapeAnnotation['allowedInteractions'] != null) {
                lineAnnotation.setValues('AllowedInteractions', JSON.stringify(shapeAnnotation['allowedInteractions']));
            }
            if (shapeAnnotation.annotationSelectorSettings && shapeAnnotation['annotationSelectorSettings'] != null) {
                lineAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(shapeAnnotation['annotationSelectorSettings']));
            }
            if (shapeAnnotation.originalName) {
                lineAnnotation.name = shapeAnnotation.originalName;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.isPrint)) {
                lineAnnotation._dictionary.set('IsPrint', shapeAnnotation.isPrint);
            }
            lineAnnotation.setAppearance(true);
            page.annotations.add(lineAnnotation);
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.shapeAnnotationType) && shapeAnnotation.shapeAnnotationType === 'Square') {
            var bounds = JSON.parse(shapeAnnotation.bounds);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.left)) {
                shapeAnnotation.bounds.left = 0;
            }
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.top)) {
                shapeAnnotation.bounds.top = 0;
            }
            var cropValues = this.getCropBoxValue(page, false);
            var left = this.convertPixelToPoint(bounds.left);
            var top_1 = this.convertPixelToPoint(bounds.top);
            var width = this.convertPixelToPoint(bounds.width);
            var height = this.convertPixelToPoint(bounds.height);
            var cropX = 0;
            var cropY = 0;
            if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            var squareAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfSquareAnnotation */ .zIf({ x: cropX + left, y: cropY + top_1, width: width, height: height });
            lastAnnotation = squareAnnotation;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.note)) {
                squareAnnotation.text = shapeAnnotation.note.toString();
            }
            squareAnnotation.author = shapeAnnotation.author && shapeAnnotation.author.toString();
            squareAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.subject)) {
                squareAnnotation.subject = shapeAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(shapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                squareAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(shapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    squareAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    squareAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    squareAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                squareAnnotation.opacity = shapeAnnotation.opacity;
            }
            var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
            lineBorder.width = shapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(shapeAnnotation.borderStyle);
            lineBorder.dash = shapeAnnotation.borderDashArray;
            squareAnnotation.border = lineBorder;
            squareAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                squareAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = shapeAnnotation.comments;
            if (commentsDetails.length > 0) {
                for (var i = 0; i < commentsDetails.length; i++) {
                    squareAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], squareAnnotation.bounds));
                }
            }
            var reviewDetails = shapeAnnotation.review;
            squareAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, squareAnnotation.bounds));
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.borderStyle) && shapeAnnotation.borderStyle === 'Cloud') {
                var borderEffect = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffect */ .s2r();
                borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                borderEffect.intensity = shapeAnnotation.cloudIntensity;
                squareAnnotation.borderEffect = borderEffect;
                var rectDifferences = JSON.parse(shapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    squareAnnotation._dictionary.update('RD', rd);
                }
            }
            this.preserveIsLockProperty(shapeAnnotation, squareAnnotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                squareAnnotation.setValues('CustomData', JSON.stringify(shapeAnnotation.customData));
            }
            if (shapeAnnotation.allowedInteractions && shapeAnnotation['allowedInteractions'] != null) {
                squareAnnotation.setValues('AllowedInteractions', JSON.stringify(shapeAnnotation['allowedInteractions']));
            }
            if (shapeAnnotation.annotationSelectorSettings && shapeAnnotation['annotationSelectorSettings'] != null) {
                squareAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(shapeAnnotation['annotationSelectorSettings']));
            }
            if (shapeAnnotation.originalName) {
                squareAnnotation.name = shapeAnnotation.originalName;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.isPrint)) {
                squareAnnotation._dictionary.set('IsPrint', shapeAnnotation.isPrint);
            }
            squareAnnotation.setAppearance(true);
            page.annotations.add(squareAnnotation);
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.shapeAnnotationType) && shapeAnnotation.shapeAnnotationType === 'Circle') {
            var bounds = JSON.parse(shapeAnnotation.bounds);
            var left = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.left) ? this.convertPixelToPoint(bounds.left) : 0;
            var top_2 = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.top) ? this.convertPixelToPoint(bounds.top) : 0;
            var width = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.width) ? this.convertPixelToPoint(bounds.width) : 0;
            var height = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.height) ? this.convertPixelToPoint(bounds.height) : 0;
            var cropValues = this.getCropBoxValue(page, false);
            var cropX = 0;
            var cropY = 0;
            if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            var circleAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfCircleAnnotation */ .OMx({ x: cropX + left, y: cropY + top_2, width: width, height: height });
            lastAnnotation = circleAnnotation;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.note)) {
                circleAnnotation.text = shapeAnnotation.note.toString();
            }
            circleAnnotation.author = shapeAnnotation.author && shapeAnnotation.author.toString();
            circleAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.subject)) {
                circleAnnotation.subject = shapeAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(shapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                circleAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(shapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    circleAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    circleAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    circleAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                circleAnnotation.opacity = shapeAnnotation.opacity;
            }
            var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
            lineBorder.width = shapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(shapeAnnotation.borderStyle);
            lineBorder.dash = shapeAnnotation.borderDashArray;
            circleAnnotation.border = lineBorder;
            circleAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                circleAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = shapeAnnotation.comments;
            if (commentsDetails.length > 0) {
                for (var i = 0; i < commentsDetails.length; i++) {
                    circleAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], circleAnnotation.bounds));
                }
            }
            var reviewDetails = shapeAnnotation.review;
            circleAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, circleAnnotation.bounds));
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.borderStyle) && shapeAnnotation.borderStyle === 'Cloud') {
                var borderEffect = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffect */ .s2r();
                borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                borderEffect.intensity = shapeAnnotation.cloudIntensity;
                circleAnnotation.borderEffect = borderEffect;
                var rectDifferences = JSON.parse(shapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    circleAnnotation._dictionary.update('RD', rd);
                }
            }
            this.preserveIsLockProperty(shapeAnnotation, circleAnnotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                circleAnnotation.setValues('CustomData', JSON.stringify(shapeAnnotation.customData));
            }
            if (shapeAnnotation.allowedInteractions && shapeAnnotation['allowedInteractions'] != null) {
                circleAnnotation.setValues('AllowedInteractions', JSON.stringify(shapeAnnotation['allowedInteractions']));
            }
            if (shapeAnnotation.annotationSelectorSettings && shapeAnnotation['annotationSelectorSettings'] != null) {
                circleAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(shapeAnnotation['annotationSelectorSettings']));
            }
            if (shapeAnnotation.originalName) {
                circleAnnotation.name = shapeAnnotation.originalName;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.isPrint)) {
                circleAnnotation._dictionary.set('IsPrint', shapeAnnotation.isPrint);
            }
            circleAnnotation.setAppearance(true);
            page.annotations.add(circleAnnotation);
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.shapeAnnotationType) && shapeAnnotation.shapeAnnotationType === 'Polygon') {
            var points = JSON.parse(shapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var bounds = JSON.parse(shapeAnnotation.bounds);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.left)) {
                shapeAnnotation.bounds.left = 0;
            }
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.top)) {
                shapeAnnotation.bounds.top = 0;
            }
            var left = this.convertPixelToPoint(bounds.left);
            var top_3 = this.convertPixelToPoint(bounds.top);
            var width = this.convertPixelToPoint(bounds.width);
            var height = this.convertPixelToPoint(bounds.height);
            var polygonAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolygonAnnotation */ .SGn(linePoints);
            lastAnnotation = polygonAnnotation;
            polygonAnnotation.bounds = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(left, top_3, width, height);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.note)) {
                polygonAnnotation.text = shapeAnnotation.note.toString();
            }
            polygonAnnotation.author = shapeAnnotation.author && shapeAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.subject)) {
                polygonAnnotation.subject = shapeAnnotation.subject.toString();
            }
            polygonAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(shapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                polygonAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(shapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    polygonAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    polygonAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    polygonAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                polygonAnnotation.opacity = shapeAnnotation.opacity;
            }
            var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
            lineBorder.width = shapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(shapeAnnotation.borderStyle);
            lineBorder.dash = shapeAnnotation.borderDashArray;
            polygonAnnotation.border = lineBorder;
            polygonAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                polygonAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = shapeAnnotation.comments;
            if (commentsDetails.length > 0) {
                for (var i = 0; i < commentsDetails.length; i++) {
                    polygonAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], polygonAnnotation.bounds));
                }
            }
            var reviewDetails = shapeAnnotation.review;
            polygonAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, polygonAnnotation.bounds));
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.borderStyle) && shapeAnnotation.borderStyle === 'Cloud') {
                var borderEffect = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffect */ .s2r();
                borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                borderEffect.intensity = shapeAnnotation.cloudIntensity;
                polygonAnnotation.borderEffect = borderEffect;
                var rectDifferences = JSON.parse(shapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    polygonAnnotation._dictionary.update('RD', rd);
                }
            }
            this.preserveIsLockProperty(shapeAnnotation, polygonAnnotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                polygonAnnotation.setValues('CustomData', JSON.stringify(shapeAnnotation.customData));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.allowedInteractions)) {
                polygonAnnotation.setValues('AllowedInteractions', JSON.stringify(shapeAnnotation.allowedInteractions));
            }
            if (shapeAnnotation.annotationSelectorSettings && shapeAnnotation['annotationSelectorSettings'] != null) {
                polygonAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(shapeAnnotation['annotationSelectorSettings']));
            }
            if (shapeAnnotation.originalName) {
                polygonAnnotation.name = shapeAnnotation.originalName;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.isPrint)) {
                polygonAnnotation._dictionary.set('IsPrint', shapeAnnotation.isPrint);
            }
            polygonAnnotation.setAppearance(true);
            page.annotations.add(polygonAnnotation);
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.shapeAnnotationType) && shapeAnnotation.shapeAnnotationType === 'Polyline') {
            var points = JSON.parse(shapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var bounds = JSON.parse(shapeAnnotation.bounds);
            var polylineAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolyLineAnnotation */ .Cs$(linePoints);
            lastAnnotation = polylineAnnotation;
            polylineAnnotation.bounds = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(this.convertPixelToPoint(bounds.left ? bounds.left : 0), this.convertPixelToPoint(bounds.top ? bounds.top : 0), this.convertPixelToPoint(bounds.width ? bounds.width : 0), this.convertPixelToPoint(bounds.height ? bounds.height : 0));
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.note)) {
                polylineAnnotation.text = shapeAnnotation.note.toString();
            }
            polylineAnnotation.author = shapeAnnotation.author && shapeAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.subject)) {
                polylineAnnotation.subject = shapeAnnotation.subject.toString();
            }
            polylineAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(shapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                polylineAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(shapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    polylineAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    polylineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    polylineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                polylineAnnotation.opacity = shapeAnnotation.opacity;
            }
            var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
            lineBorder.width = shapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(shapeAnnotation.borderStyle);
            lineBorder.dash = shapeAnnotation.borderDashArray;
            polylineAnnotation.border = lineBorder;
            polylineAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            polylineAnnotation.beginLineStyle = this.getLineEndingStyle(shapeAnnotation.lineHeadStart);
            polylineAnnotation.endLineStyle = this.getLineEndingStyle(shapeAnnotation.lineHeadEnd);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                polylineAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = shapeAnnotation.comments;
            if (commentsDetails.length > 0) {
                for (var i = 0; i < commentsDetails.length; i++) {
                    polylineAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], polylineAnnotation.bounds));
                }
            }
            var reviewDetails = shapeAnnotation.review;
            polylineAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, polylineAnnotation.bounds));
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.borderStyle) && shapeAnnotation.borderStyle === 'Cloud') {
                var dictionary = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfDictionary */ .sPi(page._crossReference);
                dictionary.update('S', _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT.get('C'));
                dictionary.update('I', shapeAnnotation.cloudIntensity);
                polylineAnnotation._dictionary.update('BE', dictionary);
                var rectDifferences = JSON.parse(shapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    polylineAnnotation._dictionary.update('RD', rd);
                }
            }
            this.preserveIsLockProperty(shapeAnnotation, polylineAnnotation);
            polylineAnnotation.setAppearance(true);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                polylineAnnotation.setValues('CustomData', JSON.stringify(shapeAnnotation.customData));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.allowedInteractions)) {
                polylineAnnotation.setValues('AllowedInteractions', JSON.stringify(shapeAnnotation.allowedInteractions));
            }
            if (shapeAnnotation.annotationSelectorSettings && shapeAnnotation['annotationSelectorSettings'] != null) {
                polylineAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(shapeAnnotation['annotationSelectorSettings']));
            }
            if (shapeAnnotation.originalName) {
                polylineAnnotation.name = shapeAnnotation.originalName;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.isPrint)) {
                polylineAnnotation._dictionary.set('IsPrint', shapeAnnotation.isPrint);
            }
            page.annotations.add(polylineAnnotation);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.enableShapeLabel) && shapeAnnotation.enableShapeLabel) {
            this.addLabelToAnnotations(shapeAnnotation, page);
        }
        if (isSpecificExport && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lastAnnotation)) {
            return lastAnnotation;
        }
    };
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.updateShape = function (details, page) {
        var shapeAnnotation = details;
        var isLock = this.checkAnnotationLock(shapeAnnotation);
        var pageNo = parseInt(shapeAnnotation['pageNumber'].toString(), 10);
        var annotationIndex = parseInt(shapeAnnotation['annotationIndex'].toString(), 10);
        var shapeLabelName = shapeAnnotation['shapeLabelName'];
        var annotation;
        var shapeLableAnnotation;
        var pdfAnnotations = page.annotations;
        var matchedAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex &&
            item.pageIndex === pageNo; });
        for (var i = 0; i < pdfAnnotations.count; i++) {
            var currentAnnotation = page.annotations.at(i);
            if (currentAnnotation._dictionary.objId === matchedAnnotation.annotation._dictionary.objId) {
                annotation = currentAnnotation;
                break;
            }
        }
        var matchedShapeLabelAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotation.name === shapeLabelName; });
        if (matchedShapeLabelAnnotation) {
            for (var i = 0; i < pdfAnnotations.count; i++) {
                var currentAnnotation = page.annotations.at(i);
                if (currentAnnotation._dictionary.objId === matchedShapeLabelAnnotation.annotation._dictionary.objId) {
                    shapeLableAnnotation = currentAnnotation;
                    break;
                }
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.shapeAnnotationType) && shapeAnnotation.shapeAnnotationType === 'Line' && (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineAnnotation */ ._rs)) {
            var points = JSON.parse(shapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var lineAnnotation = annotation;
            lineAnnotation.linePoints = linePoints;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.note)) {
                lineAnnotation.text = shapeAnnotation.note.toString();
            }
            lineAnnotation.author = shapeAnnotation.author && shapeAnnotation.author.toString();
            lineAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.subject)) {
                lineAnnotation.subject = shapeAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(shapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                lineAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(shapeAnnotation.fillColor);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fillColor.r) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fillColor.g) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fillColor.b) &&
                    !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fillColor.a) && fillColor.a > 0) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    lineAnnotation.innerColor = innerColor;
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                lineAnnotation.opacity = shapeAnnotation.opacity;
            }
            var lineBorder = lineAnnotation.border;
            lineBorder.width = shapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(shapeAnnotation.borderStyle);
            lineBorder.dash = shapeAnnotation.borderDashArray;
            lineAnnotation.border = lineBorder;
            lineAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            lineAnnotation.lineEndingStyle.begin = this.getLineEndingStyle(shapeAnnotation.lineHeadStart);
            lineAnnotation.lineEndingStyle.end = this.getLineEndingStyle(shapeAnnotation.lineHeadEnd);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                lineAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = shapeAnnotation.comments;
            var bounds = JSON.parse(shapeAnnotation.bounds);
            lineAnnotation.bounds.height = bounds.height;
            lineAnnotation.bounds.width = bounds.width;
            lineAnnotation.bounds.x = bounds.left;
            lineAnnotation.bounds.y = bounds.top;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(lineAnnotation.comments, commentsDetails, lineAnnotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(lineAnnotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _i = 0, commentsDetails_1 = commentsDetails; _i < commentsDetails_1.length; _i++) {
                    var detail = commentsDetails_1[_i];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        lineAnnotation.comments.add(this.addCommentsCollection(detail, lineAnnotation.bounds));
                    }
                }
            }
            var reviewDetails = shapeAnnotation.review;
            this.updateReviewCollections(lineAnnotation, reviewDetails, lineAnnotation.bounds);
            this.preserveIsLockProperty(shapeAnnotation, lineAnnotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                lineAnnotation.setValues('CustomData', JSON.stringify(shapeAnnotation.customData));
            }
            if (shapeAnnotation.allowedInteractions && shapeAnnotation['allowedInteractions'] != null) {
                lineAnnotation.setValues('AllowedInteractions', JSON.stringify(shapeAnnotation['allowedInteractions']));
            }
            lineAnnotation.setAppearance(true);
            if (this.shouldRegenerateAppearance(shapeAnnotation)) {
                lineAnnotation.setAppearance(true);
            }
            lineAnnotation._dictionary._updated = true;
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.shapeAnnotationType) && shapeAnnotation.shapeAnnotationType === 'Square' && (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfSquareAnnotation */ .zIf || annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRectangleAnnotation */ .JNr)) {
            var bounds = JSON.parse(shapeAnnotation.bounds);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.left)) {
                shapeAnnotation.bounds.left = 0;
            }
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.top)) {
                shapeAnnotation.bounds.top = 0;
            }
            var cropValues = this.getCropBoxValue(page, false);
            var left = this.convertPixelToPoint(bounds.left);
            var top_4 = this.convertPixelToPoint(bounds.top);
            var width = this.convertPixelToPoint(bounds.width);
            var height = this.convertPixelToPoint(bounds.height);
            var cropX = 0;
            var cropY = 0;
            if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            var squareAnnotation = annotation;
            var x = cropX + left;
            var y = cropY + top_4;
            squareAnnotation.bounds = { x: x, y: y, width: width, height: height };
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.note)) {
                squareAnnotation.text = shapeAnnotation.note.toString();
            }
            squareAnnotation.author = shapeAnnotation.author && shapeAnnotation.author.toString();
            squareAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.subject)) {
                squareAnnotation.subject = shapeAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(shapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                squareAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(shapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    squareAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    squareAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    squareAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                squareAnnotation.opacity = shapeAnnotation.opacity;
            }
            var lineBorder = squareAnnotation.border;
            lineBorder.width = shapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(shapeAnnotation.borderStyle);
            lineBorder.dash = shapeAnnotation.borderDashArray;
            squareAnnotation.border = lineBorder;
            squareAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                squareAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = shapeAnnotation.comments;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(commentsDetails.comments, commentsDetails, commentsDetails.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(commentsDetails.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _a = 0, commentsDetails_2 = commentsDetails; _a < commentsDetails_2.length; _a++) {
                    var detail = commentsDetails_2[_a];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        squareAnnotation.comments.add(this.addCommentsCollection(detail, squareAnnotation.bounds));
                    }
                }
            }
            var reviewDetails = shapeAnnotation.review;
            this.updateReviewCollections(squareAnnotation, reviewDetails, squareAnnotation.bounds);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.borderStyle) && shapeAnnotation.borderStyle === 'Cloud') {
                var borderEffect = squareAnnotation.borderEffect;
                borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                borderEffect.intensity = shapeAnnotation.cloudIntensity;
                squareAnnotation.borderEffect = borderEffect;
                var rectDifferences = JSON.parse(shapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    squareAnnotation._dictionary.update('RD', rd);
                }
            }
            else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(squareAnnotation.borderEffect) &&
                squareAnnotation.borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                squareAnnotation.borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.solid;
            }
            this.preserveIsLockProperty(shapeAnnotation, squareAnnotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                squareAnnotation.setValues('CustomData', JSON.stringify(shapeAnnotation.customData));
            }
            if (shapeAnnotation.allowedInteractions && shapeAnnotation['allowedInteractions'] != null) {
                squareAnnotation.setValues('AllowedInteractions', JSON.stringify(shapeAnnotation['allowedInteractions']));
            }
            if (this.shouldRegenerateAppearance(shapeAnnotation)) {
                squareAnnotation.setAppearance(true);
            }
            squareAnnotation._dictionary._updated = true;
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.shapeAnnotationType) && shapeAnnotation.shapeAnnotationType === 'Circle' && (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfCircleAnnotation */ .OMx || annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfEllipseAnnotation */ .iQu)) {
            var bounds = JSON.parse(shapeAnnotation.bounds);
            var left = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.left) ? this.convertPixelToPoint(bounds.left) : 0;
            var top_5 = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.top) ? this.convertPixelToPoint(bounds.top) : 0;
            var width = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.width) ? this.convertPixelToPoint(bounds.width) : 0;
            var height = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.height) ? this.convertPixelToPoint(bounds.height) : 0;
            var cropValues = this.getCropBoxValue(page, false);
            var cropX = 0;
            var cropY = 0;
            if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            var circleAnnotation = annotation;
            var x = cropX + left;
            var y = cropY + top_5;
            circleAnnotation.bounds = { x: x, y: y, width: width, height: height };
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.note)) {
                circleAnnotation.text = shapeAnnotation.note.toString();
            }
            circleAnnotation.author = shapeAnnotation.author && shapeAnnotation.author.toString();
            circleAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.subject)) {
                circleAnnotation.subject = shapeAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(shapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                circleAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(shapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    circleAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    circleAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    circleAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                circleAnnotation.opacity = shapeAnnotation.opacity;
            }
            var lineBorder = circleAnnotation.border;
            lineBorder.width = shapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(shapeAnnotation.borderStyle);
            lineBorder.dash = shapeAnnotation.borderDashArray;
            circleAnnotation.border = lineBorder;
            circleAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                circleAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = shapeAnnotation.comments;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(circleAnnotation.comments, commentsDetails, circleAnnotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(circleAnnotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _b = 0, commentsDetails_3 = commentsDetails; _b < commentsDetails_3.length; _b++) {
                    var detail = commentsDetails_3[_b];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        circleAnnotation.comments.add(this.addCommentsCollection(detail, circleAnnotation.bounds));
                    }
                }
            }
            var reviewDetails = shapeAnnotation.review;
            this.updateReviewCollections(circleAnnotation, reviewDetails, circleAnnotation.bounds);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.borderStyle) && shapeAnnotation.borderStyle === 'Cloud') {
                var borderEffect = circleAnnotation.borderEffect;
                borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                borderEffect.intensity = shapeAnnotation.cloudIntensity;
                circleAnnotation.borderEffect = borderEffect;
                var rectDifferences = JSON.parse(shapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    circleAnnotation._dictionary.update('RD', rd);
                }
            }
            else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(circleAnnotation.borderEffect) &&
                circleAnnotation.borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                circleAnnotation.borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.solid;
            }
            this.preserveIsLockProperty(shapeAnnotation, circleAnnotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                circleAnnotation.setValues('CustomData', JSON.stringify(shapeAnnotation.customData));
            }
            if (shapeAnnotation.allowedInteractions && shapeAnnotation['allowedInteractions'] != null) {
                circleAnnotation.setValues('AllowedInteractions', JSON.stringify(shapeAnnotation['allowedInteractions']));
            }
            if (this.shouldRegenerateAppearance(shapeAnnotation)) {
                circleAnnotation.setAppearance(true);
            }
            circleAnnotation._dictionary._updated = true;
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.shapeAnnotationType) && shapeAnnotation.shapeAnnotationType === 'Polygon' && (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolygonAnnotation */ .SGn)) {
            var points = JSON.parse(shapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var bounds = JSON.parse(shapeAnnotation.bounds);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.left)) {
                shapeAnnotation.bounds.left = 0;
            }
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.top)) {
                shapeAnnotation.bounds.top = 0;
            }
            var left = this.convertPixelToPoint(bounds.left);
            var top_6 = this.convertPixelToPoint(bounds.top);
            var width = this.convertPixelToPoint(bounds.width);
            var height = this.convertPixelToPoint(bounds.height);
            var polygonAnnotation = annotation;
            polygonAnnotation._points = linePoints;
            polygonAnnotation.bounds = { x: left, y: top_6, width: width, height: height };
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.note)) {
                polygonAnnotation.text = shapeAnnotation.note.toString();
            }
            polygonAnnotation.author = shapeAnnotation.author && shapeAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.subject)) {
                polygonAnnotation.subject = shapeAnnotation.subject.toString();
            }
            polygonAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(shapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                polygonAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(shapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    polygonAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    polygonAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    polygonAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                polygonAnnotation.opacity = shapeAnnotation.opacity;
            }
            var lineBorder = polygonAnnotation.border;
            lineBorder.width = shapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(shapeAnnotation.borderStyle);
            lineBorder.dash = shapeAnnotation.borderDashArray;
            polygonAnnotation.border = lineBorder;
            polygonAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                polygonAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = shapeAnnotation.comments;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(polygonAnnotation.comments, commentsDetails, polygonAnnotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(polygonAnnotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _c = 0, commentsDetails_4 = commentsDetails; _c < commentsDetails_4.length; _c++) {
                    var detail = commentsDetails_4[_c];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        polygonAnnotation.comments.add(this.addCommentsCollection(detail, polygonAnnotation.bounds));
                    }
                }
            }
            var reviewDetails = shapeAnnotation.review;
            this.updateReviewCollections(polygonAnnotation, reviewDetails, polygonAnnotation.bounds);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.borderStyle) && shapeAnnotation.borderStyle === 'Cloud') {
                var borderEffect = polygonAnnotation.borderEffect;
                borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                borderEffect.intensity = shapeAnnotation.cloudIntensity;
                polygonAnnotation.borderEffect = borderEffect;
                var rectDifferences = JSON.parse(shapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    polygonAnnotation._dictionary.update('RD', rd);
                }
            }
            else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnotation.borderEffect)
                && polygonAnnotation.borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                polygonAnnotation.borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.solid;
            }
            this.preserveIsLockProperty(shapeAnnotation, polygonAnnotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                polygonAnnotation.setValues('CustomData', JSON.stringify(shapeAnnotation.customData));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.allowedInteractions)) {
                polygonAnnotation.setValues('AllowedInteractions', JSON.stringify(shapeAnnotation.allowedInteractions));
            }
            if (this.shouldRegenerateAppearance(shapeAnnotation)) {
                polygonAnnotation.setAppearance(true);
            }
            polygonAnnotation._dictionary._updated = true;
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.shapeAnnotationType) && shapeAnnotation.shapeAnnotationType === 'Polyline' && (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolyLineAnnotation */ .Cs$)) {
            var points = JSON.parse(shapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var bounds = JSON.parse(shapeAnnotation.bounds);
            var polylineAnnotation = annotation;
            polylineAnnotation._points = linePoints;
            polylineAnnotation.bounds = {
                x: this.convertPixelToPoint(bounds.left ? bounds.left : 0),
                y: this.convertPixelToPoint(bounds.top ? bounds.top : 0),
                width: this.convertPixelToPoint(bounds.width ? bounds.width : 0),
                height: this.convertPixelToPoint(bounds.height ? bounds.height : 0)
            };
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.note)) {
                polylineAnnotation.text = shapeAnnotation.note.toString();
            }
            polylineAnnotation.author = shapeAnnotation.author && shapeAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.subject)) {
                polylineAnnotation.subject = shapeAnnotation.subject.toString();
            }
            polylineAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(shapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                polylineAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(shapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    polylineAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    polylineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    polylineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                polylineAnnotation.opacity = shapeAnnotation.opacity;
            }
            var lineBorder = polylineAnnotation.border;
            lineBorder.width = shapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(shapeAnnotation.borderStyle);
            lineBorder.dash = shapeAnnotation.borderDashArray;
            polylineAnnotation.border = lineBorder;
            polylineAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            polylineAnnotation.beginLineStyle = this.getLineEndingStyle(shapeAnnotation.lineHeadStart);
            polylineAnnotation.endLineStyle = this.getLineEndingStyle(shapeAnnotation.lineHeadEnd);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                polylineAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = shapeAnnotation.comments;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(polylineAnnotation.comments, commentsDetails, polylineAnnotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(polylineAnnotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _d = 0, commentsDetails_5 = commentsDetails; _d < commentsDetails_5.length; _d++) {
                    var detail = commentsDetails_5[_d];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        polylineAnnotation.comments.add(this.addCommentsCollection(detail, polylineAnnotation.bounds));
                    }
                }
            }
            var reviewDetails = shapeAnnotation.review;
            this.updateReviewCollections(polylineAnnotation, reviewDetails, polylineAnnotation.bounds);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.borderStyle) && shapeAnnotation.borderStyle === 'Cloud') {
                var dictionary = polylineAnnotation._dictionary;
                dictionary.update('S', _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT.get('C'));
                dictionary.update('I', shapeAnnotation.cloudIntensity);
                polylineAnnotation._dictionary.update('BE', dictionary);
                var rectDifferences = JSON.parse(shapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    polylineAnnotation._dictionary.update('RD', rd);
                }
            }
            this.preserveIsLockProperty(shapeAnnotation, polylineAnnotation);
            if (this.shouldRegenerateAppearance(shapeAnnotation)) {
                polylineAnnotation.setAppearance(true);
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                polylineAnnotation.setValues('CustomData', JSON.stringify(shapeAnnotation.customData));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.allowedInteractions)) {
                polylineAnnotation.setValues('AllowedInteractions', JSON.stringify(shapeAnnotation.allowedInteractions));
            }
            polylineAnnotation._dictionary._updated = true;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.enableShapeLabel) && shapeAnnotation.enableShapeLabel &&
            (shapeLableAnnotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFreeTextAnnotation */ .Bik)) {
            var labelBounds = JSON.parse(shapeAnnotation.labelBounds.toString());
            var left = this.convertPixelToPoint(labelBounds.left);
            var top_7 = this.convertPixelToPoint(labelBounds.top);
            if (shapeAnnotation.shapeAnnotationType === 'Line') {
                top_7 = top_7 - 5;
            }
            var labelWidth = this.convertPixelToPoint(labelBounds.width);
            var labelHeight = this.convertPixelToPoint(labelBounds.height);
            var freeTextAnnotation = shapeLableAnnotation;
            freeTextAnnotation.bounds = { x: left, y: top_7, width: labelWidth, height: labelHeight };
            freeTextAnnotation.author = shapeAnnotation.author;
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.modifiedDate) && !isNaN(Date.parse(shapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(shapeAnnotation.modifiedDate));
                freeTextAnnotation.modifiedDate = dateValue;
            }
            freeTextAnnotation._dictionary.set('NM', shapeAnnotation.annotName.toString() + 'freeText');
            freeTextAnnotation.lineEndingStyle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.openArrow;
            freeTextAnnotation.annotationIntent = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationIntent */ .k4e.freeTextTypeWriter;
            var fontSize = 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.fontSize)) {
                fontSize = parseFloat(shapeAnnotation.fontSize);
            }
            fontSize = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontSize) && !isNaN(fontSize) && fontSize > 0 ? fontSize : 16;
            var modifiedFontSize = this.convertPixelToPoint(fontSize);
            var fontFamily = this.getFontFamily(shapeAnnotation.fontFamily);
            var fontJson = {};
            var fontStyle = this.getFontStyle(fontJson);
            freeTextAnnotation.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStandardFont */ .pa4(fontFamily, modifiedFontSize, fontStyle);
            freeTextAnnotation.subject = 'Text Box';
            freeTextAnnotation.text = '';
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.labelContent)) {
                if (shapeAnnotation.labelContent.toString() !== null) {
                    freeTextAnnotation.text = shapeAnnotation.labelContent.toString();
                }
            }
            freeTextAnnotation.rotationAngle = this.getRotateAngle(shapeAnnotation.rotateAngle);
            if (Object.prototype.hasOwnProperty.call(shapeAnnotation, 'thickness')) {
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.thickness)) {
                    var thickness = parseInt(shapeAnnotation.thickness.toString(), 10);
                    freeTextAnnotation.border.width = thickness;
                }
            }
            freeTextAnnotation.opacity = 1.0;
            if (Object.prototype.hasOwnProperty.call(shapeAnnotation, 'opacity')) {
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.opacity)) {
                    freeTextAnnotation.opacity = parseFloat(shapeAnnotation.opacity);
                }
            }
            var color = JSON.parse(shapeAnnotation.labelBorderColor);
            var color1 = { r: color.r, g: color.g, b: color.b };
            freeTextAnnotation.borderColor = color1;
            var fillColor = JSON.parse(shapeAnnotation.labelFillColor);
            var color2 = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
            freeTextAnnotation.color = color2;
            var textMarkupColor = JSON.parse(shapeAnnotation.fontColor);
            var color3 = { r: textMarkupColor.r, g: textMarkupColor.g, b: textMarkupColor.b };
            freeTextAnnotation.textMarkUpColor = color3;
            var commentsDetails = freeTextAnnotation.comments;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                var _loop_1 = function (j) {
                    var detail = commentsDetails.find(function (d) { return d.commentsIndex === j; });
                    if (detail && detail.commentStatus === 'ExistingModified') {
                        this_1.updateCommentsCollection(detail, freeTextAnnotation.comments.at(j), freeTextAnnotation.bounds);
                    }
                };
                var this_1 = this;
                // Step 1: Update existing comments
                for (var j = 0; j < freeTextAnnotation.comments.count; j++) {
                    _loop_1(j);
                }
                // Step 2: Remove comments not present in commentsDetails
                for (var j = freeTextAnnotation.comments.count - 1; j >= 0; j--) {
                    if (!validIndices.includes(j)) {
                        freeTextAnnotation.comments.removeAt(j);
                    }
                }
                // Step 3: Add new comments
                for (var _e = 0, commentsDetails_6 = commentsDetails; _e < commentsDetails_6.length; _e++) {
                    var detail = commentsDetails_6[_e];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        freeTextAnnotation.comments.add(this.addCommentsCollection(detail, freeTextAnnotation.bounds));
                    }
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.customData)) {
                freeTextAnnotation.setValues('CustomData', shapeAnnotation.customData);
            }
            freeTextAnnotation._dictionary._updated = true;
        }
    };
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @param {PdfDocument} loadedDocument - loadedDocument
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.addLink = function (details, page, loadedDocument) {
        var linkAnnotation = details;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnotation.shapeAnnotationType) && linkAnnotation.shapeAnnotationType === 'Link') {
            var bounds = JSON.parse(linkAnnotation.bounds);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.left)) {
                linkAnnotation.bounds.left = 0;
            }
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.top)) {
                linkAnnotation.bounds.top = 0;
            }
            var cropValues = this.getCropBoxValue(page, false);
            var left = this.convertPixelToPoint(bounds.left);
            var top_8 = this.convertPixelToPoint(bounds.top);
            var width = this.convertPixelToPoint(bounds.width);
            var height = this.convertPixelToPoint(bounds.height);
            var cropX = 0;
            var cropY = 0;
            if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnotation.url) && linkAnnotation.url.trim() !== '') {
                var linkAnnotations = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfUriAnnotation */ .Ajw({ x: cropX + left, y: cropY + top_8,
                    width: width, height: height }, linkAnnotation.url);
                linkAnnotations._dictionary.set('NM', linkAnnotation.annotName.toString());
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnotation.subject)) {
                    linkAnnotations.subject = linkAnnotation.subject.toString();
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnotation.strokeColor)) {
                    var strokeColor = JSON.parse(linkAnnotation.strokeColor);
                    var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                    linkAnnotations.color = color;
                    if (strokeColor.a === 0) {
                        linkAnnotations.border.width = 0;
                    }
                }
                var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
                lineBorder.width = linkAnnotation.thickness;
                if (linkAnnotation.thickness === 0) {
                    linkAnnotations.border.width = linkAnnotation.thickness;
                }
                linkAnnotations.border = lineBorder;
                linkAnnotations.setAppearance(true);
                page.annotations.add(linkAnnotations);
            }
            else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnotation.destinationPageIndex)) {
                var destinationPage = loadedDocument.getPage(parseInt(linkAnnotation.destinationPageIndex, 10));
                var destinationBounds = JSON.parse(linkAnnotation.destinationLocation);
                if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(destinationBounds.x)) {
                    linkAnnotation.destinationLocation.x = 0;
                }
                if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(destinationBounds.y)) {
                    linkAnnotation.destinationLocation.y = 0;
                }
                var destinationCropValues = this.getCropBoxValue(destinationPage, false);
                var destinationBoundsLeft = this.convertPixelToPoint(destinationBounds.x);
                var destinationBoundsTop = this.convertPixelToPoint(destinationBounds.y);
                var destinationBoundsCropX = 0;
                var destinationBoundsCropY = 0;
                if (destinationCropValues.x !== 0 && destinationCropValues.y !== 0 &&
                    destinationCropValues.x === destinationBoundsLeft) {
                    destinationBoundsCropX = destinationCropValues.x;
                    destinationBoundsCropY = destinationCropValues.y;
                }
                else if (destinationCropValues.x === 0 && destinationPage.cropBox[2] === destinationPage.size.width
                    && destinationCropValues.y === destinationPage.size.height) {
                    destinationBoundsCropX = destinationCropValues.x;
                    destinationBoundsCropY = destinationCropValues.y;
                }
                var linkAnnotations = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfDocumentLinkAnnotation */ .rJs({ x: cropX + left,
                    y: cropY + top_8, width: width, height: height });
                var destination = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfDestination */ .pDi();
                destination.zoom = linkAnnotation.zoomValue;
                destination.page = destinationPage;
                destination.mode = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfDestinationMode */ .oNC.location;
                destination.location = { x: destinationBoundsCropX + destinationBoundsLeft,
                    y: destinationBoundsCropY + destinationBoundsTop };
                linkAnnotations.destination = destination;
                linkAnnotations._dictionary.set('NM', linkAnnotation.annotName.toString());
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnotation.subject)) {
                    linkAnnotations.subject = linkAnnotation.subject.toString();
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnotation.strokeColor)) {
                    var strokeColor = JSON.parse(linkAnnotation.strokeColor);
                    var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                    linkAnnotations.color = color;
                    if (strokeColor.a === 0) {
                        linkAnnotations.border.width = 0;
                    }
                }
                var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
                lineBorder.width = linkAnnotation.thickness;
                if (linkAnnotation.thickness === 0) {
                    linkAnnotations.border.width = linkAnnotation.thickness;
                }
                linkAnnotations.border = lineBorder;
                linkAnnotations.setAppearance(true);
                page.annotations.add(linkAnnotations);
            }
            else {
                var linkAnnotations = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfDocumentLinkAnnotation */ .rJs({ x: cropX + left,
                    y: cropY + top_8, width: width, height: height });
                var destination = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfDestination */ .pDi();
                linkAnnotations.destination = destination;
                linkAnnotations._dictionary.set('NM', linkAnnotation.annotName.toString());
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnotation.subject)) {
                    linkAnnotations.subject = linkAnnotation.subject.toString();
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnotation.strokeColor)) {
                    var strokeColor = JSON.parse(linkAnnotation.strokeColor);
                    var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                    linkAnnotations.color = color;
                    if (strokeColor.a === 0) {
                        linkAnnotations.border.width = 0;
                    }
                }
                var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
                lineBorder.width = linkAnnotation.thickness;
                if (linkAnnotation.thickness === 0) {
                    linkAnnotations.border.width = linkAnnotation.thickness;
                }
                linkAnnotations.border = lineBorder;
                linkAnnotations.setAppearance(true);
                page.annotations.add(linkAnnotations);
            }
        }
    };
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @param {boolean} canRedact - canRedact
     * @param {boolean} isSpecificExport - export specific redact annotation
     * @private
     * @returns {any} - returns redaction annotation
     */
    AnnotationRenderer.prototype.addRedact = function (details, page, canRedact, isSpecificExport) {
        var redactionAnnotation = details;
        var isLock = this.checkAnnotationLock(redactionAnnotation);
        var bounds = JSON.parse(redactionAnnotation.bounds);
        var left;
        var top;
        var width;
        var height;
        // const bounds: {[key: string]: number}[] = JSON.parse(markupAnnotation.bounds);
        var boundsCollection = [];
        if (bounds.length > 1) {
            for (var i = 0; i < bounds.length; i++) {
                var bound = bounds[parseInt(i.toString(), 10)];
                var cropValues_1 = this.getCropBoxValue(page, true);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bound['left']) || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bound['x'])) {
                    var left_1 = bound['left'] ? bound['left'] : bound['x'];
                    var top_9 = bound['top'] ? bound['top'] : bound['y'];
                    boundsCollection.push(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(cropValues_1.x + this.convertPixelToPoint(left_1), cropValues_1.y + this.convertPixelToPoint(top_9), Object.prototype.hasOwnProperty.call(bound, 'width') ? this.convertPixelToPoint(bound['width']) : 0, Object.prototype.hasOwnProperty.call(bound, 'height') ? this.convertPixelToPoint(bound['height']) : 0));
                }
            }
            left = this.convertPixelToPoint(boundsCollection[0].left);
            top = this.convertPixelToPoint(boundsCollection[0].top);
            width = this.convertPixelToPoint(boundsCollection[0].width);
            height = this.convertPixelToPoint(boundsCollection[0].height);
        }
        else {
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.width)) {
                bounds = bounds[0];
            }
            left = this.convertPixelToPoint(bounds.left);
            top = this.convertPixelToPoint(bounds.top);
            width = this.convertPixelToPoint(bounds.width);
            height = this.convertPixelToPoint(bounds.height);
        }
        var cropValues = this.getCropBoxValue(page, false);
        var cropX = 0;
        var cropY = 0;
        if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        var redactAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRedactionAnnotation */ .Nbd({ x: 0, y: 0, width: 0, height: 0 });
        if (boundsCollection.length > 0) {
            redactAnnotation.bounds = { x: boundsCollection[0].x, y: boundsCollection[0].y,
                width: boundsCollection[0].width, height: boundsCollection[0].height };
        }
        else {
            redactAnnotation.bounds = { x: cropX + left, y: cropY + top,
                width: width, height: height };
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.note)) {
            redactAnnotation.text = redactionAnnotation.note.toString();
        }
        redactAnnotation.author = redactionAnnotation.author && redactionAnnotation.author.toString();
        redactAnnotation._dictionary.set('NM', redactionAnnotation.annotName.toString());
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.subject)) {
            redactAnnotation.subject = redactionAnnotation.subject.toString();
        }
        // Redaction-specific properties
        redactAnnotation.opacity = canRedact ? 1 : redactionAnnotation.markerOpacity;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.fillColor)) {
            var fillColor = JSON.parse(redactionAnnotation.fillColor);
            if (!this.isTransparentColor(fillColor)) {
                var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                redactAnnotation.innerColor = innerColor;
            }
            if (fillColor.a < 1 && fillColor.a > 0) {
                redactAnnotation._dictionary.update('FillOpacity', fillColor.a);
                fillColor.a = 1;
            }
            else {
                redactAnnotation._dictionary.update('FillOpacity', fillColor.a);
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.markerFillColor)) {
            var markerFillColor = JSON.parse(redactionAnnotation.markerFillColor);
            if (!this.isTransparentColor(markerFillColor)) {
                var innerColor = { r: markerFillColor.r, g: markerFillColor.g, b: markerFillColor.b };
                redactAnnotation.appearanceFillColor = innerColor;
            }
            if (markerFillColor.a < 1 && markerFillColor.a > 0) {
                redactAnnotation._dictionary.update('FillOpacity', markerFillColor.a);
                markerFillColor.a = 1;
            }
            else {
                redactAnnotation._dictionary.update('FillOpacity', markerFillColor.a);
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.markerBorderColor) && !canRedact) {
            var markerBorderColor = JSON.parse(redactionAnnotation.markerBorderColor);
            var color = { r: markerBorderColor.r, g: markerBorderColor.g, b: markerBorderColor.b };
            redactAnnotation.borderColor = color;
        }
        redactAnnotation.overlayText = redactionAnnotation.overlayText + ' ';
        redactAnnotation.repeatText = redactionAnnotation.isRepeat;
        // Font properties
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.fontColor)) {
            var fontColor = JSON.parse(redactionAnnotation.fontColor);
            var color = { r: fontColor.r, g: fontColor.g, b: fontColor.b };
            redactAnnotation.textColor = color;
        }
        var fontFamily = this.getFontFamily(redactionAnnotation.fontFamily);
        redactAnnotation.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStandardFont */ .pa4(fontFamily, (redactionAnnotation.fontSize) * 72 / 96);
        redactAnnotation.textAlignment = this.getPdfTextAlignment(redactionAnnotation.textAlign.toString().toLowerCase());
        var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
        lineBorder.width = redactionAnnotation.thickness;
        lineBorder.style = this.getBorderStyle(redactionAnnotation.borderStyle);
        lineBorder.dash = redactionAnnotation.borderDashArray;
        redactAnnotation.border = lineBorder;
        redactAnnotation.rotationAngle = this.getRotateAngle(redactionAnnotation.rotateAngle);
        if (boundsCollection.length > 0) {
            // Don't need to set bounds explicitly for text markup annotation
            var boundArrayCollection = [];
            for (var i = 0; i < boundsCollection.length; i++) {
                var _a = boundsCollection[parseInt(i.toString(), 10)], x = _a.x, y = _a.y, width_1 = _a.width, height_1 = _a.height;
                if (x !== 0 && y !== 0 && width_1 !== 0 && height_1 !== 0) {
                    boundArrayCollection.push({ x: x, y: y, width: width_1, height: height_1 });
                }
            }
            redactAnnotation.boundsCollection = boundArrayCollection;
        }
        var dateValue;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.modifiedDate) && !isNaN(Date.parse(redactionAnnotation.modifiedDate))) {
            dateValue = new Date(Date.parse(redactionAnnotation.modifiedDate));
            redactAnnotation.modifiedDate = dateValue;
        }
        var commentsDetails = redactionAnnotation.comments;
        if (commentsDetails.length > 0) {
            for (var i = 0; i < commentsDetails.length; i++) {
                redactAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], redactAnnotation.bounds));
            }
        }
        var reviewDetails = redactionAnnotation.review;
        redactAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, redactAnnotation.bounds));
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.isCloudShape) && redactionAnnotation.isCloudShape) {
            var borderEffect = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffect */ .s2r();
            borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
            borderEffect.intensity = redactionAnnotation.cloudIntensity;
            var rectDifferences = JSON.parse(redactionAnnotation.rectangleDifference);
            if (rectDifferences && rectDifferences.length > 0) {
                var rd = this.getRDValues(rectDifferences);
                redactAnnotation._dictionary.update('RD', rd);
            }
        }
        this.preserveIsLockProperty(redactionAnnotation, redactAnnotation);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.customData)) {
            redactAnnotation.setValues('CustomData', JSON.stringify(redactionAnnotation.customData));
        }
        if (redactionAnnotation.allowedInteractions && redactionAnnotation['allowedInteractions'] != null) {
            redactAnnotation.setValues('AllowedInteractions', JSON.stringify(redactionAnnotation['allowedInteractions']));
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.annotType)) {
            redactAnnotation.setValues('RedactionType', (redactionAnnotation.annotType));
        }
        if (redactionAnnotation.originalName) {
            redactAnnotation.name = redactionAnnotation.originalName;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.isPrint)) {
            redactAnnotation._dictionary.set('IsPrint', redactionAnnotation.isPrint);
        }
        redactAnnotation.setAppearance(true);
        page.annotations.add(redactAnnotation);
        if (isSpecificExport) {
            return redactAnnotation;
        }
    };
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @param {boolean} canRedact - canRedact
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.updateRedact = function (details, page, canRedact) {
        var redactionAnnotation = details;
        var pageNo = parseInt(redactionAnnotation['pageNumber'].toString(), 10);
        var annotationIndex = parseInt(redactionAnnotation['annotationIndex'].toString(), 10);
        var annotation;
        var pdfAnnotations = page.annotations;
        var matchedAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex &&
            item.pageIndex === pageNo; });
        for (var i = 0; i < pdfAnnotations.count; i++) {
            var currentAnnotation = page.annotations.at(i);
            if (currentAnnotation._dictionary.objId === matchedAnnotation.annotation._dictionary.objId) {
                annotation = currentAnnotation;
                break;
            }
        }
        var isLock = this.checkAnnotationLock(redactionAnnotation);
        var bounds = JSON.parse(redactionAnnotation.bounds);
        var left;
        var top;
        var width;
        var height;
        // const bounds: {[key: string]: number}[] = JSON.parse(markupAnnotation.bounds);
        var boundsCollection = [];
        if (bounds.length > 1) {
            for (var i = 0; i < bounds.length; i++) {
                var bound = bounds[parseInt(i.toString(), 10)];
                var cropValues_2 = this.getCropBoxValue(page, true);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bound['left']) || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bound['x'])) {
                    var left_2 = bound['left'] ? bound['left'] : bound['x'];
                    var top_10 = bound['top'] ? bound['top'] : bound['y'];
                    boundsCollection.push(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(cropValues_2.x + this.convertPixelToPoint(left_2), cropValues_2.y + this.convertPixelToPoint(top_10), Object.prototype.hasOwnProperty.call(bound, 'width') ? this.convertPixelToPoint(bound['width']) : 0, Object.prototype.hasOwnProperty.call(bound, 'height') ? this.convertPixelToPoint(bound['height']) : 0));
                }
            }
            left = this.convertPixelToPoint(boundsCollection[0].left);
            top = this.convertPixelToPoint(boundsCollection[0].top);
            width = this.convertPixelToPoint(boundsCollection[0].width);
            height = this.convertPixelToPoint(boundsCollection[0].height);
        }
        else {
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.width)) {
                bounds = bounds[0];
            }
            left = this.convertPixelToPoint(bounds.left);
            top = this.convertPixelToPoint(bounds.top);
            width = this.convertPixelToPoint(bounds.width);
            height = this.convertPixelToPoint(bounds.height);
        }
        var cropValues = this.getCropBoxValue(page, false);
        var cropX = 0;
        var cropY = 0;
        if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        if (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRedactionAnnotation */ .Nbd) {
            var redactAnnotation = annotation;
            if (boundsCollection.length > 0) {
                redactAnnotation.bounds = {
                    x: boundsCollection[0].x, y: boundsCollection[0].y,
                    width: boundsCollection[0].width, height: boundsCollection[0].height
                };
            }
            else {
                redactAnnotation.bounds = {
                    x: cropX + left, y: cropY + top,
                    width: width, height: height
                };
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.note)) {
                redactAnnotation.text = redactionAnnotation.note.toString();
            }
            redactAnnotation.author = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.author) &&
                redactionAnnotation.author.toString() !== '' ? redactionAnnotation.author.toString() : 'Guest';
            redactAnnotation._dictionary.set('NM', redactionAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.subject)) {
                redactAnnotation.subject = redactionAnnotation.subject.toString();
            }
            // Redaction-specific properties
            redactAnnotation.opacity = canRedact ? 1 : redactionAnnotation.markerOpacity;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.fillColor)) {
                var fillColor = JSON.parse(redactionAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    redactAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    redactAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    redactAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.markerFillColor)) {
                var markerFillColor = JSON.parse(redactionAnnotation.markerFillColor);
                if (!this.isTransparentColor(markerFillColor)) {
                    var innerColor = { r: markerFillColor.r, g: markerFillColor.g, b: markerFillColor.b };
                    redactAnnotation.appearanceFillColor = innerColor;
                }
                if (markerFillColor.a < 1 && markerFillColor.a > 0) {
                    redactAnnotation._dictionary.update('FillOpacity', markerFillColor.a);
                    markerFillColor.a = 1;
                }
                else {
                    redactAnnotation._dictionary.update('FillOpacity', markerFillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.markerBorderColor) && !canRedact) {
                var markerBorderColor = JSON.parse(redactionAnnotation.markerBorderColor);
                var color = { r: markerBorderColor.r, g: markerBorderColor.g, b: markerBorderColor.b };
                redactAnnotation.borderColor = color;
            }
            redactAnnotation.overlayText = redactionAnnotation.overlayText + ' ';
            redactAnnotation.repeatText = redactionAnnotation.isRepeat;
            // Font properties
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.fontColor)) {
                var fontColor = JSON.parse(redactionAnnotation.fontColor);
                var color = { r: fontColor.r, g: fontColor.g, b: fontColor.b };
                redactAnnotation.textColor = color;
            }
            var fontFamily = this.getFontFamily(redactionAnnotation.fontFamily);
            redactAnnotation.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStandardFont */ .pa4(fontFamily, (redactionAnnotation.fontSize) * 72 / 96);
            redactAnnotation.textAlignment = this.getPdfTextAlignment(redactionAnnotation.textAlign.toString().toLowerCase());
            var lineBorder = redactAnnotation.border;
            lineBorder.width = redactionAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(redactionAnnotation.borderStyle);
            lineBorder.dash = redactionAnnotation.borderDashArray;
            redactAnnotation.border = lineBorder;
            redactAnnotation.rotationAngle = this.getRotateAngle(redactionAnnotation.rotateAngle);
            if (boundsCollection.length > 0) {
                // Don't need to set bounds explicitly for text markup annotation
                var boundArrayCollection = [];
                for (var i = 0; i < boundsCollection.length; i++) {
                    var _a = boundsCollection[parseInt(i.toString(), 10)], x = _a.x, y = _a.y, width_2 = _a.width, height_2 = _a.height;
                    if (x !== 0 && y !== 0 && width_2 !== 0 && height_2 !== 0) {
                        boundArrayCollection.push({ x: x, y: y, width: width_2, height: height_2 });
                    }
                }
                redactAnnotation.boundsCollection = boundArrayCollection;
            }
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.modifiedDate) && !isNaN(Date.parse(redactionAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(redactionAnnotation.modifiedDate));
                redactAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = redactionAnnotation.comments;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                var _loop_2 = function (j) {
                    var detail = commentsDetails.find(function (d) { return d.commentsIndex === j; });
                    if (detail && detail.commentStatus === 'ExistingModified') {
                        this_2.updateCommentsCollection(detail, redactAnnotation.comments.at(j), redactAnnotation.bounds);
                    }
                };
                var this_2 = this;
                // Step 1: Update existing comments
                for (var j = 0; j < redactAnnotation.comments.count; j++) {
                    _loop_2(j);
                }
                // Step 2: Remove comments not present in commentsDetails
                for (var j = redactAnnotation.comments.count - 1; j >= 0; j--) {
                    if (!validIndices.includes(j)) {
                        redactAnnotation.comments.removeAt(j);
                    }
                }
                // Step 3: Add new comments
                for (var _i = 0, commentsDetails_7 = commentsDetails; _i < commentsDetails_7.length; _i++) {
                    var detail = commentsDetails_7[_i];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        redactAnnotation.comments.add(this.addCommentsCollection(detail, redactAnnotation.bounds));
                    }
                }
            }
            var reviewDetails = redactionAnnotation.review;
            this.updateReviewCollections(redactAnnotation, reviewDetails, redactAnnotation.bounds);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.isCloudShape) && redactionAnnotation.isCloudShape) {
                var borderEffect = redactAnnotation._borderEffect;
                borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                borderEffect.intensity = redactionAnnotation.cloudIntensity;
                var rectDifferences = JSON.parse(redactionAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    redactAnnotation._dictionary.update('RD', rd);
                }
            }
            this.preserveIsLockProperty(redactionAnnotation, redactAnnotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.customData)) {
                redactAnnotation.setValues('CustomData', JSON.stringify(redactionAnnotation.customData));
            }
            if (redactionAnnotation.allowedInteractions && redactionAnnotation['allowedInteractions'] != null) {
                redactAnnotation.setValues('AllowedInteractions', JSON.stringify(redactionAnnotation['allowedInteractions']));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.annotType)) {
                redactAnnotation.setValues('RedactionType', (redactionAnnotation.annotType));
            }
            if (this.shouldRegenerateAppearance(redactionAnnotation)) {
                redactAnnotation.setAppearance(true);
            }
            redactAnnotation._dictionary._updated = true;
        }
    };
    /**
     * @private
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @param {boolean} isSpecificExport - export specific annotation
     * @returns {PdfInkAnnotation} - returns ink annotation
     */
    AnnotationRenderer.prototype.saveInkSignature = function (details, page, isSpecificExport) {
        var inkSignatureAnnotation = details;
        var bounds = JSON.parse(inkSignatureAnnotation.bounds);
        var stampObjects = JSON.parse(inkSignatureAnnotation.data.toString());
        var rotationAngle = this.getInkRotateAngle(page.rotation.toString());
        var left = this.convertPixelToPoint(bounds.x);
        var top = this.convertPixelToPoint(bounds.y);
        var width = this.convertPixelToPoint(bounds.width);
        var height = this.convertPixelToPoint(bounds.height);
        width = width > 0 ? width : 1;
        height = height > 0 ? height : 1;
        var opacity = inkSignatureAnnotation.opacity;
        var thickness = parseInt(inkSignatureAnnotation.thickness.toString(), 10);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.strokeColor)) {
            var strokeColor = JSON.parse(inkSignatureAnnotation.strokeColor);
            var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
            inkSignatureAnnotation.color = color;
        }
        var minimumX = -1;
        var minimumY = -1;
        var maximumX = -1;
        var maximumY = -1;
        var drawingPath = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPath */ .Qes();
        for (var p = 0; p < stampObjects.length; p++) {
            var val = stampObjects[parseInt(p.toString(), 10)];
            drawingPath.addLine({ x: val.x, y: val.y }, { x: 0, y: 0 });
        }
        var rotatedPath = this.getRotatedPathForMinMax(drawingPath._points, rotationAngle);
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
        if (newDifferenceX === 0 || isNaN(newDifferenceX)) {
            newDifferenceX = 1;
        }
        if (newDifferenceY === 0 || isNaN(newDifferenceY)) {
            newDifferenceY = 1;
        }
        var linePoints = [];
        var isNewValues = 0;
        if (rotationAngle !== 0) {
            for (var j = 0; j < stampObjects.length; j++) {
                var val = stampObjects[parseInt(j.toString(), 10)];
                var path = val['command'].toString();
                if (path === 'M' && j !== isNewValues) {
                    isNewValues = j;
                    break;
                }
                linePoints.push({ x: (parseFloat(val['x'].toString())), y: (parseFloat(val['y'].toString())) });
            }
            var rotatedPoints = this.getRotatedPath(linePoints, rotationAngle);
            linePoints = [];
            for (var z = 0; z < rotatedPoints._points.length; z += 2) {
                linePoints.push({
                    x: (rotatedPoints._points[parseInt(z.toString(), 10)].x - minimumX) / newDifferenceX + left,
                    y: page.size.height - (rotatedPoints._points[parseInt(z.toString(), 10)].y - minimumY) / newDifferenceY - top
                });
            }
        }
        else {
            for (var j = 0; j < stampObjects.length; j++) {
                var val = stampObjects[parseInt(j.toString(), 10)];
                var path = val['command'].toString();
                if (path === 'M' && j !== isNewValues) {
                    isNewValues = j;
                    break;
                }
                var newX = ((val.y - minimumY) / newDifferenceY);
                linePoints.push({ x: ((val.x - minimumX) / newDifferenceX) + left, y: page.size.height - newX - top });
            }
        }
        var colors = { r: inkSignatureAnnotation.color.r, g: inkSignatureAnnotation.color.g,
            b: inkSignatureAnnotation.color.b };
        var inkAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfInkAnnotation */ .WBW({ x: left, y: top, width: width, height: height }, linePoints);
        var bound = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw();
        bound = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(inkAnnotation.bounds.x, (page.size.height - (inkAnnotation.bounds.y + inkAnnotation.bounds.height)), inkAnnotation.bounds.width, inkAnnotation.bounds.height);
        inkAnnotation.bounds = bound;
        inkAnnotation.color = colors;
        linePoints = [];
        if (isNewValues > 0) {
            if (rotationAngle !== 0) {
                var pathCollection = [];
                for (var i = isNewValues; i < stampObjects.length; i++) {
                    var val = stampObjects[parseInt(i.toString(), 10)];
                    var path = val['command'].toString();
                    if (path === 'M' && i !== isNewValues) {
                        pathCollection.push(linePoints);
                        linePoints = [];
                    }
                    linePoints.push({ x: val['x'], y: val['y'] });
                }
                if (linePoints.length > 0) {
                    pathCollection.push(linePoints);
                }
                for (var g = 0; g < pathCollection.length; g++) {
                    var graphicsPoints = [];
                    var pointsCollections = pathCollection[parseInt(g.toString(), 10)];
                    if (pointsCollections.length > 0) {
                        var rotatedPoints = this.getRotatedPath(pointsCollections, rotationAngle);
                        for (var z = 0; z < rotatedPoints._points.length; z += 2) {
                            graphicsPoints.push({
                                x: (rotatedPoints._points[parseInt(z.toString(), 10)].x - minimumX) / newDifferenceX + left,
                                y: page.size.height - (rotatedPoints._points[parseInt(z.toString(), 10)].y - minimumY) /
                                    newDifferenceY - top
                            });
                        }
                        inkAnnotation.inkPointsCollection.push(graphicsPoints);
                    }
                    graphicsPoints = [];
                }
            }
            else {
                for (var i = isNewValues; i < stampObjects.length; i++) {
                    var val = stampObjects[parseInt(i.toString(), 10)];
                    var path = val['command'].toString();
                    if (path === 'M' && i !== isNewValues) {
                        inkAnnotation.inkPointsCollection.push(linePoints);
                        linePoints = [];
                    }
                    var newX = ((val['y'] - minimumY) / newDifferenceY);
                    linePoints.push({ x: (val['x'] - minimumX) / newDifferenceX + left, y: page.size.height - newX - top });
                }
                if (linePoints.length > 0) {
                    inkAnnotation.inkPointsCollection.push(linePoints);
                }
            }
        }
        var isLock = this.checkAnnotationLock(inkSignatureAnnotation);
        inkAnnotation.author = inkSignatureAnnotation.author && inkSignatureAnnotation.author.toString();
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.subject) && inkSignatureAnnotation.subject !== '') {
            inkAnnotation.subject = inkSignatureAnnotation.subject.toString();
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.note)) {
            inkAnnotation.text = inkSignatureAnnotation.note.toString();
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.notes)) {
            inkAnnotation.text = inkSignatureAnnotation.notes.toString();
        }
        var dateValue;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.modifiedDate) && !isNaN(Date.parse(inkSignatureAnnotation.modifiedDate))) {
            dateValue = new Date(Date.parse(inkSignatureAnnotation.modifiedDate));
            inkAnnotation.modifiedDate = dateValue;
        }
        var reviewDetails = inkSignatureAnnotation.review;
        inkAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, inkAnnotation.bounds));
        var commentsDetails = inkSignatureAnnotation.comments;
        if (commentsDetails.length > 0) {
            for (var i = 0; i < commentsDetails.length; i++) {
                inkAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], inkAnnotation.bounds));
            }
        }
        this.preserveIsLockProperty(inkSignatureAnnotation, inkAnnotation);
        inkAnnotation.border.width = thickness;
        inkAnnotation.opacity = opacity;
        inkAnnotation._isEnableControlPoints = false;
        inkAnnotation._dictionary.set('NM', inkSignatureAnnotation.annotName.toString());
        inkAnnotation.rotationAngle = this.getRotateAngle(inkSignatureAnnotation.rotationAngle);
        if (inkSignatureAnnotation.allowedInteractions && inkSignatureAnnotation.allowedInteractions != null) {
            inkAnnotation.setValues('AllowedInteractions', JSON.stringify(inkSignatureAnnotation.allowedInteractions));
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.customData)) {
            inkAnnotation.setValues('CustomData', JSON.stringify(inkSignatureAnnotation.customData));
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.annotationSelectorSettings) && inkSignatureAnnotation['annotationSelectorSettings'] != null) {
            inkAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(inkSignatureAnnotation['annotationSelectorSettings']));
        }
        if (inkSignatureAnnotation.originalName) {
            inkAnnotation.name = inkSignatureAnnotation.originalName;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.isPrint)) {
            inkAnnotation._dictionary.set('IsPrint', inkSignatureAnnotation.isPrint);
        }
        // R-18 / Phase 3: Persist the Freehand Highlight marker. When the
        // in-memory ink annotation object carries enableInkHighlight = true
        // (set by addInk / updateAddAnnotationDetails), write the IT
        // (Intent) entry to the PDF annotation dictionary. The marker
        // survives Save → Export → Import → Reload and is used by
        // loadInkAnnotation (Phase 3) to restore enableInkHighlight on the
        // in-memory object on the next load. Mirrors the existing
        // setValues('CustomData'|'AllowedInteractions'|'AnnotationSelectorSettings',
        // …) pattern above.
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.enableInkHighlight) &&
            inkSignatureAnnotation.enableInkHighlight) {
            inkAnnotation._dictionary.update('IT', new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT('InkHighlight'));
        }
        inkAnnotation.setAppearance(true);
        page.annotations.add(inkAnnotation);
        if (isSpecificExport) {
            return inkAnnotation;
        }
        return inkSignatureAnnotation;
    };
    /**
     * @private
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @returns {void}
     */
    AnnotationRenderer.prototype.updateInkSignature = function (details, page) {
        var inkSignatureAnnotation = details;
        var pageNo = inkSignatureAnnotation['pageNumber']
            ? parseInt(inkSignatureAnnotation['pageNumber'].toString(), 10)
            : parseInt(inkSignatureAnnotation['pageIndex'].toString(), 10);
        var annotationIndex = parseInt(inkSignatureAnnotation['annotationIndex'].toString(), 10);
        var annotation;
        var pdfAnnotations = page.annotations;
        var matchedAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex &&
            item.pageIndex === pageNo; });
        for (var i = 0; i < pdfAnnotations.count; i++) {
            var currentAnnotation = page.annotations.at(i);
            if (currentAnnotation._dictionary.objId === matchedAnnotation.annotation._dictionary.objId) {
                annotation = currentAnnotation;
                break;
            }
        }
        var bounds = JSON.parse(inkSignatureAnnotation.bounds);
        var stampObjects = JSON.parse(inkSignatureAnnotation.data.toString());
        var rotationAngle = this.getInkRotateAngle(page.rotation.toString());
        var left = this.convertPixelToPoint(bounds.x);
        var top = this.convertPixelToPoint(bounds.y);
        var width = this.convertPixelToPoint(bounds.width);
        var height = this.convertPixelToPoint(bounds.height);
        width = width > 0 ? width : 1;
        height = height > 0 ? height : 1;
        var opacity = inkSignatureAnnotation.opacity;
        var thickness = parseInt(inkSignatureAnnotation.thickness.toString(), 10);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.strokeColor)) {
            var strokeColor = JSON.parse(inkSignatureAnnotation.strokeColor);
            var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
            inkSignatureAnnotation.color = color;
        }
        var minimumX = -1;
        var minimumY = -1;
        var maximumX = -1;
        var maximumY = -1;
        var drawingPath = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPath */ .Qes();
        for (var p = 0; p < stampObjects.length; p++) {
            var val = stampObjects[parseInt(p.toString(), 10)];
            drawingPath.addLine({ x: val.x, y: val.y }, { x: 0, y: 0 });
        }
        var rotatedPath = this.getRotatedPathForMinMax(drawingPath._points, rotationAngle);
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
        if (newDifferenceX === 0 || isNaN(newDifferenceX)) {
            newDifferenceX = 1;
        }
        if (newDifferenceY === 0 || isNaN(newDifferenceY)) {
            newDifferenceY = 1;
        }
        var linePoints = [];
        var isNewValues = 0;
        var segments = [];
        var currentSegment = [];
        if (rotationAngle !== 0) {
            for (var j = 0; j < stampObjects.length; j++) {
                var val = stampObjects[parseInt(j.toString(), 10)];
                var path = val['command'].toString();
                if (path === 'M' && currentSegment.length > 0) {
                    segments.push(currentSegment);
                    currentSegment = [];
                }
                currentSegment.push(val);
                linePoints.push({ x: (parseFloat(val['x'].toString())), y: (parseFloat(val['y'].toString())) });
            }
            if (currentSegment.length > 0) {
                segments.push(currentSegment);
            }
            var rotatedPoints = this.getRotatedPath(linePoints, rotationAngle);
            linePoints = [];
            for (var z = 0; z < rotatedPoints._points.length; z += 2) {
                linePoints.push({
                    x: (rotatedPoints._points[parseInt(z.toString(), 10)].x - minimumX) / newDifferenceX + left,
                    y: page.size.height - (rotatedPoints._points[parseInt(z.toString(), 10)].y - minimumY) / newDifferenceY - top
                });
            }
        }
        else {
            for (var j = 0; j < stampObjects.length; j++) {
                var val = stampObjects[parseInt(j.toString(), 10)];
                var path = val['command'].toString();
                if (path === 'M' && currentSegment.length > 0) {
                    segments.push(currentSegment);
                    currentSegment = [];
                }
                currentSegment.push(val);
                var newX = ((val.y - minimumY) / newDifferenceY);
                linePoints.push({ x: (val.x - minimumX) / newDifferenceX + left, y: page.size.height - newX - top });
            }
            if (currentSegment.length > 0) {
                segments.push(currentSegment);
            }
        }
        var colors = { r: inkSignatureAnnotation.color.r, g: inkSignatureAnnotation.color.g,
            b: inkSignatureAnnotation.color.b };
        if (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfInkAnnotation */ .WBW) {
            var inkAnnotation = annotation;
            inkAnnotation.color = colors;
            var newBounds = { x: left, y: top, width: width, height: height };
            // Calculate ink points collection from segments
            var newInkPoints = this.buildInkPointsCollection(segments, rotationAngle, minimumX, minimumY, newDifferenceX, newDifferenceY, left, top, page.size.height);
            // Check if geometry has changed (bounds, drawing data, rotation)
            var geometryChanged = this.hasInkAnnotationGeometryChanged(inkAnnotation, newBounds, page.rotation, newInkPoints);
            if (geometryChanged) {
                inkAnnotation.bounds = newBounds;
                // Clear existing stroke data in place to avoid duplicate rendering
                inkAnnotation._points = [];
                if (inkAnnotation.inkPointsCollection) {
                    inkAnnotation.inkPointsCollection.length = 0;
                }
                // Apply new ink points collection
                inkAnnotation.inkPointsCollection = newInkPoints;
            }
            var isLock = this.checkAnnotationLock(inkSignatureAnnotation);
            inkAnnotation.author = inkSignatureAnnotation.author && inkSignatureAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.subject) && inkSignatureAnnotation.subject !== '') {
                inkAnnotation.subject = inkSignatureAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.note)) {
                inkAnnotation.text = inkSignatureAnnotation.note.toString();
            }
            else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.notes)) {
                inkAnnotation.text = inkSignatureAnnotation.notes.toString();
            }
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.modifiedDate) && !isNaN(Date.parse(inkSignatureAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(inkSignatureAnnotation.modifiedDate));
                inkAnnotation.modifiedDate = dateValue;
            }
            var reviewDetails = inkSignatureAnnotation.review;
            this.updateReviewCollections(inkAnnotation, reviewDetails, inkAnnotation.bounds);
            var commentsDetails = inkSignatureAnnotation.comments;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(inkAnnotation.comments, commentsDetails, inkAnnotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(inkAnnotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _i = 0, commentsDetails_8 = commentsDetails; _i < commentsDetails_8.length; _i++) {
                    var detail = commentsDetails_8[_i];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        inkAnnotation.comments.add(this.addCommentsCollection(detail, inkAnnotation.bounds));
                    }
                }
            }
            this.preserveIsLockProperty(inkSignatureAnnotation, inkAnnotation);
            inkAnnotation.border.width = thickness;
            inkAnnotation.opacity = opacity;
            inkAnnotation._isEnableControlPoints = false;
            inkAnnotation._dictionary.set('NM', inkSignatureAnnotation.annotName.toString());
            inkAnnotation.rotationAngle = this.getRotateAngle(inkSignatureAnnotation.rotationAngle);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.customData)) {
                inkAnnotation.setValues('CustomData', JSON.stringify(inkSignatureAnnotation.customData));
            }
            // R-18 / Phase 3: Update path — keep the IT (Intent) marker in sync
            // with the in-memory enableInkHighlight flag. Mirrors the save path in
            // saveInkSignature. Without this, updating an existing Freehand
            // Highlight (e.g. dragging the bounds, changing color) would drop
            // the marker and the annotation would silently degrade to plain Ink
            // on the next Save → Reload cycle.
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkSignatureAnnotation.enableInkHighlight) &&
                inkSignatureAnnotation.enableInkHighlight) {
                inkAnnotation._dictionary.update('IT', new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT('InkHighlight'));
            }
            if (this.shouldRegenerateAppearance(inkSignatureAnnotation)) {
                inkAnnotation.setAppearance(true);
            }
            inkAnnotation._dictionary._updated = true;
        }
    };
    AnnotationRenderer.prototype.buildInkPointsCollection = function (segments, rotationAngle, minimumX, minimumY, newDifferenceX, newDifferenceY, left, top, pageHeight) {
        // Calculates ink points collection from segments based on rotation angle.
        // Builds a collection of point arrays representing individual strokes.
        var newInkPoints = [];
        for (var s = 0; s < segments.length; s++) {
            var segment = segments[s];
            if (!segment || segment.length < 2) {
                continue;
            }
            if (rotationAngle !== 0) {
                var pointArray = [];
                for (var i = 0; i < segment.length; i++) {
                    var val = segment[i];
                    if (!val || val.x === undefined || val.y === undefined) {
                        continue;
                    }
                    pointArray.push({
                        x: parseFloat(val.x),
                        y: parseFloat(val.y)
                    });
                }
                if (pointArray.length < 2) {
                    continue;
                }
                var rotatedPoints = this.getRotatedPath(pointArray, rotationAngle);
                if (!rotatedPoints || !rotatedPoints._points) {
                    continue;
                }
                var graphicsPoints = [];
                for (var z = 0; z < rotatedPoints._points.length; z += 2) {
                    var pt = rotatedPoints._points[z];
                    if (!pt || pt.x === undefined || pt.y === undefined) {
                        continue;
                    }
                    graphicsPoints.push({
                        x: (pt.x - minimumX) / newDifferenceX + left,
                        y: pageHeight - (pt.y - minimumY) / newDifferenceY - top
                    });
                }
                if (graphicsPoints.length >= 2) {
                    newInkPoints.push(graphicsPoints);
                }
            }
            else {
                var graphicsPoints = [];
                for (var i = 0; i < segment.length; i++) {
                    var val = segment[i];
                    if (!val || val.x === undefined || val.y === undefined) {
                        continue;
                    }
                    var newX = ((val.y - minimumY) / newDifferenceY);
                    graphicsPoints.push({
                        x: (val.x - minimumX) / newDifferenceX + left,
                        y: pageHeight - newX - top
                    });
                }
                if (graphicsPoints.length >= 2) {
                    newInkPoints.push(graphicsPoints);
                }
            }
        }
        return newInkPoints;
    };
    AnnotationRenderer.prototype.hasInkAnnotationGeometryChanged = function (inkAnnotation, newBounds, pageRotation, newInkPoints) {
        // Compares ink annotation bounds, rotation, and drawing data to determine if geometry has changed.
        // Compare bounds
        var currentBounds = inkAnnotation.bounds;
        var boundsChanged = Math.abs(currentBounds.x - newBounds.x) > 0 ||
            Math.abs(currentBounds.y - newBounds.y) > 0 ||
            Math.abs(currentBounds.width - newBounds.width) > 0 ||
            Math.abs(currentBounds.height - newBounds.height) > 0;
        if (boundsChanged) {
            return true;
        }
        // If rotation angle changed, geometry is effectively changed
        var newRotationAngle = this.getInkRotateAngle(pageRotation.toString());
        if (Math.abs(inkAnnotation.rotationAngle - newRotationAngle) > 0) {
            return true;
        }
        // Check if ink points collection has changed - detects erasing and point modifications
        if (newInkPoints !== undefined && newInkPoints !== null) {
            var newPointsLength = newInkPoints.length;
            // Get existing ink points collection length (number of strokes)
            var existingPointsLength = 0;
            if (inkAnnotation.inkPointsCollection && inkAnnotation.inkPointsCollection.length > 0) {
                existingPointsLength = inkAnnotation.inkPointsCollection.length;
            }
            // If stroke count changed, geometry has changed (indicates erasing or new strokes)
            if (newPointsLength !== existingPointsLength) {
                return true;
            }
            else if (newPointsLength === existingPointsLength && newPointsLength > 0) {
                // If stroke count is the same, compare the sub-array lengths (points per stroke)
                // This detects when points are erased from individual strokes
                for (var i = 0; i < newPointsLength; i++) {
                    var newSubArrayLength = newInkPoints[parseInt(i.toString(), 10)].length;
                    var existingSubArrayLength = inkAnnotation.inkPointsCollection[parseInt(i.toString(), 10)].length;
                    if (newSubArrayLength !== existingSubArrayLength) {
                        return true;
                    }
                }
            }
        }
        return false;
    };
    /**
     * @private
     * @param {number[]} linePoints - points
     * @param {number} rotationAngle - rotateAngle
     * @returns {PdfPath} - graphicsPath
     */
    AnnotationRenderer.prototype.getRotatedPath = function (linePoints, rotationAngle) {
        var docPath = this.getRotatedPoints(linePoints, rotationAngle);
        var graphicsPath = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPath */ .Qes();
        for (var j = 0; j < docPath.points.length; j += 2) {
            graphicsPath.addLine({ x: docPath.points[parseInt(j.toString(), 10)][0], y: docPath.points[parseInt(j.toString(), 10)][1] }, { x: docPath.points[parseInt((j + 1).toString(), 10)][0], y: docPath.points[j + 1][1] });
        }
        return graphicsPath;
    };
    AnnotationRenderer.prototype.getRotationMatrix = function (angleInDegrees) {
        var angleInRadians = angleInDegrees * (Math.PI / 180);
        var cosTheta = Math.cos(angleInRadians);
        var sinTheta = Math.sin(angleInRadians);
        return [
            [cosTheta, -sinTheta, 0],
            [sinTheta, cosTheta, 0],
            [0, 0, 1]
        ];
    };
    AnnotationRenderer.prototype.getRotatedPoints = function (pointsCollection, rotationAngle) {
        var graphicsPath = new Path();
        for (var j = 0; j < pointsCollection.length; j++) {
            graphicsPath.moveTo(pointsCollection[parseInt(j.toString(), 10)].x, pointsCollection[parseInt((j).toString(), 10)].y);
            graphicsPath.lineTo(0, 0);
        }
        var rotationMatrix = this.getRotationMatrix(rotationAngle);
        graphicsPath.transform(rotationMatrix);
        return graphicsPath;
    };
    /**
     * Rotates a path based on the provided points collection and rotation angle.
     * @param {Point[]} pointsCollection - The collection of points to be rotated.
     * @param {number} rotationAngle - The angle to rotate the points, in degrees.
     * @returns {Path} - The rotated graphics path.
     * @private
     */
    AnnotationRenderer.prototype.getRotatedPathForMinMax = function (pointsCollection, rotationAngle) {
        var graphicsPath = new Path();
        for (var j = 0; j < pointsCollection.length; j += 2) {
            graphicsPath.moveTo(pointsCollection[parseInt(j.toString(), 10)].x, pointsCollection[parseInt(j.toString(), 10)].y);
            graphicsPath.lineTo(pointsCollection[parseInt((j + 1).toString(), 10)].x, pointsCollection[parseInt((j + 1).toString(), 10)].y);
        }
        var rotationMatrix = this.getRotationMatrix(rotationAngle);
        graphicsPath.transform(rotationMatrix);
        return graphicsPath;
    };
    /**
     * @param {any} details -details
     * @param {PdfDocument} loadedDocument - loadedDocument
     * @param {boolean} isSpecificExport - export specific sticky notes annotation
     * @private
     * @returns {any} - returns textmarkup annotation
     */
    AnnotationRenderer.prototype.addTextMarkup = function (details, loadedDocument, isSpecificExport) {
        var markupAnnotation = details;
        var pageNo = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation['pageNumber']) ? parseInt(markupAnnotation['pageNumber'].toString(), 10)
            : parseInt(markupAnnotation['pageIndex'].toString(), 10);
        var page = loadedDocument.getPage(pageNo);
        var annotationtypes = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotation */ .p$B();
        switch (markupAnnotation.textMarkupAnnotationType.toString()) {
            case 'Highlight':
                annotationtypes.textMarkupType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.highlight;
                break;
            case 'Strikethrough':
                annotationtypes.textMarkupType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.strikeOut;
                break;
            case 'Underline':
                annotationtypes.textMarkupType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.underline;
                break;
            case 'Squiggly':
                annotationtypes.textMarkupType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.squiggly;
                break;
        }
        var bounds = JSON.parse(markupAnnotation.bounds);
        var boundsCollection = [];
        for (var i = 0; i < bounds.length; i++) {
            var bound = bounds[parseInt(i.toString(), 10)];
            var cropValues = this.getCropBoxValue(page, true);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bound['left'])) {
                boundsCollection.push(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(cropValues.x + this.convertPixelToPoint(bound['left']), cropValues.y + this.convertPixelToPoint(bound['top']), Object.prototype.hasOwnProperty.call(bound, 'width') ? this.convertPixelToPoint(bound['width']) : 0, Object.prototype.hasOwnProperty.call(bound, 'height') ? this.convertPixelToPoint(bound['height']) : 0));
            }
        }
        var annotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotation */ .p$B(null, { x: 0, y: 0, width: 0, height: 0 });
        if (boundsCollection.length > 0) {
            annotation.bounds = { x: boundsCollection[0].x, y: boundsCollection[0].y,
                width: boundsCollection[0].width, height: boundsCollection[0].height };
        }
        annotation.textMarkupType = annotationtypes.textMarkupType;
        var isLock = this.checkAnnotationLock(markupAnnotation);
        annotation.author = markupAnnotation.author && markupAnnotation.author.toString();
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.subject) && markupAnnotation.subject !== '') {
            annotation.subject = markupAnnotation.subject.toString();
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.note)) {
            annotation.text = markupAnnotation.note.toString();
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.annotationRotation)) {
            annotation.rotateAngle = this.getRotateAngle(markupAnnotation.annotationRotation);
        }
        var dateValue;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.modifiedDate) && !isNaN(Date.parse(markupAnnotation.modifiedDate))) {
            dateValue = new Date(Date.parse(markupAnnotation.modifiedDate));
            annotation.modifiedDate = dateValue;
        }
        annotation._dictionary.set('NM', markupAnnotation.annotName.toString());
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.color)) {
            var annotColor = JSON.parse(markupAnnotation.color);
            var color = { r: annotColor.r, g: annotColor.g, b: annotColor.b };
            annotation.color = color;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.opacity)) {
            annotation.opacity = markupAnnotation.opacity;
        }
        if (boundsCollection.length > 0) {
            // Don't need to set bounds explicitly for text markup annotation
            var boundArrayCollection = [];
            for (var i = 0; i < boundsCollection.length; i++) {
                var _a = boundsCollection[parseInt(i.toString(), 10)], x = _a.x, y = _a.y, width = _a.width, height = _a.height;
                if (x !== 0 && y !== 0 && width !== 0 && height !== 0) {
                    boundArrayCollection.push({ x: x, y: y, width: width, height: height });
                }
            }
            annotation.boundsCollection = boundArrayCollection;
        }
        var commentsDetails = markupAnnotation.comments;
        if (commentsDetails.length > 0) {
            for (var i = 0; i < commentsDetails.length; i++) {
                annotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], annotation.bounds));
            }
        }
        var reviewDetails = markupAnnotation.review;
        annotation.reviewHistory.add(this.addReviewCollections(reviewDetails, annotation.bounds));
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.color)) {
            var annotColor = JSON.parse(markupAnnotation.color);
            var color = { r: annotColor.r, g: annotColor.g, b: annotColor.b };
            annotation.textMarkUpColor = color;
        }
        this.preserveIsLockProperty(markupAnnotation, annotation);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.customData)) {
            annotation.setValues('CustomData', JSON.stringify(markupAnnotation.customData));
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.allowedInteractions)) {
            annotation.setValues('AllowedInteractions', JSON.stringify(markupAnnotation.allowedInteractions));
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.textMarkupContent)) {
            annotation._dictionary.set('TextMarkupContent', markupAnnotation.textMarkupContent.toString());
        }
        if (markupAnnotation.originalName) {
            annotation.name = markupAnnotation.originalName;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.isPrint)) {
            annotation._dictionary.set('IsPrint', markupAnnotation.isPrint);
        }
        if (this.shouldRegenerateAppearance(markupAnnotation)) {
            annotation.setAppearance(true);
        }
        page.annotations.add(annotation);
        if (isSpecificExport) {
            return annotation;
        }
    };
    /**
     * @param {any} details -details
     * @param {PdfDocument} loadedDocument - loadedDocument
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.updateTextMarkup = function (details, loadedDocument) {
        var markupAnnotation = details;
        var pageNo = parseInt(markupAnnotation['pageNumber'].toString(), 10);
        var annotationIndex = parseInt(markupAnnotation['annotationIndex'].toString(), 10);
        var page = loadedDocument.getPage(pageNo);
        var pdfAnnotations = page.annotations;
        var matchedAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex &&
            item.pageIndex === pageNo; });
        var annotationtypes;
        for (var i = 0; i < pdfAnnotations.count; i++) {
            var currentAnnotation = page.annotations.at(i);
            if (currentAnnotation._dictionary.objId === matchedAnnotation.annotation._dictionary.objId) {
                annotationtypes = currentAnnotation;
                break;
            }
        }
        if (annotationtypes instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotation */ .p$B) {
            switch (markupAnnotation.textMarkupAnnotationType.toString()) {
                case 'Highlight':
                    annotationtypes.textMarkupType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.highlight;
                    break;
                case 'Strikethrough':
                    annotationtypes.textMarkupType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.strikeOut;
                    break;
                case 'Underline':
                    annotationtypes.textMarkupType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.underline;
                    break;
                case 'Squiggly':
                    annotationtypes.textMarkupType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.squiggly;
                    break;
            }
            var bounds = JSON.parse(markupAnnotation.bounds);
            var boundsCollection = [];
            for (var i = 0; i < bounds.length; i++) {
                var bound = bounds[parseInt(i.toString(), 10)];
                var cropValues = this.getCropBoxValue(page, true);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bound['left'])) {
                    boundsCollection.push(new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(cropValues.x + this.convertPixelToPoint(bound['left']), cropValues.y + this.convertPixelToPoint(bound['top']), Object.prototype.hasOwnProperty.call(bound, 'width') ? this.convertPixelToPoint(bound['width']) : 0, Object.prototype.hasOwnProperty.call(bound, 'height') ? this.convertPixelToPoint(bound['height']) : 0));
                }
            }
            var annotation = annotationtypes;
            if (boundsCollection.length > 0) {
                annotation.bounds = {
                    x: boundsCollection[0].x, y: boundsCollection[0].y,
                    width: boundsCollection[0].width, height: boundsCollection[0].height
                };
            }
            annotation.textMarkupType = annotationtypes.textMarkupType;
            var isLock = markupAnnotation.annotationSettings.isLock;
            annotation.author = markupAnnotation.author && markupAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.subject) && markupAnnotation.subject !== '') {
                annotation.subject = markupAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.note)) {
                annotation.text = markupAnnotation.note.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.annotationRotation)) {
                annotation.rotateAngle = this.getRotateAngle(markupAnnotation.annotationRotation);
            }
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.modifiedDate) && !isNaN(Date.parse(markupAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(markupAnnotation.modifiedDate));
                annotation.modifiedDate = dateValue;
            }
            annotation._dictionary.set('NM', markupAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.color)) {
                var annotColor = JSON.parse(markupAnnotation.color);
                var color = { r: annotColor.r, g: annotColor.g, b: annotColor.b };
                annotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.opacity)) {
                annotation.opacity = markupAnnotation.opacity;
            }
            if (boundsCollection.length > 0) {
                // Don't need to set bounds explicitly for text markup annotation
                var boundArrayCollection = [];
                for (var i = 0; i < boundsCollection.length; i++) {
                    var _a = boundsCollection[parseInt(i.toString(), 10)], x = _a.x, y = _a.y, width = _a.width, height = _a.height;
                    if (x !== 0 && y !== 0 && width !== 0 && height !== 0) {
                        boundArrayCollection.push({ x: x, y: y, width: width, height: height });
                    }
                }
                annotation.boundsCollection = boundArrayCollection;
            }
            var commentsDetails = markupAnnotation.comments;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(annotation.comments, commentsDetails, annotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(annotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _i = 0, commentsDetails_9 = commentsDetails; _i < commentsDetails_9.length; _i++) {
                    var detail = commentsDetails_9[_i];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        annotation.comments.add(this.addCommentsCollection(detail, annotation.bounds));
                    }
                }
            }
            var reviewDetails = markupAnnotation.review;
            this.updateReviewCollections(annotation, reviewDetails, annotation.bounds);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.color)) {
                var annotColor = JSON.parse(markupAnnotation.color);
                var color = { r: annotColor.r, g: annotColor.g, b: annotColor.b };
                annotation.textMarkUpColor = color;
            }
            this.preserveIsLockProperty(markupAnnotation, annotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.customData)) {
                annotation.setValues('CustomData', JSON.stringify(markupAnnotation.customData));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.allowedInteractions)) {
                annotation.setValues('AllowedInteractions', JSON.stringify(markupAnnotation.allowedInteractions));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.textMarkupContent)) {
                annotation._dictionary.set('TextMarkupContent', markupAnnotation.textMarkupContent.toString());
            }
            if (this.shouldRegenerateAppearance(markupAnnotation)) {
                annotation.setAppearance(true);
            }
            annotation._dictionary._updated = true;
        }
    };
    /**
     * @private
     * @param {PdfPage} page - page
     * @param {boolean} isPath - path
     * @returns {PointBase} - points
     */
    AnnotationRenderer.prototype.getCropBoxValue = function (page, isPath) {
        var cropBoxX = 0;
        var cropBoxY = 0;
        if (page != null) {
            cropBoxX = !isPath ? page.cropBox[0] : 0;
            cropBoxY = !isPath ? page.cropBox[1] : 0;
        }
        return { x: cropBoxX, y: cropBoxY };
    };
    AnnotationRenderer.prototype.getBothCropBoxValue = function (page) {
        var cropBoxX = page.cropBox[0];
        var cropBoxY = page.cropBox[1];
        return [cropBoxX, cropBoxY];
    };
    AnnotationRenderer.prototype.preserveIsLockProperty = function (annotation, annotPDF) {
        var isLock = this.checkAnnotationLock(annotation);
        var isPrint = false;
        var isCommentLock = false;
        if (annotation.isCommentLock && annotation['isCommentLock'] !== null) {
            isCommentLock = Boolean(annotation['isCommentLock'].toString());
        }
        if (annotation.isPrint && annotation['isPrint'] !== null) {
            isPrint = Boolean(annotation['isPrint'].toString());
        }
        if ((!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotation.isLocked) && annotation.isLocked) || isLock) {
            isLock = true;
        }
        if (isLock && isCommentLock && isPrint) {
            annotPDF.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.locked | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.readOnly;
        }
        else if (isLock && isCommentLock) {
            annotPDF.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.locked | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.readOnly;
        }
        else if (isLock && isPrint) {
            annotPDF.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.locked | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print;
        }
        else if (isCommentLock && isPrint) {
            annotPDF.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.readOnly;
        }
        else if (isLock) {
            annotPDF.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.locked;
        }
        else if (isCommentLock) {
            annotPDF.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.readOnly;
        }
        else {
            annotPDF.flags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print;
        }
    };
    /**
     * @private
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @param {boolean} isSpecificExport - It describes about export specific annotation
     * @returns {any} - returns stamp annotation
     */
    AnnotationRenderer.prototype.addCustomStampAnnotation = function (details, page, isSpecificExport) {
        var stampAnnotation = details;
        var bounds = JSON.parse(stampAnnotation.bounds);
        var pageNo = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation['pageNumber']) ? parseInt(stampAnnotation['pageNumber'].toString(), 10) : parseInt(stampAnnotation['pageIndex'].toString(), 10);
        var cropValues = this.getCropBoxValue(page, false);
        var left = 0;
        var top = 0;
        var lastStampAnnotation = null;
        var graphics = page.graphics;
        var isTemplate = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.template) && (stampAnnotation.template !== '')) ? true : false;
        if (Object.prototype.hasOwnProperty.call(stampAnnotation, 'wrapperBounds') && !isTemplate) {
            var wrapperBounds = stampAnnotation.wrapperBounds;
            var boundsXY = this.calculateBoundsXY(wrapperBounds, bounds, pageNo, page);
            left = boundsXY.x;
            top = boundsXY.y;
        }
        else {
            left = this.convertPixelToPoint(bounds.left);
            top = this.convertPixelToPoint(bounds.top);
        }
        var cropX = 0;
        var cropY = 0;
        if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        left += cropX;
        top += cropY;
        var width = this.convertPixelToPoint(bounds.width);
        var height = this.convertPixelToPoint(bounds.height);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.stampAnnotationType) && (stampAnnotation.stampAnnotationType === 'image') && (stampAnnotation.stampAnnotationPath !== ' ') && !isTemplate) {
            if (page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle90 || page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle270) {
                width = this.convertPixelToPoint((bounds.height));
                height = this.convertPixelToPoint((bounds.width));
            }
        }
        var opacity = stampAnnotation.opacity;
        var rotateAngle = stampAnnotation.rotateAngle;
        var isLock = false;
        if (Object.prototype.hasOwnProperty.call(stampAnnotation, 'annotationSettings') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.annotationSettings)) {
            var annotationSettings = stampAnnotation.annotationSettings;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotationSettings.isLock)) {
                isLock = annotationSettings.isLock;
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.stampAnnotationType) && (stampAnnotation.stampAnnotationType === 'image') && (stampAnnotation.stampAnnotationPath !== ' ') || isTemplate) {
            var rubberStampAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotation */ .tLx({ x: left, y: top, width: width, height: height });
            page.annotations.add(rubberStampAnnotation);
            lastStampAnnotation = rubberStampAnnotation;
            if (isTemplate) {
                var appearance = rubberStampAnnotation.appearance.normal;
                var dictionary = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfDictionary */ .sPi(page._crossReference);
                var state = appearance.graphics.save();
                appearance.graphics.setTransparency(opacity);
                var template = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTemplate */ .Twz(stampAnnotation.template, dictionary._crossReference);
                template._isExported = true;
                template._appearance = stampAnnotation.template;
                template._crossReference = dictionary._crossReference;
                template._size = { width: stampAnnotation.templateSize.width, height: stampAnnotation.templateSize.height };
                var bounds_1 = { x: 0, y: 0, width: width, height: height };
                appearance.graphics.drawTemplate(template, bounds_1);
                appearance.graphics.restore(state);
            }
            else {
                if (stampAnnotation && stampAnnotation['stampAnnotationPath'] && stampAnnotation['stampAnnotationPath'].toString() !== '') {
                    var imageUrl = (stampAnnotation['stampAnnotationPath'].toString()).split(',')[1];
                    var bytes = (0,_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._decode */ .e2D)(imageUrl, false);
                    var bitmap = void 0;
                    if (bytes && bytes.length > 2 && ((bytes[0] === 255 && bytes[1] === 216) || (bytes[0] === 137 && bytes[1] === 80 &&
                        bytes[2] === 78 && bytes[3] === 71 && bytes[4] === 13 && bytes[5] === 10 && bytes[6] === 26 && bytes[7] === 10))) {
                        bitmap = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBitmap */ .evC(bytes);
                        var appearance = rubberStampAnnotation.appearance.normal;
                        var state = appearance.graphics.save();
                        appearance.graphics.setTransparency(opacity);
                        var bounds_2 = {
                            x: 0,
                            y: 0,
                            width: width,
                            height: height
                        };
                        appearance.graphics.drawImage(bitmap, bounds_2);
                        appearance.graphics.restore(state);
                    }
                    else {
                        var appearance = rubberStampAnnotation.appearance;
                        var filterAnnot = this.pdfViewerBase.pngData.filter(function (nameStamp) { return nameStamp.name === stampAnnotation.annotName; });
                        var dictionary = filterAnnot[0]._dictionary.get('AP');
                        var pngDictionary = dictionary.get('N');
                        appearance.normal = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTemplate */ .Twz(pngDictionary, page._crossReference);
                    }
                    rubberStampAnnotation.rotationAngle = 0;
                    this.setRotateAngle(this.getRubberStampRotateAngle(page.rotation, rotateAngle), rubberStampAnnotation);
                }
            }
            rubberStampAnnotation.opacity = opacity;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.note)) {
                rubberStampAnnotation.text = stampAnnotation.note.toString();
            }
            rubberStampAnnotation._dictionary.set('NM', stampAnnotation.annotName.toString());
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.modifiedDate) && !isNaN(Date.parse(stampAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(stampAnnotation.modifiedDate));
                rubberStampAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = stampAnnotation.comments;
            if (commentsDetails.length > 0) {
                for (var i = 0; i < commentsDetails.length; i++) {
                    rubberStampAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], rubberStampAnnotation.bounds));
                }
            }
            var reviewDetails = stampAnnotation.review;
            rubberStampAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, rubberStampAnnotation.bounds));
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.author) && stampAnnotation.author) {
                rubberStampAnnotation.author = stampAnnotation.author.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.subject) && stampAnnotation.subject) {
                rubberStampAnnotation.subject = stampAnnotation.subject.toString();
            }
            this.preserveIsLockProperty(stampAnnotation, rubberStampAnnotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.allowedInteractions) && stampAnnotation.allowedInteractions !== 'null') {
                rubberStampAnnotation.setValues('AllowedInteractions', JSON.stringify(stampAnnotation.allowedInteractions));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.customData)) {
                rubberStampAnnotation.setValues('CustomData', JSON.stringify(stampAnnotation.customData));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.annotationSelectorSettings) && stampAnnotation['annotationSelectorSettings'] != null) {
                rubberStampAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(stampAnnotation['annotationSelectorSettings']));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.icon)) {
                rubberStampAnnotation.setValues('iconName', stampAnnotation.icon);
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.isPrint)) {
                rubberStampAnnotation._dictionary.set('IsPrint', stampAnnotation.isPrint);
            }
        }
        else {
            var icon = stampAnnotation.icon.toString();
            var stampColor = stampAnnotation.stampFillcolor.toString();
            var fillColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.fillColor) ? stampAnnotation.fillColor.toString() : '#192760';
            var isDynamic = stampAnnotation.isDynamicStamp.toString();
            var textBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBrush */ .Dc1({ r: 0, g: 0, b: 0 });
            var colors = void 0;
            if (fillColor === '#192760') {
                colors = { r: 25, g: 39, b: 96 };
            }
            else if (fillColor === '#516c30') {
                colors = { r: 81, g: 108, b: 48 };
            }
            else if (fillColor === '#8a251a') {
                colors = { r: 138, g: 37, b: 26 };
            }
            textBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBrush */ .Dc1(colors);
            var stampBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBrush */ .Dc1({ r: 0, g: 0, b: 0 });
            var stampcolors = void 0;
            if (stampColor === '#e6eddf') {
                stampcolors = { r: 230, g: 237, b: 223 };
            }
            else if (stampColor === '#f6dedd') {
                stampcolors = { r: 246, g: 222, b: 221 };
            }
            else if (stampColor === '#dce3ef') {
                stampcolors = { r: 220, g: 227, b: 239 };
            }
            textBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBrush */ .Dc1(colors);
            stampBrush = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBrush */ .Dc1(stampcolors);
            var pens = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPen */ .QjQ(colors, 1);
            var rectangle = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(left, top, width, height);
            if (page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle90 || page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle270) {
                rectangle = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(left, top, height, width);
            }
            var rubberStampAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotation */ .tLx;
            rubberStampAnnotation.bounds = rectangle;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.subject) && stampAnnotation.subject) {
                rubberStampAnnotation.subject = stampAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.note)) {
                rubberStampAnnotation.text = stampAnnotation.note.toString();
            }
            rubberStampAnnotation._dictionary.set('NM', stampAnnotation.annotName.toString());
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.modifiedDate) && !isNaN(Date.parse(stampAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(stampAnnotation.modifiedDate));
                rubberStampAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = stampAnnotation.comments;
            if (commentsDetails.length > 0) {
                for (var i = 0; i < commentsDetails.length; i++) {
                    rubberStampAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], rubberStampAnnotation.bounds));
                }
            }
            var reviewDetails = stampAnnotation.review;
            rubberStampAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, rubberStampAnnotation.bounds));
            var isIconExists = false;
            if (isDynamic !== 'true') {
                isIconExists = this.getIconName(stampAnnotation, icon, rubberStampAnnotation);
            }
            var graphicsPath = void 0;
            if (icon.trim() === 'Accepted' || icon.trim() === 'Rejected') {
                graphicsPath = this.drawStampAsPath(stampAnnotation.stampAnnotationPath, rubberStampAnnotation, textBrush, stampBrush);
            }
            else if (isIconExists) {
                if (page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle90 || page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle270) {
                    rubberStampAnnotation.bounds = rectangle;
                }
                rubberStampAnnotation.rotationAngle = 0;
                this.setRotateAngle(this.getRubberStampRotateAngle(page.rotation, rotateAngle), rubberStampAnnotation);
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.modifiedDate) && !isNaN(Date.parse(stampAnnotation.modifiedDate))) {
                var dateValue_1;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.modifiedDate) && !isNaN(Date.parse(stampAnnotation.modifiedDate))) {
                    dateValue_1 = new Date(Date.parse(stampAnnotation.modifiedDate));
                    rubberStampAnnotation.modifiedDate = dateValue_1;
                }
            }
            rubberStampAnnotation.opacity = opacity;
            rubberStampAnnotation.author = stampAnnotation.author && stampAnnotation.author.toString();
            this.preserveIsLockProperty(stampAnnotation, rubberStampAnnotation);
            if (stampAnnotation.allowedInteractions && stampAnnotation['allowedInteractions'] !== 'null') {
                rubberStampAnnotation.setValues('AllowedInteractions', JSON.stringify(stampAnnotation.allowedInteractions));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.customData)) {
                rubberStampAnnotation.setValues('CustomData', JSON.stringify(stampAnnotation.customData));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.annotationSelectorSettings) && stampAnnotation['annotationSelectorSettings'] != null) {
                rubberStampAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(stampAnnotation['annotationSelectorSettings']));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.rotateAngle)) {
                rubberStampAnnotation.setValues('rotateAngle', stampAnnotation.rotateAngle.toString());
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.icon)) {
                rubberStampAnnotation.setValues('iconName', stampAnnotation.icon.toString());
            }
            if (stampAnnotation.originalName) {
                rubberStampAnnotation.name = stampAnnotation.originalName;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.isPrint)) {
                rubberStampAnnotation._dictionary.set('IsPrint', stampAnnotation.isPrint);
            }
            page.annotations.add(rubberStampAnnotation);
            lastStampAnnotation = rubberStampAnnotation;
            if (!isIconExists) {
                var appearance = rubberStampAnnotation.appearance.normal;
                var state = appearance.graphics.save();
                appearance.graphics.setTransparency(opacity);
                var isVectorStamp = icon.trim() === 'Accepted' || icon.trim() === 'Rejected';
                if (!isVectorStamp) {
                    var cornerRadius = Math.min(10, (rectangle.width - 1) / 2, (rectangle.height - 1) / 2);
                    appearance.graphics.drawRoundedRectangle({ x: 0.5, y: 0.5, width: rectangle.width - 1,
                        height: rectangle.height - 1 }, cornerRadius, pens, stampBrush);
                }
                if (isDynamic === 'true') {
                    var text = stampAnnotation.dynamicText.toString();
                    this.renderDynamicStamp(rubberStampAnnotation, icon, text, textBrush, rectangle, pens, page);
                    rubberStampAnnotation._dictionary.set('Name', _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT.get('#23D' + icon.split(' ').join('')));
                }
                else {
                    this.retriveDefaultWidth(icon.trim());
                    this.renderSignHereStamp(rubberStampAnnotation, rectangle, icon, textBrush, page, pens, graphicsPath);
                }
                appearance.graphics.restore(state);
                rubberStampAnnotation.rotationAngle = 0;
                this.setRotateAngle(this.getRubberStampRotateAngle(page.rotation, rotateAngle), rubberStampAnnotation);
            }
        }
        if (isSpecificExport && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lastStampAnnotation)) {
            return lastStampAnnotation;
        }
    };
    /**
     * @private
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @returns {void}
     */
    AnnotationRenderer.prototype.updateCustomStampAnnotation = function (details, page) {
        var stampAnnotation = details;
        var bounds = JSON.parse(stampAnnotation.bounds);
        var pageNo = parseInt(stampAnnotation['pageNumber'].toString(), 10);
        var annotationIndex = parseInt(stampAnnotation['annotationIndex'].toString(), 10);
        var annotation;
        var pdfAnnotations = page.annotations;
        var matchedAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex &&
            item.pageIndex === pageNo; });
        for (var i = 0; i < pdfAnnotations.count; i++) {
            var currentAnnotation = page.annotations.at(i);
            if (currentAnnotation._dictionary.objId === matchedAnnotation.annotation._dictionary.objId) {
                annotation = currentAnnotation;
                break;
            }
        }
        var cropValues = this.getCropBoxValue(page, false);
        var left = 0;
        var top = 0;
        var graphics = page.graphics;
        var isTemplate = (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.template) && (stampAnnotation.template !== '')) ? true : false;
        if (Object.prototype.hasOwnProperty.call(stampAnnotation, 'wrapperBounds') && !isTemplate) {
            var wrapperBounds = stampAnnotation.wrapperBounds;
            var boundsXY = this.calculateBoundsXY(wrapperBounds, bounds, pageNo, page);
            left = boundsXY.x;
            top = boundsXY.y;
        }
        else {
            left = this.convertPixelToPoint(bounds.left);
            top = this.convertPixelToPoint(bounds.top);
        }
        var cropX = 0;
        var cropY = 0;
        if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        left += cropX;
        top += cropY;
        var width = this.convertPixelToPoint(bounds.width);
        var height = this.convertPixelToPoint(bounds.height);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.stampAnnotationType) && (stampAnnotation.stampAnnotationType === 'image') && (stampAnnotation.stampAnnotationPath !== ' ') && !isTemplate) {
            if (page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle90 || page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle270) {
                width = this.convertPixelToPoint((bounds.height));
                height = this.convertPixelToPoint((bounds.width));
            }
        }
        var opacity = stampAnnotation.opacity;
        var rotateAngle = stampAnnotation.rotateAngle;
        var isLock = false;
        if (Object.prototype.hasOwnProperty.call(stampAnnotation, 'annotationSettings') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.annotationSettings)) {
            var annotationSettings = stampAnnotation.annotationSettings;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotationSettings.isLock)) {
                isLock = annotationSettings.isLock;
            }
        }
        if (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotation */ .tLx) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.stampAnnotationType) && (stampAnnotation.stampAnnotationType === 'image') && (stampAnnotation.stampAnnotationPath !== ' ') || isTemplate) {
                var rubberStampAnnotation = annotation;
                rubberStampAnnotation.bounds = { x: left, y: top, width: width, height: height };
                rubberStampAnnotation._dictionary._updated = true;
                rubberStampAnnotation.opacity = opacity;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.note)) {
                    rubberStampAnnotation.text = stampAnnotation.note.toString();
                }
                rubberStampAnnotation._dictionary.set('NM', stampAnnotation.annotName.toString());
                var dateValue = void 0;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.modifiedDate) && !isNaN(Date.parse(stampAnnotation.modifiedDate))) {
                    dateValue = new Date(Date.parse(stampAnnotation.modifiedDate));
                    rubberStampAnnotation.modifiedDate = dateValue;
                }
                var commentsDetails = stampAnnotation.comments;
                if (commentsDetails.length > 0) {
                    var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                    // Step 1: Update existing comments
                    this.updateCommentsRecursively(rubberStampAnnotation.comments, commentsDetails, rubberStampAnnotation.bounds);
                    // Step 2: Remove comments not present in commentsDetails
                    var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                        return detail.annotName;
                    }));
                    this.removeDeletedCommentsRecursively(rubberStampAnnotation.comments, validAnnotNames);
                    // Step 3: Add new comments
                    for (var _i = 0, commentsDetails_10 = commentsDetails; _i < commentsDetails_10.length; _i++) {
                        var detail = commentsDetails_10[_i];
                        if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                            rubberStampAnnotation.comments.add(this.addCommentsCollection(detail, rubberStampAnnotation.bounds));
                        }
                    }
                }
                var reviewDetails = stampAnnotation.review;
                this.updateReviewCollections(rubberStampAnnotation, reviewDetails, rubberStampAnnotation.bounds);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.author) && stampAnnotation.author) {
                    rubberStampAnnotation.author = stampAnnotation.author.toString();
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.subject) && stampAnnotation.subject) {
                    rubberStampAnnotation.subject = stampAnnotation.subject.toString();
                }
                this.preserveIsLockProperty(stampAnnotation, rubberStampAnnotation);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.customData)) {
                    rubberStampAnnotation.setValues('CustomData', JSON.stringify(stampAnnotation.customData));
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(stampAnnotation.icon)) {
                    rubberStampAnnotation.setValues('iconName', stampAnnotation.icon);
                }
            }
        }
    };
    AnnotationRenderer.prototype.setRotateAngle = function (rotateAngle, annot) {
        if (rotateAngle !== annot.rotate) {
            if (rotateAngle < 0) {
                rotateAngle = 360 + rotateAngle;
            }
            if (rotateAngle >= 360) {
                rotateAngle = 360 - rotateAngle;
            }
            annot._dictionary.update('Rotate', rotateAngle);
        }
    };
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @param {boolean} isSpecificExport - export specific measure annotation
     * @private
     * @returns {any} - returns measure annotation
     */
    AnnotationRenderer.prototype.addMeasure = function (details, page, isSpecificExport) {
        var measureShapeAnnotation = details;
        var lastAnnotation = null;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.shapeAnnotationType) && measureShapeAnnotation.shapeAnnotationType === 'Line') {
            var points = JSON.parse(measureShapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var startPoint = { x: linePoints[0].x, y: linePoints[0].y };
            var endPoint = { x: linePoints[1].x, y: linePoints[1].y };
            var lineAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineAnnotation */ ._rs(startPoint, endPoint);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.note)) {
                lineAnnotation.text = measureShapeAnnotation.note.toString();
            }
            lineAnnotation.author = measureShapeAnnotation.author && measureShapeAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.subject)) {
                lineAnnotation.subject = measureShapeAnnotation.subject.toString();
            }
            lineAnnotation.lineIntent = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineIntent */ .tUK.lineDimension;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.annotName)) {
                lineAnnotation.name = measureShapeAnnotation.annotName.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(measureShapeAnnotation.strokeColor);
                lineAnnotation.color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(measureShapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    lineAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    lineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    lineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.opacity)) {
                lineAnnotation.opacity = measureShapeAnnotation.opacity;
            }
            var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
            lineBorder.width = measureShapeAnnotation.thickness;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderStyle) && measureShapeAnnotation.borderStyle !== '') {
                lineBorder.style = this.getBorderStyle(measureShapeAnnotation.borderStyle);
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderDashArray)) {
                lineBorder.dash = measureShapeAnnotation.borderDashArray;
            }
            lineAnnotation.border = lineBorder;
            lineAnnotation.rotationAngle = this.getRotateAngle(measureShapeAnnotation.rotateAngle);
            lineAnnotation.lineEndingStyle.begin = this.getLineEndingStyle(measureShapeAnnotation.lineHeadStart);
            lineAnnotation.lineEndingStyle.end = this.getLineEndingStyle(measureShapeAnnotation.lineHeadEnd);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.modifiedDate) && !isNaN(Date.parse(measureShapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(measureShapeAnnotation.modifiedDate));
                lineAnnotation.modifiedDate = dateValue;
            }
            lineAnnotation.caption.type = this.getCaptionType(measureShapeAnnotation.captionPosition);
            var hasUniCode = /[\u0600-\u06FF]/.test(lineAnnotation.text);
            lineAnnotation.caption.cap = !hasUniCode && measureShapeAnnotation.caption;
            lineAnnotation.leaderExt = this.convertPixelToPoint(measureShapeAnnotation.leaderLength);
            lineAnnotation.leaderLine = this.convertPixelToPoint(measureShapeAnnotation.leaderLineExtension);
            var commentsDetails = measureShapeAnnotation.comments;
            var bounds = JSON.parse(measureShapeAnnotation.bounds);
            lineAnnotation.bounds = bounds;
            lineAnnotation.bounds.x = bounds.left;
            lineAnnotation.bounds.y = bounds.top;
            if (commentsDetails.length > 0) {
                for (var i = 0; i < commentsDetails.length; i++) {
                    lineAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], lineAnnotation.bounds));
                }
            }
            var reviewDetails = measureShapeAnnotation.review;
            lineAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, lineAnnotation.bounds));
            lineAnnotation._dictionary.update('LLO', measureShapeAnnotation.leaderLineOffset);
            this.preserveIsLockProperty(measureShapeAnnotation, lineAnnotation);
            var measureDetail = JSON.parse(measureShapeAnnotation.calibrate);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail)) {
                lineAnnotation._dictionary.set('Measure', this.setMeasureDictionary(measureDetail));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.customData)) {
                lineAnnotation.setValues('CustomData', JSON.stringify(measureShapeAnnotation.customData));
            }
            if (measureShapeAnnotation.allowedInteractions && measureShapeAnnotation['allowedInteractions'] != null) {
                lineAnnotation.setValues('AllowedInteractions', JSON.stringify(measureShapeAnnotation['allowedInteractions']));
            }
            if (measureShapeAnnotation.annotationSelectorSettings && measureShapeAnnotation['annotationSelectorSettings'] != null) {
                lineAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(measureShapeAnnotation['annotationSelectorSettings']));
            }
            if (measureShapeAnnotation.originalName) {
                lineAnnotation.name = measureShapeAnnotation.originalName;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.isPrint)) {
                lineAnnotation._dictionary.set('IsPrint', measureShapeAnnotation.isPrint);
            }
            lineAnnotation.setAppearance(true);
            page.annotations.add(lineAnnotation);
            lastAnnotation = lineAnnotation;
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.shapeAnnotationType) && measureShapeAnnotation.shapeAnnotationType === 'Polyline') {
            var points = JSON.parse(measureShapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var polylineAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolyLineAnnotation */ .Cs$(linePoints);
            polylineAnnotation.author = measureShapeAnnotation.author && measureShapeAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.note)) {
                polylineAnnotation.text = measureShapeAnnotation.note.toString();
            }
            polylineAnnotation._dictionary.set('NM', measureShapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.subject)) {
                polylineAnnotation.subject = measureShapeAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(measureShapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                polylineAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(measureShapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    polylineAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    polylineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    polylineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.opacity)) {
                polylineAnnotation.opacity = measureShapeAnnotation.opacity;
            }
            var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
            lineBorder.width = measureShapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(measureShapeAnnotation.borderStyle);
            lineBorder.dash = measureShapeAnnotation.borderDashArray;
            polylineAnnotation.border = lineBorder;
            polylineAnnotation.rotationAngle = this.getRotateAngle(measureShapeAnnotation.rotateAngle);
            polylineAnnotation.beginLineStyle = this.getLineEndingStyle(measureShapeAnnotation.lineHeadStart);
            polylineAnnotation.endLineStyle = this.getLineEndingStyle(measureShapeAnnotation.lineHeadEnd);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.modifiedDate) && !isNaN(Date.parse(measureShapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(measureShapeAnnotation.modifiedDate));
                polylineAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = measureShapeAnnotation.comments;
            var bounds = JSON.parse(measureShapeAnnotation.bounds);
            polylineAnnotation.bounds = bounds;
            polylineAnnotation.bounds.x = bounds.left;
            polylineAnnotation.bounds.y = bounds.top;
            if (commentsDetails.length > 0) {
                for (var i = 0; i < commentsDetails.length; i++) {
                    polylineAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], polylineAnnotation.bounds));
                }
            }
            polylineAnnotation.lineExtension = this.convertPixelToPoint(measureShapeAnnotation.leaderLength);
            var reviewDetails = measureShapeAnnotation.review;
            polylineAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, polylineAnnotation.bounds));
            polylineAnnotation._dictionary.set('IT', _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT.get(measureShapeAnnotation.indent.toString()));
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderStyle) && measureShapeAnnotation.borderStyle === 'Cloud') {
                var dictionary = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfDictionary */ .sPi(page._crossReference);
                dictionary.update('S', _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT.get('C'));
                dictionary.update('I', measureShapeAnnotation.cloudIntensity);
                polylineAnnotation._dictionary.update('BE', dictionary);
                var rectDifferences = JSON.parse(measureShapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    polylineAnnotation._dictionary.update('RD', rd);
                }
            }
            this.preserveIsLockProperty(measureShapeAnnotation, polylineAnnotation);
            var measureDetail = JSON.parse(measureShapeAnnotation.calibrate);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail)) {
                polylineAnnotation._dictionary.set('Measure', this.setMeasureDictionary(measureDetail));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.customData)) {
                polylineAnnotation.setValues('CustomData', JSON.stringify(measureShapeAnnotation.customData));
            }
            if (measureShapeAnnotation.allowedInteractions && measureShapeAnnotation['allowedInteractions'] !== null) {
                polylineAnnotation.setValues('AllowedInteractions', JSON.stringify(measureShapeAnnotation['allowedInteractions']));
            }
            if (measureShapeAnnotation.annotationSelectorSettings && measureShapeAnnotation['annotationSelectorSettings'] != null) {
                polylineAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(measureShapeAnnotation['annotationSelectorSettings']));
            }
            if (measureShapeAnnotation.originalName) {
                polylineAnnotation.name = measureShapeAnnotation.originalName;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.isPrint)) {
                polylineAnnotation._dictionary.set('IsPrint', measureShapeAnnotation.isPrint);
            }
            polylineAnnotation.setAppearance(true);
            page.annotations.add(polylineAnnotation);
            lastAnnotation = polylineAnnotation;
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.shapeAnnotationType) && (measureShapeAnnotation.shapeAnnotationType === 'Polyline') && (measureShapeAnnotation.shapeAnnotationType === 'PolygonRadius') || (measureShapeAnnotation.shapeAnnotationType === 'Circle')) {
            var circleMeasurementAnnotation = this.addCircleMeasurementAnnotation(measureShapeAnnotation, page);
            if (measureShapeAnnotation.originalName) {
                circleMeasurementAnnotation.name = measureShapeAnnotation.originalName;
            }
            page.annotations.add(circleMeasurementAnnotation);
            lastAnnotation = circleMeasurementAnnotation;
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.shapeAnnotationType) && (measureShapeAnnotation.shapeAnnotationType === 'Polygon') && measureShapeAnnotation.indent !== 'PolygonRadius') {
            var points = JSON.parse(measureShapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var polygonAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolygonAnnotation */ .SGn(linePoints);
            polygonAnnotation.author = measureShapeAnnotation.author && measureShapeAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.note)) {
                polygonAnnotation.text = measureShapeAnnotation.note.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.annotName)) {
                polygonAnnotation.name = measureShapeAnnotation.annotName.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.subject)) {
                polygonAnnotation.subject = measureShapeAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(measureShapeAnnotation.strokeColor);
                polygonAnnotation.color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(measureShapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    polygonAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    polygonAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    polygonAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.opacity)) {
                polygonAnnotation.opacity = measureShapeAnnotation.opacity;
            }
            var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
            lineBorder.width = measureShapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(measureShapeAnnotation.borderStyle);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderDashArray)) {
                lineBorder.dash = measureShapeAnnotation.borderDashArray;
            }
            polygonAnnotation.border = lineBorder;
            polygonAnnotation._dictionary.update('IT', _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT.get(measureShapeAnnotation.indent.toString()));
            polygonAnnotation.rotationAngle = this.getRotateAngle(measureShapeAnnotation.rotateAngle);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.modifiedDate) && !isNaN(Date.parse(measureShapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(measureShapeAnnotation.modifiedDate));
                polygonAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = measureShapeAnnotation.comments;
            var bounds = JSON.parse(measureShapeAnnotation.bounds);
            polygonAnnotation.bounds = bounds;
            polygonAnnotation.bounds.x = bounds.left;
            polygonAnnotation.bounds.y = bounds.top;
            if (commentsDetails.length > 0) {
                for (var i = 0; i < commentsDetails.length; i++) {
                    polygonAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], polygonAnnotation.bounds));
                }
            }
            polygonAnnotation.lineExtension = this.convertPixelToPoint(measureShapeAnnotation.leaderLength);
            var reviewDetails = measureShapeAnnotation.review;
            polygonAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, polygonAnnotation.bounds));
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderStyle) && measureShapeAnnotation.borderStyle === 'Cloud') {
                polygonAnnotation.borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                polygonAnnotation.borderEffect.intensity = measureShapeAnnotation['cloudIntensity'];
                var rectDifferences = JSON.parse(measureShapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    polygonAnnotation._dictionary.update('RD', rd);
                }
            }
            this.preserveIsLockProperty(measureShapeAnnotation, polygonAnnotation);
            var measureDetail = JSON.parse(measureShapeAnnotation.calibrate);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail)) {
                polygonAnnotation._dictionary.set('Measure', this.setMeasureDictionary(measureDetail));
                if (measureShapeAnnotation['indent'] === 'PolygonVolume' && Object.prototype.hasOwnProperty.call(measureDetail, 'depth')) {
                    polygonAnnotation._dictionary.update('Depth', measureDetail['depth']);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.customData)) {
                polygonAnnotation.setValues('CustomData', JSON.stringify(measureShapeAnnotation.customData));
            }
            if (measureShapeAnnotation.allowedInteractions && measureShapeAnnotation['allowedInteractions'] != null) {
                polygonAnnotation.setValues('AllowedInteractions', JSON.stringify(measureShapeAnnotation['allowedInteractions']));
            }
            if (measureShapeAnnotation.annotationSelectorSettings && measureShapeAnnotation['annotationSelectorSettings'] != null) {
                polygonAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(measureShapeAnnotation['annotationSelectorSettings']));
            }
            if (measureShapeAnnotation.originalName) {
                polygonAnnotation.name = measureShapeAnnotation.originalName;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.isPrint)) {
                polygonAnnotation._dictionary.set('IsPrint', measureShapeAnnotation.isPrint);
            }
            polygonAnnotation.setAppearance(true);
            page.annotations.add(polygonAnnotation);
            lastAnnotation = polygonAnnotation;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.enableShapeLabel) && measureShapeAnnotation.enableShapeLabel) {
            this.addLabelToAnnotations(measureShapeAnnotation, page);
        }
        if (isSpecificExport && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lastAnnotation)) {
            return lastAnnotation;
        }
    };
    /**
     * @param {any} annot - annotation details
     * @param {PdfPage} page - page
     * @returns {void}
     */
    AnnotationRenderer.prototype.addLabelToAnnotations = function (annot, page) {
        var labelBounds = JSON.parse(annot.labelBounds.toString());
        var left = this.convertPixelToPoint(labelBounds.left);
        var top = this.convertPixelToPoint(labelBounds.top);
        if (annot.shapeAnnotationType === 'Line') {
            top = top - 5;
        }
        var labelWidth = this.convertPixelToPoint(labelBounds.width);
        var labelHeight = this.convertPixelToPoint(labelBounds.height);
        var annotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFreeTextAnnotation */ .Bik({ x: left, y: top, width: labelWidth, height: labelHeight });
        annotation.author = annot.author;
        var dateValue;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annot.modifiedDate) && !isNaN(Date.parse(annot.modifiedDate))) {
            dateValue = new Date(Date.parse(annot.modifiedDate));
            annotation.modifiedDate = dateValue;
        }
        annotation._dictionary.set('NM', annot.annotName.toString() + 'freeText');
        annotation.lineEndingStyle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.openArrow;
        annotation.annotationIntent = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationIntent */ .k4e.freeTextTypeWriter;
        var fontSize = 0;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annot.fontSize)) {
            fontSize = parseFloat(annot.fontSize);
        }
        fontSize = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontSize) && !isNaN(fontSize) && fontSize > 0 ? fontSize : 16;
        var fontFamily = this.getFontFamily(annot.fontFamily);
        var fontJson = {};
        var fontStyle = this.getFontStyle(fontJson);
        var modifiedFontSize = this.convertPixelToPoint(fontSize);
        annotation.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStandardFont */ .pa4(fontFamily, modifiedFontSize, fontStyle);
        annotation.subject = 'Text Box';
        annotation.text = '';
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annot.labelContent)) {
            if (annot.labelContent.toString() !== null) {
                annotation.text = annot.labelContent.toString();
            }
        }
        annotation.rotationAngle = this.getRotateAngle(annot.rotateAngle);
        annotation.border = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
        if (Object.prototype.hasOwnProperty.call(annot, 'thickness')) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annot.thickness)) {
                var thickness = parseInt(annot.thickness.toString(), 10);
                annotation.border.width = thickness;
            }
        }
        annotation.opacity = 1.0;
        if (Object.prototype.hasOwnProperty.call(annot, 'opacity')) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annot.opacity)) {
                annotation.opacity = parseFloat(annot.opacity);
            }
        }
        var color = JSON.parse(annot.labelBorderColor);
        var color1 = { r: color.r, g: color.g, b: color.b };
        annotation.borderColor = color1;
        var fillColor = JSON.parse(annot.labelFillColor);
        var color2 = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
        annotation.color = color2;
        var textMarkupColor = JSON.parse(annot.fontColor);
        var color3 = { r: textMarkupColor.r, g: textMarkupColor.g, b: textMarkupColor.b };
        annotation.textMarkUpColor = color3;
        var commentsDetails = annotation.comments;
        if (commentsDetails.length > 0) {
            for (var i = 0; i < commentsDetails.length; i++) {
                annotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], annotation.bounds));
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annot.customData)) {
            annotation.setValues('CustomData', annot.customData);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annot.isPrint)) {
            annotation._dictionary.set('IsPrint', annot.isPrint);
        }
        page.annotations.add(annotation);
    };
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.updateMeasure = function (details, page) {
        var measureShapeAnnotation = details;
        var pageNo = parseInt(measureShapeAnnotation['pageNumber'].toString(), 10);
        var annotationIndex = parseInt(measureShapeAnnotation['annotationIndex'].toString(), 10);
        var annotation;
        var pdfAnnotations = page.annotations;
        var matchedAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex &&
            item.pageIndex === pageNo; });
        for (var i = 0; i < pdfAnnotations.count; i++) {
            var currentAnnotation = page.annotations.at(i);
            if (currentAnnotation._dictionary.objId === matchedAnnotation.annotation._dictionary.objId) {
                annotation = currentAnnotation;
                break;
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.shapeAnnotationType) && measureShapeAnnotation.shapeAnnotationType === 'Line' && (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineAnnotation */ ._rs)) {
            var points = JSON.parse(measureShapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var lineAnnotation = annotation;
            lineAnnotation.linePoints = linePoints;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.note)) {
                lineAnnotation.text = measureShapeAnnotation.note.toString();
            }
            lineAnnotation.author = measureShapeAnnotation.author && measureShapeAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.subject)) {
                lineAnnotation.subject = measureShapeAnnotation.subject.toString();
            }
            lineAnnotation.lineIntent = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineIntent */ .tUK.lineDimension;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.annotName)) {
                lineAnnotation.name = measureShapeAnnotation.annotName.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(measureShapeAnnotation.strokeColor);
                lineAnnotation.color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(measureShapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    lineAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    lineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    lineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.opacity)) {
                lineAnnotation.opacity = measureShapeAnnotation.opacity;
            }
            var lineBorder = lineAnnotation.border;
            lineBorder.width = measureShapeAnnotation.thickness;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderStyle) && measureShapeAnnotation.borderStyle !== '') {
                lineBorder.style = this.getBorderStyle(measureShapeAnnotation.borderStyle);
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderDashArray)) {
                lineBorder.dash = measureShapeAnnotation.borderDashArray;
            }
            lineAnnotation.border = lineBorder;
            lineAnnotation.rotationAngle = this.getRotateAngle(measureShapeAnnotation.rotateAngle);
            lineAnnotation.lineEndingStyle.begin = this.getLineEndingStyle(measureShapeAnnotation.lineHeadStart);
            lineAnnotation.lineEndingStyle.end = this.getLineEndingStyle(measureShapeAnnotation.lineHeadEnd);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.modifiedDate) && !isNaN(Date.parse(measureShapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(measureShapeAnnotation.modifiedDate));
                lineAnnotation.modifiedDate = dateValue;
            }
            lineAnnotation.caption.type = this.getCaptionType(measureShapeAnnotation.captionPosition);
            var hasUniCode = /[\u0600-\u06FF]/.test(lineAnnotation.text);
            lineAnnotation.caption.cap = !hasUniCode && measureShapeAnnotation.caption;
            lineAnnotation.leaderExt = this.convertPixelToPoint(measureShapeAnnotation.leaderLength);
            lineAnnotation.leaderLine = this.convertPixelToPoint(measureShapeAnnotation.leaderLineExtension);
            var commentsDetails = measureShapeAnnotation.comments;
            var bounds = JSON.parse(measureShapeAnnotation.bounds);
            lineAnnotation.bounds.height = bounds.height;
            lineAnnotation.bounds.width = bounds.width;
            lineAnnotation.bounds.x = bounds.left;
            lineAnnotation.bounds.y = bounds.top;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(lineAnnotation.comments, commentsDetails, lineAnnotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(lineAnnotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _i = 0, commentsDetails_11 = commentsDetails; _i < commentsDetails_11.length; _i++) {
                    var detail = commentsDetails_11[_i];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        lineAnnotation.comments.add(this.addCommentsCollection(detail, lineAnnotation.bounds));
                    }
                }
            }
            var reviewDetails = measureShapeAnnotation.review;
            this.updateReviewCollections(lineAnnotation, reviewDetails, lineAnnotation.bounds);
            lineAnnotation._dictionary.update('LLO', measureShapeAnnotation.leaderLineOffset);
            this.preserveIsLockProperty(measureShapeAnnotation, lineAnnotation);
            var measureDetail = JSON.parse(measureShapeAnnotation.calibrate);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail)) {
                lineAnnotation._dictionary.set('Measure', this.setMeasureDictionary(measureDetail));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.customData)) {
                lineAnnotation.setValues('CustomData', JSON.stringify(measureShapeAnnotation.customData));
            }
            if (measureShapeAnnotation.allowedInteractions && measureShapeAnnotation['allowedInteractions'] != null) {
                lineAnnotation.setValues('AllowedInteractions', JSON.stringify(measureShapeAnnotation['allowedInteractions']));
            }
            if (this.shouldRegenerateAppearance(measureShapeAnnotation)) {
                lineAnnotation.setAppearance(true);
            }
            lineAnnotation._dictionary._updated = true;
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.shapeAnnotationType) && measureShapeAnnotation.shapeAnnotationType === 'Polyline' && (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolyLineAnnotation */ .Cs$)) {
            var points = JSON.parse(measureShapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var polylineAnnotation = annotation;
            polylineAnnotation._points = linePoints;
            polylineAnnotation.author = measureShapeAnnotation.author && measureShapeAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.note)) {
                polylineAnnotation.text = measureShapeAnnotation.note.toString();
            }
            polylineAnnotation._dictionary.set('NM', measureShapeAnnotation.annotName.toString());
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.subject)) {
                polylineAnnotation.subject = measureShapeAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(measureShapeAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                polylineAnnotation.color = color;
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(measureShapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    polylineAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    polylineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    polylineAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.opacity)) {
                polylineAnnotation.opacity = measureShapeAnnotation.opacity;
            }
            var lineBorder = polylineAnnotation.border;
            lineBorder.width = measureShapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(measureShapeAnnotation.borderStyle);
            lineBorder.dash = measureShapeAnnotation.borderDashArray;
            polylineAnnotation.border = lineBorder;
            polylineAnnotation.rotationAngle = this.getRotateAngle(measureShapeAnnotation.rotateAngle);
            polylineAnnotation.beginLineStyle = this.getLineEndingStyle(measureShapeAnnotation.lineHeadStart);
            polylineAnnotation.endLineStyle = this.getLineEndingStyle(measureShapeAnnotation.lineHeadEnd);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.modifiedDate) && !isNaN(Date.parse(measureShapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(measureShapeAnnotation.modifiedDate));
                polylineAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = measureShapeAnnotation.comments;
            var bounds = JSON.parse(measureShapeAnnotation.bounds);
            polylineAnnotation.bounds = bounds;
            polylineAnnotation.bounds.x = bounds.left;
            polylineAnnotation.bounds.y = bounds.top;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(polylineAnnotation.comments, commentsDetails, polylineAnnotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(polylineAnnotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _a = 0, commentsDetails_12 = commentsDetails; _a < commentsDetails_12.length; _a++) {
                    var detail = commentsDetails_12[_a];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        polylineAnnotation.comments.add(this.addCommentsCollection(detail, polylineAnnotation.bounds));
                    }
                }
            }
            polylineAnnotation.lineExtension = this.convertPixelToPoint(measureShapeAnnotation.leaderLength);
            var reviewDetails = measureShapeAnnotation.review;
            this.updateReviewCollections(polylineAnnotation, reviewDetails, polylineAnnotation.bounds);
            polylineAnnotation._dictionary.set('IT', _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT.get(measureShapeAnnotation.indent.toString()));
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderStyle) && measureShapeAnnotation.borderStyle === 'Cloud') {
                var dictionary = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfDictionary */ .sPi(page._crossReference);
                dictionary.update('S', _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT.get('C'));
                dictionary.update('I', measureShapeAnnotation.cloudIntensity);
                polylineAnnotation._dictionary.update('BE', dictionary);
                var rectDifferences = JSON.parse(measureShapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    polylineAnnotation._dictionary.update('RD', rd);
                }
            }
            this.preserveIsLockProperty(measureShapeAnnotation, polylineAnnotation);
            var measureDetail = JSON.parse(measureShapeAnnotation.calibrate);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail)) {
                polylineAnnotation._dictionary.set('Measure', this.setMeasureDictionary(measureDetail));
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.customData)) {
                polylineAnnotation.setValues('CustomData', JSON.stringify(measureShapeAnnotation.customData));
            }
            if (measureShapeAnnotation.allowedInteractions && measureShapeAnnotation['allowedInteractions'] !== null) {
                polylineAnnotation.setValues('AllowedInteractions', JSON.stringify(measureShapeAnnotation['allowedInteractions']));
            }
            if (this.shouldRegenerateAppearance(measureShapeAnnotation)) {
                polylineAnnotation.setAppearance(true);
            }
            polylineAnnotation._dictionary._updated = true;
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.shapeAnnotationType) && (measureShapeAnnotation.shapeAnnotationType === 'Polyline') && (measureShapeAnnotation.shapeAnnotationType === 'PolygonRadius') || (measureShapeAnnotation.shapeAnnotationType === 'Circle')) {
            var bounds = JSON.parse(measureShapeAnnotation.bounds);
            var cropValues = this.getCropBoxValue(page, false);
            var left = this.convertPixelToPoint(bounds.left);
            var top_11 = this.convertPixelToPoint(bounds.top);
            var width = this.convertPixelToPoint(bounds.width);
            var height = this.convertPixelToPoint(bounds.height);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.left)) {
                measureShapeAnnotation.bounds.left = 0;
            }
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.top)) {
                measureShapeAnnotation.bounds.top = 0;
            }
            var cropX = 0;
            var cropY = 0;
            if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
                cropX = cropValues.x;
                cropY = cropValues.y;
            }
            if (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfCircleAnnotation */ .OMx) {
                var circleAnnotation = annotation;
                var x = cropX + left;
                var y = cropY + top_11;
                circleAnnotation.bounds = { x: x, y: y, width: width, height: height };
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.note)) {
                    circleAnnotation.text = measureShapeAnnotation.note.toString();
                }
                circleAnnotation.author = measureShapeAnnotation.author && measureShapeAnnotation.author.toString();
                circleAnnotation._dictionary.set('NM', measureShapeAnnotation.annotName.toString());
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.subject)) {
                    circleAnnotation.subject = measureShapeAnnotation.subject.toString();
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.strokeColor)) {
                    var strokeColor = JSON.parse(measureShapeAnnotation.strokeColor);
                    var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                    circleAnnotation.color = color;
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.fillColor)) {
                    var fillColor = JSON.parse(measureShapeAnnotation.fillColor);
                    if (!this.isTransparentColor(fillColor)) {
                        var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                        circleAnnotation.innerColor = innerColor;
                    }
                    if (fillColor.a < 1 && fillColor.a > 0) {
                        circleAnnotation._dictionary.update('FillOpacity', fillColor.a);
                        fillColor.a = 1;
                    }
                    else {
                        circleAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    }
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.opacity)) {
                    circleAnnotation.opacity = measureShapeAnnotation.opacity;
                }
                var lineBorder = circleAnnotation.border;
                lineBorder.width = measureShapeAnnotation.thickness;
                lineBorder.style = this.getBorderStyle(measureShapeAnnotation.borderStyle);
                lineBorder.dash = measureShapeAnnotation.borderDashArray;
                circleAnnotation.border = lineBorder;
                circleAnnotation.rotationAngle = this.getRotateAngle(measureShapeAnnotation.rotateAngle);
                var dateValue = void 0;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.modifiedDate) && !isNaN(Date.parse(measureShapeAnnotation.modifiedDate))) {
                    dateValue = new Date(Date.parse(measureShapeAnnotation.modifiedDate));
                    circleAnnotation.modifiedDate = dateValue;
                }
                var commentsDetails = measureShapeAnnotation.comments;
                if (commentsDetails.length > 0) {
                    var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                    // Step 1: Update existing comments
                    this.updateCommentsRecursively(circleAnnotation.comments, commentsDetails, circleAnnotation.bounds);
                    // Step 2: Remove comments not present in commentsDetails
                    var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                        return detail.annotName;
                    }));
                    this.removeDeletedCommentsRecursively(circleAnnotation.comments, validAnnotNames);
                    // Step 3: Add new comments
                    for (var _b = 0, commentsDetails_13 = commentsDetails; _b < commentsDetails_13.length; _b++) {
                        var detail = commentsDetails_13[_b];
                        if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                            circleAnnotation.comments.add(this.addCommentsCollection(detail, circleAnnotation.bounds));
                        }
                    }
                }
                var reviewDetails = measureShapeAnnotation.review;
                this.updateReviewCollections(circleAnnotation, reviewDetails, circleAnnotation.bounds);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderStyle) && measureShapeAnnotation.borderStyle === 'Cloud') {
                    var borderEffect = circleAnnotation.borderEffect;
                    borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                    borderEffect.intensity = measureShapeAnnotation.cloudIntensity;
                    circleAnnotation.borderEffect = borderEffect;
                    var rectDifferences = JSON.parse(measureShapeAnnotation.rectangleDifference);
                    if (rectDifferences && rectDifferences.length > 0) {
                        var rd = this.getRDValues(rectDifferences);
                        circleAnnotation._dictionary.update('RD', rd);
                    }
                }
                else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(circleAnnotation.borderEffect) &&
                    circleAnnotation.borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                    circleAnnotation.borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.solid;
                }
                this.preserveIsLockProperty(measureShapeAnnotation, circleAnnotation);
                circleAnnotation.measureType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfCircleMeasurementType */ .LqW.radius;
                var measureDetail = JSON.parse(measureShapeAnnotation.calibrate);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail)) {
                    circleAnnotation._dictionary.set('Measure', this.setMeasureDictionary(measureDetail));
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.customData)) {
                    circleAnnotation.setValues('CustomData', JSON.stringify(measureShapeAnnotation.customData));
                }
                if (this.shouldRegenerateAppearance(measureShapeAnnotation)) {
                    circleAnnotation.setAppearance(true);
                }
                circleAnnotation._dictionary._updated = true;
            }
        }
        else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.shapeAnnotationType) && (measureShapeAnnotation.shapeAnnotationType === 'Polygon') && measureShapeAnnotation.indent !== 'PolygonRadius' && (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolygonAnnotation */ .SGn)) {
            var points = JSON.parse(measureShapeAnnotation.vertexPoints);
            var linePoints = this.getSaveVertexPoints(points, page);
            var polygonAnnotation = annotation;
            polygonAnnotation._points = linePoints;
            polygonAnnotation.author = measureShapeAnnotation.author && measureShapeAnnotation.author.toString();
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.note)) {
                polygonAnnotation.text = measureShapeAnnotation.note.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.annotName)) {
                polygonAnnotation.name = measureShapeAnnotation.annotName.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.subject)) {
                polygonAnnotation.subject = measureShapeAnnotation.subject.toString();
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(measureShapeAnnotation.strokeColor);
                polygonAnnotation.color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.fillColor)) {
                var fillColor = JSON.parse(measureShapeAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    polygonAnnotation.innerColor = innerColor;
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    polygonAnnotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    polygonAnnotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.opacity)) {
                polygonAnnotation.opacity = measureShapeAnnotation.opacity;
            }
            var lineBorder = polygonAnnotation.border;
            lineBorder.width = measureShapeAnnotation.thickness;
            lineBorder.style = this.getBorderStyle(measureShapeAnnotation.borderStyle);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderDashArray)) {
                lineBorder.dash = measureShapeAnnotation.borderDashArray;
            }
            polygonAnnotation.border = lineBorder;
            polygonAnnotation._dictionary.update('IT', _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT.get(measureShapeAnnotation.indent.toString()));
            polygonAnnotation.rotationAngle = this.getRotateAngle(measureShapeAnnotation.rotateAngle);
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.modifiedDate) && !isNaN(Date.parse(measureShapeAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(measureShapeAnnotation.modifiedDate));
                polygonAnnotation.modifiedDate = dateValue;
            }
            var commentsDetails = measureShapeAnnotation.comments;
            var bounds = JSON.parse(measureShapeAnnotation.bounds);
            polygonAnnotation.bounds = bounds;
            polygonAnnotation.bounds.x = bounds.left;
            polygonAnnotation.bounds.y = bounds.top;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(polygonAnnotation.comments, commentsDetails, polygonAnnotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(polygonAnnotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _c = 0, commentsDetails_14 = commentsDetails; _c < commentsDetails_14.length; _c++) {
                    var detail = commentsDetails_14[_c];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        polygonAnnotation.comments.add(this.addCommentsCollection(detail, polygonAnnotation.bounds));
                    }
                }
            }
            polygonAnnotation.lineExtension = this.convertPixelToPoint(measureShapeAnnotation.leaderLength);
            var reviewDetails = measureShapeAnnotation.review;
            this.updateReviewCollections(polygonAnnotation, reviewDetails, polygonAnnotation.bounds);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderStyle) && measureShapeAnnotation.borderStyle === 'Cloud') {
                polygonAnnotation.borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                polygonAnnotation.borderEffect.intensity = measureShapeAnnotation['cloudIntensity'];
                var rectDifferences = JSON.parse(measureShapeAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    polygonAnnotation._dictionary.update('RD', rd);
                }
            }
            else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnotation.borderEffect) &&
                polygonAnnotation.borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                polygonAnnotation.borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.solid;
            }
            this.preserveIsLockProperty(measureShapeAnnotation, polygonAnnotation);
            var measureDetail = JSON.parse(measureShapeAnnotation.calibrate);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail)) {
                polygonAnnotation._dictionary.set('Measure', this.setMeasureDictionary(measureDetail));
                if (measureShapeAnnotation['indent'] === 'PolygonVolume' && Object.prototype.hasOwnProperty.call(measureDetail, 'depth')) {
                    polygonAnnotation._dictionary.update('Depth', measureDetail['depth']);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.customData)) {
                polygonAnnotation.setValues('CustomData', JSON.stringify(measureShapeAnnotation.customData));
            }
            if (measureShapeAnnotation.allowedInteractions && measureShapeAnnotation['allowedInteractions'] != null) {
                polygonAnnotation.setValues('AllowedInteractions', JSON.stringify(measureShapeAnnotation['allowedInteractions']));
            }
            if (this.shouldRegenerateAppearance(measureShapeAnnotation)) {
                polygonAnnotation.setAppearance(true);
            }
            polygonAnnotation._dictionary._updated = true;
        }
    };
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @param {boolean} isSpecificExport - export specific sticky notes annotation
     * @private
     * @returns {any} - returns sticky notes annotation
     */
    AnnotationRenderer.prototype.addStickyNotes = function (details, page, isSpecificExport) {
        var popUpAnnotation = details;
        var bounds = JSON.parse(popUpAnnotation.bounds);
        var cropValues = this.getCropBoxValue(page, false);
        var left = this.convertPixelToPoint(bounds.left);
        var top = this.convertPixelToPoint(bounds.top);
        var width = this.convertPixelToPoint(bounds.width);
        var height = this.convertPixelToPoint(bounds.height);
        var cropX = 0;
        var cropY = 0;
        if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        var annotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupAnnotation */ .Mhb(null, { x: cropX + left, y: cropY + top, width: width, height: height });
        annotation.author = popUpAnnotation['author'] && popUpAnnotation['author'].toString();
        if (popUpAnnotation['note'] != null) {
            annotation.text = popUpAnnotation['note'].toString();
        }
        if (popUpAnnotation['subject'] != null) {
            annotation.subject = popUpAnnotation['subject'].toString();
        }
        annotation._dictionary.set('NM', popUpAnnotation.annotName.toString());
        var dateValue;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popUpAnnotation.modifiedDate) && !isNaN(Date.parse(popUpAnnotation.modifiedDate))) {
            dateValue = new Date(Date.parse(popUpAnnotation.modifiedDate));
            annotation.modifiedDate = dateValue;
        }
        var commentsDetails = popUpAnnotation.comments;
        if (commentsDetails.length > 0) {
            for (var i = 0; i < commentsDetails.length; i++) {
                annotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], annotation.bounds));
            }
        }
        var reviewDetails = popUpAnnotation.review;
        annotation.reviewHistory.add(this.addReviewCollections(reviewDetails, annotation.bounds));
        var color = { r: 255, g: 255, b: 51 };
        annotation.color = color;
        annotation.opacity = popUpAnnotation.opacity;
        annotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupIcon */ .gZr.comment;
        this.preserveIsLockProperty(popUpAnnotation, annotation);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popUpAnnotation.customData)) {
            annotation.setValues('CustomData', JSON.stringify(popUpAnnotation.customData));
        }
        if (popUpAnnotation.originalName) {
            annotation.name = popUpAnnotation.originalName;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popUpAnnotation.isPrint)) {
            annotation.setValues('IsPrint', popUpAnnotation.isPrint);
        }
        annotation.setAppearance(true);
        page.annotations.add(annotation);
        if (isSpecificExport) {
            return annotation;
        }
    };
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.updateStickyNotes = function (details, page) {
        var popUpAnnotation = details;
        var pageNo = parseInt(popUpAnnotation['pageNumber'].toString(), 10);
        var annotationIndex = parseInt(popUpAnnotation['annotationIndex'].toString(), 10);
        var stickyNotesAnnotation;
        var pdfAnnotations = page.annotations;
        var matchedAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex &&
            item.pageIndex === pageNo; });
        for (var i = 0; i < pdfAnnotations.count; i++) {
            var currentAnnotation = page.annotations.at(i);
            if (currentAnnotation._dictionary.objId === matchedAnnotation.annotation._dictionary.objId) {
                stickyNotesAnnotation = currentAnnotation;
                break;
            }
        }
        var bounds = JSON.parse(popUpAnnotation.bounds);
        var cropValues = this.getCropBoxValue(page, false);
        var left = this.convertPixelToPoint(bounds.left);
        var top = this.convertPixelToPoint(bounds.top);
        var width = this.convertPixelToPoint(bounds.width);
        var height = this.convertPixelToPoint(bounds.height);
        var cropX = 0;
        var cropY = 0;
        if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        if (stickyNotesAnnotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupAnnotation */ .Mhb) {
            var annotation = stickyNotesAnnotation;
            var x = cropX + left;
            var y = cropY + top;
            annotation.bounds = { x: x, y: y, width: width, height: height };
            annotation.author = popUpAnnotation['author'] && popUpAnnotation['author'].toString();
            if (popUpAnnotation['note'] != null) {
                annotation.text = popUpAnnotation['note'].toString();
            }
            if (popUpAnnotation['subject'] != null) {
                annotation.subject = popUpAnnotation['subject'].toString();
            }
            annotation._dictionary.set('NM', popUpAnnotation.annotName.toString());
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popUpAnnotation.modifiedDate) && !isNaN(Date.parse(popUpAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(popUpAnnotation.modifiedDate));
                annotation.modifiedDate = dateValue;
            }
            var commentsDetails = popUpAnnotation.comments;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(annotation.comments, commentsDetails, annotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(annotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _i = 0, commentsDetails_15 = commentsDetails; _i < commentsDetails_15.length; _i++) {
                    var detail = commentsDetails_15[_i];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        annotation.comments.add(this.addCommentsCollection(detail, annotation.bounds));
                    }
                }
            }
            var reviewDetails = popUpAnnotation.review;
            this.updateReviewCollections(annotation, reviewDetails, annotation.bounds);
            var color = { r: 255, g: 255, b: 51 };
            annotation.color = color;
            annotation.opacity = popUpAnnotation.opacity;
            annotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupIcon */ .gZr.comment;
            this.preserveIsLockProperty(popUpAnnotation, annotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popUpAnnotation.customData)) {
                annotation.setValues('CustomData', JSON.stringify(popUpAnnotation.customData));
            }
            annotation._dictionary._updated = true;
        }
    };
    AnnotationRenderer.prototype.updateCommentsRecursively = function (pdfComments, commentsDetails, bounds) {
        if (!pdfComments || typeof pdfComments.count !== 'number') {
            return;
        }
        var _loop_3 = function (i) {
            var pdfComment = pdfComments.at(i);
            if (!pdfComment) {
                return "continue";
            }
            var detail = commentsDetails.find(function (d) {
                return d.annotName === pdfComment._dictionary.get('NM');
            });
            if (detail && detail.commentStatus === 'ExistingModified') {
                this_3.updateCommentsCollection(detail, pdfComment, bounds);
            }
            if (pdfComment.comments && pdfComment.comments.count > 0) {
                this_3.updateCommentsRecursively(pdfComment.comments, commentsDetails, bounds);
            }
        };
        var this_3 = this;
        for (var i = 0; i < pdfComments.count; i++) {
            _loop_3(i);
        }
    };
    AnnotationRenderer.prototype.removeDeletedCommentsRecursively = function (pdfComments, validAnnotNames) {
        if (!pdfComments || typeof pdfComments.count !== 'number' || typeof pdfComments.removeAt !== 'function') {
            return;
        }
        for (var i = pdfComments.count - 1; i >= 0; i--) {
            var popup = pdfComments.at(i);
            if (!popup) {
                continue;
            }
            var popupAnnotName = this.getPopupAnnotName(popup);
            if (!popupAnnotName || !validAnnotNames.has(popupAnnotName)) {
                pdfComments.removeAt(i);
                continue;
            }
            if (popup.comments && typeof popup.comments.count === 'number') {
                this.removeDeletedCommentsRecursively(popup.comments, validAnnotNames);
            }
        }
    };
    AnnotationRenderer.prototype.getPopupAnnotName = function (popup) {
        if (!popup || !popup._dictionary || typeof popup._dictionary.get !== 'function') {
            return undefined;
        }
        if (!popup._dictionary.has('NM')) {
            return undefined;
        }
        var nmValue = popup._dictionary.get('NM');
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(nmValue)) {
            return undefined;
        }
        return nmValue.toString();
    };
    AnnotationRenderer.hasDynamicText = function (freeTextAnnotation) {
        return Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'dynamicText') &&
            !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.dynamicText.toString());
    };
    AnnotationRenderer.setFontFromKeys = function (freeTextAnnotation, annotation, textFont, fontSize, fontStyle) {
        var font = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_4__/* .PdfViewerUtils */ .A9.tryGetFontFromKeys(textFont, freeTextAnnotation.dynamicText.toString(), fontSize, fontStyle);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(font)) {
            annotation.font = font;
            annotation.setAppearance(true);
        }
        else {
            annotation.setAppearance(false);
        }
    };
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @param {string} textFont - textFont
     * @param {boolean} isSpecificExport - export specific freetext annotation
     * @private
     * @returns {any} - returns freetext annotation
     */
    AnnotationRenderer.prototype.addFreeText = function (details, page, textFont, isSpecificExport) {
        var freeTextAnnotation = details;
        var bounds = JSON.parse(freeTextAnnotation.bounds);
        var cropValues = this.getCropBoxValue(page, false);
        var left = this.convertPixelToPoint(bounds.left);
        var top = this.convertPixelToPoint(bounds.top);
        var width = this.convertPixelToPoint(bounds.width);
        var height = this.convertPixelToPoint(bounds.height);
        var cropX = 0;
        var cropY = 0;
        if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        var annotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFreeTextAnnotation */ .Bik({ x: cropX + left, y: cropY + top, width: width, height: height });
        annotation.setAppearance(true);
        annotation.author = freeTextAnnotation['author'] && freeTextAnnotation['author'].toString();
        var dateValue;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.modifiedDate) && !isNaN(Date.parse(freeTextAnnotation.modifiedDate))) {
            dateValue = new Date(Date.parse(freeTextAnnotation.modifiedDate));
            annotation.modifiedDate = dateValue;
        }
        var reviewDetails = freeTextAnnotation.review;
        annotation.reviewHistory.add(this.addReviewCollections(reviewDetails, annotation.bounds));
        annotation._dictionary.set('NM', freeTextAnnotation.annotName.toString());
        if (freeTextAnnotation.calloutLines) {
            var points = (typeof (freeTextAnnotation.calloutLines) === 'string') ?
                JSON.parse(freeTextAnnotation.calloutLines) : freeTextAnnotation.calloutLines;
            annotation.calloutLines = [];
            for (var index = 0; index < points.length; index++) {
                var x = this.convertPixelToPoint(points[parseInt(index.toString(), 10)].x);
                var y = this.convertPixelToPoint(points[parseInt(index.toString(), 10)].y);
                annotation.calloutLines.push({ x: x, y: y });
            }
            annotation.lineEndingStyle = this.getLineEndingStyle(freeTextAnnotation.lineEndingStyle ?
                freeTextAnnotation.lineEndingStyle : 'Open');
            annotation.annotationIntent = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationIntent */ .k4e.freeTextCallout;
        }
        else {
            annotation.lineEndingStyle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.openArrow;
            annotation.annotationIntent = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationIntent */ .k4e.freeTextTypeWriter;
        }
        var fontSize = 0;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.fontSize)) {
            fontSize = parseFloat(freeTextAnnotation.fontSize);
        }
        fontSize = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontSize) && !isNaN(fontSize) && fontSize > 0 ? fontSize : 16; //default 16px
        var fontFamily = this.getFontFamily(freeTextAnnotation.fontFamily);
        var fontJson = {};
        if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'font') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.font)) {
            fontJson = freeTextAnnotation.font;
        }
        var fontStyle = this.getFontStyle(fontJson);
        annotation.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStandardFont */ .pa4(fontFamily, this.convertPixelToPoint(fontSize), fontStyle);
        if (AnnotationRenderer.hasDynamicText(freeTextAnnotation)) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFont) && Object.keys(textFont).length > 0) {
                var fontKey = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_4__/* .PdfViewerUtils */ .A9.getFontKey(textFont, freeTextAnnotation.fontFamily.toLowerCase());
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontKey)) {
                    var fontStream = textFont["" + fontKey];
                    fontStream = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_4__/* .PdfViewerUtils */ .A9.processFontStream(fontStream);
                    var font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTrueTypeFont */ .We$(fontStream, this.convertPixelToPoint(fontSize), fontStyle);
                    var glyphPresent = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_4__/* .PdfViewerUtils */ .A9.isSupportedFont(freeTextAnnotation.dynamicText.toString(), font);
                    annotation.setAppearance(glyphPresent);
                    if (glyphPresent) {
                        annotation.font = font;
                    }
                    else {
                        AnnotationRenderer.setFontFromKeys(freeTextAnnotation, annotation, textFont, fontSize, fontStyle);
                    }
                }
                else {
                    AnnotationRenderer.setFontFromKeys(freeTextAnnotation, annotation, textFont, fontSize, fontStyle);
                }
            }
            else {
                try {
                    annotation.font.measureString(freeTextAnnotation.dynamicText.toString());
                }
                catch (e) {
                    annotation.setAppearance(false);
                }
            }
        }
        if (freeTextAnnotation['subject'] != null) {
            annotation.subject = freeTextAnnotation['subject'].toString();
        }
        // Markup Text
        annotation.text = '';
        if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'dynamicText') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.dynamicText.toString())) {
            // Markup Text
            annotation.text = freeTextAnnotation.dynamicText.toString();
        }
        var rotateAngle = 'RotateAngle' + Math.abs(freeTextAnnotation.rotateAngle);
        annotation.rotationAngle = this.getRotateAngle(rotateAngle);
        var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
        var pxThickness = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.thickness) ? freeTextAnnotation.thickness : 1;
        lineBorder.width = pxThickness * (72 / 96);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.borderStyle) && freeTextAnnotation.borderStyle !== '') {
            lineBorder.style = this.getBorderStyle(freeTextAnnotation.borderStyle);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.borderDashArray)) {
            lineBorder.dash = freeTextAnnotation.borderDashArray;
        }
        annotation.border = lineBorder;
        if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'padding') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.padding)) {
            // let padding: PdfPaddings = new PdfPaddings(); // PdfPaddings not exist in ej2-pdf
            // annotation.setPaddings(padding);  // setPaddings not exist
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.borderStyle) && freeTextAnnotation.borderStyle === 'Cloud') {
            var borderEffect = annotation.borderEffect;
            borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
            borderEffect.intensity = freeTextAnnotation.cloudIntensity;
            annotation.borderEffect = borderEffect;
            if (freeTextAnnotation.rectangleDifference) {
                var rectDifferences = JSON.parse(freeTextAnnotation.rectangleDifference);
                if (rectDifferences && rectDifferences.length > 0) {
                    var rd = this.getRDValues(rectDifferences);
                    annotation._dictionary.update('RD', rd);
                }
            }
        }
        annotation.opacity = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.opacity) ? freeTextAnnotation.opacity : 1;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.strokeColor)) {
            var strokeColor = JSON.parse(freeTextAnnotation.strokeColor);
            var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
            annotation.borderColor = color;
            // Modified Implementation for setting border width for transparent border
            if (!this.isTransparentColor(strokeColor)) {
                annotation.border.width = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.thickness) ? freeTextAnnotation.thickness : 0;
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.fillColor)) {
            var fillColor = JSON.parse(freeTextAnnotation.fillColor);
            if (!this.isTransparentColor(fillColor)) {
                var color = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                if (freeTextAnnotation.isTransparentSet) {
                    annotation.color = undefined;
                }
                else {
                    annotation.color = color;
                }
            }
            if (fillColor.a < 1 && fillColor.a > 0) {
                annotation._dictionary.update('FillOpacity', fillColor.a);
                fillColor.a = 1;
            }
            else {
                annotation._dictionary.update('FillOpacity', fillColor.a);
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.fontColor)) {
            var textMarkupColor = JSON.parse(freeTextAnnotation.fontColor);
            if (!this.isTransparentColor(textMarkupColor)) {
                var fontColor = { r: textMarkupColor.r, g: textMarkupColor.g, b: textMarkupColor.b };
                annotation.textMarkUpColor = fontColor;
            }
        }
        var commentsDetails = freeTextAnnotation.comments;
        if (commentsDetails.length > 0) {
            for (var i = 0; i < commentsDetails.length; i++) {
                annotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], annotation.bounds));
            }
        }
        this.preserveIsLockProperty(freeTextAnnotation, annotation);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.customData)) {
            annotation.setValues('CustomData', JSON.stringify(freeTextAnnotation.customData));
        }
        if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'textAlign') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.textAlign)) {
            annotation.textAlignment = this.getPdfTextAlignment(freeTextAnnotation.textAlign.toString().toLowerCase());
        }
        if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'allowedInteractions') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.allowedInteractions)) {
            annotation.setValues('AllowedInteractions', JSON.stringify(freeTextAnnotation.allowedInteractions));
        }
        if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'annotationSelectorSettings') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation['annotationSelectorSettings'])) {
            annotation.setValues('AnnotationSelectorSettings', JSON.stringify(freeTextAnnotation['annotationSelectorSettings']));
        }
        if (freeTextAnnotation.originalName) {
            annotation.name = freeTextAnnotation.originalName;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.isPrint)) {
            annotation._dictionary.set('IsPrint', freeTextAnnotation.isPrint);
        }
        page.annotations.add(annotation);
        if (isSpecificExport) {
            return annotation;
        }
    };
    /**
     * @param {any} details - details
     * @param {PdfPage} page - page
     * @param {string} textFont - textFont
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.updateFreeText = function (details, page, textFont) {
        var freeTextAnnotation = details;
        var pageNo = freeTextAnnotation['pageNumber']
            ? parseInt(freeTextAnnotation['pageNumber'].toString(), 10)
            : parseInt(freeTextAnnotation['pageIndex'].toString(), 10);
        var annotationIndex = parseInt(freeTextAnnotation['annotationIndex'].toString(), 10);
        var freeTextPdfAnnotation;
        var pdfAnnotations = page.annotations;
        var matchedAnnotation = this.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex &&
            item.pageIndex === pageNo; });
        for (var i = 0; i < pdfAnnotations.count; i++) {
            var currentAnnotation = page.annotations.at(i);
            if (currentAnnotation._dictionary.objId === matchedAnnotation.annotation._dictionary.objId) {
                freeTextPdfAnnotation = currentAnnotation;
                break;
            }
        }
        var bounds = JSON.parse(freeTextAnnotation.bounds);
        var cropValues = this.getCropBoxValue(page, false);
        var left = this.convertPixelToPoint(bounds.left);
        var top = this.convertPixelToPoint(bounds.top);
        var width = this.convertPixelToPoint(bounds.width);
        var height = this.convertPixelToPoint(bounds.height);
        var cropX = 0;
        var cropY = 0;
        if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        if (freeTextPdfAnnotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFreeTextAnnotation */ .Bik) {
            var annotation = freeTextPdfAnnotation;
            var x = cropX + left;
            var y = cropY + top;
            var textBoxBounds = void 0;
            if (freeTextAnnotation.calloutLines) {
                annotation._textBoxBounds = { x: x, y: y, width: width, height: height };
                textBoxBounds = annotation._textBoxBounds;
            }
            else {
                annotation.bounds = { x: x, y: y, width: width, height: height };
                textBoxBounds = annotation.bounds;
            }
            if (this.shouldRegenerateAppearance(freeTextAnnotation)) {
                annotation.setAppearance(true);
            }
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation['author'])) {
                freeTextAnnotation['author'] = 'Guest';
            }
            annotation.author = freeTextAnnotation['author'] && freeTextAnnotation['author'].toString();
            var dateValue = void 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.modifiedDate) && !isNaN(Date.parse(freeTextAnnotation.modifiedDate))) {
                dateValue = new Date(Date.parse(freeTextAnnotation.modifiedDate));
                annotation.modifiedDate = dateValue;
            }
            var reviewDetails = freeTextAnnotation.review;
            annotation.reviewHistory.add(this.addReviewCollections(reviewDetails, textBoxBounds));
            annotation._dictionary.set('NM', freeTextAnnotation.annotName.toString());
            if (freeTextAnnotation.calloutLines) {
                var points = JSON.parse(freeTextAnnotation.calloutLines);
                var calloutPoints = [];
                for (var index = 0; index < points.length; index++) {
                    var x_1 = this.convertPixelToPoint(points[parseInt(index.toString(), 10)].x);
                    var y_1 = this.convertPixelToPoint(points[parseInt(index.toString(), 10)].y);
                    var newPoint = { x: x_1, y: y_1 };
                    if (index < calloutPoints.length) {
                        // eslint-disable-next-line security/detect-object-injection
                        calloutPoints[index] = newPoint;
                    }
                    else {
                        calloutPoints.push(newPoint);
                    }
                }
                annotation.calloutLines = calloutPoints;
                annotation.lineEndingStyle = this.getLineEndingStyle(freeTextAnnotation.lineEndingStyle ?
                    freeTextAnnotation.lineEndingStyle : 'Open');
                annotation.annotationIntent = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationIntent */ .k4e.freeTextCallout;
            }
            else {
                annotation.lineEndingStyle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.openArrow;
                annotation.annotationIntent = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationIntent */ .k4e.freeTextTypeWriter;
            }
            var fontSize = 0;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.fontSize)) {
                fontSize = parseFloat(freeTextAnnotation.fontSize);
            }
            fontSize = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontSize) && !isNaN(fontSize) && fontSize > 0 ? fontSize : 16; //default 16px
            var fontFamily = this.getFontFamily(freeTextAnnotation.fontFamily);
            var fontJson = {};
            if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'font') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.font)) {
                fontJson = freeTextAnnotation.font;
            }
            var fontStyle = this.getFontStyle(fontJson);
            annotation.font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStandardFont */ .pa4(fontFamily, this.convertPixelToPoint(fontSize), fontStyle);
            if (AnnotationRenderer.hasDynamicText(freeTextAnnotation)) {
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textFont) && Object.keys(textFont).length > 0) {
                    var fontKey = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_4__/* .PdfViewerUtils */ .A9.getFontKey(textFont, freeTextAnnotation.fontFamily.toLowerCase());
                    if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontKey)) {
                        var fontStream = textFont["" + fontKey];
                        fontStream = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_4__/* .PdfViewerUtils */ .A9.processFontStream(fontStream);
                        var font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTrueTypeFont */ .We$(fontStream, this.convertPixelToPoint(fontSize), fontStyle);
                        var glyphPresent = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_4__/* .PdfViewerUtils */ .A9.isSupportedFont(freeTextAnnotation.dynamicText.toString(), font);
                        annotation.setAppearance(glyphPresent);
                        if (glyphPresent) {
                            annotation.font = font;
                        }
                        else {
                            AnnotationRenderer.setFontFromKeys(freeTextAnnotation, annotation, textFont, fontSize, fontStyle);
                        }
                    }
                    else {
                        AnnotationRenderer.setFontFromKeys(freeTextAnnotation, annotation, textFont, fontSize, fontStyle);
                    }
                }
                else {
                    try {
                        annotation.font.measureString(freeTextAnnotation.dynamicText.toString());
                    }
                    catch (e) {
                        annotation.setAppearance(false);
                    }
                }
            }
            if (freeTextAnnotation['subject'] != null) {
                annotation.subject = freeTextAnnotation['subject'].toString();
            }
            // Markup Text
            annotation.text = '';
            if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'dynamicText') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.dynamicText.toString())) {
                // Markup Text
                annotation.text = freeTextAnnotation.dynamicText.toString();
            }
            var rotateAngle = 'RotateAngle' + Math.abs(freeTextAnnotation.rotateAngle);
            var desiredRotation = this.getRotateAngle(rotateAngle);
            var adjustedValue = (desiredRotation - annotation.rotationAngle + 4) % 4;
            annotation.rotationAngle = adjustedValue;
            var lineBorder = annotation.border;
            lineBorder.width = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.thickness) ? freeTextAnnotation.thickness : 1;
            lineBorder.style = this.getBorderStyle(freeTextAnnotation.borderStyle);
            lineBorder.dash = freeTextAnnotation.borderDashArray;
            annotation.border = lineBorder;
            annotation.border.width = lineBorder.width;
            if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'padding') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.padding)) {
                // let padding: PdfPaddings = new PdfPaddings(); // PdfPaddings not exist in ej2-pdf
                // annotation.setPaddings(padding);  // setPaddings not exist
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.borderStyle) && freeTextAnnotation.borderStyle === 'Cloud') {
                var borderEffect = annotation.borderEffect;
                borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
                borderEffect.intensity = freeTextAnnotation.cloudIntensity;
                annotation.borderEffect = borderEffect;
                if (freeTextAnnotation.rectangleDifference) {
                    var rectDifferences = JSON.parse(freeTextAnnotation.rectangleDifference);
                    if (rectDifferences && rectDifferences.length > 0) {
                        var rd = this.getRDValues(rectDifferences);
                        annotation._dictionary.update('RD', rd);
                    }
                }
            }
            else if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotation.borderEffect) && annotation.borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                annotation.borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.solid;
            }
            annotation.opacity = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.opacity) ? freeTextAnnotation.opacity : 1;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.strokeColor)) {
                var strokeColor = JSON.parse(freeTextAnnotation.strokeColor);
                var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
                annotation.borderColor = color;
                // Modified Implementation for setting border width for transparent border
                if (!this.isTransparentColor(strokeColor)) {
                    annotation.border.width = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.thickness) ? freeTextAnnotation.thickness : 0;
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.fillColor)) {
                var fillColor = JSON.parse(freeTextAnnotation.fillColor);
                if (!this.isTransparentColor(fillColor)) {
                    var color = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                    if (freeTextAnnotation.isTransparentSet) {
                        annotation.color = undefined;
                    }
                    else {
                        annotation.color = color;
                    }
                }
                if (fillColor.a < 1 && fillColor.a > 0) {
                    annotation._dictionary.update('FillOpacity', fillColor.a);
                    fillColor.a = 1;
                }
                else {
                    annotation._dictionary.update('FillOpacity', fillColor.a);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.fontColor)) {
                var textMarkupColor = JSON.parse(freeTextAnnotation.fontColor);
                if (!this.isTransparentColor(textMarkupColor)) {
                    var fontColor = { r: textMarkupColor.r, g: textMarkupColor.g, b: textMarkupColor.b };
                    annotation.textMarkUpColor = fontColor;
                }
            }
            var commentsDetails = freeTextAnnotation.comments;
            if (commentsDetails.length > 0) {
                var validIndices = commentsDetails.map(function (detail) { return detail.commentsIndex; });
                // Step 1: Update existing comments
                this.updateCommentsRecursively(annotation.comments, commentsDetails, annotation.bounds);
                // Step 2: Remove comments not present in commentsDetails
                var validAnnotNames = new Set(commentsDetails.map(function (detail) {
                    return detail.annotName;
                }));
                this.removeDeletedCommentsRecursively(annotation.comments, validAnnotNames);
                // Step 3: Add new comments
                for (var _i = 0, commentsDetails_16 = commentsDetails; _i < commentsDetails_16.length; _i++) {
                    var detail = commentsDetails_16[_i];
                    if (detail.commentStatus === 'NewlyAdded' && detail.shapeAnnotationType === '') {
                        annotation.comments.add(this.addCommentsCollection(detail, textBoxBounds));
                    }
                }
            }
            this.preserveIsLockProperty(freeTextAnnotation, annotation);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.customData)) {
                annotation.setValues('CustomData', JSON.stringify(freeTextAnnotation.customData));
            }
            if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'textAlign') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.textAlign)) {
                annotation.textAlignment = this.getPdfTextAlignment(freeTextAnnotation.textAlign.toString().toLowerCase());
            }
            if (Object.prototype.hasOwnProperty.call(freeTextAnnotation, 'allowedInteractions') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.allowedInteractions)) {
                annotation.setValues('AllowedInteractions', JSON.stringify(freeTextAnnotation.allowedInteractions));
            }
            annotation._dictionary._updated = true;
        }
    };
    AnnotationRenderer.prototype.getPathBounds = function (Path) {
        if (!Path || !Path._points || Path._points.length === 0) {
            return null;
        }
        var minX = Number.MAX_VALUE;
        var minY = Number.MAX_VALUE;
        var maxX = Number.MIN_VALUE;
        var maxY = Number.MIN_VALUE;
        for (var i = 0; i < Path._points.length; i++) {
            var point = Path._points[parseInt(i.toString(), 10)];
            if (!point) {
                continue;
            }
            if (point.x < minX) {
                minX = point.x;
            }
            if (point.y < minY) {
                minY = point.y;
            }
            if (point.x > maxX) {
                maxX = point.x;
            }
            if (point.y > maxY) {
                maxY = point.y;
            }
        }
        if (!isFinite(minX) || !isFinite(minY) || !isFinite(maxX) || !isFinite(maxY)) {
            return null;
        }
        return { x: minX, y: minY, width: Math.max(0, maxX - minX), height: Math.max(0, maxY - minY) };
    };
    AnnotationRenderer.prototype.scalePathToBounds = function (path, target, preserveAspect, padding, align) {
        if (preserveAspect === void 0) { preserveAspect = true; }
        if (padding === void 0) { padding = 0; }
        var src = this.getPathBounds(path);
        if (!src || src.width === 0 || src.height === 0) {
            // Nothing to scale
            return;
        }
        // Available area after padding
        var availW = Math.max(0, target.width - 2 * padding);
        var availH = Math.max(0, target.height - 2 * padding);
        if (availW === 0 || availH === 0) {
            return;
        }
        // Compute scale
        var sx = availW / src.width;
        var sy = availH / src.height;
        if (preserveAspect) {
            var s = Math.min(sx, sy);
            sx = s;
            sy = s;
        }
        // Final content size after scaling
        var scaledW = src.width * sx;
        var scaledH = src.height * sy;
        // Base translation (top-left padding inside target)
        var tx = target.x + padding;
        var ty = target.y + padding;
        // Adjust by alignment inside the free space
        var extraX = availW - scaledW;
        var extraY = availH - scaledH;
        if (align) {
            tx += extraX / 2;
            ty += extraY / 2;
        }
        // Normalize -> scale -> translate (in-place)
        for (var i = 0; i < path._points.length; i++) {
            var p = path._points[parseInt(i.toString(), 10)];
            var nx = (p.x - src.x) * sx + tx;
            var ny = (p.y - src.y) * sy + ty;
            p.x = nx;
            p.y = ny;
        }
    };
    AnnotationRenderer.prototype.renderSignHereStamp = function (rubberStampAnnotation, rectangle, icon, textBrush, page, pens, graphicsPath) {
        var stringFormat = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStringFormat */ .pBm();
        var font = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStandardFont */ .pa4(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.helvetica, Math.max(1, this.pdfViewer.annotationModule.calculateFontSize(icon.toUpperCase(), rectangle) - 6), _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.bold | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.italic);
        stringFormat.alignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextAlignment */ .P4W.center;
        stringFormat.lineAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfVerticalAlignment */ .Ke5.middle;
        var appearance = rubberStampAnnotation.appearance.normal;
        var padding = Math.min(5, rectangle.width * 0.05);
        var pointsval = { x: padding, y: 0, width: rectangle.width - padding * 2, height: rectangle.height };
        if (graphicsPath) {
            this.scalePathToBounds(graphicsPath, { x: 0, y: 0, width: rectangle.width, height: rectangle.height }, true, // preserve aspect ratio
            0, // padding in points (optional)
            'center' // alignment when aspect is preserved (optional)
            );
            rubberStampAnnotation.appearance.normal.graphics.drawPath(graphicsPath, null, textBrush);
        }
        else {
            appearance.graphics.drawString(icon.toUpperCase(), font, pointsval, null, textBrush, stringFormat);
        }
    };
    /**
     * Converts a number array into an array of Point arrays.
     *
     * @private
     * @param {number[]} pointValues - Array of arrays containing numeric coordinates.
     * @returns {Rectangle} Array of Rectangle arrays.
     */
    AnnotationRenderer.prototype.convertNumberToRectangle = function (pointValues) {
        var pointsval = {
            x: pointValues[0],
            y: pointValues[1],
            width: pointValues[2],
            height: pointValues[3]
        };
        return pointsval;
    };
    AnnotationRenderer.prototype.retriveDefaultWidth = function (subject) {
        switch (subject.trim()) {
            case 'Witness':
                this.defaultWidth = 97.39;
                this.defaultHeight = 16.84;
                break;
            case 'Initial Here':
                this.defaultWidth = 153.345;
                this.defaultHeight = 16.781;
                break;
            case 'Sign Here':
                this.defaultWidth = 130.306;
                this.defaultHeight = 16.899;
                break;
            default:
                this.defaultWidth = 0;
                this.defaultHeight = 0;
                break;
        }
    };
    AnnotationRenderer.prototype.renderDynamicStamp = function (rubberStampAnnotation, icon, text, textBrush, rectangle, pens, page) {
        var stringFormat = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStringFormat */ .pBm();
        stringFormat.alignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextAlignment */ .P4W.left;
        stringFormat.lineAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfVerticalAlignment */ .Ke5.middle;
        var stampFont = null;
        var detailsFont = null;
        var hasUniCode = false;
        var regex = /[\u0600-\u06FF]/;
        var flag = regex.test(text);
        if (flag) {
            hasUniCode = true;
        }
        var pixelWidth = this.convertPointToPixel(rectangle.width);
        var iconFontSize = Math.max(1, this.convertPixelToPoint(this.calculateDynamicStampFontSize(icon.toUpperCase(), pixelWidth, true)));
        var detailsFontSize = Math.max(1, this.convertPixelToPoint(this.calculateDynamicStampFontSize(text, pixelWidth, false)));
        if (hasUniCode) {
            var arialFontData = this.pdfViewer.getArialFontValue();
            stampFont = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTrueTypeFont */ .We$(arialFontData, iconFontSize, _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.bold | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.italic);
            detailsFont = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTrueTypeFont */ .We$(arialFontData, detailsFontSize, _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.bold | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.italic);
        }
        else {
            stampFont = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStandardFont */ .pa4(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.helvetica, Math.max(1, _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.Browser.isDevice && _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.Browser.isAndroid ?
                this.pdfViewer.annotationModule.calculateFontSize(icon.toUpperCase(), rectangle, true) - 2 :
                this.pdfViewer.annotationModule.calculateFontSize(icon.toUpperCase(), rectangle, true) - 2), _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.bold | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.italic);
            detailsFont = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfStandardFont */ .pa4(_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.helvetica, Math.max(1, this.pdfViewer.annotationModule.calculateFontSize(text, rectangle) - 2), _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.bold | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.italic);
        }
        var appearance = rubberStampAnnotation.appearance.normal;
        var padding = Math.min(5, rectangle.width * 0.1);
        var contentWidth = rectangle.width - padding * 2;
        var iconRowHeight = rectangle.height * 0.60;
        var detailRowHeight = rectangle.height - iconRowHeight;
        var stampTypeBoundsVal = { x: padding, y: 0, width: contentWidth, height: iconRowHeight };
        var stampTimeStampboundsVal = { x: padding, y: iconRowHeight, width: contentWidth, height: detailRowHeight };
        appearance.graphics.drawString(icon.toUpperCase(), stampFont, stampTypeBoundsVal, null, textBrush, stringFormat);
        appearance.graphics.drawString(text, detailsFont, stampTimeStampboundsVal, null, textBrush, stringFormat);
    };
    AnnotationRenderer.prototype.calculateDynamicStampFontSize = function (text, width, isIcon) {
        var measuredWidth = width;
        if (isIcon) {
            var upperText = text.toUpperCase();
            if (upperText === 'REVISED' || upperText === 'REVIEWED' || upperText === 'RECEIVED' || upperText === 'APPROVED') {
                measuredWidth = width / 2;
            }
            else if (upperText === 'CONFIDENTIAL' || upperText === 'NOT APPROVED') {
                measuredWidth = width * (3 / 4);
            }
        }
        var padding = measuredWidth * 0.02;
        var innerWidth = Math.max(0, measuredWidth - 2 * padding);
        var canvas = document.createElement('canvas');
        var context = canvas.getContext('2d');
        var textWidth = 0;
        var fontSize = 0;
        while (innerWidth > textWidth) {
            context.font = 'bold italic ' + fontSize + 'px Helvetica';
            textWidth = context.measureText(text).width;
            fontSize += 0.1;
        }
        return fontSize - 0.1;
    };
    AnnotationRenderer.prototype.calculateBoundsXY = function (wrapperBounds, bounds, pageNo, pdfPageBase) {
        var boundsXY = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw();
        var pageSize = this.pdfViewer.pdfRendererModule.getPageSize(pageNo);
        if (pdfPageBase.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle90) {
            boundsXY.x = this.convertPixelToPoint(wrapperBounds.y);
            boundsXY.y = this.convertPixelToPoint(pageSize.width - wrapperBounds.x - wrapperBounds.width);
        }
        else if (pdfPageBase.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle180) {
            boundsXY.x = this.convertPixelToPoint(pageSize.width - wrapperBounds.x - wrapperBounds.width);
            boundsXY.y = this.convertPixelToPoint(pageSize.height - wrapperBounds.y - wrapperBounds.height);
        }
        else if (pdfPageBase.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle270) {
            boundsXY.x = this.convertPixelToPoint(pageSize.height - wrapperBounds.y - wrapperBounds.height);
            boundsXY.y = this.convertPixelToPoint(wrapperBounds.x);
        }
        else {
            boundsXY.x = this.convertPixelToPoint(wrapperBounds.x);
            boundsXY.y = this.convertPixelToPoint(wrapperBounds.y);
        }
        return boundsXY;
    };
    AnnotationRenderer.prototype.setMeasurementUnit = function (unit) {
        var measurementUnit;
        switch (unit) {
            case 'cm':
                measurementUnit = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfMeasurementUnit */ .lip.centimeter;
                break;
            case 'in':
                measurementUnit = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfMeasurementUnit */ .lip.inch;
                break;
            case 'mm':
                measurementUnit = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfMeasurementUnit */ .lip.millimeter;
                break;
            case 'pt':
                measurementUnit = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfMeasurementUnit */ .lip.point;
                break;
            case 'p':
                measurementUnit = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfMeasurementUnit */ .lip.pica;
                break;
        }
        return measurementUnit;
    };
    AnnotationRenderer.prototype.getRubberStampRotateAngle = function (angleEnum, rotationAngle) {
        var angle = 0;
        switch (angleEnum) {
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
            default:
                break;
        }
        angle -= rotationAngle;
        return angle;
    };
    AnnotationRenderer.prototype.getFontFamily = function (fontFamily) {
        var font = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.helvetica;
        fontFamily = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontFamily) && fontFamily !== '' ? fontFamily : 'Helvetica';
        switch (fontFamily) {
            case 'Helvetica':
                font = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.helvetica;
                break;
            case 'Courier':
                font = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.courier;
                break;
            case 'Times New Roman':
                font = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.timesRoman;
                break;
            case 'Symbol':
                font = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.symbol;
                break;
            case 'ZapfDingbats':
                font = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.zapfDingbats;
                break;
            default:
                break;
        }
        return font;
    };
    AnnotationRenderer.prototype.getFontStyle = function (fontJson) {
        var fontStyle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.regular;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fontJson)) {
            if (fontJson.isBold) {
                fontStyle = fontStyle | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.bold;
            }
            if (fontJson.isItalic) {
                fontStyle = fontStyle | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.italic;
            }
            if (fontJson.isStrikeout) {
                fontStyle = fontStyle | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.strikeout;
            }
            if (fontJson.isUnderline) {
                fontStyle = fontStyle | _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontStyle */ .xKJ.underline;
            }
        }
        return fontStyle;
    };
    AnnotationRenderer.prototype.getPdfTextAlignment = function (alignment) {
        var textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextAlignment */ .P4W.left;
        switch (alignment) {
            case 'center':
                textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextAlignment */ .P4W.center;
                break;
            case 'right':
                textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextAlignment */ .P4W.right;
                break;
            case 'justify':
                textAlignment = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextAlignment */ .P4W.justify;
                break;
            default:
                break;
        }
        return textAlignment;
    };
    AnnotationRenderer.prototype.drawStampAsPath = function (resultObjects, rubberStampAnnotation, textBrush, stampBrush) {
        var currentPoint = { x: 0, y: 0 };
        var graphicsPath = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPath */ .Qes();
        var stampObjects = resultObjects;
        for (var index = 0; index < stampObjects.length; index++) {
            var val = stampObjects[parseInt(index.toString(), 10)];
            var path = val.command.toString();
            if (path === 'M') {
                graphicsPath.startFigure();
                currentPoint = { x: val.x, y: val.y };
            }
            if (path === 'L') {
                var array = [
                    currentPoint, { x: val.x, y: val.y }
                ];
                this.transformPoints(array);
                var array1 = [
                    { x: array[0].x, y: array[0].y }, { x: array[1].x, y: array[1].y }
                ];
                graphicsPath.addLine({ x: this.convertPixelToPoint(array1[0].x), y: this.convertPixelToPoint(array1[0].y) }, { x: this.convertPixelToPoint(array1[1].x), y: this.convertPixelToPoint(array1[1].y) });
                currentPoint = { x: val.x, y: val.y };
            }
            if (path === 'C') {
                var start = currentPoint;
                var cp1 = { x: val.x1, y: val.y1 };
                var cp2 = { x: val.x2, y: val.y2 };
                var end = { x: val.x, y: val.y };
                var pts = [start, cp1, cp2, end];
                this.transformPoints(pts);
                graphicsPath.addBezier({ x: this.convertPixelToPoint(pts[0].x), y: this.convertPixelToPoint(pts[0].y) }, // start
                { x: this.convertPixelToPoint(pts[1].x), y: this.convertPixelToPoint(pts[1].y) }, // cp1
                { x: this.convertPixelToPoint(pts[2].x), y: this.convertPixelToPoint(pts[2].y) }, // cp2
                { x: this.convertPixelToPoint(pts[3].x), y: this.convertPixelToPoint(pts[3].y) } // end
                );
                currentPoint = end;
                currentPoint = { x: val.x, y: val.y };
            }
            if (path === 'Z' || path === 'z') {
                graphicsPath.closeFigure();
            }
        }
        return graphicsPath;
    };
    AnnotationRenderer.prototype.transformPoints = function (points) {
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(points)) {
            for (var i = 0; i < points.length; i++) {
                points[parseInt(i.toString(), 10)] = this.transform(points[parseInt(i.toString(), 10)]);
            }
        }
    };
    AnnotationRenderer.prototype.transform = function (point) {
        var x = point.x;
        var y = point.y;
        return { x: x, y: y };
    };
    AnnotationRenderer.prototype.getIconName = function (stampAnnotation, subject, rubberStampAnnotation) {
        var iconExists = true;
        switch (subject.trim()) {
            case 'Approved':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.approved;
                break;
            case 'Confidential':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.confidential;
                break;
            case 'Not Approved':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.notApproved;
                break;
            case 'Draft':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.draft;
                break;
            case 'Final':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.final;
                break;
            case 'Completed':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.completed;
                break;
            case 'For Public Release':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.forPublicRelease;
                break;
            case 'Not For Public Release':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.notForPublicRelease;
                break;
            case 'For Comment':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.forComment;
                break;
            case 'Void':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.void;
                break;
            case 'Preliminary Results':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.preliminaryResults;
                break;
            case 'Information Only':
                rubberStampAnnotation.icon = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotationIcon */ .kEX.informationOnly;
                break;
            default:
                iconExists = false;
                break;
        }
        return iconExists;
    };
    AnnotationRenderer.prototype.addCircleMeasurementAnnotation = function (measureShapeAnnotation, page) {
        var bounds = JSON.parse(measureShapeAnnotation.bounds);
        var cropValues = this.getCropBoxValue(page, false);
        var left = this.convertPixelToPoint(bounds.left);
        var top = this.convertPixelToPoint(bounds.top);
        var width = this.convertPixelToPoint(bounds.width);
        var height = this.convertPixelToPoint(bounds.height);
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.left)) {
            measureShapeAnnotation.bounds.left = 0;
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(bounds.top)) {
            measureShapeAnnotation.bounds.top = 0;
        }
        var cropX = 0;
        var cropY = 0;
        if (cropValues.x !== 0 && cropValues.y !== 0 && cropValues.x === left) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        else if (cropValues.x === 0 && page.cropBox[2] === page.size.width && cropValues.y === page.size.height) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        var circleAnnotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfCircleAnnotation */ .OMx({ x: cropX + left, y: cropY + top, width: width, height: height });
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.note)) {
            circleAnnotation.text = measureShapeAnnotation.note.toString();
        }
        circleAnnotation.author = measureShapeAnnotation.author && measureShapeAnnotation.author.toString();
        circleAnnotation._dictionary.set('NM', measureShapeAnnotation.annotName.toString());
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.subject)) {
            circleAnnotation.subject = measureShapeAnnotation.subject.toString();
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.strokeColor)) {
            var strokeColor = JSON.parse(measureShapeAnnotation.strokeColor);
            var color = { r: strokeColor.r, g: strokeColor.g, b: strokeColor.b };
            circleAnnotation.color = color;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.fillColor)) {
            var fillColor = JSON.parse(measureShapeAnnotation.fillColor);
            if (!this.isTransparentColor(fillColor)) {
                var innerColor = { r: fillColor.r, g: fillColor.g, b: fillColor.b };
                circleAnnotation.innerColor = innerColor;
            }
            if (fillColor.a < 1 && fillColor.a > 0) {
                circleAnnotation._dictionary.update('FillOpacity', fillColor.a);
                fillColor.a = 1;
            }
            else {
                circleAnnotation._dictionary.update('FillOpacity', fillColor.a);
            }
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.opacity)) {
            circleAnnotation.opacity = measureShapeAnnotation.opacity;
        }
        var lineBorder = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationBorder */ .k0H();
        lineBorder.width = measureShapeAnnotation.thickness;
        lineBorder.style = this.getBorderStyle(measureShapeAnnotation.borderStyle);
        lineBorder.dash = measureShapeAnnotation.borderDashArray;
        circleAnnotation.border = lineBorder;
        circleAnnotation.rotationAngle = this.getRotateAngle(measureShapeAnnotation.rotateAngle);
        var dateValue;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.modifiedDate) && !isNaN(Date.parse(measureShapeAnnotation.modifiedDate))) {
            dateValue = new Date(Date.parse(measureShapeAnnotation.modifiedDate));
            circleAnnotation.modifiedDate = dateValue;
        }
        var commentsDetails = measureShapeAnnotation.comments;
        if (commentsDetails.length > 0) {
            for (var i = 0; i < commentsDetails.length; i++) {
                circleAnnotation.comments.add(this.addCommentsCollection(commentsDetails[parseInt(i.toString(), 10)], circleAnnotation.bounds));
            }
        }
        var reviewDetails = measureShapeAnnotation.review;
        circleAnnotation.reviewHistory.add(this.addReviewCollections(reviewDetails, circleAnnotation.bounds));
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.borderStyle) && measureShapeAnnotation.borderStyle === 'Cloud') {
            var borderEffect = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffect */ .s2r();
            borderEffect.style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy;
            borderEffect.intensity = measureShapeAnnotation.cloudIntensity;
            circleAnnotation.borderEffect = borderEffect;
            var rectDifferences = JSON.parse(measureShapeAnnotation.rectangleDifference);
            if (rectDifferences && rectDifferences.length > 0) {
                var rd = this.getRDValues(rectDifferences);
                circleAnnotation._dictionary.update('RD', rd);
            }
        }
        circleAnnotation._dictionary.update('IT', _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT.get(measureShapeAnnotation.indent.toString()));
        this.preserveIsLockProperty(measureShapeAnnotation, circleAnnotation);
        circleAnnotation.measureType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfCircleMeasurementType */ .LqW.radius;
        var measureDetail = JSON.parse(measureShapeAnnotation.calibrate);
        if (measureShapeAnnotation.allowedInteractions && measureShapeAnnotation.allowedInteractions != null) {
            circleAnnotation.setValues('AllowedInteractions', JSON.stringify(measureShapeAnnotation.allowedInteractions));
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail)) {
            circleAnnotation._dictionary.set('Measure', this.setMeasureDictionary(measureDetail));
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.customData)) {
            circleAnnotation.setValues('CustomData', JSON.stringify(measureShapeAnnotation.customData));
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.annotationSelectorSettings) && measureShapeAnnotation['annotationSelectorSettings'] != null) {
            circleAnnotation.setValues('AnnotationSelectorSettings', JSON.stringify(measureShapeAnnotation['annotationSelectorSettings']));
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.isPrint)) {
            circleAnnotation._dictionary.set('IsPrint', measureShapeAnnotation.isPrint);
        }
        circleAnnotation.setAppearance(true);
        return circleAnnotation;
    };
    AnnotationRenderer.prototype.setMeasureDictionary = function (measureDetail) {
        var measureDictionary = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfDictionary */ .sPi();
        measureDictionary.set('Type', 'Measure');
        measureDictionary.set('R', measureDetail.ratio);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail.x)) {
            var xNumberFormat = this.createNumberFormat(measureDetail.x);
            measureDictionary.set('X', xNumberFormat);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail.distance)) {
            var dNumberFormat = this.createNumberFormat(JSON.parse(measureDetail.distance));
            measureDictionary.set('D', dNumberFormat);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail.area)) {
            var aNumberFormat = this.createNumberFormat(JSON.parse(measureDetail.area));
            measureDictionary.set('A', aNumberFormat);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail.angle)) {
            var tNumberFormat = this.createNumberFormat(JSON.parse(measureDetail.angle));
            measureDictionary.set('T', tNumberFormat);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDetail.volume)) {
            var vNumberFormat = this.createNumberFormat(JSON.parse(measureDetail.volume));
            measureDictionary.set('V', vNumberFormat);
        }
        return measureDictionary;
    };
    AnnotationRenderer.prototype.createNumberFormat = function (numberFormatList) {
        var numberFormats = [];
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(numberFormatList) || numberFormatList.length === 0) {
            return undefined;
        }
        for (var index = 0; index < numberFormatList.length; index++) {
            var numberFormatDictionary = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfDictionary */ .sPi();
            var numberFormat = numberFormatList[parseInt(index.toString(), 10)];
            numberFormatDictionary.set('Type', 'NumberFormat');
            numberFormatDictionary.set('U', numberFormat.unit);
            numberFormatDictionary.set('F', numberFormat.fractionalType);
            numberFormatDictionary.set('D', numberFormat.denominator);
            numberFormatDictionary.set('C', numberFormat.conversionFactor);
            numberFormatDictionary.set('FD', numberFormat.formatDenominator);
            numberFormats.push(numberFormatDictionary);
        }
        return numberFormats;
    };
    AnnotationRenderer.prototype.checkAnnotationLock = function (annotation) {
        var isLock = false;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotation.annotationSettings)) {
            var annotationSettings = annotation.annotationSettings;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotationSettings.isLock)) {
                isLock = annotationSettings.isLock;
            }
        }
        return isLock;
    };
    AnnotationRenderer.prototype.getSaveVertexPoints = function (points, page) {
        var pageHeight = page.size.height;
        var pointList = [];
        for (var index = 0; index < points.length; index++) {
            var x = this.convertPixelToPoint(points[parseInt(index.toString(), 10)].x);
            // pointList.push(x);
            var y = pageHeight - this.convertPixelToPoint(points[parseInt(index.toString(), 10)].y);
            pointList.push({ x: x, y: y });
        }
        return pointList;
    };
    AnnotationRenderer.prototype.getLineEndingStyle = function (endingStyle) {
        var style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.none;
        switch (endingStyle) {
            case 'Square':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.square;
                break;
            case 'ClosedArrow':
            case 'Closed':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.closedArrow;
                break;
            case 'RClosedArrow':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.rClosedArrow;
                break;
            case 'OpenArrow':
            case 'Open':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.openArrow;
                break;
            case 'ROpenArrow':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.rOpenArrow;
                break;
            case 'Butt':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.butt;
                break;
            case 'Circle':
            case 'Round':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.circle;
                break;
            case 'Diamond':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.diamond;
                break;
            case 'Slash':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.slash;
                break;
        }
        return style;
    };
    AnnotationRenderer.prototype.getCaptionType = function (captionPosition) {
        var captionType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineCaptionType */ .Fns.inline;
        switch (captionPosition) {
            case 'Inline':
                captionType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineCaptionType */ .Fns.inline;
                break;
            case 'Top':
                captionType = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineCaptionType */ .Fns.top;
                break;
        }
        return captionType;
    };
    AnnotationRenderer.prototype.addReviewCollections = function (popupAnnotation, bounds) {
        var annotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupAnnotation */ .Mhb(null, { x: bounds.x, y: bounds.y, width: bounds.width,
            height: bounds.height });
        if (popupAnnotation['state'] != null) {
            annotation.state = this.getReviewState(popupAnnotation['state'].toString());
            annotation.stateModel = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationStateModel */ .c2e.review;
        }
        return annotation;
    };
    AnnotationRenderer.prototype.updateReviewCollections = function (popupAnnotation, annotations, bounds) {
        var annotation;
        if (popupAnnotation &&
            popupAnnotation.reviewHistory &&
            popupAnnotation.reviewHistory._collection &&
            popupAnnotation.reviewHistory._collection[0]) {
            annotation = popupAnnotation.reviewHistory._collection[0];
        }
        if (annotations['state'] != null && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotation)) {
            annotation.bounds = { x: bounds.x, y: bounds.y, width: bounds.width, height: bounds.height };
            annotation.state = this.getReviewState(annotations['state'].toString());
            annotation.stateModel = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationStateModel */ .c2e.review;
        }
        return annotation;
    };
    AnnotationRenderer.prototype.updateCommentsCollection = function (popupAnnotation, annotations, bounds) {
        var annotation = annotations;
        annotation.text = popupAnnotation.note;
        annotation.author = popupAnnotation.author;
        annotation.subject = popupAnnotation.subject;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnotation.note)) {
            annotation.text = popupAnnotation['note'].toString();
        }
        else {
            annotation._annotFlags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print;
        }
        var reviewDetails = popupAnnotation.review;
        this.updateReviewCollections(annotation, reviewDetails, bounds);
        var dateValue;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnotation.modifiedDate) && !isNaN(Date.parse(popupAnnotation.modifiedDate))) {
            dateValue = new Date(Date.parse(popupAnnotation.modifiedDate));
            annotation.modifiedDate = dateValue;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnotation.annotName)) {
            annotation._dictionary.set('NM', popupAnnotation.annotName.toString());
        }
        return annotation;
    };
    AnnotationRenderer.prototype.addCommentsCollection = function (popupAnnotation, bounds) {
        var annotation = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupAnnotation */ .Mhb();
        annotation.text = popupAnnotation.note;
        annotation.author = popupAnnotation.author;
        annotation.subject = popupAnnotation.subject;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnotation.note)) {
            annotation.text = popupAnnotation['note'].toString();
        }
        else {
            annotation._annotFlags = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print;
        }
        var reviewDetails = popupAnnotation.review;
        annotation.reviewHistory.add(this.addReviewCollections(reviewDetails, bounds));
        var dateValue;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnotation.modifiedDate) && !isNaN(Date.parse(popupAnnotation.modifiedDate))) {
            dateValue = new Date(Date.parse(popupAnnotation.modifiedDate));
            annotation.modifiedDate = dateValue;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnotation.annotName)) {
            annotation._dictionary.set('NM', popupAnnotation.annotName.toString());
        }
        return annotation;
    };
    AnnotationRenderer.prototype.getReviewState = function (state) {
        var reviewState;
        switch (state) {
            case 'Accepted':
                reviewState = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.accepted;
                break;
            case 'Cancelled':
                reviewState = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.cancel;
                break;
            case 'Completed':
                reviewState = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.completed;
                break;
            case 'Rejected':
                reviewState = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.rejected;
                break;
            case 'None':
                reviewState = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.none;
                break;
            default:
                reviewState = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.unmarked;
                break;
        }
        return reviewState;
    };
    AnnotationRenderer.prototype.convertPixelToPoint = function (value) {
        return (value * 72 / 96);
    };
    AnnotationRenderer.prototype.convertPointToPixel = function (value) {
        return (value * 96 / 72);
    };
    AnnotationRenderer.prototype.isTransparentColor = function (fillColor) {
        return fillColor && fillColor.a === 0;
    };
    AnnotationRenderer.prototype.getRDValues = function (values) {
        var rectDifference = [];
        for (var i = 0; i < values.length; i++) {
            rectDifference.push(parseFloat(values[parseInt(i.toString(), 10)]));
        }
        return rectDifference;
    };
    AnnotationRenderer.prototype.getRotateAngle = function (angleString) {
        var angle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle0;
        switch (angleString) {
            case 'RotateAngle0':
                angle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle0;
                break;
            case 'RotateAngle180':
                angle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle180;
                break;
            case 'RotateAngle270':
                angle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle270;
                break;
            case 'RotateAngle90':
                angle = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle90;
                break;
        }
        return angle;
    };
    /**
     * @private
     * @param {string} angleString - height
     * @returns {number} - angle
     */
    AnnotationRenderer.prototype.getInkRotateAngle = function (angleString) {
        var angle = 0;
        switch (angleString) {
            case '0':
                angle = 0;
                break;
            case '1':
                angle = -90;
                break;
            case '2':
                angle = -180;
                break;
            case '3':
                angle = -270;
                break;
        }
        return angle;
    };
    /**
     * @private
     * @param {PdfInkAnnotation} inkAnnot - inkAnnot
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {number} pageNumber - pageNumber
     * @param {PdfPage} loadedPage - loadedPage
     * @param {index} index - index
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadSignature = function (inkAnnot, height, width, pageRotation, pageNumber, loadedPage, index) {
        var signature = new SignatureAnnotationBase();
        var outputstring = '';
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkAnnot.inkPointsCollection)) {
            for (var index_1 = 0; index_1 < inkAnnot.inkPointsCollection.length; index_1++) {
                var inkList = inkAnnot.inkPointsCollection[parseInt(index_1.toString(), 10)];
                for (var j = 0; j < inkList.length; j++) {
                    var x = void 0;
                    var y = void 0;
                    if (inkAnnot._page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle90) {
                        x = inkList[j].y;
                        y = inkList[j].x;
                    }
                    else if (inkAnnot._page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle180) {
                        x = inkAnnot._page.size.width - inkList[j].x;
                        y = inkList[j].y;
                    }
                    else if (inkAnnot._page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle270) {
                        x = inkAnnot._page.size.width - inkList[j].y;
                        y = inkAnnot._page.size.height - inkList[j].x;
                    }
                    else {
                        x = inkList[j].x;
                        y = inkAnnot._page.size.height - inkList[j].y;
                    }
                    if (j === 0) {
                        outputstring += 'M' + x + ',' + y + ' ';
                    }
                    else {
                        outputstring += 'L' + x + ',' + y + ' ';
                    }
                }
            }
        }
        signature.AnnotationType = 'Signature';
        signature.AnnotationIndex = index;
        signature.Bounds = this.getBounds(inkAnnot.bounds, height, width, pageRotation);
        signature.Opacity = inkAnnot.opacity;
        signature.Thickness = inkAnnot.border.width;
        signature.PathData = outputstring;
        signature.StrokeColor = 'rgba(' + inkAnnot.color.r + ',' + inkAnnot.color.g + ',' + inkAnnot.color.b + ',' + this.getTransparentValue(inkAnnot.color) + ')';
        signature.PageNumber = pageNumber;
        signature.SignatureName = inkAnnot.name;
        this.ensureUniqueAnnotName(signature);
        signature.templateAppearanceId = (inkAnnot._dictionary.get('NM'));
        var appearanceEntry = this.pdfViewer.annotationModule && this.pdfViewer.annotationModule.appearanceCache &&
            this.pdfViewer.annotationModule.appearanceCache[signature.templateAppearanceId];
        if (appearanceEntry && appearanceEntry.appearanceImage) {
            signature.hasPdfAppearance = true;
            signature.templateAppearanceImage = appearanceEntry.appearanceImage;
        }
        return signature;
    };
    /**
     * @private
     * @param {PdfInkAnnotation} inkAnnot - inkAnnot
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - PageRotation
     * @param {number} pageNumber - number
     * @param {PdfPage} loadedPage - loadedPage
     * @param {index} index - index
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadInkAnnotation = function (inkAnnot, height, width, pageRotation, pageNumber, loadedPage, index) {
        var signature = new InkSignatureAnnotation();
        var outputstring = '';
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkAnnot.inkPointsCollection)) {
            for (var index_2 = 0; index_2 < inkAnnot.inkPointsCollection.length; index_2++) {
                var inkList = inkAnnot.inkPointsCollection[parseInt(index_2.toString(), 10)];
                for (var j = 0; j < inkList.length; j++) {
                    var x = void 0;
                    var y = void 0;
                    if (inkAnnot._page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle90) {
                        x = inkList[j].y;
                        y = inkList[j].x;
                    }
                    else if (inkAnnot._page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle180) {
                        x = inkAnnot._page.size.width - inkList[j].x;
                        y = inkList[j].y;
                    }
                    else if (inkAnnot._page.rotation === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle270) {
                        x = inkAnnot._page.size.width - inkList[j].y;
                        y = inkAnnot._page.size.height - inkList[j].x;
                    }
                    else {
                        x = inkList[j].x;
                        y = inkAnnot._page.size.height - inkList[j].y;
                    }
                    if (j === 0) {
                        outputstring += 'M' + x + ',' + y + ' ';
                    }
                    else {
                        outputstring += 'L' + x + ',' + y + ' ';
                    }
                }
            }
        }
        signature.Author = inkAnnot.author;
        signature.AnnotationIndex = index;
        signature.Subject = inkAnnot.subject;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkAnnot.modifiedDate)) {
            signature.ModifiedDate = this.formatDate(inkAnnot.modifiedDate);
        }
        else {
            signature.ModifiedDate = this.formatDate(new Date());
        }
        signature.Note = this.getValidNoteContent(inkAnnot.text);
        for (var i = 0; i < inkAnnot.reviewHistory.count; i++) {
            signature.State = this.getStateString(inkAnnot.reviewHistory.at(parseInt(i.toString(), 10)).state);
            signature.StateModel = this.getStateModelString(inkAnnot.reviewHistory.at(parseInt(i.toString(), 10)).stateModel);
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signature.State) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(signature.StateModel)) {
            signature.State = 'Unmarked';
            signature.StateModel = 'None';
        }
        signature.Comments = new Array();
        for (var i = 0; i < inkAnnot.comments.count; i++) {
            var childComment = this.loadPopupAnnotation(inkAnnot.comments.at(i), height, width, pageRotation, null, i);
            signature.Comments.push(childComment);
            this.addChildComments(childComment, signature.Comments);
        }
        signature.AnnotationType = 'Ink';
        signature.AnnotType = 'Ink';
        this.updateIsLockProperty(signature, inkAnnot);
        signature.Bounds = this.getBounds(inkAnnot.bounds, height, width, pageRotation);
        if (inkAnnot.bounds.y < 0) {
            var cropRect = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(inkAnnot.bounds.x, loadedPage.cropBox[1] + inkAnnot.bounds.y, inkAnnot.bounds.width, inkAnnot.bounds.height);
            signature.Bounds = this.getBounds(cropRect, height, width, pageRotation);
        }
        signature.Opacity = inkAnnot.opacity;
        signature.Thickness = inkAnnot.border.width;
        signature.PathData = outputstring;
        signature.StrokeColor = 'rgba(' + inkAnnot.color.r + ',' + inkAnnot.color.g + ',' + inkAnnot.color.b + ',' + this.getTransparentValue(inkAnnot.color) + ')';
        signature.PageNumber = pageNumber;
        signature.AnnotName = inkAnnot.name;
        this.ensureUniqueAnnotName(signature);
        if (inkAnnot._dictionary.has('AllowedInteractions')) {
            var allowedInteractions = inkAnnot.getValues('AllowedInteractions');
            var text = allowedInteractions[0];
            signature.AllowedInteractions = JSON.parse(text);
        }
        else if (inkAnnot._dictionary.has('allowedinteractions')) {
            var allowedInteractions = inkAnnot.getValues('allowedinteractions');
            var text = allowedInteractions[0];
            signature.AllowedInteractions = JSON.parse(text);
        }
        if (signature.IsLocked && this.pdfViewer.annotationSettings.allowedInteractions) {
            signature.AllowedInteractions = this.updateAllowedInteractionsWithSettings(signature, inkAnnot);
        }
        // R-18: Freehand Highlight detection. The PDF marker 'IT' = 'InkHighlight'
        // is written by saveInkSignature / updateInkSignature. The marker is the
        // primary source of truth for Syncfusion-authored PDFs and survives Save
        // → Export → Import → Reload. The detection happens here; the
        // render-time subject fallback for non-Syncfusion sources lives in
        // Drawing.refreshCanvasDiagramLayer (drawing.ts) and reads the
        // subject from uniqueObject.subject on the EJ2 wrapper.
        if (inkAnnot._dictionary.has('IT') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkAnnot._dictionary.get('IT'))) {
            var itValue = inkAnnot._dictionary.get('IT');
            var itString = (itValue && typeof itValue.name === 'string') ? itValue.name :
                (itValue && typeof itValue.toString === 'function') ? itValue.toString() : '';
            if (itString === 'InkHighlight' || itString === '/InkHighlight') {
                signature.enableInkHighlight = true;
            }
        }
        if (inkAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkAnnot._dictionary.get('CustomData'))) {
            var customData = inkAnnot._dictionary.get('CustomData');
            if (customData != null) {
                signature.ExistingCustomData = customData;
            }
        }
        if ((inkAnnot._dictionary.has('AnnotationSelectorSettings') || inkAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(inkAnnot._dictionary.get('annotationselectorsettings'))))) {
            var AnnotationSelectorSettings = inkAnnot._dictionary.get('AnnotationSelectorSettings') ? inkAnnot._dictionary.get('AnnotationSelectorSettings') : inkAnnot._dictionary.get('annotationselectorsettings');
            signature.AnnotationSelectorSettings = AnnotationSelectorSettings;
        }
        if (inkAnnot._dictionary.has('IsPrint')) {
            signature.IsPrint = inkAnnot._dictionary.get('IsPrint');
        }
        signature.templateAppearanceId = (inkAnnot._dictionary.get('NM'));
        var appearanceEntry = this.pdfViewer.annotationModule && this.pdfViewer.annotationModule.appearanceCache &&
            this.pdfViewer.annotationModule.appearanceCache[signature.templateAppearanceId];
        if (appearanceEntry && appearanceEntry.appearanceImage) {
            signature.hasPdfAppearance = true;
            signature.templateAppearanceImage = appearanceEntry.appearanceImage;
        }
        return signature;
    };
    /**
     * @param {PdfSquareAnnotation} squareAnnot - squareAnnot
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {PdfFreeTextAnnotation} shapeFreeText - shapeFreeText
     * @param {index} index - index
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadSquareAnnotation = function (squareAnnot, height, width, pageRotation, shapeFreeText, index) {
        var shapeAnnotation = new ShapeAnnotationBase();
        shapeAnnotation.ShapeAnnotationType = 'Square';
        shapeAnnotation.Author = squareAnnot.author;
        shapeAnnotation.AnnotationIndex = index;
        shapeAnnotation.AnnotName = squareAnnot.name;
        this.ensureUniqueAnnotName(shapeAnnotation);
        shapeAnnotation.Subject = squareAnnot.subject;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(squareAnnot.modifiedDate)) {
            shapeAnnotation.ModifiedDate = this.formatDate(squareAnnot.modifiedDate);
        }
        else {
            shapeAnnotation.ModifiedDate = this.formatDate(new Date());
        }
        shapeAnnotation.Note = this.getValidNoteContent(squareAnnot.text);
        shapeAnnotation.Thickness = squareAnnot.border.width;
        shapeAnnotation.BorderStyle = this.getBorderStylesString(squareAnnot.border.style);
        shapeAnnotation.BorderDashArray = squareAnnot.border.dash ? squareAnnot.border.dash : [];
        shapeAnnotation.Opacity = squareAnnot.opacity;
        shapeAnnotation.RotateAngle = this.getRotateAngleString(squareAnnot.rotate);
        shapeAnnotation.AnnotType = 'shape';
        for (var i = 0; i < squareAnnot.reviewHistory.count; i++) {
            shapeAnnotation.State = this.getStateString(squareAnnot.reviewHistory.at(parseInt(i.toString(), 10)).state);
            shapeAnnotation.StateModel = this.getStateModelString(squareAnnot.reviewHistory.at(parseInt(i.toString(), 10)).stateModel);
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.State) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.StateModel)) {
            shapeAnnotation.State = 'Unmarked';
            shapeAnnotation.StateModel = 'None';
        }
        shapeAnnotation.Comments = new Array();
        for (var i = 0; i < squareAnnot.comments.count; i++) {
            var childComment = this.loadPopupAnnotation(squareAnnot.comments.at(i), height, width, pageRotation, null, i);
            shapeAnnotation.Comments.push(childComment);
            this.addChildComments(childComment, shapeAnnotation.Comments);
        }
        shapeAnnotation.Bounds = this.getBounds(squareAnnot.bounds, height, width, pageRotation);
        shapeAnnotation.LineHeadStart = 'None';
        shapeAnnotation.LineHeadEnd = 'None';
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(squareAnnot.borderEffect)) {
            if (squareAnnot.borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                shapeAnnotation.IsCloudShape = true;
                shapeAnnotation.CloudIntensity = squareAnnot.borderEffect.intensity;
                shapeAnnotation.BorderStyle = 'Cloud';
            }
            else {
                shapeAnnotation.IsCloudShape = false;
                shapeAnnotation.CloudIntensity = 0;
            }
        }
        else {
            shapeAnnotation.IsCloudShape = false;
            shapeAnnotation.CloudIntensity = 0;
        }
        if (squareAnnot._dictionary.has('RD') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(squareAnnot._dictionary.get('RD'))) {
            shapeAnnotation.RectangleDifference = squareAnnot._dictionary.get('RD');
        }
        else {
            shapeAnnotation.RectangleDifference = new Array();
        }
        this.updateIsLockProperty(shapeAnnotation, squareAnnot);
        if (squareAnnot._dictionary.has('AllowedInteractions')) {
            var allowedInteractions = squareAnnot.getValues('AllowedInteractions');
            var text = allowedInteractions[0];
            shapeAnnotation.AllowedInteractions = JSON.parse(text);
        }
        else if (squareAnnot._dictionary.has('allowedinteractions')) {
            var allowedInteractions = squareAnnot.getValues('allowedinteractions');
            var text = allowedInteractions[0];
            shapeAnnotation.AllowedInteractions = JSON.parse(text);
        }
        if (shapeAnnotation.IsLocked && this.pdfViewer.annotationSettings.allowedInteractions) {
            shapeAnnotation.AllowedInteractions = this.updateAllowedInteractionsWithSettings(shapeAnnotation, squareAnnot);
        }
        shapeAnnotation.StrokeColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(squareAnnot.color) ? 'rgba(' + squareAnnot.color.r + ',' + squareAnnot.color.g + ',' + squareAnnot.color.b + ',' + this.getTransparentValue(squareAnnot.color) + ')' : 'rgba(0,0,0,1)';
        var fillOpacity = this.getTransparentValue(squareAnnot.color);
        if (squareAnnot._dictionary.has('FillOpacity') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(squareAnnot._dictionary.get('FillOpacity'))) {
            fillOpacity = parseInt(squareAnnot._dictionary.get('FillOpacity').toString(), 10);
        }
        fillOpacity = squareAnnot.innerColor ? fillOpacity : 0;
        squareAnnot.innerColor = squareAnnot.innerColor ? squareAnnot.innerColor : { r: 255, g: 255, b: 255 };
        shapeAnnotation.FillColor = 'rgba(' + squareAnnot.innerColor.r + ',' + squareAnnot.innerColor.g + ',' + squareAnnot.innerColor.b + ',' + fillOpacity + ')';
        shapeAnnotation.EnableShapeLabel = false;
        if (shapeFreeText != null) {
            shapeAnnotation.ShapeLabelName = shapeFreeText.name;
            shapeAnnotation.EnableShapeLabel = true;
            shapeAnnotation.LabelContent = shapeFreeText.text;
            shapeAnnotation.LabelFillColor = 'rgba(' + shapeFreeText.color.r + ',' + shapeFreeText.color.g + ',' + shapeFreeText.color.b + ',' + this.getTransparentValue(shapeFreeText.color) + ')';
            shapeAnnotation.FontColor = 'rgba(' + shapeFreeText.textMarkUpColor.r + ',' + shapeFreeText.textMarkUpColor.g + ',' + shapeFreeText.textMarkUpColor.b + ',' + this.getTransparentValue(shapeFreeText.textMarkUpColor) + ')';
            shapeAnnotation.LabelBorderColor = 'rgba(' + shapeFreeText.borderColor.r + ',' + shapeFreeText.borderColor.g + ',' + shapeFreeText.borderColor.b + ',' + this.getTransparentValue(shapeFreeText.borderColor) + ')';
            var modifiedFontSize = this.convertPointToPixel(shapeFreeText.font.size);
            shapeAnnotation.FontSize = modifiedFontSize;
        }
        if (squareAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(squareAnnot._dictionary.get('CustomData'))) {
            var customData = squareAnnot._dictionary.get('CustomData');
            if (customData != null) {
                shapeAnnotation.ExistingCustomData = customData;
            }
        }
        if ((squareAnnot._dictionary.has('AnnotationSelectorSettings') || squareAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(squareAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(squareAnnot._dictionary.get('annotationselectorsettings'))))) {
            var AnnotationSelectorSettings = squareAnnot._dictionary.get('AnnotationSelectorSettings') ? squareAnnot._dictionary.get('AnnotationSelectorSettings') : squareAnnot._dictionary.get('annotationselectorsettings');
            shapeAnnotation.AnnotationSelectorSettings = AnnotationSelectorSettings;
        }
        if (squareAnnot._dictionary.has('IsPrint')) {
            shapeAnnotation.IsPrint = squareAnnot._dictionary.get('IsPrint');
        }
        shapeAnnotation.templateAppearanceId = (squareAnnot._dictionary.get('NM'));
        var appearanceEntry = this.pdfViewer.annotationModule && this.pdfViewer.annotationModule.appearanceCache &&
            this.pdfViewer.annotationModule.appearanceCache[shapeAnnotation.templateAppearanceId];
        if (appearanceEntry && appearanceEntry.appearanceImage) {
            shapeAnnotation.hasPdfAppearance = true;
            shapeAnnotation.templateAppearanceImage = appearanceEntry.appearanceImage;
        }
        return shapeAnnotation;
    };
    /**
     * @param {PdfUriAnnotation} linkAnnot - linkAnnot
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {number} pageNumber - pageNumber
     * @param {index} index - index
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadLinkAnnotation = function (linkAnnot, height, width, pageRotation, pageNumber, index) {
        var linkAnnotation = new LinkAnnotationBase();
        linkAnnotation.ShapeAnnotationType = 'Link';
        linkAnnotation.AnnotationIndex = index;
        linkAnnotation.AnnotName = linkAnnot.name;
        this.ensureUniqueAnnotName(linkAnnot);
        linkAnnotation.Subject = linkAnnot.subject;
        linkAnnotation.Thickness = linkAnnot.border.width;
        linkAnnotation.AnnotType = 'link';
        if (linkAnnot instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfDocumentLinkAnnotation */ .rJs) {
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnot.destination)) {
                linkAnnotation.DestinationPageIndex = linkAnnot.destination.pageIndex;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnotation.DestinationPageIndex)) {
                    var page = this.pdfViewer.pdfRendererModule.loadedDocument.
                        getPage(parseInt(linkAnnotation.DestinationPageIndex.toString(), 10));
                    var pageRotation_1 = page.rotation;
                    var pageSize = this.pdfViewer.pdfRenderer.getPageSize(linkAnnotation.DestinationPageIndex);
                    linkAnnotation.DestinationLocation = this.getLocation(linkAnnot.destination.location, pageSize.height, pageSize.width, pageRotation_1);
                    linkAnnotation.ZoomValue = linkAnnot.destination.zoom;
                }
            }
        }
        else if (linkAnnot instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfUriAnnotation */ .Ajw) {
            linkAnnotation.Url = linkAnnot.uri;
        }
        else if (linkAnnot instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextWebLinkAnnotation */ .Jgu) {
            linkAnnotation.Url = linkAnnot.url;
        }
        linkAnnotation.Bounds = this.getBounds(linkAnnot.bounds, height, width, pageRotation);
        linkAnnotation.StrokeColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(linkAnnot.color) ? 'rgba(' + linkAnnot.color.r + ',' + linkAnnot.color.g + ',' + linkAnnot.color.b + ',' + this.getTransparentValue(linkAnnot.color) + ')' : 'rgba(0,0,0,0)';
        return linkAnnotation;
    };
    /**
     * @param {PdfRedactionAnnotation} redactAnnot - squareAnnot
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {PdfPage} page - page
     * @param {index} index - index
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadRedactionAnnotation = function (redactAnnot, height, width, pageRotation, page, index) {
        var redactionAnnotation = new RedactionAnnotationBase();
        redactionAnnotation.ShapeAnnotationType = 'Redaction';
        redactionAnnotation.Author = redactAnnot.author;
        redactionAnnotation.AnnotName = redactAnnot.name;
        this.ensureUniqueAnnotName(redactionAnnotation);
        redactionAnnotation.Subject = redactAnnot.subject;
        redactionAnnotation.AnnotationIndex = index;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactAnnot.modifiedDate)) {
            redactionAnnotation.ModifiedDate = this.formatDate(redactAnnot.modifiedDate);
        }
        else {
            redactionAnnotation.ModifiedDate = this.formatDate(new Date());
        }
        redactionAnnotation.Note = this.getValidNoteContent(redactAnnot.text);
        redactionAnnotation.Thickness = redactAnnot.border.width;
        redactionAnnotation.BorderStyle = this.getBorderStylesString(redactAnnot.border.style);
        redactionAnnotation.BorderDashArray = redactAnnot.border.dash ? redactAnnot.border.dash : [];
        redactionAnnotation.MarkerOpacity = redactAnnot.opacity;
        redactionAnnotation.RotateAngle = this.getRotateAngleString(redactAnnot.rotate);
        redactionAnnotation.AnnotType = 'redaction';
        redactionAnnotation.RedactionType = 'redaction';
        if ((redactAnnot._dictionary.has('RedactionType') || redactAnnot._dictionary.has('redactiontype')) &&
            (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactAnnot._dictionary.get('RedactionType')) ||
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactAnnot._dictionary.get('redactiontype')))) {
            var customData = redactAnnot._dictionary.get('RedactionType') ?
                redactAnnot._dictionary.get('RedactionType') : redactAnnot._dictionary.get('redactiontype');
            if (customData != null && customData === 'TextRedaction') {
                redactionAnnotation.RedactionType = 'textRedact';
            }
        }
        for (var i = 0; i < redactAnnot.reviewHistory.count; i++) {
            redactionAnnotation.State = this.getStateString(redactAnnot.reviewHistory.at(parseInt(i.toString(), 10)).state);
            redactionAnnotation.StateModel = this.getStateModelString(redactAnnot.reviewHistory.at(parseInt(i.toString(), 10)).stateModel);
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.State) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactionAnnotation.StateModel)) {
            redactionAnnotation.State = 'Unmarked';
            redactionAnnotation.StateModel = 'None';
        }
        redactionAnnotation.Comments = new Array();
        for (var i = 0; i < redactAnnot.comments.count; i++) {
            var annot = this.loadPopupAnnotation(redactAnnot.comments.at(i), height, width, pageRotation, null, i);
            redactionAnnotation.Comments.push(annot);
        }
        if (redactionAnnotation.RedactionType === 'textRedact') {
            var quadPoints = redactAnnot._dictionary.has('QuadPoints') ? redactAnnot._dictionary.get('QuadPoints') : [];
            var bounds = [];
            if (pageRotation === 0) {
                for (var i = 0; i < redactAnnot.boundsCollection.length; i++) {
                    var boundsObject = redactAnnot.boundsCollection[parseInt(i.toString(), 10)];
                    bounds.push(this.getBounds(boundsObject, height, width, pageRotation));
                }
            }
            else {
                bounds = this.getTextMarkupBounds(quadPoints, height, width, pageRotation, page);
            }
            if (redactAnnot.boundsCollection && redactAnnot.boundsCollection.length === 0 && redactAnnot.bounds) {
                var boundsObject = {
                    x: redactAnnot.bounds.x, y: redactAnnot.bounds.y,
                    width: redactAnnot.bounds.width, height: redactAnnot.bounds.height
                };
                bounds.push(this.getBounds(boundsObject, height, width, pageRotation));
            }
            redactionAnnotation.Bounds = bounds;
        }
        else {
            redactionAnnotation.Bounds = this.getBounds(redactAnnot.bounds, height, width, pageRotation);
        }
        redactionAnnotation.LineHeadStart = 'None';
        redactionAnnotation.LineHeadEnd = 'None';
        redactionAnnotation.IsCloudShape = false;
        redactionAnnotation.CloudIntensity = 0;
        if (redactAnnot._dictionary.has('RD') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactAnnot._dictionary.get('RD'))) {
            redactionAnnotation.RectangleDifference = redactAnnot._dictionary.get('RD');
        }
        else {
            redactionAnnotation.RectangleDifference = new Array();
        }
        this.updateIsLockProperty(redactionAnnotation, redactAnnot);
        if (redactAnnot._dictionary.has('AllowedInteractions')) {
            var allowedInteractions = redactAnnot.getValues('AllowedInteractions');
            var text = allowedInteractions[0];
            redactionAnnotation.AllowedInteractions = JSON.parse(text);
        }
        redactionAnnotation.MarkerBorderColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactAnnot.borderColor) ? 'rgba(' + redactAnnot.borderColor.r + ',' + redactAnnot.borderColor.g + ',' + redactAnnot.borderColor.b + ',' + this.getTransparentValue(redactAnnot.borderColor) + ')' : 'rgba(0,0,0,1)';
        var fillOpacity = this.getTransparentValue(redactAnnot.color);
        if (redactAnnot._dictionary.has('FillOpacity') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactAnnot._dictionary.get('FillOpacity'))) {
            fillOpacity = parseInt(redactAnnot._dictionary.get('FillOpacity').toString(), 10);
        }
        fillOpacity = redactAnnot.innerColor ? fillOpacity : 0;
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactAnnot.appearanceFillColor)) {
            redactionAnnotation.MarkerOpacity = 0;
        }
        redactAnnot.innerColor = redactAnnot.innerColor ? redactAnnot.innerColor : { r: 255, g: 255, b: 255 };
        redactAnnot.appearanceFillColor = redactAnnot.appearanceFillColor ? redactAnnot.appearanceFillColor : { r: 255, g: 255, b: 255 };
        redactionAnnotation.MarkerFillColor = 'rgba(' + redactAnnot.appearanceFillColor.r + ',' + redactAnnot.appearanceFillColor.g + ',' + redactAnnot.appearanceFillColor.b + ',' + fillOpacity + ')';
        if (redactAnnot.textColor) {
            redactionAnnotation.FontColor = 'rgba(' + redactAnnot.textColor.r + ',' + redactAnnot.textColor.g + ',' + redactAnnot.textColor.b + ',' + this.getTransparentValue(redactAnnot.textColor) + ')';
        }
        redactionAnnotation.FillColor = 'rgba(' + redactAnnot.innerColor.r + ',' + redactAnnot.innerColor.g + ',' + redactAnnot.innerColor.b + ',' + 1 + ')';
        redactionAnnotation.FontSize = redactAnnot.font ? redactAnnot.font.size : 12;
        if (redactAnnot.font) {
            redactionAnnotation.FontFamily = this.getFontFamilyString(redactAnnot.font._fontFamily);
        }
        else {
            redactionAnnotation.FontFamily = redactAnnot._obtainFontDetails().name;
        }
        redactionAnnotation.OverlayText = redactAnnot.overlayText;
        redactionAnnotation.IsRepeat = redactAnnot.repeatText;
        redactionAnnotation.TextAlignment = this.getTextAlignmentString(redactAnnot.textAlignment);
        if (redactAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(redactAnnot._dictionary.get('CustomData'))) {
            var customData = redactAnnot._dictionary.get('CustomData');
            if (customData != null) {
                redactionAnnotation.ExistingCustomData = customData;
            }
        }
        return redactionAnnotation;
    };
    /**
     * @param {PdfLineAnnotation} lineAnnot - lineAnnot
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {PdfFreeTextAnnotation} shapeFreeText - shapeFreeText
     * @param {index} index - index
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadLineAnnotation = function (lineAnnot, height, width, pageRotation, shapeFreeText, index) {
        var shapeAnnotation = new ShapeAnnotationBase();
        shapeAnnotation.ShapeAnnotationType = 'Line';
        shapeAnnotation.Author = lineAnnot.author;
        shapeAnnotation.AnnotationIndex = index;
        shapeAnnotation.AnnotName = lineAnnot.name;
        this.ensureUniqueAnnotName(shapeAnnotation);
        shapeAnnotation.Subject = lineAnnot.subject;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot.modifiedDate)) {
            shapeAnnotation.ModifiedDate = this.formatDate(lineAnnot.modifiedDate);
        }
        else {
            shapeAnnotation.ModifiedDate = this.formatDate(new Date());
        }
        shapeAnnotation.Note = this.getValidNoteContent(lineAnnot.text);
        shapeAnnotation.Thickness = lineAnnot.border.width;
        shapeAnnotation.BorderStyle = this.getBorderStylesString(lineAnnot.border.style);
        shapeAnnotation.BorderDashArray = lineAnnot.border.dash ? lineAnnot.border.dash : [];
        shapeAnnotation.Opacity = lineAnnot.opacity;
        shapeAnnotation.RotateAngle = this.getRotateAngleString(lineAnnot.rotate);
        shapeAnnotation.AnnotType = 'shape';
        shapeAnnotation.EnableShapeLabel = false;
        if (shapeFreeText != null) {
            shapeAnnotation.ShapeLabelName = shapeFreeText.name;
            shapeAnnotation.EnableShapeLabel = true;
            shapeAnnotation.LabelContent = shapeFreeText.text;
            shapeAnnotation.LabelFillColor = 'rgba(' + shapeFreeText.color.r + ',' + shapeFreeText.color.g + ',' + shapeFreeText.color.b + ',' + this.getTransparentValue(shapeFreeText.color) + ')';
            shapeAnnotation.FontColor = 'rgba(' + shapeFreeText.textMarkUpColor.r + ',' + shapeFreeText.textMarkUpColor.g + ',' + shapeFreeText.textMarkUpColor.b + ',' + this.getTransparentValue(shapeFreeText.textMarkUpColor) + ')';
            shapeAnnotation.LabelBorderColor = 'rgba(' + shapeFreeText.borderColor.r + ',' + shapeFreeText.borderColor.g + ',' + shapeFreeText.borderColor.b + ',' + this.getTransparentValue(shapeFreeText.borderColor) + ')';
            var modifiedFontSize = this.convertPointToPixel(shapeFreeText.font.size);
            shapeAnnotation.FontSize = modifiedFontSize;
            shapeAnnotation.FontFamily = this.getFontFamilyString(shapeFreeText.font._fontFamily);
        }
        for (var i = 0; i < lineAnnot.reviewHistory.count; i++) {
            shapeAnnotation.State = this.getStateString(lineAnnot.reviewHistory.at(parseInt(i.toString(), 10)).state);
            shapeAnnotation.StateModel = this.getStateModelString(lineAnnot.reviewHistory.at(parseInt(i.toString(), 10)).stateModel);
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.State) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.StateModel)) {
            shapeAnnotation.State = 'Unmarked';
            shapeAnnotation.StateModel = 'None';
        }
        shapeAnnotation.Comments = new Array();
        for (var i = 0; i < lineAnnot.comments.count; i++) {
            var childComment = this.loadPopupAnnotation(lineAnnot.comments.at(i), height, width, pageRotation, null, i);
            shapeAnnotation.Comments.push(childComment);
            this.addChildComments(childComment, shapeAnnotation.Comments);
        }
        shapeAnnotation.Bounds = this.getBounds(lineAnnot.bounds, height, width, pageRotation);
        shapeAnnotation.LineHeadStart = this.getLineEndingStyleString(lineAnnot.lineEndingStyle.begin);
        shapeAnnotation.LineHeadEnd = this.getLineEndingStyleString(lineAnnot.lineEndingStyle.end);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot._borderEffect)) {
            if (lineAnnot._borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                shapeAnnotation.IsCloudShape = true;
                shapeAnnotation.CloudIntensity = lineAnnot._borderEffect.intensity;
            }
            else {
                shapeAnnotation.IsCloudShape = false;
                shapeAnnotation.CloudIntensity = 0;
            }
        }
        else {
            shapeAnnotation.IsCloudShape = false;
            shapeAnnotation.CloudIntensity = 0;
        }
        shapeAnnotation.VertexPoints = this.getLinePoints(lineAnnot.linePoints, height, width, pageRotation, lineAnnot._page);
        if (lineAnnot._dictionary.has('RD') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot._dictionary.get('RD'))) {
            shapeAnnotation.RectangleDifference = lineAnnot._dictionary.get('RD');
        }
        else {
            shapeAnnotation.RectangleDifference = new Array();
        }
        this.updateIsLockProperty(shapeAnnotation, lineAnnot);
        if (lineAnnot._dictionary.has('AllowedInteractions')) {
            var allowedInteractions = lineAnnot.getValues('AllowedInteractions');
            var text = allowedInteractions[0];
            shapeAnnotation.AllowedInteractions = JSON.parse(text);
        }
        else if (lineAnnot._dictionary.has('allowedinteractions')) {
            var allowedInteractions = lineAnnot.getValues('allowedinteractions');
            var text = allowedInteractions[0];
            shapeAnnotation.AllowedInteractions = JSON.parse(text);
        }
        if (shapeAnnotation.IsLocked && this.pdfViewer.annotationSettings.allowedInteractions) {
            shapeAnnotation.AllowedInteractions = this.updateAllowedInteractionsWithSettings(shapeAnnotation, lineAnnot);
        }
        var color = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot.color) ? lineAnnot.color : { r: 0, g: 0, b: 0 };
        shapeAnnotation.StrokeColor = 'rgba(' + color.r + ',' + color.g + ',' + color.b + ',' + this.getTransparentValue(color) + ')';
        var fillOpacity = this.getTransparentValue(lineAnnot.color);
        if (lineAnnot._dictionary.has('FillOpacity') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot._dictionary.get('FillOpacity'))) {
            fillOpacity = parseInt(lineAnnot._dictionary.get('FillOpacity').toString(), 10);
        }
        fillOpacity = lineAnnot.innerColor ? fillOpacity : 0;
        lineAnnot.innerColor = lineAnnot.innerColor ? lineAnnot.innerColor : { r: 255, g: 255, b: 255 };
        shapeAnnotation.FillColor = 'rgba(' + lineAnnot.innerColor.r + ',' + lineAnnot.innerColor.g + ',' + lineAnnot.innerColor.b + ',' + fillOpacity + ')';
        if (lineAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot._dictionary.get('CustomData'))) {
            var customData = lineAnnot._dictionary.get('CustomData');
            if (customData != null) {
                shapeAnnotation.ExistingCustomData = customData;
            }
        }
        if ((lineAnnot._dictionary.has('AnnotationSelectorSettings') || lineAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot._dictionary.get('annotationselectorsettings'))))) {
            var AnnotationSelectorSettings = lineAnnot._dictionary.get('AnnotationSelectorSettings') ? lineAnnot._dictionary.get('AnnotationSelectorSettings') : lineAnnot._dictionary.get('annotationselectorsettings');
            shapeAnnotation.AnnotationSelectorSettings = AnnotationSelectorSettings;
        }
        if (lineAnnot._dictionary.has('IsPrint')) {
            shapeAnnotation.IsPrint = lineAnnot._dictionary.get('IsPrint');
        }
        shapeAnnotation.templateAppearanceId = (lineAnnot._dictionary.get('NM'));
        var appearanceEntry = this.pdfViewer.annotationModule && this.pdfViewer.annotationModule.appearanceCache &&
            this.pdfViewer.annotationModule.appearanceCache[shapeAnnotation.templateAppearanceId];
        if (appearanceEntry && appearanceEntry.appearanceImage) {
            shapeAnnotation.hasPdfAppearance = true;
            shapeAnnotation.templateAppearanceImage = appearanceEntry.appearanceImage;
        }
        if (lineAnnot.lineIntent === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineIntent */ .tUK.lineArrow || !lineAnnot._dictionary.has('Measure')) {
            return shapeAnnotation;
        }
        else {
            var measureShapeAnnotation = new MeasureShapeAnnotationBase(shapeAnnotation);
            if (lineAnnot._dictionary.has('Measure')) {
                measureShapeAnnotation.Calibrate = this.getMeasureObject(lineAnnot);
            }
            measureShapeAnnotation.AnnotationIndex = index;
            measureShapeAnnotation.Indent = this.getLineIndentString(lineAnnot.lineIntent);
            measureShapeAnnotation.Caption = lineAnnot.caption.cap;
            measureShapeAnnotation.LeaderLength = this.convertPointToPixel(lineAnnot.leaderExt);
            measureShapeAnnotation.LeaderLineExtension = this.convertPointToPixel(lineAnnot.leaderLine);
            measureShapeAnnotation.ExistingCustomData = shapeAnnotation.ExistingCustomData;
            if (lineAnnot._dictionary.has('LLO')) {
                measureShapeAnnotation.LeaderLineOffset = Number(lineAnnot._dictionary.get('LLO'));
            }
            else {
                measureShapeAnnotation.LeaderLineOffset = 0;
            }
            measureShapeAnnotation.CaptionPosition = lineAnnot.caption.type.toString();
            if (lineAnnot.flags === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.readOnly) {
                measureShapeAnnotation.IsCommentLock = true;
            }
            else {
                measureShapeAnnotation.IsCommentLock = false;
            }
            if (lineAnnot.flags === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print) {
                measureShapeAnnotation.IsPrint = true;
            }
            if (lineAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot._dictionary.get('CustomData'))) {
                var customData = lineAnnot._dictionary.get('CustomData');
                if (customData != null) {
                    measureShapeAnnotation.ExistingCustomData = customData;
                }
            }
            if ((lineAnnot._dictionary.has('AnnotationSelectorSettings') || lineAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(lineAnnot._dictionary.get('annotationselectorsettings'))))) {
                var AnnotationSelectorSettings = lineAnnot._dictionary.get('AnnotationSelectorSettings') ? lineAnnot._dictionary.get('AnnotationSelectorSettings') : lineAnnot._dictionary.get('annotationselectorsettings');
                measureShapeAnnotation.AnnotationSelectorSettings = AnnotationSelectorSettings;
            }
            if (lineAnnot._dictionary.has('IsPrint')) {
                measureShapeAnnotation.IsPrint = lineAnnot._dictionary.get('IsPrint');
            }
            return measureShapeAnnotation;
        }
    };
    AnnotationRenderer.prototype.getTransparentValue = function (color) {
        return (color && color.isTransparent === true) ? 0 : 1;
    };
    AnnotationRenderer.prototype.getLinePoints = function (points, pageHeight, pageWidth, pageRotation, page) {
        var linePoints = [];
        var startingPoint = new AnnotPoint(points[0].x, points[0].y);
        var endingPoint = new AnnotPoint(points[1].x, points[1].y);
        var cropBox = this.getBothCropBoxValue(page);
        var cropBoxX = 0;
        var cropBoxY = 0;
        if (!(cropBox[0] === 0 && page.cropBox[2] === page.size.width && cropBox[1] === page.size.height)) {
            cropBoxX = cropBox[0];
            cropBoxY = cropBox[1];
        }
        if (pageRotation === 0) {
            startingPoint = { X: this.convertPointToPixel(points[0].x) - this.convertPointToPixel(cropBoxX),
                Y: (pageHeight - this.convertPointToPixel(points[0].y)) + this.convertPointToPixel(cropBoxY) };
            endingPoint = { X: this.convertPointToPixel(points[1].x) - this.convertPointToPixel(cropBoxX),
                Y: (pageHeight - this.convertPointToPixel(points[1].y)) + this.convertPointToPixel(cropBoxY) };
        }
        else if (pageRotation === 1) {
            startingPoint = { X: this.convertPointToPixel(points[0].y), Y: this.convertPointToPixel(points[0].x) };
            endingPoint = { X: this.convertPointToPixel(points[1].y), Y: this.convertPointToPixel(points[1].x) };
        }
        else if (pageRotation === 2) {
            startingPoint = { X: pageWidth - this.convertPointToPixel(points[0].x), Y: this.convertPointToPixel(points[0].y) };
            endingPoint = { X: pageWidth - this.convertPointToPixel(points[1].x), Y: this.convertPointToPixel(points[1].y) };
        }
        else if (pageRotation === 3) {
            startingPoint = { X: (pageWidth - this.convertPointToPixel(points[0].y)),
                Y: (pageHeight - this.convertPointToPixel(points[0].x)) };
            endingPoint = { X: pageWidth - this.convertPointToPixel(points[1].y), Y: pageHeight - this.convertPointToPixel(points[1].x) };
        }
        linePoints.push(startingPoint);
        linePoints.push(endingPoint);
        return linePoints;
    };
    /**
     * @param {PdfEllipseAnnotation} ellipseAnnot - ellipseAnnot
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {PdfFreeTextAnnotation} shapeFreeText - shapeFreeTezt
     * @param {index} index - index
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadEllipseAnnotation = function (ellipseAnnot, height, width, pageRotation, shapeFreeText, index) {
        var shapeAnnotation = new ShapeAnnotationBase();
        shapeAnnotation.ShapeAnnotationType = 'Circle';
        shapeAnnotation.Author = ellipseAnnot.author;
        shapeAnnotation.AnnotationIndex = index;
        shapeAnnotation.AnnotName = ellipseAnnot.name;
        this.ensureUniqueAnnotName(shapeAnnotation);
        shapeAnnotation.Subject = ellipseAnnot.subject;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(ellipseAnnot.modifiedDate)) {
            shapeAnnotation.ModifiedDate = this.formatDate(ellipseAnnot.modifiedDate);
        }
        else {
            shapeAnnotation.ModifiedDate = this.formatDate(new Date());
        }
        shapeAnnotation.Note = this.getValidNoteContent(ellipseAnnot.text);
        shapeAnnotation.Thickness = ellipseAnnot.border.width;
        shapeAnnotation.BorderStyle = this.getBorderStylesString(ellipseAnnot.border.style);
        shapeAnnotation.BorderDashArray = ellipseAnnot.border.dash ? ellipseAnnot.border.dash : [];
        shapeAnnotation.Opacity = ellipseAnnot.opacity;
        shapeAnnotation.RotateAngle = this.getRotateAngleString(ellipseAnnot.rotate);
        shapeAnnotation.AnnotType = 'shape';
        for (var i = 0; i < ellipseAnnot.reviewHistory.count; i++) {
            shapeAnnotation.State = this.getStateString(ellipseAnnot.reviewHistory.at(parseInt(i.toString(), 10)).state);
            shapeAnnotation.StateModel = this.getStateModelString(ellipseAnnot.reviewHistory.at(parseInt(i.toString(), 10)).stateModel);
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.State) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.StateModel)) {
            shapeAnnotation.State = 'Unmarked';
            shapeAnnotation.StateModel = 'None';
        }
        shapeAnnotation.Comments = new Array();
        for (var i = 0; i < ellipseAnnot.comments.count; i++) {
            var childComment = this.loadPopupAnnotation(ellipseAnnot.comments.at(i), height, width, pageRotation, null, i);
            shapeAnnotation.Comments.push(childComment);
            this.addChildComments(childComment, shapeAnnotation.Comments);
        }
        shapeAnnotation.Bounds = this.getBounds(ellipseAnnot.bounds, height, width, pageRotation);
        shapeAnnotation.LineHeadStart = 'None';
        shapeAnnotation.LineHeadEnd = 'None';
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(ellipseAnnot.borderEffect)) {
            if (ellipseAnnot.borderEffect && ellipseAnnot.borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                shapeAnnotation.IsCloudShape = true;
                shapeAnnotation.BorderStyle = 'Cloud';
                shapeAnnotation.CloudIntensity = ellipseAnnot.borderEffect.intensity;
            }
            else {
                shapeAnnotation.IsCloudShape = false;
                shapeAnnotation.CloudIntensity = 0;
            }
        }
        else {
            shapeAnnotation.IsCloudShape = false;
            shapeAnnotation.CloudIntensity = 0;
        }
        if (ellipseAnnot._dictionary.has('RD') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(ellipseAnnot._dictionary.get('RD'))) {
            shapeAnnotation.RectangleDifference = ellipseAnnot._dictionary.get('RD');
        }
        else {
            shapeAnnotation.RectangleDifference = new Array();
        }
        this.updateIsLockProperty(shapeAnnotation, ellipseAnnot);
        if (ellipseAnnot._dictionary.has('AllowedInteractions')) {
            var allowedInteractions = ellipseAnnot.getValues('AllowedInteractions');
            var text = allowedInteractions[0];
            shapeAnnotation.AllowedInteractions = JSON.parse(text);
        }
        else if (ellipseAnnot._dictionary.has('allowedinteractions')) {
            var allowedInteractions = ellipseAnnot.getValues('allowedinteractions');
            var text = allowedInteractions[0];
            shapeAnnotation.AllowedInteractions = JSON.parse(text);
        }
        if (shapeAnnotation.IsLocked && this.pdfViewer.annotationSettings.allowedInteractions) {
            shapeAnnotation.AllowedInteractions = this.updateAllowedInteractionsWithSettings(shapeAnnotation, ellipseAnnot);
        }
        shapeAnnotation.StrokeColor = 'rgba(' + ellipseAnnot.color.r + ',' + ellipseAnnot.color.g + ',' + ellipseAnnot.color.b + ',' + this.getTransparentValue(ellipseAnnot.color) + ')';
        var fillOpacity = this.getTransparentValue(ellipseAnnot.color);
        if (ellipseAnnot._dictionary.has('FillOpacity') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(ellipseAnnot._dictionary.get('FillOpacity'))) {
            fillOpacity = parseInt(ellipseAnnot._dictionary.get('FillOpacity').toString(), 10);
        }
        fillOpacity = ellipseAnnot.innerColor ? fillOpacity : 0;
        ellipseAnnot.innerColor = ellipseAnnot.innerColor ? ellipseAnnot.innerColor : { r: 255, g: 255, b: 255 };
        shapeAnnotation.FillColor = 'rgba(' + ellipseAnnot.innerColor.r + ',' + ellipseAnnot.innerColor.g + ',' + ellipseAnnot.innerColor.b + ',' + fillOpacity + ')';
        shapeAnnotation.EnableShapeLabel = false;
        if (shapeFreeText != null) {
            shapeAnnotation.ShapeLabelName = shapeFreeText.name;
            shapeAnnotation.EnableShapeLabel = true;
            shapeAnnotation.LabelContent = shapeFreeText.text;
            shapeAnnotation.LabelFillColor = 'rgba(' + shapeFreeText.color.r + ',' + shapeFreeText.color.g + ',' + shapeFreeText.color.b + ',' + this.getTransparentValue(shapeFreeText.color) + ')';
            shapeAnnotation.FontColor = 'rgba(' + shapeFreeText.textMarkUpColor.r + ',' + shapeFreeText.textMarkUpColor.g + ',' + shapeFreeText.textMarkUpColor.b + ',' + this.getTransparentValue(shapeFreeText.textMarkUpColor) + ')';
            shapeAnnotation.LabelBorderColor = 'rgba(' + shapeFreeText.borderColor.r + ',' + shapeFreeText.borderColor.g + ',' + shapeFreeText.borderColor.b + ',' + this.getTransparentValue(shapeFreeText.borderColor) + ')';
            var modifiedFontSize = this.convertPointToPixel(shapeFreeText.font.size);
            shapeAnnotation.FontSize = modifiedFontSize;
        }
        if (ellipseAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(ellipseAnnot._dictionary.get('CustomData'))) {
            var customData = ellipseAnnot._dictionary.get('CustomData');
            if (customData != null) {
                shapeAnnotation.ExistingCustomData = customData;
            }
        }
        if ((ellipseAnnot._dictionary.has('AnnotationSelectorSettings') || ellipseAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(ellipseAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(ellipseAnnot._dictionary.get('annotationselectorsettings'))))) {
            var AnnotationSelectorSettings = ellipseAnnot._dictionary.get('AnnotationSelectorSettings') ? ellipseAnnot._dictionary.get('AnnotationSelectorSettings') : ellipseAnnot._dictionary.get('annotationselectorsettings');
            shapeAnnotation.AnnotationSelectorSettings = AnnotationSelectorSettings;
        }
        if (ellipseAnnot._dictionary.has('IsPrint')) {
            shapeAnnotation.IsPrint = ellipseAnnot._dictionary.get('IsPrint');
        }
        shapeAnnotation.templateAppearanceId = (ellipseAnnot._dictionary.get('NM'));
        var appearanceEntry = this.pdfViewer.annotationModule && this.pdfViewer.annotationModule.appearanceCache &&
            this.pdfViewer.annotationModule.appearanceCache[shapeAnnotation.templateAppearanceId];
        if (appearanceEntry && appearanceEntry.appearanceImage) {
            shapeAnnotation.hasPdfAppearance = true;
            shapeAnnotation.templateAppearanceImage = appearanceEntry.appearanceImage;
        }
        if (ellipseAnnot._dictionary.has('Measure')) {
            shapeAnnotation.FillColor = 'rgba(' + ellipseAnnot.innerColor.r + ',' + ellipseAnnot.innerColor.g + ',' + ellipseAnnot.innerColor.b + ',' + fillOpacity + ')';
            var measureShapeAnnotation = new MeasureShapeAnnotationBase(shapeAnnotation);
            measureShapeAnnotation.Calibrate = this.getMeasureObject(ellipseAnnot);
            if (ellipseAnnot._dictionary.has('IT')) {
                var entry = ellipseAnnot._dictionary.get('IT');
                if (entry instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._PdfName */ .TGT) {
                    measureShapeAnnotation.Indent = entry.name;
                }
            }
            else {
                measureShapeAnnotation.Indent = 'PolyLineDimension';
            }
            measureShapeAnnotation.AnnotationIndex = index;
            measureShapeAnnotation.Caption = false;
            measureShapeAnnotation.LeaderLength = 0;
            measureShapeAnnotation.LeaderLineExtension = 0;
            measureShapeAnnotation.LeaderLineOffset = 0;
            measureShapeAnnotation.CaptionPosition = '';
            if (ellipseAnnot.flags === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.readOnly) {
                measureShapeAnnotation.IsCommentLock = true;
            }
            else {
                measureShapeAnnotation.IsCommentLock = false;
            }
            if (ellipseAnnot.flags === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print) {
                measureShapeAnnotation.IsPrint = true;
            }
            if (ellipseAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(ellipseAnnot._dictionary.get('CustomData'))) {
                var customData = ellipseAnnot._dictionary.get('CustomData');
                if (customData != null) {
                    measureShapeAnnotation.ExistingCustomData = customData;
                }
            }
            if ((ellipseAnnot._dictionary.has('AnnotationSelectorSettings') || ellipseAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(ellipseAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(ellipseAnnot._dictionary.get('annotationselectorsettings'))))) {
                var AnnotationSelectorSettings = ellipseAnnot._dictionary.get('AnnotationSelectorSettings') ? ellipseAnnot._dictionary.get('AnnotationSelectorSettings') : ellipseAnnot._dictionary.get('annotationselectorsettings');
                shapeAnnotation.AnnotationSelectorSettings = AnnotationSelectorSettings;
            }
            if (ellipseAnnot._dictionary.has('IsPrint')) {
                measureShapeAnnotation.IsPrint = ellipseAnnot._dictionary.get('IsPrint');
            }
            return measureShapeAnnotation;
        }
        else {
            return shapeAnnotation;
        }
    };
    /**
     * @param {PdfPolygonAnnotation} polygonAnnot - polygonAnnot
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {PdfFreeTextAnnotation} shapeFreeText - shapeFreeText
     * @param {index} index - index
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadPolygonAnnotation = function (polygonAnnot, height, width, pageRotation, shapeFreeText, index) {
        var shapeAnnotation = new ShapeAnnotationBase();
        shapeAnnotation.ShapeAnnotationType = 'Polygon';
        shapeAnnotation.Author = polygonAnnot.author;
        shapeAnnotation.AnnotationIndex = index;
        shapeAnnotation.AnnotName = polygonAnnot.name;
        this.ensureUniqueAnnotName(shapeAnnotation);
        shapeAnnotation.Subject = polygonAnnot.subject;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot.modifiedDate)) {
            shapeAnnotation.ModifiedDate = this.formatDate(polygonAnnot.modifiedDate);
        }
        else {
            shapeAnnotation.ModifiedDate = this.formatDate(new Date());
        }
        shapeAnnotation.Note = this.getValidNoteContent(polygonAnnot.text);
        shapeAnnotation.Thickness = polygonAnnot.border.width;
        shapeAnnotation.BorderStyle = this.getBorderStylesString(polygonAnnot.border.style);
        shapeAnnotation.BorderDashArray = polygonAnnot.border.dash ? polygonAnnot.border.dash : [];
        shapeAnnotation.Opacity = polygonAnnot.opacity;
        shapeAnnotation.RotateAngle = this.getRotateAngleString(polygonAnnot.rotate);
        shapeAnnotation.AnnotType = 'shape';
        for (var i = 0; i < polygonAnnot.reviewHistory.count; i++) {
            shapeAnnotation.State = this.getStateString(polygonAnnot.reviewHistory.at(parseInt(i.toString(), 10)).state);
            shapeAnnotation.StateModel = this.getStateModelString(polygonAnnot.reviewHistory.at(parseInt(i.toString(), 10)).stateModel);
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.State) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.StateModel)) {
            shapeAnnotation.State = 'Unmarked';
            shapeAnnotation.StateModel = 'None';
        }
        shapeAnnotation.Comments = new Array();
        for (var i = 0; i < polygonAnnot.comments.count; i++) {
            var childComment = this.loadPopupAnnotation(polygonAnnot.comments.at(i), height, width, pageRotation, null, i);
            shapeAnnotation.Comments.push(childComment);
            this.addChildComments(childComment, shapeAnnotation.Comments);
        }
        shapeAnnotation.Bounds = this.getBounds(polygonAnnot.bounds, height, width, pageRotation);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('Vertices'))) {
            shapeAnnotation.VertexPoints = this.getVertexPoints(polygonAnnot._dictionary.get('Vertices'), width, height, pageRotation, polygonAnnot._page);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.VertexPoints) && JSON.stringify(shapeAnnotation.VertexPoints[0]) !==
            JSON.stringify(shapeAnnotation.VertexPoints[shapeAnnotation.VertexPoints.length - 1])) {
            shapeAnnotation.VertexPoints.push(shapeAnnotation.VertexPoints[0]);
        }
        shapeAnnotation.StrokeColor = 'rgba(' + polygonAnnot.color.r + ',' + polygonAnnot.color.g + ',' + polygonAnnot.color.b + ',' + this.getTransparentValue(polygonAnnot.color) + ')';
        var fillOpacity = this.getTransparentValue(polygonAnnot.color);
        if (polygonAnnot._dictionary.has('FillOpacity') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('FillOpacity'))) {
            fillOpacity = parseInt(polygonAnnot._dictionary.get('FillOpacity').toString(), 10);
        }
        fillOpacity = polygonAnnot.innerColor ? fillOpacity : 0;
        polygonAnnot.innerColor = polygonAnnot.innerColor ? polygonAnnot.innerColor : { r: 255, g: 255, b: 255 };
        shapeAnnotation.FillColor = 'rgba(' + polygonAnnot.innerColor.r + ',' + polygonAnnot.innerColor.g + ',' + polygonAnnot.innerColor.b + ',' + fillOpacity + ')';
        shapeAnnotation.LineHeadStart = 'None';
        shapeAnnotation.LineHeadEnd = 'None';
        shapeAnnotation.EnableShapeLabel = false;
        if (shapeFreeText != null) {
            shapeAnnotation.ShapeLabelName = shapeFreeText.name;
            shapeAnnotation.EnableShapeLabel = true;
            shapeAnnotation.LabelContent = shapeFreeText.text;
            shapeAnnotation.LabelFillColor = 'rgba(' + shapeFreeText.color.r + ',' + shapeFreeText.color.g + ',' + shapeFreeText.color.b + ',' + this.getTransparentValue(shapeFreeText.color) + ')';
            shapeAnnotation.FontColor = 'rgba(' + shapeFreeText.textMarkUpColor.r + ',' + shapeFreeText.textMarkUpColor.g + ',' + shapeFreeText.textMarkUpColor.b + ',' + this.getTransparentValue(shapeFreeText.textMarkUpColor) + ')';
            shapeAnnotation.LabelBorderColor = 'rgba(' + shapeFreeText.borderColor.r + ',' + shapeFreeText.borderColor.g + ',' + shapeFreeText.borderColor.b + ',' + this.getTransparentValue(shapeFreeText.borderColor) + ')';
            var modifiedFontSize = this.convertPointToPixel(shapeFreeText.font.size);
            shapeAnnotation.FontSize = modifiedFontSize;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot.borderEffect)) {
            if (polygonAnnot.borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                shapeAnnotation.IsCloudShape = true;
                shapeAnnotation.BorderStyle = 'Cloud';
                shapeAnnotation.CloudIntensity = polygonAnnot.borderEffect.intensity;
            }
            else {
                shapeAnnotation.IsCloudShape = false;
                shapeAnnotation.CloudIntensity = 0;
            }
        }
        else {
            shapeAnnotation.IsCloudShape = false;
            shapeAnnotation.CloudIntensity = 0;
        }
        if (polygonAnnot._dictionary.has('RD') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('RD'))) {
            shapeAnnotation.RectangleDifference = polygonAnnot._dictionary.get('RD');
        }
        else {
            shapeAnnotation.RectangleDifference = new Array();
        }
        this.updateIsLockProperty(shapeAnnotation, polygonAnnot);
        if (polygonAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('CustomData'))) {
            var customData = polygonAnnot._dictionary.get('CustomData');
            if (customData != null) {
                shapeAnnotation.ExistingCustomData = customData;
            }
        }
        if (polygonAnnot._dictionary.has('AllowedInteractions')) {
            var allowedInteractions = polygonAnnot.getValues('AllowedInteractions');
            var text = allowedInteractions[0];
            shapeAnnotation.AllowedInteractions = JSON.parse(text);
        }
        else if (polygonAnnot._dictionary.has('allowedinteractions')) {
            var allowedInteractions = polygonAnnot.getValues('allowedinteractions');
            var text = allowedInteractions[0];
            shapeAnnotation.AllowedInteractions = JSON.parse(text);
        }
        if (shapeAnnotation.IsLocked && this.pdfViewer.annotationSettings.allowedInteractions) {
            shapeAnnotation.AllowedInteractions = this.updateAllowedInteractionsWithSettings(shapeAnnotation, polygonAnnot);
        }
        if ((polygonAnnot._dictionary.has('AnnotationSelectorSettings') || polygonAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('annotationselectorsettings'))))) {
            var AnnotationSelectorSettings = polygonAnnot._dictionary.get('AnnotationSelectorSettings') ? polygonAnnot._dictionary.get('AnnotationSelectorSettings') : polygonAnnot._dictionary.get('annotationselectorsettings');
            shapeAnnotation.AnnotationSelectorSettings = AnnotationSelectorSettings;
        }
        if (polygonAnnot._dictionary.has('IsPrint')) {
            shapeAnnotation.IsPrint = polygonAnnot._dictionary.get('IsPrint');
        }
        shapeAnnotation.templateAppearanceId = (polygonAnnot._dictionary.get('NM'));
        var appearanceEntry = this.pdfViewer.annotationModule && this.pdfViewer.annotationModule.appearanceCache &&
            this.pdfViewer.annotationModule.appearanceCache[shapeAnnotation.templateAppearanceId];
        if (appearanceEntry && appearanceEntry.appearanceImage) {
            shapeAnnotation.hasPdfAppearance = true;
            shapeAnnotation.templateAppearanceImage = appearanceEntry.appearanceImage;
        }
        if (polygonAnnot._dictionary.has('Measure')) {
            var measureShapeAnnotation = new MeasureShapeAnnotationBase(shapeAnnotation);
            if (polygonAnnot._dictionary.has('IT') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('IT'))) {
                measureShapeAnnotation.Indent = polygonAnnot._dictionary.get('IT').name;
            }
            else {
                measureShapeAnnotation.Indent = 'PolygonDimension';
            }
            measureShapeAnnotation.Calibrate = this.getMeasureObject(polygonAnnot);
            if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureShapeAnnotation.Calibrate)) {
                return shapeAnnotation;
            }
            if (measureShapeAnnotation.Indent === 'PolygonVolume' && polygonAnnot._dictionary.has('Depth') && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('Depth')))) {
                measureShapeAnnotation.Calibrate.Depth = polygonAnnot._dictionary.get('Depth');
            }
            measureShapeAnnotation.AnnotationIndex = index;
            measureShapeAnnotation.Caption = false;
            measureShapeAnnotation.LeaderLength = this.convertPointToPixel(polygonAnnot.lineExtension);
            measureShapeAnnotation.LeaderLineExtension = 0;
            measureShapeAnnotation.LeaderLineOffset = 0;
            measureShapeAnnotation.CaptionPosition = '';
            if (polygonAnnot.flags === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.readOnly) {
                measureShapeAnnotation.IsCommentLock = true;
            }
            else {
                measureShapeAnnotation.IsCommentLock = false;
            }
            if (polygonAnnot.flags === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print) {
                measureShapeAnnotation.IsPrint = true;
            }
            if (polygonAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('CustomData'))) {
                var customData = polygonAnnot._dictionary.get('CustomData');
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(customData)) {
                    measureShapeAnnotation.ExistingCustomData = customData;
                }
            }
            if ((polygonAnnot._dictionary.has('AnnotationSelectorSettings') || polygonAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polygonAnnot._dictionary.get('annotationselectorsettings'))))) {
                var AnnotationSelectorSettings = polygonAnnot._dictionary.get('AnnotationSelectorSettings') ? polygonAnnot._dictionary.get('AnnotationSelectorSettings') : polygonAnnot._dictionary.get('annotationselectorsettings');
                measureShapeAnnotation.AnnotationSelectorSettings = AnnotationSelectorSettings;
            }
            if (polygonAnnot._dictionary.has('IsPrint')) {
                measureShapeAnnotation.IsPrint = polygonAnnot._dictionary.get('IsPrint');
            }
            return measureShapeAnnotation;
        }
        else {
            return shapeAnnotation;
        }
    };
    /**
     * @param {PdfPolyLineAnnotation} polyLineAnnot - polyLineAnnot
     * @param {number} height -height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {PdfFreeTextAnnotation} shapeFreeText - shapeFreeText
     * @param {index} index - index
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadPolylineAnnotation = function (polyLineAnnot, height, width, pageRotation, shapeFreeText, index) {
        var shapeAnnotation = new ShapeAnnotationBase();
        shapeAnnotation.ShapeAnnotationType = 'Polyline';
        shapeAnnotation.Author = polyLineAnnot.author;
        shapeAnnotation.AnnotationIndex = index;
        shapeAnnotation.AnnotName = polyLineAnnot.name;
        this.ensureUniqueAnnotName(shapeAnnotation);
        shapeAnnotation.Subject = polyLineAnnot.subject;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot.modifiedDate)) {
            shapeAnnotation.ModifiedDate = this.formatDate(polyLineAnnot.modifiedDate);
        }
        else {
            shapeAnnotation.ModifiedDate = this.formatDate(new Date());
        }
        shapeAnnotation.Note = this.getValidNoteContent(polyLineAnnot.text);
        shapeAnnotation.Thickness = polyLineAnnot.border.width;
        shapeAnnotation.BorderStyle = this.getBorderStylesString(polyLineAnnot.border.style);
        shapeAnnotation.BorderDashArray = polyLineAnnot.border.dash ? polyLineAnnot.border.dash : [];
        shapeAnnotation.Opacity = polyLineAnnot.opacity;
        shapeAnnotation.RotateAngle = this.getRotateAngleString(polyLineAnnot.rotate);
        shapeAnnotation.AnnotType = 'shape';
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot.reviewHistory)) {
            for (var i = 0; i < polyLineAnnot.reviewHistory.count; i++) {
                shapeAnnotation.State = this.getStateString(polyLineAnnot.reviewHistory.at(parseInt(i.toString(), 10)).state);
                shapeAnnotation.StateModel = this.getStateModelString(polyLineAnnot.reviewHistory.at(parseInt(i.toString(), 10)).
                    stateModel);
            }
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.State) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(shapeAnnotation.StateModel)) {
            shapeAnnotation.State = 'Unmarked';
            shapeAnnotation.StateModel = 'None';
        }
        shapeAnnotation.Comments = new Array();
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot.comments)) {
            for (var i = 0; i < polyLineAnnot.comments.count; i++) {
                var childComment = this.loadPopupAnnotation(polyLineAnnot.comments.at(i), height, width, pageRotation, null, i);
                shapeAnnotation.Comments.push(childComment);
                this.addChildComments(childComment, shapeAnnotation.Comments);
            }
        }
        shapeAnnotation.Bounds = this.getBounds(polyLineAnnot.bounds, height, width, pageRotation);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot._dictionary.get('Vertices'))) {
            shapeAnnotation.VertexPoints = this.getVertexPoints(polyLineAnnot._dictionary.get('Vertices'), width, height, pageRotation, polyLineAnnot._page);
        }
        shapeAnnotation.StrokeColor = 'rgba(' + polyLineAnnot.color.r + ',' + polyLineAnnot.color.g + ',' + polyLineAnnot.color.b + ',' + this.getTransparentValue(polyLineAnnot.color) + ')';
        var fillOpacity = this.getTransparentValue(polyLineAnnot.color);
        if (polyLineAnnot._dictionary.has('FillOpacity') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot._dictionary.get('FillOpacity'))) {
            fillOpacity = parseInt(polyLineAnnot._dictionary.get('FillOpacity').toString(), 10);
        }
        fillOpacity = polyLineAnnot.innerColor ? fillOpacity : 0;
        polyLineAnnot.innerColor = polyLineAnnot.innerColor ? polyLineAnnot.innerColor : { r: 255, g: 255, b: 255 };
        shapeAnnotation.FillColor = 'rgba(' + polyLineAnnot.innerColor.r + ',' + polyLineAnnot.innerColor.g + ',' + polyLineAnnot.innerColor.b + ',' + fillOpacity + ')';
        shapeAnnotation.LineHeadStart = this.getLineEndingStyleString(polyLineAnnot.beginLineStyle);
        shapeAnnotation.LineHeadEnd = this.getLineEndingStyleString(polyLineAnnot.endLineStyle);
        shapeAnnotation.EnableShapeLabel = false;
        if (shapeFreeText != null) {
            shapeAnnotation.ShapeLabelName = shapeFreeText.name;
            shapeAnnotation.EnableShapeLabel = true;
            shapeAnnotation.LabelContent = shapeFreeText.text;
            shapeAnnotation.LabelFillColor = 'rgba(' + shapeFreeText.color.r + ',' + shapeFreeText.color.g + ',' + shapeFreeText.color.b + ',' + this.getTransparentValue(shapeFreeText.color) + ')';
            shapeAnnotation.FontColor = 'rgba(' + shapeFreeText.textMarkUpColor.r + ',' + shapeFreeText.textMarkUpColor.g + ',' + shapeFreeText.textMarkUpColor.b + ',' + this.getTransparentValue(shapeFreeText.textMarkUpColor) + ')';
            shapeAnnotation.LabelBorderColor = 'rgba(' + shapeFreeText.borderColor.r + ',' + shapeFreeText.borderColor.g + ',' + shapeFreeText.borderColor.b + ',' + this.getTransparentValue(shapeFreeText.borderColor) + ')';
            var modifiedFontSize = this.convertPointToPixel(shapeFreeText.font.size);
            shapeAnnotation.FontSize = modifiedFontSize;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot._borderEffect)) {
            if (polyLineAnnot._borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                shapeAnnotation.IsCloudShape = true;
                shapeAnnotation.CloudIntensity = polyLineAnnot._borderEffect.intensity;
            }
            else {
                shapeAnnotation.IsCloudShape = false;
                shapeAnnotation.CloudIntensity = 0;
            }
        }
        else {
            shapeAnnotation.IsCloudShape = false;
            shapeAnnotation.CloudIntensity = 0;
        }
        if (polyLineAnnot._dictionary.has('RD') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot._dictionary.get('RD'))) {
            shapeAnnotation.RectangleDifference = polyLineAnnot._dictionary.get('RD');
        }
        else {
            shapeAnnotation.RectangleDifference = new Array();
        }
        this.updateIsLockProperty(shapeAnnotation, polyLineAnnot);
        if (polyLineAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot._dictionary.get('CustomData'))) {
            var customData = polyLineAnnot._dictionary.get('CustomData');
            if (customData != null) {
                shapeAnnotation.ExistingCustomData = customData;
            }
        }
        if (polyLineAnnot._dictionary.has('AllowedInteractions')) {
            var allowedInteractions = polyLineAnnot.getValues('AllowedInteractions');
            var text = allowedInteractions[0];
            shapeAnnotation.AllowedInteractions = JSON.parse(text);
        }
        else if (polyLineAnnot._dictionary.has('allowedinteractions')) {
            var allowedInteractions = polyLineAnnot.getValues('allowedinteractions');
            var text = allowedInteractions[0];
            shapeAnnotation.AllowedInteractions = JSON.parse(text);
        }
        if (shapeAnnotation.IsLocked && this.pdfViewer.annotationSettings.allowedInteractions) {
            shapeAnnotation.AllowedInteractions = this.updateAllowedInteractionsWithSettings(shapeAnnotation, polyLineAnnot);
        }
        if ((polyLineAnnot._dictionary.has('AnnotationSelectorSettings') || polyLineAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot._dictionary.get('annotationselectorsettings'))))) {
            var AnnotationSelectorSettings = polyLineAnnot._dictionary.get('AnnotationSelectorSettings') ? polyLineAnnot._dictionary.get('AnnotationSelectorSettings') : polyLineAnnot._dictionary.get('annotationselectorsettings');
            shapeAnnotation.AnnotationSelectorSettings = AnnotationSelectorSettings;
        }
        if (polyLineAnnot._dictionary.has('IsPrint')) {
            shapeAnnotation.IsPrint = polyLineAnnot._dictionary.get('IsPrint');
        }
        shapeAnnotation.templateAppearanceId = (polyLineAnnot._dictionary.get('NM'));
        var appearanceEntry = this.pdfViewer.annotationModule && this.pdfViewer.annotationModule.appearanceCache &&
            this.pdfViewer.annotationModule.appearanceCache[shapeAnnotation.templateAppearanceId];
        if (appearanceEntry && appearanceEntry.appearanceImage) {
            shapeAnnotation.hasPdfAppearance = true;
            shapeAnnotation.templateAppearanceImage = appearanceEntry.appearanceImage;
        }
        if (polyLineAnnot._dictionary.has('Measure')) {
            shapeAnnotation.FillColor = 'rgba(' + polyLineAnnot.innerColor.r + ',' + polyLineAnnot.innerColor.g + ',' + polyLineAnnot.innerColor.b + ',' + fillOpacity + ')';
            var measureShapeAnnotation = new MeasureShapeAnnotationBase(shapeAnnotation);
            measureShapeAnnotation.Calibrate = this.getMeasureObject(polyLineAnnot);
            if (polyLineAnnot._dictionary.has('IT')) {
                measureShapeAnnotation.Indent = polyLineAnnot._dictionary.get('IT').name;
            }
            else {
                measureShapeAnnotation.Indent = 'PolyLineDimension';
            }
            measureShapeAnnotation.AnnotationIndex = index;
            measureShapeAnnotation.Caption = false;
            measureShapeAnnotation.LeaderLength = this.convertPointToPixel(polyLineAnnot.lineExtension);
            measureShapeAnnotation.LeaderLineExtension = 0;
            measureShapeAnnotation.LeaderLineOffset = 0;
            measureShapeAnnotation.CaptionPosition = '';
            if (polyLineAnnot.flags === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.readOnly) {
                measureShapeAnnotation.IsCommentLock = true;
            }
            else {
                measureShapeAnnotation.IsCommentLock = false;
            }
            if (polyLineAnnot.flags === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print) {
                measureShapeAnnotation.IsPrint = true;
            }
            if (polyLineAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot._dictionary.get('CustomData'))) {
                var customData = polyLineAnnot._dictionary.get('CustomData');
                if (customData != null) {
                    measureShapeAnnotation.ExistingCustomData = customData;
                }
            }
            if ((polyLineAnnot._dictionary.has('AnnotationSelectorSettings') || polyLineAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(polyLineAnnot._dictionary.get('annotationselectorsettings'))))) {
                var AnnotationSelectorSettings = polyLineAnnot._dictionary.get('AnnotationSelectorSettings') ? polyLineAnnot._dictionary.get('AnnotationSelectorSettings') : polyLineAnnot._dictionary.get('annotationselectorsettings');
                measureShapeAnnotation.AnnotationSelectorSettings = AnnotationSelectorSettings;
            }
            if (polyLineAnnot._dictionary.has('IsPrint')) {
                measureShapeAnnotation.IsPrint = polyLineAnnot._dictionary.get('IsPrint');
            }
            return measureShapeAnnotation;
        }
        else {
            return shapeAnnotation;
        }
    };
    /**
     * @private
     * @param {PdfRubberStampAnnotation} annotation - annotation
     * @param {number} pageNumber - pageNumber
     * @param {index} index - index
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadSignatureImage = function (annotation, pageNumber, index) {
        var stampAnnotation = annotation;
        var formsFields = new SignatureAnnotationBase();
        formsFields.SignatureName = stampAnnotation.name;
        formsFields.AnnotationIndex = index;
        var dictionary = annotation._dictionary.get('AP');
        if (dictionary === null) {
            var pdfReference = annotation._dictionary.get('AP');
            if (pdfReference !== null && pdfReference.Object !== null) {
                dictionary = pdfReference.Object;
            }
        }
        if (dictionary !== null && dictionary.has('N')) {
            this.m_renderer.findStampImage(annotation);
        }
        formsFields.Bounds = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_1__/* .Rect */ .rw(stampAnnotation.bounds.x, stampAnnotation.bounds.y, stampAnnotation.bounds.width, stampAnnotation.bounds.height);
        formsFields.PathData = this.m_renderer.imageData;
        formsFields.AnnotationType = 'SignatureImage';
        formsFields.PageNumber = pageNumber;
        formsFields.Opacity = stampAnnotation.opacity;
        formsFields.StrokeColor = 'rgba(' + stampAnnotation.color.r + ',' + stampAnnotation.color.g + ',' + stampAnnotation.color.b + ',' + this.getTransparentValue(stampAnnotation.color) + ')';
        return formsFields;
    };
    AnnotationRenderer.prototype.getMeasureObject = function (annotation) {
        var measureObject = new Measure();
        var measureDictionary;
        if (annotation._dictionary.has('Measure')) {
            measureDictionary = annotation._dictionary.get('Measure');
        }
        if (measureDictionary.has('R')) {
            measureObject.Ratio = measureDictionary.get('R');
        }
        else {
            return null;
        }
        var xList;
        if (measureDictionary.has('X')) {
            xList = this.getMeasureValues(measureDictionary.getArray('X'));
        }
        measureObject.X = xList;
        var distanceList;
        if (measureDictionary.has('D')) {
            distanceList = this.getMeasureValues(measureDictionary.getArray('D'));
        }
        measureObject.Distance = distanceList;
        var areaList;
        if (measureDictionary.has('A')) {
            areaList = this.getMeasureValues(measureDictionary.getArray('A'));
        }
        measureObject.Area = areaList;
        var angleList;
        if (measureDictionary.has('T')) {
            angleList = this.getMeasureValues(measureDictionary.getArray('T'));
        }
        measureObject.Angle = angleList;
        var volumeList;
        if (measureDictionary.has('V')) {
            volumeList = this.getMeasureValues(measureDictionary.getArray('V'));
        }
        measureObject.Volume = volumeList;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureDictionary) && measureDictionary.has('TargetUnitConversion')) {
            measureObject.TargetUnitConversion = measureDictionary.get('TargetUnitConversion').FloatValue;
        }
        else {
            measureObject.TargetUnitConversion = 0;
        }
        return measureObject;
    };
    AnnotationRenderer.prototype.getMeasureValues = function (arrayValues) {
        var measureValuesArray = new Array();
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(arrayValues)) {
            for (var index = 0; index < arrayValues.length; index++) {
                var measureFormat = arrayValues[parseInt(index.toString(), 10)];
                var measureValue = new NumberFormat();
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureFormat)) {
                    if (measureFormat.has('D') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureFormat.get('D'))) {
                        measureValue.Denominator = measureFormat.get('D');
                    }
                    if (measureFormat.has('C') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureFormat.get('C'))) {
                        measureValue.ConversionFactor = measureFormat.get('C');
                    }
                    if (measureFormat.has('F') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureFormat.get('F'))) {
                        var fObject = measureFormat.get('F');
                        if (typeof fObject === 'object' && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fObject.name)) {
                            measureValue.FractionalType = fObject.name;
                        }
                    }
                    else {
                        measureValue.FractionalType = 'D';
                    }
                    if (measureFormat.has('FD') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureFormat.get('FD'))) {
                        measureValue.FormatDenominator = measureFormat.get('FD');
                    }
                    if (measureFormat.has('U') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(measureFormat.get('U'))) {
                        measureValue.Unit = measureFormat.get('U');
                    }
                }
                measureValuesArray.push(measureValue);
            }
        }
        return measureValuesArray;
    };
    AnnotationRenderer.prototype.getVertexPoints = function (vertices, pageWidth, pageHeight, pageRotation, page) {
        var vertexPoints = [];
        var cropBox = this.getBothCropBoxValue(page);
        var cropBoxX = 0;
        var cropBoxY = 0;
        if (!(cropBox[0] === 0 && page.cropBox[2] === page.size.width && cropBox[1] === page.size.height)) {
            cropBoxX = cropBox[0];
            cropBoxY = cropBox[1];
        }
        if (pageRotation === 0) {
            for (var i = 0; i < vertices.length; i++) {
                var point = { X: this.convertPointToPixel(vertices[parseInt(i.toString(), 10)]) -
                        this.convertPointToPixel(cropBoxX), Y: (pageHeight - this.convertPointToPixel(vertices[i + 1])) +
                        this.convertPointToPixel(cropBoxY) };
                i = i + 1;
                vertexPoints.push(point);
            }
        }
        else if (pageRotation === 1) {
            for (var i = 0; i < vertices.length; i++) {
                var point = { X: this.convertPointToPixel(vertices[i + 1]),
                    Y: this.convertPointToPixel(vertices[parseInt(i.toString(), 10)]) };
                i = i + 1;
                vertexPoints.push(point);
            }
        }
        else if (pageRotation === 2) {
            for (var i = 0; i < vertices.length; i++) {
                var point = { X: pageWidth - this.convertPointToPixel(vertices[parseInt(i.toString(), 10)]),
                    Y: this.convertPointToPixel(vertices[i + 1]) };
                i = i + 1;
                vertexPoints.push(point);
            }
        }
        else if (pageRotation === 3) {
            for (var i = 0; i < vertices.length; i++) {
                var point = { X: pageWidth - this.convertPointToPixel(vertices[i + 1]),
                    Y: pageHeight - this.convertPointToPixel(vertices[parseInt(i.toString(), 10)]) };
                i = i + 1;
                vertexPoints.push(point);
            }
        }
        return vertexPoints;
    };
    AnnotationRenderer.prototype.getLineIndentString = function (lineIntent) {
        switch (lineIntent) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineIntent */ .tUK.lineArrow:
                return 'LineArrow';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineIntent */ .tUK.lineDimension:
                return 'LineDimension';
        }
    };
    AnnotationRenderer.prototype.getLineEndingStyleString = function (lineEndingStyle) {
        switch (lineEndingStyle) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.none:
                return 'None';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.butt:
                return 'Butt';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.circle:
                return 'Circle';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.closedArrow:
                return 'ClosedArrow';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.diamond:
                return 'Diamond';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.openArrow:
                return 'OpenArrow';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.rClosedArrow:
                return 'RClosedArrow';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.rOpenArrow:
                return 'ROpenArrow';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.slash:
                return 'Slash';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineEndingStyle */ .n9j.square:
                return 'Square';
        }
    };
    AnnotationRenderer.prototype.getBorderStylesString = function (borderStyle) {
        switch (borderStyle) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.solid:
                return 'Solid';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.dashed:
                return 'Dashed';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.beveled:
                return 'Beveled';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.inset:
                return 'Inset';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.underline:
                return 'Underline';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.dot:
                return 'Dot';
            default:
                return 'None';
        }
    };
    AnnotationRenderer.prototype.getBorderStyle = function (borderStyle) {
        var style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.solid;
        switch (borderStyle) {
            case 'Solid':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.solid;
                break;
            case 'Dashed':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.dashed;
                break;
            case 'Beveled':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.beveled;
                break;
            case 'Inset':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.inset;
                break;
            case 'Underline':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.underline;
                break;
            case 'Dot':
                style = _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderStyle */ .eEv.dot;
                break;
        }
        return style;
    };
    AnnotationRenderer.prototype.getRotateAngleString = function (angle) {
        switch (angle) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle0:
                return 'RotateAngle0';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle90:
                return 'RotateAngle90';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle180:
                return 'RotateAngle180';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRotationAngle */ .GdR.angle270:
                return 'RotateAngle270';
            default:
                return 'RotateAngle0';
        }
    };
    AnnotationRenderer.prototype.getValidNoteContent = function (note) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(note) || note === '' || note === ' ') {
            return '';
        }
        return note;
    };
    AnnotationRenderer.prototype.getBounds = function (bounds, pageHeight, pageWidth, pageRotation) {
        var bound;
        if (pageRotation === 0) {
            bound = new AnnotBounds(this.convertPointToPixel(bounds.x), this.convertPointToPixel(bounds.y), this.convertPointToPixel(bounds.width), this.convertPointToPixel(bounds.height));
        }
        else if (pageRotation === 1) {
            bound = new AnnotBounds(pageWidth - this.convertPointToPixel(bounds.y) - this.convertPointToPixel(bounds.height), this.convertPointToPixel(bounds.x), this.convertPointToPixel(bounds.height), this.convertPointToPixel(bounds.width));
        }
        else if (pageRotation === 2) {
            bound = new AnnotBounds(pageWidth - this.convertPointToPixel(bounds.x) - this.convertPointToPixel(bounds.width), pageHeight - this.convertPointToPixel(bounds.y) - this.convertPointToPixel(bounds.height), this.convertPointToPixel(bounds.width), this.convertPointToPixel(bounds.height));
        }
        else if (pageRotation === 3) {
            bound = new AnnotBounds(this.convertPointToPixel(bounds.y), pageHeight - this.convertPointToPixel(bounds.x) -
                this.convertPointToPixel(bounds.width), this.convertPointToPixel(bounds.height), this.convertPointToPixel(bounds.width));
        }
        return bound;
    };
    AnnotationRenderer.prototype.getLocation = function (location, pageHeight, pageWidth, pageRotation) {
        var point;
        if (pageRotation === 0) {
            point = {
                X: this.convertPointToPixel(location.x),
                Y: this.convertPointToPixel(location.y)
            };
        }
        else if (pageRotation === 1) {
            point = {
                X: this.convertPointToPixel(location.y),
                Y: this.convertPointToPixel(location.x)
            };
        }
        else if (pageRotation === 2) {
            point = {
                X: pageWidth - this.convertPointToPixel(location.x),
                Y: this.convertPointToPixel(location.y)
            };
        }
        else {
            point = {
                X: this.convertPointToPixel(location.y),
                Y: pageHeight - this.convertPointToPixel(location.x)
            };
        }
        return point;
    };
    /**
     * @private
     * @param {PdfPopupAnnotation} popupAnnot - popupAnnot
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {index} index - index
     * @param {commentsIndex} commentsIndex - commentsIndex
     * @param {boolean} isStickyNote - isStickyNote
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadPopupAnnotation = function (popupAnnot, height, width, pageRotation, index, commentsIndex, isStickyNote) {
        var popupAnnotation = new PopupAnnotationBase();
        popupAnnotation.Author = popupAnnot.author;
        popupAnnotation.Subject = popupAnnot.subject;
        popupAnnotation.AnnotationIndex = index;
        popupAnnotation.CommentsIndex = commentsIndex;
        if (popupAnnot._dictionary.has('Subtype') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnot._dictionary.get('Subtype')) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnot._dictionary.get('Subtype').name)) {
            popupAnnotation.SubType = popupAnnot._dictionary.get('Subtype').name.toString();
        }
        if (popupAnnot._dictionary.has('Type') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnot._dictionary.get('Type')) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnot._dictionary.get('Type').name)) {
            popupAnnotation.Type = popupAnnot._dictionary.get('Type').name.toString();
        }
        if (popupAnnot._dictionary.has('IRT') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnot._dictionary.get('IRT'))) {
            var reference = popupAnnot._dictionary.get('IRT');
            if (reference != null) {
                popupAnnotation.Reference = reference.Reference;
            }
        }
        popupAnnotation.AnnotName = popupAnnot.name;
        this.ensureUniqueAnnotName(popupAnnotation);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnot.modifiedDate)) {
            popupAnnotation.ModifiedDate = this.formatDate(popupAnnot.modifiedDate);
        }
        else {
            popupAnnotation.ModifiedDate = this.formatDate(new Date());
        }
        popupAnnotation.Note = this.getValidNoteContent(popupAnnot.text);
        popupAnnotation.AnnotType = 'sticky';
        this.updateIsLockProperty(popupAnnotation, popupAnnot);
        popupAnnotation.Icon = this.getPopupIconString(popupAnnot.icon);
        popupAnnotation.State = this.getStateString(popupAnnot.state);
        popupAnnotation.StateModel = this.getStateModelString(popupAnnot.stateModel);
        popupAnnotation.Size = new _index__WEBPACK_IMPORTED_MODULE_3__/* .SizeBase */ .zd_(popupAnnot.bounds.width, popupAnnot.bounds.height);
        popupAnnot.color = popupAnnot.color ? popupAnnot.color : { r: 0, g: 0, b: 0 };
        popupAnnotation.Color = new AnnotColor(popupAnnot.color.r, popupAnnot.color.g, popupAnnot.color.b);
        popupAnnotation.Opacity = popupAnnot.opacity;
        popupAnnotation.StrokeColor = 'rgba(' + popupAnnotation.Color.R + ',' + popupAnnotation.Color.G + ',' + popupAnnotation.Color.B + ',' + 1 + ')';
        popupAnnotation.Bounds = this.getBounds(popupAnnot.bounds, height, width, pageRotation);
        for (var i = 0; i < popupAnnot.reviewHistory.count; i++) {
            popupAnnotation.State = this.getStateString(popupAnnot.reviewHistory.at(parseInt(i.toString(), 10)).state);
            popupAnnotation.StateModel = this.getStateModelString(popupAnnot.reviewHistory.at(parseInt(i.toString(), 10)).stateModel);
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnotation.State) || popupAnnotation.State === 'None' || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnotation.StateModel)) {
            popupAnnotation.State = 'Unmarked';
            popupAnnotation.StateModel = 'None';
        }
        popupAnnotation.Comments = new Array();
        if (popupAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(popupAnnot._dictionary.get('CustomData'))) {
            var customData = popupAnnot._dictionary.get('CustomData');
            if (customData != null) {
                popupAnnotation.ExistingCustomData = customData;
            }
        }
        for (var i = 0; i < popupAnnot.comments.count; i++) {
            var childComment = this.loadPopupAnnotation(popupAnnot.comments.at(i), height, width, pageRotation, null, i);
            popupAnnotation.Comments.push(childComment);
            if (isStickyNote) {
                this.addChildComments(childComment, popupAnnotation.Comments);
            }
        }
        popupAnnotation.templateAppearanceId = (popupAnnot._dictionary.get('NM'));
        var appearanceEntry = this.pdfViewer.annotationModule && this.pdfViewer.annotationModule.appearanceCache &&
            this.pdfViewer.annotationModule.appearanceCache[popupAnnotation.templateAppearanceId];
        if (appearanceEntry && appearanceEntry.appearanceImage) {
            popupAnnotation.hasPdfAppearance = true;
            popupAnnotation.templateAppearanceImage = appearanceEntry.appearanceImage;
        }
        return popupAnnotation;
    };
    /**
     * @private
     * @param {PopupAnnotationBase} comment - parent comment
     * @param { PopupAnnotationBase[]} comments - nested comments
     * @returns {void}
     */
    AnnotationRenderer.prototype.addChildComments = function (comment, comments) {
        for (var i = 0; i < comment.Comments.length; i++) {
            comments.push(comment.Comments[parseInt(i.toString(), 10)]);
            this.addChildComments(comment.Comments[parseInt(i.toString(), 10)], comments);
        }
    };
    /**
     * @param {PdfFreeTextAnnotation} freeTextAnnot - freeTextAnnot
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {PdfPage} page - page
     * @param {index} index - index
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadFreeTextAnnotation = function (freeTextAnnot, height, width, pageRotation, page, index) {
        var freeTextAnnotation = new FreeTextAnnotationBase();
        freeTextAnnotation.AnnotationIntent = this.getAnnotationIntentString(freeTextAnnot.annotationIntent); // returns wrong value
        freeTextAnnotation.AnnotationFlags = this.getAnnotationFlagsString(freeTextAnnot.flags);
        freeTextAnnotation.Author = freeTextAnnot.author;
        freeTextAnnotation.AnnotationIndex = index;
        freeTextAnnotation.AnnotName = freeTextAnnot.name;
        this.ensureUniqueAnnotName(freeTextAnnotation);
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.AnnotName) || freeTextAnnotation.AnnotName === '') {
            freeTextAnnotation.AnnotName = Math.abs(Math.random()).toString(36).substring(2);
        }
        freeTextAnnotation.AnnotType = 'Text Box';
        freeTextAnnotation.FreeTextAnnotationType = 'Text Box';
        if (freeTextAnnot.borderColor) {
            freeTextAnnotation.BorderColor = new AnnotColor(freeTextAnnot.borderColor.r, freeTextAnnot.borderColor.g, freeTextAnnot.borderColor.b);
        }
        else {
            freeTextAnnotation.BorderColor = new AnnotColor(255, 255, 255);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot._dictionary.get('CL'))) {
            freeTextAnnotation.CalloutLines = this.getVertexPoints(freeTextAnnot._dictionary.get('CL'), width, height, pageRotation, freeTextAnnot._page);
        }
        var backgroundColor = freeTextAnnot.color ? freeTextAnnot.color : { r: 0, g: 0, b: 0 };
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot.color)) {
            freeTextAnnotation.IsTransparentSet = true;
        }
        freeTextAnnotation.Color = new AnnotColor(backgroundColor.r, backgroundColor.g, backgroundColor.b);
        freeTextAnnotation.Flatten = freeTextAnnot.flatten;
        freeTextAnnotation.FlattenPopups = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot.flattenPopups) ? freeTextAnnot.flattenPopups : false; // returns undefined
        if (freeTextAnnot.font._fontFamily === 2) {
            freeTextAnnotation.FontFamily = this.getFontFamilyString(freeTextAnnot.font._fontFamily);
        }
        else {
            freeTextAnnotation.FontFamily = freeTextAnnot._obtainFontDetails().name;
        }
        freeTextAnnotation.FontSize = this.convertPointToPixel(freeTextAnnot.font.size);
        freeTextAnnotation.Font = new FontBase(freeTextAnnot.font, freeTextAnnotation.FontFamily); // need to be checked
        freeTextAnnotation.Thickness = freeTextAnnot.border.width;
        freeTextAnnotation.BorderStyle = this.getBorderStylesString(freeTextAnnot.border.style);
        freeTextAnnotation.BorderDashArray = freeTextAnnot.border.dash ? freeTextAnnot.border.dash : [];
        if (freeTextAnnot.borderColor) {
            freeTextAnnotation.StrokeColor = 'rgba(' + freeTextAnnot.borderColor.r + ',' + freeTextAnnot.borderColor.g + ',' + freeTextAnnot.borderColor.b + ',' + this.getTransparentValue(freeTextAnnot.borderColor) + ')';
        }
        else {
            freeTextAnnotation.StrokeColor = 'rgba(255, 255, 255, 1)';
        }
        var fillOpacity;
        if (freeTextAnnot._dictionary.has('FillOpacity') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot._dictionary.get('FillOpacity'))) {
            fillOpacity = parseInt(freeTextAnnot._dictionary.get('FillOpacity').toString(), 10);
        }
        fillOpacity = freeTextAnnot.color ? (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(fillOpacity) ? fillOpacity : 1) : 0;
        freeTextAnnotation.FillColor = 'rgba(' + backgroundColor.r + ',' + backgroundColor.g + ',' + backgroundColor.b + ',' + fillOpacity + ')';
        freeTextAnnotation.Layer = freeTextAnnot._dictionary.has('Layer') ? freeTextAnnot._dictionary.get('Layer') : null;
        // freeTextAnnotation.Location = freeTextAnnot._dictionary.has('Location') ? freeTextAnnot._dictionary.get('Location') : JSON.stringify({X: freeTextAnnot.bounds.x ,Y: freeTextAnnot.bounds.y});
        freeTextAnnotation.Location = freeTextAnnot._dictionary.has('Location') ? freeTextAnnot._dictionary.get('Location') : '{X=' + freeTextAnnot.bounds.x + ',Y=' + freeTextAnnot.bounds.y + '}';
        freeTextAnnotation.MarkupText = freeTextAnnot.text;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot.modifiedDate)) {
            freeTextAnnotation.ModifiedDate = this.formatDate(freeTextAnnot.modifiedDate);
        }
        else {
            freeTextAnnotation.ModifiedDate = this.formatDate(new Date());
        }
        freeTextAnnotation.Name = 'freeText';
        freeTextAnnotation.Opacity = freeTextAnnot.opacity;
        if (freeTextAnnot._dictionary.has('Rotation') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot._dictionary.get('Rotation'))) {
            freeTextAnnotation.Rotate = parseInt(freeTextAnnot._dictionary.get('Rotation'), 10);
        }
        if (freeTextAnnot._dictionary.has('Rotate') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot._dictionary.get('Rotate'))) {
            freeTextAnnotation.Rotate = parseInt(freeTextAnnot._dictionary.get('Rotate'), 10);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot.subject)) {
            freeTextAnnotation.Subject = freeTextAnnot.subject;
        }
        else {
            freeTextAnnotation.Subject = 'Text Box';
        }
        freeTextAnnotation.Text = freeTextAnnot.text;
        freeTextAnnotation.MarkupText = freeTextAnnot.text;
        freeTextAnnotation.TextAlign = this.getTextAlignmentString(freeTextAnnot.textAlignment);
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.State) || freeTextAnnotation.State === 'None' || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.StateModel)) {
            freeTextAnnotation.State = 'Unmarked';
            freeTextAnnotation.StateModel = 'None';
        }
        freeTextAnnotation.FontColor = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot.textMarkUpColor) ? 'rgba(' + freeTextAnnot.textMarkUpColor.r + ',' + freeTextAnnot.textMarkUpColor.g + ',' + freeTextAnnot.textMarkUpColor.b + ',' + this.getTransparentValue(freeTextAnnot.textMarkUpColor) + ')' : 'rgba(0, 0, 0, 1)';
        for (var i = 0; i < freeTextAnnot.reviewHistory.count; i++) {
            freeTextAnnotation.State = this.getStateString(freeTextAnnot.reviewHistory.at(parseInt(i.toString(), 10)).state);
            freeTextAnnotation.StateModel = this.getStateModelString(freeTextAnnot.reviewHistory.at(parseInt(i.toString(), 10)).stateModel);
        }
        freeTextAnnotation.Comments = new Array();
        for (var i = 0; i < freeTextAnnot.comments.count; i++) {
            var childComment = this.loadPopupAnnotation(freeTextAnnot.comments.at(i), height, width, pageRotation, null, i);
            freeTextAnnotation.Comments.push(childComment);
            this.addChildComments(childComment, freeTextAnnotation.Comments);
        }
        var actualBounds = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnotation.CalloutLines) ? freeTextAnnot._textBoxBounds : freeTextAnnot.bounds;
        freeTextAnnotation.Bounds = this.getBounds(actualBounds, height, width, pageRotation);
        if (freeTextAnnotation.Bounds.Y < 0) {
            var cropRect = { x: actualBounds.x, y: page.cropBox[1] + actualBounds.y,
                width: actualBounds.width, height: actualBounds.height };
            freeTextAnnotation.Bounds = this.getBounds(cropRect, height, width, pageRotation);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot.borderEffect)) {
            if (freeTextAnnot.borderEffect.style === _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfBorderEffectStyle */ .fOV.cloudy) {
                freeTextAnnotation.IsCloudShape = true;
                freeTextAnnotation.CloudIntensity = freeTextAnnot.borderEffect.intensity;
                freeTextAnnotation.BorderStyle = 'Cloud';
            }
            else {
                freeTextAnnotation.IsCloudShape = false;
                freeTextAnnotation.CloudIntensity = 0;
            }
        }
        else {
            freeTextAnnotation.IsCloudShape = false;
            freeTextAnnotation.CloudIntensity = 0;
        }
        freeTextAnnotation.PageRotation = pageRotation;
        this.updateIsLockProperty(freeTextAnnotation, freeTextAnnot);
        if (freeTextAnnot._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot._dictionary.get('CustomData'))) {
            var customData = freeTextAnnot._dictionary.get('CustomData');
            if (customData != null) {
                freeTextAnnotation.ExistingCustomData = customData;
            }
        }
        if (freeTextAnnot._dictionary.has('AllowedInteractions')) {
            var allowedInteractions = freeTextAnnot.getValues('AllowedInteractions');
            var text = allowedInteractions[0];
            freeTextAnnotation.AllowedInteractions = JSON.parse(text);
        }
        else if (freeTextAnnot._dictionary.has('allowedinteractions')) {
            var allowedInteractions = freeTextAnnot.getValues('allowedinteractions');
            var text = allowedInteractions[0];
            freeTextAnnotation.AllowedInteractions = JSON.parse(text);
        }
        if (freeTextAnnotation.IsLocked && this.pdfViewer.annotationSettings.allowedInteractions) {
            freeTextAnnotation.AllowedInteractions = this.updateAllowedInteractionsWithSettings(freeTextAnnotation, freeTextAnnot);
        }
        if ((freeTextAnnot._dictionary.has('AnnotationSelectorSettings') || freeTextAnnot._dictionary.has('annotationselectorsettings')) && (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot._dictionary.get('AnnotationSelectorSettings') || !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(freeTextAnnot._dictionary.get('annotationselectorsettings'))))) {
            var AnnotationSelectorSettings = freeTextAnnot._dictionary.get('AnnotationSelectorSettings') ? freeTextAnnot._dictionary.get('AnnotationSelectorSettings') : freeTextAnnot._dictionary.get('annotationselectorsettings');
            freeTextAnnotation.AnnotationSelectorSettings = AnnotationSelectorSettings;
        }
        if (freeTextAnnot._dictionary.has('IsPrint')) {
            freeTextAnnotation.IsPrint = freeTextAnnot._dictionary.get('IsPrint');
        }
        freeTextAnnotation.templateAppearanceId = (freeTextAnnot._dictionary.get('NM'));
        var appearanceEntry = this.pdfViewer.annotationModule && this.pdfViewer.annotationModule.appearanceCache &&
            this.pdfViewer.annotationModule.appearanceCache[freeTextAnnotation.templateAppearanceId];
        if (appearanceEntry && appearanceEntry.appearanceImage) {
            freeTextAnnotation.hasPdfAppearance = true;
            freeTextAnnotation.templateAppearanceImage = appearanceEntry.appearanceImage;
        }
        return freeTextAnnotation;
    };
    AnnotationRenderer.prototype.getTextAlignmentString = function (textAlignment) {
        switch (textAlignment) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextAlignment */ .P4W.left:
                return 'Left';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextAlignment */ .P4W.right:
                return 'Right';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextAlignment */ .P4W.center:
                return 'Center';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextAlignment */ .P4W.justify:
                return 'Justify';
            default:
                return 'Left';
        }
    };
    /**
     * @param {PdfFreeTextAnnotation} inkAnnot - inkAnnot
     * @param {number} pageNumber - pageNumber
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {number} index - index
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadSignatureText = function (inkAnnot, pageNumber, height, width, pageRotation, index) {
        var formFields = new SignatureAnnotationBase();
        formFields.SignatureName = inkAnnot.name;
        formFields.Bounds = this.getBounds(inkAnnot.bounds, width, height, pageRotation);
        formFields.AnnotationType = 'SignatureText';
        formFields.AnnotationIndex = index;
        formFields.FontFamily = this.getFontFamilyString(inkAnnot.font._fontFamily);
        formFields.FontSize = this.convertPointToPixel(inkAnnot.font.size);
        formFields.PathData = inkAnnot.text;
        formFields.PageNumber = pageNumber;
        formFields.StrokeColor = 'rgba(' + inkAnnot.textMarkUpColor.r + ',' + inkAnnot.textMarkUpColor.g + ',' + inkAnnot.textMarkUpColor.b + ',' + this.getTransparentValue(inkAnnot.textMarkUpColor) + ')';
        formFields.Opacity = inkAnnot.opacity;
        formFields.Thickness = 1;
        return formFields;
    };
    AnnotationRenderer.prototype.getFontFamilyString = function (fontFamily) {
        switch (fontFamily) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.helvetica:
                return 'Helvetica';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.timesRoman:
                return 'Times New Roman';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.courier:
                return 'Courier';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.symbol:
                return 'Symbol';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFontFamily */ .Qrg.zapfDingbats:
                return 'ZapfDingbats';
            default:
                return 'Helvetica';
        }
    };
    AnnotationRenderer.prototype.getAnnotationFlagsString = function (flags) {
        switch (flags) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.default:
                return 'Default';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.invisible:
                return 'Invisible';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.hidden:
                return 'Hidden';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.print:
                return 'Print';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.noZoom:
                return 'NoZoom';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.noRotate:
                return 'NoRotate';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.noView:
                return 'NoView';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.readOnly:
                return 'ReadOnly';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.locked:
                return 'Locked';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationFlag */ .gKn.toggleNoView:
                return 'ToggleNoView';
            default:
                return 'Default';
        }
    };
    AnnotationRenderer.prototype.getAnnotationIntentString = function (annotationIntent) {
        switch (annotationIntent) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationIntent */ .k4e.freeTextCallout:
                return 'FreeTextCallout';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationIntent */ .k4e.freeTextTypeWriter:
                return 'FreeTextTypeWriter';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationIntent */ .k4e.none:
                return 'None';
        }
    };
    AnnotationRenderer.prototype.getStateString = function (state) {
        switch (state) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.accepted:
                return 'Accepted';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.rejected:
                return 'Rejected';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.cancel:
                return 'Cancelled';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.completed:
                return 'Completed';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.none:
                return 'None';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.unmarked:
                return 'Unmarked';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.marked:
                return 'Marked';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationState */ .jfD.unknown:
                return 'Unknown';
            default:
                return null;
        }
    };
    AnnotationRenderer.prototype.getStateModelString = function (stateModel) {
        switch (stateModel) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationStateModel */ .c2e.review:
                return 'Review';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationStateModel */ .c2e.marked:
                return 'Marked';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfAnnotationStateModel */ .c2e.none:
                return 'None';
            default:
                return 'None';
        }
    };
    AnnotationRenderer.prototype.getPopupIconString = function (icon) {
        switch (icon) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupIcon */ .gZr.comment:
                return 'Comment';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupIcon */ .gZr.help:
                return 'Help';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupIcon */ .gZr.insert:
                return 'Insert';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupIcon */ .gZr.key:
                return 'Key';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupIcon */ .gZr.newParagraph:
                return 'NewParagraph';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupIcon */ .gZr.note:
                return 'Note';
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupIcon */ .gZr.paragraph:
                return 'Paragraph';
            default:
                return null;
        }
    };
    AnnotationRenderer.prototype.formatDate = function (date) {
        var month = this.datePadding(date.getMonth() + 1); // Months are zero-based
        var day = this.datePadding(date.getDate());
        var year = date.getFullYear();
        var hours = this.datePadding(date.getHours());
        var minutes = this.datePadding(date.getMinutes());
        var seconds = this.datePadding(date.getSeconds());
        return month + "/" + day + "/" + year + " " + hours + ":" + minutes + ":" + seconds;
    };
    // Pad the numbers with leading zeros if they are single digits
    AnnotationRenderer.prototype.datePadding = function (number) {
        return number < 10 ? ('0' + number) : number.toString();
    };
    /**
     * @param {string} jsonObject - jsonObject
     * @param {PdfDocument} loadedDocument - loadedDocument
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.removeSignatureTypeAnnot = function (jsonObject, loadedDocument) {
        if ((Object.prototype.hasOwnProperty.call(jsonObject, 'isAnnotationsExist') &&
            JSON.parse(jsonObject['isAnnotationsExist'])) ||
            (Object.prototype.hasOwnProperty.call(jsonObject, 'isFormFieldAnnotationsExist') &&
                JSON.parse(jsonObject['isFormFieldAnnotationsExist']))) {
            var annotationPageList = jsonObject.annotationsPageList ? jsonObject.annotationsPageList : [];
            var formFieldsPageList = jsonObject.formFieldsPageList ? jsonObject.formFieldsPageList : '[]';
            if (annotationPageList.length !== 0) {
                var removeAnnotList = JSON.parse(annotationPageList);
                if (jsonObject['action'] === 'ExportAnnotations' || jsonObject['action'] === 'ImportAnnotations') {
                    for (var i = 0; i < removeAnnotList.length; i++) {
                        var loadedPageNo = removeAnnotList[parseInt(i.toString(), 10)];
                        // Removing annotations from the page.
                        var page = loadedDocument.getPage(parseInt(loadedPageNo, 10));
                        var oldPageAnnotations = page.annotations;
                        var totalAnnotation = parseInt(oldPageAnnotations.count.toString(), 10);
                        for (var m = totalAnnotation - 1; m >= 0; m--) {
                            var annotation = oldPageAnnotations.at(m);
                            if (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFreeTextAnnotation */ .Bik ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfInkAnnotation */ .WBW ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineAnnotation */ ._rs ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotation */ .tLx ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotation */ .p$B ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupAnnotation */ .Mhb ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfSquareAnnotation */ .zIf ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfCircleAnnotation */ .OMx ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfEllipseAnnotation */ .iQu ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolygonAnnotation */ .SGn ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRectangleAnnotation */ .JNr ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolyLineAnnotation */ .Cs$ ||
                                annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRedactionAnnotation */ .Nbd) {
                                oldPageAnnotations.remove(annotation);
                            }
                        }
                    }
                }
                else {
                    // Sort removeAnnotList first by pageIndex (ascending), then by annotationIndex (descending)
                    removeAnnotList.sort(function (a, b) {
                        if (a.pageIndex !== b.pageIndex) {
                            return a.pageIndex - b.pageIndex; // Sort by pageIndex ascending
                        }
                        return b.annotationIndex - a.annotationIndex; // Sort by annotationIndex descending for same page
                    });
                    var lastProcessedLinkPage = -1;
                    var _loop_4 = function (i) {
                        var loadedPageNo = removeAnnotList[parseInt(i.toString(), 10)].pageIndex;
                        var annotationIndex = removeAnnotList[parseInt(i.toString(), 10)].annotationIndex;
                        var matchedAnnotation = this_4.pdfViewerBase.pdfAnnotationList.find(function (item) { return item.annotationIndex === annotationIndex &&
                            item.pageIndex === loadedPageNo; });
                        if (!matchedAnnotation) {
                            return "continue";
                        }
                        var pageIndex = parseInt(loadedPageNo, 10);
                        var page = loadedDocument.getPage(pageIndex);
                        var annotation = matchedAnnotation.annotation;
                        var isLinkAnnotation = annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfUriAnnotation */ .Ajw ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfDocumentLinkAnnotation */ .rJs ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextWebLinkAnnotation */ .Jgu;
                        if (isLinkAnnotation) {
                            // Process the same page only once.
                            if (lastProcessedLinkPage === pageIndex) {
                                return "continue";
                            }
                            lastProcessedLinkPage = pageIndex;
                            for (var j = page.annotations.count - 1; j >= 0; j--) {
                                var currentAnnotation = page.annotations.at(j);
                                if (currentAnnotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfUriAnnotation */ .Ajw ||
                                    currentAnnotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfDocumentLinkAnnotation */ .rJs ||
                                    currentAnnotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextWebLinkAnnotation */ .Jgu) {
                                    page.annotations.removeAt(j);
                                }
                            }
                        }
                        else {
                            var annotation_1 = void 0;
                            for (var i_1 = 0; i_1 < page.annotations.count; i_1++) {
                                var currentAnnotation = page.annotations.at(i_1);
                                if (currentAnnotation._dictionary.objId === matchedAnnotation.annotation._dictionary.objId) {
                                    annotation_1 = currentAnnotation;
                                    break;
                                }
                            }
                            if (annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFreeTextAnnotation */ .Bik ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfInkAnnotation */ .WBW ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineAnnotation */ ._rs ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotation */ .tLx ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotation */ .p$B ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupAnnotation */ .Mhb ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfSquareAnnotation */ .zIf ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfCircleAnnotation */ .OMx ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfEllipseAnnotation */ .iQu ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolygonAnnotation */ .SGn ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRectangleAnnotation */ .JNr ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolyLineAnnotation */ .Cs$ ||
                                annotation_1 instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRedactionAnnotation */ .Nbd) {
                                page.annotations.remove(annotation_1);
                            }
                        }
                    };
                    var this_4 = this;
                    for (var i = 0; i < removeAnnotList.length; i++) {
                        _loop_4(i);
                    }
                }
            }
            if (formFieldsPageList.length !== 0) {
                var removeAnnotList = JSON.parse(formFieldsPageList);
                for (var i = 0; i < removeAnnotList.length; i++) {
                    var loadedPageNo = removeAnnotList[parseInt(i.toString(), 10)];
                    // Removing formfields from the page.
                    var page = loadedDocument.getPage(parseInt(loadedPageNo, 10) - 1);
                    var oldPageAnnotations = page.annotations;
                    var totalAnnotation = parseInt(oldPageAnnotations.count.toString(), 10);
                    var loadedForm = loadedDocument.form;
                    var totalFields = loadedForm._getFields();
                    var _loop_5 = function (m) {
                        var annotation = oldPageAnnotations.at(m);
                        if (annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfFreeTextAnnotation */ .Bik ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfInkAnnotation */ .WBW ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfLineAnnotation */ ._rs ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRubberStampAnnotation */ .tLx ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotation */ .p$B ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPopupAnnotation */ .Mhb ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfSquareAnnotation */ .zIf ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfCircleAnnotation */ .OMx ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfEllipseAnnotation */ .iQu ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolygonAnnotation */ .SGn ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfRectangleAnnotation */ .JNr ||
                            annotation instanceof _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfPolyLineAnnotation */ .Cs$) {
                            var annotationName_1 = annotation._dictionary.get('T');
                            var mKey = annotation._dictionary.has('M');
                            var matchedField = typeof annotationName_1 === 'string' ? totalFields.find(function (item) { return item.actualName === annotationName_1; }) : undefined;
                            if (matchedField && !mKey) {
                                oldPageAnnotations.remove(annotation);
                            }
                        }
                    };
                    for (var m = totalAnnotation - 1; m >= 0; m--) {
                        _loop_5(m);
                    }
                }
            }
        }
    };
    /**
     * @private
     * @param {any} annotation - annotation
     * @param {any} AnnotFromPDF - AnnotFromPDF
     * @returns {void}
     */
    AnnotationRenderer.prototype.updateIsLockProperty = function (annotation, AnnotFromPDF) {
        var annotFlags = (0,_syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* ._annotationFlagsToString */ .yBS)(AnnotFromPDF.flags);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotFlags) && annotFlags.includes('locked')) {
            annotation.IsLocked = true;
        }
        else {
            annotation.IsLocked = false;
        }
        this.updateIsLockPropertyWithSettings(annotation, AnnotFromPDF);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotFlags) && (annotFlags.includes('readOnly') || annotFlags.includes('readonly'))) {
            annotation.IsCommentLock = true;
        }
        else {
            annotation.IsCommentLock = false;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotFlags) && annotFlags.includes('print')) {
            annotation.IsPrint = true;
        }
    };
    AnnotationRenderer.prototype.getIsLockedValue = function (annotation, annotFromPDF, type) {
        var settings = this.getSettingsForType(annotation, annotFromPDF, type);
        if (settings && settings.isLock === true) {
            return true;
        }
        if (this.pdfViewer.annotationSettings && this.pdfViewer.annotationSettings.isLock === true) {
            return true;
        }
        return annotation.IsLocked || false;
    };
    AnnotationRenderer.prototype.getSettingsForType = function (annotation, annotFromPDF, type) {
        var textMarkupAnnotation = annotation;
        var lineAnnotation = annotFromPDF;
        switch (type) {
            case 'textMarkup':
                switch (textMarkupAnnotation.TextMarkupAnnotationType) {
                    case 'Highlight':
                        return this.pdfViewer.highlightSettings;
                    case 'Underline':
                        return this.pdfViewer.underlineSettings;
                    case 'Strikethrough':
                        return this.pdfViewer.strikethroughSettings;
                    case 'Squiggly':
                        return this.pdfViewer.squigglySettings;
                }
                break;
            case 'Square':
                return this.pdfViewer.rectangleSettings;
            case 'Circle':
                return annotFromPDF._dictionary.has('Measure') ? this.pdfViewer.radiusSettings : this.pdfViewer.circleSettings;
            case 'Line':
                if (annotFromPDF._dictionary.has('Measure')) {
                    return this.pdfViewer.distanceSettings;
                }
                return lineAnnotation.lineEndingStyle.begin === 0 ? this.pdfViewer.lineSettings : this.pdfViewer.arrowSettings;
            case 'Polyline':
                return this.pdfViewer.perimeterSettings;
            case 'Polygon':
                if (annotFromPDF._dictionary.has('Measure')) {
                    var intent = annotFromPDF._dictionary.has('IT') &&
                        !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotFromPDF._dictionary.get('IT'))
                        ? annotFromPDF._dictionary.get('IT').name
                        : 'PolygonDimension';
                    return intent === 'PolygonVolume' ? this.pdfViewer.volumeSettings : this.pdfViewer.areaSettings;
                }
                return this.pdfViewer.polygonSettings;
            case 'Text Box':
                return this.pdfViewer.freeTextSettings;
            case 'Ink':
                return this.pdfViewer.inkAnnotationSettings;
            case 'stamp':
                return this.pdfViewer.stampSettings;
            case 'sticky':
                return this.pdfViewer.stickyNotesSettings;
        }
        return null;
    };
    AnnotationRenderer.prototype.updateIsLockPropertyWithSettings = function (annotation, annotFromPDF) {
        var type = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotation.ShapeAnnotationType) ?
            annotation.ShapeAnnotationType : annotation.AnnotType;
        annotation.IsLocked = this.getIsLockedValue(annotation, annotFromPDF, type);
    };
    AnnotationRenderer.prototype.updateAllowedInteractionsWithSettings = function (annotation, annotFromPDF) {
        var type = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotation.ShapeAnnotationType) ?
            annotation.ShapeAnnotationType : annotation.AnnotType;
        return this.getAllowedInteractionsForType(annotation, annotFromPDF, type);
    };
    AnnotationRenderer.prototype.getAllowedInteractionsForType = function (annotation, annotFromPDF, type) {
        var settings = this.getSettingsForType(annotation, annotFromPDF, type);
        if (settings && settings.isLock === true && settings.allowedInteractions) {
            return settings.allowedInteractions;
        }
        if (this.pdfViewer.annotationSettings && this.pdfViewer.annotationSettings.isLock === true &&
            this.pdfViewer.annotationSettings.allowedInteractions) {
            return this.pdfViewer.annotationSettings.allowedInteractions;
        }
        return annotation.AllowedInteractions;
    };
    /**
     * Whether the wrapper geometry should be written back to the /AP appearance stream.
     *
     * `setAppearance(true)` regenerates the /AP stream from the current geometry. When the
     * annotation is still rendered from its original PDF appearance template, that
     * regeneration replaces the original /AP with a geometry derived one, so the saved PDF,
     * the print output and the download stop matching what the viewer shows.
     *
     * The geometry is written back only when the annotation is actually rendered from that
     * geometry - when the cached appearance image is stale because the user edited or
     * resized the annotation, or when the annotation never had an appearance template.
     *
     * @param {any} annotation - The annotation the update path is acting on.
     * @private
     * @returns {boolean} True when the appearance stream should be regenerated.
     */
    AnnotationRenderer.prototype.shouldRegenerateAppearance = function (annotation) {
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(annotation)) {
            return true;
        }
        // After a JSON round trip the live image is gone but the data URL survives, so both
        // forms have to be accepted as "the original /AP template is present".
        var hasAppearanceTemplate = !!(annotation.templateAppearanceImage || annotation.templateAppearanceId);
        var isAppearanceTemplateActive = !!annotation.hasPdfAppearance && hasAppearanceTemplate && !annotation.isAppearanceStale;
        return !isAppearanceTemplateActive;
    };
    /**
     * @private
     * @param {any} annotation - annotation
     * @returns {void}
     */
    AnnotationRenderer.prototype.ensureUniqueAnnotName = function (annotation) {
        if (!annotation || !annotation.AnnotName) {
            return;
        }
        var original = annotation.AnnotName;
        if (this.annotNames.has(original)) {
            annotation.OriginalName = original;
            var suffix = 1;
            var candidate = original + "_" + suffix;
            while (this.annotNames.has(candidate)) {
                suffix++;
                candidate = original + "_" + suffix;
            }
            annotation.AnnotName = candidate;
        }
        this.annotNames.add(annotation.AnnotName);
    };
    /**
     * @param {PdfTextMarkupAnnotation} textMarkup - textMarkup
     * @param {number} height - height
     * @param {number} width - width
     * @param {number} pageRotation - pageRotation
     * @param {PdfPage} page - page
     * @param {index} index - index
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.loadTextMarkupAnnotation = function (textMarkup, height, width, pageRotation, page, index) {
        var markupAnnotation = new TextMarkupAnnotationBase();
        markupAnnotation.TextMarkupAnnotationType = this.getMarkupAnnotTypeString(textMarkup.textMarkupType);
        if (markupAnnotation.TextMarkupAnnotationType === 'StrikeOut') {
            markupAnnotation.TextMarkupAnnotationType = 'Strikethrough';
        }
        markupAnnotation.Author = textMarkup.author;
        markupAnnotation.AnnotationIndex = index;
        markupAnnotation.Subject = textMarkup.subject;
        markupAnnotation.AnnotName = textMarkup.name;
        this.ensureUniqueAnnotName(markupAnnotation);
        markupAnnotation.Note = textMarkup.text ? textMarkup.text : '';
        markupAnnotation.Rect = new RectangleBase(textMarkup.bounds.x, textMarkup.bounds.y, textMarkup.bounds.width + textMarkup.bounds.x, textMarkup.bounds.height + textMarkup.bounds.y);
        markupAnnotation.Opacity = textMarkup.opacity;
        markupAnnotation.Color = '#' + (1 << 24 | textMarkup.color.r << 16 | textMarkup.color.g << 8 | textMarkup.color.b).toString(16).slice(1);
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textMarkup.modifiedDate)) {
            markupAnnotation.ModifiedDate = this.formatDate(textMarkup.modifiedDate);
        }
        else {
            markupAnnotation.ModifiedDate = this.formatDate(new Date());
        }
        markupAnnotation.AnnotationRotation = textMarkup.rotationAngle;
        var quadPoints = textMarkup._dictionary.has('QuadPoints') ? textMarkup._dictionary.get('QuadPoints') : [];
        var bounds = [];
        if (pageRotation === 0) {
            for (var i = 0; i < textMarkup.boundsCollection.length; i++) {
                var boundsObject = textMarkup.boundsCollection[parseInt(i.toString(), 10)];
                bounds.push(this.getBounds(boundsObject, boundsObject.height, boundsObject.width, pageRotation));
            }
        }
        else {
            bounds = this.getTextMarkupBounds(quadPoints, height, width, pageRotation, page);
        }
        if (textMarkup.boundsCollection && textMarkup.boundsCollection.length === 0 && textMarkup.bounds) {
            var boundsObject = {
                x: textMarkup.bounds.x, y: textMarkup.bounds.y,
                width: textMarkup.bounds.width, height: textMarkup.bounds.height
            };
            bounds.push(this.getBounds(boundsObject, height, width, pageRotation));
        }
        markupAnnotation.Bounds = bounds;
        markupAnnotation.AnnotType = 'textMarkup';
        for (var i = 0; i < textMarkup.reviewHistory.count; i++) {
            markupAnnotation.State = this.getStateString(textMarkup.reviewHistory.at(parseInt(i.toString(), 10)).state);
            markupAnnotation.StateModel = this.getStateModelString(textMarkup.reviewHistory.at(parseInt(i.toString(), 10)).stateModel);
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.State) || (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(markupAnnotation.StateModel)) {
            markupAnnotation.State = 'Unmarked';
            markupAnnotation.StateModel = 'None';
        }
        markupAnnotation.Comments = new Array();
        for (var i = 0; i < textMarkup.comments.count; i++) {
            var childComment = this.loadPopupAnnotation(textMarkup.comments.at(i), height, width, pageRotation, null, i);
            markupAnnotation.Comments.push(childComment);
            this.addChildComments(childComment, markupAnnotation.Comments);
        }
        this.updateIsLockProperty(markupAnnotation, textMarkup);
        if (textMarkup._dictionary.has('CustomData') && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textMarkup._dictionary.get('CustomData'))) {
            var customData = textMarkup._dictionary.get('CustomData');
            if (customData != null) {
                markupAnnotation.ExistingCustomData = customData;
            }
        }
        if (textMarkup._dictionary.has('AllowedInteractions')) {
            var allowedInteractions = textMarkup.getValues('AllowedInteractions');
            var text = allowedInteractions[0];
            markupAnnotation.AllowedInteractions = JSON.parse(text);
        }
        else if (textMarkup._dictionary.has('allowedinteractions')) {
            var allowedInteractions = textMarkup.getValues('allowedinteractions');
            var text = allowedInteractions[0];
            markupAnnotation.AllowedInteractions = JSON.parse(text);
        }
        if (markupAnnotation.IsLocked && this.pdfViewer.annotationSettings.allowedInteractions) {
            markupAnnotation.AllowedInteractions = this.updateAllowedInteractionsWithSettings(markupAnnotation, textMarkup);
        }
        if (textMarkup._dictionary.has('TextMarkupContent')) {
            var textMarkupData = textMarkup.getValues('TextMarkupContent');
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(textMarkupData)) {
                markupAnnotation.TextMarkupContent = textMarkupData[0];
            }
        }
        if (textMarkup._dictionary.has('IsPrint')) {
            markupAnnotation.IsPrint = (textMarkup._dictionary.get('IsPrint'));
        }
        markupAnnotation.templateAppearanceId = (textMarkup._dictionary.get('NM'));
        var appearanceEntry = this.pdfViewer.annotationModule && this.pdfViewer.annotationModule.appearanceCache &&
            this.pdfViewer.annotationModule.appearanceCache[markupAnnotation.templateAppearanceId];
        if (appearanceEntry && appearanceEntry.appearanceImage) {
            markupAnnotation.hasPdfAppearance = true;
            markupAnnotation.templateAppearanceImage = appearanceEntry.appearanceImage;
        }
        return markupAnnotation;
    };
    AnnotationRenderer.prototype.getTextMarkupBounds = function (quadPoints, pageHeight, pageWidth, pageRotation, page) {
        var x = 0;
        var y = 0;
        var width = 0;
        var height = 0;
        var annotationBoundList = [];
        var cropValues = this.getCropBoxValue(page, false);
        var cropX = 0;
        var cropY = 0;
        if (cropValues.x !== 0 && cropValues.y !== 0) {
            cropX = cropValues.x;
            cropY = cropValues.y;
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__.isNullOrUndefined)(quadPoints)) {
            for (var k = 0; k < quadPoints.length; k++) {
                if (pageRotation === 0) {
                    x = this.convertPointToPixel(parseInt(quadPoints[parseInt(k.toString(), 10)], 10) - cropX);
                    y = pageHeight - this.convertPointToPixel(parseInt(quadPoints[k + 1], 10) + cropY);
                    height = this.convertPointToPixel(parseInt(quadPoints[k + 3], 10) - parseInt(quadPoints[k + 7], 10));
                    width = this.convertPointToPixel(parseInt(quadPoints[k + 6], 10) - parseInt(quadPoints[k + 4], 10));
                }
                else if (pageRotation === 1) {
                    x = this.convertPointToPixel(parseInt(quadPoints[k + 5], 10));
                    y = this.convertPointToPixel(parseInt(quadPoints[parseInt(k.toString(), 10)], 10));
                    height = this.convertPointToPixel(parseInt(quadPoints[k + 6], 10) - parseInt(quadPoints[k + 4], 10));
                    width = this.convertPointToPixel(parseInt(quadPoints[k + 3], 10) - parseInt(quadPoints[k + 7], 10));
                }
                else if (pageRotation === 2) {
                    x = pageWidth - this.convertPointToPixel(parseInt(quadPoints[k + 2], 10));
                    y = this.convertPointToPixel(parseInt(quadPoints[k + 5], 10));
                    height = this.convertPointToPixel(parseInt(quadPoints[k + 3], 10) - parseInt(quadPoints[k + 7], 10));
                    width = this.convertPointToPixel(parseInt(quadPoints[k + 6], 10) - parseInt(quadPoints[k + 4], 10));
                }
                else {
                    x = pageWidth - this.convertPointToPixel(parseInt(quadPoints[k + 1], 10));
                    y = pageHeight - this.convertPointToPixel(parseInt(quadPoints[k + 6], 10));
                    height = this.convertPointToPixel(parseInt(quadPoints[k + 6], 10) - parseInt(quadPoints[k + 4], 10));
                    width = this.convertPointToPixel(parseInt(quadPoints[k + 3], 10) - parseInt(quadPoints[k + 7], 10));
                }
                var bounds = new AnnotBounds(x, y, width, height);
                k = k + 7;
                annotationBoundList.push(bounds);
            }
        }
        return annotationBoundList;
    };
    /**
     * @private
     * @returns {void}
     */
    AnnotationRenderer.prototype.destroy = function () {
        this.formats = null;
        this.defaultWidth = null;
        this.defaultHeight = null;
        // eslint-disable-next-line
        this.m_renderer = null;
        if (this.annotNames) {
            this.annotNames.clear();
        }
    };
    AnnotationRenderer.prototype.getMarkupAnnotTypeString = function (textMarkupType) {
        var type = '';
        switch (textMarkupType) {
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.highlight:
                type = 'Highlight';
                break;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.strikeOut:
                type = 'StrikeOut';
                break;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.underline:
                type = 'Underline';
                break;
            case _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_2__/* .PdfTextMarkupAnnotationType */ .ryJ.squiggly:
                type = 'Squiggly';
                break;
        }
        return type;
    };
    return AnnotationRenderer;
}());

/**
 *
 * @hidden
 */
var PointBase = /** @class */ (function () {
    function PointBase(x, y) {
        this.x = x;
        this.y = y;
    }
    return PointBase;
}());

/**
 *
 * @hidden
 */
var FreeTextAnnotationBase = /** @class */ (function () {
    function FreeTextAnnotationBase() {
        this.AnnotationSelectorSettings = null;
        this.TextMarkupColor = null;
        this.Color = null;
        this.Font = null;
        this.Border = null;
        this.LineEndingStyle = null;
        this.AnnotationFlags = null;
        this.CalloutLines = null;
        this.ModifiedDate = null;
        this.Comments = null;
        this.CreatedDate = null;
        this.InnerColor = null;
        this.Layer = null;
        this.Page = null;
        this.PageTags = null;
        this.ReviewHistory = null;
        this.Rotate = 0;
        this.Note = null;
        this.CustomData = null;
        this.AnnotationSettings = null;
        this.IsPrint = true;
        this.IsReadonly = false;
        this.ExistingCustomData = null;
        this.Bounds = null;
        this.PageRotation = 0;
        this.IsTransparentSet = false;
        this.hasPdfAppearance = false;
        this.isAppearanceStale = false;
        this.templateAppearanceId = null;
    }
    return FreeTextAnnotationBase;
}());

/**
 *
 * @hidden
 */
var InkSignatureAnnotation = /** @class */ (function () {
    function InkSignatureAnnotation() {
        this.hasPdfAppearance = false;
        this.isAppearanceStale = false;
        this.templateAppearanceId = null;
        /**
         * @hidden
         * Freehand Highlight marker restored from the PDF 'IT' = 'InkHighlight' entry
         * by loadInkAnnotation. Not part of the PDF spec; used only to route the
         * stroke to the blend canvas on reload.
         */
        this.enableInkHighlight = false;
        this.AnnotationType = null;
        this.Bounds = null;
        this.CustomData = null;
        this.Opacity = 0;
        this.StrokeColor = null;
        this.Thickness = null;
        this.PathData = null;
        this.IsLocked = null;
        this.IsCommentLock = null;
        this.PageNumber = null;
        this.AnnotName = null;
        this.Author = null;
        this.ModifiedDate = null;
        this.Subject = null;
        this.Note = null;
        this.State = null;
        this.StateModel = null;
        this.AnnotationSelectorSettings = null;
        this.AnnotationSettings = null;
        this.AllowedInteractions = null;
        this.Comments = null;
        this.AnnotType = null;
        this.IsPrint = null;
        this.ExistingCustomData = null;
    }
    return InkSignatureAnnotation;
}());

/**
 *
 * @hidden
 */
var ShapeAnnotationBase = /** @class */ (function () {
    function ShapeAnnotationBase() {
        this.hasPdfAppearance = false;
        this.isAppearanceStale = false;
        this.templateAppearanceId = null;
        this.LabelBounds = new AnnotBounds(0, 0, 0, 0);
        this.LabelContent = null;
        this.LabelFillColor = null;
        this.LabelBorderColor = null;
        this.LabelSettings = null;
        this.FontColor = null;
        this.FontSize = 0;
        this.FontFamily = null;
        this.AnnotationSettings = null;
        this.AnnotationSelectorSettings = null;
        this.VertexPoints = null;
        this.CustomData = null;
        this.ExistingCustomData = null;
        this.IsPrint = true;
        this.AllowedInteractions = null;
        this.AnnotationRotation = 0;
    }
    return ShapeAnnotationBase;
}());

/**
 *
 * @hidden
 */
var LinkAnnotationBase = /** @class */ (function () {
    function LinkAnnotationBase() {
    }
    return LinkAnnotationBase;
}());

/**
 *
 * @hidden
 */
var RedactionAnnotationBase = /** @class */ (function () {
    function RedactionAnnotationBase() {
        this.TextAlignment = null;
        this.MarkerOpacity = 1;
        this.MarkerBorderColor = null;
        this.MarkerFillColor = null;
        this.FillColor = null;
        this.IsRepeat = false;
        this.OverlayText = null;
        this.FontColor = null;
        this.FontSize = 0;
        this.FontFamily = null;
        this.AnnotationSettings = null;
        this.AnnotationSelectorSettings = null;
        this.VertexPoints = null;
        this.CustomData = null;
        this.ExistingCustomData = null;
        this.IsPrint = true;
        this.AllowedInteractions = null;
        this.AnnotationRotation = 0;
    }
    return RedactionAnnotationBase;
}());

/**
 *
 * @hidden
 */
var MeasureShapeAnnotationBase = /** @class */ (function () {
    function MeasureShapeAnnotationBase(shapeAnnotation) {
        this.hasPdfAppearance = false;
        this.isAppearanceStale = false;
        this.templateAppearanceId = null;
        this.LabelBounds = new AnnotBounds(0, 0, 0, 0);
        this.LabelContent = null;
        this.LabelFillColor = null;
        this.LabelBorderColor = null;
        this.LabelSettings = null;
        this.FontColor = null;
        this.FontSize = 0;
        this.FontFamily = null;
        this.AnnotationSettings = null;
        this.AnnotationSelectorSettings = null;
        this.VertexPoints = null;
        this.CustomData = null;
        this.ExistingCustomData = null;
        this.IsPrint = true;
        this.AllowedInteractions = null;
        this.AnnotationRotation = 0;
        this.Author = shapeAnnotation.Author;
        this.AnnotationSelectorSettings = shapeAnnotation.AnnotationSelectorSettings;
        this.BorderDashArray = shapeAnnotation.BorderDashArray;
        this.BorderStyle = shapeAnnotation.BorderStyle;
        this.Bounds = shapeAnnotation.Bounds;
        this.CloudIntensity = shapeAnnotation.CloudIntensity;
        this.FillColor = shapeAnnotation.FillColor;
        this.IsCloudShape = shapeAnnotation.IsCloudShape;
        this.IsLocked = shapeAnnotation.IsLocked;
        this.LineHeadEnd = shapeAnnotation.LineHeadEnd;
        this.LineHeadStart = shapeAnnotation.LineHeadStart;
        this.ModifiedDate = shapeAnnotation.ModifiedDate;
        this.Note = shapeAnnotation.Note;
        this.Opacity = shapeAnnotation.Opacity;
        this.RectangleDifference = shapeAnnotation.RectangleDifference;
        this.RotateAngle = shapeAnnotation.RotateAngle;
        this.ShapeAnnotationType = shapeAnnotation.ShapeAnnotationType;
        this.StrokeColor = shapeAnnotation.StrokeColor;
        this.Subject = shapeAnnotation.Subject;
        this.Thickness = shapeAnnotation.Thickness;
        this.VertexPoints = shapeAnnotation.VertexPoints;
        this.AnnotName = shapeAnnotation.AnnotName;
        this.Comments = shapeAnnotation.Comments;
        this.State = shapeAnnotation.State;
        this.StateModel = shapeAnnotation.StateModel;
        this.AnnotType = 'shape_measure';
        this.AnnotationSettings = shapeAnnotation.AnnotationSettings;
        this.EnableShapeLabel = shapeAnnotation.EnableShapeLabel;
        this.AllowedInteractions = shapeAnnotation.AllowedInteractions;
        this.AnnotationRotation = shapeAnnotation.AnnotationRotation;
        this.hasPdfAppearance = shapeAnnotation.hasPdfAppearance;
        this.templateAppearanceImage = shapeAnnotation.templateAppearanceImage;
        this.templateAppearanceId = shapeAnnotation.templateAppearanceId;
        this.isAppearanceStale = shapeAnnotation.isAppearanceStale;
        if (shapeAnnotation.EnableShapeLabel === true) {
            this.LabelContent = shapeAnnotation.LabelContent;
            this.LabelFillColor = shapeAnnotation.LabelFillColor;
            this.FontColor = shapeAnnotation.FontColor;
            this.LabelBorderColor = shapeAnnotation.LabelBorderColor;
            this.FontSize = shapeAnnotation.FontSize;
            this.LabelSettings = shapeAnnotation.LabelSettings;
            this.LabelBounds = shapeAnnotation.LabelBounds;
        }
    }
    return MeasureShapeAnnotationBase;
}());

/**
 *
 * @hidden
 */
var SignatureAnnotationBase = /** @class */ (function () {
    function SignatureAnnotationBase() {
        this.PathData = null;
        this.ExistingCustomData = null;
        this.hasPdfAppearance = false;
        this.isAppearanceStale = false;
        this.templateAppearanceId = null;
    }
    return SignatureAnnotationBase;
}());

var Measure = /** @class */ (function () {
    function Measure() {
        this.Ratio = '';
        this.X = [];
        this.Distance = [];
        this.Area = [];
        this.Angle = [];
        this.Volume = [];
        this.TargetUnitConversion = 0;
        this.Depth = 0;
    }
    return Measure;
}());
var NumberFormat = /** @class */ (function () {
    function NumberFormat() {
        this.Unit = '';
        this.ConversionFactor = 0;
        this.FractionalType = '';
        this.Denominator = 0;
        this.FormatDenominator = false;
    }
    return NumberFormat;
}());
/**
 *
 * @hidden
 */
var PopupAnnotationBase = /** @class */ (function () {
    function PopupAnnotationBase() {
        this.hasPdfAppearance = false;
        this.isAppearanceStale = false;
        this.templateAppearanceId = null;
        this.AnnotationFlags = null;
        this.AnnotationSelectorSettings = null;
        this.AnnotationSettings = null;
        this.ExistingCustomData = null;
        this.CustomData = null;
        this.IsPrint = false;
    }
    return PopupAnnotationBase;
}());

/**
 *
 * @hidden
 */
var TextMarkupAnnotationBase = /** @class */ (function () {
    function TextMarkupAnnotationBase() {
        this.hasPdfAppearance = false;
        this.isAppearanceStale = false;
        this.templateAppearanceId = null;
        this.AnnotationSelectorSettings = null;
        this.AnnotationSettings = null;
        this.ExistingCustomData = null;
        this.CustomData = null;
        this.IsPrint = true;
        this.IsMultiSelect = false;
        this.AnnotpageNumbers = null;
        this.AnnotNameCollection = null;
    }
    return TextMarkupAnnotationBase;
}());

/**
 *
 * @hidden
 */
var PdfLayer = /** @class */ (function () {
    function PdfLayer() {
    }
    return PdfLayer;
}());

/**
 *
 * @hidden
 */
var AnnotPoint = /** @class */ (function () {
    function AnnotPoint(_X, _Y) {
        this.X = _X;
        this.Y = _Y;
    }
    return AnnotPoint;
}());

/**
 *
 * @hidden
 */
var AnnotBounds = /** @class */ (function () {
    function AnnotBounds(_X, _Y, _Width, _Height) {
        this.X = _X;
        this.Y = _Y;
        this.Width = _Width;
        this.Height = _Height;
        this.Location = {
            X: _X,
            Y: _Y
        };
        this.Size = {
            IsEmpty: false,
            Width: _Width,
            Height: _Height
        };
        this.Left = _X;
        this.Top = _Y;
        this.Right = _X + _Width;
        this.Bottom = _Y + _Height;
    }
    return AnnotBounds;
}());

/**
 *
 * @hidden
 */
var AnnotColor = /** @class */ (function () {
    function AnnotColor(_R, _G, _B) {
        this.IsEmpty = true;
        this.R = _R;
        this.G = _G;
        this.B = _B;
        if (this.R !== 0 || this.G !== 0 || this.B !== 0) {
            this.IsEmpty = false;
        }
    }
    return AnnotColor;
}());

/**
 *
 * @hidden
 */
var FontBase = /** @class */ (function () {
    function FontBase(pdfFont, fontFamilyString) {
        this.Bold = pdfFont.isBold;
        this.FontFamily = pdfFont._fontFamily;
        this.Height = pdfFont.height;
        this.Italic = pdfFont.isItalic;
        this.Name = fontFamilyString;
        this.Size = pdfFont.size;
        this.Strikeout = pdfFont.isStrikeout;
        this.Style = pdfFont.style;
        this.Underline = pdfFont.isUnderline;
    }
    return FontBase;
}());

/**
 *
 * @hidden
 */
var Path = /** @class */ (function () {
    function Path() {
        this.points = [];
    }
    Path.prototype.moveTo = function (x, y) {
        this.points.push([x, y]);
    };
    Path.prototype.lineTo = function (x, y) {
        this.points.push([x, y]);
    };
    Path.prototype.transform = function (matrix) {
        this.points = this.points.map(function (_a) {
            var x = _a[0], y = _a[1];
            var newX = matrix[0][0] * x + matrix[0][1] * y + matrix[0][2];
            var newY = matrix[1][0] * x + matrix[1][1] * y + matrix[1][2];
            return [newX, newY];
        });
    };
    return Path;
}());

/**
 *
 * @hidden
 */
var RectangleBase = /** @class */ (function () {
    /**
     * @param {number} left - left
     * @param {number} top - top
     * @param {number} right - right
     * @param {number} bottom - bottom
     * @private
     */
    function RectangleBase(left, top, right, bottom) {
        this.left = left;
        this.top = top;
        this.right = right;
        this.bottom = bottom;
        this.width = right - left;
        this.height = bottom - top;
    }
    return RectangleBase;
}());



/***/ })

}]);