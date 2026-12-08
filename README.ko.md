# Zhihe

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

계약 수명 주기 관리(CLM) 데스크톱 앱: 초안, 추출, 검토, 승인, 서명, 이행, 보관, 갱신 — 각 단계에서 로컬 또는 원격 AI 엔진을 쓸 수 있습니다.

Zhihe(智合)는 계약 수명 주기 전체를 다룹니다. 각 단계에서 다른 AI 엔진을 쓸 수 있고, 로컬 규칙 엔진으로 대체됩니다. API 키는 사용자 데이터 디렉터리에만 저장되며 소스 트리에는 없습니다. 기존 README는 버전 **1.1.0**이라고 명시합니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

## 스크린샷

![계약 수명주기 대시보드](docs/screenshots/01-workbench.png)

*계약 수명주기 대시보드*

![일괄 심사](docs/screenshots/03-batch-review.png)

*일괄 심사*

![계약 상세: 추출된 필드](docs/screenshots/02-contract-extract.png)

*계약 상세: 추출된 필드*

## 기능

- 계약 수명 주기 전체를 다룹니다. 각 단계에서 다른 AI 엔진을 쓸 수 있고, 로컬 규칙 엔진으로 대체됩니다.
- 엔진: 오프라인 로컬 규칙, Ollama, OpenAI 호환 API, JEV · TypeSafe 결정 API.
- 큰 PDF / DOCX 파일을 처리합니다(청크 구문 분석, 취소, 가상 스크롤, 맵-리듀스 추출과 검토).
- API 키는 소스 트리가 아니라 사용자 데이터 디렉터리에 둡니다.

## 요구 사항

소스에서 실행하려면 Node.js와 npm. Electron + electron-vite + React + TypeScript.

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm run dev
npm run build
```


## 기술 스택

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

