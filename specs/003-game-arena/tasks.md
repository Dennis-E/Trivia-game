# Tasks: Best game ever – Spielarena

**Input**: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md), [data-model.md](data-model.md), [UI-Vertrag](contracts/ui.md)

**Tests**: Die Spezifikation und der Plan verlangen messbare Browserprüfungen und gezielte Regressionen. Bei neuem Verhalten Tests nach Möglichkeit vor der Umsetzung schreiben; keine neue Testbibliothek ohne tatsächlichen Bedarf installieren.

**Format**: `[ID] [P?] [Story] Beschreibung mit Pfad`; `[P]` bedeutet unabhängige Dateien und keine gegenseitige Voraussetzung.

## Phase 1: Setup

**Ziel**: Vorhandene Befehle und Ausgangszustand überprüfen.

- [X] T001 Vor Änderungen `npm test` und `npm run build` aus `package.json` ausführen und Vorfehler festhalten; bestehende Abhängigkeiten und fremde Änderungen unverändert lassen.

## Phase 2: Foundational

**Ziel**: Gemeinsamen Arenarahmen, Größenprüfung und stabile Parteifarben vorbereiten.

- [X] T002 [P] In `src/ui/arena.ts` einen gemeinsamen Arenarahmen mit zentralem Vollbildsymbol, zugänglicher EN/LV-Bezeichnung, Status bei externem Vollbildende und sichtbaren zweisprachigen Fehlern schaffen; bei Unterschreitung „Breite mindestens 1280, Höhe mindestens 720 CSS-Pixel und Breite größer als Höhe“ einen zweisprachigen Hinweis statt bedienbarer Spielinhalte anzeigen, ohne deren DOM-Zustand zu zerstören.
- [X] T003 [P] In `src/ui/colors.ts` die bisherige Palette aus `src/ui/game.ts` gemeinsam verfügbar machen und Farb-IDs 0–9 sowie ergänzende Parteiidentität für Aufstellung und Spiel konsistent abbilden.
- [X] T004 Nach T002 in `src/style.css` Arenarahmen, Hintergrund, Symbol oben rechts, sichtbaren Fokus und den Größenhinweis gestalten; sichtbare Spieltexte einschließlich EN/LV und Namen dürfen nicht unter 14 CSS-Pixel fallen.
- [X] T005 Nach T002–T004 `src/main.ts`, `src/ui/setup.ts`, `src/ui/game.ts` und `index.html` in denselben Rahmen integrieren; Start, Wiederaufnahme, Fehler, Einrichtung und Spiel erhalten Vollbild ohne doppelte Listener, und Größenwechsel erhält Eingaben, Teamverteilung, Popup und Spielstand.
- [ ] T006 Nach T005 gemäß `specs/003-game-arena/quickstart.md` Vollbild auf vorhandenen Ansichten, externe Beendigung, Verweigerung und Wechsel 1280×720 / 1279×720 / 1280×719 / Hochformat im Browser prüfen; einen isolierten Ursprung verwenden.

## Phase 3: User Story 1 – Spielmodus direkt wählen (P1)

**Ziel**: Einzelspiel oder zulässige Teams mit einem Klick auswählen.

**Independent Test**: Für 2, 7 und 10 Personen die verfügbaren Schaltflächen und den direkten Übergang zur Aufstellung prüfen.

- [X] T007 [US1] In `src/ui/setup.ts` aus `validTeamCounts` unmittelbare Schaltflächen für Einzelspiel und zulässige 2–5 Teams erzeugen; Auswahl erstellt genau eine Aufstellung. „Choose how to play“, Regelhinweis, „Players“ und zusätzliche Bestätigung samt lettischen Fassungen entfernen.
- [ ] T008 [US1] Gemäß `specs/003-game-arena/quickstart.md` im Browser für jede Anzahl 2–10 die angebotenen Modi, Einzelklick-Übergang, Tastatur-/Touch-Bedienung und das Fehlen der entfernten Texte prüfen.

## Phase 4: User Story 2 – Teams in der Arena benennen (P1)

**Ziel**: Einzelne Personen und Teams farblich erkennbar, mit gültigen Namen und vollständig sichtbarer Aufstellung präsentieren.

