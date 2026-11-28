(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[7584],{

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 29850:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(31125);
/* harmony import */ var _syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(88888);
/* harmony import */ var _syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(99449);
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(13040);
/* harmony import */ var _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(90690);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(27853);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_pdf_component_css__WEBPACK_IMPORTED_MODULE_7__);
/* __next_internal_client_entry_do_not_use__ default auto */ 
/**
 * Primary toolbar customization sample
 */ 






const defaultSelectedToolbarItems = [
    'OpenOption',
    'PageNavigationTool',
    'MagnificationTool',
    'AnnotationEditTool',
    'SearchOption',
    'PrintOption',
    'DownloadOption'
];
const toolbarItemOptions = [
    {
        label: 'Open',
        value: 'OpenOption'
    },
    {
        label: 'Previous Page / Next Page / Page Number',
        value: 'PageNavigationTool'
    },
    {
        label: 'Zoom In / Zoom Out',
        value: 'MagnificationTool'
    },
    {
        label: 'Edit Annotation',
        value: 'AnnotationEditTool'
    },
    {
        label: 'Text Search',
        value: 'SearchOption'
    },
    {
        label: 'Print',
        value: 'PrintOption'
    },
    {
        label: 'Download',
        value: 'DownloadOption'
    }
];
const availableIcons = [
    'e-export-pdf',
    'e-header',
    'e-protect-sheet',
    'e-paste-text-only',
    'e-show-hide-panel',
    'e-filter-clear',
    'e-edit',
    'e-comment-show',
    'e-print-layout',
    'e-link-remove',
    'e-break-page',
    'e-bookmark',
    'e-password',
    'e-timeline-today',
    'e-text-alternative',
    'e-more-vertical-1'
];
const apiOptions = [
    {
        label: 'Lock Annotation',
        value: 'lockPdf'
    },
    {
        label: 'Flatten PDF',
        value: 'flattenPdf'
    },
    {
        label: 'Add Watermark',
        value: 'addWatermark'
    }
];
function createTileImageDataUrl(label, pageSize) {
    const canvas = document.createElement('canvas');
    canvas.width = pageSize.width;
    canvas.height = pageSize.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        return canvas.toDataURL();
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const text = label || 'CONFIDENTIAL';
    const fontSize = Math.min(canvas.width, canvas.height) * 0.06;
    ctx.font = "bold ".concat(fontSize, "px Arial");
    ctx.fillStyle = 'rgba(255, 0, 0, 1)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.globalAlpha = 0.3;
    const textWidth = ctx.measureText(text).width;
    const textHeight = fontSize;
    const padding = Math.min(canvas.width, canvas.height) * 0.1;
    const spacingX = textWidth + padding;
    const spacingY = textHeight + padding;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 4);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);
    for(let y = -canvas.height; y < canvas.height * 2; y += spacingY){
        for(let x = -canvas.width; x < canvas.width * 2; x += spacingX){
            ctx.fillText(text, x, y);
        }
    }
    return canvas.toDataURL();
}
function PrimaryToolbarCustomizationFunctional() {
    var _pendingButton_styles, _pendingButton_styles1, _pendingButton_styles2, _pendingButton_styles3;
    const viewerRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const fileInputRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const iconGridRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const iconPreviewRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const [selectedToolbarItems, setSelectedToolbarItems] = react__WEBPACK_IMPORTED_MODULE_1__.useState([
        ...defaultSelectedToolbarItems
    ]);
    const [customToolItems, setCustomToolItems] = react__WEBPACK_IMPORTED_MODULE_1__.useState([]);
    const [customButtonMappings, setCustomButtonMappings] = react__WEBPACK_IMPORTED_MODULE_1__.useState({});
    const [isDropdownOpen, setIsDropdownOpen] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
    const [itemType, setItemType] = react__WEBPACK_IMPORTED_MODULE_1__.useState('');
    const [pendingButton, setPendingButton] = react__WEBPACK_IMPORTED_MODULE_1__.useState(null);
    const [pendingApi, setPendingApi] = react__WEBPACK_IMPORTED_MODULE_1__.useState('');
    const [selectedIcon, setSelectedIcon] = react__WEBPACK_IMPORTED_MODULE_1__.useState('e-edit');
    const [showTextModal, setShowTextModal] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
    const [showIconModal, setShowIconModal] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
    const [textLabel, setTextLabel] = react__WEBPACK_IMPORTED_MODULE_1__.useState('');
    const [textFontSize, setTextFontSize] = react__WEBPACK_IMPORTED_MODULE_1__.useState(14);
    const [textFontColor, setTextFontColor] = react__WEBPACK_IMPORTED_MODULE_1__.useState('#ffffff');
    const [textBgColor, setTextBgColor] = react__WEBPACK_IMPORTED_MODULE_1__.useState('#0d6efd');
    const [textBorderColor, setTextBorderColor] = react__WEBPACK_IMPORTED_MODULE_1__.useState('#000000');
    const [popupError, setPopupError] = react__WEBPACK_IMPORTED_MODULE_1__.useState('');
    const [isMobile, setIsMobile] = react__WEBPACK_IMPORTED_MODULE_1__.useState( true ? window.innerWidth < 768 : 0);
    react__WEBPACK_IMPORTED_MODULE_1__.useEffect(()=>{
        const handleResize = ()=>{
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener('resize', handleResize);
        return ()=>window.removeEventListener('resize', handleResize);
    }, []);
    const showNotification = (message)=>{
        const viewer = viewerRef.current;
        if (viewer && typeof viewer.showNotificationPopup === 'function') {
            viewer.showNotificationPopup(message);
        } else {
            alert(message);
        }
    };
    const lockPdf = react__WEBPACK_IMPORTED_MODULE_1__.useCallback(()=>{
        const viewer = viewerRef.current;
        if (!viewer) {
            return;
        }
        viewer.annotationSettings = {
            isLock: true,
            allowedInteractions: [
                'None'
            ]
        };
        const annotations = viewer.annotationCollection;
        if (annotations && typeof annotations.forEach === 'function') {
            annotations.forEach((annotation)=>{
                annotation.annotationSettings = {
                    isLock: true
                };
                if (viewer.annotation && typeof viewer.annotation.editAnnotation === 'function') {
                    viewer.annotation.editAnnotation(annotation);
                }
            });
        }
        if (viewer.formFieldCollections && typeof viewer.formFieldCollections.forEach === 'function') {
            viewer.formFieldCollections.forEach((field)=>{
                if (viewer.formDesignerModule && typeof viewer.formDesignerModule.updateFormField === 'function') {
                    viewer.formDesignerModule.updateFormField(field, {
                        isReadOnly: true
                    });
                }
            });
        }
        viewer.isFormDesignerToolbarVisible = false;
        if (viewer.toolbarModule && typeof viewer.toolbarModule.showAnnotationToolbar === 'function') {
            viewer.toolbarModule.showAnnotationToolbar(false);
        }
    }, []);
    const flattenPdf = react__WEBPACK_IMPORTED_MODULE_1__.useCallback(()=>{
        const viewer = viewerRef.current;
        if (!viewer || typeof viewer.saveAsBlob !== 'function') {
            return;
        }
        viewer.saveAsBlob().then((value)=>{
            const data = value;
            const reader = new FileReader();
            reader.readAsDataURL(data);
            reader.onload = ()=>{
                const base64data = reader.result;
                const document1 = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_6__/* .PdfDocument */ .AdG(base64data.split(',')[1]);
                document1.flatten = true;
                const flattened = document1.save();
                document1.destroy();
                viewer.load(flattened);
            };
        });
    }, []);
    const addWatermark = react__WEBPACK_IMPORTED_MODULE_1__.useCallback(()=>{
        const viewer = viewerRef.current;
        if (!viewer || typeof viewer.saveAsBlob !== 'function') {
            return;
        }
        viewer.saveAsBlob().then((value)=>{
            const reader = new FileReader();
            reader.readAsDataURL(value);
            reader.onload = ()=>{
                try {
                    const base64data = reader.result;
                    const loadedDocument = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_6__/* .PdfDocument */ .AdG(base64data.split(',')[1]);
                    const watermarkLabel = viewer && viewer.fileName ? viewer.fileName.replace(/\.pdf$/i, '') : 'CONFIDENTIAL';
                    const firstPage = loadedDocument.getPage(0);
                    if (!firstPage || !firstPage.size) {
                        loadedDocument.destroy();
                        return;
                    }
                    const imageDataUrl = createTileImageDataUrl(watermarkLabel, {
                        width: firstPage.size.width,
                        height: firstPage.size.height
                    });
                    const base64Image = imageDataUrl.split(',')[1];
                    if (!base64Image) {
                        loadedDocument.destroy();
                        return;
                    }
                    const bitmap = new _syncfusion_ej2_pdf__WEBPACK_IMPORTED_MODULE_6__/* .PdfBitmap */ .evC(base64Image);
                    for(let i = 0; i < loadedDocument.pageCount; i++){
                        const page = loadedDocument.getPage(i);
                        const pageGraphics = page.graphics;
                        if (pageGraphics && typeof pageGraphics.setTransparency === 'function') {
                            const state = pageGraphics.save();
                            pageGraphics.setTransparency(0.3);
                            pageGraphics.drawImage(bitmap, {
                                x: 0,
                                y: 0,
                                width: page.size.width,
                                height: page.size.height
                            });
                            pageGraphics.restore(state);
                        }
                    }
                    const watermarked = loadedDocument.save();
                    loadedDocument.destroy();
                    viewer.load(watermarked);
                } catch (err) {
                // Fail silently if watermark API issues occur
                }
            };
        });
    }, []);
    const apiMap = react__WEBPACK_IMPORTED_MODULE_1__.useMemo(()=>({
            lockPdf,
            flattenPdf,
            addWatermark
        }), [
        lockPdf,
        flattenPdf,
        addWatermark
    ]);
    const applyToolbar = react__WEBPACK_IMPORTED_MODULE_1__.useCallback((builtIn, custom)=>{
        const viewer = viewerRef.current;
        if (!viewer) {
            return;
        }
        viewer.toolbarSettings = {
            showTooltip: true,
            toolbarItems: [
                ...custom,
                ...builtIn
            ]
        };
        if (typeof viewer.dataBind === 'function') {
            viewer.dataBind();
        } else if (typeof viewer.refresh === 'function') {
            viewer.refresh();
        }
    }, []);
    const handleCheckboxChange = react__WEBPACK_IMPORTED_MODULE_1__.useCallback((value)=>{
        setSelectedToolbarItems((prev)=>{
            const index = prev.indexOf(value);
            if (index > -1) {
                return prev.filter((item)=>item !== value);
            }
            return [
                ...prev,
                value
            ];
        });
    }, []);
    const updatePrimaryToolbar = ()=>{
        applyToolbar(selectedToolbarItems, customToolItems);
    };
    const toggleDropdown = ()=>{
        setIsDropdownOpen((prev)=>!prev);
    };
    // Resets only the custom-item form fields. The built-in toolbar selection and any
    // custom buttons already added to the PDF Viewer toolbar are left untouched so the
    // user doesn't accidentally lose work.
    const clearForm = ()=>{
        setItemType('');
        setPendingButton(null);
        setPendingApi('');
        setSelectedIcon('e-edit');
        setPopupError('');
        // Close any open modal so the user sees a clean slate.
        setShowTextModal(false);
        setShowIconModal(false);
    };
    const handleFileChange = (event)=>{
        const files = event.target.files;
        if (files && files[0]) {
            const uploadedFile = files[0];
            const reader = new FileReader();
            reader.onload = (e)=>{
                if (e.target && e.target.result && viewerRef.current) {
                    viewerRef.current.load(e.target.result, '');
                    viewerRef.current.downloadFileName = uploadedFile.name;
                }
            };
            reader.readAsDataURL(uploadedFile);
        }
    };
    const handleItemTypeChange = (event)=>{
        const value = event.target.value;
        const previousType = itemType;
        setItemType(value);
        if (value !== previousType) {
            setPendingButton(null);
        }
    };
    const handleApiChange = (event)=>{
        setPendingApi(event.target.value);
    };
    // Supports Syncfusion InputChangeEventArgs ({value}) and native DOM change events
    const handleColorChange = react__WEBPACK_IMPORTED_MODULE_1__.useCallback((setter)=>(args)=>{
            const sfArgs = args;
            let nextValue = '';
            if (sfArgs && sfArgs.value !== undefined && sfArgs.value !== null) {
                const raw = sfArgs.value;
                nextValue = raw && raw.hex ? String(raw.hex) : String(raw);
            } else if (args.target) {
                nextValue = args.target.value;
            }
            setter(nextValue);
        }, []);
    const handleIconClick = (iconClass)=>{
        setSelectedIcon(iconClass);
        setPendingButton({
            type: 'icon',
            icon: iconClass
        });
        // Update the DOM imperatively. Syncfusion's DialogComponent `content` prop is only
        // re-evaluated on first open; subsequent state changes don't reliably re-render its
        // body. Reflecting the selection directly on the DOM guarantees the preview and the
        // selected ring update even when React's re-render is short-circuited.
        const grid = iconGridRef.current;
        if (grid) {
            const tiles = grid.querySelectorAll('.ptc-icon-grid-item');
            tiles.forEach((tile)=>{
                const tileIcon = tile.getAttribute('data-icon');
                if (tileIcon === iconClass) {
                    tile.classList.add('selected');
                } else {
                    tile.classList.remove('selected');
                }
            });
        }
        const preview = iconPreviewRef.current;
        if (preview) {
            preview.className = "e-icons ".concat(iconClass);
        }
    };
    const resetModalState = ()=>{
        setTextLabel('');
        setTextFontSize(14);
        setTextFontColor('#ffffff');
        setTextBgColor('#0d6efd');
        setTextBorderColor('#000000');
        setPopupError('');
    };
    const openTextModal = ()=>{
        resetModalState();
        setShowTextModal(true);
    };
    const closeTextModal = ()=>{
        setShowTextModal(false);
        resetModalState();
    };
    const openIconModal = ()=>{
        setPopupError('');
        setShowIconModal(true);
    };
    const closeIconModal = ()=>{
        setShowIconModal(false);
        setPopupError('');
    };
    const createPendingIconButton = ()=>{
        if (!selectedIcon) {
            setPopupError('Please select an icon.');
            return;
        }
        setPopupError('');
        setPendingButton({
            type: 'icon',
            icon: selectedIcon
        });
        setShowIconModal(false);
    };
    const createPendingTextButton = ()=>{
        // Read live DOM value as a fallback (Syncfusion TextBoxComponent fires `change` on blur, not on every keystroke).
        const liveInput = document.getElementById('buttonNameInput');
        var _liveInput_value;
        const liveLabel = (((_liveInput_value = liveInput === null || liveInput === void 0 ? void 0 : liveInput.value) !== null && _liveInput_value !== void 0 ? _liveInput_value : textLabel) || '').trim();
        if (liveLabel !== textLabel) {
            setTextLabel(liveLabel);
        }
        if (!liveLabel) {
            setPopupError('Please enter Button Name.');
            return;
        }
        setPopupError('');
        setPendingButton({
            type: 'text',
            text: liveLabel,
            styles: {
                fontSize: textFontSize,
                fontColor: textFontColor,
                backgroundColor: textBgColor,
                borderColor: textBorderColor
            }
        });
        setShowTextModal(false);
        setTextLabel('');
        setTextFontSize(14);
        setTextFontColor('#ffffff');
        setTextBgColor('#0d6efd');
        setTextBorderColor('#000000');
    };
    const generateUniqueId = (prefix)=>{
        return "".concat(prefix, "_").concat(customToolItems.length + 1, "_").concat(Date.now());
    };
    const injectStyleTag = (css)=>{
        const styleTag = document.createElement('style');
        styleTag.innerHTML = css;
        document.head.appendChild(styleTag);
    };
    const addToolbarButton = ()=>{
        const type = itemType;
        const apiDropdownValue = pendingApi;
        let workingButton = pendingButton;
        if (type === 'icon') {
            if (!workingButton || workingButton.type !== 'icon') {
                workingButton = {
                    type: 'icon',
                    icon: selectedIcon
                };
            } else {
                workingButton = {
                    ...workingButton,
                    icon: selectedIcon
                };
            }
        }
        const noButton = !workingButton;
        const noApi = !apiDropdownValue;
        if (noButton && noApi) {
            showNotification('Please complete the following:\n\n\u2022 Create or Select a Button\n\u2022 Select an API Action');
            return;
        }
        if (noButton) {
            showNotification('Please create a button before adding.');
            return;
        }
        if (type === 'icon' && (!workingButton || !workingButton.icon)) {
            showNotification('Please select an icon.');
            return;
        }
        if (type === 'text' && (!workingButton || !workingButton.text)) {
            showNotification('Please create a text button.');
            return;
        }
        if (noApi) {
            showNotification('Please select an API Action.');
            return;
        }
        const button = workingButton;
        // Tooltip is derived from the user-selected API action (e.g., "Lock Annotation", "Flatten PDF", "Add Watermark").
        const apiOption = apiOptions.find((opt)=>opt.value === apiDropdownValue);
        const apiLabel = apiOption ? apiOption.label : '';
        const newMappings = {
            ...customButtonMappings
        };
        let newItem;
        if (button.type === 'text') {
            const uniqueId = generateUniqueId('customButton');
            const styles = button.styles || {};
            newItem = {
                id: uniqueId,
                type: 'text',
                text: button.text,
                tooltipText: apiLabel,
                cssClass: uniqueId,
                align: 'right'
            };
            const css = ".".concat(uniqueId, "{") + "background:".concat(styles.backgroundColor || '#0d6efd', ";") + "color:".concat(styles.fontColor || '#ffffff', ";") + "font-size:".concat(styles.fontSize || 14, "px;") + "border:1px solid ".concat(styles.borderColor || '#000000', ";") + "}";
            injectStyleTag(css);
        } else {
            const uniqueId = generateUniqueId('iconButton');
            const iconClass = button.icon || '';
            const prefixIcon = iconClass.indexOf('e-icons ') === 0 ? iconClass : "e-icons ".concat(iconClass);
            newItem = {
                id: uniqueId,
                prefixIcon,
                tooltipText: apiLabel,
                align: 'right'
            };
        }
        newMappings[newItem.id] = apiDropdownValue;
        const newCustomItems = [
            ...customToolItems,
            newItem
        ];
        setCustomToolItems(newCustomItems);
        setCustomButtonMappings(newMappings);
        setPendingButton(null);
        setPendingApi('');
        applyToolbar(selectedToolbarItems, newCustomItems);
        showNotification('Custom toolbar button added successfully.');
    };
    const handleToolbarClick = (args)=>{
        if (!args || !args.item || !args.item.id) {
            return;
        }
        const mapped = customButtonMappings[args.item.id];
        if (mapped && typeof apiMap[mapped] === 'function') {
            try {
                apiMap[mapped]();
            } catch (err) {
            // Silently fail to prevent unmapped items from breaking the viewer
            }
        }
    };
    const previewStyle = react__WEBPACK_IMPORTED_MODULE_1__.useMemo(()=>({
            fontSize: "".concat(textFontSize, "px"),
            color: textFontColor,
            backgroundColor: textBgColor,
            borderRadius: '4px',
            border: "2px solid ".concat(textBorderColor)
        }), [
        textFontSize,
        textFontColor,
        textBgColor,
        textBorderColor
    ]);
    const selectedCount = selectedToolbarItems.length;
    // The icon dialog body is wired with refs and data attributes so `handleIconClick`
    // can imperatively update the selected ring and the preview glyph, bypassing the
    // Syncfusion `content`-prop re-render limitation.
    const renderIconDialogContent = ()=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
            className: "dialog-form ptc-modal-body",
            children: [
                popupError && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    className: "modal-error-message",
                    children: [
                        "⚠️ ",
                        popupError
                    ]
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                    className: "modal-preview-section ptc-icon-preview",
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                        id: "iconPreviewGlyph",
                        ref: iconPreviewRef,
                        className: "e-icons ".concat(selectedIcon)
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                    className: "ptc-icon-section-label",
                    children: "Select Icon"
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                    className: "ptc-icon-grid-wrap",
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        id: "iconGrid",
                        className: "ptc-icon-grid",
                        ref: iconGridRef,
                        children: availableIcons.map((iconClass)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                "data-icon": iconClass,
                                className: "ptc-icon-grid-item ".concat(iconClass === selectedIcon ? 'selected' : ''),
                                onClick: ()=>handleIconClick(iconClass),
                                title: iconClass,
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                    className: "e-icons ".concat(iconClass)
                                })
                            }, iconClass))
                    })
                })
            ]
        });
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "control-section",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "col-lg-9 pdfviewer-control-section",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        id: "pdfViewer",
                        style: {
                            height: '525px'
                        },
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .PdfViewerComponent */ .c6c, {
                            ref: (ref)=>{
                                viewerRef.current = ref;
                            },
                            id: "container",
                            documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf",
                            resourceUrl: "https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib",
                            showNotificationDialog: false,
                            toolbarClick: handleToolbarClick,
                            toolbarSettings: {
                                showTooltip: true,
                                toolbarItems: defaultSelectedToolbarItems
                            },
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Inject */ .y_5, {
                                services: [
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Toolbar */ .M7E,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Magnification */ .uR_,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Navigation */ .Vxl,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .LinkAnnotation */ .ULY,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .BookmarkView */ .SiV,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .ThumbnailView */ .y9l,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Print */ .aSL,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .TextSelection */ .U3g,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .TextSearch */ .iBf,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Annotation */ .YH7,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .FormFields */ .CLM,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .FormDesigner */ .g6x,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .PageOrganizer */ .Zns
                                ]
                            })
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                        type: "file",
                        id: "fileUpload",
                        accept: ".pdf",
                        style: {
                            display: 'none'
                        },
                        onChange: handleFileChange,
                        ref: fileInputRef
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "col-lg-3 property-section-pdfviewer ".concat(isMobile ? 'ptc-mobile' : ''),
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "property-panel-header",
                        children: "Select Toolbar Items"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "toolbar-dropdown",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", {
                                id: "toolbarDropdownButton",
                                className: "toolbar-dropdown-button",
                                type: "button",
                                "aria-expanded": isDropdownOpen,
                                onClick: toggleDropdown,
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
                                        id: "toolbarDropdownText",
                                        children: [
                                            selectedCount,
                                            " selected"
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                        className: "toolbar-dropdown-arrow",
                                        children: "▾"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                id: "toolbarItems",
                                className: "toolbar-checkbox-list toolbar-checkbox-popup ".concat(isDropdownOpen ? 'open' : ''),
                                style: {
                                    display: isDropdownOpen ? 'flex' : 'none'
                                },
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", {
                                        className: "toolbar-checkbox-select-all",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                                                id: "toolbarSelectAllChk",
                                                type: "checkbox",
                                                checked: selectedToolbarItems.length === toolbarItemOptions.length,
                                                ref: (el)=>{
                                                    if (el) {
                                                        el.indeterminate = selectedToolbarItems.length > 0 && selectedToolbarItems.length < toolbarItemOptions.length;
                                                    }
                                                },
                                                onChange: (e)=>{
                                                    if (e.target.checked) {
                                                        // Add every option that isn't already selected.
                                                        setSelectedToolbarItems(toolbarItemOptions.map((o)=>o.value));
                                                    } else {
                                                        setSelectedToolbarItems([]);
                                                    }
                                                }
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                children: "Select All"
                                            })
                                        ]
                                    }),
                                    toolbarItemOptions.map((option)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", {
                                            className: "toolbar-checkbox-item",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                                                    type: "checkbox",
                                                    value: option.value,
                                                    checked: selectedToolbarItems.includes(option.value),
                                                    onChange: ()=>handleCheckboxChange(option.value)
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                    children: option.label
                                                })
                                            ]
                                        }, option.value))
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                        id: "customizeToolbar",
                        className: "e-btn e-primary",
                        onClick: updatePrimaryToolbar,
                        children: "Customize"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "add-item-section",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                className: "property-panel-header",
                                children: "Custom Toolbar Item"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "text-customization-container",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        className: "style-group",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                                className: "dropdown-label",
                                                children: "Select Item Type"
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "e-input-group ptc-select-wrap",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("select", {
                                                        id: "customItemType",
                                                        className: "e-dropdown-input ptc-select-input",
                                                        value: itemType,
                                                        onChange: handleItemTypeChange,
                                                        children: [
                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", {
                                                                value: "",
                                                                children: "-- Select Item Type --"
                                                            }),
                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", {
                                                                value: "text",
                                                                children: "Add Text Button"
                                                            }),
                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", {
                                                                value: "icon",
                                                                children: "Select Icon Button"
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                        className: "e-input-group-icon e-icons e-caret-down ptc-select-arrow",
                                                        "aria-hidden": "true"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    itemType === 'text' && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        id: "textSection",
                                        children: [
                                            !(pendingButton && pendingButton.type === 'text') && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                                        id: "createTextButtonBtn",
                                                        type: "button",
                                                        className: "e-btn e-primary ptc-create-text-btn",
                                                        onClick: (e)=>{
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            openTextModal();
                                                        },
                                                        children: "Create Text Button"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                        className: "ptc-section-hint",
                                                        children: "Open the dialog to name your button and pick its style (font size, text/background/border colors)."
                                                    })
                                                ]
                                            }),
                                            pendingButton && pendingButton.type === 'text' && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                id: "textSelectedSummary",
                                                className: "selected-item-summary",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                        className: "style-label",
                                                        children: "Selected Button"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                        className: "selected-item-preview",
                                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                                            id: "textSelectedPreviewBtn",
                                                            type: "button",
                                                            className: "ptc-preview-btn ptc-selected-preview-btn",
                                                            style: {
                                                                fontSize: "".concat(((_pendingButton_styles = pendingButton.styles) === null || _pendingButton_styles === void 0 ? void 0 : _pendingButton_styles.fontSize) || 14, "px"),
                                                                color: ((_pendingButton_styles1 = pendingButton.styles) === null || _pendingButton_styles1 === void 0 ? void 0 : _pendingButton_styles1.fontColor) || '#ffffff',
                                                                backgroundColor: ((_pendingButton_styles2 = pendingButton.styles) === null || _pendingButton_styles2 === void 0 ? void 0 : _pendingButton_styles2.backgroundColor) || '#0d6efd',
                                                                borderColor: ((_pendingButton_styles3 = pendingButton.styles) === null || _pendingButton_styles3 === void 0 ? void 0 : _pendingButton_styles3.borderColor) || '#000000',
                                                                fontWeight: 600,
                                                                padding: '6px 14px',
                                                                borderRadius: '4px',
                                                                borderStyle: 'solid',
                                                                borderWidth: '1px',
                                                                cursor: 'default'
                                                            },
                                                            children: pendingButton.text
                                                        })
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    itemType === 'icon' && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        id: "iconSection",
                                        children: [
                                            !(pendingButton && pendingButton.type === 'icon') && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                                        id: "createIconButtonBtn",
                                                        type: "button",
                                                        className: "e-btn e-primary ptc-create-text-btn",
                                                        onClick: (e)=>{
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            openIconModal();
                                                        },
                                                        children: "Create Icon Button"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                        className: "ptc-section-hint",
                                                        children: "Open the dialog to pick an icon from the grid. The icon will appear in your toolbar."
                                                    })
                                                ]
                                            }),
                                            pendingButton && pendingButton.type === 'icon' && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                id: "iconSelectedSummary",
                                                className: "selected-item-summary",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                        className: "style-label",
                                                        children: "Selected Icon"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                        className: "selected-item-preview",
                                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                                            id: "iconSelectedPreviewBtn",
                                                            type: "button",
                                                            className: "e-tbar-btn e-btn ptc-selected-preview-icon-btn",
                                                            "aria-label": pendingButton.icon,
                                                            title: pendingButton.icon,
                                                            style: {
                                                                cursor: 'default'
                                                            },
                                                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                                className: "e-icons ".concat(pendingButton.icon || '')
                                                            })
                                                        })
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                className: "property-subheader",
                                children: "API Action"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                className: "style-group",
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "e-input-group ptc-select-wrap",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("select", {
                                            id: "apiDropdown",
                                            className: "e-dropdown-input ptc-select-input",
                                            value: pendingApi,
                                            onChange: handleApiChange,
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", {
                                                    value: "",
                                                    children: "-- Select API Action --"
                                                }),
                                                apiOptions.map((option)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", {
                                                        value: option.value,
                                                        children: option.label
                                                    }, option.value))
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                            className: "e-input-group-icon e-icons e-caret-down ptc-select-arrow",
                                            "aria-hidden": "true"
                                        })
                                    ]
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "ptc-form-actions",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                        id: "clearFormButton",
                                        type: "button",
                                        className: "e-btn e-primary",
                                        onClick: clearForm,
                                        children: "Clear"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                        id: "addToolbarButton",
                                        className: "e-btn e-primary",
                                        onClick: addToolbarButton,
                                        children: "ADD Item"
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_3__/* .DialogComponent */ .mq, {
                id: "textButtonModal",
                header: "Create Text Button",
                visible: showTextModal,
                showCloseIcon: true,
                isModal: true,
                width: "440px",
                cssClass: "simple-text-dialog ptc-text-dialog",
                close: closeTextModal,
                footerTemplate: ()=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "dialog-footer",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                className: "e-btn e-primary",
                                onClick: closeTextModal,
                                children: "Cancel"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                className: "e-btn e-primary",
                                onClick: createPendingTextButton,
                                children: "Create"
                            })
                        ]
                    }),
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    className: "dialog-form ptc-modal-body",
                    children: [
                        popupError && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "modal-error-message",
                            children: [
                                "⚠️ ",
                                popupError
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            className: "modal-preview-section",
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                id: "textPreviewBtn",
                                className: "ptc-preview-btn",
                                style: {
                                    ...previewStyle,
                                    padding: '10px 22px',
                                    fontWeight: '600',
                                    cursor: 'default'
                                },
                                children: textLabel || 'Button'
                            })
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "ptc-row two-col",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "style-group",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", {
                                            htmlFor: "buttonNameInput",
                                            children: [
                                                "Button Name ",
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                    style: {
                                                        color: '#dc2626'
                                                    },
                                                    children: "*"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__/* .TextBoxComponent */ .OV, {
                                            id: "buttonNameInput",
                                            placeholder: "eg: Export",
                                            value: textLabel,
                                            input: (e)=>{
                                                // 'input' fires on every keystroke -> state stays in sync immediately.
                                                setTextLabel(e.value !== undefined && e.value !== null ? String(e.value) : '');
                                                if (popupError) {
                                                    setPopupError('');
                                                }
                                            },
                                            change: (e)=>{
                                                setTextLabel(e.value !== undefined && e.value !== null ? String(e.value) : '');
                                                if (popupError) {
                                                    setPopupError('');
                                                }
                                            },
                                            created: (e)=>{
                                                // Pressing Enter inside the Button Name input creates the pending button.
                                                const inputEl = !(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_5__.isNullOrUndefined)(e === null || e === void 0 ? void 0 : e.element) ? e.element : document.getElementById('buttonNameInput');
                                                if (inputEl && !inputEl.dataset.ptcEnterBound) {
                                                    inputEl.dataset.ptcEnterBound = '1';
                                                    inputEl.addEventListener('keydown', (ev)=>{
                                                        if (ev.key === 'Enter') {
                                                            ev.preventDefault();
                                                            createPendingTextButton();
                                                        }
                                                    });
                                                }
                                            }
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "style-group",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                            htmlFor: "fontSizeInput",
                                            children: "Font Size"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__/* .NumericTextBoxComponent */ .Jh, {
                                            id: "fontSizeInput",
                                            value: textFontSize,
                                            min: 8,
                                            max: 32,
                                            format: "n0",
                                            change: (e)=>{
                                                const next = Math.max(8, Number(e.value));
                                                setTextFontSize(next);
                                            }
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            className: "ptc-properties-header",
                            children: "Properties"
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "ptc-row three-col",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "style-group ptc-color-cell",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                            htmlFor: "textColorInput",
                                            children: "Text Color"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__/* .ColorPickerComponent */ .h_, {
                                            id: "textColorInput",
                                            value: textFontColor,
                                            mode: "Palette",
                                            change: (e)=>handleColorChange(setTextFontColor)(e)
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                            className: "ptc-color-hex",
                                            children: textFontColor.toUpperCase()
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "style-group ptc-color-cell",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                            htmlFor: "bgColorInput",
                                            children: "Background Color"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__/* .ColorPickerComponent */ .h_, {
                                            id: "bgColorInput",
                                            value: textBgColor,
                                            mode: "Palette",
                                            change: (e)=>handleColorChange(setTextBgColor)(e)
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                            className: "ptc-color-hex",
                                            children: textBgColor.toUpperCase()
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "style-group ptc-color-cell",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                            htmlFor: "borderColorInput",
                                            children: "Border Color"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__/* .ColorPickerComponent */ .h_, {
                                            id: "borderColorInput",
                                            value: textBorderColor,
                                            mode: "Palette",
                                            change: (e)=>handleColorChange(setTextBorderColor)(e)
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                            className: "ptc-color-hex",
                                            children: textBorderColor.toUpperCase()
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_3__/* .DialogComponent */ .mq, {
                id: "iconButtonModal",
                header: "Create Icon Button",
                visible: showIconModal,
                showCloseIcon: true,
                isModal: true,
                width: "440px",
                cssClass: "simple-text-dialog ptc-text-dialog ptc-icon-dialog",
                close: closeIconModal,
                content: renderIconDialogContent,
                footerTemplate: ()=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "dialog-footer",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                className: "e-btn e-primary",
                                onClick: closeIconModal,
                                children: "Cancel"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                className: "e-btn e-primary",
                                onClick: createPendingIconButton,
                                children: "Create"
                            })
                        ]
                    })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "This example demonstrates how to customize the primary toolbar of the PDF Viewer by selecting the built-in items to display and adding your own custom buttons that invoke viewer APIs."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        children: [
                            "Use the ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                children: "Select Toolbar Items"
                            }),
                            " checkbox drop-down to choose which built-in toolbar items should be visible, then click ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                children: "Customize"
                            }),
                            " to apply the selection. You can also add custom toolbar items and map them to viewer API actions:"
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Lock Annotation - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("code", {
                                        children: [
                                            "viewer.annotationSettings = ",
                                            '{ isLock: true }'
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Flatten PDF - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.saveAsBlob()"
                                    }),
                                    " and reload the flattened document"
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Add Watermark - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.saveAsBlob()"
                                    }),
                                    " and reload the watermarked document"
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        children: [
                            "To add a custom item, pick ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                children: "Add Text Button"
                            }),
                            " to open the dialog (built with Syncfusion EJ2 inputs) and style a label, or pick ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                children: "Select Icon Button"
                            }),
                            " to choose from a scrollable icon grid. Then select an ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                children: "API Action"
                            }),
                            " and click ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                children: "ADD BUTTON"
                            }),
                            " to attach it to the viewer toolbar. The tooltip for each custom button is automatically derived from the selected API action."
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        children: [
                            "More information on customizing the primary and annotation toolbars can be found in this",
                            ' ',
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/annotation-toolbar",
                                children: "documentation section"
                            }),
                            ". Looking for the full React PDF Viewer component overview, features, pricing, and documentation? Visit the",
                            ' ',
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer",
                                children: "React PDF Viewer"
                            }),
                            ' ',
                            "page."
                        ]
                    })
                ]
            })
        ]
    });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PrimaryToolbarCustomizationFunctional);


