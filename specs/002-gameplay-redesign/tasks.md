# Tasks: Best game ever – Spielablauf und Oberfläche

**Input**: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md), [data-model.md](data-model.md), [UI contract](contracts/ui.md)

**Tests**: Die Spezifikation verlangt überprüfbare Spiel-, Migrations-, Bedien- und Layoutszenarien. Bestehende Tests gezielt anpassen und Regressionstests für die geänderten Regeln ergänzen.

**Format**: `[ID] [P?] [Story] Beschreibung mit Pfad`; `[P]` kennzeichnet nur unabhängig parallel bearbeitbare Aufgaben.

## Phase 1: Setup

- [X] T001 Vor Änderungen die bestehenden Befehle `npm test` und `npm run build` aus `package.json` ausführen und etwaige Vorfehler festhalten; keine neuen Abhängigkeiten installieren.

## Phase 2: Foundational

**Ziel**: Gemeinsame Zustands-, Sprach- und Speichergrundlagen schaffen, ohne vorhandene Spielstände zu verwerfen.

- [X] T002 In `src/game/types.ts` den Reihum-Zustand und Feldresultate modellieren: „`correct` mit vorhandener Partei-ID, `incorrect` ohne Gewinnerzuordnung oder `unknown` für nicht rekonstruierbare ältere Ergebnisse“; stabile, innerhalb der Partie eindeutige Farb-IDs und revisionsgeschützte Aktionen vorsehen.
- [X] T003 [P] In `src/ui/text.ts` eine gemeinsame EN/LV-Darstellung für gleich große, untereinander stehende Sprachfassungen mit britischer beziehungsweise lettischer Flagge und zugänglicher Sprachkennzeichnung bereitstellen.
- [X] T004 [P] In `tests/persistence.test.js` gezielte Version-1-Fixtures und Regressionstests für alle alten Phasen, fehlende historische Zuordnung, ungültige Daten und fehlgeschlagene Speicherzugriffe ergänzen; Version-1-Daten vor ihrer Migration unverändert prüfen.
- [X] T005 Nach T002 und T004 in `src/game/storage.ts` Version 1 nach ihren bisherigen Regeln validieren und in Version 2 migrieren; „`open-selected`, `open-revealed` und `true-false` mit bestehender Auswahl werden `revealed`“, `streak-decision` wechselt ohne erneute Wertung zur nächsten aktiven Partei, unbekannte alte Feldresultate bleiben `unknown`.
- [X] T006 Nach T005 in `src/main.ts` und `src/game/storage.ts` nur beim bestätigten Fortsetzen den validierten, mit dem ausgewählten Katalog kompatiblen Version-2-Stand speichern; Punkte, Reihenfolge, Karten- und Feld-IDs erhalten und Lese-, Migrations- oder Schreibfehler sichtbar machen, ohne den alten Eintrag absichtlich zu löschen.

## Phase 3: User Story 1 – Personen und Teams schnell einrichten (P1)

**Ziel**: Spieler per Tab oder Touch erfassen, Avatare wechseln, Teams benennen und die Aufstellung starten.

**Independent Test**: Zwei bis zehn Personen per Tastatur und Touch erfassen; Einzelspiel und zulässige Teams einschließlich 7 Personen / 3 Teams durchspielen.

- [X] T007 [P] [US1] In `tests/setup.test.js` Fälle für zufälligen Avatarwechsel ohne aktuellen oder belegten Avatar, keine verfügbare Alternative sowie alle gültigen Teamzahlen und balancierte Verteilungen ergänzen.
- [X] T008 [US1] In `src/game/setup.ts` die vorhandene Zufalls- und Teamlogik wiederverwenden und den eindeutigen Avatarwechsel ergänzen; „jedes Team hat mindestens zwei Mitglieder“ und „die Größen unterscheiden sich höchstens um eins“.
- [X] T009 [US1] In `src/ui/setup.ts` nummerierte Namens-/Avatarzeilen mit einmaligen Spaltenüberschriften, großem Avatar und „Change“ umsetzen; Vorwärts-Tab in der letzten ausgefüllten Zeile erzeugt höchstens bis zur zehnten Person eine neue Zeile und fokussiert deren Namensfeld, Shift+Tab bleibt normal, Touch erhält eine Hinzufügen-Aktion und leere Zeilen werden beim Fortfahren herausgefiltert.
- [X] T010 [US1] In `src/ui/setup.ts` nach der Personeneingabe Einzelspiel oder zulässige 2–5 Teams anbieten, Mitglieder zufällig verteilen, nichtleere Teamnamen bearbeiten und Teams erneut mischen lassen; Antwortmodus-Auswahl und bisherigen Einführungshinweis entfernen.
- [X] T011 [US1] In `src/ui/setup.ts` und `src/style.css` eine spielerische ringförmige Aufstellung aller Parteien und Mitglieder mit fester ausgeloster Reihenfolge und „Let's go“-Startaktion umsetzen.
- [ ] T012 [US1] Die Einrichtungsfälle für 2–10 Personen, Fokus, Touch, leere Zeilen, Avatarwechsel, Teamnamen und 3/2/2-Verteilung anhand von `specs/002-gameplay-redesign/quickstart.md` im Browser prüfen.

