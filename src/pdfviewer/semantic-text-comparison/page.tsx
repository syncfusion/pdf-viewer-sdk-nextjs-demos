"use client";
/**
 * Semantic Text Comparison sample using PdfComparer - Functional Component
 */
import * as React from 'react';
import { PdfComparer, TextComparisonOptions } from '@syncfusion/ej2-react-pdfviewer';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import '../pdf.component.css';

function SemanticTextComparison() {
    const pdfComparerRef = React.useRef<PdfComparer | null>(null);
    const originalInputRef = React.useRef<HTMLInputElement | null>(null);
    const modifiedInputRef = React.useRef<HTMLInputElement | null>(null);
    const [originalFile, setOriginalFile] = React.useState<File | null>(null);
    const [modifiedFile, setModifiedFile] = React.useState<File | null>(null);
    const [showUploaders, setShowUploaders] = React.useState<boolean>(false);
    const [originalFilePath, setOriginalFilePath] = React.useState<string>('https://cdn.syncfusion.com/content/pdf/original-document.pdf');
    const [modifiedFilePath, setModifiedFilePath] = React.useState<string>('https://cdn.syncfusion.com/content/pdf/modified-document.pdf');
    const temporaryUrlsRef = React.useRef<string[]>([]);

    const comparisonOptions: TextComparisonOptions = {
        beforeColor: '#FF0000',
        afterColor: '#00FF00',
        beforeColorOpacity: 0.4,
        afterColorOpacity: 0.4,
        enableHighlights: true
    } as TextComparisonOptions;

    React.useEffect(() => {
        let isActive = true;
        initializeComparer(() => isActive);

        return () => {
            isActive = false;
            if (pdfComparerRef.current) {
                try {
                    (pdfComparerRef.current as any).destroy?.();
                } catch (error) {
                    console.warn('Error destroying PdfComparer:', error);
                }
            }
            temporaryUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
            temporaryUrlsRef.current = [];
        };
    }, []);

    const getPdfSource = async (filePath: string): Promise<string> => {
        if (filePath.startsWith('blob:')) {
            return filePath;
        }

        const response = await fetch(filePath);
        if (!response.ok) {
            throw new Error(`Unable to load PDF (${response.status} ${response.statusText})`);
        }

        const blobUrl = URL.createObjectURL(await response.blob());
        temporaryUrlsRef.current.push(blobUrl);
        return blobUrl;
    };

    const fileToDataUrl = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(file);
        });
    };

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>, isOriginal: boolean): Promise<void> => {
        const file = event.target.files?.[0];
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

    const openUploader = (inputRef: React.RefObject<HTMLInputElement | null>): void => {
        inputRef.current?.click();
    };

    const handleCompare = async (): Promise<void> => {
        if (!originalFile || !modifiedFile) {
            alert('Please select both Original and Modified PDF files before comparing.');
            return;
        }

        try {
            setShowUploaders(false);
            // Call compare() method on the existing PdfComparer instance
            if (pdfComparerRef.current) {
                const [originalSource, modifiedSource] = await Promise.all([
                    getPdfSource(originalFilePath),
                    getPdfSource(modifiedFilePath)
                ]);
                (pdfComparerRef.current as any).compare?.(originalSource, modifiedSource);
            }
        } catch (error) {
            console.error('Error comparing documents:', error);
            alert('Error comparing the PDF documents. Please try again.');
        }
    };

    const removeFile = (isOriginal: boolean): void => {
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

    const closeUploaders = (): void => {
        setShowUploaders(false);
    };

    const initializeComparer = async (isActive: () => boolean): Promise<void> => {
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
           pdfComparerRef.current = new PdfComparer({ originalDocumentPath: originalFilePath, modifiedDocumentPath: modifiedFilePath, resourceUrl: 'https://cdn.syncfusion.com/ej2/34.2.4/dist/ej2-pdfviewer-lib', comparisonOptions: comparisonOptions, enableDifferencePanel: true, enableSyncScrolling: true });
            await pdfComparerRef.current.appendTo('#comparer-container');
        } catch (error) {
            console.error('Error initializing PdfComparer:', error);
        }
    };

    return (
        <div>
            <div className={`control-section text-comparison${showUploaders ? ' mobile-uploaders-open' : ''}`}>
                <ButtonComponent
                    cssClass="text-comparison-mobile-upload-btn"
                    iconCss="e-icons e-upload e-icons e-upload-1"
                    onClick={() => setShowUploaders(true)}
                >
                    Upload files
                </ButtonComponent>
                {/* File Uploaders Section */}
                <div className="text-comparison-uploaders-section">
                    <div className="text-comparison-mobile-upload-header">
                        <ButtonComponent
                            cssClass="text-comparison-mobile-close-btn"
                            iconCss="e-icons e-close"
                            aria-label="Close file uploaders"
                            onClick={closeUploaders}
                        />
                        <span>Upload files</span>
                    </div>
                    {/* Original PDF Uploader */}
                    <div className="text-comparison-uploader">
                            <div className="text-comparison-uploader-top-row">
                                <button className="text-comparison-file-button" type="button" onClick={() => openUploader(originalInputRef)}>
                                    Choose file
                                </button>
                                <span className="text-comparison-uploader-title">Original Document</span>
                            </div>
                            <div className="text-comparison-uploader-file-row">
                                <span className="text-comparison-uploader-filename">
                                    {originalFile ? `${originalFile.name} (${Math.round(originalFile.size / 1024)} KB)` : 'Supported document: PDF'}
                                </span>
                            <input
                                id="original-pdf-uploader"
                                ref={originalInputRef}
                                className="text-comparison-file-input"
                                type="file"
                                accept=".pdf"
                                onChange={(event) => handleFileChange(event, true)}
                            />
                                {originalFile && (
                                    <button className="text-comparison-remove-btn" type="button" onClick={() => removeFile(true)} aria-label="Remove original PDF" title="Remove file">
                                        <span className="e-icons e-trash" />
                                    </button>
                                )}
                        </div>
                    </div>

                    {/* Modified PDF Uploader */}
                    <div className="text-comparison-uploader">
                            <div className="text-comparison-uploader-top-row">
                                <button className="text-comparison-file-button" type="button" onClick={() => openUploader(modifiedInputRef)}>
                                    Choose file
                                </button>
                                <span className="text-comparison-uploader-title">Modified Document</span>
                            </div>
                            <div className="text-comparison-uploader-file-row">
                                <span className="text-comparison-uploader-filename">
                                    {modifiedFile ? `${modifiedFile.name} (${Math.round(modifiedFile.size / 1024)} KB)` : 'Supported document: PDF'}
                                </span>
                            <input
                                id="modified-pdf-uploader"
                                ref={modifiedInputRef}
                                className="text-comparison-file-input"
                                type="file"
                                accept=".pdf"
                                onChange={(event) => handleFileChange(event, false)}
                            />
                                {modifiedFile && (
                                    <button className="text-comparison-remove-btn" type="button" onClick={() => removeFile(false)} aria-label="Remove modified PDF" title="Remove file">
                                        <span className="e-icons e-trash" />
                                    </button>
                                )}
                        </div>
                    </div>

                    {/* Compare Button */}
                    <ButtonComponent
                        cssClass={`text-comparison-compare-btn${originalFile && modifiedFile ? ' text-comparison-compare-btn-enabled' : ''}`}
                        onClick={handleCompare}
                        disabled={!originalFile || !modifiedFile}
                    >
                        Compare
                    </ButtonComponent>
                </div>

                <div id="comparer-container" style={{ height: '640px', position: 'relative' }}></div>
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
