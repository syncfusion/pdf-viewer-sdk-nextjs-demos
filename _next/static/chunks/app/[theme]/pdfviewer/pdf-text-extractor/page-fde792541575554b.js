(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[9883],{

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 59801:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(13040);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(27853);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_pdf_component_css__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(31125);
/* harmony import */ var _syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(88888);
/* harmony import */ var _syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(70609);
/* harmony import */ var _syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(28811);
/* harmony import */ var _syncfusion_ej2_react_splitbuttons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(68873);
/* __next_internal_client_entry_do_not_use__ default auto */ 
/**
 * PDF Text Extractor sample
 */ 







// English UI strings
const uiStrings = {
    label: 'English',
    localizationLabel: 'Localization',
    selectArea: 'Select Area',
    extractText: 'Extract Text',
    previousPage: 'Previous Page',
    nextPage: 'Next Page',
    zoomIn: 'Zoom In',
    zoomOut: 'Zoom Out',
    textSelection: 'Text Selection',
    pan: 'Pan',
    print: 'Print',
    cancel: 'Cancel',
    extract: 'Extract',
    currentPage: 'Current page',
    noPage: 'No page',
    allPages: 'All pages',
    noPageSelected: 'No page selected',
    noTextSelected: 'No text selected'
};
function PdfTextExtractor() {
    const viewerRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const dialogRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    // ── dialog state ──────────────────────────────────────────────────────────
    const [extractionMode, setExtractionMode] = react__WEBPACK_IMPORTED_MODULE_1__.useState('direct');
    const [pageTexts, setPageTexts] = react__WEBPACK_IMPORTED_MODULE_1__.useState([]);
    const [isLoading, setIsLoading] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
    const [copySuccess, setCopySuccess] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
    const [totalPages, setTotalPages] = react__WEBPACK_IMPORTED_MODULE_1__.useState(0);
    const pageSelectorRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const [selectedValues, setSelectedValues] = react__WEBPACK_IMPORTED_MODULE_1__.useState([
        'current'
    ]);
    const selectedAreaRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const pageTextsRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef([]);
    // ── select-area state ─────────────────────────────────────────────────────
    const [isRectangleMode, setIsRectangleMode] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
    const [isMobile, setIsMobile] = react__WEBPACK_IMPORTED_MODULE_1__.useState(()=>_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_2__.Browser.isDevice ||  true && window.innerWidth <= 768);
    const runtimeRectanglesRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef([]);
    var toolbar;
    /** Fallback clipboard copy using a hidden textarea - must be before copyToClipboard */ const fallbackCopyToClipboard = react__WEBPACK_IMPORTED_MODULE_1__.useCallback((text)=>{
        try {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.top = '-9999px';
            textArea.style.left = '-9999px';
            textArea.style.opacity = '0';
            textArea.style.pointerEvents = 'none';
            textArea.style.zIndex = '-1';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            const successful = document.execCommand('copy');
            document.body.removeChild(textArea);
            if (successful) {
                setCopySuccess(true);
                setTimeout(()=>setCopySuccess(false), 2000);
            } else {
                console.error('execCommand copy failed');
            }
        } catch (err) {
            console.error('Fallback copy failed:', err);
        }
    }, []);
    /** Copy to clipboard using modern Clipboard API with fallback */ const copyToClipboard = react__WEBPACK_IMPORTED_MODULE_1__.useCallback(async (text)=>{
        if (!text || !text.trim()) {
            console.warn('No text to copy:', {
                textLength: text ? text.length : 0,
                trimmed: text ? text.trim() : ''
            });
            return;
        }
        try {
            // Try modern Clipboard API first
            if (navigator.clipboard && window.isSecureContext) {
                try {
                    await navigator.clipboard.writeText(text);
                    setCopySuccess(true);
                    setTimeout(()=>setCopySuccess(false), 2000);
                    return;
                } catch (err) {
                    console.error('Clipboard API failed:', err);
                }
            }
            // Fallback for older browsers or non-secure contexts
            fallbackCopyToClipboard(text);
        } catch (err) {
            console.error('Failed to copy to clipboard:', err);
            fallbackCopyToClipboard(text);
        }
    }, [
        fallbackCopyToClipboard
    ]);
    /** Join all page texts into one string separated by blank lines. */ const buildAllPagesText = (texts)=>{
        if (!texts || texts.length === 0) return '';
        return texts.map((p)=>{
            var _p_text;
            return (_p_text = p.text) === null || _p_text === void 0 ? void 0 : _p_text.trim();
        }).filter(Boolean).join('\n');
    };
    const splitItems = [
        {
            text: "Extract selected text",
            iconCss: 'e-icons e-extract-page',
            id: 'extractSelectedText'
        }
    ];
    const handleSplitSelect = (args)=>{
        const viewer = viewerRef.current;
        if (!viewer) return;
        const hasRectangleAnnotation = viewer.annotationCollection.some((annotation)=>annotation.shapeAnnotationType === 'Square' || annotation.shapeAnnotationType === 'Rectangle');
        if (args.item.id === 'extractSelectedText') {
            if (!hasRectangleAnnotation) {
                return;
            }
            onExtractSelectedAreaText();
        }
    };
    const handleSelectArea = ()=>{
        const viewer = viewerRef.current;
        if (!viewer) return;
        viewer.rectangleSettings = {
            author: 'Guest',
            fillColor: 'transparent',
            strokeColor: '#0078D4',
            thickness: 2,
            opacity: 1
        };
        viewer.annotationModule.setAnnotationMode('Rectangle');
        setIsRectangleMode(true);
    };
    const splitButtonTemplate = ()=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_splitbuttons__WEBPACK_IMPORTED_MODULE_8__/* .SplitButtonComponent */ .Oh, {
            iconCss: "e-icons e-frame-custom",
            items: splitItems,
            click: handleSelectArea,
            select: handleSplitSelect
        });
    const onExtractPageText = async ()=>{
        const viewer = viewerRef.current;
        if (!viewer) return;
        setExtractionMode('direct');
        setTotalPages(viewer.pageCount || 0);
        await performExtraction(new Set([
            0
        ]));
        setTimeout(()=>{
            var _dialogRef_current;
            (_dialogRef_current = dialogRef.current) === null || _dialogRef_current === void 0 ? void 0 : _dialogRef_current.show();
            setTimeout(()=>{
                if (pageSelectorRef.current) {
                    pageSelectorRef.current.value = [
                        'current'
                    ];
                    pageSelectorRef.current.dataBind();
                }
            }, 100);
        }, 50);
    };
    const buildTextFromBounds = function(items) {
        let spaceItems = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
        const lines = [];
        let currentLine = '';
        let previousY = null;
        let previousHeight = null;
        let previousBounds = null;
        const punctuationRegex = /^[.,;:!?)\]}]/;
        const hasExplicitSpaceBetween = (previousCharacterBounds, currentCharacterBounds)=>{
            if (!previousCharacterBounds) {
                return false;
            }
            const previousRight = previousCharacterBounds.x + previousCharacterBounds.width;
            const currentLeft = currentCharacterBounds.x;
            return spaceItems.some((spaceItem)=>{
                const spaceBounds = getBounds(spaceItem.bounds || spaceItem.Bounds);
                const spaceLeft = spaceBounds.x;
                const spaceRight = spaceBounds.x + spaceBounds.width;
                const previousBottom = previousCharacterBounds.y + previousCharacterBounds.height;
                const currentBottom = currentCharacterBounds.y + currentCharacterBounds.height;
                const lineBottom = (previousBottom + currentBottom) / 2;
                const verticalTolerance = Math.max(previousCharacterBounds.height, currentCharacterBounds.height, 4) * 0.5;
                const belongsToSameLine = Math.abs(spaceBounds.y - lineBottom) <= verticalTolerance;
                const liesBetweenCharacters = spaceLeft >= previousRight - 1 && spaceRight <= currentLeft + 1;
                return belongsToSameLine && liesBetweenCharacters;
            });
        };
        items.forEach((item)=>{
            var _item_text, _ref;
            const text = (_ref = (_item_text = item.text) !== null && _item_text !== void 0 ? _item_text : item.Text) !== null && _ref !== void 0 ? _ref : '';
            const itemBounds = getBounds(item.bounds || item.Bounds);
            if (!text.trim()) {
                return;
            }
            const lineTolerance = Math.max(itemBounds.height, previousHeight || itemBounds.height) * 0.45;
            const isNewLine = previousY !== null && Math.abs(itemBounds.y - previousY) > lineTolerance;
            if (isNewLine) {
                if (currentLine.trim()) {
                    lines.push(currentLine.trim());
                }
                currentLine = '';
                previousBounds = null;
            }
            if (previousBounds && currentLine) {
                const previousRight = previousBounds.x + previousBounds.width;
                const gap = itemBounds.x - previousRight;
                const explicitSpace = hasExplicitSpaceBetween(previousBounds, itemBounds);
                if (explicitSpace && !punctuationRegex.test(text) && !currentLine.endsWith(' ')) {
                    currentLine += ' ';
                } else if (!explicitSpace) {
                    const averageHeight = (previousBounds.height + itemBounds.height) / 2;
                    const fallbackWordGap = averageHeight * 0.55;
                    if (gap > fallbackWordGap && !punctuationRegex.test(text) && !currentLine.endsWith(' ')) {
                        currentLine += ' ';
                    }
                }
            }
            currentLine += text.trim();
            previousBounds = itemBounds;
            previousY = itemBounds.y;
            previousHeight = itemBounds.height;
        });
        if (currentLine.trim()) {
            lines.push(currentLine.trim());
        }
        return lines.join('\n').replace(/\s+([.,;:!?])/g, '$1').trim();
    };
    const getBounds = (bounds)=>{
        var _bounds_x, _ref, _ref1, _ref2, _bounds_y, _ref3, _ref4, _ref5, _bounds_width, _ref6, _bounds_height, _ref7;
        return {
            x: (_ref2 = (_ref1 = (_ref = (_bounds_x = bounds === null || bounds === void 0 ? void 0 : bounds.x) !== null && _bounds_x !== void 0 ? _bounds_x : bounds === null || bounds === void 0 ? void 0 : bounds.X) !== null && _ref !== void 0 ? _ref : bounds === null || bounds === void 0 ? void 0 : bounds.left) !== null && _ref1 !== void 0 ? _ref1 : bounds === null || bounds === void 0 ? void 0 : bounds.Left) !== null && _ref2 !== void 0 ? _ref2 : 0,
            y: (_ref5 = (_ref4 = (_ref3 = (_bounds_y = bounds === null || bounds === void 0 ? void 0 : bounds.y) !== null && _bounds_y !== void 0 ? _bounds_y : bounds === null || bounds === void 0 ? void 0 : bounds.Y) !== null && _ref3 !== void 0 ? _ref3 : bounds === null || bounds === void 0 ? void 0 : bounds.top) !== null && _ref4 !== void 0 ? _ref4 : bounds === null || bounds === void 0 ? void 0 : bounds.Top) !== null && _ref5 !== void 0 ? _ref5 : 0,
            width: (_ref6 = (_bounds_width = bounds === null || bounds === void 0 ? void 0 : bounds.width) !== null && _bounds_width !== void 0 ? _bounds_width : bounds === null || bounds === void 0 ? void 0 : bounds.Width) !== null && _ref6 !== void 0 ? _ref6 : 0,
            height: (_ref7 = (_bounds_height = bounds === null || bounds === void 0 ? void 0 : bounds.height) !== null && _bounds_height !== void 0 ? _bounds_height : bounds === null || bounds === void 0 ? void 0 : bounds.Height) !== null && _ref7 !== void 0 ? _ref7 : 0
        };
    };
    const getPageText = (result)=>{
        if (result === null || result === void 0 ? void 0 : result.pageText) return result.pageText;
        if (Array.isArray(result === null || result === void 0 ? void 0 : result.textData)) return result.textData.map((item)=>item.text || '').join('\n');
        if (typeof result === 'string') return result;
        return '';
    };
    const hasExtractableText = react__WEBPACK_IMPORTED_MODULE_1__.useMemo(()=>{
        if (isLoading) {
            return false;
        }
        return pageTexts.some((item)=>item.text && item.text.trim().length > 0);
    }, [
        pageTexts,
        isLoading
    ]);
    const onExtractSelectedAreaText = async ()=>{
        const viewer = viewerRef.current;
        if (!viewer) return;
        setExtractionMode('bounded');
        setIsLoading(true);
        try {
            var _dialogRef_current;
            const rectangles = (viewer.annotationCollection || []).filter((annotation)=>annotation.shapeAnnotationType === 'Square' || annotation.subject === 'Rectangle');
            if (!rectangles.length) {
                var _dialogRef_current1;
                setPageTexts([]);
                pageTextsRef.current = [];
                setIsLoading(false);
                (_dialogRef_current1 = dialogRef.current) === null || _dialogRef_current1 === void 0 ? void 0 : _dialogRef_current1.show();
                return;
            }
            const collected = [];
            for(let i = 0; i < rectangles.length; i++){
                var _rect_annotation, _rect_annotation_wrapper, _rect_annotation1;
                const rect = rectangles[i];
                const annotationBounds = rect.bounds || ((_rect_annotation = rect.annotation) === null || _rect_annotation === void 0 ? void 0 : _rect_annotation.bounds) || ((_rect_annotation1 = rect.annotation) === null || _rect_annotation1 === void 0 ? void 0 : (_rect_annotation_wrapper = _rect_annotation1.wrapper) === null || _rect_annotation_wrapper === void 0 ? void 0 : _rect_annotation_wrapper.bounds);
                var _annotationBounds_x, _ref, _annotationBounds_y, _ref1, _annotationBounds_width, _annotationBounds_height;
                const bounds = {
                    x: (_ref = (_annotationBounds_x = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.x) !== null && _annotationBounds_x !== void 0 ? _annotationBounds_x : annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.left) !== null && _ref !== void 0 ? _ref : 0,
                    y: (_ref1 = (_annotationBounds_y = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.y) !== null && _annotationBounds_y !== void 0 ? _annotationBounds_y : annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.top) !== null && _ref1 !== void 0 ? _ref1 : 0,
                    width: (_annotationBounds_width = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.width) !== null && _annotationBounds_width !== void 0 ? _annotationBounds_width : 0,
                    height: (_annotationBounds_height = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.height) !== null && _annotationBounds_height !== void 0 ? _annotationBounds_height : 0
                };
                const pageIndex = typeof rect.pageIndex === 'number' ? rect.pageIndex : typeof rect.pageNumber === 'number' ? rect.pageNumber - 1 : 0;
                var b = getBounds(annotationBounds);
                const result = await viewer.extractText(rect.pageNumber, rect.pageNumber, 'TextAndBounds');
                const items = (result === null || result === void 0 ? void 0 : result.textData) || [];
                const bx = bounds.x;
                const by = bounds.y;
                const bw = bounds.width;
                const bh = bounds.height;
                const selectedItems = items.filter((item)=>{
                    var _item_text, _ref;
                    const text = (_ref = (_item_text = item.text) !== null && _item_text !== void 0 ? _item_text : item.Text) !== null && _ref !== void 0 ? _ref : '';
                    if (text === '\r' || text === '\n' || text === '\r\n') {
                        return false;
                    }
                    const ib = getBounds(item.bounds || item.Bounds);
                    const centerX = ib.x + ib.width / 2;
                    const centerY = ib.y + ib.height / 2;
                    return centerX >= bx && centerX <= bx + bw && centerY >= by && centerY <= by + bh;
                });
                const spaceItems = selectedItems.filter((item)=>{
                    var _item_text, _ref;
                    const text = (_ref = (_item_text = item.text) !== null && _item_text !== void 0 ? _item_text : item.Text) !== null && _ref !== void 0 ? _ref : '';
                    return text === ' ';
                });
                const filteredItems = selectedItems.filter((item)=>{
                    var _item_text, _ref;
                    const text = (_ref = (_item_text = item.text) !== null && _item_text !== void 0 ? _item_text : item.Text) !== null && _ref !== void 0 ? _ref : '';
                    return text.trim() !== '';
                }).sort((a, b)=>{
                    const A = getBounds(a.bounds || a.Bounds);
                    const B = getBounds(b.bounds || b.Bounds);
                    const tolerance = Math.max(A.height, B.height) * 0.45;
                    return Math.abs(A.y - B.y) > tolerance ? A.y - B.y : A.x - B.x;
                });
                const rectangleText = buildTextFromBounds(filteredItems, spaceItems).replace(/\n/g, ' ').replace(/\s+/g, ' ').replace(/[.,]/g, '').replace(/\s+([.,;:!?])/g, '$1').trim();
                if (!rectangleText) continue;
                collected.push({
                    page: pageIndex + 1,
                    text: rectangleText
                });
            }
            setPageTexts(collected);
            pageTextsRef.current = collected;
            setTimeout(()=>{
                var _dialogRef_current_dataBind, _dialogRef_current;
                (_dialogRef_current = dialogRef.current) === null || _dialogRef_current === void 0 ? void 0 : (_dialogRef_current_dataBind = _dialogRef_current.dataBind) === null || _dialogRef_current_dataBind === void 0 ? void 0 : _dialogRef_current_dataBind.call(_dialogRef_current);
            }, 0);
            (_dialogRef_current = dialogRef.current) === null || _dialogRef_current === void 0 ? void 0 : _dialogRef_current.show();
        } catch (error) {
            console.error('Rectangle extraction failed', error);
        } finally{
            setIsLoading(false);
        }
    };
    const performExtraction = react__WEBPACK_IMPORTED_MODULE_1__.useCallback(async (pagesToExtract, bounds)=>{
        const viewer = viewerRef.current;
        if (!viewer) return;
        setIsLoading(true);
        setPageTexts([]);
        try {
            const pagesToProcess = Array.from(pagesToExtract).sort((a, b)=>a - b);
            const pages = pagesToProcess.includes(0) ? Array.from(new Set([
                viewer.currentPageNumber || 1,
                ...pagesToProcess.filter((p)=>p !== 0)
            ])).sort((a, b)=>a - b) : pagesToProcess;
            const collected = [];
            for (const pageNum of pages){
                const pageIndex = pageNum - 1;
                try {
                    let extractedText = '';
                    if (!bounds) {
                        const result = await viewer.extractText(pageIndex, pageIndex, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .ExtractTextOption */ .EHx.TextOnly);
                        extractedText = getPageText(result);
                    }
                    collected.push({
                        page: pageNum,
                        text: extractedText.trim() || '[No text found]'
                    });
                } catch (e) {
                    collected.push({
                        page: pageNum,
                        text: '[Error extracting page]'
                    });
                }
            }
            setPageTexts(collected);
            pageTextsRef.current = collected;
        } catch (error) {
            console.error('Error extracting text:', error);
        } finally{
            setIsLoading(false);
        }
    }, []);
    function updatePageNavigation() {
        const viewer = viewerRef.current;
        if (!viewer) return;
        if (viewer.currentPageNumber === 1) {
            toolbar.enableItems(document.getElementById('previous_page').parentElement, false);
            toolbar.enableItems(document.getElementById('next_page').parentElement, true);
        } else if (viewer.currentPageNumber === viewer.pageCount) {
            toolbar.enableItems(document.getElementById('previous_page').parentElement, true);
            toolbar.enableItems(document.getElementById('next_page').parentElement, false);
        } else {
            toolbar.enableItems(document.getElementById('previous_page').parentElement, true);
            toolbar.enableItems(document.getElementById('next_page').parentElement, true);
        }
    }
    function onZoomChange(args) {
        if (args.zoomValue === 10) {
            toolbar.enableItems(document.getElementById('zoom_in').parentElement, true);
            toolbar.enableItems(document.getElementById('zoom_out').parentElement, false);
        } else if (args.zoomValue === 400) {
            toolbar.enableItems(document.getElementById('zoom_in').parentElement, false);
            toolbar.enableItems(document.getElementById('zoom_out').parentElement, true);
        } else {
            toolbar.enableItems(document.getElementById('zoom_in').parentElement, true);
            toolbar.enableItems(document.getElementById('zoom_out').parentElement, true);
        }
    }
    // ── toolbar click ─────────────────────────────────────────────────────────
    const handleDesktopToolbarClick = (args)=>{
        var _args_item;
        const itemId = (_args_item = args.item) === null || _args_item === void 0 ? void 0 : _args_item.id;
        const viewer = viewerRef.current;
        if (!viewer) return;
        switch(itemId){
            case 'file_Open':
                var _document_getElementById;
                (_document_getElementById = document.getElementById('fileUpload')) === null || _document_getElementById === void 0 ? void 0 : _document_getElementById.click();
                break;
            case 'text_selection_tool':
                viewer.interactionMode = 'TextSelection';
                updateInteractionToolbarState('TextSelection');
                break;
            case 'pan_tool':
                viewer.interactionMode = 'Pan';
                updateInteractionToolbarState('Pan');
                break;
            case 'previous_page':
                viewer.navigation.goToPreviousPage();
                break;
            case 'next_page':
                viewer.navigation.goToNextPage();
                break;
            case "zoom_in":
                viewer.magnification.zoomIn();
                break;
            case "zoom_out":
                viewer.magnification.zoomOut();
                break;
            case 'extractText':
                onExtractPageText();
                break;
            case 'print':
                viewer.print.print();
                break;
            case 'save':
                viewer.download();
                break;
            default:
                break;
        }
    };
    const handleMobileToolbarClick = (args)=>{
        var _args_item;
        const itemId = (_args_item = args.item) === null || _args_item === void 0 ? void 0 : _args_item.id;
        const viewer = viewerRef.current;
        if (!viewer) return;
        switch(itemId){
            case 'text_selection_tool':
                viewer.interactionMode = 'TextSelection';
                updateInteractionToolbarState('TextSelection');
                break;
            case 'pan_tool':
                viewer.interactionMode = 'Pan';
                updateInteractionToolbarState('Pan');
                break;
            case 'mobilePreviousPage':
                viewer.navigation.goToPreviousPage();
                break;
            case 'mobileNextPage':
                viewer.navigation.goToNextPage();
                break;
            case 'mobileZoomIn':
                viewer.magnification.zoomIn();
                break;
            case 'mobileZoomOut':
                viewer.magnification.zoomOut();
                break;
            case 'mobileExtractText':
                onExtractPageText();
                break;
            case 'mobilePrint':
                viewer.print.print();
                break;
            default:
                break;
        }
    };
    const handlePageSelection = async (args)=>{
        const values = args.value || [];
        setSelectedValues([
            ...values
        ]);
        if (values.length === 0) {
            setPageTexts([]);
            return;
        }
        if (values.includes('current') && values.length === 1) {
            await performExtraction(new Set([
                0
            ]));
            return;
        }
        const selectedSet = new Set();
        values.forEach((value)=>{
            if (value === 'current') {
                selectedSet.add(0);
                return;
            }
            const pageNo = parseInt(value, 10);
            if (!isNaN(pageNo)) selectedSet.add(pageNo);
        });
        if (selectedSet.size === 0) {
            setPageTexts([]);
            return;
        }
        await performExtraction(selectedSet);
    };
    const handleExtractClick = async ()=>{
        const text = buildAllPagesText(pageTextsRef.current);
        console.log('handleExtractClick called with text:', {
            length: text.length,
            mode: extractionMode,
            pageTexts: pageTexts.length
        });
        if (text && text.trim() && text.trim() !== '[No text found]' && text.trim() !== '[No text found in area]' && text.trim() !== 'No rectangle annotations found') {
            try {
                const el = document.createElement('a');
                el.href = URL.createObjectURL(new Blob([
                    text
                ], {
                    type: 'text/plain'
                }));
                el.download = "extracted-text-".concat(Date.now(), ".txt");
                document.body.appendChild(el);
                el.click();
                document.body.removeChild(el);
                URL.revokeObjectURL(el.href);
            } catch (err) {
                console.error('Download failed:', err);
            }
        } else {
            console.warn('No valid text to extract:', {
                text: text.trim()
            });
        }
        closeDialog();
    };
    // ── close dialog ──────────────────────────────────────────────────────────
    const closeDialog = ()=>{
        try {
            var _dialogRef_current;
            (_dialogRef_current = dialogRef.current) === null || _dialogRef_current === void 0 ? void 0 : _dialogRef_current.hide();
        } catch (e) {}
        setPageTexts([]);
        setCopySuccess(false);
        setSelectedValues([
            'current'
        ]);
        setExtractionMode('direct');
        setIsRectangleMode(false);
    };
    const dialogButtons = [
        {
            buttonModel: {
                content: uiStrings.cancel,
                cssClass: 'e-outline'
            },
            click: closeDialog
        },
        {
            buttonModel: {
                content: uiStrings.extract,
                isPrimary: true
            },
            click: ()=>{
                handleExtractClick();
            }
        }
    ];
    const allText = buildAllPagesText(pageTexts);
    react__WEBPACK_IMPORTED_MODULE_1__.useEffect(()=>{
        const extractButton = document.querySelector('#extractTextDialog .e-footer-content button:last-child');
        if (!extractButton) return;
        if (!hasExtractableText) {
            extractButton.classList.add('extract-disabled');
            extractButton.disabled = true;
        } else {
            extractButton.classList.remove('extract-disabled');
            extractButton.disabled = false;
        }
    }, [
        hasExtractableText
    ]);
    const pageOptions = [
        {
            text: uiStrings.currentPage,
            value: 'current'
        },
        ...Array.from({
            length: totalPages
        }, (_, i)=>i + 1).filter((pageNumber)=>{
            var _viewerRef_current;
            return pageNumber !== ((_viewerRef_current = viewerRef.current) === null || _viewerRef_current === void 0 ? void 0 : _viewerRef_current.currentPageNumber);
        }).map((pageNumber)=>({
                text: "".concat(pageNumber),
                value: "".concat(pageNumber)
            }))
    ];
    // ── copy helper (called from event listener) ─────────────────────────── const pageOptions───
    const handleCopyClick = async ()=>{
        const text = buildAllPagesText(pageTexts);
        if (text && text.trim()) await copyToClipboard(text);
    };
    // ── attach capture-phase event listeners to dialog elements ────────────────
    react__WEBPACK_IMPORTED_MODULE_1__.useEffect(()=>{
        const handleCopyFromEvent = (e)=>{
            e.preventDefault();
            e.stopPropagation();
            handleCopyClick().catch((err)=>console.error('Copy error:', err));
        };
        const copyBtnIcon = document.querySelector('#extractTextDialog [onclick*="copy"], #extractTextDialog button:has(> span.e-copy)');
        if (copyBtnIcon) copyBtnIcon.addEventListener('click', handleCopyFromEvent, true);
        return ()=>{
            if (copyBtnIcon) copyBtnIcon.removeEventListener('click', handleCopyFromEvent, true);
        };
    }, [
        pageTexts,
        totalPages
    ]);
    const updateInteractionToolbarState = react__WEBPACK_IMPORTED_MODULE_1__.useCallback((mode)=>{
        const selectTool = document.getElementById('text_selection_tool');
        const panTool = document.getElementById('pan_tool');
        if (selectTool) {
            selectTool.classList.add('e-pv-tbar-btn');
            selectTool.classList.toggle('e-pv-select', mode === 'TextSelection');
        }
        if (panTool) {
            panTool.classList.add('e-pv-tbar-btn');
            panTool.classList.toggle('e-pv-select', mode === 'Pan');
        }
    }, []);
    const setDefaultInteractionMode = react__WEBPACK_IMPORTED_MODULE_1__.useCallback(()=>{
        const viewer = viewerRef.current;
        if (!viewer) return;
        viewer.interactionMode = 'TextSelection';
        updateInteractionToolbarState('TextSelection');
    }, [
        updateInteractionToolbarState
    ]);
    const onDocumentLoad = ()=>{
        runtimeRectanglesRef.current.length = 0;
        selectedAreaRef.current = null;
        updatePageNavigation();
        setTimeout(()=>{
            const viewer = viewerRef.current;
            if (!viewer) return;
            viewer.interactionMode = 'TextSelection';
            updateInteractionToolbarState('TextSelection');
        }, 200);
    };
    react__WEBPACK_IMPORTED_MODULE_1__.useEffect(()=>{
        if (!isMobile) {
            setDefaultInteractionMode();
        }
    }, [
        isMobile,
        setDefaultInteractionMode
    ]);
    // ── render ────────────────────────────────────────────────────────────────
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "control-section",
                children: [
                    isMobile && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "e-pdf-toolbar",
                        style: {
                            marginBottom: '8px',
                            display: 'block'
                        },
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ToolbarComponent */ .H_, {
                            overflowMode: "Scrollable",
                            clicked: handleMobileToolbarClick,
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemsDirective */ .G2, {
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-chevron-left",
                                        id: "mobilePreviousPage",
                                        tooltipText: uiStrings.previousPage,
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-chevron-right",
                                        id: "mobileNextPage",
                                        tooltipText: uiStrings.nextPage,
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-zoom-in",
                                        id: "mobileZoomIn",
                                        tooltipText: uiStrings.zoomIn,
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-zoom-out",
                                        id: "mobileZoomOut",
                                        tooltipText: uiStrings.zoomOut,
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-mouse-pointer",
                                        id: "text_selection_tool",
                                        tooltipText: uiStrings.textSelection,
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-pan",
                                        id: "pan_tool",
                                        tooltipText: uiStrings.pan,
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        template: splitButtonTemplate,
                                        align: "Center",
                                        tooltipText: "select Area"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-extract-page",
                                        id: "mobileExtractText",
                                        tooltipText: uiStrings.extractText,
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-print",
                                        id: "mobilePrint",
                                        tooltipText: uiStrings.print,
                                        align: "Center"
                                    })
                                ]
                            })
                        })
                    }),
                    !isMobile && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "e-pdf-toolbar",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ToolbarComponent */ .H_, {
                            ref: (scope)=>{
                                toolbar = scope;
                            },
                            clicked: handleDesktopToolbarClick,
                            cssClass: "e-pv-toolbar",
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemsDirective */ .G2, {
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-folder",
                                        id: "file_Open",
                                        tooltipText: "Open"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-save",
                                        tooltipText: "Save",
                                        id: "save"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-chevron-left",
                                        id: "previous_page",
                                        tooltipText: "Previous Page",
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-chevron-right",
                                        id: "next_page",
                                        tooltipText: "Next Page",
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-circle-add",
                                        id: "zoom_in",
                                        tooltipText: "Zoom in",
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-circle-remove",
                                        id: "zoom_out",
                                        tooltipText: "Zoom out",
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        type: "Separator",
                                        tooltipText: "separator",
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-mouse-pointer",
                                        id: "text_selection_tool",
                                        align: "Center",
                                        tooltipText: "Text Selection tool"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-pan",
                                        id: "pan_tool",
                                        align: "Center",
                                        tooltipText: "Pan Mode"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        type: "Separator",
                                        tooltipText: "separator",
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        template: splitButtonTemplate,
                                        align: "Center",
                                        tooltipText: "select Area"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        id: "extractText",
                                        prefixIcon: "e-icons e-extract-page",
                                        tooltipText: "Extract Text",
                                        align: "Center"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_6__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-print",
                                        tooltipText: "Print",
                                        id: "print",
                                        align: "Right"
                                    })
                                ]
                            })
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                        id: "fileUpload",
                        type: "file",
                        accept: ".pdf",
                        style: {
                            display: 'none'
                        },
                        onChange: (e)=>{
                            var _e_target_files;
                            const file = (_e_target_files = e.target.files) === null || _e_target_files === void 0 ? void 0 : _e_target_files[0];
                            if (!file) return;
                            const viewer = viewerRef.current;
                            const reader = new FileReader();
                            reader.onload = (event)=>{
                                runtimeRectanglesRef.current = [];
                                viewer.documentPath = event.currentTarget.result;
                                viewer.fileName = file.name;
                                viewer.downloadFileName = file.name;
                            };
                            reader.readAsDataURL(file);
                        }
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .PdfViewerComponent */ .c6c, {
                        ref: viewerRef,
                        id: "container",
                        locale: "en-US",
                        documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf",
                        resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib",
                        style: {
                            height: isMobile ? '500px' : '640px'
                        },
                        pageChange: updatePageNavigation,
                        enableToolbar: false,
                        documentLoad: onDocumentLoad,
                        zoomChange: onZoomChange,
                        enableNavigationToolbar: false,
                        enableAnnotationToolbar: false,
                        enableCommentPanel: false,
                        contextMenuOption: "None",
                        annotationAdd: (args)=>{
                            if (args.annotationType === 'Rectangle') {
                                runtimeRectanglesRef.current.push({
                                    pageIndex: args.pageIndex,
                                    bounds: args.bounds || args.annotationBound,
                                    annotation: args.annotation
                                });
                                if (args.annotationSettings) {
                                    args.annotationSettings.strokeColor = '#0078D4';
                                    args.annotationSettings.fillColor = 'transparent';
                                    args.annotationSettings.thickness = 2;
                                }
                                if (args.annotation) {
                                    args.annotation.strokeColor = '#0078D4';
                                    args.annotation.fillColor = 'transparent';
                                    args.annotation.thickness = 2;
                                }
                                let bounds = null;
                                var _args_annotationBound_left, _ref, _args_annotationBound_top, _ref1, _args_annotationBound_width, _args_annotationBound_height, _args_bounds_x, _args_bounds_y, _args_bounds_width, _args_bounds_height;
                                if (args.annotationBound) bounds = {
                                    x: (_ref = (_args_annotationBound_left = args.annotationBound.left) !== null && _args_annotationBound_left !== void 0 ? _args_annotationBound_left : args.annotationBound.x) !== null && _ref !== void 0 ? _ref : 0,
                                    y: (_ref1 = (_args_annotationBound_top = args.annotationBound.top) !== null && _args_annotationBound_top !== void 0 ? _args_annotationBound_top : args.annotationBound.y) !== null && _ref1 !== void 0 ? _ref1 : 0,
                                    width: (_args_annotationBound_width = args.annotationBound.width) !== null && _args_annotationBound_width !== void 0 ? _args_annotationBound_width : 0,
                                    height: (_args_annotationBound_height = args.annotationBound.height) !== null && _args_annotationBound_height !== void 0 ? _args_annotationBound_height : 0
                                };
                                else if (args.bounds) bounds = {
                                    x: (_args_bounds_x = args.bounds.x) !== null && _args_bounds_x !== void 0 ? _args_bounds_x : 0,
                                    y: (_args_bounds_y = args.bounds.y) !== null && _args_bounds_y !== void 0 ? _args_bounds_y : 0,
                                    width: (_args_bounds_width = args.bounds.width) !== null && _args_bounds_width !== void 0 ? _args_bounds_width : 0,
                                    height: (_args_bounds_height = args.bounds.height) !== null && _args_bounds_height !== void 0 ? _args_bounds_height : 0
                                };
                                if (bounds) {
                                    selectedAreaRef.current = bounds;
                                    setIsRectangleMode(false);
                                    const viewer = viewerRef.current;
                                    if (viewer && viewer.annotationModule) viewer.annotationModule.setAnnotationMode('None');
                                }
                            }
                        },
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .Inject */ .y_5, {
                            services: [
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .Toolbar */ .M7E,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .Magnification */ .uR_,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .Navigation */ .Vxl,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .LinkAnnotation */ .ULY,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .BookmarkView */ .SiV,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .ThumbnailView */ .y9l,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .Print */ .aSL,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .TextSelection */ .U3g,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .TextSearch */ .iBf,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .Annotation */ .YH7,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .FormFields */ .CLM,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .FormDesigner */ .g6x,
                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_4__/* .PageOrganizer */ .Zns
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_5__/* .DialogComponent */ .mq, {
                        ref: dialogRef,
                        buttons: dialogButtons,
                        id: "extractTextDialog",
                        isModal: true,
                        visible: false,
                        showCloseIcon: true,
                        closeOnEscape: true,
                        width: isMobile ? '95%' : '560px',
                        header: uiStrings.extractText,
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            style: {
                                padding: isMobile ? '12px' : '20px 24px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px'
                            },
                            children: [
                                extractionMode === 'direct' ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    style: {
                                        display: 'flex',
                                        flexDirection: isMobile ? 'column' : 'row',
                                        alignItems: isMobile ? 'stretch' : 'center',
                                        gap: '12px'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_7__/* .MultiSelectComponent */ .b3, {
                                                id: "pageSelector",
                                                ref: pageSelectorRef,
                                                width: isMobile ? '100%' : '200px',
                                                popupWidth: isMobile ? '220px' : '200px',
                                                popupHeight: isMobile ? '180px' : '250px',
                                                mode: "CheckBox",
                                                showDropDownIcon: true,
                                                showSelectAll: true,
                                                showClearButton: false,
                                                dataSource: pageOptions,
                                                value: selectedValues,
                                                change: handlePageSelection,
                                                fields: {
                                                    text: 'text',
                                                    value: 'value'
                                                },
                                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_7__/* .Inject */ .y_, {
                                                    services: [
                                                        _syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_7__/* .CheckBoxSelection */ .GR
                                                    ]
                                                })
                                            })
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                            style: {
                                                fontSize: '13px',
                                                color: '#666'
                                            },
                                            children: selectedValues.length === 0 ? uiStrings.noPageSelected : selectedValues.includes('current') && selectedValues.length === 1 ? "".concat(uiStrings.extractText, "  from ").concat(uiStrings.currentPage) : selectedValues.filter((x)=>x !== 'current').length === totalPages ? "".concat(uiStrings.extractText, " from  ").concat(uiStrings.allPages) : "".concat(uiStrings.extractText, " from  ").concat(selectedValues.filter((x)=>x !== 'current').length, " of ").concat(totalPages)
                                        })
                                    ]
                                }) : null,
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "e-card",
                                    style: {
                                        borderRadius: '6px',
                                        overflow: 'hidden'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "e-card-header",
                                            style: {
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                padding: '10px 14px'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                    style: {
                                                        fontWeight: '600',
                                                        fontSize: '13px'
                                                    },
                                                    children: extractionMode === 'bounded' ? uiStrings.selectArea : pageTexts.length === 0 ? uiStrings.noPage : selectedValues.includes('current') && selectedValues.length === 1 ? uiStrings.currentPage : "".concat(pageTexts.length, " pages ")
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                                    type: "button",
                                                    title: copySuccess ? 'Copied!' : 'Copy to clipboard',
                                                    onClick: handleCopyClick,
                                                    style: {
                                                        cursor: 'pointer',
                                                        padding: '4px 8px',
                                                        borderRadius: '3px',
                                                        color: copySuccess ? '#28a745' : 'inherit',
                                                        fontSize: '16px',
                                                        lineHeight: 1,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        userSelect: 'none',
                                                        background: 'transparent',
                                                        border: 'none'
                                                    },
                                                    children: copySuccess ? '✓' : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                        className: "e-icons e-copy",
                                                        style: {
                                                            fontSize: '16px'
                                                        }
                                                    })
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "e-card-content",
                                            style: {
                                                maxHeight: isMobile ? '220px' : '320px',
                                                overflowY: 'auto',
                                                padding: '12px 14px',
                                                fontSize: '13px',
                                                lineHeight: '1.6',
                                                whiteSpace: 'pre-wrap',
                                                wordBreak: 'break-word'
                                            },
                                            children: [
                                                isLoading && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                    style: {
                                                        color: '#aaa',
                                                        fontStyle: 'italic',
                                                        opacity: 0.7
                                                    },
                                                    children: uiStrings.extractText
                                                }),
                                                !isLoading && pageTexts.length === 0 && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                    style: {
                                                        color: '#aaa',
                                                        fontStyle: 'italic',
                                                        opacity: 0.7
                                                    },
                                                    children: extractionMode === 'bounded' ? uiStrings.noTextSelected : uiStrings.noPageSelected
                                                }),
                                                !isLoading && pageTexts.length > 0 && (extractionMode === 'direct' ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                                                    children: pageTexts.map((pt)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            style: {
                                                                marginBottom: '18px'
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                    style: {
                                                                        fontWeight: '700',
                                                                        marginBottom: '6px'
                                                                    },
                                                                    children: [
                                                                        "Page ",
                                                                        pt.page
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                                    children: pt.text
                                                                })
                                                            ]
                                                        }, pt.page))
                                                }) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                    style: {
                                                        lineHeight: '1.6',
                                                        whiteSpace: 'pre-wrap',
                                                        wordBreak: 'break-word',
                                                        letterSpacing: 'normal'
                                                    },
                                                    children: allText
                                                }))
                                            ]
                                        })
                                    ]
                                })
                            ]
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "This sample demonstrates the text extraction features of PDF Viewer such as extracting text from the entire PDF document, a specific page, or a selected area, and copying the extracted text to clipboard."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "The PDF Viewer component enables you to extract text content from PDF files. This sample demonstrates:"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Extract text from the entire PDF document"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Extract text from a specific page"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Extract text from a selected area using the Select Area toolbar button"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Copy extracted text to clipboard"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Core interactions — Scrolling, Zooming, Panning and Page Navigation"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        children: [
                            "More information on the PDF Viewer text extraction features can be found in this",
                            ' ',
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/how-to/extract-text",
                                children: "documentation section"
                            }),
                            "."
                        ]
                    })
                ]
            })
        ]
    });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PdfTextExtractor);


/***/ }),

/***/ 72871:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 59801));


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,4700,8441,1684,7358], () => (__webpack_exec__(72871)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);