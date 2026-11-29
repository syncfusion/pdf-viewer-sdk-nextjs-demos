(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[7177],{

/***/ 30347:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 50736:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 76903));


/***/ }),

/***/ 76903:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RootLayout)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var _globals_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(30347);
/* harmony import */ var _globals_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_globals_css__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(30976);
/* harmony import */ var next_navigation__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(35695);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(53680);
/* __next_internal_client_entry_do_not_use__ default auto */ 




function RootLayout(param) {
    let { children } = param;
    let theme;
    const pathName = (0,next_navigation__WEBPACK_IMPORTED_MODULE_3__.usePathname)();
    const pathTheme = pathName.split('/')[1];
    theme = _page__WEBPACK_IMPORTED_MODULE_2__.themeCollection.includes(pathTheme.split('-')[0]) ? pathTheme : 'tailwind3';
    theme = theme.toLowerCase();
    theme = _page__WEBPACK_IMPORTED_MODULE_2__.themesToRedirect.indexOf(theme) !== -1 ? 'tailwind3' : theme;
    const linkProps = {
        rel: "stylesheet",
        href: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + '/styles/ej2/' + (theme.includes('bootstrap5') ? theme.replace('bootstrap5', 'bootstrap5.3') : theme) + '.css',
        precedence: "next"
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("html", {
        lang: "en",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("head", {
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("script", {
                        dangerouslySetInnerHTML: {
                            __html: "\n              (function(w,d,s,l,i){\n                w[l]=w[l]||[];\n                w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});\n                var f=d.getElementsByTagName(s)[0],\n                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';\n                j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;\n                f.parentNode.insertBefore(j,f);\n              })(window,document,'script','dataLayer','GTM-W8WD8WN');\n            "
                        }
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("link", {
                        ...linkProps
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("meta", {
                        name: "description",
                        content: "Explore and learn Syncfusion Next.js React UI components library using large collection of feature-wise examples for each components."
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("title", {
                        children: "Demos, Examples of Syncfusion Next.js React UI Components"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("link", {
                        rel: "shortcut icon",
                        href: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/favicon.ico"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("link", {
                        rel: "manifest",
                        href: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/manifest.webmanifest"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("link", {
                        href: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/common/lib/content/roboto.css",
                        rel: "stylesheet"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("link", {
                        href: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/common/lib/content/bootstrap.min.css",
                        rel: "stylesheet"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("link", {
                        href: "https://fonts.googleapis.com/css2?family=Open+Sans&display=swap",
                        rel: "stylesheet"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("link", {
                        rel: "stylesheet",
                        href: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/common/codemirror/lib/codemirror.css"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("link", {
                        rel: "stylesheet",
                        href: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/common/codemirror/theme/mbo.css"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("link", {
                        rel: "stylesheet",
                        href: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/styles/index.css"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("script", {
                        src: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/common/codemirror/lib/codemirror.js",
                        defer: true
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("script", {
                        src: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/common/codemirror/mode/javascript/javascript.js",
                        defer: true
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("script", {
                        src: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/common/codemirror/mode/jsx/jsx.js",
                        defer: true
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("script", {
                        src: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/common/codemirror/mode/xml/xml.js",
                        defer: true
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("script", {
                        src: _common_utils__WEBPACK_IMPORTED_MODULE_4__/* .base_path */ .ip + "/common/codemirror/mode/css/css.js",
                        defer: true
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("script", {
                        src: "https://cdn.syncfusion.com/scripts/common/pagevisit/subdomain-pagevisit-v1.min.js",
                        defer: true
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("script", {
                        dangerouslySetInnerHTML: {
                            __html: "\n            (function () {\n              var productionUrl = 'https://document.syncfusion.com/';\n              if (!window.location.href.startsWith(productionUrl)) {\n                var meta = document.createElement('meta');\n                meta.setAttribute('name', 'ROBOTS');\n                meta.setAttribute('content', 'nofollow, noindex');\n                document.head.appendChild(meta);\n              }\n            })();\n          "
                        }
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("body", {
                className: 'e-view ' + (theme.includes('bootstrap5') ? theme.replace('bootstrap5', 'bootstrap5_3') : theme),
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("noscript", {
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("iframe", {
                            src: "https://www.googletagmanager.com/ns.html?id=GTM-W8WD8WN",
                            height: "0",
                            width: "0",
                            style: {
                                display: 'none',
                                visibility: 'hidden'
                            }
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        hidden: true,
                        id: "sync-analytics",
                        "data-queue": "EJ2 - Next.js - React - Demos"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_page__WEBPACK_IMPORTED_MODULE_2__["default"], {
                        theme: theme,
                        children: children
                    })
                ]
            })
        ]
    });
}


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [7690,8120,6417,4650,6676,8763,8736,629,4176,3958,6752,7286,976,8441,1684,7358], () => (__webpack_exec__(50736)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);