**Independent Test**: Sieben Personen / drei Teams zeigen 3/2/2-Mitglieder; bei 2–10 Personen bleiben Avatar, Name, Teamzuordnung und Kreis bei 1280×720 sichtbar.

- [X] T009 [P] [US2] In `tests/setup.test.js` gezielte zunächst fehlschlagende Fälle für neue Personen- und Teamnamengrenzen ergänzen: „nichtleer“, maximal zulässiger Name, Überschreitung und lettische Zeichen; Ausgangswert „16 UTF-16-Codeeinheiten“ ist vorläufig und wird nach T021 an das gemessene Endlimit angepasst.
- [X] T010 [US2] In `src/game/setup.ts` gemeinsame Prüfungen für neue Personen- und Teamnamen ergänzen: „bei Eingabe und Start auf das für die Arena geprüfte Limit und die verfügbare Textbreite geprüft“, „bei Überschreitung zweisprachiger Hinweis statt stiller Änderung“; zunächst 16 UTF-16-Codeeinheiten als prüfbaren Entwurfswert verwenden und Breitenprüfung an die UI anbinden.
- [X] T011 [US2] Nach T007 und T010 in `src/ui/setup.ts` Personen- und Teamnamen bei Eingabe, Einfügen und Start validieren; den Namen nicht stillschweigend abschneiden, leere Teamnamen zurückweisen und gültige Standardnamen beibehalten.
- [X] T012 [US2] Nach T003 und T011 in `src/ui/setup.ts` und `src/style.css` alle Personen einzeln mit großem Avatar, kleinerem zugehörigem Namen und Farb-/Nummernzuordnung in einer vollständig sichtbaren kreisförmigen Arena darstellen; in der Mitte „Name your team“ mit lettischer Fassung und editierbare Teamnamen zeigen; „Settings“ und „Shuffle teams“ entfernen.
- [X] T013 [US2] Nach T012 die in `src/ui/setup.ts` sichtbaren Farb-IDs nach endgültiger ausgeloster Reihenfolge setzen und in `src/ui/game.ts` die gemeinsame Palette verwenden; „Parteiindex und Farb-ID stimmen bei neu erstellten Partien überein; eine bestehende gespeicherte Farb-ID bleibt maßgeblich“.
- [X] T014 [US2] Gemäß `specs/003-game-arena/quickstart.md` 2–10 Personen, 7/3-Teamverteilung, eindeutige Mitglieder, editierbare und leere Namen, vorläufige Namensgrenzen, Farbidentität und Größenwechsel während der Einrichtung im Browser prüfen.

## Phase 5: User Story 3 – Ohne Scrollen in der Spielarena spielen (P1)

**Ziel**: Alle Ansichten passen mit 14 px Mindestschrift und vollständigen Inhalten in die unterstützte Arena; Wandpositionen zeigen Sterne.

**Independent Test**: Einrichtung, Wand, alle Kartenphasen, Endstand und Wiederaufnahme bei 1280×720 ohne Überlauf prüfen; alle fünf Schwierigkeitsstufen und Vollbild testen.

