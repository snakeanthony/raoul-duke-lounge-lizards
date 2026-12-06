const { app, BrowserWindow } = require("electron");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const TITLE = "Raoul Duke in the Land of the Lounge Lizards";

function themeUrls() {
  const dirs = [];
  if (process.env.APPIMAGE) dirs.push(path.dirname(process.env.APPIMAGE));
  dirs.push(path.dirname(process.execPath));
  const names = ["theme.ogg", "theme.mp3"];
  const urls = [];
  const seen = new Set();
  dirs.forEach(function (dir) {
    names.forEach(function (name) {
      ["", "assets"].forEach(function (sub) {
        const file = path.join(dir, sub, name);
        if (seen.has(file)) return;
        seen.add(file);
        try {
          if (fs.existsSync(file) && fs.statSync(file).isFile()) {
            urls.push(pathToFileURL(file).href);
          }
        } catch (e) { /* unreadable folder */ }
      });
    });
  });
  return urls;
}

function createWindow() {
  const k = 3;
  const win = new BrowserWindow({
    title: TITLE,
    backgroundColor: "#000000",
    useContentSize: true,
    width: 320 * k + 72,
    height: 200 * k + 230,
    minWidth: 320 + 72,
    minHeight: 200 + 230,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, "preload.js"),
      additionalArguments: [
        "--desktop-themes=" + encodeURIComponent(JSON.stringify(themeUrls()))
      ]
    }
  });
  win.setMenuBarVisibility(false);
  win.loadFile(path.join(__dirname, "..", "index.html"));
  win.webContents.on("before-input-event", function (event, input) {
    if (input.type === "keyDown" && input.key === "F11") {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    }
  });
}

app.whenReady().then(createWindow);
app.on("window-all-closed", function () { app.quit(); });
