# Data Model: Frische Partie und abwechslungsreiche Fragen

## Person und Eingabezeile

- `Player`: bestehende ID, Name und Avatar; 2–10 nichtleere gültige Personen pro neuer Partie, unverwechselbare Avatare.
- Zusätzliche leere Eingabezeile ist UI-Zustand und keine spielende Person. Sie entsteht bei Eingabe in die letzte Zeile bis zur Grenze von zehn. Leere Zeilen werden beim Start ignoriert; gültige bestehende Namensgrenzen und Fehlermeldungen bleiben.
- Avatarvorrat: mindestens 20 eindeutig unterscheidbare Motive aus mindestens drei Motivgruppen. Ein Wechsel wählt nur einen nicht belegten Avatar, der vom aktuellen verschieden ist.

## Partei und flüchtige Partie

- `Party`: bestehende ID, Name, Symbol, Farbe, Mitglieder und Punkte; im Einzelspiel genau ein Mitglied, im Team mindestens zwei.
- `GameState`: bestehende Phasen `wall`, `select`, `revealed`, `summary`, `finished`, Revision, Parteien, gewählte Karten, Feldresultate und vorläufige Punkte. Das Objekt lebt nur im aktuellen Lauf; es wird nicht in dauerhaften Speicher geschrieben oder aus Altständen erzeugt.
- Neue Partie: bestätigte Personen → Moduswahl → bei Einzelspiel einmal gemischte Parteien → Startdialog; bei Teamspiel ausgeglichene Verteilung → benannte und einmal gemischte Parteien → Startdialog.
- Feldwahl: `select` → `revealed` und Antwortdialog; korrekt/falsch → genau eine gültige Revision → `select` der nächsten aktiven Partei oder `summary`. Pass und Kartenabschluss bleiben bestehende Transitionen. Kartenabschluss der letzten Wahl der dritten Runde → `finished` und Ergebnisdialog.
- Startdialog, Antwortdialog und Ergebnisdialog sind Darstellungen der aktuellen flüchtigen Phase, keine speicherbaren Spielstände. Größenwechsel verändert weder Spielzustand noch offenen Dialog.

## Karte, Position und Konzept

- Eine Position = Kategorie-ID + Stufen-ID; 30 Positionen, davon eine ausgewählte Karte je Position.
- Eine Karte trägt zweisprachige gemeinsame Frage, Typ, eindeutige ID, zehn Felder mit zweisprachigem Hinweis und Lösung, Varianten, Quellen und gegebenenfalls Fakt und Wahrheitswert.
- Ein kuratiertes Fragenkonzept beschreibt die inhaltliche Aufgabe, nicht nur ihre Formulierung. Für alle Karten derselben Position ist ein zulässiges Konzept nachvollziehbar zugeordnet; zwischen jeder Kombination von Karten an verschiedenen Stufen einer Kategorie sind Konzepte verschieden.
- Konzeptspezifische Prüfung vergleicht auch die tatsächliche Semantik und jedes Feld mit der Frage. Ein anders benanntes Merkmal oder eine syntaktisch gültige Quelle genügt nicht als inhaltlicher Nachweis.
- Importierte unvollständige Karten benötigen nur passende Ergänzungen; Feld-IDs müssen innerhalb einer ausgewählten Wand eindeutig bleiben. Bedeutungen, korrekte Lösungen, Varianten und Quellen dürfen nicht durch generische Füllung verfälscht werden.

## Platzierung

- Nur Endpunkte nach `finished`; Rang einer Partei ist `1 + Anzahl Parteien mit strikt höherer Punktzahl`.
- Alle Rang-1-Parteien sind Sieger. Darstellung umfasst alle Parteien mit Rang ≤ 3; gleiche Punktzahlen teilen den Rang, nach Gleichstand werden entsprechende Nummern übersprungen.
- Beispiele: `[9, 7] → [1, 2]`, `[9, 9, 7] → [1, 1, 3]`, `[9, 7, 7, 5] → [1, 2, 2, 4]`, zehn gleiche Punkte → zehnmal Rang 1. Keine künstliche Partei oder Sortierung nach nicht spezifizierten Tie-Breakern.
