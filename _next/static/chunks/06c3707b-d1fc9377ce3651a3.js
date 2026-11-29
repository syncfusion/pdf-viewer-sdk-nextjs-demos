"use strict";
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[9353],{

/***/ 3978:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* unused harmony export PdfGrid */
/* harmony import */ var _enumerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(71256);
/* harmony import */ var _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(37209);
/* harmony import */ var _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(92995);
/* harmony import */ var _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(46428);
/* harmony import */ var _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(61555);
/* harmony import */ var _annotations_annotation__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(51956);
/* harmony import */ var _pdf_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(2072);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(34483);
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
 * Represents a table structure used to display tabular data in a PDF document.
 *
 * ```typescript
 * // Load an existing PDF document
 * let document: PdfDocument = new PdfDocument(data, password);
 * // Access the first page
 * let page: PdfPage = document.getPage(0);
 * // Create the data source and column mapping
 * let dataSource: object[] = [{ id: '1001', name: 'John' }, { id: '1002', name: 'David' }];
 * let columns: PdfColumnInformation[] = [{ field: 'id', headerText: 'Employee ID', width: 80 }, { field: 'name', headerText: 'Employee Name', width: 120 }];
 * // Create a new PDF grid
 * let grid: PdfGrid = new PdfGrid(dataSource, columns);
 * // Draw the grid on the page
 * let result: PdfGridLayoutResult = grid.draw(page, { x: 10, y: 10, width: 240, height: 160 });
 * // Save the document
 * document.save('output.pdf');
 * // Destroy the document
 * document.destroy();
 * ```
 */
var PdfGrid = /** @class */ (function () {
    function PdfGrid(arg1, arg2, arg3, arg4, arg5) {
        /**
         * Indicates whether this grid was constructed from a data source.
         *
         * @private
         */
        this._isDataSourceGrid = false;
        /**
         * The caller-supplied data-source records for a data-source grid.
         *
         * @private
         */
        this._dataSource = [];
        /**
         * The normalized column descriptors for a data-source grid.
         *
         * @private
         */
        this._columns = [];
        /**
         * The count of currently generated record rows occupying the front of `_records`.
         *
         * @private
         */
        this._generatedRecordCount = 0;
        /**
         * The logical column count.
         *
         * @private
         */
        this._numberOfColumns = 0;
        /**
         * The zero-based column-index to width map, in points.
         *
         * @private
         */
        this._columnWidths = new Map();
        /**
         * The ordered header rows.
         *
         * @private
         */
        this._headers = [];
        /**
         * Controls header rendering on continuation pages. Defaults to true for backward compatibility.
         *
         * @private
         */
        this._repeatHeader = true;
        /**
         * The ordered record rows.
         *
         * @private
         */
        this._records = [];
        /**
         * The grid-level style defaults.
         *
         * @private
         */
        this._style = {};
        /**
         * The internal default cell border, used when no border is resolved from a style.
         *
         * @private
         */
        this._defaultBorder = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfPen */ .Qj({ r: 0, g: 0, b: 0 }, 1);
        /**
         * The internal default cell type.
         *
         * @private
         */
        this._borderType = _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.All;
        /**
         * The internal BorderEdges collection.
         *
         * @private
         */
        this._drawnBorderEdges = new Set();
        /**
         * The internal default text brush, used when no text color is resolved from a style.
         *
         * @private
         */
        this._defaultTextBrush = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfBrush */ .Dc({ r: 0, g: 0, b: 0 });
        /**
         * The internal default cell font, used when no font is resolved from a style.
         *
         * @private
         */
        this._defaultFont = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qr.helvetica, 9);
        /**
         * The internal default cell padding, in points.
         *
         * @private
         */
        this._defaultPadding = { left: 2, right: 2, top: 2, bottom: 2 };
        /**
         * The internal default width used for a column that cannot be resolved from an explicit or distributed width.
         *
         * @private
         */
        this._defaultColumnWidth = 100;
        /**
         * The backing field for the `horizontalOverflow` property.
         *
         * @private
         */
        this._horizontalOverflow = _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridHorizontalOverflowType */ .ng.onePage;
        /** Final physical page produced by a paginating nested grid during the current row render. */
        this._nestedContinuationPage = null;
        /** Y coordinate immediately below the final nested-grid fragment on its physical page. */
        this._nestedContinuationY = 0;
        this._nestedDidContinue = false;
        /**
         * The immutable segment plan: array of segments with column ranges, widths, and metadata.
         * Populated during layout, consumed during rendering. Each segment is immutable after creation.
         *
         * @private
         */
        this._segmentPlan = [];
        if (typeof arg1 === 'number') {
            var rows = arg3;
            var headers = (arg4 && Array.isArray(arg4)) ? arg4 : undefined;
            var options = ((arg4 && !Array.isArray(arg4))
                ? arg4 :
                arg5);
            var style = void 0;
            var builtInStyle = void 0;
            if (options) {
                style = options.style;
                builtInStyle = options.builtInStyle;
            }
            this._constructFromExplicitStructure(arg1, arg2, rows, headers, style, builtInStyle);
        }
        else {
            var style = void 0;
            var builtInStyle = void 0;
            var options = arg3;
            if (options) {
                style = options.style;
                builtInStyle = options.builtInStyle;
            }
            this._constructFromDataSource(arg1, arg2, style, builtInStyle);
        }
    }
    Object.defineProperty(PdfGrid.prototype, "horizontalOverflow", {
        /**
         * Gets or sets how the grid handles horizontal width overflow.
         * The default is `PdfGridHorizontalOverflowType.onePage`.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the first page
         * let page: PdfPage = document.getPage(0);
         * // Create the explicit row and column structure
         * let widths: Map<number, number> = new Map<number, number>([[0, 80], [1, 120], [2, 80], [3, 120]]);
         * let rows: PdfGridRow[] = [{ cells: [{ value: 'A' }, { value: 'B' }, { value: 'C' }, { value: 'D' }] }];
         * // Create a new PDF grid
         * let grid: PdfGrid = new PdfGrid(4, widths, rows);
         * // Set horizontal overflow mode
         * grid.horizontalOverflow = PdfGridHorizontalOverflowType.nextPage;
         * // Draw the grid on the page
         * let result: PdfGridLayoutResult = grid.draw(page, { x: 10, y: 10, width: 150, height: 400 });
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         *
         * @returns {PdfGridHorizontalOverflowType} The current horizontal overflow mode.
         */
        get: function () {
            return this._horizontalOverflow;
        },
        /**
         * Sets how the grid handles horizontal width overflow.
         *
         * @param {PdfGridHorizontalOverflowType} value The horizontal overflow mode to set.
         * @throws {Error} If the value is not a valid `PdfGridHorizontalOverflowType` member.
         */
        set: function (value) {
            if (value === undefined) {
                this._horizontalOverflow = _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridHorizontalOverflowType */ .ng.onePage;
                return;
            }
            if (value === null ||
                typeof value !== 'number' ||
                !Number.isFinite(value) ||
                Math.floor(value) !== value ||
                (value !== _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridHorizontalOverflowType */ .ng.onePage &&
                    value !== _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridHorizontalOverflowType */ .ng.nextPage &&
                    value !== _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridHorizontalOverflowType */ .ng.lastPage)) {
                throw new Error('horizontalOverflow must be a valid PdfGridHorizontalOverflowType member');
            }
            this._horizontalOverflow = value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfGrid.prototype, "dataSource", {
        /**
         * Gets the current source records for a data-source grid.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the first page
         * let page: PdfPage = document.getPage(0);
         * // Create the data source and column mapping
         * let dataSource: object[] = [{ id: '1001', name: 'John' }, { id: '1002', name: 'David' }];
         * let columns: PdfColumnInformation[] = [{ field: 'id', headerText: 'Employee ID', width: 80 }, { field: 'name', headerText: 'Employee Name', width: 120 }];
         * // Create a new PDF grid from the data source
         * let grid: PdfGrid = new PdfGrid(dataSource, columns);
         * // Retrieve the current data source
         * let currentData: object[] = grid.dataSource;
         * // Draw the grid on the page
         * let result: PdfGridLayoutResult = grid.draw(page, { x: 10, y: 10, width: 240, height: 160 });
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         *
         * @returns {object[]} The current array of data-source records.
         */
        get: function () {
            return this._dataSource;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfGrid.prototype, "numberOfColumns", {
        /**
         * Gets the column count for the grid.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the first page
         * let page: PdfPage = document.getPage(0);
         * // Create the explicit row and column structure
         * let widths: Map<number, number> = new Map<number, number>([[0, 80], [1, 120]]);
         * let headers: PdfGridRow[] = [{ cells: [{ value: 'ID' }, { value: 'Name' }] }];
         * let rows: PdfGridRow[] = [{ cells: [{ value: 'E01' }, { value: 'John' }] }];
         * // Create a new PDF grid with 2 columns
         * let grid: PdfGrid = new PdfGrid(2, widths, rows, headers);
         * // Retrieve the column count
         * let columnCount: number = grid.numberOfColumns;
         * // Draw the grid on the page with updated data
         * let result: PdfGridLayoutResult = grid.draw(page, { x: 10, y: 10, width: 240, height: 160 });
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         *
         * @returns {number} The positive finite integer representing the number of columns.
         */
        get: function () {
            return this._numberOfColumns;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfGrid.prototype, "headersCount", {
        /**
         * Gets the number of header rows currently available in the grid.
         *
         * @returns {number} The number of header rows.
         */
        get: function () {
            return this._headers.length;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfGrid.prototype, "recordsCount", {
        /**
         * Gets the number of record rows currently available in the grid.
         * Header rows are not included in this count.
         *
         * @returns {number} The number of record rows.
         */
        get: function () {
            return this._records.length;
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Gets the record row at the specified zero-based index.
     *
     * @param {number} index The zero-based record-row index.
     * @returns {PdfGridRow} The record row at the specified index.
     * @throws {Error} If index is not a finite non-negative integer or is outside the record-row range.
     */
    PdfGrid.prototype.getRow = function (index) {
        this._validateCollectionIndex(index, this._records.length, 'row');
        return this._records[index];
    };
    /**
     * Gets the header row at the specified zero-based index.
     *
     * @param {number} index The zero-based header-row index.
     * @returns {PdfGridRow} The header row at the specified index.
     * @throws {Error} If index is not a finite non-negative integer or is outside the header-row range.
     */
    PdfGrid.prototype.getHeader = function (index) {
        this._validateCollectionIndex(index, this._headers.length, 'header');
        return this._headers[index];
    };
    /**
     * Validates a zero-based row or header index before collection access.
     *
     * @private
     * @param {number} index The caller-supplied index.
     * @param {number} count The number of available items.
     * @param {string} collectionName The collection name used in error messages.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateCollectionIndex = function (index, count, collectionName) {
        if (typeof index !== 'number' || !Number.isFinite(index) || Math.floor(index) !== index) {
            throw new Error(collectionName + " index must be a finite integer; received " + String(index) + ".");
        }
        if (index < 0 || index >= count) {
            var validRange = count > 0 ? "0.." + (count - 1) : 'empty';
            throw new Error(collectionName + " index " + index + " is out of range. Valid range: " + validRange + ".");
        }
    };
    Object.defineProperty(PdfGrid.prototype, "columnWidths", {
        /**
         * Gets the column widths map for the grid.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the first page
         * let page: PdfPage = document.getPage(0);
         * // Create the explicit row and column structure with custom widths
         * let widths: Map<number, number> = new Map<number, number>([[0, 80], [1, 120], [2, 150]]);
         * let headers: PdfGridRow[] = [{ cells: [{ value: 'ID' }, { value: 'Name' }, { value: 'Department' }] }];
         * let rows: PdfGridRow[] = [{ cells: [{ value: 'E01' }, { value: 'John' }, { value: 'Sales' }] }];
         * // Create a new PDF grid with specified column widths
         * let grid: PdfGrid = new PdfGrid(3, widths, rows, headers);
         * // Retrieve the column widths map
         * let columnWidthsMap: Map<number, number> = grid.columnWidths;
         * // Draw the grid on the page
         * let result: PdfGridLayoutResult = grid.draw(page, { x: 10, y: 10, width: 350, height: 160 });
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         *
         * @returns {Map<number, number>} A map of column indices to their widths in points.
         */
        get: function () {
            return this._columnWidths;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfGrid.prototype, "repeatHeader", {
        /**
         * Gets the flag controlling whether header rows repeat on continuation pages.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the first page
         * let page: PdfPage = document.getPage(0);
         * // Create the explicit row and column structure
         * let widths: Map<number, number> = new Map<number, number>([[0, 80], [1, 120]]);
         * let headers: PdfGridRow[] = [{ cells: [{ value: 'Employee ID' }, { value: 'Employee Name' }] }];
         * let rows: PdfGridRow[] = [{ cells: [{ value: 'E01' }, { value: 'John' }] }];
         * // Create a new PDF grid
         * let grid: PdfGrid = new PdfGrid(2, widths, rows, headers);
         * // Check the current repeat header setting (default is true)
         * let repeatsHeaders: boolean = grid.repeatHeader;
         * // Draw the grid on the page
         * let result: PdfGridLayoutResult = grid.draw(page, { x: 10, y: 10, width: 240, height: 160 });
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         *
         * @returns {boolean} True if headers repeat on continuation pages; false if headers appear only on the first page.
         */
        get: function () {
            return this._repeatHeader;
        },
        /**
         * Sets the flag controlling whether header rows repeat on continuation pages.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the first page
         * let page: PdfPage = document.getPage(0);
         * // Create the explicit row and column structure
         * let widths: Map<number, number> = new Map<number, number>([[0, 80], [1, 120]]);
         * let headers: PdfGridRow[] = [{ cells: [{ value: 'Employee ID' }, { value: 'Employee Name' }] }];
         * let rows: PdfGridRow[] = [{ cells: [{ value: 'E01' }, { value: 'John' }] }, { cells: [{ value: 'E02' }, { value: 'Alice' }] }];
         * // Create a new PDF grid
         * let grid: PdfGrid = new PdfGrid(2, widths, rows, headers);
         * // Disable header repetition on continuation pages
         * grid.repeatHeader = false;
         * // Draw the grid with pagination (headers only appear on first page)
         * let result: PdfGridLayoutResult = grid.draw(page, { x: 10, y: 10, width: 240, height: 160 });
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         *
         * @param {boolean} value True to repeat headers on all pages; false to show headers only on the first page.
         * @throws {Error} If the value is not a boolean.
         *
         */
        set: function (value) {
            if (typeof value !== 'boolean') {
                throw new Error('repeatHeader must be a boolean.');
            }
            this._repeatHeader = value;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(PdfGrid.prototype, "style", {
        /**
         * Gets the grid-level style.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the first page
         * let page: PdfPage = document.getPage(0);
         * // Create the explicit row and column structure
         * let widths: Map<number, number> = new Map<number, number>([[0, 80], [1, 120]]);
         * let headers: PdfGridRow[] = [{ cells: [{ value: 'Employee ID' }, { value: 'Employee Name' }] }];
         * let rows: PdfGridRow[] = [{ cells: [{ value: 'E01' }, { value: 'John' }] }];
         * // Create a new PDF grid with grid-level style defaults
         * let gridStyle: PdfGridStyle = { backgroundColor: { r: 240, g: 240, b: 240 }, textColor: { r: 0, g: 0, b: 0 } };
         * let grid: PdfGrid = new PdfGrid(2, widths, rows, headers, {style: gridStyle});
         * // Retrieve the grid-level style defaults
         * let currentStyle: PdfGridStyle = grid.style;
         * // Draw the grid on the page with applied styles
         * let result: PdfGridLayoutResult = grid.draw(page, { x: 10, y: 10, width: 240, height: 160 });
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         *
         * @returns {PdfGridStyle} The grid-level style object containing styling properties.
         */
        get: function () {
            return this._style;
        },
        /**
         * Sets the grid-level style.
         *
         * ```typescript
         * // Load an existing PDF document
         * let document: PdfDocument = new PdfDocument(data, password);
         * // Access the first page
         * let page: PdfPage = document.getPage(0);
         * // Create the explicit row and column structure
         * let widths: Map<number, number> = new Map<number, number>([[0, 80], [1, 120]]);
         * let headers: PdfGridRow[] = [{ cells: [{ value: 'Employee ID' }, { value: 'Employee Name' }] }];
         * let rows: PdfGridRow[] = [{ cells: [{ value: 'E01' }, { value: 'John' }] }, { cells: [{ value: 'E02' }, { value: 'Alice' }] }];
         * // Create a new PDF grid
         * let grid: PdfGrid = new PdfGrid(2, widths, rows, headers);
         * // Define grid-level style with light gray background and black text
         * let newStyle: PdfGridStyle = {
         *     backgroundColor: { r: 240, g: 240, b: 240 },
         *     textColor: { r: 0, g: 0, b: 0 },
         *     font: { size: 10 }
         * };
         * // Set the grid-level style defaults
         * grid.style = newStyle;
         * // Draw the grid on the page with applied style defaults
         * let result: PdfGridLayoutResult = grid.draw(page, { x: 10, y: 10, width: 240, height: 160 });
         * // Save the document
         * document.save('output.pdf');
         * // Destroy the document
         * document.destroy();
         * ```
         *
         * @param {PdfGridStyle} value A style object containing grid-level default styling properties.
         */
        set: function (value) {
            this._style = value ? this._cloneStyle(value) : {};
            this._initializeBorderMode(this._style);
        },
        enumerable: true,
        configurable: true
    });
    PdfGrid.prototype.draw = function (arg1, arg2, arg3) {
        var _this = this;
        var hasSize = 'width' in arg2 && typeof arg2.width === 'number';
        if (arg1 instanceof _pdf_page__WEBPACK_IMPORTED_MODULE_6__/* .PdfPage */ .YO) {
            var firstPage = arg1;
            var layoutFormat = arg3;
            var pageClientSize = firstPage.graphics.clientSize;
            if (hasSize) {
                this._validatePageBounds(arg2, pageClientSize);
            }
            else {
                this._validatePageLocation(arg2, pageClientSize);
            }
            var firstBounds = hasSize ? {
                x: arg2.x,
                y: arg2.y,
                width: Math.min(arg2.width, pageClientSize.width - arg2.x),
                height: arg2.height
            } : {
                x: arg2.x,
                y: arg2.y,
                width: pageClientSize.width - arg2.x,
                height: pageClientSize.height - arg2.y
            };
            var sourceRows_1 = this._headers.concat(this._records);
            this._validateNestedGridTree();
            this._validateNestedGridSpanPositions(sourceRows_1, this._numberOfColumns);
            this._validateAllPadding(sourceRows_1);
            this._validateAllSpacing();
            this._validateRowHeights(sourceRows_1);
            this._validateCellLinks(sourceRows_1);
            var columnWidths_1 = this._resolveColumnWidths(firstBounds.width);
            var segments = this._computeSegments(columnWidths_1, firstBounds.width);
            this._buildSegmentPlan(segments);
            var descriptor = (typeof this._builtInStyle === 'number')
                ? this._resolveBuiltInDescriptor(this._builtInStyle)
                : null;
            var layoutType = layoutFormat ? layoutFormat.layout : _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutType */ .vO.paginate;
            if (layoutType === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutType */ .vO.onePage && this._segmentPlan.length > 1) {
                throw new Error('PdfGrid: PdfLayoutType.onePage cannot be combined with horizontalOverflow mode');
            }
            var lastOccupied = { x: firstBounds.x, y: firstBounds.y, width: 0, height: 0 };
            var lastPage = firstPage;
            var remainingRows = void 0;
            var headerCount_1 = this._headers.length;
            var allRows = this._prepareRowsForPagination(sourceRows_1, firstBounds.height, layoutFormat, columnWidths_1, descriptor);
            var rowHeights = this._computeRowHeights(allRows, columnWidths_1, descriptor);
            var firstPageHeaderHeight = this._headers.length > 0
                ? rowHeights.slice(0, this._headers.length)
                    .reduce(function (sum, height) { return sum + height; }, 0)
                : 0;
            var firstPageRecordCapacity = Math.max(firstBounds.height - firstPageHeaderHeight, 4);
            for (var ri = this._headers.length; ri < allRows.length; ri++) {
                var paginatingChild = allRows[ri].cells.some(function (cell) {
                    return cell.value instanceof PdfGrid &&
                        !!(cell.style && cell.style.nestedGrid && cell.style.nestedGrid.allowPagination === true);
                });
                if (paginatingChild && rowHeights[ri] > firstPageRecordCapacity) {
                    rowHeights[ri] = firstPageRecordCapacity;
                }
            }
            var nonPaginatedRows = this._detectNonPaginatedNestedRows(allRows);
            var hasPaginatingNestedRows = allRows.some(function (row, rowIndex) {
                return rowIndex >= headerCount_1 && row.cells.some(function (cell) {
                    return cell.value instanceof PdfGrid &&
                        !!(cell.style && cell.style.nestedGrid &&
                            cell.style.nestedGrid.allowPagination === true);
                });
            });
            var isNextPageMode = layoutType !== _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutType */ .vO.onePage &&
                ((this._horizontalOverflow === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridHorizontalOverflowType */ .ng.nextPage &&
                    this._segmentPlan.length > 1) ||
                    (this._segmentPlan.length === 1 && hasPaginatingNestedRows));
            if (isNextPageMode) {
                var nextPageOwner = firstPage;
                var nextPageDocument = nextPageOwner._crossReference._document;
                var repeatedHeaderHeight = this._repeatHeader && headerCount_1 > 0
                    ? rowHeights.slice(0, headerCount_1)
                        .reduce(function (sum, height) { return sum + height; }, 0)
                    : 0;
                var paginateBoundsHeight = layoutFormat && layoutFormat._boundSet &&
                    layoutFormat._paginateBounds
                    ? layoutFormat._paginateBounds.height
                    : -1;
                var segmentRenderWidths = this._segmentPlan.map(function (segment) {
                    var widths = new Array(_this._numberOfColumns).fill(0);
                    for (var columnIndex = segment.startCol; columnIndex < segment.endCol; columnIndex++) {
                        widths[columnIndex] = columnWidths_1[columnIndex];
                    }
                    return widths;
                });
                var nextOutputPageIndex = firstPage._pageIndex;
                var bandStartRow = headerCount_1;
                var bandIndex = 0;
                var resumePage = null;
                var resumeY = 0;
                while (bandStartRow < allRows.length) {
                    var firstBand = bandIndex === 0;
                    var referencePage = firstBand
                        ? firstPage
                        : nextPageDocument.getPage(Math.max(nextOutputPageIndex, 0));
                    var referenceClientHeight = referencePage.graphics.clientSize.height;
                    var pageHeight = firstBand
                        ? firstBounds.height
                        : paginateBoundsHeight > 0
                            ? Math.min(paginateBoundsHeight, referenceClientHeight)
                            : referenceClientHeight;
                    var resumedBand = resumePage !== null;
                    var bandHeaderHeight = resumedBand ? 0 : repeatedHeaderHeight;
                    var bodyCapacity = resumedBand
                        ? Math.max(referenceClientHeight - resumeY, 0)
                        : Math.max(pageHeight - bandHeaderHeight, 0);
                    var bandEndRow = bandStartRow;
                    var bandBodyHeight = 0;
                    while (bandEndRow < allRows.length &&
                        bandBodyHeight + rowHeights[bandEndRow] <= bodyCapacity + 1e-6) {
                        var bandRow = allRows[bandEndRow];
                        var rowHasPaginatingChild = bandRow.cells.some(function (cell) {
                            return cell.value instanceof PdfGrid &&
                                !!(cell.style && cell.style.nestedGrid &&
                                    cell.style.nestedGrid.allowPagination === true);
                        });
                        bandBodyHeight += rowHeights[bandEndRow];
                        bandEndRow++;
                        if (rowHasPaginatingChild) {
                            break;
                        }
                    }
                    if (bandEndRow === bandStartRow) {
                        throw new Error("PdfGrid no-progress detected: row " + bandStartRow + " " +
                            ("(height " + rowHeights[bandStartRow] + ") cannot fit within ") +
                            ("nextPage body height " + bodyCapacity + "."));
                    }
                    for (var segmentIndex = 0; segmentIndex < this._segmentPlan.length; segmentIndex++) {
                        var segment = this._segmentPlan[segmentIndex];
                        var renderPage = void 0;
                        var useNestedRemainder = segmentIndex === 0 && resumePage !== null;
                        if (useNestedRemainder) {
                            renderPage = resumePage;
                            nextOutputPageIndex = renderPage._pageIndex;
                        }
                        else if (bandIndex === 0 && segmentIndex === 0) {
                            renderPage = firstPage;
                        }
                        else {
                            nextOutputPageIndex++;
                            renderPage = nextOutputPageIndex < nextPageDocument.pageCount
                                ? nextPageDocument.getPage(nextOutputPageIndex)
                                : nextPageDocument.addPage();
                        }
                        var pageCountBeforeRender = nextPageDocument.pageCount;
                        var originX = useNestedRemainder
                            ? firstBounds.x
                            : bandIndex === 0 && segmentIndex === 0
                                ? firstBounds.x
                                : 0;
                        var originY = useNestedRemainder
                            ? resumeY
                            : bandIndex === 0 && segmentIndex === 0
                                ? firstBounds.y
                                : 0;
                        if (useNestedRemainder) {
                            resumePage = null;
                            resumeY = 0;
                        }
                        this._nestedContinuationPage = null;
                        this._nestedContinuationY = 0;
                        this._nestedDidContinue = false;
                        var renderWidths = segmentRenderWidths[segmentIndex];
                        var headerOccupiedBounds = void 0;
                        if (this._repeatHeader && headerCount_1 > 0 && !useNestedRemainder) {
                            var headerOccupied = allRows.map(function () {
                                return new Array(_this._numberOfColumns).fill(false);
                            });
                            headerOccupiedBounds = this._renderSlice(renderPage.graphics, {
                                x: originX,
                                y: originY,
                                width: segment.width,
                                height: bandHeaderHeight
                            }, allRows, 0, headerCount_1, renderWidths, rowHeights, descriptor, headerOccupied, renderPage);
                        }
                        var bodyOccupied = allRows.map(function () {
                            return new Array(_this._numberOfColumns).fill(false);
                        });
                        var bodyOccupiedBounds = this._renderSlice(renderPage.graphics, {
                            x: originX,
                            y: originY + bandHeaderHeight,
                            width: segment.width,
                            height: bandBodyHeight
                        }, allRows, bandStartRow, bandEndRow, renderWidths, rowHeights, descriptor, bodyOccupied, renderPage);
                        if (headerOccupiedBounds) {
                            var top_1 = Math.min(headerOccupiedBounds.y, bodyOccupiedBounds.y);
                            var bottom = Math.max(headerOccupiedBounds.y + headerOccupiedBounds.height, bodyOccupiedBounds.y + bodyOccupiedBounds.height);
                            lastOccupied = {
                                x: bodyOccupiedBounds.x,
                                y: top_1,
                                width: bodyOccupiedBounds.width,
                                height: Math.max(bottom - top_1, 0)
                            };
                        }
                        else {
                            lastOccupied = bodyOccupiedBounds;
                        }
                        if (this._nestedContinuationPage !== null && this._nestedDidContinue) {
                            lastPage = this._nestedContinuationPage;
                            nextOutputPageIndex = lastPage._pageIndex;
                            var continuationClientHeight = lastPage.graphics.clientSize.height;
                            var nextRowHeight = bandEndRow < allRows.length
                                ? rowHeights[bandEndRow]
                                : 0;
                            var remainingHeight = Math.max(continuationClientHeight - this._nestedContinuationY, 0);
                            if (bandEndRow < allRows.length &&
                                nextRowHeight <= remainingHeight + 1e-6) {
                                resumePage = lastPage;
                                resumeY = this._nestedContinuationY;
                            }
                        }
                        else if (nextPageDocument.pageCount > pageCountBeforeRender) {
                            nextOutputPageIndex = nextPageDocument.pageCount - 1;
                            lastPage = nextPageDocument.getPage(nextOutputPageIndex);
                        }
                        else {
                            lastPage = renderPage;
                            nextOutputPageIndex = renderPage._pageIndex;
                        }
                    }
                    bandStartRow = bandEndRow;
                    bandIndex++;
                }
            }
            else {
                for (var segIdx = 0; segIdx < this._segmentPlan.length; segIdx++) {
                    var segPlan = this._segmentPlan[segIdx];
                    var segColumnWidths = columnWidths_1.slice(segPlan.startCol, segPlan.endCol);
                    var segRenderWidths = new Array(this._numberOfColumns).fill(0);
                    for (var ci = segPlan.startCol; ci < segPlan.endCol; ci++) {
                        segRenderWidths[ci] = columnWidths_1[ci];
                    }
                    var segFirstPage = void 0;
                    var segFirstBounds = void 0;
                    if (segIdx === 0) {
                        segFirstPage = firstPage;
                        segFirstBounds = { x: firstBounds.x, y: firstBounds.y, width: segPlan.width, height: firstBounds.height };
                    }
                    else {
                        var segDoc = lastPage;
                        var segLastPageIndex = lastPage._pageIndex;
                        var segDocument = segDoc._crossReference._document;
                        var segNextPageIndex = segLastPageIndex + 1;
                        var segNextPageExists = segNextPageIndex < segDocument.pageCount;
                        segFirstPage = segNextPageExists ? segDocument.getPage(segNextPageIndex) : segDocument.addPage();
                        var segPageClientSize = segFirstPage.graphics.clientSize;
                        segFirstBounds = {
                            x: 0, y: 0,
                            width: segPlan.width,
                            height: segPageClientSize.height
                        };
                    }
                    var slices = this._computeLayout(segFirstPage, segFirstBounds, layoutFormat, segColumnWidths, rowHeights, nonPaginatedRows);
                    if (layoutType === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutType */ .vO.onePage && slices.length > 0) {
                        var slice = slices[0];
                        var occupied = allRows.map(function () {
                            return new Array(_this._numberOfColumns).fill(false);
                        });
                        lastOccupied = this._renderSlice(segFirstPage.graphics, slice.drawBounds, allRows, slice.startRow, slice.endRow, segRenderWidths, rowHeights, descriptor, occupied, segFirstPage);
                        lastPage = segFirstPage;
                        var firstUnrenderedRecord = Math.max(slice.endRow, headerCount_1);
                        if (firstUnrenderedRecord < allRows.length) {
                            remainingRows = allRows.slice(firstUnrenderedRecord).slice();
                        }
                    }
                    else {
                        var occupied = allRows.map(function () {
                            return new Array(_this._numberOfColumns).fill(false);
                        });
                        for (var si = 0; si < slices.length; si++) {
                            var slice = slices[si];
                            var repeatedHeaderOccupied = void 0;
                            if (slice.repeatHeaderCount > 0) {
                                var repeatHeaderHeight = rowHeights.slice(0, slice.repeatHeaderCount)
                                    .reduce(function (s, h) { return s + h; }, 0);
                                var headerBounds = {
                                    x: slice.drawBounds.x, y: 0,
                                    width: slice.drawBounds.width, height: repeatHeaderHeight
                                };
                                var headerOccupied = allRows.map(function () {
                                    return new Array(_this._numberOfColumns).fill(false);
                                });
                                repeatedHeaderOccupied = this._renderSlice(slice.page.graphics, headerBounds, allRows, 0, slice.repeatHeaderCount, segRenderWidths, rowHeights, descriptor, headerOccupied, slice.page);
                            }
                            var sliceOccupied = this._renderSlice(slice.page.graphics, slice.drawBounds, allRows, slice.startRow, slice.endRow, segRenderWidths, rowHeights, descriptor, occupied, slice.page);
                            if (repeatedHeaderOccupied !== undefined) {
                                var mergedTop = Math.min(repeatedHeaderOccupied.y, sliceOccupied.y);
                                var mergedBottom = Math.max(repeatedHeaderOccupied.y + repeatedHeaderOccupied.height, sliceOccupied.y + sliceOccupied.height);
                                lastOccupied = {
                                    x: sliceOccupied.x, y: mergedTop,
                                    width: sliceOccupied.width,
                                    height: Math.max(mergedBottom - mergedTop, 0)
                                };
                            }
                            else {
                                lastOccupied = sliceOccupied;
                            }
                            lastPage = slice.page;
                        }
                    }
                }
            }
            var resultDocumentOwner = firstPage;
            var resultDocument = resultDocumentOwner._crossReference._document;
            if (resultDocument.pageCount > 0) {
                lastPage = resultDocument.getPage(resultDocument.pageCount - 1);
            }
            var result = remainingRows !== undefined
                ? { page: lastPage, bounds: lastOccupied, remainingResult: remainingRows }
                : { page: lastPage, bounds: lastOccupied };
            return result;
        }
        var graphics = arg1;
        var graphicsBounds;
        if (hasSize) {
            this._validateGraphicsBounds(arg2);
            graphicsBounds = arg2;
        }
        else {
            this._validateGraphicsLocation(arg2);
            var loc = arg2;
            var clientSize = graphics.clientSize;
            var availableWidth = Math.max(clientSize.width - loc.x, 0);
            var availableHeight = Math.max(clientSize.height - loc.y, 0);
            graphicsBounds = { x: loc.x, y: loc.y, width: availableWidth, height: availableHeight };
        }
        this._validateNestedGridTree();
        var sourceRows = this._headers.concat(this._records);
        this._validateNestedGridSpanPositions(sourceRows, this._numberOfColumns);
        if (this._horizontalOverflow !== _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridHorizontalOverflowType */ .ng.onePage) {
            var gColWidths = this._resolveColumnWidths(graphicsBounds.width);
            var gSegments = this._computeSegments(gColWidths, graphicsBounds.width);
            if (gSegments.length > 1) {
                throw new Error('PdfGrid: The graphics-based draw overload cannot produce horizontal page continuation.');
            }
        }
        var totalGridHeight = this._computeTotalGridHeight(graphicsBounds.width);
        if (totalGridHeight > graphicsBounds.height) {
            throw new Error("PdfGrid does not fit within the supplied graphics bounds. Required height: " + totalGridHeight + ", available height: " + graphicsBounds.height + ".");
        }
        this._layoutAndRender(graphics, graphicsBounds);
    };
    /**
     * Validates and appends one record row to the grid.
     *
     * ```typescript
     * // Create a new PDF document.
     * const document = new PdfDocument();
     * // Add a new page to the document.
     * const page = document.pages.add();
     * // Define column widths for the grid.
     * const columnWidths = new Map<number, number>([[0, 100], [1, 100]]);
     * // Create a new PDF grid with 2 columns.
     * const grid = new PdfGrid(2, columnWidths, []);
     * // Add header row to the grid.
     * grid.addHeader({ cells: [{ value: 'ID' }, { value: 'Name' }] });
     * // Add the first data row using addRow method.
     * grid.addRow({ cells: [{ value: '1001' }, { value: 'John' }] });
     * // Add the second data row using addRow method.
     * grid.addRow({ cells: [{ value: '1002' }, { value: 'Jane' }] });
     * // Add the third data row using addRow method.
     * grid.addRow({ cells: [{ value: '1003' }, { value: 'Michael' }] });
     * // Draw the grid on the page within the specified bounds.
     * grid.draw(page, { x: 50, y: 50, width: 200, height: 400 });
     * // Save the document.
     * document.save('grid.pdf');
     * // Destroy the document.
     * document.destroy();
     * ```
     *
     * @param {PdfGridRow} gridRow The record row to append.
     * @returns {void} Nothing.
     * @throws {Error} If gridRow validation fails.
     *
     */
    PdfGrid.prototype.addRow = function (gridRow) {
        this._validateRow(gridRow);
        this._records.push(this._cloneRow(gridRow));
    };
    /**
     * Adds a header row to the grid.
     *
     * ```typescript
     * // Create a new PDF document.
     * const document = new PdfDocument();
     * // Add a new page to the document.
     * const page = document.pages.add();
     * // Define column widths for the grid.
     * const columnWidths = new Map<number, number>([[0, 100], [1, 100]]);
     * // Create a new PDF grid with 2 columns.
     * const grid = new PdfGrid(2, columnWidths, []);
     * // Add header row to the grid.
     * grid.addHeader({ cells: [{ value: 'ID' }, { value: 'Name' }] });
     * // Add the first data row using addRow method.
     * grid.addRow({ cells: [{ value: '1001' }, { value: 'John' }] });
     * // Add the second data row using addRow method.
     * grid.addRow({ cells: [{ value: '1002' }, { value: 'Jane' }] });
     * // Add the third data row using addRow method.
     * grid.addRow({ cells: [{ value: '1003' }, { value: 'Michael' }] });
     * // Draw the grid on the page within the specified bounds.
     * grid.draw(page, { x: 50, y: 50, width: 200, height: 400 });
     * // Save the document.
     * document.save('grid.pdf');
     * // Destroy the document.
     * document.destroy();
     * ```
     *
     * @param {PdfGridRow} gridRow Header row to add.
     * @returns {void}
     * @throws {Error} Throws if the row is invalid or its cell count does not match `numberOfColumns`.
     */
    PdfGrid.prototype.addHeader = function (gridRow) {
        this._validateRow(gridRow);
        this._headers.push(this._cloneRow(gridRow));
    };
    /**
     * Constructs the internal model from a data source and column mapping.
     *
     * @private
     * @param {object[]} dataSource The caller-supplied data-source records.
     * @param {PdfColumnInformation[]} columns The caller-supplied column descriptors.
     * @param {PdfGridStyle} style The optional caller-supplied grid-level style.
     * @param {PdfGridBuiltinStyle} builtInStyle The optional caller-supplied built-in style.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._constructFromDataSource = function (dataSource, columns, style, builtInStyle) {
        var _this = this;
        if (!Array.isArray(dataSource)) {
            throw new Error('dataSource must be an array.');
        }
        if (!Array.isArray(columns) || columns.length === 0) {
            throw new Error('columns must be a non-empty array.');
        }
        this._validateBuiltInStyle(builtInStyle);
        this._validateColumnFields(columns);
        this._isDataSourceGrid = true;
        this._dataSource = dataSource.slice();
        this._columns = columns.map(function (column) {
            return {
                field: column.field, headerText: column.headerText, width: column.width,
                style: column.style ? _this._cloneStyle(column.style) : undefined
            };
        });
        this._numberOfColumns = columns.length;
        this._columnWidths = new Map();
        this._columns.forEach(function (column, index) {
            if (typeof column.width === 'number') {
                _this._columnWidths.set(index, column.width);
            }
        });
        this._style = style ? this._cloneStyle(style) : {};
        this._initializeBorderMode(this._style);
        this._builtInStyle = builtInStyle;
        this._headers = [this._buildGeneratedHeaderRow()];
        this._records = this._dataSource.map(function (record) { return _this._buildGeneratedRecordRow(record); });
        this._generatedRecordCount = this._records.length;
    };
    /**
     * Validates that `builtInStyle`, when supplied, is a finite integer in the inclusive range [0, 104].
     * Throws before any model mutation when the value is out of range or has an invalid type.
     *
     * @private
     * @param {PdfGridBuiltinStyle} value The caller-supplied built-in style value.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateBuiltInStyle = function (value) {
        if (typeof value === 'undefined') {
            return;
        }
        if (typeof value !== 'number' || !Number.isFinite(value) || Math.floor(value) !== value || value < 0 || value > 104) {
            throw new Error('builtInStyle must be a finite integer in the range 0–104 (PdfGridBuiltinStyle).');
        }
    };
    /**
     * Returns the resolved visual descriptor for the given built-in style value.
     * Each family maps to a deterministic border color, border width, header background, and band background.
     *
     * @private
     * @param {PdfGridBuiltinStyle} style The validated built-in style value (0–104).
     * @returns {_PdfBuiltInDescriptor} The resolved descriptor.
     */
    PdfGrid.prototype._resolveBuiltInDescriptor = function (style) {
        var black = { r: 0, g: 0, b: 0 };
        var white = { r: 255, g: 255, b: 255 };
        var gray127 = { r: 127, g: 127, b: 127 };
        var gray153 = { r: 153, g: 153, b: 153 };
        var gray191 = { r: 191, g: 191, b: 191 };
        var gray204 = { r: 204, g: 204, b: 204 };
        var gray242 = { r: 242, g: 242, b: 242 };
        var medium = [
            { r: 156, g: 194, b: 229 }, { r: 244, g: 176, b: 131 }, { r: 201, g: 201, b: 201 },
            { r: 255, g: 217, b: 102 }, { r: 142, g: 170, b: 219 }, { r: 168, g: 208, b: 141 }
        ];
        var pale = [
            { r: 222, g: 234, b: 246 }, { r: 251, g: 228, b: 213 }, { r: 237, g: 237, b: 237 },
            { r: 255, g: 242, b: 204 }, { r: 217, g: 226, b: 243 }, { r: 226, g: 239, b: 217 }
        ];
        var light = [
            { r: 189, g: 214, b: 238 }, { r: 247, g: 202, b: 172 }, { r: 219, g: 219, b: 219 },
            { r: 255, g: 229, b: 153 }, { r: 180, g: 198, b: 231 }, { r: 192, g: 224, b: 179 }
        ];
        var accent = [
            { r: 91, g: 155, b: 213 }, { r: 237, g: 125, b: 49 }, { r: 165, g: 165, b: 165 },
            { r: 255, g: 192, b: 0 }, { r: 68, g: 114, b: 196 }, { r: 112, g: 173, b: 71 }
        ];
        var darkAccent = [
            { r: 46, g: 116, b: 181 }, { r: 196, g: 89, b: 17 }, { r: 123, g: 123, b: 123 },
            { r: 191, g: 143, b: 0 }, { r: 47, g: 84, b: 150 }, { r: 83, g: 129, b: 53 }
        ];
        var descriptor = function (borderColor, borderWidth, headerBackground, // eslint-disable-line
        bandBackground, headerTextColor, bodyBackground, bodyTextColor) {
            if (headerTextColor === void 0) { headerTextColor = null; }
            if (bodyBackground === void 0) { bodyBackground = null; }
            if (bodyTextColor === void 0) { bodyTextColor = null; }
            var result = {
                borderColor: borderColor, borderWidth: borderWidth, headerBackground: headerBackground, bandBackground: bandBackground,
                headerTextColor: headerTextColor, bodyBackground: bodyBackground, bodyTextColor: bodyTextColor
            };
            return result;
        };
        if (style === 0) {
            return descriptor(gray191, 0.5, null, gray242);
        }
        if (style === 1) {
            return descriptor(gray127, 0.5, null, null);
        }
        if (style === 2) {
            return descriptor(gray127, 0.5, gray242, gray242);
        }
        if (style === 3) {
            return descriptor(white, 0, null, gray242);
        }
        if (style === 4) {
            return descriptor(gray127, 0.5, gray242, gray242);
        }
        if (style >= 5 && style <= 53) {
            var family = Math.floor((style - 5) / 7) + 1;
            var variant = (style - 5) % 7;
            if (variant === 0) {
                if (family === 1) {
                    return descriptor(gray153, 0.5, null, null);
                }
                if (family === 2) {
                    return descriptor(white, 0.5, null, gray204);
                }
                if (family === 3) {
                    return descriptor(gray153, 0.5, gray153, gray204);
                }
                if (family === 4) {
                    return descriptor(gray153, 0.5, black, gray204, white);
                }
                if (family === 5) {
                    return descriptor(white, 0.5, black, gray153, white, gray204);
                }
                return descriptor(gray204, 0.5, white, gray204, black);
            }
            var index = variant - 1;
            if (family === 1) {
                return descriptor(light[index], 0.5, null, null);
            }
            if (family === 2) {
                return descriptor(medium[index], 0.5, null, pale[index]);
            }
            if (family === 3) {
                return descriptor(medium[index], 0.5, medium[index], pale[index]);
            }
            if (family === 4) {
                return descriptor(medium[index], 0.5, accent[index], pale[index], white);
            }
            if (family === 5) {
                return descriptor(white, 0.5, accent[index], light[index], white, pale[index]);
            }
            return descriptor(medium[index], 0.5, white, pale[index], darkAccent[index], null, darkAccent[index]);
        }
        if (style >= 54 && style <= 102) {
            var family = Math.floor((style - 54) / 7) + 1;
            var variant = (style - 54) % 7;
            if (variant === 0) {
                if (family === 1) {
                    return descriptor(gray204, 0.5, white, gray204);
                }
                if (family === 2) {
                    return descriptor(black, 0.5, null, gray204);
                }
                if (family === 3) {
                    return descriptor(black, 0.5, black, null, white);
                }
                if (family === 5) {
                    return descriptor(white, 0.5, black, black, white, black, white);
                }
                if (family === 6) {
                    return descriptor(black, 0.5, white, gray204, black);
                }
                if (family === 7) {
                    return descriptor(black, 0.5, white, gray204, black);
                }
                return descriptor(white, 0.5, black, gray204, white);
            }
            var index = variant - 1;
            if (family === 1) {
                return descriptor(medium[index], 0.5, white, pale[index]);
            }
            if (family === 2) {
                return descriptor(medium[index], 0.5, null, pale[index]);
            }
            if (family === 3) {
                return descriptor(accent[index], 0.5, accent[index], null, white);
            }
            if (family === 5) {
                return descriptor(white, 0.5, accent[index], accent[index], white, accent[index], white);
            }
            if (family === 4) {
                return descriptor(medium[index], 0.5, accent[index], pale[index], white);
            }
            if (family === 6) {
                return descriptor(darkAccent[index], 0.5, white, pale[index], darkAccent[index]);
            }
            return descriptor(darkAccent[index], 0.5, white, pale[index], darkAccent[index]);
        }
        if (style === 103) {
            return descriptor(gray191, 0.5, null, null);
        }
        return descriptor(black, 0.5, null, null);
    };
    /**
     * Resolves the Word-compatible border, banding and alignment rules for the grid's built-in style.
     *
     * @private
     * @param {PdfGridBuiltinStyle} style The validated built-in style value.
     * @returns {_PdfBuiltInRules} The rules, or null when the style needs no rule-based behavior.
     */
    PdfGrid.prototype._resolveBuiltInRules = function (style) {
        var black = { r: 0, g: 0, b: 0 };
        var white = { r: 255, g: 255, b: 255 };
        var accent = [
            { r: 91, g: 155, b: 213 }, { r: 237, g: 125, b: 49 }, { r: 165, g: 165, b: 165 },
            { r: 255, g: 192, b: 0 }, { r: 68, g: 114, b: 196 }, { r: 112, g: 173, b: 71 }
        ];
        var darkAccentColors = [
            { r: 46, g: 116, b: 181 }, { r: 196, g: 89, b: 17 }, { r: 123, g: 123, b: 123 },
            { r: 191, g: 143, b: 0 }, { r: 47, g: 84, b: 150 }, { r: 83, g: 129, b: 53 }
        ];
        var make = function (values) { return (__assign({ customBorders: false, top: false, bottom: false, left: false, right: false, insideHorizontal: false, insideVertical: false, headerBottom: false, firstColumnRight: false, headerOnlyBottom: false, headerBottomColor: null, headerBottomWidth: 0, bandOdd: false, firstColumnBackground: null, firstColumnTextColor: null, firstColumnNoBand: false, firstColumnRightAlign: false, headerBold: false, noHeaderVertical: false, firstColumnNoHorizontal: false, leftColor: null }, values)); };
        var allBorders = {
            customBorders: true, top: true, bottom: true, left: true, right: true,
            insideHorizontal: true, insideVertical: true, headerBottom: true, firstColumnRight: true
        };
        var horizontal = {
            customBorders: true, top: true, bottom: true, insideHorizontal: true, headerBottom: true
        };
        if (style === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBuiltinStyle */ .FY.plainTable1 || style === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBuiltinStyle */ .FY.plainTable4) {
            return make({ bandOdd: true });
        }
        if (style === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBuiltinStyle */ .FY.plainTable3) {
            return make({ customBorders: true, headerBottom: true, firstColumnRight: true });
        }
        if (style === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBuiltinStyle */ .FY.plainTable5) {
            return make({ customBorders: true, headerBottom: true, firstColumnRight: true,
                headerBold: true, firstColumnRightAlign: true, noHeaderVertical: true });
        }
        if (style >= 5 && style <= 53) {
            var family = Math.floor((style - 5) / 7) + 1;
            var variant = (style - 5) % 7;
            var color = variant === 0 ? black : accent[variant - 1];
            if (family === 1) {
                return make(__assign({}, allBorders, { headerBottomColor: color, headerBottomWidth: 1 }));
            }
            if (family === 2) {
                return make(__assign({}, allBorders, { left: false, right: false, headerOnlyBottom: true, bandOdd: true }));
            }
            if (family === 3 || family === 7) {
                return make(__assign({}, allBorders, { left: false, headerOnlyBottom: true, firstColumnRightAlign: true, firstColumnNoHorizontal: family === 3 }));
            }
            if (family === 4) {
                return make({ bandOdd: true });
            }
            if (family === 5) {
                return make({ bandOdd: true, firstColumnBackground: color, firstColumnTextColor: white });
            }
            return make({ bandOdd: true });
        }
        if (style >= 54 && style <= 102) {
            var family = Math.floor((style - 54) / 7) + 1;
            if (family === 1) {
                return make({ customBorders: true, headerBottom: true });
            }
            if (family === 2) {
                return make(__assign({}, horizontal, { bandOdd: true }));
            }
            if (family === 3) {
                return make(__assign({}, horizontal, { left: true, right: true }));
            }
            if (family === 4) {
                return make(__assign({}, horizontal, { left: true, right: true, bandOdd: true }));
            }
            if (family === 5) {
                var variant5 = (style - 54) % 7;
                return make(__assign({}, horizontal, { left: true, firstColumnRight: true, leftColor: variant5 === 0 ? black : accent[variant5 - 1] }));
            }
            if (family === 6) {
                return make({ customBorders: true, top: true, headerBottom: true, bottom: true, bandOdd: true });
            }
            return make({ customBorders: true, firstColumnRight: true, bandOdd: true, firstColumnRightAlign: true,
                firstColumnNoBand: true, leftColor: style === 96 ? black : darkAccentColors[style - 97] });
        }
        return null;
    };
    /**
     * Returns the built-in rules of this grid, or null when no built-in style is applied.
     *
     * @private
     * @returns {_PdfBuiltInRules} The rules or null.
     */
    PdfGrid.prototype._getBuiltInRules = function () {
        return (typeof this._builtInStyle === 'number') ? this._resolveBuiltInRules(this._builtInStyle) : null;
    };
    /**
     * Determines whether a data row receives the banded fill of the built-in style.
     *
     * @private
     * @param {number} rowIndex The row index within header and body rows.
     * @param {number} headerCount The number of header rows.
     * @param {boolean} isHeader Indicates whether the row is a header row.
     * @returns {boolean} True when the row is banded.
     */
    PdfGrid.prototype._isBuiltInBandedRow = function (rowIndex, headerCount, isHeader) {
        if (isHeader) {
            return false;
        }
        var rules = this._getBuiltInRules();
        return (rowIndex - headerCount) % 2 === (rules && rules.bandOdd ? 0 : 1);
    };
    /**
     * Resolves the font, brush and horizontal alignment used to draw a cell's text, including built-in style rules.
     *
     * @private
     * @param {PdfTextProperties} textProperties The merged text properties of the cell.
     * @param {boolean} isHeader Indicates whether the cell is in a header row.
     * @param {number} colIndex The column index of the cell.
     * @param {_PdfBuiltInDescriptor} descriptor The built-in style descriptor or null.
     * @returns {object} The font, brush and alignment.
     */
    PdfGrid.prototype._resolveBuiltInText = function (textProperties, isHeader, colIndex, descriptor) {
        var rules = this._getBuiltInRules();
        var extra = descriptor;
        var font = textProperties.font || this._defaultFont;
        if (!textProperties.font && isHeader && rules && rules.headerBold) {
            font = new _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_1__/* .PdfStandardFont */ .p(_fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontFamily */ .Qr.helvetica, 9, _fonts_pdf_standard_font__WEBPACK_IMPORTED_MODULE_1__/* .PdfFontStyle */ .xK.bold);
        }
        var color = null;
        if (isHeader && descriptor !== null && descriptor.headerTextColor !== null) {
            color = descriptor.headerTextColor;
        }
        else if (!isHeader && colIndex === 0 && rules && rules.firstColumnTextColor) {
            color = rules.firstColumnTextColor;
        }
        else if (!isHeader && extra && extra.bodyTextColor) {
            color = extra.bodyTextColor;
        }
        var brush = textProperties.color || (color ? new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfBrush */ .Dc(color) : null) || this._defaultTextBrush;
        var alignment = this._mapHorizontalAlignment(textProperties.horizontalAlignment);
        if (typeof textProperties.horizontalAlignment === 'undefined' && !isHeader && colIndex === 0 &&
            rules && rules.firstColumnRightAlign) {
            alignment = _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfTextAlignment */ .P4.right;
        }
        return { font: font, brush: brush, alignment: alignment };
    };
    /**
     * Validates a single cell value. Accepts string, boolean, null, undefined, finite number, and PdfImage.
     * Rejects non-finite numbers (NaN, ±Infinity), plain objects, functions, symbols, and cyclic values.
     *
     * @private
     * @param {any} value The cell value to validate.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateCellValue = function (value) {
        if (value === null || typeof value === 'undefined' || typeof value === 'string' || typeof value === 'boolean') {
            return;
        }
        if (typeof value === 'number') {
            if (!Number.isFinite(value)) {
                throw new Error('Cell value numbers must be finite; NaN and Infinity are not supported.');
            }
            return;
        }
        if (value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q) {
            return;
        }
    };
    /**
     * Converts a cell value to its string representation.
     *
     * @private
     * @param {any} value The cell value to convert.
     * @returns {string} The string representation of the cell value.
     */
    PdfGrid.prototype._getCellText = function (value) {
        if (value === null || typeof value === 'undefined' || value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q) {
            return '';
        }
        var valueType = typeof value;
        if (valueType === 'string' || valueType === 'boolean' || valueType === 'number') {
            return String(value);
        }
        return '';
    };
    /**
     * Validates every entry in the caller-supplied column-width map.
     *
     * @private
     * @param {Map<number, number>} widthMap The column-width map to validate.
     * @param {number} columnsCount The logical column count that determines valid key range.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateColumnWidthMap = function (widthMap, columnsCount) {
        widthMap.forEach(function (value, key) {
            if (typeof key !== 'number' || !Number.isFinite(key) || Math.floor(key) !== key ||
                key < 0 || key >= columnsCount) {
                throw new Error("columnWidths key " + String(key) + " is invalid; keys must be integers in the range 0.." + (columnsCount - 1) + ".");
            }
            if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
                throw new Error("columnWidths value for key " + key + " is invalid; values must be finite positive numbers.");
            }
        });
    };
    /**
     * Validates each column descriptor's `field` before any internal model is created.
     *
     * @private
     * @param {PdfColumnInformation[]} columns The caller-supplied column descriptors.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateColumnFields = function (columns) {
        var seenFields = new Set();
        columns.forEach(function (column) {
            var field = column ? column.field : undefined; // eslint-disable-line
            if (typeof field !== 'string' || field.trim().length === 0) {
                throw new Error('PdfColumnInformation.field must be a non-empty, non-whitespace string.');
            }
            if (field.indexOf('.') !== -1) {
                throw new Error('Nested property paths are not supported for PdfColumnInformation.field.');
            }
            if (seenFields.has(field)) {
                throw new Error("Duplicate PdfColumnInformation.field value: '" + field + "'.");
            }
            seenFields.add(field);
        });
    };
    /**
     * Constructs the internal model from an explicit row and column structure.
     *
     * @private
     * @param {number} columnsCount The caller-supplied logical column count.
     * @param {Map<number, number>} columnWidths The caller-supplied column-width map.
     * @param {PdfGridRow[]} records The caller-supplied record rows.
     * @param {PdfGridRow[]} headers The optional caller-supplied header rows.
     * @param {PdfGridStyle} style The optional caller-supplied grid-level style.
     * @param {PdfGridBuiltinStyle} builtInStyle The optional caller-supplied built-in style.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._constructFromExplicitStructure = function (columnsCount, columnWidths, records, headers, style, builtInStyle) {
        var _this = this;
        if (typeof columnsCount !== 'number' || !isFinite(columnsCount) || columnsCount <= 0 || Math.floor(columnsCount) !== columnsCount) {
            throw new Error('columnsCount must be a positive finite integer.');
        }
        if (!(columnWidths instanceof Map)) {
            throw new Error('columnWidths must be a Map<number, number>.');
        }
        if (!Array.isArray(records)) {
            throw new Error('records must be an array.');
        }
        this._validateColumnWidthMap(columnWidths, columnsCount);
        this._validateBuiltInStyle(builtInStyle);
        records.forEach(function (row) { return _this._validateRowOccupancy(row, columnsCount); });
        if (Array.isArray(headers)) {
            headers.forEach(function (row) { return _this._validateRowOccupancy(row, columnsCount); });
            this._validateHeaderSpanBoundary(headers);
            this._validateSpanOverlap(headers, columnsCount);
        }
        this._validateSpanOverlap(records, columnsCount);
        this._isDataSourceGrid = false;
        this._numberOfColumns = columnsCount;
        var entries = [];
        columnWidths.forEach(function (value, key) {
            entries.push([key, value]);
        });
        this._columnWidths = new Map(entries);
        this._records = records.map(function (row) { return _this._cloneRow(row); });
        this._headers = Array.isArray(headers) ? headers.map(function (row) { return _this._cloneRow(row); }) : [];
        this._style = style ? this._cloneStyle(style) : {};
        this._initializeBorderMode(this._style);
        this._builtInStyle = builtInStyle;
    };
    /**
     * Validates that an explicit row's cells have valid span values and that the row fits within
     * the grid's logical column count. Rejects invalid span values (non-integer, <= 0, non-finite,
     * non-number) and column spans that exceed the remaining columns from their start position.
     *
     * @private
     * @param {PdfGridRow} row The row to validate.
     * @param {number} numberOfColumns The logical column count to validate against.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateRowOccupancy = function (row, numberOfColumns) {
        var _this = this;
        if (!row || !Array.isArray(row.cells) || row.cells.length === 0) {
            throw new Error('PdfGridRow.cells must be a non-empty array.');
        }
        var visualPositions = 0;
        row.cells.forEach(function (cell) {
            if (cell && cell.style) {
                if (typeof cell.style.columnSpan !== 'undefined') {
                    var cs = cell.style.columnSpan; // eslint-disable-line
                    if (typeof cs !== 'number' || !Number.isFinite(cs) ||
                        Math.floor(cs) !== cs || cs < 1) {
                        throw new Error('columnSpan must be a finite integer greater than or equal to 1.');
                    }
                }
                if (typeof cell.style.rowSpan !== 'undefined') {
                    var rs = cell.style.rowSpan; // eslint-disable-line
                    if (typeof rs !== 'number' || !Number.isFinite(rs) ||
                        Math.floor(rs) !== rs || rs < 1) {
                        throw new Error('rowSpan must be a finite integer greater than or equal to 1.');
                    }
                }
            }
            _this._validateCellValue(cell ? cell.value : undefined);
            var colSpan = (cell && cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
            visualPositions += colSpan;
        });
        if (visualPositions > numberOfColumns) {
            throw new Error("PdfGridRow requires " + visualPositions + " visual positions, exceeding numberOfColumns (" + numberOfColumns + ").");
        }
    };
    /**
     * Validates that a section of rows (all headers or all records) contains no overlapping span regions.
     * Throws immediately when any cell's span region covers a position already owned by a previous cell.
     *
     * @private
     * @param {PdfGridRow[]} rows The section rows to validate (headers or records only, not mixed).
     * @param {number} numberOfColumns The logical column count.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateSpanOverlap = function (rows, numberOfColumns) {
        var occupied = rows.map(function () { return new Array(numberOfColumns).fill(false); });
        rows.forEach(function (row, rowIndex) {
            var colCursor = 0;
            row.cells.forEach(function (cell) {
                while (colCursor < numberOfColumns && occupied[rowIndex][colCursor]) {
                    colCursor++;
                }
                if (colCursor >= numberOfColumns) {
                    return;
                }
                var cs = (cell && cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
                var rs = (cell && cell.style && typeof cell.style.rowSpan === 'number') ? cell.style.rowSpan : 1;
                for (var dr = 0; dr < rs; dr++) {
                    for (var dc = 0; dc < cs; dc++) {
                        var targetRow = rowIndex + dr;
                        var targetCol = colCursor + dc;
                        if (targetRow >= rows.length || targetCol >= numberOfColumns) {
                            throw new Error('A cell span extends beyond the grid boundary.');
                        }
                        if (dr === 0 && dc === 0) {
                            continue;
                        }
                        if (occupied[targetRow][targetCol]) {
                            throw new Error('Overlapping cell spans detected.');
                        }
                        occupied[targetRow][targetCol] = true;
                    }
                }
                colCursor += cs;
            });
        });
    };
    /**
     * Validates that no header row's rowSpan extends into the records section.
     *
     * @private
     * @param {PdfGridRow[]} headers The header rows.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateHeaderSpanBoundary = function (headers) {
        var headerCount = headers.length;
        headers.forEach(function (row, rowIndex) {
            row.cells.forEach(function (cell) {
                var rs = (cell && cell.style && typeof cell.style.rowSpan === 'number') ? cell.style.rowSpan : 1;
                if (rowIndex + rs > headerCount) {
                    throw new Error('A header row span extends into the record section.');
                }
            });
        });
    };
    /**
     * Builds the generated header row from the normalized data-source column descriptors.
     *
     * @private
     * @returns {PdfGridRow} The generated header row.
     */
    PdfGrid.prototype._buildGeneratedHeaderRow = function () {
        var _this = this;
        var cells = this._columns.map(function (column) {
            var cell = { value: (typeof column.headerText === 'string') ? column.headerText : column.field };
            if (column.style) {
                cell.style = _this._cloneStyle(column.style);
            }
            return cell;
        });
        return { cells: cells };
    };
    /**
     * Builds one generated record row from a data-source record.
     *
     * @private
     * @param {object} record The source record.
     * @returns {PdfGridRow} The generated record row.
     */
    PdfGrid.prototype._buildGeneratedRecordRow = function (record) {
        var _this = this;
        var cells = this._columns.map(function (column) {
            var value = record ? record[column.field] : undefined; // eslint-disable-line
            var cell = { value: value };
            if (column.style) {
                cell.style = _this._cloneStyle(column.style);
            }
            return cell;
        });
        return { cells: cells };
    };
    /**
     * Creates a defensive clone of a caller-owned row so later caller mutation does not affect the grid.
     *
     * @private
     * @param {PdfGridRow} row The caller-owned row to clone.
     * @returns {PdfGridRow} The cloned row.
     */
    PdfGrid.prototype._cloneRow = function (row) {
        var _this = this;
        var cells = Array.isArray(row.cells) ? row.cells.map(function (cell) {
            return {
                value: cell.value, style: cell.style ? _this._cloneStyle(cell.style) : undefined,
                link: cell.link ? __assign({}, cell.link) : undefined
            };
        }) : [];
        return {
            height: row.height, style: row.style ? this._cloneStyle(row.style) : undefined,
            cells: cells
        };
    };
    PdfGrid.prototype._cloneStyle = function (style) {
        var clone = __assign({}, style);
        var source = style;
        var target = clone;
        if (typeof source.space !== 'undefined') {
            target.space = source.space;
        }
        if (source.padding) {
            target.padding = __assign({}, source.padding);
        }
        if (source.border && !this._isPdfPen(source.border)) { // eslint-disable-line
            var border = source.border; // eslint-disable-line
            var pen = border.pen ? border.pen : border; // eslint-disable-line
            var clonedPen = __assign({}, pen); // eslint-disable-line
            if (pen && pen.left) {
                clonedPen.left = __assign({}, pen.left);
                if (Array.isArray(pen.left.dashPattern)) {
                    clonedPen.left.dashPattern = pen.left.dashPattern.slice();
                }
            }
            if (pen && pen.right) {
                clonedPen.right = __assign({}, pen.right);
                if (Array.isArray(pen.right.dashPattern)) {
                    clonedPen.right.dashPattern = pen.right.dashPattern.slice();
                }
            }
            if (pen && pen.top) {
                clonedPen.top = __assign({}, pen.top);
                if (Array.isArray(pen.top.dashPattern)) {
                    clonedPen.top.dashPattern = pen.top.dashPattern.slice();
                }
            }
            if (pen && pen.bottom) {
                clonedPen.bottom = __assign({}, pen.bottom);
                if (Array.isArray(pen.bottom.dashPattern)) {
                    clonedPen.bottom.dashPattern = pen.bottom.dashPattern.slice();
                }
            }
            target.border = (border.pen ? __assign({}, border, { pen: clonedPen }) : clonedPen); // eslint-disable-line
        }
        if (source.textProperties) {
            target.textProperties = __assign({}, source.textProperties);
        }
        if (source.imageProperties) {
            target.imageProperties = __assign({}, source.imageProperties);
        }
        if (source.background) {
            if (this._isBackgroundImage(source.background)) {
                target.background = {
                    image: source.background.image,
                    imageProperties: source.background.imageProperties ? __assign({}, source.background.imageProperties) : undefined
                };
            }
            else {
                target.background = source.background;
            }
        }
        return clone;
    };
    /**
     * Resolves the style for a column at the specified index.
     *
     * @private
     * @param {number} colIndex The column index to resolve the style for.
     * @returns {PdfGridColumnStyle} The column style or undefined if not found.
     */
    PdfGrid.prototype._resolveColumnStyle = function (colIndex) {
        if (!this._isDataSourceGrid || colIndex < 0 || colIndex >= this._columns.length) {
            return undefined;
        }
        var column = this._columns[colIndex];
        return column ? column.style : undefined;
    };
    /**
     * Resolves text properties by merging properties from grid, column, row, and cell levels.
     *
     * @private
     * @param {PdfGridCell} cell The grid cell to resolve properties for.
     * @param {PdfGridRow} row The grid row to resolve properties for.
     * @param {number} colIndex The column index for resolving column-level properties.
     * @returns {PdfTextProperties} The merged text properties.
     */
    PdfGrid.prototype._resolveTextProperties = function (cell, row, colIndex) {
        var gridProperties = this._style.textProperties || {};
        var columnStyle = this._resolveColumnStyle(colIndex);
        var columnProperties = columnStyle && columnStyle.textProperties ? columnStyle.textProperties : {};
        var rowProperties = row.style && row.style.textProperties ? row.style.textProperties : {};
        var cellProperties = cell.style && cell.style.textProperties ? cell.style.textProperties : {};
        return __assign({}, gridProperties, columnProperties, rowProperties, cellProperties);
    };
    /**
     * Resolves image properties by merging properties from grid, column, row, and cell levels.
     *
     * @private
     * @param {PdfGridCell} cell The grid cell to resolve properties for.
     * @param {PdfGridRow} row The grid row to resolve properties for.
     * @param {number} colIndex The column index for resolving column-level properties.
     * @returns {PdfImageProperties} The merged image properties.
     */
    PdfGrid.prototype._resolveImageProperties = function (cell, row, colIndex) {
        var gridProperties = this._style.imageProperties || {};
        var columnStyle = this._resolveColumnStyle(colIndex);
        var columnProperties = columnStyle && columnStyle.imageProperties ? columnStyle.imageProperties : {};
        var rowProperties = row.style && row.style.imageProperties ? row.style.imageProperties : {};
        var cellProperties = cell.style && cell.style.imageProperties ? cell.style.imageProperties : {};
        return __assign({}, gridProperties, columnProperties, rowProperties, cellProperties);
    };
    /**
     * Determines if a background value is a PdfBackgroundImage.
     *
     * @private
     * @param {PdfBrush | PdfBackgroundImage} bg The background value to check.
     * @returns {boolean} True if the background is a PdfBackgroundImage, false otherwise.
     */
    PdfGrid.prototype._isBackgroundImage = function (bg) {
        return bg !== null && typeof bg === 'object' && 'image' in bg;
    };
    /**
     * Resolves the background (brush or image) by checking cell, row, column, and grid levels in priority order.
     *
     * @private
     * @param {PdfGridCell} cell The grid cell to resolve the background for.
     * @param {PdfGridRow} row The grid row to resolve the background for.
     * @param {number} colIndex The column index for resolving column-level background.
     * @returns {PdfBrush | PdfBackgroundImage} The resolved background (brush or image) or undefined if not found.
     */
    PdfGrid.prototype._resolveBackground = function (cell, row, colIndex) {
        var cellBg = cell.style ? cell.style.background : undefined;
        if (cellBg) {
            return cellBg;
        }
        var rowBg = row.style ? row.style.background : undefined;
        if (rowBg) {
            return rowBg;
        }
        var colStyle = this._resolveColumnStyle(colIndex);
        var colBg = colStyle ? colStyle.background : undefined;
        if (colBg) {
            return colBg;
        }
        return this._style.background;
    };
    /**
     * Checks if the grid style indicates that borders should be drawn inside the cell bounds.
     *
     * @private
     * @returns {boolean} True if the border overlap style is set to 1, false otherwise.
     */
    PdfGrid.prototype._isInsideBorderOverlap = function () {
        var style = this._style;
        var value = typeof style.borderOverlapStyle === 'number'
            ? style.borderOverlapStyle
            : style.boderOverlapStyle;
        return value === 1;
    };
    /**
     * Adjusts border bounds by inset if inside border overlap is enabled.
     *
     * @private
     * @param {Rectangle} bounds The original bounds to adjust.
     * @param {PdfPen} border The pen defining the border width.
     * @returns {Rectangle} The adjusted bounds or original bounds if inside border overlap is disabled.
     */
    PdfGrid.prototype._resolveBorderBounds = function (bounds, border) {
        if (!this._isInsideBorderOverlap()) {
            return bounds;
        }
        var inset = Math.max(border.width, 0) / 2;
        return {
            x: bounds.x + inset,
            y: bounds.y + inset,
            width: Math.max(bounds.width - (inset * 2), 0),
            height: Math.max(bounds.height - (inset * 2), 0)
        };
    };
    /**
     * Validates that a grid row is a valid PdfGridRow object with a non-empty cell array that doesn't exceed the column count.
     *
     * @private
     * @param {PdfGridRow} gridRow The row to validate.
     * @returns {void} Nothing.
     * @throws {Error} If the row is invalid or cell count exceeds numberOfColumns.
     */
    /**
     * Collects all PdfGrid instances referenced as cell values across all rows (headers + records)
     * of this grid and all descendant grids, returning them in a flat set along with row/col context.
     *
     * @private
     * @param {PdfGridRow[]} rows Rows to scan.
     * @returns {Array<{grid: PdfGrid, rowIndex: number, colIndex: number}>} Nested grid references found.
     */
    PdfGrid.prototype._collectNestedGridRefs = function (rows) {
        var refs = [];
        rows.forEach(function (row, rowIndex) {
            var colIndex = 0;
            row.cells.forEach(function (cell) {
                if (cell.value instanceof PdfGrid) {
                    refs.push({ grid: cell.value, rowIndex: rowIndex, colIndex: colIndex });
                }
                var cs = (cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
                colIndex += cs;
            });
        });
        return refs;
    };
    /**
     * Detects direct and indirect reference cycles in the nested grid tree starting at this grid.
     * Throws a deterministic cycle-detection error identifying the row and column indices of the
     * closing reference before any page modification.
     *
     * @private
     * @param {Set<PdfGrid>} ancestors The set of ancestor grids in the current traversal path.
     * @returns {void} Nothing.
     * @throws {Error} If a cycle is detected.
     */
    PdfGrid.prototype._detectCycles = function (ancestors) {
        var allRows = this._headers.concat(this._records);
        var refs = this._collectNestedGridRefs(allRows);
        refs.forEach(function (ref) {
            if (ancestors.indexOf(ref.grid) !== -1) {
                throw new Error('PdfGrid cycle detected creates a circular reference in the grid tree.');
            }
            var next = ancestors.concat([ref.grid]);
            ref.grid._detectCycles(next);
        });
    };
    /**
     * Enforces the maximum nesting depth for all nested grids in this grid's tree.
     * Throws a deterministic oversized-depth error before rendering when the depth is exceeded.
     *
     * @private
     * @param {number} currentDepth The current nesting depth (0 = root).
     * @param {number} maximumDepth The maximum permitted depth.
     * @returns {void} Nothing.
     * @throws {Error} If the maximum depth is exceeded.
     */
    PdfGrid.prototype._enforceMaxDepth = function (currentDepth, maximumDepth) {
        if (currentDepth > maximumDepth) {
            throw new Error("PdfGrid nesting depth " + currentDepth + " exceeds the configured maximum depth of " + maximumDepth + ".");
        }
        var allRows = this._headers.concat(this._records);
        var refs = this._collectNestedGridRefs(allRows);
        refs.forEach(function (ref) {
            ref.grid._enforceMaxDepth(currentDepth + 1, maximumDepth);
        });
    };
    /**
     * Detects when the same PdfGrid instance is used as the value of two different cells in the
     * same layout pass. Throws a deterministic ownership-conflict error before any page modification.
     *
     * @private
     * @param {Set<PdfGrid>} seen The set of PdfGrid instances already encountered in this pass.
     * @returns {void} Nothing.
     * @throws {Error} If a duplicate ownership conflict is detected.
     */
    PdfGrid.prototype._detectDuplicateOwnership = function (seen) {
        var allRows = this._headers.concat(this._records);
        var refs = this._collectNestedGridRefs(allRows);
        refs.forEach(function (ref) {
            if (seen.indexOf(ref.grid) !== -1) {
                throw new Error('PdfGrid ownership conflict: the same nested PdfGrid instance is referenced by multiple cells');
            }
            seen.push(ref.grid);
            ref.grid._detectDuplicateOwnership(seen);
        });
    };
    /**
     * Validates all nested grid cell values across the entire tree before any page modification.
     * Performs: null/destroyed instance guard, cycle detection, max-depth enforcement, and duplicate-ownership detection.
     *
     * @private
     * @param {number} maximumDepth The maximum permitted nesting depth. Defaults to 8.
     * @returns {void} Nothing.
     * @throws {Error} If any validation fails.
     */
    PdfGrid.prototype._validateNestedGridTree = function (maximumDepth) {
        if (maximumDepth === void 0) { maximumDepth = 8; }
        this._detectCycles([this]);
        this._enforceMaxDepth(0, maximumDepth);
        this._detectDuplicateOwnership([this]);
    };
    PdfGrid.prototype._validateRow = function (gridRow) {
        if (!gridRow || typeof gridRow !== 'object') {
            throw new Error('gridRow must be a valid PdfGridRow object.');
        }
        if (!Array.isArray(gridRow.cells) || gridRow.cells.length === 0) {
            throw new Error('gridRow.cells must be a non-empty array.');
        }
        if (gridRow.cells.length > this._numberOfColumns) {
            throw new Error("PdfGridRow requires " + gridRow.cells.length + " visual positions,\n                exceeding numberOfColumns (" + this._numberOfColumns + ").");
        }
    };
    /**
     * Validates that a Rectangle supplied to a graphics-based draw overload has positive, finite dimensions.
     * Throws before any rendering if any field is non-finite, or if width/height is <= 0.
     *
     * @private
     * @param {Rectangle} bounds The bounds to validate.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateGraphicsBounds = function (bounds) {
        var fields = ['x', 'y', 'width', 'height'];
        fields.forEach(function (field) {
            var v = bounds[field];
            if (typeof v !== 'number' || !isFinite(v) || isNaN(v)) {
                throw new Error("PdfGrid draw: bounds." + field + " must be a finite number; received " + v + ".");
            }
        });
        if (bounds.width <= 0) {
            throw new Error("PdfGrid draw: bounds.width must be greater than 0; received " + bounds.width + ".");
        }
        if (bounds.height <= 0) {
            throw new Error("PdfGrid draw: bounds.height must be greater than 0; received " + bounds.height + ".");
        }
    };
    /**
     * Validates that a Point supplied to a graphics-based draw overload has finite coordinates.
     * Throws before any rendering if any coordinate is non-finite.
     *
     * @private
     * @param {Point} location The location to validate.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateGraphicsLocation = function (location) {
        var coords = ['x', 'y'];
        coords.forEach(function (coord) {
            var v = location[coord];
            if (typeof v !== 'number' || !isFinite(v) || isNaN(v)) {
                throw new Error("PdfGrid draw: location." + coord + " must be a finite number; received " + v + ".");
            }
        });
    };
    /**
     * Validates the grid drawing bounds against the page client size.
     *
     * @private
     * @param {Rectangle} bounds Grid drawing bounds.
     * @param {{ width: number, height: number }} pageClientSize Page client size.
     * @param {number} pageClientSize.width Page client width.
     * @param {number} pageClientSize.height Page client height.
     * @returns {void}
     * @throws {Error} Throws if the bounds are invalid or exceed the page drawable area.
     */
    PdfGrid.prototype._validatePageBounds = function (bounds, pageClientSize) {
        var fields = ['x', 'y', 'width', 'height'];
        fields.forEach(function (field) {
            var v = bounds[field];
            if (typeof v !== 'number' || !Number.isFinite(v) || isNaN(v)) {
                throw new Error("PdfGrid draw: bounds." + field + " must be a finite number; received " + String(v) + ".");
            }
        });
        if (bounds.width <= 0) {
            throw new Error("PdfGrid draw: bounds.width must be greater than 0; received " + bounds.width + ".");
        }
        if (bounds.height <= 0) {
            throw new Error("PdfGrid draw: bounds.height must be greater than 0; received " + bounds.height + ".");
        }
        if (bounds.x < 0 || bounds.y < 0) {
            throw new Error("PdfGrid draw: bounds coordinates must be non-negative; received x=" + bounds.x + ", y=" + bounds.y + ".");
        }
        if (bounds.x >= pageClientSize.width || bounds.y >= pageClientSize.height) {
            throw new Error("PdfGrid draw: bounds origin is outside the page drawable area (" + pageClientSize.width + " x " + pageClientSize.height + "); received x=" + bounds.x + ", y=" + bounds.y + ".");
        }
        if (bounds.y + bounds.height > pageClientSize.height) {
            throw new Error("PdfGrid draw: bounds height exceeds the page drawable area (" + pageClientSize.width + " x " + pageClientSize.height + "); received x=" + bounds.x + ", y=" + bounds.y + ", width=" + bounds.width + ", height=" + bounds.height + ".");
        }
    };
    /**
     * Validates a grid drawing location against the page client size.
     *
     * @private
     * @param {Point} location Grid drawing location.
     * @param {{ width: number, height: number }} pageClientSize Page client size.
     * @param {number} pageClientSize.width Page client width.
     * @param {number} pageClientSize.height Page client height.
     * @returns {void}
     * @throws {Error} Throws if the location is invalid or outside the page drawable area.
     */
    PdfGrid.prototype._validatePageLocation = function (location, pageClientSize) {
        var coords = ['x', 'y'];
        coords.forEach(function (coord) {
            var v = location[coord];
            if (typeof v !== 'number' || !Number.isFinite(v) || isNaN(v)) {
                throw new Error("PdfGrid draw: location." + coord + " must be a finite number; received " + String(v) + ".");
            }
        });
        if (location.x < 0 || location.y < 0) {
            throw new Error("PdfGrid draw: location coordinates must be non-negative; received x=" + location.x + ", y=" + location.y + ".");
        }
        if (location.x >= pageClientSize.width || location.y >= pageClientSize.height) {
            throw new Error("PdfGrid draw: location is outside the drawable area (" + pageClientSize.width + " x " + pageClientSize.height + "); received x=" + location.x + ", y=" + location.y + ".");
        }
        var availableWidth = pageClientSize.width - location.x;
        var availableHeight = pageClientSize.height - location.y;
        if (availableWidth <= 0 || availableHeight <= 0) {
            throw new Error("PdfGrid draw: location leaves no positive drawable area; available width=" + availableWidth + ", height=" + availableHeight + ".");
        }
    };
    /**
     * Validates that grid cells do not contain conflicting hyperlink definitions.
     *
     * @private
     * @param {PdfGridRow[]} allRows Grid rows to validate.
     * @returns {void}
     * @throws {Error} Throws if a cell contains both a text-derived hyperlink and an explicit link.
     */
    PdfGrid.prototype._validateCellLinks = function (allRows) {
        for (var ri = 0; ri < allRows.length; ri++) {
            var row = allRows[ri];
            for (var ci = 0; ci < row.cells.length; ci++) {
                var cell = row.cells[ci];
                var hasExplicitLink = typeof cell.link !== 'undefined';
                var hasTextDerivedLink = typeof cell.value === 'string' && (0,_utils__WEBPACK_IMPORTED_MODULE_7__/* ._isTextDerivedHyperlink */ .W2o)(cell.value);
                if (hasExplicitLink && hasTextDerivedLink) {
                    throw new Error('PdfGrid: A cell cannot contain both a text-derived hyperlink and an explicit PdfLink. Remove either the cell link or use a non-URL value.');
                }
            }
        }
    };
    /**
     * Validates that nested grids are not placed in covered span positions.
     * Checks column-span and row-span coverage and throws before rendering if a nested grid is found in a covered cell.
     *
     * @private
     * @param {PdfGridRow[]} rows Grid rows to validate.
     * @param {number} numberOfColumns Total column count.
     * @returns {void}
     * @throws {Error} Throws if a nested grid is in a covered span position.
     */
    PdfGrid.prototype._validateNestedGridSpanPositions = function (rows, numberOfColumns) {
        var occupied = rows.map(function () { return new Array(numberOfColumns).fill(false); });
        for (var rowIndex = 0; rowIndex < rows.length; rowIndex++) {
            var row = rows[rowIndex];
            var colCursor = 0;
            for (var cellIndex = 0; cellIndex < row.cells.length; cellIndex++) {
                var cell = row.cells[cellIndex];
                while (colCursor < numberOfColumns && occupied[rowIndex][colCursor]) {
                    colCursor++;
                }
                if (colCursor >= numberOfColumns) {
                    break;
                }
                var cs = (cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
                var rs = (cell.style && typeof cell.style.rowSpan === 'number') ? cell.style.rowSpan : 1;
                if (cell.value instanceof PdfGrid && (cs > 1 || rs > 1)) {
                    for (var dr = 0; dr < rs; dr++) {
                        for (var dc = 0; dc < cs; dc++) {
                            if ((dr > 0 || dc > 0) && (rowIndex + dr < rows.length)) {
                                if (occupied[(rowIndex + dr)][(colCursor + dc)]) {
                                    throw new Error("PdfGrid: Nested grid at row " + rowIndex + ", column " + colCursor + " has span coverage " +
                                        ("(column span " + cs + ", row span " + rs + ") and is placed in a covered span position."));
                                }
                            }
                        }
                    }
                }
                for (var dr = 0; dr < rs; dr++) {
                    for (var dc = 0; dc < cs; dc++) {
                        if (dr === 0 && dc === 0) {
                            continue;
                        }
                        if ((rowIndex + dr) < rows.length) {
                            occupied[(rowIndex + dr)][(colCursor + dc)] = true;
                        }
                    }
                }
                colCursor += cs;
            }
        }
    };
    /**
     * Creates and adds a link annotation to a PDF page.
     *
     * @private
     * @param {PdfPage} page Page to which the annotation is added.
     * @param {Rectangle} cellBounds Annotation bounds.
     * @param {PdfLink} link Link configuration.
     * @returns {void}
     */
    PdfGrid.prototype._createLinkAnnotation = function (page, cellBounds, link) {
        if (link.type === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLinkType */ .rd.externalLink) {
            var uri = typeof link.uri === 'string' ? link.uri : '';
            var annotation = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_5__/* .PdfUriAnnotation */ .Aj(cellBounds, uri);
            page.annotations.add(annotation);
        }
        else if (link.type === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLinkType */ .rd.file) {
            var fileName = typeof link.file === 'string' ? link.file : '';
            var annotation = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_5__/* .PdfFileLinkAnnotation */ .oA(cellBounds, fileName);
            page.annotations.add(annotation);
        }
        else if (link.type === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLinkType */ .rd.internalLink) {
            var annotation = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_5__/* .PdfDocumentLinkAnnotation */ .rJ(cellBounds);
            if (link.destination) {
                annotation.destination = link.destination;
            }
            page.annotations.add(annotation);
        }
    };
    /**
     * Prepares grid rows for pagination by splitting rows that exceed the available page height.
     *
     * @private
     * @param {PdfGridRow[]} allRows Grid rows to prepare.
     * @param {number} availableHeight Available page height.
     * @param {PdfLayoutFormat} layoutFormat Grid layout settings.
     * @param {number[]} columnWidths Resolved column widths.
     * @param {_PdfBuiltInDescriptor} descriptor Built-in style descriptor.
     * @returns {PdfGridRow[]} Rows prepared for pagination.
     */
    PdfGrid.prototype._prepareRowsForPagination = function (allRows, availableHeight, layoutFormat, columnWidths, descriptor) {
        var _this = this;
        var layoutType = layoutFormat ? layoutFormat.layout : _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutType */ .vO.paginate;
        var breakType = layoutFormat ? layoutFormat.break : _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutBreakType */ .gq.fitPage;
        if (layoutType !== _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutType */ .vO.paginate || breakType !== _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutBreakType */ .gq.fitPage) {
            return allRows;
        }
        var headerCount = this._headers.length;
        var headerRows = allRows.slice(0, headerCount);
        var headerHeights = this._computeRowHeights(headerRows, columnWidths, descriptor);
        var headerHeight = this._repeatHeader ? headerHeights.reduce(function (sum, height) { return sum + height; }, 0) : 0;
        var fragmentHeight = Math.max(availableHeight - headerHeight, 4);
        var result = headerRows.slice();
        var _loop_1 = function (rowIndex) {
            var row = allRows[rowIndex];
            var measuredHeight = this_1._computeRowHeights([row], columnWidths, descriptor)[0];
            if (measuredHeight <= fragmentHeight + 1e-6) {
                result.push(row);
                return "continue";
            }
            var hasNestedGrid = row.cells.some(function (cell) { return cell.value instanceof PdfGrid; });
            if (hasNestedGrid) {
                result.push(row);
                return "continue";
            }
            var cellChunks = [];
            var colCursor = 0;
            row.cells.forEach(function (cell) {
                var columnSpan = cell.style && typeof cell.style.columnSpan === 'number' ? cell.style.columnSpan : 1;
                var cellWidth = 0;
                for (var index = 0; index < columnSpan; index++) {
                    cellWidth += columnWidths[(colCursor + index)] || 0;
                }
                var padding = _this._resolveCellPadding(cell, row, colCursor, descriptor);
                var innerWidth = Math.max(cellWidth - padding.left - padding.right, 1);
                var innerHeight = Math.max(fragmentHeight - padding.top - padding.bottom, 1);
                cellChunks.push(_this._splitCellText(_this._getCellText(cell.value), innerWidth, innerHeight, _this._resolveTextProperties(cell, row, colCursor).font || _this._defaultFont));
                colCursor += columnSpan;
            });
            var fragmentCount = Math.max.apply(Math, [1].concat(cellChunks.map(function (chunks) { return chunks.length; })));
            var _loop_2 = function (fragmentIndex) {
                var fragmentCells = row.cells.map(function (cell, cellIndex) {
                    var cloned = { value: '', style: cell.style ? _this._cloneStyle(cell.style) : undefined, link: fragmentIndex === 0 && cell.link ? __assign({}, cell.link) : undefined };
                    if (cell.value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q) {
                        cloned.value = fragmentIndex === 0 ? cell.value : '';
                    }
                    else {
                        cloned.value = cellChunks[cellIndex][fragmentIndex] || '';
                    }
                    if (cloned.style && typeof cloned.style.rowSpan === 'number') {
                        cloned.style.rowSpan = 1;
                    }
                    return cloned;
                });
                result.push({ style: row.style ? this_1._cloneStyle(row.style) : undefined, cells: fragmentCells });
            };
            for (var fragmentIndex = 0; fragmentIndex < fragmentCount; fragmentIndex++) {
                _loop_2(fragmentIndex);
            }
        };
        var this_1 = this;
        for (var rowIndex = headerCount; rowIndex < allRows.length; rowIndex++) {
            _loop_1(rowIndex);
        }
        return result;
    };
    /**
     * Splits cell text into chunks that fit within the specified bounds.
     *
     * @private
     * @param {string} text Cell text to split.
     * @param {number} width Available text width.
     * @param {number} height Available text height.
     * @param {PdfFont} font Font used to measure the text.
     * @returns {string[]} Text chunks that fit within the available bounds.
     */
    PdfGrid.prototype._splitCellText = function (text, width, height, font) {
        if (text.length === 0) {
            return [''];
        }
        var chunks = [];
        var remaining = text;
        while (remaining.length > 0) {
            var low = 1;
            var high = remaining.length;
            var best = 1;
            while (low <= high) {
                var middle = Math.floor((low + high) / 2);
                var candidate = remaining.substring(0, middle);
                var measured = font.measureString(candidate, width, true);
                if (measured.height <= height + 1e-6) {
                    best = middle;
                    low = middle + 1;
                }
                else {
                    high = middle - 1;
                }
            }
            if (best < remaining.length) {
                var whitespace = remaining.substring(0, best).lastIndexOf(' ');
                if (whitespace > 0) {
                    best = whitespace;
                }
            }
            chunks.push(remaining.substring(0, best).trim());
            remaining = remaining.substring(best).replace(/^\s+/, '');
        }
        return chunks;
    };
    /**
     * Computes the height of each grid row based on its content and style.
     *
     * @private
     * @param {string} text text to measure.
     * @param {PdfFont} font font to measure.
     * @param {number} availableWidth width to measure.
     * @returns {number} Computed cell heights.
     */
    PdfGrid.prototype._measureCellTextHeight = function (text, font, availableWidth) {
        if (text.length === 0 || availableWidth <= 0) {
            return 0;
        }
        var singleLineSize = font.measureString(text);
        if (singleLineSize.width <= availableWidth + 1e-6) {
            return singleLineSize.height;
        }
        return font.measureString(text, availableWidth, true).height;
    };
    PdfGrid.prototype._computeRowHeights = function (allRows, columnWidths, descriptor) {
        var _this = this;
        var rowHeights = allRows.map(function (row) {
            if (typeof row.height === 'number') {
                return row.height;
            }
            var maxHeight = 0;
            var colCursor = 0;
            row.cells.forEach(function (cell) {
                while (colCursor < _this._numberOfColumns) {
                    colCursor++;
                    break;
                }
                var cs = (cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
                var rs = (cell.style && typeof cell.style.rowSpan === 'number') ? cell.style.rowSpan : 1;
                if (rs === 1) {
                    var cellWidth = 0;
                    for (var dc = 0; dc < cs; dc++) {
                        cellWidth += columnWidths[(colCursor - 1 + dc)] || 0;
                    }
                    var effectivePadding = _this._resolveCellPadding(cell, row, colCursor - 1, descriptor);
                    var effectiveBorderWidth = _this._resolveCellBorderWidth(cell, row, colCursor - 1, descriptor);
                    var effectiveSpacing = _this._resolveCellSpacing(cell, row, colCursor - 1, descriptor);
                    var contentHeight = 0;
                    if (cell.value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q) {
                        _this._validateImageCell(cell, colCursor - 1, 0);
                        var image = cell.value;
                        var intrinsicW = image.width > 0 ? image.width : 1;
                        var intrinsicH = image.height > 0 ? image.height : 1;
                        var ratio = intrinsicW / intrinsicH;
                        var imgProps = (cell.style && cell.style.imageProperties) ? cell.style.imageProperties : {};
                        var hasExplicitW = typeof imgProps.width === 'number';
                        var hasExplicitH = typeof imgProps.height === 'number';
                        var fitType = imgProps.fitType;
                        var innerWidth_1 = Math.max(cellWidth - effectivePadding.left - effectivePadding.right, 1);
                        if (fitType === 3) {
                            contentHeight = intrinsicH;
                        }
                        else if (hasExplicitW && hasExplicitH) {
                            var boxW = Math.min(imgProps.width, innerWidth_1);
                            var boxH = imgProps.height;
                            if (fitType === 0) {
                                contentHeight = boxW / ratio;
                            }
                            else if (fitType === 1) {
                                contentHeight = boxH;
                            }
                            else if (fitType === 2) {
                                var scaleW = boxW / intrinsicW;
                                var scaleH = boxH / intrinsicH;
                                contentHeight = intrinsicH * Math.min(scaleW, scaleH);
                            }
                            else {
                                contentHeight = boxH;
                            }
                        }
                        else if (hasExplicitW) {
                            var boxW = Math.min(imgProps.width, innerWidth_1);
                            contentHeight = boxW / ratio;
                        }
                        else if (hasExplicitH) {
                            contentHeight = imgProps.height;
                        }
                        else if (fitType === 0) {
                            contentHeight = innerWidth_1 / ratio;
                        }
                        else if (fitType === 1) {
                            contentHeight = intrinsicH;
                        }
                        else if (fitType === 2) {
                            var scale = innerWidth_1 / intrinsicW;
                            contentHeight = intrinsicH * scale;
                        }
                        else {
                            var scale = Math.min(innerWidth_1 / intrinsicW, 1);
                            contentHeight = intrinsicH * scale;
                        }
                    }
                    else if (cell.value instanceof PdfGrid) {
                        var childGrid = cell.value;
                        var innerWidth_2 = Math.max(cellWidth - effectivePadding.left - effectivePadding.right, 1);
                        contentHeight = childGrid._computeTotalGridHeight(innerWidth_2);
                    }
                    else {
                        var text = _this._getCellText(cell.value);
                        var innerWidth_3 = Math.max(cellWidth - effectivePadding.left - effectivePadding.right, 1);
                        var font = _this._resolveTextProperties(cell, row, colCursor - 1).font ||
                            _this._defaultFont;
                        contentHeight = _this._measureCellTextHeight(text, font, innerWidth_3);
                    }
                    var required = contentHeight + effectivePadding.top + effectivePadding.bottom +
                        effectiveBorderWidth + effectiveSpacing.top + effectiveSpacing.bottom;
                    maxHeight = Math.max(maxHeight, required);
                }
                colCursor += cs - 1;
            });
            return Math.max(maxHeight, 4);
        });
        this._reconcileRowSpanHeights(allRows, columnWidths, rowHeights, descriptor);
        return rowHeights;
    };
    /**
     * Computes the page slices required to render the grid.
     *
     * @private
     * @param {PdfPage} firstPage Initial page.
     * @param {Rectangle} firstBounds Initial drawing bounds.
     * @param {PdfLayoutFormat} layoutFormat Grid layout settings.
     * @param {number[]} columnWidths Resolved column widths.
     * @param {number[]} rowHeights Computed row heights.
     * @param {number[]} nonPaginatedRows Computed nonPaginatedRows.
     * @returns {_PageSlice[]} Computed page slices.
     * @throws {Error} Throws if a row or repeated header cannot fit within the available page height.
     */
    PdfGrid.prototype._computeLayout = function (firstPage, firstBounds, layoutFormat, columnWidths, rowHeights, nonPaginatedRows) {
        var layoutType = layoutFormat ? layoutFormat.layout : _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutType */ .vO.paginate;
        var breakType = layoutFormat ? layoutFormat.break : _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutBreakType */ .gq.fitPage;
        var fitElement = breakType === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutBreakType */ .gq.fitElement;
        var paginateBoundsHeight = (layoutFormat && layoutFormat._boundSet && layoutFormat._paginateBounds)
            ? layoutFormat._paginateBounds.height : -1;
        var totalWidth = columnWidths.reduce(function (sum, w) { return sum + w; }, 0);
        if (totalWidth > firstBounds.width && firstBounds.width > 0) {
            var scale = firstBounds.width / totalWidth;
            for (var index = 0; index < columnWidths.length; index++) {
                columnWidths[index] *= scale;
            }
        }
        var headerCount = this._headers.length;
        var repeatHeaders = layoutType === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutType */ .vO.paginate && headerCount > 0 && this._repeatHeader;
        var headerHeight = 0;
        if (repeatHeaders) {
            for (var hi = 0; hi < headerCount; hi++) {
                headerHeight += rowHeights[hi];
            }
        }
        var slices = [];
        var rowIndex = 0;
        var rowCount = rowHeights.length;
        var currentPage = firstPage;
        var availableHeight = firstBounds.height;
        var drawY = firstBounds.y;
        var isFirstPage = true;
        var firstPageFullCapacity = repeatHeaders
            ? Math.max(firstBounds.height - headerHeight, 0)
            : firstBounds.height;
        for (var ri = headerCount; ri < rowCount; ri++) {
            var rh = rowHeights[ri];
            if (fitElement && rh > firstPageFullCapacity + 1e-6) {
                var section = ri < headerCount ? 'header' : 'record';
                throw new Error("PdfGrid oversized content: " + section + " row " + ri + " (height " + rh + ") cannot fit within available page height (" + firstPageFullCapacity + "). The element exceeds the drawable area of an empty page.");
            }
        }
        while (rowIndex < rowCount) {
            var sliceStart = rowIndex;
            var accumulated = 0;
            var sliceEnd = rowIndex;
            var repeatCount = (!isFirstPage && repeatHeaders) ? headerCount : 0;
            if (fitElement) {
                while (sliceEnd < rowCount) {
                    var rh = rowHeights[sliceEnd];
                    if (rh <= availableHeight + 1e-6) {
                        if (accumulated + rh <= availableHeight + 1e-6) {
                            accumulated += rh;
                            sliceEnd++;
                        }
                        else {
                            break;
                        }
                    }
                    else {
                        break;
                    }
                }
            }
            else {
                while (sliceEnd < rowCount) {
                    var rh = rowHeights[sliceEnd];
                    if (accumulated + rh <= availableHeight + 1e-6) {
                        accumulated += rh;
                        sliceEnd++;
                    }
                    else {
                        break;
                    }
                }
            }
            if (sliceEnd === sliceStart) {
                throw new Error("PdfGrid no-progress detected: row " + sliceStart + " (height " + rowHeights[sliceStart] + ") cannot fit within available height " + availableHeight + "\n                    on page " + (isFirstPage ? 'first' : 'continuation') + ".");
            }
            slices.push({
                startRow: sliceStart, endRow: sliceEnd, page: currentPage, drawBounds: {
                    x: firstBounds.x, y: drawY,
                    width: firstBounds.width, height: accumulated
                }, repeatHeaderCount: repeatCount
            });
            rowIndex = sliceEnd;
            if (rowIndex < rowCount) {
                if (layoutType === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfLayoutType */ .vO.onePage) {
                    break;
                }
                var doc = currentPage;
                var pageIndex = currentPage._pageIndex; // eslint-disable-line
                var document_1 = doc._crossReference._document;
                var nextPageIndex = pageIndex + 1;
                var nextPageExists = nextPageIndex < document_1.pageCount;
                var nextPage = nextPageExists ? document_1.getPage(nextPageIndex) : document_1.addPage();
                var contClientSize = nextPage.graphics.clientSize;
                var contAvailableHeight = paginateBoundsHeight > 0
                    ? Math.min(paginateBoundsHeight, contClientSize.height)
                    : contClientSize.height;
                if (repeatHeaders && headerHeight > contAvailableHeight + 1e-6) {
                    throw new Error("PdfGrid oversized header group: header height (" + headerHeight + ") cannot fit within continuation page height (" + contAvailableHeight + "). The header group exceeds the drawable area of an empty page.");
                }
                var contFullCapacity = repeatHeaders
                    ? Math.max(contAvailableHeight - headerHeight, 0)
                    : contAvailableHeight;
                var nextRowHeight = rowHeights[rowIndex];
                if (fitElement && nextRowHeight > contFullCapacity + 1e-6) {
                    var section = rowIndex < headerCount ? 'header' : 'record';
                    throw new Error("PdfGrid oversized content: " + section + " row " + rowIndex + " (height " + nextRowHeight + ") cannot fit within continuation page available height (" + contFullCapacity + "). The element exceeds the drawable area of an empty page.");
                }
                if (nonPaginatedRows && nonPaginatedRows.indexOf(rowIndex) !== -1 && nextRowHeight > contFullCapacity + 1e-6) {
                    throw new Error("PdfGrid: Nested grid in row " + rowIndex + " cannot fit on any page. Child height (" + nextRowHeight + ") exceeds available page height (" + contFullCapacity + ").");
                }
                currentPage = nextPage;
                availableHeight = contFullCapacity;
                drawY = repeatHeaders ? headerHeight : 0;
                isFirstPage = false;
            }
        }
        return slices;
    };
    /**
     * Renders a grid row range within the specified bounds.
     *
     * @private
     * @param {PdfGraphics} graphics Graphics context used for rendering.
     * @param {Rectangle} bounds Drawing bounds.
     * @param {PdfGridRow[]} allRows Grid rows to render.
     * @param {number} startRow First row index to render.
     * @param {number} endRow Exclusive end row index.
     * @param {number[]} columnWidths Resolved column widths.
     * @param {number[]} rowHeights Computed row heights.
     * @param {_PdfBuiltInDescriptor} descriptor Built-in style descriptor.
     * @param {Array<Array<boolean>>} occupied Occupied cells for row and column spans.
     * @param {PdfPage} [page] Page used to add link annotations.
     * @returns {Rectangle} Bounds of the rendered grid slice.
     */
    PdfGrid.prototype._renderSlice = function (graphics, bounds, allRows, startRow, endRow, columnWidths, rowHeights, descriptor, occupied, page) {
        var _this = this;
        var headerCount = this._headers.length;
        var rowY = new Array(allRows.length).fill(0);
        rowY[0] = 0;
        for (var i = 1; i < allRows.length; i++) {
            rowY[i] = rowY[(i - 1)] + rowHeights[(i - 1)];
        }
        var sliceOriginY = rowY[startRow];
        var cellLayouts = [];
        var maxOccupiedY = bounds.y;
        var _loop_3 = function (rowIndex) {
            var row = allRows[rowIndex];
            var isHeader = rowIndex < headerCount;
            var colCursor = 0;
            var renderY = bounds.y + (rowY[rowIndex] - sliceOriginY);
            row.cells.forEach(function (cell) {
                while (colCursor < _this._numberOfColumns && occupied[rowIndex][colCursor]) {
                    colCursor++;
                }
                if (colCursor >= _this._numberOfColumns) {
                    return;
                }
                var cs = (cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
                var rs = (cell.style && typeof cell.style.rowSpan === 'number') ? cell.style.rowSpan : 1;
                var cellWidth = 0;
                for (var dc = 0; dc < cs; dc++) {
                    cellWidth += columnWidths[(colCursor + dc)] || 0;
                }
                for (var dr = 0; dr < rs; dr++) {
                    for (var dc = 0; dc < cs; dc++) {
                        if (dr === 0 && dc === 0) {
                            continue;
                        }
                        var occupiedRow = rowIndex + dr;
                        var occupiedColumn = colCursor + dc;
                        if (occupiedRow < occupied.length &&
                            occupiedColumn < _this._numberOfColumns) {
                            occupied[occupiedRow][occupiedColumn] = true;
                        }
                    }
                }
                if (cellWidth === 0) {
                    colCursor += cs;
                    return;
                }
                var cellHeight = 0;
                for (var dr = 0; dr < rs; dr++) {
                    cellHeight += rowHeights[(rowIndex + dr)] || 0;
                }
                var cellX = bounds.x;
                for (var dc = 0; dc < colCursor; dc++) {
                    cellX += columnWidths[dc] || 0;
                }
                var effectiveSpacing = _this._resolveCellSpacing(cell, row, colCursor, descriptor);
                var cellBounds = {
                    x: cellX + effectiveSpacing.left,
                    y: renderY + effectiveSpacing.top,
                    width: Math.max(cellWidth - effectiveSpacing.left - effectiveSpacing.right, 0),
                    height: Math.max(cellHeight - effectiveSpacing.top - effectiveSpacing.bottom, 0)
                };
                var effectivePadding = _this._resolveCellPadding(cell, row, colCursor, descriptor);
                var contentBounds = {
                    x: cellBounds.x + effectivePadding.left,
                    y: cellBounds.y + effectivePadding.top,
                    width: Math.max(cellBounds.width - effectivePadding.left - effectivePadding.right, 0),
                    height: Math.max(cellBounds.height - effectivePadding.top - effectivePadding.bottom, 0)
                };
                cellLayouts.push({
                    cellBounds: cellBounds,
                    contentBounds: contentBounds,
                    border: _this._resolveEffectiveBorder(cell, row, colCursor, descriptor),
                    background: _this._resolveEffectiveBackground(cell, row, colCursor, isHeader, descriptor, _this._isBuiltInBandedRow(rowIndex, headerCount, isHeader)),
                    cell: cell,
                    row: row,
                    isHeader: isHeader,
                    colIndex: colCursor
                });
                maxOccupiedY = Math.max(maxOccupiedY, cellBounds.y + cellBounds.height);
                colCursor += cs;
            });
        };
        for (var rowIndex = startRow; rowIndex < endRow; rowIndex++) {
            _loop_3(rowIndex);
        }
        var state = graphics.save();
        for (var ci = 0; ci < cellLayouts.length; ci++) {
            var layout = cellLayouts[ci];
            if (layout.background !== null) {
                if (this._isBackgroundImage(layout.background)) {
                    var imageBounds = this._resolveBackgroundImageBounds(layout.background, layout.contentBounds);
                    graphics.drawImage(layout.background.image, imageBounds);
                }
                else {
                    graphics.drawRectangle(layout.cellBounds, layout.background);
                }
            }
        }
        for (var ci = 0; ci < cellLayouts.length; ci++) {
            var layout = cellLayouts[ci];
            if (layout.cell.value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q) {
                var imageBounds = this._resolveImageBounds(layout.cell, layout.row, layout.colIndex, layout.contentBounds);
                graphics.drawImage(layout.cell.value, imageBounds);
            }
        }
        this._drawnBorderEdges.clear();
        for (var ci = 0; ci < cellLayouts.length; ci++) {
            var layout = cellLayouts[ci];
            this._drawResolvedCellBorder(graphics, layout.cellBounds, layout.border, layout.cell, // eslint-disable-line
            layout.row, layout.colIndex, allRows.indexOf(layout.row), startRow, endRow);
        }
        for (var ci = 0; ci < cellLayouts.length; ci++) {
            var layout = cellLayouts[ci];
            if (!(layout.cell.value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q) && !(layout.cell.value instanceof PdfGrid)) {
                var text = (layout.cell.value === null || typeof layout.cell.value === 'undefined') ?
                    '' : String(layout.cell.value);
                if (text.length > 0) {
                    var textProperties = this._resolveTextProperties(layout.cell, layout.row, layout.colIndex);
                    var vAlign = this._mapVerticalAlignment(textProperties.verticalAlignment);
                    var resolvedText = this._resolveBuiltInText(textProperties, layout.isHeader, layout.colIndex, descriptor);
                    var fmt = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_2__/* .PdfStringFormat */ .p(resolvedText.alignment, vAlign);
                    var font = resolvedText.font;
                    var brush = resolvedText.brush;
                    graphics.drawString(text, font, layout.contentBounds, brush, fmt);
                }
            }
        }
        var _loop_4 = function (ci) {
            var layout = cellLayouts[ci];
            if (layout.cell.value instanceof PdfGrid) {
                var childGrid = layout.cell.value;
                if (layout.contentBounds.width > 0 && layout.contentBounds.height > 0) {
                    var clipToCell = !(layout.cell.style &&
                        layout.cell.style.nestedGrid &&
                        layout.cell.style.nestedGrid.clipToCell === false);
                    var allowPagination = !!(layout.cell.style &&
                        layout.cell.style.nestedGrid &&
                        layout.cell.style.nestedGrid.allowPagination === true);
                    if (allowPagination && typeof page !== 'undefined') {
                        var parentRowLayouts = cellLayouts.filter(function (candidate) { return candidate.row === layout.row; });
                        this_2._renderNestedGridPaginated(childGrid, layout, graphics, page, parentRowLayouts);
                    }
                    else if (clipToCell) {
                        var clipState = graphics.save();
                        graphics.setClip(layout.contentBounds);
                        childGrid._layoutAndRender(graphics, layout.contentBounds, page);
                        graphics.restore(clipState);
                    }
                    else {
                        childGrid._layoutAndRender(graphics, layout.contentBounds, page);
                    }
                }
            }
        };
        var this_2 = this;
        for (var ci = 0; ci < cellLayouts.length; ci++) {
            _loop_4(ci);
        }
        if (typeof page !== 'undefined') {
            for (var ci = 0; ci < cellLayouts.length; ci++) {
                var layout = cellLayouts[ci];
                var link = layout.cell.link;
                if (typeof link !== 'undefined') {
                    this._createLinkAnnotation(page, layout.cellBounds, link);
                }
                else {
                    var cellValue = layout.cell.value; // eslint-disable-line
                    if (typeof cellValue === 'string' && (0,_utils__WEBPACK_IMPORTED_MODULE_7__/* ._isTextDerivedHyperlink */ .W2o)(cellValue)) {
                        var uriAnnotation = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_5__/* .PdfUriAnnotation */ .Aj(layout.cellBounds, cellValue);
                        page.annotations.add(uriAnnotation);
                    }
                }
            }
        }
        graphics.restore(state);
        var totalWidth = columnWidths.reduce(function (sum, w) { return sum + w; }, 0);
        var occupiedHeight = maxOccupiedY - bounds.y;
        return { x: bounds.x, y: bounds.y, width: totalWidth, height: Math.max(occupiedHeight, 0) };
    };
    PdfGrid.prototype._renderNestedGridPaginated = function (childGrid, layout, parentGraphics, parentPage, parentRowLayouts) {
        var _this = this;
        var childColWidths = childGrid._resolveColumnWidths(layout.contentBounds.width);
        var childDescriptor = (typeof childGrid._builtInStyle === 'number')
            ? childGrid._resolveBuiltInDescriptor(childGrid._builtInStyle)
            : null;
        var childAllRows = childGrid._headers.concat(childGrid._records);
        var childRowHeights = childGrid._computeRowHeights(childAllRows, childColWidths, childDescriptor);
        var childFirstBounds = {
            x: layout.contentBounds.x,
            y: layout.contentBounds.y,
            width: layout.contentBounds.width,
            height: layout.contentBounds.height
        };
        var childNonPaginatedRows = childGrid._detectNonPaginatedNestedRows(childAllRows);
        var childSlices = childGrid._computeLayout(parentPage, childFirstBounds, null, childColWidths, childRowHeights, childNonPaginatedRows);
        if (childSlices.length === 0) {
            return;
        }
        this._nestedDidContinue = childSlices.length > 1;
        var clipToCell = !(layout.cell.style &&
            layout.cell.style.nestedGrid &&
            layout.cell.style.nestedGrid.clipToCell === false);
        var parentBorder = layout.border; // eslint-disable-line
        var parentBackground = layout.background;
        var paddingTop = layout.contentBounds.y - layout.cellBounds.y;
        var paddingBottom = layout.cellBounds.height - layout.contentBounds.height - paddingTop;
        var repeatedHeaderHeight = childGrid._repeatHeader
            ? childRowHeights.slice(0, childGrid._headers.length)
                .reduce(function (sum, height) { return sum + height; }, 0)
            : 0;
        var drawFragment = function (slice, fragmentPage, fragmentGraphics, isFirst, isLast) {
            var repeatCount = isFirst ? 0 : slice.repeatHeaderCount;
            var repeatHeight = repeatCount > 0 ? repeatedHeaderHeight : 0;
            var fragmentContentHeight = repeatHeight + slice.drawBounds.height;
            var fragmentY = isFirst ? layout.cellBounds.y : 0;
            var fragmentContentY = fragmentY + paddingTop;
            var fragmentCellBounds = {
                x: layout.cellBounds.x,
                y: fragmentY,
                width: layout.cellBounds.width,
                height: fragmentContentHeight + paddingTop + paddingBottom
            };
            var fragmentContentBounds = {
                x: layout.contentBounds.x,
                y: fragmentContentY,
                width: layout.contentBounds.width,
                height: fragmentContentHeight
            };
            if (parentBackground !== null && parentBackground !== undefined) {
                if (_this._isBackgroundImage(parentBackground)) {
                    var imageBounds = _this._resolveBackgroundImageBounds(parentBackground, fragmentContentBounds);
                    fragmentGraphics.drawImage(parentBackground.image, imageBounds);
                }
                else {
                    fragmentGraphics.drawRectangle(fragmentCellBounds, parentBackground);
                }
            }
            if (!isFirst) {
                for (var siblingIndex = 0; siblingIndex < parentRowLayouts.length; siblingIndex++) {
                    var siblingLayout = parentRowLayouts[siblingIndex];
                    if (siblingLayout === layout) {
                        continue;
                    }
                    var siblingTopPadding = siblingLayout.contentBounds.y - siblingLayout.cellBounds.y;
                    var siblingBottomPadding = siblingLayout.cellBounds.height - siblingLayout.contentBounds.y -
                        siblingLayout.contentBounds.height;
                    var siblingFragmentBounds = {
                        x: siblingLayout.cellBounds.x,
                        y: fragmentY,
                        width: siblingLayout.cellBounds.width,
                        height: fragmentCellBounds.height
                    };
                    var siblingContentBounds = {
                        x: siblingLayout.contentBounds.x,
                        y: fragmentY + siblingTopPadding,
                        width: siblingLayout.contentBounds.width,
                        height: Math.max(siblingFragmentBounds.height - siblingTopPadding - siblingBottomPadding, 0)
                    };
                    if (siblingLayout.background !== null && siblingLayout.background !== undefined) {
                        if (_this._isBackgroundImage(siblingLayout.background)) {
                            var siblingImageBounds = _this._resolveBackgroundImageBounds(siblingLayout.background, siblingContentBounds);
                            fragmentGraphics.drawImage(siblingLayout.background.image, siblingImageBounds);
                        }
                        else {
                            fragmentGraphics.drawRectangle(siblingFragmentBounds, siblingLayout.background);
                        }
                    }
                    _this._renderParentCellFragmentBorder(fragmentGraphics, siblingFragmentBounds, siblingLayout.border, true, true);
                }
            }
            var renderContent = function () {
                if (repeatCount > 0) {
                    var headerBounds = {
                        x: layout.contentBounds.x,
                        y: fragmentContentY,
                        width: layout.contentBounds.width,
                        height: repeatHeight
                    };
                    var headerOccupied = childAllRows.map(function () {
                        return new Array(childGrid._numberOfColumns).fill(false);
                    });
                    childGrid._renderSlice(fragmentGraphics, headerBounds, childAllRows, 0, repeatCount, childColWidths, childRowHeights, childDescriptor, headerOccupied, fragmentPage);
                }
                var bodyBounds = {
                    x: layout.contentBounds.x,
                    y: fragmentContentY + repeatHeight,
                    width: layout.contentBounds.width,
                    height: slice.drawBounds.height
                };
                var bodyOccupied = childAllRows.map(function () {
                    return new Array(childGrid._numberOfColumns).fill(false);
                });
                childGrid._renderSlice(fragmentGraphics, bodyBounds, childAllRows, slice.startRow, slice.endRow, childColWidths, childRowHeights, childDescriptor, bodyOccupied, fragmentPage);
            };
            if (clipToCell) {
                var clipState = fragmentGraphics.save();
                fragmentGraphics.setClip(fragmentContentBounds);
                renderContent();
                fragmentGraphics.restore(clipState);
            }
            else {
                renderContent();
            }
            // Close the nested parent cell at the top of every physical page.
            // Close this physical fragment even when more child rows continue later.
            // The next page opens a new fragment with its own top border.
            _this._renderParentCellFragmentBorder(fragmentGraphics, fragmentCellBounds, parentBorder, true, true);
            if (isLast) {
                _this._nestedContinuationPage = fragmentPage;
                _this._nestedContinuationY =
                    fragmentCellBounds.y + fragmentCellBounds.height;
            }
        };
        for (var si = 0; si < childSlices.length; si++) {
            var slice = childSlices[si];
            var isFirst = si === 0;
            var isLast = si === childSlices.length - 1;
            drawFragment(slice, isFirst ? parentPage : slice.page, isFirst ? parentGraphics : slice.page.graphics, isFirst, isLast);
        }
    };
    PdfGrid.prototype._renderParentCellFragmentBorder = function (graphics, cellBounds, border, // eslint-disable-line
    isFirst, isLast) {
        if (border === null || border === undefined) {
            return;
        }
        var base = {
            left: this._copyPen(this._defaultBorder), right: this._copyPen(this._defaultBorder),
            top: this._copyPen(this._defaultBorder), bottom: this._copyPen(this._defaultBorder),
            renderMode: 'rectangle'
        };
        var resolved = border.renderMode
            ? border : this._mergeBorderLevel(base, border);
        var mask = this._normalizeBorderMask(this._borderType); // eslint-disable-line
        var drawLeft = mask.left;
        var drawRight = mask.right;
        var drawTop = isFirst && mask.top;
        var drawBottom = isLast && mask.bottom;
        var leftX = cellBounds.x;
        var rightX = cellBounds.x + cellBounds.width;
        var topY = cellBounds.y;
        var bottomY = cellBounds.y + cellBounds.height;
        var horizontalStart = leftX - (drawLeft ? resolved.left.width / 2 : 0);
        var horizontalEnd = rightX + (drawRight ? resolved.right.width / 2 : 0);
        var verticalStart = topY - (drawTop ? resolved.top.width / 2 : 0);
        var verticalEnd = bottomY + (drawBottom ? resolved.bottom.width / 2 : 0);
        if (drawLeft) {
            this._drawOwnedBorderLine(graphics, resolved.left, { x: leftX, y: verticalStart }, { x: leftX, y: verticalEnd });
        }
        if (drawRight) {
            this._drawOwnedBorderLine(graphics, resolved.right, { x: rightX, y: verticalStart }, { x: rightX, y: verticalEnd });
        }
        if (drawTop) {
            this._drawOwnedBorderLine(graphics, resolved.top, { x: horizontalStart, y: topY }, { x: horizontalEnd, y: topY });
        }
        if (drawBottom) {
            this._drawOwnedBorderLine(graphics, resolved.bottom, { x: horizontalStart, y: bottomY }, { x: horizontalEnd, y: bottomY });
        }
    };
    /**
     * Computes the total grid height (sum of all resolved row heights) without rendering.
     * Used by graphics-based draw overloads to verify complete-fit before any rendering occurs.
     *
     * @private
     * @param {number} availableWidth The available drawing width, in points.
     * @returns {number} The total computed grid height, in points.
     */
    PdfGrid.prototype._computeTotalGridHeight = function (availableWidth) {
        var _this = this;
        var columnWidths = this._resolveColumnWidths(availableWidth);
        var descriptor = (typeof this._builtInStyle === 'number')
            ? this._resolveBuiltInDescriptor(this._builtInStyle)
            : null;
        var allRows = this._headers.concat(this._records);
        var rowHeights = allRows.map(function (row) {
            if (typeof row.height === 'number') {
                return row.height;
            }
            var maxHeight = 0;
            var colCursor = 0;
            row.cells.forEach(function (cell) {
                colCursor++;
                var cs = (cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
                var rs = (cell.style && typeof cell.style.rowSpan === 'number') ? cell.style.rowSpan : 1;
                if (rs === 1) {
                    var cellWidth = 0;
                    for (var dc = 0; dc < cs; dc++) {
                        cellWidth += columnWidths[(colCursor - 1 + dc)] || 0;
                    }
                    var effectivePadding = _this._resolveCellPadding(cell, row, colCursor - 1, descriptor);
                    var effectiveBorderWidth = _this._resolveCellBorderWidth(cell, row, colCursor - 1, descriptor);
                    var effectiveSpacing = _this._resolveCellSpacing(cell, row, colCursor - 1, descriptor);
                    var contentWidth = Math.max(cellWidth - effectivePadding.left - effectivePadding.right -
                        (effectiveBorderWidth * 2)
                        - effectiveSpacing.left - effectiveSpacing.right, 0);
                    var contentHeight = 0;
                    if (cell.value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q) {
                        var image = cell.value;
                        var intrinsicW = image.width > 0 ? image.width : 1;
                        var intrinsicH = image.height > 0 ? image.height : 1;
                        if (contentWidth > 0) {
                            contentHeight = (intrinsicH / intrinsicW) * contentWidth;
                        }
                    }
                    else if (cell.value instanceof PdfGrid) {
                        var childGrid = cell.value;
                        var innerWidth_4 = Math.max(contentWidth, 1);
                        contentHeight = childGrid._computeTotalGridHeight(innerWidth_4);
                    }
                    else if (_this._getCellText(cell.value).length > 0) {
                        var textValue = _this._getCellText(cell.value);
                        var font = _this._defaultFont;
                        var format = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_2__/* .PdfStringFormat */ .p();
                        if (contentWidth > 0) {
                            var measured = font.measureString(textValue, { width: contentWidth,
                                height: 0 }, format, contentWidth, 0);
                            contentHeight = measured.height;
                        }
                    }
                    var required = contentHeight + effectivePadding.top + effectivePadding.bottom +
                        effectiveBorderWidth + effectiveSpacing.top + effectiveSpacing.bottom;
                    maxHeight = Math.max(maxHeight, required);
                }
                colCursor += cs - 1;
            });
            return Math.max(maxHeight, 4);
        });
        return rowHeights.reduce(function (sum, h) { return sum + h; }, 0);
    };
    /**
     * Scans all rows and returns the set of row indices (in allRows = headers+records array)
     * that contain at least one cell whose value is a PdfGrid with allowPagination !== true.
     * These rows must be treated as indivisible during vertical pagination (T-44).
     *
     * @private
     * @param {PdfGridRow[]} allRows All rows (headers concatenated with records).
     * @returns {Set<number>} Set of row indices with non-paginated nested grids.
     */
    PdfGrid.prototype._detectNonPaginatedNestedRows = function (allRows) {
        var result = [];
        for (var ri = 0; ri < allRows.length; ri++) {
            var row = allRows[ri];
            for (var ci = 0; ci < row.cells.length; ci++) {
                var cell = row.cells[ci];
                if (cell.value instanceof PdfGrid) {
                    var allowPagination = !!(cell.style &&
                        cell.style.nestedGrid &&
                        cell.style.nestedGrid.allowPagination === true);
                    if (!allowPagination) {
                        result.push(ri);
                        break;
                    }
                }
            }
        }
        return result;
    };
    /**
     * Scans all rows for nested grids and computes the minimum required width contributions.
     * Returns an array where each index represents the minimum required width for that column
     * due to nested grid minimum-width requirements. Returns 0 for columns with no nested constraints.
     *
     * @private
     * @returns {number[]} Minimum required widths per column due to nested grids.
     */
    PdfGrid.prototype._computeNestedGridMinimumWidths = function () {
        var _this = this;
        var minWidths = new Array(this._numberOfColumns).fill(0);
        var allRows = this._headers.concat(this._records);
        allRows.forEach(function (row) {
            var colCursor = 0;
            row.cells.forEach(function (cell) {
                var cs = (cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
                if (cell.value instanceof PdfGrid) {
                    var childGrid = cell.value;
                    var descriptor = (typeof _this._builtInStyle === 'number')
                        ? _this._resolveBuiltInDescriptor(_this._builtInStyle)
                        : null;
                    var effectivePadding = _this._resolveCellPadding(cell, row, colCursor, descriptor);
                    var effectiveBorderWidth = _this._resolveCellBorderWidth(cell, row, colCursor, descriptor);
                    var effectiveSpacing = _this._resolveCellSpacing(cell, row, colCursor, descriptor);
                    var mergedCellWidth = 0;
                    for (var dc = 0; dc < cs; dc++) {
                        var colIndex = colCursor + dc;
                        var explicitWidth = _this._columnWidths.get(colIndex);
                        mergedCellWidth += (typeof explicitWidth === 'number') ? explicitWidth : _this._defaultColumnWidth;
                    }
                    var childMinWidth = childGrid._resolveTotalWidth();
                    var neededTotalWidth = childMinWidth + effectivePadding.left + effectivePadding.right +
                        (effectiveBorderWidth * 2) + effectiveSpacing.left + effectiveSpacing.right;
                    if (neededTotalWidth > mergedCellWidth && cs > 0) {
                        var shortage = neededTotalWidth - mergedCellWidth;
                        var perColumnExpansion = shortage / cs;
                        for (var dc = 0; dc < cs; dc++) {
                            var colIndex = colCursor + dc;
                            minWidths[colIndex] = Math.max(minWidths[colIndex], perColumnExpansion);
                        }
                    }
                }
                colCursor += cs;
            });
        });
        return minWidths;
    };
    /**
     * Resolves the total width required by the current column model using explicit widths only.
     *
     * @private
     * @returns {number} The resolved total width, in points.
     */
    PdfGrid.prototype._resolveTotalWidth = function () {
        var total = 0;
        for (var index = 0; index < this._numberOfColumns; index++) {
            var explicitWidth = this._columnWidths.get(index);
            total += (typeof explicitWidth === 'number') ? explicitWidth : this._defaultColumnWidth;
        }
        return total;
    };
    /**
     * Resolves the final width of each logical column within the supplied available width.
     * Accounts for nested grid minimum-width requirements by expanding column allocations as needed.
     *
     * @private
     * @param {number} availableWidth The available drawing width, in points.
     * @returns {number[]} The resolved width of each column, in points.
     */
    PdfGrid.prototype._resolveColumnWidths = function (availableWidth) {
        var _this = this;
        var widths = new Array(this._numberOfColumns).fill(0);
        var explicitTotal = 0;
        var missing = [];
        for (var index = 0; index < this._numberOfColumns; index++) {
            var explicitWidth = this._columnWidths.get(index);
            if (typeof explicitWidth === 'number') {
                widths[index] = explicitWidth;
                explicitTotal += explicitWidth;
            }
            else {
                missing.push(index);
            }
        }
        if (missing.length > 0) {
            var remaining = Math.max(availableWidth - explicitTotal, 0);
            var share_1 = remaining / missing.length;
            missing.forEach(function (index) {
                widths[index] = share_1 > 0 ? share_1 : _this._defaultColumnWidth;
            });
        }
        // T-13: Incorporate nested grid minimum-width requirements
        var nestedMinWidths = this._computeNestedGridMinimumWidths();
        nestedMinWidths.forEach(function (minWidth, index) {
            if (minWidth > 0 && widths[index] < minWidth) {
                widths[index] = minWidth;
            }
        });
        return widths;
    };
    /**
     * Computes horizontal segments for column distribution based on horizontal overflow mode.
     * Each segment contains a contiguous range of logical columns that fit within available width.
     * T-23: onePage mode uses a single segment.
     * T-24-T-28: nextPage/lastPage modes partition columns into segments respecting column spans.
     *
     * @private
     * @param {number[]} columnWidths Resolved column widths for all logical columns.
     * @param {number} availableWidth Available drawing width per segment.
     * @returns {Array<{startCol: number, endCol: number, width: number}>} Segments: each with start column, end column (exclusive), and segment width.
     * @throws {Error} Throws for oversized spans, oversized columns, or no-progress segmentation.
     */
    PdfGrid.prototype._computeSegments = function (columnWidths, availableWidth) {
        var tolerance = 1e-6;
        if (this._horizontalOverflow === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridHorizontalOverflowType */ .ng.onePage) {
            return [{
                    startCol: 0,
                    endCol: this._numberOfColumns,
                    width: columnWidths.reduce(function (sum, w) { return sum + w; }, 0)
                }];
        }
        var segments = [];
        var currentStart = 0;
        var allRows = this._headers.concat(this._records);
        while (currentStart < this._numberOfColumns) {
            var currentEnd = currentStart;
            var segmentWidth = 0;
            var madeProgress = false;
            while (currentEnd < this._numberOfColumns) {
                var colWidth = columnWidths[currentEnd];
                if (colWidth > availableWidth + tolerance) {
                    throw new Error("PdfGrid: Column " + currentEnd + " width (" + colWidth.toFixed(2) + " points) exceeds maximum segment width (" + availableWidth.toFixed(2) + " points).");
                }
                if (segmentWidth + colWidth <= availableWidth + tolerance) {
                    segmentWidth += colWidth;
                    currentEnd++;
                    madeProgress = true;
                }
                else {
                    break;
                }
            }
            if (!madeProgress) {
                throw new Error("PdfGrid: Horizontal segmentation cannot make forward progress at column " + currentStart + "; no column fits in available width.");
            }
            var adjustedEnd = currentEnd;
            for (var rowIndex = 0; rowIndex < allRows.length; rowIndex++) {
                var row = allRows[rowIndex];
                var colCursor = 0;
                for (var cellIndex = 0; cellIndex < row.cells.length; cellIndex++) {
                    var cell = row.cells[cellIndex];
                    var cs = (cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
                    if (colCursor >= currentStart && colCursor < adjustedEnd && colCursor + cs > adjustedEnd) {
                        adjustedEnd = colCursor;
                    }
                    colCursor += cs;
                    if (colCursor >= currentEnd) {
                        break;
                    }
                }
            }
            if (adjustedEnd === currentStart) {
                throw new Error("PdfGrid: Column span at segment boundary starting column " + currentStart + " cannot be kept intact within available width.");
            }
            segments.push({
                startCol: currentStart,
                endCol: adjustedEnd,
                width: columnWidths.slice(currentStart, adjustedEnd).reduce(function (sum, w) { return sum + w; }, 0)
            });
            currentStart = adjustedEnd;
        }
        return segments;
    };
    /**
     * Builds the immutable horizontal segment plan: for each segment, stores assigned column indices,
     * resolved column widths, first/last visible border flags, original logical row indices for banding,
     * and the set of valid span anchors.
     * T-30: Segment plan construction.
     *
     * @private
     * @param {Array<{startCol: number, endCol: number, width: number}>} segments Computed segments from _computeSegments.
     * @returns {void} Populates this._segmentPlan.
     */
    PdfGrid.prototype._buildSegmentPlan = function (segments) {
        var allRows = this._headers.concat(this._records);
        this._segmentPlan = [];
        for (var segIdx = 0; segIdx < segments.length; segIdx++) {
            var segment = segments[segIdx]; // eslint-disable-line
            var isFirstSegment = (segIdx === 0);
            var isLastSegment = (segIdx === segments.length - 1);
            var validSpanAnchors = new Set();
            for (var rowIdx = 0; rowIdx < allRows.length; rowIdx++) {
                var row = allRows[rowIdx];
                var colCursor = 0;
                for (var cellIdx = 0; cellIdx < row.cells.length; cellIdx++) {
                    var cell = row.cells[cellIdx];
                    var cs = (cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
                    if (colCursor >= segment.startCol && colCursor < segment.endCol) {
                        if (colCursor + cs <= segment.endCol) {
                            validSpanAnchors.add(rowIdx * this._numberOfColumns + colCursor);
                        }
                    }
                    colCursor += cs;
                    if (colCursor >= this._numberOfColumns) {
                        break;
                    }
                }
            }
            var logicalRowIndices = new Map();
            for (var rowIdx = 0; rowIdx < allRows.length; rowIdx++) {
                logicalRowIndices.set(rowIdx, rowIdx);
            }
            var headers = [];
            for (var hIdx = 0; hIdx < this._headers.length; hIdx++) {
                var headerRow = this._headers[hIdx];
                var headerCells = [];
                var colCursor = 0;
                for (var cellIdx = 0; cellIdx < headerRow.cells.length; cellIdx++) {
                    var cell = headerRow.cells[cellIdx];
                    var cs = (cell.style && typeof cell.style.columnSpan === 'number') ? cell.style.columnSpan : 1;
                    var rs = (cell.style && typeof cell.style.rowSpan === 'number') ? cell.style.rowSpan : 1;
                    if (colCursor >= segment.startCol && colCursor < segment.endCol) {
                        var cellValue = (cell.value !== undefined ? cell.value : null);
                        headerCells.push({
                            cellIndex: cellIdx,
                            colStart: colCursor,
                            colEnd: Math.min(colCursor + cs, segment.endCol),
                            colSpan: cs,
                            rowSpan: rs,
                            value: cellValue,
                            style: cell.style || {},
                            bounds: { x: 0, y: 0, width: 0, height: 0 },
                            contentBounds: { x: 0, y: 0, width: 0, height: 0 }
                        });
                    }
                    colCursor += cs;
                    if (colCursor >= this._numberOfColumns) {
                        break;
                    }
                }
                if (headerCells.length > 0) {
                    headers.push({
                        rowIndex: hIdx,
                        cells: headerCells,
                        bounds: { x: 0, y: 0, width: segment.width, height: 0 }
                    });
                }
            }
            this._segmentPlan.push({
                startCol: segment.startCol,
                endCol: segment.endCol,
                width: segment.width,
                isFirstSegment: isFirstSegment,
                isLastSegment: isLastSegment,
                validSpanAnchors: validSpanAnchors,
                headers: headers,
                logicalRowIndices: logicalRowIndices
            });
        }
    };
    /**
     * Computes segment-specific first/last-column border flags using original logical column indices
     * so built-in styles that mark edge columns resolve correctly within each segment.
     * T-33: Per-segment border classification.
     *
     * @private
     * @param {number} logicalColumnIndex The original column index in the grid.
     * @param {number} segmentIndex The segment index.
     * @returns {{isFirst: boolean, isLast: boolean}} Flags indicating if column is first/last in segment.
     */
    PdfGrid.prototype._getSegmentColumnBorderFlags = function (logicalColumnIndex, segmentIndex) {
        if (segmentIndex < 0 || segmentIndex >= this._segmentPlan.length) {
            return { isFirst: false, isLast: false };
        }
        var segment = this._segmentPlan[segmentIndex];
        var isFirst = (logicalColumnIndex === segment.startCol);
        var isLast = (logicalColumnIndex === segment.endCol - 1);
        return { isFirst: isFirst, isLast: isLast };
    };
    /**
     * Lays out and renders the complete grid within the supplied graphics context and bounds.
     *
     * @private
     * @param {PdfGraphics} graphics The graphics context on which to draw the grid.
     * @param {Rectangle} bounds The bounds within which the grid will be drawn.
     * @param {PdfPage} page The PdfPage within which the grid will be drawn.
     * @returns {Rectangle} The occupied bounds of the rendered content.
     */
    PdfGrid.prototype._layoutAndRender = function (graphics, bounds, page) {
        var _this = this;
        var columnWidths = this._resolveColumnWidths(bounds.width);
        var totalExplicit = columnWidths.reduce(function (sum, w) { return sum + w; }, 0);
        if (totalExplicit > bounds.width && bounds.width > 0) {
            var scale = bounds.width / totalExplicit;
            for (var index = 0; index < columnWidths.length; index++) {
                columnWidths[index] *= scale;
            }
        }
        var descriptor = (typeof this._builtInStyle === 'number')
            ? this._resolveBuiltInDescriptor(this._builtInStyle)
            : null;
        var headerCount = this._headers.length;
        var allRows = this._headers.concat(this._records);
        var rowCount = allRows.length;
        this._validateAllPadding(allRows);
        this._validateAllSpacing();
        this._validateRowHeights(allRows);
        var rowHeights = allRows.map(function (row, rowIndex) {
            if (typeof row.height === 'number') {
                return row.height;
            }
            var maxHeight = 0;
            var colCursor = 0;
            row.cells.forEach(function (cell, cellIndex) {
                while (colCursor < _this._numberOfColumns) {
                    colCursor++;
                    break;
                }
                var cs = (cell.style && typeof cell.style.columnSpan === 'number') ?
                    cell.style.columnSpan : 1;
                var rs = (cell.style && typeof cell.style.rowSpan === 'number') ?
                    cell.style.rowSpan : 1;
                if (rs === 1) {
                    var cellWidth = 0;
                    for (var dc = 0; dc < cs; dc++) {
                        cellWidth += columnWidths[(colCursor - 1 + dc)] || 0;
                    }
                    var effectivePadding = _this._resolveCellPadding(cell, row, colCursor - 1, descriptor);
                    var effectiveBorderWidth = _this._resolveCellBorderWidth(cell, row, colCursor - 1, descriptor);
                    var effectiveSpacing = _this._resolveCellSpacing(cell, row, colCursor - 1, descriptor);
                    var contentHeight = 0;
                    if (cell.value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q) {
                        _this._validateImageCell(cell, cellIndex, rowIndex);
                        var image = cell.value;
                        var intrinsicW = image.width > 0 ? image.width : 1;
                        var intrinsicH = image.height > 0 ? image.height : 1;
                        var ratio = intrinsicW / intrinsicH;
                        var imgProps = (cell.style && cell.style.imageProperties) ? cell.style.imageProperties : {};
                        var hasExplicitW = typeof imgProps.width === 'number';
                        var hasExplicitH = typeof imgProps.height === 'number';
                        var fitType = imgProps.fitType;
                        var innerWidth_5 = Math.max(cellWidth - effectivePadding.left -
                            effectivePadding.right, 1);
                        if (fitType === 3) {
                            contentHeight = intrinsicH;
                        }
                        else if (hasExplicitW && hasExplicitH) {
                            var explicitW = imgProps.width;
                            var explicitH = imgProps.height;
                            if (fitType === 0) {
                                contentHeight = explicitW / ratio;
                            }
                            else if (fitType === 1) {
                                contentHeight = explicitH;
                            }
                            else if (fitType === 2) {
                                var scaleW = explicitW / intrinsicW;
                                var scaleH = explicitH / intrinsicH;
                                contentHeight = intrinsicH * Math.min(scaleW, scaleH);
                            }
                            else {
                                contentHeight = explicitH;
                            }
                        }
                        else if (hasExplicitW) {
                            contentHeight = imgProps.width / ratio;
                        }
                        else if (hasExplicitH) {
                            contentHeight = imgProps.height;
                        }
                        else if (fitType === 0) {
                            contentHeight = innerWidth_5 / ratio;
                        }
                        else if (fitType === 1 || fitType === 2) {
                            contentHeight = intrinsicH;
                        }
                        else {
                            contentHeight = intrinsicH;
                        }
                    }
                    else if (cell.value instanceof PdfGrid) {
                        var childGrid = cell.value;
                        var innerWidth_6 = Math.max(cellWidth - effectivePadding.left -
                            effectivePadding.right, 1);
                        contentHeight = childGrid._computeTotalGridHeight(innerWidth_6);
                    }
                    else {
                        var text = _this._getCellText(cell.value);
                        var innerWidth_7 = Math.max(cellWidth - effectivePadding.left -
                            effectivePadding.right, 1);
                        var font = _this._resolveTextProperties(cell, row, colCursor - 1).font ||
                            _this._defaultFont;
                        contentHeight = _this._measureCellTextHeight(text, font, innerWidth_7);
                    }
                    var required = contentHeight + effectivePadding.top + effectivePadding.bottom +
                        effectiveBorderWidth + effectiveSpacing.top + effectiveSpacing.bottom;
                    maxHeight = Math.max(maxHeight, required);
                }
                colCursor += cs - 1;
            });
            return Math.max(maxHeight, 4);
        });
        this._reconcileRowSpanHeights(allRows, columnWidths, rowHeights, descriptor);
        var rowY = new Array(rowCount).fill(0);
        rowY[0] = bounds.y;
        for (var i = 1; i < rowCount; i++) {
            rowY[i] = rowY[(i - 1)] + rowHeights[(i - 1)];
        }
        var occupied = allRows.map(function () { return new Array(_this._numberOfColumns).fill(false); });
        this._drawnBorderEdges.clear();
        allRows.forEach(function (row, rowIndex) {
            var isHeader = rowIndex < headerCount;
            var colCursor = 0;
            row.cells.forEach(function (cell) {
                while (colCursor < _this._numberOfColumns && occupied[rowIndex][colCursor]) {
                    colCursor++;
                }
                if (colCursor >= _this._numberOfColumns) {
                    return;
                }
                var cs = (cell.style && typeof cell.style.columnSpan === 'number') ?
                    cell.style.columnSpan : 1;
                var rs = (cell.style && typeof cell.style.rowSpan === 'number') ?
                    cell.style.rowSpan : 1;
                var cellWidth = 0;
                for (var dc = 0; dc < cs; dc++) {
                    cellWidth += columnWidths[(colCursor + dc)] || 0;
                }
                var cellHeight = 0;
                for (var dr = 0; dr < rs; dr++) {
                    cellHeight += rowHeights[(rowIndex + dr)] || 0;
                }
                var cellX = bounds.x;
                for (var dc = 0; dc < colCursor; dc++) {
                    cellX += columnWidths[dc] || 0;
                }
                var effectiveSpacing2 = _this._resolveCellSpacing(cell, row, colCursor, descriptor);
                var cellBounds = {
                    x: cellX + effectiveSpacing2.left,
                    y: rowY[rowIndex] + effectiveSpacing2.top,
                    width: Math.max(cellWidth - effectiveSpacing2.left - effectiveSpacing2.right, 0),
                    height: Math.max(cellHeight - effectiveSpacing2.top - effectiveSpacing2.bottom, 0)
                };
                for (var dr = 0; dr < rs; dr++) {
                    for (var dc = 0; dc < cs; dc++) {
                        if (dr === 0 && dc === 0) {
                            continue;
                        }
                        occupied[(rowIndex + dr)][(colCursor + dc)] = true;
                    }
                }
                var effectiveBorder = _this._resolveEffectiveBorder(cell, row, colCursor, descriptor);
                var isBanded = _this._isBuiltInBandedRow(rowIndex, headerCount, isHeader);
                var effectiveBackground = _this._resolveEffectiveBackground(cell, row, colCursor, isHeader, descriptor, isBanded);
                if (effectiveBackground !== null && effectiveBackground instanceof _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfBrush */ .Dc) {
                    graphics.drawRectangle(cellBounds, effectiveBackground);
                }
                _this._drawResolvedCellBorder(graphics, cellBounds, effectiveBorder, cell, row, colCursor, rowIndex, 0, allRows.length);
                var effectivePadding2 = _this._resolveCellPadding(cell, row, colCursor, descriptor);
                var contentBounds = {
                    x: cellBounds.x + effectivePadding2.left,
                    y: cellBounds.y + effectivePadding2.top,
                    width: Math.max(cellBounds.width - effectivePadding2.left - effectivePadding2.right, 0),
                    height: Math.max(cellBounds.height - effectivePadding2.top - effectivePadding2.bottom, 0)
                };
                if (cell.value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q) {
                    var imageBounds = _this._resolveImageBounds(cell, row, colCursor, contentBounds);
                    graphics.drawImage(cell.value, imageBounds);
                }
                else if (cell.value instanceof PdfGrid) {
                    var childGrid = cell.value;
                    if (contentBounds.width > 0 && contentBounds.height > 0) {
                        // T-50: Thread page context so child link annotations are emitted.
                        childGrid._layoutAndRender(graphics, contentBounds, page);
                    }
                }
                else {
                    var text = _this._getCellText(cell.value);
                    if (text.length > 0) {
                        var textProperties = _this._resolveTextProperties(cell, row, colCursor);
                        var vAlign = _this._mapVerticalAlignment(textProperties.verticalAlignment);
                        var resolvedText = _this._resolveBuiltInText(textProperties, isHeader, colCursor, descriptor);
                        var format = new _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_2__/* .PdfStringFormat */ .p(resolvedText.alignment, vAlign);
                        var font = resolvedText.font;
                        var brush = resolvedText.brush;
                        graphics.drawString(text, font, contentBounds, brush, format);
                    }
                }
                colCursor += cs;
            });
        });
        if (typeof page !== 'undefined') {
            var annotCursorY = bounds.y;
            var annotAllRows = this._headers.concat(this._records);
            for (var ri = 0; ri < annotAllRows.length; ri++) {
                var annotRow = annotAllRows[ri];
                var annotRowHeight = rowHeights[ri];
                var annotCursorX = bounds.x;
                var annotColCursor = 0;
                for (var ci = 0; ci < annotRow.cells.length; ci++) {
                    var annotCell = annotRow.cells[ci];
                    var cs = (annotCell.style && typeof annotCell.style.columnSpan === 'number')
                        ? annotCell.style.columnSpan : 1;
                    var annotCellWidth = 0;
                    for (var dc = 0; dc < cs; dc++) {
                        annotCellWidth += columnWidths[(annotColCursor + dc)] || 0;
                    }
                    var annotCellBounds = {
                        x: annotCursorX, y: annotCursorY,
                        width: annotCellWidth, height: annotRowHeight
                    };
                    var link = annotCell.link;
                    if (typeof link !== 'undefined') {
                        this._createLinkAnnotation(page, annotCellBounds, link);
                    }
                    else {
                        var cellValue = annotCell.value; // eslint-disable-line
                        if (typeof cellValue === 'string' && (0,_utils__WEBPACK_IMPORTED_MODULE_7__/* ._isTextDerivedHyperlink */ .W2o)(cellValue)) {
                            var uriAnnotation = new _annotations_annotation__WEBPACK_IMPORTED_MODULE_5__/* .PdfUriAnnotation */ .Aj(annotCellBounds, cellValue);
                            page.annotations.add(uriAnnotation);
                        }
                    }
                    annotCursorX += annotCellWidth;
                    annotColCursor += cs;
                }
                annotCursorY += annotRowHeight;
            }
        }
        var totalWidth = columnWidths.reduce(function (sum, width) { return sum + width; }, 0);
        var totalHeight = rowHeights.reduce(function (sum, h) { return sum + h; }, 0);
        return { x: bounds.x, y: bounds.y, width: totalWidth, height: totalHeight };
    };
    /**
     * Validates a single spacing value. Throws if the value is not a finite number >= 0.
     *
     * @private
     * @param {any} value The value to validate.
     * @param {string} side The spacing side name for error messaging.
     * @param {string} context A descriptor for error messaging (e.g. "row 2 cell 1").
     * @returns {void}
     */
    PdfGrid.prototype._validateSpacingValue = function (value, side, context) {
        if (typeof value !== 'number') {
            throw new Error("PdfGrid spacing validation failed at " + context + ": '" + side + "'\n                            must be a finite number >= 0; received type '" + typeof value + "'.");
        }
        var n = value;
        if (!isFinite(n) || isNaN(n)) {
            throw new Error("PdfGrid spacing validation failed at " + context + ": '" + side + "'\n                             must be a finite number >= 0; received " + n + ".");
        }
        if (n < 0) {
            throw new Error("PdfGrid spacing validation failed at " + context + ": '" + side + "'\n                             must be a finite number >= 0; received " + n + ".");
        }
    };
    /**
     * Validates all spacing values on rows, cells, column styles, and the grid style before rendering.
     * Throws before any target modification if any spacing value is invalid.
     *
     * @private
     * @returns {void}
     */
    PdfGrid.prototype._validateAllSpacing = function () {
        if (this._style && typeof this._style.space !== 'undefined') {
            var gs = this._style.space;
            if (typeof gs !== 'number') {
                throw new Error('PdfGrid style space must be a positive finite number.');
            }
            if (!Number.isFinite(gs) || gs <= 0) {
                throw new Error('PdfGrid style space must be a positive finite number.');
            }
        }
    };
    /**
     * Resolves effective four-sided spacing for a cell using the full 5-level precedence chain.
     * When a numeric space value is provided, it is applied equally to all four sides.
     *
     * @private
     * @param {PdfGridCell} cell The cell being resolved.
     * @param {PdfGridRow} row The row containing the cell.
     * @param {number} colIndex The zero-based column index of the cell.
     * @param {_PdfBuiltInDescriptor} descriptor The built-in style descriptor or null.
     * @returns {object} Effective spacing.
     * @property {number} left Left spacing.
     * @property {number} right Right spacing.
     * @property {number} top Top spacing.
     * @property {number} bottom Bottom spacing.
     */
    PdfGrid.prototype._resolveCellSpacing = function (cell, row, colIndex, descriptor) {
        var gridSpace = this._style ? this._style.space : undefined;
        var builtInTop = descriptor ? (descriptor.cellSpacingTop || 0) : 0;
        var builtInBottom = descriptor ? (descriptor.cellSpacingBottom || 0) : 0;
        var builtInLeft = descriptor ? (descriptor.cellSpacingLeft || 0) : 0;
        var builtInRight = descriptor ? (descriptor.cellSpacingRight || 0) : 0;
        var effectiveSpace = typeof gridSpace === 'number' && gridSpace > 0 ? gridSpace : 0;
        var top = effectiveSpace > 0 ? effectiveSpace : builtInTop;
        var bottom = effectiveSpace > 0 ? effectiveSpace : builtInBottom;
        var left = effectiveSpace > 0 ? effectiveSpace : builtInLeft;
        var right = effectiveSpace > 0 ? effectiveSpace : builtInRight;
        return { left: left, right: right, top: top, bottom: bottom };
    };
    /**
     * Validates all explicit row heights in the given row array before any rendering occurs.
     * Throws if any explicit height is zero, negative, non-finite, or of a non-number type.
     *
     * @private
     * @param {PdfGridRow[]} rows All rows (headers + records) to validate.
     * @returns {void}
     */
    PdfGrid.prototype._validateRowHeights = function (rows) {
        rows.forEach(function (row, rowIndex) {
            if (typeof row.height !== 'undefined') {
                var h = row.height; // eslint-disable-line
                if (typeof h !== 'number') {
                    throw new Error("PdfGrid row height at index " + rowIndex + "\n                        must be a finite positive number; received type '" + typeof h + "'.");
                }
                var hNum = h;
                if (!isFinite(hNum) || isNaN(hNum)) {
                    throw new Error("PdfGrid row height at index " + rowIndex + "\n                        must be a finite positive number; received " + hNum + ".");
                }
                if (hNum <= 0) {
                    throw new Error("PdfGrid row height at index " + rowIndex + "\n                        must be a finite positive number; received " + hNum + ".");
                }
            }
        });
    };
    /**
     * Reconciles row-span height deficits. For each cell with rowSpan > 1, measures its required height
     * and distributes any deficit proportionally across the covered auto-height rows.
     *
     * @private
     * @param {PdfGridRow[]} allRows All rows (headers + records).
     * @param {number[]} columnWidths Resolved column widths.
     * @param {number[]} rowHeights Mutable row-height array to adjust in-place.
     * @param {_PdfBuiltInDescriptor} descriptor Built-in style descriptor or null.
     * @returns {void}
     */
    PdfGrid.prototype._reconcileRowSpanHeights = function (allRows, columnWidths, rowHeights, descriptor) {
        var _this = this;
        allRows.forEach(function (row, rowIndex) {
            var colCursor = 0;
            row.cells.forEach(function (cell, cellIndex) {
                var cs = (cell.style && typeof cell.style.columnSpan === 'number') ?
                    cell.style.columnSpan : 1;
                var rs = (cell.style && typeof cell.style.rowSpan === 'number') ?
                    cell.style.rowSpan : 1;
                if (rs > 1) {
                    var spanWidth = 0;
                    for (var dc = 0; dc < cs; dc++) {
                        spanWidth += columnWidths[(colCursor + dc)] || 0;
                    }
                    var effectivePadding = _this._resolveCellPadding(cell, row, colCursor, descriptor);
                    var effectiveBorderWidth = _this._resolveCellBorderWidth(cell, row, colCursor - 1, descriptor);
                    var contentHeight = 0;
                    if (cell.value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q) {
                        var image = cell.value;
                        var intrinsicW = image.width > 0 ? image.width : 1;
                        var intrinsicH = image.height > 0 ? image.height : 1;
                        var ratio = intrinsicW / intrinsicH;
                        var imgProps = (cell.style && cell.style.imageProperties) ? cell.style.imageProperties : {};
                        var hasExplicitW = typeof imgProps.width === 'number';
                        var hasExplicitH = typeof imgProps.height === 'number';
                        var fitType = imgProps.fitType;
                        var innerWidth_8 = Math.max(spanWidth - effectivePadding.left - effectivePadding.right, 1);
                        if (hasExplicitW && hasExplicitH) {
                            var explicitW = imgProps.width;
                            var explicitH = imgProps.height;
                            if (fitType === 0) {
                                contentHeight = explicitW / ratio;
                            }
                            else if (fitType === 1) {
                                contentHeight = explicitH;
                            }
                            else if (fitType === 2) {
                                contentHeight = intrinsicH * Math.min(explicitW / intrinsicW, explicitH / intrinsicH);
                            }
                            else {
                                contentHeight = explicitH;
                            }
                        }
                        else if (hasExplicitW) {
                            contentHeight = imgProps.width / ratio;
                        }
                        else if (hasExplicitH) {
                            contentHeight = imgProps.height;
                        }
                        else if (fitType === 0) {
                            contentHeight = innerWidth_8 / ratio;
                        }
                        else {
                            contentHeight = intrinsicH;
                        }
                    }
                    else {
                        var text = _this._getCellText(cell.value);
                        var innerWidth_9 = Math.max(spanWidth - effectivePadding.left - effectivePadding.right, 1);
                        var font = _this._resolveTextProperties(cell, row, colCursor - 1).font ||
                            _this._defaultFont;
                        contentHeight = _this._measureCellTextHeight(text, font, innerWidth_9);
                    }
                    var effectiveSpacing = _this._resolveCellSpacing(cell, row, colCursor, descriptor);
                    var requiredHeight = contentHeight + effectivePadding.top + effectivePadding.bottom +
                        effectiveBorderWidth + effectiveSpacing.top + effectiveSpacing.bottom;
                    var effectiveRs = Math.min(rs, allRows.length - rowIndex);
                    var coveredHeight = 0;
                    for (var dr = 0; dr < effectiveRs; dr++) {
                        coveredHeight += rowHeights[(rowIndex + dr)] || 0;
                    }
                    var deficit = requiredHeight - coveredHeight;
                    if (deficit > 0) {
                        var autoRows = [];
                        for (var dr = 0; dr < effectiveRs; dr++) {
                            var coveredRow = allRows[(rowIndex + dr)];
                            if (coveredRow && typeof coveredRow.height !== 'number') {
                                autoRows.push(rowIndex + dr);
                            }
                        }
                        if (autoRows.length > 0) {
                            var share_2 = deficit / autoRows.length;
                            autoRows.forEach(function (idx) {
                                rowHeights[idx] += share_2;
                            });
                        }
                        else {
                            // All covered rows are explicit — distribute across all covered rows
                            var share = deficit / effectiveRs;
                            for (var dr = 0; dr < effectiveRs; dr++) {
                                rowHeights[(rowIndex + dr)] += share;
                            }
                        }
                    }
                }
                colCursor += cs;
            });
        });
    };
    /**
     * Validates a single padding value. Throws if the value is not a finite number >= 0.
     *
     * @private
     * @param {any} value The value to validate.
     * @param {string} side The padding side name for error messaging.
     * @param {string} context A descriptor for error messaging (e.g. "row 2 cell 1").
     * @returns {void}
     */
    PdfGrid.prototype._validatePaddingValue = function (value, side, context) {
        if (typeof value !== 'number') {
            throw new Error("PdfGrid padding validation failed at " + context + ": '" + side + "'\n                must be a finite number >= 0; received type '" + typeof value + "'.");
        }
        var n = value;
        if (!isFinite(n) || isNaN(n)) {
            throw new Error("PdfGrid padding validation failed at " + context + ": '" + side + "'\n                must be a finite number >= 0; received " + n + ".");
        }
        if (n < 0) {
            throw new Error("PdfGrid padding validation failed at " + context + ": '" + side + "'\n                must be a finite number >= 0; received " + n + ".");
        }
    };
    /**
     * Validates all padding objects on rows, cells, column styles, and the grid style before rendering.
     * Throws before any target modification if any padding value is invalid.
     *
     * @private
     * @param {PdfGridRow[]} allRows All rows (headers + records).
     * @returns {void}
     */
    PdfGrid.prototype._validateAllPadding = function (allRows) {
        var _this = this;
        var sides = ['left', 'right', 'top', 'bottom'];
        if (this._style && this._style.padding) {
            var gp_1 = this._style.padding;
            sides.forEach(function (side) {
                var v = gp_1[side]; // eslint-disable-line
                if (typeof v !== 'undefined') {
                    _this._validatePaddingValue(v, side, 'grid style');
                }
            });
        }
        this._columns.forEach(function (col, colIdx) {
            if (col.style && col.style.padding) {
                var colPad_1 = col.style.padding;
                sides.forEach(function (side) {
                    var v = colPad_1[side]; // eslint-disable-line
                    if (typeof v !== 'undefined') {
                        _this._validatePaddingValue(v, side, "column " + colIdx + " style");
                    }
                });
            }
        });
        allRows.forEach(function (row, rowIndex) {
            if (row.style && row.style.padding) {
                var rp_1 = row.style.padding;
                sides.forEach(function (side) {
                    var v = rp_1[side]; // eslint-disable-line
                    if (typeof v !== 'undefined') {
                        _this._validatePaddingValue(v, side, "row " + rowIndex + " style");
                    }
                });
            }
            row.cells.forEach(function (cell, cellIndex) {
                if (cell.style && cell.style.padding) {
                    var cellPad_1 = cell.style.padding;
                    sides.forEach(function (side) {
                        var v = cellPad_1[side]; // eslint-disable-line
                        if (typeof v !== 'undefined') {
                            _this._validatePaddingValue(v, side, "row " + rowIndex + " cell " + cellIndex + " style");
                        }
                    });
                }
            });
        });
    };
    /**
     * Resolves effective four-sided padding for a cell using the full 5-level precedence chain.
     * Precedence per side: cell → row → column (data-source only) → grid → built-in → internal default.
     *
     * @private
     * @param {PdfGridCell} cell The cell being resolved.
     * @param {PdfGridRow} row The row containing the cell.
     * @param {number} colIndex The zero-based column index of the cell.
     * @param {_PdfBuiltInDescriptor} descriptor The built-in style descriptor or null.
     * @returns {object} Effective padding.
     */
    PdfGrid.prototype._resolveCellPadding = function (cell, row, colIndex, descriptor) {
        var cellPad = cell.style ? cell.style.padding : undefined;
        var rowPad = row.style ? row.style.padding : undefined;
        var colStyle = this._resolveColumnStyle(colIndex);
        var colPad = colStyle ? colStyle.padding : undefined;
        var gridPad = this._style ? this._style.padding : undefined;
        var builtInLeft = descriptor ? (descriptor.cellPaddingLeft || 0) : 0;
        var builtInRight = descriptor ? (descriptor.cellPaddingRight || 0) : 0;
        var builtInTop = descriptor ? (descriptor.cellPaddingTop || 0) : 0;
        var builtInBottom = descriptor ? (descriptor.cellPaddingBottom || 0) : 0;
        var left = this._defaultPadding.left;
        if (cellPad && typeof cellPad.left === 'number') {
            left = cellPad.left;
        }
        else if (rowPad && typeof rowPad.left === 'number') {
            left = rowPad.left;
        }
        else if (colPad && typeof colPad.left === 'number') {
            left = colPad.left;
        }
        else if (gridPad && typeof gridPad.left === 'number') {
            left = gridPad.left;
        }
        else if (descriptor) {
            left = builtInLeft;
        }
        var right = this._defaultPadding.right;
        if (cellPad && typeof cellPad.right === 'number') {
            right = cellPad.right;
        }
        else if (rowPad && typeof rowPad.right === 'number') {
            right = rowPad.right;
        }
        else if (colPad && typeof colPad.right === 'number') {
            right = colPad.right;
        }
        else if (gridPad && typeof gridPad.right === 'number') {
            right = gridPad.right;
        }
        else if (descriptor) {
            right = builtInRight;
        }
        var top = this._defaultPadding.top;
        if (cellPad && typeof cellPad.top === 'number') {
            top = cellPad.top;
        }
        else if (rowPad && typeof rowPad.top === 'number') {
            top = rowPad.top;
        }
        else if (colPad && typeof colPad.top === 'number') {
            top = colPad.top;
        }
        else if (gridPad && typeof gridPad.top === 'number') {
            top = gridPad.top;
        }
        else if (descriptor) {
            top = builtInTop;
        }
        var bottom = this._defaultPadding.bottom;
        if (cellPad && typeof cellPad.bottom === 'number') {
            bottom = cellPad.bottom;
        }
        else if (rowPad && typeof rowPad.bottom === 'number') {
            bottom = rowPad.bottom;
        }
        else if (colPad && typeof colPad.bottom === 'number') {
            bottom = colPad.bottom;
        }
        else if (gridPad && typeof gridPad.bottom === 'number') {
            bottom = gridPad.bottom;
        }
        else if (descriptor) {
            bottom = builtInBottom;
        }
        return { left: left, right: right, top: top, bottom: bottom };
    };
    /**
     * Resolves the effective border width of a cell.
     *
     * @private
     * @param {PdfGridCell} cell Current cell.
     * @param {PdfGridRow} row Current row.
     * @param {number} colIndex Current column index.
     * @param {_PdfBuiltInDescriptor} descriptor Built-in style descriptor.
     * @returns {number} Effective border width.
     */
    PdfGrid.prototype._resolveCellBorderWidth = function (cell, row, colIndex, descriptor) {
        var b = this._resolveEffectiveBorder(cell, row, colIndex, descriptor);
        return Math.max(b.left.width, b.right.width, b.top.width, b.bottom.width);
    };
    /**
     * Maps a PdfTemplateHorizontalAlignment to the corresponding PdfTextAlignment.
     *
     * @private
     * @param {PdfTemplateHorizontalAlignment} alignment Source alignment.
     * @returns {PdfTextAlignment} Mapped PdfTextAlignment.
     */
    PdfGrid.prototype._mapHorizontalAlignment = function (alignment) {
        switch (alignment) {
            case _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfTemplateHorizontalAlignment */ .Mf.center:
                return _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfTextAlignment */ .P4.center;
            case _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfTemplateHorizontalAlignment */ .Mf.right:
                return _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfTextAlignment */ .P4.right;
            default:
                return _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfTextAlignment */ .P4.left;
        }
    };
    /**
     * Maps a PdfTemplateVerticalAlignment to the corresponding PdfVerticalAlignment.
     *
     * @private
     * @param {PdfTemplateVerticalAlignment} alignment Source alignment.
     * @returns {PdfVerticalAlignment} Mapped PdfVerticalAlignment.
     */
    PdfGrid.prototype._mapVerticalAlignment = function (alignment) {
        switch (alignment) {
            case _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfTemplateVerticalAlignment */ .yh.middle:
                return _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_2__/* .PdfVerticalAlignment */ .K.middle;
            case _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfTemplateVerticalAlignment */ .yh.bottom:
                return _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_2__/* .PdfVerticalAlignment */ .K.bottom;
            default:
                return _fonts_pdf_string_format__WEBPACK_IMPORTED_MODULE_2__/* .PdfVerticalAlignment */ .K.top;
        }
    };
    /**
     * Validates the image resource and image dimension properties of a cell before any rendering takes place.
     *
     * @private
     * @param {PdfGridCell} cell The cell whose image is to be validated.
     * @param {number} cellIndex Zero-based visual column index of the cell.
     * @param {number} rowIndex Zero-based row index.
     * @returns {void} Nothing.
     */
    PdfGrid.prototype._validateImageCell = function (cell, cellIndex, rowIndex) {
        if (!(cell.value instanceof _graphics_images_pdf_image__WEBPACK_IMPORTED_MODULE_4__/* .PdfImage */ .Q)) {
            throw new Error("PdfGrid image validation failed at row " + rowIndex + ", cell " + cellIndex + ": cell value is not a valid PdfImage instance.");
        }
        if (cell.style && cell.style.imageProperties) {
            var img = cell.style.imageProperties;
            if (typeof img.width === 'number') {
                if (!isFinite(img.width) || img.width <= 0) {
                    throw new Error("PdfGrid image validation failed at row " + rowIndex + ", cell " + cellIndex + ": explicit image width must be a finite positive number.");
                }
            }
            if (typeof img.height === 'number') {
                if (!isFinite(img.height) || img.height <= 0) {
                    throw new Error("PdfGrid image validation failed at row " + rowIndex + ", cell " + cellIndex + ": explicit image height must be a finite positive number.");
                }
            }
        }
    };
    /**
     * Resolves the image drawing bounds within a cell.
     *
     * @private
     * @param {PdfGridCell} cell Cell containing the image.
     * @param {PdfGridRow} row Current row.
     * @param {number} colIndex Current column index.
     * @param {Rectangle} contentBounds Available content bounds.
     * @returns {Rectangle} Resolved image bounds.
     */
    PdfGrid.prototype._resolveImageBounds = function (cell, row, colIndex, contentBounds) {
        var image = cell.value;
        var intrinsicW = image.width > 0 ? image.width : 1;
        var intrinsicH = image.height > 0 ? image.height : 1;
        var ratio = intrinsicW / intrinsicH;
        var imgProps = this._resolveImageProperties(cell, row, colIndex);
        return (0,_utils__WEBPACK_IMPORTED_MODULE_7__/* ._resolveImageDrawBounds */ .o96)(intrinsicW, intrinsicH, ratio, imgProps, contentBounds);
    };
    /**
     * Resolves the drawing bounds for a cell background image.
     *
     * @private
     * @param {PdfBackgroundImage} bgConfig Background image configuration.
     * @param {Rectangle} contentBounds Available content bounds.
     * @returns {Rectangle} Resolved image bounds.
     */
    PdfGrid.prototype._resolveBackgroundImageBounds = function (bgConfig, contentBounds) {
        var image = bgConfig.image;
        var intrinsicW = image.width > 0 ? image.width : 1;
        var intrinsicH = image.height > 0 ? image.height : 1;
        var ratio = intrinsicW / intrinsicH;
        var imgProps = bgConfig.imageProperties || {};
        return (0,_utils__WEBPACK_IMPORTED_MODULE_7__/* ._resolveImageDrawBounds */ .o96)(intrinsicW, intrinsicH, ratio, imgProps, contentBounds);
    };
    /**
     * Resolves the effective border pen for a cell.
     *
     * @private
     * @param {PdfGridCell} cell Current cell.
     * @param {PdfGridRow} row Current row.
     * @param {number} colIndex Current column index.
     * @returns {boolean} Explicite border true/false.
     */
    PdfGrid.prototype._hasExplicitBorder = function (cell, row, colIndex) {
        if (cell.style && cell.style.border) {
            return true;
        }
        if (row.style && row.style.border) {
            return true;
        }
        var columnStyle = this._resolveColumnStyle(colIndex);
        return !!((columnStyle && columnStyle.border) || (this._style && this._style.border));
    };
    /**
     * Determines if the provided value is an instance of PdfPen.
     *
     * @private
     * @param {any} value The value to check.
     * @returns {boolean} True if the value is a PdfPen, otherwise false.
     */
    PdfGrid.prototype._isPdfPen = function (value) { return value instanceof _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfPen */ .Qj; }; // eslint-disable-line
    /**
     * Initializes the border mode based on the provided style.
     *
     * @private
     * @param {PdfGridStyle} style The grid style containing border information.
     * @returns {void}
     */
    PdfGrid.prototype._initializeBorderMode = function (style) {
        var border = style ? style.border : undefined; // eslint-disable-line
        this._borderType = border && !this._isPdfPen(border) && typeof border.type === 'number'
            ? border.type : _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.All;
        this._validateBorderMask(this._borderType);
    };
    /**
     * Validates the provided border mask value.
     *
     * @private
     * @param {PdfGridBorderType} value The border mask value to validate.
     * @throws {Error} If the value is not a valid PdfGridBorderType mask.
     * @returns {void}
     */
    PdfGrid.prototype._validateBorderMask = function (value) {
        var known = _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.All | _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Left | _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Right |
            _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Top | _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Bottom | _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.InsideVertical |
            _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.InsideHorizontal | _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Inside | _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Outside;
        if (typeof value !== 'number' || !Number.isFinite(value) || Math.floor(value) !== value || value < 0 || (value & ~known) !== 0) {
            throw new Error('PdfGrid border type contains an invalid PdfGridBorderType mask.');
        }
    };
    /**
     * Normalizes the border mask value and returns an object indicating which borders are selected.
     *
     * @private
     * @param {PdfGridBorderType} value The border mask value to normalize.
     * @returns {object} An object with boolean flags for each border side.
     */
    PdfGrid.prototype._normalizeBorderMask = function (value) {
        this._validateBorderMask(value);
        var mask = value;
        if ((mask & _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Inside) !== 0) {
            mask |= _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.InsideVertical | _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.InsideHorizontal;
        }
        if ((mask & _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Outside) !== 0) {
            mask |= _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Left | _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Right | _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Top | _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Bottom;
        }
        var exclude = (mask & _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.All) !== 0;
        var selected = function (flag) {
            return exclude ? (mask & flag) === 0 : (mask & flag) !== 0;
        };
        return {
            left: selected(_enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Left),
            right: selected(_enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Right),
            top: selected(_enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Top),
            bottom: selected(_enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.Bottom),
            insideVertical: selected(_enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.InsideVertical),
            insideHorizontal: selected(_enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.InsideHorizontal)
        };
    };
    /**
     * Creates a copy of the provided PdfPen instance.
     *
     * @private
     * @param {PdfPen} pen The pen to copy.
     * @returns {PdfPen} A new PdfPen instance with the same properties.
     */
    PdfGrid.prototype._copyPen = function (pen) {
        var source = pen; // eslint-disable-line
        var result = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfPen */ .Qj(source.color || { r: 0, g: 0, b: 0 }, source.width);
        var target = result; // eslint-disable-line
        if (typeof source.style !== 'undefined') {
            target.style = source.style;
        }
        if (typeof source.dashStyle !== 'undefined') {
            target.dashStyle = source.dashStyle;
        }
        if (typeof source.dashOffset !== 'undefined') {
            target.dashOffset = source.dashOffset;
        }
        if (typeof source.dashPattern !== 'undefined') {
            target.dashPattern = Array.isArray(source.dashPattern) ? source.dashPattern.slice() : source.dashPattern;
        }
        if (typeof source.lineCap !== 'undefined') {
            target.lineCap = source.lineCap;
        }
        if (typeof source.lineJoin !== 'undefined') {
            target.lineJoin = source.lineJoin;
        }
        return result;
    };
    /**
     * Resolves the effective pen for a specific border side, inheriting properties as needed.
     *
     * @private
     * @param {PdfGridPen} side The side-specific pen definition.
     * @param {PdfPen} inherited The inherited pen to use as a base.
     * @param {number} [width] Optional width override.
     * @returns {PdfPen} The resolved PdfPen for the border side.
     */
    PdfGrid.prototype._sidePen = function (side, inherited, width) {
        var source = side || {};
        var parent = inherited; // eslint-disable-line
        var result = new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfPen */ .Qj(source.color || parent.color || { r: 0, g: 0, b: 0 }, typeof width === 'number' ? width : inherited.width);
        var target = result; // eslint-disable-line
        target.style = typeof source.style !== 'undefined' ? source.style : parent.style;
        target.dashStyle = target.style;
        target.dashOffset = typeof source.dashOffset !== 'undefined' ? source.dashOffset : parent.dashOffset;
        var pattern = source.dashPattern || parent.dashPattern;
        if (Array.isArray(pattern)) {
            target.dashPattern = pattern.slice();
        }
        return result;
    };
    /**
     * Merges a border definition into a base resolved border, applying overrides as needed.
     *
     * @private
     * @param {_PdfResolvedGridBorder} base The base resolved border.
     * @param {_PdfGridBorderSource} value The border source to merge.
     * @returns {_PdfResolvedGridBorder} The merged resolved border.
     */
    PdfGrid.prototype._mergeBorderLevel = function (base, value) {
        if (!value) {
            return base;
        }
        if (this._isPdfPen(value)) {
            var p_1 = this._copyPen(value);
            return {
                left: this._copyPen(p_1),
                right: this._copyPen(p_1),
                top: this._copyPen(p_1),
                bottom: this._copyPen(p_1),
                renderMode: 'rectangle'
            };
        }
        var wrapper = value; // eslint-disable-line
        var p = (wrapper.pen || wrapper);
        var width = p && typeof p.width === 'number' ? p.width : undefined;
        var leftBorder = p && p.left ? this._sidePen(p.left, base.left, width) :
            (typeof width === 'number' ? this._sidePen(undefined, base.left, width) : base.left);
        var rightBorder = p && p.right ? this._sidePen(p.right, base.right, width) :
            (typeof width === 'number' ? this._sidePen(undefined, base.right, width) : base.right);
        var topBorder = p && p.top ? this._sidePen(p.top, base.top, width) :
            (typeof width === 'number' ? this._sidePen(undefined, base.top, width) : base.top);
        var bottomBorder = p && p.bottom ? this._sidePen(p.bottom, base.bottom, width) :
            (typeof width === 'number' ? this._sidePen(undefined, base.bottom, width) : base.bottom);
        return {
            left: leftBorder,
            right: rightBorder,
            top: topBorder,
            bottom: bottomBorder,
            renderMode: 'lines'
        };
    };
    /**
     * Resolves the effective border for a cell, considering all style precedence levels.
     *
     * @private
     * @param {PdfGridCell} cell The current cell.
     * @param {PdfGridRow} row The current row.
     * @param {number} colIndex The column index of the cell.
     * @param {_PdfBuiltInDescriptor} descriptor The built-in style descriptor.
     * @returns {_PdfResolvedGridBorder} The resolved border for the cell.
     */
    PdfGrid.prototype._resolveEffectiveBorder = function (cell, row, colIndex, descriptor) {
        var penColor = descriptor ? new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfPen */ .Qj(descriptor.borderColor, descriptor.borderWidth) :
            this._defaultBorder;
        var p = penColor;
        var result = {
            left: this._copyPen(p),
            right: this._copyPen(p),
            top: this._copyPen(p),
            bottom: this._copyPen(p),
            renderMode: 'rectangle'
        };
        if (this._style.border) {
            result = this._mergeBorderLevel(result, this._style.border); // eslint-disable-line
        }
        var columnStyle = this._resolveColumnStyle(colIndex);
        if (columnStyle && columnStyle.border) {
            result = this._mergeBorderLevel(result, columnStyle.border);
        }
        if (row.style && row.style.border) {
            result = this._mergeBorderLevel(result, row.style.border);
        }
        if (cell.style && cell.style.border) {
            result = this._mergeBorderLevel(result, cell.style.border);
        }
        if (this._borderType !== _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBorderType */ .Ts.All) {
            result.renderMode = 'lines';
        }
        return result;
    };
    /**
     * Generates a unique key for an edge defined by two points.
     *
     * @private
     * @param {Point} a The first point.
     * @param {Point} b The second point.
     * @returns {string} The unique edge key.
     */
    PdfGrid.prototype._edgeKey = function (a, b) {
        var first = a.x.toFixed(4) + "," + a.y.toFixed(4);
        var second = b.x.toFixed(4) + "," + b.y.toFixed(4);
        return first < second ? first + "|" + second : second + "|" + first;
    };
    /**
     * Draws a border line if it has not already been drawn for the given edge.
     *
     * @private
     * @param {PdfGraphics} graphics The graphics context to draw on.
     * @param {PdfPen} pen The pen to use for drawing.
     * @param {Point} a The starting point of the line.
     * @param {Point} b The ending point of the line.
     * @returns {void}
     */
    PdfGrid.prototype._drawOwnedBorderLine = function (graphics, pen, a, b) {
        if (!pen || pen.width <= 0) {
            return;
        }
        var key = this._edgeKey(a, b);
        if (!this._drawnBorderEdges.has(key)) {
            this._drawnBorderEdges.add(key);
            graphics.drawLine(pen, a, b);
        }
    };
    /**
     * Draws the resolved border for a cell, handling all border sides and styles.
     *
     * @private
     * @param {PdfGraphics} graphics The graphics context to draw on.
     * @param {Rectangle} cellBounds The bounds of the cell.
     * @param {any} border The resolved border object.
     * @param {PdfGridCell} cell The current cell.
     * @param {PdfGridRow} row The current row.
     * @param {number} colIndex The column index of the cell.
     * @param {number} rowIndex The row index of the cell.
     * @param {number} firstVisibleRowIndex The first visible row index in the current slice.
     * @param {number} lastVisibleRowIndex The last visible row index in the current slice.
     * @returns {void}
     */
    PdfGrid.prototype._drawResolvedCellBorder = function (graphics, cellBounds, border, // eslint-disable-line
    cell, row, colIndex, rowIndex, firstVisibleRowIndex, lastVisibleRowIndex) {
        var resolved = border && border.renderMode ? border : this._mergeBorderLevel({
            left: this._copyPen(this._defaultBorder), right: this._copyPen(this._defaultBorder),
            top: this._copyPen(this._defaultBorder), bottom: this._copyPen(this._defaultBorder), renderMode: 'rectangle'
        }, border);
        var builtInRules = this._getBuiltInRules();
        if (builtInRules && builtInRules.customBorders && !this._hasExplicitBorder(cell, row, colIndex)) {
            this._drawBuiltInRuleBorder(graphics, cellBounds, resolved, cell, colIndex, rowIndex, firstVisibleRowIndex, lastVisibleRowIndex, builtInRules);
            return;
        }
        var horizontalOnly = this._builtInStyle === _enumerator__WEBPACK_IMPORTED_MODULE_0__/* .PdfGridBuiltinStyle */ .FY.plainTable2 &&
            !this._hasExplicitBorder(cell, row, colIndex);
        if (resolved.renderMode === 'rectangle' && !horizontalOnly) {
            var rectangleBounds = this._resolveBorderBounds(cellBounds, resolved.left);
            var halfWidth = Math.max(resolved.left.width, 0) / 2;
            var pageEdgeTolerance = 1e-6;
            if (halfWidth > 0 && rectangleBounds.y <= pageEdgeTolerance) {
                rectangleBounds = {
                    x: rectangleBounds.x,
                    y: rectangleBounds.y + halfWidth,
                    width: rectangleBounds.width,
                    height: Math.max(rectangleBounds.height - halfWidth, 0)
                };
            }
            if (halfWidth > 0 && rectangleBounds.x <= pageEdgeTolerance) {
                rectangleBounds = {
                    x: rectangleBounds.x + halfWidth,
                    y: rectangleBounds.y,
                    width: Math.max(rectangleBounds.width - halfWidth, 0),
                    height: rectangleBounds.height
                };
            }
            graphics.drawRectangle(rectangleBounds, resolved.left);
            return;
        }
        var mask = this._normalizeBorderMask(this._borderType); // eslint-disable-line
        var cs = cell.style && typeof cell.style.columnSpan === 'number' ? cell.style.columnSpan : 1;
        var rs = cell.style && typeof cell.style.rowSpan === 'number' ? cell.style.rowSpan : 1;
        var firstCol = colIndex === 0;
        var lastCol = colIndex + cs >= this._numberOfColumns;
        // Top remains a logical-grid boundary and is drawn only on the first grid page.
        var firstRow = rowIndex === 0;
        var isRepeatedHeaderOnlySlice = firstVisibleRowIndex === 0 &&
            lastVisibleRowIndex <= this._headers.length &&
            lastVisibleRowIndex < this._headers.length + this._records.length;
        var lastRow = !isRepeatedHeaderOnlySlice &&
            rowIndex + rs >= lastVisibleRowIndex;
        var drawLeft = firstCol ? mask.left : mask.insideVertical;
        var drawRight = lastCol ? mask.right : mask.insideVertical;
        var drawTop = firstRow ? mask.top : mask.insideHorizontal;
        var drawBottom = lastRow ? mask.bottom : mask.insideHorizontal;
        var leftX = cellBounds.x;
        var rightX = cellBounds.x + cellBounds.width;
        var topY = cellBounds.y;
        var bottomY = cellBounds.y + cellBounds.height;
        var horizontalStart = leftX - (drawLeft ? resolved.left.width / 2 : 0);
        var horizontalEnd = rightX + (drawRight ? resolved.right.width / 2 : 0);
        var verticalStart = topY - (drawTop ? resolved.top.width / 2 : 0);
        var verticalEnd = bottomY + (drawBottom ? resolved.bottom.width / 2 : 0);
        if (horizontalOnly) {
            if (firstRow) {
                this._drawOwnedBorderLine(graphics, resolved.top, { x: horizontalStart, y: topY }, { x: horizontalEnd, y: topY });
            }
            this._drawOwnedBorderLine(graphics, resolved.bottom, { x: horizontalStart, y: bottomY }, { x: horizontalEnd, y: bottomY });
            return;
        }
        if (drawLeft) {
            this._drawOwnedBorderLine(graphics, resolved.left, { x: leftX, y: verticalStart }, { x: leftX, y: verticalEnd });
        }
        if (drawRight) {
            this._drawOwnedBorderLine(graphics, resolved.right, { x: rightX, y: verticalStart }, { x: rightX, y: verticalEnd });
        }
        if (drawTop) {
            this._drawOwnedBorderLine(graphics, resolved.top, { x: horizontalStart, y: topY }, { x: horizontalEnd, y: topY });
        }
        if (drawBottom) {
            this._drawOwnedBorderLine(graphics, resolved.bottom, { x: horizontalStart, y: bottomY }, { x: horizontalEnd, y: bottomY });
        }
    };
    /**
     * Draws only the cell edges enabled by the built-in style rules.
     *
     * @private
     * @param {PdfGraphics} graphics The graphics context.
     * @param {Rectangle} cellBounds The bounds of the cell.
     * @param {_PdfResolvedGridBorder} resolved The resolved border pens.
     * @param {PdfGridCell} cell The current cell.
     * @param {number} colIndex The column index of the cell.
     * @param {number} rowIndex The row index of the cell.
     * @param {number} firstVisibleRowIndex The first visible row index in the current slice.
     * @param {number} lastVisibleRowIndex The last visible row index in the current slice.
     * @param {_PdfBuiltInRules} rules The built-in style rules.
     * @returns {void}
     */
    PdfGrid.prototype._drawBuiltInRuleBorder = function (graphics, cellBounds, resolved, cell, colIndex, rowIndex, firstVisibleRowIndex, lastVisibleRowIndex, rules) {
        var cs = cell.style && typeof cell.style.columnSpan === 'number' ? cell.style.columnSpan : 1;
        var rs = cell.style && typeof cell.style.rowSpan === 'number' ? cell.style.rowSpan : 1;
        var headerCount = this._headers.length;
        var isHeaderRow = rowIndex < headerCount;
        var isRepeatedHeaderOnlySlice = firstVisibleRowIndex === 0 &&
            lastVisibleRowIndex <= headerCount &&
            lastVisibleRowIndex < headerCount + this._records.length;
        var lastRow = !isRepeatedHeaderOnlySlice && rowIndex + rs >= lastVisibleRowIndex;
        var topIsHeaderEdge = headerCount > 0 && rowIndex === headerCount;
        var bottomIsHeaderEdge = headerCount > 0 && rowIndex + rs === headerCount;
        var onlyBottom = isHeaderRow && rules.headerOnlyBottom;
        var drawTop = rowIndex === 0 ? rules.top : (topIsHeaderEdge ? rules.headerBottom : rules.insideHorizontal);
        var drawBottom = bottomIsHeaderEdge ? rules.headerBottom :
            (lastRow ? rules.bottom : rules.insideHorizontal);
        var drawLeft = colIndex === 0 ? rules.left : (colIndex === 1 ? rules.firstColumnRight : rules.insideVertical);
        var drawRight = colIndex + cs >= this._numberOfColumns ? rules.right :
            (colIndex + cs === 1 ? rules.firstColumnRight : rules.insideVertical);
        if (rules.noHeaderVertical && isHeaderRow) {
            drawLeft = false;
            drawRight = false;
        }
        if (rules.firstColumnNoHorizontal && !isHeaderRow && colIndex === 0) {
            drawTop = topIsHeaderEdge ? drawTop : false;
            drawBottom = false;
        }
        if (onlyBottom) {
            drawTop = false;
            drawLeft = false;
            drawRight = false;
        }
        var headerPen = rules.headerBottomColor ?
            new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfPen */ .Qj(rules.headerBottomColor, rules.headerBottomWidth) : resolved.bottom;
        var topPen = topIsHeaderEdge ? headerPen : resolved.top;
        var bottomPen = bottomIsHeaderEdge ? headerPen : resolved.bottom;
        var leftX = cellBounds.x;
        var rightX = cellBounds.x + cellBounds.width;
        var topY = cellBounds.y;
        var bottomY = cellBounds.y + cellBounds.height;
        var horizontalStart = leftX - (drawLeft ? resolved.left.width / 2 : 0);
        var horizontalEnd = rightX + (drawRight ? resolved.right.width / 2 : 0);
        var verticalStart = topY - (drawTop ? topPen.width / 2 : 0);
        var verticalEnd = bottomY + (drawBottom ? bottomPen.width / 2 : 0);
        if (drawBottom) {
            this._drawOwnedBorderLine(graphics, bottomPen, { x: horizontalStart, y: bottomY }, { x: horizontalEnd, y: bottomY });
        }
        if (drawTop) {
            this._drawOwnedBorderLine(graphics, topPen, { x: horizontalStart, y: topY }, { x: horizontalEnd, y: topY });
        }
        if (drawLeft) {
            var leftPen = rules.leftColor && colIndex <= 1 ?
                new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfPen */ .Qj(rules.leftColor, resolved.left.width) : resolved.left;
            this._drawOwnedBorderLine(graphics, leftPen, { x: leftX, y: verticalStart }, { x: leftX, y: verticalEnd });
        }
        if (drawRight) {
            var rightPen = rules.leftColor && colIndex + cs === 1 ?
                new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfPen */ .Qj(rules.leftColor, resolved.right.width) : resolved.right;
            this._drawOwnedBorderLine(graphics, rightPen, { x: rightX, y: verticalStart }, { x: rightX, y: verticalEnd });
        }
    };
    /**
     * Resolves the effective background (brush or image) for a cell.
     *
     * @private
     * @param {PdfGridCell} cell Current cell.
     * @param {PdfGridRow} row Current row.
     * @param {number} colIndex Current column index.
     * @param {boolean} isHeader Indicates whether the row is a header.
     * @param {_PdfBuiltInDescriptor} descriptor Built-in style descriptor.
     * @param {boolean} [isBandedRow=false] Indicates whether the row is banded.
     * @returns {PdfBrush | PdfBackgroundImage | null} Effective background (brush or image), or `null`.
     */
    PdfGrid.prototype._resolveEffectiveBackground = function (cell, row, colIndex, isHeader, descriptor, isBandedRow) {
        if (isBandedRow === void 0) { isBandedRow = false; }
        if (cell.style && cell.style.background) {
            return cell.style.background;
        }
        if (row.style && row.style.background) {
            return row.style.background;
        }
        var columnStyle = this._resolveColumnStyle(colIndex);
        if (columnStyle && columnStyle.background) {
            return columnStyle.background;
        }
        if (this._style.background) {
            return this._style.background;
        }
        if (descriptor !== null) {
            var rules = this._getBuiltInRules();
            if (!isHeader && colIndex === 0 && rules) {
                if (rules.firstColumnBackground) {
                    return new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfBrush */ .Dc(rules.firstColumnBackground);
                }
                if (rules.firstColumnNoBand) {
                    return null;
                }
            }
            if (isHeader && descriptor.headerBackground !== null) {
                return new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfBrush */ .Dc(descriptor.headerBackground);
            }
            if (!isHeader && isBandedRow && descriptor.bandBackground !== null) {
                return new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfBrush */ .Dc(descriptor.bandBackground);
            }
            var builtInDescriptor = descriptor;
            if (!isHeader && !isBandedRow && builtInDescriptor.bodyBackground) {
                return new _graphics_pdf_graphics__WEBPACK_IMPORTED_MODULE_3__/* .PdfBrush */ .Dc(builtInDescriptor.bodyBackground);
            }
        }
        return null;
    };
    return PdfGrid;
}());



/***/ })

}]);