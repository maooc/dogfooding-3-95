/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/main/index.js"
/*!***************************!*\
  !*** ./src/main/index.js ***!
  \***************************/
(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

eval("{var _require = __webpack_require__(/*! electron */ \"electron\"),\n  app = _require.app,\n  BrowserWindow = _require.BrowserWindow,\n  ipcMain = _require.ipcMain;\nvar path = __webpack_require__(/*! path */ \"path\");\nvar NotesStore = __webpack_require__(/*! ./store */ \"./src/main/store.js\");\nvar mainWindow;\nvar notesStore;\nfunction createWindow() {\n  mainWindow = new BrowserWindow({\n    width: 1200,\n    height: 800,\n    minWidth: 800,\n    minHeight: 600,\n    webPreferences: {\n      preload: path.join(__dirname, 'preload.js'),\n      contextIsolation: true,\n      nodeIntegration: false\n    }\n  });\n  mainWindow.loadFile(path.join(__dirname, 'index.html'));\n  mainWindow.on('closed', function () {\n    mainWindow = null;\n  });\n}\napp.whenReady().then(function () {\n  notesStore = new NotesStore();\n  createWindow();\n  app.on('activate', function () {\n    if (BrowserWindow.getAllWindows().length === 0) {\n      createWindow();\n    }\n  });\n});\napp.on('window-all-closed', function () {\n  if (process.platform !== 'darwin') {\n    app.quit();\n  }\n});\nipcMain.handle('notes:getAll', function () {\n  try {\n    return {\n      success: true,\n      data: notesStore.getAllNotes()\n    };\n  } catch (error) {\n    return {\n      success: false,\n      error: error.message\n    };\n  }\n});\nipcMain.handle('notes:create', function (event, noteData) {\n  try {\n    var note = notesStore.createNote(noteData);\n    return {\n      success: true,\n      data: note\n    };\n  } catch (error) {\n    return {\n      success: false,\n      error: error.message\n    };\n  }\n});\nipcMain.handle('notes:update', function (event, id, noteData) {\n  try {\n    var note = notesStore.updateNote(id, noteData);\n    return {\n      success: true,\n      data: note\n    };\n  } catch (error) {\n    return {\n      success: false,\n      error: error.message\n    };\n  }\n});\nipcMain.handle('notes:delete', function (event, id) {\n  try {\n    notesStore.deleteNote(id);\n    return {\n      success: true\n    };\n  } catch (error) {\n    return {\n      success: false,\n      error: error.message\n    };\n  }\n});\n\n//# sourceURL=webpack://electron-notes-app/./src/main/index.js?\n}");

/***/ },

/***/ "./src/main/store.js"
/*!***************************!*\
  !*** ./src/main/store.js ***!
  \***************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{function _typeof(o) { \"@babel/helpers - typeof\"; return _typeof = \"function\" == typeof Symbol && \"symbol\" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && \"function\" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? \"symbol\" : typeof o; }, _typeof(o); }\nfunction ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }\nfunction _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }\nfunction _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }\nfunction _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError(\"Cannot call a class as a function\"); }\nfunction _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, \"value\" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }\nfunction _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, \"prototype\", { writable: !1 }), e; }\nfunction _toPropertyKey(t) { var i = _toPrimitive(t, \"string\"); return \"symbol\" == _typeof(i) ? i : i + \"\"; }\nfunction _toPrimitive(t, r) { if (\"object\" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || \"default\"); if (\"object\" != _typeof(i)) return i; throw new TypeError(\"@@toPrimitive must return a primitive value.\"); } return (\"string\" === r ? String : Number)(t); }\nvar fs = __webpack_require__(/*! fs */ \"fs\");\nvar path = __webpack_require__(/*! path */ \"path\");\nvar _require = __webpack_require__(/*! electron */ \"electron\"),\n  app = _require.app;\nvar NotesStore = /*#__PURE__*/function () {\n  function NotesStore() {\n    _classCallCheck(this, NotesStore);\n    var userDataPath = app.getPath('userData');\n    this.filePath = path.join(userDataPath, 'notes.json');\n    this.notes = this.loadNotes();\n  }\n  return _createClass(NotesStore, [{\n    key: \"loadNotes\",\n    value: function loadNotes() {\n      try {\n        if (fs.existsSync(this.filePath)) {\n          var data = fs.readFileSync(this.filePath, 'utf8');\n          return JSON.parse(data);\n        }\n      } catch (error) {\n        console.error('Error loading notes:', error);\n      }\n      return [];\n    }\n  }, {\n    key: \"saveNotes\",\n    value: function saveNotes() {\n      try {\n        fs.writeFileSync(this.filePath, JSON.stringify(this.notes, null, 2));\n      } catch (error) {\n        console.error('Error saving notes:', error);\n        throw error;\n      }\n    }\n  }, {\n    key: \"getAllNotes\",\n    value: function getAllNotes() {\n      return this.notes.sort(function (a, b) {\n        return new Date(b.updatedAt) - new Date(a.updatedAt);\n      });\n    }\n  }, {\n    key: \"createNote\",\n    value: function createNote(noteData) {\n      var now = new Date().toISOString();\n      var note = {\n        id: Date.now().toString(),\n        title: noteData.title || '',\n        content: noteData.content || '',\n        color: noteData.color || '#ffffff',\n        createdAt: now,\n        updatedAt: now\n      };\n      this.notes.unshift(note);\n      this.saveNotes();\n      return note;\n    }\n  }, {\n    key: \"updateNote\",\n    value: function updateNote(id, noteData) {\n      var index = this.notes.findIndex(function (note) {\n        return note.id === id;\n      });\n      if (index !== -1) {\n        this.notes[index] = _objectSpread(_objectSpread(_objectSpread({}, this.notes[index]), noteData), {}, {\n          updatedAt: new Date().toISOString()\n        });\n        this.saveNotes();\n        return this.notes[index];\n      }\n      throw new Error('Note not found');\n    }\n  }, {\n    key: \"deleteNote\",\n    value: function deleteNote(id) {\n      var index = this.notes.findIndex(function (note) {\n        return note.id === id;\n      });\n      if (index !== -1) {\n        this.notes.splice(index, 1);\n        this.saveNotes();\n        return true;\n      }\n      throw new Error('Note not found');\n    }\n  }]);\n}();\nmodule.exports = NotesStore;\n\n//# sourceURL=webpack://electron-notes-app/./src/main/store.js?\n}");

/***/ },

/***/ "electron"
/*!***************************!*\
  !*** external "electron" ***!
  \***************************/
(module) {

"use strict";
module.exports = require("electron");

/***/ },

/***/ "fs"
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
(module) {

"use strict";
module.exports = require("fs");

/***/ },

/***/ "path"
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
(module) {

"use strict";
module.exports = require("path");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/main/index.js");
/******/ 	
/******/ })()
;