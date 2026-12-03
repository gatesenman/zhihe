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

Test commands are in `README.original.md`. Test keys must be passed via environment variables only.

## Tech stack

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## Documentation

- [Original README (test commands)](README.original.md)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/zhihe/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.
