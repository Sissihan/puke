"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports2, module2) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module2.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
      kListener: Symbol("kListener"),
      kStatusCode: Symbol("status-code"),
      kWebSocket: Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports2, module2) {
    "use strict";
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (data instanceof ArrayBuffer) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module2.exports = {
      concat,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = require("bufferutil");
        module2.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module2.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports2, module2) {
    "use strict";
    var kDone = Symbol("kDone");
    var kRun = Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module2.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports2, module2) {
    "use strict";
    var zlib = require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = Symbol("permessage-deflate");
    var kTotalLength = Symbol("total-length");
    var kCallback = Symbol("callback");
    var kBuffers = Symbol("buffers");
    var kError = Symbol("error");
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && !params.client_max_window_bits) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        const params = response[0];
        if (this._options.clientNoContextTakeover === false && params.client_no_context_takeover) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                const num = +value;
                if (!Number.isInteger(num) || num < 8 || num > 15) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = num;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              const num = +value;
              if (!Number.isInteger(num) || num < 8 || num > 15) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = num;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          const err = this._inflate[kError];
          if (err) {
            this._inflate.close();
            this._inflate = null;
            callback(err);
            return;
          }
          const data2 = bufferUtil.concat(
            this._inflate[kBuffers],
            this._inflate[kTotalLength]
          );
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module2.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this[kError] = new RangeError("Max payload size exceeded");
      this[kError].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      this[kError][kStatusCode] = 1009;
      this.removeListener("data", inflateOnData);
      this.reset();
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      if (this[kError]) {
        this[kCallback](this[kError]);
        return;
      }
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports2, module2) {
    "use strict";
    var { isUtf8 } = require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module2.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module2.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = require("utf-8-validate");
        module2.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports2, module2) {
    "use strict";
    var { Writable } = require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._opcode === 8 && this._state == GET_INFO) return cb();
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        if (n === this._buffers[0].length) return this._buffers.shift();
        if (n < this._buffers[0].length) {
          const buf = this._buffers[0];
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + n,
            buf.length - n
          );
          return new FastBuffer(buf.buffer, buf.byteOffset, n);
        }
        const dst = Buffer.allocUnsafe(n);
        do {
          const buf = this._buffers[0];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(this._buffers.shift(), offset);
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[0] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this._loop = false;
              return;
          }
        } while (this._loop);
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        const buf = this.consume(2);
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module2.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports2, module2) {
    "use strict";
    var { Duplex } = require("stream");
    var { randomFillSync } = require("crypto");
    var {
      types: { isUint8Array }
    } = require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) return [target, data];
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module2.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports2, module2) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = Symbol("kCode");
    var kData = Symbol("kData");
    var kError = Symbol("kError");
    var kMessage = Symbol("kMessage");
    var kReason = Symbol("kReason");
    var kTarget = Symbol("kTarget");
    var kType = Symbol("kType");
    var kWasClean = Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module2.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module2.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports2, module2) {
    "use strict";
    var EventEmitter = require("events");
    var https = require("https");
    var http = require("http");
    var net = require("net");
    var tls = require("tls");
    var { randomBytes, createHash } = require("crypto");
    var { Duplex, Readable } = require("stream");
    var { URL } = require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            protocols = [];
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              protocols = [];
            } else {
              protocols = [protocols];
            }
          }
          initAsClient(this, address, protocols, options);
        } else {
          this._autoPong = options.autoPong;
          this._closeTimeout = options.closeTimeout;
          this._isServer = true;
        }
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._readyState = _WebSocket.CLOSING;
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module2.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      websocket._autoPong = opts.autoPong;
      websocket._closeTimeout = opts.closeTimeout;
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:") {
        parsedUrl.protocol = "ws:";
      } else if (parsedUrl.protocol === "https:") {
        parsedUrl.protocol = "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request = isSecure ? https.request : http.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        opts.auth = `${parsedUrl.username}:${parsedUrl.password}`;
      }
      if (isIpcUrl) {
        const parts = opts.path.split(":");
        opts.socketPath = parts[0];
        opts.path = parts[1];
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        req = websocket._req = request(opts);
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("response", (res) => {
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeMessage = reason;
      websocket._closeCode = code;
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong) websocket.pong(data, !this._isServer, NOOP);
      websocket.emit("ping", data);
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports2, module2) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module2.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module2.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports2, module2) {
    "use strict";
    var EventEmitter = require("events");
    var http = require("http");
    var { Duplex } = require("stream");
    var { createHash } = require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http.createServer((req, res) => {
            const body = http.STATUS_CODES[426];
            res.writeHead(426, {
              "Content-Length": body.length,
              "Content-Type": "text/plain"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = +req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== 13 && version !== 8) {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === 8 ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module2.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// shared/dist/types.js
var require_types = __commonJS({
  "shared/dist/types.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PunishmentSeverity = exports2.PunishmentType = exports2.GamePhase = exports2.DeckMode = exports2.SellMode = exports2.SpecialCard = exports2.Rank = exports2.Suit = void 0;
    var Suit;
    (function(Suit2) {
      Suit2["Spades"] = "S";
      Suit2["Hearts"] = "H";
      Suit2["Diamonds"] = "D";
      Suit2["Clubs"] = "C";
    })(Suit || (exports2.Suit = Suit = {}));
    var Rank;
    (function(Rank2) {
      Rank2[Rank2["Two"] = 2] = "Two";
      Rank2[Rank2["Three"] = 3] = "Three";
      Rank2[Rank2["Four"] = 4] = "Four";
      Rank2[Rank2["Five"] = 5] = "Five";
      Rank2[Rank2["Six"] = 6] = "Six";
      Rank2[Rank2["Seven"] = 7] = "Seven";
      Rank2[Rank2["Eight"] = 8] = "Eight";
      Rank2[Rank2["Nine"] = 9] = "Nine";
      Rank2[Rank2["Ten"] = 10] = "Ten";
      Rank2[Rank2["Jack"] = 11] = "Jack";
      Rank2[Rank2["Queen"] = 12] = "Queen";
      Rank2[Rank2["King"] = 13] = "King";
      Rank2[Rank2["Ace"] = 14] = "Ace";
    })(Rank || (exports2.Rank = Rank = {}));
    var SpecialCard;
    (function(SpecialCard2) {
      SpecialCard2["Pig"] = "PIG";
      SpecialCard2["Sheep"] = "SHEEP";
      SpecialCard2["Transformer"] = "TRANS";
      SpecialCard2["HeartAce"] = "HA";
    })(SpecialCard || (exports2.SpecialCard = SpecialCard = {}));
    var SellMode;
    (function(SellMode2) {
      SellMode2["None"] = "NONE";
      SellMode2["Open"] = "OPEN";
      SellMode2["Hidden"] = "HIDDEN";
    })(SellMode || (exports2.SellMode = SellMode = {}));
    var DeckMode;
    (function(DeckMode2) {
      DeckMode2["Single"] = "SINGLE";
      DeckMode2["Double"] = "DOUBLE";
    })(DeckMode || (exports2.DeckMode = DeckMode = {}));
    var GamePhase2;
    (function(GamePhase3) {
      GamePhase3["Waiting"] = "WAITING";
      GamePhase3["Selling"] = "SELLING";
      GamePhase3["Playing"] = "PLAYING";
      GamePhase3["RoundEnd"] = "ROUND_END";
      GamePhase3["GameOver"] = "GAME_OVER";
    })(GamePhase2 || (exports2.GamePhase = GamePhase2 = {}));
    var PunishmentType;
    (function(PunishmentType2) {
      PunishmentType2["Sticker"] = "STICKER";
      PunishmentType2["NoseScratch"] = "NOSE";
      PunishmentType2["PushUp"] = "PUSHUP";
      PunishmentType2["PalmSlap"] = "PALM";
    })(PunishmentType || (exports2.PunishmentType = PunishmentType = {}));
    var PunishmentSeverity2;
    (function(PunishmentSeverity3) {
      PunishmentSeverity3["Light"] = "LIGHT";
      PunishmentSeverity3["Medium"] = "MEDIUM";
      PunishmentSeverity3["Heavy"] = "HEAVY";
    })(PunishmentSeverity2 || (exports2.PunishmentSeverity = PunishmentSeverity2 = {}));
  }
});

// shared/dist/deck.js
var require_deck = __commonJS({
  "shared/dist/deck.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createSingleDeck = createSingleDeck;
    exports2.createDeck = createDeck;
    exports2.shuffleDeck = shuffleDeck;
    exports2.dealCards = dealCards;
    exports2.sortHand = sortHand;
    exports2.getSpecialCard = getSpecialCard;
    exports2.isSellable = isSellable;
    exports2.compareSameSuit = compareSameSuit;
    exports2.beats = beats;
    exports2.getHeartScore = getHeartScore;
    exports2.isScoringCard = isScoringCard;
    exports2.cardDisplayName = cardDisplayName;
    exports2.cardsPerPlayer = cardsPerPlayer;
    exports2.totalTricks = totalTricks;
    exports2.findClubTwoOwner = findClubTwoOwner;
    exports2.findFirstPigWinner = findFirstPigWinner;
    exports2.findPairsInHand = findPairsInHand;
    exports2.isPair = isPair;
    var types_1 = require_types();
    var SUITS = [types_1.Suit.Spades, types_1.Suit.Hearts, types_1.Suit.Diamonds, types_1.Suit.Clubs];
    var RANKS = [
      types_1.Rank.Two,
      types_1.Rank.Three,
      types_1.Rank.Four,
      types_1.Rank.Five,
      types_1.Rank.Six,
      types_1.Rank.Seven,
      types_1.Rank.Eight,
      types_1.Rank.Nine,
      types_1.Rank.Ten,
      types_1.Rank.Jack,
      types_1.Rank.Queen,
      types_1.Rank.King,
      types_1.Rank.Ace
    ];
    function createSingleDeck(deckIndex = 0) {
      const cards = [];
      for (const suit of SUITS) {
        for (const rank of RANKS) {
          cards.push({
            id: `${suit}${rank}_d${deckIndex}`,
            suit,
            rank,
            deckIndex
          });
        }
      }
      return cards;
    }
    function createDeck(mode) {
      if (mode === types_1.DeckMode.Single) {
        return createSingleDeck(0);
      }
      return [...createSingleDeck(0), ...createSingleDeck(1)];
    }
    function shuffleDeck(cards, rng = Math.random) {
      const deck = [...cards];
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      return deck;
    }
    function dealCards(deck) {
      const hands = [[], [], [], []];
      deck.forEach((card, i) => {
        hands[i % 4].push(card);
      });
      for (const hand of hands) {
        sortHand(hand);
      }
      return hands;
    }
    function sortHand(hand) {
      const suitOrder = {
        [types_1.Suit.Spades]: 0,
        [types_1.Suit.Hearts]: 1,
        [types_1.Suit.Diamonds]: 2,
        [types_1.Suit.Clubs]: 3
      };
      hand.sort((a, b) => {
        if (suitOrder[a.suit] !== suitOrder[b.suit]) {
          return suitOrder[a.suit] - suitOrder[b.suit];
        }
        return b.rank - a.rank;
      });
    }
    function getSpecialCard(card) {
      if (card.suit === types_1.Suit.Spades && card.rank === types_1.Rank.Queen)
        return types_1.SpecialCard.Pig;
      if (card.suit === types_1.Suit.Diamonds && card.rank === types_1.Rank.Jack)
        return types_1.SpecialCard.Sheep;
      if (card.suit === types_1.Suit.Clubs && card.rank === types_1.Rank.Ten)
        return types_1.SpecialCard.Transformer;
      if (card.suit === types_1.Suit.Hearts && card.rank === types_1.Rank.Ace)
        return types_1.SpecialCard.HeartAce;
      return null;
    }
    function isSellable(card) {
      return getSpecialCard(card) !== null;
    }
    function compareSameSuit(a, b) {
      return a.rank - b.rank;
    }
    function beats(a, b, leadSuit) {
      if (a.suit === b.suit && a.suit === leadSuit) {
        return compareSameSuit(a, b);
      }
      if (a.suit === leadSuit && b.suit !== leadSuit)
        return 1;
      if (a.suit !== leadSuit && b.suit === leadSuit)
        return -1;
      return 0;
    }
    function getHeartScore(card) {
      if (card.suit !== types_1.Suit.Hearts)
        return 0;
      switch (card.rank) {
        case types_1.Rank.Ace:
          return -50;
        case types_1.Rank.King:
          return -40;
        case types_1.Rank.Queen:
          return -30;
        case types_1.Rank.Jack:
          return -20;
        case types_1.Rank.Ten:
        case types_1.Rank.Nine:
        case types_1.Rank.Eight:
        case types_1.Rank.Seven:
        case types_1.Rank.Six:
        case types_1.Rank.Five:
          return -10;
        default:
          return 0;
      }
    }
    function isScoringCard(card) {
      if (card.suit === types_1.Suit.Hearts)
        return true;
      return getSpecialCard(card) !== null;
    }
    function cardDisplayName(card) {
      const rankNames = {
        2: "2",
        3: "3",
        4: "4",
        5: "5",
        6: "6",
        7: "7",
        8: "8",
        9: "9",
        10: "10",
        11: "J",
        12: "Q",
        13: "K",
        14: "A"
      };
      const suitNames = {
        [types_1.Suit.Spades]: "\u2660",
        [types_1.Suit.Hearts]: "\u2665",
        [types_1.Suit.Diamonds]: "\u2666",
        [types_1.Suit.Clubs]: "\u2663"
      };
      const special = getSpecialCard(card);
      if (special === types_1.SpecialCard.Pig)
        return "\u{1F437}\u732A";
      if (special === types_1.SpecialCard.Sheep)
        return "\u{1F411}\u7F8A";
      if (special === types_1.SpecialCard.Transformer)
        return "\u26A1\u53D8\u538B\u5668";
      return `${suitNames[card.suit]}${rankNames[card.rank]}`;
    }
    function cardsPerPlayer(mode) {
      return mode === types_1.DeckMode.Single ? 13 : 26;
    }
    function totalTricks(mode) {
      return cardsPerPlayer(mode);
    }
    function findClubTwoOwner(players) {
      for (let i = 0; i < players.length; i++) {
        for (const card of players[i].hand) {
          if (card.suit === types_1.Suit.Clubs && card.rank === types_1.Rank.Two)
            return i;
        }
      }
      return 0;
    }
    function findFirstPigWinner(players) {
      return null;
    }
    function findPairsInHand(hand) {
      const pairs = [];
      const suitMap = /* @__PURE__ */ new Map();
      for (const card of hand) {
        const key = `${card.suit}_${card.rank}`;
        if (!suitMap.has(key))
          suitMap.set(key, []);
        suitMap.get(key).push(card);
      }
      for (const [, cards] of suitMap) {
        if (cards.length === 2) {
          pairs.push([cards[0], cards[1]]);
        }
      }
      return pairs;
    }
    function isPair(a, b) {
      return a.suit === b.suit && a.rank === b.rank && a.id !== b.id;
    }
  }
});

// shared/dist/scoring.js
var require_scoring = __commonJS({
  "shared/dist/scoring.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getSellMultiplier = getSellMultiplier;
    exports2.getSpecialBaseScore = getSpecialBaseScore;
    exports2.hasHeartAceOpenSell = hasHeartAceOpenSell;
    exports2.getEffectiveHeartScore = getEffectiveHeartScore;
    exports2.calcTransformerScore = calcTransformerScore;
    exports2.findSellRecord = findSellRecord;
    exports2.isFullSweep = isFullSweep;
    exports2.isSmallSweep = isSmallSweep;
    exports2.calcPlayerRawScore = calcPlayerRawScore;
    exports2.normalizeScores = normalizeScores;
    exports2.calcAllScores = calcAllScores;
    exports2.describePlayerScore = describePlayerScore;
    exports2.specialGroupMultiplier = specialGroupMultiplier;
    exports2.heartScoreMultiplier = heartScoreMultiplier;
    var types_1 = require_types();
    var deck_1 = require_deck();
    function getSellMultiplier(mode, settings) {
      if (mode === types_1.SellMode.None)
        return 1;
      if (!settings.allowHiddenSell) {
        return mode === types_1.SellMode.Open ? 2 : 1;
      }
      if (mode === types_1.SellMode.Open)
        return 4;
      if (mode === types_1.SellMode.Hidden)
        return 2;
      return 1;
    }
    function getSpecialBaseScore(type) {
      switch (type) {
        case types_1.SpecialCard.Pig:
          return -100;
        case types_1.SpecialCard.Sheep:
          return 100;
        case types_1.SpecialCard.Transformer:
          return 0;
        case types_1.SpecialCard.HeartAce:
          return 0;
        default:
          return 0;
      }
    }
    function soldMultiplierOf(card, allPlayers, settings) {
      const sr = findSellRecord(allPlayers, card);
      if (!sr || sr.mode === types_1.SellMode.None)
        return 1;
      return getSellMultiplier(sr.mode, settings);
    }
    function specialGroupMultiplier(allPlayers, settings, special) {
      let mult = 1;
      for (const p of allPlayers) {
        for (const sr of p.sellRecords) {
          if (sr.mode === types_1.SellMode.None)
            continue;
          if ((0, deck_1.getSpecialCard)(sr.card) === special)
            mult *= getSellMultiplier(sr.mode, settings);
        }
      }
      return mult;
    }
    function heartScoreMultiplier(players, settings) {
      return specialGroupMultiplier(players, settings || { allowHiddenSell: false }, types_1.SpecialCard.HeartAce);
    }
    function hasHeartAceOpenSell(players) {
      return heartScoreMultiplier(players, { allowHiddenSell: false }) > 1;
    }
    function getEffectiveHeartScore(card, heartMultiplier) {
      let score = (0, deck_1.getHeartScore)(card);
      if (card.suit === "H" && heartMultiplier > 1)
        score *= heartMultiplier;
      return score;
    }
    function collectedScoreWithoutTransformer(player, allPlayers, settings) {
      let score = 0;
      const heartMult = heartScoreMultiplier(allPlayers, settings);
      for (const card of player.collected) {
        const special = (0, deck_1.getSpecialCard)(card);
        if (special === types_1.SpecialCard.Transformer)
          continue;
        if (special === types_1.SpecialCard.Pig || special === types_1.SpecialCard.Sheep) {
          score += getSpecialBaseScore(special) * specialGroupMultiplier(allPlayers, settings, special);
        } else if (card.suit === "H") {
          score += getEffectiveHeartScore(card, heartMult);
        }
      }
      return score;
    }
    function scoreBeforeTransformer(player, allPlayers, settings) {
      let score = collectedScoreWithoutTransformer(player, allPlayers, settings);
      const isDouble = settings.deckMode === types_1.DeckMode.Double;
      const requiredHearts = isDouble ? 26 : 13;
      const hearts = player.collected.filter((c) => c.suit === "H");
      if (hearts.length === requiredHearts) {
        let heartScore = 0;
        const heartMult = heartScoreMultiplier(allPlayers, settings);
        for (const card of hearts)
          heartScore += getEffectiveHeartScore(card, heartMult);
        score = score - heartScore + (isDouble ? 400 : 200) * heartMult;
      }
      return score;
    }
    function calcTransformerScore(player, allPlayers, settings) {
      const transformers = player.collected.filter((c) => (0, deck_1.getSpecialCard)(c) === types_1.SpecialCard.Transformer);
      if (transformers.length === 0)
        return 0;
      let sellProduct = 1;
      for (const card of transformers)
        sellProduct *= soldMultiplierOf(card, allPlayers, settings);
      const hasOtherScoring = player.collected.some((c) => (0, deck_1.getSpecialCard)(c) !== types_1.SpecialCard.Transformer && (0, deck_1.isScoringCard)(c));
      if (!hasOtherScoring) {
        let bonus = 50;
        if (transformers.length > 1)
          bonus *= Math.pow(2, transformers.length - 1);
        return bonus * sellProduct;
      }
      const otherScore = scoreBeforeTransformer(player, allPlayers, settings);
      const multiplier = Math.pow(2, transformers.length) * sellProduct;
      return otherScore * (multiplier - 1);
    }
    function findSellRecord(players, card) {
      for (const p of players) {
        for (const sr of p.sellRecords) {
          if (sr.card.id === card.id)
            return sr;
        }
      }
      return null;
    }
    function isFullSweep(player, deckMode) {
      const hasPig = player.collected.some((c) => (0, deck_1.getSpecialCard)(c) === types_1.SpecialCard.Pig);
      const hasSheep = player.collected.some((c) => (0, deck_1.getSpecialCard)(c) === types_1.SpecialCard.Sheep);
      const hasTrans = player.collected.some((c) => (0, deck_1.getSpecialCard)(c) === types_1.SpecialCard.Transformer);
      const heartCount = player.collected.filter((c) => c.suit === "H").length;
      const requiredHearts = deckMode === types_1.DeckMode.Double ? 26 : 13;
      return hasPig && hasSheep && hasTrans && heartCount >= requiredHearts;
    }
    function isSmallSweep(player, deckMode) {
      const heartCount = player.collected.filter((c) => c.suit === "H").length;
      const requiredHearts = deckMode === types_1.DeckMode.Double ? 26 : 13;
      if (heartCount < requiredHearts)
        return false;
      return !isFullSweep(player, deckMode);
    }
    function calcPlayerRawScore(player, allPlayers, settings) {
      let score = scoreBeforeTransformer(player, allPlayers, settings);
      const isDouble = settings.deckMode === types_1.DeckMode.Double;
      const requiredHearts = isDouble ? 26 : 13;
      const hearts = player.collected.filter((c) => c.suit === "H");
      const heartMult = heartScoreMultiplier(allPlayers, settings);
      score += calcTransformerScore(player, allPlayers, settings);
      if (isFullSweep(player, settings.deckMode)) {
        let sweepScore = isDouble ? 1600 : 800;
        let sweepMultiplier = 1;
        sweepMultiplier *= specialGroupMultiplier(allPlayers, settings, types_1.SpecialCard.Pig);
        sweepMultiplier *= specialGroupMultiplier(allPlayers, settings, types_1.SpecialCard.Sheep);
        const transformers = player.collected.filter((c) => (0, deck_1.getSpecialCard)(c) === types_1.SpecialCard.Transformer);
        for (const card of transformers)
          sweepMultiplier *= soldMultiplierOf(card, allPlayers, settings);
        if (hearts.length === requiredHearts)
          sweepMultiplier *= heartMult;
        return sweepScore * sweepMultiplier;
      }
      return score;
    }
    function signedLabel(score) {
      if (score > 0)
        return "\u5956\u52B1 +" + score;
      if (score < 0)
        return "\u60E9\u7F5A " + score;
      return "0";
    }
    function describePlayerScore(player, allPlayers, settings) {
      const heartMult = heartScoreMultiplier(allPlayers, settings);
      const pigMult = specialGroupMultiplier(allPlayers, settings, types_1.SpecialCard.Pig);
      const sheepMult = specialGroupMultiplier(allPlayers, settings, types_1.SpecialCard.Sheep);
      let hearts = 0;
      let pig = 0;
      let sheep = 0;
      const lines = [];
      for (const card of player.collected) {
        const special = (0, deck_1.getSpecialCard)(card);
        if (special === types_1.SpecialCard.Pig) {
          const value = getSpecialBaseScore(special) * pigMult;
          pig += value;
          lines.push({ card, value, kind: "penalty" });
        } else if (special === types_1.SpecialCard.Sheep) {
          const value = getSpecialBaseScore(special) * sheepMult;
          sheep += value;
          lines.push({ card, value, kind: "reward" });
        } else if (card.suit === "H") {
          const value = getEffectiveHeartScore(card, heartMult);
          hearts += value;
          lines.push({ card, value, kind: value < 0 ? "penalty" : "none" });
        } else if (special === types_1.SpecialCard.Transformer) {
          lines.push({ card, value: 0, kind: "transformer" });
        }
      }
      const transformer = calcTransformerScore(player, allPlayers, settings);
      const raw = calcPlayerRawScore(player, allPlayers, settings);
      const penalty = (pig < 0 ? pig : 0) + (hearts < 0 ? hearts : 0) + (transformer < 0 ? transformer : 0);
      const reward = (sheep > 0 ? sheep : 0) + (hearts > 0 ? hearts : 0) + (transformer > 0 ? transformer : 0);
      return {
        hearts,
        pig,
        sheep,
        transformer,
        raw,
        penalty,
        reward,
        lines,
        heartsLabel: signedLabel(hearts),
        pigLabel: signedLabel(pig),
        sheepLabel: signedLabel(sheep),
        transformerLabel: transformer === 0 ? "0" : signedLabel(transformer)
      };
    }
    function normalizeScores(rawScores) {
      return rawScores.map((raw, i) => {
        const others = rawScores.reduce((sum, s, j) => j !== i ? sum + s : sum, 0);
        return raw - others / 3;
      });
    }
    function calcAllScores(players, settings) {
      const raw = players.map((p) => calcPlayerRawScore(p, players, settings));
      const scaled = settings.deckMode === types_1.DeckMode.Single ? raw.map((r) => r * 12) : raw;
      const normalized = normalizeScores(scaled);
      players.forEach((p, i) => {
        p.rawScore = scaled[i];
        p.normalizedScore = normalized[i];
      });
      return { raw: scaled, normalized };
    }
  }
});


// shared/dist/rules.js
var require_rules = __commonJS({
  "shared/dist/rules.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getThresholds = getThresholds;
    exports2.detectPigSheepAlliance = detectPigSheepAlliance;
    exports2.calcTeamScores = calcTeamScores;
    exports2.checkWinLoss = checkWinLoss;
    exports2.getRoundLoser = getRoundLoser;
    exports2.calcCreditPenalty = calcCreditPenalty2;
    var types_1 = require_types();
    var deck_1 = require_deck();
    function getThresholds(settings) {
      if (settings.deckMode === types_1.DeckMode.Double) {
        return { win: 2e3, lose: -2e3 };
      }
      if (!settings.allowHiddenSell) {
        return { win: 1e3, lose: -1e3 };
      }
      return { win: 2e3, lose: -2e3 };
    }
    function detectPigSheepAlliance(players, settings) {
      if (settings.deckMode !== types_1.DeckMode.Single || !settings.allowHiddenSell) {
        return null;
      }
      let pigSeller = null;
      let sheepSeller = null;
      for (const p of players) {
        for (const sr of p.sellRecords) {
          if (sr.mode !== types_1.SellMode.Hidden)
            continue;
          const special = (0, deck_1.getSpecialCard)(sr.card);
          if (special === types_1.SpecialCard.Pig)
            pigSeller = p.id;
          if (special === types_1.SpecialCard.Sheep)
            sheepSeller = p.id;
        }
      }
      if (pigSeller === null || sheepSeller === null)
        return null;
      const teamA = [.../* @__PURE__ */ new Set([pigSeller, sheepSeller])];
      const teamB = players.filter((p) => !teamA.includes(p.id)).map((p) => p.id);
      return { active: true, teamA, teamB };
    }
    function calcTeamScores(players, alliance) {
      const scoreMap = new Map(players.map((p) => [p.id, p.normalizedScore]));
      const teamA = alliance.teamA.reduce((s, id) => s + (scoreMap.get(id) ?? 0), 0);
      const teamB = alliance.teamB.reduce((s, id) => s + (scoreMap.get(id) ?? 0), 0);
      return { teamA, teamB };
    }
    function checkWinLoss(players, settings, cumulativeScores) {
      const thresholds = getThresholds(settings);
      const totalScores = cumulativeScores ?? players.map((p) => p.normalizedScore);
      const alliance = detectPigSheepAlliance(players, settings);
      if (alliance?.active) {
        const teamScores = calcTeamScores(players.map((p, i) => ({ ...p, normalizedScore: totalScores[i] })), alliance);
        if (teamScores.teamA >= thresholds.win) {
          return {
            gameOver: true,
            winners: alliance.teamA,
            losers: alliance.teamB,
            reason: "\u732A\u7F8A\u4E00\u5BB6\uFF1AA\u65B9\u65B9\u603B\u5206\u8FBE\u5230\u83B7\u80DC\u6761\u4EF6",
            byTeam: true
          };
        }
        if (teamScores.teamA <= thresholds.lose) {
          return {
            gameOver: true,
            winners: alliance.teamB,
            losers: alliance.teamA,
            reason: "\u732A\u7F8A\u4E00\u5BB6\uFF1AA\u65B9\u65B9\u603B\u5206\u8FBE\u5230\u544A\u8D1F\u6761\u4EF6",
            byTeam: true
          };
        }
        if (teamScores.teamB >= thresholds.win) {
          return {
            gameOver: true,
            winners: alliance.teamB,
            losers: alliance.teamA,
            reason: "\u732A\u7F8A\u4E00\u5BB6\uFF1AB\u65B9\u65B9\u603B\u5206\u8FBE\u5230\u83B7\u80DC\u6761\u4EF6",
            byTeam: true
          };
        }
        if (teamScores.teamB <= thresholds.lose) {
          return {
            gameOver: true,
            winners: alliance.teamA,
            losers: alliance.teamB,
            reason: "\u732A\u7F8A\u4E00\u5BB6\uFF1AB\u65B9\u65B9\u603B\u5206\u8FBE\u5230\u544A\u8D1F\u6761\u4EF6",
            byTeam: true
          };
        }
        return { gameOver: false, winners: [], losers: [], reason: "", byTeam: true };
      }
      for (let i = 0; i < 4; i++) {
        if (totalScores[i] >= thresholds.win) {
          return {
            gameOver: true,
            winners: [i],
            losers: [0, 1, 2, 3].filter((j) => j !== i),
            reason: `${players[i].name}\u7D2F\u8BA1\u5206\u8FBE\u5230${thresholds.win}\uFF0C\u83B7\u80DC`,
            byTeam: false
          };
        }
        if (totalScores[i] <= thresholds.lose) {
          return {
            gameOver: true,
            winners: [0, 1, 2, 3].filter((j) => j !== i),
            losers: [i],
            reason: `${players[i].name}\u7D2F\u8BA1\u5206\u8FBE\u5230${thresholds.lose}\uFF0C\u544A\u8D1F`,
            byTeam: false
          };
        }
      }
      return { gameOver: false, winners: [], losers: [], reason: "", byTeam: false };
    }
    function getRoundLoser(players, winLoss) {
      if (winLoss.losers.length === 1)
        return winLoss.losers[0];
      let minScore = Infinity;
      let loser = 0;
      for (const p of players) {
        if (p.normalizedScore < minScore) {
          minScore = p.normalizedScore;
          loser = p.id;
        }
      }
      return loser;
    }
    function calcCreditPenalty2(severity, type) {
      const base = severity === "LIGHT" ? 30 : severity === "MEDIUM" ? 50 : 80;
      switch (type) {
        case "normal":
          return -base;
        case "abnormal":
          return -base * 2;
        case "severe":
          return -base * 3;
        case "disconnect":
          return -base * 2;
        default:
          return -base;
      }
    }
  }
});

// shared/dist/gameEngine.js
var require_gameEngine = __commonJS({
  "shared/dist/gameEngine.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createDefaultSettings = createDefaultSettings2;
    exports2.createPlayers = createPlayers;
    exports2.initGame = initGame2;
    exports2.nextPlayer = nextPlayer;
    exports2.sellCard = sellCard2;
    exports2.finishSelling = finishSelling2;
    exports2.getValidPlays = getValidPlays;
    exports2.playCard = playCard2;
    exports2.playCards = playCards;
    exports2.determineTrickWinner = determineTrickWinner;
    exports2.startNewRound = startNewRound;
    exports2.skipAllSelling = skipAllSelling;
    exports2.serializeForPlayer = serializeForPlayer2;
    exports2.revealAllHiddenSells = revealAllHiddenSells;
    var types_1 = require_types();
    var deck_1 = require_deck();
    var scoring_1 = require_scoring();
    var rules_1 = require_rules();
    var gameIdCounter = 0;
    function createDefaultSettings2() {
      return {
        deckMode: types_1.DeckMode.Single,
        allowHiddenSell: false,
        clockwise: false,
        funPunishment: true,
        creditPunishment: true,
        punishmentSeverity: types_1.PunishmentSeverity.Medium,
        winThreshold: 1e3,
        loseThreshold: -1e3
      };
    }
    function createPlayers(names, aiFlags) {
      return names.map((name, id) => ({
        id,
        name,
        isAI: aiFlags[id] ?? false,
        isOnline: true,
        hand: [],
        collected: [],
        sellRecords: [],
        rawScore: 0,
        normalizedScore: 0,
        cumulativeScore: 0,
        teamId: null,
        credits: 1e3,
        avatar: null,
        characterId: null,
        firstPigWinner: null,
        sellingFinished: false
      }));
    }
    function initGame2(playerNames, aiFlags, settings) {
      const fullSettings = { ...createDefaultSettings2(), ...settings };
      const thresholds = (0, rules_1.getThresholds)(fullSettings);
      fullSettings.winThreshold = thresholds.win;
      fullSettings.loseThreshold = thresholds.lose;
      const deck = (0, deck_1.shuffleDeck)((0, deck_1.createDeck)(fullSettings.deckMode));
      const hands = (0, deck_1.dealCards)(deck);
      const players = createPlayers(playerNames, aiFlags);
      players.forEach((p, i) => {
        p.hand = hands[i];
        p.collected = [];
        p.sellRecords = [];
        p.rawScore = 0;
        p.normalizedScore = 0;
        p.sellingFinished = false;
      });
      const leadPlayer = (0, deck_1.findClubTwoOwner)(players);
      return {
        id: `game_${++gameIdCounter}`,
        phase: types_1.GamePhase.Selling,
        settings: fullSettings,
        players,
        deck,
        currentPlayer: 0,
        leadPlayer,
        tricks: [],
        currentTrick: null,
        alliance: null,
        roundNumber: 1,
        winnerIds: [],
        loserIds: [],
        gameOverReason: "",
        totalGames: 0,
        cumulativeScores: [0, 0, 0, 0],
        finalCumulativeScores: [0, 0, 0, 0],
        lastPigWinnerId: null
      };
    }
    function nextPlayer(current, clockwise) {
      return clockwise ? (current + 1) % 4 : (current + 3) % 4;
    }
    function sellCard2(state, playerId, cardId, mode) {
      if (state.phase !== types_1.GamePhase.Selling) {
        return { success: false, error: "\u5F53\u524D\u4E0D\u5728\u5356\u724C\u9636\u6BB5" };
      }
      const player = state.players[playerId];
      const cardIndex = player.hand.findIndex((c) => c.id === cardId);
      if (cardIndex === -1) {
        return { success: false, error: "\u624B\u724C\u4E2D\u6CA1\u6709\u8BE5\u724C" };
      }
      const card = player.hand[cardIndex];
      if (!(0, deck_1.isSellable)(card)) {
        return { success: false, error: "\u8BE5\u724C\u4E0D\u53EF\u5356" };
      }
      if (mode === types_1.SellMode.Hidden && !state.settings.allowHiddenSell) {
        return { success: false, error: "\u672A\u5F00\u542F\u6697\u5356\u529F\u80FD" };
      }
      const record = {
        playerId,
        card,
        mode,
        revealed: mode === types_1.SellMode.Open
      };
      player.sellRecords.push(record);
      return { success: true };
    }
    function finishSelling2(state) {
      state.phase = types_1.GamePhase.Playing;
      if (state.roundNumber > 1 && state.lastPigWinnerId !== null) {
        state.leadPlayer = state.lastPigWinnerId;
      }
      state.currentPlayer = state.leadPlayer;
      state.currentTrick = {
        index: 0,
        leadSuit: null,
        plays: [],
        pairPlays: [],
        winnerId: null,
        leadType: "single"
      };
    }
    function isRevealedCardRestricted(card, player, state) {
      const special = (0, deck_1.getSpecialCard)(card);
      if (!special)
        return false;
      const soldRecord = player.sellRecords.find((sr) => sr.card.id === card.id);
      if (!soldRecord || soldRecord.mode === types_1.SellMode.None)
        return false;
      const trick = state.currentTrick;
      if (!trick || trick.plays.length > 0)
        return false;
      const suitPlayed = state.tricks.some((t) => t.leadSuit === card.suit);
      if (suitPlayed)
        return false;
      return true;
    }
    function getValidPlays(state, playerId) {
      const player = state.players[playerId];
      if (player.hand.length === 0)
        return [];
      const trick = state.currentTrick;
      if (trick && trick.index === 0 && trick.plays.length === 0 && state.roundNumber === 1) {
        const club2 = player.hand.find((c) => c.suit === types_1.Suit.Clubs && c.rank === types_1.Rank.Two);
        if (club2)
          return [club2];
      }
      if (!trick || trick.plays.length === 0) {
        return player.hand.filter((c) => !isRevealedCardRestricted(c, player, state));
      }
      const leadSuit = trick.leadSuit;
      if (state.settings.deckMode === types_1.DeckMode.Double) {
        if (trick.leadType === "pair") {
          const pairs = (0, deck_1.findPairsInHand)(player.hand);
          const sameSuitPairs = pairs.filter(([a, b]) => a.suit === leadSuit);
          if (sameSuitPairs.length > 0) {
            return sameSuitPairs.flat();
          }
          const sameSuit3 = player.hand.filter((c) => c.suit === leadSuit);
          if (sameSuit3.length >= 2)
            return sameSuit3;
          return player.hand.filter((c) => !isRevealedCardRestricted(c, player, state));
        }
        const sameSuit2 = player.hand.filter((c) => c.suit === leadSuit);
        if (sameSuit2.length > 0) {
          return sameSuit2.filter((c) => !isRevealedCardRestricted(c, player, state));
        }
        return player.hand.filter((c) => !isRevealedCardRestricted(c, player, state));
      }
      const sameSuit = player.hand.filter((c) => c.suit === leadSuit);
      if (sameSuit.length > 0) {
        return sameSuit.filter((c) => !isRevealedCardRestricted(c, player, state));
      }
      return player.hand.filter((c) => !isRevealedCardRestricted(c, player, state));
    }
    function playCard2(state, playerId, cardId) {
      if (state.phase !== types_1.GamePhase.Playing) {
        return { success: false, error: "\u5F53\u524D\u4E0D\u5728\u51FA\u724C\u9636\u6BB5" };
      }
      if (state.currentPlayer !== playerId) {
        return { success: false, error: "\u672A\u8F6E\u5230\u8BE5\u73A9\u5BB6\u51FA\u724C" };
      }
      const player = state.players[playerId];
      const valid = getValidPlays(state, playerId);
      const card = valid.find((c) => c.id === cardId);
      if (!card) {
        return { success: false, error: "\u975E\u6CD5\u51FA\u724C" };
      }
      player.hand = player.hand.filter((c) => c.id !== cardId);
      const trick = state.currentTrick;
      if (trick.plays.length === 0) {
        trick.leadSuit = card.suit;
      }
      trick.plays.push({ playerId, card, trickIndex: trick.index });
      if (trick.plays.length < 4) {
        state.currentPlayer = nextPlayer(playerId, state.settings.clockwise);
        return { success: true, trickComplete: false };
      }
      const winnerId = determineTrickWinner(trick);
      trick.winnerId = winnerId;
      state.tricks.push(trick);
      const winner = state.players[winnerId];
      for (const play of trick.plays) {
        winner.collected.push(play.card);
      }
      (0, scoring_1.calcAllScores)(state.players, state.settings);
      if (state.tricks.length >= (0, deck_1.totalTricks)(state.settings.deckMode)) {
        return finishRound(state);
      }
      state.leadPlayer = winnerId;
      state.currentPlayer = winnerId;
      state.currentTrick = {
        index: trick.index + 1,
        leadSuit: null,
        plays: [],
        pairPlays: [],
        winnerId: null,
        leadType: "single"
      };
      return { success: true, trickComplete: true };
    }
    function playCards(state, playerId, cardIds) {
      if (state.phase !== types_1.GamePhase.Playing) {
        return { success: false, error: "\u5F53\u524D\u4E0D\u5728\u51FA\u724C\u9636\u6BB5" };
      }
      if (state.currentPlayer !== playerId) {
        return { success: false, error: "\u672A\u8F6E\u5230\u8BE5\u73A9\u5BB6\u51FA\u724C" };
      }
      if (cardIds.length === 1) {
        return playCard2(state, playerId, cardIds[0]);
      }
      if (cardIds.length === 2) {
        const player = state.players[playerId];
        const cardA = player.hand.find((c) => c.id === cardIds[0]);
        const cardB = player.hand.find((c) => c.id === cardIds[1]);
        if (!cardA || !cardB) {
          return { success: false, error: "\u624B\u724C\u4E2D\u6CA1\u6709\u8BE5\u724C" };
        }
        if (!(0, deck_1.isPair)(cardA, cardB)) {
          return { success: false, error: "\u4E24\u5F20\u724C\u4E0D\u6784\u6210\u5BF9\u5B50" };
        }
        const trick = state.currentTrick;
        if (trick.plays.length !== 0) {
          return { success: false, error: "\u53EA\u80FD\u9886\u51FA\u65F6\u51FA\u5BF9\u5B50" };
        }
        player.hand = player.hand.filter((c) => c.id !== cardIds[0] && c.id !== cardIds[1]);
        trick.leadSuit = cardA.suit;
        trick.leadType = "pair";
        const pairPlay = {
          playerId,
          cards: [cardA, cardB],
          trickIndex: trick.index
        };
        trick.pairPlays.push(pairPlay);
        trick.plays.push({ playerId, card: cardA, trickIndex: trick.index });
        trick.plays.push({ playerId, card: cardB, trickIndex: trick.index });
        if (trick.plays.length < 4) {
          state.currentPlayer = nextPlayer(playerId, state.settings.clockwise);
          return { success: true, trickComplete: false };
        }
        const winnerId = determineTrickWinner(trick);
        trick.winnerId = winnerId;
        state.tricks.push(trick);
        const winner = state.players[winnerId];
        for (const play of trick.plays) {
          winner.collected.push(play.card);
        }
        (0, scoring_1.calcAllScores)(state.players, state.settings);
        if (state.tricks.length >= (0, deck_1.totalTricks)(state.settings.deckMode)) {
          return finishRound(state);
        }
        state.leadPlayer = winnerId;
        state.currentPlayer = winnerId;
        state.currentTrick = {
          index: trick.index + 1,
          leadSuit: null,
          plays: [],
          pairPlays: [],
          winnerId: null,
          leadType: "single"
        };
        return { success: true, trickComplete: true };
      }
      return { success: false, error: "\u4E00\u6B21\u6700\u591A\u51FA\u4E24\u5F20\u724C" };
    }
    function determineTrickWinner(trick) {
      if (trick.plays.length === 0)
        return 0;
      const leadSuit = trick.leadSuit;
      if (trick.leadType === "pair" && trick.pairPlays.length > 0) {
        let winner2 = trick.plays[0];
        for (let i = 1; i < trick.plays.length; i++) {
          if ((0, deck_1.beats)(trick.plays[i].card, winner2.card, leadSuit) > 0) {
            winner2 = trick.plays[i];
          }
        }
        return winner2.playerId;
      }
      let winner = trick.plays[0];
      for (let i = 1; i < trick.plays.length; i++) {
        if ((0, deck_1.beats)(trick.plays[i].card, winner.card, leadSuit) > 0) {
          winner = trick.plays[i];
        }
      }
      return winner.playerId;
    }
    function finishRound(state) {
      state.phase = types_1.GamePhase.RoundEnd;
      state.currentTrick = null;
      (0, scoring_1.calcAllScores)(state.players, state.settings);
      state.alliance = (0, rules_1.detectPigSheepAlliance)(state.players, state.settings);
      let firstPigWinner = null;
      for (const trick of state.tricks) {
        if (trick.winnerId !== null) {
          for (const play of trick.plays) {
            if ((0, deck_1.getSpecialCard)(play.card) === types_1.SpecialCard.Pig) {
              firstPigWinner = trick.winnerId;
              break;
            }
          }
          if (firstPigWinner !== null)
            break;
        }
      }
      state.lastPigWinnerId = firstPigWinner;
      for (let i = 0; i < state.players.length; i++) {
        state.cumulativeScores[i] += state.players[i].normalizedScore;
        state.players[i].cumulativeScore = state.cumulativeScores[i];
      }
      state.totalGames += 1;
      const result = (0, rules_1.checkWinLoss)(state.players, state.settings, state.cumulativeScores);
      if (result.gameOver) {
        state.phase = types_1.GamePhase.GameOver;
        state.winnerIds = result.winners;
        state.loserIds = result.losers;
        state.gameOverReason = result.reason;
        state.finalCumulativeScores = [...state.cumulativeScores];
        state.cumulativeScores = [0, 0, 0, 0];
        for (const p of state.players) {
          p.cumulativeScore = 0;
        }
      }
      return { success: true, trickComplete: true };
    }
    function startNewRound(state) {
      const deck = (0, deck_1.shuffleDeck)((0, deck_1.createDeck)(state.settings.deckMode));
      const hands = (0, deck_1.dealCards)(deck);
      state.deck = deck;
      state.phase = types_1.GamePhase.Selling;
      state.tricks = [];
      state.currentTrick = null;
      state.alliance = null;
      state.roundNumber += 1;
      state.winnerIds = [];
      state.loserIds = [];
      state.gameOverReason = "";
      state.players.forEach((p, i) => {
        p.hand = hands[i];
        p.collected = [];
        p.sellRecords = [];
        p.rawScore = 0;
        p.normalizedScore = 0;
        p.sellingFinished = false;
      });
      if (state.roundNumber === 1) {
        state.leadPlayer = (0, deck_1.findClubTwoOwner)(state.players);
      } else if (state.lastPigWinnerId !== null) {
        state.leadPlayer = state.lastPigWinnerId;
      } else {
        state.leadPlayer = 0;
      }
      state.currentPlayer = state.leadPlayer;
    }
    function skipAllSelling(state) {
      finishSelling2(state);
    }
    function serializeForPlayer2(state, viewerId) {
      return {
        id: state.id,
        phase: state.phase,
        settings: state.settings,
        players: state.players.map((p) => ({
          id: p.id,
          name: p.name,
          isAI: p.isAI,
          isOnline: p.isOnline,
          handCount: p.hand.length,
          hand: p.id === viewerId ? p.hand : [],
          collected: p.collected,
          sellRecords: p.sellRecords.map((sr) => ({
            ...sr,
            // 暗卖对其他人不可见
            card: sr.revealed || sr.playerId === viewerId ? sr.card : { hidden: true },
            mode: sr.revealed || sr.playerId === viewerId ? sr.mode : types_1.SellMode.None
          })),
          rawScore: p.rawScore,
          normalizedScore: p.normalizedScore,
          cumulativeScore: p.cumulativeScore,
          teamId: p.teamId,
          credits: p.credits,
          avatar: p.avatar,
          characterId: p.characterId,
          sellingFinished: p.sellingFinished
        })),
        currentPlayer: state.currentPlayer,
        leadPlayer: state.leadPlayer,
        tricks: state.tricks,
        currentTrick: state.currentTrick,
        alliance: state.alliance,
        roundNumber: state.roundNumber,
        winnerIds: state.winnerIds,
        loserIds: state.loserIds,
        gameOverReason: state.gameOverReason,
        totalGames: state.totalGames,
        cumulativeScores: state.cumulativeScores,
        finalCumulativeScores: state.finalCumulativeScores,
        lastPigWinnerId: state.lastPigWinnerId
      };
    }
    function revealAllHiddenSells(state) {
      for (const p of state.players) {
        for (const sr of p.sellRecords) {
          if (sr.mode === types_1.SellMode.Hidden) {
            sr.revealed = true;
          }
        }
      }
    }
  }
});

