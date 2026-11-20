---
schema_version: "1.0"
provider: "gemini"
title: "GitHub Actions: Public-Ordner veröffentlichen - Google Gemini"
url: "https://gemini.google.com/app/4952556b16103c88?pli=1"
captured_at: "2026-11-20T13:46:00.907Z"
model: "Gemini"
message_count: "10"
extension_version: "0.2.2"
---

# GitHub Actions: Public-Ordner veröffentlichen - Google Gemini

> Github Workflow will ich einbauen, wenn in master gepusht wird. es soll am ende ein ganzer folder namens public öffentlich erreichbar sein über https

Der einfachste und kostenlose Weg, einen `public`-Ordner nach jedem Push auf `master` automatisch über HTTPS öffentlich bereitzustellen, ist **GitHub Pages** in Kombination mit **GitHub Actions**.

#### 1. GitHub Pages im Repository aktivieren

Bevor der Workflow läuft, musst du GitHub mitteilen, dass die Seite über Actions veröffentlicht wird:

1. Gehe in deinem GitHub-Repository oben auf **Settings**.
2. Wähle links im Menü unter _Code and automation_ den Punkt **Pages**.
3. Ändere unter **Build and deployment** die **Source** von _Deploy from a branch_ auf **GitHub Actions**.

#### 2. Workflow-Datei anlegen

Erstelle in deinem Repository die Datei `.github/workflows/deploy.yml` mit folgendem Inhalt:

YAML

```
name: Deploy public folder to GitHub Pages

on:
  push:
    branches:
      - master

# Berechtigungen für das Deployment setzen
permissions:
  contents: read
  pages: write
  id-token: write

# Verhindert, dass sich parallele Deployments überschneiden
concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Upload public folder
        uses: actions/upload-pages-artifact@v3
        with:
          path: './public'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

#### 3. Funktionsweise & URL

- **Trigger:** Sobald du Code in den Branch `master` pushst, startet der Workflow automatisch unter dem Reiter **Actions**.
- **Ergebnis:** Der gesamte Inhalt des Ordners `public` bildet das Wurzelverzeichnis (Root) der Webseite. Eine Datei unter `public/index.html` oder `public/bild.png` ist anschließend unter `https://<dein-username>.github.io/<repo-name>/` bzw. `.../bild.png` abrufbar.
- **Verifizierung:** Im Tab **Actions** erscheint nach ca. 30–60 Sekunden ein grüner Haken beim Workflow, und im Schritt _Deploy to GitHub Pages_ wird die fertige HTTPS-URL direkt als anklickbarer Link angezeigt.

> kann ich einen weiteren job hinzufügen wo das ausgeführt werden soll:
>
> set NODE_ENV=production&& webpack
>
> es soll dann env variablens setzen

Ja, das geht problemlos – allerdings mit einer wichtigen Besonderheit in GitHub Actions:

#### 1. Linux-Syntax & Job-Abhängigkeit beachten

- **Betriebssystem (`ubuntu-latest`):** Der Befehl `set NODE_ENV=production&& webpack` ist Windows-Syntax (`cmd`). Auf dem Linux-Runner von GitHub setzt du Umgebungsvariablen sauber über den `env:`-Block des Steps (das funktioniert plattformunabhängig und deutlich lesbarer).
- **Getrennte Dateisysteme:** Separate Jobs laufen auf unterschiedlichen virtuellen Maschinen. Wenn ein `build`-Job den `public`-Ordner erzeugt, musst du ihn per `needs: build` mit dem `deploy`-Job verknüpfen und den Ordner als Artefakt übergeben (oder alternativ beides in einem Job ausführen).

#### 2. Angepasste `deploy.yml` mit separatem `build`-Job

Hier ist der vollständige Workflow, bei dem erst gebaut und danach veröffentlicht wird:

YAML

