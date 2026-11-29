(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[6591],{

/***/ 5477:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(53680);
/* harmony import */ var _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(31125);
/* harmony import */ var _syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(18667);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(27853);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_pdf_component_css__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(28811);
/* harmony import */ var _syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(70609);
/* harmony import */ var _syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(88888);
/* __next_internal_client_entry_do_not_use__ default auto */ 








function ESigningPdfForms() {
    let viewer = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let userMenu = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let dialogInstance = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let btnElement = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let currentUser = react__WEBPACK_IMPORTED_MODULE_1__.useRef('andrew@mycompany.com');
    let status = react__WEBPACK_IMPORTED_MODULE_1__.useRef(false);
    let preventChange = react__WEBPACK_IMPORTED_MODULE_1__.useRef(false);
    let borderColor = react__WEBPACK_IMPORTED_MODULE_1__.useRef('1px solid red');
    let finishedBackground = react__WEBPACK_IMPORTED_MODULE_1__.useRef('#daeaf7ff');
    let opacityValue = react__WEBPACK_IMPORTED_MODULE_1__.useRef('0.5');
    let anneBackground = react__WEBPACK_IMPORTED_MODULE_1__.useRef('#eff7ef');
    let andrewBackground = react__WEBPACK_IMPORTED_MODULE_1__.useRef('#ffefef');
    let buttons = [
        {
            click: dlgButtonClick,
            buttonModel: {
                content: 'OK',
                isPrimary: true
            }
        }
    ];
    let userDetails = [
        {
            Name: 'Andrew Fuller',
            Eimg: 'profile1',
            Mail: 'andrew@mycompany.com',
            fieldIds: []
        },
        {
            Name: 'Anne Dodsworth',
            Eimg: 'profile2',
            Mail: 'anne@mycompany.com',
            fieldIds: []
        }
    ];
    const fields = {
        text: 'Mail',
        value: 'Eimg',
        fieldIds: 'fieldIds'
    };
    const dropdownComponent = ()=>{
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
            id: "e-pv-e-sign-user-field",
            style: {
                width: '245px',
                height: '37px',
                left: '0px'
            },
            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                className: "e-pv-e-sign-user-dropdown",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownListComponent */ .V9, {
                    ref: userMenu,
                    id: "userMenu",
                    select: userChange,
                    index: 0,
                    popupWidth: '215px',
                    dataSource: userDetails,
                    width: '200px',
                    fields: fields,
                    itemTemplate: itemTemplate,
                    valueTemplate: valueTemplate
                })
            })
        });
    };
    const itemTemplate = (data)=>{
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
            style: {
                display: 'flex'
            },
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("img", {
                    className: "e-pv-e-sign-empImage",
                    style: {
                        maxHeight: '35px',
                        marginTop: '7px',
                        marginLeft: '4px',
                        borderRadius: '50%',
                        border: "1px solid ".concat(data.Mail === 'andrew@mycompany.com' ? 'red' : 'green')
                    },
                    src: _common_utils__WEBPACK_IMPORTED_MODULE_2__/* .base_path */ .ip + '/images/pdfviewer/employees/' + data['Eimg'] + '.png'
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "e-pv-e-sign-ename",
                            style: {
                                height: '18px',
                                fontSize: '14px'
                            },
                            children: [
                                " ",
                                data.Name,
                                " "
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "e-pv-e-sign-job",
                            style: {
                                fontSize: '12px'
                            },
                            children: [
                                " ",
                                data.Mail,
                                " "
                            ]
                        })
                    ]
                })
            ]
        });
    };
    const valueTemplate = (data)=>{
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
            className: "e-pv-e-sign-valueTemplate",
            style: {
                display: 'flex'
            },
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("img", {
                    className: "e-pv-e-sign-value",
                    style: {
                        borderRadius: '20px',
                        border: borderColor.current,
                        marginLeft: '3px'
                    },
                    src: _common_utils__WEBPACK_IMPORTED_MODULE_2__/* .base_path */ .ip + '/images/pdfviewer/employees/' + data['Eimg'] + '.png',
                    height: "30px",
                    width: "30px",
                    alt: "employee"
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "e-pv-e-sign-name",
                            style: {
                                fontSize: '12px',
                                marginLeft: '12px',
                                alignContent: 'center'
                            },
                            children: [
                                " ",
                                data.Name,
                                " "
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "e-pv-e-sign-job",
                            style: {
                                fontSize: '10px',
                                marginLeft: '11px',
                                alignContent: 'center'
                            },
                            children: [
                                " ",
                                data.Mail,
                                " "
                            ]
                        })
                    ]
                })
            ]
        });
    };
    const buttonComponent = ()=>{
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
            ref: btnElement,
            id: "e-pv-e-sign-finishbtn",
            cssClass: "e-outline",
            onClick: finishSigning,
            created: btnCreated,
            children: "Finish Signing"
        });
    };
    const btnCreated = ()=>{
        btnElement.current.disabled = true;
    };
    const finishSigning = ()=>{
        for (const formField of viewer.current.formFieldCollections){
            var _viewer_current;
            (_viewer_current = viewer.current) === null || _viewer_current === void 0 ? void 0 : _viewer_current.formDesignerModule.updateFormField(formField, {
                backgroundColor: finishedBackground.current
            });
        }
        const url = "https://document.syncfusion.com/web-services/pdf-viewer/api/pdfviewer/FlattenDownload";
        viewer.current.saveAsBlob().then((blob)=>{
            return convertBlobToBase64(blob);
        }).then((base64String)=>{
            const xhr = new XMLHttpRequest();
            xhr.open('POST', url, true);
            xhr.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');
            const requestData = JSON.stringify({
                base64String
            });
            xhr.onload = ()=>{
                if (xhr.status === 200) {
                    const responseBase64 = xhr.responseText.split('base64,')[1];
                    if (responseBase64) {
                        const blob = createBlobFromBase64(responseBase64, 'application/pdf');
                        const blobUrl = URL.createObjectURL(blob);
                        downloadDocument(blobUrl);
                        viewer.current.load(xhr.responseText, null);
                        btnElement.current.disabled = true;
                        userMenu.current.enabled = false;
                    } else {
                        console.error('Invalid base64 response.');
                    }
                } else {
                    console.error('Download failed:', xhr.statusText);
                }
            };
            xhr.onerror = ()=>{
                console.error('An error occurred during the download:', xhr.statusText);
            };
            xhr.send(requestData);
        }).catch((error)=>{
            console.error('Error saving Blob:', error);
        });
    };
    const convertBlobToBase64 = (blob)=>{
        return new Promise((resolve, reject)=>{
            const reader = new FileReader();
            reader.readAsDataURL(blob);
            reader.onloadend = ()=>{
                if (typeof reader.result === 'string') {
                    resolve(reader.result);
                } else {
                    reject(new Error('Failed to convert Blob to Base64'));
                }
            };
            reader.onerror = (error)=>reject(error);
        });
    };
    const createBlobFromBase64 = (base64String, contentType)=>{
        const sliceSize = 512;
        const byteCharacters = atob(base64String);
        const byteArrays = [];
        for(let offset = 0; offset < byteCharacters.length; offset += sliceSize){
            const slice = byteCharacters.slice(offset, offset + sliceSize);
            const byteNumbers = new Array(slice.length);
            for(let i = 0; i < slice.length; i++){
                byteNumbers[i] = slice.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);
            byteArrays.push(byteArray);
        }
        return new Blob(byteArrays, {
            type: contentType
        });
    };
    const downloadDocument = (blobUrl)=>{
        const anchorElement = document.createElement('a');
        anchorElement.href = blobUrl;
        anchorElement.target = '_parent';
        const downloadFileName = viewer.current.fileName || 'default.pdf';
        anchorElement.download = downloadFileName.endsWith('.pdf') ? downloadFileName : "".concat(downloadFileName.split('.pdf')[0], ".pdf");
        document.body.appendChild(anchorElement);
        anchorElement.click();
        document.body.removeChild(anchorElement);
        URL.revokeObjectURL(blobUrl);
    };
    const updateUserFormField = ()=>{
        var otherFormFieldDetails = viewer.current.formFieldCollections.filter((formField)=>formField.customData.author === "anne");
        var currentFormFieldDetails = viewer.current.formFieldCollections.filter((formField)=>formField.customData.author === "andrew");
        if (currentUser.current === 'andrew@mycompany.com') {
            otherFormFieldDetails.forEach((field)=>{
                if (field.value !== '') {
                    const mainFieldUpdateData = {
                        backgroundColor: finishedBackground.current,
                        isReadOnly: true
                    };
                    viewer.current.formDesigner.updateFormField(field, mainFieldUpdateData);
                    currentFormFieldDetails.forEach((currentField)=>{
                        const currentFieldUpdateData = {
                            backgroundColor: andrewBackground.current,
                            isReadOnly: true
                        };
                        viewer.current.formDesigner.updateFormField(currentField, currentFieldUpdateData);
                    });
                } else {
                    currentFormFieldDetails.forEach((currentField)=>{
                        const currentFieldUpdateData = {
                            backgroundColor: andrewBackground.current
                        };
                        viewer.current.formDesigner.updateFormField(currentField, currentFieldUpdateData);
                    });
                }
                const otherUserField = document.getElementById(field.id + '_content_html_element');
                if (otherUserField) {
                    const currentFormField = viewer.current.formFieldCollections.find((formField)=>formField.id === field.id);
                    if (currentFormField.type !== 'DropDown' && otherUserField) {
                        if (!currentFormField.value) {
                            viewer.current.formDesignerModule.updateFormField(currentFormField, {
                                visibility: 'hidden'
                            });
                        }
                    } else {
                        if (currentFormField.value.length !== 0 && otherUserField) {
                            viewer.current.formDesignerModule.updateFormField(currentFormField, {
                                visibility: 'hidden'
                            });
                        }
                    }
                }
            });
        } else {
            validation(currentFormFieldDetails);
            if (!status.current) {
                currentFormFieldDetails.forEach((field)=>{
                    const currentFieldUpdateData = {
                        backgroundColor: finishedBackground.current,
                        isReadOnly: true
                    };
                    viewer.current.formDesigner.updateFormField(field, currentFieldUpdateData);
                    otherFormFieldDetails.forEach((otherField)=>{
                        const otherFieldUpdateData = {
                            backgroundColor: anneBackground.current,
                            isReadOnly: false
                        };
                        viewer.current.formDesigner.updateFormField(otherField, otherFieldUpdateData);
                    });
                });
                otherFormFieldDetails.forEach((field)=>{
                    viewer.current.formDesignerModule.updateFormField(field, {
                        visibility: 'visible'
                    });
                });
            }
        }
    };
    function dlgButtonClick() {
        status.current = false;
        dialogInstance.current.hide();
    }
    const validation = (args)=>{
        var forms = args;
        var isAllFieldFilled = true;
        let errorMessage = "Required Field(s): ";
        let flag = false;
        let radioGroupName = "";
        for(let i = 0; i < forms.length; i++){
            let text = "";
            if (forms[i].isRequired) {
                switch(forms[i].type.toString()){
                    case "Checkbox":
                        if (!forms[i].isChecked) {
                            text = forms[i].name;
                        }
                        break;
                    case "RadioButton":
                        if (!flag) {
                            radioGroupName = forms[i].name;
                            if (forms[i].isSelected) {
                                flag = true;
                            }
                        }
                        break;
                    case "DropdownList":
                        if (forms[i].value.length === 0) {
                            text = forms[i].name;
                        }
                        break;
                    default:
                        if (!forms[i].value || typeof forms[i].newValue === 'string' && forms[i].newValue === "") {
                            text = forms[i].name;
                        }
                        break;
                }
                if (text) {
                    errorMessage = errorMessage === "Required Field(s): " ? errorMessage + text : errorMessage + ", " + text;
                }
            }
        }
        if (!flag && radioGroupName != "") {
            if (errorMessage == "Required Field(s): ") errorMessage += radioGroupName;
        }
        if (errorMessage != "Required Field(s): ") {
            status.current = true;
            dialogInstance.current.content = errorMessage;
            dialogInstance.current.show();
            preventChange.current = true;
        } else {
            status.current = false;
            preventChange.current = false;
        }
    };
    const fieldChange = (args)=>{
        var errorMessage = "Required Field(s): ";
        var forms = viewer.current.formFieldCollections;
        var flag = false;
        var isAllFieldFilled = true;
        var radioGroupName = "";
        forms.forEach((form)=>{
            let text = "";
            if (form.isRequired) {
                if (form.type.toString() === "Checkbox" && !form.isChecked) {
                    text = form.name;
                    isAllFieldFilled = false;
                } else if (form.type === "RadioButton" && !flag) {
                    radioGroupName = form.name;
                    if (form.isSelected) {
                        flag = true;
                    }
                } else if (form.type.toString() !== "Checkbox" && form.type !== "RadioButton" && (!form.value || typeof args.newValue === 'string' && args.newValue === "")) {
                    text = form.name;
                    isAllFieldFilled = false;
                } else if (form.type.toString() === "DropdownList" && form.value.length === 0) {
                    text = form.name;
                    isAllFieldFilled = false;
                }
                if (text) {
                    errorMessage = errorMessage === "Required Field(s): " ? errorMessage + text : errorMessage + ", " + text;
                }
            }
        });
        if (!flag && radioGroupName != "") {
            if (errorMessage == "Required Field(s): ") errorMessage += radioGroupName;
            else errorMessage += ", " + radioGroupName;
            isAllFieldFilled = false;
        }
        if (isAllFieldFilled) {
            btnElement.current.disabled = false;
        } else {
            btnElement.current.disabled = true;
        }
    };
    const userChange = (args)=>{
        currentUser.current = args.itemData.Mail;
        if (args.itemData.Mail == "andrew@mycompany.com") {
            borderColor.current = '1px solid red';
        } else {
            borderColor.current = '1px solid green';
        }
        updateUserFormField();
        if (preventChange.current) {
            args.cancel = true;
        }
    };
    const documentLoad = ()=>{
        viewer.current.designerMode = false;
        viewer.current.magnification.fitToPage();
        updateUserFormField();
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    className: "e-pv-e-sign control-section",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ToolbarComponent */ .H_, {
                            id: "e-pv-e-sign-toolbar-user-viewer",
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ItemsDirective */ .G2, {
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ItemDirective */ .T2, {
                                        template: dropdownComponent
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ItemDirective */ .T2, {
                                        align: "Right",
                                        template: buttonComponent
                                    })
                                ]
                            })
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .PdfViewerComponent */ .c6c, {
                            ref: viewer,
                            id: "container",
                            enableNavigationToolbar: false,
                            enableAnnotationToolbar: false,
                            enableToolbar: false,
                            enableFormDesignerToolbar: false,
                            documentPath: "https://cdn.syncfusion.com/content/pdf/eSign_filling.pdf",
                            resourceUrl: "https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib",
                            downloadFileName: "eSign_filling.pdf",
                            documentLoad: documentLoad,
                            formFieldPropertiesChange: fieldChange,
                            style: {
                                'height': '640px'
                            },
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .Inject */ .y_5, {
                                services: [
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .Toolbar */ .M7E,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .Magnification */ .uR_,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .Navigation */ .Vxl,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .LinkAnnotation */ .ULY,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .BookmarkView */ .SiV,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .ThumbnailView */ .y9l,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .Print */ .aSL,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .TextSelection */ .U3g,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .TextSearch */ .iBf,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .Annotation */ .YH7,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .FormFields */ .CLM,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .FormDesigner */ .g6x,
                                    _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .PageOrganizer */ .Zns
                                ]
                            })
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            id: "e-pv-e-sign-dialog-target",
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_8__/* .DialogComponent */ .mq, {
                                ref: dialogInstance,
                                minHeight: "50px",
                                isModal: true,
                                width: "350px",
                                buttons: buttons,
                                visible: status.current,
                                target: "#e-pv-e-sign-dialog-target"
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "This sample enables two different users to sign the document. The first user must fill out and sign their designated fields, which are visible only to them. Once the first user has completed their section, the second user can be selected to fill out and sign their own fields. After both users have signed, the document can be finalized."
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
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ESigningPdfForms);


/***/ }),

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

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

/***/ 63395:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 5477));


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,2776,8441,1684,7358], () => (__webpack_exec__(63395)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);