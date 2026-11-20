---
schema_version: "1.0"
provider: "gemini"
title: "README-Erstellung für Add-in-Projekt - Google Gemini"
url: "https://gemini.google.com/app/442b809525125c59?pli=1"
captured_at: "2026-11-20T14:37:10.092Z"
model: "Gemini"
message_count: "4"
extension_version: "0.2.2"
---

# README-Erstellung für Add-in-Projekt - Google Gemini

> Word Online Chart Add-in – Bachelor (WS 2026/27)
>
> Evaluation and Further Development of an Add-in for Creating Diagrams in Word Online
>
> This repository builds on the prototype developed as part of the [Practical Project (Spring 2026)](https://github.com/emirguerk/Praxisprojekt_SO_2026). An evaluation will be conducted to identify weaknesses and address them during the bachelor.
>
> ---
>
> bau mir eine einfache readMe auf mit Key Features, Screenshots & Workflows, Installation Guideline, Contributers

Hier ist eine saubere, strukturierte `README.md` auf Englisch (passend zu deinem bestehenden Header), die du direkt kopieren und mit deinen eigenen Details und Bildern füllen kannst:

Markdown

```
# Word Online Chart Add-in – Bachelor Thesis (WS 2026/27)

**Evaluation and Further Development of an Add-in for Creating Diagrams in Word Online**

This repository builds on the prototype developed as part of the [Practical Project (Spring 2026)](https://github.com/emirguerk/Praxisprojekt_SO_2026). An evaluation will be conducted to identify weaknesses in usability, performance, and functionality, which will then be addressed and improved during the Bachelor's thesis.

---

## ✨ Key Features

* **Seamless Word Online Integration:** Runs directly inside the Word Online task pane using the Office JavaScript API.
* **Custom Diagram Creation:** Create, customize, and style charts/diagrams without leaving the document.
* **Direct Document Insertion:** Render diagrams cleanly and insert them directly into the active Word document at the cursor position.
* **Interactive Editing:** *(Planned/In Progress)* Edit existing diagrams and update data dynamically based on evaluation findings.
* **Export & Templates:** *(Optional – adjust to your scope)* Save chart configurations or export diagrams in high resolution.

---

## 📸 Screenshots & Workflows

### 1. Creating & Customizing a Diagram
> *[Insert screenshot of the Add-in UI inside Word Online here]*
> `![Add-in Task Pane](docs/images/workflow-create.png)`

1. Open the add-in from the Word Online ribbon.
2. Select the desired chart/diagram type and input your data.
3. Adjust styling options (colors, labels, dimensions).

### 2. Inserting into the Document
> *[Insert screenshot of the generated diagram inside the Word document here]*
> `![Inserted Chart](docs/images/workflow-insert.png)`

1. Click **Insert into Document**.
2. The diagram is automatically rendered and placed at your current cursor position.

---

## 🛠️ Installation Guideline

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* npm or yarn
* A Microsoft 365 account with access to **Word Online**

### Local Setup

1. **Clone the repository**
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
   cd <your-repo-name>
```

2. **Install dependencies**Bashnpm install
3. **Start the local development server**Bashnpm start _(Note: Ensure the local HTTPS certificates are trusted if prompted by Office Add-in tooling.)_
4. **Sideload the Add-in in Word Online**
  - Open [Word Online](https://www.office.com/) and create a new blank document.
  - Go to **Home** (or **Insert**) > **Add-ins** > **More Add-ins** > **My Add-ins**.
  - Select **Upload My Add-in** and upload the `manifest.xml` file from the root directory of this repository.
  - The add-in icon will appear in your ribbon and is ready to use.

### 👥 Contributors

- **Emirhan Gürk** – _Author & Developer_ – [GitHub Profile](https://github.com/emirguerk)
- **[Name of Supervisor / Advisor]** – _Academic Supervision_ – [University / Institution Name]

### 📄 License

This project is part of a Bachelor's thesis at **[Your University Name]**.

```
### Kurze Tipps zur Anpassung:
* **Sprache:** Falls du die README lieber komplett auf Deutsch haben möchtest, sag einfach Bescheid – ich übersetze sie dir sofort.
* **Bilder:** Lege am besten einen Ordner `docs/images/` im Repo an und tausche die Platzhalter-Pfade (`workflow-create.png` etc.) aus, sobald du die ersten Screenshots hast.
* **Installation:** Falls dein Projekt ein anderes Build-Tool (z. B. Vite statt Create React App / Yeoman Office Generator) oder spezielle `.env`-Variablen nutzt, passe Schritt 3 entsprechend an.

Soll ich die README noch um Sektionen wie **Tech Stack**, **Evaluation Roadmap** oder **Project Structure** erweitern?
```

> # Word Online Chart Add-in – Bachelor (WS 2026/27)
>
> **Evaluation and Further Development of an Add-in for Creating Diagrams in Word Online**
>
> > This repository builds on the prototype developed as part of the [Practical Project (Spring 2026)](https://github.com/emirguerk/Praxisprojekt_SO_2026). An evaluation will be conducted to identify weaknesses and address them during the bachelor.
>
> ---
>
> ## Key Features
>
> - **Main Functions:** Create, insert, and edit charts without leaving Word Online.
> - **Supported Chart Types:**
> - **Bar Chart**
> - **Donut Chart**
> - **Line Chart**
> - **Chart from:** Chart is rendering by *ApexCharts* - [npm](https://www.npmjs.com/package/apexcharts).
>
> ---
>
> ## Screenshots & Workflows
>
> ### 1. Create a New Chart
>
> <img width="916" height="427" alt="Create a new Chart workflow" src="https://github.com/user-attachments/assets/0ff952ba-2e9d-4288-a598-3f412ef60742" />
>
> ---
>
> ### 2. Update Chart Data
>
> <img width="916" height="425" alt="Update Chart data workflow" src="https://github.com/user-attachments/assets/0679ea3a-4839-4203-a101-91ce33e83c9c" />
>
> ---
>
> ### 3. Update Chart Format & Metadata
>
> <img width="917" height="424" alt="Update Chart format workflow" src="https://github.com/user-attachments/assets/e26a1705-9112-4203-a101-91ce33e83c9c" />
>
> ---
>
> # Installation Guideline
>
> For testing or developing the prototyp you can follow the guide line page: [Installation Guideline](https://emirguerk.github.io/Bachelorarbeit_WS_2026-27/guidlines.html)
>
> # Contributers
>
> [Emirhan Gürkan](https://github.com/emirguerk) - Developer
>
> [Christian Noss](https://github.com/cnoss) - Mentor
>
> passt das so

Das sieht inhaltlich schon richtig gut und sauber aus! Ein paar kleine Korrekturen bei Rechtschreibung, Grammatik und Markdown-Hierarchie machen es noch professioneller:

1. **Überschriften-Hierarchie (`#` vs. `##`):** `Key Features` und `Screenshots & Workflows` sind bei dir `##` (H2), während `Installation Guideline` und `Contributers` wieder `#` (H1) sind. Das sollte einheitlich `##` sein.
2. **Tippfehler & Englisch:**
  - _Contribut**e**rs_ → **Contributors**
  - _prototyp_ → **prototype**
  - _guide line_ → **guideline**
  - _Chart from: Chart is rendering by ApexCharts_ → natürlicher klingt: **Chart Rendering:** Powered by [ApexCharts](https://www.npmjs.com/package/apexcharts).
  - _during the bachelor_ → **during the bachelor's thesis**
3. **Zeilenumbruch bei Contributors:** In Markdown stehen zwei Zeilen ohne Leerzeile dazwischen oder ohne Bullet-Points (`-`) direkt hintereinander in einer einzigen Zeile.

Hier ist die polierte Version zum direkten Kopieren:

Markdown

```
# Word Online Chart Add-in – Bachelor (WS 2026/27)

**Evaluation and Further Development of an Add-in for Creating Diagrams in Word Online**

> This repository builds on the prototype developed as part of the [Practical Project (Spring 2026)](https://github.com/emirguerk/Praxisprojekt_SO_2026). An evaluation will be conducted to identify weaknesses and address them during the bachelor's thesis.

---

## Key Features

- **Main Functions:** Create, insert, and edit charts without leaving Word Online.
- **Supported Chart Types:**
  - **Bar Chart**
  - **Donut Chart**
  - **Line Chart**
- **Chart Rendering:** Powered by [ApexCharts](https://www.npmjs.com/package/apexcharts).

---

## Screenshots & Workflows

### 1. Create a New Chart

<img width="916" height="427" alt="Create a new Chart workflow" src="https://github.com/user-attachments/assets/0ff952ba-2e9d-4288-a598-3f412ef60742" />

---

### 2. Update Chart Data

<img width="916" height="425" alt="Update Chart data workflow" src="https://github.com/user-attachments/assets/0679ea3a-4839-4203-a101-91ce33e83c9c" />

---

### 3. Update Chart Format & Metadata

<img width="917" height="424" alt="Update Chart format workflow" src="https://github.com/user-attachments/assets/e26a1705-9112-4203-a101-91ce33e83c9c" />

---

## Installation Guideline

For testing or developing the prototype, please follow the [Installation Guideline](https://emirguerk.github.io/Bachelorarbeit_WS_2026-27/guidlines.html).

---

## Contributors

- [Emirhan Gürkan](https://github.com/emirguerk) – Developer
- [Christian Noss](https://github.com/cnoss) – Mentor
```

_(Hinweis zum Link in der Installation Guideline: Falls die Datei auf GitHub Pages wirklich `guidlines.html` ohne „e“ heißt, lass den Link exakt so wie oben – sonst führt er ins Leere!)_
