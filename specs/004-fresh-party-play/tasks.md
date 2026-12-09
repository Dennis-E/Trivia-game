# Tasks: Frische Partie und abwechslungsreiche Fragen

**Input**: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md), [data-model.md](data-model.md), [UI-Vertrag](contracts/ui.md), [quickstart.md](quickstart.md)

**Tests**: Die Spezifikation verlangt konkrete Abnahmeszenarien; der Plan fordert gezielte Regressionen und messbare Browserprüfungen. Keine neue Bibliothek installieren, solange die bestehenden Werkzeuge ausreichen. Für neue Logik gezielte Tests möglichst vor der Umsetzung schreiben und zuerst fehlschlagen lassen.

**Format**: `[ID] [P?] [Story] Beschreibung mit Pfad`; `[P]` bezeichnet unabhängig ausführbare Aufgaben ohne konkurrierende Dateischreibzugriffe.

## Phase 1: Setup

**Ziel**: Ausgangszustand erfassen und persönliche Daten schützen.

- [X] T001 Vor Änderungen die Befehle `npm test` und `npm run build` aus `package.json` ausführen, Ergebnisse und Vorfehler festhalten und bestehende Änderungen unverändert lassen.

## Phase 2: Foundational

**Ziel**: Sprachflaggen und gemeinsame Arenaanforderungen für alle Geschichten vorbereiten.

- [X] T002 [P] Unter `src/assets/` zwei eigens erstellte, lokal verfügbare SVG-Flaggen für Großbritannien und Lettland anlegen; keine externen Bilder oder plattformabhängigen Flaggen-Emoji verwenden.
- [X] T003 Nach T002 `src/ui/text.ts` und `index.html` so anpassen, dass zweisprachiger Text einschließlich statischem Lade-/Fehler-Fallback kleine sichtbare Flaggenbilder statt `GB`/`LV` zeigt; EN/LV bleibt gleich groß untereinander, `lang` erhalten und dekorative Flaggen werden nicht doppelt vorgelesen.
- [ ] T004 Nach T003 `src/style.css` für kleine Flaggenbilder und gleich große Sprachzeilen anpassen; gemäß `specs/004-fresh-party-play/quickstart.md` bei 1280 × 720, mit Tastatur und in einem Windows-Browser ohne farbige Emoji-Flaggen prüfen, dass beide Flaggen erkennbar und die Texte mindestens 14 CSS-Pixel groß sind.

## Phase 3: User Story 1 – Eine neue Partie einrichten (P1)

**Ziel**: Neue flüchtige Partie, einspaltige Eingabe und direkter Einstieg ins Einzelspiel.

**Independent Test**: Mit keinem, gültigem und ungültigem Altstand öffnen; 2–10 Personen per Tastatur und Touch erfassen; Einzel- und Teamspiel starten und nach Neuladen die leere Einrichtung sehen.

