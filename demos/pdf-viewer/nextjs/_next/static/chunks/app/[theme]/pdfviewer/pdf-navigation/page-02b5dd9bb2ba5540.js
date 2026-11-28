(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[4235],{

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 69639:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 71673));


/***/ }),

/***/ 70321:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  iY: () => (/* reexport */ ej2_lists/* ListBase */.iY),
  vQ: () => (/* reexport */ ListViewComponent)
});

// UNUSED EXPORTS: FieldSettings, Inject, ListView, Sortable, Virtualization, classNames, cssClass, getFieldValues, moveTo

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-lists/index.js + 8 modules
var ej2_lists = __webpack_require__(37114);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-base/index.js + 6 modules
var ej2_react_base = __webpack_require__(44011);
;// ./node_modules/@syncfusion/ej2-react-lists/src/list-view/listview.component.js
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
 * Represents ListView component for React
 * ```
 * <ListViewComponent dataSource={data}/>
 * ```
 */
var ListViewComponent = /** @class */ (function (_super) {
    __extends(ListViewComponent, _super);
    function ListViewComponent(props) {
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
    ListViewComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return ListViewComponent;
}(ej2_lists/* ListView */.uO));

(0,ej2_react_base/* applyMixins */.XJ)(ListViewComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-lists/src/list-view/index.js


;// ./node_modules/@syncfusion/ej2-react-lists/src/index.js




;// ./node_modules/@syncfusion/ej2-react-lists/index.js
/**
 * index
 */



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



/***/ }),

/***/ 71673:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Page)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(31125);
/* harmony import */ var _syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(70609);
/* harmony import */ var _syncfusion_ej2_react_lists__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(70321);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(27853);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_pdf_component_css__WEBPACK_IMPORTED_MODULE_5__);
/* __next_internal_client_entry_do_not_use__ default auto */ 






