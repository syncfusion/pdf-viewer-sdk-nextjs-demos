(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[4420],{

/***/ 4970:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 81127));


/***/ }),

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 81127:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ page)
});

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(95155);
// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-popups/index.js + 6 modules
var ej2_react_popups = __webpack_require__(88888);
;// ./src/app/[theme]/pdfviewer/data.tsx
let gridData = [
    {
        FileName: 'PDF Succinctly.pdf',
        Url: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
        Author: 'Ryan Hodson'
    },
    {
        FileName: 'Hive Succinctly.pdf',
        Url: 'https://cdn.syncfusion.com/content/pdf/hive-succinctly.pdf',
        Author: 'Elton Stoneman'
    },
    {
        FileName: 'GIS Succinctly.pdf',
        Url: 'https://cdn.syncfusion.com/content/pdf/gis-succinctly.pdf',
        Author: 'Peter Shaw'
    },
    {
        FileName: 'JavaScript Succinctly.pdf',
        Url: 'https://cdn.syncfusion.com/content/pdf/Javascript-succinctly.pdf',
        Author: 'Cody Lindley'
    },
    {
        FileName: 'HTTP Succinctly.pdf',
        Url: 'https://cdn.syncfusion.com/content/pdf/http-succinctly.pdf',
        Author: 'Scott Allen'
    }
];

// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-pdfviewer/index.js + 6 modules
var ej2_react_pdfviewer = __webpack_require__(31125);
// EXTERNAL MODULE: ./src/app/[theme]/pdfviewer/pdf.component.css
var pdf_component = __webpack_require__(27853);
;// ./src/app/[theme]/pdfviewer/document-list/page.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 