// shared/dist/ai.js
var require_ai = __commonJS({
  "shared/dist/ai.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AIDifficulty = void 0;
    exports2.aiDecideSell = aiDecideSell;
    exports2.aiDecidePlay = aiDecidePlay;
    exports2.executeAITurn = executeAITurn2;
    exports2.monteCarloEvaluate = monteCarloEvaluate;
    var types_1 = require_types();
    var deck_1 = require_deck();
    var gameEngine_1 = require_gameEngine();
    var AIDifficulty;
    (function(AIDifficulty2) {
      AIDifficulty2["Easy"] = "EASY";
      AIDifficulty2["Normal"] = "NORMAL";
      AIDifficulty2["Hard"] = "HARD";
    })(AIDifficulty || (exports2.AIDifficulty = AIDifficulty = {}));
    function aiDecideSell(state, playerId) {
      const player = state.players[playerId];
      const sellable = player.hand.filter((c) => (0, deck_1.getSpecialCard)(c) !== null);
      if (sellable.length === 0)
        return null;
      for (const card of sellable) {
        const special = (0, deck_1.getSpecialCard)(card);
        const handStrength = evaluateHandStrength(player.hand);
        switch (special) {
          case types_1.SpecialCard.Pig:
            if (handStrength < 0.4) {
              const mode = state.settings.allowHiddenSell ? types_1.SellMode.Hidden : types_1.SellMode.Open;
              return { cardId: card.id, mode };
            }
            break;
          case types_1.SpecialCard.Sheep:
            if (handStrength > 0.6) {
              return { cardId: card.id, mode: types_1.SellMode.Open };
            }
            break;
          case types_1.SpecialCard.Transformer:
            if (handStrength > 0.5) {
              return { cardId: card.id, mode: types_1.SellMode.Open };
            }
            break;
          case types_1.SpecialCard.HeartAce:
            if (handStrength > 0.55 && state.settings.allowHiddenSell) {
              return { cardId: card.id, mode: types_1.SellMode.Open };
            }
            break;
        }
      }
      return null;
    }
    function evaluateHandStrength(hand) {
      if (hand.length === 0)
        return 0;
      let score = 0;
      for (const card of hand) {
        score += card.rank / 14;
        if ((0, deck_1.getSpecialCard)(card) === types_1.SpecialCard.Sheep)
          score += 0.3;
        if ((0, deck_1.getSpecialCard)(card) === types_1.SpecialCard.Pig)
          score -= 0.5;
      }
      return Math.max(0, Math.min(1, score / hand.length));
    }
    function aiDecidePlay(state, playerId) {
      const valid = (0, gameEngine_1.getValidPlays)(state, playerId);
      if (valid.length === 0)
        return null;
      if (valid.length === 1)
        return valid[0].id;
      const trick = state.currentTrick;
      const player = state.players[playerId];
      if (!trick || trick.plays.length === 0) {
        return chooseLeadCard(valid, player, state);
      }
      return chooseFollowCard(valid, trick, player, state);
    }
    function chooseLeadCard(valid, player, state) {
      const safe = valid.filter((c) => !(0, deck_1.isScoringCard)(c));
      const pool = safe.length > 0 ? safe : valid;
      pool.sort((a, b) => a.rank - b.rank);
      return pool[0].id;
    }
    function chooseFollowCard(valid, trick, player, state) {
      const leadSuit = trick.leadSuit;
      const sameSuit = valid.filter((c) => c.suit === leadSuit);
      let winning = trick.plays[0].card;
      for (let i = 1; i < trick.plays.length; i++) {
        if (trick.plays[i].card.suit === leadSuit && trick.plays[i].card.rank > winning.rank) {
          winning = trick.plays[i].card;
        }
      }
      const trickHasScoring = trick.plays.some((p) => (0, deck_1.isScoringCard)(p.card));
      const wouldWin = sameSuit.filter((c) => c.rank > winning.rank);
      if (trickHasScoring && wouldWin.length > 0) {
        wouldWin.sort((a, b) => a.rank - b.rank);
        const negativeTrick = trick.plays.some((p) => {
          const s = (0, deck_1.getSpecialCard)(p.card);
          return s === types_1.SpecialCard.Pig || (0, deck_1.getHeartScore)(p.card) < 0;
        });
        if (negativeTrick) {
          const offSuit = valid.filter((c) => c.suit !== leadSuit);
          if (offSuit.length > 0) {
            offSuit.sort((a, b) => {
              const sa = (0, deck_1.isScoringCard)(a) ? 1 : 0;
              const sb = (0, deck_1.isScoringCard)(b) ? 1 : 0;
              return sa - sb || a.rank - b.rank;
            });
            return offSuit[0].id;
          }
          sameSuit.sort((a, b) => b.rank - a.rank);
          return sameSuit[0].id;
        }
        return wouldWin[0].id;
      }
      if (sameSuit.length > 0) {
        sameSuit.sort((a, b) => a.rank - b.rank);
        return sameSuit[0].id;
      }
      valid.sort((a, b) => {
        const sa = (0, deck_1.isScoringCard)(a) ? 0 : 1;
        const sb = (0, deck_1.isScoringCard)(b) ? 0 : 1;
        return sa - sb || a.rank - b.rank;
      });
      return valid[0].id;
    }
    function executeAITurn2(state) {
      const playerId = state.currentPlayer;
      const player = state.players[playerId];
      if (!player.isAI)
        return;
      if (state.phase === types_1.GamePhase.Selling) {
        const decision = aiDecideSell(state, playerId);
        if (decision) {
          (0, gameEngine_1.sellCard)(state, playerId, decision.cardId, decision.mode);
        }
        return;
      }
      if (state.phase === types_1.GamePhase.Playing) {
        const cardId = aiDecidePlay(state, playerId);
        if (cardId) {
          (0, gameEngine_1.playCard)(state, playerId, cardId);
        }
      }
    }
    function monteCarloEvaluate(state, playerId, cardId, simulations = 50) {
      const valid = (0, gameEngine_1.getValidPlays)(state, playerId);
      const card = valid.find((c) => c.id === cardId);
      if (!card)
        return -Infinity;
      let totalScore = 0;
      for (let i = 0; i < simulations; i++) {
        if ((0, deck_1.isScoringCard)(card)) {
          const hs = (0, deck_1.getHeartScore)(card);
          totalScore += hs > 0 ? hs : hs * 2;
        } else {
          totalScore += 5;
        }
      }
      return totalScore / simulations;
    }
  }
});

