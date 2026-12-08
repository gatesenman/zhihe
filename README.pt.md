# Zhihe

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Uma aplicação de ambiente de trabalho de gestão do ciclo de vida de contratos (CLM): redigir, extrair, rever, aprovar, assinar, cumprir, arquivar e renovar, com motores de IA locais ou remotos em cada etapa.

O Zhihe (智合) cobre todo o ciclo de vida do contrato. Cada etapa pode usar um motor de IA diferente, com recurso a um motor de regras local. As chaves de API são guardadas apenas no diretório de dados do utilizador e não estão na árvore de código. A versão **1.1.0** é indicada no README existente. Este repositório não inclui instaladores.

## Capturas de ecrã

![Painel do ciclo de vida dos contratos](docs/screenshots/01-workbench.png)

*Painel do ciclo de vida dos contratos*

![Revisão em lote](docs/screenshots/03-batch-review.png)

*Revisão em lote*

![Detalhe do contrato: campos extraídos](docs/screenshots/02-contract-extract.png)

*Detalhe do contrato: campos extraídos*

## Funcionalidades

- Cobertura de todo o ciclo de vida do contrato; cada etapa pode usar um motor de IA diferente, com recurso ao motor de regras local.
- Motores: regras locais sem ligação, Ollama, API compatíveis com OpenAI e a API de decisão JEV · TypeSafe.
- Lida com ficheiros PDF / DOCX grandes (análise em pedaços, cancelamento, deslocamento virtual, extração e revisão map-reduce).
- As chaves de API ficam no diretório de dados do utilizador, não na árvore de código.

## Requisitos

Node.js e npm para o executar a partir do código. Electron + electron-vite + React + TypeScript.

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm run dev
npm run build
```


## Stack tecnológica

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

