# Zhihe

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

A contract-lifecycle management (CLM) desktop app: draft, extract, review, approve, sign, perform, archive, and renew — with local or remote AI engines at each stage.

Zhihe (智合) covers the full contract lifecycle. Each stage can use a different AI engine, with fallback to a local rules engine. API keys are stored only in the user data directory and are not in the source tree. Version **1.1.0** is stated in the existing README. This repository does not include installers.

## Screenshots

![Contract lifecycle dashboard](docs/screenshots/01-workbench.png)

*Contract lifecycle dashboard*

![Batch review](docs/screenshots/03-batch-review.png)

*Batch review*

![Contract detail: extracted fields](docs/screenshots/02-contract-extract.png)

*Contract detail: extracted fields*

## Features

- Full contract lifecycle coverage; each stage can use a different AI engine, with fallback to the local rules engine.
- Engines: offline local rules, Ollama, OpenAI-compatible APIs, and the JEV · TypeSafe decision API.
- Handles large PDF / DOCX files (chunked parsing, cancellation, virtual scrolling, map-reduce extract and review).
- API keys stay in the user data directory, not in the source tree.

## Requirements

Node.js and npm to run from source. Electron + electron-vite + React + TypeScript.

## Installation

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm run dev
npm run build
```

Pass test keys via environment variables only.

## Tech stack

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/zhihe/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

