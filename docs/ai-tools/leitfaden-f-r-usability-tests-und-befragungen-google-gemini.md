---
schema_version: "1.0"
provider: "gemini"
title: "Leitfaden für Usability-Tests und Befragungen - Google Gemini"
url: "https://gemini.google.com/app/85aada05ee90e0b7?pli=1"
captured_at: "2026-11-20T14:34:26.265Z"
model: "Gemini"
message_count: "14"
extension_version: "0.2.2"
---

# Leitfaden für Usability-Tests und Befragungen - Google Gemini

> das ist eine definiton aus einem buch um Nutznungskontext besser zu verstehen:
>
> Definition 8–3 Usability-Test: Benutzer führen konkrete Aufgaben mit einem System durch, um herauszufinden, wie einfach und gut sie es bedienen können, um die Messung von Effektivität, Effizienz und Zufriedenstellung zu ermöglichen.
>
> - Definierte Rollen: Usability-Testteilnehmer, Moderator, Protokollant, Beobachter (8.4.2 Definition sagt ein Moderator kann 3 Rollen annehmen)
>
> Definition 8–5 Benutzerbefragung: Es werden Benutzer gezielt befragt, um ihre Meinungen, Erfahrungen und Einschätzungen zu einem System zu erfahren.
>
> mein ziel wäre nun usability tests zu machen und dazu benutzerbefragungen. Wie sieht sowas aus? Ich muss auch einen pre test machen im sicherzzugehen dass der Usability test gut ist und verständlich ist, und der teilnehemer keine probleme hat

Die Definitionen stammen offensichtlich aus der Literatur zum **CPUX-F** (Certified Professional for Usability and User Experience – Foundation Level) bzw. der **DIN EN ISO [redacted-phone]**.

Um beide Methoden (Usability-Test & Benutzerbefragung) inklusive Pre-Test sauber in der Praxis umzusetzen, kombiniert man sie meist in einer einzigen Sitzung (ca. 45–60 Minuten pro Person). Während der **Usability-Test** das _Verhalten_ beobachtet (Was tut der Nutzer?), erfasst die **Benutzerbefragung** die _Einstellung_ (Was denkt und fühlt der Nutzer?).

#### 1. Der Ablauf einer kombinierten Sitzung

Eine typische Test-Sitzung gliedert sich in fünf Phasen, in denen Test und Befragung nahtlos ineinander greifen:

| Phase | Dauer | Inhalt & Methode | Zweck |
| --- | --- | --- | --- |
| 1. Begrüßung & Intro | 5 Min. | Vorstellung, Einverständniserklärung (Datenschutz/Aufzeichnung), Erklärung des Ablaufs. | Vertrauen aufbauen; klarstellen: „Wir testen das System, nicht Sie.“ |
| 2. Vorab-Befragung | 5 Min. | Kurzes strukturiertes Interview zu Vorerfahrungen, technischer Affinität und Erwartungen. | Den Nutzungskontext des Teilnehmers einordnen. |
| 3. Usability-Test | 25–35 Min. | Bearbeitung von 3–5 konkreten Aufgaben mithilfe der Laut-Denken-Methode (Thinking Aloud). | Messung von Effektivität (Ziel erreicht?) und Effizienz (Zeit/Klicks). |
| 4. Abschluss-Befragung | 10 Min. | Standardisierter Fragebogen (z. B. SUS – System Usability Scale) + offene Nachfragen zu Problemen. | Messung der Zufriedenstellung und Einholen subjektiver Meinungen. |
| 5. Verabschiedung | 2 Min. | Dankeschön, ggf. Aufwandsentschädigung übergeben. | Positiver Abschluss. |

#### 2. Wie Aufgaben und Fragen konkret aussehen

**Beispiel für eine Usability-Test-Aufgabe (Szenario):**
Formuliere keine Klick-Anweisungen („Klicken Sie auf Menü X“), sondern ein realistisches Ziel ohne Lösungshinweise:

> > _„Stellen Sie sich vor, Sie möchten nächste Woche mit dem Zug von Köln nach Berlin fahren und benötigen ein Ticket für die 2. Klasse mit Sitzplatzreservierung. Bitte buchen Sie dieses Ticket über das System bis kurz vor den Bezahlvorgang.“_

