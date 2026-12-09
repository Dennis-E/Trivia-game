# Research: Frische Partie und abwechslungsreiche Fragen

## R1 – Spielzustand ohne Persistenz

**Befund**: `src/main.ts` liest und schreibt derzeit Spielstände und bietet Fortsetzung an; `src/ui/game.ts` speichert jede Aktion vor der Übernahme. `transition` ist bereits rein und liefert eine neue Version; Start und jede Wertung hängen derzeit unnötig von Speicherzugriff ab.

**Entscheidung**: Laufzeitaufrufe der Speicherfunktionen entfernen und den jeweils erfolgreichen Transition-Zustand nur im Arbeitsspeicher behalten. Beim regulären Laden neue Einrichtung zeigen. Altstände weder lesen noch löschen oder überschreiben; Revanche darf aktuelle Personen im Speicher an die Einrichtung übergeben.

**Alternativen**: Altstände automatisch löschen oder durch neue Partien ersetzen verletzt FR-002. Speicherfunktionen allein im UI ausblenden würde weiterhin schreiben. Ein Refactoring des gesamten Migrationssystems ist nicht nötig; Restmodule und Tests können unverändert bleiben, solange sie nicht zur Anwendungslaufzeit genutzt werden.

## R2 – Einspaltige Eingabe ohne Hinzufügen-Knopf

**Befund**: Aktuell gibt es zwei Eingabespalten, zwei Anfangszeilen, eine „Add player“-Schaltfläche und eine Tab-Sonderbehandlung mit Neurendern. Eine reine Tab-Lösung schließt Touch aus.

**Entscheidung**: Zwei Anfangszeilen; sobald die letzte Zeile nichtleer wird, eine neue leere Zeile bis maximal zehn ergänzen. Einfügen und Texteingaben gleichermaßen berücksichtigen. Keine Zerstörung des aktiven Eingabeknotens bei normalem Tippen; Tab fokussiert die nächste vorhandene Zeile. Bestehende Validierung und bewusst leere Felder beibehalten. Kompaktes einspaltiges Layout an zehn Zeilen und zweisprachigen Aktionen messen.

**Alternativen**: Alle zehn Felder ständig zeigen würde den Einstieg unnötig überfrachten; Hinzufügen nur über Tab oder einen neuen Knopf verletzt Touch- beziehungsweise Benutzeranforderung.

## R3 – Avatar- und Flaggen-Darstellung

**Befund**: Der Vorrat besteht derzeit aus 20 überwiegend tierischen Emoji; manche Windows-Browser stellen Flaggen-Emoji als `GB`/`LV` dar. `text.ts` setzt die Sprachkennzeichnung zentral, `index.html` besitzt zusätzlich statische Fallbacktexte.

**Entscheidung**: Mindestens 20 eindeutige spielerische Motive aus mindestens drei klar unterscheidbaren Gruppen, mit mindestens einem freien Motiv bei zehn Personen; den vorhandenen zufälligen Ausschluss benutzen. Für beide Sprachflaggen lokale, eigens erstellte SVG-Bilder statt Emoji einsetzen, über `bilingual` und bei statischen oder direkt erzeugten Texten entsprechend verfügbar machen. Text mit `lang` kennzeichnen; dekorative Flaggen nicht doppelt vorlesen.

**Alternativen**: Remote-Bilder benötigen Netz und erzeugen unnötige Drittparteizugriffe; nur Emoji sind auf der Zielplattform nicht verlässlich. Icons dürfen sichtbaren Text nicht unter 14 CSS-Pixel drücken.

## R4 – Popup und Vollbild

**Befund**: `game.ts` hat bereits ein Starter-Popup und eine Detailansicht. Die sofort aufgedeckte Antwort und die Bewertung stehen bisher inline. `arena.ts` hält das Vollbildsymbol außerhalb von `.arena-content`, damit es auch beim Größenhinweis bedienbar bleibt.

