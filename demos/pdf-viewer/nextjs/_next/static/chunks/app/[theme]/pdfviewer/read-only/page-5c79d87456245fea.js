(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[7561],{

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 29847:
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

function ReadOnly() {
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
                    documentPath: "https://cdn.syncfusion.com/content/pdf/restricted-formfield.pdf",
                    resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib",
                    created: created,
                    documentLoad: documentLoaded,
                    enableStickyNotesAnnotation: false,
                    enablePageOrganizer: false,
                    style: {
                        'height': '640px'
                    },
                    annotationSettings: {
                        isLock: true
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
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .FormDesigner */ .g6x
                        ]
                    })
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "The sample showcases the PDF viewer operating in a read-only mode, which restricts the ability to make changes to annotations and form fields."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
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
            })
        ]
    });
    function created() {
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
        viewer.dataBind();
    }
    function documentLoaded() {
        var viewer = document.getElementById('container').ej2_instances[0];
        var formField = viewer.retrieveFormFields();
        for(var x = 0; x < formField.length; x++){
            viewer.formDesignerModule.updateFormField(viewer.formFieldCollections[x], {
                isReadOnly: true
            });
        }
    }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ReadOnly);


/***/ }),

/***/ 66647:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 29847));


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,8441,1684,7358], () => (__webpack_exec__(66647)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);