**Beispiel für die anschließende Benutzerbefragung:**

- **Nach jeder Aufgabe (kurz):** _„Wie schwierig oder einfach fanden Sie diese Aufgabe auf einer Skala von 1 bis 5? Warum?“_
- **Am Ende (gesamt):**
  - Standardisierter Fragebogen wie der **SUS (10 Aussagen von „stimme gar nicht zu“ bis „stimme voll zu“)** für einen vergleichbaren Zahlenwert.
  - Offene Fragen: _„Was hat Ihnen besonders gut gefallen?“_, _„An welcher Stelle waren Sie unsicher, wie es weitergeht?“_

#### 3. Die Rollenverteilung (Bezug zu Definition [redacted-phone])

Wenn du allein oder in einem kleinen Team testest, übernimmt der Moderator oft mehrere Aufgaben gleichzeitig (die erwähnten 3 Rollen: **Moderator, Protokollant und Beobachter** in Personalunion):

- **Usability-Testteilnehmer:** Löst die Aufgaben und spricht Gedanken laut aus.
- **Moderator:** Führt durch die Sitzung, liest Aufgaben vor, hakt bei Unklarheiten neutral nach (_„Was erwarten Sie, wenn Sie hier klicken?“_), hilft aber **nicht** bei der Lösung.
- **Protokollant:** Notiert Zeit, Erfolg/Misserfolg (Effektivität/Effizienz), Zitate und aufgetretene Bedienprobleme.
- **Beobachter:** Sitzt still dabei (oder schaut per Stream zu) und achtet auf Mimik, Zögern oder Frustration. _(Tipp: Zeichne den Bildschirm und das Audio auf – so kannst du als Moderator das Protokoll im Nachgang vervollständigen, ohne während des Tests hektisch tippen zu müssen)._

#### 4. Der Pre-Test (Pilot-Test)

Ein Pre-Test ist Pflicht, bevor echte Testpersonen eingeladen werden. Du führst dafür den kompletten Ablauf **1–2 Mal mit einem Kollegen oder Bekannten** durch, der das System idealerweise noch nicht im Detail kennt.

**Worauf du beim Pre-Test achtest:**

- **Verständlichkeit der Aufgaben:** Versteht der Tester sofort, was gemeint ist, oder muss er nachfragen, was ein bestimmter Begriff in deiner Aufgabenstellung bedeutet?
- **Technik & Prototyp:** Funktioniert die Bildschirmaufnahme? Hängt der Prototyp an einer Stelle oder führen Klicks in eine Sackgasse?
- **Zeitmanagement:** Passt der Test in den geplanten Zeitrahmen (z. B. 45 Minuten), oder sind es zu viele Aufgaben?
- **Neutrale Moderation:** Ertappst du dich dabei, dem Teilnehmer unbewusst Tipps zu geben?

Um dir einen konkreten **Test-Leitfaden mit Aufgaben und Befragungsbogen** zu entwerfen: Was für ein System (z. B. Website, App, Software) möchtest du testen und wer ist deine Zielgruppe?

> kann ich diese drei rollen Moderator, Protokollant, Beobachter selber spielen?

Ja, das kannst du – und genau das meint deine Buch-Definition (8.4.2): In der Praxis übernimmt eine einzelne Person oft alle drei Rollen gleichzeitig, wenn kein ganzes UX-Team zur Verfügung steht.

Damit du dabei nicht überfordert wirst und keine wichtigen Beobachtungen verlierst, solltest du dich während des Tests auf das Wesentliche konzentrieren und den Rest durch geschickte Vorbereitung auslagern:

#### 1. Deine Hauptrolle während des Tests: Moderator & Beobachter

Während der Teilnehmer arbeitet, liegt dein Fokus zu 90 % darauf, das Gespräch zu führen (Moderator) und genau hinzuschauen, wo es hakt (Beobachter).

- **Wichtig:** Versuche nicht, währenddessen ganze Sätze mitzuschreiben. Wenn du auf deinen Block starrst, verpasst du die Mimik des Teilnehmers und er fühlt sich nicht betreut.

#### 2. So entlastest du dich als Protokollant