- [X] T015 [US3] Nach T012 und T013 `src/style.css`, `src/ui/setup.ts` und `src/ui/game.ts` für 1280×720 und größere Querformatansichten neu layouten: 2–10 Personen, Punkte, 6×5-Wand und zentraler Zehn-Feld-Ring ohne verdeckte Inhalte, Überlappungen oder horizontales/vertikales Scrollen; mindestens 14 CSS-Pixel für sichtbare Spieltexte beibehalten.
- [X] T016 [US3] In `src/ui/game.ts` für alle 30 Wandpositionen fünf Sterne mit eins bis fünf gefüllten Sternen nach Index in `content.difficulties` zeigen; verbrauchte Positionen behalten Sterne, sind zusätzlich als gespielt erkennbar und nicht auswählbar; zugängliche Namen nennen Kategorie und Stufe.
- [X] T017 [US3] In `src/ui/game.ts` den Hinweis zur ausstehenden Inhaltsprüfung aus der Spieloberfläche entfernen, ohne die bestehende Warnung in `README.md` zu entfernen.
- [X] T018 [US3] Nach T015–T017 gemäß `specs/003-game-arena/quickstart.md` jede der 58 Original- und Alternativkarten bei 1280×720 mit maximalen Namen durchmessen: alle Hinweise, jede aufgedeckte Lösung mit Varianten/Quelle und vollständig bewertete Karte; Überläufe, sichtbare Textgrenzen, Überlappungen und Schriftgrößen erfassen, um tatsächlich zu lange Inhalte zu identifizieren.
- [X] T019 [US3] Nach T018 nur bei nachgewiesenem Platzbedarf Texte in `src/content/catalog.ts` und `src/content/imported.ts` in beiden Sprachen sinnwahrend kürzen; „korrekte Lösungen, Varianten, Quellen, Karten- und Feld-IDs bleiben erhalten“; unverkürzbare Eigennamen nicht verstümmeln.
- [X] T020 [US3] Nach T019 in `tests/catalog.test.js` nur für tatsächlich geänderte Inhalte gezielte Regressionen für korrekte Lösungen, Varianten, Quellen und stabile IDs ergänzen; bestehende Struktur- und Alternativkartenprüfungen beibehalten.
- [ ] T021 [US3] Nach T018–T020 in `src/game/setup.ts`, `src/ui/setup.ts`, `tests/setup.test.js` und `specs/003-game-arena/quickstart.md` das endgültige Personen-/Teamnamenlimit und die tatsächliche Breitenbegrenzung aus Browsermessungen festlegen, dokumentieren und Grenzfälle samt breiten Zeichen, lettischen Zeichen und Einfügen prüfen; 16 UTF-16-Codeeinheiten nicht ungeprüft als garantiert passend ausgeben.
- [ ] T022 [US3] Nach T021 alle 58 Karten und alle Ansichten gemäß `specs/003-game-arena/quickstart.md` bei 1280×720 und größer erneut prüfen: jeder sichtbare Text mindestens 14 CSS-Pixel, keine abgeschnittenen oder überlappenden Inhalte und kein Scrollen. Falls dies nach sinnwahrender Kürzung und Namensbegrenzung nicht erreichbar ist, vor einer weiteren Einschränkung die Nutzerentscheidung einholen.
- [ ] T023 [US3] Gemäß `specs/003-game-arena/quickstart.md` alle 30 Sternpositionen einschließlich verbrauchter Positionen, Bildschirmgrenzen, Vollbild auf jeder Ansicht, externes Beenden, Fehler, Tastatur, Touch und zweisprachige Beschriftungen im Browser prüfen.

## Phase 6: User Story 4 – Start und aktuellen Zug erkennen (P1)

**Ziel**: Erststart ankündigen und handelnde Partei jederzeit korrekt kennzeichnen.

**Independent Test**: Neue Partie starten, Popup bestätigen, richtig/falsch bewerten, passen und wiederaufnehmen; jeweils aktive Partei und Punktestand prüfen.

