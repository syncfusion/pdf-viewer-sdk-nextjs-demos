(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[3658],{

/***/ 18667:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  Qp: () => (/* reexport */ ButtonComponent),
  $W: () => (/* reexport */ CheckBoxComponent)
});

// UNUSED EXPORTS: BeforeChangeEventArgs, Button, CheckBox, Chip, ChipDirective, ChipList, ChipListComponent, ChipsDirective, Fab, FabComponent, FabPosition, IconPosition, LinearDirection, RadialDirection, RadialSettings, RadioButton, RadioButtonComponent, SmartPasteButton, SmartPasteButtonComponent, SpeedDial, SpeedDialAnimationEffect, SpeedDialAnimationSettings, SpeedDialComponent, SpeedDialItem, SpeedDialItemDirective, SpeedDialItemsDirective, SpeedDialMode, Switch, SwitchComponent, buttonObserver, classNames, createCheckBox, destroy, getTextNode, preRender, rippleMouseHandler, setHiddenInput, wrapperInitialize

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-buttons/index.js + 20 modules
var ej2_buttons = __webpack_require__(99006);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-base/index.js + 6 modules
var ej2_react_base = __webpack_require__(44011);
;// ./node_modules/@syncfusion/ej2-react-buttons/src/button/button.component.js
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
 * `ButtonComponent` represents the react Button Component.
 * ```ts
 * <ButtonComponent></ButtonComponent>
 * ```
 */