- **Bildschirm- und Audioaufnahme nutzen:** Mit dem Einverständnis des Teilnehmers zeichnest du den Bildschirm, den Ton (und idealerweise die Webcam für die Mimik) auf. So kannst du nach dem Test in Ruhe die exakten Zeiten messen (Effizienz) und Zitate herausschreiben.
- **Vorbereitete Checkliste:** Drucke dir ein Blatt mit den Aufgaben aus, auf dem du während des Tests nur noch **Kürzel** setzt:
  - **[✓]** Aufgabe gelöst / **[X]** abgebrochen / **[H]** Hilfe benötigt
  - **Striche** für Fehlversuche oder Zögern
  - **Zeitstempel** (z. B. _„Min 12:30 – sucht Filter“_), damit du die Stelle im Video später sofort wiederfindest.

#### 3. Ein typischer Stolperstein bei der Dreifach-Rolle

Wenn du alles allein machst, passiert es leicht, dass du aus Gewohnheit zu viel redest oder zu schnell hilfst, weil du gleichzeitig auf die Uhr und deine Notizen achtest. Nutze deinen **Pre-Test** gezielt dafür, dieses Multitasking einmal trocken zu üben.

Möchtest du mir verraten, was genau du testest (z. B. eine App, Website oder einen Prototyp)? Dann erstelle ich dir gerne eine solche **1-Seiten-Checkliste**, mit der du alle drei Rollen entspannt abdecken kannst.

> Macht es sinn einen usablibtiy test zu machen und dazu danach eine befragung

**Ja, absolut – das ist sogar der Goldstandard in der Praxis.** Beides zusammen abzudecken, sorgt dafür, dass du alle drei Säulen der Usability (Effektivität, Effizienz und Zufriedenstellung) sauber misst.

Beide Methoden decken jeweils blinde Flecken der anderen ab:

- **Der Usability-Test misst Verhalten (Objektivität):** Du siehst, ob der Nutzer das Ziel erreicht (**Effektivität**) und wie schnell oder umständlich er dabei vorgeht (**Effizienz**). Menschen sagen oft „Das war ganz einfach“, obwohl sie vorher drei Minuten lang verzweifelt nach dem richtigen Button gesucht haben.
- **Die Befragung danach misst Wahrnehmung (Subjektivität):** Du erfährst, wie sich der Nutzer gefühlt hat (**Zufriedenstellung**), _warum_ er an einer bestimmten Stelle falsch abgebogen ist und welche Erwartungen er eigentlich hatte.

Wenn du die Befragung **direkt im Anschluss** an den Test machst (solange die Eindrücke noch frisch sind), bekommst du das vollständige Bild: Du weißt nicht nur, _wo_ ein Problem auftritt (durch den Test), sondern auch, _wie sehr_ es den Nutzer stört und _warum_ er es nicht verstanden hat (durch die Befragung).

> Muss die befragung immer am ende sein, oder kann man zwischen den aufagebn direkt zu eine aufgabe eine befragung machen

**Beides geht – und in der Praxis kombiniert man beides sogar meistens.** Man unterscheidet hier zwischen **Post-Task-Fragen** (direkt nach jeder einzelnen Aufgabe) und **Post-Test-Fragen** (ganz am Ende der Sitzung).

#### 1. Befragung direkt nach jeder Aufgabe (Post-Task)

Das macht extrem viel Sinn, weil der Nutzer nach vier oder fünf Aufgaben oft schon wieder vergessen hat, was ihn bei Aufgabe 1 gestört hat. Direkt nach einer Aufgabe fragst du nur ganz kurz und gezielt:

- **Die 1-Klick-Skala (SEQ – Single Ease Question):** _„Wie schwierig oder einfach fanden Sie diese Aufgabe insgesamt?“_ (Skala von 1 = sehr schwierig bis 7 = sehr einfach).
- **Eine kurze Nachfrage:** _„Warum haben Sie diese Bewertung gegeben?“_ oder _„Mir ist aufgefallen, dass Sie bei [Schritt X] kurz gezögert haben – was ging Ihnen da durch den Kopf?“_

**Wichtig:** Halte diese Zwischenbefragung kurz (maximal 1–2 Minuten), damit der Nutzer im Arbeitsfluss bleibt und die Effizienzmessung der nächsten Aufgabe nicht verfälscht wird.

