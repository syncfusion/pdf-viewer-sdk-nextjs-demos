"use strict";
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[4934],{

/***/ 85133:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   x: () => (/* binding */ _PdfCrossReference)
/* harmony export */ });
/* unused harmony export _PdfObjectInformation */
/* harmony import */ var _base_stream__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(11738);
/* harmony import */ var _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(52373);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(34483);
/* harmony import */ var _pdf_parser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(27764);
/* harmony import */ var _enumerator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(71256);
/* harmony import */ var _security_encryptor__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(435);
/* harmony import */ var _security_encryptors_messageDigest5__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(47471);
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(13040);
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};









/**
 * Manages PDF cross-reference tables and streams, object lookup, and saving operations.
 *
 * @private
 */
var _PdfCrossReference = /** @class */ (function () {
    function _PdfCrossReference(document, password) {
        /**
         * Chunks of output bytes used during saving.
         *
         * @private
         */
        this._uint8Chunks = [];
        /**
         * PDF version string written on save.
         *
         * @private
         */
        this._version = '';
        /**
         * Line separator used in output.
         *
         * @private
         */
        this._newLine = '\r\n';
        /**
         * Indicates whether encryption needs to be updated or not.
         *
         * @private
         */
        this._isUpdateEncrypt = false;
        /**
         * Buffer length used while saving.
         *
         * @private
         */
        this._bufferLength = 0;
        /**
         * Whether decoder (image extraction) is supported.
         *
         * @private
         */
        this._isDecoderSupport = false;
        /**
         * Collection of signatures present in the document.
         *
         * @private
         */
        this._signatureCollection = [];
        /**
         * Whether cross reference is written as table.
         *
         * @private
         */
        this._isCrossReferenceTable = false;
        /**
         * Whether cross reference is written as stream.
         *
         * @private
         */
        this._isCrossReferenceStream = false;
        this._entriesHistory = [];
        this._revisionCounter = 0;
        this._currentRevisionId = 0;
        this._password = password;
        this._document = document;
        this._stream = document._stream;
        this._entries = [];
        this._entriesHistory = [];
        this._crossReferencePosition = Object.create(null);
        this._cacheMap = new Map(); // eslint-disable-line
        this._offsetReference = new Map(); // eslint-disable-line
        this._pendingRefs = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReferenceSet */ .p1();
        this._offsets = [];
    }
    /**
     * Sets the starting XRef position for parsing.
     *
     * @private
     * @param {number} startXRef - The startxref offset to parse.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._setStartXRef = function (startXRef) {
        this._startXRefQueue = [startXRef];
        this._prevStartXref = startXRef;
        if (typeof this._prevXRefOffset === 'undefined' || this._prevXRefOffset === null) {
            this._prevXRefOffset = startXRef;
        }
    };
    /**
     * Parses cross-reference structures and initializes trailer/root state.
     *
     * @private
     * @param {boolean} recoveryMode - If true, uses fallback indexing.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._parse = function (recoveryMode) {
        var trailerDictionary;
        if (!recoveryMode) {
            trailerDictionary = this._readXRef();
        }
        else {
            trailerDictionary = this._indexObjects();
        }
        trailerDictionary.assignXref(this);
        var entrySize = trailerDictionary.get('Size');
        if (this._entries.length < entrySize || this._entries.length === entrySize) {
            this._nextReferenceNumber = entrySize;
        }
        else if (this._entries.length > entrySize) {
            this._nextReferenceNumber = this._entries.length > 0 ? this._entries.length : 1;
        }
        this._trailer = trailerDictionary;
        var encrypt = trailerDictionary.get('Encrypt');
        if (encrypt) {
            (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_7__.initializeTelemetryFeature)('DecryptPDF', 'PDFLibrary');
            this._document._isEncrypted = true;
            this._ids = trailerDictionary.get('ID');
            this._permissionFlags = encrypt.get('P');
            var fileId = (this._ids && this._ids.length > 0 && typeof this._ids[0] === 'string') ? this._ids[0] : (this._ids = [this._generateDocumentId()])[0];
            encrypt.suppressEncryption = true;
            this._encrypt = new _security_encryptor__WEBPACK_IMPORTED_MODULE_5__/* ._PdfEncryptor */ .ic(encrypt, fileId, this._password);
            this._document._isUserPassword = this._encrypt._isUserPassword;
            this._document._encryptOnlyAttachment = this._encrypt._encryptOnlyAttachment;
            if (this._document._encryptOnlyAttachment) {
                this._document.fileStructure.isIncrementalUpdate = false;
            }
            if (this._document.fileStructure.isIncrementalUpdate) {
                this._document.fileStructure.crossReferenceType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream;
            }
            else {
                this._document.fileStructure.crossReferenceType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.table;
            }
            if (this._encrypt._encryptOnlyAttachment) {
                this._document._hasUserPasswordOnly = true;
                this._document._encryptMetaData = false;
            }
            else {
                this._document._hasUserPasswordOnly = this._encrypt._hasUserPasswordOnly;
                this._document._encryptMetaData = encrypt.has('EncryptMetadata') ? encrypt.get('EncryptMetadata') : true;
            }
        }
        var hasRoot = false;
        var root;
        try {
            root = trailerDictionary.get('Root');
        }
        catch (e) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT('Invalid cross reference', 'XRefParseException');
        }
        if (root) {
            try {
                var pagesEntry = root.get('Pages');
                if (pagesEntry) {
                    this._root = root;
                    hasRoot = true;
                }
            }
            catch (ex) {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT('Invalid cross reference', 'InvalidXRef');
            }
        }
        if (!hasRoot) {
            if (!recoveryMode) {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT('Invalid cross reference', 'XRefParseException');
            }
            else {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT('Invalid cross reference', 'InvalidXRef');
            }
        }
    };
    /**
     * Gets the XRef entry information for the given object index.
     *
     * @private
     * @param {number} i - Object number index.
     * @returns {_PdfObjectInformation|null} Entry info or null.
     */
    _PdfCrossReference.prototype._getEntry = function (i) {
        var xrefEntry = this._entries[i];
        if (xrefEntry && !xrefEntry.free && Number.isFinite(xrefEntry.offset)) {
            return xrefEntry;
        }
        return null;
    };
    /**
     * Fetches an indirect object by reference, handling caching and circular refs.
     *
     * @private
     * @param {_PdfReference} ref - Indirect reference to fetch.
     * @param {boolean} [suppressEncryption] - Whether to suppress decryption.
     * @returns {any} The fetched object.
     */
    _PdfCrossReference.prototype._fetch = function (ref, suppressEncryption) {
        var entry; // eslint-disable-line
        if (!(ref instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG)) {
            throw new Error('ref object is not a reference');
        }
        var objectNumber = ref.objectNumber;
        var cacheEntry = this._cacheMap.get(ref); // eslint-disable-line
        if (typeof cacheEntry !== 'undefined') {
            if (cacheEntry instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP && !cacheEntry.objId) {
                cacheEntry.objId = objectNumber;
            }
            return cacheEntry;
        }
        var xrefEntry = this._getEntry(objectNumber);
        if (xrefEntry === null) {
            this._cacheMap.set(ref, xrefEntry);
            return xrefEntry;
        }
        if (this._pendingRefs.has(ref)) {
            this._pendingRefs.remove(ref);
            throw new Error('circular reference');
        }
        this._pendingRefs.put(ref);
        try {
            if (xrefEntry.uncompressed) {
                entry = this._fetchUncompressed(ref, xrefEntry, suppressEncryption);
            }
            else {
                entry = this._fetchCompressed(ref, xrefEntry);
            }
            this._pendingRefs.remove(ref);
        }
        catch (ex) {
            this._pendingRefs.remove(ref);
            throw ex;
        }
        return entry;
    };
    /**
     * Fetches an uncompressed object from the file stream.
     *
     * @private
     * @param {_PdfReference} reference - Reference to the object.
     * @param {_PdfObjectInformation} xrefEntry - XRef entry describing the object.
     * @param {boolean} [makeFilter] - Whether to apply stream filters.
     * @returns {any} The parsed object.
     */
    _PdfCrossReference.prototype._fetchUncompressed = function (reference, xrefEntry, makeFilter) {
        var generationNumber = reference.generationNumber;
        var objectNumber = reference.objectNumber;
        if (xrefEntry.gen !== generationNumber) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT("Inconsistent generation in XRef: " + reference, 'XRefEntryException');
        }
        var stream = this._stream.makeSubStream(xrefEntry.offset + this._stream.start, undefined);
        var parser = new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfParser */ .TI(new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfLexicalOperator */ .MJ(stream), this, true, false, this._encrypt);
        parser._isImageExtraction = this._isDecoderSupport;
        var obj1 = parser.getObject();
        var obj2 = parser.getObject();
        var obj3 = parser.getObject();
        if (obj1 !== objectNumber || obj2 !== generationNumber || typeof obj3 === 'undefined') {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT("Bad (uncompressed) XRef entry: " + reference, 'XRefEntryException');
        }
        var entry; // eslint-disable-line
        if (this._encrypt && !makeFilter) {
            entry = parser.getObject(reference.objectNumber, reference.generationNumber, true);
        }
        else {
            entry = parser.getObject(null, makeFilter);
        }
        if (!(entry instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS)) {
            this._cacheMap.set(reference, entry);
        }
        if (entry instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
            entry.objId = reference.toString();
        }
        else if (entry instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
            entry.dictionary.objId = reference.toString();
        }
        return entry;
    };
    /**
     * Fetches an object stored inside an object stream (ObjStm).
     *
     * @private
     * @param {_PdfReference} ref - Reference to fetch.
     * @param {_PdfObjectInformation} xrefEntry - XRef entry for the object.
     * @returns {any} The fetched object.
     */
    _PdfCrossReference.prototype._fetchCompressed = function (ref, xrefEntry) {
        var tableOffset = xrefEntry.offset;
        var stream = this._fetch(_pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG.get(tableOffset, 0));
        if (typeof stream === 'undefined') {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('bad ObjStm stream');
        }
        var first = stream.dictionary.get('First');
        var n = stream.dictionary.get('N');
        var gen = ref.generationNumber;
        if (!Number.isInteger(first) || !Number.isInteger(n)) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('invalid first and n parameters for ObjStm stream');
        }
        var parser = new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfParser */ .TI(new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfLexicalOperator */ .MJ(stream), this, true);
        parser._isImageExtraction = this._isDecoderSupport;
        var nums = new Array(n);
        var offsets = new Array(n);
        for (var i = 0; i < n; ++i) {
            var value = parser.getObject();
            if (!Number.isInteger(value)) {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7("invalid object number in the ObjStm stream: " + value);
            }
            var offset = parser.getObject();
            if (!Number.isInteger(offset)) {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7("invalid object offset in the ObjStm stream: " + offset);
            }
            nums[i] = value; // eslint-disable-line
            offsets[i] = offset; // eslint-disable-line
        }
        var start = (stream.start || 0) + first;
        var entries = new Array(n); // eslint-disable-line
        for (var i = 0; i < n; ++i) {
            var length_1 = (i < n - 1 ? (offsets[i + 1] - offsets[i]) : undefined); // eslint-disable-line
            if (length_1 < 0) {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Invalid offset in the ObjStm stream.');
            }
            parser = new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfParser */ .TI(new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfLexicalOperator */ .MJ(stream.makeSubStream(start + offsets[i], length_1, stream.dictionary)), this, true); // eslint-disable-line
            var obj = parser.getObject(); // eslint-disable-line
            entries[i] = obj; // eslint-disable-line
            if (obj instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
                continue;
            }
            var value = nums[i]; // eslint-disable-line
            var entry = this._entries[value]; // eslint-disable-line
            if (entry && entry.offset === tableOffset && entry.gen === i) {
                var objId = value + " " + gen;
                this._cacheMap.set(_pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG.get(value, gen), obj);
                if (obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
                    obj.objId = objId;
                }
            }
        }
        var result = entries[xrefEntry.gen]; // eslint-disable-line
        if (typeof result === 'undefined') {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT("Bad (compressed) XRef entry: " + ref, 'XRefEntryException');
        }
        return result;
    };
    /**
     * Reads cross-reference structures (table/stream) starting from queued offsets.
     *
     * @private
     * @param {boolean} [recoveryMode=false] - If true, tries heuristic indexing.
     * @returns {_PdfDictionary} The trailer dictionary.
     */
    _PdfCrossReference.prototype._readXRef = function (recoveryMode) {
        if (recoveryMode === void 0) { recoveryMode = false; }
        var stream = this._stream;
        var startXRefParsedCache = new Set();
        try {
            while (this._startXRefQueue.length) {
                var startXRef = this._startXRefQueue[0];
                if (this._prevStartXref < startXRef) {
                    this._prevStartXref = startXRef;
                }
                if (startXRefParsedCache.has(startXRef)) {
                    this._startXRefQueue.shift();
                    continue;
                }
                startXRefParsedCache.add(startXRef);
                this._currentRevisionId = this._revisionCounter++;
                stream.position = startXRef + stream.start;
                var parser = new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfParser */ .TI(new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfLexicalOperator */ .MJ(stream), this, true);
                var obj = parser.getObject(); // eslint-disable-line
                var dictionary = void 0;
                if ((0,_pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._isCommand */ .Zb)(obj, 'xref')) {
                    if (typeof this._document._fileStructure._crossReferenceType === 'undefined') {
                        this._document._fileStructure._crossReferenceType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.table;
                        this._isCrossReferenceTable = true;
                    }
                    dictionary = this._processXRefTable(parser);
                    if (!this._topDictionary) {
                        this._topDictionary = dictionary;
                    }
                    obj = dictionary.get('XRefStm');
                    if (Number.isInteger(obj)) {
                        var position = obj; // eslint-disable-line
                        if (!(position in this._crossReferencePosition)) {
                            this._crossReferencePosition[position] = 1; // eslint-disable-line
                            this._startXRefQueue.push(position);
                        }
                    }
                }
                else if (Number.isInteger(obj)) {
                    if (typeof this._document._fileStructure._crossReferenceType === 'undefined') {
                        this._document._fileStructure._crossReferenceType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream;
                        this._isCrossReferenceStream = true;
                    }
                    var gen = parser.getObject();
                    var command = parser.getObject();
                    obj = parser.getObject();
                    if (typeof gen === 'undefined' ||
                        !Number.isInteger(gen) ||
                        !(0,_pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._isCommand */ .Zb)(command, 'obj') ||
                        !(obj instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS)) {
                        throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Invalid cross reference stream');
                    }
                    dictionary = this._processXRefStream(obj);
                    if (!this._topDictionary) {
                        this._topDictionary = dictionary;
                    }
                    if (!dictionary) {
                        throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Failed to read XRef stream');
                    }
                }
                else {
                    throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Invalid XRef stream header');
                }
                obj = dictionary.get('Prev');
                if (Number.isInteger(obj)) {
                    this._startXRefQueue.push(obj);
                }
                else if (obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                    this._startXRefQueue.push(obj.objectNumber);
                }
                this._startXRefQueue.shift();
            }
            var startXRefParsed_1 = [];
            startXRefParsedCache.forEach(function (value) { return startXRefParsed_1.push(value); });
            this._document._startXRefParsedCache = startXRefParsed_1;
            return this._topDictionary;
        }
        catch (e) {
            this._startXRefQueue.shift();
        }
        if (recoveryMode) {
            return undefined;
        }
        throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT('Invalid cross reference', 'XRefParseException');
    };
    /**
     * Reads a token string from a byte buffer starting at offset.
     *
     * @private
     * @param {Uint8Array} data - Buffer to read from.
     * @param {number} offset - Start offset.
     * @returns {string} The token read.
     */
    _PdfCrossReference.prototype._readToken = function (data, offset) {
        var lf = 0xa;
        var cr = 0xd;
        var lt = 0x3c;
        var token = '';
        var ch = data[offset]; // eslint-disable-line
        while (ch !== lf && ch !== cr && ch !== lt) {
            if (++offset >= data.length) {
                break;
            }
            token += String.fromCharCode(ch);
            ch = data[offset]; // eslint-disable-line
        }
        return token;
    };
    /**
     * Skips bytes until the given sequence is found.
     *
     * @private
     * @param {Uint8Array} data - Buffer to search.
     * @param {number} offset - Starting offset.
     * @param {Uint8Array} what - Sequence to find.
     * @returns {number} Number of bytes skipped.
     */
    _PdfCrossReference.prototype._skipUntil = function (data, offset, what) {
        var length = what.length;
        var dataLength = data.length;
        var skipped = 0;
        while (offset < dataLength) {
            var i = 0;
            while (i < length && data[offset + i] === what[i]) { // eslint-disable-line
                ++i;
            }
            if (i >= length) {
                break;
            }
            offset++;
            skipped++;
        }
        return skipped;
    };
    /**
     * Indexes objects by scanning the entire PDF stream when no valid XRef exists.
     *
     * @private
     * @returns {_PdfDictionary} Best trailer dictionary found.
     */
    _PdfCrossReference.prototype._indexObjects = function () {
        var tab = 0x9;
        var lf = 0xa;
        var cr = 0xd;
        var space = 0x20;
        var percent = 0x25;
        var objRegExp = /^(\d+)\s+(\d+)\s+obj\b/;
        var endobjRegExp = /\bendobj[\b\s]$/;
        var nestedObjRegExp = /\s+(\d+\s+\d+\s+obj[\b\s<])$/;
        var checkContentLength = 25;
        var trailerBytes = new Uint8Array([116, 114, 97, 105, 108, 101, 114]);
        var startxrefBytes = new Uint8Array([115, 116, 97, 114, 116, 120, 114, 101, 102]);
        var objBytes = new Uint8Array([111, 98, 106]);
        var xrefBytes = new Uint8Array([47, 88, 82, 101, 102]);
        this._entries.length = 0;
        this._cacheMap.clear();
        var stream = this._stream;
        stream.position = 0;
        var buffer = stream.getBytes();
        var length = buffer.length;
        var position = stream.start;
        var trailers = [];
        var crossReferencePosition = [];
        while (position < length) {
            var ch = buffer[position]; // eslint-disable-line
            if (ch === tab || ch === lf || ch === cr || ch === space) {
                ++position;
                continue;
            }
            if (ch === percent) {
                do {
                    ++position;
                    if (position >= length) {
                        break;
                    }
                    ch = buffer[position]; // eslint-disable-line
                } while (ch !== lf && ch !== cr);
                continue;
            }
            var token = this._readToken(buffer, position);
            var m = void 0; // eslint-disable-line
            if (token.startsWith('xref') && (token.length === 4 || /\s/.test(token[4]))) {
                position += this._skipUntil(buffer, position, trailerBytes);
                trailers.push(position);
                position += this._skipUntil(buffer, position, startxrefBytes);
            }
            else {
                m = objRegExp.exec(token);
                if (m) {
                    var objectNumber = (m[1]) | 0;
                    var gen = (m[2]) | 0;
                    var contentLength = void 0;
                    var startPos = position + token.length;
                    var updateEntries = false;
                    if (!this._entries[objectNumber]) { // eslint-disable-line
                        updateEntries = true;
                    }
                    else if (this._entries[objectNumber].gen === gen) { // eslint-disable-line
                        try {
                            var subStream = stream.makeSubStream(startPos, stream.length - startPos);
                            var lexicalOperator = new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfLexicalOperator */ .MJ(subStream);
                            var parser = new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfParser */ .TI(lexicalOperator, null);
                            parser.getObject();
                            updateEntries = true;
                        }
                        catch (ex) {
                            updateEntries = !(ex instanceof _utils__WEBPACK_IMPORTED_MODULE_2__/* .ParserEndOfFileException */ .dMS);
                        }
                    }
                    if (updateEntries) {
                        var info = new _PdfObjectInformation();
                        info.offset = position - stream.start;
                        info.gen = gen;
                        info.uncompressed = true;
                        this._entries[objectNumber] = info; // eslint-disable-line
                        info.revisionId = -1;
                        this._recordEntryHistory(objectNumber, info, false);
                    }
                    while (startPos < buffer.length) {
                        var endPos = startPos + this._skipUntil(buffer, startPos, objBytes) + 4;
                        contentLength = endPos - position;
                        var checkPos = Math.max(endPos - checkContentLength, startPos);
                        var tokenStr = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesToString */ .n7p)(buffer.subarray(checkPos, endPos));
                        if (endobjRegExp.test(tokenStr)) {
                            break;
                        }
                        else {
                            var objToken = nestedObjRegExp.exec(tokenStr); // eslint-disable-line
                            if (objToken && objToken[1]) {
                                contentLength -= objToken[1].length;
                                break;
                            }
                        }
                        startPos = endPos;
                    }
                    var content = buffer.subarray(position, position + contentLength);
                    var xrefTagOffset = this._skipUntil(content, 0, xrefBytes);
                    if (xrefTagOffset < contentLength && content[xrefTagOffset + 5] < 64) {
                        crossReferencePosition.push(position - stream.start);
                        this._crossReferencePosition[position - stream.start] = 1;
                    }
                    position += contentLength;
                }
                else if (token.startsWith('trailer') && (token.length === 7 || /\s/.test(token[7]))) {
                    trailers.push(position);
                    position += this._skipUntil(buffer, position, startxrefBytes);
                }
                else {
                    position += token.length + 1;
                }
            }
        }
        for (var i = 0; i < crossReferencePosition.length; ++i) {
            this._startXRefQueue.push(crossReferencePosition[i]); // eslint-disable-line
            this._readXRef(true);
        }
        var trailerDict;
        for (var i = 0; i < trailers.length; ++i) {
            stream.position = trailers[i]; // eslint-disable-line
            var parser = new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfParser */ .TI(new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfLexicalOperator */ .MJ(stream), this, true, true);
            var obj = parser.getObject(); // eslint-disable-line
            if (!(0,_pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._isCommand */ .Zb)(obj, 'trailer')) {
                continue;
            }
            var dictionary = parser.getObject(); // eslint-disable-line
            if (!(dictionary instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP)) {
                continue;
            }
            try {
                var rootDict = dictionary.get('Root'); // eslint-disable-line
                if (!(rootDict instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP)) {
                    continue;
                }
                var pagesDict = rootDict.get('Pages'); // eslint-disable-line
                if (!(pagesDict instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP)) {
                    continue;
                }
                var pagesCount = pagesDict.get('Count');
                if (typeof pagesCount === 'undefined' || !Number.isInteger(pagesCount)) {
                    continue;
                }
            }
            catch (ex) {
                continue;
            }
            if (dictionary.has('ID')) {
                return dictionary;
            }
            trailerDict = dictionary;
        }
        if (trailerDict) {
            return trailerDict;
        }
        if (this._topDictionary) {
            return this._topDictionary;
        }
        throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT('Invalid PDF structure.', 'InvalidPDFException');
    };
    /**
     * Processes an XRef table and returns its trailer dictionary.
     *
     * @private
     * @param {_PdfParser} parser - Parser positioned after 'xref'.
     * @returns {_PdfDictionary} The trailer dictionary.
     */
    _PdfCrossReference.prototype._processXRefTable = function (parser) {
        if (typeof this._tableState === 'undefined') {
            var tableState = new _PdfCrossTableState();
            tableState.entryNum = 0;
            tableState.streamPos = parser.lexicalOperator.stream.position;
            tableState.parserBuf1 = parser.first;
            tableState.parserBuf2 = parser.second;
            this._tableState = tableState;
        }
        var obj = this._readXRefTable(parser);
        if (!(0,_pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._isCommand */ .Zb)(obj, 'trailer')) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Invalid XRef table: could not find trailer dictionary');
        }
        var topDictionary = parser.getObject(); // eslint-disable-line
        var dictionary;
        if (topDictionary) {
            if (topDictionary instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
                dictionary = topDictionary;
            }
            else if (topDictionary instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS && topDictionary.dictionary) {
                dictionary = topDictionary.dictionary;
            }
        }
        if (!dictionary) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Invalid cross reference: could not parse trailer dictionary');
        }
        this._tableState = undefined;
        return dictionary;
    };
    /**
     * Reads entries from an XRef table subsection.
     *
     * @private
     * @param {_PdfParser} parser - Parser to read entries from.
     * @returns {_PdfCommand} The command following the table.
     */
    _PdfCrossReference.prototype._readXRefTable = function (parser) {
        var stream = parser.lexicalOperator.stream;
        stream.position = this._tableState.streamPos;
        parser.first = this._tableState.parserBuf1;
        parser.second = this._tableState.parserBuf2;
        var obj; // eslint-disable-line
        while (true) { // eslint-disable-line
            if (typeof this._tableState.firstEntryNum === 'undefined' || typeof this._tableState.entryCount === 'undefined') {
                obj = parser.getObject();
                if ((0,_pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._isCommand */ .Zb)(obj, 'trailer')) {
                    break;
                }
                this._tableState.firstEntryNum = obj;
                this._tableState.entryCount = parser.getObject();
            }
            var first = this._tableState.firstEntryNum;
            var count = this._tableState.entryCount;
            if (!Number.isInteger(first) || !Number.isInteger(count)) {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Invalid cross reference: wrong types in subsection header');
            }
            for (var i = this._tableState.entryNum; i < count; i++) {
                this._tableState.streamPos = stream.position;
                this._tableState.entryNum = i;
                this._tableState.parserBuf1 = parser.first;
                this._tableState.parserBuf2 = parser.second;
                var entry = new _PdfObjectInformation();
                entry.offset = parser.getObject();
                entry.gen = parser.getObject();
                var type = parser.getObject();
                if (type) {
                    switch (type.command) {
                        case 'f':
                            entry.free = true;
                            break;
                        case 'n':
                            entry.uncompressed = true;
                            break;
                    }
                }
                if (!Number.isInteger(entry.offset) || !Number.isInteger(entry.gen) || !(entry.free || entry.uncompressed)) {
                    throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7("Invalid entry in cross reference subsection: " + first + ", " + count);
                }
                if (i === 0 && entry.free && first === 1) {
                    first = 0;
                }
                if (!this._entries[i + first]) {
                    this._entries[i + first] = entry;
                }
                entry.revisionId = this._currentRevisionId;
                this._recordEntryHistory(i + first, entry, true);
            }
            this._tableState.entryNum = 0;
            this._tableState.streamPos = stream.position;
            this._tableState.parserBuf1 = parser.first;
            this._tableState.parserBuf2 = parser.second;
            this._tableState.firstEntryNum = undefined;
            this._tableState.entryCount = undefined;
        }
        if (this._entries[0] && !this._entries[0].free) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Invalid XRef table: unexpected first object');
        }
        return obj;
    };
    /**
     * Processes an XRef stream and returns its dictionary.
     *
     * @private
     * @param {_PdfStream} stream - The XRef stream.
     * @returns {_PdfDictionary} The stream dictionary.
     */
    _PdfCrossReference.prototype._processXRefStream = function (stream) {
        if (typeof this._streamState === 'undefined') {
            var streamParameters = stream.dictionary;
            var streamState = new _PdfStreamState();
            var index = streamParameters.getArray('Index');
            if (!index) {
                index = [0, streamParameters.get('Size')];
            }
            streamState.entryRanges = index;
            streamState.byteWidths = streamParameters.getArray('W');
            streamState.entryNum = 0;
            streamState.streamPos = stream.position;
            this._streamState = streamState;
        }
        this._readXRefStream(stream);
        this._streamState = undefined;
        return stream.dictionary;
    };
    /**
     * Reads entries from an XRef stream into internal state.
     *
     * @private
     * @param {_PdfStream} stream - Stream to read.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._readXRefStream = function (stream) {
        stream.position = this._streamState.streamPos;
        var typeFieldWidth = this._streamState.byteWidths[0];
        var offsetFieldWidth = this._streamState.byteWidths[1];
        var generationFieldWidth = this._streamState.byteWidths[2];
        var entryRanges = this._streamState.entryRanges;
        while (entryRanges.length > 0) {
            var first = entryRanges[0];
            var n = entryRanges[1];
            if (!Number.isInteger(first) || !Number.isInteger(n)) {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7("Invalid XRef range fields: " + first + ", " + n);
            }
            if (!Number.isInteger(typeFieldWidth) || !Number.isInteger(offsetFieldWidth) || !Number.isInteger(generationFieldWidth)) {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7("Invalid XRef entry fields length: " + first + ", " + n);
            }
            for (var i = this._streamState.entryNum; i < n; ++i) {
                this._streamState.entryNum = i;
                this._streamState.streamPos = stream.position;
                var type = 0;
                var offset = 0;
                var generation = 0;
                for (var j = 0; j < typeFieldWidth; ++j) {
                    var typeByte = stream.getByte();
                    if (typeByte === -1) {
                        throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('invalid cross reference byte width type.');
                    }
                    type = (type << 8) | typeByte;
                }
                if (typeFieldWidth === 0) {
                    type = 1;
                }
                for (var j = 0; j < offsetFieldWidth; ++j) {
                    var offsetByte = stream.getByte();
                    if (offsetByte === -1) {
                        throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('invalid cross reference byte width offset.');
                    }
                    offset = (offset << 8) | offsetByte;
                }
                for (var j = 0; j < generationFieldWidth; ++j) {
                    var generationByte = stream.getByte();
                    if (generationByte === -1) {
                        throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('invalid cross reference byte width generation.');
                    }
                    generation = (generation << 8) | generationByte;
                }
                var entry = new _PdfObjectInformation();
                entry.offset = offset;
                entry.gen = generation;
                switch (type) {
                    case 0:
                        entry.free = true;
                        break;
                    case 1:
                        entry.uncompressed = true;
                        break;
                    case 2:
                        entry.compressed = true;
                        break;
                    default:
                        throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7("Invalid XRef entry type: " + type);
                }
                if (!this._entries[first + i]) {
                    this._entries[first + i] = entry;
                }
                entry.revisionId = this._currentRevisionId;
                this._recordEntryHistory(first + i, entry, true);
            }
            this._streamState.entryNum = 0;
            this._streamState.streamPos = stream.position;
            entryRanges.splice(0, 2);
        }
    };
    /**
     * Returns the document catalog (root) dictionary.
     *
     * @private
     * @returns {_PdfDictionary} The root dictionary.
     */
    _PdfCrossReference.prototype._getCatalogObj = function () {
        return this._root;
    };
    _PdfCrossReference.prototype._flushBuffer = function (data) {
        if (data.length === 0) {
            return;
        }
        var chunk = new Uint8Array(data.length);
        for (var i = 0; i < data.length; i++) {
            chunk[i] = data[i];
        }
        this._uint8Chunks.push(chunk);
        this._bufferLength += chunk.length;
        data.length = 0;
    };
    /**
     * Serializes and returns the full PDF bytes synchronously.
     *
     * @private
     * @returns {Uint8Array} Serialized document bytes.
     */
    _PdfCrossReference.prototype._save = function () {
        this._uint8Chunks = [];
        this._bufferLength = 0;
        if (this._isUpdateEncrypt) {
            this._document.fileStructure.isIncrementalUpdate = false;
            this._document.fileStructure._crossReferenceType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream;
        }
        var buffer = [37, 80, 68, 70, 45];
        this._writeString("" + this._version + this._newLine, buffer);
        buffer.push(0x25, 0x83, 0x92, 0xfa, 0xfe);
        this._writeString(this._newLine, buffer);
        var result;
        var offset = 0;
        if (this._signatureCollection && this._signatureCollection.length > 0) {
            if (this._isCrossReferenceStream) {
                this._document.fileStructure.crossReferenceType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream;
            }
            else if (this._isCrossReferenceTable) {
                this._document.fileStructure.crossReferenceType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.table;
            }
            var totalSignatures = this._signatureCollection.length;
            for (var i = 0; i < totalSignatures; i++) {
                var signature = this._signatureCollection[i];
                if (signature._enabledValiadtionAppearance) {
                    signature._setValidationAppearance();
                }
                signature._catalogBeginSave();
            }
        }
        if (!this._document.fileStructure.isIncrementalUpdate) {
            this._currentLength = 0;
            this._objectCollection = new _PdfMainObjectCollection(this);
            if (this._isUpdateEncrypt && this._newEncrypt) {
                this._encrypt = this._newEncrypt;
            }
            this._writeObjectCollection(this._objectCollection._mainObjectCollection, buffer);
            if (buffer.length > 0) {
                this._flushBuffer(buffer);
            }
            result = new Uint8Array(this._bufferLength);
        }
        else {
            this._currentLength = this._stream.length;
            if (this._document._fileStructure._crossReferenceType === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream) {
                this._saveAsStream(this._currentLength, buffer);
            }
            else {
                this._saveAsTable(this._currentLength, buffer);
            }
            if (buffer.length > 0) {
                this._flushBuffer(buffer);
            }
            result = new Uint8Array(this._stream.length + this._bufferLength);
            result.set(this._stream.bytes);
            offset = this._stream.length;
        }
        for (var _i = 0, _a = this._uint8Chunks; _i < _a.length; _i++) {
            var chunk = _a[_i];
            result.set(chunk, offset);
            offset += chunk.length;
        }
        if (this._signatureCollection && this._signatureCollection.length > 0) {
            var totalSignatures = this._signatureCollection.length;
            for (var i = 0; i < totalSignatures; i++) {
                this._signature = this._signatureCollection[i]._signatureDictionary;
                this._signature._documentSaved(result);
            }
        }
        if (!this._document.fileStructure.isIncrementalUpdate) {
            var stream = new _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfStream */ .Ax(result);
            this._stream = stream;
            this._document._stream = stream;
        }
        this._uint8Chunks = [];
        return result;
    };
    /**
     * Saves objects as a cross-reference stream.
     *
     * @private
     * @param {number} currentLength - Current file length prior to writing.
     * @param {number[]} buffer - Buffer to append to.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._saveAsStream = function (currentLength, buffer) {
        var _this = this;
        var objectStreamCollection = new Map();
        this._indexes = [];
        this._indexes.push(0, 1);
        this._offsets = [];
        var flushThreshold = 512000; // 500KB threshold
        this._cacheMap.forEach(function (value) {
            var dictionary = value instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS ? value.dictionary :
                value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP ? value : undefined;
            if (dictionary) {
                dictionary._isProcessed = false;
            }
        });
        this._cacheMap.forEach(function (value, key) {
            if (value instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
                var dictionary = value.dictionary;
                if (dictionary && dictionary._updated && (!dictionary.isCatalog || _this._allowCatalog) && !dictionary._isProcessed) {
                    var cipher = void 0;
                    if (_this._encrypt) {
                        cipher = _this._encrypt._createCipherTransform(key.objectNumber, key.generationNumber);
                    }
                    _this._updatedDictionary(currentLength, key, buffer, value, cipher);
                    dictionary._isProcessed = true;
                    if (buffer.length > flushThreshold) {
                        _this._flushBuffer(buffer);
                    }
                }
            }
        });
        this._cacheMap.forEach(function (value, key) {
            if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
                if (value._updated && !value.isCatalog && !value._isProcessed || value._isSignature) {
                    if (value._isSignature) {
                        _this._updatedDictionary(currentLength, key, buffer, value);
                    }
                    else {
                        _this._writeArchiveStream(objectStreamCollection, key, value);
                    }
                }
                else if (value._updated && (value.isCatalog || _this._allowCatalog)) {
                    _this._updatedDictionary(currentLength, key, buffer, value);
                    if (buffer.length > flushThreshold) {
                        _this._flushBuffer(buffer);
                    }
                }
            }
            else if (value instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
                var dictionary = value.dictionary;
                if (dictionary && dictionary._updated && (!dictionary.isCatalog || _this._allowCatalog) && !dictionary._isProcessed) {
                    _this._updatedDictionary(currentLength, key, buffer, value);
                    if (buffer.length > flushThreshold) {
                        _this._flushBuffer(buffer);
                    }
                }
            }
        });
        this._objectStream = undefined;
        this._objectStreamCollection = objectStreamCollection;
        this._writeXrefStream(buffer);
    };
    /**
     * Writes the XRef stream and related structures into the buffer.
     *
     * @private
     * @param {number[]} buffer - Buffer to write to.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeXrefStream = function (buffer) {
        var _this = this;
        this._objectStreamCollection.forEach(function (value, key) {
            var _a;
            value._save(buffer, _this._currentLength);
            if (Array.isArray(value._collection)) {
                (_a = _this._indexes).push.apply(_a, value._collection);
            }
            _this._indexes.push(key.objectNumber, 1);
            if (buffer.length > 524288) {
                _this._flushBuffer(buffer);
            }
        });
        var formatValue = Math.max((0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getSize */ .f2D)(this._currentLength + this._bufferLength + buffer.length), (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._getSize */ .f2D)(this._nextReferenceNumber));
        var newRef = this._getNextReference();
        this._indexes.push(newRef.objectNumber, 1);
        var newStartXref = this._currentLength + this._bufferLength + buffer.length;
        var newXref = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP(this);
        newXref.set('Type', _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG.get('XRef'));
        newXref.set('Index', this._indexes);
        newXref.set('W', [1, formatValue, 1]);
        this._copyTrailer(newXref);
        var newXrefData = [];
        this._writeLong(0, 1, newXrefData);
        this._writeLong(0, formatValue, newXrefData);
        this._writeLong(-1, 1, newXrefData);
        if (this._offsets.length > 0) {
            for (var index = 0; index < this._offsets.length; index++) {
                this._writeLong(1, 1, newXrefData);
                this._writeLong(this._offsets[index], formatValue, newXrefData);
                this._writeLong(0, 1, newXrefData);
            }
        }
        if (this._objectStreamCollection.size > 0) {
            this._objectStreamCollection.forEach(function (value, key) {
                for (var index = 0; index < value._length; index++) {
                    _this._writeLong(2, 1, newXrefData);
                    _this._writeLong(key.objectNumber, formatValue, newXrefData);
                    _this._writeLong(index, 1, newXrefData);
                }
                _this._writeLong(1, 1, newXrefData);
                _this._writeLong(value._archiveOffset, formatValue, newXrefData);
                _this._writeLong(0, 1, newXrefData);
            });
        }
        this._writeLong(1, 1, newXrefData);
        this._writeLong(newStartXref, formatValue, newXrefData);
        this._writeLong(0, 1, newXrefData);
        newXref.set('Length', newXrefData.length);
        var newXrefStream = new _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfStream */ .Ax(newXrefData, newXref, 0, newXrefData.length);
        var cipher;
        if (this._encrypt) {
            cipher = this._encrypt._createCipherTransform(newRef.objectNumber, newRef.generationNumber);
        }
        this._writeObject(newXrefStream, buffer, newRef, cipher, true);
        this._writeString("startxref" + this._newLine + newStartXref + this._newLine + "%%EOF" + this._newLine, buffer);
        if (buffer.length > 0) {
            this._flushBuffer(buffer);
        }
    };
    /**
     * Writes an updated dictionary object to the output and records offsets.
     *
     * @private
     * @param {number} currentLength - Current output length.
     * @param {_PdfReference} key - Object reference.
     * @param {number[]} buffer - Output buffer.
     * @param {any} value - Object value.
     * @param {_CipherTransform} [cipher] - Optional cipher transform.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._updatedDictionary = function (currentLength, key, buffer, value, // eslint-disable-line
    cipher) {
        this._indexes.push(key.objectNumber, 1);
        this._offsets.push(currentLength + this._bufferLength + buffer.length);
        this._writeObject(value, buffer, key, cipher);
        value._updated = false;
    };
    /**
     * Writes an XRef table into the buffer.
     *
     * @private
     * @param {number[]} buffer - Buffer to write to.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeXrefTable = function (buffer) {
        var _this = this;
        var tempBuffer = '';
        var collection = this._getSortedReferences(this._offsetReference); // eslint-disable-line
        collection.forEach(function (value, key) {
            var offsetString = _this._processString(value.toString(), 10);
            var genString = _this._processString(key.generationNumber ? '0' : '', 5);
            if (value !== 0) {
                tempBuffer += offsetString + " " + genString + " n" + _this._newLine;
            }
            else {
                tempBuffer += offsetString + " " + genString + " f" + _this._newLine;
            }
        });
        var newStartXref = buffer.length + this._bufferLength;
        var xrefHeader = "xref" + this._newLine;
        var xrefEntry = "0 " + (collection.size + 1) + this._newLine;
        var initialEntry = "0000000000 65535 f" + this._newLine;
        this._writeString(xrefHeader + xrefEntry + initialEntry, buffer);
        this._writeXref(buffer, tempBuffer, newStartXref);
        if (buffer.length > 512000) { // 500KB threshold
            this._flushBuffer(buffer);
        }
    };
    /**
     * Writes low-level XRef text and trailer into the buffer.
     *
     * @private
     * @param {number[]} buffer - Buffer to append to.
     * @param {string} tempBuffer - Precomputed entry lines.
     * @param {number} newStartXref - Offset of the new xref.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeXref = function (buffer, tempBuffer, newStartXref) {
        this._writeString(tempBuffer, buffer);
        this._writeString("trailer" + this._newLine, buffer);
        var newXref = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP(this);
        this._copyTrailer(newXref);
        this._writeDictionary(newXref, buffer, this._newLine);
        this._writeString("startxref" + this._newLine + newStartXref + this._newLine + "%%EOF" + this._newLine, buffer);
    };
    /**
     * Pads a numeric string with leading zeros to the desired length.
     *
     * @private
     * @param {string} value - Value to pad.
     * @param {number} length - Desired length.
     * @returns {string} Padded string.
     */
    _PdfCrossReference.prototype._processString = function (value, length) {
        while (value.length < length) {
            value = '0' + value;
        }
        return value;
    };
    /**
     * Copies trailer keys (Root/Info/Encrypt) into a new xref dictionary.
     *
     * @private
     * @param {_PdfDictionary} newXref - Dictionary to populate.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._copyTrailer = function (newXref) {
        var reference = this._getNextReference();
        newXref.set('Size', reference.objectNumber);
        if (this._document.fileStructure.isIncrementalUpdate) {
            newXref.set('Prev', this._prevXRefOffset);
        }
        var root = this._trailer.getRaw('Root'); // eslint-disable-line
        if (typeof root !== 'undefined' && root !== null) {
            newXref.set('Root', root);
        }
        var info = this._trailer.getRaw('Info'); // eslint-disable-line
        if (typeof info !== 'undefined' && info !== null) {
            newXref.set('Info', info);
        }
        var encrypt = this._trailer.getRaw('Encrypt'); // eslint-disable-line
        if (typeof encrypt !== 'undefined' && encrypt !== null) {
            newXref.set('Encrypt', encrypt);
        }
        if (this._ids && this._ids.length > 0) {
            this._ids = [
                this._ids[0],
                this._computeMessageDigest(this._currentLength)
            ];
            newXref.set('ID', this._ids);
        }
    };
    /**
     * Computes a message digest used for signature or ID updates.
     *
     * @private
     * @param {number} size - Current size used in the digest.
     * @returns {string} Hex digest string.
     */
    _PdfCrossReference.prototype._computeMessageDigest = function (size) {
        var _this = this;
        var time = Math.floor(Date.now() / 1000);
        var buffer = [time.toString(), '', size.toString()];
        var info = this._trailer.getRaw('Info');
        var crossReferenceInfo = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP();
        if (info && info instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
            info.forEach(function (key, value) {
                if (value && typeof value === 'string') {
                    crossReferenceInfo.set(key, (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._stringToPdfString */ .FMZ)(value));
                }
            });
        }
        crossReferenceInfo.forEach(function (key, value) {
            buffer.push(value);
        });
        var array = [];
        buffer.forEach(function (str) {
            _this._writeString(str, array);
        });
        return (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesToString */ .n7p)((new _security_encryptors_messageDigest5__WEBPACK_IMPORTED_MODULE_6__/* ._MD5 */ .g().hash(new Uint8Array(array))));
    };
    /**
     * Allocates the next object reference number.
     *
     * @private
     * @returns {_PdfReference} New reference object.
     */
    _PdfCrossReference.prototype._getNextReference = function () {
        var reference = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG(this._nextReferenceNumber++, 0);
        reference._isNew = true;
        return reference;
    };
    /**
     * Writes a PDF object (dictionary, stream, array, number, or string) into the output
     * buffer, applying optional encryption and handling reference wrappers when present.
     *
     * @private
     * @param {_PdfDictionary | _PdfBaseStream | any} obj - The PDF object to serialize.
     * @param {number[]} buffer - The output buffer receiving encoded bytes.
     * @param {_PdfReference} [reference] - Optional object reference used to wrap the output in an `obj` / `endobj` container.
     * @param {_CipherTransform} [transform] - Optional cipher transform applied to encrypt stream or string values.
     * @param {boolean} [isCrossReference] - Indicates whether this object belongs to a cross-reference section.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeObject = function (obj, // eslint-disable-line
    buffer, reference, transform, isCrossReference) {
        var _this = this;
        if (reference && reference instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
            this._writeString(reference.objectNumber + " " + reference.generationNumber + " obj" + this._newLine, buffer);
        }
        if (obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
            this._writeDictionary(obj, buffer, this._newLine, transform, isCrossReference);
        }
        else if (obj instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
            this._writeStream(obj, buffer, transform, isCrossReference);
        }
        else if (Array.isArray(obj)) {
            this._writeString('[ ', buffer);
            obj.forEach(function (value, index) {
                if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                    _this._writeString(value.objectNumber + " " + value.generationNumber + " R", buffer);
                }
                else if (Array.isArray(value)) {
                    _this._writeString('[ ', buffer);
                    value.forEach(function (nestedValue) {
                        if (nestedValue instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                            _this._writeString(nestedValue.objectNumber + " " + nestedValue.generationNumber + " R", buffer);
                        }
                        else if (nestedValue instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG) {
                            _this._writeString("/" + (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._escapePdfName */ .ESc)(nestedValue.name), buffer);
                        }
                        else {
                            _this._writeString(nestedValue + " ", buffer);
                        }
                    });
                    _this._writeString(']', buffer);
                }
                else if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG) {
                    _this._writeString("/" + (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._escapePdfName */ .ESc)(value.name), buffer);
                }
                else if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
                    _this._writeDictionary(value, buffer, _this._newLine, transform, isCrossReference);
                }
                else if (typeof (value) === 'string') {
                    if ((0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._hasUnicodeCharacters */ .PTY)(value)) {
                        var bytes = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._stringToBytes */ .XNM)(value);
                        var text = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._byteArrayToHexString */ .g7e)(bytes);
                        _this._writeString('<', buffer);
                        _this._writeString("" + text, buffer);
                        _this._writeString('>', buffer);
                    }
                    else {
                        _this._writeString(value + "\n", buffer);
                    }
                }
                else {
                    _this._writeString(value + "\n", buffer);
                }
                if (index < obj.length - 1) {
                    _this._writeString(' ', buffer);
                }
            });
            this._writeString(']', buffer);
            this._writeString('\n', buffer);
        }
        else if (typeof obj === 'number') {
            this._writeString(obj + "\n", buffer);
        }
        else if (typeof obj === 'string') {
            this._writeString("(" + (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._escapePdfName */ .ESc)(obj) + ")\n", buffer);
        }
        if (obj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG) {
            if (obj.name.indexOf(' ') !== -1) {
                obj.name = obj.name.replace(/ /g, '#20'); // eslint-disable-line
            }
            var escapedName = obj.name;
            this._writeString("/" + escapedName, buffer);
        }
        if (reference && reference instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
            this._writeString("endobj" + this._newLine, buffer);
        }
    };
    /**
     * Writes a dictionary object into the output buffer using the specified spacing
     * and optionally applies encryption or cross reference rules.
     *
     * @private
     * @param {_PdfDictionary} dictionary - The dictionary to serialize into the buffer.
     * @param {number[]} buffer - The output buffer receiving serialized bytes.
     * @param {string} spaceChar - The spacing string written between dictionary entries.
     * @param {_CipherTransform} [transform] - Optional cipher transform for encrypting values.
     * @param {boolean} [isCrossReference] - Indicates whether the dictionary belongs to a cross reference stream.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeDictionary = function (dictionary, buffer, spaceChar, transform, isCrossReference) {
        var _this = this;
        if (dictionary._currentObj) {
            dictionary._currentObj._beginSave();
        }
        if (dictionary._isFont) {
            this._writeFontDictionary(dictionary);
        }
        this._writeString("<<" + spaceChar, buffer);
        if (dictionary._isSignature && this._signatureCollection && this._signatureCollection.length > 0) {
            var matchingSignature = this._signatureCollection.find(function (signature) {
                return signature._signatureDictionary._dictionary.objId === dictionary.objId;
            });
            if (matchingSignature) {
                matchingSignature._signatureDictionary._dictionarySave(buffer);
            }
        }
        dictionary.forEach(function (key, value) {
            _this._writeString("/" + (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._escapePdfName */ .ESc)(key) + " ", buffer);
            _this._writeValue(value, key, buffer, transform, isCrossReference);
            _this._writeString(spaceChar, buffer);
        });
        this._writeString(">>" + this._newLine, buffer);
    };
    /**
     * Ensures font-related dictionary entries are converted to references.
     *
     * @private
     * @param {_PdfDictionary} dictionary - Font dictionary to process.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeFontDictionary = function (dictionary) {
        if (dictionary.has('DescendantFonts')) {
            var fonts = dictionary.get('DescendantFonts'); // eslint-disable-line
            if (!Array.isArray(fonts)) {
                var reference = this._getNextReference();
                this._cacheMap.set(reference, fonts);
                dictionary.update('DescendantFonts', [reference]);
            }
        }
        this._createFontReference('ToUnicode', dictionary);
        this._createFontReference('FontFile2', dictionary);
        this._createFontReference('FontFile3', dictionary);
        this._createFontReference('FontDescriptor', dictionary);
    };
    /**
     * Ensures a font-related subkey is stored as an indirect reference.
     *
     * @private
     * @param {string} key - Dictionary key to convert.
     * @param {_PdfDictionary} dictionary - Dictionary to modify.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._createFontReference = function (key, dictionary) {
        if (dictionary.has(key)) {
            var fonts = dictionary.get(key); // eslint-disable-line
            if (!(fonts instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG)) {
                var reference = this._getNextReference();
                this._cacheMap.set(reference, fonts);
                if (this._document.fileStructure.isIncrementalUpdate === false && this._objectCollection &&
                    this._objectCollection._mainObjectCollection) {
                    this._objectCollection._mainObjectCollection.set(reference, fonts);
                }
                dictionary.update(key, reference);
            }
        }
    };
    /**
     * Writes a stream object into the output buffer, optionally applying encryption
     * or handling cross-reference stream rules.
     *
     * @private
     * @param {_PdfBaseStream} stream - The source PDF stream to write.
     * @param {number[]} buffer - The output buffer receiving the encoded stream.
     * @param {_CipherTransform} [transform] - Optional cipher transform used to encrypt stream data.
     * @param {boolean} [isCrossReference] - Indicates whether the stream is part of a cross-reference structure.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeStream = function (stream, buffer, transform, isCrossReference) {
        var value;
        var streamBuffer = [];
        if (!isCrossReference) {
            if (stream._isCompress && !stream._isImage) {
                value = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._compressStream */ .GZ8)(stream);
            }
            else {
                value = stream.getString();
            }
            if (transform) {
                value = transform.encryptString(value);
            }
        }
        else {
            value = stream.getString();
        }
        this._writeString(value, streamBuffer);
        stream.dictionary.update('Length', streamBuffer.length);
        this._writeDictionary(stream.dictionary, buffer, this._newLine, transform, isCrossReference);
        this._writeString("stream" + this._newLine, buffer);
        this._writeBytes(streamBuffer, buffer);
        this._writeString(this._newLine + "endstream" + this._newLine, buffer);
    };
    /**
     * Writes a value (name, reference, array, string, number, etc.) into the buffer.
     *
     * @private
     * @param {any} value - String to write.
     * @param {any} key - Destination buffer.
     * @param {Array<number>} buffer - buffer for the text.
     * @param {_CipherTransform} [transform] - String to write.
     * @param {boolean} [isCrossReference] - Destination buffer.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeValue = function (value, key, buffer, transform, isCrossReference) {
        if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG) {
            if (value.name.indexOf(' ') !== -1) {
                value.name = value.name.replace(/ /g, '#20'); // eslint-disable-line
            }
            var escapedName = (key === 'V' || key === 'AS') ? (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._escapePdfName */ .ESc)(value.name) : value.name;
            this._writeString("/" + escapedName, buffer);
        }
        else if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
            this._writeString(value.toString() + " R", buffer);
        }
        else if (Array.isArray(value)) {
            this._writeString('[', buffer);
            var first = true;
            for (var _i = 0, value_1 = value; _i < value_1.length; _i++) {
                var val = value_1[_i];
                if (!first) {
                    this._writeString(' ', buffer);
                }
                else {
                    first = false;
                }
                this._writeValue(val, key, buffer, transform, isCrossReference);
            }
            this._writeString(']', buffer);
        }
        else if (typeof value === 'string') {
            if (!isCrossReference && transform) {
                value = transform.encryptString(value);
            }
            var isUnicode = false;
            for (var i = 0; i < value.length; i++) {
                if (value.charCodeAt([i]) > 255) {
                    isUnicode = true;
                    break;
                }
            }
            if (isUnicode) {
                this._writeUnicodeString(value, buffer);
            }
            else {
                this._writeString("(" + this._escapeString(value) + ")", buffer);
            }
        }
        else if (typeof value === 'number') {
            this._writeString((0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._numberToString */ .$aN)(value), buffer);
        }
        else if (typeof value === 'boolean') {
            this._writeString(value.toString(), buffer);
        }
        else if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
            this._writeDictionary(value, buffer, this._newLine, transform, isCrossReference);
        }
        else if (value instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
            this._writeStream(value, buffer, transform, isCrossReference);
        }
        else if (value === null) {
            this._writeString('null', buffer);
        }
    };
    /**
     * Writes a Unicode string as big-endian bytes into the buffer.
     *
     * @private
     * @param {string} value - String to write.
     * @param {Array<number>} buffer - Destination buffer.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeUnicodeString = function (value, buffer) {
        var byteValues = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._stringToBigEndianBytes */ .skQ)(value);
        byteValues.unshift(254, 255);
        var data = [];
        byteValues.forEach(function (byte) {
            switch (byte) {
                case 40:
                case 41:
                    data.push(92);
                    data.push(byte);
                    break;
                case 13:
                    data.push(92);
                    data.push(114);
                    break;
                case 92:
                    data.push(92);
                    data.push(byte);
                    break;
                default:
                    data.push(byte);
                    break;
            }
        });
        buffer.push('('.charCodeAt(0) & 0xff);
        data.forEach(function (byte) {
            buffer.push(byte & 0xff);
        });
        buffer.push(')'.charCodeAt(0) & 0xff);
    };
    /**
     * Writes raw string characters into the numeric buffer.
     *
     * @private
     * @param {string} value - String to write.
     * @param {Array<number>} buffer - Destination buffer.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeString = function (value, buffer) {
        for (var i = 0; i < value.length; i++) {
            buffer.push(value.charCodeAt(i) & 0xff);
        }
    };
    /**
     * Writes raw bytes into the numeric buffer.
     *
     * @private
     * @param {number[]} data - Bytes to write.
     * @param {Array<number>} buffer - Destination buffer.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeBytes = function (data, buffer) {
        for (var i = 0; i < data.length; i++) {
            buffer.push(data[i]); // eslint-disable-line
        }
    };
    /**
     * Writes a multi-byte long integer into the buffer.
     *
     * @private
     * @param {number} value - Destination buffer.
     * @param {number} count - Destination buffer.
     * @param {Array<number>} buffer - Destination buffer.
     * @returns {void} nothing.
     */
    _PdfCrossReference.prototype._writeLong = function (value, count, buffer) {
        for (var i = count - 1; i >= 0; --i) {
            buffer.push(value >> (i << 3) & 0xff);
        }
    };
    /**
     * Escapes special characters in a string for PDF string literals.
     *
     * @private
     * @param {string} value - Input string.
     * @returns {string} Escaped string.
     */
    _PdfCrossReference.prototype._escapeString = function (value) {
        return value.replace(/([()\\\n\r])/g, function (substring) {
            if (substring === '\n') {
                return '\\n';
            }
            else if (substring === '\r') {
                return '\\r';
            }
            return "\\" + substring;
        });
    };
    _PdfCrossReference.prototype._destroy = function () {
        this._entries = undefined;
        if (this._pendingRefs) {
            this._pendingRefs.clear();
            this._pendingRefs = undefined;
        }
        if (this._cacheMap) {
            this._cacheMap.clear();
        }
        if (this._offsetReference) {
            this._offsetReference.clear();
        }
        if (this._objectStreamCollection) {
            this._objectStreamCollection.clear();
        }
        if (this._objectCollection) {
            this._objectCollection = undefined;
        }
        this._offsets = [];
        this._startXRefQueue = [];
        this._root = undefined;
        this._startXRefQueue = undefined;
        this._stream = undefined;
        this._streamState = undefined;
        this._tableState = undefined;
        this._topDictionary = undefined;
        this._trailer = undefined;
        this._version = undefined;
        this._crossReferencePosition = undefined;
    };
    _PdfCrossReference.prototype._writeObjectCollection = function (objectCollection, buffer) {
        var _this = this;
        var objectStreamCollection = new Map();
        this._indexes = [];
        this._indexes.push(0, 1);
        var flushThreshold = 512000;
        objectCollection.forEach(function (value, key) {
            _this._writeObjectToBuffer(key, value, buffer, objectStreamCollection);
            if (buffer.length > flushThreshold) {
                _this._flushBuffer(buffer);
            }
        });
        if (this._cacheMap.size > objectCollection.size) {
            this._cacheMap.forEach(function (value, key) {
                if (!objectCollection.has(key)) {
                    _this._writeObjectToBuffer(key, value, buffer, objectStreamCollection);
                    if (buffer.length > flushThreshold) {
                        _this._flushBuffer(buffer);
                    }
                }
            });
        }
        if (this._document.fileStructure._crossReferenceType === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream) {
            this._objectStream = undefined;
            this._objectStreamCollection = objectStreamCollection;
            this._writeXrefStream(buffer);
        }
        else {
            this._writeXrefTable(buffer);
        }
    };
    _PdfCrossReference.prototype._saveAsTable = function (currentLength, buffer) {
        var _this = this;
        var tempBuffer = '';
        var flushThreshold = 512000; // 500KB threshold
        var processedCount = 0;
        this._cacheMap.forEach(function (value, key) {
            var dictionary;
            if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
                dictionary = value;
            }
            else if (value instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
                dictionary = value.dictionary;
            }
            if (dictionary || Array.isArray(value)) {
                if (Array.isArray(value) ||
                    (dictionary._updated && (!dictionary.isCatalog || _this._allowCatalog) || dictionary._isSignature)) {
                    var offsetString = _this._processString((currentLength + _this._bufferLength + buffer.length).toString(), 10);
                    var genString = _this._processString(key.generationNumber.toString(), 5);
                    tempBuffer += key.objectNumber + " 1" + _this._newLine + offsetString + " " + genString + " n" + _this._newLine;
                    _this._writeObject(value, buffer, key);
                    processedCount++;
                    if (buffer.length > flushThreshold || processedCount % 2 === 0) {
                        _this._flushBuffer(buffer);
                    }
                }
            }
        });
        var newStartXref = this._bufferLength + buffer.length + currentLength;
        this._writeString("xref" + this._newLine + "0 1" + this._newLine + "0000000000 65535 f" + this._newLine, buffer);
        this._writeXref(buffer, tempBuffer, newStartXref);
        if (buffer.length > 0) {
            this._flushBuffer(buffer);
        }
    };
    _PdfCrossReference.prototype._writeArchiveStream = function (objectStreamCollection, key, value) {
        if (typeof this._objectStream === 'undefined' || this._objectStream._length === 100) {
            var archiveObj = new _PdfArchievedStream(this);
            objectStreamCollection.set(archiveObj._reference, archiveObj);
            this._objectStream = archiveObj;
        }
        this._objectStream._writeObject(key, value);
    };
    _PdfCrossReference.prototype._writeObjectToBuffer = function (key, value, buffer, // eslint-disable-line
    objectStreamCollection) {
        var cipher;
        if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP && value.isCatalog) {
            this._writeToBuffer(buffer, key, value);
        }
        else if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG) {
            if (this._document.fileStructure._crossReferenceType === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream) {
                this._writeArchiveStream(objectStreamCollection, key, value);
            }
            else {
                this._writeToBuffer(buffer, key, value);
            }
        }
        else if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
            var type = value.get('Filter');
            var typeIsFilter = type && type.name === 'Standard';
            if (this._document.fileStructure._crossReferenceType === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream) {
                if (!typeIsFilter && !value._isSignature) {
                    this._writeArchiveStream(objectStreamCollection, key, value);
                }
                else {
                    this._writeToBuffer(buffer, key, value);
                }
            }
            else {
                this._offsetReference.set(key, this._bufferLength + buffer.length);
                this._indexes.push(key.objectNumber, 1);
                this._writeObject(value, buffer, key);
            }
        }
        else {
            if (value instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
                var dictionary = value.dictionary;
                if (this._isUpdateEncrypt) {
                    if (dictionary && !dictionary.isCatalog) {
                        if (this._encrypt) {
                            cipher = this._encrypt._createCipherTransform(key.objectNumber, key.generationNumber);
                        }
                        dictionary._updated = false;
                    }
                }
                else if (dictionary && dictionary._updated && !dictionary.isCatalog) {
                    if (this._encrypt) {
                        cipher = this._encrypt._createCipherTransform(key.objectNumber, key.generationNumber);
                    }
                    dictionary._updated = false;
                }
            }
            else if (!Array.isArray(value) && typeof value !== 'number' && typeof value !== 'string') {
                return;
            }
            this._writeToBuffer(buffer, key, value, cipher);
        }
    };
    _PdfCrossReference.prototype._writeToBuffer = function (buffer, key, value, cipher) {
        this._offsets.push(this._bufferLength + buffer.length);
        this._offsetReference.set(key, this._bufferLength + buffer.length);
        this._indexes.push(key.objectNumber, 1);
        this._writeObject(value, buffer, key, cipher);
        if (buffer.length > 512000) { // 500KB threshold
            this._flushBuffer(buffer);
        }
    };
    _PdfCrossReference.prototype._getSortedReferences = function (collection) {
        var entriesArray = []; // eslint-disable-line
        collection.forEach(function (value, key) {
            entriesArray.push([key, value]);
        });
        entriesArray.sort(function (a, b) {
            return a[0].objectNumber - b[0].objectNumber;
        });
        var sortedCollection = new Map(); // eslint-disable-line
        var lastObjectNumber = 1;
        for (var _i = 0, entriesArray_1 = entriesArray; _i < entriesArray_1.length; _i++) {
            var _a = entriesArray_1[_i], key = _a[0], value = _a[1];
            var currentObjectNumber = key.objectNumber;
            while (lastObjectNumber < currentObjectNumber) {
                sortedCollection.set({ objectNumber: lastObjectNumber }, 0);
                lastObjectNumber++;
            }
            sortedCollection.set(key, value);
            lastObjectNumber = currentObjectNumber + 1;
        }
        return sortedCollection;
    };
    _PdfCrossReference.prototype._saveAsync = function () {
        return __awaiter(this, void 0, void 0, function () {
            var buffer, result, offset, totalSignatures, i, objectCollection, _i, _a, chunk, totalSignatures, i, stream;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this._uint8Chunks = [];
                        this._bufferLength = 0;
                        buffer = [37, 80, 68, 70, 45];
                        return [4 /*yield*/, this._writeStringAsync("" + this._version + this._newLine, buffer)];
                    case 1:
                        _b.sent();
                        buffer.push(0x25, 0x83, 0x92, 0xfa, 0xfe);
                        return [4 /*yield*/, this._writeStringAsync(this._newLine, buffer)];
                    case 2:
                        _b.sent();
                        offset = 0;
                        if (!(this._signatureCollection && this._signatureCollection.length > 0)) return [3 /*break*/, 6];
                        if (this._isCrossReferenceStream) {
                            this._document.fileStructure.crossReferenceType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream;
                        }
                        else if (this._isCrossReferenceTable) {
                            this._document.fileStructure.crossReferenceType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.table;
                        }
                        totalSignatures = this._signatureCollection.length;
                        i = 0;
                        _b.label = 3;
                    case 3:
                        if (!(i < totalSignatures)) return [3 /*break*/, 6];
                        this._signatureCollection[i]._catalogBeginSave();
                        if (!(i % 50 === 0)) return [3 /*break*/, 5];
                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 0); })];
                    case 4:
                        _b.sent(); // eslint-disable-line
                        _b.label = 5;
                    case 5:
                        i++;
                        return [3 /*break*/, 3];
                    case 6:
                        if (!!this._document.fileStructure.isIncrementalUpdate) return [3 /*break*/, 10];
                        this._currentLength = 0;
                        objectCollection = new _PdfMainObjectCollection(this);
                        return [4 /*yield*/, this._writeObjectCollectionAsync(objectCollection._mainObjectCollection, buffer)];
                    case 7:
                        _b.sent();
                        if (!(buffer.length > 0)) return [3 /*break*/, 9];
                        return [4 /*yield*/, this._flushBufferAsync(buffer)];
                    case 8:
                        _b.sent();
                        _b.label = 9;
                    case 9:
                        result = new Uint8Array(this._bufferLength);
                        return [3 /*break*/, 17];
                    case 10:
                        this._currentLength = this._stream.length;
                        if (!(this._document._fileStructure._crossReferenceType === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream)) return [3 /*break*/, 12];
                        return [4 /*yield*/, this._saveAsStreamAsync(this._currentLength, buffer)];
                    case 11:
                        _b.sent();
                        return [3 /*break*/, 14];
                    case 12: return [4 /*yield*/, this._saveAsTableAsync(this._currentLength, buffer)];
                    case 13:
                        _b.sent();
                        _b.label = 14;
                    case 14:
                        if (!(buffer.length > 0)) return [3 /*break*/, 16];
                        return [4 /*yield*/, this._flushBufferAsync(buffer)];
                    case 15:
                        _b.sent();
                        _b.label = 16;
                    case 16:
                        result = new Uint8Array(this._stream.length + this._bufferLength);
                        result.set(this._stream.bytes);
                        offset = this._stream.length;
                        _b.label = 17;
                    case 17:
                        for (_i = 0, _a = this._uint8Chunks; _i < _a.length; _i++) {
                            chunk = _a[_i];
                            result.set(chunk, offset);
                            offset += chunk.length;
                        }
                        if (!(this._signatureCollection && this._signatureCollection.length > 0)) return [3 /*break*/, 21];
                        totalSignatures = this._signatureCollection.length;
                        i = 0;
                        _b.label = 18;
                    case 18:
                        if (!(i < totalSignatures)) return [3 /*break*/, 21];
                        this._signature = this._signatureCollection[i]._signatureDictionary;
                        return [4 /*yield*/, this._signature._documentSavedAsync(result)];
                    case 19:
                        _b.sent();
                        _b.label = 20;
                    case 20:
                        i++;
                        return [3 /*break*/, 18];
                    case 21:
                        if (!this._document.fileStructure.isIncrementalUpdate) {
                            stream = new _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfStream */ .Ax(result);
                            this._stream = stream;
                            this._document._stream = stream;
                        }
                        this._uint8Chunks = [];
                        return [2 /*return*/, result];
                }
            });
        });
    };
    _PdfCrossReference.prototype._writeStringAsync = function (value, buffer) {
        return __awaiter(this, void 0, void 0, function () {
            var i;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        i = 0;
                        _a.label = 1;
                    case 1:
                        if (!(i < value.length)) return [3 /*break*/, 4];
                        buffer.push(value.charCodeAt(i) & 0xff);
                        if (!(i % 10000 === 0)) return [3 /*break*/, 3];
                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 0); })];
                    case 2:
                        _a.sent(); // eslint-disable-line
                        _a.label = 3;
                    case 3:
                        i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    _PdfCrossReference.prototype._writeObjectCollectionAsync = function (objectCollection, buffer) {
        return __awaiter(this, void 0, void 0, function () {
            var objectStreamCollection, flushThreshold, counter;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        objectStreamCollection = new Map();
                        this._indexes = [];
                        this._indexes.push(0, 1);
                        flushThreshold = 512000;
                        counter = 0;
                        objectCollection.forEach(function (value, key) { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        this._writeObjectToBuffer(key, value, buffer, objectStreamCollection);
                                        if (!(buffer.length > flushThreshold)) return [3 /*break*/, 2];
                                        return [4 /*yield*/, this._flushBufferAsync(buffer)];
                                    case 1:
                                        _a.sent();
                                        _a.label = 2;
                                    case 2:
                                        if (!(++counter % 100 === 0)) return [3 /*break*/, 4];
                                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 0); })];
                                    case 3:
                                        _a.sent(); // eslint-disable-line
                                        _a.label = 4;
                                    case 4: return [2 /*return*/];
                                }
                            });
                        }); });
                        this._cacheMap.forEach(function (value, key) { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!!objectCollection.has(key)) return [3 /*break*/, 4];
                                        this._writeObjectToBuffer(key, value, buffer, objectStreamCollection);
                                        if (!(buffer.length > flushThreshold)) return [3 /*break*/, 2];
                                        return [4 /*yield*/, this._flushBufferAsync(buffer)];
                                    case 1:
                                        _a.sent();
                                        _a.label = 2;
                                    case 2:
                                        if (!(++counter % 100 === 0)) return [3 /*break*/, 4];
                                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 0); })];
                                    case 3:
                                        _a.sent(); // eslint-disable-line
                                        _a.label = 4;
                                    case 4: return [2 /*return*/];
                                }
                            });
                        }); });
                        if (!(this._document.fileStructure._crossReferenceType === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCrossReferenceType */ .Wm.stream)) return [3 /*break*/, 2];
                        this._objectStream = undefined;
                        this._objectStreamCollection = objectStreamCollection;
                        return [4 /*yield*/, this._writeXrefStreamAsync(buffer)];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 2: return [4 /*yield*/, this._writeXrefTableAsync(buffer)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    _PdfCrossReference.prototype._flushBufferAsync = function (data) {
        return __awaiter(this, void 0, void 0, function () {
            var chunk, i;
            return __generator(this, function (_a) {
                if (data.length === 0) {
                    return [2 /*return*/];
                }
                chunk = new Uint8Array(data.length);
                for (i = 0; i < data.length; i++) {
                    chunk[i] = data[i];
                }
                this._uint8Chunks.push(chunk);
                this._bufferLength += chunk.length;
                data.length = 0;
                return [2 /*return*/];
            });
        });
    };
    _PdfCrossReference.prototype._writeXrefStreamAsync = function (buffer) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this._writeXrefStream(buffer);
                return [2 /*return*/];
            });
        });
    };
    _PdfCrossReference.prototype._writeXrefTableAsync = function (buffer) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this._writeXrefTable(buffer);
                return [2 /*return*/];
            });
        });
    };
    _PdfCrossReference.prototype._saveAsStreamAsync = function (currentLength, buffer) {
        return __awaiter(this, void 0, void 0, function () {
            var objectStreamCollection, flushThreshold, counter;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        objectStreamCollection = new Map();
                        this._indexes = [];
                        this._indexes.push(0, 1);
                        this._offsets = [];
                        flushThreshold = 512000;
                        counter = 0;
                        this._cacheMap.forEach(function (value, key) { return __awaiter(_this, void 0, void 0, function () {
                            var dictionary, cipher;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!(value instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS)) return [3 /*break*/, 4];
                                        dictionary = value.dictionary;
                                        if (!(dictionary && dictionary._updated && (!dictionary.isCatalog || this._allowCatalog) && !dictionary._isProcessed)) return [3 /*break*/, 4];
                                        cipher = void 0;
                                        if (this._encrypt) {
                                            cipher = this._encrypt._createCipherTransform(key.objectNumber, key.generationNumber);
                                        }
                                        this._updatedDictionary(currentLength, key, buffer, value, cipher);
                                        dictionary._isProcessed = true;
                                        if (!(buffer.length > flushThreshold)) return [3 /*break*/, 2];
                                        return [4 /*yield*/, this._flushBufferAsync(buffer)];
                                    case 1:
                                        _a.sent();
                                        _a.label = 2;
                                    case 2:
                                        if (!(++counter % 100 === 0)) return [3 /*break*/, 4];
                                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 0); })];
                                    case 3:
                                        _a.sent(); // eslint-disable-line
                                        _a.label = 4;
                                    case 4: return [2 /*return*/];
                                }
                            });
                        }); });
                        this._cacheMap.forEach(function (value, key) { return __awaiter(_this, void 0, void 0, function () {
                            var dictionary;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!(value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP)) return [3 /*break*/, 4];
                                        if (!((value._updated && !value.isCatalog && !value._isProcessed) || value._isSignature)) return [3 /*break*/, 1];
                                        if (value._isSignature) {
                                            this._updatedDictionary(currentLength, key, buffer, value);
                                        }
                                        else {
                                            this._writeArchiveStream(objectStreamCollection, key, value);
                                        }
                                        return [3 /*break*/, 3];
                                    case 1:
                                        if (!(value._updated && (value.isCatalog || this._allowCatalog))) return [3 /*break*/, 3];
                                        this._updatedDictionary(currentLength, key, buffer, value);
                                        if (!(buffer.length > flushThreshold)) return [3 /*break*/, 3];
                                        return [4 /*yield*/, this._flushBufferAsync(buffer)];
                                    case 2:
                                        _a.sent();
                                        _a.label = 3;
                                    case 3: return [3 /*break*/, 6];
                                    case 4:
                                        if (!(value instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS)) return [3 /*break*/, 6];
                                        dictionary = value.dictionary;
                                        if (!(dictionary && dictionary._updated && (!dictionary.isCatalog || this._allowCatalog) && !dictionary._isProcessed)) return [3 /*break*/, 6];
                                        this._updatedDictionary(currentLength, key, buffer, value);
                                        if (!(buffer.length > flushThreshold)) return [3 /*break*/, 6];
                                        return [4 /*yield*/, this._flushBufferAsync(buffer)];
                                    case 5:
                                        _a.sent();
                                        _a.label = 6;
                                    case 6:
                                        if (!(++counter % 100 === 0)) return [3 /*break*/, 8];
                                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 0); })];
                                    case 7:
                                        _a.sent(); // eslint-disable-line
                                        _a.label = 8;
                                    case 8: return [2 /*return*/];
                                }
                            });
                        }); });
                        this._objectStream = undefined;
                        this._objectStreamCollection = objectStreamCollection;
                        return [4 /*yield*/, this._writeXrefStreamAsync(buffer)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    _PdfCrossReference.prototype._saveAsTableAsync = function (currentLength, buffer) {
        return __awaiter(this, void 0, void 0, function () {
            var tempBuffer, flushThreshold, processedCount, newStartXref;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        tempBuffer = '';
                        flushThreshold = 512000;
                        processedCount = 0;
                        this._cacheMap.forEach(function (value, key) { return __awaiter(_this, void 0, void 0, function () {
                            var dictionary, offsetString, genString;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
                                            dictionary = value;
                                        }
                                        else if (value instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
                                            dictionary = value.dictionary;
                                        }
                                        if (!dictionary) return [3 /*break*/, 4];
                                        if (!((dictionary._updated && (!dictionary.isCatalog || this._allowCatalog)) || dictionary._isSignature)) return [3 /*break*/, 4];
                                        offsetString = this._processString((currentLength + this._bufferLength + buffer.length).toString(), 10);
                                        genString = this._processString(key.generationNumber.toString(), 5);
                                        tempBuffer += key.objectNumber + " 1" + this._newLine + offsetString + " " + genString + " n" + this._newLine;
                                        this._writeObject(value, buffer, key);
                                        processedCount++;
                                        if (!(buffer.length > flushThreshold || processedCount % 2 === 0)) return [3 /*break*/, 2];
                                        return [4 /*yield*/, this._flushBufferAsync(buffer)];
                                    case 1:
                                        _a.sent();
                                        _a.label = 2;
                                    case 2:
                                        if (!(processedCount % 100 === 0)) return [3 /*break*/, 4];
                                        return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 0); })];
                                    case 3:
                                        _a.sent(); // eslint-disable-line
                                        _a.label = 4;
                                    case 4: return [2 /*return*/];
                                }
                            });
                        }); });
                        newStartXref = this._bufferLength + buffer.length + currentLength;
                        return [4 /*yield*/, this._writeStringAsync("xref" + this._newLine + "0 1" + this._newLine + "0000000000 65535 f" + this._newLine, buffer)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this._writeXrefAsync(buffer, tempBuffer, newStartXref)];
                    case 2:
                        _a.sent();
                        if (!(buffer.length > 0)) return [3 /*break*/, 4];
                        return [4 /*yield*/, this._flushBufferAsync(buffer)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    _PdfCrossReference.prototype._writeXrefAsync = function (buffer, tempBuffer, newStartXref) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this._writeXref(buffer, tempBuffer, newStartXref);
                return [2 /*return*/];
            });
        });
    };
    /**
     * Creates encryption dictionary with all required fields based on security options.
     *
     * @private
     * @param {PdfSecurityOptions} options - Security configuration options.
     * @param {string} userPassword - User password.
     * @param {string} ownerPassword - Owner password.
     * @returns {_PdfDictionary} The encryption dictionary.
     */
    _PdfCrossReference.prototype._createEncryptDictionary = function (options, userPassword, ownerPassword) {
        var dict = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP();
        var helper = new _security_encryptor__WEBPACK_IMPORTED_MODULE_5__/* ._PdfEncryptionHelper */ .XH();
        var fileId = (this._ids && this._ids.length > 0 && typeof this._ids[0] === 'string')
            ? this._ids[0]
            : (this._ids = [this._generateDocumentId()])[0];
        var fileIdBytes = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._stringToBytes */ .XNM)(fileId, false, true);
        dict.set('Filter', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG('Standard'));
        var _a = this._mapEncryptionTypeToVRL(options.encryptionType), version = _a.version, revision = _a.revision, length = _a.length;
        dict.set('V', version);
        dict.set('R', revision);
        dict.set('Length', length);
        var permissions = options.permissions | _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfPermissionFlag */ .u.default;
        dict.set('P', permissions);
        if (version >= 4) {
            var cf = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP();
            var stdcf = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP();
            if (version === 4) {
                stdcf.set('CFM', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG('AESV2'));
                stdcf.set('Length', 16);
            }
            else if (version === 5) {
                stdcf.set('CFM', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG('AESV3'));
                stdcf.set('Length', 32);
            }
            cf.set('StdCF', stdcf);
            dict.set('CF', cf);
            stdcf.set('AuthEvent', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG('DocOpen'));
            dict.set('StmF', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG('StdCF'));
            dict.set('StrF', new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG('StdCF'));
        }
        if (version < 5) {
            var userBytes = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._stringToBytes */ .XNM)(userPassword || '', false, true);
            var ownerBytes = (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._stringToBytes */ .XNM)(ownerPassword || userPassword || '', false, true);
            var ownerValue = helper._computeOwnerPassword(ownerBytes, userBytes, revision, length);
            dict.set('O', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesToString */ .n7p)(ownerValue));
            var encryptionKey = helper._generateKey(fileIdBytes, userBytes, ownerValue, permissions, revision, length, true);
            var userValue = helper._computeUserPassword(encryptionKey, fileIdBytes, revision);
            dict.set('U', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesToString */ .n7p)(userValue));
        }
        if (version === 5) {
            var encryptionKey = new Uint8Array(32);
            if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
                crypto.getRandomValues(encryptionKey);
            }
            else {
                for (var i = 0; i < 32; i++) {
                    encryptionKey[i] = Math.floor(Math.random() * 256);
                }
            }
            var uSalt = new Uint8Array(16);
            if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
                crypto.getRandomValues(uSalt);
            }
            else {
                for (var i = 0; i < 16; i++) {
                    uSalt[i] = Math.floor(Math.random() * 256);
                }
            }
            var oSalt = new Uint8Array(16);
            if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
                crypto.getRandomValues(oSalt);
            }
            else {
                for (var i = 0; i < 16; i++) {
                    oSalt[i] = Math.floor(Math.random() * 256);
                }
            }
            var userKeySalt = uSalt.subarray(8, 16);
            var ownerKeySalt = oSalt.subarray(8, 16);
            var uValue = helper._computeUserPassword256(userPassword, uSalt, revision);
            dict.set('U', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesToString */ .n7p)(uValue));
            var oValue = helper._computeOwnerPassword256(ownerPassword, uValue, oSalt, revision);
            dict.set('O', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesToString */ .n7p)(oValue));
            var ueValue = helper._computeUserEncryptionKey(userPassword, userKeySalt, encryptionKey, revision);
            dict.set('UE', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesToString */ .n7p)(ueValue));
            var oeValue = helper._computeOwnerEncryptionKey(ownerPassword, ownerKeySalt, uValue, encryptionKey, revision);
            dict.set('OE', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesToString */ .n7p)(oeValue));
            var permsValue = helper._computeEncryptedPermissions(permissions, encryptionKey, true);
            dict.set('Perms', (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesToString */ .n7p)(permsValue));
        }
        return dict;
    };
    /**
     * Generates a unique document identifier by creating random bytes.
     *
     * @private
     * @returns {string} The generated document ID as a hexadecimal string.
     */
    _PdfCrossReference.prototype._generateDocumentId = function () {
        var random = new Uint8Array(16);
        if (typeof crypto !== 'undefined' && crypto !== null) {
            crypto.getRandomValues(random);
        }
        else {
            for (var i = 0; i < 16; i++) {
                random[i] = Math.floor(256 * Math.random());
            }
        }
        var md5 = new _security_encryptors_messageDigest5__WEBPACK_IMPORTED_MODULE_6__/* ._MD5 */ .g();
        var hash = md5.hash(random, 0, random.length);
        return (0,_utils__WEBPACK_IMPORTED_MODULE_2__/* ._bytesToString */ .n7p)(hash);
    };
    /**
     * Maps encryption type enum to V/R/Length values.
     *
     * @private
     * @param {PdfEncryptionType} type - Encryption type.
     * @returns {{version: number, revision: number, length: number}} V, R, and key length values.
     */
    _PdfCrossReference.prototype._mapEncryptionTypeToVRL = function (type) {
        switch (type) {
            case _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfEncryptionType */ .K0.rc4Bit40:
                return { version: 1, revision: 2, length: 40 };
            case _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfEncryptionType */ .K0.rc4Bit128:
                return { version: 2, revision: 3, length: 128 };
            case _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfEncryptionType */ .K0.aesBit128:
                return { version: 4, revision: 4, length: 128 };
            case _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfEncryptionType */ .K0.aesBit256Rev5:
                return { version: 5, revision: 5, length: 256 };
            case _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfEncryptionType */ .K0.aesBit256Rev6:
                return { version: 5, revision: 6, length: 256 };
            default:
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Unsupported encryption type');
        }
    };
    /**
     * Adds encryption dictionary to trailer and registers as indirect object.
     *
     * @private
     * @param {_PdfDictionary} dictionary - Encryption dictionary to add.
     * @returns {void} Nothing.
     */
    _PdfCrossReference.prototype._addEncryptDictionaryToTrailer = function (dictionary) {
        if (!this._trailer) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Trailer not initialized');
        }
        var ref = this._getNextReference();
        this._cacheMap.set(ref, dictionary);
        this._trailer.set('Encrypt', ref);
        if (this._ids && this._ids.length > 0) {
            this._trailer.set('ID', ["" + this._ids[0], "" + this._ids[0]]);
        }
    };
    /**
     * Initializes encryption state for new documents.
     *
     * @private
     * @param {PdfSecurityOptions} options - Security configuration options.
     * @returns {void} Nothing.
     */
    _PdfCrossReference.prototype._initializeEncryptionState = function (options) {
        var userPassword = options.userPassword || '';
        var ownerPassword = options.ownerPassword || userPassword;
        var newPassword = userPassword || ownerPassword;
        if (newPassword && this._password !== newPassword) {
            this._password = newPassword;
        }
        if (!options.encryptionType && options.encryptionType !== 0) {
            options.encryptionType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfEncryptionType */ .K0.rc4Bit40;
        }
        if (!options.permissions && options.permissions !== 0) {
            options.permissions = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfPermissionFlag */ .u.default;
        }
        var dictionary = this._createEncryptDictionary(options, userPassword, ownerPassword);
        this._newEncrypt = new _security_encryptor__WEBPACK_IMPORTED_MODULE_5__/* ._PdfEncryptor */ .ic(dictionary, this._ids[0], this._password);
        this._encryptionState = options;
        this._isUpdateEncrypt = true;
        this._addEncryptDictionaryToTrailer(dictionary);
    };
    /**
     * Updates encryption settings on loaded documents.
     *
     * @private
     * @param {PdfSecurityOptions} options - New security configuration options.
     * @returns {void} Nothing.
     */
    _PdfCrossReference.prototype._updateEncryptionSettings = function (options) {
        if (!this._trailer) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Trailer not initialized');
        }
        var parsedOptions = this._document.getSecurity();
        if (!options.encryptionType) {
            options.encryptionType = parsedOptions.encryptionType;
        }
        if (!options.encryptionType && options.encryptionType !== 0) {
            options.encryptionType = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfEncryptionType */ .K0.rc4Bit40;
        }
        if (!options.permissions && options.permissions !== 0) {
            options.permissions = _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfPermissionFlag */ .u.default;
        }
        var userPassword = options.userPassword || '';
        var ownerPassword = options.ownerPassword || userPassword;
        var encryptRef = this._trailer._map['Encrypt']; // eslint-disable-line
        var dictionary = this._createEncryptDictionary(options, userPassword, ownerPassword);
        if (encryptRef && encryptRef instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
            this._cacheMap.set(encryptRef, dictionary);
        }
        else {
            this._addEncryptDictionaryToTrailer(dictionary);
        }
        this._newEncrypt = new _security_encryptor__WEBPACK_IMPORTED_MODULE_5__/* ._PdfEncryptor */ .ic(dictionary, this._ids[0], userPassword || ownerPassword);
        this._isUpdateEncrypt = true;
        this._encryptionState = options;
    };
    /**
     * Retrieves the object associated with the specified cross-reference entry.
     *
     * @param {_PdfReference} ref The reference of the object to retrieve.
     * @param {_PdfObjectInformation} xrefEntry The cross-reference entry that describes the object location.
     * @param {boolean} [suppressEncryption] Indicates whether decryption should be skipped when retrieving the object.
     * @returns {any} The resolved PDF object; otherwise, null if the object cannot be found.
     * @private
     */
    _PdfCrossReference.prototype._fetchAtEntry = function (ref, xrefEntry, suppressEncryption) {
        if (!xrefEntry || xrefEntry.free) {
            return null;
        }
        if (xrefEntry.uncompressed) {
            return this._fetchUncompressedAtOffset(ref, xrefEntry, suppressEncryption);
        }
        if (xrefEntry.compressed) {
            return this._fetchCompressedAtEntry(ref, xrefEntry);
        }
        return null;
    };
    /**
     * Retrieves an uncompressed PDF object from the specified cross-reference entry.
     *
     * @param {_PdfReference} reference The reference of the object to retrieve.
     * @param {_PdfObjectInformation} xrefEntry The cross-reference entry containing the object's offset and generation information.
     * @param {boolean} [suppressEncryption] Indicates whether decryption should be skipped when retrieving the object.
     * @returns {any} The retrieved PDF object.
     * @throws {Error} Thrown when the generation number does not match the cross-reference entry.
     * @throws {BaseException} Thrown when the cross-reference entry is invalid or the object cannot be parsed.
     * @private
     */
    _PdfCrossReference.prototype._fetchUncompressedAtOffset = function (reference, xrefEntry, suppressEncryption) {
        var generationNumber = reference.generationNumber;
        var objectNumber = reference.objectNumber;
        if (xrefEntry.gen !== generationNumber) {
            throw new Error("Inconsistent generation in XRef: " + reference);
        }
        var stream = this._stream.makeSubStream(xrefEntry.offset + this._stream.start, undefined);
        var parser = new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfParser */ .TI(new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfLexicalOperator */ .MJ(stream), this, true, false, this._encrypt);
        var obj1 = parser.getObject(); // eslint-disable-line
        var obj2 = parser.getObject(); // eslint-disable-line
        var obj3 = parser.getObject(); // eslint-disable-line
        if (obj1 !== objectNumber || obj2 !== generationNumber || typeof obj3 === 'undefined' || obj3 === null) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT("Bad uncompressed XRef entry: " + reference, 'XRefEntryException');
        }
        var entry; // eslint-disable-line
        if (this._encrypt && !suppressEncryption) {
            entry = parser.getObject(reference.objectNumber, reference.generationNumber, true);
        }
        else {
            entry = parser.getObject(null, suppressEncryption);
        }
        return entry;
    };
    /**
     * Retrieves the cross-reference history entry for the specified object and revision.
     *
     * @param {number} objNum The object number whose history entry is to be retrieved.
     * @param {number} revisionId The revision identifier associated with the history entry.
     * @returns {_PdfObjectInformation | undefined} The matching history entry; otherwise, undefined if no entry exists for the specified revision.
     * @private
     */
    _PdfCrossReference.prototype._getHistoryEntryForRevision = function (objNum, revisionId) {
        var history = this._entriesHistory[objNum];
        if (!history) {
            return history.find(function (e) { return e && e.revisionId === revisionId; }); // eslint-disable-line
        }
        return undefined;
    };
    /**
     * Retrieves a compressed PDF object from an object stream using the specified
     * cross-reference entry.
     *
     * @param {_PdfReference} ref The reference of the object to retrieve.
     * @param {_PdfObjectInformation} xrefEntry The cross-reference entry describing the compressed object.
     * @returns {any} The retrieved PDF object from the object stream.
     * @throws {FormatError} Thrown when the object stream contains invalid data or parameters.
     * @throws {BaseException} Thrown when the compressed object cannot be located or parsed.
     * @private
     */
    _PdfCrossReference.prototype._fetchCompressedAtEntry = function (ref, xrefEntry) {
        var objStmObjNum = xrefEntry.offset;
        var indexObject = xrefEntry.gen;
        var revisionId = xrefEntry.revisionId ? xrefEntry.revisionId : 0;
        var objStmEntry = this._getHistoryEntryForRevision(objStmObjNum, revisionId);
        if (!objStmEntry) {
            return this._fetchCompressed(ref, xrefEntry);
        }
        var objStmRef = _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG.get(objStmObjNum, objStmEntry.gen || 0);
        var objStmStreamAny = this._fetchAtEntry(objStmRef, objStmEntry); // eslint-disable-line
        var objStmStream = objStmStreamAny instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS ? objStmStreamAny : undefined; // eslint-disable-line
        if (!objStmStream || !objStmStream.dictionary) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('bad ObjStm stream');
        }
        var first = objStmStream.dictionary.get('First');
        var n = objStmStream.dictionary.get('N');
        if (!Number.isInteger(first) || !Number.isInteger(n)) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('invalid First/N parameters for ObjStm stream');
        }
        var parser = new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfParser */ .TI(new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfLexicalOperator */ .MJ(objStmStream), this, true); // eslint-disable-line
        var nums = new Array(n);
        var offsets = new Array(n);
        for (var i = 0; i < n; i++) {
            var num = parser.getObject(); // eslint-disable-line
            var off = parser.getObject(); // eslint-disable-line
            if (!Number.isInteger(num) || !Number.isInteger(off)) {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7("invalid object number/offset in ObjectStream: " + num + ", " + off);
            }
            nums[i] = num;
            offsets[i] = off;
        }
        if (indexObject < 0 || indexObject >= n || nums[indexObject] !== ref.objectNumber) {
            var realIndex = nums.indexOf(ref.objectNumber);
            if (realIndex < 0) {
                throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT("Bad (compressed) XRef entry: " + ref, 'XRefEntryException');
            }
            indexObject = realIndex;
        }
        var objDataStart = first;
        var objStart = objDataStart + offsets[indexObject];
        var objLen = (indexObject < n - 1) ? (offsets[indexObject + 1] - offsets[indexObject]) : undefined;
        if (objLen !== undefined && objLen < 0) {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .FormatError */ .IF7('Invalid offset ordering in ObjStm');
        }
        var sub = objStmStream.makeSubStream(objStart, objLen, objStmStream.dictionary);
        var objParser = new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfParser */ .TI(new _pdf_parser__WEBPACK_IMPORTED_MODULE_3__/* ._PdfLexicalOperator */ .MJ(sub), this, true); // eslint-disable-line
        var obj = objParser.getObject(); // eslint-disable-line
        if (typeof obj === 'undefined') {
            throw new _utils__WEBPACK_IMPORTED_MODULE_2__/* .BaseException */ .tuT("Bad compressed XRef entry: " + ref, 'XRefEntryException');
        }
        return obj;
    };
    /**
     * Records a cross-reference entry in the object history for the specified object number.
     *
     * @param {number} index The object number whose history is being recorded.
     * @param {_PdfObjectInformation} entry The cross-reference entry to add to the history.
     * @param {boolean} latestFirstEncounter Indicates whether the entry belongs to the latest encountered revision.
     * @returns {void}
     * @private
     */
    _PdfCrossReference.prototype._recordEntryHistory = function (index, entry, latestFirstEncounter) {
        if (!this._entriesHistory[index]) {
            this._entriesHistory[index] = [];
        }
        var list = this._entriesHistory[index];
        if (latestFirstEncounter) {
            list.push(entry);
        }
        else {
            list.unshift(entry);
        }
    };
    /**
     * Retrieves the history entries for the specified object, including the latest entry
     * and the entry associated with the signed byte range, if available.
     *
     * @param {number} objectNumber The object number whose history entries are to be retrieved.
     * @param {number[]} [byteRange] The signature byte range used to locate the entry within the signed revision.
     * @returns {object} An object containing the latest history entry and the entry that falls within the specified byte range.
     * @private
     */
    _PdfCrossReference.prototype._getEntryVersions = function (objectNumber, byteRange) {
        var history = this._entriesHistory[objectNumber];
        var result = {};
        if (!history || history.length === 0) {
            return result;
        }
        result.latest = history[0];
        if (Array.isArray(byteRange) && byteRange.length >= 4) {
            var s1_1 = byteRange[0], l1_1 = byteRange[1], s2_1 = byteRange[2], l2_1 = byteRange[3];
            var inRange = function (off) {
                return (off >= s1_1 && off < s1_1 + l1_1) || (off >= s2_1 && off < s2_1 + l2_1);
            };
            for (var _i = 0, history_1 = history; _i < history_1.length; _i++) {
                var e = history_1[_i];
                var phys = this._getPhysicalOffsetForEntry(e);
                if (Number.isFinite(phys) && inRange(phys)) {
                    result.inside = e;
                    break;
                }
            }
        }
        return result;
    };
    /**
     * Gets the physical file offset associated with the specified cross-reference entry.
     *
     * @param {_PdfObjectInformation} entry The cross-reference entry whose physical offset is to be determined.
     * @returns {number} The physical offset of the object in the PDF file; otherwise, undefined if the offset cannot be resolved.
     * @private
     */
    _PdfCrossReference.prototype._getPhysicalOffsetForEntry = function (entry) {
        if (entry.uncompressed) {
            return entry.offset;
        }
        if (entry.compressed) {
            var objStmObjNum = entry.offset;
            var rev_1 = entry.revisionId;
            if (Number.isInteger(rev_1)) {
                var hist = this._entriesHistory[objStmObjNum];
                if (hist) {
                    var sameRev = hist.find(function (e) { return e && e.revisionId === rev_1; }); // eslint-disable-line
                    if (sameRev && sameRev.uncompressed) {
                        return sameRev.offset;
                    }
                }
            }
            var latestContainer = this._entries[objStmObjNum];
            if (latestContainer && latestContainer.uncompressed) {
                return latestContainer.offset;
            }
        }
        return undefined;
    };
    /**
     * Retrieves the object referenced by the specified reference from a particular document revision.
     *
     * @param {_PdfReference} ref The reference of the object to retrieve.
     * @param {number} revisionId The revision identifier from which to fetch the object.
     * @returns {any} The resolved PDF object; otherwise, null if the object cannot be found.
     * @private
     */
    _PdfCrossReference.prototype._fetchReferenceInRevision = function (ref, revisionId) {
        var objNum = ref.objectNumber;
        var hist = this._entriesHistory[objNum];
        var entry;
        if (hist && Number.isInteger(revisionId)) {
            entry = hist.find(function (e) { return e && e.revisionId === revisionId; }); // eslint-disable-line
        }
        if (!entry) {
            entry = this._entries[objNum];
        }
        if (!entry) {
            return null;
        }
        var refForEntry = _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG.get(objNum, entry.gen || 0);
        return this._fetchAtEntry(refForEntry, entry);
    };
    /**
     * Determines whether the specified value is a PDF reference.
     *
     * @param {any} v The value to evaluate.
     * @returns {boolean} true if the value is a PDF reference; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._isRef = function (v) {
        return v instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG;
    };
    /**
     * Determines whether the specified value is a PDF name object.
     *
     * @param {any} v The value to evaluate.
     * @returns {boolean} true if the value is a PDF name object; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._isName = function (v) {
        return v instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG;
    };
    /**
     * Determines whether the specified value is a PDF dictionary.
     *
     * @param {any} v The value to evaluate.
     * @returns {boolean} true if the value is a PDF dictionary; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._isDict = function (v) {
        return v instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP;
    };
    /**
     * Determines whether the specified value is a PDF stream.
     *
     * @param {any} v The value to evaluate.
     * @returns {boolean} true if the value is a PDF stream; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._isStream = function (v) {
        return v instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS;
    };
    /**
     * Converts the specified value to a PDF dictionary, resolving stream dictionaries when necessary.
     *
     * @param {any} v The value to convert.
     * @returns {_PdfDictionary} The corresponding PDF dictionary; otherwise, undefined.
     * @private
     */
    _PdfCrossReference.prototype._asDictionary = function (v) {
        return this._isStream(v) ? v.dictionary : this._isDict(v) ? v : undefined;
    };
    /**
     * Determines whether the specified subtype represents a supported PDF annotation.
     *
     * @param {string} subType The annotation subtype to evaluate.
     * @returns {boolean} true if the subtype is an annotation subtype; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._isAnnotationSubtype = function (subType) {
        switch (subType) {
            case 'Text':
            case 'Link':
            case 'FreeText':
            case 'Line':
            case 'Square':
            case 'Circle':
            case 'PolyLine':
            case 'Polygon':
            case 'Highlight':
            case 'Underline':
            case 'StrikeOut':
            case 'Squiggly':
            case 'Stamp':
            case 'Caret':
            case 'Ink':
            case 'Popup':
            case 'FileAttachment':
            case 'Sound':
            case 'Movie':
            case 'Screen':
            case 'PrinterMark':
            case 'TrapNet':
            case 'Watermark':
            case 'U3D':
                return true;
        }
        return false;
    };
    /**
     * Validates annotation and widget changes against the document certification permissions.
     *
     * @param {_PdfDictionary} newer The updated annotation or widget dictionary.
     * @param {_PdfDictionary} older The original annotation or widget dictionary.
     * @param {boolean} hasPermission Indicates whether the document contains certification permissions.
     * @param {PdfCertificationFlag} permission The certification permission applied to the document.
     * @param {number} olderRevId The revision identifier of the original object.
     * @param {number} newerRevId The revision identifier of the updated object.
     * @returns {boolean} true if the change is permitted or does not invalidate the signature; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._checkSubType = function (newer, older, hasPermission, permission, olderRevId, newerRevId) {
        var _this = this;
        var subtypeObj = newer.get('Subtype');
        var subtypeName = this._isName(subtypeObj) ? subtypeObj.name :
            (typeof subtypeObj === 'string' ? subtypeObj : undefined);
        var resolveWidgetFT = function (widget, revId) {
            if (widget.has('FT')) {
                var ft = widget.get('FT');
                return _this._isName(ft) ? ft.name : (typeof ft === 'string' ? ft : undefined);
            }
            var parent = widget.getRaw('Parent'); // eslint-disable-line
            if (parent instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                var parentObj = _this._fetchReferenceInRevision(parent, revId); // eslint-disable-line
                var parentDict = _this._asDictionary(parentObj);
                if (parentDict && parentDict.has('FT')) {
                    var ft = parentDict.get('FT');
                    return _this._isName(ft) ? ft.name : (typeof ft === 'string' ? ft : undefined);
                }
            }
            return undefined;
        };
        if (subtypeName === 'Widget') {
            var ftName = resolveWidgetFT(newer, newerRevId); // eslint-disable-line
            if (ftName === 'Sig') {
                return true;
            }
            if ((ftName === 'Tx' || ftName === 'Btn' || ftName === 'Ch') &&
                hasPermission && (permission === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCertificationFlag */ .Dy.allowFormFill || permission === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCertificationFlag */ .Dy.allowComments)) {
                return true;
            }
            return this._areEqual(newer, older, false, hasPermission, permission, olderRevId, newerRevId);
        }
        if (subtypeName && this._isAnnotationSubtype(subtypeName)) {
            if (hasPermission && permission === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCertificationFlag */ .Dy.allowComments) {
                return true;
            }
            return this._areEqual(newer, older, false, hasPermission, permission, olderRevId, newerRevId);
        }
        return false;
    };
    /**
     * Compares two PDF dictionaries and determines whether their contents are equivalent,
     * taking certification permissions and annotation rules into account.
     *
     * @param {_PdfDictionary} older The original dictionary to compare.
     * @param {_PdfDictionary} newer The updated dictionary to compare.
     * @param {boolean} ignoreAnnotation Indicates whether annotation-specific validation should be performed.
     * @param {boolean} hasPermission Indicates whether the document contains certification permissions.
     * @param {PdfCertificationFlag} permission The certification permission applied to the document.
     * @param {number} olderRevId The revision identifier of the original dictionary.
     * @param {number} newerRevId The revision identifier of the updated dictionary.
     * @returns {boolean} true if the dictionaries are considered equivalent or the changes are permitted; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._areEqual = function (older, newer, ignoreAnnotation, hasPermission, permission, olderRevId, newerRevId) {
        var _this = this;
        var areEqual = true;
        var newerAsDict = newer; // eslint-disable-line
        var newerIsXmlStream = (newerAsDict instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS || newer instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) // eslint-disable-line
            ? (function () {
                var dict = _this._asDictionary(newer);
                if (!dict || !dict.has('Subtype')) {
                    return false;
                }
                var st = dict.get('Subtype');
                var stName = _this._isName(st) ? st.name : undefined;
                return stName === 'XML';
            })() : false;
        if (!older || !newer || newerIsXmlStream) {
            return true;
        }
        if (ignoreAnnotation && newer.has('Type')) {
            var newerType = newer.get('Type'); // eslint-disable-line
            var tName = this._isName(newerType) ? newerType.name : undefined;
            if (tName === 'Annot') {
                return this._checkSubType(newer, older, hasPermission, permission, olderRevId, newerRevId);
            }
        }
        if (newer.has('FT')) {
            var ft = newer.get('FT'); // eslint-disable-line
            var ftName = this._isName(ft) ? ft.name : (typeof ft === 'string' ? ft : undefined);
            if (!ftName) {
                return false;
            }
            if (ftName === 'Sig') {
                return true;
            }
            if (ftName === 'Tx' || ftName === 'Btn' || ftName === 'Ch') {
                if (hasPermission && (permission === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCertificationFlag */ .Dy.allowFormFill ||
                    permission === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCertificationFlag */ .Dy.allowComments)) {
                    return true;
                }
                return false;
            }
            return false;
        }
        var olderKeys = [];
        older.forEach(function (k) {
            olderKeys.push(k);
        });
        for (var _i = 0, olderKeys_1 = olderKeys; _i < olderKeys_1.length; _i++) {
            var key = olderKeys_1[_i];
            if (!newer.has(key)) {
                return false;
            }
            if (key === 'Annots') {
                continue;
            }
            var olderVal = older.get(key); // eslint-disable-line
            var newerVal = newer.get(key); // eslint-disable-line
            areEqual = this._isEqual(olderVal, newerVal, olderRevId, newerRevId, hasPermission, permission);
            if (!areEqual) {
                break;
            }
        }
        return areEqual;
    };
    /**
     * Compares two PDF objects and determines whether they are equivalent,
     * resolving references and applying certification permission rules when necessary.
     *
     * @param {any} olderVal The original object value.
     * @param {any} newerVal The updated object value.
     * @param {number} olderRevId The revision identifier of the original object.
     * @param {number} newerRevId The revision identifier of the updated object.
     * @param {boolean} hasPermission Indicates whether the document contains certification permissions.
     * @param {PdfCertificationFlag} permission The certification permission applied to the document.
     * @returns {boolean} true if the objects are considered equivalent or the changes are permitted; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._isEqual = function (olderVal, newerVal, olderRevId, newerRevId, // eslint-disable-line
    hasPermission, permission) {
        if (olderVal == null && newerVal == null) {
            return true;
        }
        if (olderVal == null || newerVal == null) {
            return false;
        }
        if (this._isName(olderVal) && this._isName(newerVal)) {
            return olderVal.name === newerVal.name;
        }
        if (typeof olderVal === 'number' || typeof olderVal === 'string' || typeof olderVal === 'boolean') {
            return olderVal === newerVal;
        }
        if (this._isRef(olderVal) && this._isRef(newerVal)) {
            var oldObj = this._fetchReferenceInRevision(olderVal, olderRevId); // eslint-disable-line
            var newObj = this._fetchReferenceInRevision(newerVal, newerRevId); // eslint-disable-line
            var oldDict = this._asDictionary(oldObj); // eslint-disable-line
            var newDict = this._asDictionary(newObj); // eslint-disable-line
            if (oldDict && newDict) {
                return this._areEqual(oldDict, newDict, true, hasPermission, permission, olderRevId, newerRevId);
            }
            return JSON.stringify(oldObj) === JSON.stringify(newObj);
        }
        if (Array.isArray(olderVal) && Array.isArray(newerVal)) {
            if (olderVal.length !== newerVal.length) {
                return false;
            }
            for (var i = 0; i < olderVal.length; i++) {
                if (!this._isEqual(olderVal[i], newerVal[i], olderRevId, newerRevId, hasPermission, permission)) {
                    return false;
                }
            }
            return true;
        }
        if (this._isDict(olderVal) && this._isDict(newerVal)) {
            return this._areEqual(olderVal, newerVal, true, hasPermission, permission, olderRevId, newerRevId);
        }
        if (this._isStream(olderVal) && this._isStream(newerVal)) {
            var oldD = olderVal.dictionary; // eslint-disable-line
            var newD = newerVal.dictionary; // eslint-disable-line
            return this._areEqual(oldD, newD, true, hasPermission, permission, olderRevId, newerRevId);
        }
        return JSON.stringify(olderVal) === JSON.stringify(newerVal);
    };
    /**
     * Compares two PDF dictionaries and determines whether changes between them
     * affect the validity of the signed document.
     *
     * @param {_PdfDictionary} olderDict The original dictionary from the signed revision.
     * @param {_PdfDictionary} newerDict The updated dictionary from the latest revision.
     * @param {Set<number>} skipObjects The collection of object numbers that require special comparison handling.
     * @param {number} objectNumber The object number being compared.
     * @param {boolean} hasPermission Indicates whether the document contains certification permissions.
     * @param {PdfCertificationFlag} permission The certification permission applied to the document.
     * @param {number} olderRevId The revision identifier of the original dictionary.
     * @param {number} newerRevId The revision identifier of the updated dictionary.
     * @returns {boolean} true if the object has changed in a way that affects signature validation; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._compareObjects = function (olderDict, newerDict, skipObjects, objectNumber, hasPermission, permission, olderRevId, newerRevId) {
        if (!olderDict || !newerDict) {
            return false;
        }
        if (skipObjects && skipObjects.has(objectNumber)) {
            if (olderDict.has && newerDict.has && olderDict.has('Fields') && newerDict.has('Fields')) {
                return this._readFormReferences(olderDict, newerDict, olderRevId, newerRevId);
            }
            if (!hasPermission) {
                var res = !this._areEqual(olderDict, newerDict, true, hasPermission, permission, olderRevId, newerRevId);
                return res;
            }
            return this._readFormReferences(olderDict, newerDict, olderRevId, newerRevId);
        }
        var areEqual = this._areEqual(olderDict, newerDict, true, hasPermission, permission, olderRevId, newerRevId);
        var changed = !areEqual;
        return changed;
    };
    /**
     * Compares the form field references in two AcroForm dictionaries and determines
     * whether changes made between revisions are permitted for signature validation.
     *
     * @param {_PdfDictionary} oldAcroForm The AcroForm dictionary from the signed revision.
     * @param {_PdfDictionary} newAcroForm The AcroForm dictionary from the latest revision.
     * @param {number} olderRevId The revision identifier of the original AcroForm.
     * @param {number} newerRevId The revision identifier of the updated AcroForm.
     * @returns {boolean} true if unauthorized form field changes are detected; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._readFormReferences = function (oldAcroForm, newAcroForm, olderRevId, newerRevId) {
        var _this = this;
        if (!oldAcroForm.has('Fields') || !newAcroForm.has('Fields')) {
            return false;
        }
        var oldFields = oldAcroForm.get('Fields'); // eslint-disable-line
        var newFields = newAcroForm.get('Fields'); // eslint-disable-line
        if (!Array.isArray(oldFields) || !Array.isArray(newFields)) {
            return false;
        }
        var refEquals = function (a, b) {
            if (a === b) {
                return true;
            }
            if (a instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG && b instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                return a.objectNumber === b.objectNumber && a.generationNumber === b.generationNumber;
            }
            return false;
        };
        var arrayContains = function (arr, item) {
            for (var _i = 0, arr_1 = arr; _i < arr_1.length; _i++) {
                var el = arr_1[_i];
                if (refEquals(el, item)) {
                    return true;
                }
                if (!(el instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) && !(item instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) && el === item) {
                    return true;
                }
            }
            return false;
        };
        var resolveFT = function (fieldDict, revId) {
            if (fieldDict.has('FT')) {
                var ft = fieldDict.get('FT'); // eslint-disable-line
                return ft instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG ? ft.name : (typeof ft === 'string' ? ft : undefined);
            }
            var parent = fieldDict.getRaw('Parent'); // eslint-disable-line
            if (parent instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                var parentObj = _this._fetchReferenceInRevision(parent, revId); // eslint-disable-line
                var parentDict = _this._asDictionary(parentObj);
                if (parentDict && parentDict.has('FT')) {
                    var ft = parentDict.get('FT'); // eslint-disable-line
                    return ft instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG ? ft.name : (typeof ft === 'string' ? ft : undefined);
                }
            }
            return undefined;
        };
        if (newFields.length < oldFields.length) {
            return true;
        }
        if (newFields.length === oldFields.length) {
            for (var _i = 0, newFields_1 = newFields; _i < newFields_1.length; _i++) {
                var f = newFields_1[_i];
                if (!arrayContains(oldFields, f)) {
                    return true;
                }
            }
            return false;
        }
        for (var _a = 0, newFields_2 = newFields; _a < newFields_2.length; _a++) {
            var f = newFields_2[_a];
            if (arrayContains(oldFields, f)) {
                continue;
            }
            if (!(f instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG)) {
                return true;
            }
            var fieldObj = this._fetchReferenceInRevision(f, newerRevId); // eslint-disable-line
            var fieldDict = this._asDictionary(fieldObj);
            if (!fieldDict) {
                return true;
            }
            var ftName = resolveFT(fieldDict, newerRevId);
            if (!ftName) {
                if (fieldDict.has('V')) {
                    var vRaw = fieldDict.getRaw('V'); // eslint-disable-line
                    var vObj = vRaw instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG // eslint-disable-line
                        ? this._fetchReferenceInRevision(vRaw, newerRevId)
                        : vRaw;
                    var vDict = this._asDictionary(vObj);
                    if (vDict) {
                        var typeObj = vDict.has('Type') ? vDict.get('Type') : undefined; // eslint-disable-line
                        var typeName = typeObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG ? typeObj.name : (typeof typeObj === 'string' ? typeObj : undefined);
                        if (typeName === 'Sig' || vDict.has('ByteRange') || vDict.has('Contents')) {
                            ftName = 'Sig';
                        }
                    }
                }
            }
            if (!ftName) {
                return true;
            }
            if (ftName !== 'Sig') {
                return true;
            }
        }
        return false;
    };
    /**
     * Reads all references contained in the specified form dictionary for the given revision.
     *
     * @param {_PdfDictionary} formDict The form dictionary whose references are to be processed.
     * @param {number} revisionId The revision identifier used to resolve referenced objects.
     * @returns {void}
     * @private
     */
    _PdfCrossReference.prototype._readAllReferences = function (formDict, revisionId) {
        var keys = [];
        formDict.forEach(function (k) { return keys.push(k); });
        for (var _i = 0, keys_1 = keys; _i < keys_1.length; _i++) {
            var k = keys_1[_i];
            if (k === 'P' || k === 'Parent') {
                continue;
            }
            var v = formDict.get(k); // eslint-disable-line
            this._readAllSubReferences(v, revisionId);
        }
    };
    /**
     * Recursively traverses and resolves all referenced objects contained within the specified object for a given revision.
     *
     * @param {any} obj The object whose references are to be resolved and processed.
     * @param {number} revisionId The revision identifier used when retrieving referenced objects.
     * @returns {void}
     * @private
     */
    _PdfCrossReference.prototype._readAllSubReferences = function (obj, revisionId) {
        var _this = this;
        if (this._isRef(obj)) {
            var fetched = this._fetchReferenceInRevision(obj, revisionId); // eslint-disable-line
            this._readAllSubReferences(fetched, revisionId);
        }
        else if (this._isDict(obj)) {
            obj.forEach(function (k, v) { return _this._readAllSubReferences(v, revisionId); }); // eslint-disable-line
        }
        else if (this._isStream(obj)) {
            this._readAllSubReferences(obj.dictionary, revisionId);
        }
        else if (Array.isArray(obj)) {
            for (var _i = 0, obj_1 = obj; _i < obj_1.length; _i++) {
                var it_1 = obj_1[_i];
                this._readAllSubReferences(it_1, revisionId);
            }
        }
    };
    /**
     * Verifies whether a page has been modified in a manner that violates the document's
     * certification permissions or invalidates the applied signature.
     *
     * @param {_PdfDictionary} oldPage The page dictionary from the signed revision.
     * @param {_PdfDictionary} newPage The page dictionary from the latest revision.
     * @param {boolean} hasPermission Indicates whether certification permissions are defined for the document.
     * @param {PdfCertificationFlag} permission The certification permission level applied to the document.
     * @returns {boolean} true if an unauthorized page modification is detected; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._verifyPageIsModify = function (oldPage, newPage, hasPermission, permission) {
        var _this = this;
        if (hasPermission && permission === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCertificationFlag */ .Dy.forbidChanges) {
            return true;
        }
        if (newPage.has('Contents') && oldPage.has('Contents')) {
            var n = newPage.get('Contents'); // eslint-disable-line
            var o = oldPage.get('Contents'); // eslint-disable-line
            if (this._isRef(n) && this._isRef(o) && n.objectNumber !== o.objectNumber) {
                return true;
            }
        }
        var keys = [];
        newPage.forEach(function (k) { return keys.push(k); });
        var allowAnnots = (hasPermission && permission === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCertificationFlag */ .Dy.allowComments) ||
            (hasPermission && permission === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCertificationFlag */ .Dy.allowFormFill) ||
            (!hasPermission);
        var _loop_1 = function (k) {
            if (!oldPage.has(k)) {
                if (!(k === 'Annots' && allowAnnots)) {
                    return { value: true };
                }
            }
            else {
                var nv_1 = newPage.get(k); // eslint-disable-line
                var ov_1 = oldPage.get(k); // eslint-disable-line
                if (k === 'Annots' && allowAnnots) {
                    if (Array.isArray(nv_1) && Array.isArray(ov_1)) {
                        if (this_1._checkFormFieldRemoved(ov_1, nv_1, 0)) {
                            return { value: true };
                        }
                        var allMatch = ov_1.every(function (oref) {
                            return nv_1.some(function (nref) {
                                return _this._isRef(oref) &&
                                    _this._isRef(nref) &&
                                    oref.objectNumber === nref.objectNumber;
                            });
                        });
                        if (!allMatch) {
                            return { value: true };
                        }
                        if (nv_1.length > ov_1.length) {
                            var added = nv_1.filter(function (nref) {
                                return !ov_1.some(function (oref) {
                                    return _this._isRef(oref) &&
                                        _this._isRef(nref) &&
                                        oref.objectNumber === nref.objectNumber;
                                });
                            });
                            for (var _i = 0, added_1 = added; _i < added_1.length; _i++) {
                                var a = added_1[_i];
                                if (!(a instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG)) {
                                    return { value: true };
                                }
                                var obj = this_1._fetchReferenceInRevision(a, 0); // eslint-disable-line
                                var dict = this_1._asDictionary(obj);
                                if (!dict) {
                                    return { value: true };
                                }
                                if (dict.has('Subtype')) {
                                    var subtype = dict.get('Subtype'); // eslint-disable-line
                                    var name_1 = '';
                                    if (this_1._isName(subtype)) {
                                        name_1 = (subtype.name || '').trim();
                                        if (!name_1 && typeof subtype.toString === 'function') {
                                            name_1 = (subtype.toString() || '').trim();
                                        }
                                    }
                                    else if (typeof subtype === 'string') {
                                        name_1 = subtype.trim();
                                    }
                                    if (name_1 === 'Widget') {
                                        continue;
                                    }
                                    if (allowAnnots && name_1 && this_1._isAnnotationSubtype(name_1)) {
                                        continue;
                                    }
                                    return { value: true };
                                }
                                return { value: true };
                            }
                        }
                        return "continue";
                    }
                    return "continue";
                }
                if (this_1._isRef(nv_1) && this_1._isRef(ov_1)) {
                    if (nv_1.objectNumber !== ov_1.objectNumber) {
                        return { value: true };
                    }
                }
            }
        };
        var this_1 = this;
        for (var _i = 0, keys_2 = keys; _i < keys_2.length; _i++) {
            var k = keys_2[_i];
            var state_1 = _loop_1(k);
            if (typeof state_1 === "object")
                return state_1.value;
        }
        return false;
    };
    /**
     * Checks whether a form field widget annotation has been removed between revisions.
     *
     * @param {any[]} oldAnnots The annotation collection from the original revision.
     * @param {any[]} newAnnots The annotation collection from the updated revision.
     * @param {number} newerRevId The revision identifier used to resolve annotation references.
     * @returns {boolean} true if a widget annotation has been removed; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._checkFormFieldRemoved = function (oldAnnots, newAnnots, newerRevId) {
        for (var _i = 0, oldAnnots_1 = oldAnnots; _i < oldAnnots_1.length; _i++) {
            var el = oldAnnots_1[_i];
            if (!this._arrayContains(newAnnots, el)) {
                if (this._isRef(el)) {
                    var annotObj = this._fetchReferenceInRevision(el, newerRevId); // eslint-disable-line
                    var annotDict = this._asDictionary(annotObj); // eslint-disable-line
                    if (annotDict && annotDict.has('Subtype')) {
                        var st = annotDict.get('Subtype'); // eslint-disable-line
                        var stName = this._isName(st) ? st.name : undefined;
                        if (stName === 'Widget') {
                            return true;
                        }
                    }
                }
                break;
            }
        }
        return false;
    };
    /**
     * Determines whether two PDF references refer to the same object.
     *
     * @param {any} a The first reference to compare.
     * @param {any} b The second reference to compare.
     * @returns {boolean} true if both references identify the same object number and generation number; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._refEquals = function (a, b) {
        if (a === b) {
            return true;
        }
        if (a instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG && b instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
            return a.objectNumber === b.objectNumber && a.generationNumber === b.generationNumber;
        }
        return false;
    };
    /**
     * Determines whether the specified array contains the given item.
     *
     * @param {any[]} arr The array to search.
     * @param {any} item The item to locate in the array.
     * @returns {boolean} true if the item exists in the array; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._arrayContains = function (arr, item) {
        for (var _i = 0, arr_2 = arr; _i < arr_2.length; _i++) {
            var el = arr_2[_i];
            if (this._refEquals(el, item)) {
                return true;
            }
            if (!(el instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) && !(item instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) && el === item) {
                return true;
            }
        }
        return false;
    };
    /**
     * Determines whether the specified annotation subtype represents a permitted change
     * according to the document certification permissions.
     *
     * @param {_PdfDictionary} dict The annotation or form field dictionary to evaluate.
     * @param {boolean} hasPermission Indicates whether certification permissions are present.
     * @param {PdfCertificationFlag} permission The certification permission level applied to the document.
     * @param {number} revisionId The revision identifier used to resolve referenced field information.
     * @param {_PdfCrossReference} xref The cross-reference table used to resolve PDF objects.
     * @returns {boolean} true if the subtype represents an allowed change; otherwise, false.
     * @private
     */
    _PdfCrossReference.prototype._checkSubTypeSingle = function (dict, hasPermission, permission, revisionId, xref) {
        var subtypeObj = dict.get('Subtype'); // eslint-disable-line
        var subtypeName = subtypeObj instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG ? subtypeObj.name :
            (typeof subtypeObj === 'string' ? subtypeObj : undefined);
        if (subtypeName === 'Form') {
            return true;
        }
        if (subtypeName === 'Widget') {
            var resolveFT = function () {
                if (dict.has('FT')) {
                    var ft = dict.get('FT'); // eslint-disable-line
                    return ft instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG ? ft.name : (typeof ft === 'string' ? ft : undefined);
                }
                var parent = dict.getRaw('Parent'); // eslint-disable-line
                if (parent instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                    var parentObj = xref._fetchReferenceInRevision(parent, revisionId); // eslint-disable-line
                    var parentDict = xref._asDictionary(parentObj);
                    if (parentDict && parentDict.has('FT')) {
                        var ft = parentDict.get('FT'); // eslint-disable-line
                        return ft instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG ? ft.name : (typeof ft === 'string' ? ft : undefined);
                    }
                }
                return undefined;
            };
            var ftName = resolveFT();
            return ftName === 'Sig';
        }
        if (subtypeName && this._isAnnotationSubtype(subtypeName)) {
            return hasPermission && (permission === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCertificationFlag */ .Dy.allowComments
                || permission === _enumerator__WEBPACK_IMPORTED_MODULE_4__/* .PdfCertificationFlag */ .Dy.allowFormFill);
        }
        return false;
    };
    return _PdfCrossReference;
}());

