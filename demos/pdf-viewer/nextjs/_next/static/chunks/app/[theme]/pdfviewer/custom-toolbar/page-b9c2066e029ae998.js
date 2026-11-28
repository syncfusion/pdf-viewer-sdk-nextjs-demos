(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[9345],{

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 36569:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 55279));


/***/ }),

/***/ 55279:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(31125);
/* harmony import */ var _syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(70609);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(27853);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_pdf_component_css__WEBPACK_IMPORTED_MODULE_3__);
/* __next_internal_client_entry_do_not_use__ default auto */ 



function CustomToolbar() {
    let viewer;
    let matchCase;
    let searchText = '';
    let prevMatchCase = false;
    let toolbar;
    let currentPageNumber = '1';
    let fileName = '';
    let isInkEnabled = false;
    let searchActive = false;
    const data = [
        {
            iconCss: 'e-icons e-stamp',
            items: [
                {
                    text: 'Dynamic',
                    items: [
                        {
                            text: 'Revised',
                            id: 'Dynamic'
                        },
                        {
                            text: 'Reviewed',
                            id: 'Dynamic'
                        },
                        {
                            text: 'Received',
                            id: 'Dynamic'
                        },
                        {
                            text: 'Confidential',
                            id: 'Dynamic'
                        },
                        {
                            text: 'Approved',
                            id: 'Dynamic'
                        },
                        {
                            text: 'Not Approved',
                            id: 'Dynamic'
                        }
                    ]
                },
                {
                    text: 'Sign Here',
                    items: [
                        {
                            text: 'Witness',
                            id: 'Sign Here'
                        },
                        {
                            text: 'Initial Here',
                            id: 'Sign Here'
                        },
                        {
                            text: 'Sign Here',
                            id: 'Sign Here'
                        },
                        {
                            text: 'Accepted',
                            id: 'Sign Here'
                        },
                        {
                            text: 'Rejected',
                            id: 'Sign Here'
                        }
                    ]
                },
                {
                    text: 'Standard Business',
                    items: [
                        {
                            text: 'Approved',
                            id: 'Standard Business'
                        },
                        {
                            text: 'Not Approved',
                            id: 'Standard Business'
                        },
                        {
                            text: 'Draft',
                            id: 'Standard Business'
                        },
                        {
                            text: 'Final',
                            id: 'Standard Business'
                        },
                        {
                            text: 'Completed',
                            id: 'Standard Business'
                        },
                        {
                            text: 'Confidential',
                            id: 'Standard Business'
                        },
                        {
                            text: 'For Public Release',
                            id: 'Standard Business'
                        },
                        {
                            text: 'Not For Public Release',
                            id: 'Standard Business'
                        },
                        {
                            text: 'For Comment',
                            id: 'Standard Business'
                        },
                        {
                            text: 'Void',
                            id: 'Standard Business'
                        },
                        {
                            text: 'Preliminary Results',
                            id: 'Standard Business'
                        },
                        {
                            text: 'Information Only',
                            id: 'Standard Business'
                        }
                    ]
                }
            ]
        }
    ];
    const signMenu = [
        {
            iconCss: "e-icons e-signature",
            items: [
                {
                    text: "Add Signature"
                },
                {
                    text: "Add Initial"
                }
            ]
        }
    ];
    function componentDidMount() {
        viewer = document.getElementById('container').ej2_instances[0];
    }
    function stampTemplate() {
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .MenuComponent */ .Zu, {
            items: data,
            showItemOnClick: true,
            select: onItemSelect
        });
    }
    function signTemplate() {
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .MenuComponent */ .Zu, {
            items: signMenu,
            showItemOnClick: true,
            select: onsignatureCilck
        });
    }
    function formFieldSignTemplate() {
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .MenuComponent */ .Zu, {
            items: signMenu,
            showItemOnClick: true,
            select: onsignatureCilck
        });
    }
    function onItemSelect(args) {
        let formFieldToolbarElement = document.getElementById('formFieldToolbar');
        if (formFieldToolbarElement.style.display === 'block') {
            formFieldToolbarElement.style.display = 'none';
            viewer.designerMode = false;
        }
        let textSearchToolbarElement = document.getElementById('textSearchToolbar');
        if (textSearchToolbarElement.style.display === 'block') textSearchToolbarElement.style.display = 'none';
        var stampId = args.element.id;
        var stampText = args.element.innerText;
        if (stampId === 'Dynamic' && stampText != null) {
            if (stampText === 'Revised') {
                viewer.annotation.setAnnotationMode('Stamp', _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .DynamicStampItem */ .iBt.Revised);
            } else if (stampText == 'Reviewed') {
                viewer.annotation.setAnnotationMode('Stamp', _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .DynamicStampItem */ .iBt.Reviewed);
            } else if (stampText == 'Received') {
                viewer.annotation.setAnnotationMode('Stamp', _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .DynamicStampItem */ .iBt.Received);
            } else if (stampText == 'Confidential') {
                viewer.annotation.setAnnotationMode('Stamp', _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .DynamicStampItem */ .iBt.Confidential);
            } else if (stampText == 'Approved') {
                viewer.annotation.setAnnotationMode('Stamp', _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .DynamicStampItem */ .iBt.Approved);
            } else if (stampText == 'NotApproved') {
                viewer.annotation.setAnnotationMode('Stamp', _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .DynamicStampItem */ .iBt.NotApproved);
            }
        }
        if (stampId === 'Sign Here' && stampText != null) {
            if (stampText === 'Witness') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .SignStampItem */ .Ixk.Witness);
            } else if (stampText == 'Initial Here') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .SignStampItem */ .Ixk.InitialHere);
            } else if (stampText == 'Sign Here') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .SignStampItem */ .Ixk.SignHere);
            } else if (stampText == 'Accepted') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .SignStampItem */ .Ixk.Accepted);
            } else if (stampText == 'Rejected') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .SignStampItem */ .Ixk.Rejected);
            }
        }
        if (stampId === 'Standard Business' && stampText != null) {
            if (stampText === 'Approved') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.Approved);
            } else if (stampText == 'Not Approved') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.NotApproved);
            } else if (stampText == 'Draft') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.Draft);
            } else if (stampText == 'Final') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.Final);
            } else if (stampText == 'Completed') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.Completed);
            } else if (stampText == 'Confidential') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.Confidential);
            } else if (stampText == 'For Public Release') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.ForPublicRelease);
            } else if (stampText == 'Not For Public Release') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.NotForPublicRelease);
            } else if (stampText == 'For Comment') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.ForComment);
            } else if (stampText == 'Void') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.Void);
            } else if (stampText == 'Preliminary Results') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.PreliminaryResults);
            } else if (stampText == 'Information Only') {
                viewer.annotation.setAnnotationMode('Stamp', undefined, undefined, _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .StandardBusinessStampItem */ .Q6T.InformationOnly);
            }
        }
    }
    function rendereComplete() {
        wireEvent();
    }
    function template() {
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
            style: {
                margin: '0px 6px'
            },
            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                className: "e-pv-total-page-number",
                id: "totalPage",
                children: "of 0"
            })
        });
    }
    function inputTemplate() {
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                type: "text",
                className: "e-input-group e-pv-current-page-number",
                id: "currentPage"
            })
        });
    }
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                className: "control-section",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            className: "e-pdf-toolbar",
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ToolbarComponent */ .H_, {
                                ref: (scope)=>{
                                    toolbar = scope;
                                },
                                clicked: clickHandler.bind(this),
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemsDirective */ .G2, {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-folder",
                                            id: "file_Open",
                                            tooltipText: "Open"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-save",
                                            tooltipText: "Save",
                                            id: "save"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-chevron-left",
                                            id: "previous_page",
                                            tooltipText: "Previous Page",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-chevron-right",
                                            id: "next_page",
                                            tooltipText: "Next Page",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            template: inputTemplate,
                                            tooltipText: "Page Number",
                                            type: "Input",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            template: template,
                                            align: "Center",
                                            tooltipText: "Page Number"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            type: "Separator",
                                            tooltipText: "separator",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-mouse-pointer",
                                            id: "text_selection_tool",
                                            align: "Center",
                                            tooltipText: "Text Selection tool"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-pan",
                                            id: "pan_tool",
                                            align: "Center",
                                            tooltipText: "Pan Mode"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            type: "Separator",
                                            tooltipText: "separator",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-annotation-edit",
                                            tooltipText: "Edit Annotation",
                                            id: "edit_annotation",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            type: "Separator",
                                            align: "Center",
                                            tooltipText: "separator"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-split-vertical",
                                            tooltipText: "Add and Edit Form Fields",
                                            id: "add_form_field",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-search",
                                            tooltipText: "Find Text",
                                            id: "find_text",
                                            align: "Right"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-print",
                                            tooltipText: "Print",
                                            id: "print",
                                            align: "Right"
                                        })
                                    ]
                                })
                            })
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            id: "editAnnotationToolbar",
                            style: {
                                display: 'none'
                            },
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ToolbarComponent */ .H_, {
                                clicked: clickHandler,
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemsDirective */ .G2, {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-highlight-color",
                                            tooltipText: "Highlight",
                                            id: "highlights",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-underline",
                                            tooltipText: "Underline",
                                            id: "underline",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-strikethrough",
                                            tooltipText: "Strikethrough",
                                            id: "strikethrough",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-squiggly",
                                            tooltipText: "Squiggly",
                                            id: "squiggly",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            type: "Separator",
                                            tooltipText: "separator",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-line",
                                            tooltipText: "Add Line",
                                            id: "line",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-arrow-right-up",
                                            tooltipText: "Add Arrow",
                                            id: "arrow",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-rectangle",
                                            tooltipText: "Add Reactangle",
                                            id: "rectangle",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-circle",
                                            tooltipText: "Add Circle",
                                            id: "circle",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-pentagon",
                                            tooltipText: "Add Polygon",
                                            id: "polygon",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            type: "Separator",
                                            tooltipText: "separator",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-length",
                                            tooltipText: "Calibrate Distance",
                                            id: "calibrate_distance",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-perimeter",
                                            tooltipText: "Calibrate Perimeter",
                                            id: "calibrate_perimeter",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-area",
                                            tooltipText: "Calibrate Area",
                                            id: "calibrate_area",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-radius",
                                            tooltipText: "Calibrate Radius",
                                            id: "calibrate_radius",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-volume",
                                            tooltipText: "Calibrate Volume",
                                            id: "calibrate_volume",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            type: "Separator",
                                            tooltipText: "separator",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-text-annotation",
                                            tooltipText: "Free Text",
                                            id: "freeText",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            type: "Separator",
                                            tooltipText: "separator",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            template: stampTemplate,
                                            tooltipText: "Add Stamp",
                                            id: "stamp",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            type: "Separator",
                                            tooltipText: "separator",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            template: signTemplate,
                                            tooltipText: "Add Signature",
                                            id: "signature",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            type: "Separator",
                                            tooltipText: "separator",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-style",
                                            id: "ink",
                                            align: "Center"
                                        })
                                    ]
                                })
                            })
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            id: "formFieldToolbar",
                            style: {
                                display: 'none'
                            },
                            className: "e-tbar-btn:hover e-tbar-btn:focus",
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ToolbarComponent */ .H_, {
                                clicked: clickHandler,
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemsDirective */ .G2, {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-text-form",
                                            tooltipText: "Textbox",
                                            id: "textbox",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-password",
                                            tooltipText: "Password",
                                            id: "password",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-check-box",
                                            tooltipText: "Checkbok",
                                            id: "checkbok",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-radio-button",
                                            tooltipText: "Radio Button",
                                            id: "radio_button",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-drop-down",
                                            tooltipText: "Drop Down",
                                            id: "drop_down",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-list-unordered",
                                            tooltipText: "List Box",
                                            id: "list_box",
                                            align: "Center"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            template: formFieldSignTemplate,
                                            tooltipText: "ADD SIGNATURE",
                                            id: "formField_signature",
                                            align: "Center"
                                        })
                                    ]
                                })
                            })
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            id: "textSearchToolbar",
                            style: {
                                display: 'none',
                                marginLeft: '840px'
                            },
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "e-pv-search-bar",
                                id: "container_search_box",
                                style: {
                                    top: '61px',
                                    right: '0px'
                                },
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        className: "e-pv-search-bar-elements",
                                        id: "container_search_box_elements",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "e-input-group e-pv-search-input",
                                                id: "container_search_input_container",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                                                        className: "e-input",
                                                        id: "container_search_input",
                                                        type: "text",
                                                        placeholder: "Find in document",
                                                        onKeyPress: searchInputKeypressed,
                                                        onChange: inputChange
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                        className: "e-input-group-icon e-input-search-group-icon e-icons e-search",
                                                        id: "container_search_box-icon",
                                                        onClick: searchClickHandler
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                                className: "e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-left",
                                                id: "container_prev_occurrence",
                                                type: "button",
                                                disabled: true,
                                                "aria-label": "Previous Search text",
                                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                    className: "e-pv-icon-search e-pv-prev-search-icon",
                                                    id: "container_prev_occurrenceIcon",
                                                    onClick: previousTextSearch
                                                })
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                                className: "e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-right",
                                                id: "container_next_occurrence",
                                                type: "button",
                                                disabled: true,
                                                "aria-label": "Next Search text",
                                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                    className: "e-pv-icon-search e-pv-next-search-icon",
                                                    id: "container_next_occurrenceIcon",
                                                    onClick: nextTextSearch
                                                })
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                        className: "e-pv-match-case-container",
                                        id: "container_match_case_container",
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                            className: "e-checkbox-wrapper e-wrapper e-pv-match-case",
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", {
                                                htmlFor: "container_match_case",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                                                        id: "container_match_case",
                                                        type: "checkbox",
                                                        className: "e-control e-checkbox e-lib",
                                                        onClick: checkBoxChanged
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                        className: "e-ripple-container",
                                                        "data-ripple": "true"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                        id: "checkboxSpan",
                                                        className: "e-icons e-frame"
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                        className: "e-label",
                                                        children: "Match case"
                                                    })
                                                ]
                                            })
                                        })
                                    })
                                ]
                            })
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .PdfViewerComponent */ .c6c, {
                            id: "container",
                            ref: (scope)=>{
                                viewer = scope;
                            },
                            enableToolbar: false,
                            enableNavigationToolbar: false,
                            enableAnnotationToolbar: false,
                            enableCommentPanel: false,
                            documentLoad: documentLoaded,
                            pageChange: onPageChange,
                            resourceUrl: "https://cdn.syncfusion.com/ej2/23.1.43/dist/ej2-pdfviewer-lib",
                            documentPath: "https://cdn.syncfusion.com/content/pdf/hive-succinctly.pdf",
                            style: {
                                'display': 'block',
                                'height': '640px'
                            },
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Inject */ .y_5, {
                                services: [
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Magnification */ .uR_,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Navigation */ .Vxl,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .LinkAnnotation */ .ULY,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .BookmarkView */ .SiV,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .FormFields */ .CLM,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .FormDesigner */ .g6x,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .PageOrganizer */ .Zns,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .ThumbnailView */ .y9l,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Print */ .aSL,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .TextSelection */ .U3g,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .TextSearch */ .iBf,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .Annotation */ .YH7
                                ]
                            })
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                            type: "file",
                            id: "fileUpload",
                            accept: ".pdf",
                            onChange: readFile.bind(this),
                            style: {
                                'display': 'block',
                                'visibility': 'hidden',
                                'width': '0',
                                'height': '0'
                            }
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            className: "e-pdf-toolbar",
                            id: "magnificationToolbarItems",
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ToolbarComponent */ .H_, {
                                id: "magnificationToolbar",
                                clicked: clickHandler.bind(this),
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemsDirective */ .G2, {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-pv-fit-page-icon",
                                            id: "fit_to_page",
                                            tooltipText: "Fit to page"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-circle-add",
                                            id: "zoom_in",
                                            tooltipText: "Zoom in"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_2__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-circle-remove",
                                            id: "zoom_out",
                                            tooltipText: "Zoom out"
                                        })
                                    ]
                                })
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "This example illustrates the process of crafting a customized toolbar within the PDF Viewer, allowing you to incorporate specific tools tailored to your needs."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "This sample demonstrate how to perform the PDF Viewer core functionalities using a custom toolbar.In this example, you can see PDF Viewer control API in action to perform the functionalities"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Load document - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.load(fileName, password)"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Save - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.download()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Go to Previous Page - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.navigation.goToPreviousPage()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Go to Next Page - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.navigation.goToNextPage()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Go to Page - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.navigation.goToPage(pageindex)"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "TextSelection  - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "textSelection()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Pan  - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "panMode()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Annotation Edit - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "openEditAnnotation()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "FormFields Edit - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "addEditFormFields()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Search Text - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.textSearch.searchText(searchText,isMatchCase)"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Search Next - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.textSearch.searchNext()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Search Previous - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.textSearch.searchPrevious()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Cancel Search Text - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.textSearch.cancelTextSearch()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Print - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.print.print()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Fit To Page - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.magnification.fitToPage()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Zoom In - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.magnification.zoomIn()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Zoom Out - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.magnification.zoomOut()"
                                    })
                                ]
                            })
                        ]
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
    function wireEvent() {
        let inputElement = document.getElementById('currentPage');
        inputElement.addEventListener('click', currentPageClicked.bind(this));
        inputElement.addEventListener('keypress', onCurrentPageBoxKeypress.bind(this));
        inputElement.value = currentPageNumber;
    }
    function onPageChange() {
        currentPageNumber = viewer.currentPageNumber.toString();
        let inputElement = document.getElementById('currentPage');
        inputElement.value = currentPageNumber;
        updatePageNavigation();
    }
    function documentLoaded() {
        document.addEventListener('click', checkSearchActive.bind(this));
        var pageCount = document.getElementById('totalPage');
        pageCount.textContent = 'of ' + viewer.pageCount;
        updatePageNavigation();
        let inputElement = document.getElementById('currentPage');
        inputElement.addEventListener('click', currentPageClicked.bind(this));
        inputElement.addEventListener('keypress', onCurrentPageBoxKeypress.bind(this));
        inputElement.value = "1";
    }
    function updatePageNavigation() {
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
    function onCurrentPageBoxKeypress(event) {
        let currentPageBox = document.getElementById('currentPage');
        if ((event.which < 48 || event.which > 57) && event.which !== 8 && event.which !== 13) {
            event.preventDefault();
            return false;
        } else {
            var currentPageNumber = parseInt(currentPageBox.value);
            if (event.which === 13) {
                if (currentPageNumber > 0 && currentPageNumber <= viewer.pageCount) {
                    viewer.navigation.goToPage(currentPageNumber);
                } else {
                    currentPageBox.value = viewer.currentPageNumber.toString();
                }
            }
            return true;
        }
    }
    function currentPageClicked() {
        let currentPage = document.getElementById('currentPage');
        currentPage.select();
    }
    function readFile(evt) {
        let uploadedFiles = evt.target.files;
        let uploadedFile = uploadedFiles[0];
        fileName = uploadedFile.name;
        let reader = new FileReader();
        reader.readAsDataURL(uploadedFile);
        let uploadedFileName = fileName;
        reader.onload = function(e) {
            let uploadedFileUrl = e.currentTarget.result;
            viewer.documentPath = uploadedFileUrl;
            viewer.downloadFileName = viewer.fileName = uploadedFileName;
            var pageCount = document.getElementById('totalPage');
            pageCount.textContent = 'of ' + viewer.pageCount;
        };
    }
    function onsignatureCilck(event) {
        let signatureText = event.element.innerText;
        let editAnnotationToolbar = document.getElementById('editAnnotationToolbar');
        if (editAnnotationToolbar.style.display === 'block') {
            if (signatureText === 'Add Signature') {
                viewer.annotation.setAnnotationMode('HandWrittenSignature');
            } else if (signatureText === 'Add Initial') {
                viewer.annotation.setAnnotationMode('Initial');
            }
        }
        let formFieldToolbar = document.getElementById('formFieldToolbar');
        if (formFieldToolbar.style.display === 'block') {
            if (signatureText === 'Add Signature') {
                viewer.formDesignerModule.setFormFieldMode('SignatureField');
            } else if (signatureText === 'Add Initial') {
                viewer.formDesignerModule.setFormFieldMode('InitialField');
            }
        }
    }
    function searchInputKeypressed(event) {
        if (event.key === 'Enter') {
            initiateTextSearch();
        }
    }
    function initiateTextSearch() {
        const textsearchPrevElement = document.getElementById('container_prev_occurrence');
        const textsearchNextElement = document.getElementById('container_next_occurrence');
        const textsearchElement = document.getElementById('container_search_box-icon');
        if (textsearchPrevElement && textsearchNextElement && textsearchElement) {
            textsearchPrevElement.disabled = false;
            textsearchNextElement.disabled = false;
            updateSearchInputIcon(false);
            textsearchPrevElement.addEventListener("click", previousTextSearch);
            textsearchNextElement.addEventListener("click", nextTextSearch);
            if (searchText !== document.getElementById('container_search_input').value || prevMatchCase !== matchCase) {
                viewer.textSearchModule.cancelTextSearch();
                searchText = document.getElementById('container_search_input').value;
                viewer.textSearchModule.searchText(searchText, matchCase);
                searchActive = true;
                prevMatchCase = matchCase;
            } else {
                nextTextSearch();
            }
        }
    }
    function clearTextSearch() {
        updateSearchInputIcon(true);
        viewer.textSearchModule.cancelTextSearch();
        const searchTextElement = document.getElementById('container_search_input');
        searchTextElement.value = '';
    }
    function checkSearchActive() {
        if (!searchActive) {
            var _viewer_viewerBase;
            viewer === null || viewer === void 0 ? void 0 : (_viewer_viewerBase = viewer.viewerBase) === null || _viewer_viewerBase === void 0 ? void 0 : _viewer_viewerBase.clearAllTextSearchOccurrences();
        }
    }
    function inputChange() {
        var _viewer_viewerBase;
        viewer === null || viewer === void 0 ? void 0 : (_viewer_viewerBase = viewer.viewerBase) === null || _viewer_viewerBase === void 0 ? void 0 : _viewer_viewerBase.clearAllTextSearchOccurrences();
        searchActive = false;
        if (document.getElementById('container_search_input').value == '') {
            updateSearchInputIcon(true);
        }
    }
    function searchClickHandler() {
        var searchBtn = document.getElementById('container_search_box-icon');
        if (!searchBtn) return;
        if (searchBtn.classList.contains('e-search')) {
            const input = document.getElementById('container_search_input');
            if (input && input.value.trim() !== '') {
                initiateTextSearch();
                updateSearchInputIcon(false);
                searchText = '';
            } else {
                initiateTextSearch();
            }
        } else if (searchBtn.classList.contains('e-close')) {
            const searchInput = document.getElementById('container_search_input');
            updateSearchInputIcon(true);
            if (searchInput) {
                searchInput.value = '';
                searchInput.focus();
            }
            viewer.textSearchModule.cancelTextSearch();
            try {
                viewer.textSearch.resetVariablesTextSearch();
            } catch (e) {}
            searchText = '';
        }
    }
    function updateSearchInputIcon(isEnable) {
        var searchBtn = document.getElementById('container_search_box-icon');
        if (!searchBtn) return;
        if (isEnable) {
            searchBtn.classList.remove('e-close');
            searchBtn.classList.add('e-search');
        } else {
            searchBtn.classList.remove('e-search');
            searchBtn.classList.add('e-close');
        }
    }
    function nextTextSearch() {
        disableInkAnnotation();
        viewer.textSearchModule.searchNext();
        this.searchActive = true;
    }
    function previousTextSearch() {
        disableInkAnnotation();
        viewer.textSearchModule.searchPrevious();
        this.searchActive = true;
    }
    function disableInkAnnotation() {
        if (isInkEnabled) {
            viewer.annotation.setAnnotationMode('None');
            isInkEnabled = false;
        }
    }
    function checkBoxChanged(event) {
        const target = event.target;
        if (target.checked) {
            const matchcaseElement = document.getElementById('container_match_case');
            if (matchcaseElement) {
                matchcaseElement.checked = true;
            }
            matchCase = true;
            const checkboxSpanElement = document.getElementById('checkboxSpan');
            if (checkboxSpanElement) {
                checkboxSpanElement.classList.add('e-check');
            }
        } else {
            matchCase = false;
            const checkboxSpanElement = document.getElementById('checkboxSpan');
            if (checkboxSpanElement) {
                checkboxSpanElement.classList.remove('e-check');
            }
        }
    }
    function onPageChanged() {
        disableInkAnnotation();
        let currentPageNumber = viewer.currentPageNumber;
        let inputElement = document.getElementById('currentPage');
        inputElement.value = currentPageNumber.toString();
    }
    function onDocumentLoaded() {
        let pageCount = viewer.pageCount;
        let totalPageElement = document.getElementById('totalPage');
        totalPageElement.textContent = 'of ' + pageCount;
        let inputElement = document.getElementById('currentPage');
        inputElement.value = '1';
        let fileName = viewer.fileName;
        let fileNameElement = document.getElementById('documentFileName');
        fileNameElement.textContent = fileName;
    }
    function clickHandler(args) {
        switch(args.item.id){
            case 'file_Open':
                {
                    disableInkAnnotation();
                    let fileUpload = document.getElementById('fileUpload');
                    fileUpload.click();
                    let editAnnotationToolbarElement = document.getElementById('editAnnotationToolbar');
                    if (editAnnotationToolbarElement.style.display === 'block') editAnnotationToolbarElement.style.display = 'none';
                    let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                    if (textSearchToolbarElement.style.display === 'block') textSearchToolbarElement.style.display = 'none';
                    let formFieldToolbarElement = document.getElementById('formFieldToolbar');
                    if (formFieldToolbarElement.style.display === 'block') {
                        formFieldToolbarElement.style.display = 'none';
                        viewer.designerMode = false;
                    }
                }
                break;
            case 'save':
                {
                    disableInkAnnotation();
                    let editAnnotationToolbarElement = document.getElementById('editAnnotationToolbar');
                    if (editAnnotationToolbarElement.style.display == 'block') editAnnotationToolbarElement.style.display = 'none';
                    let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                    if (textSearchToolbarElement.style.display == 'block') textSearchToolbarElement.style.display = 'none';
                    let formFieldToolbarElement = document.getElementById('formFieldToolbar');
                    if (formFieldToolbarElement.style.display == 'block') {
                        formFieldToolbarElement.style.display = 'none';
                        viewer.designerMode = false;
                    }
                    viewer.download();
                }
                break;
            case 'previous_page':
                disableInkAnnotation();
                viewer.navigation.goToPreviousPage();
                break;
            case 'next_page':
                disableInkAnnotation();
                viewer.navigation.goToNextPage();
                break;
            case 'fit_to_page':
                disableInkAnnotation();
                viewer.magnification.fitToPage();
                break;
            case 'zoom_in':
                {
                    disableInkAnnotation();
                    viewer.magnification.zoomIn();
                    let editAnnotationToolbarElement = document.getElementById('editAnnotationToolbar');
                    if (editAnnotationToolbarElement.style.display === 'block') editAnnotationToolbarElement.style.display = 'none';
                    let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                    if (textSearchToolbarElement.style.display === 'block') textSearchToolbarElement.style.display = 'none';
                    let formFieldToolbarElement = document.getElementById('formFieldToolbar');
                    if (formFieldToolbarElement.style.display === 'block') {
                        formFieldToolbarElement.style.display = 'none';
                        viewer.designerMode = false;
                    }
                }
                break;
            case 'zoom_out':
                {
                    disableInkAnnotation();
                    viewer.magnification.zoomOut();
                    let editAnnotationToolbarElement = document.getElementById('editAnnotationToolbar');
                    if (editAnnotationToolbarElement.style.display === 'block') editAnnotationToolbarElement.style.display = 'none';
                    let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                    if (textSearchToolbarElement.style.display === 'block') textSearchToolbarElement.style.display = 'none';
                    let formFieldToolbarElement = document.getElementById('formFieldToolbar');
                    if (formFieldToolbarElement.style.display === 'block') {
                        formFieldToolbarElement.style.display = 'none';
                        viewer.designerMode = false;
                    }
                }
                break;
            case 'text_selection_tool':
                {
                    disableInkAnnotation();
                    viewer.interactionMode = 'TextSelection';
                    let editAnnotationToolbarElement = document.getElementById('editAnnotationToolbar');
                    if (editAnnotationToolbarElement.style.display === 'block') editAnnotationToolbarElement.style.display = 'none';
                    let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                    if (textSearchToolbarElement.style.display === 'block') textSearchToolbarElement.style.display = 'none';
                    let formFieldToolbarElement = document.getElementById('formFieldToolbar');
                    if (formFieldToolbarElement.style.display === 'block') {
                        formFieldToolbarElement.style.display = 'none';
                        viewer.designerMode = false;
                    }
                }
                break;
            case 'pan_tool':
                {
                    disableInkAnnotation();
                    viewer.interactionMode = 'Pan';
                    let editAnnotationToolbarElement = document.getElementById('editAnnotationToolbar');
                    if (editAnnotationToolbarElement.style.display === 'block') editAnnotationToolbarElement.style.display = 'none';
                    let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                    if (textSearchToolbarElement.style.display === 'block') textSearchToolbarElement.style.display = 'none';
                    let formFieldToolbarElement = document.getElementById('formFieldToolbar');
                    if (formFieldToolbarElement.style.display === 'block') {
                        formFieldToolbarElement.style.display = 'none';
                        viewer.designerMode = false;
                    }
                }
                break;
            case 'find_text':
                {
                    disableInkAnnotation();
                    let editAnnotationToolbarElement = document.getElementById('editAnnotationToolbar');
                    if (editAnnotationToolbarElement.style.display === 'block') editAnnotationToolbarElement.style.display = 'none';
                    let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                    if (textSearchToolbarElement.style.display === 'block') textSearchToolbarElement.style.display = 'none';
                    else textSearchToolbarElement.style.display = 'block';
                    let formFieldToolbarElement = document.getElementById('formFieldToolbar');
                    if (formFieldToolbarElement.style.display === 'block') {
                        formFieldToolbarElement.style.display = 'none';
                        viewer.designerMode = false;
                    }
                    break;
                }
            case 'print':
                {
                    disableInkAnnotation();
                    viewer.print.print();
                    let editAnnotationToolbarElement = document.getElementById('editAnnotationToolbar');
                    if (editAnnotationToolbarElement.style.display == 'block') editAnnotationToolbarElement.style.display = 'none';
                    let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                    if (textSearchToolbarElement.style.display == 'block') textSearchToolbarElement.style.display = 'none';
                    let formFieldToolbarElement = document.getElementById('formFieldToolbar');
                    if (formFieldToolbarElement.style.display == 'block') {
                        formFieldToolbarElement.style.display = 'none';
                        viewer.designerMode = false;
                    }
                }
                break;
            case 'highlights':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('Highlight');
                break;
            case 'underline':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('Underline');
                break;
            case 'strikethrough':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('Strikethrough');
                break;
            case 'squiggly':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('Squiggly');
                break;
            case 'edit_annotation':
                disableInkAnnotation();
                let formFieldToolbarElement = document.getElementById('formFieldToolbar');
                if (formFieldToolbarElement.style.display === 'block') {
                    formFieldToolbarElement.style.display = 'none';
                    viewer.designerMode = false;
                }
                let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                if (textSearchToolbarElement.style.display === 'block') textSearchToolbarElement.style.display = 'none';
                let editAnnotationToolbar = document.getElementById('editAnnotationToolbar');
                if (editAnnotationToolbar !== null) {
                    if (editAnnotationToolbar.style.display === 'block') {
                        editAnnotationToolbar.style.display = 'none';
                    } else {
                        editAnnotationToolbar.style.display = 'block';
                    }
                }
                break;
            case 'line':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('Line');
                break;
            case 'arrow':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('Arrow');
                break;
            case 'rectangle':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('Rectangle');
                break;
            case 'circle':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('Circle');
                break;
            case 'polygon':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('Polygon');
                break;
            case 'calibrate_distance':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('Distance');
                break;
            case 'calibrate_perimeter':
                disableInkAnnotation();
                viewer.annotation.setAnnotationMode('Perimeter');
                break;
            case 'calibrate_area':
                disableInkAnnotation();
                viewer.annotation.setAnnotationMode('Area');
                break;
            case 'calibrate_radius':
                disableInkAnnotation();
                viewer.annotation.setAnnotationMode('Radius');
                break;
            case 'calibrate_volume':
                disableInkAnnotation();
                viewer.annotation.setAnnotationMode('Volume');
                break;
            case 'freeText':
                disableInkAnnotation();
                viewer.annotationModule.setAnnotationMode('FreeText');
                break;
            case 'signature':
            case 'formField_signature':
                {
                    let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                    if (textSearchToolbarElement.style.display === 'block') {
                        textSearchToolbarElement.style.display = 'none';
                    }
                }
                break;
            case 'ink':
                if (!isInkEnabled) {
                    viewer.annotationModule.setAnnotationMode("Ink");
                    isInkEnabled = true;
                } else {
                    viewer.annotationModule.setAnnotationMode('None');
                    isInkEnabled = false;
                }
                break;
            case 'textbox':
                viewer.formDesignerModule.setFormFieldMode('Textbox');
                break;
            case 'password':
                viewer.formDesignerModule.setFormFieldMode('Password');
                break;
            case 'checkbok':
                viewer.formDesignerModule.setFormFieldMode('CheckBox');
                break;
            case 'radio_button':
                viewer.formDesignerModule.setFormFieldMode('RadioButton');
                break;
            case 'drop_down':
                viewer.formDesignerModule.setFormFieldMode('DropDown');
                break;
            case 'list_box':
                viewer.formDesignerModule.setFormFieldMode('ListBox');
                break;
            case 'add_form_field':
                {
                    disableInkAnnotation();
                    let editAnnotationToolbar = document.getElementById('editAnnotationToolbar');
                    if (editAnnotationToolbar.style.display === 'block') {
                        editAnnotationToolbar.style.display = 'none';
                    }
                    let textSearchToolbarElement = document.getElementById('textSearchToolbar');
                    if (textSearchToolbarElement.style.display === 'block') {
                        textSearchToolbarElement.style.display = 'none';
                    }
                    let formFieldToolbarElement = document.getElementById('formFieldToolbar');
                    if (formFieldToolbarElement.style.display === 'block') {
                        formFieldToolbarElement.style.display = 'none';
                        viewer.designerMode = false;
                    } else {
                        formFieldToolbarElement.style.display = 'block';
                        viewer.designerMode = true;
                    }
                }
                break;
        }
    }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (CustomToolbar);


/***/ }),

