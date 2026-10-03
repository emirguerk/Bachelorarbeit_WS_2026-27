## Pre-Test Usability-Testplan Primäre Benutzer

**Zeitplan:** 05.10.2026 - 11.10.2026 <br>
**Ziel:** Überprüfung des Testdesigns und der Aufgaben <br>
**Benutzergruppe:** Primäre Benutzer <br>
**Anzahl an Personen:** 1 <br>

### Workaround – Excel Online vs Add-in

**Testfall:** Diagramm erstellen

#### Excel Online:

**Aufgabenbeschreibung:** <br>
Öffne Excel Online und erstelle ein Balkendiagramm mit folgenden Verkaufsdaten:
* Q1: 100
* Q2: 150
* Q3: 120
* Q4: 200

**Erwartetes Ergebnis:** <br>
Ein Balkendiagramm in Excel Online, das die Daten für Q1 bis Q4 korrekt anzeigt. Das Diagramm muss noch nicht in das Word Dokument eingefügt werden.

#### Add-in:

**Aufgabenbeschreibung:** <br>
Öffne das Add-in MyCustomCharts in Word Online und erstelle ein neues Balkendiagramm mit folgenden Verkaufsdaten:
* Q1: 100
* Q2: 150
* Q3: 120
* Q4: 200

**Erwartetes Ergebnis:** <br>
Im Add-in ist ein Balkendiagramm mit den Werten für Q1 bis Q4 erfolgreich erstellt und sichtbar. Das Diagramm muss noch nicht in das Word Dokument eingefügt werden.

**Einfachheit der Aufgabenstellung:** Wie einfach war es, das Diagramm zu erstellen?
* Excel Online: (1 = sehr schwer ... 5 = sehr leicht)
* Add-in: (1 = sehr schwer ... 5 = sehr leicht)

**Echtzeit-Vorschau:** Wie hilfreich war es für dich, das Diagramm bereits während der Dateneingabe zu sehen?
* Excel Online _(ohne Vorschau während der Eingabe)_: (1 = gar nicht hilfreich ... 5 = sehr hilfreich)
* Add-in _(mit Vorschau während der Eingabe)_: (1 = gar nicht hilfreich ... 5 = sehr hilfreich)

---

#### Fehler und Rückmeldung:

**Aufgabenbeschreibung:** <br>
Betrachte die folgenden zwei Screenshots von einer fehlerhaften Dateneingabe. Was ist in Screenshot A/B falsch und wie löst man diesen Fehler?

Lösung anzeigen:
Screenshot A (Excel Online) zeigt ein Excel-Blatt mit "ABC" bei Q2. Das Diagramm ignoriert Q2 einfach oder zeigt eine Lücke, ohne Text-Warnung. Screenshot B (Add-in) zeigt das Add-in-Eingabefeld mit "ABC" bei Q2 und einer sichtbaren Warnung/Fehlermeldung.

**Verständlichkeit der Rückmeldung und Fehler:** Wie hilfreich ist die Darstellung des Systems, um zu verstehen, was korrigiert werden muss?
* Excel Online: (1 = gar nicht hilfreich ... 5 = sehr hilfreich)
* Add-in: (1 = gar nicht hilfreich ... 5 = sehr hilfreich)

---

**Testfall:** Diagramm Vorschau <br>

#### Excel Online:

**Aufgabenbeschreibung:** <br>
Passe das erstellte Diagramm in Excel Online wie folgt an:
* Ergänze den Titel: **Quartalsverkäufe**
* Ändere die Ausrichtung des Diagramms **von vertikal auf horizontal**.

**Erwartetes Ergebnis:** <br>
Das Diagramm in Excel Online ist horizontal ausgerichtet und enthält den korrekten Titel.

#### Add-in:

**Aufgabenbeschreibung:** <br>
Passe das erstelle Diagramm im Add-in wie folgt an:
* Ergänze den Titel: Quartalsverkäufe
* Ändere die Ausrichtung des Diagramms von vertikal auf horizontal.

**Erwartetes Ergebnis:** <br>
Im Add-in wird das Diagramm in horizontaler Ausrichtung mit dem Titel "Quartalsverkäufe" korrekt angezeigt.

**Bearbeitungs-Optionen:** Wie einfach war es, die Einstellungen für Titel, Beschreibung und Ausrichtung zu finden?
* Excel Online: (1 = Sehr schwer zu finden ... 5 = Sehr leicht zu finden)
* Add-in: (1 = Sehr schwer zu finden ... 5 = Sehr leicht zu finden)

---

**Testfall:** Diagramm Einfügen <br>

#### Excel Online:

**Aufgabenbeschreibung:** <br>
Füge das in Excel Online erstellte und formatierte Diagramm in ein leeres Word Online-Dokument als Bild ein. Ändere auch die Größe des Diagramms im Word-Dokument und füge den Alt-Text "Quartalsverkäufe Q1–Q4" hinzu.

**Erwartetes Ergebnis:** <br>
Das horizontale Balkendiagramm ist erfolgreich im Word Online-Dokument eingefügt und sichtbar. Die angepasste Größe und der Alt-Text sind korrekt gesetzt.

#### Add-in:

**Aufgabenbeschreibung:** <br>
Füge das im Add-in fertig formatierte Diagramm in das Word Online-Dokument ein. Ändere auch die Größe des Diagramms im Word-Dokument und füge den Alt-Text "Quartalsverkäufe Q1–Q4" hinzu.