/***/ }),

/***/ 35722:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 29850));


/***/ }),

/***/ 88888:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  mq: () => (/* reexport */ DialogComponent),
  zD: () => (/* reexport */ ej2_popups/* Popup */.zD),
  m_: () => (/* reexport */ ej2_popups/* Tooltip */.m_),
  b6: () => (/* reexport */ TooltipComponent)
});

// UNUSED EXPORTS: Animation, AnimationSettings, ButtonProps, ButtonsDirective, Dialog, DialogButtonDirective, DialogUtility, PositionData, Spinner, calculatePosition, calculateRelativeBasedPosition, createSpinner, destroy, fit, flip, getMaxZindex, getScrollableParent, getTransformElement, getZindexPartial, getZoomValue, hideSpinner, isCollide, setSpinner, showSpinner

// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-base/index.js + 6 modules
var ej2_react_base = __webpack_require__(44011);
;// ./node_modules/@syncfusion/ej2-react-popups/src/dialog/buttons-directive.js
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
 * `ButtonDirective` represent a button of the react dialog.
 * It must be contained in a Dialog component(`DialogComponent`).
 * ```tsx
 * <DialogComponent showCloseIcon={true}>
 *   <ButtonsDirective>
 *     <DialogbuttonDirective buttonModal={this.okButton}></DialogbuttonDirective>
 *     <DialogbuttonDirective buttonModal={this.cancelButton}></DialogbuttonDirective>
 *   <ButtonsDirective>
 * </DialogComponent>
 * ```
 */
