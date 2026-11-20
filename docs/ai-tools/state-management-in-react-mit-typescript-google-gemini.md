---
schema_version: "1.0"
provider: "gemini"
title: "State-Management in React mit TypeScript - Google Gemini"
url: "https://gemini.google.com/app/5eb6f6a078d98a95?pli=1"
captured_at: "2026-11-20T14:05:38.703Z"
model: "Gemini"
message_count: "4"
extension_version: "0.2.2"
---

# State-Management in React mit TypeScript - Google Gemini

> in react ts gibt es spezielle function wie states die man speichern kann und worauf man immer zugreifen kann. um states zu speichern hatte ich klasseninstancen erzeugt und darin states gespeichert. macht das so sinn oder geht das vielleicht einfacher?

Klasseninstanzen für State in React zu verwenden, macht in modernem React **meistens keinen Sinn** – und führt oft zu subtilen Bugs.

Das Hauptproblem: **React bemerkt nicht, wenn sich eine Eigenschaft in deiner Klasseninstanz ändert.** Das UI rendert dann nicht neu, und deine angezeigten Daten sind veraltet. Zudem geht bei einem Re-Render die Instanz verloren, wenn sie nicht speziell zwischengespeichert wird.

Es geht deutlich einfacher. Je nachdem, _wo_ und _wie_ du auf die Daten zugreifen möchtest, gibt es in React drei Standardwege:

#### 1. Innerhalb einer Komponente: `useState`

Wenn der State nur in einer Komponente (oder deren direkten Kindern) gebraucht wird, ist der `useState`-Hook der Standard. Sobald du die Setter-Funktion aufrufst, aktualisiert React das UI automatisch.

TypeScript

```
import { useState } from 'react';

function Counter() {
  // TypeScript erkennt den Typ (number) hier automatisch
  const [count, setCount] = useState<number>(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Geklickt: {count}
    </button>
  );
}
```

#### 2. Werte merken, ohne neu zu rendern: `useRef`

Falls du deine Klasseninstanzen genutzt hast, um Daten im Hintergrund zu speichern, **ohne** dass sich die Oberfläche bei jeder Änderung neu aufbauen soll (z. B. Timer-IDs, WebSocket-Verbindungen oder Zähler im Hintergrund), ist `useRef` der direkte Ersatz für Instanzvariablen.

TypeScript

```
import { useRef } from 'react';

function VideoPlayer() {
  // Bleibt über alle Renders hinweg erhalten, löst aber kein Re-Render aus
  const playCount = useRef<number>(0);

  const handlePlay = () => {
    playCount.current += 1;
    console.log(`Wurde ${playCount.current}x gestartet`);
  };

  return <button onClick={handlePlay}>Play</button>;
}
```

#### 3. Globaler Zugriff von überall: Context API oder Zustand

Wenn du Klasseninstanzen gebaut hast, um **von überall in der App** auf denselben State zuzugreifen (wie ein Singleton oder globaler Service), nutzt man in React State-Management-Lösungen:

- **React Context (`createContext` / `useContext`):** Direkt in React eingebaut. Ideal für Dinge, die sich selten ändern (z. B. eingeloggter User, Dark/Light-Theme, Sprache).
- **Zustand (Externe Bibliothek):** Sehr beliebt in der React-TS-Welt, weil es extrem wenig Boilerplate-Code braucht. Du definierst einen globalen Store und kannst ihn in jeder Komponente mit einem Einzeiler abrufen:

TypeScript

```
import { create } from 'zustand';

// 1. Store definieren (ersetzt deine Klasse)
interface UserStore {
  username: string;
  setUsername: (name: string) => void;
}

const useUserStore = create<UserStore>((set) => ({
  username: 'Gast',
  setUsername: (name) => set({ username: name }),
}));

// 2. Überall in jeder Komponente nutzen
function Header() {
  const username = useUserStore((state) => state.username);
  return <h1>Hallo, {username}!</h1>;
}
```

#### Wann machen Klassen in React TS überhaupt noch Sinn?

Eigentlich nur noch für komplexe, reine Logik-Klassen, die **komplett unabhängig vom UI** laufen (z. B. eine eigene Game-Engine auf einem `<canvas>`, ein Audio-Synthesizer oder ein komplexer API-Client). Selbst dann legt man diese Instanz in React aber meistens in einen `useRef`, damit sie beim Neuladen der Komponente nicht versehentlich doppelt erstellt wird.

> ich nutzer in meinenm projekt kein react ich will weiterhin typescrpt NUR verwenden. ich frage nahc deiner hilfe nach einer einfachen möglichkeit states zu speichern auf dei man immer zugreifen kann innerhalb der app

Alles klar – wenn du **reines TypeScript (Vanilla TS)** ohne React oder andere Frameworks nutzt, sieht die Sache ganz anders aus!

In reinem TypeScript sind **Klasseninstanzen** (genauer gesagt das **Singleton-Pattern**) oder einfache **ES-Module** absolut legitim und der Standardweg. Du musst nichts "umbauen", wenn es für dich funktioniert – allerdings kannst du es wahrscheinlich deutlich schlanker und sicherer gestalten, je nachdem, ob dein UI automatisch auf Änderungen reagieren muss oder nicht.