- [X] T005 [US1] In `src/main.ts` und `src/ui/game.ts` alle Laufzeitaufrufe zum Lesen, Schreiben und Wiederaufnehmen von Spielständen entfernen; `GameState` lebt „nur im aktuellen Lauf“ und wird „nicht in dauerhaften Speicher geschrieben oder aus Altständen erzeugt“; gültige Transitionen direkt übernehmen und echte Fehler sichtbar melden. Alte Speicherwerte weder lesen, löschen noch überschreiben; `src/game/storage.ts` nicht ohne Aufrufprüfung löschen.
- [X] T006 [US1] In `src/ui/setup.ts` die Schaltfläche „Add player“ entfernen und „Continue“ in zweisprachiges „Start game“ ändern; zwei Anfangszeilen und danach automatisch bei nichtleerer letzter Zeile eine weitere leere, berührbare Eingabe erzeugen, bis „maximal zehn“ Zeilen erreicht sind; beim Tippen und Einfügen den aktiven Eingabeknoten, Fokus und Cursor erhalten.
- [X] T007 [US1] In `src/ui/setup.ts` Tab zur nächsten vorhandenen Zeile führen und beim Start leere Zeilen ignorieren; „2–10 nichtleere gültige Personen pro neuer Partie“, bestehende Namensgrenzen und Fehlermeldungen sowie Revanche mit zehn vorausgefüllten Personen ohne elfte Zeile erhalten.
- [X] T008 [US1] In `src/ui/setup.ts` den Avatarvorrat auf „mindestens 20 eindeutig unterscheidbare Motive aus mindestens drei Motivgruppen“ erweitern; `changeAvatar` weiter so verwenden, dass ein Wechsel „nur einen nicht belegten Avatar, der vom aktuellen verschieden ist“ auswählt und bei zehn Personen verfügbar bleibt.
- [ ] T009 [US1] In `src/style.css` Personenzeilen in einer einzigen vertikalen Spalte und „Change“ visuell kleiner als den Avatar darstellen; bei zehn Zeilen, zweisprachigen Aktionen und Fehlermeldungen „mindestens 14 CSS-Pixel“ Text, vollständig sichtbare Touch-Ziele und kein Scrollen oder Überlappen einhalten.
- [X] T010 [US1] In `src/ui/setup.ts` Einzelpersonen einmal mischen und bei „Everyone for themselves“ unmittelbar `onStart` ohne Aufstellung aufrufen; für Teams bestehende zufällige ausgeglichene Verteilung, editierbare Namen und eine einzige endgültige Parteireihenfolge beibehalten, sodass Startpartei und Farben stimmen.
- [ ] T011 [US1] Gemäß `specs/004-fresh-party-play/quickstart.md` auf isoliertem Ursprung keinen, gültigen und ungültigen Altstand prüfen: keine lesenden/schreibenden/löschenden Spielstandszugriffe, Altwerte bytegenau unverändert, nach Neuladen leere Einrichtung; 2–10 Personen per Tab und Touch, Einfügen, Cursor, breite/lettische Namen, Avatarwechsel, Einzelspiel und 7/3-Teamverteilung testen.

## Phase 4: User Story 2 – Antworten und Punkte übersichtlich anzeigen (P1)

**Ziel**: Sofortiges Antwort-Popup, klare Punkteanzeige und einmaliges Starter-Popup.

**Independent Test**: Neue Partie starten, Starter bestätigen, eine Karte wählen und richtig/falsch bewerten; Dialogsperre, Quelle, Punkte und nächste Partei prüfen.

- [X] T012 [US2] In `src/ui/game.ts` den Wandtext „Choose any open tile“ samt lettischer Fassung entfernen und Punkte pro Partei als großes Symbol, kleineren Namen und direkt benachbarte Punkte ohne Spielernummer rendern; Farben und nicht allein farbliche Parteiidentität sowie bestehende vorläufige Punkte erhalten.
- [X] T013 [US2] In `src/ui/game.ts` den bestehenden Zustand „`select` → `revealed`“ direkt als Antwort-Popup mit Hinweis, Lösung, Varianten, gegebenenfalls Fakten und Quellen sowie zweisprachigen „Correct“-/„Wrong“-Aktionen darstellen; `answerInfo` wiederverwenden, bestehende Detailansicht für bewertete Felder erhalten und keine zusätzliche Bestätigung vor dem Aufdecken einfügen.
- [X] T014 [US2] In `src/ui/game.ts` und `src/ui/arena.ts` Hintergrund-Spielaktionen während des Antwort-Popups sperren, Bewertungsaktionen revisionsgebunden „genau eine gültige Revision“ anwenden, Fehler sichtbar halten und Fokus nach Bewertung sinnvoll setzen; Vollbild und Quellen bleiben erreichbar, und Größenwechsel erhält offenen Dialog und Spielzustand. Starterdialog bleibt genau einmal vor der ersten Kartenwahl und nach neuer Revanche erhalten.
- [ ] T015 [US2] Nach T012–T014 in `src/style.css` Score-Kacheln und Popups für zehn Parteien gestalten; sichtbare Texte mindestens 14 CSS-Pixel, korrekte Fokusanzeige und keine abgeschnittenen Inhalte oder verdeckten Aktionen bei 1280 × 720 sicherstellen.
- [ ] T016 [US2] Gemäß `specs/004-fresh-party-play/quickstart.md` Starterdialog, Fokus, gesperrte Hintergrundaktionen, Vollbild, jede Antwortart, Varianten/Quellen, richtig/falsch/passen, doppeltes Klicken und veraltete Aktionen im Browser prüfen; Punkte und nächste Partei nach jeder Aktion vergleichen.