var DialogButtonDirective = /** @class */ (function (_super) {
    __extends(DialogButtonDirective, _super);
    function DialogButtonDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    DialogButtonDirective.moduleName = 'dialogButton';
    return DialogButtonDirective;
}(ej2_react_base/* ComplexBase */.qL));

var ButtonsDirective = /** @class */ (function (_super) {
    __extends(ButtonsDirective, _super);
    function ButtonsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ButtonsDirective.propertyName = 'buttons';
    ButtonsDirective.moduleName = 'buttons';
    return ButtonsDirective;
}(ej2_react_base/* ComplexBase */.qL));


// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-popups/index.js + 13 modules
var ej2_popups = __webpack_require__(17995);
;// ./node_modules/@syncfusion/ej2-react-popups/src/dialog/dialog.component.js
var dialog_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Dialog Component
 * ```html
 * <Dialog></Dialog>
 * ```
 */
var DialogComponent = /** @class */ (function (_super) {
    dialog_component_extends(DialogComponent, _super);
    function DialogComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'buttons': 'dialogButton' };
        _this.statelessTemplateProps = ["content"];
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    DialogComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return DialogComponent;
}(ej2_popups/* Dialog */.lG));

(0,ej2_react_base/* applyMixins */.XJ)(DialogComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-popups/src/dialog/index.js



;// ./node_modules/@syncfusion/ej2-react-popups/src/tooltip/tooltip.component.js
var tooltip_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Tooltip component that displays a piece of information about the target element on mouse hover.
 * ```html
 * <Tooltip content='Tooltip content'>Show Tooltip</Tooltip>
 * ```
 */
var TooltipComponent = /** @class */ (function (_super) {
    tooltip_component_extends(TooltipComponent, _super);
    function TooltipComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    TooltipComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return TooltipComponent;
}(ej2_popups/* Tooltip */.m_));

(0,ej2_react_base/* applyMixins */.XJ)(TooltipComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-popups/src/tooltip/index.js


;// ./node_modules/@syncfusion/ej2-react-popups/src/index.js




;// ./node_modules/@syncfusion/ej2-react-popups/index.js
/**
 * index
 */



/***/ }),