**Erwartetes Ergebnis:** <br>
Das horizontale Balkendiagramm ist erfolgreich im Word Online-Dokument eingefügt und sichtbar. Die angepasste Größe und der Alt-Text sind korrekt gesetzt.

**Aufwand beim Einfügen:** Wie einfach war es, das Diagramm in das Word Online-Dokument einzufügen?
* Excel Online: (1 = sehr schwer ... 5 = sehr einfach)
* Add-in: (1 = sehr schwer ... 5 = sehr einfach)

---

#### 10 min Pause

---

**Testfall:** Diagramm Aktualisieren <br>

#### Excel Online:

**Aufgabenbeschreibung:** <br>
Aktualisiere das bestehende Diagramm in Word Online mit folgenden Anpassungen über Excel Online:
* Passe die Verkaufsdaten an: **Q1 = 120, Q2 = 180, Q3 = 140, Q4 = 220**
* Ändere den Diagrammtyp von Balkendiagramm zu **Liniendiagramm**
* Ersetze das alte Balkendiagramm im Word-Dokument durch das aktualisierte Liniendiagramm
* Achte darauf, dass die zuvor eingestellte Größe und der Alt-Text im Word-Dokument erhalten bleiben.

**Erwartetes Ergebnis:** <br>
Im Word Online-Dokument wurde das alte Balkendiagramm durch das neue Liniendiagramm mit den geänderten Werten (120, 180, 140, 220) ersetzt. Titel ("Quartalsverkäufe") ist weiterhin vorhanden. Die angepasste Größe und der Alt-Text sind erhalten geblieben.

#### Add-in:

**Aufgabenbeschreibung:** <br>
Aktualisiere das bestehende Diagramm im Word Online-Dokument mithilfe des Add-ins wie folgt:
* Passe die Verkaufsdaten an: **Q1 = 120, Q2 = 180, Q3 = 140, Q4 = 220**
* Ändere den Diagrammtyp von Balkendiagramm zu **Liniendiagramm**
* Übernahme die Änderungen, sodass das Diagramm im Word-Dokument aktualisiert wird.
* Achte darauf, dass die zuvor eingestellte Größe und der Alt-Text im Word-Dokument erhalten bleiben.

**Erwartetes Ergebnis:** <br>
Das bestehende Diagramm im Word Online-Dokument wurde durch das neue Liniendiagramm mit den aktualisierten Werten ersetzt. Titel ("Quartalsverkäufe") bleibt weiterhin erhalten. Die angepasste Größe und der Alt-Text sind erhalten geblieben.

**Auffindbarkeit & Bearbeitung:** Wie einfach war es, das bestehende Diagramm für die Bearbeitung zu finden und anzufangen zu bearbeiten?
* Excel Online (Excel-Datei suchen & Diagramm finden): (1 = sehr schwer ... 5 = sehr einfach)
* Add-in (Direkt in Word Online aufrufen): (1 = sehr schwer ... 5 = sehr einfach)

**Wechsel des Diagramm-Typs:** Wie einfach war der Wechsel des Diagramm-Typs zu finden und durchzuführen?
* Excel Online: (1 = sehr schwer ... 5 = sehr einfach)
* Add-in: (1 = sehr schwer ... 5 = sehr einfach)

**Zusatzfrage:** Würdest du dir bei der Diagramm-Auswahl im Add-in zusätzlich Icons (wie in Excel) wünschen? <br>
[ ] Nein, reiner Text reicht vollkommen aus <br>
[ ] Ja, kleine Symbole zusätzlich zum Text wären hilfreich <br>
[ ] Ja, eine reine Symbol-Auswahl (wie in Excel) wäre besser <br>

**Aufwand:** Wie bewertest du den Aufwand, um die neuen Daten und den neuen Typ im Word-Dokument zu aktualisieren?
* Excel Online (neues Kopieren & manuell Ersetzen in Word): (1 = sehr hoher Aufwand ... 5 = sehr geringer Aufwand)
* Add-in (Direktes Aktualisieren per Klick): (1 = sehr hoher Aufwand ... 5 = sehr geringer Aufwand)

**Bild-Eigenschaften:** Wie einfach war es, dass Größe und Alt-Text nach dem Aktualisieren im Dokument erhalten blieben?
* Excel Online: (1 = Sehr schwer ... 5 = Sehr einfach)
* Add-in: (1 = Sehr schwer ... 5 = Sehr einfach)

#### Offene Fragen

Bitte vergleiche beide Workflows im Gesamteindruck:

**Effizienz:** Wie effizient bewertest du den gesamten Arbeitsablauf?
* Excel-Workaround: (1 = sehr zeitaufwendig ... 5 = sehr effizient)
* Add-in Workflow: (1 = sehr zeitaufwendig ... 5 = sehr effizient)

**Zufriedenstellung:** Wie zufrieden bist du insgesamt mit der Handhabung der Werkzeuge?
* Excel-Workaround: (1 = Sehr unzufrieden ... 5 = Sehr zufrieden)
* Add-in Workflow: (1 = Sehr unzufrieden ... 5 = Sehr zufrieden)

**User Experience:** Wie fühlte sich die Nutzung im Arbeitsalltag an?
* Excel-Workaround: (1 = sehr kompliziert ... 5 = sehr einfach)
* Add-in Workflow: (1 = sehr kompliziert ... 5 = Sehr einfach)

* Was würdest du gerne ändern oder verbessern?
* Welche Funktion wünscht du dir am meisten?
