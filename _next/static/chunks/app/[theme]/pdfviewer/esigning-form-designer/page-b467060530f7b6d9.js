(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[8495],{

/***/ 27053:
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
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(13040);
/* __next_internal_client_entry_do_not_use__ default auto */ 








function ESignFormDesigner() {
    react__WEBPACK_IMPORTED_MODULE_1__.useEffect(()=>{
        defaultZoomFactor = true;
        initializeDraggable(textBtn.current.element, 'Textbox');
        initializeDraggable(signatureBtn.current.element, 'SignatureField');
        initializeDraggable(passwordBtn.current.element, 'Password');
        initializeDraggable(checkBoxBtn.current.element, 'CheckBox');
        initializeDraggable(radioBtn.current.element, 'RadioButton');
        initializeDraggable(dropdownBtn.current.element, 'DropDown');
        initializeDraggable(listBoxBtn.current.element, 'ListBox');
        initializeDraggable(initialBtn.current.element, 'InitialField');
        defaultZoomFactor = false;
    }, []);
    let viewer = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    var userMenu = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let sidebarobj = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let textBtn = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let signatureBtn = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let passwordBtn = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let checkBoxBtn = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let radioBtn = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let dropdownBtn = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let listBoxBtn = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let initialBtn = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let currentUserColorId = 'ff0000';
    let currentUser = react__WEBPACK_IMPORTED_MODULE_1__.useRef('andrew@mycompany.com');
    let borderColor = react__WEBPACK_IMPORTED_MODULE_1__.useRef('1px solid red');
    let isDropped = false;
    let currentFieldType = "";
    let fieldType = "";
    let userColor = 'rgba(255, 0, 0, 0.06)';
    let defaultFieldWidth = 200;
    let defaultFieldHeight = 24;
    let checkBoxFieldSize = 20;
    let radioFieldSize = 20;
    let SignatureFieldSize = 66;
    let ListFieldSize = 66;
    let zoomFactor;
    let isMobile = _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_8__.Browser.isDevice;
    let defaultZoomFactor;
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
    const ToolbarComponentMob = ()=>{
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                    ref: signatureBtn,
                    className: "e-pv-e-sign-form-field-property-mob e-outline",
                    title: "Signature",
                    onClick: signatureClickMob,
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                        className: "e-pv-handwritten-icon e-pv-icon"
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                    ref: initialBtn,
                    className: "e-pv-e-sign-form-field-property-mob e-outline",
                    title: "Initial",
                    onClick: initialClickMob,
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                        className: "e-icons e-font-name"
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                    ref: textBtn,
                    className: "e-pv-e-sign-form-field-property-mob e-outline",
                    title: "TextBox",
                    onClick: textClickMob,
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                        className: "e-icons e-text-form"
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                    ref: passwordBtn,
                    className: "e-pv-e-sign-form-field-property-mob e-outline",
                    title: "Password",
                    onClick: passwordClickMob,
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                        className: "e-icons e-password"
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                    ref: checkBoxBtn,
                    className: "e-pv-e-sign-form-field-property-mob e-outline",
                    title: "CheckBox",
                    onClick: checkboxClickMob,
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                        className: "e-icons e-check-box"
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                    ref: radioBtn,
                    className: "e-pv-e-sign-form-field-property-mob e-outline",
                    title: "RadioButton",
                    onClick: radioClickMob,
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                        className: "e-icons e-radio-button"
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                    ref: dropdownBtn,
                    className: "e-pv-e-sign-form-field-property-mob e-outline",
                    title: "DropDown",
                    onClick: dropdownClickMob,
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                        className: "e-icons e-drop-down"
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                    ref: listBoxBtn,
                    className: "e-pv-e-sign-form-field-property-mob e-outline",
                    title: "ListBox",
                    onClick: listboxClickMob,
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                        className: "e-icons e-list-unordered"
                    })
                })
            ]
        });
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
                                fontSize: '13px'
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
                                fontSize: '11px'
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
            className: "e-pv-e-sign valueTemplate",
            style: {
                display: 'flex',
                marginLeft: '2px'
            },
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("img", {
                    className: "e-pv-e-sign-value",
                    style: {
                        borderRadius: '20px',
                        marginTop: '1px',
                        border: borderColor.current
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
    const signatureClickMob = ()=>{
        viewer.current.formDesignerModule.setFormFieldMode('SignatureField');
    };
    const initialClickMob = ()=>{
        viewer.current.formDesignerModule.setFormFieldMode('InitialField');
    };
    const textClickMob = ()=>{
        viewer.current.formDesignerModule.setFormFieldMode('Textbox');
    };
    const passwordClickMob = ()=>{
        viewer.current.formDesignerModule.setFormFieldMode('Password');
    };
    const checkboxClickMob = ()=>{
        viewer.current.formDesignerModule.setFormFieldMode('CheckBox');
    };
    const radioClickMob = ()=>{
        viewer.current.formDesignerModule.setFormFieldMode('RadioButton');
    };
    const dropdownClickMob = ()=>{
        viewer.current.formDesignerModule.setFormFieldMode('DropDown');
    };
    const listboxClickMob = ()=>{
        viewer.current.formDesignerModule.setFormFieldMode('ListBox');
    };
    const signatureClick = (e)=>{
        if (e === null || e === void 0 ? void 0 : e.nativeEvent.sourceCapabilities.firesTouchEvents) viewer.current.formDesignerModule.setFormFieldMode('SignatureField');
    };
    const initialClick = (e)=>{
        if (e === null || e === void 0 ? void 0 : e.nativeEvent.sourceCapabilities.firesTouchEvents) viewer.current.formDesignerModule.setFormFieldMode('InitialField');
    };
    const textboxClick = (e)=>{
        if (e === null || e === void 0 ? void 0 : e.nativeEvent.sourceCapabilities.firesTouchEvents) viewer.current.formDesignerModule.setFormFieldMode('Textbox');
    };
    const passwordClick = (e)=>{
        if (e === null || e === void 0 ? void 0 : e.nativeEvent.sourceCapabilities.firesTouchEvents) viewer.current.formDesignerModule.setFormFieldMode('Password');
    };
    const checkboxClick = (e)=>{
        if (e === null || e === void 0 ? void 0 : e.nativeEvent.sourceCapabilities.firesTouchEvents) viewer.current.formDesignerModule.setFormFieldMode('CheckBox');
    };
    const radioClick = (e)=>{
        if (e === null || e === void 0 ? void 0 : e.nativeEvent.sourceCapabilities.firesTouchEvents) viewer.current.formDesignerModule.setFormFieldMode('RadioButton');
    };
    const dropdownClick = (e)=>{
        if (e === null || e === void 0 ? void 0 : e.nativeEvent.sourceCapabilities.firesTouchEvents) viewer.current.formDesignerModule.setFormFieldMode('DropDown');
    };
    const listboxClick = (e)=>{
        if (e === null || e === void 0 ? void 0 : e.nativeEvent.sourceCapabilities.firesTouchEvents) viewer.current.formDesignerModule.setFormFieldMode('ListBox');
    };
    const initializeDraggable = (element, field)=>{
        if (defaultZoomFactor) {
            zoomFactor = 1;
        } else {
            zoomFactor = viewer.current.viewerBase.getZoomFactor();
        }
        var left, top;
        let scaledWidth = defaultFieldWidth * zoomFactor;
        let scaledHeight = defaultFieldHeight * zoomFactor;
        switch(field){
            case 'CheckBox':
            case 'RadioButton':
                scaledWidth = checkBoxFieldSize * zoomFactor;
                scaledHeight = checkBoxFieldSize * zoomFactor;
                left = 0;
                top = checkBoxFieldSize / 2 * zoomFactor - scaledHeight / 2;
                break;
            case 'ListBox':
                scaledHeight = ListFieldSize * zoomFactor;
                left = 90;
                top = ListFieldSize / 2 * zoomFactor - scaledHeight / 2;
                break;
            case 'SignatureField':
            case 'InitialField':
                scaledHeight = SignatureFieldSize * zoomFactor;
                left = 90;
                top = SignatureFieldSize / 2 * zoomFactor - scaledHeight / 2;
                break;
            default:
                scaledHeight = defaultFieldHeight * zoomFactor;
                left = 90;
                top = defaultFieldHeight / 2 * zoomFactor - scaledHeight / 2;
                break;
        }
        left = left / zoomFactor - scaledWidth / 2;
        const draggable = new _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_8__.Draggable(element, {
            dragArea: '#container_pageViewContainer',
            drag: (e)=>drag(e),
            helper: (e)=>helperClone(e, field),
            dragStart: ()=>dragStart(field),
            dragStop: dragStop,
            clone: true,
            cursorAt: {
                left: left,
                top: top
            },
            enableTailMode: true
        });
    };
    const drag = (e)=>{
        e.event.preventDefault();
    };
    const dragStart = (fieldType)=>{
        isDropped = true;
        currentFieldType = fieldType;
    };
    const dragStop = (e)=>{
        if (e.helper && e.helper.parentNode) {
            e.helper.parentNode.removeChild(e.helper);
        }
        isDropped = false;
    };
    const helperClone = (e, fieldType)=>{
        if (e.sender.type == "mousemove") {
            zoomFactor = viewer.current.viewerBase.getZoomFactor();
            const cloneElement = document.createElement('div');
            cloneElement.style.width = defaultFieldWidth * zoomFactor + 'px';
            cloneElement.style.height = defaultFieldHeight * zoomFactor + 'px';
            cloneElement.style.borderRadius = '0';
            switch(fieldType){
                case 'SignatureField':
                case 'InitialField':
                    cloneElement.style.height = SignatureFieldSize * zoomFactor + 'px';
                    break;
                case 'CheckBox':
                    cloneElement.style.height = checkBoxFieldSize * zoomFactor + 'px';
                    cloneElement.style.width = checkBoxFieldSize * zoomFactor + 'px';
                    break;
                case 'RadioButton':
                    cloneElement.style.height = radioFieldSize * zoomFactor + 'px';
                    cloneElement.style.width = radioFieldSize * zoomFactor + 'px';
                    cloneElement.style.borderRadius = '50%';
                    break;
                case 'ListBox':
                    cloneElement.style.height = ListFieldSize * zoomFactor + 'px';
                    break;
            }
            cloneElement.style.backgroundColor = currentUser.current === 'andrew@mycompany.com' ? 'rgba(255, 0, 0, 0.06)' : 'rgba(0, 128, 0, 0.06';
            cloneElement.style.zIndex = '10001';
            cloneElement.style.position = 'absolute';
            cloneElement.style.pointerEvents = 'none';
            cloneElement.style.opacity = '0.5';
            document.body.appendChild(cloneElement);
            return cloneElement;
        } else {
            return null;
        }
    };
    const pageClick = (args)=>{
        if (isDropped) {
            isDropped = false;
            let width = defaultFieldWidth;
            let height = defaultFieldHeight;
            switch(currentFieldType){
                case 'SignatureField':
                case 'InitialField':
                    height = SignatureFieldSize;
                    break;
                case 'CheckBox':
                case 'RadioButton':
                    width = checkBoxFieldSize;
                    height = checkBoxFieldSize;
                    break;
                case 'ListBox':
                    height = ListFieldSize;
                    break;
            }
            // Validate and adjust bounds: ensure field stays within page dimensions
            let pageIndex = viewer.current.currentPageNumber - 1;
            let pageWidth = viewer.current.viewerBase.pageSize[pageIndex].width;
            let pageHeight = viewer.current.viewerBase.pageSize[pageIndex].height;
            let x = args.x;
            let y = args.y;
            // Adjust X if field exceeds right boundary
            if (x + width >= pageWidth) {
                x = pageWidth - width - 10;
            }
            // Adjust Y if field exceeds bottom boundary
            if (y + height >= pageHeight) {
                y = pageHeight - height - 10;
            }
            // Clamp to left and top boundaries
            if (x < 0) {
                x = 0;
            }
            if (y < 0) {
                y = 0;
            }
            viewer.current.formDesignerModule.addFormField(currentFieldType, {
                bounds: {
                    X: x,
                    Y: y,
                    Width: width,
                    Height: height
                }
            });
        }
    };
    const addFormField = (args)=>{
        userColor = currentUser.current === 'andrew@mycompany.com' ? '#ffefef' : '#eff7ef';
        if (currentUser.current === "andrew@mycompany.com") {
            viewer.current.formDesigner.updateFormField(viewer.current.retrieveFormFields()[viewer.current.formFieldCollections.length - 1], {
                customData: {
                    author: 'andrew'
                },
                backgroundColor: userColor
            });
        } else {
            viewer.current.formDesigner.updateFormField(viewer.current.retrieveFormFields()[viewer.current.formFieldCollections.length - 1], {
                customData: {
                    author: 'anne'
                },
                backgroundColor: userColor
            });
        }
        var currentUserDetails = userDetails.filter((userDetail)=>userDetail.Mail === currentUser)[0];
        var currentFormField = viewer.current.formFieldCollections.filter((formField)=>formField.id === args.field.id)[0];
        if (currentUserDetails) currentUserDetails.fieldIds.push(currentFormField);
        const signIcons = document.querySelectorAll('[id*="signIcon"]');
        signIcons.forEach((element)=>{
            if (viewer.current.zoomPercentage < 65) {
                element.style.fontSize = '5px';
            } else if (viewer.current.zoomPercentage <= 85 && viewer.current.zoomPercentage > 65) {
                element.style.fontSize = "7px";
            }
        });
    };
    const userChange = (args)=>{
        currentUser.current = args.itemData.Mail;
        if (args.itemData.Mail == "andrew@mycompany.com") {
            borderColor.current = '1px solid red';
            currentUserColorId = 'ff0000';
        } else {
            borderColor.current = '1px solid green';
            currentUserColorId = '00ff00';
        }
    };
    const documentLoad = ()=>{
        viewer.current.magnification.fitToPage();
        viewer.current.designerMode = true;
    };
    const downLoadFile = ()=>{
        viewer.current.download();
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "e-pv-e-sign control-section",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "e-pv-e-sign-property-sec",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ToolbarComponent */ .H_, {
                                id: "e-pv-e-sign-toolbar-user-viewer",
                                className: "".concat(!isMobile ? 'e-pv-sign-show-toolbar ' : 'e-pv-sign-hide-toolbar'),
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ItemsDirective */ .G2, {
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ItemDirective */ .T2, {
                                        prefixIcon: "e-icons e-download",
                                        align: "Right",
                                        text: "Download",
                                        id: "e-pv-e-sign-download",
                                        tooltipText: "downLoad",
                                        click: downLoadFile
                                    })
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ToolbarComponent */ .H_, {
                                id: "e-pv-e-sign-toolbar-user-viewer",
                                style: {
                                    display: isMobile ? 'block' : 'none'
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ItemsDirective */ .G2, {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ItemDirective */ .T2, {
                                            template: dropdownComponent
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ItemDirective */ .T2, {
                                            prefixIcon: "e-icons e-download",
                                            align: "Right",
                                            tooltipText: "downLoad",
                                            click: downLoadFile
                                        })
                                    ]
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        style: {
                            display: "".concat(isMobile ? 'block' : 'flex'),
                            position: 'relative'
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .SidebarComponent */ .kc, {
                                style: {
                                    display: "".concat(isMobile ? 'none' : 'block')
                                },
                                id: "e-pv-e-sign-defaultSidebar",
                                ref: sidebarobj,
                                className: "e-pv-e-sign-default-sidebar",
                                width: "200px",
                                enableGestures: false,
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "e-pv-e-sign-content-wrapper",
                                    style: {
                                        marginLeft: '4px',
                                        marginTop: '14px'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                            className: "e-pv-e-sign-user-label",
                                            style: {
                                                fontSize: '16px',
                                                margin: '15px 10px 5px',
                                                fontWeight: '500px'
                                            },
                                            children: "Fields"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                            id: "e-pv-e-sign-user-field",
                                            style: {
                                                width: '190px',
                                                height: '37px',
                                                border: '1px solid lightgray',
                                                marginBottom: '20px'
                                            },
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                className: "e-pv-e-sign-user-dropdown",
                                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_6__/* .DropDownListComponent */ .V9, {
                                                    ref: userMenu,
                                                    id: "e-pv-e-sign-userMenu",
                                                    select: userChange,
                                                    index: 0,
                                                    popupWidth: '190px',
                                                    width: '188px',
                                                    dataSource: userDetails,
                                                    fields: fields,
                                                    itemTemplate: itemTemplate,
                                                    valueTemplate: valueTemplate
                                                })
                                            })
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            style: {
                                                display: 'flex',
                                                marginLeft: '6px'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                                                    ref: signatureBtn,
                                                    className: "e-pv-e-sign-form-field-property e-outline",
                                                    title: "Signature",
                                                    onClick: signatureClick,
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            className: "e-pv-handwritten-icon e-pv-icon"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            style: {
                                                                fontSize: '12px',
                                                                marginTop: '11px'
                                                            },
                                                            children: "Signature"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                                                    ref: initialBtn,
                                                    className: "e-pv-e-sign-form-field-property e-outline",
                                                    title: "Initial",
                                                    onClick: initialClick,
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                                                            className: "e-icons e-font-name"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            style: {
                                                                fontSize: '12px',
                                                                marginTop: '11px'
                                                            },
                                                            children: "Initial"
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            style: {
                                                display: 'flex',
                                                marginLeft: '6px'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                                                    ref: textBtn,
                                                    className: "e-pv-e-sign-form-field-property e-outline",
                                                    title: "TextBox",
                                                    onClick: textboxClick,
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                                                            className: "e-icons e-text-form"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            style: {
                                                                fontSize: '12px',
                                                                marginTop: '11px'
                                                            },
                                                            children: "Textbox"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                                                    ref: passwordBtn,
                                                    className: "e-pv-e-sign-form-field-property e-outline",
                                                    title: "Password",
                                                    onClick: passwordClick,
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                                                            className: "e-icons e-password"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            style: {
                                                                fontSize: '12px',
                                                                marginTop: '11px'
                                                            },
                                                            children: "Password"
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            style: {
                                                display: 'flex',
                                                marginLeft: '6px'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                                                    ref: checkBoxBtn,
                                                    className: "e-pv-e-sign-form-field-property e-outline",
                                                    title: "CheckBox",
                                                    onClick: checkboxClick,
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                                                            className: "e-icons e-check-box"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            style: {
                                                                fontSize: '12px',
                                                                marginTop: '11px'
                                                            },
                                                            children: "Checkbox"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                                                    ref: radioBtn,
                                                    className: "e-pv-e-sign-form-field-property e-outline",
                                                    title: "RadioButton",
                                                    onClick: radioClick,
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                                                            className: "e-icons e-radio-button"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            style: {
                                                                fontSize: '12px',
                                                                marginTop: '11px'
                                                            },
                                                            children: "Radio"
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            style: {
                                                display: 'flex',
                                                marginLeft: '6px'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                                                    ref: dropdownBtn,
                                                    className: "e-pv-e-sign-form-field-property e-outline",
                                                    title: "DropDown",
                                                    onClick: dropdownClick,
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                                                            className: "e-icons e-drop-down"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            style: {
                                                                fontSize: '12px',
                                                                marginTop: '11px'
                                                            },
                                                            children: "Dropdown"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .ButtonComponent */ .Qp, {
                                                    ref: listBoxBtn,
                                                    className: "e-pv-e-sign-form-field-property e-outline",
                                                    title: "ListBox",
                                                    onClick: listboxClick,
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", {
                                                            className: "e-icons e-list-unordered"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            style: {
                                                                fontSize: '12px',
                                                                marginTop: '11px'
                                                            },
                                                            children: "Listbox"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                style: {
                                    width: "".concat(isMobile ? '100%' : 'calc(100% - 200px)')
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .PdfViewerComponent */ .c6c, {
                                    ref: viewer,
                                    id: "container",
                                    enableNavigationToolbar: false,
                                    enableAnnotationToolbar: false,
                                    enableToolbar: false,
                                    documentPath: "https://cdn.syncfusion.com/content/PDFViewer/Fill+and+Sign.pdf",
                                    resourceUrl: "https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib",
                                    documentLoad: documentLoad,
                                    formFieldAdd: addFormField,
                                    pageClick: pageClick,
                                    downloadFileName: "eSign_designMode.pdf",
                                    style: {
                                        height: "".concat(isMobile ? '500px' : '640px')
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
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ToolbarComponent */ .H_, {
                                    id: "e-pv-e-sign-toolbar-user-viewer-mob",
                                    overflowMode: "Scrollable",
                                    style: {
                                        display: isMobile ? 'block' : 'none'
                                    },
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ItemsDirective */ .G2, {
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_7__/* .ItemDirective */ .T2, {
                                            template: ToolbarComponentMob
                                        })
                                    })
                                })
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "This sample enables the design of a PDF form that accommodates signatures from two different users. The form includes distinct fields for each user: when the first user is selected, specific fields can be added that apply only to that user. Upon switching the user via the dropdown menu, new fields can be added for the second user. The fields for each user are distinguishable by different background colors."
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
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ESignFormDesigner);


/***/ }),

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 36931:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 27053));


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


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,9313,8441,1684,7358], () => (__webpack_exec__(36931)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);