/***/ 99449:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  h_: () => (/* reexport */ ColorPickerComponent),
  Jh: () => (/* reexport */ NumericTextBoxComponent),
  OV: () => (/* reexport */ TextBoxComponent),
  y$: () => (/* reexport */ UploaderComponent)
});

// UNUSED EXPORTS: AsyncSettings, ButtonSettings, ButtonsProps, ChatMessageRole, ColorPicker, ColorRangeData, ErrorOption, FilesDirective, FilesProp, FormValidator, Input, LabelPosition, LimitData, MaskUndo, MaskedTextBox, MaskedTextBoxComponent, NumericTextBox, OtpInput, OtpInputComponent, OtpInputStyle, OtpInputType, PrecisionType, Rating, RatingComponent, Signature, SignatureBase, SignatureComponent, Slider, SliderComponent, SmartTextArea, SmartTextAreaComponent, SpeechToText, SpeechToTextComponent, SpeechToTextState, TEXTBOX_FOCUS, TextArea, TextAreaComponent, TextBox, TextTransform, TicksData, TooltipData, TooltipSettings, UploadedFilesDirective, Uploader, applyMask, bindClearEvent, containerAttributes, createMask, escapeRegExp, getMaskedVal, getVal, maskInput, maskInputBlurHandler, maskInputDropHandler, maskInputFocusHandler, maskInputMouseDownHandler, maskInputMouseUpHandler, mobileRemoveFunction, regex, regularExpressions, setElementValue, setMaskValue, strippedValue, triggerFocus, unstrippedValue, unwireEvents, wireEvents

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-inputs/index.js + 34 modules
var ej2_inputs = __webpack_require__(38567);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-base/index.js + 6 modules
var ej2_react_base = __webpack_require__(44011);
;// ./node_modules/@syncfusion/ej2-react-inputs/src/textbox/textbox.component.js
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
 * Represents the React TextBox Component
 * ```html
 * <TextBox value={value}></TextBox>
 * ```
 */
