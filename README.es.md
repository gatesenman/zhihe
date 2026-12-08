# Zhihe

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Una aplicación de escritorio de gestión del ciclo de vida de contratos (CLM): redactar, extraer, revisar, aprobar, firmar, ejecutar, archivar y renovar, con motores de IA locales o remotos en cada etapa.

Zhihe (智合) cubre el ciclo de vida completo del contrato. Cada etapa puede usar un motor de IA distinto, con respaldo a un motor de reglas local. Las claves de API se guardan solo en el directorio de datos de usuario y no están en el árbol de código. La versión **1.1.0** se indica en el README existente. Este repositorio no incluye instaladores.

## Capturas de pantalla

![Panel del ciclo de vida de contratos](docs/screenshots/01-workbench.png)

*Panel del ciclo de vida de contratos*

![Revisión por lotes](docs/screenshots/03-batch-review.png)

*Revisión por lotes*

![Detalle del contrato: campos extraídos](docs/screenshots/02-contract-extract.png)

*Detalle del contrato: campos extraídos*

## Funciones

- Cobertura del ciclo de vida completo del contrato; cada etapa puede usar un motor de IA distinto, con respaldo al motor de reglas local.
- Motores: reglas locales sin conexión, Ollama, API compatibles con OpenAI y la API de decisión JEV · TypeSafe.
- Gestiona archivos PDF / DOCX grandes (análisis por trozos, cancelación, desplazamiento virtual, extracción y revisión map-reduce).
- Las claves de API permanecen en el directorio de datos de usuario, no en el árbol de código.

## Requisitos

Node.js y npm para ejecutarlo desde el código. Electron + electron-vite + React + TypeScript.

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm run dev
npm run build
```


## Stack tecnológico

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

