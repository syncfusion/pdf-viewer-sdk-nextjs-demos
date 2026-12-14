'use client';
/**
 * Form Designer with Property Panel - React Functional Component Implementation
 * Ported from JavaScript implementation with full property panel support
 */
import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, PageOrganizer, Inject, FormDesigner,
    TextFieldSettings, RadioButtonFieldSettings, InitialFieldSettings, CheckBoxFieldSettings, SignatureFieldSettings,
    BarcodeSymbology,
    BarcodeValueFormat,
    ActionType,
    GoToAction
} from '@syncfusion/ej2-react-pdfviewer';
import { ButtonComponent, SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { AccordionComponent, AccordionItemsDirective, AccordionItemDirective } from '@syncfusion/ej2-react-navigations';
import { TextBoxComponent, NumericTextBoxComponent, ColorPickerComponent } from '@syncfusion/ej2-react-inputs';
import { DropDownListComponent, MultiSelectComponent, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import '../pdf.component.css';

// Type definitions for form field properties
interface FormFieldProperties {
    fieldType: string;
    fieldName: string;
    fieldSelected: boolean;
    fieldId: string;
    pageNumber: number;
    x: number;
    y: number;
    width: number;
    height: number;
    isRequired: boolean;
    isReadOnly: boolean;
    visibility: string;
    tooltip: string;
    defaultValue: string;
    backgroundColor: string;
    borderColor: string;
    fontFamily: string;
    fontSize: number;
    fontColor: string;
    textAlign: string;
    isChecked: boolean;
    isSelected: boolean;
    borderWidth: number;
    borderStyle: string;
    symbology: string;
    valueFormat: string;
    barcodeFields: string;
    customValue: string;
    includeFieldNames: boolean;
    caption: string;
    optionsText: string;
    buttonCaption: string;
    buttonAction: string;
    buttonActionTrigger: string;
    destinationPage: number;
    actionX: number;
    actionY: number;
    zoomValue: number;
    buttonUri: string;
    dateFormat: string;
    timeFormat: string;
}

interface FieldConfig {
    name: string;
    bounds?: { X: number; Y: number; Width: number; Height: number };
    isRequired?: boolean;
    isReadOnly?: boolean;
    isReadonly?: boolean;
    tooltip?: string;
    backgroundColor?: string;
    borderColor?: string;
    fontFamily?: string;
    fontSize?: number;
    color?: string;
    alignment?: string;
    thickness?: number;
    borderWidth?: number;
    value?: string;
    isChecked?: boolean;
    isSelected?: boolean;
    symbology?: string;
    valueFormat?: string;
    caption?: string;
    customValue?: string;
    fields?: string[];
    includeFieldNames?: boolean;
    options?: { itemName: string; itemValue: string }[];
    text?: string;
    actions?: any;
    isDateField?: boolean;
    visibility?: string;
    isPrint?: boolean;
    pageNumber?: number;
}

// Default field properties
const getDefaultFieldProperties = (): FormFieldProperties => ({
    fieldType: "Textbox",
    fieldName: "Textbox1",
    fieldSelected: false,
    fieldId: "",
    pageNumber: 1,
    x: 100,
    y: 100,
    width: 150,
    height: 24,
    isRequired: false,
    isReadOnly: false,
    visibility: "Visible",
    tooltip: "",
    defaultValue: "",
    backgroundColor: "#daeaf7ff",
    borderColor: "#000000",
    fontFamily: "Helvetica",
    fontSize: 12,
    fontColor: "#000000",
    textAlign: "Left",
    isChecked: false,
    isSelected: false,
    borderWidth: 1,
    borderStyle: "Solid",
    symbology: "PDF417",
    valueFormat: "TabDelimited",
    barcodeFields: "",
    customValue: "",
    includeFieldNames: false,
    caption: "",
    optionsText: "Option 1, Option 2",
    buttonCaption: "Submit",
    buttonAction: "None",
    buttonActionTrigger: "mouseUp",
    destinationPage: 1,
    actionX: 100,
    actionY: 100,
    zoomValue: 1,
    buttonUri: "",
    dateFormat: "m/d/yy",
    timeFormat: "HH:MM",
});

// Field type options
const fieldTypes = [
    "Textbox", "Password", "CheckBox", "RadioButton", "DropDown", "ListBox",
    "SignatureField", "InitialField", "Barcode", "ButtonField", "DateField", "TimeField"
];

const fieldTypeLabels: { [key: string]: string } = { DateField: "Date Picker", TimeField: "Time Picker" };
const barcodeSymbologies = ["PDF417", "QRCode", "DataMatrix"];
const barcodeValueFormats = ["TabDelimited", "Xml", "CustomValue"];
const buttonActionTriggers = ["mouseUp", "mouseDown", "mouseEnter", "mouseLeave", "gotFocus", "lostFocus"];
const buttonActions = ["None", "GoTo"];
const fontFamilies = ["Helvetica", "Courier", "Times New Roman", "Symbol", "ZapfDingbats"];
const textAlignments = ["Left", "Center", "Right"];
const dateFormats = [
    "m/d/yy", "m/d", "m/d/yyyy", "mm/dd/yy", "mm/dd/yyyy", "mm/yy", "mm/yyyy",
    "d-mmm", "d-mmm-yy", "d-mmm-yyyy", "dd-mmm-yy", "dd-mmm-yyyy", "yy-mm-dd",
    "yyyy-mm-dd", "mmm-yy", "mmm-yyy", "mmm-yyyy", "mmm d, yyyy", "mmmm d, yyyy",
    "m/d/yy h:MM tt", "m/d/yyyy h:MM tt", "m/d/yy HH:MM", "m/d/yyyy HH:MM"
];
const timeFormats = ["HH:MM", "h:MM tt", "HH:MM:ss", "h:MM:ss tt"];

// Property panel sections. They read the selected field from context, so the accordion
// itself is not rebuilt when a property value changes; only the field type rebuilds it.
interface PanelContextValue {
    sel: FormFieldProperties;
    setProp: (field: keyof FormFieldProperties, value: any) => void;
    pageCount: number;
    fieldNameOptions: string[];
}

const PanelContext = React.createContext<PanelContextValue | null>(null);
const usePanel = (): PanelContextValue => React.useContext(PanelContext) as PanelContextValue;

const parseFieldList = (value: string): string[] => {
    if (!value) return [];
    return value.split(",").map(item => item.trim()).filter(item => item !== "");
};

const toItems = (list: string[]) => list.map(v => ({ text: v, value: v }));
const dropFields = { text: 'text', value: 'value' };

// Which property sections apply to each field type.
const getPanelFlags = (fieldType: string) => {
    const isCheckBox = fieldType === "CheckBox";
    const isRadio = fieldType === "RadioButton";
    const isSignature = fieldType === "SignatureField" || fieldType === "InitialField";
    const isBarcode = fieldType === "Barcode";
    const isButton = fieldType === "ButtonField";
    const isList = fieldType === "DropDown" || fieldType === "ListBox";
    const isDate = fieldType === "DateField";
    const isTime = fieldType === "TimeField";
    const hasValue = !isSignature && !isBarcode && !isList && !isButton && !isCheckBox && !isRadio;
    const hasFont = !isCheckBox && !isRadio && !isBarcode && !isSignature;
    const hasAppearance = !isBarcode && !isSignature;
    const hasBehavior = !isBarcode;
    const hasContent = hasValue || isList || hasAppearance || hasFont || isDate || isTime;
    return { isCheckBox, isRadio, isSignature, isBarcode, isButton, isList, isDate, isTime, hasValue, hasFont, hasAppearance, hasBehavior, hasContent };
};

const PanelNumber = (props: { id: string; label: string; field: keyof FormFieldProperties; min: number; max: number }) => {
    const { sel, setProp } = usePanel();
    return (
        <div className="fd-field">
            <label className="fd-label" htmlFor={props.id}>{props.label}</label>
            <NumericTextBoxComponent id={props.id} width="100%" min={props.min} max={props.max} format="n0" decimals={0}
                value={sel[props.field] as number} change={(args: any) => setProp(props.field, Math.round(args.value || 0))} />
        </div>
    );
};

const PositionSection = () => (
    <div className="fd-section">
        <div className="fd-grid-2">
            <PanelNumber id="xPosition" label="X Position" field="x" min={0} max={5000} />
            <PanelNumber id="yPosition" label="Y Position" field="y" min={0} max={5000} />
        </div>
        <div className="fd-grid-2">
            <PanelNumber id="width" label="Width" field="width" min={0} max={5000} />
            <PanelNumber id="height" label="Height" field="height" min={0} max={5000} />
        </div>
    </div>
);

const BehaviorSection = () => {
    const { sel, setProp } = usePanel();
    const flags = getPanelFlags(sel.fieldType);
    return (
        <div className="fd-section">
            <div className="fd-switch-row">
                <span className="fd-switch-label">Required</span>
                <SwitchComponent id="isRequired" checked={sel.isRequired} change={(args: any) => setProp('isRequired', args.checked)} />
            </div>
            <div className="fd-switch-row">
                <span className="fd-switch-label">Read Only</span>
                <SwitchComponent id="isReadOnly" checked={sel.isReadOnly} change={(args: any) => setProp('isReadOnly', args.checked)} />
            </div>
            {flags.isCheckBox && (
                <div className="fd-switch-row">
                    <span className="fd-switch-label">Checked</span>
                    <SwitchComponent id="isChecked" checked={sel.isChecked} change={(args: any) => setProp('isChecked', args.checked)} />
                </div>
            )}
            {flags.isRadio && (
                <div className="fd-switch-row">
                    <span className="fd-switch-label">Selected</span>
                    <SwitchComponent id="isRadioSelected" checked={sel.isSelected} change={(args: any) => setProp('isSelected', args.checked)} />
                </div>
            )}
        </div>
    );
};

const ColorField = (props: { id: string; label: string; field: 'fontColor' | 'backgroundColor' | 'borderColor' }) => {
    const { sel, setProp } = usePanel();
    const pickerRef = React.useRef<ColorPickerComponent>(null);
    const color = sel[props.field] as string;
    const openPicker = () => pickerRef.current?.toggle();
    return (
        <div className="fd-field">
            <span className="fd-label">{props.label}</span>
            <div className="fd-color" role="button" tabIndex={0} aria-label={props.label + ' ' + color} onClick={openPicker}
                onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPicker(); } }}>
                <span className="fd-color-swatch" style={{ backgroundColor: color }} />
                <span className="fd-color-hex">{color && color.length === 9 ? color.slice(0, 7) : color}</span>
                <div className="fd-color-anchor">
                    <ColorPickerComponent id={props.id} ref={pickerRef} value={color} change={(args: any) => setProp(props.field, args.currentValue.hex)} />
                </div>
            </div>
        </div>
    );
};

const ContentSection = () => {
    const { sel, setProp } = usePanel();
    const flags = getPanelFlags(sel.fieldType);
    return (
        <div className="fd-section">
            {flags.hasValue && (
                <div className="fd-field">
                    <label className="fd-label" htmlFor="defaultValue">{flags.isTime ? 'Time Value' : flags.isDate ? 'Date Value' : 'Value'}</label>
                    <TextBoxComponent id="defaultValue" width="100%" value={sel.defaultValue} change={(args: any) => setProp('defaultValue', args.value ?? '')} />
                </div>
            )}
            {flags.isList && (
                <div className="fd-field">
                    <label className="fd-label" htmlFor="fieldOptions">Options (comma separated)</label>
                    <TextBoxComponent id="fieldOptions" width="100%" value={sel.optionsText} change={(args: any) => setProp('optionsText', args.value ?? '')} />
                </div>
            )}
            {flags.isDate && (
                <div className="fd-field">
                    <label className="fd-label" htmlFor="dateFormat">Date Format</label>
                    <DropDownListComponent id="dateFormat" width="100%" dataSource={toItems(dateFormats)} fields={dropFields} value={sel.dateFormat} change={(args: any) => setProp('dateFormat', args.value)} />
                </div>
            )}
            {flags.isTime && (
                <div className="fd-field">
                    <label className="fd-label" htmlFor="timeFormat">Time Format</label>
                    <DropDownListComponent id="timeFormat" width="100%" dataSource={toItems(timeFormats)} fields={dropFields} value={sel.timeFormat} change={(args: any) => setProp('timeFormat', args.value)} />
                </div>
            )}
            {flags.hasFont && (
                <>
                    <div className="fd-field">
                        <label className="fd-label" htmlFor="fontFamily">Family</label>
                        <DropDownListComponent id="fontFamily" width="100%" dataSource={toItems(fontFamilies)} fields={dropFields} value={sel.fontFamily} change={(args: any) => setProp('fontFamily', args.value)} />
                    </div>
                    <div className="fd-grid-2">
                        <div className="fd-field">
                            <label className="fd-label" htmlFor="fontSize">Size</label>
                            <NumericTextBoxComponent id="fontSize" width="100%" min={8} max={72} format="n0" decimals={0} value={sel.fontSize}
                                change={(args: any) => setProp('fontSize', Math.round(args.value || 12))} />
                        </div>
                        <ColorField id="fontColor" label="Color" field="fontColor" />
                    </div>
                    <div className="fd-field">
                        <label className="fd-label" htmlFor="textAlignment">Alignment</label>
                        <DropDownListComponent id="textAlignment" width="100%" dataSource={toItems(textAlignments)} fields={dropFields} value={sel.textAlign} change={(args: any) => setProp('textAlign', args.value)} />
                    </div>
                </>
            )}
            {flags.hasAppearance && (
                <>
                    <div className="fd-grid-2">
                        <ColorField id="bgColor" label="Background" field="backgroundColor" />
                        <ColorField id="borderColor" label="Border Color" field="borderColor" />
                    </div>
                    <div className="fd-field">
                        <label className="fd-label" htmlFor="borderWidth">Border Width</label>
                        <NumericTextBoxComponent id="borderWidth" width="100%" min={0} max={12} format="n0" decimals={0} value={sel.borderWidth}
                            change={(args: any) => setProp('borderWidth', Math.round(args.value || 0))} />
                    </div>
                </>
            )}
            <div className="fd-field">
                <label className="fd-label" htmlFor="tooltip">Tooltip</label>
                <TextBoxComponent id="tooltip" width="100%" value={sel.tooltip} change={(args: any) => setProp('tooltip', args.value ?? '')} />
            </div>
        </div>
    );
};