var TextBoxComponent = /** @class */ (function (_super) {
    __extends(TextBoxComponent, _super);
    function TextBoxComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    TextBoxComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return TextBoxComponent;
}(ej2_inputs/* TextBox */.fI));

(0,ej2_react_base/* applyMixins */.XJ)(TextBoxComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/textbox/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/textarea/textarea.component.js
var textarea_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React TextArea Component
 * ```html
 * <TextArea value={value}></TextArea>
 * ```
 */
var TextAreaComponent = /** @class */ (function (_super) {
    textarea_component_extends(TextAreaComponent, _super);
    function TextAreaComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    TextAreaComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("textarea", this.getDefaultAttributes()), this.portals));
        }
    };
    return TextAreaComponent;
}(ej2_inputs/* TextArea */.fs));

(0,ej2_react_base/* applyMixins */.XJ)(TextAreaComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/textarea/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/numerictextbox/numerictextbox.component.js
var numerictextbox_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React NumericTextBox Component
 * ```html
 * <NumericTextBox value={value}></NumericTextBox>
 * ```
 */
var NumericTextBoxComponent = /** @class */ (function (_super) {
    numerictextbox_component_extends(NumericTextBoxComponent, _super);
    function NumericTextBoxComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    NumericTextBoxComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return NumericTextBoxComponent;
}(ej2_inputs/* NumericTextBox */.uI));

(0,ej2_react_base/* applyMixins */.XJ)(NumericTextBoxComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/numerictextbox/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/maskedtextbox/maskedtextbox.component.js
var maskedtextbox_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React MaskedTextBox Component
 * ```html
 * <MaskedTextBox value={value}></MaskedTextBox>
 * ```
 */
var MaskedTextBoxComponent = /** @class */ (function (_super) {
    maskedtextbox_component_extends(MaskedTextBoxComponent, _super);
    function MaskedTextBoxComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.controlAttributes = ['name'];
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    MaskedTextBoxComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return MaskedTextBoxComponent;
}(ej2_inputs/* MaskedTextBox */.yi));

(0,ej2_react_base/* applyMixins */.XJ)(MaskedTextBoxComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/maskedtextbox/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/slider/slider.component.js
var slider_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Slider Component
 * ```html
 * <Slider value={value}></Slider>
 * ```
 */
var SliderComponent = /** @class */ (function (_super) {
    slider_component_extends(SliderComponent, _super);
    function SliderComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.controlAttributes = ['name'];
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    SliderComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SliderComponent;
}(ej2_inputs/* Slider */.Ap));

(0,ej2_react_base/* applyMixins */.XJ)(SliderComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/slider/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/uploader/files-directive.js
var files_directive_extends = (undefined && undefined.__extends) || (function () {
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
 * `FilesDirective` represent a file of the react uploader.
 * It must be contained in a Uploader component(`UploaderComponent`).
 * ```tsx
 * <UploaderComponent multiple={true}>
 *   <FilesDirective>
 *    <FileDirective name='Java' size=23000 type='pdf'><FileDirective>
 *    <FileDirective name='C++' size=30000 type='.docx'><FileDirective>
 *   </FilesDirective>
 * </UploaderComponent>
 * ```
 */
var UploadedFilesDirective = /** @class */ (function (_super) {
    files_directive_extends(UploadedFilesDirective, _super);
    function UploadedFilesDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    UploadedFilesDirective.moduleName = 'uploadedFiles';
    return UploadedFilesDirective;
}(ej2_react_base/* ComplexBase */.qL));

var FilesDirective = /** @class */ (function (_super) {
    files_directive_extends(FilesDirective, _super);
    function FilesDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    FilesDirective.propertyName = 'files';
    FilesDirective.moduleName = 'files';
    return FilesDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-inputs/src/uploader/uploader.component.js
var uploader_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Uploader Component
 * ```html
 * <UploaderComponent></UploaderComponent>
 * ```
 */
var UploaderComponent = /** @class */ (function (_super) {
    uploader_component_extends(UploaderComponent, _super);
    function UploaderComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'files': 'uploadedFiles' };
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    UploaderComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return UploaderComponent;
}(ej2_inputs/* Uploader */.d9));

(0,ej2_react_base/* applyMixins */.XJ)(UploaderComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/uploader/index.js



;// ./node_modules/@syncfusion/ej2-react-inputs/src/color-picker/colorpicker.component.js
var colorpicker_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React ColorPicker Component
 * ```html
 * <ColorPickerComponent></ColorPickerComponent>
 * ```
 */
var ColorPickerComponent = /** @class */ (function (_super) {
    colorpicker_component_extends(ColorPickerComponent, _super);
    function ColorPickerComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    ColorPickerComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return ColorPickerComponent;
}(ej2_inputs/* ColorPicker */.sk));

(0,ej2_react_base/* applyMixins */.XJ)(ColorPickerComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/color-picker/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/signature/signature.component.js
var signature_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Signature Component
 * ```html
 * <SignatureComponent></SignatureComponent>
 * ```
 */
var SignatureComponent = /** @class */ (function (_super) {
    signature_component_extends(SignatureComponent, _super);
    function SignatureComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    SignatureComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('canvas', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SignatureComponent;
}(ej2_inputs/* Signature */.to));

(0,ej2_react_base/* applyMixins */.XJ)(SignatureComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/signature/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/rating/rating.component.js
var rating_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Rating Component
 * ```html
 * <RatingComponent value={value}></RatingComponent>
 * ```
 */
var RatingComponent = /** @class */ (function (_super) {
    rating_component_extends(RatingComponent, _super);
    function RatingComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    RatingComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return RatingComponent;
}(ej2_inputs/* Rating */.GW));

(0,ej2_react_base/* applyMixins */.XJ)(RatingComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/rating/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/otp-input/otpinput.component.js
var otpinput_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React OtpInput Component
 * ```html
 * <OtpInputComponent value={value}></OtpInputComponent>
 * ```
 */
var OtpInputComponent = /** @class */ (function (_super) {
    otpinput_component_extends(OtpInputComponent, _super);
    function OtpInputComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    OtpInputComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return OtpInputComponent;
}(ej2_inputs/* OtpInput */.IS));

(0,ej2_react_base/* applyMixins */.XJ)(OtpInputComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/otp-input/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/smart-textarea/smarttextarea.component.js
var smarttextarea_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Smart TextArea Component
 * ```html
 * <SmartTextArea></SmartTextArea>
 * ```
 */
var SmartTextAreaComponent = /** @class */ (function (_super) {
    smarttextarea_component_extends(SmartTextAreaComponent, _super);
    function SmartTextAreaComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    SmartTextAreaComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("textarea", this.getDefaultAttributes()), this.portals));
        }
    };
    return SmartTextAreaComponent;
}(ej2_inputs/* SmartTextArea */.Wy));

(0,ej2_react_base/* applyMixins */.XJ)(SmartTextAreaComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/smart-textarea/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/speech-to-text/speechtotext.component.js
var speechtotext_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React SpeechToText Component
 * ```html
 * <SpeechToTextComponent></SpeechToTextComponent>
 * ```
 */
var SpeechToTextComponent = /** @class */ (function (_super) {
    speechtotext_component_extends(SpeechToTextComponent, _super);
    function SpeechToTextComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    SpeechToTextComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('button', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SpeechToTextComponent;
}(ej2_inputs/* SpeechToText */.j7));

(0,ej2_react_base/* applyMixins */.XJ)(SpeechToTextComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/speech-to-text/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/index.js














;// ./node_modules/@syncfusion/ej2-react-inputs/index.js
/**
 * index
 */



/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,8441,1684,7358], () => (__webpack_exec__(35722)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);