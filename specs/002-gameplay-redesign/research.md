# Research: Best game ever

## Sofortige Auflösung und Reihum

- **Decision**: Feldwahl führt für beide Kartentypen direkt in einen gemeinsamen Bewertungszustand. Die Gruppe bewertet die zuvor mündlich gegebene Antwort manuell. Richtige und falsche Antworten laufen über dieselbe revisionsgeschützte Wertung; nach falscher Antwort scheidet die Partei für die aktuelle Karte aus.
- **Rationale**: Dies entspricht den bestätigten Nutzerentscheidungen und vermeidet den bisherigen zusätzlichen Aufdecken-Schritt. Pass und Kartenende bleiben unverändert.
- **Alternatives considered**: Wahr/Falsch automatisch auswerten würde eine zusätzliche Auswahl vor der Auflösung erfordern; Serienmodus weiterführen widerspricht der Spezifikation.

## Speicherung und Migration

- **Decision**: Den bestehenden Speicherschlüssel beibehalten, aber ein neues Format mit Version 2 und expliziten Feldresultaten verwenden. Version 1 vor der Migration nach ihren eigenen Regeln validieren; danach migrieren, gegen Version 2 und den aktuellen Katalog prüfen und erst bei bestätigtem Fortsetzen erfolgreich speichern.
- **Rationale**: `usedFields` enthält bisher weder richtige/falsche Wertung noch Partei. Keine historische Zuordnung darf erfunden werden. Bei Schreibfehler bleibt das alte gespeicherte Dokument unangetastet und der Fehler wird angezeigt.
- **Alternatives considered**: Alte Daten überschreiben oder alle alten Felder einer Partei zuweisen wäre verlustbehaftet; alte Spielstände ablehnen widerspricht FR-017.
- **Phasen**: `open-selected`, `open-revealed` und `true-false` mit ausgewähltem Feld werden zu „aufgedeckt, Bewertung ausstehend“. `streak-decision` wird ohne erneute Wertung zum nächsten aktiven Reihum-Zug; bei nur einer aktiven Partei bleibt diese am Zug. `wall`, `select`, `summary` und `finished` behalten ihre Bedeutung. Bestehende Punkte, Feld- und Karten-IDs, Auswahl, Reihenfolge und Revision bleiben nachvollziehbar.

## Parteifarben und Punktdarstellung

- **Decision**: Bis zu zehn feste, innerhalb einer Partie eindeutige Farb-IDs anhand der festen Parteireihenfolge vergeben und speichern. Für korrekt beantwortete Felder zusätzlich Parteisymbol und/oder -nummer sowie zugänglichen Namen anzeigen. Die prominent angezeigte Zahl ist gesichert plus aktuell vorläufig.
- **Rationale**: Farben allein sind nicht barrierefrei; stabile IDs verhindern Farbwechsel nach Reload. Die Summe entspricht FR-014, ohne die bestehende Risikoabrechnung zu ändern.
- **Alternatives considered**: Farbe nur zufällig bei jedem Rendern zuweisen oder die gesicherten Punkte mit den vorläufigen vermischen würde Zuordnung beziehungsweise korrekte Verlustrechnung gefährden.

## Responsiver Ring und Tastatur

- **Decision**: Frage und zehn Felder als ringförmige, zweisprachige Karte mit regulärer DOM-Reihenfolge und sichtbarem Fokus gestalten. Falls der Inhalt bei 320 CSS-Pixeln nicht ohne Überlappung lesbar ist, einen als solchen erkennbaren, per Tastatur und Touch nutzbaren horizontalen Bildlauf für die ringförmige Fläche vorsehen. Keine Textabschneidung oder unlesbar kleine Schrift.
- **Rationale**: Die vorhandenen Felder enthalten teilweise lange Hinweise in zwei Sprachen. Eine feste Verkleinerung aller Inhalte auf Telefonbreite könnte weder Lesbarkeit noch die Ringform gewährleisten.
- **Alternatives considered**: Kleinschrift, verdeckte Überlappung oder automatische Umstellung auf ein Rechteckraster erfüllen die Vorgaben nicht.

## Spieleranlage und Vollbild

- **Decision**: Nur vorwärts gerichtetes Tab im letzten ausgefüllten Namensfeld erzeugt eine Zeile und setzt den Fokus; Shift+Tab und Tab bei zehn Personen behalten normale Navigation. Eine separate, zweisprachige Hinzufügen-Aktion ermöglicht dieselbe Funktion per Touch. Avatarwechsel nutzt freie Avatare und wird bei leerer Auswahl deaktiviert.
- **Rationale**: Die Vorgabe verlangt gleichzeitige Bedienbarkeit mit Tastatur und Touch sowie eindeutige Avatare. Bei zehn vergebenen Avataren ist kein anderer vorhandener Avatar verfügbar.
- **Decision**: Vollbild über die unterstützten nativen Browserfunktionen umschalten; nach einem verweigerten Aufruf einen verständlichen Hinweis anzeigen. Externes Beenden aktualisiert die Anzeige; kein Spielzustand hängt vom Vollbild ab.
- **Alternatives considered**: Tastaturnavigation global abfangen oder Vollbild nur visuell simulieren würde Bedienung beziehungsweise Erwartung verletzen.
