import { spawn } from "child_process";
import { v4 as uuid } from "uuid";

const windows = new Map();
const CHROME_PATH =
  "C:\\Users\\Wordyka Nainggolan\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe";

export function createWindow({ url, x, y, w, h }) {
  const id = uuid();

  const chrome = spawn(
    CHROME_PATH,
    [
      `--app=${url}`,
      `--window-position=${Math.round(x)},${Math.round(y)}`,
      `--window-size=${Math.round(w)},${Math.round(h)}`,
      "--disable-infobars",
      "--no-first-run"
    ],
    { detached: true }
  );

  windows.set(id, { pid: chrome.pid, url, x, y, w, h });
  chrome.unref();

  return id;
}

export function closeWindow(id) {
  const win = windows.get(id);
  if (!win) return false;

  spawn("taskkill", ["/PID", win.pid, "/F"]);
  windows.delete(id);
  return true;
}

export function listWindows() {
  return Array.from(windows.entries()).map(([id, w]) => ({
    id,
    ...w
  }));
}
