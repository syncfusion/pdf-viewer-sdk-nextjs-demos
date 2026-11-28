(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[4345],{

/***/ 53680:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A7: () => (/* binding */ afterBase),
/* harmony export */   ip: () => (/* binding */ base_path),
/* harmony export */   rI: () => (/* binding */ base_drop_index)
/* harmony export */ });
/* unused harmony exports base_segment_count, themeFromPathname */
// The base path variable is used as a prefix for all relative path references in the application.
const base_path = "/demos/pdf-viewer/nextjs";
// Number of segments in base_path (e.g., '/nextjs/demos' => 2)
const base_segment_count = (base_path || '').split('/').filter(Boolean).length;
// Index offset to drop when splitting a pathname (accounts for leading empty string)
const base_drop_index = 1 + base_segment_count;
// Return pathname parts after base path, optionally skipping extra segments (e.g., theme)
function afterBase(pathname) {
    let extra = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
    // Slice after base path (+ optional extra like theme) and drop empty segments
    // to avoid trailing slash issues (e.g., '/nextjs/tailwind3/pdfviewer/default/')
    // which would otherwise produce ['pdfviewer','default','']
    return (pathname || '').split('/').slice(base_drop_index + extra).filter(Boolean);
}
// Extract theme segment from a full pathname
function themeFromPathname(pathname) {
    const parts = (pathname || '').split('/');
    return parts[base_drop_index] || '';
}


/***/ }),

/***/ 64050:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 99543));


/***/ }),

/***/ 99543:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ NotFound)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(53680);
/* __next_internal_client_entry_do_not_use__ default auto */ 


function NotFound() {
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        location.pathname = _common_utils__WEBPACK_IMPORTED_MODULE_2__/* .base_path */ .ip;
    }, []);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {});
}


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [8441,1684,7358], () => (__webpack_exec__(64050)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);