var ButtonComponent = /** @class */ (function (_super) {
    __extends(ButtonComponent, _super);
    function ButtonComponent(props) {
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
    ButtonComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('button', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return ButtonComponent;
}(ej2_buttons/* Button */.$n));

(0,ej2_react_base/* applyMixins */.XJ)(ButtonComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/button/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/check-box/checkbox.component.js
var checkbox_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the react CheckBox Component.
 * ```ts
 * <CheckBoxComponent label='Default'></CheckBoxComponent>
 * ```
 */
var CheckBoxComponent = /** @class */ (function (_super) {
    checkbox_component_extends(CheckBoxComponent, _super);
    function CheckBoxComponent(props) {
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
    CheckBoxComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return CheckBoxComponent;
}(ej2_buttons/* CheckBox */.oV));

(0,ej2_react_base/* applyMixins */.XJ)(CheckBoxComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/check-box/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/radio-button/radiobutton.component.js
var radiobutton_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the react RadioButton Component.
 * ```ts
 * <RadioButtonComponent label='Default'></RadioButtonComponent>
 * ```
 */
var RadioButtonComponent = /** @class */ (function (_super) {
    radiobutton_component_extends(RadioButtonComponent, _super);
    function RadioButtonComponent(props) {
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
    RadioButtonComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return RadioButtonComponent;
}(ej2_buttons/* RadioButton */.a));

(0,ej2_react_base/* applyMixins */.XJ)(RadioButtonComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/radio-button/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/switch/switch.component.js
var switch_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the react Switch Component.
 * ```ts
 * <SwitchComponent></SwitchComponent>
 * ```
 */
var SwitchComponent = /** @class */ (function (_super) {
    switch_component_extends(SwitchComponent, _super);
    function SwitchComponent(props) {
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
    SwitchComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return SwitchComponent;
}(ej2_buttons/* Switch */.dO));

(0,ej2_react_base/* applyMixins */.XJ)(SwitchComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/switch/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/chips/chips-directive.js
var chips_directive_extends = (undefined && undefined.__extends) || (function () {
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
 * `ChipDirective` directive represent a chip of the React ChipList.
 * ```html
 * <ChipListComponent>
 *   <ChipsDirective>
 *    <ChipDirective text='chip1'></ChipDirective>
 *    <ChipDirective text='chip2'></ChipDirective>
 *   </ChipsDirective>
 * </ChipListComponent>
 * ```
 */
var ChipDirective = /** @class */ (function (_super) {
    chips_directive_extends(ChipDirective, _super);
    function ChipDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ChipDirective.moduleName = 'chip';
    return ChipDirective;
}(ej2_react_base/* ComplexBase */.qL));

var ChipsDirective = /** @class */ (function (_super) {
    chips_directive_extends(ChipsDirective, _super);
    function ChipsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ChipsDirective.propertyName = 'chips';
    ChipsDirective.moduleName = 'chips';
    return ChipsDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-buttons/src/chips/chiplist.component.js
var chiplist_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the Essential JS 2 React ChipList Component.
 * ```ts
 * <ChipListComponent></ChipListComponent>
 * ```
 */
var ChipListComponent = /** @class */ (function (_super) {
    chiplist_component_extends(ChipListComponent, _super);
    function ChipListComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'chips': 'chip' };
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    ChipListComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return ChipListComponent;
}(ej2_buttons/* ChipList */.nK));

(0,ej2_react_base/* applyMixins */.XJ)(ChipListComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/chips/index.js



;// ./node_modules/@syncfusion/ej2-react-buttons/src/floating-action-button/fab.component.js
var fab_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `FabComponent` represents the react Fab Component.
 * ```ts
 * <FabComponent></FabComponent>
 * ```
 */
var FabComponent = /** @class */ (function (_super) {
    fab_component_extends(FabComponent, _super);
    function FabComponent(props) {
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
    FabComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('button', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return FabComponent;
}(ej2_buttons/* Fab */.sK));

(0,ej2_react_base/* applyMixins */.XJ)(FabComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/floating-action-button/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/speed-dial/items-directive.js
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
 * `SpeedDialItemDirective` represent a item of the React SpeedDial.
 * It must be contained in a SpeedDial component(`SpeedDialComponent`).
 * ```tsx
 * <SpeedDialComponent>
 *   <SpeedDialItemsDirective>
 *    <SpeedDialItemDirective text='Cut'></SpeedDialItemDirective>
 *    <SpeedDialItemDirective text='Copy'></SpeedDialItemDirective>
 *   <SpeedDialItemsDirective>
 * </SpeedDialComponent>
 * ```
 */
var SpeedDialItemDirective = /** @class */ (function (_super) {
    items_directive_extends(SpeedDialItemDirective, _super);
    function SpeedDialItemDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SpeedDialItemDirective.moduleName = 'speedDialItem';
    return SpeedDialItemDirective;
}(ej2_react_base/* ComplexBase */.qL));

var SpeedDialItemsDirective = /** @class */ (function (_super) {
    items_directive_extends(SpeedDialItemsDirective, _super);
    function SpeedDialItemsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SpeedDialItemsDirective.propertyName = 'items';
    SpeedDialItemsDirective.moduleName = 'speedDialItems';
    return SpeedDialItemsDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-buttons/src/speed-dial/speeddial.component.js
var speeddial_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `SpeedDialComponent` represents the react SpeedDial Component.
 * ```ts
 * <SpeedDialComponent content='Edit'></SpeedDialComponent>
 * ```
 */
var SpeedDialComponent = /** @class */ (function (_super) {
    speeddial_component_extends(SpeedDialComponent, _super);
    function SpeedDialComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'speedDialItems': 'speedDialItem' };
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    SpeedDialComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('button', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SpeedDialComponent;
}(ej2_buttons/* SpeedDial */.gO));

(0,ej2_react_base/* applyMixins */.XJ)(SpeedDialComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/speed-dial/index.js



;// ./node_modules/@syncfusion/ej2-react-buttons/src/smart-paste-button/smartpastebutton.component.js
var smartpastebutton_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `SmartPasteButtonComponent` represents the react Smart Paste Button Component.
 * ```html
 * <SmartPasteButtonComponent>Smart paste</SmartPasteButtonComponent>
 * ```
 */
var SmartPasteButtonComponent = /** @class */ (function (_super) {
    smartpastebutton_component_extends(SmartPasteButtonComponent, _super);
    function SmartPasteButtonComponent(props) {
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
    SmartPasteButtonComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('button', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SmartPasteButtonComponent;
}(ej2_buttons/* SmartPasteButton */.J4));

(0,ej2_react_base/* applyMixins */.XJ)(SmartPasteButtonComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/smart-paste-button/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/index.js










;// ./node_modules/@syncfusion/ej2-react-buttons/index.js
/**
 * index
 */



/***/ }),

/***/ 19042:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 85612));


/***/ }),

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 85612:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(31125);
/* harmony import */ var _syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(18667);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(27853);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_pdf_component_css__WEBPACK_IMPORTED_MODULE_4__);
/* __next_internal_client_entry_do_not_use__ default auto */ 
/**
 * Semantic Text Comparison sample using PdfComparer - Functional Component
 */ 



function SemanticTextComparison() {
    const pdfComparerRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const originalInputRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const modifiedInputRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const [originalFile, setOriginalFile] = react__WEBPACK_IMPORTED_MODULE_1__.useState(null);
    const [modifiedFile, setModifiedFile] = react__WEBPACK_IMPORTED_MODULE_1__.useState(null);
    const [showUploaders, setShowUploaders] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
    const [originalFilePath, setOriginalFilePath] = react__WEBPACK_IMPORTED_MODULE_1__.useState('https://cdn.syncfusion.com/content/pdf/original-document.pdf');
    const [modifiedFilePath, setModifiedFilePath] = react__WEBPACK_IMPORTED_MODULE_1__.useState('https://cdn.syncfusion.com/content/pdf/modified-document.pdf');
    const temporaryUrlsRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef([]);
    const comparisonOptions = {
        beforeColor: '#FF0000',
        afterColor: '#00FF00',
        beforeColorOpacity: 0.4,
        afterColorOpacity: 0.4,
        enableHighlights: true
    };
    react__WEBPACK_IMPORTED_MODULE_1__.useEffect(()=>{
        let isActive = true;
        initializeComparer(()=>isActive);
        return ()=>{
            isActive = false;
            if (pdfComparerRef.current) {
                try {
                    var _pdfComparerRef_current_destroy, _pdfComparerRef_current;
                    (_pdfComparerRef_current_destroy = (_pdfComparerRef_current = pdfComparerRef.current).destroy) === null || _pdfComparerRef_current_destroy === void 0 ? void 0 : _pdfComparerRef_current_destroy.call(_pdfComparerRef_current);
                } catch (error) {
                    console.warn('Error destroying PdfComparer:', error);
                }
            }
            temporaryUrlsRef.current.forEach((url)=>URL.revokeObjectURL(url));
            temporaryUrlsRef.current = [];
        };
    }, []);
    const getPdfSource = async (filePath)=>{
        if (filePath.startsWith('blob:')) {
            return filePath;
        }
        const response = await fetch(filePath);
        if (!response.ok) {
            throw new Error("Unable to load PDF (".concat(response.status, " ").concat(response.statusText, ")"));
        }
        const blobUrl = URL.createObjectURL(await response.blob());
        temporaryUrlsRef.current.push(blobUrl);
        return blobUrl;
    };
    const fileToDataUrl = (file)=>{
        return new Promise((resolve, reject)=>{
            const reader = new FileReader();
            reader.onload = ()=>resolve(reader.result);
            reader.onerror = ()=>reject(reader.error);
            reader.readAsDataURL(file);
        });
    };
    const handleFileChange = async (event, isOriginal)=>{
        var _event_target_files;
        const file = (_event_target_files = event.target.files) === null || _event_target_files === void 0 ? void 0 : _event_target_files[0];
        if (!file) {
            return;
        }
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            alert('Please select a valid PDF file.');
            event.target.value = '';
            return;
        }
        try {
            const fileDataUrl = await fileToDataUrl(file);
            if (isOriginal) {
                setOriginalFile(file);
                setOriginalFilePath(fileDataUrl);
            } else {
                setModifiedFile(file);
                setModifiedFilePath(fileDataUrl);
            }
        } catch (error) {
            console.error('Error reading the PDF file:', error);
            alert('Unable to read the PDF file. Please try again.');
            event.target.value = '';
        }
    };
    const openUploader = (inputRef)=>{
        var _inputRef_current;
        (_inputRef_current = inputRef.current) === null || _inputRef_current === void 0 ? void 0 : _inputRef_current.click();
    };
    const handleCompare = async ()=>{
        if (!originalFile || !modifiedFile) {
            alert('Please select both Original and Modified PDF files before comparing.');
            return;
        }
        try {
            setShowUploaders(false);
            // Call compare() method on the existing PdfComparer instance
            if (pdfComparerRef.current) {
                var _pdfComparerRef_current_compare, _pdfComparerRef_current;
                const [originalSource, modifiedSource] = await Promise.all([
                    getPdfSource(originalFilePath),
                    getPdfSource(modifiedFilePath)
                ]);
                (_pdfComparerRef_current_compare = (_pdfComparerRef_current = pdfComparerRef.current).compare) === null || _pdfComparerRef_current_compare === void 0 ? void 0 : _pdfComparerRef_current_compare.call(_pdfComparerRef_current, originalSource, modifiedSource);
            }
        } catch (error) {
            console.error('Error comparing documents:', error);
            alert('Error comparing the PDF documents. Please try again.');
        }
    };
    const removeFile = (isOriginal)=>{
        if (isOriginal) {
            setOriginalFile(null);
            setOriginalFilePath('https://cdn.syncfusion.com/content/pdf/original-document.pdf');
            if (originalInputRef.current) {
                originalInputRef.current.value = '';
            }
        } else {
            setModifiedFile(null);
            setModifiedFilePath('https://cdn.syncfusion.com/content/pdf/modified-document.pdf');
            if (modifiedInputRef.current) {
                modifiedInputRef.current.value = '';
            }
        }
    };
    const closeUploaders = ()=>{
        setShowUploaders(false);
    };
    const initializeComparer = async (isActive)=>{
        const container = document.getElementById('comparer-container');
        if (!container) {
            console.error('Container element not found');
            return;
        }
        try {
            const [originalSource, modifiedSource] = await Promise.all([
                getPdfSource(originalFilePath),
                getPdfSource(modifiedFilePath)
            ]);
            if (!isActive()) {
                return;
            }
            pdfComparerRef.current = new _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .PdfComparer */ .ChS({
                originalDocumentPath: originalFilePath,
                modifiedDocumentPath: modifiedFilePath,
                resourceUrl: 'https://cdn.syncfusion.com/ej2/34.2.4/dist/ej2-pdfviewer-lib',
                comparisonOptions: comparisonOptions,
                enableDifferencePanel: true,
                enableSyncScrolling: true
            });
            await pdfComparerRef.current.appendTo('#comparer-container');
        } catch (error) {
            console.error('Error initializing PdfComparer:', error);
        }
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
            className: "control-section text-comparison".concat(showUploaders ? ' mobile-uploaders-open' : ''),
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_3__/* .ButtonComponent */ .Qp, {
                    cssClass: "text-comparison-mobile-upload-btn",
                    iconCss: "e-icons e-upload e-icons e-upload-1",
                    onClick: ()=>setShowUploaders(true),
                    children: "Upload files"
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    className: "text-comparison-uploaders-section",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "text-comparison-mobile-upload-header",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_3__/* .ButtonComponent */ .Qp, {
                                    cssClass: "text-comparison-mobile-close-btn",
                                    iconCss: "e-icons e-close",
                                    "aria-label": "Close file uploaders",
                                    onClick: closeUploaders
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                    children: "Upload files"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "text-comparison-uploader",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "text-comparison-uploader-top-row",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                            className: "text-comparison-file-button",
                                            type: "button",
                                            onClick: ()=>openUploader(originalInputRef),
                                            children: "Choose file"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                            className: "text-comparison-uploader-title",
                                            children: "Original Document"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "text-comparison-uploader-file-row",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                            className: "text-comparison-uploader-filename",
                                            children: originalFile ? "".concat(originalFile.name, " (").concat(Math.round(originalFile.size / 1024), " KB)") : 'Supported document: PDF'
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                                            id: "original-pdf-uploader",
                                            ref: originalInputRef,
                                            className: "text-comparison-file-input",
                                            type: "file",
                                            accept: ".pdf",
                                            onChange: (event)=>handleFileChange(event, true)
                                        }),
                                        originalFile && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                            className: "text-comparison-remove-btn",
                                            type: "button",
                                            onClick: ()=>removeFile(true),
                                            "aria-label": "Remove original PDF",
                                            title: "Remove file",
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                className: "e-icons e-trash"
                                            })
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "text-comparison-uploader",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "text-comparison-uploader-top-row",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                            className: "text-comparison-file-button",
                                            type: "button",
                                            onClick: ()=>openUploader(modifiedInputRef),
                                            children: "Choose file"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                            className: "text-comparison-uploader-title",
                                            children: "Modified Document"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "text-comparison-uploader-file-row",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                            className: "text-comparison-uploader-filename",
                                            children: modifiedFile ? "".concat(modifiedFile.name, " (").concat(Math.round(modifiedFile.size / 1024), " KB)") : 'Supported document: PDF'
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                                            id: "modified-pdf-uploader",
                                            ref: modifiedInputRef,
                                            className: "text-comparison-file-input",
                                            type: "file",
                                            accept: ".pdf",
                                            onChange: (event)=>handleFileChange(event, false)
                                        }),
                                        modifiedFile && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                            className: "text-comparison-remove-btn",
                                            type: "button",
                                            onClick: ()=>removeFile(false),
                                            "aria-label": "Remove modified PDF",
                                            title: "Remove file",
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                className: "e-icons e-trash"
                                            })
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_3__/* .ButtonComponent */ .Qp, {
                            cssClass: "text-comparison-compare-btn".concat(originalFile && modifiedFile ? ' text-comparison-compare-btn-enabled' : ''),
                            onClick: handleCompare,
                            disabled: !originalFile || !modifiedFile,
                            children: "Compare"
                        })
                    ]
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                    id: "comparer-container",
                    style: {
                        height: '640px',
                        position: 'relative'
                    }
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                    id: "action-description",
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        children: [
                            "This sample showcases the ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                children: "Semantic Text Comparison"
                            }),
                            " feature of the PDF Viewer component, enabling users to compare two PDF documents and identify textual differences. The PdfComparer provides an intuitive interface with synchronized viewers and a differences panel for efficient document comparison."
                        ]
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    id: "description",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                            children: [
                                "This sample demonstrates the ",
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                    children: "PdfComparer"
                                }),
                                " component, which allows side-by-side comparison of two PDF documents. Key features include:"
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                            children: "Synchronized Viewers"
                                        }),
                                        " — Navigate, zoom, and scroll both documents simultaneously for seamless comparison."
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                            children: "Differences Panel"
                                        }),
                                        " — View a consolidated list of all detected differences categorized as added, deleted, or replaced."
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                            children: "Intelligent Highlighting"
                                        }),
                                        " — Textual differences are highlighted directly within the documents using color-coded annotations."
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                            children: "Interactive Navigation"
                                        }),
                                        " — Click on any difference in the panel to automatically navigate both viewers to the relevant page and highlight the specific content."
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                            children: "Customizable Colors"
                                        }),
                                        " — Configure before/after colors and opacity levels to suit your viewing preferences."
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                            children: "Toggle Highlights"
                                        }),
                                        " — Enable or disable highlight display without losing comparison data."
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                            children: "The comparison categorizes differences as follows:"
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                            children: "Added"
                                        }),
                                        " — Content newly introduced in the target document."
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                            children: "Deleted"
                                        }),
                                        " — Content removed from the source document."
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                            children: "Replaced"
                                        }),
                                        " — Content that has been modified between the source and target documents."
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                            children: "This functionality is invaluable for document reviews, contract validation, version control tracking, compliance auditing, and collaborative editing workflows."
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                            children: [
                                "More information about the PDF Viewer and Semantic Text Comparison can be found in the ",
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                    target: "_blank",
                                    href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/documentation",
                                    children: "documentation section"
                                }),
                                "."
                            ]
                        })
                    ]
                })
            ]
        })
    });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SemanticTextComparison);


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,8441,1684,7358], () => (__webpack_exec__(19042)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);