function DocumentList() {
    let viewer;
    let dialogInstance = (0,react.useRef)(null);
    const [isDialogOpen, setDialogOpen] = (0,react.useState)(false);
    const [isGridOpen, setGridOpen] = (0,react.useState)(true);
    let mode;
    const [isViewMode, setViewMode] = (0,react.useState)(true);
    const [documentValue, setDocumentValue] = (0,react.useState)(null);
    function openViewer(modeArg, row) {
        setDocumentValue(row.Url);
        var viewer = document.getElementById('container').ej2_instances[0];
        if (dialogInstance.current) {
            dialogInstance.current.header = row.FileName;
        }
        if (modeArg == 'View') {
            mode = 'View';
            setViewMode(true);
            setDialogOpen(true);
            setGridOpen(false);
            viewer.textFieldSettings = {
                isReadOnly: true
            };
            viewer.radioButtonFieldSettings = {
                isReadOnly: true
            };
            viewer.DropdownFieldSettings = {
                isReadOnly: true
            };
            viewer.checkBoxFieldSettings = {
                isReadOnly: true
            };
            viewer.signatureFieldSettings = {
                isReadOnly: true
            };
            viewer.listBoxFieldSettings = {
                isReadOnly: true
            };
            viewer.passwordFieldSettings = {
                isReadOnly: true
            };
            viewer.initialFieldSettings = {
                isReadOnly: true
            };
            viewer.annotationSettings = {
                isLock: true,
                author: 'Guest'
            };
            viewer.enableStickyNotesAnnotation = false;
            viewer.toolbar.showAnnotationToolbar(false);
            viewer.isFormDesignerToolbarVisible = false;
            viewer.contextMenuOption = "None";
            viewer.toolbarSettings = {
                showTooltip: true,
                toolbarItems: [
                    'OpenOption',
                    'PageNavigationTool',
                    'MagnificationTool',
                    'PanTool',
                    'PrintOption'
                ]
            };
            viewer.contextMenuSettings.contextMenuAction = 'None';
            viewer.enablePageOrganizer = false;
        } else {
            setDialogOpen(true);
            setGridOpen(false);
            mode = 'Edit';
            setViewMode(false);
            viewer.textFieldSettings = {
                isReadOnly: false
            };
            viewer.radioButtonFieldSettings = {
                isReadOnly: false
            };
            viewer.DropdownFieldSettings = {
                isReadOnly: false
            };
            viewer.checkBoxFieldSettings = {
                isReadOnly: false
            };
            viewer.signatureFieldSettings = {
                isReadOnly: false
            };
            viewer.listBoxFieldSettings = {
                isReadOnly: false
            };
            viewer.passwordFieldSettings = {
                isReadOnly: false
            };
            viewer.initialFieldSettings = {
                isReadOnly: false
            };
            viewer.annotationSettings = {
                isLock: false,
                author: 'Guest'
            };
            viewer.enableStickyNotesAnnotation = true;
            viewer.contextMenuOption = "Block";
            viewer.toolbarSettings = {
                showTooltip: true,
                toolbarItems: [
                    'OpenOption',
                    'UndoRedoTool',
                    'PageNavigationTool',
                    'MagnificationTool',
                    'PanTool',
                    'SelectionTool',
                    'CommentTool',
                    'SubmitForm',
                    'AnnotationEditTool',
                    'FormDesignerEditTool',
                    'FreeTextAnnotationOption',
                    'InkAnnotationOption',
                    'ShapeAnnotationOption',
                    'StampAnnotation',
                    'SignatureOption',
                    'SearchOption',
                    'PrintOption',
                    'DownloadOption'
                ],
                annotationToolbarItems: [
                    'HighlightTool',
                    'UnderlineTool',
                    'StrikethroughTool',
                    'SquigglyTool',
                    'ColorEditTool',
                    'OpacityEditTool',
                    'AnnotationDeleteTool',
                    'StampAnnotationTool',
                    'HandWrittenSignatureTool',
                    'InkAnnotationTool',
                    'InkEraserTool',
                    'ShapeTool',
                    'CalibrateTool',
                    'StrokeColorEditTool',
                    'ThicknessEditTool',
                    'FreeTextAnnotationTool',
                    'FontFamilyAnnotationTool',
                    'FontSizeAnnotationTool',
                    'FontStylesAnnotationTool',
                    'FontAlignAnnotationTool',
                    'FontColorAnnotationTool',
                    'CommentPanelTool',
                    'CalloutAnnotationTool',
                    'FreehandHighlightTool',
                    'BorderStyleAnnotationTool',
                    'StartArrowAnnotationTool'
                ],
                formDesignerToolbarItems: [
                    'TextboxTool',
                    'PasswordTool',
                    'CheckBoxTool',
                    'RadioButtonTool',
                    'DropdownTool',
                    'ListboxTool',
                    'DrawSignatureTool',
                    'DeleteTool',
                    'ButtonTool',
                    'BarcodeTool',
                    'DateTimeTool'
                ]
            };
            viewer.contextMenuSettings.contextMenuAction = 'RightClick';
            viewer.enablePageOrganizer = true;
        }
    }
    function dialogClose() {
        setDialogOpen(false);
    }
    function dialogOpen() {
        setDialogOpen(true);
        viewer.documentPath = documentValue;
        if (mode === 'View' || isViewMode) {
            if (viewer.viewerBase && viewer.viewerBase.navigationPane) {
                viewer.viewerBase.navigationPane.adjustPane();
            }
        }
    }
    function documentLoaded() {
        if (mode == 'View' || isViewMode) {
            viewer.enablePageOrganizer = false;
        } else {
            viewer.enablePageOrganizer = true;
        }
    }
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "control-pane pdfviewer-document-list",
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                id: "targetElement",
                className: "control-section col-lg-12 defaultDialogComponent dialog-target",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                        id: "Grid",
                        children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("table", {
                            className: "table table-hover table-borderless align-middle",
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime.jsx)("thead", {
                                    children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("tr", {
                                        children: [
                                            /*#__PURE__*/ (0,jsx_runtime.jsx)("th", {
                                                scope: "col",
                                                children: "File Name"
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime.jsx)("th", {
                                                scope: "col",
                                                children: "Author"
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime.jsx)("th", {
                                                scope: "col",
                                                className: "e-pv-table-actions-header",
                                                children: "Actions"
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ (0,jsx_runtime.jsx)("tbody", {
                                    children: gridData.map((row, idx)=>/*#__PURE__*/ (0,jsx_runtime.jsxs)("tr", {
                                            children: [
                                                /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                                    className: "file-name-cell",
                                                    children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0,jsx_runtime.jsxs)("svg", {
                                                                width: "24",
                                                                height: "30",
                                                                viewBox: "0 0 24 30",
                                                                fill: "none",
                                                                xmlns: "http://www.w3.org/2000/svg",
                                                                children: [
                                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("path", {
                                                                        d: "M0 3C0 1.34315 1.34315 0 3 0H13.7574C14.553 0 15.3161 0.316071 15.8787 0.87868L23.1213 8.12132C23.6839 8.68393 24 9.44699 24 10.2426V27C24 28.6569 22.6569 30 21 30H3C1.34315 30 0 28.6569 0 27V3Z",
                                                                        fill: "#F54848"
                                                                    }),
                                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("path", {
                                                                        d: "M14.5 11H22V10.5042C22 9.76949 21.7304 9.0603 21.2422 8.51114L16.9463 3.67818C15.9974 2.61074 14.6374 2 13.2092 2H13V9.5C13 10.3284 13.6716 11 14.5 11Z",
                                                                        fill: "#FFB7B7"
                                                                    }),
                                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("path", {
                                                                        d: "M16.3787 22V14.7273H21.3432V16.1549H18.1365V17.6463H21.0271V19.0774H18.1365V22H16.3787Z",
                                                                        fill: "white"
                                                                    }),
                                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("path", {
                                                                        d: "M11.7622 22H9.07397V14.7273H11.7586C12.4996 14.7273 13.1377 14.8729 13.6727 15.1641C14.2101 15.4529 14.6244 15.8696 14.9156 16.4141C15.2068 16.9562 15.3524 17.6049 15.3524 18.3601C15.3524 19.1177 15.2068 19.7687 14.9156 20.3132C14.6268 20.8577 14.2137 21.2756 13.6762 21.5668C13.1388 21.8556 12.5008 22 11.7622 22ZM10.8318 20.5014H11.6947C12.1019 20.5014 12.4464 20.4328 12.7281 20.2955C13.0122 20.1558 13.2264 19.9297 13.3709 19.6172C13.5176 19.3023 13.591 18.8833 13.591 18.3601C13.591 17.8369 13.5176 17.4202 13.3709 17.1101C13.2241 16.7976 13.0074 16.5727 12.721 16.4354C12.4369 16.2957 12.0865 16.2259 11.6699 16.2259H10.8318V20.5014Z",
                                                                        fill: "white"
                                                                    }),
                                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("path", {
                                                                        d: "M2.55054 22V14.7273H5.5548C6.09931 14.7273 6.56924 14.8338 6.9646 15.0469C7.36233 15.2576 7.66891 15.5523 7.88434 15.9311C8.09978 16.3076 8.2075 16.7455 8.2075 17.2451C8.2075 17.7469 8.09741 18.1861 7.87724 18.5625C7.65944 18.9366 7.34812 19.2266 6.94329 19.4326C6.53846 19.6385 6.05788 19.7415 5.50153 19.7415H3.64784V18.3566H5.17483C5.43998 18.3566 5.66133 18.3104 5.83889 18.2181C6.01881 18.1257 6.15494 17.9967 6.24727 17.831C6.3396 17.6629 6.38576 17.4676 6.38576 17.2451C6.38576 17.0201 6.3396 16.826 6.24727 16.6627C6.15494 16.4969 6.01881 16.3691 5.83889 16.2791C5.65897 16.1892 5.43761 16.1442 5.17483 16.1442H4.30835V22H2.55054Z",
                                                                        fill: "white"
                                                                    })
                                                                ]
                                                            }),
                                                            /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                                                style: {
                                                                    verticalAlign: 'super',
                                                                    marginLeft: '5px'
                                                                },
                                                                title: row.FileName,
                                                                children: row.FileName
                                                            })
                                                        ]
                                                    })
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                                    className: "e-pv-table-author-cell",
                                                    children: row.Author
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime.jsxs)("td", {
                                                    className: "e-pv-table-actions-cell",
                                                    children: [
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("button", {
                                                            type: "button",
                                                            className: "btn btn-sm btn-link text-secondary p-2 e-pv-view-btn",
                                                            title: "View",
                                                            onClick: ()=>openViewer('View', row),
                                                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                                                className: "e-icons e-eye e-flat e-pv-view-icon",
                                                                "aria-hidden": "true"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("button", {
                                                            type: "button",
                                                            className: "btn btn-sm btn-link text-secondary p-2 e-pv-edit-btn",
                                                            title: "Edit",
                                                            onClick: ()=>openViewer('Edit', row),
                                                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                                                className: "e-icons e-edit e-flat e-pv-edit-icon",
                                                                "aria-hidden": "true"
                                                            })
                                                        })
                                                    ]
                                                })
                                            ]
                                        }, idx))
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ej2_react_popups/* DialogComponent */.mq, {
                        id: "defaultDialog",
                        showCloseIcon: true,
                        ref: dialogInstance,
                        visible: isDialogOpen,
                        minHeight: '90%',
                        width: '90%',
                        height: '90%',
                        isModal: true,
                        open: dialogOpen,
                        close: dialogClose,
                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "control-section",
                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ej2_react_pdfviewer/* PdfViewerComponent */.c6c, {
                                ref: (scope)=>{
                                    viewer = scope;
                                },
                                style: {
                                    'height': '735px'
                                },
                                id: "container",
                                documentLoad: documentLoaded,
                                resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib",
                                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ej2_react_pdfviewer/* Inject */.y_5, {
                                    services: [
                                        ej2_react_pdfviewer/* Toolbar */.M7E,
                                        ej2_react_pdfviewer/* Magnification */.uR_,
                                        ej2_react_pdfviewer/* Navigation */.Vxl,
                                        ej2_react_pdfviewer/* LinkAnnotation */.ULY,
                                        ej2_react_pdfviewer/* BookmarkView */.SiV,
                                        ej2_react_pdfviewer/* ThumbnailView */.y9l,
                                        ej2_react_pdfviewer/* Print */.aSL,
                                        ej2_react_pdfviewer/* TextSelection */.U3g,
                                        ej2_react_pdfviewer/* TextSearch */.iBf,
                                        ej2_react_pdfviewer/* Annotation */.YH7,
                                        ej2_react_pdfviewer/* FormFields */.CLM,
                                        ej2_react_pdfviewer/* FormDesigner */.g6x,
                                        ej2_react_pdfviewer/* PageOrganizer */.Zns
                                    ]
                                })
                            })
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                    children: "This demonstration showcases the process of presenting a list of PDF documents in a grid layout and accessing the document for viewing or editing through the PDF Viewer within a dialog box."
                })
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                id: "description",
                children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("p", {
                    children: [
                        "More information on adding annotation programmatically can be found in this",
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("a", {
                            target: "_blank",
                            href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started",
                            children: " documentation section"
                        }),
                        "."
                    ]
                })
            })
        ]
    });
}
/* harmony default export */ const page = (DocumentList);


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



/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,8441,1684,7358], () => (__webpack_exec__(4970)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);