# 智合 Zhihe

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

合同全生命周期管理（CLM）桌面應用：起草、抽取、評審、審批、籤署、履行、歸檔與續籤，各階段可使用本地或遠程 AI 引擎。

智合覆蓋合同全生命周期。每個階段可以使用不同的 AI 引擎，並回退到本地規則引擎。API Key 只保存在本機使用者資料目錄，不在源碼樹中。現有說明中的版本爲 **1.1.0**。本倉庫不包含安裝包。

## 介面截圖

![合同生命周期儀錶盤](docs/screenshots/01-workbench.png)

*合同生命周期儀錶盤*

![批量審查](docs/screenshots/03-batch-review.png)

*批量審查*

![合同詳情：要素提取](docs/screenshots/02-contract-extract.png)

*合同詳情：要素提取*

## 功能特色

- 覆蓋合同全生命周期；各階段可使用不同 AI 引擎，並可回退到本地規則引擎。
- 引擎：離線本地規則、Ollama、OpenAI 相容 API，以及 JEV · TypeSafe 決策 API。
- 處理大型 PDF / DOCX（分塊解析、可取消、虛擬滾動、map-reduce 抽取與評審）。
- API Key 只保存在使用者資料目錄，不在源碼樹中。

## 執行環境

從源碼運行需要 Node.js 與 npm。技術棧爲 Electron + electron-vite + React + TypeScript。

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm run dev
npm run build
```

測試用密鑰只能通過環境變量傳入。

## 技術棧

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/zhihe/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

