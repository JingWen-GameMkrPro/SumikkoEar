const { app, BrowserWindow, ipcMain } = require("electron");

let winA, winB;

function createWindows() {
  // 建立視窗 A
  winA = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  winA.loadFile("A.html");

  // 建立視窗 B（預設隱藏）
  winB = new BrowserWindow({
    width: 800,
    height: 600,
    show: false,
    frame: false,
    transparent: true,
    movable: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  winB.loadFile("B.html");
  // 切換視窗，並保持剛隱藏視窗的位置
  ipcMain.on("switch-window", () => {
    if (winA.isVisible()) {
      // 取 A 的 bounds
      const bounds = winA.getBounds();
      winA.hide();
      // 將 B 移到同樣位置、大小
      winB.setBounds(bounds);
      winB.show();
    } else {
      const bounds = winB.getBounds();
      winB.hide();
      winA.setBounds(bounds);
      winA.show();
    }
  });

  // macOS 點 Dock icon 重新開 app
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindows();
  });

  winA.on("closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
  winB.on("closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
}

app.whenReady().then(createWindows);
