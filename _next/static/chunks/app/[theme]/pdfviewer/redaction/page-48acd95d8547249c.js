(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[5997],{

/***/ 23811:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(31125);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(27853);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_pdf_component_css__WEBPACK_IMPORTED_MODULE_2__);
/* __next_internal_client_entry_do_not_use__ default auto */ 
/**
 * Default PDF Viewer sample
 */ 

function Redaction() {
    let viewer;
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                className: "control-section",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .PdfViewerComponent */ .c6c, {
                    ref: (scope)=>{
                        viewer = scope;
                    },
                    id: "container",
                    documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf",
                    resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib",
                    created: created,
                    documentLoad: documentLoad,
                    style: {
                        'height': '640px'
                    },
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Inject */ .y_5, {
                        services: [
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Toolbar */ .M7E,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Magnification */ .uR_,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Navigation */ .Vxl,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .LinkAnnotation */ .ULY,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .BookmarkView */ .SiV,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .ThumbnailView */ .y9l,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Print */ .aSL,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .TextSelection */ .U3g,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .TextSearch */ .iBf,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Annotation */ .YH7,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .FormFields */ .CLM,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .FormDesigner */ .g6x,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .PageOrganizer */ .Zns
                        ]
                    })
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "The `PDF Viewer` includes support for redaction annotations, enabling users to permanently remove sensitive or confidential information from PDF files. This feature offers a straightforward and effective redaction process, allowing secure content management directly within the viewer interface."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "This example illustrates how to `perform redaction` using the PDF Viewer. Users can select areas on one or `multiple pages` and customize redaction properties as needed. By clicking the 'Redact' button, the marked content is permanently removed, and the updated document is reloaded into the viewer. The redacted file can then be saved or reopened for further use."
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        children: [
                            "More information on the PDF Viewer instantiation can be found in this ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started",
                                children: "documentation section"
                            }),
                            "."
                        ]
                    })
                ]
            })
        ]
    });
    function documentLoad() {
        viewer.toolbar.showRedactionToolbar(true);
    }
    function created() {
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
                'RedactionEditTool',
                'FormDesignerEditTool',
                'SearchOption',
                'PrintOption',
                'DownloadOption'
            ]
        };
        viewer.dataBind();
    }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Redaction);


/***/ }),

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 80347:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 23811));


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,8441,1684,7358], () => (__webpack_exec__(80347)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);