## Phase 4: User Story 2 – Eine Karte ohne Unterbrechung spielen (P1)

**Ziel**: Sofort aufdecken, manuell bewerten und zuverlässig reihum weitergehen.

**Independent Test**: Offene und Wahr/Falsch-Felder richtig und falsch bewerten, passen und das zehnte Feld abrechnen; nach jedem Schritt Punkte und nächste aktive Partei prüfen.

- [X] T013 [P] [US2] In `tests/game.test.js` Regressionen für direktes Aufdecken beider Feldtypen, manuelle Wertung, gültigen nächsten Zug nach richtig/falsch, Ausscheiden, Passen, letzte aktive Partei, zehntes Feld und doppelte/veraltete Aktionen ergänzen; überholte Serien- und automatische Wahr/Falsch-Erwartungen ersetzen.
- [X] T014 [US2] Nach T002 und T013 in `src/game/game.ts` die Zustandsübergänge `select → revealed → select/summary` implementieren: Feldwahl ohne Punkte, einmalige manuelle Bewertung, korrekte Feldzuordnung, Verlust nur eigener vorläufiger Punkte bei falsch, Reihum-Wechsel und einmalige Sicherung bei Kartenende.
- [X] T015 [US2] In `src/ui/game.ts` Feldwahl für beide Fragetypen unmittelbar mit Lösung, Varianten, Quellenlink und Richtig/Falsch-Bewertung verbinden; nach jeder gespeicherten Wertung die nächste aktive Partei oder die Zusammenfassung anzeigen und veraltete Aufdecken-, Serien- und automatische Wahr/Falsch-Aktionen entfernen.
- [X] T016 [US2] In `src/ui/game.ts` und `src/style.css` die gemeinsame Frage mittig und genau zehn Felder ringförmig anordnen; bei 320 CSS-Pixeln und auf Laptop bleiben alle Hinweise lesbar und per Tastatur und Touch erreichbar, bei Bedarf mit erkennbarem horizontalem Bildlauf.
- [X] T017 [US2] Offene und Wahr/Falsch-Karten einschließlich Punkten, Quellen, Passen, falscher Antwort, zehntem Feld, Kartenende und erneutem Zug anhand von `specs/002-gameplay-redesign/quickstart.md` im Browser prüfen.

## Phase 5: User Story 3 – Gemeinsam klar und gut lesbar spielen (P1)

**Ziel**: Titel, gleichberechtigte Sprachen, Parteifarben, Gesamtpunkte und Vollbild über alle Ansichten.

**Independent Test**: Einrichtung, Karte und Ergebnis auf Laptop und bei 320 CSS-Pixeln mit Tastatur und Touch prüfen; Vollbild ein- und ausschalten.

- [X] T018 [P] [US3] In `index.html` den Browserseitentitel und die statische Startanzeige auf „Best game ever“ ändern und zweisprachige Texte gemäß `specs/002-gameplay-redesign/contracts/ui.md` kennzeichnen.
- [X] T019 [US3] Nach T003, T009 und T015 in `src/ui/setup.ts`, `src/ui/game.ts` und `src/main.ts` alle spielrelevanten EN/LV-Texte mit der gemeinsamen Darstellung untereinander und gleich groß zeigen; Flaggen und zugängliche Sprachangaben verwenden, keine Schrägstriche als Sprachtrenner und keine alte Markenüberschrift.
- [X] T020 [US3] Nach T002 und T015 in `src/ui/game.ts` und `src/style.css` bis zu zehn stabile Parteifarben, ergänzende Parteiidentität und korrekt zugeordnete Felder anzeigen; pro Partei nur die prominente Summe aus gesicherten und vorläufigen Punkten darstellen und unbekannte oder falsche Feldresultate neutral halten.
- [X] T021 [US3] In `src/ui/game.ts` und `src/main.ts` Vollbild aktivieren und beenden, externe Vollbildänderungen abbilden und nicht unterstützte oder abgelehnte Anfragen zweisprachig melden, ohne den Spielzustand zu verändern.
- [ ] T022 [US3] Titel, alle Sprachzeilen, Farben plus nichtfarbliche Kennzeichnung für bis zu zehn Parteien, Punktzahlen, sichtbaren Fokus, Vollbild und Ringansicht bei 320 CSS-Pixeln sowie auf Laptop anhand von `specs/002-gameplay-redesign/quickstart.md` im Browser prüfen.