## Phase 5: User Story 3 – Vielfältige Kartenfragen je Kategorie (P1)

**Ziel**: Fünf inhaltlich verschiedene Fragenkonzepte pro Kategorie für alle Original- und Alternativkombinationen.

**Independent Test**: Für jede Kategorie Kandidaten aller fünf Stufen paarweise vergleichen und jede Karte mit zehn passenden zweisprachigen Feldern und Quellen prüfen.

- [ ] T017 [P] [US3] In `docs/content-review.md` aus `src/content/catalog.ts` und `src/content/imported.ts` eine überprüfbare Konzeptmatrix für alle sechs Kategorien, fünf Stufen und alle Original-/Alternativkandidaten erstellen; pro Stufe ein fachlich unterschiedliches Konzept festlegen, Paraphrasen nicht als Vielfalt zählen und bestehende Review-Warnung erhalten.
- [ ] T018 [US3] Nach T017 in `tests/catalog.test.js` gezielte zunächst fehlschlagende Fälle für paarweise Konzeptgleichheit zwischen **allen** Kandidaten verschiedener Stufen einschließlich Alternativen und für falsch ergänzte Importfelder vorbereiten; Tests dürfen unterschiedliche Labels allein nicht als fachlichen Beweis ausgeben.
- [ ] T019 [US3] Nach T017–T018 in `src/content/types.ts`, `src/content/validate.ts` und `src/content/wall.ts` ein möglichst einfaches kuratiertes Konzeptmerkmal oder eine positionsbezogene Matrix sowie die zugehörige Prüfung integrieren: „zwischen jeder Kombination von Karten an verschiedenen Stufen einer Kategorie sind Konzepte verschieden“; fehlerhafte Zuordnung explizit melden, bestehende Strukturvalidierung und unabhängige Auswahl erhalten.
- [ ] T020 [US3] Nach T017 und T019 in `src/content/catalog.ts` und `src/content/imported.ts` die fünf Musik-Stufen und ihre Alternativen anhand der Konzeptmatrix inhaltlich unterschiedlich und mit jeweils „zehn Feldern mit zweisprachigem Hinweis und Lösung, Varianten, Quellen und gegebenenfalls Fakt und Wahrheitswert“ gestalten; bestehende fachlich passende Fragen, IDs und Varianten erhalten.
- [ ] T021 [US3] Nach T020 dieselben Anforderungen für die fünf Film-/TV-Stufen und alle Alternativen in `src/content/catalog.ts` und `src/content/imported.ts` umsetzen; tatsächlich verschiedene Fragenkonzepte statt neuer Formulierungen desselben Konzepts verwenden.
- [ ] T022 [US3] Nach T021 dieselben Anforderungen für die fünf Sport-Stufen und alle Alternativen in `src/content/catalog.ts` und `src/content/imported.ts` umsetzen; bestehende passende Quellen und Antwortvarianten erhalten.
- [ ] T023 [US3] Nach T022 dieselben Anforderungen für die fünf Welt-Stufen und alle Alternativen in `src/content/catalog.ts` und `src/content/imported.ts` umsetzen; Umkehrungen derselben Hauptstadtfrage nicht bloß durch verschiedene Konzeptlabels als Vielfalt ausgeben.
- [ ] T024 [US3] Nach T023 dieselben Anforderungen für die fünf Wissenschafts-Stufen und alle Alternativen in `src/content/catalog.ts` und `src/content/imported.ts` umsetzen; Wahrheitswerte, zweisprachige Lösungen und fachlich passende Quellen erhalten.
- [ ] T025 [US3] Nach T024 dieselben Anforderungen für die fünf Essen-/Getränke-Stufen und alle Alternativen in `src/content/catalog.ts` und `src/content/imported.ts` umsetzen; fachlich andere Inhalte nicht mit einer unverändert scheinenden falschen Identität versehen.
- [ ] T026 [US3] Nach T020–T025 in `src/content/catalog.ts` die Ergänzung der drei unvollständigen Importkarten `import-c0-1`, `import-c1-1` und `import-c5-1` überprüfen und nur konzeptkonforme Felder einsetzen; „Feld-IDs müssen innerhalb einer ausgewählten Wand eindeutig bleiben“ und jede spielbare Karte muss genau zehn passende Felder besitzen.
- [ ] T027 [US3] Nach T019–T026 in `tests/catalog.test.js` und bestehenden Inhaltsprüfungen gezielte Regressionen für tatsächlich geänderte Inhalte, Varianten, Quellen, Wahrheitswerte und stabile IDs ergänzen bzw. fachlich überholte Erwartungen anpassen; die vollständigen Kandidatenpaare testen und eine absichtlich doppelte Konzeptzuordnung sowie ungeeignete Ergänzung zurückweisen.
- [ ] T028 [US3] Nach T020–T027 für jede spielbare Karte und jedes Feld in `docs/content-review.md` anhand der tatsächlichen Quelle die Fragenkonzepte, fachliche Antwort, Varianten und EN/LV-Bedeutung prüfen und Ergebnisse nach stabiler Feld-ID dokumentieren; unbestätigte Inhalte ausdrücklich offenlassen, nicht allein anhand gültiger URLs oder Tests freigeben.
- [ ] T029 [US3] Nach T028 gemäß `specs/004-fresh-party-play/quickstart.md` jede spielbare Original- und Alternativkarte bei 1280 × 720 mit zehn Parteien durchmessen: alle Hinweise, jede Antwort samt Varianten/Quellen und vollständig bewertete Karte; tatsächliche Text- und Elementgrenzen, Überlappungen, Mindestschrift und Scrollmaße prüfen und bei Bedarf sinnwahrend nacharbeiten.

