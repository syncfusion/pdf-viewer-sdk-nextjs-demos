"use strict";
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[2080],{

/***/ 11088:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BG: () => (/* binding */ CalloutDrawingTool),
/* harmony export */   HA: () => (/* binding */ SelectTool),
/* harmony export */   QB: () => (/* binding */ RotateTool),
/* harmony export */   Tz: () => (/* binding */ LineTool),
/* harmony export */   Zf: () => (/* binding */ ConnectTool),
/* harmony export */   _X: () => (/* binding */ StampTool),
/* harmony export */   jq: () => (/* binding */ ResizeTool),
/* harmony export */   lD: () => (/* binding */ PolygonDrawingTool),
/* harmony export */   qp: () => (/* binding */ MoveTool),
/* harmony export */   vZ: () => (/* binding */ InkDrawingTool),
/* harmony export */   ve: () => (/* binding */ NodeDrawingTool)
/* harmony export */ });
/* unused harmony export ToolBase */
/* harmony import */ var _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(43575);
/* harmony import */ var _selector__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(14376);
/* harmony import */ var _action__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(53759);
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(66340);
/* harmony import */ var _drawing_util__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(86672);
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(13040);
/* harmony import */ var _connector_util__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(7699);
/* harmony import */ var _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(25398);
/* harmony import */ var _collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(26373);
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
 * Defines the interactive tools
 *
 * @hidden
 */
var ToolBase = /** @class */ (function () {
    /**
     * Initializes the tool
     *
     * @param {PdfViewer} pdfViewer - Specified the pdfviewer component.
     * @param {PdfViewerBase} pdfViewerBase - Specified the pdfViewer base component.
     * @param {boolean} protectChange - Set the default value as false.
     */
    function ToolBase(pdfViewer, pdfViewerBase, protectChange) {
        if (protectChange === void 0) { protectChange = false; }
        /**
         * Command that is corresponding to the current action
         */
        this.commandHandler = null;
        /**
         * Sets/Gets whether the interaction is being done
         */
        this.inAction = false;
        /**
         * Sets/Gets the protect change
         */
        this.pdfViewerBase = null;
        /**
         * Sets/Gets the current element that is under mouse
         */
        /**   @private  */
        this.currentElement = null;
        /**   @private  */
        this.blocked = false;
        this.isTooltipVisible = false;
        /** @private */
        this.childTable = {};
        /** @private */
        this.helper = undefined;
        /**
         * Sets/Gets the previous object when mouse down
         */
        this.undoElement = { annotations: [] };
        this.undoParentElement = { annotations: [] };
        this.commandHandler = pdfViewer;
        this.pdfViewerBase = pdfViewerBase;
    }
    /**
     * @param {IElement} currentElement - Specified the current element.
     * @returns {void}
     */
    ToolBase.prototype.startAction = function (currentElement) {
        this.currentElement = currentElement;
        this.inAction = true;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Mouse up event arguments.
     * @returns {void}
     */
    ToolBase.prototype.mouseDown = function (args) {
        this.currentElement = args.source;
        this.startPosition = this.currentPosition = this.prevPosition = args.position;
        this.isTooltipVisible = true;
        this.baseDirection = null;
        this.startAction(args.source);
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Mouse up event arguments.
     * @returns {boolean} - Returns true or false.
     */
    ToolBase.prototype.mouseMove = function (args) {
        this.currentPosition = args.position;
        //this.currentElement = currentElement;
        this.prevPageId = this.pdfViewerBase.activeElements.activePageID;
        return !this.blocked;
    };
    /**
     * @private
     * @param {number} deltaX - The difference in X-axis points.
     * @param {number} deltaY - The difference in Y-axis points.
     * @param {PointModel} start - The starting point of the line.
     * @param {PointModel} previous - The previous mouse position.
     * @param {number} restrictAngle - The angle increment to snap to.
     * @returns {PointModel}  - The snapped position.
     */
    ToolBase.prototype.getSnappedPosition = function (deltaX, deltaY, start, previous, restrictAngle) {
        // Step 1: Determine initial movement direction
        if (!this.baseDirection) {
            var initDX = previous.x - start.x;
            var initDY = previous.y - start.y;
            if (Math.abs(initDX) > Math.abs(initDY)) {
                this.baseDirection = initDX > 0 ? 'right' : 'left';
            }
            else {
                this.baseDirection = initDY > 0 ? 'down' : 'up';
            }
        }
        // Step 2: Calculate angle from start to current
        var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
        if (angle < 0) {
            angle += 360;
        }
        // Step 3: Adjust angle so baseDirection becomes 0°
        var adjustedAngle = angle;
        switch (this.baseDirection) {
            case 'right':
                adjustedAngle = angle;
                break;
            case 'left':
                adjustedAngle = (angle + 180) % 360;
                break;
            case 'up':
                adjustedAngle = (angle + 90) % 360;
                break;
            case 'down':
                adjustedAngle = (angle + 270) % 360;
                break;
        }
        // Step 4: Snap adjusted angle
        var maxSnaps = Math.floor(360 / restrictAngle);
        var snappedRelativeAngle = Math.round(adjustedAngle / restrictAngle) * restrictAngle;
        snappedRelativeAngle = Math.min(snappedRelativeAngle, maxSnaps * restrictAngle);
        // Step 5: Convert back to absolute angle
        var snappedAngle = snappedRelativeAngle;
        switch (this.baseDirection) {
            case 'right':
                snappedAngle = snappedRelativeAngle;
                break;
            case 'left':
                snappedAngle = (snappedRelativeAngle + 180) % 360;
                break;
            case 'up':
                snappedAngle = (snappedRelativeAngle + 270) % 360;
                break;
            case 'down':
                snappedAngle = (snappedRelativeAngle + 90) % 360;
                break;
        }
        snappedAngle = ((snappedAngle % 360) + 360) % 360;
        var snappedAngleRad = snappedAngle * (Math.PI / 180);
        var distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        var snappedX = start.x + distance * Math.cos(snappedAngleRad);
        var snappedY = start.y + distance * Math.sin(snappedAngleRad);
        var snappedPosition = {
            x: snappedX,
            y: snappedY
        };
        return snappedPosition;
    };
    ToolBase.prototype.isCompleteLinkAnnotation = function (obj) {
        if (!obj || obj.shapeAnnotationType !== 'Link') {
            return false;
        }
        var hasUrl = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(obj.url) && obj.url.toString().trim() !== '';
        var hasDestination = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(obj.destinationPageIndex) &&
            obj.destinationPageIndex >= 0;
        return hasUrl || hasDestination;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Mouse up event arguments.
     * @returns {void}
     */
    ToolBase.prototype.mouseUp = function (args) {
        this.currentPosition = args.position;
        // this.currentElement = currentElement;
        this.isTooltipVisible = false;
        //At the end
        this.endAction();
        this.helper = null;
    };
    ToolBase.prototype.endAction = function () {
        //remove helper
        if (this.commandHandler) {
            this.commandHandler.tool = '';
            if (this.helper) {
                this.commandHandler.remove(this.helper);
            }
        }
        this.commandHandler = null;
        this.currentElement = null;
        this.currentPosition = null;
        this.inAction = false;
        this.blocked = false;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Mouse wheel event arguments.
     * @returns {void}
     */
    ToolBase.prototype.mouseWheel = function (args) {
        this.currentPosition = args.position;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Mouse leave event arguments.
     * @returns {void}
     */
    ToolBase.prototype.mouseLeave = function (args) {
        this.mouseUp(args);
    };
    ToolBase.prototype.updateSize = function (shape, startPoint, endPoint, corner, initialBounds, angle, isMouseUp) {
        var zoom = this.commandHandler.viewerBase.getZoomFactor();
        var difx = this.currentPosition.x / zoom - this.startPosition.x / zoom;
        var dify = this.currentPosition.y / zoom - this.startPosition.y / zoom;
        var rotateAngle = (shape instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .TextElement */ .SP) ? angle : shape.rotateAngle;
        var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .identityMatrix */ .uz)();
        (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .rotateMatrix */ .Jl)(matrix, -rotateAngle, 0, 0);
        var deltaWidth = 0;
        var deltaHeight = 0;
        var diff;
        var width = (shape instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .TextElement */ .SP) ? shape.actualSize.width : shape.wrapper.bounds.width;
        var height = (shape instanceof _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .TextElement */ .SP) ? shape.actualSize.height : shape.wrapper.bounds.height;
        if (shape.shapeAnnotationType === 'Stamp' && rotateAngle !== 0) {
            var selectedAnnotation = this.commandHandler && this.commandHandler.selectedItems &&
                this.commandHandler.selectedItems.annotations && this.commandHandler.selectedItems.annotations.length > 0 ?
                this.commandHandler.selectedItems.annotations[0] : null;
            var wrapperSize = selectedAnnotation && selectedAnnotation.wrapper &&
                selectedAnnotation.wrapper.actualSize ? selectedAnnotation.wrapper.actualSize : null;
            if (wrapperSize) {
                width = wrapperSize.width;
                height = wrapperSize.height;
            }
        }
        var obj = shape;
        if (!shape.formFieldAnnotationType) {
            if (!shape.annotName && !shape.shapeAnnotationType) {
                if (shape) {
                    obj = shape.annotations[0];
                }
            }
        }
        var isRectBased = (shape.shapeAnnotationType === 'Rectangle' || shape.shapeAnnotationType === 'Ellipse'
            || shape.shapeAnnotationType === 'Radius' || shape.shapeAnnotationType === 'Redaction' || shape.shapeAnnotationType === 'FreeText');
        var isStamp = (shape.shapeAnnotationType === 'Stamp');
        var annotationSettings = this.commandHandler.annotationModule ?
            this.commandHandler.annotationModule.findAnnotationSettings(obj) : {};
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
        if (isAnnotationSet && isMouseUp && !isRectBased && !isStamp) {
            var size = this.getPositions(corner, difx, dify);
            var newWidth = width + size.x;
            var newHeight = height + size.y;
            if (newHeight < annotationMinHeight) {
                dify = annotationMinHeight - height;
            }
            else if (newHeight > annotationMaxHeight) {
                dify = annotationMaxHeight - height;
            }
            if (newWidth < annotationMinWidth) {
                difx = annotationMinWidth - width;
            }
            else if (newWidth > annotationMaxWidth) {
                difx = annotationMaxWidth - width;
            }
        }
        switch (corner) {
            case 'ResizeWest':
                diff = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .transformPointByMatrix */ .bG)(matrix, ({ x: difx, y: dify }));
                difx = diff.x;
                dify = diff.y;
                deltaHeight = 1;
                dify = 0;
                if (isAnnotationSet) {
                    if (initialBounds.width - difx > annotationMaxWidth) {
                        difx = -(annotationMaxWidth - initialBounds.width);
                    }
                    else if (initialBounds.width - difx < annotationMinWidth) {
                        difx = -(annotationMinWidth - initialBounds.width);
                    }
                }
                deltaWidth = (initialBounds.width - difx) / width;
                break;
            case 'ResizeEast':
                diff = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .transformPointByMatrix */ .bG)(matrix, ({ x: difx, y: dify }));
                difx = diff.x;
                dify = diff.y;
                dify = 0;
                if (isAnnotationSet) {
                    if (initialBounds.width + difx > annotationMaxWidth) {
                        difx = annotationMaxWidth - initialBounds.width;
                    }
                    else if (initialBounds.width + difx < annotationMinWidth) {
                        difx = annotationMinWidth - initialBounds.width;
                    }
                }
                deltaWidth = (initialBounds.width + difx) / width;
                deltaHeight = 1;
                break;
            case 'ResizeNorth':
                deltaWidth = 1;
                diff = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .transformPointByMatrix */ .bG)(matrix, ({ x: difx, y: dify }));
                difx = diff.x;
                dify = diff.y;
                if (isAnnotationSet) {
                    if (initialBounds.height - dify > annotationMaxHeight) {
                        dify = -(annotationMaxHeight - initialBounds.height);
                    }
                    else if (initialBounds.height - dify < annotationMinHeight) {
                        dify = -(annotationMinHeight - initialBounds.height);
                    }
                }
                deltaHeight = (initialBounds.height - dify) / height;
                break;
            case 'ResizeSouth':
                deltaWidth = 1;
                diff = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .transformPointByMatrix */ .bG)(matrix, ({ x: difx, y: dify }));
                difx = diff.x;
                dify = diff.y;
                if (isAnnotationSet) {
                    if (initialBounds.height + dify > annotationMaxHeight) {
                        dify = annotationMaxHeight - initialBounds.height;
                    }
                    else if (initialBounds.height + dify < annotationMinHeight) {
                        dify = annotationMinHeight - initialBounds.height;
                    }
                }
                deltaHeight = (initialBounds.height + dify) / height;
                break;
            case 'ResizeNorthEast':
                diff = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .transformPointByMatrix */ .bG)(matrix, ({ x: difx, y: dify }));
                difx = diff.x;
                dify = diff.y;
                if (isAnnotationSet && !isStamp) {
                    if (initialBounds.width + difx > annotationMaxWidth) {
                        difx = annotationMaxWidth - initialBounds.width;
                    }
                    else if (initialBounds.width + difx < annotationMinWidth) {
                        difx = annotationMinWidth - initialBounds.width;
                    }
                    if (initialBounds.height - dify > annotationMaxHeight) {
                        if ((shape.shapeAnnotationType === 'FreeText') && (initialBounds.height > annotationMaxHeight)) {
                            dify = 0;
                        }
                        else {
                            dify = -(annotationMaxHeight - initialBounds.height);
                        }
                    }
                    else if (initialBounds.height - dify < annotationMinHeight) {
                        dify = -(annotationMinHeight - initialBounds.height);
                    }
                }
                deltaWidth = (initialBounds.width + difx) / width;
                deltaHeight = (initialBounds.height - dify) / height;
                break;
            case 'ResizeNorthWest':
                diff = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .transformPointByMatrix */ .bG)(matrix, ({ x: difx, y: dify }));
                difx = diff.x;
                dify = diff.y;
                if (isAnnotationSet && !isStamp) {
                    if (initialBounds.width - difx > annotationMaxWidth) {
                        difx = -(annotationMaxWidth - initialBounds.width);
                    }
                    else if (initialBounds.width - difx < annotationMinWidth) {
                        difx = -(annotationMinWidth - initialBounds.width);
                    }
                    if (initialBounds.height - dify > annotationMaxHeight) {
                        if ((shape.shapeAnnotationType === 'FreeText') && (initialBounds.height > annotationMaxHeight)) {
                            dify = 0;
                        }
                        else {
                            dify = -(annotationMaxHeight - initialBounds.height);
                        }
                    }
                    else if (initialBounds.height - dify < annotationMinHeight) {
                        dify = -(annotationMinHeight - initialBounds.height);
                    }
                }
                deltaWidth = (initialBounds.width - difx) / width;
                deltaHeight = (initialBounds.height - dify) / height;
                break;
            case 'ResizeSouthEast':
                diff = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .transformPointByMatrix */ .bG)(matrix, ({ x: difx, y: dify }));
                difx = diff.x;
                dify = diff.y;
                if (isAnnotationSet && !isStamp) {
                    if (initialBounds.width + difx > annotationMaxWidth) {
                        difx = annotationMaxWidth - initialBounds.width;
                    }
                    else if (initialBounds.width + difx < annotationMinWidth) {
                        difx = annotationMinWidth - initialBounds.width;
                    }
                    if (initialBounds.height + dify > annotationMaxHeight) {
                        if ((shape.shapeAnnotationType === 'FreeText') && (initialBounds.height > annotationMaxHeight)) {
                            dify = 0;
                        }
                        else {
                            dify = annotationMaxHeight - initialBounds.height;
                        }
                    }
                    else if (initialBounds.height + dify < annotationMinHeight) {
                        dify = annotationMinHeight - initialBounds.height;
                    }
                }
                deltaHeight = (initialBounds.height + dify) / height;
                deltaWidth = (initialBounds.width + difx) / width;
                break;
            case 'ResizeSouthWest':
                diff = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .transformPointByMatrix */ .bG)(matrix, ({ x: difx, y: dify }));
                difx = diff.x;
                dify = diff.y;
                if (isAnnotationSet && !isStamp) {
                    if (initialBounds.width - difx > annotationMaxWidth) {
                        difx = -(annotationMaxWidth - initialBounds.width);
                    }
                    else if (initialBounds.width - difx < annotationMinWidth) {
                        difx = -(annotationMinWidth - initialBounds.width);
                    }
                    if (initialBounds.height + dify > annotationMaxHeight) {
                        if ((shape.shapeAnnotationType === 'FreeText') && (initialBounds.height > annotationMaxHeight)) {
                            dify = 0;
                        }
                        else {
                            dify = annotationMaxHeight - initialBounds.height;
                        }
                    }
                    else if (initialBounds.height + dify < annotationMinHeight) {
                        dify = annotationMinHeight - initialBounds.height;
                    }
                }
                deltaWidth = (initialBounds.width - difx) / width;
                deltaHeight = (initialBounds.height + dify) / height;
                break;
        }
        return { width: deltaWidth, height: deltaHeight };
    };
    ToolBase.prototype.getPivot = function (corner) {
        switch (corner) {
            case 'ResizeWest':
                return { x: 1, y: 0.5 };
            case 'ResizeEast':
                return { x: 0, y: 0.5 };
            case 'ResizeNorth':
                return { x: 0.5, y: 1 };
            case 'ResizeSouth':
                return { x: 0.5, y: 0 };
            case 'ResizeNorthEast':
                return { x: 0, y: 1 };
            case 'ResizeNorthWest':
                return { x: 1, y: 1 };
            case 'ResizeSouthEast':
                return { x: 0, y: 0 };
            case 'ResizeSouthWest':
                return { x: 1, y: 0 };
        }
        return { x: 0.5, y: 0.5 };
    };
    ToolBase.prototype.getPositions = function (corner, x, y) {
        switch (corner) {
            case 'ResizeEast':
                return { x: x, y: 0 };
            case 'ResizeSouthEast':
                return { x: x, y: y };
            case 'ResizeSouth':
                return { x: 0, y: y };
            case 'ResizeNorth':
                return { x: 0, y: -y };
            case 'ResizeNorthEast':
                return { x: x, y: -y };
            case 'ResizeNorthWest':
                return { x: -x, y: -y };
            case 'ResizeWest':
                return { x: -x, y: 0 };
            case 'ResizeSouthWest':
                return { x: -x, y: y };
        }
        return { x: x, y: y };
    };
    return ToolBase;
}());

/**
 * Helps to select the objects
 *
 * @hidden
 */