**Entscheidung**: Den bestehenden `revealed`-Zustand als Quelle eines Antwortdialogs verwenden und bestehendes `answerInfo` wiederverwenden. Spielfläche inert setzen, nicht das globale Vollbildsymbol. Ein zugänglicher Dialog mit gesteuertem Fokus muss das weiterhin bedienbare globale Symbol berücksichtigen; keine irreführende `aria-modal`-Behauptung, falls dieses außerhalb des Dialogs bleibt. Popup und Fokus bei Größenwechsel erhalten, Bewertung revisionsgebunden einmal anwenden. Dieselbe Regel für Sieger- und Startdialog prüfen.

**Alternativen**: Zusätzliches Bestätigen vor dem Aufdecken widerspricht dem Ablauf; ein globaler Focus-Trap ohne Vollbildzugang verletzt FR-018. Nur visuelles Überdecken sperrt weder Tastatur noch assistive Technik.

## R5 – Fragenvielfalt und vorhandene Inhalte

**Befund**: 30 Originalkarten wiederholen häufig dieselbe gemeinsame Frage über alle fünf Stufen. Die 28 spielbaren Alternativen entstehen aus 257 importierten Feldern und werden teilweise auf zehn aufgefüllt: `import-c0-1` hat ein, `import-c1-1` zwei und `import-c5-1` vier importierte Felder. `catalog.ts` ergänzt sie derzeit aus der Originalkarte. Ohne Prüfung könnten Frage und ergänzte Felder nach einer Inhaltsumstellung auseinanderfallen. `selectWall` wählt pro Position unabhängig, und `validateAlternatives` prüft Struktur, nicht semantische Vielfalt oder Faktentreue.

**Entscheidung**: Eine geprüfte Konzeptmatrix je Kategorie/Stufe erstellen. Alle Originale und Alternativen einer Position passen zum dort kuratierten Konzept; Konzepte verschiedener Stufen sind paarweise verschieden. Konzeptkennzeichnung oder zentrale Matrix wird für Prüfung verwendet, aber ein anderer Bezeichner allein gilt nicht als Beweis: tatsächliche Fragen samt zehn Feldern, Übersetzungen, Varianten und Quellen sind zusätzlich fachlich zu prüfen. Nach Möglichkeit vorhandene geeignete Importinhalte erhalten und drei unvollständige Karten konzeptkonform ergänzen. Existierende Originale umarbeiten oder ersetzen, statt nur ihre Überschrift umzuschreiben. Alternative Positionen dürfen nur entfernt werden, wenn dies begründet und die Spezifikation weiterhin erfüllt ist; importierte Inhalte nicht unbegründet verwerfen.

**Prüfstrategie**: Für jedes Paar verschiedener Stufen das kartesische Produkt der jeweiligen Original-/Alternativkandidaten vergleichen. Testfälle mit bewusst doppeltem Konzept und falsch zugeordnetem Füllmaterial müssen scheitern. Inhaltliche Prüfung mit konkreten Quellen und zweisprachiger Prüfung dokumentieren; Tests für URLs, IDs und Wahrheitswerte allein sind keine Faktenprüfung. Bestehende Warnung in `README.md` bleibt bestehen, solange unabhängige Prüfung nicht vollständig abgeschlossen ist.

**Alternativen**: Nur die englischen Fragetexte vergleichen übersieht Paraphrasen; nur einen zufälligen Wall testen verfehlt mögliche Kombinationen; wahlloses Ergänzen aus Originalen kann falsche Lösungen zeigen.

## R6 – Gleichstand und reduzierte Bewegung

**Entscheidung**: Wettbewerbsrang als `1 + Anzahl Parteien mit höherer Punktzahl` berechnen; alle Parteien mit Rang 1–3 zeigen. So ergeben sich etwa `1, 1, 3` und bei zehn gleichen Punktzahlen zehn Sieger. Ohne Bewegungswunsch ein statisches Feuerwerksmotiv zeigen. Anzeige und Revanche bleiben auch ohne Animation bedienbar.

**Alternativen**: Sortierindex als Rang benachteiligt gleiche Punktzahlen; nur drei Personen abzuschneiden verschweigt gemeinsame Platzierte. Bewegtes Feuerwerk ohne Rücksicht auf Systemeinstellung verletzt die Spezifikation.
