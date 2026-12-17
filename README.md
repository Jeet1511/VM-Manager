# VM Xposed

![VM Xposed landing page](./docs/portfolio-preview.webp)

VM Xposed is a Windows desktop app that guides you through preparing a VirtualBox guest. It combines image selection, resource configuration, provisioning progress, and guest setup in one Electron application.

- [VM Xposed website](https://jeet1511.github.io/VM-Manager/)
- [Download VM Xposed for Windows x64](https://github.com/Jeet1511/VM-Manager/releases/download/v1.1.43/VM-Xposed-Setup-v1.1.43.exe)
- [Release notes and previous versions](https://github.com/Jeet1511/VM-Manager/releases)
- [Architecture and IPC contract](./ARCHITECTURE.md)
- [Landing page source and walkthrough](./site/index.html)

## Run from source

Install Node.js and Oracle VirtualBox on Windows. Make `VBoxManage.exe` available to the app. For a custom install location, set the VirtualBox path in the app’s advanced settings.

```sh
npm ci
npm run dev
```

To preview the project landing page from the repository root, run `python -m http.server 4175 --directory site` and open `http://localhost:4175`.

## Build a Windows installer

```sh
npm run build:win
```

The installer is written to `dist/`. Source builds use the project’s signing configuration when credentials are available. The `Installer/` directory contains committed setup files, and `Patch notes/` contains the version history.
