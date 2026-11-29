(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[5899],{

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

/***/ 56845:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 64625));


/***/ }),

/***/ 64625:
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
/* harmony import */ var _syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(28811);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(27853);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_pdf_component_css__WEBPACK_IMPORTED_MODULE_5__);
/* __next_internal_client_entry_do_not_use__ default auto */ 





function CustomContextMenu() {
    let viewer;
    let enableObj;
    let positionObj;
    let annotationSelectObj;
    let textSelectionSelectObj;
    let formFieldsSelectObj;
    const isInitialRenderRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(true);
    const selectedMenuIdsRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef([
        'search_in_google',
        'lock_annotation',
        'unlock_annotation',
        'add_rectangle'
    ]);
    const [showCategorySelects, setShowCategorySelects] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
    const [annotationSelectedIds, setAnnotationSelectedIds] = react__WEBPACK_IMPORTED_MODULE_1__.useState([
        'lock_annotation',
        'unlock_annotation'
    ]);
    const [textSelectionSelectedIds, setTextSelectionSelectedIds] = react__WEBPACK_IMPORTED_MODULE_1__.useState([
        'search_in_google',
        'add_rectangle'
    ]);
    const [formFieldsSelectedIds, setFormFieldsSelectedIds] = react__WEBPACK_IMPORTED_MODULE_1__.useState([
        'read_only_true',
        'read_only_false'
    ]);
    const lastTextSelectionBoundsRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef([]);
    const lastTextSelectionPageNumberRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(1);
    const menuItems = [
        {
            text: 'Search In Google',
            id: 'search_in_google',
            iconCss: 'e-icons e-de-ctnr-find'
        },
        {
            text: 'Lock Annotation',
            iconCss: 'e-icons e-lock',
            id: 'lock_annotation'
        },
        {
            text: 'Unlock Annotation',
            iconCss: 'e-icons e-unlock',
            id: 'unlock_annotation'
        },
        {
            text: 'Add Rectangle',
            id: 'add_rectangle',
            iconCss: 'e-icons e-rectangle'
        }
    ];
    const annotationData = [
        {
            id: 'lock_annotation',
            text: 'Lock Annotation'
        },
        {
            id: 'unlock_annotation',
            text: 'Unlock Annotation'
        }
    ];
    const textSelectionData = [
        {
            id: 'search_in_google',
            text: 'Search In Google'
        },
        {
            id: 'add_rectangle',
            text: 'Add Rectangle'
        }
    ];
    const formFieldsData = [
        {
            id: 'read_only_true',
            text: 'Set Read Only'
        },
        {
            id: 'read_only_false',
            text: 'Remove Read Only'
        }
    ];
    function getCustomItems(ids) {
        return ids.filter((id)=>id === 'read_only_true' || id === 'read_only_false').map((id)=>({
                text: id === 'read_only_true' ? 'Set Read Only' : 'Remove Read Only',
                id,
                iconCss: id === 'read_only_true' ? 'e-icons e-lock' : 'e-icons e-unlock'
            }));
    }
    function getMultiSelectValues(control, fallback) {
        if (!control || !control.value) {
            return fallback || [];
        }
        const value = control.value;
        return Array.isArray(value) ? value : [
            value
        ];
    }
    function getSelectedMenuIds() {
        return [
            ...getMultiSelectValues(annotationSelectObj, annotationSelectedIds),
            ...getMultiSelectValues(textSelectionSelectObj, textSelectionSelectedIds),
            ...getMultiSelectValues(formFieldsSelectObj, formFieldsSelectedIds)
        ];
    }
    function shouldShowAnnotationAction(id) {
        const isLockOption = id === 'lock_annotation';
        const signatureTypes = new Set([
            'HandWrittenSignature',
            'SignatureText',
            'SignatureImage'
        ]);
        const annotations = (viewer === null || viewer === void 0 ? void 0 : viewer.selectedItems) && viewer.selectedItems.annotations || [];
        if (!annotations.length) {
            return false;
        }
        for (const annotation of annotations){
            if (!annotation || !annotation.annotationSettings) {
                continue;
            }
            if (isLockOption && signatureTypes.has(annotation.shapeAnnotationType)) {
                continue;
            }
            const isLocked = !!annotation.annotationSettings.isLock;
            if (isLockOption ? !isLocked : isLocked) {
                return true;
            }
        }
        return false;
    }
    function shouldShowReadOnlyAction(id) {
        const setReadOnly = id === 'read_only_true';
        const fields = (viewer === null || viewer === void 0 ? void 0 : viewer.selectedItems) && viewer.selectedItems.formFields || [];
        if (!fields.length) {
            return false;
        }
        for (const field of fields){
            if (!field) {
                continue;
            }
            const isReadonly = !!(field.isReadonly !== undefined ? field.isReadonly : field.isReadOnly);
            if (setReadOnly ? !isReadonly : isReadonly) {
                return true;
            }
        }
        return false;
    }
    function applyMenuConfiguration(ids, hideDefault, showBottom) {
        if (!viewer) {
            return;
        }
        const baseItems = menuItems.filter((item)=>ids.indexOf(item.id) !== -1);
        const allItems = baseItems.concat(getCustomItems(ids));
        viewer.addCustomMenu(allItems, hideDefault, showBottom);
    }
    function textSelectionEnd(args) {
        lastTextSelectionPageNumberRef.current = args.pageNumber;
        lastTextSelectionBoundsRef.current = args.textBounds || [];
    }
    function addRectangleFromSelection() {
        if (!lastTextSelectionBoundsRef.current.length) {
            return;
        }
        const firstBound = lastTextSelectionBoundsRef.current[0];
        const lastBound = lastTextSelectionBoundsRef.current[lastTextSelectionBoundsRef.current.length - 1];
        const left = Number(firstBound.left !== undefined ? firstBound.left : firstBound.x) || 0;
        const top = Number(firstBound.top !== undefined ? firstBound.top : firstBound.y) || 0;
        let lastRight = lastBound.right;
        if (lastRight === undefined) {
            const lastX = Number(lastBound.left !== undefined ? lastBound.left : lastBound.x) || 0;
            const lastW = Number(lastBound.width) || 0;
            lastRight = lastX + lastW;
        }
        let lastBottom = lastBound.bottom;
        if (lastBottom === undefined) {
            const lastY = Number(lastBound.top !== undefined ? lastBound.top : lastBound.y) || 0;
            const lastH = Number(lastBound.height) || 0;
            lastBottom = lastY + lastH;
        }
        const right = Number(lastRight) || 0;
        const bottom = Number(lastBottom) || 0;
        viewer.annotation.addAnnotation('Rectangle', {
            offset: {
                x: left,
                y: top
            },
            pageNumber: lastTextSelectionPageNumberRef.current || viewer.currentPageNumber,
            width: Math.max(1, right - left),
            height: Math.max(1, bottom - top)
        });
    }
    function customContextMenuSelect(args) {
        switch(args.id){
            case 'search_in_google':
                {
                    const textSelectionModule = viewer.textSelectionModule;
                    if (!(textSelectionModule && textSelectionModule.isTextSelection && textSelectionModule.selectionRangeArray)) {
                        break;
                    }
                    const ranges = textSelectionModule.selectionRangeArray || [];
                    let selectedText = '';
                    for(let i = 0; i < ranges.length; i++){
                        const piece = ranges[i] && ranges[i].textContent ? ranges[i].textContent : '';
                        if (/\S/.test(piece)) {
                            selectedText += (selectedText ? ' ' : '') + piece;
                        }
                    }
                    selectedText = selectedText.trim();
                    if (selectedText) {
                        window.open('https://www.google.com/search?q=' + encodeURIComponent(selectedText), '_blank', 'noopener,noreferrer');
                    }
                    break;
                }
            case 'add_rectangle':
                addRectangleFromSelection();
                break;
            case 'lock_annotation':
                lockAnnotations(args);
                break;
            case 'unlock_annotation':
                unlockAnnotations(args);
                break;
            case 'read_only_true':
                setReadOnlyTrue(args);
                break;
            case 'read_only_false':
                setReadOnlyFalse(args);
                break;
            default:
                break;
        }
    }
    function customContextMenuBeforeOpen(args) {
        const hideDefaultChecked = (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false;
        const showCustomBottomChecked = (positionObj === null || positionObj === void 0 ? void 0 : positionObj.checked) || false;
        const customMenuOptions = document.getElementById('custom-menu-options');
        if (customMenuOptions) {
            customMenuOptions.style.display = showCustomBottomChecked ? '' : 'none';
        }
        if (!hideDefaultChecked && !showCustomBottomChecked) {
            for(let i = 0; i < args.ids.length; i++){
                const search = document.getElementById(args.ids[i]);
                if (search) {
                    search.style.display = 'none';
                }
            }
            return;
        }
        if (hideDefaultChecked && !showCustomBottomChecked) {
            viewer.contextMenuOption = 'None';
            args.cancel = true;
            return;
        }
        selectedMenuIdsRef.current = getSelectedMenuIds();
        const isTextSelected = !!(viewer.textSelectionModule && viewer.textSelectionModule.isTextSelection);
        const hasAnnotations = !!(viewer.selectedItems && viewer.selectedItems.annotations && viewer.selectedItems.annotations.length > 0);
        const hasFormFields = !!(viewer.selectedItems && viewer.selectedItems.formFields && viewer.selectedItems.formFields.length > 0);
        for(let i = 0; i < args.ids.length; i++){
            const id = args.ids[i];
            const search = document.getElementById(id);
            if (!search) {
                continue;
            }
            search.style.display = 'none';
            let shown = false;
            if (isTextSelected) {
                if (id === 'search_in_google' && textSelectionSelectedIds.indexOf('search_in_google') !== -1) {
                    shown = true;
                } else if (id === 'add_rectangle' && textSelectionSelectedIds.indexOf('add_rectangle') !== -1 && lastTextSelectionBoundsRef.current.length > 0) {
                    shown = true;
                }
            } else if (hasAnnotations) {
                if ((id === 'lock_annotation' || id === 'unlock_annotation') && annotationSelectedIds.indexOf(id) !== -1 && shouldShowAnnotationAction(id)) {
                    shown = true;
                }
            } else if (hasFormFields) {
                if ((id === 'read_only_true' || id === 'read_only_false') && formFieldsSelectedIds.indexOf(id) !== -1 && shouldShowReadOnlyAction(id)) {
                    shown = true;
                } else if (id === 'formfield properties') {
                    shown = true;
                }
            }
            if (shown) {
                search.style.display = 'block';
            }
        }
        if (hideDefaultChecked || showCustomBottomChecked) {
            viewer.contextMenuOption = 'RightClick';
        }
        applyMenuConfiguration(selectedMenuIdsRef.current, hideDefaultChecked, showCustomBottomChecked);
    }
    function setAnnotationLock(isLocked, args) {
        const annotations = viewer.selectedItems && viewer.selectedItems.annotations || [];
        const selectedKeys = new Set();
        for (const sel of annotations){
            if (!sel) {
                continue;
            }
            const key = sel.id || sel.uniqueKey;
            if (key !== undefined && key !== null && key !== '') {
                selectedKeys.add(String(key));
            }
        }
        if (!selectedKeys.size) {
            args.cancel = false;
            return;
        }
        const collection = viewer.annotationCollection || [];
        for (const item of collection){
            if (!item) {
                continue;
            }
            const id = String(item.id !== undefined && item.id !== null ? item.id : item.uniqueKey);
            if (!selectedKeys.has(id)) {
                continue;
            }
            item.annotationSettings = item.annotationSettings || {};
            item.annotationSettings.isLock = isLocked;
            item.isCommentLock = isLocked;
            viewer.annotation.editAnnotation(item);
        }
        args.cancel = false;
    }
    function lockAnnotations(args) {
        setAnnotationLock(true, args);
    }
    function unlockAnnotations(args) {
        setAnnotationLock(false, args);
    }
    function setReadOnlyTrue(args) {
        const selectedFormFields = viewer.selectedItems && viewer.selectedItems.formFields;
        if (!selectedFormFields || !selectedFormFields.length) {
            return;
        }
        for(let i = 0; i < selectedFormFields.length; i++){
            const selectedFormField = selectedFormFields[i];
            if (selectedFormField) {
                viewer.formDesignerModule.updateFormField(selectedFormField, {
                    isReadOnly: true
                });
            }
        }
        args.cancel = false;
    }
    function setReadOnlyFalse(args) {
        const selectedFormFields = viewer.selectedItems && viewer.selectedItems.formFields;
        if (!selectedFormFields || !selectedFormFields.length) {
            return;
        }
        for(let i = 0; i < selectedFormFields.length; i++){
            const selectedFormField = selectedFormFields[i];
            if (selectedFormField) {
                viewer.formDesignerModule.updateFormField(selectedFormField, {
                    isReadOnly: false
                });
            }
        }
        args.cancel = false;
    }
    function handleCategoryChange() {
        const nextAnnotationValues = getMultiSelectValues(annotationSelectObj, annotationSelectedIds);
        const nextTextSelectionValues = getMultiSelectValues(textSelectionSelectObj, textSelectionSelectedIds);
        const nextFormFieldsValues = getMultiSelectValues(formFieldsSelectObj, formFieldsSelectedIds);
        setAnnotationSelectedIds(nextAnnotationValues);
        setTextSelectionSelectedIds(nextTextSelectionValues);
        setFormFieldsSelectedIds(nextFormFieldsValues);
        if (viewer) {
            selectedMenuIdsRef.current = [
                ...nextAnnotationValues,
                ...nextTextSelectionValues,
                ...nextFormFieldsValues
            ];
            viewer.contextMenuOption = 'RightClick';
            applyMenuConfiguration(selectedMenuIdsRef.current, (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false, (positionObj === null || positionObj === void 0 ? void 0 : positionObj.checked) || false);
        }
    }
    function contextmenuHelper(_args) {
        const showCustomBottomChecked = (positionObj === null || positionObj === void 0 ? void 0 : positionObj.checked) || false;
        const hideDefaultChecked = (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false;
        setShowCategorySelects(showCustomBottomChecked);
        const customMenuOptions = document.getElementById('custom-menu-options');
        if (customMenuOptions) {
            customMenuOptions.style.display = showCustomBottomChecked ? '' : 'none';
        }
        if (!showCustomBottomChecked) {
            selectedMenuIdsRef.current = [];
            viewer.addCustomMenu([], hideDefaultChecked, false);
            viewer.contextMenuOption = hideDefaultChecked ? 'None' : 'RightClick';
            return;
        }
        viewer.contextMenuOption = 'RightClick';
        selectedMenuIdsRef.current = getSelectedMenuIds();
        applyMenuConfiguration(selectedMenuIdsRef.current, hideDefaultChecked, true);
    }
    function documentLoad() {
        if (!isInitialRenderRef.current) {
            return;
        }
        isInitialRenderRef.current = false;
        viewer.contextMenuOption = 'RightClick';
        if (positionObj === null || positionObj === void 0 ? void 0 : positionObj.checked) {
            const initialIds = getSelectedMenuIds();
            applyMenuConfiguration(initialIds, (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false, true);
        }
    }
    function applyContextMenu() {
        handleCategoryChange();
        if (!(positionObj === null || positionObj === void 0 ? void 0 : positionObj.checked)) {
            viewer.addCustomMenu([], (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false, false);
            viewer.contextMenuOption = (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) ? 'None' : 'RightClick';
            selectedMenuIdsRef.current = [];
            return;
        }
        viewer.contextMenuOption = 'RightClick';
        selectedMenuIdsRef.current = getSelectedMenuIds();
        applyMenuConfiguration(selectedMenuIdsRef.current, (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false, true);
    }
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                className: "col-lg-9 control-section pdfviewer-control-section",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .PdfViewerComponent */ .c6c, {
                    ref: (scope)=>{
                        viewer = scope;
                    },
                    id: "container",
                    documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf",
                    resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib",
                    documentLoad: documentLoad,
                    customContextMenuSelect: customContextMenuSelect,
                    customContextMenuBeforeOpen: customContextMenuBeforeOpen,
                    textSelectionEnd: textSelectionEnd,
                    style: {
                        height: '640px'
                    },
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Inject */ .y_5, {
                        services: [
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Toolbar */ .M7E,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Magnification */ .uR_,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Navigation */ .Vxl,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .LinkAnnotation */ .ULY,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .BookmarkView */ .SiV,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .ThumbnailView */ .y9l,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Print */ .aSL,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .TextSelection */ .U3g,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .TextSearch */ .iBf,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .Annotation */ .YH7,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .FormFields */ .CLM,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .FormDesigner */ .g6x,
                            _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .PageOrganizer */ .Zns
                        ]
                    })
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "col-lg-3 property-section-pdfviewer",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "pdfviewer-property-container",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("h5", {
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", {
                                children: "Properties"
                            })
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("table", {
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tbody", {
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", {
                                            className: "pdfviewer-contextmenu-checkbox-label",
                                            children: "Hide Default Context Menu"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", {
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_3__/* .CheckBoxComponent */ .$W, {
                                                ref: (scope)=>{
                                                    enableObj = scope;
                                                },
                                                id: "hide-default-context-menu",
                                                change: contextmenuHelper
                                            })
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", {
                                            className: "pdfviewer-contextmenu-checkbox-label",
                                            children: "Add Custom option at bottom"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", {
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_3__/* .CheckBoxComponent */ .$W, {
                                                ref: (scope)=>{
                                                    positionObj = scope;
                                                },
                                                id: "show-custom-menu-bottom",
                                                change: contextmenuHelper
                                            })
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("tr", {
                                    style: {
                                        display: showCategorySelects ? '' : 'none'
                                    },
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", {
                                        colSpan: 2,
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "pdfviewer-contextmenu-multiselect",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                                    className: "pdfviewer-contextmenu-label",
                                                    children: "Annotation Options:"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_4__/* .MultiSelectComponent */ .b3, {
                                                    ref: (scope)=>{
                                                        annotationSelectObj = scope;
                                                    },
                                                    id: "annotation-menu-select",
                                                    dataSource: annotationData,
                                                    fields: {
                                                        text: 'text',
                                                        value: 'id'
                                                    },
                                                    value: annotationSelectedIds,
                                                    mode: "CheckBox",
                                                    showSelectAll: false,
                                                    showDropDownIcon: true,
                                                    placeholder: "Select annotation options",
                                                    change: handleCategoryChange,
                                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_4__/* .Inject */ .y_, {
                                                        services: [
                                                            _syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_4__/* .CheckBoxSelection */ .GR
                                                        ]
                                                    })
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                                    className: "pdfviewer-contextmenu-label",
                                                    style: {
                                                        marginTop: '15px'
                                                    },
                                                    children: "Text Selection Options:"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_4__/* .MultiSelectComponent */ .b3, {
                                                    ref: (scope)=>{
                                                        textSelectionSelectObj = scope;
                                                    },
                                                    id: "text-selection-menu-select",
                                                    dataSource: textSelectionData,
                                                    fields: {
                                                        text: 'text',
                                                        value: 'id'
                                                    },
                                                    value: textSelectionSelectedIds,
                                                    mode: "CheckBox",
                                                    showSelectAll: false,
                                                    showDropDownIcon: true,
                                                    placeholder: "Select text selection options",
                                                    change: handleCategoryChange,
                                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_4__/* .Inject */ .y_, {
                                                        services: [
                                                            _syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_4__/* .CheckBoxSelection */ .GR
                                                        ]
                                                    })
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                                    className: "pdfviewer-contextmenu-label",
                                                    style: {
                                                        marginTop: '15px'
                                                    },
                                                    children: "Form Fields Options:"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_4__/* .MultiSelectComponent */ .b3, {
                                                    ref: (scope)=>{
                                                        formFieldsSelectObj = scope;
                                                    },
                                                    id: "form-fields-menu-select",
                                                    dataSource: formFieldsData,
                                                    fields: {
                                                        text: 'text',
                                                        value: 'id'
                                                    },
                                                    value: formFieldsSelectedIds,
                                                    mode: "CheckBox",
                                                    showSelectAll: false,
                                                    showDropDownIcon: true,
                                                    placeholder: "Select form fields options",
                                                    change: handleCategoryChange,
                                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_4__/* .Inject */ .y_, {
                                                        services: [
                                                            _syncfusion_ej2_react_dropdowns__WEBPACK_IMPORTED_MODULE_4__/* .CheckBoxSelection */ .GR
                                                        ]
                                                    })
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_3__/* .ButtonComponent */ .Qp, {
                                                    id: "apply-menu-btn",
                                                    cssClass: "e-primary",
                                                    content: "Customize",
                                                    onClick: applyContextMenu,
                                                    style: {
                                                        marginTop: '15px',
                                                        width: '100%'
                                                    }
                                                })
                                            ]
                                        })
                                    })
                                })
                            ]
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "Explore how to tailor context menus for PDF pages, annotations, and form fields in this sample."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "This customization empowers users to add new context menus on PDF pages, annotations, and form fields. In this sample:"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Selecting text on pages reveals a custom context menu, enabling users to search for the selected text on Google."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Annotations and Form fields can be locked directly from the context menu."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Customization is achieved using the following APIs:"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                        children: [
                                            "Customize the context menu by selectively displaying custom options, hiding existing menu items, controlled by boolean parameters in the ",
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                                children: "addCustomMenu()"
                                            }),
                                            " method."
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                        children: [
                                            "Position custom menu items either above or below existing ones, adjusting boolean parameters in the ",
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                                children: "addCustomMenu()"
                                            }),
                                            " method."
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                        children: [
                                            "Tailor the visibility of custom menu items using the ",
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                                children: "customContextMenuBeforeOpen"
                                            }),
                                            " event."
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                        children: [
                                            "Implement specific functionalities for custom options through the ",
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                                children: "customContextMenuSelect"
                                            }),
                                            " event."
                                        ]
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
                            ". Looking for the full React PDF Viewer component overview, features, pricing, and documentation? Visit the ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer",
                                children: "React PDF Viewer"
                            }),
                            " page."
                        ]
                    })
                ]
            })
        ]
    });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (CustomContextMenu);


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,8441,1684,7358], () => (__webpack_exec__(56845)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);