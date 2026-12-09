# Research: Best game ever – Spielarena

## Gemeinsamer Rahmen und Größenänderung

**Decision**: Einen dauerhaft vorhandenen Rahmen mit einer zentralen Vollbildsteuerung und einer Größenprüfung für mindestens 1280 × 720 CSS-Pixel im Querformat verwenden. Den aktuellen Ansichtsinhalt bei Unterschreitung ausblenden und für Bedienung deaktivieren, nicht durch Neuerstellung zurücksetzen.

**Rationale**: `showSetup` hält Eingaben und Teamaufstellung derzeit in Funktionszustand; ein vollständiger Neustart beim Größenwechsel würde sie verlieren. Vollbild befindet sich bislang nur in `showGame`, während `main.ts` eigene Start- und Fehleransichten erzeugt.

**Alternatives considered**: Vollbild pro Ansicht verdoppeln (mehrere Listener und inkonsistente Fehlerbehandlung); Scrollen oder Ausweichen auf Hochformat (widerspricht der bestätigten Spezifikation).

## Kompakte Arena

**Decision**: Flexible, an die verfügbare Fläche angepasste Layouts für Personen, Wand, Punkte und den Kartenring; sichtbare Texte bleiben mindestens 14 CSS-Pixel groß. Neue Personen- und Teamnamen werden begrenzt; vorhandene Kartentexte werden bei Bedarf sinnwahrend gekürzt. Größe und tatsächliche Überläufe jeder relevanten Ansicht im Browser prüfen.

**Rationale**: Der aktuelle feste Aufstellungsring ist `70rem` breit und `40rem` hoch; Kartenring und Wand setzen Mindestbreiten und scrollbare Bereiche voraus. Schon ein reines Ausblenden von Scrollleisten würde Inhalte abschneiden.

**Alternatives considered**: feste Pixel-Koordinaten für alle Größen oder starkes Verkleinern ohne Lesbarkeitsprüfung. Beides kann Text, Sprachzeilen oder Aktionen unzugänglich machen.

**Feasibility gate**: Der bestehende Inhaltsvalidator legt keine maximale Textlänge, Anzahl von Varianten oder Quellen fest. Die momentanen 58 Original- und Alternativkarten wurden gemessen: längster kombinierter Hinweis EN/LV 114 Zeichen; längster einzelner Hinweis 62, längste Frage 85 und längste Lösung 54 UTF-16-Codeeinheiten; höchstens eine Variante und eine Quelle pro Feld, keine Fakten. Diese Zeichenwerte sind keine Breiten- oder Platzgarantie. Beispiel für eine 54 Zeichen lange Lösung ist ein vollständiger Filmtitel, dessen fachlich richtige Antwort nicht einfach verstümmelt werden darf. Alle Karten und Grenznamen werden mit der tatsächlich verwendeten Schrift im Browser gemessen. Eingaben zunächst auf 16 UTF-16-Codeeinheiten und zusätzlich auf die verfügbare dargestellte Breite begrenzen; dieser Entwurfswert muss unter den härtesten Layoutfällen bestätigt oder angepasst werden. Bei künftig hinzugefügtem Inhalt verhindern Layouttests erneut unbemerkten Überlauf. Sind 14 px, vollständige Anzeige und kein Scrollen selbst nach sinnwahrender Kürzung und Begrenzung nicht erreichbar, vor einer weiteren Verhaltensänderung die Nutzerentscheidung einholen.

**Alternatives considered**: nur Zeichen zählen (unterschiedliche Zeichenbreiten und Umbrüche); Ellipsen oder Abschneiden (verbergen Inhalte); beliebig kleine Schrift (widerspricht der Mindestgröße); Varianten oder Quellen weglassen (ändert die Spielinformation).

**Saved games**: Die Nutzerangabe geht davon aus, dass keine bestehenden Spielstände mit überlangen Namen vorliegen. Neue Eingaben werden bei der Einrichtung validiert; vorhandene Version-1-/Version-2-Speicherstände werden nicht allein durch Einführung neuer Eingabegrenzen verworfen oder automatisch verändert.

## Farben und Teambildung

**Decision**: Die bestehende ausgeloste Reihenfolge der Parteien beibehalten und Farbe derselben Reihenfolge bereits in der Aufstellung über eine gemeinsame Palette zuweisen; eine zusätzliche Nummer oder ein Symbol ergänzt die Farbe.

**Rationale**: `createGame` setzt Farben deterministisch nach Parteienindex, und Version 2 speichert die Farb-ID. Eine separate Zufallsfarbe in der Aufstellung könnte nach Start und Wiederaufnahme abweichen. `makeTeams` und `validTeamCounts` decken die vorhandenen Teamgrenzen bereits ab.

**Alternatives considered**: neue Farbzuteilung beim Start oder Austausch der gespeicherten IDs; beides birgt Farbwechsel beziehungsweise unnötige Migration.

## Starthinweis

**Decision**: Ein zugängliches, bestätigungspflichtiges Popup beim expliziten Start einer neuen Partie, nachdem der neue Spielstand erfolgreich gespeichert ist; beim Fortsetzen keines anzeigen.

**Rationale**: `choice` und Parteienreihenfolge bestimmen bereits die erste wählende Partei. Ein flüchtiger UI-Zustand unterscheidet den expliziten Neustart von der Wiederaufnahme und benötigt keine neue Speicherversion.

**Alternatives considered**: neuen gespeicherten Spielzustand einführen; dieser wäre für die bestätigte Anforderung „beim Fortsetzen nicht erneut“ nicht notwendig.

## Sterne

**Decision**: Die Stufe eins bis fünf aus der Reihenfolge von `content.difficulties` ableiten und fünf Sterne je Position darstellen; verbrauchte Positionen sind zusätzlich als gespielt markiert. Die zugängliche Beschriftung nennt Kategorie und Stufe.

**Rationale**: Karten-IDs und alternative Karten unterscheiden sich, die fünf Kategorieniveaus und ihre Reihenfolge sind hingegen im vorhandenen Inhalt definiert.

**Alternatives considered**: Stufe aus Karten-ID oder englischer Bezeichnung ableiten; dies wäre bei Alternativen oder Übersetzungen fragil.
