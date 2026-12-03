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

Los comandos de prueba están en `README.original.md`. Las claves de prueba deben pasarse solo mediante variables de entorno.

## Stack tecnológico

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## Documentación

- [README original (comandos de prueba)](README.original.md)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.
