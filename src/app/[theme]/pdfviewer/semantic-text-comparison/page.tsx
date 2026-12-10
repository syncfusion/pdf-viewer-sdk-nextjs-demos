"use client";
/**
 * Semantic Text Comparison sample using PdfComparerComponent - Functional Component
 */
import * as React from 'react';
import { PdfComparerComponent, TextComparisonOptions } from '@syncfusion/ej2-react-pdfviewer';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { UploaderComponent } from '@syncfusion/ej2-react-inputs';
import '../pdf.component.css';

const PdfUploaderControl = React.memo(function PdfUploaderControl({ id, title, uploaderRef, dropAreaRef, onFileSelected }: {
    id: string;
    title: string;
    uploaderRef: React.RefObject<UploaderComponent | null>;
    dropAreaRef: React.RefObject<HTMLDivElement | null>;
    onFileSelected: (file: File) => void;
}) {
    React.useEffect(() => {
        const uploader = uploaderRef.current;
        const dropArea = dropAreaRef.current;

        if (uploader && dropArea) {
            uploader.dropArea = dropArea;
        }
    }, [uploaderRef, dropAreaRef]);
    const handleSelected = (args: any): void => {
        const selectedFile = args.filesData?.[0]?.rawFile as File | undefined;
        if (!selectedFile) {
            return;
        }
        onFileSelected(selectedFile);
    };
    return (
        <>
            <div className="text-comparison-uploader-top-row">
                <button className="text-comparison-file-button e-css e-btn" type="button" onClick={() => uploaderRef.current?.element.click()}>
                    Choose file
                </button>
                <span className="text-comparison-uploader-title">{title}</span>
            </div>
            <UploaderComponent id={id} ref={uploaderRef} cssClass="text-comparison-file-input" multiple={false} allowedExtensions=".pdf" selected={handleSelected} />
        </>
    );
});
function SemanticTextComparison() {
    /*
     * EJ2 component references.
     *
     * These references remain stable across React renders.
     */
    const pdfComparerRef = React.useRef<PdfComparerComponent | null>(null);
    const originalUploaderRef = React.useRef<UploaderComponent | null>(null);
    const modifiedUploaderRef = React.useRef<UploaderComponent | null>(null);
    /*
     * Independent drop-area references.
     */
    const originalDropAreaRef = React.useRef<HTMLDivElement | null>(null);
    const modifiedDropAreaRef = React.useRef<HTMLDivElement | null>(null);
    /*
     * React state is used only by the custom filename UI and file comparison.
     *
     * The actual EJ2 Uploader component does not receive
     * either of these values as props.
     */
    const [originalFile, setOriginalFile] = React.useState<File | null>(null);
    const [modifiedFile, setModifiedFile] = React.useState<File | null>(null);
    const [showUploaders, setShowUploaders] = React.useState<boolean>(false);
    const [originalFilePath, setOriginalFilePath] = React.useState<string>('https://cdn.syncfusion.com/content/pdf/original-document.pdf');
    const [modifiedFilePath, setModifiedFilePath] = React.useState<string>('https://cdn.syncfusion.com/content/pdf/modified-document.pdf');
    const compareOriginalPath = 'https://cdn.syncfusion.com/content/pdf/original-document.pdf';
    const compareModifiedPath = 'https://cdn.syncfusion.com/content/pdf/modified-document.pdf';
    const temporaryUrlsRef = React.useRef<string[]>([]);
    const comparisonOptions: TextComparisonOptions = {
        beforeColor: '#FF0000',
        afterColor: '#00FF00',
        beforeColorOpacity: 0.4,
        afterColorOpacity: 0.4,
        enableHighlights: true
    } as TextComparisonOptions;
    /*
     * Cleanup temporary file URLs on unmount.
     */
    React.useEffect(() => {
        return () => {
            temporaryUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
            temporaryUrlsRef.current = [];
        };
    }, []);
    /*
     * File selection callbacks are stable so that the
     * memoized PdfUploaderControl is not unnecessarily
     * re-rendered.
     */
    const handleOriginalSelected = React.useCallback((file: File): void => {
        // Validate that the file is a PDF
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            alert('Please select a valid PDF file.');
            originalUploaderRef.current?.clearAll();
            return;
        }
        setOriginalFile(file);
        // Create a file URL for the uploaded file
        const fileUrl = URL.createObjectURL(file);
        temporaryUrlsRef.current.push(fileUrl);
        setOriginalFilePath(fileUrl);
    }, []);
    const handleModifiedSelected = React.useCallback((file: File): void => {
        // Validate that the file is a PDF
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            alert('Please select a valid PDF file.');
            modifiedUploaderRef.current?.clearAll();
            return;
        }
        setModifiedFile(file);
        // Create a file URL for the uploaded file
        const fileUrl = URL.createObjectURL(file);
        temporaryUrlsRef.current.push(fileUrl);
        setModifiedFilePath(fileUrl);
    }, []);
    /*
     * Remove Original Document.
     */
    const removeOriginalFile = React.useCallback((): void => {
        const uploader = originalUploaderRef.current;
        if (uploader) {
            /*
             * Clear EJ2 Uploader's internal file data.
             */
            uploader.clearAll();
        }
        /*
         * Clear only our custom UI state.
         *
         * PdfUploaderControl does not depend on this state,
         * so the EJ2 component itself remains isolated.
         */
        setOriginalFile(null);
        setOriginalFilePath('https://cdn.syncfusion.com/content/pdf/original-document.pdf');
    }, []);
    /*
     * Remove Modified Document.
     */
    const removeModifiedFile = React.useCallback((): void => {
        const uploader = modifiedUploaderRef.current;
        if (uploader) {
            uploader.clearAll();
        }
        setModifiedFile(null);
        setModifiedFilePath('https://cdn.syncfusion.com/content/pdf/modified-document.pdf');
    }, []);
    const handleCompare = React.useCallback(async (): Promise<void> => {
        if (!originalFile || !modifiedFile) {
            alert('Please select both Original and Modified PDF files before comparing.');
            return;
        }
        try {
            setShowUploaders(false);
            // Call compare() method on the existing PdfComparer instance
            if (pdfComparerRef.current) {
                (pdfComparerRef.current as any).compare?.(originalFilePath, modifiedFilePath);
            }
        } catch (error) {
            console.error('Error comparing documents:', error);
            alert('Error comparing the PDF documents. Please try again.');
        }
    }, [originalFile, modifiedFile, originalFilePath, modifiedFilePath]);
    const closeUploaders = React.useCallback((): void => {
        setShowUploaders(false);
    }, []);
    return (
        <div>
            <div className={`control-section text-comparison${showUploaders ? ' mobile-uploaders-open' : ''}`}>
                <ButtonComponent cssClass="text-comparison-mobile-upload-btn e-css e-btn" iconCss="e-icons e-upload e-icons e-upload-1" onClick={() => setShowUploaders(true)}>
                    Upload files
                </ButtonComponent>
                {/* File Uploaders Section */}
                <div className="text-comparison-uploaders-section">
                    <div className="text-comparison-mobile-upload-header">
                        <ButtonComponent cssClass="text-comparison-mobile-close-btn" iconCss="e-icons e-close" aria-label="Close file uploaders" onClick={closeUploaders}/>
                        <span>Upload files</span>
                    </div>
                    {/* Original PDF Uploader */}
                    <div className="text-comparison-uploader" ref={originalDropAreaRef}>
                        <PdfUploaderControl id="original-pdf-uploader" title="Original Document" uploaderRef={originalUploaderRef} dropAreaRef={originalDropAreaRef} onFileSelected={handleOriginalSelected} />
                        <div className="text-comparison-uploader-file-row">
                            <span className="text-comparison-uploader-filename">
                                {originalFile ? `${originalFile.name} (${Math.round(originalFile.size / 1024)} KB)` : 'Supported document: PDF'}
                            </span>
                            {originalFile && (
                                <button className="text-comparison-remove-btn" type="button" onClick={removeOriginalFile} aria-label="Remove original PDF" title="Remove file">
                                    <span className="e-icons e-trash" />
                                </button>
                            )}
                        </div>
                    </div>
                    {/* Modified PDF Uploader */}
                    <div className="text-comparison-uploader" ref={modifiedDropAreaRef}>
                        <PdfUploaderControl id="modified-pdf-uploader" title="Modified Document" uploaderRef={modifiedUploaderRef} dropAreaRef={modifiedDropAreaRef} onFileSelected={handleModifiedSelected} />
                        <div className="text-comparison-uploader-file-row">
                            <span className="text-comparison-uploader-filename">
                                {modifiedFile ? `${modifiedFile.name} (${Math.round(modifiedFile.size / 1024)} KB)` : 'Supported document: PDF'}
                            </span>
                            {modifiedFile && (
                                <button className="text-comparison-remove-btn" type="button" onClick={removeModifiedFile} aria-label="Remove modified PDF" title="Remove file">
                                    <span className="e-icons e-trash" />
                                </button>
                            )}
                        </div>
                    </div>
                    {/* Compare Button */}
                    <div className='text-comparison-compare-btn-container'>
                        <ButtonComponent cssClass="text-comparison-compare-btn e-primary" onClick={handleCompare} disabled={!originalFile || !modifiedFile}>
                            Compare
                        </ButtonComponent>
                    </div>
                </div>
                {originalFilePath && modifiedFilePath && (
                    <PdfComparerComponent ref={pdfComparerRef} id="comparer-container" height="640px" originalDocumentPath={compareOriginalPath} modifiedDocumentPath={compareModifiedPath} resourceUrl="https://cdn.syncfusion.com/ej2/34.2.4/dist/ej2-pdfviewer-lib" comparisonOptions={comparisonOptions} enableDifferencePanel={true} enableSyncScrolling={true} />
                )}
                <div id="action-description">
                    <p>This sample showcases the <strong>Semantic Text Comparison</strong> feature of the PDF Viewer component, enabling users to compare two PDF documents and identify textual differences. The PdfComparer provides an intuitive interface with synchronized viewers and a differences panel for efficient document comparison.</p>
                </div>
                <div id="description">
                    <p>This sample demonstrates the <strong>PdfComparer</strong> component, which allows side-by-side comparison of two PDF documents. Key features include:</p>
                    <ul>
                        <li><strong>Synchronized Viewers</strong> &mdash; Navigate, zoom, and scroll both documents simultaneously for seamless comparison.</li>
                        <li><strong>Differences Panel</strong> &mdash; View a consolidated list of all detected differences categorized as added, deleted, or replaced.</li>
                        <li><strong>Intelligent Highlighting</strong> &mdash; Textual differences are highlighted directly within the documents using color-coded annotations.</li>
                        <li><strong>Interactive Navigation</strong> &mdash; Click on any difference in the panel to automatically navigate both viewers to the relevant page and highlight the specific content.</li>
                        <li><strong>Customizable Colors</strong> &mdash; Configure before/after colors and opacity levels to suit your viewing preferences.</li>
                        <li><strong>Toggle Highlights</strong> &mdash; Enable or disable highlight display without losing comparison data.</li>
                    </ul>
                    <p>The comparison categorizes differences as follows:</p>
                    <ul>
                        <li><strong>Added</strong> &mdash; Content newly introduced in the target document.</li>
                        <li><strong>Deleted</strong> &mdash; Content removed from the source document.</li>
                        <li><strong>Replaced</strong> &mdash; Content that has been modified between the source and target documents.</li>
                    </ul>
                    <p>This functionality is invaluable for document reviews, contract validation, version control tracking, compliance auditing, and collaborative editing workflows.</p>
                    <p>More information about the PDF Viewer and Semantic Text Comparison can be found in the <a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/documentation">documentation section</a>.</p>
                </div>
            </div>
        </div>
    );
}
export default SemanticTextComparison;
