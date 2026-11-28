(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[2993],{

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 28811:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  GR: () => (/* reexport */ ej2_dropdowns/* CheckBoxSelection */.GR),
  V9: () => (/* reexport */ DropDownListComponent),
  ZN: () => (/* reexport */ DropDownTreeComponent),
  y_: () => (/* reexport */ ej2_react_base/* Inject */.y_),
  b3: () => (/* reexport */ MultiSelectComponent)
});

// UNUSED EXPORTS: AutoComplete, AutoCompleteComponent, ComboBox, ComboBoxComponent, DropDownBase, DropDownList, DropDownTree, FieldSettings, Fields, ListBox, ListBoxComponent, Mention, MentionComponent, MultiSelect, Search, SelectionSettings, ToolbarSettings, TreeSettings, VirtualScroll, createFloatLabel, dropDownBaseClasses, dropDownListClasses, encodePlaceholder, escapeCharRegExp, floatLabelBlur, floatLabelFocus, highlightSearch, incrementalSearch, removeFloating, resetIncrementalSearchValues, revertHighlightSearch, setPlaceHolder, updateFloatLabelState

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-dropdowns/index.js + 17 modules
var ej2_dropdowns = __webpack_require__(36738);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-base/index.js + 6 modules
var ej2_react_base = __webpack_require__(44011);
;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/drop-down-list/dropdownlist.component.js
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
 * The DropDownList component contains a list of predefined values, from which the user can choose a single value.
 * ```
 * <DropDownListComponent dataSource={data}/>
 * ```
 */
var DropDownListComponent = /** @class */ (function (_super) {
    __extends(DropDownListComponent, _super);
    function DropDownListComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = true;
        _this.statelessTemplateProps = ["headerTemplate", "valueTemplate", "itemTemplate"];
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    DropDownListComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return DropDownListComponent;
}(ej2_dropdowns/* DropDownList */.O8));

