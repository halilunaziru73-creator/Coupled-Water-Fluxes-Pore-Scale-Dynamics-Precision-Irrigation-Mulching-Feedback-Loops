# Run SWAFL Desktop in VS Code

1. Install Node.js 18 or newer from https://nodejs.org (once).
2. Unzip `SWAFL_Desktop.zip`, then in VS Code choose **File > Open Folder** and pick the `SWAFL_Desktop` folder.
3. Press **Ctrl+Shift+B** (Mac: Cmd+Shift+B). It installs what is needed the first time, then opens SWAFL.
   - Or press **F5** and choose "SWAFL Desktop (Electron)".
   - Or open the terminal (Ctrl+`) and type `npm install` once, then `npm start`.
4. No Electron window wanted? Choose "SWAFL in the browser (web)" in Run and Debug, then open the address it prints (http://127.0.0.1:5173).

Daisy runs need the desktop app (Electron). The browser version shows the workbench and the made-in-advance runs only.

To make the Windows installer: Terminal > Run Task > "Build the Windows installer" (the result is in `dist/`).
