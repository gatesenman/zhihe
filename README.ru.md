# Zhihe

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Настольное приложение управления жизненным циклом договоров (CLM): черновик, извлечение, проверка, утверждение, подпись, исполнение, архив и продление — с локальными или удалёнными движками ИИ на каждом этапе.

Zhihe (智合) охватывает полный жизненный цикл договора. На каждом этапе можно использовать свой движок ИИ, с откатом на локальный движок правил. Ключи API хранятся только в каталоге данных пользователя и не входят в дерево исходников. Версия **1.1.0** указана в существующем README. В этом репозитории установщиков нет.

## Снимки экрана

![Панель жизненного цикла договоров](docs/screenshots/01-workbench.png)

*Панель жизненного цикла договоров*

![Пакетная проверка](docs/screenshots/03-batch-review.png)

*Пакетная проверка*

![Карточка договора: извлечённые поля](docs/screenshots/02-contract-extract.png)

*Карточка договора: извлечённые поля*

## Возможности

- Покрытие полного жизненного цикла договора; на каждом этапе можно использовать свой движок ИИ, с откатом на локальный движок правил.
- Движки: автономные локальные правила, Ollama, API, совместимые с OpenAI, и API решений JEV · TypeSafe.
- Обрабатывает крупные файлы PDF / DOCX (разбор по частям, отмена, виртуальная прокрутка, извлечение и проверка map-reduce).
- Ключи API остаются в каталоге пользовательских данных, а не в дереве исходников.

## Требования

Node.js и npm, чтобы запускать из исходников. Electron + electron-vite + React + TypeScript.

## Установка

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm run dev
npm run build
```


## Технологии

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