/**
 * Represents metadata for a single object entry in the XRef table/stream.
 *
 * @private
 */
var _PdfObjectInformation = /** @class */ (function () {
    function _PdfObjectInformation() {
    }
    return _PdfObjectInformation;
}());

/**
 * Internal state used when parsing an XRef table across reads.
 *
 * @private
 */
var _PdfCrossTableState = /** @class */ (function () {
    function _PdfCrossTableState() {
    }
    return _PdfCrossTableState;
}());
/**
 * State for parsing cross-reference streams (byte widths and ranges).
 *
 * @private
 */
var _PdfStreamState = /** @class */ (function () {
    function _PdfStreamState() {
    }
    return _PdfStreamState;
}());
/**
 * Helper that collects objects to write into an archived object stream (.objstm).
 *
 * @private
 */
var _PdfArchievedStream = /** @class */ (function () {
    /**
     * Initializes a new archived stream helper.
     *
     * @private
     * @param {_PdfCrossReference} crossReference - Owner cross-reference.
     */
    function _PdfArchievedStream(crossReference) {
        /** Serialized index lines for the archive stream. */
        this._indexes = '';
        /** Number of objects stored in this archived stream. */
        this._length = 0;
        this._crossReference = crossReference;
        this._reference = crossReference._getNextReference();
        this._archiveXRef = '';
        this._updatedStream = [];
        this._collection = [];
    }
    /**
     * Appends an object to the archived stream.
     *
     * @private
     * @param {_PdfReference} key - Reference of the object.
     * @param {_PdfDictionary} value - Object value to write.
     * @returns {void} nothing.
     */
    _PdfArchievedStream.prototype._writeObject = function (key, value) {
        this._archiveXRef += key.objectNumber + " " + this._updatedStream.length + this._crossReference._newLine;
        this._collection.push(key.objectNumber, 1);
        this._crossReference._writeObject(value, this._updatedStream);
        this._length++;
    };
    /**
     * Saves the archived stream into the provided buffer and updates offsets.
     *
     * @private
     * @param {number[]} buffer - Output buffer to append to.
     * @param {number} currentLength - Current length before writing.
     * @returns {void} nothing.
     */
    _PdfArchievedStream.prototype._save = function (buffer, currentLength) {
        var data = [];
        this._crossReference._writeString(this._archiveXRef, data);
        this._crossReference._writeBytes(this._updatedStream, data);
        var newDict = new _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP(this._crossReference);
        newDict.set('Type', _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfName */ .TG.get('ObjStm'));
        newDict.set('N', this._length);
        newDict.set('First', this._archiveXRef.length);
        newDict.set('Length', data.length);
        var archiveStream = new _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfStream */ .Ax(data, newDict, 0, data.length);
        this._archiveOffset = this._crossReference._bufferLength + currentLength + buffer.length;
        var cipher;
        if (this._crossReference._encrypt) {
            cipher = this._crossReference._encrypt._createCipherTransform(this._reference.objectNumber, this._reference.generationNumber);
        }
        this._crossReference._writeObject(archiveStream, buffer, this._reference, cipher);
    };
    return _PdfArchievedStream;
}());
/**
 * Represents the main object collection that will be written into the file.
 * It collects and orders objects to be saved.
 *
 * @private
 */
