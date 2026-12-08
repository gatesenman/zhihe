# Zhihe

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

契約ライフサイクル管理（CLM）デスクトップアプリ。下書き、抽出、レビュー、承認、署名、履行、保管、更新。各段階でローカルまたは遠隔の AI エンジンを使えます。

Zhihe（智合）は契約ライフサイクル全体を扱います。各段階で異なる AI エンジンを使え、ローカル規則エンジンへフォールバックします。API キーはユーザーデータディレクトリにだけ保存され、ソースツリーにはありません。既存の README では版 **1.1.0** と述べられています。本リポジトリにインストーラーは含まれません。

## スクリーンショット

![契約ライフサイクルのダッシュボード](docs/screenshots/01-workbench.png)

*契約ライフサイクルのダッシュボード*

![一括レビュー](docs/screenshots/03-batch-review.png)

*一括レビュー*

![契約詳細：抽出されたフィールド](docs/screenshots/02-contract-extract.png)

*契約詳細：抽出されたフィールド*

## 機能

- 契約ライフサイクル全体をカバーします。各段階で異なる AI エンジンを使え、ローカル規則エンジンへフォールバックします。
- エンジン：オフラインのローカル規則、Ollama、OpenAI 互換 API、JEV · TypeSafe 決定 API。
- 大きな PDF / DOCX ファイルに対応（分割解析、キャンセル、仮想スクロール、マップリデュース抽出とレビュー）。
- API キーはソースツリーではなく、ユーザーデータディレクトリに置きます。

## 動作環境

ソースから動かすには Node.js と npm。Electron + electron-vite + React + TypeScript。

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm run dev
npm run build
```


## 技術スタック

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