// shared/dist/characters.js
var require_characters = __commonJS({
  "shared/dist/characters.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PRESET_AVATARS = void 0;
    exports2.createPresetAvatar = createPresetAvatar;
    exports2.createUploadedAvatar = createUploadedAvatar;
    exports2.getPresetAvatarInfo = getPresetAvatarInfo;
    exports2.generateCharacterId = generateCharacterId;
    exports2.createCharacterProfile = createCharacterProfile;
    exports2.PRESET_AVATARS = [
      // 动物系列 (12种)
      { index: 0, emoji: "\u{1F431}", name: "\u5C0F\u732B", bgGradient: "linear-gradient(135deg, #ff9a9e, #fad0c4)" },
      { index: 1, emoji: "\u{1F436}", name: "\u5C0F\u72D7", bgGradient: "linear-gradient(135deg, #a18cd1, #fbc2eb)" },
      { index: 2, emoji: "\u{1F42D}", name: "\u5C0F\u9F20", bgGradient: "linear-gradient(135deg, #ffeaa7, #f9ca24)" },
      { index: 3, emoji: "\u{1F439}", name: "\u4ED3\u9F20", bgGradient: "linear-gradient(135deg, #f6d365, #fda085)" },
      { index: 4, emoji: "\u{1F430}", name: "\u5154\u5B50", bgGradient: "linear-gradient(135deg, #c2e9fb, #a1c4fd)" },
      { index: 5, emoji: "\u{1F98A}", name: "\u72D0\u72F8", bgGradient: "linear-gradient(135deg, #ff6b6b, #feca57)" },
      { index: 6, emoji: "\u{1F43B}", name: "\u5C0F\u718A", bgGradient: "linear-gradient(135deg, #d4a574, #8b6f47)" },
      { index: 7, emoji: "\u{1F43C}", name: "\u718A\u732B", bgGradient: "linear-gradient(135deg, #e0e0e0, #bdbdbd)" },
      { index: 8, emoji: "\u{1F428}", name: "\u8003\u62C9", bgGradient: "linear-gradient(135deg, #89f7fe, #66a6ff)" },
      { index: 9, emoji: "\u{1F42F}", name: "\u8001\u864E", bgGradient: "linear-gradient(135deg, #ff9a44, #fc6076)" },
      { index: 10, emoji: "\u{1F981}", name: "\u72EE\u5B50", bgGradient: "linear-gradient(135deg, #f6d365, #fd9853)" },
      { index: 11, emoji: "\u{1F42E}", name: "\u5C0F\u725B", bgGradient: "linear-gradient(135deg, #84fab0, #8fd3f4)" },
      // 飞禽与奇幻生物 (8种)
      { index: 12, emoji: "\u{1F989}", name: "\u732B\u5934\u9E70", bgGradient: "linear-gradient(135deg, #4facfe, #00f2fe)" },
      { index: 13, emoji: "\u{1F985}", name: "\u8001\u9E70", bgGradient: "linear-gradient(135deg, #667eea, #764ba2)" },
      { index: 14, emoji: "\u{1F438}", name: "\u9752\u86D9", bgGradient: "linear-gradient(135deg, #43e97b, #38f9d7)" },
      { index: 15, emoji: "\u{1F435}", name: "\u7334\u5B50", bgGradient: "linear-gradient(135deg, #d4a574, #a07050)" },
      { index: 16, emoji: "\u{1F414}", name: "\u5C0F\u9E21", bgGradient: "linear-gradient(135deg, #ffecd2, #fcb69f)" },
      { index: 17, emoji: "\u{1F427}", name: "\u4F01\u9E45", bgGradient: "linear-gradient(135deg, #2c3e50, #4ca1af)" },
      { index: 18, emoji: "\u{1F984}", name: "\u72EC\u89D2\u517D", bgGradient: "linear-gradient(135deg, #f093fb, #f5576c)" },
      { index: 19, emoji: "\u{1F409}", name: "\u795E\u9F99", bgGradient: "linear-gradient(135deg, #4facfe, #00f2fe)" },
      // 人物与职业 (8种)
      { index: 20, emoji: "\u{1F60E}", name: "\u9177\u54E5", bgGradient: "linear-gradient(135deg, #30cfd0, #330867)" },
      { index: 21, emoji: "\u{1F934}", name: "\u738B\u5B50", bgGradient: "linear-gradient(135deg, #ffd700, #ffaa00)" },
      { index: 22, emoji: "\u{1F478}", name: "\u516C\u4E3B", bgGradient: "linear-gradient(135deg, #ff9a9e, #fecfef)" },
      { index: 23, emoji: "\u{1F9D9}", name: "\u6CD5\u5E08", bgGradient: "linear-gradient(135deg, #667eea, #764ba2)" },
      { index: 24, emoji: "\u{1F9DA}", name: "\u7CBE\u7075", bgGradient: "linear-gradient(135deg, #a8edea, #fed6e3)" },
      { index: 25, emoji: "\u{1F9B8}", name: "\u82F1\u96C4", bgGradient: "linear-gradient(135deg, #ff416c, #ff4b2b)" },
      { index: 26, emoji: "\u{1F977}", name: "\u5FCD\u8005", bgGradient: "linear-gradient(135deg, #232526, #414345)" },
      { index: 27, emoji: "\u{1F9D1}\u200D\u{1F3A8}", name: "\u753B\u5BB6", bgGradient: "linear-gradient(135deg, #ee9ca7, #ffdde1)" },
      // 物品与象征 (12种)
      { index: 28, emoji: "\u{1F451}", name: "\u7687\u51A0", bgGradient: "linear-gradient(135deg, #ffd700, #ffaa00)" },
      { index: 29, emoji: "\u{1F3AD}", name: "\u9762\u5177", bgGradient: "linear-gradient(135deg, #e17055, #fdcb6e)" },
      { index: 30, emoji: "\u{1F3AA}", name: "\u9A6C\u620F\u56E2", bgGradient: "linear-gradient(135deg, #ff6b6b, #ee5a24)" },
      { index: 31, emoji: "\u{1F3AF}", name: "\u9776\u5FC3", bgGradient: "linear-gradient(135deg, #e74c3c, #c0392b)" },
      { index: 32, emoji: "\u{1F3B2}", name: "\u9AB0\u5B50", bgGradient: "linear-gradient(135deg, #95a5a6, #7f8c8d)" },
      { index: 33, emoji: "\u{1F3B8}", name: "\u5409\u4ED6", bgGradient: "linear-gradient(135deg, #a29bfe, #6c5ce7)" },
      { index: 34, emoji: "\u{1F3A8}", name: "\u8C03\u8272\u677F", bgGradient: "linear-gradient(135deg, #fd79a8, #e84393)" },
      { index: 35, emoji: "\u{1F680}", name: "\u706B\u7BAD", bgGradient: "linear-gradient(135deg, #00b09b, #96c93d)" },
      { index: 36, emoji: "\u2693", name: "\u8239\u951A", bgGradient: "linear-gradient(135deg, #2980b9, #2c3e50)" },
      { index: 37, emoji: "\u{1F5E1}\uFE0F", name: "\u5B9D\u5251", bgGradient: "linear-gradient(135deg, #bdc3c7, #95a5a6)" },
      { index: 38, emoji: "\u{1F6E1}\uFE0F", name: "\u76FE\u724C", bgGradient: "linear-gradient(135deg, #34495e, #2c3e50)" },
      { index: 39, emoji: "\u{1F48E}", name: "\u94BB\u77F3", bgGradient: "linear-gradient(135deg, #00d2ff, #3a7bd5)" }
    ];
    function createPresetAvatar(index) {
      return { type: "preset", presetIndex: index, uploadedData: "" };
    }
    function createUploadedAvatar(dataUrl) {
      return { type: "uploaded", presetIndex: -1, uploadedData: dataUrl };
    }
    function getPresetAvatarInfo(avatar) {
      if (avatar.type !== "preset")
        return null;
      return exports2.PRESET_AVATARS[avatar.presetIndex] || null;
    }
    function generateCharacterId() {
      return `char_${Date.now()}_${Math.floor(Math.random() * 1e4)}`;
    }
    function createCharacterProfile(name, avatar) {
      return {
        id: generateCharacterId(),
        name,
        avatar,
        wins: 0,
        losses: 0,
        totalGames: 0,
        createdAt: Date.now()
      };
    }
  }
});