var _PdfMainObjectCollection = /** @class */ (function () {
    /**
     * Initializes a new instance of the `_PdfMainObjectCollection` class.
     *
     * @private
     * @param { _PdfCrossReference } collection - The cross-reference collection containing the PDF objects.
     * ```typescript
     * // Load an existing PDF document
     * let document: PdfDocument = new PdfDocument(data);
     * // Create a new object collection instance
     * let mainObjectCollection = new _PdfMainObjectCollection(document._crossReference);
     * // Access the main object collection
     * let objects = mainObjectCollection._mainObjectCollection;
     * // Save the document
     * document.save('output.pdf');
     * // Destroy the document
     * document.destroy();
     */
    function _PdfMainObjectCollection(collection) {
        var _this = this;
        /** Pointer into the ordered collection. */
        this._pointer = 0;
        if (!(collection._cacheMap instanceof Map)) {
            throw new Error('Expected _cacheMap to be a Map.');
        }
        this._reference = [];
        this._cache = collection._cacheMap;
        this._mainObjectCollection = new Map(); // eslint-disable-line
        var foundCatalog = false;
        this._crossReference = collection;
        this._cache.forEach(function (value, key) {
            if (!foundCatalog && value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP && value.isCatalog) {
                _this._addToMainObjectCollection(key, value);
                foundCatalog = true;
            }
        });
        if (collection._trailer && collection._trailer.has('Info')) {
            var infoRef = collection._trailer.getRaw('Info'); // eslint-disable-line
            if (infoRef && infoRef instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                var infoDict = collection._fetch(infoRef);
                if (infoDict && infoDict instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
                    infoDict._updated = true;
                    this._addToMainObjectCollection(infoRef, infoDict);
                }
            }
            else if (infoRef && infoRef instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
                infoRef._updated = true;
                this._addToMainObjectCollection(this._crossReference._getNextReference(), infoRef);
            }
        }
        this._parseObjectCollection();
    }
    /**
     * Parses the accumulated main object collection, expanding referenced objects.
     *
     * @private
     * @returns {Map<_PdfReference, any>} The populated main object collection.
     */
    _PdfMainObjectCollection.prototype._parseObjectCollection = function () {
        var _this = this;
        var _loop_2 = function () {
            var collection = new Map(); // eslint-disable-line
            var currentIndex = 0;
            this_2._mainObjectCollection.forEach(function (value, key) {
                if (currentIndex === _this._pointer) {
                    collection.set(key, value);
                    _this._parse(key, value);
                }
                currentIndex++;
            });
            this_2._pointer++;
        };
        var this_2 = this;
        while (this._pointer < this._mainObjectCollection.size) {
            _loop_2();
        }
        this._addReferencesToMainCollection();
        return this._mainObjectCollection;
    };
    /**
     * Adds an object to the main collection.
     *
     * @private
     * @param {_PdfReference} key - Object reference.
     * @param {any} value - Object value.
     * @returns {void} nothing.
     */
    _PdfMainObjectCollection.prototype._addToMainObjectCollection = function (key, value) {
        this._reference.push(key);
        this._mainObjectCollection.set(key, value);
    };
    /**
     * Fetches a reference and parses it into the main collection.
     *
     * @private
     * @param {_PdfReference} reference - Reference to fetch and parse.
     * @returns {void} nothing.
     */
    _PdfMainObjectCollection.prototype._parseFetchValue = function (reference) {
        var fetchvalue = this._crossReference._fetch(reference); // eslint-disable-line
        this._parse(reference, fetchvalue);
    };
    /**
     * Internal parser that inspects a value and ensures referenced objects are included.
     *
     * @private
     * @param {_PdfReference} key - Reference for the value.
     * @param {any} value - Value to inspect.
     * @returns {void} nothing.
     */
    _PdfMainObjectCollection.prototype._parse = function (key, value) {
        var _this = this;
        if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
            this._parseDictionary(value);
        }
        else if (value instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
            this._parseStream(key, value);
        }
        else if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
            this._parseFetchValue(value);
        }
        else if (Array.isArray(value) && value.length > 0) {
            var isPdfReferenceArray = value.every(function (value) { return value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG; }); // eslint-disable-line
            if (isPdfReferenceArray) {
                value.forEach(function (ref) { return _this._parseFetchValue(ref); }); // eslint-disable-line
            }
            else {
                value.forEach(function (item) {
                    if (item instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                        _this._parseFetchValue(item);
                    }
                });
                if (this._reference.indexOf(key) === -1 && !this._mainObjectCollection.has(key)) {
                    this._addToMainObjectCollection(key, value);
                }
            }
        }
        else if (typeof value === 'number') {
            if (this._reference.indexOf(key) === -1 && !this._mainObjectCollection.has(key)) {
                this._addToMainObjectCollection(key, value);
            }
        }
    };
    /**
     * Adds any remaining cached objects into the main collection.
     *
     * @private
     * @returns {void} nothing.
     */
    _PdfMainObjectCollection.prototype._addReferencesToMainCollection = function () {
        var _this = this;
        var objectsToWrite = []; // eslint-disable-line
        this._cache.forEach(function (value, key) {
            if (!_this._mainObjectCollection.has(key)) {
                objectsToWrite.push({ key: key, value: value });
            }
        });
        objectsToWrite.forEach(function (_a) {
            var key = _a.key, value = _a.value;
            _this._addToMainObjectCollection(key, value);
        });
    };
    /**
     * Walks a dictionary and ensures referenced objects are included.
     *
     * @private
     * @param {_PdfDictionary} element - Dictionary to scan.
     * @returns {void} nothing.
     */
    _PdfMainObjectCollection.prototype._parseDictionary = function (element) {
        var _this = this;
        if (element._isVisited) {
            return;
        }
        element._isVisited = true;
        element.forEach(function (key, value) {
            var processReference = function (ref) {
                if (!_this._mainObjectCollection.has(ref) && _this._reference.indexOf(ref) === -1) {
                    var fetchValue = _this._crossReference._fetch(ref); // eslint-disable-line
                    if (fetchValue instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                        fetchValue = _this._crossReference._fetch(fetchValue);
                    }
                    if (fetchValue instanceof _base_stream__WEBPACK_IMPORTED_MODULE_0__/* ._PdfBaseStream */ .dS) {
                        _this._parseStream(ref, fetchValue);
                    }
                    else {
                        _this._addToMainObjectCollection(ref, fetchValue);
                    }
                }
            };
            if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                processReference(value);
            }
            else if (Array.isArray(value)) {
                value.forEach(function (item) {
                    if (item instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfReference */ .BG) {
                        processReference(item);
                    }
                    else if (item instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
                        _this._parseDictionary(item);
                    }
                });
            }
            else if (value instanceof _pdf_primitives__WEBPACK_IMPORTED_MODULE_1__/* ._PdfDictionary */ .sP) {
                _this._parseDictionary(value);
            }
        });
    };
    /**
     * Parses a stream object dictionary and includes its referenced objects.
     *
     * @private
     * @param {_PdfReference} key - Reference of the stream.
     * @param {_PdfBaseStream} element - The stream to parse.
     * @returns {void} nothing.
     */
    _PdfMainObjectCollection.prototype._parseStream = function (key, element) {
        this._parseDictionary(element.dictionary);
        if (this._reference.indexOf(key) === -1 && !this._mainObjectCollection.has(key)) {
            var type = element.dictionary.get('Type');
            var subtype = element.dictionary.get('Subtype');
            var isUpdated = element.dictionary._updated;
            var uncompressedValue = void 0;
            if (this._crossReference._isUpdateEncrypt && this._crossReference._document.isEncrypted) {
                uncompressedValue = this._crossReference._fetch(key);
                if (type && type.name === 'XObject' && subtype && subtype.name === 'Image') {
                    uncompressedValue._isImage = true;
                }
            }
            else {
                if (isUpdated || (type && (type.name === 'XObject' || type.name === 'Metadata') &&
                    (subtype.name === 'Form' || subtype.name === 'XML'))) {
                    uncompressedValue = this._crossReference._fetch(key);
                }
                else {
                    uncompressedValue = this._crossReference._fetch(key, true);
                    uncompressedValue._isCompress = false;
                }
            }
            this._addToMainObjectCollection(key, uncompressedValue);
        }
    };
    return _PdfMainObjectCollection;
}());


/***/ })

}]);