Hier sind die drei besten Wege für globales State-Management in reinem TypeScript, sortiert von "super simpel" bis "reaktiv":

#### 1. Der einfachste Weg: Ein exportiertes Modul-Objekt (Kein `new`, keine Klasse nötig)

In TypeScript wird jedes Modul (jede `.ts`-Datei) beim Importieren **nur einmal ausgeführt und gecacht**. Das bedeutet: Ein einfaches Objekt, das du aus einer Datei exportierst, verhält sich automatisch wie ein globaler State, auf den du überall zugreifen kannst.

**`state.ts`**

TypeScript

```
// 1. Typen definieren
interface AppState {
  username: string;
  score: number;
  isLoggedIn: boolean;
}

// 2. Den State als einfaches Objekt exportieren
export const appState: AppState = {
  username: 'Gast',
  score: 0,
  isLoggedIn: false,
};

// Optional: Hilfsfunktionen zum Ändern
export function addScore(points: number) {
  appState.score += points;
}
```

**Überall in deiner App (`main.ts`, `game.ts`, etc.):**

TypeScript

```
import { appState, addScore } from './state';

appState.username = 'Max';
addScore(10);
console.log(appState.score); // 10 (überall in der App aktuell)
```

**Vorteil:** Null Boilerplate, kein `this`-Chaos, keine `getInstance()`-Methoden nötig.

#### 2. Deine Klassen-Idee, aber sauber: Das Singleton-Pattern

Wenn du Methoden und Daten gerne zusammen in einer Klasse kapselst (was bei komplexerer Logik sehr sauber ist), sorgt das **Singleton-Pattern** dafür, dass es garantiert nur **eine einzige Instanz** in der gesamten App gibt.

**`AppStore.ts`**

TypeScript

```
class AppStore {
  // Privates Feld hält die einzige Instanz
  private static instance: AppStore;

  // Deine States
  public username: string = 'Gast';
  public score: number = 0;

  // Privater Konstruktor verhindert "new AppStore()" von außen
  private constructor() {}

  // Globaler Zugriffspunkt
  public static getInstance(): AppStore {
    if (!AppStore.instance) {
      AppStore.instance = new AppStore();
    }
    return AppStore.instance;
  }

  public addScore(points: number): void {
    this.score += points;
  }
}

// Direkt die fertige Instanz exportieren -> noch einfacher beim Import!
export const store = AppStore.getInstance();
```

**Überall in deiner App:**

TypeScript

```
import { store } from './AppStore';

store.addScore(50);
console.log(store.score); // 50
```

#### 3. Wenn dein HTML/DOM automatisch auf Änderungen reagieren soll (Observer / Pub-Sub)

Das einzige Problem bei Variante 1 und 2: Wenn sich `store.score` ändert, weiß dein HTML (`<span id="score">0</span>`) nichts davon. Du müsstest das DOM jedes Mal manuell aktualisieren.

Mit einem kleinen **Listener-Pattern** (ca. 20 Zeilen Code) kannst du deinen State "reaktiv" machen – ähnlich wie `useState` in React, aber komplett in Vanilla TS:

**`reactiveState.ts`**

TypeScript

```
type Listener<T> = (state: T) => void;

export function createStore<T extends object>(initialState: T) {
  let state = { ...initialState };
  const listeners = new Set<Listener<T>>();

  return {
    // Aktuellen State lesen
    getState: (): T => state,

    // State ändern & alle Abonnenten benachrichtigen
    setState: (partial: Partial<T>): void => {
      state = { ...state, ...partial };
      listeners.forEach((listener) => listener(state));
    },

    // Auf Änderungen hören
    subscribe: (listener: Listener<T>): (() => void) => {
      listeners.add(listener);
      listener(state); // Initial einmal ausführen
      return () => listeners.delete(listener); // Unsubscribe-Funktion
    },
  };
}

// Deinen globalen Store erstellen:
export const appStore = createStore({
  count: 0,
  username: 'Gast',
});
```

**Nutzung im UI-Code:**

TypeScript

```
import { appStore } from './reactiveState';

const counterEl = document.getElementById('counter')!;
const buttonEl = document.getElementById('btn')!;

// UI aktualisiert sich ab jetzt JEDES MAL automatisch, wenn sich count ändert:
appStore.subscribe((state) => {
  counterEl.textContent = `Stand: ${state.count}`;
});

// Irgendwo anders in der App den State ändern:
buttonEl.addEventListener('click', () => {
  const current = appStore.getState().count;
  appStore.setState({ count: current + 1 });
});
```

#### Fazit für dein Projekt

- **Reine Datenablage** (z. B. Einstellungen, aktueller User, Spielstand im Hintergrund): Nimm **Variante 1** (einfaches exportiertes Objekt) – das ist deutlich einfacher als Klasseninstanzen.
- **Daten + komplexe Logik/Methoden** zusammen: Bleib bei deiner **Klasseninstanz (Variante 2)** und exportiere sie einmal zentral als `export const store = new MyStore()`.
- **UI soll sich bei Änderungen von selbst aktualisieren**: Nimm **Variante 3** (oder alternativ eine winzige Library wie `nanostores` – die wiegt unter 1 KB, braucht kein React und funktioniert exakt nach diesem Prinzip).

Wie möchtest du weitermachen?