#### 2. Befragung ganz am Ende (Post-Test)

Die große Abschlussbefragung ersetzt du dadurch nicht, sondern ergänzt sie. Am Ende geht es nicht mehr um einzelne Klicks, sondern um den **Gesamteindruck** des Systems:

- Hier passt der standardisierte Fragebogen (z. B. **SUS**) für die Gesamtzufriedenheit.
- Hier stellst du übergreifende Fragen wie: _„Wie passt das System in Ihren Arbeitsalltag?“_, _„Was hat Ihnen im Vergleich zu anderen Lösungen gefehlt?“_ oder _„Würden Sie das System weiterempfehlen?“_

#### Wann du auf Zwischenfragen verzichten solltest

Wenn du **reine Zeitmessungen (Effizienz)** unter realistischen Bedingungen durchführen willst (z. B. weil Mitarbeiter eine Aufgabe später unter Zeitdruck im Akkord erledigen müssen), unterbrichst du den Ablauf nicht. Dann lässt du alle Aufgaben am Stück durchlaufen und besprichst Auffälligkeiten erst danach anhand der Videoaufzeichnung (sog. _Retrospective Thinking Aloud_).

> mit welchen tools kann man umfragen bauen. mein erster anhaltspunkt wäre microsoft forms?

**Microsoft Forms** ist tatsächlich ein hervorragender und völlig ausreichender Startpunkt – besonders wenn du ohnehin schon mit Microsoft 365 arbeitest, keine extra Kosten verursachen willst und einen unkomplizierten Fragebogen für die Abschlussbefragung (z. B. SUS-Skala und offene Fragen) brauchst.

Je nachdem, wie du die Befragung in deinen Usability-Test einbaust (moderiert vs. unmoderiert), gibt es noch ein paar Alternativen:

#### 1. Klassische Umfrage-Tools (für deine Abschlussbefragung)

Diese Tools nutzt du, indem du dem Teilnehmer am Ende des Tests (oder zwischen den Aufgaben) kurz einen Link schickst oder ihm das Tablet/den Laptop rüberschiebst:

- **Microsoft Forms:** Sehr schnell eingerichtet, gute Darstellung von Likert-Skalen (z. B. „Stimme gar nicht zu“ bis „Stimme voll zu“) und direkter Excel-Export für deine Auswertung. _Nachteil:_ Design ist eher schlicht und Verzweigungslogiken sind begrenzt.
- **Google Forms:** Ähnlich schnell und kostenlos, allerdings im geschäftlichen/deutschen Umfeld wegen DSGVO-Vorgaben oft schwieriger freizugeben als Microsoft Forms.
- **Tally.so / Typeform:** Sehen deutlich moderner und freundlicher aus als Microsoft Forms. **Tally** hat einen extrem großzügigen kostenlosen Tarif (unbegrenzte Fragen/Antworten, Verzweigungen) und fühlt sich beim Ausfüllen an wie ein modernes Dokument.
- **LimeSurvey / SoSci Survey:** Die Klassiker, wenn du im akademischen Bereich (z. B. Bachelor-/Masterarbeit) arbeitest oder höchste Anforderungen an Datenschutz und komplexe Fragebogen-Logik hast.

#### 2. Spezialisierte UX-Testing-Tools (wenn Test + Umfrage in einem laufen sollen)

Falls du die Tests nicht nur live begleitest, sondern auch **unmoderiert** (Teilnehmer testen allein von zu Hause) durchführen willst, verbinden diese Tools die Aufgabenstellung direkt mit den Fragen danach:

- **Maze** oder **Useberry:** Du lädst deinen Prototyp (z. B. aus Figma) hoch, definierst die Aufgaben und baust direkt nach jeder Aufgabe deine SEQ-Skala und am Ende den SUS-Fragebogen ein. Das Tool misst automatisch Klickpfade, Zeit und Abbruchraten.
- **Lookback / UserTesting:** Eher für professionelle UX-Teams (teurer), zeichnen aber Gesicht, Bildschirm und Antworten in einem System auf.

#### Meine Empfehlung für dein Setup

