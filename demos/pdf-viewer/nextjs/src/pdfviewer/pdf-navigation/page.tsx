'use client';

import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import {
    PdfViewerComponent,
    Toolbar,
    Magnification,
    Navigation,
    LinkAnnotation,
    BookmarkView,
    ThumbnailView,
    Print,
    TextSelection,
    TextSearch,
    Annotation,
    FormFields,
    FormDesigner,
    Inject,
    ZoomChangeEventArgs,
} from '@syncfusion/ej2-react-pdfviewer';
import {
    ToolbarComponent,
    ItemsDirective,
    ItemDirective,
    ClickEventArgs,
} from '@syncfusion/ej2-react-navigations';
import { ListViewComponent } from '@syncfusion/ej2-react-lists';
import '../pdf.component.css';
interface BookmarkItem {
    id: string;
    title: string;
    pageIndex: number;
    y: number;
    depth: number;
}

type BookmarkRow = {
    rowId: string;
    pageIndex: number;
    bookmark: BookmarkItem;
    /** Depth rebased so the smallest depth on this page is 0. */
    displayDepth: number;
};

function normalizeBookmarkResult(result: any): BookmarkItem[] {
    if (!result) return [];
    const typedResult = result as any;
    const bookmarkRoot = typedResult.bookmarks ?? typedResult.Bookmarks;
    const roots =
        bookmarkRoot?.bookMark ??
        bookmarkRoot?.bookmark ??
        bookmarkRoot?.BookMark ??
        bookmarkRoot ??
        (Array.isArray(result) ? result : []);
    const destinationRoot =
        typedResult.bookmarksDestination ?? typedResult.BookmarksDestination ?? {};
    const destinations =
        destinationRoot.bookMarkDestination ??
        destinationRoot.bookmarkDestination ??
        destinationRoot.BookMarkDestination ??
        destinationRoot;
    const flattened: BookmarkItem[] = [];
    function visit(nodes: any, depth: number = 0): void {
        if (!Array.isArray(nodes)) return;
        nodes.forEach((node: any, index: number) => {
            const typedNode = node as any;
            const id = typedNode.Id ?? typedNode.id ?? typedNode.BookmarkId ?? index;
            const destination =
                destinations?.[Number(id)] ??
                destinations?.[id] ??
                typedNode.destination ??
                typedNode.Destination ??
                {};
            const destinationTyped = destination as any;
            const pageIndex =
                destinationTyped.PageIndex ??
                destinationTyped.pageIndex ??
                typedNode.PageIndex ??
                typedNode.pageIndex;
            const y =
                destinationTyped.Y ??
                destinationTyped.y ??
                typedNode.Y ??
                typedNode.y ??
                0;
            flattened.push({
                id: `${depth}-${id}-${flattened.length}`,
                title:
                    typedNode.Title ??
                    typedNode.title ??
                    typedNode.Text ??
                    typedNode.text ??
                    `Bookmark ${flattened.length + 1}`,
                pageIndex: Number(pageIndex),
                y: Number(y),
                depth,
            });
            visit(
                typedNode.Child ??
                typedNode.child ??
                typedNode.Children ??
                typedNode.children,
                depth + 1
            );
        });
    }
    visit(roots);
    const validIndices: number[] = [];
    flattened.forEach((bookmark, idx) => {
        if (Number.isFinite(bookmark.pageIndex)) {
            validIndices.push(idx);
        }
    });
    // Group by page (ascending) so the page number ordering is strict.
    // Within the same page, keep the document order by descending Y so the
    // topmost item (smallest Y) is the LAST sibling in the group — that is,
    // reverse document order inside each page.
    validIndices.sort((a, b) => {
        const pageDiff = flattened[a].pageIndex - flattened[b].pageIndex;
        if (pageDiff !== 0) return pageDiff;
        const yDiff = flattened[b].y - flattened[a].y; // reversed Y
        if (yDiff !== 0) return yDiff;
        return a - b; // stable tie-breaker
    });
    return validIndices.map((originalIdx) => flattened[originalIdx]);
}