function normalizeBookmarkResult(result) {
    if (!result) return [];
    const typedResult = result;
    var _typedResult_bookmarks;
    const bookmarkRoot = (_typedResult_bookmarks = typedResult.bookmarks) !== null && _typedResult_bookmarks !== void 0 ? _typedResult_bookmarks : typedResult.Bookmarks;
    var _bookmarkRoot_bookMark, _ref, _ref1, _ref2;
    const roots = (_ref2 = (_ref1 = (_ref = (_bookmarkRoot_bookMark = bookmarkRoot === null || bookmarkRoot === void 0 ? void 0 : bookmarkRoot.bookMark) !== null && _bookmarkRoot_bookMark !== void 0 ? _bookmarkRoot_bookMark : bookmarkRoot === null || bookmarkRoot === void 0 ? void 0 : bookmarkRoot.bookmark) !== null && _ref !== void 0 ? _ref : bookmarkRoot === null || bookmarkRoot === void 0 ? void 0 : bookmarkRoot.BookMark) !== null && _ref1 !== void 0 ? _ref1 : bookmarkRoot) !== null && _ref2 !== void 0 ? _ref2 : Array.isArray(result) ? result : [];
    var _typedResult_bookmarksDestination, _ref3;
    const destinationRoot = (_ref3 = (_typedResult_bookmarksDestination = typedResult.bookmarksDestination) !== null && _typedResult_bookmarksDestination !== void 0 ? _typedResult_bookmarksDestination : typedResult.BookmarksDestination) !== null && _ref3 !== void 0 ? _ref3 : {};
    var _destinationRoot_bookMarkDestination, _ref4, _ref5;
    const destinations = (_ref5 = (_ref4 = (_destinationRoot_bookMarkDestination = destinationRoot.bookMarkDestination) !== null && _destinationRoot_bookMarkDestination !== void 0 ? _destinationRoot_bookMarkDestination : destinationRoot.bookmarkDestination) !== null && _ref4 !== void 0 ? _ref4 : destinationRoot.BookMarkDestination) !== null && _ref5 !== void 0 ? _ref5 : destinationRoot;
    const flattened = [];
    function visit(nodes) {
        let depth = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
        if (!Array.isArray(nodes)) return;
        nodes.forEach((node, index)=>{
            const typedNode = node;
            var _typedNode_Id, _ref, _ref1;
            const id = (_ref1 = (_ref = (_typedNode_Id = typedNode.Id) !== null && _typedNode_Id !== void 0 ? _typedNode_Id : typedNode.id) !== null && _ref !== void 0 ? _ref : typedNode.BookmarkId) !== null && _ref1 !== void 0 ? _ref1 : index;
            var _destinations_Number, _ref2, _ref3, _ref4;
            const destination = (_ref4 = (_ref3 = (_ref2 = (_destinations_Number = destinations === null || destinations === void 0 ? void 0 : destinations[Number(id)]) !== null && _destinations_Number !== void 0 ? _destinations_Number : destinations === null || destinations === void 0 ? void 0 : destinations[id]) !== null && _ref2 !== void 0 ? _ref2 : typedNode.destination) !== null && _ref3 !== void 0 ? _ref3 : typedNode.Destination) !== null && _ref4 !== void 0 ? _ref4 : {};
            const destinationTyped = destination;
            var _destinationTyped_PageIndex, _ref5, _ref6;
            const pageIndex = (_ref6 = (_ref5 = (_destinationTyped_PageIndex = destinationTyped.PageIndex) !== null && _destinationTyped_PageIndex !== void 0 ? _destinationTyped_PageIndex : destinationTyped.pageIndex) !== null && _ref5 !== void 0 ? _ref5 : typedNode.PageIndex) !== null && _ref6 !== void 0 ? _ref6 : typedNode.pageIndex;
            var _destinationTyped_Y, _ref7, _ref8, _ref9;
            const y = (_ref9 = (_ref8 = (_ref7 = (_destinationTyped_Y = destinationTyped.Y) !== null && _destinationTyped_Y !== void 0 ? _destinationTyped_Y : destinationTyped.y) !== null && _ref7 !== void 0 ? _ref7 : typedNode.Y) !== null && _ref8 !== void 0 ? _ref8 : typedNode.y) !== null && _ref9 !== void 0 ? _ref9 : 0;
            var _typedNode_Title, _ref10, _ref11, _ref12;
            flattened.push({
                id: "".concat(depth, "-").concat(id, "-").concat(flattened.length),
                title: (_ref12 = (_ref11 = (_ref10 = (_typedNode_Title = typedNode.Title) !== null && _typedNode_Title !== void 0 ? _typedNode_Title : typedNode.title) !== null && _ref10 !== void 0 ? _ref10 : typedNode.Text) !== null && _ref11 !== void 0 ? _ref11 : typedNode.text) !== null && _ref12 !== void 0 ? _ref12 : "Bookmark ".concat(flattened.length + 1),
                pageIndex: Number(pageIndex),
                y: Number(y),
                depth
            });
            var _typedNode_Child, _ref13, _ref14;
            visit((_ref14 = (_ref13 = (_typedNode_Child = typedNode.Child) !== null && _typedNode_Child !== void 0 ? _typedNode_Child : typedNode.child) !== null && _ref13 !== void 0 ? _ref13 : typedNode.Children) !== null && _ref14 !== void 0 ? _ref14 : typedNode.children, depth + 1);
        });
    }
    visit(roots);
    const validIndices = [];
    flattened.forEach((bookmark, idx)=>{
        if (Number.isFinite(bookmark.pageIndex)) {
            validIndices.push(idx);
        }
    });
    // Group by page (ascending) so the page number ordering is strict.
    // Within the same page, keep the document order by descending Y so the
    // topmost item (smallest Y) is the LAST sibling in the group — that is,
    // reverse document order inside each page.
    validIndices.sort((a, b)=>{
        const pageDiff = flattened[a].pageIndex - flattened[b].pageIndex;
        if (pageDiff !== 0) return pageDiff;
        const yDiff = flattened[b].y - flattened[a].y; // reversed Y
        if (yDiff !== 0) return yDiff;
        return a - b; // stable tie-breaker
    });
    return validIndices.map((originalIdx)=>flattened[originalIdx]);
}
function buildBookmarkRows(bookmarks) {
    // For each page group, rebase the depth so the smallest depth on that page
    // becomes 0. This gives a fresh hierarchy per page number while still
    // preserving the relative nesting of sub-bookmarks inside a page.
    const rows = [];
    let currentPage = -1;
    let minDepthOnPage = Number.POSITIVE_INFINITY;
    bookmarks.forEach((bookmark)=>{
        if (bookmark.pageIndex !== currentPage) {
            currentPage = bookmark.pageIndex;
            minDepthOnPage = bookmark.depth;
        } else {
            if (bookmark.depth < minDepthOnPage) {
                minDepthOnPage = bookmark.depth;
            }
        }
        const displayDepth = Math.max(0, bookmark.depth - minDepthOnPage);
        rows.push({
            rowId: "bm-".concat(bookmark.id),
            pageIndex: bookmark.pageIndex,
            bookmark: {
                ...bookmark
            },
            displayDepth
        });
        // Update minDepth as we walk the document order on this page.
        if (bookmark.depth < minDepthOnPage) {
            minDepthOnPage = bookmark.depth;
        }
    });
    return rows;
}
function PageInputTemplate() {
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
        type: "text",
        id: "currentPage",
        className: "e-pv-current-page-number"
    });
}
function PageTemplate() {
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
        style: {
            margin: '0px 6px',
            fontSize: '13px',
            color: '#666'
        },
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
            id: "totalPage",
            children: "of 0"
        })
    });
}
function Page() {
    const pdfViewerRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const toolbarRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const [bookmarks, setBookmarks] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]);
    const currentPageNumberRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)('1');
    const totalPageCountRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(0);
    const matchCaseRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
    const retrieveBookmarks = ()=>{
        const viewerInstance = pdfViewerRef.current;
        if (!viewerInstance) return;
        try {
            var _viewerInstance_bookmark;
            const result = (_viewerInstance_bookmark = viewerInstance.bookmark) === null || _viewerInstance_bookmark === void 0 ? void 0 : _viewerInstance_bookmark.getBookmarks();
            const items = normalizeBookmarkResult(result);
            setBookmarks(items);
        } catch (error) {
            console.error('Error retrieving bookmarks:', error);
            setBookmarks([]);
        }
    };
    const [bookmarkRows, setBookmarkRows] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]);
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        setBookmarkRows(buildBookmarkRows(bookmarks));
    }, [
        bookmarks
    ]);
    const bookmarkTemplate = (data)=>{
        const bookmark = data.bookmark;
        return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
            className: "bookmarks-list-item",
            "data-bookmark-row-id": bookmark.id,
            style: {
                paddingLeft: "".concat(Math.max(0, data.displayDepth) * 14, "px"),
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'baseline',
                gap: '10px',
                flexWrap: 'wrap',
                paddingTop: '4px',
                paddingBottom: '4px'
            },
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
                    className: "bookmarks-page-tag",
                    style: {
                        fontWeight: 600,
                        fontSize: '12px',
                        color: 'inherit',
                        textTransform: 'none',
                        flexShrink: 0
                    },
                    children: [
                        "Page ",
                        data.pageIndex + 1
                    ]
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                    className: "e-list-content",
                    style: {
                        fontSize: '13px',
                        wordBreak: 'break-word',
                        overflowWrap: 'anywhere',
                        flex: '1 1 auto',
                        minWidth: 0
                    },
                    children: bookmark.title
                })
            ]
        });
    };
    // Delegated click handler — more reliable than inline onClick through the
    // Syncfusion ListView template, and lets us navigate to the bookmark's
    // actual Y coordinate instead of always jumping to the top of the page.
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        const listRoot = document.querySelector('#bookmark_listview');
        if (!listRoot) return;
        const handleClick = (event)=>{
            const target = event.target;
            if (!target) return;
            const item = target.closest('.bookmarks-list-item');
            if (!item) return;
            const rowId = item.getAttribute('data-bookmark-row-id');
            if (!rowId) return;
            const row = bookmarkRows.find((r)=>r.bookmark.id === rowId);
            if (!row) return;
            const viewerInstance = pdfViewerRef.current;
            if (!viewerInstance || !viewerInstance.bookmark) return;
            viewerInstance.bookmark.goToBookmark(row.bookmark.pageIndex, row.bookmark.y);
        };
        listRoot.addEventListener('click', handleClick);
        return ()=>{
            listRoot.removeEventListener('click', handleClick);
        };
    }, [
        bookmarkRows
    ]);
    const handleToolbarClick = (args)=>{
        var _args_item;
        const viewerInstance = pdfViewerRef.current;
        if (!viewerInstance) return;
        switch((_args_item = args.item) === null || _args_item === void 0 ? void 0 : _args_item.id){
            case 'first_page':
                viewerInstance.navigation.goToFirstPage();
                break;
            case 'previous_page':
                viewerInstance.navigation.goToPreviousPage();
                break;
            case 'next_page':
                viewerInstance.navigation.goToNextPage();
                break;
            case 'last_page':
                viewerInstance.navigation.goToLastPage();
                break;
            case 'open_option':
                {
                    let fileUpload = document.getElementById('fileUpload');
                    if (!fileUpload) {
                        const input = document.createElement('input');
                        input.id = 'fileUpload';
                        input.type = 'file';
                        input.accept = '.pdf';
                        input.style.display = 'none';
                        input.onchange = (e)=>{
                            const target = e.target;
                            const files = target.files;
                            if (files && files[0]) {
                                const file = files[0];
                                const reader = new FileReader();
                                reader.onload = (event)=>{
                                    var _event_target;
                                    if ((_event_target = event.target) === null || _event_target === void 0 ? void 0 : _event_target.result) {
                                        viewerInstance.documentPath = event.target.result;
                                    }
                                };
                                reader.readAsDataURL(file);
                            }
                        };
                        document.body.appendChild(input);
                        fileUpload = input;
                    }
                    fileUpload === null || fileUpload === void 0 ? void 0 : fileUpload.click();
                }
                break;
            case 'pan_tool':
                {
                    var _args_item1;
                    const selectedItem = document.getElementById(((_args_item1 = args.item) === null || _args_item1 === void 0 ? void 0 : _args_item1.id) || '');
                    const selectTool = document.getElementById('selection_tool');
                    if (selectedItem) {
                        selectedItem.classList.add('e-pv-tbar-btn', 'e-pv-select');
                    }
                    if (selectTool) {
                        selectTool.classList.remove('e-pv-select');
                    }
                    viewerInstance.interactionMode = 'Pan';
                }
                break;
            case 'selection_tool':
                {
                    var _args_item2;
                    const selectedItem = document.getElementById(((_args_item2 = args.item) === null || _args_item2 === void 0 ? void 0 : _args_item2.id) || '');
                    const panTool = document.getElementById('pan_tool');
                    if (selectedItem) {
                        selectedItem.classList.add('e-pv-tbar-btn', 'e-pv-select');
                    }
                    if (panTool) {
                        panTool.classList.remove('e-pv-select');
                    }
                    viewerInstance.interactionMode = 'TextSelection';
                }
                break;
            case 'text_search':
                {
                    const toolbar = document.getElementById('textSearchToolbar');
                    if (toolbar && toolbar.style.display === 'block') {
                        var _pdfViewerRef_current;
                        (_pdfViewerRef_current = pdfViewerRef.current) === null || _pdfViewerRef_current === void 0 ? void 0 : _pdfViewerRef_current.textSearch.cancelTextSearch();
                        const input = document.getElementById('pv_search_input');
                        if (input) input.value = '';
                        toolbar.style.display = 'none';
                    } else if (toolbar) {
                        toolbar.style.display = 'block';
                        const searchInput = document.getElementById('pv_search_input');
                        searchInput === null || searchInput === void 0 ? void 0 : searchInput.focus();
                    }
                    break;
                }
            case 'zoom_in':
                viewerInstance.magnification.zoomIn();
                break;
            case 'zoom_out':
                viewerInstance.magnification.zoomOut();
                break;
            case 'fit_page':
                viewerInstance.magnification.fitToPage();
                break;
        }
    };
    const onPageChange = ()=>{
        const viewer = pdfViewerRef.current;
        if (!viewer) return;
        currentPageNumberRef.current = viewer.currentPageNumber.toString();
        const input = document.getElementById('currentPage');
        if (input) {
            input.value = currentPageNumberRef.current;
        }
        updatePageNavigation();
    };
    const updatePageNavigation = ()=>{
        if (!pdfViewerRef.current || !toolbarRef.current) {
            return;
        }
        const currentPage = pdfViewerRef.current.currentPageNumber;
        const totalPages = pdfViewerRef.current.pageCount;
        if (currentPage === 1) {
            var _document_getElementById, _document_getElementById1, _document_getElementById2, _document_getElementById3;
            toolbarRef.current.enableItems((_document_getElementById = document.getElementById('first_page')) === null || _document_getElementById === void 0 ? void 0 : _document_getElementById.parentElement, false);
            toolbarRef.current.enableItems((_document_getElementById1 = document.getElementById('previous_page')) === null || _document_getElementById1 === void 0 ? void 0 : _document_getElementById1.parentElement, false);
            toolbarRef.current.enableItems((_document_getElementById2 = document.getElementById('next_page')) === null || _document_getElementById2 === void 0 ? void 0 : _document_getElementById2.parentElement, true);
            toolbarRef.current.enableItems((_document_getElementById3 = document.getElementById('last_page')) === null || _document_getElementById3 === void 0 ? void 0 : _document_getElementById3.parentElement, true);
        } else if (currentPage === totalPages) {
            var _document_getElementById4, _document_getElementById5, _document_getElementById6, _document_getElementById7;
            toolbarRef.current.enableItems((_document_getElementById4 = document.getElementById('first_page')) === null || _document_getElementById4 === void 0 ? void 0 : _document_getElementById4.parentElement, true);
            toolbarRef.current.enableItems((_document_getElementById5 = document.getElementById('previous_page')) === null || _document_getElementById5 === void 0 ? void 0 : _document_getElementById5.parentElement, true);
            toolbarRef.current.enableItems((_document_getElementById6 = document.getElementById('next_page')) === null || _document_getElementById6 === void 0 ? void 0 : _document_getElementById6.parentElement, false);
            toolbarRef.current.enableItems((_document_getElementById7 = document.getElementById('last_page')) === null || _document_getElementById7 === void 0 ? void 0 : _document_getElementById7.parentElement, false);
        } else {
            var _document_getElementById8, _document_getElementById9, _document_getElementById10, _document_getElementById11;
            toolbarRef.current.enableItems((_document_getElementById8 = document.getElementById('first_page')) === null || _document_getElementById8 === void 0 ? void 0 : _document_getElementById8.parentElement, true);
            toolbarRef.current.enableItems((_document_getElementById9 = document.getElementById('previous_page')) === null || _document_getElementById9 === void 0 ? void 0 : _document_getElementById9.parentElement, true);
            toolbarRef.current.enableItems((_document_getElementById10 = document.getElementById('next_page')) === null || _document_getElementById10 === void 0 ? void 0 : _document_getElementById10.parentElement, true);
            toolbarRef.current.enableItems((_document_getElementById11 = document.getElementById('last_page')) === null || _document_getElementById11 === void 0 ? void 0 : _document_getElementById11.parentElement, true);
        }
    };
    const onZoomChange = (args)=>{
        if (args.zoomValue === 10) {
            var _document_getElementById, _toolbarRef_current, _document_getElementById1, _toolbarRef_current1;
            (_toolbarRef_current = toolbarRef.current) === null || _toolbarRef_current === void 0 ? void 0 : _toolbarRef_current.enableItems((_document_getElementById = document.getElementById('zoom_in')) === null || _document_getElementById === void 0 ? void 0 : _document_getElementById.parentElement, true);
            (_toolbarRef_current1 = toolbarRef.current) === null || _toolbarRef_current1 === void 0 ? void 0 : _toolbarRef_current1.enableItems((_document_getElementById1 = document.getElementById('zoom_out')) === null || _document_getElementById1 === void 0 ? void 0 : _document_getElementById1.parentElement, false);
        } else if (args.zoomValue === 400) {
            var _document_getElementById2, _toolbarRef_current2, _document_getElementById3, _toolbarRef_current3;
            (_toolbarRef_current2 = toolbarRef.current) === null || _toolbarRef_current2 === void 0 ? void 0 : _toolbarRef_current2.enableItems((_document_getElementById2 = document.getElementById('zoom_in')) === null || _document_getElementById2 === void 0 ? void 0 : _document_getElementById2.parentElement, false);
            (_toolbarRef_current3 = toolbarRef.current) === null || _toolbarRef_current3 === void 0 ? void 0 : _toolbarRef_current3.enableItems((_document_getElementById3 = document.getElementById('zoom_out')) === null || _document_getElementById3 === void 0 ? void 0 : _document_getElementById3.parentElement, true);
        } else {
            var _document_getElementById4, _toolbarRef_current4, _document_getElementById5, _toolbarRef_current5;
            (_toolbarRef_current4 = toolbarRef.current) === null || _toolbarRef_current4 === void 0 ? void 0 : _toolbarRef_current4.enableItems((_document_getElementById4 = document.getElementById('zoom_in')) === null || _document_getElementById4 === void 0 ? void 0 : _document_getElementById4.parentElement, true);
            (_toolbarRef_current5 = toolbarRef.current) === null || _toolbarRef_current5 === void 0 ? void 0 : _toolbarRef_current5.enableItems((_document_getElementById5 = document.getElementById('zoom_out')) === null || _document_getElementById5 === void 0 ? void 0 : _document_getElementById5.parentElement, true);
        }
    };
    const documentLoad = ()=>{
        const viewer = pdfViewerRef.current;
        if (!viewer) return;
        retrieveBookmarks();
        const selectTool = document.getElementById('selection_tool');
        if (selectTool) {
            selectTool.classList.add('e-pv-tbar-btn', 'e-pv-select');
        }
        const panTool = document.getElementById('pan_tool');
        if (panTool) {
            panTool.classList.remove('e-pv-select');
        }
        totalPageCountRef.current = viewer.pageCount;
        const total = document.getElementById('totalPage');
        if (total) {
            total.textContent = "of ".concat(viewer.pageCount);
        }
        const input = document.getElementById('currentPage');
        if (input) {
            input.value = '1';
        }
        if (input && !input._pageHandlerAttached) {
            input._pageHandlerAttached = true;
            input.addEventListener('keypress', (e)=>{
                if (e.key === 'Enter' && input && pdfViewerRef.current) {
                    const pageNumber = parseInt(input.value, 10);
                    if (!isNaN(pageNumber) && pageNumber > 0 && pageNumber <= pdfViewerRef.current.pageCount) {
                        pdfViewerRef.current.navigation.goToPage(pageNumber);
                    } else {
                        input.value = pdfViewerRef.current.currentPageNumber.toString();
                    }
                }
            });
        }
        updatePageNavigation();
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "control-pane",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                className: "control-section",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    className: "pdf-navigation-container",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "pdf-navigation-left-panel",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                    className: "e-pdf-toolbar",
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ToolbarComponent */ .H_, {
                                        ref: toolbarRef,
                                        clicked: handleToolbarClick,
                                        cssClass: "e-pv-toolbar",
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemsDirective */ .G2, {
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "open_option",
                                                    prefixIcon: "e-icons e-folder",
                                                    tooltipText: "Open",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    type: "Separator",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "first_page",
                                                    prefixIcon: "e-icons e-first-page",
                                                    tooltipText: "First Page",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "previous_page",
                                                    prefixIcon: "e-icons e-chevron-left",
                                                    tooltipText: "Previous Page",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "next_page",
                                                    prefixIcon: "e-icons e-chevron-right",
                                                    tooltipText: "Next Page",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "last_page",
                                                    prefixIcon: "e-icons e-last-page",
                                                    tooltipText: "Last Page",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    type: "Separator",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    template: PageInputTemplate,
                                                    tooltipText: "Page Number",
                                                    type: "Input",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    template: PageTemplate,
                                                    align: "Left",
                                                    tooltipText: "Page Number"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    type: "Separator",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "zoom_out",
                                                    prefixIcon: "e-icons e-circle-remove",
                                                    tooltipText: "Zoom Out",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "zoom_in",
                                                    prefixIcon: "e-icons e-circle-add",
                                                    tooltipText: "Zoom In",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "fit_page",
                                                    prefixIcon: "e-icons e-pv-fit-page-icon",
                                                    tooltipText: "Fit Page",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    type: "Separator",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "selection_tool",
                                                    prefixIcon: "e-icons e-mouse-pointer",
                                                    tooltipText: "Selection",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "pan_tool",
                                                    prefixIcon: "e-icons e-pan",
                                                    tooltipText: "Pan",
                                                    align: "Left"
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_navigations__WEBPACK_IMPORTED_MODULE_3__/* .ItemDirective */ .T2, {
                                                    id: "text_search",
                                                    prefixIcon: "e-icons e-search",
                                                    tooltipText: "Search",
                                                    align: "Right"
                                                })
                                            ]
                                        })
                                    })
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                    id: "textSearchToolbar",
                                    className: "text-search-toolbar",
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        className: "e-pv-search-bar",
                                        id: "pv_search_box",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "e-pv-search-bar-elements",
                                                id: "pv_search_box_elements",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "e-input-group e-pv-search-input",
                                                        id: "pv_search_input_container",
                                                        children: [
                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                                                                className: "e-input",
                                                                id: "pv_search_input",
                                                                type: "text",
                                                                placeholder: "Find in document",
                                                                onChange: (e)=>{
                                                                    if (!e.target.value.trim()) {
                                                                        var _pdfViewerRef_current;
                                                                        (_pdfViewerRef_current = pdfViewerRef.current) === null || _pdfViewerRef_current === void 0 ? void 0 : _pdfViewerRef_current.textSearch.cancelTextSearch();
                                                                    }
                                                                },
                                                                onKeyPress: (e)=>{
                                                                    if (e.key === 'Enter') {
                                                                        const searchText = e.target.value;
                                                                        const viewerInstance = pdfViewerRef.current;
                                                                        if (viewerInstance && searchText.trim()) {
                                                                            viewerInstance.textSearch.searchText(searchText, matchCaseRef.current);
                                                                        }
                                                                    }
                                                                }
                                                            }),
                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                                className: "e-input-group-icon e-input-search-group-icon e-icons e-search",
                                                                id: "pv_search_box_icon",
                                                                onClick: ()=>{
                                                                    const input = document.getElementById('pv_search_input');
                                                                    const viewerInstance = pdfViewerRef.current;
                                                                    if (viewerInstance && input && input.value.trim()) {
                                                                        viewerInstance.textSearch.searchText(input.value, matchCaseRef.current);
                                                                    }
                                                                }
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                                        className: "e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-left",
                                                        id: "pv_prev_occurrence",
                                                        type: "button",
                                                        onClick: ()=>{
                                                            const input = document.getElementById('pv_search_input');
                                                            const viewerInstance = pdfViewerRef.current;
                                                            if (viewerInstance && input && input.value.trim()) {
                                                                viewerInstance.textSearch.searchPrevious();
                                                            }
                                                        },
                                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            className: "e-pv-icon-search e-pv-prev-search-icon",
                                                            id: "pv_prev_occurrenceIcon"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                                        className: "e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-right",
                                                        id: "pv_next_occurrence",
                                                        type: "button",
                                                        onClick: ()=>{
                                                            const input = document.getElementById('pv_search_input');
                                                            const viewerInstance = pdfViewerRef.current;
                                                            if (viewerInstance && input && input.value.trim()) {
                                                                viewerInstance.textSearch.searchNext();
                                                            }
                                                        },
                                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                            className: "e-pv-icon-search e-pv-next-search-icon",
                                                            id: "pv_next_occurrenceIcon"
                                                        })
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                className: "e-pv-match-case-container",
                                                id: "pv_match_case_container",
                                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", {
                                                        htmlFor: "pv_match_case",
                                                        children: [
                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                                                                id: "pv_match_case",
                                                                type: "checkbox",
                                                                onChange: (e)=>{
                                                                    matchCaseRef.current = e.target.checked;
                                                                }
                                                            }),
                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                                className: "e-ripple-container",
                                                                "data-ripple": "true"
                                                            }),
                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                                id: "pv_checkboxSpan",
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
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                    className: "pdf-viewer-container",
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .PdfViewerComponent */ .c6c, {
                                        ref: pdfViewerRef,
                                        id: "pdfviewer_container",
                                        height: "100%",
                                        enablePageOrganizer: false,
                                        enableNavigationToolbar: false,
                                        enableAnnotationToolbar: false,
                                        enableCommentPanel: false,
                                        enableToolbar: false,
                                        documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf",
                                        resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib",
                                        style: {
                                            height: '100%'
                                        },
                                        documentLoad: documentLoad,
                                        pageChange: onPageChange,
                                        zoomChange: onZoomChange,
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
                                                _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .FormDesigner */ .g6x
                                            ]
                                        })
                                    })
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "pdf-navigation-bookmarks-panel",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                    className: "bookmarks-header",
                                    children: "Bookmarks"
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                    className: "bookmarks-content",
                                    children: bookmarks.length > 0 ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "bookmarks-count",
                                                children: [
                                                    "Total Bookmarks: ",
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                                                        children: bookmarks.length
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                className: "bookmarks-list",
                                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_lists__WEBPACK_IMPORTED_MODULE_4__/* .ListViewComponent */ .vQ, {
                                                    id: "bookmark_listview",
                                                    dataSource: bookmarkRows,
                                                    cssClass: "bookmarks-listview",
                                                    template: bookmarkTemplate,
                                                    style: {
                                                        height: '100%'
                                                    }
                                                })
                                            })
                                        ]
                                    }) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        className: "bookmarks-empty",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                                className: "bookmarks-empty-title",
                                                children: "No bookmarks found"
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                                className: "bookmarks-empty-subtitle",
                                                children: "This PDF does not contain any navigable bookmarks."
                                            })
                                        ]
                                    })
                                })
                            ]
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "This sample demonstrates the programmatic PDF navigation features of the PDF Viewer. Bookmarks are extracted from the PDF and displayed in a custom side panel to enable direct navigation. The sample also showcases programmatic text search with automatic page navigation, programmatic zoom in/out, and enabling text interactions."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "The PDF Viewer component provides comprehensive programmatic navigation capabilities with custom toolbar implementation. This sample demonstrates:"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Programmatically retrieving bookmarks from the PDF document -",
                                    ' ',
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.bookmark.getBookmarks()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Displaying bookmarks in a custom-created side panel"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Programmatically navigating to the respective bookmark destination on click - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.bookmark.goToBookmark(pageIndex, y)"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Go to First Page - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.navigation.goToFirstPage()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Go to Previous Page -",
                                    ' ',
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
                                    "Go to Last Page - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.navigation.goToLastPage()"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Go to Page - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.navigation.goToPage(pageIndex)"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Programmatically searching text within the PDF document -",
                                    ' ',
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.textSearch.searchText(searchText, isMatchCase)"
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
                                    "Cancel Search Text -",
                                    ' ',
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.textSearch.cancelTextSearch()"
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
                                    "Text Selection -",
                                    ' ',
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.interactionMode = 'TextSelection'"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                children: [
                                    "Pan Mode - ",
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", {
                                        children: "viewer.interactionMode = 'Pan'"
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        children: [
                            "More information on the PDF Viewer programmable navigation capabilities can be found in this",
                            ' ',
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/interactive-pdf-navigation/overview",
                                children: "documentation section"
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
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,8441,1684,7358], () => (__webpack_exec__(69639)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);