## Phase 6: User Story 4 – Das Ergebnis feiern (P1)

**Ziel**: Korrekte Podiumsplätze mit sichtbarem Feuerwerk und Revanche.

**Independent Test**: Drei Runden beenden und zwei Parteien, eindeutige Plätze, `1,1,3`, `1,2,2,4` und zehn gemeinsame Sieger prüfen.

- [X] T030 [P] [US4] In `tests/game.test.js` gezielte zunächst fehlschlagende Fälle für Wettbewerbsrang aus finalen Punkten ergänzen: `[9,7] → [1,2]`, `[9,9,7] → [1,1,3]`, `[9,7,7,5] → [1,2,2,4]` und zehn gemeinsame Sieger; keine Punkte oder Parteireihenfolge mutieren.
- [X] T031 [US4] Nach T030 in `src/game/game.ts` die Rangberechnung implementieren: „Rang einer Partei ist `1 + Anzahl Parteien mit strikt höherer Punktzahl`“; „alle Parteien mit Rang ≤ 3“ berücksichtigen, nicht vorhandene Plätze oder Tie-Breaker nicht erfinden.
- [X] T032 [US4] Nach T031 in `src/ui/game.ts` nach Abschluss der dritten Runde einen Ergebnisdialog mit allen platzierten Parteien, Namen und finalen Punkten anzeigen; alle Sieger groß, belegte Plätze zwei und drei kleiner, Revanche führt zur neuen Einrichtung ohne alten Spielstand.
- [ ] T033 [US4] Nach T032 in `src/style.css` sichtbares Feuerwerk und ein ruhiges Motiv für `prefers-reduced-motion` gestalten; bei zehn gleichplatzierten Siegern alle Namen und Punkte ohne Scrollen oder Überlappen und mit mindestens 14 CSS-Pixeln Text darstellen.
- [ ] T034 [US4] Gemäß `specs/004-fresh-party-play/quickstart.md` den tatsächlichen Abschluss der dritten Runde, zwei Parteien, die Gleichstandsbeispiele aus T030, zehn Sieger, Revanche, Fokus, Vollbild und animierte sowie reduzierte Bewegung im Browser prüfen.

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T035 In `README.md` neue flüchtige Partien, Neuladen, direkte Einzelwahl, neue Antwort-/Ergebnisdialoge und gegebenenfalls geänderte Inhaltsstruktur dokumentieren; Wiederaufnahmebehauptungen entfernen und die Warnung zur Inhaltsprüfung beibehalten.
- [ ] T036 Nach T011, T016, T029 und T034 alle Ansichten gemäß `specs/004-fresh-party-play/quickstart.md` bei 1280 × 720 und größer sowie bei 1279 × 720, 1280 × 719 und Hochformat prüfen: echte Text-/Elementgrenzen, Intersections, Scrollmaße, Mindestschrift 14 CSS-Pixel, Flaggen, Fokus, Touch, Vollbild und Zustandserhalt einschließlich Fehlern und offenen Dialogen messen.
- [ ] T037 Nach T035–T036 `npm test` und `npm run build` aus `package.json` ausführen und regressionsbedingte Fehler beheben; keine Abhängigkeiten installieren, solange keine benötigte Abhängigkeit fehlt.
- [ ] T038 Nach T037 die Ergebnisse und gegebenenfalls offen gebliebene fachliche Prüfung oder nicht verfügbare Browser-/Touch-Szenarien in `specs/004-fresh-party-play/quickstart.md` und `docs/content-review.md` ehrlich dokumentieren; nur tatsächlich erfüllte Aufgaben in dieser Datei abhaken.