## Phase 6: User Story 4 – Bestehende Partie fortsetzen (P2)

**Ziel**: Alte und neue Spielstände sicher und ohne doppelte Wertung fortsetzen.

**Independent Test**: Vor und nach Bewertung neu laden und gültige Version-1-Spielstände aller Phasen einschließlich Serienmodus fortsetzen.

- [X] T023 [P] [US4] In `tests/persistence.test.js` die Version-2-Rundreise für aufgedecktes und bewertetes Feld, Parteifarbe, korrekte/falsche/alte unbekannte Resultate, ausgewählte Alternativkarten sowie doppelte Wertung und Speicherfehler prüfen.
- [X] T024 [US4] Nach T005, T006 und T014 die Version-1- und Version-2-Regressionsfälle in `tests/persistence.test.js` und `tests/catalog.test.js` ausführen und `src/game/storage.ts` sowie `src/main.ts` bei Integrationsfehlern korrigieren, ohne historische Zuordnungen zu erfinden.
- [ ] T025 [US4] Version-1-Spielstände sämtlicher Phasen und Version-2-Recovery nach Aufdecken und Bewerten einschließlich neutraler Altresultate, Punkten, nächstem Zug und Speicherfehlern anhand von `specs/002-gameplay-redesign/quickstart.md` im Browser prüfen.

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T026 In `README.md` den neuen Titel, Windows-Start, Reihum-Regeln, manuelle Wahr/Falsch-Bewertung, Gesamtpunktanzeige und Wiederaufnahme dokumentieren; die bestehende Warnung zur ungeprüften Inhaltsqualität beibehalten.
- [ ] T027 Mit `npm test` und `npm run build` aus `package.json` alle Regressionen und den Produktionsbuild prüfen; danach die vollständigen Szenarien in `specs/002-gameplay-redesign/quickstart.md` einschließlich Revanche, Gleichstand, Alternativkarten und Vollbild abschließen.

## Dependencies & Execution Order

- **Setup → Foundation**: T001 vor T002–T006. T003 und T004 können unabhängig von T002 bearbeitet werden; T005 benötigt T002 und T004, T006 benötigt T005.
- **US1**: T007 und T008 können nach der Foundation unabhängig vom Spielkartenkern vorbereitet werden; T009–T012 folgen in dieser Reihenfolge, wobei T010 T009 und T011 T010 benötigt.
- **US2**: T013 kann unabhängig von US1 vorbereitet werden; T014 benötigt T002 und T013, T015 benötigt T014, T016 benötigt T015 und T017 benötigt T015–T016.
- **US3**: T018 ist unabhängig parallel möglich. T019 benötigt T003, T009 und T015; T020 benötigt T002 und T015; T021 und T022 folgen nach Integration. Aufgaben mit gemeinsamen Dateien (`src/ui/game.ts`, `src/ui/setup.ts`, `src/main.ts`, `src/style.css`) nicht gleichzeitig bearbeiten.
- **US4**: T023 kann nach T005 unabhängig vorbereitet werden; T024 benötigt T005, T006 und T014; T025 benötigt die integrierten Spiel- und UI-Änderungen.
- **Abschluss**: T026 nach den Regel- und UI-Änderungen; T027 erst nach T012, T017, T022, T025 und T026. Jede Story hat ihren eigenen oben genannten Prüfschritt; der vollständige End-to-End-Test benötigt die integrierten Stories.

## Parallel Examples

- **US1**: T007 in `tests/setup.test.js` und T003 in `src/ui/text.ts` können parallel vorbereitet werden; T008 folgt auf die Testfälle.
- **US2**: T013 in `tests/game.test.js` kann parallel zu T007 erstellt werden; die gemeinsame Zustandsdefinition T002 muss vor T014 stehen.
- **US3**: T018 in `index.html` kann parallel zu T013 erfolgen; T019–T021 wegen gemeinsamer UI-Dateien erst koordiniert nach ihren Voraussetzungen.
- **US4**: T004 in `tests/persistence.test.js` kann parallel zu T003 erfolgen; T023 berührt dieselbe Testdatei und beginnt daher erst nach T004.

## Implementation Strategy

- **MVP**: Foundation und US1 liefern eine eigenständig prüfbare Einrichtung; keine Veröffentlichung als vollständige Umsetzung, bevor US2–US4 integriert und geprüft sind.
- **Inkrementell**: Nach der Einrichtung den getesteten Reihum-Spielkern und die Karte anschließen, danach Sprachen/Farben/Vollbild integrieren und zuletzt Wiederaufnahme und vollständige Browserabläufe verifizieren.
- Tests für geändertes Verhalten vor der entsprechenden Implementierung ergänzen; keine zusätzlichen Bibliotheken oder fachfremden Änderungen einführen.