function buildBookmarkRows(bookmarks: BookmarkItem[]): BookmarkRow[] {
    // For each page group, rebase the depth so the smallest depth on that page
    // becomes 0. This gives a fresh hierarchy per page number while still
    // preserving the relative nesting of sub-bookmarks inside a page.
    const rows: BookmarkRow[] = [];
    let currentPage = -1;
    let minDepthOnPage = Number.POSITIVE_INFINITY;
    bookmarks.forEach((bookmark) => {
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
            rowId: `bm-${bookmark.id}`,
            pageIndex: bookmark.pageIndex,
            bookmark: { ...bookmark },
            displayDepth,
        });
        // Update minDepth as we walk the document order on this page.
        if (bookmark.depth < minDepthOnPage) {
            minDepthOnPage = bookmark.depth;
        }
    });
    return rows;
}

function PageInputTemplate() {
    return (
        <input type="text" id="currentPage" className="e-pv-current-page-number" />
    );
}

function PageTemplate() {
    return (
        <div style={{ margin: '0px 6px', fontSize: '13px', color: '#666' }}>
            <span id="totalPage">of 0</span>
        </div>
    );
}

export default function Page() {
    const pdfViewerRef = useRef<PdfViewerComponent>(null);
    const toolbarRef = useRef<ToolbarComponent>(null);
    const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
    const currentPageNumberRef = useRef<string>('1');
    const totalPageCountRef = useRef<number>(0);
    const matchCaseRef = useRef<boolean>(false);

    const retrieveBookmarks = () => {
        const viewerInstance = pdfViewerRef.current;
        if (!viewerInstance) return;
        try {
            const result = viewerInstance.bookmark?.getBookmarks();
            const items = normalizeBookmarkResult(result);
            setBookmarks(items);
        } catch (error) {
            console.error('Error retrieving bookmarks:', error);
            setBookmarks([]);
        }
    };

    const [bookmarkRows, setBookmarkRows] = useState<BookmarkRow[]>([]);

    useEffect(() => {
        setBookmarkRows(buildBookmarkRows(bookmarks));
    }, [bookmarks]);

    const bookmarkTemplate = (data: BookmarkRow) => {
        const bookmark = data.bookmark;
        return (
            <div
                className="bookmarks-list-item"
                data-bookmark-row-id={bookmark.id}
                style={{
                    paddingLeft: `${Math.max(0, data.displayDepth) * 14}px`,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '10px',
                    flexWrap: 'wrap',
                    paddingTop: '4px',
                    paddingBottom: '4px',
                }}
            >
                <span
                    className="bookmarks-page-tag"
                    style={{
                        fontWeight: 600,
                        fontSize: '12px',
                        color: 'inherit',
                        textTransform: 'none',
                        flexShrink: 0,
                    }}
                >
                    Page {data.pageIndex + 1}
                </span>
                <span
                    className="e-list-content"
                    style={{
                        fontSize: '13px',
                        wordBreak: 'break-word',
                        overflowWrap: 'anywhere',
                        flex: '1 1 auto',
                        minWidth: 0,
                    }}
                >
                    {bookmark.title}
                </span>
            </div>
        );
    };

    // Delegated click handler — more reliable than inline onClick through the
    // Syncfusion ListView template, and lets us navigate to the bookmark's
    // actual Y coordinate instead of always jumping to the top of the page.
    useEffect(() => {
        const listRoot = document.querySelector('#bookmark_listview');
        if (!listRoot) return;
        const handleClick = (event: Event) => {
            const target = event.target as HTMLElement | null;
            if (!target) return;
            const item = target.closest('.bookmarks-list-item') as HTMLElement | null;
            if (!item) return;
            const rowId = item.getAttribute('data-bookmark-row-id');
            if (!rowId) return;
            const row = bookmarkRows.find(
                (r) => r.bookmark.id === rowId
            );
            if (!row) return;
            const viewerInstance = pdfViewerRef.current;
            if (!viewerInstance || !viewerInstance.bookmark) return;
            viewerInstance.bookmark.goToBookmark(
                row.bookmark.pageIndex,
                row.bookmark.y
            );
        };
        listRoot.addEventListener('click', handleClick as EventListener);
        return () => {
            listRoot.removeEventListener('click', handleClick as EventListener);
        };
    }, [bookmarkRows]);

    const handleToolbarClick = (args: ClickEventArgs) => {
        const viewerInstance = pdfViewerRef.current;
        if (!viewerInstance) return;
        switch (args.item?.id) {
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
                    let fileUpload = document.getElementById('fileUpload') as HTMLInputElement | null;
                    if (!fileUpload) {
                        const input = document.createElement('input') as HTMLInputElement;
                        input.id = 'fileUpload';
                        input.type = 'file';
                        input.accept = '.pdf';
                        input.style.display = 'none';
                        input.onchange = (e: Event) => {
                            const target = e.target as HTMLInputElement;
                            const files = target.files;
                            if (files && files[0]) {
                                const file = files[0];
                                const reader = new FileReader();
                                reader.onload = (event: ProgressEvent<FileReader>) => {
                                    if (event.target?.result) {
                                        viewerInstance.documentPath = event.target.result as string;
                                    }
                                };
                                reader.readAsDataURL(file);
                            }
                        };
                        document.body.appendChild(input);
                        fileUpload = input;
                    }
                    fileUpload?.click();
                }
                break;
            case 'pan_tool':
                {
                    const selectedItem = document.getElementById(args.item?.id || '') as HTMLElement | null;
                    const selectTool = document.getElementById('selection_tool') as HTMLElement | null;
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
                    const selectedItem = document.getElementById(args.item?.id || '') as HTMLElement | null;
                    const panTool = document.getElementById('pan_tool') as HTMLElement | null;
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
                    const toolbar = document.getElementById('textSearchToolbar') as HTMLElement | null;
                    if (toolbar && toolbar.style.display === 'block') {
                        pdfViewerRef.current?.textSearch.cancelTextSearch();
                        const input = document.getElementById('pv_search_input') as HTMLInputElement | null;
                        if (input) input.value = '';
                        toolbar.style.display = 'none';
                    } else if (toolbar) {
                        toolbar.style.display = 'block';
                        const searchInput = document.getElementById('pv_search_input') as HTMLInputElement | null;
                        searchInput?.focus();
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

    const onPageChange = () => {
        const viewer = pdfViewerRef.current;
        if (!viewer) return;
        currentPageNumberRef.current = viewer.currentPageNumber.toString();
        const input = document.getElementById('currentPage') as HTMLInputElement | null;
        if (input) {
            input.value = currentPageNumberRef.current;
        }
        updatePageNavigation();
    };

    const updatePageNavigation = () => {
        if (!pdfViewerRef.current || !toolbarRef.current) {
            return;
        }
        const currentPage = pdfViewerRef.current.currentPageNumber;
        const totalPages = pdfViewerRef.current.pageCount;

        if (currentPage === 1) {
            toolbarRef.current.enableItems(
                (document.getElementById('first_page')?.parentElement) as HTMLElement,
                false
            );
            toolbarRef.current.enableItems(
                (document.getElementById('previous_page')?.parentElement) as HTMLElement,
                false
            );
            toolbarRef.current.enableItems(
                (document.getElementById('next_page')?.parentElement) as HTMLElement,
                true
            );
            toolbarRef.current.enableItems(
                (document.getElementById('last_page')?.parentElement) as HTMLElement,
                true
            );
        } else if (currentPage === totalPages) {
            toolbarRef.current.enableItems(
                (document.getElementById('first_page')?.parentElement) as HTMLElement,
                true
            );
            toolbarRef.current.enableItems(
                (document.getElementById('previous_page')?.parentElement) as HTMLElement,
                true
            );
            toolbarRef.current.enableItems(
                (document.getElementById('next_page')?.parentElement) as HTMLElement,
                false
            );
            toolbarRef.current.enableItems(
                (document.getElementById('last_page')?.parentElement) as HTMLElement,
                false
            );
        } else {
            toolbarRef.current.enableItems(
                (document.getElementById('first_page')?.parentElement) as HTMLElement,
                true
            );
            toolbarRef.current.enableItems(
                (document.getElementById('previous_page')?.parentElement) as HTMLElement,
                true
            );
            toolbarRef.current.enableItems(
                (document.getElementById('next_page')?.parentElement) as HTMLElement,
                true
            );
            toolbarRef.current.enableItems(
                (document.getElementById('last_page')?.parentElement) as HTMLElement,
                true
            );
        }
    };

    const onZoomChange = (args: ZoomChangeEventArgs) => {
        if (args.zoomValue === 10) {
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_in')?.parentElement) as HTMLElement,
                true
            );
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_out')?.parentElement) as HTMLElement,
                false
            );
        } else if (args.zoomValue === 400) {
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_in')?.parentElement) as HTMLElement,
                false
            );
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_out')?.parentElement) as HTMLElement,
                true
            );
        } else {
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_in')?.parentElement) as HTMLElement,
                true
            );
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_out')?.parentElement) as HTMLElement,
                true
            );
        }
    };

    const documentLoad = () => {
        const viewer = pdfViewerRef.current;
        if (!viewer) return;
        retrieveBookmarks();
        const selectTool = document.getElementById('selection_tool') as HTMLElement | null;
        if (selectTool) {
            selectTool.classList.add('e-pv-tbar-btn', 'e-pv-select');
        }
        const panTool = document.getElementById('pan_tool') as HTMLElement | null;

        if (panTool) {
            panTool.classList.remove('e-pv-select');
        }
        totalPageCountRef.current = viewer.pageCount;
        const total = document.getElementById('totalPage');
        if (total) {
            total.textContent = `of ${viewer.pageCount}`;
        }
        const input = document.getElementById('currentPage') as HTMLInputElement | null;
        if (input) {
            input.value = '1';
        }
        if (input && !(input as any)._pageHandlerAttached) {
            (input as any)._pageHandlerAttached = true;
            input.addEventListener('keypress', (e: KeyboardEvent) => {
                if (e.key === 'Enter' && input && pdfViewerRef.current) {
                    const pageNumber = parseInt(input.value, 10);
                    if (
                        !isNaN(pageNumber) &&
                        pageNumber > 0 &&
                        pageNumber <= pdfViewerRef.current.pageCount
                    ) {
                        pdfViewerRef.current.navigation.goToPage(pageNumber);
                    } else {
                        input.value = pdfViewerRef.current.currentPageNumber.toString();
                    }
                }
            });
        }
        updatePageNavigation();
    };

    return (
        <div className="control-pane">
            <div className="control-section">
                <div className="pdf-navigation-container">
                    <div className="pdf-navigation-left-panel">
                        <div className="e-pdf-toolbar">
                            <ToolbarComponent ref={toolbarRef} clicked={handleToolbarClick} cssClass='e-pv-toolbar'>
                                <ItemsDirective>
                                    <ItemDirective
                                        id="open_option"
                                        prefixIcon="e-icons e-folder"
                                        tooltipText="Open"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective type="Separator" align="Left"></ItemDirective>
                                    <ItemDirective
                                        id="first_page"
                                        prefixIcon="e-icons e-first-page"
                                        tooltipText="First Page"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective
                                        id="previous_page"
                                        prefixIcon="e-icons e-chevron-left"
                                        tooltipText="Previous Page"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective
                                        id="next_page"
                                        prefixIcon="e-icons e-chevron-right"
                                        tooltipText="Next Page"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective
                                        id="last_page"
                                        prefixIcon="e-icons e-last-page"
                                        tooltipText="Last Page"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective type="Separator" align="Left"></ItemDirective>
                                    <ItemDirective
                                        template={PageInputTemplate}
                                        tooltipText="Page Number"
                                        type="Input"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective
                                        template={PageTemplate}
                                        align="Left"
                                        tooltipText="Page Number"
                                    ></ItemDirective>
                                    <ItemDirective type="Separator" align="Left"></ItemDirective>
                                    <ItemDirective
                                        id="zoom_out"
                                        prefixIcon="e-icons e-circle-remove"
                                        tooltipText="Zoom Out"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective
                                        id="zoom_in"
                                        prefixIcon="e-icons e-circle-add"
                                        tooltipText="Zoom In"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective
                                        id="fit_page"
                                        prefixIcon="e-icons e-pv-fit-page-icon"
                                        tooltipText="Fit Page"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective type="Separator" align="Left"></ItemDirective>
                                    <ItemDirective
                                        id="selection_tool"
                                        prefixIcon="e-icons e-mouse-pointer"
                                        tooltipText="Selection"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective
                                        id="pan_tool"
                                        prefixIcon="e-icons e-pan"
                                        tooltipText="Pan"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective
                                        id="text_search"
                                        prefixIcon="e-icons e-search"
                                        tooltipText="Search"
                                        align="Right"
                                    ></ItemDirective>
                                </ItemsDirective>
                            </ToolbarComponent>
                        </div>

                        <div id="textSearchToolbar" className="text-search-toolbar">
                            <div className="e-pv-search-bar" id="pv_search_box">
                                <div className="e-pv-search-bar-elements" id="pv_search_box_elements">
                                    <div className="e-input-group e-pv-search-input" id="pv_search_input_container">
                                        <input
                                            className="e-input"
                                            id="pv_search_input"
                                            type="text"
                                            placeholder="Find in document"
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                if (!e.target.value.trim()) {
                                                    pdfViewerRef.current?.textSearch.cancelTextSearch();
                                                }
                                            }}
                                            onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => {
                                                if (e.key === 'Enter') {
                                                    const searchText = (e.target as HTMLInputElement).value;
                                                    const viewerInstance = pdfViewerRef.current;
                                                    if (viewerInstance && searchText.trim()) {
                                                        viewerInstance.textSearch.searchText(
                                                            searchText,
                                                            matchCaseRef.current
                                                        );
                                                    }
                                                }
                                            }}
                                        />
                                        <span
                                            className="e-input-group-icon e-input-search-group-icon e-icons e-search"
                                            id="pv_search_box_icon"
                                            onClick={() => {
                                                const input = document.getElementById('pv_search_input') as HTMLInputElement | null;
                                                const viewerInstance = pdfViewerRef.current;
                                                if (viewerInstance && input && input.value.trim()) {
                                                    viewerInstance.textSearch.searchText(
                                                        input.value,
                                                        matchCaseRef.current
                                                    );
                                                }
                                            }}
                                        ></span>
                                    </div>
                                    <button
                                        className="e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-left"
                                        id="pv_prev_occurrence"
                                        type="button"
                                        onClick={() => {
                                            const input = document.getElementById('pv_search_input') as HTMLInputElement | null;
                                            const viewerInstance = pdfViewerRef.current;
                                            if (viewerInstance && input && input.value.trim()) {
                                                viewerInstance.textSearch.searchPrevious();
                                            }
                                        }}
                                    >
                                        <span
                                            className="e-pv-icon-search e-pv-prev-search-icon"
                                            id="pv_prev_occurrenceIcon"
                                        ></span>
                                    </button>
                                    <button
                                        className="e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-right"
                                        id="pv_next_occurrence"
                                        type="button"
                                        onClick={() => {
                                            const input = document.getElementById('pv_search_input') as HTMLInputElement | null;
                                            const viewerInstance = pdfViewerRef.current;
                                            if (viewerInstance && input && input.value.trim()) {
                                                viewerInstance.textSearch.searchNext();
                                            }
                                        }}
                                    >
                                        <span
                                            className="e-pv-icon-search e-pv-next-search-icon"
                                            id="pv_next_occurrenceIcon"
                                        ></span>
                                    </button>
                                </div>
                                <div className="e-pv-match-case-container" id="pv_match_case_container">
                                    <div>
                                        <label htmlFor="pv_match_case">
                                            <input
                                                id="pv_match_case"
                                                type="checkbox"
                                                onChange={(e) => {
                                                    matchCaseRef.current = e.target.checked;
                                                }}
                                            />
                                            <span className="e-ripple-container" data-ripple="true"></span>
                                            <span id="pv_checkboxSpan" className="e-icons e-frame"></span>
                                            <span className="e-label">Match case</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pdf-viewer-container">
                            <PdfViewerComponent
                                ref={pdfViewerRef}
                                id="pdfviewer_container"
                                height="100%"
                                enablePageOrganizer={false}
                                enableNavigationToolbar={false}
                                enableAnnotationToolbar={false}
                                enableCommentPanel={false}
                                enableToolbar={false}
                                documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
                                resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib"
                                style={{ height: '100%' }}
                                documentLoad={documentLoad}
                                pageChange={onPageChange}
                                zoomChange={onZoomChange}
                            >
                                <Inject
                                    services={[
                                        Toolbar,
                                        Magnification,
                                        Navigation,
                                        LinkAnnotation,
                                        BookmarkView,
                                        ThumbnailView,
                                        Print,
                                        TextSelection,
                                        TextSearch,
                                        Annotation,
                                        FormFields,
                                        FormDesigner,
                                    ]}
                                />
                            </PdfViewerComponent>
                        </div>
                    </div>

                    <div className="pdf-navigation-bookmarks-panel">
                        <div className="bookmarks-header">Bookmarks</div>
                        <div className="bookmarks-content">
                            {bookmarks.length > 0 ? (
                                <>
                                    <div className="bookmarks-count">
                                        Total Bookmarks: <strong>{bookmarks.length}</strong>
                                    </div>
                                    <div className="bookmarks-list">
                                        <ListViewComponent
                                            id="bookmark_listview"
                                            dataSource={bookmarkRows as any}
                                            cssClass="bookmarks-listview"
                                            template={bookmarkTemplate as any}
                                            style={{ height: '100%' }}
                                        ></ListViewComponent>
                                    </div>
                                </>
                            ) : (
                                <div className="bookmarks-empty">
                                    <p className="bookmarks-empty-title">No bookmarks found</p>
                                    <p className="bookmarks-empty-subtitle">
                                        This PDF does not contain any navigable bookmarks.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div id="action-description">
                <p>
                    This sample demonstrates the programmatic PDF navigation features of
                    the PDF Viewer. Bookmarks are extracted from the PDF and displayed in
                    a custom side panel to enable direct navigation. The sample also
                    showcases programmatic text search with automatic page navigation,
                    programmatic zoom in/out, and enabling text interactions.
                </p>
            </div>

            <div id="description">
                <p>
                    The PDF Viewer component provides comprehensive programmatic
                    navigation capabilities with custom toolbar implementation. This
                    sample demonstrates:
                </p>
                <ul>
                    <li>
                        Programmatically retrieving bookmarks from the PDF document -{' '}
                        <code>viewer.bookmark.getBookmarks()</code>
                    </li>
                    <li>Displaying bookmarks in a custom-created side panel</li>
                    <li>
                        Programmatically navigating to the respective bookmark destination
                        on click - <code>viewer.bookmark.goToBookmark(pageIndex, y)</code>
                    </li>
                    <li>
                        Go to First Page - <code>viewer.navigation.goToFirstPage()</code>
                    </li>
                    <li>
                        Go to Previous Page -{' '}
                        <code>viewer.navigation.goToPreviousPage()</code>
                    </li>
                    <li>
                        Go to Next Page - <code>viewer.navigation.goToNextPage()</code>
                    </li>
                    <li>
                        Go to Last Page - <code>viewer.navigation.goToLastPage()</code>
                    </li>
                    <li>
                        Go to Page - <code>viewer.navigation.goToPage(pageIndex)</code>
                    </li>
                    <li>
                        Programmatically searching text within the PDF document -{' '}
                        <code>viewer.textSearch.searchText(searchText, isMatchCase)</code>
                    </li>
                    <li>
                        Search Next - <code>viewer.textSearch.searchNext()</code>
                    </li>
                    <li>
                        Search Previous - <code>viewer.textSearch.searchPrevious()</code>
                    </li>
                    <li>
                        Cancel Search Text -{' '}
                        <code>viewer.textSearch.cancelTextSearch()</code>
                    </li>
                    <li>
                        Zoom In - <code>viewer.magnification.zoomIn()</code>
                    </li>
                    <li>
                        Zoom Out - <code>viewer.magnification.zoomOut()</code>
                    </li>
                    <li>
                        Fit To Page - <code>viewer.magnification.fitToPage()</code>
                    </li>
                    <li>
                        Text Selection -{' '}
                        <code>viewer.interactionMode = 'TextSelection'</code>
                    </li>
                    <li>
                        Pan Mode - <code>viewer.interactionMode = 'Pan'</code>
                    </li>
                </ul>
                <p>
                    More information on the PDF Viewer programmable navigation
                    capabilities can be found in this{' '}
                    <a
                        target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/interactive-pdf-navigation/overview"
                    >
                        documentation section
                    </a>
                    .
                </p>
            </div>
        </div>
    );
}
