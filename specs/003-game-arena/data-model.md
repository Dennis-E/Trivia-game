# Data Model: Best game ever – Spielarena

## Persistenter Spielstand

- **Person**: `id`, `name`, `avatar`; neue Namen werden bei Eingabe und Start auf das für die Arena geprüfte Limit und die verfügbare Textbreite geprüft. Ausgangswert für die Layoutprüfung: 16 UTF-16-Codeeinheiten; der endgültige Wert wird erst nach Messung festgelegt. Bei Überschreitung zweisprachiger Hinweis statt stiller Änderung. Bestehende gültige Speicherstände dürfen allein wegen neuer Eingabegrenzen nicht verworfen oder automatisch verändert werden.
- **Partei**: `id`, `name`, `symbol`, optionale `members`, `score` und gespeicherte eindeutige `color`-ID 0–9. Parteiindex und Farb-ID stimmen bei neu erstellten Partien überein; eine bestehende gespeicherte Farb-ID bleibt maßgeblich.
- **Partie**: unverändert `revision`, `mode`, `parties`, 30 `cardIds`, `usedCards`, `choice`, `phase` und `card`. Version 2 und die vorhandene Version-1-Migration bleiben lesbar.
- **Kartenstand**: `current`, aktive Parteien, vorläufige Punkte, ausgewähltes Feld und gespeicherte Feldresultate bleiben maßgeblich. Richtige Resultate referenzieren die Partei-ID; falsche und unbekannte Resultate bleiben neutral.

## Flüchtiger Ansichts- und Einrichtungszustand

- **Spielmodus**: Einzelspiel oder zulässige Teamzahl. Eine Aktion erzeugt genau eine Aufstellung; ein Größenwechsel darf keine Neuauslosung auslösen.
- **Teamname**: nichtleer, bei der Einrichtung auf dieselbe vorläufige Längengrenze und die verfügbare Breite wie Personennamen geprüft; der endgültige Grenzwert folgt aus dem Layouttest.
- **Aufstellung**: zufällig verteilte Mitglieder, editierbare Teamnamen, endgültige Reihenfolge und dazugehörige visuelle Farb-IDs. Bei „Let's go“ werden dieselben Parteien in derselben Reihenfolge an `createGame` übergeben.
- **Ansichtsgröße**: unterstützt nur, wenn Breite mindestens 1280, Höhe mindestens 720 CSS-Pixel und Breite größer als Höhe sind. Größenwechsel verändert keinen Spiel- oder Einrichtungszustand.
- **Vollbild**: aktueller Browserstatus ist Quelle für Symbol und zugängliche Bezeichnung; Änderungen außerhalb der Anwendung werden übernommen.
- **Starthinweis**: wird nur auf expliziten erfolgreichen Neustart geöffnet, enthält die erste Partei und blockiert die erste Kartenwahl bis zur Bestätigung. Laden eines vorhandenen Spielstands öffnet ihn nicht erneut. Keine zusätzliche Speicherung vorgesehen.
- **Aktive Partei**: auf der Wand `parties[choice % parties.length]`, bei aktiver Karte `card.current`; im Kartenende und Endstand keine fälschliche aktive Partei behaupten.
- **Schwierigkeitssterne**: Stufe = Index in der Liste der fünf `difficulties` plus eins; Sterne zeigen diese Stufe unabhängig von Original- oder Alternativkarten und auch an verbrauchten Positionen.
- **Kartentexte**: Frage, Hinweis, Lösung und Varianten dürfen bei Platzbedarf in EN und LV nur bedeutungserhaltend angepasst werden. Zugehörige Quellen, korrekte Lösungen, Karten- und Feld-IDs bleiben erhalten; die Prüfung umfasst auch die längsten zulässigen Namen.

## Übergänge und Fehler

1. Gültige Personen → direkte Moduswahl → einmalige zufällige Aufstellung → benannte Parteien → erfolgreiche Speicherung → Starthinweis → Wand.
2. Wiederaufnahme → gespeicherten Zustand prüfen → nach Bestätigung laden → Wand oder gespeicherte Kartenphase ohne Starthinweis.
3. Verkleinern/Hochformat → Hinweis und Vollbildsymbol, Ansicht und Eingaben bleiben erhalten → unterstützte Größe → unveränderter vorheriger Zustand.
4. Fehler beim Speichern oder bei Vollbild → explizite zweisprachige Meldung; kein vorgetäuschter Erfolg und keine stillschweigende Änderung des Spielstands.