```
name: Build and Deploy public folder to GitHub Pages

on:
  push:
    branches:
      - master

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Build with Webpack
        env:
          NODE_ENV: production
          # Hier kannst du weitere Umgebungsvariablen hinzufügen:
          # API_URL: ${{ secrets.API_URL }}
        run: npx webpack

      - name: Upload public folder
        uses: actions/upload-pages-artifact@v3
        with:
          path: './public'

  deploy:
    needs: build
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

#### 3. Wichtige Details für deinen Build

- **Weitere Umgebungsvariablen & Secrets:** Normale Variablen schreibst du direkt unter `env:` (z. B. `APP_MODE: live`). Geheime Schlüssel (API-Keys, Tokens) legst du im Repository unter **Settings → Secrets and variables → Actions** als _Repository Secret_ an und bindest sie wie im Kommentar gezeigt über `${{ secrets.DEIN_SECRET }}` ein.
- **`npx webpack` vs. `npm run build`:** Falls Webpack nur lokal in deinen `devDependencies` der `package.json` installiert ist, sorgt `npx webpack` dafür, dass die lokale Version gefunden wird. Falls du bereits ein Script in der `package.json` hast, kannst du hier auch `npm run build` verwenden.
- **Verifizierung:** Im Tab **Actions** erscheinen nun zwei Kästen nebeneinander (`build` → `deploy`). Erst wenn `build` grün ist, startet automatisch `deploy`.

> Das ist mein Endergebnis:
>
> name: Build and Deploy
>
> on:
>
> push:
>
> branches: ["master"]
>
> workflow_dispatch:
>
> permissions:
>
> contents: read
>
> pages: write
>
> id-token: write
>
> concurrency:
>
> group: "pages"
>
> cancel-in-progress: false
>
> jobs:
>
> # 1. BUILD JOB: Baut das Projekt mit Webpack
>
> build:
>
> runs-on: ubuntu-latest
>
> steps:
>
> - name: Checkout Repository
>
> uses: actions/checkout@v4
>
> - name: Setup Node.js
>
> uses: actions/setup-node@v4
>
> with:
>
> node-version: '24'
>
> cache: 'npm'
>
> - name: Install Dependencies
>
> run: npm ci
>
> - name: Build Project with Webpack
>
> run: npx webpack
>
> env:
>
> NODE_ENV: production
>
> HOST: https://emirguerk.github.io/Bachelorarbeit_WS_2026-27
>
> - name: Upload Artifact for GitHub Pages
>
> uses: actions/upload-pages-artifact@v3
>
> with:
>
> path: './public'
>
> # 2. DEPLOY JOB: Wird nur ausgeführt, wenn 'build' erfolgreich war
>
> deploy:
>
> needs: build
>
> environment:
>
> name: github-pages
>
> url: ${{ steps.deployment.outputs.page_url }}
>
> runs-on: ubuntu-latest
>
> steps:
>
> - name: Deploy to GitHub Pages
>
> id: deployment
>
> uses: actions/deploy-pages@v5
>
> kann ich das so übernehemen?

Inhaltlich ist deine Konfiguration sehr gut durchdacht (`workflow_dispatch` zum manuellen Starten und `HOST` sind sinnvolle Ergänzungen), allerdings stecken aktuell **zwei kleine Syntaxfehler** darin, die den Workflow sofort abbrechen lassen würden:

#### 1. Fehlerhafte YAML-Einrückung bei den `steps`

Bei jedem `- name:` fehlt die Einrückung (sie stehen bündig mit `steps:` statt zwei Leerzeichen weiter rechts). YAML reagiert darauf extrem empfindlich und meldet einen Parser-Fehler.

#### 2. Nicht existierende Action-Version (`deploy-pages@v5`)

In deinem `deploy`-Job steht `actions/deploy-pages@v5`. Die offizielle Version ist aktuell **`v4`** – mit `v5` schlägt der Workflow fehl, weil GitHub die Version nicht findet.

#### Korrigierte Version zum direkten Kopieren

YAML

```
name: Build and Deploy

