'use client';
/**
 * Default PDF Viewer sample
 */
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, Inject
} from '@syncfusion/ej2-react-pdfviewer';
import '../pdf.component.css';
import { isLocked } from '@syncfusion/ej2/spreadsheet';
import { showTooltip } from '@syncfusion/ej2/charts';

function ReadOnly() {
    
    let viewer: PdfViewerComponent;
    return (<div>
        <div className='control-section'>
            {/* Render the PDF Viewer */}
            <PdfViewerComponent ref={(scope) => { viewer = scope; }} id="container" documentPath="https://cdn.syncfusion.com/content/pdf/restricted-formfield.pdf" 
            resourceUrl = "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib"
            created={created} documentLoad={documentLoaded}
            enableStickyNotesAnnotation={false} enablePageOrganizer={false} style={{ 'height': '640px' }} annotationSettings={{isLock : true}}  >
                <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner]} />

            </PdfViewerComponent>
            
        </div>
        <div id="action-description">
            <p>The sample showcases the PDF viewer operating in a read-only mode, which restricts the ability to make changes to annotations and form fields.</p>
        </div>
        <div id="description">      
            <p>
                More information on the PDF Viewer instantiation can be found in this <a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started">
                    documentation section
                </a>.
            </p>
        </div>
    </div>
    );

    function created() {
        viewer.contextMenuOption = "None";
        viewer.toolbarSettings = {
            showTooltip: true, toolbarItems: ['OpenOption', 'PageNavigationTool', 'MagnificationTool', 'PanTool', 'PrintOption']
        };
        viewer.dataBind();
    }
    function documentLoaded(){
    var viewer=(document.getElementById('container')as any).ej2_instances[0];
    var formField = viewer.retrieveFormFields();
    for (var x = 0; x < formField.length; x++) {
        viewer.formDesignerModule.updateFormField(viewer.formFieldCollections[x], {
            isReadOnly: true,
        });
    }
}
}

export default ReadOnly;