(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[6324],{

/***/ 7822:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 84614));


/***/ }),

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 84614:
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

function FormDesignerComponent() {
    let viewer;
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                className: "control-section",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_1__/* .PdfViewerComponent */ .c6c, {
                    id: "container",
                    ref: (scope)=>{
                        viewer = scope;
                    },
                    documentPath: "https://cdn.syncfusion.com/content/pdf/form-designer.pdf",
                    resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib",
                    documentLoad: documentLoaded,
                    isFormDesignerToolbarVisible: true,
                    validateFormFields: validateFormFields,
                    enableFormFieldsValidation: true,
                    showNotificationDialog: false,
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
                    children: "This sample demonstrates the creation of the supported Form fields in the PDF Viewer such as Textbox, Password, Checkbox, Radio Button, Drop Down, List box, Signature, and Initial. We can also customize these fields and can include new fields through the user interaction by switching to the designer mode."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                    children: [
                        "More information on form designer support can be found in this ",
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
    function documentLoaded(args) {
        if (args.documentName === 'form-designer.pdf') {
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "First Name",
                bounds: {
                    X: 146,
                    Y: 229,
                    Width: 150,
                    Height: 24
                }
            });
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "Middle Name",
                bounds: {
                    X: 338,
                    Y: 229,
                    Width: 150,
                    Height: 24
                }
            });
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "Last Name",
                bounds: {
                    X: 530,
                    Y: 229,
                    Width: 150,
                    Height: 24
                }
            });
            viewer.formDesignerModule.addFormField("RadioButton", {
                bounds: {
                    X: 148,
                    Y: 289,
                    Width: 18,
                    Height: 18
                },
                name: "Gender",
                isSelected: false
            });
            viewer.formDesignerModule.addFormField("RadioButton", {
                bounds: {
                    X: 292,
                    Y: 289,
                    Width: 18,
                    Height: 18
                },
                name: "Gender",
                isSelected: false
            });
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "DOB Month",
                bounds: {
                    X: 146,
                    Y: 320,
                    Width: 35,
                    Height: 24
                }
            });
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "DOB Date",
                bounds: {
                    X: 193,
                    Y: 320,
                    Width: 35,
                    Height: 24
                }
            });
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "DOB Year",
                bounds: {
                    X: 242,
                    Y: 320,
                    Width: 35,
                    Height: 24
                }
            });
            viewer.formDesignerModule.addFormField("InitialField", {
                name: "Agree",
                bounds: {
                    X: 148,
                    Y: 408,
                    Width: 200,
                    Height: 43
                }
            });
            viewer.formDesignerModule.addFormField("InitialField", {
                name: "Do Not Agree",
                bounds: {
                    X: 148,
                    Y: 466,
                    Width: 200,
                    Height: 43
                }
            });
            viewer.formDesignerModule.addFormField("CheckBox", {
                name: "Text Message",
                bounds: {
                    X: 56,
                    Y: 664,
                    Width: 20,
                    Height: 20
                },
                isChecked: false
            });
            viewer.formDesignerModule.addFormField("CheckBox", {
                name: "Email",
                bounds: {
                    X: 242,
                    Y: 664,
                    Width: 20,
                    Height: 20
                },
                isChecked: false
            });
            viewer.formDesignerModule.addFormField("CheckBox", {
                name: "Appointment Reminder",
                bounds: {
                    X: 56,
                    Y: 740,
                    Width: 20,
                    Height: 20
                },
                isChecked: false
            });
            viewer.formDesignerModule.addFormField("CheckBox", {
                name: "Request for Customerservice",
                bounds: {
                    X: 56,
                    Y: 778,
                    Width: 20,
                    Height: 20
                },
                isChecked: false
            });
            viewer.formDesignerModule.addFormField("CheckBox", {
                name: "Information Billing",
                bounds: {
                    X: 290,
                    Y: 740,
                    Width: 20,
                    Height: 20
                },
                isChecked: false
            });
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "My Email",
                bounds: {
                    X: 146,
                    Y: 850,
                    Width: 200,
                    Height: 24
                }
            });
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "My Phone",
                bounds: {
                    X: 482,
                    Y: 850,
                    Width: 200,
                    Height: 24
                }
            });
            viewer.formDesignerModule.addFormField("SignatureField", {
                name: "Sign",
                bounds: {
                    X: 57,
                    Y: 923,
                    Width: 200,
                    Height: 43
                }
            });
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "DOS Month",
                bounds: {
                    X: 386,
                    Y: 923,
                    Width: 35,
                    Height: 24
                }
            });
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "DOS Date",
                bounds: {
                    X: 434,
                    Y: 923,
                    Width: 35,
                    Height: 24
                }
            });
            viewer.formDesignerModule.addFormField("Textbox", {
                name: "DOS Year",
                bounds: {
                    X: 482,
                    Y: 923,
                    Width: 35,
                    Height: 24
                }
            });
        }
    }
    function validateFormFields(args) {
        var errorMessage = "Required Field(s): ";
        var forms = viewer.formFieldCollections;
        var flag = false;
        var radioGroupName = "";
        for(var i = 0; i < forms.length; i++){
            var text = "";
            if (forms[i].isRequired == true) {
                if (forms[i].type.toString() == "Checkbox" && forms[i].isChecked == false) {
                    text = forms[i].name;
                } else if (forms[i].type == "RadioButton" && flag == false) {
                    radioGroupName = forms[i].name;
                    if (forms[i].isSelected == true) flag = true;
                } else if (forms[i].type.toString() != "Checkbox" && forms[i].type != "RadioButton" && forms[i].value == "") {
                    text = forms[i].name;
                }
                if (text != "") {
                    if (errorMessage == "Required Field(s): ") {
                        errorMessage += text;
                    } else {
                        errorMessage += ", " + text;
                    }
                }
            }
        }
        if (!flag && radioGroupName != "") {
            if (errorMessage == "Required Field(s): ") errorMessage += radioGroupName;
            else errorMessage += ", " + radioGroupName;
        }
        if (errorMessage != "Required Field(s): ") {
            viewer.showNotificationPopup(errorMessage);
        }
    }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FormDesignerComponent);


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,8441,1684,7358], () => (__webpack_exec__(7822)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);