(0,ej2_react_base/* applyMixins */.XJ)(DropDownListComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/drop-down-list/index.js


;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/combo-box/combobox.component.js
var combobox_component_extends = (undefined && undefined.__extends) || (function () {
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
 *The ComboBox component allows the user to type a value or choose an option from the list of predefined options.
 * ```
 * <ComboBoxComponent dataSource={data}/>
 * ```
 */
var ComboBoxComponent = /** @class */ (function (_super) {
    combobox_component_extends(ComboBoxComponent, _super);
    function ComboBoxComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = true;
        _this.statelessTemplateProps = ["headerTemplate", "itemTemplate"];
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    ComboBoxComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return ComboBoxComponent;
}(ej2_dropdowns/* ComboBox */.a3));

(0,ej2_react_base/* applyMixins */.XJ)(ComboBoxComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/combo-box/index.js


;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/auto-complete/autocomplete.component.js
var autocomplete_component_extends = (undefined && undefined.__extends) || (function () {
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
 *The AutoComplete component provides the matched suggestion list when type into the input, from which the user can select one.
 * ```
 * <AutoCompleteComponent dataSource={data}/>
 * ```
 */
var AutoCompleteComponent = /** @class */ (function (_super) {
    autocomplete_component_extends(AutoCompleteComponent, _super);
    function AutoCompleteComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = true;
        _this.statelessTemplateProps = ["headerTemplate", "itemTemplate"];
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    AutoCompleteComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return AutoCompleteComponent;
}(ej2_dropdowns/* AutoComplete */.j9));

(0,ej2_react_base/* applyMixins */.XJ)(AutoCompleteComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/auto-complete/index.js


;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/multi-select/multiselect.component.js
var multiselect_component_extends = (undefined && undefined.__extends) || (function () {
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
* The MultiSelect allows the user to pick a values from the predefined list of values.
 * ```
 * <MultiSelectComponent dataSource={data}/>
 * ```
 */
var MultiSelectComponent = /** @class */ (function (_super) {
    multiselect_component_extends(MultiSelectComponent, _super);
    function MultiSelectComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = true;
        _this.statelessTemplateProps = ["headerTemplate", "valueTemplate", "itemTemplate"];
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    MultiSelectComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return MultiSelectComponent;
}(ej2_dropdowns/* MultiSelect */.KF));

(0,ej2_react_base/* applyMixins */.XJ)(MultiSelectComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/multi-select/index.js


;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/list-box/listbox.component.js
var listbox_component_extends = (undefined && undefined.__extends) || (function () {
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
* The ListBox allows the user to select values from the predefined list of values.
 * ```
 * <ListBoxComponent dataSource={data} />
 * ```
 */
var ListBoxComponent = /** @class */ (function (_super) {
    listbox_component_extends(ListBoxComponent, _super);
    function ListBoxComponent(props) {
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
    ListBoxComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return ListBoxComponent;
}(ej2_dropdowns/* ListBox */.qF));

(0,ej2_react_base/* applyMixins */.XJ)(ListBoxComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/list-box/index.js


;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/drop-down-tree/dropdowntree.component.js
var dropdowntree_component_extends = (undefined && undefined.__extends) || (function () {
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
 *The DropDownTree component contains a list of predefined values from which you can choose a single or multiple values.
 * ```
 * <DropDownTreeComponent/>
 * ```
 */
var DropDownTreeComponent = /** @class */ (function (_super) {
    dropdowntree_component_extends(DropDownTreeComponent, _super);
    function DropDownTreeComponent(props) {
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
    DropDownTreeComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return DropDownTreeComponent;
}(ej2_dropdowns/* DropDownTree */.OS));

(0,ej2_react_base/* applyMixins */.XJ)(DropDownTreeComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/drop-down-tree/index.js


;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/mention/mention.component.js
var mention_component_extends = (undefined && undefined.__extends) || (function () {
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
 * The Mention component contains a list of predefined values, from which the user can choose a single value.
 * ```
 * <MentionComponent dataSource={data}/>
 * ```
 */
var MentionComponent = /** @class */ (function (_super) {
    mention_component_extends(MentionComponent, _super);
    function MentionComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = ["itemTemplate"];
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    MentionComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return MentionComponent;
}(ej2_dropdowns/* Mention */.PX));

(0,ej2_react_base/* applyMixins */.XJ)(MentionComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/mention/index.js


;// ./node_modules/@syncfusion/ej2-react-dropdowns/src/index.js










;// ./node_modules/@syncfusion/ej2-react-dropdowns/index.js
/**
 * index
 */



/***/ }),

/***/ 55231:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 74111));


/***/ }),

/***/ 74111:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ UserRestrictions)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(28811);
/* harmony import */ var _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(31125);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(27853);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_pdf_component_css__WEBPACK_IMPORTED_MODULE_4__);
/* __next_internal_client_entry_do_not_use__ default auto */ 





const PDF_URL = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';
const RESOURCE_URL = 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib';
const ROLES = [
    {
        text: 'Ryan Hodson',
        value: 'Admin'
    },
    {
        text: 'Elton Stoneman',
        value: 'User'
    },
    {
        text: 'Cody Lindley',
        value: 'ReadOnlyUser'
    }
];
const ROLE_INFO = {
    Admin: {
        badge: 'Admin',
        badgeBg: '#dcfce7',
        badgeColor: '#15803d',
        text: 'Full access to create, view, edit, delete, and manage all annotations across the application.'
    },
    User: {
        badge: 'User',
        badgeBg: '#dbeafe',
        badgeColor: '#1d4ed8',
        text: 'Can create annotations, modify their own annotations, and reply to annotations created by others.'
    },
    ReadOnlyUser: {
        badge: 'Read-Only User',
        badgeBg: '#fef3c7',
        badgeColor: '#b45309',
        text: 'Can view annotations and PDFs but cannot create, edit, delete, or reply.'
    }
};
function UserRestrictions() {
    const viewerRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const dropDownRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const [selectedRole, setSelectedRole] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('Admin');
    const applyRolePermissions = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((role)=>{
        const viewer = viewerRef.current;
        if (!viewer) {
            return;
        }
        const isAdmin = role === 'Admin';
        const isUser = role === 'User';
        const isReadOnlyUser = role === 'ReadOnlyUser';
        const dropdown = dropDownRef.current;
        const currentAuthor = dropdown && dropdown.text ? dropdown.text : '';
        // Configure default annotation settings
        viewer.annotationSettings = {
            author: currentAuthor
        };
        if (isReadOnlyUser) {
            const commentPanel = document.querySelector('.e-pv-comment-panel');
            if (commentPanel && commentPanel.style.display === 'block') {
                viewer.isCommandPanelOpen = true;
                viewer.isCommandPanelOpen = false;
            }
        }
        // Handle existing annotations
        if (viewer.annotationCollection) {
            viewer.annotationCollection.forEach((annotation)=>{
                if (annotation.annotationSettings) {
                    const annotationAuthor = annotation.author || '';
                    if (isAdmin) {
                        annotation.annotationSettings = {
                            author: currentAuthor,
                            isLock: false
                        };
                    } else if (isUser) {
                        // User can only edit own annotations
                        annotation.annotationSettings = {
                            author: currentAuthor,
                            isLock: annotationAuthor !== currentAuthor,
                            allowedInteractions: [
                                'None'
                            ]
                        };
                    } else {
                        // ReadOnly User
                        annotation.annotationSettings = {
                            isLock: true,
                            allowedInteractions: [
                                'None'
                            ]
                        };
                    }
                    if (viewer.annotation) {
                        viewer.annotation.editAnnotation(annotation);
                    }
                }
            });
        }
        // Form Field Permissions
        if (viewer.formFieldCollections) {
            viewer.formFieldCollections.forEach((field)=>{
                if (viewer.formDesignerModule) {
                    viewer.formDesignerModule.updateFormField(field, {
                        isReadOnly: !isAdmin
                    });
                }
            });
        }
        // General Permissions
        if (isAdmin || isUser) {
            viewer.enableTextSelection = true;
            viewer.enableDownload = true;
            viewer.enablePageOrganizer = true;
            viewer.contextMenuOption = 'RightClick';
        } else {
            // ReadOnlyUser
            viewer.enableTextSelection = false;
            viewer.enableDownload = false;
            viewer.enablePageOrganizer = false;
            viewer.contextMenuOption = 'None';
            viewer.isFormDesignerToolbarVisible = false;
            if (viewer.toolbarModule) {
                viewer.toolbarModule.showAnnotationToolbar(false);
            }
        }
        // Toolbar Settings
        if (isAdmin || isUser) {
            viewer.toolbarSettings = {
                showTooltip: false,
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
                    'SearchOption',
                    'PrintOption',
                    'DownloadOption'
                ]
            };
        } else {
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
        }
        viewer.dataBind();
    }, []);
    const handleDocumentLoad = ()=>{
        applyRolePermissions(selectedRole);
    };
    const handleRoleChange = (args)=>{
        setSelectedRole(args.value);
        applyRolePermissions(args.value);
    };
    const roleInfo = ROLE_INFO[selectedRole];
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        style: {
            padding: '20px',
            backgroundColor: '#f4f6f9'
        },
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px',
                    padding: '16px 20px',
                    background: '#ffffff',
                    borderRadius: '12px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                    border: '1px solid #e5e7eb',
                    fontFamily: 'Inter'
                },
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            style: {
                                marginTop: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            },
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                    style: {
                                        background: roleInfo.badgeBg,
                                        color: roleInfo.badgeColor,
                                        padding: '4px 10px',
                                        borderRadius: '20px',
                                        fontSize: '11px',
                                        fontWeight: 600,
                                        textAlign: 'center'
                                    },
                                    children: roleInfo.badge
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                    style: {
                                        fontSize: '13px',
                                        color: '#6b7280'
                                    },
                                    children: roleInfo.text
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        style: {
                            width: '240px'
                        },
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_2__/* .DropDownListComponent */ .V9, {
                            dataSource: ROLES,
                            fields: {
                                text: 'text',
                                value: 'value'
                            },
                            value: selectedRole,
                            change: handleRoleChange,
                            ref: dropDownRef,
                            popupHeight: "120px"
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                style: {
                    background: '#fff',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 18px rgba(0,0,0,0.08)',
                    border: '1px solid #e5e7eb'
                },
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_3__/* .PdfViewerComponent */ .c6c, {
                    id: "pdfViewer",
                    ref: viewerRef,
                    documentPath: PDF_URL,
                    resourceUrl: RESOURCE_URL,
                    documentLoad: handleDocumentLoad,
                    style: {
                        height: '500px'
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
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                    children: [
                        "This sample demonstrates role-based access control in the PDF Viewer. The ",
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", {
                            children: "User"
                        }),
                        " dropdown allows switching between ",
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", {
                            children: "Admin"
                        }),
                        ", ",
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", {
                            children: "User"
                        }),
                        ", and ",
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", {
                            children: "Read-Only User"
                        }),
                        " roles. When a document is loaded, the permissions associated with the selected role are applied dynamically to the viewer."
                    ]
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", {
                                        children: "Admin"
                                    }),
                                    ": Has full access to annotations, form fields, text selection, page organization, download, and all toolbar actions."
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", {
                                        children: "User"
                                    }),
                                    ": Can create annotations, edit their own annotations, and reply to annotations created by others. Annotations created by other users remain locked."
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", {
                                        children: "Read-Only User"
                                    }),
                                    ": Can view documents and annotations only. Annotation creation and modification, form interactions, text selection, download, and page organization are restricted. The toolbar is limited to viewing and navigation tools."
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        children: [
                            "Role-based access is managed through PDF Viewer APIs such as ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                children: "annotationSettings"
                            }),
                            ", ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                children: "formFieldCollections"
                            }),
                            ", ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                children: "toolbarSettings"
                            }),
                            ", ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                children: "enableDownload"
                            }),
                            ", and ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                children: "enablePageOrganizer"
                            }),
                            ", which control annotation permissions, form field access, toolbar availability, document download, and page organization features. The viewer UI is updated immediately whenever the active role changes."
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        children: [
                            "For more information about configuring and managing role-based permissions in the PDF Viewer, refer to the ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/security/overview",
                                children: "PDF Viewer Permissions documentation"
                            }),
                            "."
                        ]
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
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,8441,1684,7358], () => (__webpack_exec__(55231)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);