- [X] T024 [US4] Nach T005 in `src/main.ts` und `src/ui/game.ts` nach erfolgreichem Speichern einer neuen Partie ein zugängliches bestätigungspflichtiges Start-Popup mit der ersten Partei zeigen und Kartenwahl bis zur Bestätigung sperren; Wiederaufnahme zeigt kein erneutes Popup, Revanche nach neuer Einrichtung schon.
- [X] T025 [US4] Nach T013 und T024 in `src/ui/game.ts` für Wand und aktive Karte einen separaten prominenten Zugbereich anhand von `parties[choice % parties.length]` beziehungsweise `card.current` darstellen und nach Bewertung/Passen aktualisieren; richtige Felder behalten Parteiidentität und Farbe, falsche/unbekannte bleiben neutral.
- [ ] T026 [US4] Nach T024 und T025 gemäß `specs/003-game-arena/quickstart.md` Popup, Sperre und Fokus, korrekten Start, Zugwechsel nach richtig/falsch/Passen, Farbstabilität und Wiederaufnahme im Browser prüfen; Speichern, Neuladen und Revanche dürfen keine Wertung wiederholen.
- [X] T027 [US4] In `tests/persistence.test.js` und `tests/catalog.test.js` gezielte Regressionen für Version-1-/Version-2-Wiederaufnahme, alternative Karten, Farben, unbekannte Resultate und unveränderte gespeicherte Daten ergänzen, soweit durch die Änderungen betroffen; keine neuen Namensgrenzen auf gespeicherte Altstände anwenden.

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T028 In `README.md` die unterstützte nutzbare Mindestgröße 1280×720 im Querformat, Vollbild, Namensgrenzen, neuen Ablauf und Wiederaufnahme dokumentieren; Warnung zur ungeprüften Inhaltsqualität beibehalten.
- [ ] T029 Nach T008, T014, T022, T023, T026–T028 `npm test` und `npm run build` aus `package.json` ausführen und Fehler beheben; keine Abhängigkeiten installieren, solange sie nicht tatsächlich fehlen.
- [ ] T030 Die vollständigen Szenarien in `specs/003-game-arena/quickstart.md` einschließlich aller 58 Karten, Größen- und Vollbildfehler, Wiederaufnahme, Gleichstand und Revanche abschließen; Ergebnisse und gegebenenfalls offene Einschränkungen ehrlich festhalten.

## Dependencies & Execution Order

- T001 vor allen Änderungen; T002 und T003 sind unabhängig, T004 folgt auf T002, T005 auf T002–T004, T006 auf T005.
- **US1**: T007 nach T005, T008 nach T007. Direkte Auswahl ist eigenständig mit der bestehenden Aufstellung prüfbar.
- **US2**: T009 kann nach T006 parallel zu US1 vorbereitet werden; T010 folgt auf T009, T011 auf T007/T010, T012 auf T003/T011, T013 auf T012, T014 auf T013. US2 nutzt die direkte Moduswahl aus US1.
- **US3**: T015 folgt auf T012/T013, T016 und T017 nach T015 nacheinander wegen gemeinsamer Datei, T018 nach T015–T017, T019 nach T018, T020 nach T019, T021 nach T018–T020 und T022 nach T021. T023 folgt auf die integrierten UI-Änderungen. Die endgültige Größenfreigabe erfordert T022.
- **US4**: T024 folgt auf T005 und wird wegen der gemeinsamen `src/ui/game.ts`-Änderungen nach US3 integriert; T025 folgt auf T013/T024, T026 auf T024/T025. T027 prüft nach Integration die tatsächlich betroffenen Speicherfälle.
- **Abschluss**: T028 nach Integration, T029 nach allen genannten Prüfungen und T028, T030 nach T029. Wegen gemeinsamer UI- und CSS-Dateien keine gleichzeitigen Änderungen daran.

## Parallel Examples

- **Foundation**: T002 (`src/ui/arena.ts`) und T003 (`src/ui/colors.ts`) können nach T001 parallel erstellt werden.
- **US1 / US2**: T009 (`tests/setup.test.js`) kann parallel zu T007 (`src/ui/setup.ts`) vorbereitet werden; T011 wartet auf beide.
- **US3 / US4**: Browser-Prüfungen getrennter, fertig integrierter Szenarien können unabhängig geplant werden; Codeänderungen an `src/ui/game.ts` und `src/style.css` werden sequenziell integriert.

## Implementation Strategy

- **MVP**: Foundation und US1 liefern eine eigenständig prüfbare direkte Moduswahl; keine vollständige Auslieferung behaupten, bevor die übrigen P1-Stories und die Größenprüfung bestanden sind.
- **Inkrementell**: Erst Einrichtung und Farbzuordnung, dann Arena/Sterne/Inhaltsanpassungen, anschließend Popup und Zuganzeige. Bestehende Regeln, Speicherformat und fachlich richtige Antworten bleiben erhalten.
- **Abnahme**: Nicht nur Scrollleisten verstecken; tatsächliche Text- und Elementgrenzen sowie Mindestschrift messen. Bestehende Version-1-/Version-2-Daten nicht allein wegen neuer Eingabelimits verwerfen. Alle Ergebnisse vor Abschluss nach `quickstart.md` überprüfen.