on:
  push:
    branches: ["master"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  # 1. BUILD JOB: Baut das Projekt mit Webpack
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '24'
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Build Project with Webpack
        run: npx webpack
        env:
          NODE_ENV: production
          HOST: https://emirguerk.github.io/Bachelorarbeit_WS_2026-27

      - name: Upload Artifact for GitHub Pages
        uses: actions/upload-pages-artifact@v3
        with:
          path: './public'

  # 2. DEPLOY JOB: Wird nur ausgeführt, wenn 'build' erfolgreich war
  deploy:
    needs: build
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

#### Drei kurze Checks für deine Webpack-Konfiguration

- **Node 24:** `node-version: '24'` funktioniert auf aktuellen GitHub-Runnern problemlos. Falls ein älteres Webpack-Plugin damit unerwartet meckert, wechsle einfach auf `'22'` (LTS).
- **Subdirectory-Pfade (`/Bachelorarbeit_WS_2026-27`):** Da deine Seite unter einem Unterpfad und nicht direkt auf der Root-Domain liegt, stelle sicher, dass dein Webpack `output.publicPath` (oder dein Frontend-Router) diesen Unterpfad berücksichtigt – sonst laden JS/CSS-Bundles nach dem Deployment eventuell ins Leere (`404`).
- **`HOST`-Variable in Webpack:** Denk daran, dass Webpack Umgebungsvariablen wie `process.env.HOST` nicht automatisch in den Browser-Code injiziert, sondern nur im Build-Skript (`webpack.config.js`) kennt – außer du reichst sie über `webpack.DefinePlugin` oder `EnvironmentPlugin` an dein Frontend weiter.

> const fs = require("fs");
>
> const path = require("path");
>
> const Dotenv = require("dotenv-webpack");
>
> const isProduction = process.env.NODE_ENV === "production";
>
> module.exports = {
>
> mode: isProduction ? "production" : "development",
>
> entry: {
>
> taskPane: "./src/addin/taskPane.ts",
>
> dialog: "./src/addin/dialog.ts",
>
> help: "./src/addin/help.ts",
>
> guideline: "./src/addin/guideline.ts"
>
> },
>
> module: {
>
> rules: [
>
> {
>
> test: /\.ts$/,
>
> use: {
>
> loader: "ts-loader",
>
> options: {
>
> configFile: path.resolve(__dirname, "./tsconfig.json")
>
> }
>
> },
>
> exclude: /node_modules/
>
> },
>
> {
>
> test: /\.css$/,
>
> use: [
>
> "style-loader",
>
> "css-loader"
>
> ]
>
> }
>
> ]
>
> },
>
> resolve: {
>
> extensions: [".ts", ".js"]
>
> },
>
> plugins: [
>
> new Dotenv({
>
> path: process.env.NODE_ENV === "production"
>
> ? ".env.production"
>
> : ".env.development"
>
> })
>
> ],
>
> output: {
>
> filename: "[name].js",
>
> path: isProduction
>
> ? path.resolve(__dirname, "production/dist")
>
> : path.resolve(__dirname, "public/dist")
>
> }
>
> };
>
> passe so an das im frontend host erreichbar ist und es soll alles in public kompilieren. es existiert kein production folder mehr

Hier ist deine angepasste `webpack.config.js`. Ich habe drei gezielte Änderungen vorgenommen:

1. **Ausgabe immer nach `public/dist`:** Die Unterscheidung unter `output.path` wurde entfernt, sodass der Build nun im Development- wie im Production-Modus direkt in `public/dist` landet.
2. **`systemvars: true` in `dotenv-webpack`:** Damit `Dotenv` nicht nur deine lokalen `.env`-Dateien einliest, sondern auch echte System-Umgebungsvariablen (wie das in GitHub Actions gesetzte `HOST`) ins Frontend durchreicht, wurde `systemvars: true` aktiviert.
3. **Fallback über `webpack.DefinePlugin`:** Falls im CI-Build keine `.env.production`-Datei im Repository liegt (was bei `.gitignore` der Normalfall ist), sorgt `DefinePlugin` dafür, dass `process.env.HOST` garantiert gesetzt ist und nicht `undefined` wird.

JavaScript

```
const path = require("path");
const webpack = require("webpack");
const Dotenv = require("dotenv-webpack");

const isProduction = process.env.NODE_ENV === "production";

module.exports = {
  mode: isProduction ? "production" : "development",

  entry: {
    taskPane: "./src/addin/taskPane.ts",
    dialog: "./src/addin/dialog.ts",
    help: "./src/addin/help.ts",
    guideline: "./src/addin/guideline.ts"
  },

  module: {
    rules: [
      {
        test: /\.ts$/,
        use: {
          loader: "ts-loader",
          options: {
            configFile: path.resolve(__dirname, "./tsconfig.json")
          }
        },
        exclude: /node_modules/
      },
      {
        test: /\.css$/,
        use: [
          "style-loader",
          "css-loader"
        ]
      }
    ]
  },

  resolve: {
    extensions: [".ts", ".js"]
  },

  plugins: [
    new Dotenv({
      path: isProduction ? ".env.production" : ".env.development",
      systemvars: true, // Liest Umgebungsvariablen aus GitHub Actions (z. B. HOST)
      silent: true      // Bricht nicht ab, falls .env.production im Repo nicht existiert
    }),
    new webpack.DefinePlugin({
      "process.env.HOST": JSON.stringify(process.env.HOST || "")
    })
  ],

  output: {
    filename: "[name].js",
    path: path.resolve(__dirname, "public/dist")
  }
};
```

#### Verwendung im TypeScript-Frontend

In deinen Dateien (`taskPane.ts`, `dialog.ts` usw.) kannst du die Variable jetzt direkt aufrufen:

TypeScript

```
const hostUrl = process.env.HOST;
// Ergibt im GitHub-Deployment: "https://emirguerk.github.io/Bachelorarbeit_WS_2026-27"
```

_(Hinweis für ein Office Add-in: Da du `taskPane.ts` und `dialog.ts` nutzt, denke daran, dass auch in deiner `manifest.xml` bzw. in deinen HTML-Dateien im `public`-Ordner die Pfade auf `[https://emirguerk.github.io/Bachelorarbeit_WS_2026-27/](https://emirguerk.github.io/Bachelorarbeit_WS_2026-27/)...` zeigen müssen, sobald du das Add-in produktiv lädst.)_

> Das ist mein endergebnis:
>
> const fs = require("fs");
>
> const path = require("path");
>
> const Dotenv = require("dotenv-webpack");
>
> const isProduction = process.env.NODE_ENV === "production";
>
> module.exports = {
>
> mode: isProduction ? "production" : "development",
>
> entry: {
>
> taskPane: "./src/addin/taskPane/taskPane.ts",
>
> dialog: "./src/addin/dialog/dialog.ts",
>
> help: "./src/addin/help.ts",
>
> guideline: "./src/addin/guideline.ts"
>
> },
>
> module: {
>
> rules: [
>
> {
>
> test: /\.ts$/,
>
> use: {
>
> loader: "ts-loader",
>
> options: {
>
> configFile: path.resolve(__dirname, "./tsconfig.json")
>
> }
>
> },
>
> exclude: /node_modules/
>
> },
>
> {
>
> test: /\.css$/,
>
> use: [
>
> "style-loader",
>
> {
>
> loader: "css-loader",
>
> options: {
>
> url: {
>
> filter: (url) => {
>
> if (url.startsWith('/')) {
>
> return false;
>
> }
>
> return true;
>
> }
>
> }
>
> }
>
> }
>
> ]
>
> }
>
> ]
>
> },
>
> resolve: {
>
> extensions: [".ts", ".js"]
>
> },
>
> plugins: [
>
> new Dotenv({
>
> path: process.env.NODE_ENV === "production"
>
> ? undefined
>
> : ".env.development",
>
> systemvars: true
>
> })
>
> ],
>
> output: {
>
> filename: "[name].js",
>
> path: path.resolve(__dirname, "public/dist")
>
> }
>
> };
>
> in der env datei ist HOST definiert damit sollte es erreichbar sein

Ja, das kannst du genau so übernehmen. Die Konfiguration ist sauber und deckt beide Welten (lokale Entwicklung & GitHub Actions) optimal ab:

- **Lokal (`development`):** `dotenv-webpack` lädt `.env.development` und macht `process.env.HOST` im Frontend verfügbar.
- **GitHub Actions (`production`):** Durch `path: undefined` sucht das Plugin gar nicht erst nach einer `.env`-Datei (es gibt also auch keine Warnung), und durch `systemvars: true` zieht es sich `HOST` und `NODE_ENV` direkt aus den Umgebungsvariablen deines Workflows.
- **Output & CSS:** Alles landet sauber in `public/dist`, und der `url.filter` im `css-loader` verhindert zuverlässig Build-Fehler bei absoluten Pfaden (z. B. `/assets/...`).

#### Ein kurzer Stolperstein zum Prüfen (CSS & GitHub Pages)

Achte bei deinem `url.filter` im `css-loader` darauf, wie du Pfade im CSS schreibst:

- Wenn in einer CSS-Datei z. B. `url('/images/icon.png')` steht, bleibt das `/` am Anfang erhalten.
- Auf GitHub Pages zeigt ein führendes `/` jedoch auf die **Root-Domain** (`[https://emirguerk.github.io/images/icon.png](https://emirguerk.github.io/images/icon.png)`) und **nicht** auf deinen Projekt-Unterordner (`.../Bachelorarbeit_WS_2026-27/images/icon.png`), was dort zu einem 404-Fehler führt.
- **Lösung (falls du solche URLs im CSS nutzt):** Verwende stattdessen relative Pfade (`url('../images/icon.png')`) oder binde sie dynamisch über TypeScript mit `process.env.HOST` ein.

Ansonsten ist das Setup komplett einsatzbereit – du kannst es jetzt auf `master` pushen und im Reiter **Actions** den ersten Durchlauf beobachten.

Falls du beim ersten Deployment auf GitHub Pages noch Unterstützung brauchst:
