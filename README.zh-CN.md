# 智合 Zhihe

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

合同全生命周期管理（CLM）桌面应用：起草、抽取、评审、审批、签署、履行、归档与续签，各阶段可使用本地或远程 AI 引擎。

智合覆盖合同全生命周期。每个阶段可以使用不同的 AI 引擎，并回退到本地规则引擎。API Key 只保存在本机用户数据目录，不在源码树中。现有说明中的版本为 **1.1.0**。本仓库不包含安装包。

## 界面截图

![合同生命周期仪表盘](docs/screenshots/01-workbench.png)

*合同生命周期仪表盘*

![批量审查](docs/screenshots/03-batch-review.png)

*批量审查*

![合同详情：要素提取](docs/screenshots/02-contract-extract.png)

*合同详情：要素提取*

## 功能特性

- 覆盖合同全生命周期；各阶段可使用不同 AI 引擎，并可回退到本地规则引擎。
- 引擎：离线本地规则、Ollama、OpenAI 兼容 API，以及 JEV · TypeSafe 决策 API。
- 处理大型 PDF / DOCX（分块解析、可取消、虚拟滚动、map-reduce 抽取与评审）。
- API Key 只保存在用户数据目录，不在源码树中。

## 运行环境

从源码运行需要 Node.js 与 npm。技术栈为 Electron + electron-vite + React + TypeScript。

## 安装

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm run dev
npm run build
```

测试用密钥只能通过环境变量传入。

## 技术栈

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/zhihe/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