## Dependencies & Execution Order

### Phasen und Geschichten

- T001 vor Implementierung; T002 → T003 → T004 bilden die gemeinsame Flaggen-Grundlage. T017 und T030 können nach T001 unabhängig vorbereitet werden.
- **US1**: T005 → T006 → T007 → T008 → T009 → T010 → T011; dieselben Einrichtungsdateien nicht gleichzeitig bearbeiten.
- **US2**: Nach T004 und T005 T012 → T013 → T014 → T015 → T016; T010 liefert den direkten Einzelstart für den vollständigen Browserablauf.
- **US3**: T017 → T018 → T019; T020–T025 nacheinander wegen gemeinsamer Inhaltsdateien, dann T026 → T027 → T028 → T029. Alle Original-/Alternativpaare sowie die drei unvollständigen Importe sind Bestandteil der Freigabe.
- **US4**: T030 → T031; T032 nach T031 und den integrierten Änderungen T012–T014 an `src/ui/game.ts`; T033 nach T015 und T032 wegen gemeinsamer CSS-Datei; T034 nach T033 und T010.
- **Abschluss**: T035 nach integrierter Funktion; T036 nach T011, T016, T029 und T034; T037 nach T035/T036; T038 nach T037. Offene Prüfungen verhindern eine Behauptung vollständiger Abnahme.

### Parallel Opportunities

- Nach T001 können T002 (`src/assets/`), T017 (`docs/content-review.md`) und T030 (`tests/game.test.js`) unabhängig vorbereitet werden.
- Die Geschichten sind einzeln anhand ihrer Independent Tests prüfbar; Änderungen an `src/ui/game.ts`, `src/ui/setup.ts`, `src/style.css`, `src/content/catalog.ts` und `src/content/imported.ts` müssen wegen gemeinsamer Dateien koordiniert beziehungsweise sequenziert werden.
- Browserprüfungen fertig integrierter, unabhängiger Szenarien können auf getrennten isolierten Ursprüngen parallel stattfinden; keine fremden Spielstände verändern.

## Implementation Strategy

1. **MVP**: Gemeinsame Flaggen und US1 liefern eine frische, flüchtige Partie mit direkt nutzbarer Einzel-/Teamwahl; US1 unabhängig prüfen.
2. **Inkremente**: US2 ergänzt Bewertungspopup und Punktestand; US3 liefert fachlich geprüfte Fragenvielfalt; US4 ergänzt das korrekte Siegererlebnis. Alle vier sind P1 und für die vollständige Auslieferung erforderlich.
3. **Abnahme**: Inhaltliche Prüfung und Layoutmessung sind keine bloßen Strukturtests. Bei fehlender unabhängiger Inhaltsprüfung oder nicht prüfbaren Umgebungen offen berichten und zugehörige Aufgaben nicht als erledigt markieren.