// shared/dist/utils.js
var require_utils = __commonJS({
  "shared/dist/utils.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.EventEmitter = void 0;
    exports2.generateId = generateId;
    exports2.deepClone = deepClone;
    exports2.debounce = debounce;
    exports2.throttle = throttle;
    exports2.randomInt = randomInt;
    exports2.shuffleArray = shuffleArray;
    exports2.groupBy = groupBy;
    exports2.countOccurrences = countOccurrences;
    exports2.formatScore = formatScore;
    exports2.average = average;
    exports2.standardDeviation = standardDeviation;
    exports2.toQueryString = toQueryString;
    exports2.safeLocalStorageGet = safeLocalStorageGet;
    exports2.safeLocalStorageSet = safeLocalStorageSet;
    function generateId() {
      return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    }
    function deepClone(obj) {
      if (obj === null || typeof obj !== "object")
        return obj;
      if (obj instanceof Date)
        return new Date(obj.getTime());
      if (Array.isArray(obj)) {
        return obj.map((item) => deepClone(item));
      }
      const cloned = {};
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          cloned[key] = deepClone(obj[key]);
        }
      }
      return cloned;
    }
    function debounce(func, wait) {
      let timeout = null;
      return (...args) => {
        if (timeout)
          clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
      };
    }
    function throttle(func, limit) {
      let inThrottle = false;
      return (...args) => {
        if (!inThrottle) {
          func(...args);
          inThrottle = true;
          setTimeout(() => {
            inThrottle = false;
          }, limit);
        }
      };
    }
    function randomInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    function shuffleArray(array) {
      const result = [...array];
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    }
    function groupBy(array, key) {
      const result = {};
      for (const item of array) {
        const groupKey = String(item[key]);
        if (!result[groupKey])
          result[groupKey] = [];
        result[groupKey].push(item);
      }
      return result;
    }
    function countOccurrences(array) {
      const map = /* @__PURE__ */ new Map();
      for (const item of array) {
        map.set(item, (map.get(item) || 0) + 1);
      }
      return map;
    }
    function formatScore(score) {
      const sign = score >= 0 ? "+" : "";
      return `${sign}${score}`;
    }
    function average(numbers) {
      if (numbers.length === 0)
        return 0;
      return numbers.reduce((a, b) => a + b, 0) / numbers.length;
    }
    function standardDeviation(numbers) {
      if (numbers.length < 2)
        return 0;
      const avg = average(numbers);
      const variance = numbers.reduce((sum, n) => sum + Math.pow(n - avg, 2), 0) / numbers.length;
      return Math.sqrt(variance);
    }
    function toQueryString(obj) {
      const pairs = [];
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(obj[key]))}`);
        }
      }
      return pairs.join("&");
    }
    function safeLocalStorageGet(key, defaultValue) {
      try {
        const data = localStorage.getItem(key);
        if (data === null)
          return defaultValue;
        return JSON.parse(data);
      } catch {
        return defaultValue;
      }
    }
    function safeLocalStorageSet(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    }
    var EventEmitter = class {
      constructor() {
        this.listeners = /* @__PURE__ */ new Map();
      }
      on(event, callback) {
        if (!this.listeners.has(event)) {
          this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
        return () => this.off(event, callback);
      }
      off(event, callback) {
        const list = this.listeners.get(event);
        if (!list)
          return;
        const idx = list.indexOf(callback);
        if (idx !== -1)
          list.splice(idx, 1);
      }
      emit(event, ...args) {
        const list = this.listeners.get(event);
        if (!list)
          return;
        for (const callback of [...list]) {
          callback(...args);
        }
      }
      once(event, callback) {
        const wrapper = (...args) => {
          this.off(event, wrapper);
          callback(...args);
        };
        this.on(event, wrapper);
      }
    };
    exports2.EventEmitter = EventEmitter;
  }
});

// shared/dist/history.js
var require_history = __commonJS({
  "shared/dist/history.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.GameHistory = void 0;
    exports2.createRoundRecord = createRoundRecord;
    var types_1 = require_types();
    var deck_1 = require_deck();
    var GameHistory = class {
      constructor(maxRecords = 50) {
        this.records = [];
        this.maxRecords = maxRecords;
      }
      /** 添加一局记录 */
      addRecord(record) {
        this.records.push(record);
        if (this.records.length > this.maxRecords) {
          this.records.shift();
        }
      }
      /** 获取所有记录 */
      getRecords() {
        return [...this.records];
      }
      /** 获取最近N局记录 */
      getRecentRecords(count) {
        return this.records.slice(-count);
      }
      /** 获取指定局号的记录 */
      getRecordByRound(roundNumber) {
        return this.records.find((r) => r.roundNumber === roundNumber);
      }
      /** 获取某玩家的历史战绩 */
      getPlayerStats(playerName) {
        const stats = {
          totalRounds: 0,
          wins: 0,
          losses: 0,
          totalScore: 0,
          avgScore: 0,
          bestScore: -Infinity,
          worstScore: Infinity
        };
        const scores = [];
        for (const record of this.records) {
          const playerIndex = record.playerNames.indexOf(playerName);
          if (playerIndex === -1)
            continue;
          stats.totalRounds++;
          const score = record.finalScores[playerIndex];
          scores.push(score);
          stats.totalScore += score;
          if (record.winnerIds.includes(playerIndex))
            stats.wins++;
          if (record.loserIds.includes(playerIndex))
            stats.losses++;
          if (score > stats.bestScore)
            stats.bestScore = score;
          if (score < stats.worstScore)
            stats.worstScore = score;
        }
        if (scores.length > 0) {
          stats.avgScore = Math.round(stats.totalScore / scores.length * 100) / 100;
        }
        return stats;
      }
      /** 计算某玩家的胜率 */
      getWinRate(playerName) {
        const stats = this.getPlayerStats(playerName);
        if (stats.totalRounds === 0)
          return 0;
        return Math.round(stats.wins / stats.totalRounds * 100);
      }
      /** 获取排行榜 */
      getLeaderboard() {
        const playerMap = /* @__PURE__ */ new Map();
        for (const record of this.records) {
          for (let i = 0; i < record.playerNames.length; i++) {
            const name = record.playerNames[i];
            const score = record.finalScores[i];
            const existing = playerMap.get(name);
            if (existing) {
              existing.totalScore += score;
              existing.rounds++;
            } else {
              playerMap.set(name, { name, totalScore: score, rounds: 1 });
            }
          }
        }
        const entries = [];
        for (const { name, totalScore, rounds } of playerMap.values()) {
          entries.push({
            name,
            totalScore,
            rounds,
            avgScore: Math.round(totalScore / rounds * 100) / 100
          });
        }
        return entries.sort((a, b) => b.totalScore - a.totalScore);
      }
      /** 生成文字回放 */
      generatePlaybackText(record) {
        const lines = [];
        lines.push(`\u7B2C ${record.roundNumber} \u5C40 - ${new Date(record.timestamp).toLocaleString()}`);
        lines.push(`\u6A21\u5F0F: ${record.settings.deckMode === types_1.DeckMode.Double ? "\u53CC\u526F\u724C" : "\u5355\u526F\u724C"}`);
        lines.push(`\u73A9\u5BB6: ${record.playerNames.join(", ")}`);
        lines.push("");
        for (const trick of record.tricks) {
          lines.push(`\u7B2C ${trick.index + 1} \u8F6E:`);
          for (const play of trick.plays) {
            lines.push(`  ${record.playerNames[play.playerId]}: ${play.cardName}`);
          }
          lines.push(`  \u2192 ${record.playerNames[trick.winnerId]} \u6536\u58A9`);
          lines.push("");
        }
        lines.push("\u6700\u7EC8\u5F97\u5206:");
        for (let i = 0; i < record.playerNames.length; i++) {
          const marker = record.winnerIds.includes(i) ? " \u{1F3C6}" : record.loserIds.includes(i) ? " \u{1F622}" : "";
          lines.push(`  ${record.playerNames[i]}: ${record.finalScores[i]}${marker}`);
        }
        return lines.join("\n");
      }
      /** 清空历史 */
      clear() {
        this.records = [];
      }
      /** 导出为JSON */
      toJSON() {
        return JSON.stringify(this.records);
      }
      /** 从JSON导入 */
      fromJSON(json) {
        try {
          this.records = JSON.parse(json);
        } catch {
          this.records = [];
        }
      }
    };
    exports2.GameHistory = GameHistory;
    function createRoundRecord(roundNumber, playerNames, settings, tricks, finalScores, winnerIds, loserIds) {
      return {
        roundNumber,
        timestamp: Date.now(),
        playerNames: [...playerNames],
        settings: { ...settings },
        tricks: tricks.map((t) => ({
          index: t.index,
          leadSuit: t.leadSuit,
          leadPlayer: t.plays[0]?.playerId ?? 0,
          plays: t.plays.map((p) => ({
            playerId: p.playerId,
            cardName: (0, deck_1.cardDisplayName)(p.card)
          })),
          winnerId: t.winnerId ?? 0,
          scoreChange: [0, 0, 0, 0]
        })),
        finalScores: [...finalScores],
        winnerIds: [...winnerIds],
        loserIds: [...loserIds]
      };
    }
  }
});

// shared/dist/index.js
var require_dist = __commonJS({
  "shared/dist/index.js"(exports2) {
    "use strict";
    var __createBinding = exports2 && exports2.__createBinding || (Object.create ? function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    } : function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    });
    var __exportStar = exports2 && exports2.__exportStar || function(m, exports3) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports3, p)) __createBinding(exports3, m, p);
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    __exportStar(require_types(), exports2);
    __exportStar(require_deck(), exports2);
    __exportStar(require_scoring(), exports2);
    __exportStar(require_rules(), exports2);
    __exportStar(require_gameEngine(), exports2);
    __exportStar(require_ai(), exports2);
    __exportStar(require_characters(), exports2);
    __exportStar(require_utils(), exports2);
    __exportStar(require_history(), exports2);
  }
});

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// server/src/index.ts
var import_node_crypto = require("node:crypto");
var import_shared = __toESM(require_dist());
var PORT = parseInt(process.env.PORT || "8765", 10);
var clients = /* @__PURE__ */ new Map();
var rooms = /* @__PURE__ */ new Map();
function broadcast(room, message, excludeId) {
  const data = JSON.stringify(message);
  for (const [, client] of room.clients) {
    if (client.id !== excludeId && client.ws.readyState === import_websocket.default.OPEN) {
      client.ws.send(data);
    }
  }
}
function sendTo(client, message) {
  if (client.ws.readyState === import_websocket.default.OPEN) {
    client.ws.send(JSON.stringify(message));
  }
}
function createRoom(host, name, settings) {
  const roomId = (0, import_node_crypto.randomUUID)().slice(0, 8);
  const defaultSettings = (0, import_shared.createDefaultSettings)();
  const info = {
    id: roomId,
    name: name || `${host.name}\u7684\u623F\u95F4`,
    hostId: host.id,
    players: [{ id: host.id, name: host.name, ready: false, credits: host.credits }],
    maxPlayers: 4,
    settings: { ...defaultSettings, ...settings },
    status: "waiting",
    spectators: []
  };
  const room = {
    info,
    game: null,
    clients: /* @__PURE__ */ new Map([[host.id, host]]),
    cumulativeScores: [0, 0, 0, 0]
  };
  host.roomId = roomId;
  host.playerIndex = 0;
  rooms.set(roomId, room);
  return room;
}
function findMatch(client) {
  for (const [, room] of rooms) {
    if (room.info.status !== "waiting") continue;
    if (room.info.players.length >= 4) continue;
    const avgCredits = room.info.players.reduce((s, p) => s + p.credits, 0) / room.info.players.length;
    if (Math.abs(avgCredits - client.credits) <= 200) {
      return room;
    }
  }
  return null;
}
function startGame(room) {
  const names = room.info.players.map((p) => p.name);
  const aiFlags = names.map(() => false);
  while (names.length < 4) {
    names.push(`AI${names.length}`);
    aiFlags.push(true);
  }
  room.game = (0, import_shared.initGame)(names, aiFlags, room.info.settings);
  room.info.status = "playing";
  room.cumulativeScores = [0, 0, 0, 0];
  for (const [, client] of room.clients) {
    sendGameState(room, client);
  }
}
function sendGameState(room, client) {
  if (!room.game) return;
  sendTo(client, {
    type: "gameState",
    state: (0, import_shared.serializeForPlayer)(room.game, client.playerIndex),
    playerIndex: client.playerIndex
  });
}
function handleSell(room, client, cardId, mode) {
  if (!room.game) return;
  const result = (0, import_shared.sellCard)(room.game, client.playerIndex, cardId, mode);
  if (result.success) {
    for (const [, c] of room.clients) sendGameState(room, c);
  } else {
    sendTo(client, { type: "error", message: result.error });
  }
}
function handleFinishSelling(room) {
  if (!room.game) return;
  (0, import_shared.finishSelling)(room.game);
  for (const [, c] of room.clients) sendGameState(room, c);
  processAITurns(room);
}
function handlePlay(room, client, cardId) {
  if (!room.game) return;
  const result = (0, import_shared.playCard)(room.game, client.playerIndex, cardId);
  if (result.success) {
    for (const [, c] of room.clients) sendGameState(room, c);
    if (room.game.phase === import_shared.GamePhase.GameOver) {
      applyCreditPenalties(room);
    } else {
      processAITurns(room);
    }
  } else {
    sendTo(client, { type: "error", message: result.error });
  }
}
function processAITurns(room) {
  if (!room.game) return;
  let safety = 200;
  while (safety-- > 0) {
    const player = room.game.players[room.game.currentPlayer];
    if (!player.isAI) break;
    (0, import_shared.executeAITurn)(room.game);
    if (room.game.phase === import_shared.GamePhase.GameOver) {
      applyCreditPenalties(room);
      break;
    }
    if (room.game.phase !== import_shared.GamePhase.Playing && room.game.phase !== import_shared.GamePhase.Selling) break;
  }
  for (const [, c] of room.clients) sendGameState(room, c);
}
function applyCreditPenalties(room) {
  if (!room.game || !room.game.settings.creditPunishment) return;
  const severity = room.game.settings.punishmentSeverity;
  for (const loserId of room.game.loserIds) {
    const penalty = (0, import_shared.calcCreditPenalty)(severity, "normal");
    const playerInfo = room.info.players[loserId];
    if (playerInfo) {
      playerInfo.credits += penalty;
      for (const [, c] of room.clients) {
        if (c.playerIndex === loserId) c.credits += penalty;
      }
    }
  }
  room.info.status = "finished";
}
function handleReport(room, client, targetId, reason) {
  sendTo(client, {
    type: "reportReceived",
    message: "\u4E3E\u62A5\u5DF2\u63D0\u4EA4\uFF0C\u7CFB\u7EDF\u5C06\u5BA1\u6838\u540E\u6267\u884C\u60E9\u7F5A",
    targetId,
    reason
  });
  broadcast(room, {
    type: "systemMessage",
    message: `\u73A9\u5BB6 ${client.name} \u4E3E\u62A5\u4E86\u5F02\u5E38\u51FA\u724C\uFF0C\u7B49\u5F85\u5BA1\u6838`
  }, client.id);
}
function handleDisconnect(client) {
  if (!client.roomId) return;
  const room = rooms.get(client.roomId);
  if (!room) return;
  room.clients.delete(client.id);
  const player = room.info.players.find((p) => p.id === client.id);
  if (player) player.ready = false;
  if (room.info.status === "playing" && room.game) {
    const penalty = (0, import_shared.calcCreditPenalty)("MEDIUM", "disconnect");
    client.credits += penalty;
    broadcast(room, {
      type: "systemMessage",
      message: `${client.name} \u65AD\u7EBF\u9003\u8DD1\uFF0C\u6263\u9664 ${Math.abs(penalty)} \u79EF\u5206`
    });
  }
  if (room.clients.size === 0) {
    rooms.delete(client.roomId);
  } else {
    broadcast(room, { type: "roomUpdate", room: room.info });
  }
}
var wss = new import_websocket_server.default({ port: PORT });
wss.on("connection", (ws) => {
  const clientId = (0, import_node_crypto.randomUUID)();
  const client = {
    id: clientId,
    ws,
    name: `\u73A9\u5BB6${clients.size + 1}`,
    roomId: null,
    playerIndex: -1,
    credits: 1e3
  };
  clients.set(clientId, client);
  sendTo(client, { type: "connected", clientId, credits: client.credits });
  ws.on("message", (raw) => {
    try {
      const msg = JSON.parse(raw.toString());
      switch (msg.type) {
        case "setName":
          client.name = msg.name || client.name;
          client.credits = msg.credits ?? client.credits;
          break;
        case "createRoom": {
          const room = createRoom(client, msg.name, msg.settings);
          sendTo(client, { type: "roomJoined", room: room.info, playerIndex: 0 });
          break;
        }
        case "joinRoom": {
          const room = rooms.get(msg.roomId);
          if (!room || room.info.players.length >= 4) {
            sendTo(client, { type: "error", message: "\u623F\u95F4\u4E0D\u5B58\u5728\u6216\u5DF2\u6EE1" });
            break;
          }
          const idx = room.info.players.length;
          room.info.players.push({ id: client.id, name: client.name, ready: false, credits: client.credits });
          room.clients.set(client.id, client);
          client.roomId = msg.roomId;
          client.playerIndex = idx;
          sendTo(client, { type: "roomJoined", room: room.info, playerIndex: idx });
          broadcast(room, { type: "roomUpdate", room: room.info }, client.id);
          break;
        }
        case "quickMatch": {
          let room = findMatch(client);
          if (!room) room = createRoom(client, "\u5FEB\u901F\u5339\u914D");
          else {
            const idx = room.info.players.length;
            room.info.players.push({ id: client.id, name: client.name, ready: false, credits: client.credits });
            room.clients.set(client.id, client);
            client.roomId = room.info.id;
            client.playerIndex = idx;
          }
          sendTo(client, { type: "roomJoined", room: room.info, playerIndex: client.playerIndex });
          broadcast(room, { type: "roomUpdate", room: room.info }, client.id);
          break;
        }
        case "setReady": {
          const room = rooms.get(client.roomId);
          if (!room) break;
          const p = room.info.players.find((p2) => p2.id === client.id);
          if (p) p.ready = msg.ready;
          broadcast(room, { type: "roomUpdate", room: room.info });
          if (room.info.players.length === 4 && room.info.players.every((p2) => p2.ready)) {
            startGame(room);
          }
          break;
        }
        case "startGame": {
          const room = rooms.get(client.roomId);
          if (!room || room.info.hostId !== client.id) break;
          startGame(room);
          break;
        }
        case "sell":
          handleSell(rooms.get(client.roomId), client, msg.cardId, msg.mode);
          break;
        case "finishSelling":
          handleFinishSelling(rooms.get(client.roomId));
          break;
        case "play":
          handlePlay(rooms.get(client.roomId), client, msg.cardId);
          break;
        case "report":
          handleReport(rooms.get(client.roomId), client, msg.targetId, msg.reason);
          break;
        case "reconnect": {
          const room = rooms.get(msg.roomId);
          if (room) {
            room.clients.set(client.id, client);
            client.roomId = msg.roomId;
            client.playerIndex = msg.playerIndex;
            if (room.game) sendGameState(room, client);
            else sendTo(client, { type: "roomJoined", room: room.info, playerIndex: client.playerIndex });
          }
          break;
        }
        case "listRooms": {
          const list = [...rooms.values()].filter((r) => r.info.status === "waiting").map((r) => r.info);
          sendTo(client, { type: "roomList", rooms: list });
          break;
        }
        default:
          sendTo(client, { type: "error", message: `\u672A\u77E5\u6D88\u606F\u7C7B\u578B: ${msg.type}` });
      }
    } catch (e) {
      sendTo(client, { type: "error", message: "\u6D88\u606F\u89E3\u6790\u5931\u8D25" });
    }
  });
  ws.on("close", () => {
    clients.delete(clientId);
    handleDisconnect(client);
  });
});
console.log(`\u62F1\u732A\u8054\u673A\u670D\u52A1\u5668\u5DF2\u542F\u52A8\uFF0C\u7AEF\u53E3 ${PORT}`);
