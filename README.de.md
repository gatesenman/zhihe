# Zhihe

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Eine Desktop-App für das Vertragslebenszyklusmanagement (CLM): entwerfen, extrahieren, prüfen, freigeben, unterzeichnen, erfüllen, archivieren und erneuern — mit lokalen oder entfernten KI-Maschinen in jeder Stufe.

Zhihe (智合) deckt den gesamten Vertragslebenszyklus ab. Jede Stufe kann eine andere KI-Engine nutzen, mit Rückfall auf eine lokale Regel-Engine. API-Schlüssel werden nur im Benutzerdatenverzeichnis gespeichert und stehen nicht im Quellenbaum. Version **1.1.0** wird im vorhandenen README genannt. Dieses Repository enthält keine Installer.

## Screenshots

![Dashboard zum Vertragslebenszyklus](docs/screenshots/01-workbench.png)

*Dashboard zum Vertragslebenszyklus*

![Stapelprüfung](docs/screenshots/03-batch-review.png)

*Stapelprüfung*

![Vertragsdetails: extrahierte Felder](docs/screenshots/02-contract-extract.png)

*Vertragsdetails: extrahierte Felder*

## Funktionen

- Abdeckung des gesamten Vertragslebenszyklus; jede Stufe kann eine andere KI-Engine nutzen, mit Rückfall auf die lokale Regel-Engine.
- Engines: Offline-Lokalregeln, Ollama, OpenAI-kompatible APIs und die Entscheidungs-API JEV · TypeSafe.
- Verarbeitet große PDF- / DOCX-Dateien (stückweise Analyse, Abbruch, virtuelles Scrollen, Map-Reduce-Extraktion und Prüfung).
- API-Schlüssel bleiben im Benutzerdatenverzeichnis, nicht im Quellbaum.

## Voraussetzungen

Node.js und npm, um es aus dem Quellcode auszuführen. Electron + electron-vite + React + TypeScript.

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm run dev
npm run build
```


## Technik

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/zhihe/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/zhihe/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

