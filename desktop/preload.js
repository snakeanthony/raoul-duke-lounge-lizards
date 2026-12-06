const { contextBridge } = require("electron");

let themes = [];
process.argv.forEach(function (arg) {
  if (arg.indexOf("--desktop-themes=") === 0) {
    try {
      themes = JSON.parse(decodeURIComponent(arg.slice("--desktop-themes=".length)));
    } catch (e) {
      themes = [];
    }
  }
});

contextBridge.exposeInMainWorld("__DESKTOP_THEMES__", themes);