var SelectTool = /** @class */ (function (_super) {
    __extends(SelectTool, _super);
    function SelectTool(commandHandler, base) {
        return _super.call(this, commandHandler, base, true) || this;
        //     this.action = action;
    }
    /**
     * @private
     * @param {MouseEventArgs} args - Mouse down event arguments.
     * @returns {void}
     */
    SelectTool.prototype.mouseDown = function (args) {
        this.inAction = true;
        this.mouseEventHelper(args);
        _super.prototype.mouseDown.call(this, args);
    };
    SelectTool.prototype.mouseEventHelper = function (args) {
        if (this.commandHandler && this.commandHandler.annotationModule) {
            this.commandHandler.annotationModule.overlappedCollections =
                (0,_action__WEBPACK_IMPORTED_MODULE_2__/* .findActiveElement */ .GY)(args, this.pdfViewerBase, this.commandHandler, true);
        }
        var object = (0,_action__WEBPACK_IMPORTED_MODULE_2__/* .findActiveElement */ .GY)(args, this.pdfViewerBase, this.commandHandler);
        if (object && object.shapeAnnotationType === 'Link' &&
            this.isCompleteLinkAnnotation(object)) {
            if (this.commandHandler && this.commandHandler.selectedItems &&
                this.commandHandler.selectedItems.annotations &&
                this.commandHandler.selectedItems.annotations.length > 0) {
                this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
            }
            // Block further selection interaction for the duration of this gesture.
            this.blocked = true;
            return;
        }
        var isLock = false;
        if (object && object.shapeAnnotationType === 'StickyNotes') {
            if (object.annotationSettings && object.annotationSettings.isLock) {
                if (this.commandHandler.annotationModule.checkAllowedInteractions('Select', object)) {
                    isLock = false;
                }
                else {
                    isLock = true;
                }
            }
        }
        if (!isLock) {
            if (this.commandHandler) {
                var selectedObject = this.commandHandler.selectedItems;
                if (selectedObject) {
                    var annotation = selectedObject.annotations[0];
                    var formField = selectedObject.formFields[0];
                    var currentAnnot = this.commandHandler.selectedItems.annotations[0];
                    var currentSource = args.source;
                    if ((selectedObject.annotations.length) && args.info && !args.info.ctrlKey
                        && this.commandHandler.annotationModule &&
                        this.commandHandler.annotationModule.freeTextAnnotationModule.isInuptBoxInFocus === false) {
                        this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
                    }
                    else if (args.info && args.info.ctrlKey && ((currentSource && currentSource.shapeAnnotationType === 'FreeText') || (currentAnnot && currentAnnot.shapeAnnotationType === 'FreeText'))) {
                        this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
                    }
                    else if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(object) && (this.commandHandler.annotationModule && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(this.commandHandler.annotation.textMarkupAnnotationModule) && (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(this.commandHandler.annotation.textMarkupAnnotationModule.currentTextMarkupAnnotation)) && this.commandHandler.formDesignerModule && !((currentSource && currentSource.shapeAnnotationType === 'FreeText') || (currentAnnot && (currentAnnot.shapeAnnotationType === 'FreeText' || currentAnnot.shapeAnnotationType === 'Image' || currentAnnot.shapeAnnotationType === 'StickyNotes')))) {
                        this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
                    }
                    if (object) {
                        if (((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(formField) || (formField &&
                            formField.id !== object.id)) &&
                            !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(this.pdfViewerBase.isFreeTextSelected) && !this.pdfViewerBase.isFreeTextSelected) {
                            this.commandHandler.select([object.id], args.source &&
                                args.source.annotationSelectorSettings);
                            this.commandHandler.viewerBase.isAnnotationMouseDown = true;
                        }
                        this.pdfViewerBase.isFreeTextSelected = false;
                        this.commandHandler.viewerBase.isFormFieldMouseDown = true;
                    }
                    if (selectedObject.annotations.length === 0 && annotation && annotation.shapeAnnotationType !== 'HandWrittenSignature' && annotation.shapeAnnotationType !== 'SignatureText' && annotation.shapeAnnotationType !== 'SignatureImage' && annotation.shapeAnnotationType !== 'Path' && !annotation.formFieldAnnotationType) {
                        if (this.commandHandler.enableToolbar && _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.Browser.isDevice && !this.commandHandler.enableDesktopMode) {
                            this.commandHandler.toolbarModule.showToolbar(true);
                        }
                        this.commandHandler.fireAnnotationUnSelect(annotation.annotName, annotation.pageIndex, annotation);
                        if (annotation && annotation.shapeAnnotationType === 'Redaction' &&
                            this.commandHandler.toolbar && this.commandHandler.toolbar.redactionToolbarModule) {
                            this.commandHandler.toolbar.redactionToolbarModule.showHideDeleteIcon(false);
                        }
                    }
                    if (selectedObject.annotations.length === 0 && annotation && (annotation.shapeAnnotationType === 'HandWrittenSignature' || annotation.shapeAnnotationType === 'SignatureText' || annotation.shapeAnnotationType === 'SignatureImage' || annotation.shapeAnnotationType === 'Path' || annotation.signatureType)) {
                        this.commandHandler.fireSignatureUnselect(annotation.signatureName, annotation.pageIndex, annotation);
                    }
                    if (selectedObject.formFields.length === 0 && this.commandHandler.formDesignerModule &&
                        formField && formField.formFieldAnnotationType) {
                        var field = { name: formField.name, id: formField.id,
                            value: formField.value, fontFamily: formField.fontFamily, fontSize: formField.fontSize,
                            fontStyle: formField.fontStyle,
                            color: formField.color,
                            backgroundColor: formField.backgroundColor,
                            alignment: formField.alignment, isReadonly: formField.isReadonly,
                            visibility: formField.visibility,
                            maxLength: formField.maxLength, isRequired: formField.isRequired,
                            isPrint: formField.isPrint, rotation: formField.rotation, tooltip: formField.tooltip,
                            options: formField.options, isChecked: formField.isChecked,
                            isSelected: formField.isSelected,
                            customData: formField.customData, lineBound: formField.bounds,
                            pageNumber: formField.pageIndex, insertSpaces: formField.insertSpaces,
                            formFieldAnnotationType: formField.formFieldAnnotationType,
                            borderColor: formField.borderColor, thickness: formField.thickness,
                            isTransparent: formField.isTransparent
                        };
                        this.commandHandler.fireFormFieldUnselectEvent('formFieldUnselect', field, formField.pageIndex);
                    }
                    else if (this.pdfViewerBase.currentTarget && this.pdfViewerBase.currentTarget.id && this.commandHandler.formFields && event.type === 'mousedown') {
                        for (var i = 0; i < this.commandHandler.formFields.length; i++) {
                            var formField_1 = this.commandHandler.formFields[parseInt(i.toString(), 10)];
                            if (this.pdfViewerBase.currentTarget && this.pdfViewerBase.currentTarget.id === formField_1.id) {
                                var field = {
                                    value: formField_1.value, fontFamily: formField_1.fontFamily, fontSize: formField_1.fontSize,
                                    fontStyle: formField_1.fontStyle, color: formField_1.color,
                                    backgroundColor: formField_1.backgroundColor, alignment: formField_1.alignment,
                                    isReadonly: formField_1.isReadonly, visibility: formField_1.visibility,
                                    maxLength: formField_1.maxLength, isRequired: formField_1.isRequired,
                                    isPrint: formField_1.isPrint, rotation: formField_1.rotateAngle,
                                    tooltip: formField_1.tooltip,
                                    options: formField_1.options, isChecked: formField_1.isChecked,
                                    isSelected: formField_1.isSelected, id: formField_1.id, name: formField_1.name
                                };
                                if (!object) {
                                    this.commandHandler.fireFocusOutFormField(field, formField_1.pageIndex.toString());
                                    this.pdfViewerBase.currentTarget = null;
                                }
                                else {
                                    if (this.pdfViewerBase.currentTarget.id !== event.target.id && event.target.className !== 'e-pv-text-layer') {
                                        this.commandHandler.fireFocusOutFormField(field, formField_1.pageIndex.toString());
                                        this.pdfViewerBase.currentTarget = null;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        // } else {
        //     if (!isNullOrUndefined(this.commandHandler))
        //         this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
        // }
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Mouse move event arguments.
     * @returns {boolean} - Returns true or false.
     */
    SelectTool.prototype.mouseMove = function (args) {
        _super.prototype.mouseMove.call(this, args);
        //draw selected region
        return !this.blocked;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Mouse up event arguments.
     * @returns {void}
     */
    SelectTool.prototype.mouseUp = function (args) {
        this.mouseEventHelper(args);
        this.inAction = false;
        _super.prototype.mouseUp.call(this, args);
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Mouse leave event arguments.
     * @returns {void}
     */
    SelectTool.prototype.mouseLeave = function (args) {
        if (this.inAction) {
            this.mouseUp(args);
        }
    };
    return SelectTool;
}(ToolBase));

/** @hidden */
var MoveTool = /** @class */ (function (_super) {
    __extends(MoveTool, _super);
    function MoveTool(commandHandler, base) {
        var _this = _super.call(this, commandHandler, base) || this;
        /**   @private  */
        _this.currentTarget = null;
        /**   @private  */
        _this.prevNode = null;
        /**
         * Tracks the page index of the annotation when a drag begins.
         * Used to detect and finalise cross-page moves on mouse-up.
         * @private
         */
        _this.dragStartPageIndex = -1;
        /**
         * Tracks whether the object being dragged is a form field (or a signature
         * rendered inside a form field). Cross-page move is annotation-only;
         * form fields must stop at the page edge and keep their page index.
         * @private
         */
        _this.isFormFieldDrag = false;
        return _this;
    }
    /**
     * @private
     * @param {MouseEventArgs} args - Mouse down event arguments.
     * @returns {void}
     */
    MoveTool.prototype.mouseDown = function (args) {
        _super.prototype.mouseDown.call(this, args);
        this.offset = { x: args.source.wrapper.offsetX, y: args.source.wrapper.offsetY };
        // Record the page the annotation is on when the drag begins
        this.dragStartPageIndex = args.source.pageIndex;
        // Form fields (and signatures rendered inside a form field) must never
        // take part in the cross-page move: mark the drag so mouseMove/mouseUp
        // skip the annotation-only migration logic.
        this.isFormFieldDrag = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(args.source.formFieldAnnotationType) ||
            args.source.annotName === 'SignatureField' ||
            args.source.annotName === 'InitialField';
        this.startPosition = args.position;
        var nodeMouseDown = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(args.source);
        this.redoElement = {
            bounds: {
                x: nodeMouseDown.wrapper.offsetX, y: nodeMouseDown.wrapper.offsetY,
                width: nodeMouseDown.wrapper.actualSize.width, height: nodeMouseDown.wrapper.actualSize.height
            }
        };
        if ((0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(nodeMouseDown)) {
            this.redoElement.vertexPoints = nodeMouseDown.vertexPoints;
            this.redoElement.leaderHeight = nodeMouseDown.leaderHeight;
        }
        else if (nodeMouseDown.shapeAnnotationType === 'FreeText'
            && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(nodeMouseDown.calloutLinesWrapper)) {
            this.redoElement.vertexPoints = nodeMouseDown.vertexPoints;
        }
        this.inAction = true;
    };
    /**
     * @private
     * @param {any} args - Specified the mouse event arguments.
     * @returns {void}
     */
    MoveTool.prototype.mouseUp = function (args) {
        if (this.commandHandler && args.source) {
            this.checkisAnnotationMove(args);
            var isDragged = false;
            var currentSelctor = args.source.annotationSelectorSettings;
            // Snapshot the drop page BEFORE any cross-page cleanup mutates pageIndex.
            var dropPageIndex = args.source.pageIndex;
            // Cross-page move applies to annotations only. A form field drag
            // never migrates pages, so it is always treated as a same-page drop.
            var isCrossPageDrop = !this.isFormFieldDrag && this.dragStartPageIndex >= 0 &&
                !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(dropPageIndex) && !isNaN(dropPageIndex) &&
                dropPageIndex !== this.dragStartPageIndex && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(args.source);
            if (isCrossPageDrop) {
                this.commandHandler.drawing.clearSelectorLayer(this.dragStartPageIndex);
                var oldCanvas = this.commandHandler.viewerBase
                    .getAnnotationCanvas('_annotationCanvas_', this.dragStartPageIndex);
                if (oldCanvas) {
                    this.commandHandler.renderDrawing(oldCanvas, this.dragStartPageIndex);
                }
                this.commandHandler.drawing.clearSelectorLayer(dropPageIndex);
                var nameTableObj = this.commandHandler.nameTable[args.source.id];
                if (nameTableObj) {
                    nameTableObj.pageIndex = this.dragStartPageIndex;
                }
                args.source.pageIndex = this.dragStartPageIndex;
                args.source.pageNumber = this.dragStartPageIndex;
            }
            this.commandHandler.clearSelection(isCrossPageDrop ? this.dragStartPageIndex : this.pdfViewerBase.activeElements.activePageID);
            if (!isCrossPageDrop) {
                this.commandHandler.select([args.source.id], currentSelctor);
            }
            if (!isCrossPageDrop && this.pdfViewerBase.activeElements.activePageID === args.source.pageIndex && this.pdfViewerBase.action === 'Drag') {
                this.commandHandler.dragSelectedObjects(this.calculateMouseActionXDiff(args), this.calculateMouseActionYDiff(args), this.pdfViewerBase.activeElements.activePageID, currentSelctor, null);
            }
            if (args.source && (args.source.formFieldAnnotationType === 'Textbox' || args.source.formFieldAnnotationType === 'Checkbox'
                || args.source.formFieldAnnotationType === 'RadioButton' || args.source.formFieldAnnotationType === 'ListBox'
                || args.source.formFieldAnnotationType === 'SignatureField' || args.source.formFieldAnnotationType === 'InitialField' || args.source.formFieldAnnotationType === 'DropdownList'
                || args.source.formFieldAnnotationType === 'PasswordField' || args.source.formFieldAnnotationType === 'Button' || args.source.formFieldAnnotationType === 'BarcodeField')) {
                this.commandHandler.formDesignerModule.updateHTMLElement(args.source);
            }
            if (!isCrossPageDrop) {
                this.commandHandler.renderSelector(this.pdfViewerBase.activeElements.activePageID, currentSelctor);
            }
            this.commandHandler.viewerBase.isAnnotationMouseMove = false;
            this.commandHandler.viewerBase.isFormFieldMouseMove = false;
            var newShapeObject = {
                bounds: {
                    x: args.source.wrapper.offsetX, y: args.source.wrapper.offsetY,
                    width: args.source.wrapper.actualSize.width, height: args.source.wrapper.actualSize.height
                }, modifiedDate: args.source.modifiedDate
            };
            if ((0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(args.source)) {
                newShapeObject.vertexPoints = args.source.vertexPoints;
                newShapeObject.leaderHeight = args.source.leaderHeight;
            }
            else if (args.source.shapeAnnotationType === 'FreeText'
                && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(args.source.calloutLinesWrapper)) {
                newShapeObject.vertexPoints = args.source.vertexPoints;
            }
            if (args.target && args.target.formFieldAnnotationType) {
                var node = args.target;
                var field = {
                    value: node.value, fontFamily: node.fontFamily, fontSize: node.fontSize,
                    fontStyle: node.fontStyle,
                    color: node.color,
                    backgroundColor: node.backgroundColor,
                    borderColor: node.borderColor,
                    thickness: node.thickness,
                    alignment: node.alignment,
                    isReadonly: node.isReadonly,
                    visibility: node.visibility,
                    maxLength: node.maxLength,
                    isRequired: node.isRequired,
                    isPrint: node.isPrint,
                    rotation: node.rotateAngle,
                    tooltip: node.tooltip,
                    options: node.options,
                    isChecked: node.isChecked,
                    isSelected: node.isSelected,
                    id: args.source ? args.source.id : '',
                    name: node.name,
                    customData: node.customData,
                    lineBound: node.bounds,
                    pageNumber: node.pageIndex,
                    insertSpaces: node.insertSpaces,
                    formFieldAnnotationType: node.formFieldAnnotationType,
                    isTransparent: node.isTransparent
                };
                var actualWidth = args.source.wrapper.actualSize.width;
                var actualHeight = args.source.wrapper.actualSize.height;
                var currentPosition = { X: args.source.wrapper.offsetX - actualWidth / 2,
                    Y: args.source.wrapper.offsetY - actualHeight / 2,
                    Width: actualWidth, Height: actualHeight };
                var previousPosition = { X: this.offset.x - actualWidth / 2, Y: this.offset.y - actualHeight / 2,
                    Width: args.source.wrapper.actualSize.width, Height: args.source.wrapper.actualSize.height };
                this.commandHandler.fireFormFieldMoveEvent('formFieldMove', field, node.pageIndex, previousPosition, currentPosition);
                if (this.commandHandler.formFieldsModule && !this.commandHandler.formFieldsModule.isCollaborativeImport) {
                    var fields = field;
                    fields.pageNumber = node.pageIndex + 1;
                    fields.bounds = node.bounds;
                    fields.selectedIndex = node.selectedIndex;
                    this.commandHandler.fireFormFieldChangedEvent(_index__WEBPACK_IMPORTED_MODULE_3__/* .EditAction */ .ZH2.Modify, fields);
                }
            }
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(this.redoElement) && (this.redoElement.bounds.height !== newShapeObject.bounds.height ||
                this.redoElement.bounds.width !== newShapeObject.bounds.width || this.redoElement.bounds.x !==
                newShapeObject.bounds.x || this.redoElement.bounds.y !== newShapeObject.bounds.y)) {
                isDragged = true;
            }
            // ── Cross-page drop finalisation ───────────────────────────────────────
            if (isCrossPageDrop && this.commandHandler.annotation) {
                var annotModule = this.commandHandler.annotation;
                // moveAnnotationAcrossPages uses currentAnnotation.pageIndex as source
                // (already restored to dragStartPageIndex above) and annotDescriptor.pageNumber
                // as the destination. After it runs, nameTable[id].pageIndex = dropPageIndex.
                if (typeof annotModule.moveAnnotationAcrossPages === 'function' && args.target) {
                    args.target.pageNumber = dropPageIndex;
                    annotModule.moveAnnotationAcrossPages(args.source, args.target, true, true);
                }
                // After moveAnnotationAcrossPages sets nameTable[id].pageIndex = dropPageIndex,
                // select() populates selectedItems.annotations and builds selectorModel.wrapper,
                // which renderSelector requires to draw the handles.
                this.commandHandler.select([args.source.id], currentSelctor);
                // Re-render the selector on the destination page with updated pageIndex.
                //this.commandHandler.renderSelector(dropPageIndex, currentSelctor);
            }
            else if (this.commandHandler.annotation && isDragged) {
                this.commandHandler.annotation.addAction(this.pageIndex, null, args.source, 'Drag', '', this.redoElement, newShapeObject);
                this.commandHandler.annotation.stampAnnotationModule.updateSessionStorage(args.source, null, 'Drag');
                this.commandHandler.annotation.stickyNotesAnnotationModule.updateStickyNotes(args.source, null);
            }
            // Reset cross-page tracking state
            this.dragStartPageIndex = -1;
            this.isFormFieldDrag = false;
        }
        var shapeAnnotationType = this.commandHandler && this.commandHandler.selectedItems &&
            this.commandHandler.selectedItems.annotations && this.commandHandler.selectedItems.annotations.length > 0 ?
            this.commandHandler.selectedItems.annotations[0].shapeAnnotationType : null;
        if (shapeAnnotationType && shapeAnnotationType !== 'Image' && shapeAnnotationType !== 'SignatureImage') {
            _super.prototype.mouseUp.call(this, args);
        }
        else if (shapeAnnotationType === 'Image' || shapeAnnotationType === 'SignatureImage') {
            this.inAction = false;
        }
        else if (this.commandHandler && this.commandHandler.selectedItems && this.commandHandler.selectedItems.formFields &&
            this.commandHandler.selectedItems.formFields.length > 0) {
            _super.prototype.mouseUp.call(this, args);
        }
    };
    MoveTool.prototype.calculateMouseXDiff = function () {
        if (this.currentPosition && this.startPosition) {
            return this.currentPosition.x - this.startPosition.x;
        }
        else {
            return 0;
        }
    };
    MoveTool.prototype.calculateMouseYDiff = function () {
        if (this.currentPosition && this.startPosition) {
            return this.currentPosition.y - this.startPosition.y;
        }
        else {
            return 0;
        }
    };
    MoveTool.prototype.calculateMouseActionXDiff = function (args) {
        var x = this.calculateMouseXDiff() / this.commandHandler.viewerBase.getZoomFactor();
        // let y: number = this.calculateMouseYDiff() / this.commandHandler.magnification.zoomFactor;
        if (this.offset) {
            var requiredX = this.offset.x + x;
            // let requiredY: number = this.offset.y + y;
            return requiredX - args.source.wrapper.offsetX;
            //let diffY: number = requiredY - args.source.wrapper.offsetY;
        }
        else {
            return 0;
        }
    };
    MoveTool.prototype.calculateMouseActionYDiff = function (args) {
        // let x: number = this.calculateMouseXDiff() / this.commandHandler.magnification.zoomFactor;
        var y = this.calculateMouseYDiff() / this.commandHandler.viewerBase.getZoomFactor();
        if (this.offset) {
            // let requiredX: number = this.offset.x + x;
            var requiredY = this.offset.y + y;
            // let diffX: number = requiredX - args.source.wrapper.offsetX;
            return requiredY - args.source.wrapper.offsetY;
        }
        else {
            return 0;
        }
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @param {boolean} isStamp - Specified the stamp annotation or not.
     * @param {boolean} isSkip - Specified the annotation skip or not.
     * @returns {boolean} - Returns the true or false.
     */
    MoveTool.prototype.mouseMove = function (args, isStamp, isSkip) {
        _super.prototype.mouseMove.call(this, args);
        if (this.inAction) {
            this.currentPosition = args.position;
            this.currentTarget = args.target;
            var currentSelctor = args.source.annotationSelectorSettings;
            var x = this.calculateMouseXDiff() / this.commandHandler.viewerBase.getZoomFactor();
            var y = this.calculateMouseYDiff() / this.commandHandler.viewerBase.getZoomFactor();
            var requiredX = this.offset.x + x;
            var requiredY = this.offset.y + y;
            var diffX = this.calculateMouseActionXDiff(args);
            var diffY = this.calculateMouseActionYDiff(args);
            var selectedItem = this.commandHandler.selectedItems.annotations[0];
            var cobject = void 0;
            if (!this.helper) {
                cobject = this.commandHandler.selectedItems.annotations.length > 0 ?
                    (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.selectedItems.annotations[0]) :
                    (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.selectedItems.formFields[0]);
                if (cobject.wrapper) {
                    diffX = requiredX - cobject.wrapper.offsetX;
                    diffY = requiredY - cobject.wrapper.offsetY;
                    cobject.bounds = this.commandHandler.selectedItems.annotations.length > 0 ?
                        this.commandHandler.selectedItems.annotations[0].wrapper.bounds :
                        this.commandHandler.selectedItems.formFields[0].wrapper.bounds;
                }
                cobject.wrapper = undefined;
                cobject.id = 'diagram_helper';
                if (cobject.shapeAnnotationType === 'Stamp') {
                    cobject.strokeColor = '';
                    cobject.borderDashArray = '';
                    cobject.fillColor = 'transparent';
                    cobject.stampFillColor = 'transparent';
                    cobject.data = '';
                    cobject.bounds.width = this.commandHandler.selectedItems.annotations[0].wrapper.actualSize.width;
                    cobject.bounds.height = this.commandHandler.selectedItems.annotations[0].wrapper.actualSize.height;
                }
                else if (cobject.shapeAnnotationType === 'FreeText') {
                    cobject.strokeColor = 'blue';
                    cobject.fillColor = 'transparent';
                    cobject.thickness = 1;
                    cobject.opacity = 1;
                    cobject.dynamicText = '';
                }
                else if (cobject.shapeAnnotationType === 'SignatureText') {
                    cobject.strokeColor = 'red';
                    cobject.borderDashArray = '5,5';
                    cobject.fillColor = 'transparent';
                    cobject.thickness = 2;
                    cobject.opacity = 1;
                    cobject.data = '';
                }
                else if (cobject.shapeAnnotationType === 'Redaction') {
                    cobject.strokeColor = cobject.markerBorderColor;
                    var fillColor = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .updateColorWithOpacity */ .au)(cobject.fillColor, cobject.markerOpacity);
                    cobject.borderDashArray = '0,0';
                    cobject.fillColor = fillColor;
                    cobject.thickness = 2;
                    cobject.opacity = 1;
                    cobject.data = '';
                }
                else {
                    cobject.strokeColor = 'red';
                    cobject.borderDashArray = '5,5';
                    cobject.fillColor = 'transparent';
                    cobject.thickness = 2;
                    cobject.opacity = 1;
                }
                if (cobject.enableShapeLabel === true) {
                    cobject.labelContent = '';
                }
                var shapeAnnotationType = cobject.shapeAnnotationType;
                if (!isStamp && shapeAnnotationType !== 'Image' && shapeAnnotationType !== 'SignatureImage') {
                    this.helper = cobject = this.commandHandler.add(cobject);
                }
                else {
                    cobject = this.helper = args.source;
                }
                if (this.commandHandler.selectedItems.annotations.length > 0) {
                    this.commandHandler.selectedItems.annotations = [cobject];
                }
                else {
                    this.commandHandler.selectedItems.formFields = [cobject];
                }
            }
            else {
                diffX = requiredX - this.helper.wrapper.offsetX;
                diffY = requiredY - this.helper.wrapper.offsetY;
            }
            if (this.helper && this.helper.shapeAnnotationType === 'Stamp') {
                isStamp = true;
            }
            if (this.commandHandler.checkBoundaryConstraints(diffX, diffY, this.pdfViewerBase.activeElements.activePageID, this.helper.wrapper.bounds, isStamp, isSkip)) {
                var shapeAnnotationType = this.helper.shapeAnnotationType;
                if (this.helper && (shapeAnnotationType === 'Image' || shapeAnnotationType === 'SignatureImage')) {
                    this.checkisAnnotationMove(args);
                    var currentSelctor_1 = args.source.annotationSelectorSettings;
                    this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
                    this.commandHandler.select([args.source.id], currentSelctor_1);
                    this.commandHandler.dragSelectedObjects(diffX, diffY, this.pdfViewerBase.activeElements.activePageID, currentSelctor_1, this.helper);
                    this.commandHandler.renderSelector(this.pdfViewerBase.activeElements.activePageID, currentSelctor_1);
                }
                else {
                    this.commandHandler.dragSelectedObjects(diffX, diffY, this.pdfViewerBase.activeElements.activePageID, currentSelctor, this.helper);
                }
                this.prevNode = this.helper;
                this.prevPosition = this.currentPosition;
            }
            else {
                // Cross-page drag: when checkBoundaryConstraints fails AND the mouse
                // is over a different page, discard the stale helper and create a
                // fresh one for the target page, positioned correctly under the cursor.
                // Annotations only — a form field drag stops at the page edge
                // (handled by the final else branch below) and never migrates pages.
                var mousePageIndex = this.pdfViewerBase.activeElements.activePageID;
                if (!this.isFormFieldDrag && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(mousePageIndex) && !isNaN(mousePageIndex) &&
                    this.helper && mousePageIndex !== this.helper.pageIndex) {
                    var prevHelperPage = this.helper.pageIndex;
                    var zoom = this.commandHandler.viewerBase.getZoomFactor();
                    // ── Step 1: Capture helper geometry before any cleanup ────────
                    // Read size and centre from the existing wrapper so the replacement
                    // helper can be positioned and sized identically on the target page.
                    var helperWidth = this.helper.wrapper
                        ? this.helper.wrapper.actualSize.width : 50;
                    var helperHeight = this.helper.wrapper
                        ? this.helper.wrapper.actualSize.height : 50;
                    // Centre is needed to translate vertexPoints for line annotations.
                    var helperCenterX = this.helper.wrapper
                        ? this.helper.wrapper.offsetX : 0;
                    var helperCenterY = this.helper.wrapper
                        ? this.helper.wrapper.offsetY : 0;
                    // ── Step 2: Clone helper to preserve annotation type / styling ─
                    // Do this BEFORE remove() so the wrapper is still intact.
                    var newCobject = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.helper);
                    // ── Step 3: Remove old helper from the source page ────────────
                    // 3a. Clear selection handles on the source page canvas layer.
                    this.commandHandler.drawing.clearSelectorLayer(prevHelperPage);
                    // 3b. Remove from the drawing (annotations array + page z-order
                    //     table) and trigger a redraw of the source page canvas so
                    //     the ghost outline disappears immediately.
                    this.commandHandler.remove(this.helper);
                    // 3c. Remove the stale nameTable entry so add() can re-register
                    //     the new helper without ID collisions.
                    if (this.commandHandler.nameTable['diagram_helper']) {
                        delete this.commandHandler.nameTable['diagram_helper'];
                    }
                    // 3d. Null the reference to prevent any accidental reuse of the
                    //     removed helper and its source-page position data.
                    this.helper = null;
                    // ── Step 4: Configure the new helper for the target page ───────
                    newCobject.wrapper = undefined;
                    newCobject.id = 'diagram_helper';
                    newCobject.pageIndex = mousePageIndex;
                    // Reset zIndex so setZIndex() assigns a fresh slot in the target
                    // page's z-order table instead of reusing the source page value.
                    newCobject.zIndex = -1;
                    // ── Step 5: Position helper at the correct location on the new page
                    // requiredX/Y is the geometrically correct annotation-centre derived
                    // from the pickup-offset formula.  It may be slightly out of bounds
                    // when the cursor first crosses the page boundary, so clamp it to
                    // keep the helper fully within the target page.
                    var targetCanvas = this.commandHandler.viewerBase
                        .getAnnotationCanvas('_annotationCanvas_', mousePageIndex);
                    var targetPageW = targetCanvas
                        ? targetCanvas.clientWidth / zoom : Number.MAX_VALUE;
                    var targetPageH = targetCanvas
                        ? targetCanvas.clientHeight / zoom : Number.MAX_VALUE;
                    var halfW = helperWidth / 2;
                    var halfH = helperHeight / 2;
                    // Clamp centre co-ordinates so the annotation stays within [1, page-3].
                    var clampedX = Math.max(1 + halfW, Math.min(targetPageW - 3 - halfW, requiredX));
                    var clampedY = Math.max(1 + halfH, Math.min(targetPageH - 3 - halfH, requiredY));
                    if ((0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(newCobject)) {
                        // For line/distance/arrow/polygon annotations, the rendered shape
                        // is driven by vertexPoints (not bounds).  Drawing.initLine() uses
                        // vertexPoints to compute sourcePoint, targetPoint and the path,
                        // so we must translate every vertex by the delta between the old
                        // helper centre and the clamped target centre.
                        var vtxDeltaX = clampedX - helperCenterX;
                        var vtxDeltaY = clampedY - helperCenterY;
                        var vpts = newCobject.vertexPoints;
                        if (vpts && vpts.length) {
                            for (var _i = 0, vpts_1 = vpts; _i < vpts_1.length; _i++) {
                                var pt = vpts_1[_i];
                                pt.x += vtxDeltaX;
                                pt.y += vtxDeltaY;
                            }
                            // Keep sourcePoint / targetPoint in sync so initLine()
                            // does not pick up stale endpoint references.
                            newCobject.sourcePoint = { x: vpts[0].x, y: vpts[0].y };
                            newCobject.targetPoint = {
                                x: vpts[vpts.length - 1].x,
                                y: vpts[vpts.length - 1].y
                            };
                        }
                        // Update bounds to match so the bounding-box queries stay correct.
                        newCobject.bounds = {
                            x: clampedX - halfW,
                            y: clampedY - halfH,
                            width: helperWidth,
                            height: helperHeight
                        };
                    }
                    else {
                        // For rectangular / stamp / free-text etc.: set bounds directly.
                        // initNode() reads bounds.x/y as the top-left corner and derives
                        // wrapper.offsetX/Y = bounds.x + width/2.
                        newCobject.bounds = {
                            x: clampedX - halfW,
                            y: clampedY - halfH,
                            width: helperWidth,
                            height: helperHeight
                        };
                    }
                    // ── Step 6: Register the new helper on the target page ─────────
                    // add() → initObject() → setZIndex() inserts it into the target
                    // page's z-order table; initNode() builds the wrapper at bounds.
                    this.helper = this.commandHandler.add(newCobject);
                    // Ensure the page association is correct on the returned instance.
                    this.helper.pageIndex = mousePageIndex;
                    // ── Step 7: Keep selectedItems in sync with the new helper ──────
                    if (this.commandHandler.selectedItems &&
                        this.commandHandler.selectedItems.annotations &&
                        this.commandHandler.selectedItems.annotations.length > 0) {
                        this.commandHandler.selectedItems.annotations = [this.helper];
                    }
                    else if (this.commandHandler.selectedItems &&
                        this.commandHandler.selectedItems.formFields &&
                        this.commandHandler.selectedItems.formFields.length > 0) {
                        this.commandHandler.selectedItems.formFields = [this.helper];
                    }
                    // ── Step 8: Propagate pageIndex to the real annotation ──────────
                    // args.source is the ORIGINAL annotation (persisted from mouseDown);
                    // it is never the helper ('diagram_helper'). Updating it now ensures
                    // that mouseUp's cross-page drop logic uses the correct destination.
                    if (args.source &&
                        args.source.id !== 'diagram_helper') {
                        args.source.pageIndex = mousePageIndex;
                        var nameTableObj = this.commandHandler.nameTable[args.source.id];
                        if (nameTableObj) {
                            nameTableObj.pageIndex = mousePageIndex;
                        }
                    }
                    // ── Step 9: Render helper and selector on target page ──────────
                    // Flush the annotation canvas so the helper outline appears
                    // immediately without waiting for the next dragSelectedObjects call.
                    var newPageCanvas = this.commandHandler.viewerBase
                        .getAnnotationCanvas('_annotationCanvas_', mousePageIndex);
                    if (newPageCanvas) {
                        this.commandHandler.renderDrawing(newPageCanvas, mousePageIndex);
                    }
                    //this.commandHandler.renderSelector(mousePageIndex, currentSelctor);
                    this.prevNode = this.helper;
                    this.prevPosition = this.currentPosition;
                }
                else if (this.helper && (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(this.helper)) {
                    if (!this.commandHandler.drawing.isLineInVerticalBounds && !this.commandHandler.drawing.isLineInHorizontalBounds) {
                        this.currentPosition = this.prevPosition;
                        this.startPosition = { x: this.startPosition.x + diffX, y: this.startPosition.y + diffY };
                    }
                    else if (!this.commandHandler.drawing.isLineInVerticalBounds) {
                        this.commandHandler.dragSelectedObjects(diffX, 0, this.pdfViewerBase.activeElements.activePageID, currentSelctor, this.helper);
                        this.currentPosition = { x: this.currentPosition.x, y: this.prevPosition.y };
                        this.startPosition = { x: this.startPosition.x, y: this.startPosition.y + diffY };
                    }
                    else if (!this.commandHandler.drawing.isLineInHorizontalBounds) {
                        this.commandHandler.dragSelectedObjects(0, diffY, this.pdfViewerBase.activeElements.activePageID, currentSelctor, this.helper);
                        this.currentPosition = { x: this.prevPosition.x, y: this.currentPosition.y };
                        this.startPosition = { x: this.startPosition.x + diffX, y: this.startPosition.y };
                    }
                    this.prevNode = this.helper;
                    this.prevPosition = this.currentPosition;
                }
                else {
                    this.currentPosition = this.prevPosition;
                }
            }
            if (selectedItem && selectedItem.annotName) {
                this.commandHandler.annotation.triggerAnnotationMove(selectedItem, true);
            }
        }
        return true;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    MoveTool.prototype.mouseLeave = function (args) {
        var currentSelctor = args.source.annotationSelectorSettings;
        var requiredX = this.offset.x + this.calculateMouseXDiff();
        var requiredY = this.offset.y + this.calculateMouseYDiff();
        var diffX = requiredX - args.source.wrapper.offsetX;
        var diffY = requiredY - args.source.wrapper.offsetY;
        this.commandHandler.dragSelectedObjects(diffX, diffY, this.prevPageId, currentSelctor, null);
        this.commandHandler.renderSelector(this.prevPageId, currentSelctor);
        _super.prototype.mouseLeave.call(this, args);
    };
    /**
     * @private
     * @returns {void}
     */
    MoveTool.prototype.endAction = function () {
        _super.prototype.endAction.call(this);
        this.currentTarget = null;
        this.prevPosition = null;
    };
    MoveTool.prototype.checkisAnnotationMove = function (args) {
        if (this.commandHandler.selectedItems && this.commandHandler.selectedItems.annotations &&
            this.commandHandler.selectedItems.annotations.length > 0) {
            if (this.commandHandler.selectedItems.annotations[0].annotName === args.source.annotName) {
                this.commandHandler.viewerBase.isAnnotationMouseMove = true;
            }
        }
        else {
            this.commandHandler.viewerBase.isAnnotationMouseMove = false;
        }
        if (this.commandHandler.selectedItems && this.commandHandler.selectedItems.formFields &&
            this.commandHandler.selectedItems.formFields.length > 0) {
            if (this.commandHandler.selectedItems.formFields[0].name === args.source.name) {
                this.commandHandler.viewerBase.isFormFieldMouseMove = true;
            }
        }
        else {
            this.commandHandler.viewerBase.isFormFieldMouseMove = false;
        }
    };
    return MoveTool;
}(ToolBase));

/** @hidden */
var StampTool = /** @class */ (function (_super) {
    __extends(StampTool, _super);
    function StampTool() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    StampTool.prototype.mouseDown = function (args) {
        _super.prototype.mouseUp.call(this, args);
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {boolean} - Returns the true or false.
     */
    StampTool.prototype.mouseMove = function (args) {
        var newObject;
        if (!this.inAction) {
            var pageIndex = this.pdfViewerBase.activeElements.activePageID;
            this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
            var nodeElement = this.commandHandler.annotation.stampAnnotationModule.moveStampElement(args.position.x, args.position.y, pageIndex);
            if (nodeElement.shapeAnnotationType === 'SignatureText') {
                var textWidth = this.getTextWidth(nodeElement.data, nodeElement.fontSize, nodeElement.fontFamily);
                var widthRatio = 1;
                if (textWidth > nodeElement.bounds.width) {
                    widthRatio = nodeElement.bounds.width / textWidth;
                }
                nodeElement.fontSize = this.getFontSize(Math.floor((nodeElement.fontSize * widthRatio)));
                var defaultFontSize = 32; // default font size.
                nodeElement.bounds.height = nodeElement.fontSize < defaultFontSize ? nodeElement.fontSize * 2 : nodeElement.bounds.height;
                nodeElement.thickness = 0;
                var newtextWidth = this.getTextWidth(nodeElement.data, nodeElement.fontSize, nodeElement.fontFamily);
                newtextWidth = this.pdfViewerBase.ConvertPointToPixel(newtextWidth);
                if (nodeElement.fontSize === 2) {
                    nodeElement.bounds.width = newtextWidth;
                }
            }
            if (nodeElement.shapeAnnotationType === 'Stamp') {
                // Enforce annotation min/max constraints for stamp size before creation
                var stampSettings = this.commandHandler.annotationModule ?
                    this.commandHandler.annotationModule.findAnnotationSettings(nodeElement) : {};
                if (stampSettings && nodeElement && nodeElement.bounds) {
                    var maxH = 0;
                    var maxW = 0;
                    var minH = 0;
                    var minW = 0;
                    if (stampSettings.minWidth || stampSettings.maxWidth || stampSettings.minHeight || stampSettings.maxHeight) {
                        maxH = stampSettings.maxHeight ? stampSettings.maxHeight : 2000;
                        maxW = stampSettings.maxWidth ? stampSettings.maxWidth : 2000;
                        minH = stampSettings.minHeight ? stampSettings.minHeight : 0;
                        minW = stampSettings.minWidth ? stampSettings.minWidth : 0;
                        // Clamp inner bounds
                        if (minW && nodeElement.bounds.width < minW) {
                            nodeElement.bounds.width = minW;
                        }
                        if (maxW && nodeElement.bounds.width > maxW) {
                            nodeElement.bounds.width = maxW;
                        }
                        if (minH && nodeElement.bounds.height < minH) {
                            nodeElement.bounds.height = minH;
                        }
                        if (maxH && nodeElement.bounds.height > maxH) {
                            nodeElement.bounds.height = maxH;
                        }
                    }
                }
            }
            newObject = this.commandHandler.add(nodeElement);
            args.source = this.commandHandler.annotations[this.commandHandler.annotations.length - 1];
            args.sourceWrapper = args.source.wrapper;
            this.inAction = true;
            var currentSource = args.source;
            if (currentSource && (currentSource.shapeAnnotationType === 'HandWrittenSignature' || currentSource.shapeAnnotationType === 'SignatureText' || currentSource.shapeAnnotationType === 'SignatureImage')) {
                this['offset'] = { x: args.source.wrapper.offsetX - (args.source.wrapper.bounds.width / 2), y: args.source.wrapper.offsetY - (args.source.wrapper.bounds.height / 2) };
            }
            else {
                this['offset'] = { x: args.source.wrapper.offsetX, y: args.source.wrapper.offsetY };
            }
            this.startPosition = args.position;
            this.commandHandler.select([newObject.id]);
        }
        var currentSelctor = args.source.annotationSelectorSettings;
        _super.prototype.mouseMove.call(this, args, true, true);
        this.commandHandler.renderSelector(args.source.pageIndex, currentSelctor);
        return this.inAction;
    };
    StampTool.prototype.getTextWidth = function (text, font, fontFamily) {
        var canvas = document.createElement('canvas');
        var context = canvas.getContext('2d');
        var fontName;
        if (font) {
            fontName = font + 'px' + ' ' + fontFamily;
        }
        context.font = fontName || getComputedStyle(document.body).font;
        var textWidth = context.measureText(text).width;
        this.pdfViewerBase.releaseCanvas(canvas);
        return textWidth;
    };
    /**
     * @param {number} fontSize - Font size.
     * @returns {number} - Returns the font size.
     */
    StampTool.prototype.getFontSize = function (fontSize) {
        var safeSize = Math.max(2, fontSize);
        return (safeSize % 2 === 0) ? safeSize : --safeSize;
    };
    return StampTool;
}(MoveTool));

/**
 * Draws a node that is defined by the user
 *
 * @hidden
 */
var InkDrawingTool = /** @class */ (function (_super) {
    __extends(InkDrawingTool, _super);
    function InkDrawingTool(commandHandler, base, sourceObject) {
        var _this = _super.call(this, commandHandler, base) || this;
        _this.sourceObject = sourceObject;
        return _this;
    }
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    InkDrawingTool.prototype.mouseDown = function (args) {
        this.pdfViewerBase.disableTextSelectionMode();
        _super.prototype.mouseDown.call(this, args);
        this.inAction = true;
        var node = { currentPosition: this.currentPosition, prevPosition: this.prevPosition };
        if (!this.commandHandler.enableInkEraser) {
            this.commandHandler.annotation.inkAnnotationModule.drawInkInCanvas(node, this.pdfViewerBase.activeElements.activePageID);
        }
        else {
            this.commandHandler.annotation.inkAnnotationModule.addEraserPath(node);
        }
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {boolean} - Returns true or false.
     */
    InkDrawingTool.prototype.mouseMove = function (args) {
        _super.prototype.mouseMove.call(this, args);
        if (this.inAction) {
            var node = { currentPosition: this.currentPosition, prevPosition: this.pdfViewerBase.prevPosition };
            if (this.commandHandler.enableInkEraser) {
                var inkModule = this.commandHandler.annotationModule.inkAnnotationModule;
                if (inkModule && inkModule.outputString && inkModule.outputString !== '') {
                    var currentPageNumber = inkModule.currentPageNumber;
                    if (currentPageNumber) {
                        inkModule.drawInkAnnotation(parseInt(currentPageNumber, 10));
                        this.pdfViewerBase.isToolbarInkClicked = true;
                        this.pdfViewerBase.pdfViewer.tool = 'Ink';
                        this.pdfViewerBase.pdfViewer.clearSelection(parseInt(currentPageNumber, 10));
                    }
                }
                this.commandHandler.annotation.inkAnnotationModule.addEraserPath(node);
                var eraserSize = this.commandHandler.inkEraserSize;
                var pageIndex = this.pdfViewerBase.activeElements.activePageID;
                this.commandHandler.annotation.renderAnnotations(pageIndex, null, null, null);
                inkModule.drawEraserPreview(pageIndex, eraserSize);
            }
            else {
                this.commandHandler.annotation.inkAnnotationModule.drawInkInCanvas(node, this.pdfViewerBase.activeElements.activePageID);
            }
        }
        return this.inAction;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {boolean} - Returns true.
     */
    InkDrawingTool.prototype.mouseUp = function (args) {
        if (this.commandHandler.enableInkEraser) {
            var eraserPath = this.commandHandler.annotation.inkAnnotationModule.eraserPath;
            var eraserSize = this.commandHandler.inkEraserSize;
            var pageIndex = this.pdfViewerBase.activeElements.activePageID;
            if (eraserPath.length > 0) {
                var storeObject = this.commandHandler.annotationsCollection.get(this.pdfViewerBase.documentId + '_annotations_ink');
                if (storeObject) {
                    var pageCollection = this.commandHandler.annotationModule.getPageCollection(storeObject, pageIndex);
                    if (pageCollection != null && storeObject[parseInt(pageCollection.toString(), 10)]) {
                        var pageAnnotations = storeObject[parseInt(pageCollection.toString(), 10)].annotations;
                        if (pageAnnotations && pageAnnotations.length > 0) {
                            var _loop_1 = function (annotation) {
                                if (this_1.eraserIntersectsBounds(eraserPath, annotation.bounds)) {
                                    var oldBounds = annotation.bounds;
                                    var inkModule = this_1.commandHandler.annotation.inkAnnotationModule;
                                    var oldPathData = annotation.data;
                                    var currentZoom_1 = this_1.commandHandler.viewerBase.getZoomFactor();
                                    if (this_1.commandHandler.annotation.inkAnnotationModule.isAddAnnotationProgramatically) {
                                        oldPathData = this_1.convertPathToBoundsRelative(oldPathData, annotation.bounds);
                                        annotation.data = oldPathData;
                                        annotation.initialZoom = 1;
                                    }
                                    var initialZoom = annotation.initialZoom || 0.75;
                                    if (currentZoom_1 !== initialZoom && oldPathData) {
                                        var zoomRatio = currentZoom_1 / initialZoom;
                                        oldPathData = this_1.transformPathDataByZoom(oldPathData, zoomRatio);
                                        annotation.data = oldPathData;
                                        annotation.initialZoom = currentZoom_1;
                                    }
                                    // Normalize eraser path coordinates
                                    // Convert eraser points from zoom (screen) space → PDF space
                                    var normalizedEraserPath = eraserPath.map(function (pt) { return ({ x: pt.x / currentZoom_1, y: pt.y / currentZoom_1 }); });
                                    // Convert old path to bounds-relative space (for proper undo/redo alignment)
                                    var normalizedOldPathData = this_1.convertPathToBoundsRelative(oldPathData, annotation.bounds);
                                    annotation.data = this_1.convertPathToBoundsRelative(oldPathData, annotation.bounds);
                                    var adjustEraserSize = eraserSize / currentZoom_1;
                                    var pathData = inkModule.processInkErase(annotation, normalizedEraserPath, adjustEraserSize);
                                    if (pathData === '') {
                                        this_1.commandHandler.select([annotation.id]);
                                        this_1.commandHandler.annotationModule.deleteAnnotation();
                                        this_1.commandHandler.toolbar.annotationToolbarModule.resetFreeTextAnnot();
                                    }
                                    else {
                                        var newBounds = this_1.calculateBoundsFromPath(pathData);
                                        annotation.bounds = newBounds;
                                        annotation.data = pathData;
                                        this_1.commandHandler.add(annotation);
                                        annotation.modifiedDate = this_1.commandHandler.annotation.stickyNotesAnnotationModule.
                                            getDateAndTime();
                                        if (annotation.status !== 'NewlyAdded') {
                                            annotation.status = _base_pdfviewer_utlis__WEBPACK_IMPORTED_MODULE_7__/* .AnnotationStatus */ .e$.ExistingModified;
                                        }
                                        this_1.commandHandler.annotationModule.storeAnnotationCollections(annotation, pageIndex);
                                        var newPathData = annotation.data;
                                        this_1.commandHandler.annotation.addAction(pageIndex, null, annotation, 'InkPathModified', 'data', {
                                            id: annotation.id,
                                            data: normalizedOldPathData,
                                            bounds: oldBounds
                                        }, {
                                            id: annotation.id,
                                            data: newPathData,
                                            bounds: annotation.bounds
                                        });
                                    }
                                }
                            };
                            var this_1 = this;
                            for (var _i = 0, pageAnnotations_1 = pageAnnotations; _i < pageAnnotations_1.length; _i++) {
                                var annotation = pageAnnotations_1[_i];
                                _loop_1(annotation);
                            }
                        }
                    }
                }
                this.commandHandler.annotation.inkAnnotationModule.eraserPath = [];
                this.commandHandler.annotation.renderAnnotations(pageIndex, null, null, null);
            }
            return true;
        }
        this.commandHandler.annotation.inkAnnotationModule.storePathData();
        return true;
    };
    /**
     * Calculate bounding box from an SVG path string.
     * @param {string} pathStr - The SVG path data string.
     * @returns {{x: number, y: number, width: number, height: number}} - The bounding box.
     * @private
     */
    InkDrawingTool.prototype.calculateBoundsFromPath = function (pathStr) {
        if (!pathStr || typeof pathStr !== 'string') {
            return { x: 0, y: 0, width: 1, height: 1 };
        }
        var tokens = pathStr.match(/[ML]|-?\d*\.?\d+/g) || [];
        var minX = Infinity;
        var minY = Infinity;
        var maxX = -Infinity;
        var maxY = -Infinity;
        for (var i = 0; i < tokens.length;) {
            var cmd = tokens[i++];
            var x = parseFloat(tokens[i++]);
            var y = parseFloat(tokens[i++]);
            if (!isNaN(x) && !isNaN(y)) {
                if (x < minX) {
                    minX = x;
                }
                if (y < minY) {
                    minY = y;
                }
                if (x > maxX) {
                    maxX = x;
                }
                if (y > maxY) {
                    maxY = y;
                }
            }
        }
        if (!isFinite(minX) || !isFinite(minY) || !isFinite(maxX) || !isFinite(maxY)) {
            return { x: 0, y: 0, width: 1, height: 1 };
        }
        return {
            x: minX,
            y: minY,
            width: Math.max(maxX - minX, 1),
            height: Math.max(maxY - minY, 1)
        };
    };
    /**
     * Convert SVG path coordinates to be relative to a bounding box.
     * Maps original path points to new coordinates within the specified bounds.
     * @param {string} pathStr - The SVG path data string.
     * @param {any} bounds - The bounding box containing x, y, width, and height.
     * @returns {string} - The converted path data string with coordinates relative to bounds.
     * @private
     */
    InkDrawingTool.prototype.convertPathToBoundsRelative = function (pathStr, bounds) {
        var tokens = pathStr.match(/[ML]|-?\d*\.?\d+/g) || [];
        var points = [];
        var commands = [];
        for (var i = 0; i < tokens.length;) {
            var cmd = tokens[i++];
            var x = parseFloat(tokens[i++]);
            var y = parseFloat(tokens[i++]);
            commands.push(cmd);
            points.push({ x: x, y: y });
        }
        var minX = Infinity;
        var minY = Infinity;
        var maxX = -Infinity;
        var maxY = -Infinity;
        points.forEach(function (p) {
            minX = Math.min(minX, p.x);
            minY = Math.min(minY, p.y);
            maxX = Math.max(maxX, p.x);
            maxY = Math.max(maxY, p.y);
        });
        var pathWidth = maxX - minX;
        var pathHeight = maxY - minY;
        if (pathWidth === 0) {
            pathWidth = 1;
        }
        if (pathHeight === 0) {
            pathHeight = 1;
        }
        var result = [];
        for (var i = 0; i < points.length; i++) {
            var p = points[i];
            var nx = bounds.x + ((p.x - minX) / pathWidth) * bounds.width;
            var ny = bounds.y + ((p.y - minY) / pathHeight) * bounds.height;
            nx = Number(nx.toFixed(7));
            ny = Number(ny.toFixed(7));
            result.push("" + commands[i] + nx + "," + ny);
        }
        return result.join(' ');
    };
    /**
     * Transform SVG path data by scaling all numeric coordinates by zoom ratio.
     * @param {string} pathData - The SVG path data string.
     * @param {number} zoomRatio - The zoom scaling ratio.
     * @returns {string} - The transformed path data string.
     * @private
     */
    InkDrawingTool.prototype.transformPathDataByZoom = function (pathData, zoomRatio) {
        if (!pathData) {
            return pathData;
        }
        return pathData.replace(/(\d+\.?\d*)/g, function (match) {
            return Math.round(parseFloat(match) * zoomRatio).toString();
        });
    };
    /**
     * Quick bounding box check for eraser-annotation intersection
     * Checks whether the eraser path intersects with the annotation bounds.
     * @param {PointModel[]} eraserPath - Array of eraser path points.
     * @param {any} bounds - The annotation bounds to check intersection against.
     * @returns {boolean} - Returns true if the eraser intersects the bounds, otherwise false.
     * @private
     */
    InkDrawingTool.prototype.eraserIntersectsBounds = function (eraserPath, bounds) {
        var zoom = this.commandHandler.viewerBase.getZoomFactor();
        var scaledBounds = {
            x: bounds.x * zoom,
            y: bounds.y * zoom,
            width: bounds.width * zoom,
            height: bounds.height * zoom
        };
        var distPointToSegment = function (p, a, b) {
            var dx = b.x - a.x;
            var dy = b.y - a.y;
            var lenSq = dx * dx + dy * dy;
            var t = lenSq ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq)) : 0;
            return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
        };
        var segmentsCross = function (a1, a2, b1, b2) {
            var cross2D = function (o, u, v) {
                return (u.x - o.x) * (v.y - o.y) - (u.y - o.y) * (v.x - o.x);
            };
            var d1 = cross2D(b1, b2, a1);
            var d2 = cross2D(b1, b2, a2);
            var d3 = cross2D(a1, a2, b1);
            var d4 = cross2D(a1, a2, b2);
            return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) &&
                ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
        };
        var boundsCorners = [
            { x: scaledBounds.x, y: scaledBounds.y },
            { x: scaledBounds.x + scaledBounds.width, y: scaledBounds.y },
            { x: scaledBounds.x + scaledBounds.width, y: scaledBounds.y + scaledBounds.height },
            { x: scaledBounds.x, y: scaledBounds.y + scaledBounds.height }
        ];
        for (var i = 0; i < eraserPath.length - 1; i++) {
            var eraserSegStart = eraserPath[i];
            var eraserSegEnd = eraserPath[i + 1];
            for (var j = 0; j < boundsCorners.length; j++) {
                var corner1 = boundsCorners[j];
                var corner2 = boundsCorners[(j + 1) % boundsCorners.length];
                if (segmentsCross(eraserSegStart, eraserSegEnd, corner1, corner2)) {
                    return true;
                }
            }
            if (eraserSegStart.x >= scaledBounds.x && eraserSegStart.x <= scaledBounds.x + scaledBounds.width &&
                eraserSegStart.y >= scaledBounds.y && eraserSegStart.y <= scaledBounds.y + scaledBounds.height) {
                return true;
            }
            for (var j = 0; j < boundsCorners.length; j++) {
                var corner = boundsCorners[j];
                if (distPointToSegment(corner, eraserSegStart, eraserSegEnd) <= 2) {
                    return true;
                }
            }
        }
        return false;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    InkDrawingTool.prototype.mouseLeave = function (args) {
        //this.mouseUp(args);
    };
    /**
     * @private
     * @returns {void}
     */
    InkDrawingTool.prototype.endAction = function () {
        _super.prototype.endAction.call(this);
    };
    return InkDrawingTool;
}(ToolBase));

/**
 * Helps to edit the selected connectors
 *
 * @hidden
 */
var ConnectTool = /** @class */ (function (_super) {
    __extends(ConnectTool, _super);
    function ConnectTool(commandHandler, base, endPoint) {
        var _this = _super.call(this, commandHandler, base, true) || this;
        _this.endPoint = endPoint;
        return _this;
    }
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    ConnectTool.prototype.mouseDown = function (args) {
        this.inAction = true;
        this.undoElement = undefined;
        _super.prototype.mouseDown.call(this, args);
        var oldValue;
        var connectors;
        if (args.source && args.source.annotations) {
            oldValue = { x: this.prevPosition.x, y: this.prevPosition.y };
            connectors = args.source.annotations[0];
        }
        this.initialPosition = args.position;
        this.prevSource = this.commandHandler.selectedItems.annotations[0];
        var nodeElement = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(args.source);
        this.redoElement = {
            bounds: {
                x: nodeElement.wrapper.offsetX, y: nodeElement.wrapper.offsetY,
                width: nodeElement.wrapper.actualSize.width, height: nodeElement.wrapper.actualSize.height
            }
        };
        if ((0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(nodeElement)) {
            this.redoElement.vertexPoints = nodeElement.vertexPoints;
            this.redoElement.leaderHeight = nodeElement.leaderHeight;
            if (nodeElement.measureType === 'Distance' || nodeElement.measureType === 'Perimeter' || nodeElement.measureType === 'Area' || nodeElement.measureType === 'Volume') {
                this.redoElement.notes = nodeElement.notes;
            }
        }
        else if (nodeElement.shapeAnnotationType === 'FreeText'
            && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(nodeElement.calloutLinesWrapper)) {
            this.redoElement.vertexPoints = nodeElement.vertexPoints;
        }
        this.currentPosition = args.position;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    ConnectTool.prototype.mouseUp = function (args) {
        if (this.commandHandler) {
            var node = this.commandHandler.selectedItems.annotations[0];
            var isResized = false;
            if (node) {
                var annotationSettings = this.commandHandler.annotationModule.findAnnotationSettings(node);
                var annotationMaxHeight = 0;
                var annotationMaxWidth = 0;
                var annotationMinHeight = 0;
                var annotationMinWidth = 0;
                if (annotationSettings.minWidth || annotationSettings.maxWidth || annotationSettings.minHeight ||
                    annotationSettings.maxHeight) {
                    annotationMaxHeight = annotationSettings.maxHeight ? annotationSettings.maxHeight : 2000;
                    annotationMaxWidth = annotationSettings.maxWidth ? annotationSettings.maxWidth : 2000;
                    annotationMinHeight = annotationSettings.minHeight ? annotationSettings.minHeight : 0;
                    annotationMinWidth = annotationSettings.minWidth ? annotationSettings.minWidth : 0;
                }
                if (node.vertexPoints.length > 3) {
                    var sizeObject = this.commandHandler.viewerBase.checkAnnotationWidth(node.vertexPoints);
                    var width = sizeObject.width;
                    var height = sizeObject.height;
                    if (annotationMinHeight || annotationMinWidth || annotationMaxHeight || annotationMaxWidth) {
                        if ((height > annotationMinHeight && height < annotationMaxHeight) ||
                            (width > annotationMinWidth && width < annotationMaxWidth)) {
                            this.commandHandler.nodePropertyChange(this.prevSource, { vertexPoints: node.vertexPoints, leaderHeight: node.leaderHeight });
                        }
                    }
                    else {
                        this.commandHandler.nodePropertyChange(this.prevSource, { vertexPoints: node.vertexPoints, leaderHeight: node.leaderHeight });
                    }
                }
                else {
                    if (annotationMinHeight || annotationMinWidth || annotationMaxHeight || annotationMaxWidth) {
                        if (node.shapeAnnotationType === 'Line' || node.shapeAnnotationType === 'Distance' || node.shapeAnnotationType === 'LineWidthArrowHead' || (node.shapeAnnotationType === 'FreeText' && node.calloutLinesWrapper)) {
                            var x = 0;
                            var y = 0;
                            if (node.vertexPoints[0].x > node.vertexPoints[1].x) {
                                x = node.vertexPoints[0].x - node.vertexPoints[1].x;
                            }
                            else {
                                x = node.vertexPoints[1].x - node.vertexPoints[0].x;
                            }
                            if (node.vertexPoints[0].y > node.vertexPoints[1].y) {
                                y = node.vertexPoints[0].y - node.vertexPoints[1].y;
                            }
                            else {
                                y = node.vertexPoints[1].y - node.vertexPoints[0].y;
                            }
                            var diff = (x > y) ? x : y;
                            if (diff < (annotationMaxHeight || annotationMaxWidth) && diff > (annotationMinHeight || annotationMinWidth)) {
                                this.commandHandler.nodePropertyChange(this.prevSource, { vertexPoints: node.vertexPoints,
                                    leaderHeight: node.leaderHeight });
                            }
                        }
                        else {
                            this.commandHandler.nodePropertyChange(this.prevSource, { vertexPoints: node.vertexPoints, leaderHeight: node.leaderHeight });
                        }
                    }
                    else {
                        this.commandHandler.nodePropertyChange(this.prevSource, { vertexPoints: node.vertexPoints, leaderHeight: node.leaderHeight });
                    }
                }
                var currentSelctor = args.source.annotationSelectorSettings;
                this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
                this.commandHandler.select([this.prevSource.id], currentSelctor);
                this.commandHandler.renderSelector(this.pdfViewerBase.activeElements.activePageID, currentSelctor);
                var newShapeElementObject = {
                    bounds: {
                        x: args.source.wrapper.offsetX, y: args.source.wrapper.offsetY,
                        width: args.source.wrapper.actualSize.width, height: args.source.wrapper.actualSize.height
                    }
                };
                if (node.measureType === 'Distance' || node.measureType === 'Perimeter' || node.measureType === 'Area' || node.measureType === 'Volume') {
                    this.commandHandler.annotation.isSkipLastAction = true;
                    this.commandHandler.annotation.updateCalibrateValues(this.commandHandler.selectedItems.annotations[0]);
                    newShapeElementObject.notes = args.source.notes;
                }
                if ((0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(args.source)) {
                    newShapeElementObject.vertexPoints = args.source.vertexPoints;
                    newShapeElementObject.leaderHeight = args.source.leaderHeight;
                }
                else if (args.source.shapeAnnotationType === 'FreeText'
                    && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(args.source.calloutLinesWrapper)) {
                    newShapeElementObject.vertexPoints = args.source.vertexPoints;
                }
                if (this.redoElement.bounds.height !== newShapeElementObject.bounds.height ||
                    this.redoElement.bounds.width !== newShapeElementObject.bounds.width ||
                    this.redoElement.bounds.x !== newShapeElementObject.bounds.x || this.redoElement.bounds.y !==
                    newShapeElementObject.bounds.y) {
                    isResized = true;
                }
                if (!isResized && args.source.shapeAnnotationType === 'FreeText'
                    && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(args.source.calloutLinesWrapper)
                    && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(newShapeElementObject.vertexPoints)
                    && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(this.redoElement.vertexPoints)) {
                    var beforePts = this.redoElement.vertexPoints;
                    var afterPts = newShapeElementObject.vertexPoints;
                    var calloutMoved = beforePts.length !== afterPts.length;
                    if (!calloutMoved) {
                        for (var vi = 0; vi < beforePts.length; vi++) {
                            if (beforePts[parseInt(vi.toString(), 10)].x !== afterPts[parseInt(vi.toString(), 10)].x
                                || beforePts[parseInt(vi.toString(), 10)].y !== afterPts[parseInt(vi.toString(), 10)].y) {
                                calloutMoved = true;
                                break;
                            }
                        }
                    }
                    if (calloutMoved) {
                        isResized = true;
                    }
                }
                if (isResized) {
                    this.commandHandler.annotationModule.invalidateAppearanceImage(this.prevSource);
                    this.commandHandler.annotation.addAction(this.pageIndex, null, this.prevSource, 'Resize', '', this.redoElement, newShapeElementObject);
                }
            }
        }
        _super.prototype.mouseUp.call(this, args);
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {boolean} - Returns true or false.
     */
    ConnectTool.prototype.mouseMove = function (args) {
        _super.prototype.mouseMove.call(this, args);
        var connector;
        this.currentPosition = args.position;
        if (this.currentPosition && this.prevPosition) {
            var diffX = this.currentPosition.x - this.prevPosition.x;
            var diffY = this.currentPosition.y - this.prevPosition.y;
            var drawingOptions = this.pdfViewerBase.pdfViewer.annotationDrawingOptions;
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(drawingOptions) && (drawingOptions.enableLineAngleConstraints || args.info.shiftKey) &&
                Number.isInteger(drawingOptions.restrictLineAngleTo) &&
                drawingOptions.restrictLineAngleTo > 0 && drawingOptions.restrictLineAngleTo <= 360 &&
                (args.source.properties.shapeAnnotationType === 'Line' ||
                    args.source.properties.shapeAnnotationType === 'LineWidthArrowHead')) {
                var startingPoint = void 0;
                if (this.endPoint === 'ConnectorSegmentPoint_0') {
                    startingPoint = args.source.vertexPoints[1];
                }
                else if (this.endPoint === 'ConnectorSegmentPoint_1') {
                    startingPoint = args.source.vertexPoints[0];
                }
                var restrictAngle = drawingOptions.restrictLineAngleTo;
                var deltaX = this.currentPosition.x - startingPoint.x;
                var deltaY = this.currentPosition.y - startingPoint.y;
                var previousPoint = (startingPoint.x === this.prevPosition.x &&
                    startingPoint.y === this.prevPosition.y)
                    ? this.currentPosition
                    : this.prevPosition;
                var result = this.getSnappedPosition(deltaX, deltaY, startingPoint, previousPoint, restrictAngle);
                this.currentPosition = {
                    x: result.x,
                    y: result.y
                };
            }
            var newValue = void 0;
            var oldValue = void 0;
            if (args.source && args.source.annotations) {
                newValue = {
                    x: this.currentPosition.x,
                    y: this.currentPosition.y
                };
                oldValue = {
                    x: this.prevPosition.x,
                    y: this.prevPosition.y
                };
                connector = args.source.annotations[0];
            }
            if (this.inAction && this.endPoint !== undefined && diffX !== 0 || diffY !== 0) {
                if (!this.helper) {
                    var cloneShapebject = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.selectedItems.annotations[0]);
                    if (cloneShapebject.shapeAnnotationType === 'FreeText' && cloneShapebject.calloutLinesWrapper) {
                        cloneShapebject.id = 'diagram_helper';
                        cloneShapebject.strokeColor = 'blue';
                        cloneShapebject.fillColor = 'transparent';
                        cloneShapebject.thickness = 1;
                        cloneShapebject.opacity = 1;
                        cloneShapebject.dynamicText = '';
                    }
                    else {
                        cloneShapebject.id = 'diagram_helper';
                        cloneShapebject.strokeColor = 'red';
                        cloneShapebject.borderDashArray = '5,5';
                        cloneShapebject.fillColor = 'transparent';
                        cloneShapebject.thickness = 2;
                        cloneShapebject.opacity = 1;
                    }
                    if (cloneShapebject.enableShapeLabel === true) {
                        cloneShapebject.labelContent = '';
                    }
                    this.helper = cloneShapebject = this.commandHandler.add(cloneShapebject);
                    this.commandHandler.selectedItems.annotations = [cloneShapebject];
                }
                var currentSelctor = args.source.annotationSelectorSettings;
                this.blocked = !this.commandHandler.dragConnectorEnds(this.endPoint, this.helper, this.currentPosition, this.selectedSegment, args.target, null, currentSelctor);
                this.commandHandler.renderSelector(this.pdfViewerBase.activeElements.activePageID, currentSelctor);
            }
        }
        this.prevPosition = this.currentPosition;
        return !this.blocked;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    ConnectTool.prototype.mouseLeave = function (args) {
        this.mouseUp(args);
    };
    /**
     * @private
     * @returns {void}
     */
    ConnectTool.prototype.endAction = function () {
        _super.prototype.endAction.call(this);
        this.prevPosition = null;
        this.endPoint = null;
    };
    return ConnectTool;
}(ToolBase));

/**
 * Scales the selected objects
 *
 * @hidden
 */
var ResizeTool = /** @class */ (function (_super) {
    __extends(ResizeTool, _super);
    function ResizeTool(commandHandler, base, corner) {
        var _this = _super.call(this, commandHandler, base, true) || this;
        /**   @private  */
        _this.initialBounds = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .Rect */ .rw();
        _this.corner = corner;
        return _this;
    }
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void} - Returns true or false.
     */
    ResizeTool.prototype.mouseDown = function (args) {
        _super.prototype.mouseDown.call(this, args);
        this.initialBounds.x = args.source.wrapper.offsetX;
        this.initialBounds.y = args.source.wrapper.offsetY;
        this.initialBounds.height = args.source.wrapper.actualSize.height;
        this.initialBounds.width = args.source.wrapper.actualSize.width;
        this.initialPosition = args.position;
        var node = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(args.source);
        this.redoElement = {
            bounds: {
                x: node.wrapper.offsetX, y: node.wrapper.offsetY,
                width: node.wrapper.actualSize.width, height: node.wrapper.actualSize.height
            },
            isAppearanceStale: node.isAppearanceStale
        };
        if ((0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(node)) {
            this.redoElement.vertexPoints = node.vertexPoints;
            this.redoElement.leaderHeight = node.leaderHeight;
        }
        else if (node.shapeAnnotationType === 'FreeText'
            && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(node.calloutLinesWrapper)) {
            this.redoElement.vertexPoints = node.vertexPoints;
        }
        if (node.measureType === 'Radius') {
            this.redoElement.notes = node.notes;
        }
        this.prevSource = this.commandHandler.selectedItems.annotations.length > 0 ?
            this.commandHandler.selectedItems.annotations[0] : this.commandHandler.selectedItems.formFields[0];
        if (this.prevSource && this.prevSource.formFieldAnnotationType === 'BarcodeField'
            && this.commandHandler && this.commandHandler.formDesignerModule) {
            this.commandHandler.formDesignerModule.beginBarcodeResizeTracking(this.prevSource);
        }
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @param {boolean} isPreventHistory - Specified the prevent history value.
     * @returns {boolean} - Returns true or false.
     */
    ResizeTool.prototype.mouseUp = function (args, isPreventHistory) {
        var object = args.source;
        var oldObject = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(args.source);
        var isResized = false;
        if (this.commandHandler && this.prevSource) {
            this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
            this.commandHandler.viewerBase.isAnnotationSelect = true;
            this.commandHandler.viewerBase.isFormFieldSelect = true;
            this.commandHandler.select([this.prevSource.id], this.prevSource.annotationSelectorSettings);
            var deltaValues = this.updateSize(this.prevSource, this.currentPosition, this.initialPosition, this.corner, this.initialBounds, null, true);
            this.blocked = this.scaleObjects(deltaValues.width, deltaValues.height, this.corner, this.currentPosition, this.initialPosition, this.prevSource, args.info.ctrlKey);
            if (this.commandHandler.selectedItems && this.commandHandler.selectedItems.annotations &&
                this.commandHandler.selectedItems.annotations[0] && this.commandHandler.selectedItems.annotations[0].shapeAnnotationType === 'Stamp') {
                if (this.commandHandler.stampSettings.minHeight || this.commandHandler.stampSettings.minWidth) {
                    this.commandHandler.select([this.prevSource.id], this.prevSource.annotationSelectorSettings);
                }
            }
            if (this.commandHandler.selectedItems.formFields.length > 0 && (this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'Textbox' || this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'Checkbox'
                || this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'RadioButton' || this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'InitialField' || this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'SignatureField'
                || this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'DropdownList' || this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'ListBox' || this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'PasswordField'
                || this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'Button' || this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'BarcodeField')) {
                if (this.commandHandler.selectedItems.formFields[0].formFieldAnnotationType === 'SignatureField') {
                    this.commandHandler.selectedItems.formFields[0].signatureIndicatorSettings = this.commandHandler.selectedItems.formFields[0].signatureIndicatorSettings ? this.commandHandler.selectedItems.formFields[0].signatureIndicatorSettings : { opacity: 1, backgroundColor: 'rgba(255, 228, 133, 0.35)', width: 19, height: 10, fontSize: 10, text: null, color: 'black' };
                }
                var resizedFormField = this.commandHandler.selectedItems.formFields[0];
                if (resizedFormField && this.commandHandler && this.commandHandler.formDesignerModule) {
                    this.commandHandler.formDesignerModule.revertBarcodeResizeIfReduced(resizedFormField);
                }
                this.commandHandler.formDesignerModule.updateHTMLElement(resizedFormField);
                // R2-FIX-09: re-assert composite chrome so the picker button stays anchored after resize.
                // DateTime only. updateTextboxProperties still uses model bounds, so the icon is
                // scaled again from the live resized height, same as zoom.
                if (resizedFormField.formFieldAnnotationType === 'Textbox' && resizedFormField.isDateField) {
                    var wrapper = document.getElementById(resizedFormField.id + '_content_html_element');
                    if (wrapper) {
                        this.commandHandler.formDesignerModule.updateTextboxProperties(resizedFormField, wrapper, false);
                        var dateTimeComposite = wrapper.querySelector('.e-pv-datetime-composite');
                        var contentNode = resizedFormField.wrapper && resizedFormField.wrapper.children ?
                            resizedFormField.wrapper.children[0] : null;
                        var zoomValue = this.commandHandler.viewerBase.getZoomFactor();
                        var fieldHeightPx = contentNode && contentNode.actualSize ?
                            contentNode.actualSize.height * zoomValue : 0;
                        if (dateTimeComposite && fieldHeightPx > 0) {
                            this.commandHandler.viewerBase.scaleDateTimePickerIcon(dateTimeComposite, fieldHeightPx);
                        }
                    }
                }
            }
            this.commandHandler.renderSelector(this.prevPageId, this.prevSource.annotationSelectorSettings);
            if (this.commandHandler.annotation && args.source.wrapper) {
                var newObject = {
                    bounds: {
                        x: args.source.wrapper.offsetX, y: args.source.wrapper.offsetY,
                        width: args.source.wrapper.actualSize.width, height: args.source.wrapper.actualSize.height
                    }
                };
                if ((0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .isLineShapes */ .nf)(args.source)) {
                    newObject.vertexPoints = args.source.vertexPoints;
                    newObject.leaderHeight = args.source.leaderHeight;
                }
                else if (args.source.shapeAnnotationType === 'FreeText'
                    && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(args.source.calloutLinesWrapper)) {
                    newObject.vertexPoints = args.source.vertexPoints;
                }
                if (this.redoElement.bounds.height !== newObject.bounds.height ||
                    this.redoElement.bounds.width !== newObject.bounds.width || this.redoElement.bounds.x !==
                    newObject.bounds.x || this.redoElement.bounds.y !== newObject.bounds.y) {
                    isResized = true;
                }
                if (this.prevSource.measureType === 'Radius' && isResized) {
                    newObject.notes = args.source.notes;
                    this.commandHandler.annotation.isSkipLastAction = true;
                    this.commandHandler.annotation.updateCalibrateValues(this.prevSource);
                }
                if (this.prevSource.shapeAnnotationType === 'SignatureText') {
                    var oldObjectWidth = (oldObject.bounds && oldObject.bounds.width) ? oldObject.bounds.width : oldObject.width;
                    var boundsRatio = newObject.bounds.width / oldObjectWidth;
                    newObject.fontSize = this.prevSource.wrapper.children[1].style.fontSize * boundsRatio;
                    if (args.target != null) {
                        args.target.fontSize = newObject.fontSize;
                        args.target.wrapper.children[1].style.fontSize = newObject.fontSize;
                        args.target.wrapper.children[1].horizontalAlignment = 'Center';
                        args.target.wrapper.children[1].verticalAlignment = 'Center';
                        args.target.wrapper.children[1].setOffsetWithRespectToBounds(0, 0, 'Absolute');
                        this.commandHandler.selectedItems.annotations[0].wrapper.children[1].style.fontSize = newObject.fontSize;
                        this.commandHandler.selectedItems.annotations[0].wrapper.children[1].horizontalAlignment = 'Center';
                        this.commandHandler.selectedItems.annotations[0].wrapper.children[1].verticalAlignment = 'Center';
                        this.commandHandler.selectedItems.annotations[0].wrapper.children[1].setOffsetWithRespectToBounds(0, 0, 'Absolute');
                        this.commandHandler.selectedItems.annotations[0].fontSize = newObject.fontSize;
                    }
                }
                if ((this.prevSource.shapeAnnotationType === 'SignatureText') && this.commandHandler.selectedItems.annotations &&
                    this.commandHandler.selectedItems.annotations.length > 0) {
                    this.commandHandler.nodePropertyChange(this.commandHandler.selectedItems.annotations[0], { fontSize: newObject.fontSize });
                }
                if (isResized) {
                    this.commandHandler.annotationModule.invalidateAppearanceImage(this.prevSource);
                    this.commandHandler.annotation.addAction(this.pageIndex, null, this.prevSource, 'Resize', '', this.redoElement, newObject);
                }
            }
            var formField = this.commandHandler.selectedItems.annotations.length > 0 ?
                this.commandHandler.selectedItems.annotations[0] : this.commandHandler.selectedItems.formFields[0];
            if (formField && formField.formFieldAnnotationType) {
                var node = formField;
                var field = { id: args.source.id,
                    value: node.value, fontFamily: node.fontFamily,
                    fontSize: node.fontSize, fontStyle: node.fontStyle,
                    color: node.color,
                    backgroundColor: node.backgroundColor,
                    alignment: node.alignment, isReadonly: node.isReadonly,
                    visibility: node.visibility,
                    maxLength: node.maxLength,
                    isRequired: node.isRequired, isPrint: node.isPrint,
                    rotation: node.rotateAngle,
                    tooltip: node.tooltip,
                    options: node.options,
                    isChecked: node.isChecked,
                    isSelected: node.isSelected,
                    name: node.name,
                    customData: node.customData,
                    lineBound: node.bounds,
                    pageNumber: node.pageIndex,
                    insertSpaces: node.insertSpaces,
                    isTransparent: node.isTransparent,
                    formFieldAnnotationType: node.formFieldAnnotationType,
                    borderColor: node.borderColor,
                    thickness: node.thickness
                };
                var actualWidth = args.source.wrapper.actualSize.width;
                var actualHeight = args.source.wrapper.actualSize.height;
                var currentPosition = { X: args.source.wrapper.offsetX - actualWidth / 2,
                    Y: args.source.wrapper.offsetY - actualHeight / 2,
                    Width: actualWidth, Height: actualHeight };
                var previousPosition = { X: this.initialBounds.x - this.initialBounds.width / 2,
                    Y: this.initialBounds.y - this.initialBounds.height / 2,
                    Width: this.initialBounds.width, Height: this.initialBounds.height };
                this.commandHandler.fireFormFieldResizeEvent('formFieldResize', field, node.pageIndex, previousPosition, currentPosition);
                if (!this.commandHandler.formFieldsModule.isCollaborativeImport) {
                    var fields = field;
                    fields.pageNumber = node.pageIndex + 1;
                    fields.bounds = node.bounds;
                    fields.selectedIndex = node.selectedIndex;
                    this.commandHandler.fireFormFieldChangedEvent(_index__WEBPACK_IMPORTED_MODULE_3__/* .EditAction */ .ZH2.Modify, fields);
                }
            }
            if (this.commandHandler.annotation && this.commandHandler.annotation.stampAnnotationModule) {
                this.commandHandler.annotation.stampAnnotationModule.updateSessionStorage(args.source, this.prevSource.id, 'Resize');
            }
        }
        _super.prototype.mouseUp.call(this, args);
        return !this.blocked;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {boolean} - Returns true or false.
     */
    ResizeTool.prototype.mouseMove = function (args) {
        _super.prototype.mouseMove.call(this, args);
        var object = args.source;
        this.currentPosition = args.position;
        var x = this.currentPosition.x - this.startPosition.x;
        var y = this.currentPosition.y - this.startPosition.y;
        x = x / this.commandHandler.viewerBase.getZoomFactor();
        y = y / this.commandHandler.viewerBase.getZoomFactor();
        var annotationElement = args.source;
        var size = this.getPoints(x, y);
        var width = annotationElement.width + size.x;
        var height = annotationElement.height + size.y;
        var obj = object;
        if (object && object.annotations) {
            obj = object.annotations[0];
        }
        var annotationSettings = this.commandHandler.annotationModule ?
            this.commandHandler.annotationModule.findAnnotationSettings(obj) : {};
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
        if (annotationMinHeight || annotationMinWidth || annotationMaxHeight || annotationMaxWidth) {
            if (height < annotationMinHeight) {
                y = annotationMinHeight - annotationElement.height;
            }
            else if (height > annotationMaxHeight) {
                y = annotationMaxHeight - annotationElement.height;
            }
            if (width < annotationMinWidth) {
                x = annotationMinWidth - annotationElement.width;
            }
            else if (width > annotationMaxWidth) {
                x = annotationMaxWidth - annotationElement.width;
            }
        }
        var changes = { x: x, y: y };
        if (this.currentElement.wrapper) {
            changes = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .rotatePoint */ .sR)(-this.currentElement.wrapper.rotateAngle, undefined, undefined, changes);
        }
        changes = this.getChanges(changes);
        this.commandHandler.renderSelector(this.prevPageId, this.prevSource.annotationSelectorSettings);
        if (!this.helper) {
            var cobject = this.commandHandler.selectedItems.annotations.length > 0 ?
                (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.selectedItems.annotations[0]) :
                (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.selectedItems.formFields[0]);
            cobject.id = 'diagram_helper';
            if (cobject.shapeAnnotationType === 'Stamp') {
                cobject.strokeColor = '';
                cobject.borderDashArray = '';
                cobject.fillColor = 'transparent';
                cobject.stampFillColor = 'transparent';
                cobject.data = '';
            }
            else if (cobject.shapeAnnotationType === 'FreeText') {
                cobject.strokeColor = 'blue';
                cobject.fillColor = 'transparent';
                cobject.thickness = 1;
                cobject.opacity = 1;
                cobject.dynamicText = '';
            }
            else {
                cobject.bounds = this.commandHandler.selectedItems.annotations.length > 0 ?
                    this.commandHandler.selectedItems.annotations[0].wrapper.bounds :
                    this.commandHandler.selectedItems.formFields[0].wrapper.bounds;
                cobject.strokeColor = 'red';
                cobject.borderDashArray = '5,5';
                cobject.fillColor = 'transparent';
                cobject.thickness = 2;
                cobject.opacity = cobject.shapeAnnotationType !== 'Image' ? 1 : cobject.opacity;
            }
            if (cobject.enableShapeLabel === true) {
                cobject.labelContent = '';
            }
            if (cobject.shapeAnnotationType === 'SignatureText') {
                cobject.fillColor = 'transparent';
                cobject.thickness = 1;
                cobject.opacity = 1;
                cobject.data = '';
            }
            this.helper = cobject = this.commandHandler.add(cobject);
            if (this.commandHandler.selectedItems.annotations.length > 0) {
                this.commandHandler.selectedItems.annotations = [cobject];
            }
            else {
                this.commandHandler.selectedItems.formFields = [cobject];
            }
        }
        var deltaValues = this.updateSize(this.helper, this.startPosition, this.currentPosition, this.corner, this.initialBounds);
        this.blocked = !(this.scaleObjects(deltaValues.width, deltaValues.height, this.corner, this.startPosition, this.currentPosition, this.helper, args.info.ctrlKey));
        this.prevPosition = this.currentPosition;
        return !this.blocked;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    ResizeTool.prototype.mouseLeave = function (args) {
        this.mouseUp(args);
    };
    ResizeTool.prototype.getTooltipContent = function (pdfAnnotationBaseModel) {
        return 'W:' + Math.round(pdfAnnotationBaseModel.wrapper.bounds.width) + ' ' + 'H:' + Math.round(pdfAnnotationBaseModel.wrapper.bounds.height);
    };
    ResizeTool.prototype.getChanges = function (change) {
        switch (this.corner) {
            case 'ResizeEast':
                return { x: change.x, y: 0 };
            case 'ResizeSouthEast':
                return change;
            case 'ResizeSouth':
                return { x: 0, y: change.y };
            case 'ResizeNorth':
                return { x: 0, y: -change.y };
            case 'ResizeNorthEast':
                return { x: change.x, y: -change.y };
            case 'ResizeNorthWest':
                return { x: -change.x, y: -change.y };
            case 'ResizeWest':
                return { x: -change.x, y: 0 };
            case 'ResizeSouthWest':
                return { x: -change.x, y: change.y };
        }
        return change;
    };
    ResizeTool.prototype.getPoints = function (x, y) {
        switch (this.corner) {
            case 'ResizeEast':
                return { x: x, y: 0 };
            case 'ResizeSouthEast':
                return { x: x, y: y };
            case 'ResizeSouth':
                return { x: 0, y: y };
            case 'ResizeNorth':
                return { x: 0, y: -y };
            case 'ResizeNorthEast':
                return { x: x, y: -y };
            case 'ResizeNorthWest':
                return { x: -x, y: -y };
            case 'ResizeWest':
                return { x: -x, y: 0 };
            case 'ResizeSouthWest':
                return { x: -x, y: y };
        }
        return { x: x, y: y };
    };
    /**
     * Updates the size with delta width and delta height using scaling.
     * Aspect ratio used to resize the width or height based on resizing the height or width.
     *
     * @param {number} deltaWidth - Specified the delta width.
     * @param {number} deltaHeight - Specified the delta height.
     * @param {string} corner - Specified the corner value.
     * @param {PointModel} startPoint - Specified the start point of the annotation.
     * @param {PointModel} endPoint - Specified the end point of the annotation.
     * @param {SelectorModel | PdfAnnotationBaseModel} source - Specified the annotation object.
     * @param {boolean} isCtrlKeyPressed - becomes true when ctrl Key is pressed.
     * @returns {boolean} - Returns true or false.
     */
    ResizeTool.prototype.scaleObjects = function (deltaWidth, deltaHeight, corner, startPoint, endPoint, source, isCtrlKeyPressed) {
        var resizerLoc = this.commandHandler.viewerBase.getResizerLocationFrom.call(this, source);
        if (resizerLoc === 1 && this.commandHandler.viewerBase.isEdgeHandle(corner)) {
            this.blocked = true;
            return true;
        }
        if (resizerLoc === 2 && this.commandHandler.viewerBase.isCornerHandle(corner)) {
            this.blocked = true;
            return true;
        }
        var annotationSettings = this.commandHandler.annotationModule ?
            this.commandHandler.annotationModule.findAnnotationSettings(source) : {};
        var annotationMaxHeight = 0;
        var annotationMaxWidth = 0;
        var annotationMinHeight = 0;
        var annotationMinWidth = 0;
        var x = this.currentPosition.x - this.startPosition.x;
        var y = this.currentPosition.y - this.startPosition.y;
        x = x / this.commandHandler.viewerBase.getZoomFactor();
        y = y / this.commandHandler.viewerBase.getZoomFactor();
        var annotationElement = source;
        var size = this.getPoints(x, y);
        var width = annotationElement.bounds.width + size.x;
        var height = annotationElement.bounds.height + size.y;
        if (annotationSettings.minWidth || annotationSettings.maxWidth || annotationSettings.minHeight || annotationSettings.maxHeight) {
            annotationMaxHeight = annotationSettings.maxHeight ? annotationSettings.maxHeight : 2000;
            annotationMaxWidth = annotationSettings.maxWidth ? annotationSettings.maxWidth : 2000;
            annotationMinHeight = annotationSettings.minHeight ? annotationSettings.minHeight : 0;
            annotationMinWidth = annotationSettings.minWidth ? annotationSettings.minWidth : 0;
        }
        if (source instanceof _selector__WEBPACK_IMPORTED_MODULE_1__/* .Selector */ .M && source.annotations.length === 1 &&
            (source.annotations[0].shapeAnnotationType === 'Perimeter' || source.annotations[0].shapeAnnotationType === 'Radius')) {
            if (!(deltaHeight === 1 && deltaWidth === 1)) {
                deltaHeight = deltaWidth = Math.max(deltaHeight === 1 ? 0 : deltaHeight, deltaWidth === 1 ? 0 : deltaWidth);
            }
            else if (startPoint !== endPoint) {
                deltaHeight = deltaWidth = Math.max(deltaHeight, deltaWidth);
            }
            else {
                deltaHeight = deltaWidth = 0;
            }
        }
        else if (source.shapeAnnotationType === 'Image' || (source.shapeAnnotationType === 'HandWrittenSignature' || source.shapeAnnotationType === 'SignatureText' || source.shapeAnnotationType === 'SignatureImage') || source.shapeAnnotationType === 'Stamp') {
            if (!(deltaHeight === 1 && deltaWidth === 1)) {
                if (isCtrlKeyPressed) {
                    if (width >= annotationMaxWidth && height < annotationMaxHeight) {
                        deltaHeight = Math.max(deltaHeight, deltaWidth);
                    }
                    if (height >= annotationMaxHeight && width < annotationMaxWidth) {
                        deltaWidth = Math.max(deltaHeight, deltaWidth);
                    }
                    if (width < annotationMaxWidth && height < annotationMaxHeight) {
                        deltaHeight = deltaWidth = Math.max(deltaHeight, deltaWidth);
                    }
                }
            }
            if (!isCtrlKeyPressed) {
                deltaHeight = deltaWidth = Math.max(deltaHeight, deltaWidth);
                var maxReached = false;
                var minReached = false;
                if (annotationSettings.maxWidth || annotationSettings.maxHeight) {
                    if ((deltaWidth * annotationElement.bounds.width) > annotationMaxWidth) {
                        deltaWidth = annotationMaxWidth / annotationElement.bounds.width;
                        maxReached = true;
                    }
                    if ((deltaHeight * annotationElement.bounds.height) > annotationMaxHeight) {
                        deltaHeight = annotationMaxHeight / annotationElement.bounds.height;
                        maxReached = true;
                    }
                    if (maxReached) {
                        deltaHeight = deltaWidth = Math.min(deltaHeight, deltaWidth);
                    }
                }
                if (annotationSettings.minWidth || annotationSettings.minHeight) {
                    if ((deltaWidth * annotationElement.bounds.width) < annotationMinWidth) {
                        deltaWidth = annotationMinWidth / annotationElement.bounds.width;
                        minReached = true;
                    }
                    if ((deltaHeight * annotationElement.bounds.height) < annotationMinHeight) {
                        deltaHeight = annotationMinHeight / annotationElement.bounds.height;
                        minReached = true;
                    }
                    if (minReached) {
                        deltaHeight = deltaWidth = Math.max(deltaHeight, deltaWidth);
                    }
                }
            }
        }
        else {
            if (source.shapeAnnotationType === 'Perimeter' || source.shapeAnnotationType === 'Radius') {
                if (!annotationMaxHeight || !annotationMaxWidth) {
                    if (!(deltaHeight === 1 && deltaWidth === 1)) {
                        deltaHeight = deltaWidth = Math.max(deltaHeight === 1 ? 0 : deltaHeight, deltaWidth === 1 ? 0 : deltaWidth);
                    }
                }
            }
        }
        this.blocked = this.commandHandler.scaleSelectedItems(deltaWidth, deltaHeight, this.getPivot(this.corner));
        return this.blocked;
    };
    return ResizeTool;
}(ToolBase));

/**
 * Draws a node that is defined by the user
 *
 * @hidden
 */
var NodeDrawingTool = /** @class */ (function (_super) {
    __extends(NodeDrawingTool, _super);
    function NodeDrawingTool(commandHandler, base, sourceObject) {
        var _this = _super.call(this, commandHandler, base) || this;
        _this.sourceObject = sourceObject;
        return _this;
    }
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    NodeDrawingTool.prototype.mouseDown = function (args) {
        if (!isNaN(this.pdfViewerBase.activeElements.activePageID) && event.target.className !== 'e-pv-page-container') {
            _super.prototype.mouseDown.call(this, args);
            this.inAction = true;
            var node = { bounds: { x: 100, y: 300, width: 100, height: 100 }, pageIndex: 0, strokeColor: 'red', thickness: 3 };
            node.id = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .randomId */ .zE)();
            this.sourceObject.pageIndex = node.pageIndex = this.pdfViewerBase.activeElements.activePageID || 0;
            this.sourceObject.enableShapeLabel = this.commandHandler.enableShapeLabel;
            this.pdfViewerBase.updateFreeTextProperties(this.sourceObject);
            this.isFormDesign = false;
            var formFieldElement = document.getElementById('FormField_helper_html_element');
            if (formFieldElement) {
                formFieldElement.remove();
            }
            this.commandHandler.drawingObject = this.drawingObject =
                this.commandHandler.add(this.sourceObject || node);
            if (this.drawingObject.formFieldAnnotationType === 'Textbox' || this.drawingObject.formFieldAnnotationType === 'SignatureField' || this.drawingObject.formFieldAnnotationType === 'InitialField' ||
                this.drawingObject.formFieldAnnotationType === 'Checkbox' || this.drawingObject.formFieldAnnotationType === 'ListBox' || this.drawingObject.formFieldAnnotationType === 'RadioButton' ||
                this.drawingObject.formFieldAnnotationType === 'DropdownList' || this.drawingObject.formFieldAnnotationType === 'PasswordField' ||
                this.drawingObject.formFieldAnnotationType === 'Button' || this.drawingObject.formFieldAnnotationType === 'BarcodeField') {
                this.inAction = false;
                this.drawingObject.pageNumber = this.pdfViewerBase.getActivePage(true);
                var bounds = this.commandHandler.formDesignerModule.
                    updateFormFieldInitialSize(this.drawingObject.wrapper.children[0], this.drawingObject.formFieldAnnotationType);
                var pageIndex = this.drawingObject.pageIndex;
                var page = this.pdfViewerBase.getElement('_pageDiv_' + pageIndex);
                var pageWidth = page.clientWidth - bounds.width;
                var pageHeight = page.clientHeight - bounds.height;
                var left = page.offsetLeft;
                var offsetX = void 0;
                if (this.currentPosition.y >= pageHeight && event.target && event.target.parentElement && event.target.parentElement.classList.contains('foreign-object') && event.path) {
                    var targetParentRect = event.path[3].getBoundingClientRect();
                    offsetX = event.clientX - targetParentRect.left;
                }
                else {
                    offsetX = this.currentPosition.x;
                }
                var rect = void 0;
                if (this.currentPosition.x >= pageWidth && this.currentPosition.y >= pageHeight) {
                    rect = { x: pageWidth, y: pageHeight, width: this.drawingObject.wrapper.children[0].width,
                        height: this.drawingObject.wrapper.children[0].height };
                }
                else if (this.currentPosition.x >= pageWidth) {
                    rect = { x: pageWidth, y: this.currentPosition.y, width: this.drawingObject.wrapper.children[0].width,
                        height: this.drawingObject.wrapper.children[0].height };
                }
                else if (this.currentPosition.y >= pageHeight) {
                    rect = { x: offsetX, y: pageHeight, width: this.drawingObject.wrapper.children[0].width,
                        height: this.drawingObject.wrapper.children[0].height };
                }
                else {
                    rect = { x: this.currentPosition.x, y: this.currentPosition.y, width: this.drawingObject.wrapper.children[0].width,
                        height: this.drawingObject.wrapper.children[0].height };
                }
                this.updateNodeDimension(this.drawingObject, rect);
                this.drawingObject.bounds.x = this.drawingObject.bounds.x - (this.drawingObject.bounds.width / 2);
                this.drawingObject.bounds.y = this.drawingObject.bounds.y - (this.drawingObject.bounds.height / 2);
                this.commandHandler.formFieldCollection.push(this.drawingObject);
                var drawingObject = this.drawingObject;
                // Public collection type: internal 'Button' → 'ButtonField' (I4); preserve AA (I8).
                var drawAnnotType = drawingObject.formFieldAnnotationType;
                var drawPublicType = (drawAnnotType === 'Button' ?
                    'ButtonField' : drawAnnotType);
                var formField = {
                    id: drawingObject.id, name: drawingObject.name, value: drawingObject.value,
                    type: drawPublicType, isReadOnly: drawingObject.isReadonly,
                    fontFamily: drawingObject.fontFamily,
                    fontSize: drawingObject.fontSize, fontStyle: drawingObject.fontStyle,
                    color: drawingObject.color, backgroundColor: drawingObject.backgroundColor,
                    alignment: drawingObject.alignment, visibility: drawingObject.visibility,
                    maxLength: drawingObject.maxLength, isRequired: drawingObject.isRequired,
                    isPrint: drawingObject.isPrint, isSelected: drawingObject.isSelected, isChecked: drawingObject.isChecked,
                    tooltip: drawingObject.tooltip, bounds: drawingObject.bounds,
                    thickness: drawingObject.thickness, borderColor: drawingObject.borderColor,
                    signatureIndicatorSettings: drawingObject.signatureIndicatorSettings, pageIndex: drawingObject.pageIndex,
                    pageNumber: drawingObject.pageNumber, isMultiline: drawingObject.isMultiline,
                    insertSpaces: drawingObject.insertSpaces, isTransparent: drawingObject.isTransparent,
                    rotateAngle: drawingObject.rotateAngle,
                    selectedIndex: drawingObject.selectedIndex, options: drawingObject.options ? drawingObject.options : [],
                    signatureType: drawingObject.signatureType,
                    zIndex: drawingObject.zIndex,
                    customData: drawingObject.customData ? drawingObject.customData : {},
                    symbology: drawingObject.symbology, xDimension: drawingObject.xDimension,
                    errorCorrectionLevel: drawingObject.errorCorrectionLevel,
                    valueFormat: drawingObject.valueFormat, fields: drawingObject.fields ? drawingObject.fields : [],
                    includeFieldNames: drawingObject.includeFieldNames, compressData: drawingObject.compressData,
                    customValue: drawingObject.customValue, caption: drawingObject.caption
                };
                if (this.commandHandler.enableCollaborativeEditing) {
                    (0,_collaboration_collaborative_editing_handler__WEBPACK_IMPORTED_MODULE_8__/* .ensureCollaborationId */ .pi)(formField);
                    drawingObject.customData = formField.customData;
                }
                if (drawAnnotType === 'Button' && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(drawingObject.actions)) {
                    formField.actions = drawingObject.actions;
                }
                this.commandHandler.formFieldCollections.push(formField);
                this.commandHandler.formDesignerModule.drawHTMLContent(this.drawingObject.formFieldAnnotationType, this.drawingObject.wrapper.children[0], this.drawingObject, this.drawingObject.pageIndex, this.commandHandler);
                this.commandHandler.select([this.commandHandler.drawingObject.id], this.commandHandler.annotationSelectorSettings);
                if (this.commandHandler.annotation) {
                    this.commandHandler.annotation.addAction(this.pdfViewerBase.getActivePage(true), null, this.drawingObject, 'Addition', '', this.drawingObject, this.drawingObject);
                }
                this.endAction();
                this.pdfViewerBase.tool = null;
                this.pdfViewerBase.action = 'Select';
                this.drawingObject = null;
                this.pdfViewerBase.isMouseDown = false;
                this.pdfViewerBase.pdfViewer.drawingObject = null;
                this.isFormDesign = true;
            }
        }
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {boolean} - Returns true or false.
     */
    NodeDrawingTool.prototype.mouseMove = function (args) {
        _super.prototype.mouseMove.call(this, args);
        if (this.inAction && _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .Point */ .bR.equals(this.currentPosition, this.prevPosition) === false) {
            this.dragging = true;
            var rect = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .Rect */ .rw.toBounds([this.prevPosition, this.currentPosition]);
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(this.drawingObject)) {
                this.updateNodeDimension(this.drawingObject, rect);
                if (this.drawingObject.shapeAnnotationType === 'Radius') {
                    this.updateRadiusLinePosition(this.drawingObject.wrapper.children[1], this.drawingObject);
                }
            }
        }
        return true;
    };
    NodeDrawingTool.prototype.checkMinBounds = function (drawnAnnotation) {
        var zoom = this.pdfViewerBase.getZoomFactor();
        var modifiedBounds = {};
        if (drawnAnnotation.shapeAnnotationType) {
            if (drawnAnnotation.shapeAnnotationType === 'Rectangle' || drawnAnnotation.shapeAnnotationType === 'Radius'
                || drawnAnnotation.shapeAnnotationType === 'Ellipse' || drawnAnnotation.shapeAnnotationType === 'Redaction') {
                var annotationSettings = this.commandHandler.annotationModule.findAnnotationSettings(drawnAnnotation);
                var pageSize = this.pdfViewerBase.pageSize[drawnAnnotation.pageIndex];
                if ((annotationSettings.minWidth && (annotationSettings.minWidth > 0))
                    || (annotationSettings.minHeight && (annotationSettings.minHeight > 0))) {
                    if (annotationSettings.minWidth > drawnAnnotation.wrapper.bounds.width) {
                        modifiedBounds.width = annotationSettings.minWidth;
                        if ((drawnAnnotation.wrapper.bounds.x + modifiedBounds.width) > pageSize.width) {
                            modifiedBounds.x = ((drawnAnnotation.wrapper.bounds.x + drawnAnnotation.wrapper.bounds.width)
                                - (modifiedBounds.width * 0.5));
                        }
                        else {
                            modifiedBounds.x = drawnAnnotation.wrapper.bounds.x + (modifiedBounds.width * 0.5);
                        }
                    }
                    if (annotationSettings.minHeight > drawnAnnotation.wrapper.height) {
                        modifiedBounds.height = annotationSettings.minHeight;
                        if ((drawnAnnotation.wrapper.bounds.y + modifiedBounds.height) > pageSize.height) {
                            modifiedBounds.y = ((drawnAnnotation.wrapper.bounds.y + drawnAnnotation.wrapper.bounds.height)
                                - (modifiedBounds.height * 0.5));
                        }
                        else {
                            modifiedBounds.y = drawnAnnotation.wrapper.bounds.y + (modifiedBounds.height * 0.5);
                        }
                    }
                }
            }
            if (JSON.stringify(modifiedBounds) !== '{}') {
                return modifiedBounds;
            }
            return null;
        }
        return null;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    NodeDrawingTool.prototype.mouseUp = function (args) {
        if (this.drawingObject && this.dragging) {
            var isLinkAnnotation = this.drawingObject.shapeAnnotationType === 'Link';
            var isInteractiveLink = isLinkAnnotation && !this.isCompleteLinkAnnotation(this.drawingObject);
            var annotationSelectorSettings = void 0;
            if (!isLinkAnnotation || isInteractiveLink) {
                this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
                annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.annotationSelectorSettings);
                var shapeType = this.drawingObject.shapeAnnotationType;
                this.pdfViewerBase.updateSelector(annotationSelectorSettings, shapeType);
                this.commandHandler.select([this.drawingObject.id], annotationSelectorSettings);
            }
            var drawnAnnotation = (this.commandHandler.selectedItems && this.commandHandler.selectedItems.annotations &&
                this.commandHandler.selectedItems.annotations.length > 0)
                ? this.commandHandler.selectedItems.annotations[0] : this.drawingObject;
            var selectorSettings = { annotationSelectorSettings: annotationSelectorSettings };
            if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(drawnAnnotation) && !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(drawnAnnotation.wrapper)) {
                this.commandHandler.nodePropertyChange(drawnAnnotation, { bounds: { x: drawnAnnotation.wrapper.offsetX,
                        y: drawnAnnotation.wrapper.offsetY }, annotationSelectorSettings: selectorSettings.annotationSelectorSettings });
                var modifiedBounds = this.checkMinBounds(drawnAnnotation);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(modifiedBounds)) {
                    this.commandHandler.nodePropertyChange(drawnAnnotation, { bounds: modifiedBounds });
                    if (!isLinkAnnotation || isInteractiveLink) {
                        this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
                        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(args.source) &&
                            !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(args.source.annotationSelectorSettings)) {
                            this.commandHandler.select([this.drawingObject.id], args.source.annotationSelectorSettings);
                        }
                    }
                }
                this.commandHandler.annotation.updateCalibrateValues(this.drawingObject, true);
                if (this.commandHandler && !this.isFormDesign) {
                    this.commandHandler.annotation.addAction(this.pageIndex, null, this.drawingObject, 'Addition', '', this.drawingObject, this.drawingObject);
                    if (this.drawingObject && this.drawingObject.shapeAnnotationType === 'Redaction' &&
                        this.commandHandler.toolbar && this.commandHandler.toolbar.redactionToolbarModule) {
                        this.commandHandler.toolbar.redactionToolbarModule.showHideDeleteIcon(true);
                        this.commandHandler.toolbar.redactionToolbarModule.showHideRedactIcon(true);
                    }
                }
                this.dragging = false;
                _super.prototype.mouseUp.call(this, args);
                this.inAction = false;
            }
        }
        else {
            _super.prototype.mouseUp.call(this, args);
        }
        this.drawingObject = null;
    };
    /**
     * @private
     * @returns {void}
     */
    NodeDrawingTool.prototype.endAction = function () {
        _super.prototype.endAction.call(this);
    };
    /**
     * @private
     * @param {PdfAnnotationBaseModel} obj - Specified the annotation object.
     * @param {Rect} rect - Specified the annotation rect element.
     * @returns {void}
     */
    NodeDrawingTool.prototype.updateNodeDimension = function (obj, rect) {
        var zoom = this.commandHandler.viewerBase.getZoomFactor();
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(obj)) {
            obj.bounds.x = (rect.x / zoom) + rect.width / zoom;
            obj.bounds.y = (rect.y / zoom) + rect.height / zoom;
            obj.bounds.width = rect.width / zoom;
            obj.bounds.height = rect.height / zoom;
            var annotationSettings = this.commandHandler.annotationModule ?
                this.commandHandler.annotationModule.findAnnotationSettings(obj) : {};
            var annotationMaxHeight = 0;
            var annotationMaxWidth = 0;
            if (annotationSettings.maxWidth || annotationSettings.maxHeight) {
                annotationMaxHeight = annotationSettings.maxHeight ? annotationSettings.maxHeight : 2000;
                annotationMaxWidth = annotationSettings.maxWidth ? annotationSettings.maxWidth : 2000;
                if (obj.bounds.width > annotationMaxWidth) {
                    obj.bounds.width = annotationMaxWidth;
                    if ((rect.x + rect.width) === this.currentPosition.x) {
                        obj.bounds.x = (rect.x / zoom) + obj.bounds.width;
                    }
                    else if ((rect.x + rect.width) === this.prevPosition.x) {
                        obj.bounds.x = rect.right / zoom;
                    }
                }
                if (obj.bounds.height > annotationMaxHeight) {
                    obj.bounds.height = annotationMaxHeight;
                    if ((rect.y + rect.height) === this.currentPosition.y) {
                        obj.bounds.y = (rect.y / zoom) + obj.bounds.height;
                    }
                    else if ((rect.y + rect.height) === this.prevPosition.y) {
                        obj.bounds.y = rect.bottom / zoom;
                    }
                }
                if (obj.bounds.height <= annotationMaxHeight && obj.bounds.width <= annotationMaxWidth) {
                    this.commandHandler.nodePropertyChange(obj, { bounds: obj.bounds });
                }
            }
            else {
                this.commandHandler.nodePropertyChange(obj, { bounds: obj.bounds });
            }
        }
    };
    /**
     * @private
     * @param {DrawingElement} obj - Specified the drawing element.
     * @param {PdfAnnotationBaseModel} node - Specified the annotation object.
     * @returns {void}
     */
    NodeDrawingTool.prototype.updateRadiusLinePosition = function (obj, node) {
        var trasPoint = { x: node.bounds.x + (node.bounds.width / 4), y: node.bounds.y };
        var center = { x: (node.bounds.x + (node.bounds.width / 2)), y: (node.bounds.y + (node.bounds.height / 2)) };
        var matrix = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .identityMatrix */ .uz)();
        (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .rotateMatrix */ .Jl)(matrix, node.rotateAngle, center.x, center.y);
        var rotatedPoint = (0,_ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .transformPointByMatrix */ .bG)(matrix, trasPoint);
        var newPoint1 = { x: rotatedPoint.x, y: rotatedPoint.y };
        obj.offsetX = newPoint1.x;
        obj.offsetY = newPoint1.y;
        obj.width = node.bounds.width / 2;
        var annotationSettings = this.commandHandler.annotationModule.findAnnotationSettings(node);
        var annotationMaxWidth = 0;
        if (annotationSettings.maxWidth) {
            annotationMaxWidth = annotationSettings.maxWidth ? annotationSettings.maxWidth : 2000;
            if (node.bounds.width > annotationMaxWidth) {
                node.bounds.width = annotationMaxWidth;
                obj.width = node.bounds.width / 2;
            }
        }
        this.commandHandler.renderDrawing(undefined, node.pageIndex);
    };
    return NodeDrawingTool;
}(ToolBase));

/**
 * Draws a Polygon shape node dynamically using polygon Tool
 *
 * @hidden
 */
var PolygonDrawingTool = /** @class */ (function (_super) {
    __extends(PolygonDrawingTool, _super);
    function PolygonDrawingTool(commandHandler, base, action) {
        var _this = _super.call(this, commandHandler, base) || this;
        _this.action = action;
        return _this;
    }
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    PolygonDrawingTool.prototype.mouseDown = function (args) {
        _super.prototype.mouseDown.call(this, args);
        this.inAction = true;
        var annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.annotationSelectorSettings);
        var shapeType = 'Line';
        var subject = args.source && args.source.subject;
        this.pdfViewerBase.updateSelector(annotationSelectorSettings, shapeType, null, subject);
        if (!this.drawingObject) {
            this.startPoint = { x: this.startPosition.x, y: this.startPosition.y };
            var nodeAnnotElement = {
                bounds: { x: this.currentPosition.x, y: this.currentPosition.y, width: 5, height: 5 },
                vertexPoints: [{ x: this.startPoint.x / this.pdfViewerBase.getZoomFactor(),
                        y: this.startPoint.y / this.pdfViewerBase.getZoomFactor() },
                    { x: this.currentPosition.x / this.pdfViewerBase.getZoomFactor(),
                        y: this.currentPosition.y / this.pdfViewerBase.getZoomFactor() }],
                shapeAnnotationType: 'Line', fillColor: this.commandHandler.drawingObject.fillColor,
                strokeColor: this.commandHandler.drawingObject.strokeColor, pageIndex: this.pdfViewerBase.activeElements.activePageID,
                notes: this.commandHandler.drawingObject.notes, thickness: this.commandHandler.drawingObject.thickness,
                author: this.commandHandler.drawingObject.author,
                subject: this.commandHandler.drawingObject.subject, borderDashArray: this.commandHandler.drawingObject.borderDashArray,
                modifiedDate: this.commandHandler.drawingObject.modifiedDate, borderStyle: this.commandHandler.drawingObject.borderStyle,
                measureType: this.commandHandler.drawingObject.measureType, enableShapeLabel: this.commandHandler.enableShapeLabel,
                opacity: this.commandHandler.drawingObject.opacity, annotationSelectorSettings: annotationSelectorSettings,
                cloudIntensity: this.commandHandler.drawingObject.cloudIntensity,
                isCloudShape: this.commandHandler.drawingObject.isCloudShape
            };
            this.pdfViewerBase.updateFreeTextProperties(nodeAnnotElement);
            this.drawingObject = this.commandHandler.add(nodeAnnotElement);
        }
        else {
            var pt = void 0;
            var obj = (this.drawingObject);
            pt = obj.vertexPoints[obj.vertexPoints.length - 1];
            pt = { x: pt.x, y: pt.y };
            var lastPoint = this.drawingObject.vertexPoints[this.drawingObject.vertexPoints.length - 1];
            if (!(lastPoint.x === pt.x && lastPoint.x === pt.y)) {
                this.drawingObject.vertexPoints.push(pt);
            }
            this.commandHandler.nodePropertyChange(obj, { vertexPoints: obj.vertexPoints, annotationSelectorSettings: annotationSelectorSettings });
        }
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {boolean} - Returns true or false.
     */
    PolygonDrawingTool.prototype.mouseMove = function (args) {
        _super.prototype.mouseMove.call(this, args);
        if (this.inAction && _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .Point */ .bR.equals(this.currentPosition, this.prevPosition) === false) {
            this.dragging = true;
            var obj = (this.drawingObject);
            var annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.annotationSelectorSettings);
            var shapeType = args.source &&
                args.source.shapeAnnotationType;
            var subject = args.source &&
                args.source.subject;
            this.pdfViewerBase.updateSelector(annotationSelectorSettings, shapeType, null, subject);
            if (this.drawingObject && this.currentPosition) {
                var drawingOptions = this.pdfViewerBase.pdfViewer.annotationDrawingOptions;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(drawingOptions) && (drawingOptions.enableLineAngleConstraints || args.info.shiftKey) &&
                    Number.isInteger(drawingOptions.restrictLineAngleTo) &&
                    drawingOptions.restrictLineAngleTo > 0 &&
                    drawingOptions.restrictLineAngleTo <= 360 && obj.vertexPoints.length >= 2) {
                    var fixedPoint = obj.vertexPoints[obj.vertexPoints.length - 2];
                    var restrictAngle = drawingOptions.restrictLineAngleTo;
                    var currentX = this.currentPosition.x / this.pdfViewerBase.getZoomFactor();
                    var currentY = this.currentPosition.y / this.pdfViewerBase.getZoomFactor();
                    var previousX = this.prevPosition.x / this.pdfViewerBase.getZoomFactor();
                    var previousY = this.prevPosition.y / this.pdfViewerBase.getZoomFactor();
                    var previousPoint = (fixedPoint.x === previousX && fixedPoint.y === previousY)
                        ? { x: currentX, y: currentY }
                        : { x: previousX, y: previousY };
                    var result = this.getSnappedPosition(currentX - fixedPoint.x, currentY - fixedPoint.y, fixedPoint, previousPoint, restrictAngle);
                    obj.vertexPoints[obj.vertexPoints.length - 1].x = result.x;
                    obj.vertexPoints[obj.vertexPoints.length - 1].y = result.y;
                }
                else {
                    obj.vertexPoints[obj.vertexPoints.length - 1].x = this.currentPosition.x / this.pdfViewerBase.getZoomFactor();
                    obj.vertexPoints[obj.vertexPoints.length - 1].y = this.currentPosition.y / this.pdfViewerBase.getZoomFactor();
                }
                this.commandHandler.nodePropertyChange(obj, { vertexPoints: obj.vertexPoints });
            }
            if (obj.measureType === 'Perimeter') {
                (0,_connector_util__WEBPACK_IMPORTED_MODULE_6__/* .updatePerimeterLabel */ .v)(obj, obj.vertexPoints, this.commandHandler.annotation.measureAnnotationModule);
            }
        }
        return true;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @param {boolean} isDoubleClineck - Specified the double click event or not.
     * @param {boolean} isMouseLeave - Specified the mouse leave event or not.
     * @returns {void}
     */
    PolygonDrawingTool.prototype.mouseUp = function (args, isDoubleClineck, isMouseLeave) {
        var needToDrawPolygon = false;
        _super.prototype.mouseMove.call(this, args);
        var annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.annotationSelectorSettings);
        var shapeType = args.source && args.source.shapeAnnotationType;
        var subject = args.source && args.source.subject;
        this.pdfViewerBase.updateSelector(annotationSelectorSettings, shapeType, null, subject);
        if (this.drawingObject && this.drawingObject.vertexPoints.length === 2 && isDoubleClineck && isMouseLeave) {
            this.commandHandler.remove(this.drawingObject);
            needToDrawPolygon = true;
            this.endAction();
        }
        if (this.drawingObject && !needToDrawPolygon) {
            var bounds = new _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .Rect */ .rw(this.drawingObject.vertexPoints[this.drawingObject.vertexPoints.length - 1].x - 20, this.drawingObject.vertexPoints[this.drawingObject.vertexPoints.length - 1].y - 20, 40, 40);
            var point = { x: this.drawingObject.vertexPoints[0].x, y: this.drawingObject.vertexPoints[0].y };
            if ((bounds.containsPoint(point) || isDoubleClineck) && this.dragging) {
                if (this.inAction) {
                    this.inAction = false;
                    if (this.drawingObject) {
                        if (!isMouseLeave && isDoubleClineck) {
                            if (this.drawingObject.vertexPoints.length > 2 && !args.isTouchMode) {
                                this.drawingObject.vertexPoints.splice(this.drawingObject.vertexPoints.length - 1, 1);
                            }
                        }
                        if (this.action === 'Polygon') {
                            if (!isMouseLeave) {
                                this.drawingObject.vertexPoints[this.drawingObject.vertexPoints.length - 1] =
                                    this.drawingObject.vertexPoints[0];
                            }
                            else {
                                this.drawingObject.vertexPoints[this.drawingObject.vertexPoints.length] =
                                    this.drawingObject.vertexPoints[0];
                            }
                            this.commandHandler.nodePropertyChange(this.drawingObject, { vertexPoints: this.drawingObject.vertexPoints,
                                annotationSelectorSettings: annotationSelectorSettings });
                            var cobject = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.drawingObject);
                            cobject.shapeAnnotationType = 'Polygon';
                            cobject.bounds.width = cobject.wrapper.actualSize.width;
                            cobject.bounds.height = cobject.wrapper.actualSize.height;
                            cobject.bounds.x = this.drawingObject.wrapper.bounds.x;
                            cobject.bounds.y = this.drawingObject.wrapper.bounds.y;
                            this.commandHandler.add(cobject);
                            this.commandHandler.remove(this.drawingObject);
                            this.commandHandler.select([cobject.id], annotationSelectorSettings);
                            var drawingObject = this.commandHandler.selectedItems.annotations[0];
                            if (drawingObject) {
                                if (this.commandHandler.enableShapeAnnotation && ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(drawingObject.measureType) || drawingObject.measureType === '')) {
                                    this.commandHandler.annotation.shapeAnnotationModule.
                                        renderShapeAnnotations(drawingObject, drawingObject.pageIndex);
                                }
                                if (this.commandHandler.enableMeasureAnnotation && (drawingObject.measureType === 'Area' || drawingObject.measureType === 'Volume')) {
                                    if (drawingObject.measureType === 'Area') {
                                        drawingObject.notes = this.commandHandler.annotation.measureAnnotationModule.
                                            calculateArea(drawingObject.vertexPoints);
                                        this.commandHandler.annotation.stickyNotesAnnotationModule.
                                            addTextToComments(drawingObject.annotName, drawingObject.notes);
                                    }
                                    else if (drawingObject.measureType === 'Volume') {
                                        drawingObject.notes = this.commandHandler.annotation.measureAnnotationModule.
                                            calculateVolume(drawingObject.vertexPoints);
                                        this.commandHandler.annotation.stickyNotesAnnotationModule.
                                            addTextToComments(drawingObject.annotName, drawingObject.notes);
                                    }
                                    if (drawingObject.enableShapeLabel) {
                                        drawingObject.labelContent = drawingObject.notes;
                                        this.commandHandler.nodePropertyChange(drawingObject, { vertexPoints: drawingObject.vertexPoints,
                                            notes: drawingObject.notes });
                                    }
                                    this.commandHandler.annotation.measureAnnotationModule.
                                        renderMeasureShapeAnnotations(drawingObject, drawingObject.pageIndex);
                                }
                            }
                        }
                        else {
                            if (!isMouseLeave) {
                                if (isDoubleClineck) {
                                    this.drawingObject.vertexPoints.splice(this.drawingObject.vertexPoints.length - 1, 1);
                                }
                            }
                            this.commandHandler.nodePropertyChange(this.drawingObject, {
                                vertexPoints: this.drawingObject.vertexPoints,
                                sourceDecoraterShapes: this.commandHandler.drawingObject.sourceDecoraterShapes,
                                taregetDecoraterShapes: this.commandHandler.drawingObject.taregetDecoraterShapes
                            });
                            this.commandHandler.select([this.drawingObject.id], annotationSelectorSettings);
                            if (this.commandHandler.enableMeasureAnnotation && this.drawingObject.measureType === 'Perimeter') {
                                this.commandHandler.renderDrawing(null, this.drawingObject.pageIndex);
                                this.drawingObject.notes =
                                    this.commandHandler.annotation.measureAnnotationModule.calculatePerimeter(this.drawingObject);
                                if (this.drawingObject.enableShapeLabel) {
                                    this.drawingObject.labelContent = this.drawingObject.notes;
                                    this.commandHandler.nodePropertyChange(this.drawingObject, { vertexPoints: this.drawingObject.vertexPoints,
                                        notes: this.drawingObject.notes });
                                }
                                this.commandHandler.annotation.stickyNotesAnnotationModule.
                                    addTextToComments(this.drawingObject.annotName, this.drawingObject.notes);
                                this.commandHandler.annotation.measureAnnotationModule.
                                    renderMeasureShapeAnnotations(this.drawingObject, this.drawingObject.pageIndex);
                            }
                        }
                        var annotationObject = this.commandHandler.selectedItems.annotations[0];
                        this.commandHandler.annotation.addAction(this.pageIndex, null, annotationObject, 'Addition', '', annotationObject, annotationObject);
                        this.drawingObject = null;
                    }
                }
                this.endAction();
            }
            else if (this.inAction && !this.dragging) {
                this.commandHandler.remove(this.drawingObject);
            }
        }
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    PolygonDrawingTool.prototype.mouseLeave = function (args) {
        this.mouseUp(args, true, true);
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    PolygonDrawingTool.prototype.mouseWheel = function (args) {
        _super.prototype.mouseWheel.call(this, args);
        this.mouseMove(args);
    };
    /**
     * @private
     * @returns {void}
     */
    PolygonDrawingTool.prototype.endAction = function () {
        this.inAction = false;
        this.drawingObject = null;
        this.commandHandler.tool = '';
    };
    return PolygonDrawingTool;
}(ToolBase));

/**
 * Helps to edit the selected connectors
 *
 * @hidden
 */
var LineTool = /** @class */ (function (_super) {
    __extends(LineTool, _super);
    function LineTool(commandHandler, base, endPoint, drawingObject) {
        var _this = _super.call(this, commandHandler, base, true) || this;
        _this.endPoint = endPoint;
        _this.drawingObject = drawingObject;
        return _this;
    }
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    LineTool.prototype.mouseDown = function (args) {
        this.inAction = true;
        this.undoElement = undefined;
        _super.prototype.mouseDown.call(this, args);
        var oldPointValue;
        var connectorsShape;
        if (args.source && args.source.annotations) {
            oldPointValue = { x: this.prevPosition.x, y: this.prevPosition.y };
            connectorsShape = this.drawingObject;
        }
        this.initialPosition = args.position;
        this.prevSource = this.drawingObject;
        this.currentPosition = args.position;
        if (!this.drawingObject) {
            var measureModule = this.commandHandler.annotation.measureAnnotationModule;
            var annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.annotationSelectorSettings);
            var shapeType = 'Distance';
            this.pdfViewerBase.updateSelector(annotationSelectorSettings, shapeType);
            var annotationNode = {
                vertexPoints: [{ x: this.startPosition.x / this.pdfViewerBase.getZoomFactor(),
                        y: this.startPosition.y / this.pdfViewerBase.getZoomFactor() },
                    { x: this.currentPosition.x / this.pdfViewerBase.getZoomFactor(),
                        y: this.currentPosition.y / this.pdfViewerBase.getZoomFactor() }],
                bounds: { x: this.currentPosition.x, y: this.currentPosition.y, width: 5, height: 5 },
                sourceDecoraterShapes: this.commandHandler.drawingObject.sourceDecoraterShapes,
                taregetDecoraterShapes: this.commandHandler.drawingObject.taregetDecoraterShapes, measureType: 'Distance',
                fillColor: this.commandHandler.drawingObject.fillColor, notes: this.commandHandler.drawingObject.notes,
                strokeColor: this.commandHandler.drawingObject.strokeColor,
                opacity: this.commandHandler.drawingObject.opacity, thickness: this.commandHandler.drawingObject.thickness,
                borderDashArray: this.commandHandler.drawingObject.borderDashArray,
                shapeAnnotationType: 'Distance', pageIndex: this.pdfViewerBase.activeElements.activePageID,
                author: this.commandHandler.drawingObject.author, subject: this.commandHandler.drawingObject.subject,
                enableShapeLabel: this.commandHandler.enableShapeLabel, leaderHeight: measureModule.leaderLength,
                annotationSelectorSettings: annotationSelectorSettings,
                borderStyle: this.commandHandler.drawingObject.borderStyle
            };
            this.pdfViewerBase.updateFreeTextProperties(annotationNode);
            this.drawingObject = this.commandHandler.add(annotationNode);
        }
        else if (!this.dragging) {
            var annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.annotationSelectorSettings);
            var shapeType = this.drawingObject.shapeAnnotationType;
            this.pdfViewerBase.updateSelector(annotationSelectorSettings, shapeType);
            var nodeAnnot = {
                bounds: { x: this.currentPosition.x, y: this.currentPosition.y, width: 5, height: 5 },
                vertexPoints: [{ x: this.startPosition.x / this.pdfViewerBase.getZoomFactor(),
                        y: this.startPosition.y / this.pdfViewerBase.getZoomFactor() },
                    { x: this.currentPosition.x / this.pdfViewerBase.getZoomFactor(),
                        y: this.currentPosition.y / this.pdfViewerBase.getZoomFactor() }],
                shapeAnnotationType: this.drawingObject.shapeAnnotationType,
                sourceDecoraterShapes: this.drawingObject.sourceDecoraterShapes,
                taregetDecoraterShapes: this.drawingObject.taregetDecoraterShapes, fillColor: this.drawingObject.fillColor,
                strokeColor: this.drawingObject.strokeColor, pageIndex: this.pdfViewerBase.activeElements.activePageID,
                opacity: !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(this.drawingObject.opacity) ? this.drawingObject.opacity : 1,
                borderDashArray: this.drawingObject.borderDashArray,
                thickness: this.drawingObject.thickness,
                modifiedDate: this.drawingObject.modifiedDate, author: this.drawingObject.author, subject: this.drawingObject.subject,
                lineHeadEnd: this.drawingObject.lineHeadEnd, lineHeadStart: this.drawingObject.lineHeadStart,
                measureType: this.commandHandler.drawingObject.measureType, enableShapeLabel: this.commandHandler.enableShapeLabel,
                annotationSelectorSettings: annotationSelectorSettings,
                borderStyle: this.drawingObject.borderStyle
            };
            this.pdfViewerBase.updateFreeTextProperties(nodeAnnot);
            this.drawingObject = this.commandHandler.add(nodeAnnot);
        }
    };
    LineTool.prototype.checkMinBounds = function (drawnAnnotation) {
        var modifiedVertexPoints = [];
        if (drawnAnnotation.shapeAnnotationType) {
            if ((drawnAnnotation.measureType === '' && (drawnAnnotation.shapeAnnotationType === 'Line'
                || drawnAnnotation.shapeAnnotationType === 'LineWidthArrowHead')) || drawnAnnotation.measureType === 'Distance') {
                var annotationSettings = this.commandHandler.annotationModule.findAnnotationSettings(drawnAnnotation);
                var margin_1 = 3;
                var minWidth = (annotationSettings.minWidth && annotationSettings.minWidth > 0) ? annotationSettings.minWidth : 0;
                var minHeight = (annotationSettings.minHeight && annotationSettings.minHeight > 0) ?
                    annotationSettings.minHeight : 0;
                var maxWidth = (annotationSettings.maxWidth && annotationSettings.maxWidth > 0) ? annotationSettings.maxWidth : 0;
                var maxHeight = (annotationSettings.maxHeight && annotationSettings.maxHeight > 0) ?
                    annotationSettings.maxHeight : 0;
                if (!(minHeight || minWidth || maxHeight || maxWidth)) {
                    return null;
                }
                var pageSize = this.pdfViewerBase.pageSize[drawnAnnotation.pageIndex];
                var firstVertex = {
                    x: drawnAnnotation.vertexPoints[0].x,
                    y: drawnAnnotation.vertexPoints[0].y
                };
                var secondVertex = {
                    x: drawnAnnotation.vertexPoints[1].x,
                    y: drawnAnnotation.vertexPoints[1].y
                };
                var adjustAxis = function (firstPoint, secondPoint, min, max, limit) {
                    var changed = false;
                    var direction = (secondPoint >= firstPoint) ? 1 : -1;
                    var clamp = function (val, low, high) { return Math.max(low, Math.min(high, val)); };
                    // calculate the desired length based on constraints
                    var current = Math.abs(secondPoint - firstPoint);
                    var desired = current;
                    if (min && min > 0 && desired < min) {
                        desired = min;
                    }
                    if (max && max > 0 && desired > max) {
                        desired = max;
                    }
                    if (desired !== current) {
                        secondPoint = firstPoint + direction * desired;
                        changed = true;
                    }
                    // Enforce page bounds for second point first.
                    // If clamp affects direction end, re-adjust first point to keep desired.
                    var low = margin_1;
                    var high = limit - margin_1;
                    if (secondPoint < low) {
                        secondPoint = low;
                        firstPoint = secondPoint - direction * desired;
                        changed = true;
                    }
                    else if (secondPoint > high) {
                        secondPoint = high;
                        firstPoint = secondPoint - direction * desired;
                        changed = true;
                    }
                    // Ensure first point is also within bounds.
                    // if not, clamp and rebuild second point with same desired.
                    if (firstPoint < low) {
                        firstPoint = low;
                        secondPoint = firstPoint + direction * desired;
                        changed = true;
                    }
                    else if (firstPoint > high) {
                        firstPoint = high;
                        secondPoint = firstPoint + direction * desired;
                        changed = true;
                    }
                    // Final safety clamp so both stay in range,
                    // possibly compromising desired if the page is too small
                    firstPoint = clamp(firstPoint, low, high);
                    secondPoint = clamp(secondPoint, low, high);
                    return { firstPoint: firstPoint, secondPoint: secondPoint, changed: changed };
                };
                var anyChange = false;
                // Adjust along X axis when min/max width specified
                if (minWidth || maxWidth) {
                    var resultX = adjustAxis(firstVertex.x, secondVertex.x, minWidth, maxWidth, pageSize.width);
                    firstVertex.x = resultX.firstPoint;
                    secondVertex.x = resultX.secondPoint;
                    anyChange = anyChange || resultX.changed;
                }
                // Adjust along Y axis when min/max height specified
                if (minHeight || maxHeight) {
                    var resultY = adjustAxis(firstVertex.y, secondVertex.y, minHeight, maxHeight, pageSize.height);
                    firstVertex.y = resultY.firstPoint;
                    secondVertex.y = resultY.secondPoint;
                    anyChange = anyChange || resultY.changed;
                }
                if (anyChange) {
                    modifiedVertexPoints[0] = firstVertex;
                    modifiedVertexPoints[1] = secondVertex;
                }
            }
            if (JSON.stringify(modifiedVertexPoints) !== '[]') {
                return modifiedVertexPoints;
            }
        }
        return null;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    LineTool.prototype.mouseUp = function (args) {
        if (this.dragging) {
            _super.prototype.mouseMove.call(this, args);
            if (this.commandHandler) {
                var annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(args.source && args.source.annotationSelectorSettings);
                var shapeType = args.source &&
                    args.source.shapeAnnotationType;
                this.pdfViewerBase.updateSelector(annotationSelectorSettings, shapeType);
                var node = this.drawingObject;
                var modifiedVertexPoints = this.checkMinBounds(node);
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(modifiedVertexPoints)) {
                    node.vertexPoints = modifiedVertexPoints;
                }
                this.commandHandler.nodePropertyChange(node, { vertexPoints: node.vertexPoints, leaderHeight: node.leaderHeight });
                this.commandHandler.clearSelection(this.pdfViewerBase.activeElements.activePageID);
                this.commandHandler.select([node.id], annotationSelectorSettings);
                this.commandHandler.renderSelector(this.pdfViewerBase.activeElements.activePageID, annotationSelectorSettings);
            }
            if (this.endPoint && this.endPoint.indexOf('ConnectorSegmentPoint') > -1 && this.dragging) {
                this.commandHandler.annotation.updateCalibrateValues(this.drawingObject);
                this.commandHandler.annotation.addAction(this.pageIndex, null, this.drawingObject, 'Addition', '', this.drawingObject, this.drawingObject);
                this.drawingObject = null;
                this.dragging = false;
                _super.prototype.mouseUp.call(this, args);
            }
            if (this.drawingObject) {
                this.endPoint = 'ConnectorSegmentPoint_1';
            }
        }
        else {
            if (this.drawingObject) {
                this.commandHandler.remove(this.drawingObject);
            }
        }
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {boolean} - Returns true or false.
     */
    LineTool.prototype.mouseMove = function (args) {
        _super.prototype.mouseMove.call(this, args);
        if (this.inAction && _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .Point */ .bR.equals(this.currentPosition, this.prevPosition) === false) {
            this.currentPosition = args.position;
            this.dragging = true;
            if (this.currentPosition && this.prevPosition) {
                var diffX = this.currentPosition.x - this.prevPosition.x;
                var diffY = this.currentPosition.y - this.prevPosition.y;
                var drawingOptions = this.pdfViewerBase.pdfViewer.annotationDrawingOptions;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(drawingOptions) && (drawingOptions.enableLineAngleConstraints || args.info.shiftKey) &&
                    Number.isInteger(drawingOptions.restrictLineAngleTo) &&
                    drawingOptions.restrictLineAngleTo > 0 && drawingOptions.restrictLineAngleTo <= 360) {
                    var restrictAngle = drawingOptions.restrictLineAngleTo;
                    var deltaX = this.currentPosition.x - this.startPosition.x;
                    var deltaY = this.currentPosition.y - this.startPosition.y;
                    var previousPoint = (this.startPosition.x === this.prevPosition.x &&
                        this.startPosition.y === this.prevPosition.y)
                        ? this.currentPosition
                        : this.prevPosition;
                    var result = this.getSnappedPosition(deltaX, deltaY, this.startPosition, previousPoint, restrictAngle);
                    this.currentPosition = {
                        x: result.x,
                        y: result.y
                    };
                }
                if ((this.drawingObject.measureType === '' && (this.drawingObject.shapeAnnotationType === 'Line'
                    || this.drawingObject.shapeAnnotationType === 'LineWidthArrowHead'))
                    || this.drawingObject.measureType === 'Distance') {
                    var zoom = this.commandHandler.viewerBase.getZoomFactor();
                    var annotationSettings = this.commandHandler.annotationModule ?
                        this.commandHandler.annotationModule.findAnnotationSettings(this.drawingObject) : {};
                    if (annotationSettings.maxWidth) {
                        var directionX = (this.currentPosition.x >= this.startPosition.x) ? 1 : -1;
                        if ((Math.abs(this.startPosition.x - this.currentPosition.x) / zoom) > annotationSettings.maxWidth) {
                            var dx = (Math.abs(this.startPosition.x - this.currentPosition.x) / zoom)
                                - annotationSettings.maxWidth;
                            diffX = 0;
                            this.currentPosition.x = this.currentPosition.x - (directionX * (dx * zoom));
                        }
                    }
                    if (annotationSettings.maxHeight) {
                        var directionY = (this.currentPosition.y >= this.startPosition.y) ? 1 : -1;
                        if ((Math.abs(this.startPosition.y - this.currentPosition.y) / zoom) > annotationSettings.maxHeight) {
                            var dy = (Math.abs(this.startPosition.y - this.currentPosition.y) / zoom)
                                - annotationSettings.maxHeight;
                            diffY = 0;
                            this.currentPosition.y = this.currentPosition.y - (directionY * (dy * zoom));
                        }
                    }
                }
                var annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.annotationSelectorSettings);
                var shapeType = args.source &&
                    args.source.shapeAnnotationType;
                this.pdfViewerBase.updateSelector(annotationSelectorSettings, shapeType);
                if (this.inAction && this.commandHandler && this.drawingObject &&
                    this.endPoint !== undefined && diffX !== 0 || diffY !== 0) {
                    this.blocked = !this.commandHandler.dragConnectorEnds(this.endPoint, this.drawingObject, this.currentPosition, this.selectedSegment, args.target, null, annotationSelectorSettings);
                    this.commandHandler.renderSelector(this.pdfViewerBase.activeElements.activePageID, annotationSelectorSettings);
                }
            }
            this.prevPosition = this.currentPosition;
        }
        return !this.blocked;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    LineTool.prototype.mouseLeave = function (args) {
        this.mouseUp(args);
    };
    /**
     * @private
     * @returns {void}
     */
    LineTool.prototype.endAction = function () {
        _super.prototype.endAction.call(this);
        this.prevPosition = null;
        this.endPoint = null;
    };
    return LineTool;
}(ToolBase));

/**
 * Rotates the selected objects
 *
 * @hidden
 */
var RotateTool = /** @class */ (function (_super) {
    __extends(RotateTool, _super);
    function RotateTool(commandHandler, base) {
        return _super.call(this, commandHandler, base, true) || this;
    }
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    RotateTool.prototype.mouseDown = function (args) {
        var nodeMouseDown = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(args.source);
        this.undoElement = {
            bounds: {
                x: nodeMouseDown.wrapper.offsetX, y: nodeMouseDown.wrapper.offsetY,
                width: nodeMouseDown.wrapper.actualSize.width, height: nodeMouseDown.wrapper.actualSize.height
            }, rotateAngle: nodeMouseDown.rotateAngle
        };
        _super.prototype.mouseDown.call(this, args);
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    RotateTool.prototype.mouseUp = function (args) {
        var object = args.source;
        var newShapeObject;
        if (this.undoElement.rotateAngle !== object.wrapper.rotateAngle) {
            var currentSelector = args.source.annotations[0].annotationSelectorSettings;
            this.commandHandler.renderSelector(this.pdfViewerBase.activeElements.activePageID, currentSelector);
            newShapeObject = {
                bounds: {
                    x: args.source.wrapper.offsetX, y: args.source.wrapper.offsetY,
                    width: args.source.wrapper.actualSize.width, height: args.source.wrapper.actualSize.height
                }, rotateAngle: args.source.wrapper.rotateAngle
            };
        }
        this.commandHandler.annotation.addAction(this.pageIndex, null, args.source.annotations[0], 'Rotate', '', this.undoElement, newShapeObject);
        this.commandHandler.annotation.stampAnnotationModule.updateSessionStorage(args.source, null, 'Rotate');
        this.commandHandler.annotation.stickyNotesAnnotationModule.updateStickyNotes(args.source, null);
        _super.prototype.mouseUp.call(this, args);
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {boolean} - Returns true or false.
     */
    RotateTool.prototype.mouseMove = function (args) {
        _super.prototype.mouseMove.call(this, args);
        var object = args.source;
        var currentSelector = args.source.annotations[0].annotationSelectorSettings;
        this.currentPosition = args.position;
        if (object.wrapper) {
            var refPoint = { x: object.wrapper.offsetX, y: object.wrapper.offsetY };
            var angle = _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .Point */ .bR.findAngle(refPoint, this.currentPosition) + 90;
            angle = (angle + 360) % 360;
            this.blocked = !(this.commandHandler.rotate(angle - object.wrapper.rotateAngle, currentSelector));
        }
        return !this.blocked;
    };
    RotateTool.prototype.getTooltipContent = function (node) {
        return Math.round((node.rotateAngle % 360)).toString() + '\xB0';
    };
    /**
     * @private
     * @param {MouseEventArgs} args - Specified the mouse event arguments.
     * @returns {void}
     */
    RotateTool.prototype.mouseLeave = function (args) {
        this.mouseUp(args);
    };
    /**
     * @private
     * @returns {void}
     */
    RotateTool.prototype.endAction = function () {
        _super.prototype.endAction.call(this);
    };
    return RotateTool;
}(ToolBase));

/**
 * Implements the 3-click progressive drawing flow for Callout annotations.
 *
 * Click 1: Starts a "Line" shape with two vertices (origin + cursor preview).
 * Click 2: Locks the second vertex as the knee-bend; adds a 3rd vertex (cursor).
 * Click 3: Finalises the leader line, computes the perimeter anchor on a default
 *           FreeText box, stores calloutLines on the annotation, then opens the
 *           FreeText input box so the user can type text. Auto-completes at click 3
 *           without needing a double-click (unlike PolygonDrawingTool).
 *
 * The visual line + arrowhead are re-rendered in
 * `Drawing.renderCalloutLeadersOnCanvas` on every canvas refresh (zoom/scroll).
 *
 * @hidden
 */
var CalloutDrawingTool = /** @class */ (function (_super) {
    __extends(CalloutDrawingTool, _super);
    function CalloutDrawingTool(commandHandler, base) {
        var _this = _super.call(this, commandHandler, base) || this;
        /** @private */
        _this.clickCount = 0;
        /** Canvas 2D context used for the preview rectangle during mousemove. */
        _this.previewCtx = null;
        /** Textbox bounds (zoom-normalised) shown in the preview; reused verbatim on the third click. */
        _this.previewBounds = null;
        /** Anchor point (zoom-normalised) on the textbox boundary; reused verbatim on the third click. */
        _this.previewAnchor = null;
        return _this;
    }
    /**
     * Builds the initial Line drawing payload (used for the first click) but does NOT
     * add it to the model. Centralised so the deferred-create and the second-click
     * branches stay in sync.
     * @private
     * @returns {PdfAnnotationBaseModel} the un-initialised node element
     */
    CalloutDrawingTool.prototype.buildInitialNodeElement = function () {
        var annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.annotationSelectorSettings);
        return {
            bounds: { x: this.currentPosition.x, y: this.currentPosition.y, width: 5, height: 5 },
            vertexPoints: [
                { x: this.startPoint.x / this.pdfViewerBase.getZoomFactor(),
                    y: this.startPoint.y / this.pdfViewerBase.getZoomFactor() },
                { x: this.currentPosition.x / this.pdfViewerBase.getZoomFactor(),
                    y: this.currentPosition.y / this.pdfViewerBase.getZoomFactor() }
            ],
            shapeAnnotationType: 'Line',
            fillColor: this.commandHandler.drawingObject.fillColor,
            strokeColor: this.commandHandler.drawingObject.strokeColor,
            pageIndex: this.pdfViewerBase.activeElements.activePageID,
            notes: this.commandHandler.drawingObject.notes,
            thickness: this.commandHandler.drawingObject.thickness,
            author: this.commandHandler.drawingObject.author,
            subject: this.commandHandler.drawingObject.subject,
            borderDashArray: this.commandHandler.drawingObject.borderDashArray,
            modifiedDate: this.commandHandler.drawingObject.modifiedDate,
            opacity: this.commandHandler.drawingObject.opacity,
            annotationSelectorSettings: annotationSelectorSettings,
            sourceDecoraterShapes: this.commandHandler.drawingObject.sourceDecoraterShapes || 'OpenArrow',
            taregetDecoraterShapes: 'None'
        };
    };
    /**
     * @private
     * @param {MouseEventArgs} args - mouse-down event arguments
     * @returns {void}
     */
    CalloutDrawingTool.prototype.mouseDown = function (args) {
        _super.prototype.mouseDown.call(this, args);
        this.inAction = true;
        if (this.clickCount === 0) {
            this.startPoint = { x: this.startPosition.x, y: this.startPosition.y };
            this.drawingObject = null;
            this.clickCount = 1;
        }
        else if (this.clickCount === 1) {
            if (!this.drawingObject) {
                this.drawingObject = this.commandHandler.add(this.buildInitialNodeElement());
            }
            // Second click: lock vertex[1] at the current cursor; add vertex[2].
            var obj = this.drawingObject;
            var annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.annotationSelectorSettings);
            var pt = {
                x: this.currentPosition.x / this.pdfViewerBase.getZoomFactor(),
                y: this.currentPosition.y / this.pdfViewerBase.getZoomFactor()
            };
            obj.vertexPoints[1] = { x: pt.x, y: pt.y };
            obj.vertexPoints.push({ x: pt.x, y: pt.y });
            this.commandHandler.nodePropertyChange(obj, { vertexPoints: obj.vertexPoints, annotationSelectorSettings: annotationSelectorSettings });
            this.clickCount = 2;
        }
        else if (this.clickCount === 2) {
            // Third click: finalise the callout using exactly the previewed bounds and anchor.
            this.clearPreview();
            var obj = this.drawingObject;
            var zoom = this.pdfViewerBase.getZoomFactor();
            if (!this.previewBounds || !this.previewAnchor) {
                var layout = this.computeCalloutLayout({ x: this.currentPosition.x / zoom, y: this.currentPosition.y / zoom }, obj.vertexPoints[1]);
                this.previewBounds = layout.bounds;
                this.previewAnchor = layout.anchor;
            }
            var boxBounds = this.previewBounds;
            var anchor = this.previewAnchor;
            var origin_1 = obj.vertexPoints[0];
            var knee = obj.vertexPoints[1];
            var calloutLines = [
                { x: origin_1.x, y: origin_1.y },
                { x: knee.x, y: knee.y },
                { x: anchor.x, y: anchor.y }
            ];
            var pageIndex = obj.pageIndex;
            this.commandHandler.remove(obj);
            this.drawingObject = null;
            this.previewBounds = null;
            this.previewAnchor = null;
            this.clickCount = 0;
            this.inAction = false;
            this.dragging = false;
            var annotData = {
                offset: { x: boxBounds.x, y: boxBounds.y },
                fontSize: 16,
                fontFamily: 'Helvetica',
                pageNumber: pageIndex + 1,
                width: boxBounds.width,
                height: boxBounds.height,
                borderColor: '#000000',
                borderWidth: 1,
                isLock: false,
                calloutLines: calloutLines,
                lineEndingStyle: 'Open',
                defaultText: 'Type Here'
            };
            this.commandHandler.annotation.isAddedFromUI = true;
            this.commandHandler.annotation.addAnnotation('Callout', annotData);
            this.commandHandler.annotation.isAddedFromUI = false;
            var createdCallout = (this.commandHandler.selectedItems.annotations && this.commandHandler.selectedItems.annotations.length > 0)
                ? this.commandHandler.selectedItems.annotations[0]
                : (this.commandHandler.annotations.length > 0
                    ? this.commandHandler.annotations[this.commandHandler.annotations.length - 1]
                    : undefined);
            if (createdCallout) {
                this.commandHandler.annotation.addAction(pageIndex, null, createdCallout, 'Addition', '', createdCallout, createdCallout);
                this.commandHandler.clearSelection(pageIndex);
                this.commandHandler.select([createdCallout.id], createdCallout.annotationSelectorSettings);
                this.commandHandler.renderSelector(pageIndex, createdCallout.annotationSelectorSettings);
            }
            this.commandHandler.toolbarModule.annotationToolbarModule.primaryToolbar
                .deSelectItem(this.commandHandler.toolbarModule.annotationToolbarModule.calloutEditItem);
            this.endAction();
        }
    };
    /**
     * @private
     * @param {MouseEventArgs} args - mouse-move event arguments
     * @returns {boolean} - Returns true while the callout drawing remains active.
     */
    CalloutDrawingTool.prototype.mouseMove = function (args) {
        _super.prototype.mouseMove.call(this, args);
        if (this.inAction && _ej2_drawings_index__WEBPACK_IMPORTED_MODULE_0__/* .Point */ .bR.equals(this.currentPosition, this.prevPosition) === false) {
            this.dragging = true;
            if (!this.drawingObject && this.clickCount === 1) {
                this.drawingObject = this.commandHandler.add(this.buildInitialNodeElement());
            }
            if (this.drawingObject && this.clickCount === 2) {
                var obj = this.drawingObject;
                var mvZoom = this.pdfViewerBase.getZoomFactor();
                var layout = this.computeCalloutLayout({ x: this.currentPosition.x / mvZoom, y: this.currentPosition.y / mvZoom }, obj.vertexPoints[1]);
                this.previewBounds = layout.bounds;
                this.previewAnchor = layout.anchor;
                obj.vertexPoints[2] = { x: layout.anchor.x, y: layout.anchor.y };
                this.commandHandler.nodePropertyChange(obj, { vertexPoints: obj.vertexPoints });
                this.drawPreviewBox(obj.pageIndex, layout.bounds);
            }
            else if (this.drawingObject) {
                var obj = this.drawingObject;
                var annotationSelectorSettings = (0,_drawing_util__WEBPACK_IMPORTED_MODULE_4__/* .cloneObject */ .h2)(this.commandHandler.annotationSelectorSettings);
                var zoom = this.pdfViewerBase.getZoomFactor();
                this.pdfViewerBase.updateSelector(annotationSelectorSettings, obj.shapeAnnotationType, null, obj.subject);
                var drawingOptions = this.pdfViewerBase.pdfViewer.annotationDrawingOptions;
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(drawingOptions) && (drawingOptions.enableLineAngleConstraints || args.info.shiftKey) &&
                    Number.isInteger(drawingOptions.restrictLineAngleTo) &&
                    drawingOptions.restrictLineAngleTo > 0 &&
                    drawingOptions.restrictLineAngleTo <= 360 && obj.vertexPoints.length >= 2) {
                    var fixedPoint = obj.vertexPoints[obj.vertexPoints.length - 2];
                    var restrictAngle = drawingOptions.restrictLineAngleTo;
                    var currentX = this.currentPosition.x / zoom;
                    var currentY = this.currentPosition.y / zoom;
                    var previousX = this.prevPosition.x / zoom;
                    var previousY = this.prevPosition.y / zoom;
                    var previousPoint = (fixedPoint.x === previousX && fixedPoint.y === previousY)
                        ? { x: currentX, y: currentY }
                        : { x: previousX, y: previousY };
                    var result = this.getSnappedPosition(currentX - fixedPoint.x, currentY - fixedPoint.y, fixedPoint, previousPoint, restrictAngle);
                    obj.vertexPoints[obj.vertexPoints.length - 1].x = result.x;
                    obj.vertexPoints[obj.vertexPoints.length - 1].y = result.y;
                }
                else {
                    obj.vertexPoints[obj.vertexPoints.length - 1].x = this.currentPosition.x / this.pdfViewerBase.getZoomFactor();
                    obj.vertexPoints[obj.vertexPoints.length - 1].y = this.currentPosition.y / this.pdfViewerBase.getZoomFactor();
                }
                this.commandHandler.nodePropertyChange(obj, { vertexPoints: obj.vertexPoints });
            }
        }
        return true;
    };
    /**
     * @private
     * @param {MouseEventArgs} args - mouse-up event arguments
     * @returns {void}
     */
    CalloutDrawingTool.prototype.mouseUp = function (args) {
        _super.prototype.mouseMove.call(this, args);
    };
    /**
     * @private
     * @param {MouseEventArgs} args - mouse-leave event arguments
     * @returns {void}
     */
    CalloutDrawingTool.prototype.mouseLeave = function (args) {
        if (this.drawingObject) {
            this.commandHandler.remove(this.drawingObject);
            this.drawingObject = null;
        }
        this.clearPreview();
        this.previewBounds = null;
        this.previewAnchor = null;
        this.clickCount = 0;
        this.inAction = false;
        this.dragging = false;
        this.endAction();
    };
    /**
     * Draws a dashed preview rectangle using the exact bounds that will be used for the
     * FreeText box created on the 3rd click.
     *
     * @private
     * @param {number} pageIndex - The page index whose annotation canvas should host the preview.
     * @param {object} bounds - Textbox bounds in zoom-normalised units.
     * @returns {void}
     */
    CalloutDrawingTool.prototype.drawPreviewBox = function (pageIndex, bounds) {
        var canvas = this.pdfViewerBase.getAnnotationCanvas('_annotationCanvas_', pageIndex);
        if (!canvas || !canvas.getContext) {
            return;
        }
        var zoom = this.pdfViewerBase.getZoomFactor();
        var ctx = canvas.getContext('2d');
        this.previewCtx = ctx;
        var rect = canvas.getBoundingClientRect();
        var cssWidth = rect.width;
        var cssHeight = rect.height;
        var scaleX = canvas.width / cssWidth;
        var scaleY = canvas.height / cssHeight;
        ctx.save();
        ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = this.commandHandler.drawingObject.strokeColor || '#000000';
        ctx.lineWidth = 1;
        ctx.strokeRect(bounds.x * zoom, bounds.y * zoom, bounds.width * zoom, bounds.height * zoom);
        ctx.restore();
    };
    /**
     * Clears the dashed preview by re-triggering a draw of the page.
     * @private
     * @returns {void}
     */
    CalloutDrawingTool.prototype.clearPreview = function () {
        if (this.drawingObject) {
            var pageIndex = this.drawingObject.pageIndex;
            var canvas = this.pdfViewerBase.getAnnotationCanvas('_annotationCanvas_', pageIndex);
            if (canvas) {
                this.commandHandler.renderDrawing(canvas, pageIndex);
            }
        }
        this.previewCtx = null;
    };
    /**
     * Computes the textbox bounds (centred on the cursor) and the connector anchor on the
     * textbox boundary (Left/Right/Top/Bottom centre) nearest to the knee point.
     * Shared by the mouse-move preview and the third click so both are identical.
     *
     * @private
     * @param {PointModel} cursor - Cursor position (zoom-normalised); the textbox centre.
     * @param {PointModel} knee - The knee point of the callout line.
     * @returns {object} The textbox bounds and the anchor point.
     */
    CalloutDrawingTool.prototype.computeCalloutLayout = function (cursor, knee) {
        var w = 200;
        var h = 40;
        var dx = cursor.x - knee.x;
        var dy = cursor.y - knee.y;
        var anchor;
        if (Math.abs(dx) / (w / 2) >= Math.abs(dy) / (h / 2)) {
            anchor = dx > 0 ? { x: cursor.x - w / 2, y: cursor.y } : { x: cursor.x + w / 2, y: cursor.y };
        }
        else {
            anchor = dy > 0 ? { x: cursor.x, y: cursor.y - h / 2 } : { x: cursor.x, y: cursor.y + h / 2 };
        }
        return { bounds: { x: cursor.x - w / 2, y: cursor.y - h / 2, width: w, height: h }, anchor: anchor };
    };
    /**
     * @private
     * @returns {void}
     */
    CalloutDrawingTool.prototype.endAction = function () {
        _super.prototype.endAction.call(this);
    };
    return CalloutDrawingTool;
}(ToolBase));



/***/ })

}]);