(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[2368],{

/***/ 27853:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 68854:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 72010));


/***/ }),

/***/ 72010:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(31125);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(27853);
/* harmony import */ var _pdf_component_css__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_pdf_component_css__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(13040);
/* harmony import */ var _syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(99449);
/* harmony import */ var _syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(18667);
/* harmony import */ var _syncfusion_ej2_react_progressbar__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(10649);
/* __next_internal_client_entry_do_not_use__ default auto */ 
/**
 * Default PDF Viewer sample
 */ 






function MultiFormatViewer() {
    react__WEBPACK_IMPORTED_MODULE_1__.useEffect(()=>{
        rendereComplete();
    }, []);
    let viewer;
    let allowedExtensions;
    let parentElement;
    let dropAreaRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let filesData;
    let uploadObj = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    let linear = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
    const [style, setStyle] = react__WEBPACK_IMPORTED_MODULE_1__.useState({
        color: ""
    });
    let pdfViewerProgressValue = 0;
    let uploadProgressValue = 0;
    const rendereComplete = ()=>{
        uploadObj.current.dropArea = dropAreaRef.current;
        document.getElementById('browse').onclick = ()=>{
            document.getElementsByClassName('e-file-select-wrap')[0].querySelector('button').click();
            return false;
        };
    };
    allowedExtensions = '.doc, .docx, .rtf, .docm, .dotm, .dotx, .dot, .xls, .xlsx, .pptx, .pptm, .potx, .potm .jpeg, .png, .bmp, .pdf, .jpg';
    const onSelect = (args)=>{
        linear.current.value == 0;
        linear.current.refresh();
        let extensions = [
            'doc',
            'docx',
            'rtf',
            'docm',
            'dotm',
            'dotx',
            'dot',
            'xls',
            'xlsx',
            'pptx',
            'pptm',
            'potx',
            'potm',
            'jpeg',
            'png',
            'bmp',
            'pdf',
            'jpg'
        ];
        let progressBarContainer = document.getElementById("progressBar");
        let progressBar = document.getElementById("linearProgressBar");
        let progressMessage = document.getElementById("uploadedMessage");
        document.getElementById("fileDetails").style.display = "block";
        document.getElementById("FailedMessage").style.display = "none";
        var fileSizeValidation = document.getElementById("fileSizeValidation");
        progressBarContainer.style.display = "block";
        progressBar.style.display = "flex";
        progressMessage.style.display = "none";
        fileSizeValidation.style.display = "none";
        if (!uploadObj.current.element.querySelector('li')) {
            filesData = [];
        }
        if ((0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_4__.isNullOrUndefined)(uploadObj.current.element.querySelector('.e-upload-files'))) {
            parentElement = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_4__.createElement)('ul', {
                className: 'e-upload-files'
            });
            document.getElementsByClassName('e-upload')[0].appendChild(parentElement);
        }
        var validFiles = args.filesData;
        if (validFiles.length === 0) {
            progressBarContainer.style.display = "block";
            progressBar.style.display = "none";
            progressMessage.style.display = "block";
            args.cancel = true;
            return;
        }
        if (!extensions.includes(validFiles[0].type)) {
            document.getElementById("FailedMessage").style.display = "block";
            document.getElementById("fileDetails").style.display = "none";
            progressBar.style.display = "none";
            progressMessage.style.display = "none";
            document.getElementById('pdfviewer_container').style.display = 'none';
            args.cancel = true;
            return;
        }
        if (validFiles[0].type != "pdf" && validFiles[0].size > 4000000) {
            fileSizeValidation.style.display = "block";
            progressBar.style.display = "none";
            document.getElementById("fileDetails").style.display = "none";
            document.getElementById('pdfviewer_container').style.display = 'none';
            args.cancel = true;
            return;
        }
        document.getElementById("fileName").innerHTML = args.filesData[0].name;
        viewer = document.getElementById('pdfviewer').ej2_instances[0];
        viewer.downloadFileName = args.filesData[0].name;
        viewer.exportAnnotationFileName = args.filesData[0].name;
        let size = document.getElementById("fileSize");
        if (args.filesData[0].size.toString().length <= 7) {
            size.innerHTML = (args.filesData[0].size / 1024).toFixed(1).toString() + " KB";
        } else {
            let kbsize = args.filesData[0].size / 1024;
            size.innerHTML = (kbsize / 1024).toFixed(1).toString() + " MB";
        }
        document.getElementById("fileSize");
        formSelectedData(validFiles[0], uploadObj.current);
        filesData = filesData.concat(validFiles);
        const totalProgress = calculateTotalProgress();
        updateProgressBar(totalProgress);
        document.getElementById("progress-status").innerHTML = totalProgress.toString() + "%";
    };
    const formSelectedData = (file, proxy)=>{
        var liEle = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_4__.createElement)('li', {
            className: 'e-upload-file-list',
            attrs: {
                'data-file-name': file.name
            }
        });
        readURL(liEle, file);
        proxy.fileList.push(liEle);
    };
    const readURL = (li, args)=>{
        var file = args.rawFile;
        var reader = new FileReader();
        var type = args.type;
        reader.addEventListener('load', function() {
            let post = JSON.stringify({
                'data': reader.result,
                'type': type
            });
            const url = "https://document.syncfusion.com/web-services/pdf-viewer/api/pdfviewer/LoadFile";
            let xhr = new XMLHttpRequest();
            xhr.open('Post', url, true);
            xhr.setRequestHeader('Content-type', 'application/json; charset=UTF-8');
            xhr.upload.addEventListener('progress', (event)=>{
                if (event.lengthComputable) {
                    let progressValue = Math.round(event.loaded / event.total * 100);
                    uploadProgressValue = progressValue;
                    const totalProgress = calculateTotalProgress();
                    updateProgressBar(totalProgress);
                    document.getElementById("progress-status").innerHTML = totalProgress.toString() + "%";
                }
            });
            xhr.onreadystatechange = (function(event) {
                if (xhr.responseText != "" && xhr.readyState === 4) {
                    if (xhr.status === 200) {
                        viewer = document.getElementById('pdfviewer').ej2_instances[0];
                        viewer.documentPath = '';
                        viewer.documentPath = xhr.responseText;
                        pdfViewerProgressValue = 20;
                        const totalProgress = calculateTotalProgress();
                        updateProgressBar(totalProgress);
                        document.getElementById("progress-status").innerHTML = totalProgress.toString() + "%";
                        document.getElementById('pdfviewer_container').style.display = 'block';
                    } else {
                        console.error('Error:', xhr.statusText);
                    }
                }
            }).bind(this);
            xhr.send(post);
        }, false);
        if (file) {
            reader.readAsDataURL(file);
        }
    };
    const documentLoad = (args)=>{
        pdfViewerProgressValue = 100;
        const totalProgress = calculateTotalProgress();
        updateProgressBar(totalProgress);
        document.getElementById("progress-status").innerHTML = totalProgress.toString() + "%";
        setTimeout(()=>{
            document.getElementById("linearProgressBar").style.display = "none";
            document.getElementById("uploadedMessage").style.display = "block";
            uploadProgressValue = 0;
            pdfViewerProgressValue = 0;
            linear.current.value = 0;
        }, 1000);
    };
    const calculateTotalProgress = ()=>{
        const totalProgress = (uploadProgressValue + pdfViewerProgressValue) / 2;
        return totalProgress;
    };
    const updateProgressBar = (progress)=>{
        if (linear) {
            linear.current.value = progress;
        }
    };
    const progressLoad = (args)=>{
        let selectedTheme = location.pathname.split('/')[1];
        selectedTheme = selectedTheme ? selectedTheme : 'Material';
        args.progressBar.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast');
        if (args.progressBar.theme === 'HighContrast' || args.progressBar.theme === 'Bootstrap5Dark' || args.progressBar.theme === 'BootstrapDark' || args.progressBar.theme === 'FabricDark' || args.progressBar.theme === 'TailwindDark' || args.progressBar.theme === 'MaterialDark' || args.progressBar.theme === 'FluentDark' || args.progressBar.theme === 'Material3Dark') {
            setStyle({
                color: "White"
            });
        }
    };
    const ajaxRequestSuccess = (args)=>{
        if (args.action === "Load") {
            pdfViewerProgressValue = 50;
            const totalProgress = calculateTotalProgress();
            updateProgressBar(totalProgress);
            document.getElementById("progress-status").innerHTML = totalProgress.toString() + "%";
        }
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "control-section",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "content-wrapper-pdfviewer",
                        ref: dropAreaRef,
                        style: {
                            'textAlign': 'center',
                            'marginBottom': '15px'
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                style: {
                                    'height': 'auto',
                                    'overflow': 'auto',
                                    marginBottom: '15px'
                                },
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_6__/* .ButtonComponent */ .Qp, {
                                        id: "browse",
                                        children: "Browse..."
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                                style: {
                                                    'margin': '10px'
                                                },
                                                children: "OR"
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                id: "drop",
                                                children: "Drop files (Word, Excel, PowerPoint, Image, PDF)"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                id: "progressBar",
                                style: {
                                    display: 'none'
                                },
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        id: "fileDetails",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                                id: "fileName"
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                                id: "fileSize"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        id: "linearProgressBar",
                                        style: {
                                            justifyContent: 'center',
                                            display: 'none'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_progressbar__WEBPACK_IMPORTED_MODULE_7__/* .ProgressBarComponent */ .aD, {
                                                id: "linear-pdfviewer",
                                                ref: linear,
                                                type: "Linear",
                                                width: "250",
                                                height: "60",
                                                animation: {
                                                    enable: false,
                                                    duration: 2000,
                                                    delay: 0
                                                },
                                                value: 0,
                                                load: progressLoad.bind(this)
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                id: "progress-status",
                                                style: {
                                                    padding: '18px 5px'
                                                }
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                        id: "uploadedMessage",
                                        style: {
                                            display: 'none',
                                            marginTop: '10px'
                                        },
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                            style: {
                                                color: 'rgb(110, 218, 110)'
                                            },
                                            children: "File successfully uploaded..."
                                        })
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                        id: "FailedMessage",
                                        style: {
                                            display: 'none',
                                            marginTop: '10px'
                                        },
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                            style: {
                                                color: 'red'
                                            },
                                            children: "File not Supported!"
                                        })
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                        id: "fileSizeValidation",
                                        style: {
                                            display: 'none',
                                            marginTop: '10px'
                                        },
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                            style: {
                                                color: 'rgb(203, 38, 38)'
                                            },
                                            children: "Maximum file size is (4.0 MB) for this operation..."
                                        })
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                id: "uploader-pdfviewer",
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_5__/* .UploaderComponent */ .y$, {
                                    id: "fileUpload",
                                    type: "file",
                                    ref: uploadObj,
                                    multiple: false,
                                    selected: onSelect,
                                    allowedExtensions: allowedExtensions
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        id: "pdfviewer_container",
                        style: {
                            display: 'none'
                        },
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_pdfviewer__WEBPACK_IMPORTED_MODULE_2__/* .PdfViewerComponent */ .c6c, {
                            id: "pdfviewer",
                            resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib",
                            toolbarSettings: {
                                showTooltip: true,
                                toolbarItems: [
                                    "DownloadOption",
                                    "UndoRedoTool",
                                    "PageNavigationTool",
                                    "MagnificationTool",
                                    "PanTool",
                                    "SelectionTool",
                                    "CommentTool",
                                    "SubmitForm",
                                    "SearchOption",
                                    "AnnotationEditTool",
                                    "FormDesignerEditTool",
                                    "PrintOption"
                                ]
                            },
                            documentLoad: documentLoad,
                            ajaxRequestSuccess: ajaxRequestSuccess,
                            zoomMode: "FitToPage",
                            style: {
                                'height': '640px'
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
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "This sample shows how it loads various file types like PDFs, images, and Microsoft Office documents (Word, Excel, PowerPoint) into the PDF Viewer."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "This sample provides a hands-on demonstration of the PDF Viewer's ability to load and display a diverse range of file formats, including PDFs, images, and Microsoft Office documents such as Word, Excel, and PowerPoint files. Users can interact with the sample in the following ways:"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Use the Browse button to select any file of interest."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Alternatively, drag and drop a chosen file into the designated file pick area."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Once a valid file is selected, it will be seamlessly loaded into the PDF Viewer located below, allowing users to easily view and interact with the content."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Support for various file formats, including:"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                        children: "PDF - '.pdf'"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                        children: "Excel - '.xlsx','.xls'"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                        children: "Image - '.jpeg','.jpg','.png','.bmp'"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                        children: "PowerPoint - '.pptx','.pptm','.potx','.potm'"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                        children: "Word - '.doc','.docx','dot','dotx','docm','dotm','rtf'"
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "Note : The PDF conversions are performed using the appropriate libraries, while the role of the PDF Viewer is solely to display the converted PDF document."
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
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
                ]
            })
        ]
    });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (MultiFormatViewer);


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [2428,8120,6417,4650,6676,8763,8736,629,4176,3958,4467,6657,7171,3646,8923,6398,501,6564,4264,787,7768,4926,5516,4563,5887,79,4630,9353,2156,2080,374,2277,5381,7992,746,2827,6818,4934,6357,6752,7810,9483,8441,1684,7358], () => (__webpack_exec__(68854)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);