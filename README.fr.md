# Zhihe

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Une application bureau de gestion du cycle de vie des contrats (CLM) : rédiger, extraire, relire, approuver, signer, exécuter, archiver et renouveler, avec des moteurs IA locaux ou distants à chaque étape.

Zhihe (智合) couvre tout le cycle de vie du contrat. Chaque étape peut utiliser un moteur d'IA différent, avec bascule vers un moteur de règles local. Les clés d'API sont stockées uniquement dans le répertoire de données utilisateur et ne sont pas dans l'arbre source. La version **1.1.0** est indiquée dans le README existant. Ce dépôt ne contient pas d'installeurs.

## Captures d'écran

![Tableau de bord du cycle de vie des contrats](docs/screenshots/01-workbench.png)

*Tableau de bord du cycle de vie des contrats*

![Revue par lot](docs/screenshots/03-batch-review.png)

*Revue par lot*

![Détail du contrat : champs extraits](docs/screenshots/02-contract-extract.png)

*Détail du contrat : champs extraits*

## Fonctionnalités

- Couverture de tout le cycle de vie du contrat ; chaque étape peut utiliser un moteur d'IA différent, avec bascule vers le moteur de règles local.
- Moteurs : règles locales hors ligne, Ollama, API compatibles OpenAI et l'API de décision JEV · TypeSafe.
- Gère de gros fichiers PDF / DOCX (analyse par morceaux, annulation, défilement virtuel, extraction et relecture map-reduce).
- Les clés API restent dans le répertoire de données utilisateur, pas dans l'arbre source.

## Prérequis

Node.js et npm pour l'exécuter depuis les sources. Electron + electron-vite + React + TypeScript.

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm run dev
npm run build
```

Les commandes de test sont dans `README.original.md`. Les clés de test doivent être passées uniquement via des variables d'environnement.

## Pile technique

- Electron
- electron-vite
- React
- TypeScript
- mammoth
- pdf-parse

## Documentation

- [README d'origine (commandes de test)](README.original.md)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.
