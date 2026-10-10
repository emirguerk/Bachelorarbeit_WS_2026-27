## Pre-Test Usability-Testplan Sekundäre Benutzer

**Zeitplan:** 05.10.2026 - 11.10.2026 <br>
**Ziel:** Überprüfung des Testdesigns und der Aufgaben <br>
**Benutzergruppe:** Sekundäre Benutzer <br>
**Anzahl an Personen:** 1 <br>

### Repository Entwicklung

#### Repository einrichten

**Aufgabenbeschreibung:** <br>
Öffne das GitHub-Repository [https://github.com/emirguerk/Praxisprojekt_SO_2026](https://github.com/emirguerk/Praxisprojekt_SO_2026), klone es auf deinen lokalen Rechner und öffne das Projekt in deiner bevorzugten Entwicklungsumgebung.
Auf dem Branch: [Usability-Test](https://github.com/emirguerk/Praxisprojekt_SO_2026/tree/Usability-Test) wird der Test fortgeführt. Bitte wechsel auf diesen Branch.

**Erwartetes Ergebnis:** <br>
Das Repository ist lokal vorhanden und fehlerfrei im Code-Editor geöffnet.

**Klonen:** Wie einfach ließ sich das Repository finden und lokal aufsetzen?
* (1 = sehr schwer ... 5 = sehr einfach)

#### Starten & Debuggen

**Aufgabenbeschreibung:** <br>
Richte das Projekt anhand der Installationsanleitung in der README.md lokal ein und versuche einmal das Projekt zu debuggen.

**Erwartetes Ergebnis:** <br>
Das Add-in läuft lokal, wird fehlerfrei in Word Online geladen und ist sichtbar.

**Debuggen:** Wie verständlich war die README.md beim Einrichten der lokalen Umgebung?
* (1 = sehr unverständlich ... 5 = sehr verständlich)

**Sideloading:** Wie einfach ließ sich das Add-in lokal in Word Online laden und starten?
* (1 = sehr schwer ... 5 = sehr einfach)

#### Bug & Fixes

**Aufgabenbeschreibung:** <br>
In der Benutzeroberfläche des Add-ins wird beim Laden ein Text "Loading" mit Punkten angezeigt (z. B. ., .., ...). Aktuell wächst die Anzahl auf bis zu 6 Punkte an, was visuell zu lang ist. Passe die Logik so an, dass maximal 3 Punkte angezeigt werden.

**Erwartetes Ergebnis:** <br>
Die Lade-Animation wird korrekt angezeigt und zeigt zu keinem Zeitpunkt mehr als 3 Punkte an.

**Aufgabenbeschreibung:** <br>
Es liegt in der visuellen Darstellung ein Fehler vor: Wenn der Nutzer im Add-in auf "Weiter" klickt und den letzten Schritt ("Diagramm einfügen") erreicht, springt die Statusleiste (Progress Bar) fälschlicherweise auf 0 % zurück. Behebe den Fehler im Code so, dass die Statusleiste im finalen Einfügen-Schritt vollständig gefüllt ist (100 %).

**Erwartetes Ergebnis:** <br>
Die Statusleiste zeigt im Einfügen-Workflow einen gefüllten Ladebalken von 100 % an und springt nicht mehr auf 0 % zurück.

**Orientierung:** Wie einfach war es, die relevanten Stellen im Projektordner zu lokalisieren?
* (1 = Sehr schwer ... 5 = Sehr leicht)

**Verständlichkeit:** Wie gut war der Quellcode strukturiert, um die Logik-Fehler schnell zu verstehen und zu beheben?
* (1 = sehr schwer ... 5 = sehr gut)

#### Offene Fragen

* Fehlt dir etwas um die Code-Struktur besser zu verstehen?
* Hast du weitere Anmerkungen oder Vorschläge?