/***/ 70609:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  Ek: () => (/* reexport */ ContextMenuComponent),
  T2: () => (/* reexport */ ItemDirective),
  G2: () => (/* reexport */ ItemsDirective),
  Zu: () => (/* reexport */ MenuComponent),
  kc: () => (/* reexport */ SidebarComponent),
  je: () => (/* reexport */ TabComponent),
  H_: () => (/* reexport */ ToolbarComponent),
  xf: () => (/* reexport */ TreeViewComponent)
});

// UNUSED EXPORTS: Accordion, AccordionActionSettings, AccordionAnimationSettings, AccordionComponent, AccordionItem, AccordionItemDirective, AccordionItemsDirective, ActionSettings, AppBar, AppBarComponent, Breadcrumb, BreadcrumbComponent, BreadcrumbItem, BreadcrumbItemDirective, BreadcrumbItemsDirective, BreadcrumbOverflowMode, Carousel, CarouselComponent, CarouselItem, CarouselItemDirective, CarouselItemsDirective, CarouselSwipeMode, ContextMenu, FieldSettings, FieldsSettings, HScroll, Header, Inject, Item, Menu, MenuAnimationSettings, MenuItem, MenuItemDirective, MenuItemsDirective, NodeAnimationSettings, Sidebar, Step, StepDirective, StepLabelPosition, StepStatus, StepType, Stepper, StepperAnimationSettings, StepperBase, StepperComponent, StepperOrientation, StepsDirective, Tab, TabActionSettings, TabAnimationSettings, TabItem, TabItemDirective, TabItemsDirective, Toolbar, TreeView, VScroll, addScrolling, destroyScroll

// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-base/index.js + 6 modules
var ej2_react_base = __webpack_require__(44011);
;// ./node_modules/@syncfusion/ej2-react-navigations/src/accordion/items-directive.js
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
 * `AccordionItemDirective` represent a item of the React Accordion.
 * It must be contained in a Accordion component(`AccordionComponent`).
 * ```tsx
 * <AccordionComponent>
 *   <AccordionItemsDirective>
 *    <AccordionItemDirective  header='Header1'></AccordionItemDirective>
 *    <AccordionItemDirective  header='Header2' content='Content2'></AccordionItemDirective>
 *   <AccordionItemsDirective>
 * </AccordionComponent>
 * ```
 */
var AccordionItemDirective = /** @class */ (function (_super) {
    __extends(AccordionItemDirective, _super);
    function AccordionItemDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    AccordionItemDirective.moduleName = 'accordionItem';
    return AccordionItemDirective;
}(ej2_react_base/* ComplexBase */.qL));

var AccordionItemsDirective = /** @class */ (function (_super) {
    __extends(AccordionItemsDirective, _super);
    function AccordionItemsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    AccordionItemsDirective.propertyName = 'items';
    AccordionItemsDirective.moduleName = 'accordionItems';
    return AccordionItemsDirective;
}(ej2_react_base/* ComplexBase */.qL));


// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-navigations/index.js + 29 modules
var ej2_navigations = __webpack_require__(46066);
;// ./node_modules/@syncfusion/ej2-react-navigations/src/accordion/accordion.component.js
var accordion_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Accordion Component.
 * ```html
 * <AccordionComponent></AccordionComponent
 * ```
 */
var AccordionComponent = /** @class */ (function (_super) {
    accordion_component_extends(AccordionComponent, _super);
    function AccordionComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'accordionItems': 'accordionItem' };
        _this.statelessTemplateProps = ["itemTemplate", "headerTemplate"];
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    AccordionComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return AccordionComponent;
}(ej2_navigations/* Accordion */.nD));

(0,ej2_react_base/* applyMixins */.XJ)(AccordionComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/accordion/index.js



;// ./node_modules/@syncfusion/ej2-react-navigations/src/toolbar/items-directive.js
var items_directive_extends = (undefined && undefined.__extends) || (function () {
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
 * `ItemDirective` directive represent a item of the React Toolbar.
 * It must be contained in a Toolbar component(`ToolbarComponent`).
 * ```tsx
 * <ToolbarComponent>
 *   <ItemsDirective>
 *    <ItemDirective text='Cut'></ItemDirective>
 *    <ItemDirective text='Copy'></ItemDirective>
 *   <ItemsDirective>
 * </ToolbarComponent>
 * ```
 */
var ItemDirective = /** @class */ (function (_super) {
    items_directive_extends(ItemDirective, _super);
    function ItemDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ItemDirective.moduleName = 'item';
    return ItemDirective;
}(ej2_react_base/* ComplexBase */.qL));

var ItemsDirective = /** @class */ (function (_super) {
    items_directive_extends(ItemsDirective, _super);
    function ItemsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ItemsDirective.propertyName = 'items';
    ItemsDirective.moduleName = 'items';
    return ItemsDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-navigations/src/toolbar/toolbar.component.js
var toolbar_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Toolbar Component.
 * ```html
 * <ToolbarComponent></ToolbarComponent
 * ```
 */
var ToolbarComponent = /** @class */ (function (_super) {
    toolbar_component_extends(ToolbarComponent, _super);
    function ToolbarComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'items': 'item' };
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    ToolbarComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return ToolbarComponent;
}(ej2_navigations/* Toolbar */.M7));

(0,ej2_react_base/* applyMixins */.XJ)(ToolbarComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/toolbar/index.js



;// ./node_modules/@syncfusion/ej2-react-navigations/src/context-menu/contextmenu.component.js
var contextmenu_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `ContextMenuComponent` represents the react ContextMenu Component.
 * ```ts
 * <div id='target'>Right click / Touch hold to open the ContextMenu</div>
 * <ContextMenuComponent target='#target' items={menuItems} />
 * ```
 */
var ContextMenuComponent = /** @class */ (function (_super) {
    contextmenu_component_extends(ContextMenuComponent, _super);
    function ContextMenuComponent(props) {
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
    ContextMenuComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('ul', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return ContextMenuComponent;
}(ej2_navigations/* ContextMenu */.tz));

(0,ej2_react_base/* applyMixins */.XJ)(ContextMenuComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/context-menu/index.js


;// ./node_modules/@syncfusion/ej2-react-navigations/src/breadcrumb/items-directive.js
var breadcrumb_items_directive_extends = (undefined && undefined.__extends) || (function () {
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
 * `BreadcrumbItemDirective` represent a item of the React Breadcrumb.
 * It must be contained in a Breadcrumb component(`BreadcrumbComponent`).
 * ```tsx
 * <BreadcrumbComponent>
 *   <BreadcrumbItemsDirective>
 *    <BreadcrumbItemDirective text='Home' url='/'></BreadcrumbItemDirective>
 *    <BreadcrumbItemDirective text='Index' url='./index'></BreadcrumbItemDirective>
 *   </BreadcrumbItemsDirective>
 * </BreadcrumbComponent>
 * ```
 */
var BreadcrumbItemDirective = /** @class */ (function (_super) {
    breadcrumb_items_directive_extends(BreadcrumbItemDirective, _super);
    function BreadcrumbItemDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    BreadcrumbItemDirective.moduleName = 'breadcrumbItem';
    return BreadcrumbItemDirective;
}(ej2_react_base/* ComplexBase */.qL));

var BreadcrumbItemsDirective = /** @class */ (function (_super) {
    breadcrumb_items_directive_extends(BreadcrumbItemsDirective, _super);
    function BreadcrumbItemsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    BreadcrumbItemsDirective.propertyName = 'items';
    BreadcrumbItemsDirective.moduleName = 'breadcrumbItems';
    return BreadcrumbItemsDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-navigations/src/breadcrumb/breadcrumb.component.js
var breadcrumb_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `BreadcrumbComponent` represents the react Breadcrumb Component.
 * ```ts
 * <BreadcrumbComponent items={breadcrumbItems} />
 * ```
 */
var BreadcrumbComponent = /** @class */ (function (_super) {
    breadcrumb_component_extends(BreadcrumbComponent, _super);
    function BreadcrumbComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'breadcrumbItems': 'breadcrumbItem' };
        _this.statelessTemplateProps = ["itemTemplate"];
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    BreadcrumbComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('nav', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return BreadcrumbComponent;
}(ej2_navigations/* Breadcrumb */.Qp));

(0,ej2_react_base/* applyMixins */.XJ)(BreadcrumbComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/breadcrumb/index.js



;// ./node_modules/@syncfusion/ej2-react-navigations/src/carousel/items-directive.js
var carousel_items_directive_extends = (undefined && undefined.__extends) || (function () {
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
 * `CarouselItemDirective` represent a item of the React Carousel.
 * It must be contained in a Carousel component(`CarouselComponent`).
 * ```tsx
 * <CarouselComponent>
 *   <CarouselItemsDirective>
 *    <CarouselItemDirective template='#item1'></CarouselItemDirective>
 *    <CarouselItemDirective template='#item2'></CarouselItemDirective>
 *   </CarouselItemsDirective>
 * </CarouselComponent>
 * ```
 */
var CarouselItemDirective = /** @class */ (function (_super) {
    carousel_items_directive_extends(CarouselItemDirective, _super);
    function CarouselItemDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    CarouselItemDirective.moduleName = 'carouselItem';
    return CarouselItemDirective;
}(ej2_react_base/* ComplexBase */.qL));

var CarouselItemsDirective = /** @class */ (function (_super) {
    carousel_items_directive_extends(CarouselItemsDirective, _super);
    function CarouselItemsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    CarouselItemsDirective.propertyName = 'items';
    CarouselItemsDirective.moduleName = 'carouselItems';
    return CarouselItemsDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-navigations/src/carousel/carousel.component.js
var carousel_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `CarouselComponent` represents the react Carousel Component.
 * ```ts
 * <CarouselComponent items={carouselItems} />
 * ```
 */
var CarouselComponent = /** @class */ (function (_super) {
    carousel_component_extends(CarouselComponent, _super);
    function CarouselComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'carouselItems': 'carouselItem' };
        _this.statelessTemplateProps = ["itemTemplate"];
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    CarouselComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return CarouselComponent;
}(ej2_navigations/* Carousel */.FN));

(0,ej2_react_base/* applyMixins */.XJ)(CarouselComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/carousel/index.js



;// ./node_modules/@syncfusion/ej2-react-navigations/src/tab/items-directive.js
var tab_items_directive_extends = (undefined && undefined.__extends) || (function () {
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
 * `TabItemDirective` represent a item of the React Tab.
 * It must be contained in a Tab component(`Tab`).
 * ```tsx
 * <TabComponent>
 *  <TabItemsDirective>
 *   <TabItemDirective header= { 'Header 1' } content= { 'Content 1' } />
 *   <TabItemDirective header= { 'Header 2' } content= { 'Content 2' } />
 *  <TabItemsDirective>
 * </TabComponent>
 * ```
 */
var TabItemDirective = /** @class */ (function (_super) {
    tab_items_directive_extends(TabItemDirective, _super);
    function TabItemDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    TabItemDirective.moduleName = 'tabItem';
    TabItemDirective.complexTemplate = { 'header.text': 'header.text' };
    return TabItemDirective;
}(ej2_react_base/* ComplexBase */.qL));

var TabItemsDirective = /** @class */ (function (_super) {
    tab_items_directive_extends(TabItemsDirective, _super);
    function TabItemsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    TabItemsDirective.propertyName = 'items';
    TabItemsDirective.moduleName = 'tabItems';
    return TabItemsDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-navigations/src/tab/tab.component.js
var tab_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Tab Component.
 * ```html
 * <TabComponent></TabComponent>
 * ```
 */
var TabComponent = /** @class */ (function (_super) {
    tab_component_extends(TabComponent, _super);
    function TabComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'tabItems': 'tabItem' };
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    TabComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return TabComponent;
}(ej2_navigations/* Tab */.oz));

(0,ej2_react_base/* applyMixins */.XJ)(TabComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/tab/index.js



;// ./node_modules/@syncfusion/ej2-react-navigations/src/treeview/treeview.component.js
var treeview_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `TreeViewComponent` represents the react TreeView Component.
 * ```ts
 * <TreeViewComponent allowDragAndDrop={true}></TreeViewComponent>
 * ```
 */
var TreeViewComponent = /** @class */ (function (_super) {
    treeview_component_extends(TreeViewComponent, _super);
    function TreeViewComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = true;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    TreeViewComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return TreeViewComponent;
}(ej2_navigations/* TreeView */.GS));

(0,ej2_react_base/* applyMixins */.XJ)(TreeViewComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/treeview/index.js


;// ./node_modules/@syncfusion/ej2-react-navigations/src/sidebar/sidebar.component.js
var sidebar_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `SidebarComponent` represents the Essential JS 2 React Sidebar Component.
 * ```ts
 * <SidebarComponent></SidebarComponent>
 * ```
 */
var SidebarComponent = /** @class */ (function (_super) {
    sidebar_component_extends(SidebarComponent, _super);
    function SidebarComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = true;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    SidebarComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SidebarComponent;
}(ej2_navigations/* Sidebar */.Bx));

(0,ej2_react_base/* applyMixins */.XJ)(SidebarComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/sidebar/index.js


;// ./node_modules/@syncfusion/ej2-react-navigations/src/menu/items-directive.js
var menu_items_directive_extends = (undefined && undefined.__extends) || (function () {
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

var MenuItemDirective = /** @class */ (function (_super) {
    menu_items_directive_extends(MenuItemDirective, _super);
    function MenuItemDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    MenuItemDirective.moduleName = 'menuItem';
    return MenuItemDirective;
}(ej2_react_base/* ComplexBase */.qL));

var MenuItemsDirective = /** @class */ (function (_super) {
    menu_items_directive_extends(MenuItemsDirective, _super);
    function MenuItemsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    MenuItemsDirective.propertyName = 'items';
    MenuItemsDirective.moduleName = 'menuItems';
    return MenuItemsDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-navigations/src/menu/menu.component.js
var menu_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `MenuComponent` represents the react Menu Component.
 * ```ts
 * <MenuComponent items={menuItems} />
 * ```
 */
var MenuComponent = /** @class */ (function (_super) {
    menu_component_extends(MenuComponent, _super);
    function MenuComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'menuItems': 'menuItem' };
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    MenuComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('ul', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return MenuComponent;
}(ej2_navigations/* Menu */.W1));

(0,ej2_react_base/* applyMixins */.XJ)(MenuComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/menu/index.js



;// ./node_modules/@syncfusion/ej2-react-navigations/src/appbar/appbar.component.js
var appbar_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `AppBarComponent` represents the Essential JS 2 React AppBar Component.
 * ```ts
 * <AppBarComponent></AppBarComponent>
 * ```
 */
var AppBarComponent = /** @class */ (function (_super) {
    appbar_component_extends(AppBarComponent, _super);
    function AppBarComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = true;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    AppBarComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('header', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return AppBarComponent;
}(ej2_navigations/* AppBar */.hw));

(0,ej2_react_base/* applyMixins */.XJ)(AppBarComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/appbar/index.js


;// ./node_modules/@syncfusion/ej2-react-navigations/src/stepper/steps-directive.js
var steps_directive_extends = (undefined && undefined.__extends) || (function () {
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
 * `StepDirective` represents a step of the React Stepper.
 * It must be contained in a Stepper component(`StepperComponent`).
 * ```tsx
 * <StepperComponent>
 *  <StepsDirective>
 *   <StepDirective iconCss= { 'e-icons e-folder' } text= { 'Step 1' } />
 *   <StepDirective iconCss= { 'e-icons e-folder' } text= { 'Step 2' } />
 *  </StepsDirective>
 * </StepperComponent>
 * ```
 */
var StepDirective = /** @class */ (function (_super) {
    steps_directive_extends(StepDirective, _super);
    function StepDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    StepDirective.moduleName = 'step';
    return StepDirective;
}(ej2_react_base/* ComplexBase */.qL));

var StepsDirective = /** @class */ (function (_super) {
    steps_directive_extends(StepsDirective, _super);
    function StepsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    StepsDirective.propertyName = 'steps';
    StepsDirective.moduleName = 'steps';
    return StepsDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-navigations/src/stepper/stepper.component.js
var stepper_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `StepperComponent` represents the react Stepper Component.
 * ```ts
 * <StepperComponent steps={stepItems} />
 * ```
 */
var StepperComponent = /** @class */ (function (_super) {
    stepper_component_extends(StepperComponent, _super);
    function StepperComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'steps': 'step' };
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    StepperComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('nav', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return StepperComponent;
}(ej2_navigations/* Stepper */.C1));

(0,ej2_react_base/* applyMixins */.XJ)(StepperComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-navigations/src/stepper/index.js



;// ./node_modules/@syncfusion/ej2-react-navigations/src/index.js














;// ./node_modules/@syncfusion/ej2-react-navigations/index.js
/**
 * index
 */



/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,8441,1684,7358], () => (__webpack_exec__(36569)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);