const BarcodeSection = () => {
    const { sel, setProp, fieldNameOptions } = usePanel();
    const isCustomBarcode = sel.valueFormat === "CustomValue";
    return (
        <div className="fd-section">
            <div className="fd-field">
                <label className="fd-label" htmlFor="barcodeSymbology">Barcode Type</label>
                <DropDownListComponent id="barcodeSymbology" width="100%" dataSource={toItems(barcodeSymbologies)} fields={dropFields} value={sel.symbology} change={(args: any) => setProp('symbology', args.value)} />
            </div>
            <div className="fd-field">
                <label className="fd-label" htmlFor="barcodeValueFormat">Value Format</label>
                <DropDownListComponent id="barcodeValueFormat" width="100%" dataSource={toItems(barcodeValueFormats)} fields={dropFields} value={sel.valueFormat} change={(args: any) => setProp('valueFormat', args.value)} />
            </div>
            <div className="fd-field">
                <label className="fd-label" htmlFor="barcodeFields">Select Fields for Calculation</label>
                <MultiSelectComponent id="barcodeFields" width="100%" placeholder="Select fields" dataSource={fieldNameOptions}
                    value={parseFieldList(sel.barcodeFields)} change={(args: any) => setProp('barcodeFields', (args.value || []).join(', '))} />
            </div>
            {isCustomBarcode && (
                <div className="fd-field">
                    <label className="fd-label" htmlFor="barcodeCustomValue">Custom Value</label>
                    <TextBoxComponent id="barcodeCustomValue" width="100%" value={sel.customValue} change={(args: any) => setProp('customValue', args.value ?? '')} />
                </div>
            )}
            <div className="fd-switch-row">
                <span className="fd-switch-label">Include Field Name</span>
                <SwitchComponent id="includeFieldNames" checked={sel.includeFieldNames} change={(args: any) => setProp('includeFieldNames', args.checked)} />
            </div>
            <div className="fd-field">
                <label className="fd-label" htmlFor="barcodeCaption">Caption</label>
                <TextBoxComponent id="barcodeCaption" width="100%" value={sel.caption} change={(args: any) => setProp('caption', args.value ?? '')} />
            </div>
        </div>
    );
};

const ButtonSection = () => {
    const { sel, setProp, pageCount } = usePanel();
    return (
        <div className="fd-section">
            <div className="fd-field">
                <label className="fd-label" htmlFor="buttonCaption">Button Caption</label>
                <TextBoxComponent id="buttonCaption" width="100%" value={sel.buttonCaption} change={(args: any) => setProp('buttonCaption', args.value ?? '')} />
            </div>
            <div className="fd-field">
                <label className="fd-label" htmlFor="buttonActionTrigger">Action Trigger</label>
                <DropDownListComponent id="buttonActionTrigger" width="100%" dataSource={toItems(buttonActionTriggers)} fields={dropFields} value={sel.buttonActionTrigger} change={(args: any) => setProp('buttonActionTrigger', args.value)} />
            </div>
            <div className="fd-field">
                <label className="fd-label" htmlFor="buttonAction">Action</label>
                <DropDownListComponent id="buttonAction" width="100%" dataSource={toItems(buttonActions)} fields={dropFields} value={sel.buttonAction} change={(args: any) => setProp('buttonAction', args.value)} />
            </div>
            {sel.buttonAction === "GoTo" && (
                <>
                    <PanelNumber id="destinationPage" label="Destination Page" field="destinationPage" min={1} max={pageCount} />
                    <div className="fd-grid-2">
                        <PanelNumber id="actionX" label="X" field="actionX" min={0} max={5000} />
                        <PanelNumber id="actionY" label="Y" field="actionY" min={0} max={5000} />
                    </div>
                    <div className="fd-field">
                        <label className="fd-label" htmlFor="zoomValue">Zoom Level</label>
                        <NumericTextBoxComponent id="zoomValue" width="100%" min={0} format="n2" value={sel.zoomValue} change={(args: any) => setProp('zoomValue', args.value || 0)} />
                    </div>
                </>
            )}
        </div>
    );
};

// Content functions are created once, so the accordion item list keeps its identity.
const contentPosition = () => <PositionSection />;
const contentBehavior = () => <BehaviorSection />;
const contentContent = () => <ContentSection />;
const contentBarcode = () => <BarcodeSection />;
const contentButton = () => <ButtonSection />;

// Rebuilt only when the field type changes, never on a property edit.
const FieldAccordion = React.memo((props: { fieldType: string; accRef: React.RefObject<AccordionComponent> }) => {
    const flags = getPanelFlags(props.fieldType);
    return (
        <AccordionComponent ref={props.accRef} expandMode="Multiple">
            <AccordionItemsDirective>
                <AccordionItemDirective header="Position & Size (px)" expanded={true} content={contentPosition} />
                <AccordionItemDirective header="Behavior" expanded={true} visible={flags.hasBehavior} content={contentBehavior} />
                <AccordionItemDirective header="Content & Appearance" expanded={true} visible={flags.hasContent} content={contentContent} />
                <AccordionItemDirective header="Barcode Settings" expanded={true} visible={flags.isBarcode} content={contentBarcode} />
                <AccordionItemDirective header="Button Action" expanded={true} visible={flags.isButton} content={contentButton} />
            </AccordionItemsDirective>
        </AccordionComponent>
    );
});
FieldAccordion.displayName = 'FieldAccordion';

const viewerStyle = { height: '100%', flex: 1 };