Wenn du **moderierte Tests** durchführst (du bist live dabei, per Teams/Zoom oder vor Ort):
Bleib bei **Microsoft Forms**. Bau dir dort einen kurzen Bogen für das Ende der Sitzung (z. B. 10 SUS-Fragen + 3 offene Fragen) und notiere dir die kurzen Antworten zwischen den Aufgaben (SEQ-Wert 1–7) einfach direkt in deinem eigenen Moderations-Protokoll – so muss der Teilnehmer nicht ständig zwischen Test-System und Umfrage-Tab hin- und herspringen.

> kann man in microsoft forms usability test erstellen kombiniert mit befragung

**Ja, das geht problemlos – allerdings mit einer wichtigen Einschränkung:** Microsoft Forms kann keine Klickpfade, Mausbewegungen oder Bearbeitungszeiten im getesteten System aufzeichnen. Es dient hier als **digitaler Leitfaden**, der den Teilnehmer Schritt für Schritt durch die Aufgaben führt und direkt danach die Fragen stellt.

Für **unmoderierte Tests** (der Teilnehmer testet allein am eigenen Rechner mit zwei nebeneinanderliegenden Browser-Tabs) oder als **strukturiertes Begleitformular** funktioniert das sogar erstaunlich gut.

#### So baust du den kombinierten Test in Microsoft Forms auf

Nutze in Microsoft Forms unbedingt die Funktion **„Abschnitte“** (_Neu hinzufügen -> Weitere Fragetypen -> Abschnitt_), damit der Teilnehmer nicht alle Aufgaben auf einmal sieht, sondern eine Aufgabe erst abschließt, bevor er die nächste liest.

| Abschnitt in MS Forms | Inhalt & Fragetyp | Funktion im Test |
| --- | --- | --- |
| Abschnitt 1: Intro | Begrüßung, Link zum Testsystem (in der Abschnittsbeschreibung) + kurze Vorab-Fragen (Auswahl/Text). | Einstieg, Einverständnis & Nutzungskontext abfragen. |
| Abschnitt 2: Aufgabe 1 | Aufgabenstellung als Text in der Abschnittsbeschreibung.Frage 1 (Auswahl): „Konnten Sie die Aufgabe lösen?“ (Ja / Teilweise / Nein)Frage 2 (Likert/Bewertung): „Wie einfach fanden Sie diese Aufgabe?“ (1–7 SEQ)Frage 3 (Text): „Was fiel Ihnen schwer oder war unklar?“ | Steuert den Ablauf und misst Effektivität (selbstberichtet) + Post-Task-Zufriedenheit. |
| Abschnitt 3: Aufgabe 2 | Nächste Aufgabe + dieselben 3 Post-Task-Fragen. | Wiederholt sich für jede weitere Aufgabe (ideal: 3–5 Aufgaben). |
| Abschnitt 4: Abschluss | Likert-Frage: Die 10 Aussagen der System Usability Scale (SUS).Text-Fragen: „Was hat Ihnen am besten gefehlt / gefallen?“ | Misst die gesamte Zufriedenstellung (Post-Test-Befragung). |

#### Wichtige Tipps für die Umsetzung in MS Forms

- **Klickbare Links einfügen:** Wenn du den Link zu deinem Prototyp oder deiner Website in die **Abschnittsbeschreibung** (Untertitel) schreibst, macht Microsoft Forms ihn automatisch anklickbar. Schreibe dazu: _„Bitte öffnen Sie diesen Link in einem neuen Tab, damit dieses Formular geöffnet bleibt.“_
- **Ergebnis-Beweis abfragen (Trick für Effektivität):** Da du bei einem reinen Forms-Test nicht siehst, ob der Teilnehmer die Aufgabe _wirklich_ gelöst hat oder es nur behauptet, baue eine Kontrollfrage ein – z. B.: _„Wie lautet der Preis des günstigsten Tickets, das Sie gefunden haben?“_ oder _„Welcher Code wird auf der Bestätigungsseite angezeigt?“_
- **Zeitstempel aus Excel nutzen:** Microsoft Forms speichert automatisch, wann das Formular gestartet und wann es abgeschickt wurde. Du siehst im Excel-Export also zumindest die **Gesamtdauer** für den kompletten Test (wenn auch nicht pro einzelner Aufgabe).

#### Wann MS Forms an seine Grenzen stößt

Wenn du **genau beobachten** willst, _wo_ der Nutzer falsch klickt oder zögert (für echte Effizienz-Messungen), reicht Forms allein nicht aus. In dem Fall führst du den Test live per **Microsoft Teams** durch (Teilnehmer teilt seinen Bildschirm) und nutzt das Forms-Formular parallel als roten Faden.

> welche fragen sind relevent bei einem pre test

Beim Pre-Test (Pilot-Test) wechselt deine Perspektive: Es geht noch **nicht** darum, wie gut das System (die Website/App) ist, sondern **wie gut dein Test-Setup, deine Aufgaben und dein Fragebogen** funktionieren.

Du stellst deinem Pre-Test-Teilnehmer deshalb im Anschluss (oder nach jedem Abschnitt) gezielte **Meta-Fragen** über den Test selbst.

#### 1. Fragen zur Verständlichkeit der Aufgaben (Szenarien)

Hier prüfst du, ob deine Formulierungen eindeutig sind und keine ungewollten Lösungshinweise enthalten:

- _„War bei jeder Aufgabe sofort klar, was dein Ziel ist und wann die Aufgabe als erledigt gilt?“_
- _„Gab es Wörter oder Begriffe in den Aufgabenstellungen, die du nicht verstanden hast oder die dich verwirrt haben?“_
- _„Hatte eine Aufgabenstellung schon zu viel verraten (z. B. genau dieselben Wörter benutzt wie die Buttons im System)?“_
- _„Wirkten die beschriebenen Szenarien für dich realistisch und nachvollziehbar?“_

#### 2. Fragen zum Fragebogen (z. B. in Microsoft Forms)

Damit im echten Test niemand an missverständlichen Antwortskalen scheitert:

- _„Waren alle Fragen und Antwortmöglichkeiten (Skalen) eindeutig verständlich?“_
- _„Hat dir bei irgendeiner Auswahlfrage eine passende Antwortoption gefehlt (z. B. ‚Weiß nicht‘ oder ‚Trifft nicht zu‘)?“_
- _„Fandest du den Wechsel zwischen dem Testsystem und dem Umfrage-Tab umständlich oder verwirrend?“_
- _„Hatten die Fragen eine logische Reihenfolge oder kam dir etwas doppelt vor?“_

#### 3. Fragen zu Umfang, Tempo und Belastung

Ein zu langer Test führt dazu, dass echte Teilnehmer am Ende nur noch lustlos durchklicken:

- _„Wie fandest du die Gesamtlänge des Tests? Wurde es gegen Ende anstrengend oder zäh?“_
- _„Hättest du dir an irgendeiner Stelle mehr Erklärungen oder eine kurze Pause gewünscht?“_
- _„War die Anzahl der Aufgaben (z. B. 4 Stück) angemessen?“_

#### 4. Fragen zur Technik und zu deinem Ablauf (Selbst-Check)

- _„Haben alle Links, Berechtigungen (z. B. MS Forms, Prototyp) und die Bildschirmübertragung ohne Hänger funktioniert?“_
- _„Habe ich als Moderator neutral gewirkt, oder hattest du das Gefühl, ich dränge dich in eine bestimmte Richtung?“_ _(Nur relevant, wenn du moderierst)_

#### Dein eigener Beobachtungs-Check während des Pre-Tests

Neben den Fragen an den Tester solltest du für dich selbst drei Dinge abhaken:

1. **Zeit stoppen:** Dauert der Pre-Test 55 Minuten, obwohl du nur 45 Minuten eingeplant hast? Dann musst du 1 Aufgabe streichen.
2. **Sackgassen finden:** Ist der Pre-Tester im System an einer Stelle gelandet, die noch gar nicht fertig entwickelt ist (z. B. toter Link im Prototyp)?
3. **Daten-Export prüfen:** Schau dir direkt nach dem Pre-Test den Excel-Export in Microsoft Forms an – kommen alle Werte so an, wie du sie später auswerten möchtest?

Soll ich dir für deine Vorbereitung noch etwas zusammenstellen?