function FormDesignerComponent() {
    React.useEffect(() => {
        // updateSampleSection(); // Commented out as it's not available in this project
    }, []);

    const viewerRef = React.useRef<PdfViewerComponent>(null);
    const pageNumberRef = React.useRef<HTMLInputElement>(null);
    const destinationPageRef = React.useRef<HTMLInputElement>(null);
    const [selectedField, setSelectedField] = React.useState<FormFieldProperties>(getDefaultFieldProperties());
    const [originalField, setOriginalField] = React.useState<FormFieldProperties>(getDefaultFieldProperties());
    const [forceUpdate, setForceUpdate] = React.useState(0);
    const [pageCount, setPageCount] = React.useState(1);
    const accordionRef = React.useRef<AccordionComponent>(null);

    // Refs for form controls

    const triggerForceUpdate = () => setForceUpdate(prev => prev + 1);

    // Normalize field type (ported from JS)
    const normalizeFieldType = (field: any): string => {
        const type = field.formFieldAnnotationType || field.type || "Textbox";
        const script = field.actions?.format?.script || "";
        const isDate = field.isDateField === true || script.indexOf("AFDate_FormatEx") === 0 || script.indexOf("AFTime_FormatEx") === 0;

        if ((type === "Textbox" || type === "TextboxField") && isDate) {
            return script.indexOf("AFTime_FormatEx") === 0 ? "TimeField" : "DateField";
        }
        if (type === "Button") return "ButtonField";
        if (type === "Checkbox") return "CheckBox";
        if (type === "Dropdown" || type === "DropDownList" || type === "DropdownList") return "DropDown";
        if (type === "BarcodeField") return "Barcode";
        if (type === "Signature" || type === "SignatureField" || type === "HandWrittenSignature") return "SignatureField";
        if (type === "Initial" || type === "InitialField") return "InitialField";
        if (type === "Listbox" || type === "ListBoxField") return "ListBox";
        if (type === "PasswordField" || type === "Password") return "Password";
        if (type === "Radio") return "RadioButton";
        return type;
    };

    // Designer field type (ported from JS)
    const designerFieldType = (fieldType: string): any => {
        if (fieldType === "DateField" || fieldType === "TimeField") return "Textbox";
        return fieldType;
    };

    // Check if field name is generated
    const isGeneratedFieldName = (name: string): boolean => {
        return /^(Textbox|Password|CheckBox|RadioButton|DropDown|ListBox|SignatureField|InitialField|Barcode|ButtonField|DateField|TimeField)\d+$/.test(name || "");
    };
    const fieldTypeDefaults: Record<string, Partial<FormFieldProperties>> = {
        Textbox: {
            width: 150,
            height: 24,
            defaultValue: "",
            fontFamily: "Helvetica",
            fontSize: 12,
            fontColor: "#000000",
            textAlign: "Left",
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
        },
        Password: {
            width: 150,
            height: 24,
            defaultValue: "",
            fontFamily: "Helvetica",
            fontSize: 12,
            fontColor: "#000000",
            textAlign: "Left",
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
        },
        CheckBox: {
            width: 20,
            height: 20,
            isChecked: false,
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
        },
        RadioButton: {
            width: 20,
            height: 20,
            isSelected: false,
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
        },
        DropDown: {
            width: 200,
            height: 24,
            optionsText: "Option 1, Option 2",
            defaultValue: "",
            fontFamily: "Helvetica",
            fontSize: 12,
            fontColor: "#000000",
            textAlign: "Left",
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
        },
        ListBox: {
            width: 200,
            height: 66,
            optionsText: "Option 1, Option 2",
            defaultValue: "",
            fontFamily: "Helvetica",
            fontSize: 12,
            fontColor: "#000000",
            textAlign: "Left",
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
        },
        SignatureField: {
            width: 200,
            height: 63,
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
        },
        InitialField: {
            width: 200,
            height: 63,
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
        },
        Barcode: {
            width: 200,
            height: 80,
            symbology: "PDF417",
            valueFormat: "TabDelimited",
            barcodeFields: "",
            customValue: "",
            includeFieldNames: false,
            caption: "",
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
        },
        ButtonField: {
            width: 120,
            height: 32,
            buttonCaption: "Submit",
            buttonAction: "None",
            buttonActionTrigger: "mouseUp",
            destinationPage: 1,
            actionX: 100,
            actionY: 100,
            zoomValue: 1,
            buttonUri: "",
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
            fontFamily: "Helvetica",
            fontSize: 12,
            fontColor: "#000000",
            textAlign: "Center",
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
        },
        DateField: {
            width: 200,
            height: 24,
            dateFormat: "m/d/yy",
            defaultValue: "",
            fontFamily: "Helvetica",
            fontSize: 12,
            fontColor: "#000000",
            textAlign: "Left",
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
        },
        TimeField: {
            width: 200,
            height: 24,
            timeFormat: "HH:MM",
            defaultValue: "",
            fontFamily: "Helvetica",
            fontSize: 12,
            fontColor: "#000000",
            textAlign: "Left",
            backgroundColor: "#daeaf7ff",
            borderColor: "#000000",
            borderWidth: 1,
            borderStyle: "Solid",
            isRequired: false,
            isReadOnly: false,
            visibility: "Visible",
            tooltip: "",
        },
    };

    // Properties that should be preserved when changing field type
    const preservedProperties: (keyof FormFieldProperties)[] = [
        'fieldName',
        'fieldId',
        'pageNumber',
        'x',
        'y',
        'fieldSelected',
    ];

    // Helper function to get type-specific defaults
    const getFieldTypeDefaults = (fieldType: string): Partial<FormFieldProperties> => {
        return fieldTypeDefaults[fieldType] || {};
    };

    // Helper to check if field name is auto-generated
    const isGeneratedFieldNameForType = (name: string, fieldType: string): boolean => {
        const prefix = fieldType;
        const regex = new RegExp(`^${prefix}\\d+$`);
        return regex.test(name || "");
    };

    // Helper to get next field name
    const getNextFieldName = (fieldType: string, existingNames: string[]): string => {
        const prefix = fieldType;
        let maxIndex = 0;

        for (const name of existingNames) {
            if (name.startsWith(prefix)) {
                const suffix = parseInt(name.substring(prefix.length), 10);
                if (!isNaN(suffix) && suffix > maxIndex) {
                    maxIndex = suffix;
                }
            }
        }

        let candidate = prefix + (maxIndex + 1);
        let exists = true;
        while (exists) {
            exists = false;
            for (const name of existingNames) {
                if (name === candidate) {
                    exists = true;
                    maxIndex++;
                    candidate = prefix + (maxIndex + 1);
                    break;
                }
            }
        }
        return candidate;
    };
    // Get next field name
    const nextFieldName = (fieldType: string): string => {
        const prefix = fieldType || "Field";
        const collections = viewerRef.current?.formFieldCollections || [];
        let maxIndex = 0;

        for (let i = 0; i < collections.length; i++) {
            const name = collections[i].name || "";
            if (name.indexOf(prefix) === 0) {
                const suffix = parseInt(name.substring(prefix.length), 10);
                if (!isNaN(suffix) && suffix > maxIndex) {
                    maxIndex = suffix;
                }
            }
        }

        let candidate = prefix + (maxIndex + 1);
        let exists = true;
        while (exists) {
            exists = false;
            for (let j = 0; j < collections.length; j++) {
                if (collections[j].name === candidate) {
                    exists = true;
                    maxIndex++;
                    candidate = prefix + (maxIndex + 1);
                    break;
                }
            }
        }
        return candidate;
    };

    // Sync page number limit
    const syncPageNumberLimit = (): void => {
        const pageCount = viewerRef.current?.pageCount || 1;
        setPageCount(pageCount);
        if (pageNumberRef.current) {
            pageNumberRef.current.max = pageCount.toString();
        }
        if (destinationPageRef.current) {
            destinationPageRef.current.max = pageCount.toString();
        }
        if (selectedField.pageNumber > pageCount) {
            setSelectedField(prev => ({ ...prev, pageNumber: pageCount }));
            triggerForceUpdate();
        }
    };

    // Validate add field
    const isAddFieldValid = (): boolean => {
        if (!selectedField.fieldType || selectedField.fieldType === "") return false;
        if (!selectedField.fieldName || selectedField.fieldName.trim() === "") return false;
        if (!selectedField.pageNumber || selectedField.pageNumber <= 0) return false;
        if (selectedField.width <= 0) return false;
        if (selectedField.height <= 0) return false;
        return true;
    };

    // Update form field properties panel
    const updateFormFieldPropertiesPanel = (): void => {
        syncPageNumberLimit();
        triggerForceUpdate();
    };

    // Split list
    const splitList = (value: string): string[] => {
        if (!value) return [];
        return value.split(",").map(item => item.trim()).filter(item => item !== "");
    };

    // Build option list
    const buildOptionList = (value: string): { itemName: string; itemValue: string }[] => {
        const items = splitList(value);
        return items.map((item, i) => ({ itemName: item, itemValue: "item" + (i + 1) }));
    };

    // Options to text
    const optionsToText = (options: any[]): string => {
        if (!options || !options.length) return "";
        return options.map(item => item.itemName || item.itemValue || "").join(", ");
    };

    // Build button actions
    const buildButtonActions = (): any => {
        if (selectedField.buttonAction !== "GoTo") return {};
        const trigger = selectedField.buttonActionTrigger || "mouseUp";
        return {
            [trigger]: {
                action: "GoTo",
                destinationPageNumber: selectedField.destinationPage || 1,
                destinationLocation: {
                    x: selectedField.actionX || 0,
                    y: selectedField.actionY || 0
                },
                zoomValue: selectedField.zoomValue || 1
            }
        };
    };

    // Check bounds changed
    const boundsChanged = (): boolean => {
        return selectedField.x !== originalField.x ||
            selectedField.y !== originalField.y ||
            selectedField.width !== originalField.width ||
            selectedField.height !== originalField.height;
    };

    // Apply type specific config
    const applyTypeSpecificConfig = (fieldConfig: FieldConfig): void => {
        fieldConfig.pageNumber = selectedField.pageNumber;

        switch (selectedField.fieldType) {
            case "CheckBox":
                fieldConfig.isChecked = selectedField.isChecked;
                break;
            case "RadioButton":
                fieldConfig.isSelected = selectedField.isSelected;
                break;
            case "Barcode":
                fieldConfig.symbology = selectedField.symbology;
                fieldConfig.valueFormat = selectedField.valueFormat;
                fieldConfig.caption = selectedField.caption;
                if (selectedField.valueFormat === "CustomValue") {
                    fieldConfig.customValue = selectedField.customValue;
                } else {
                    fieldConfig.fields = splitList(selectedField.barcodeFields);
                    if (selectedField.valueFormat === "TabDelimited") {
                        fieldConfig.includeFieldNames = selectedField.includeFieldNames;
                    }
                }
                break;
            case "DropDown":
            case "ListBox":
                fieldConfig.options = buildOptionList(selectedField.optionsText);
                delete fieldConfig.value;
                break;
            case "ButtonField":
                fieldConfig.value = selectedField.buttonCaption || "Submit";
                fieldConfig.text = selectedField.buttonCaption || "Submit";
                fieldConfig.actions = buildButtonActions();
                break;
            case "DateField":
            case "TimeField":
                fieldConfig.isDateField = true;
                fieldConfig.color = selectedField.fontColor;
                fieldConfig.thickness = selectedField.borderWidth;
                fieldConfig.visibility = "visible";
                fieldConfig.isReadOnly = selectedField.isReadOnly;
                fieldConfig.isReadonly = selectedField.isReadOnly;
                fieldConfig.borderWidth = selectedField.borderWidth;
                fieldConfig.isPrint = true;
                const formatPattern = selectedField.fieldType === "TimeField"
                    ? (selectedField.timeFormat || "HH:MM")
                    : (selectedField.dateFormat || "m/d/yy");
                const formatName = selectedField.fieldType === "TimeField" ? "AFTime_FormatEx" : "AFDate_FormatEx";
                fieldConfig.actions = { format: { script: formatName + '("' + formatPattern + '")' } };
                break;
        }
    };

    // Event handlers
    const onFormFieldSelected = (args: any): void => {
        if (args.field) {
            const field = resolveField(args.field);
            const newSelectedField: FormFieldProperties = {
                ...selectedField,
                fieldSelected: true,
                fieldType: normalizeFieldType(field),
                fieldName: field.name,
                fieldId: field.id,
                pageNumber: field.pageNumber + 1,
                x: field.bounds.x,
                y: field.bounds.y,
                width: field.bounds.width,
                height: field.bounds.height,
                isRequired: field.isRequired,
                isReadOnly: field.isReadonly,
                tooltip: field.tooltip,
                backgroundColor: field.backgroundColor,
                borderColor: field.borderColor,
                fontFamily: field.fontFamily,
                fontSize: field.fontSize,
                fontColor: field.color,
                textAlign: field.alignment,
                borderWidth: field.thickness,
                defaultValue: field.value,
                isSelected: field.isSelected,
            };

            if (field.formFieldAnnotationType === "Checkbox") {
                newSelectedField.isChecked = field.isChecked || false;
            }
            if (field.formFieldAnnotationType === "RadioButton") {
                newSelectedField.isSelected = field.isSelected || false;
            }
            if (newSelectedField.fieldType === "Barcode") {
                newSelectedField.symbology = field.symbology || newSelectedField.symbology;
                newSelectedField.valueFormat = field.valueFormat || newSelectedField.valueFormat;
                newSelectedField.barcodeFields = (field.fields || []).join(", ");
                newSelectedField.customValue = field.customValue || "";
                newSelectedField.includeFieldNames = field.includeFieldNames === true;
                newSelectedField.caption = field.caption || "";
            }
            if (newSelectedField.fieldType === "DropDown" || newSelectedField.fieldType === "ListBox") {
                newSelectedField.optionsText = optionsToText(field.options);
            }
            if (newSelectedField.fieldType === "ButtonField") {
                newSelectedField.buttonCaption = field.value || field.text || newSelectedField.buttonCaption;
                readButtonSettings(field, newSelectedField);
            }
            if (newSelectedField.fieldType === "DateField" || newSelectedField.fieldType === "TimeField") {
                const datePattern = readFormatPattern(formatScriptFrom(collectionField(field)) || formatScriptFrom(field));
                if (newSelectedField.fieldType === "TimeField") {
                    newSelectedField.timeFormat = datePattern || "HH:MM";
                } else {
                    newSelectedField.dateFormat = datePattern || "m/d/yy";
                }
            }

            // Store original values
            setOriginalField({ ...newSelectedField });
            setSelectedField(newSelectedField);
            updateFormFieldPropertiesPanel();
        }
    };

    // The select event only carries basic properties. Barcode settings live on the formFieldCollections
    // entry (matched by id) and the date/time format script lives on the viewer's field object.
    const resolveField = (field: any): any => {
        const resolved = { ...field };
        const entry = collectionField(field);
        if (entry) {
            ["symbology", "valueFormat", "caption", "fields", "includeFieldNames", "customValue"].forEach(key => {
                if (entry[key] !== undefined) resolved[key] = entry[key];
            });
            if (entry.options && !resolved.options) resolved.options = entry.options;
        }
        const live = (viewerRef.current as any)?.nameTable?.[field.id];
        if (live) {
            if (live.isDateField !== undefined) resolved.isDateField = live.isDateField;
            if (live.actions) resolved.actions = live.actions;
        }
        return resolved;
    };

    const formatScriptFrom = (source: any): string => {
        if (!source || !source.actions || !source.actions.format) return "";
        return source.actions.format.script || "";
    };

    const readFormatPattern = (script: string): string => {
        const match = /FormatEx\("([^"]*)"\)/.exec(script || "");
        return match ? match[1] : "";
    };

    const collectionField = (field: any): any => {
        const collections = viewerRef.current?.formFieldCollections || [];
        for (let i = 0; i < collections.length; i++) {
            const item = collections[i];
            if (!item) continue;
            if ((field.id && item.id === field.id) || (field.name && item.name === field.name)) {
                return item;
            }
        }
        return null;
    };

    const readButtonSettings = (field: any, newSelectedField: FormFieldProperties): void => {
        const source = collectionField(field);
        const actions = (source && source.actions) || field.actions || {};
        const keys = ["mouseUp", "mouseDown", "mouseEnter", "mouseLeave", "gotFocus", "lostFocus"];
        let chosen = "mouseUp";
        for (let i = 0; i < keys.length; i++) {
            if (actions[keys[i]] && actions[keys[i]].action) {
                chosen = keys[i];
                break;
            }
        }
        const action = actions[chosen] || {};
        const actionName = action.action ? action.action.toString() : "None";
        newSelectedField.buttonActionTrigger = chosen;
        newSelectedField.buttonAction = actionName === "GoTo" ? "GoTo" : "None";
        newSelectedField.destinationPage = action.destinationPageNumber || 1;
        newSelectedField.actionX = action.destinationLocation ? action.destinationLocation.x : 100;
        newSelectedField.actionY = action.destinationLocation ? action.destinationLocation.y : 100;
        newSelectedField.zoomValue = action.zoomValue || 1;
    };

    const onFormFieldUnSelected = (args: any): void => {
        setSelectedField(prev => ({ ...prev, fieldSelected: false }));
        updateFormFieldPropertiesPanel();
    };

    const onFormFieldPropertyChanged = (args: any): void => {
        updateFormFieldPropertiesPanel();
    };

    // Document load handler
    const documentLoaded = (args: any): void => {
        if (args.documentName === 'form-designer-v1.pdf') {
            viewerRef.current?.formDesignerModule.addFormField('Textbox', {
                name: 'First Name',
                bounds: { X: 146, Y: 229, Width: 150, Height: 24 },
            });
            viewerRef.current?.formDesignerModule.addFormField('Textbox', {
                name: 'Middle Name',
                bounds: { X: 338, Y: 229, Width: 150, Height: 24 },
            });
            viewerRef.current?.formDesignerModule.addFormField('Textbox', {
                name: 'Last Name',
                bounds: { X: 530, Y: 229, Width: 150, Height: 24 },
            });
            viewerRef.current?.formDesignerModule.addFormField('RadioButton', {
                bounds: { X: 148, Y: 289, Width: 18, Height: 18 },
                name: 'Gender',
                isSelected: false,
            });
            viewerRef.current?.formDesignerModule.addFormField('RadioButton', {
                bounds: { X: 292, Y: 289, Width: 18, Height: 18 },
                name: 'Gender',
                isSelected: false,
            });
            viewerRef.current?.formDesignerModule.addFormField('Textbox', {
                name: 'Date of Birth',
                bounds: { X: 146, Y: 325, Width: 200, Height: 24 },
                pageNumber: 1,
                isDateField: true,
                actions: {
                    format: { script: 'AFDate_FormatEx("mm/dd/yyyy")' },
                },
            });
            viewerRef.current?.formDesignerModule.addFormField('InitialField', {
                name: 'Agree',
                bounds: { X: 148, Y: 408, Width: 200, Height: 43 },
            });
            viewerRef.current?.formDesignerModule.addFormField('InitialField', {
                name: 'Do Not Agree',
                bounds: { X: 148, Y: 466, Width: 200, Height: 43 },
            });
            viewerRef.current?.formDesignerModule.addFormField('CheckBox', {
                name: 'Text Message',
                bounds: { X: 56, Y: 664, Width: 20, Height: 20 },
                isChecked: false,
            });
            viewerRef.current?.formDesignerModule.addFormField('CheckBox', {
                name: 'Email',
                bounds: { X: 242, Y: 664, Width: 20, Height: 20 },
                isChecked: false,
            });
            viewerRef.current?.formDesignerModule.addFormField('CheckBox', {
                name: 'Appointment Reminder',
                bounds: { X: 56, Y: 740, Width: 20, Height: 20 },
                isChecked: false,
            });
            viewerRef.current?.formDesignerModule.addFormField('CheckBox', {
                name: 'Request for Customerservice',
                bounds: { X: 56, Y: 778, Width: 20, Height: 20 },
                isChecked: false,
            });
            viewerRef.current?.formDesignerModule.addFormField('CheckBox', {
                name: 'Information Billing',
                bounds: { X: 290, Y: 740, Width: 20, Height: 20 },
                isChecked: false,
            });
            viewerRef.current?.formDesignerModule.addFormField('Textbox', {
                name: 'My Email',
                bounds: { X: 146, Y: 850, Width: 200, Height: 24 },
            });
            viewerRef.current?.formDesignerModule.addFormField('Textbox', {
                name: 'My Phone',
                bounds: { X: 482, Y: 850, Width: 200, Height: 24 },
            });
            viewerRef.current?.formDesignerModule.addFormField('SignatureField', {
                name: 'Sign',
                bounds: { X: 57, Y: 923, Width: 200, Height: 43 },
            });
            viewerRef.current?.formDesignerModule.addFormField('Textbox', {
                name: 'Date of Signature',
                bounds: { X: 500, Y: 890, Width: 200, Height: 24 },
                pageNumber: 1,
                isDateField: true,
                actions: {
                    format: { script: 'AFDate_FormatEx("mm/dd/yyyy")' },
                },
            });

            viewerRef.current?.formDesignerModule.addFormField('Barcode', {
                name: 'Contact Details',
                bounds: { X: 200, Y: 980, Width: 140, Height: 70 },
                pageNumber: 1,
                fields: ['My Email', 'My Phone'],
                caption: 'Contact Details',
                symbology: BarcodeSymbology.QRCode,
                valueFormat: BarcodeValueFormat.TabDelimited,
                tooltip: 'Scan to view the Contact Details',
            });
            viewerRef.current?.formDesignerModule.addFormField('ButtonField', {
                name: 'Scroll to Top',
                pageNumber: 1,
                bounds: { X: 650, Y: 990, Width: 120, Height: 32 },
                value: 'Scroll to Top',
                text: 'Scroll to Top',
                tooltip: 'Scroll to Top',
                actions: {
                    mouseUp: {
                        action: ActionType.GoTo,
                        destinationPageNumber: 1,
                        destinationLocation: { x: 100, y: 100 },
                        zoomValue: 1,
                    } as GoToAction
                },
            });
        }
        syncPageNumberLimit();
    };

    // Validate form fields
    const validateFormFields = (args: any): void => {
        let errorMessage = "Required Field(s): ";
        const forms = viewerRef.current?.formFieldCollections || [];
        let flag = false;
        let radioGroupName = "";

        for (let i = 0; i < forms.length; i++) {
            let text = "";
            if (forms[i].isRequired === true) {
                if (forms[i].type.toString() === "Checkbox" && forms[i].isChecked === false) {
                    text = forms[i].name;
                } else if (forms[i].type === "RadioButton" && flag === false) {
                    radioGroupName = forms[i].name;
                    if (forms[i].isSelected === true) flag = true;
                } else if (forms[i].type.toString() !== "Checkbox" && forms[i].type !== "RadioButton" && forms[i].value === "") {
                    text = forms[i].name;
                }
                if (text !== "") {
                    if (errorMessage === "Required Field(s): ") {
                        errorMessage += text;
                    } else {
                        errorMessage += ", " + text;
                    }
                }
            }
        }
        if (!flag && radioGroupName !== "") {
            if (errorMessage === "Required Field(s): ") errorMessage += radioGroupName;
            else errorMessage += ", " + radioGroupName;
        }
        if (errorMessage !== "Required Field(s): ") {
            viewerRef.current?.showNotificationPopup(errorMessage);
        }
    };

    // Add field handler
    const handleAddField = (): void => {
        if (!viewerRef.current) return;

        const fieldConfig: any = {
            name: selectedField.fieldName,
            bounds: {
                X: selectedField.x,
                Y: selectedField.y,
                Width: selectedField.width,
                Height: selectedField.height
            },
            isRequired: selectedField.isRequired,
            isReadOnly: selectedField.isReadOnly,
            isReadonly: selectedField.isReadOnly,
            tooltip: selectedField.tooltip,
            backgroundColor: selectedField.backgroundColor,
            borderColor: selectedField.borderColor,
            fontFamily: selectedField.fontFamily,
            fontSize: selectedField.fontSize,
            color: selectedField.fontColor,
            alignment: selectedField.textAlign,
            thickness: selectedField.borderWidth,
            borderWidth: selectedField.borderWidth
        };

        if (selectedField.defaultValue) {
            fieldConfig.value = selectedField.defaultValue;
        }

        applyTypeSpecificConfig(fieldConfig);
        viewerRef.current.formDesignerModule.addFormField(designerFieldType(selectedField.fieldType), fieldConfig);
        setSelectedField(prev => ({ ...prev, fieldName: nextFieldName(prev.fieldType) }));
        triggerForceUpdate();
    };

    // Update field handler
    const handleUpdateField = (): void => {
        if (!viewerRef.current || !selectedField.fieldId) return;

        const fieldConfig: any = {
            name: selectedField.fieldName,
            isRequired: selectedField.isRequired,
            isReadOnly: selectedField.isReadOnly,
            isReadonly: selectedField.isReadOnly,
            tooltip: selectedField.tooltip,
            backgroundColor: selectedField.backgroundColor,
            borderColor: selectedField.borderColor,
            fontFamily: selectedField.fontFamily,
            fontSize: selectedField.fontSize,
            color: selectedField.fontColor,
            alignment: selectedField.textAlign,
            thickness: selectedField.borderWidth,
            borderWidth: selectedField.borderWidth
        };

        if (selectedField.defaultValue) {
            fieldConfig.value = selectedField.defaultValue;
        }

        if (boundsChanged()) {
            fieldConfig.bounds = {
                X: selectedField.x,
                Y: selectedField.y,
                Width: selectedField.width,
                Height: selectedField.height
            };
        }

        applyTypeSpecificConfig(fieldConfig);
        viewerRef.current.formDesignerModule.updateFormField(selectedField.fieldId, fieldConfig);
    };

    // Reset handler
    const handleReset = (): void => {
        const defaults = getDefaultFieldProperties();
        setSelectedField({ ...defaults, fieldName: nextFieldName(defaults.fieldType) });
        setOriginalField({ ...defaults, fieldName: nextFieldName(defaults.fieldType) });
        syncPageNumberLimit();
        updateFormFieldPropertiesPanel();
    };

    // Input change handlers
    const handleFieldTypeChange = (value: string): void => {
        setSelectedField(prev => {
            const existingNames = (viewerRef.current?.formFieldCollections || [])
                .map((f: any) => f.name)
                .filter((name: string) => name && name !== prev.fieldName);

            const typeDefaults = getFieldTypeDefaults(value);

            const shouldGenerateName = !prev.fieldSelected || isGeneratedFieldNameForType(prev.fieldName, prev.fieldType);
            const newFieldName = shouldGenerateName
                ? getNextFieldName(value, existingNames)
                : prev.fieldName;

            const newField: FormFieldProperties = {
                ...getDefaultFieldProperties(),
                ...typeDefaults,
                fieldType: value,
                fieldName: newFieldName,
                fieldId: prev.fieldId,
                pageNumber: prev.pageNumber,
                fieldSelected: prev.fieldSelected,
            };

            return newField;
        });
        triggerForceUpdate();
    };

    // Panel values shared with the sections.
    const sel = selectedField;
    const pageCountValue = pageCount;
    const fieldNameOptions = (viewerRef.current?.formFieldCollections || [])
        .filter((f: any) => f.type !== "Barcode" && f.name && f.name !== selectedField.fieldName)
        .map((f: any) => f.name);
    const fieldTypeItems = fieldTypes.map(t => ({ text: fieldTypeLabels[t] || t, value: t }));
    // Expand every section when the field type changes, so a newly shown section opens by default.
    React.useEffect(() => {
        const accordion = accordionRef.current;
        if (!accordion) return;
        for (let i = 0; i < 5; i++) {
            accordion.expandItem(true, i);
        }
    }, [selectedField.fieldType]);

    // Sets one property from a Syncfusion control value.
    const setProp = (field: keyof FormFieldProperties, value: any): void => {
        setSelectedField(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div>
            <div className='control-section'>
                <div className="content-wrapper">
                    {/* PDF Viewer */}
                    <div className="pdfviewer-control-section">
                        <PdfViewerComponent
                            id="container"
                            ref={viewerRef}
                            documentPath="https://cdn.syncfusion.com/content/pdf/form-designer-v1.pdf"
                            resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib"
                            documentLoad={documentLoaded}
                            validateFormFields={validateFormFields}
                            enableFormFieldsValidation={true}
                            showNotificationDialog={false}
                            isFormDesignerToolbarVisible={true}
                            formFieldSelect={onFormFieldSelected}
                            formFieldUnselect={onFormFieldUnSelected}
                            formFieldMove={onFormFieldPropertyChanged}
                            formFieldResize={onFormFieldPropertyChanged}
                            style={viewerStyle}>
                            <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer]} />
                        </PdfViewerComponent>
                    </div>

                    {/* Property Panel - uses CSS variables for theming */}
                    <div className="fd-property-section">
                        <div className="fd-property-panel-header">
                            <span style={{ fontWeight: 600 }}>Properties</span>
                            <ButtonComponent cssClass="e-flat e-icon-btn" id="resetButton" onClick={handleReset} title="Reset" isPrimary={false}>
                                <span className="e-icons e-refresh e-btn-icon"></span>
                            </ButtonComponent>
                        </div>

                        <PanelContext.Provider value={{ sel, setProp: setProp, pageCount: pageCountValue, fieldNameOptions }}>
                            <div className="fd-panel">
                                <div className="fd-field">
                                    <label className="fd-label" htmlFor="fieldType">Field Type</label>
                                    <DropDownListComponent id="fieldType" width="100%" dataSource={fieldTypeItems} fields={dropFields} value={sel.fieldType} change={(args: DropDownChangeEventArgs) => handleFieldTypeChange(args.value as string)} />
                                </div>
                                <div className="fd-field">
                                    <label className="fd-label" htmlFor="fieldName">Field Name</label>
                                    <TextBoxComponent id="fieldName" width="100%" value={sel.fieldName} change={(args: any) => setProp('fieldName', args.value ?? '')} />
                                </div>
                                <div className="fd-field">
                                    <label className="fd-label" htmlFor="pageNumber">Page Number</label>
                                    <NumericTextBoxComponent id="pageNumber" width="100%" min={1} max={pageCountValue} format="n0" decimals={0} value={sel.pageNumber}
                                        change={(args: any) => setProp('pageNumber', Math.min(Math.max(Math.round(args.value || 1), 1), pageCountValue))} />
                                </div>
                                <div className="fd-accordion">
                                    <FieldAccordion fieldType={sel.fieldType} accRef={accordionRef} />
                                </div>
                            </div>
                        </PanelContext.Provider>

                        <div className="fd-property-panel-footer" id="pv-property-footer">
                            <div className="fd-button-section" style={{ display: 'flex', gap: '8px' }}>
                                <button
                                    id="addFieldButton"
                                    className="e-btn e-lib e-primary fd-footer-btn"
                                    onClick={handleAddField}
                                    disabled={!isAddFieldValid()}>
                                    Add Field
                                </button>
                                <button
                                    id="updateFieldButton"
                                    className="e-btn e-lib fd-footer-btn"
                                    onClick={handleUpdateField}
                                    disabled={!selectedField.fieldSelected}>
                                    Update Field
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div id="action-description">
                <p>This sample demonstrates the creation and customization of the supported Form fields in the PDF Viewer such as Textbox, Password, Checkbox, Radio Button, Drop Down, List box, Signature, Initial, Barcode, Button, Date Picker, and Time Picker. Form fields can be created programmatically or interactively through the Form Designer mode, with full control over appearance and behavior through the property panel.</p>
            </div>
            <div id="description">
                <p>This sample demonstrates creating and customizing supported form fields in the PDF Viewer form designer mode. Fields can be added programmatically or interactively, and all properties can be customized through the intuitive property panel.</p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Create form fields programmatically using <code>addFormField</code></li>
                    <li>Update existing fields using <code>updateFormField</code></li>
                    <li>Delete form fields using <code>deleteFormField</code></li>
                    <li>Support for Textbox, Password, Checkbox, Radio Button, Dropdown, List Box, Signature, Initial, Barcode, Button, Date Picker, and Time Picker fields</li>
                    <li>Interactive form field creation through the Form Designer toolbar</li>
                    <li>Customize appearance: background color, border color, border width</li>
                    <li>Customize font: family, size, color, alignment</li>
                    <li>Set field behavior: required, read-only, tooltip, default value</li>
                    <li>Real-time property updates on field selection</li>
                </ul>
            </div>
        </div>
    );
}
export default FormDesignerComponent;
