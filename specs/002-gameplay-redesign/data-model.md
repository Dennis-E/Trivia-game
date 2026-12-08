# Data Model: Best game ever

## Person und Partei

- **Person**: stabile ID, nichtleerer Name und eindeutig vergebener Avatar. In der Eingabe dürfen vorübergehend leere Zeilen existieren; sie sind keine Personen.
- **Partei**: stabile ID, nichtleerer Einzel- oder Teamname, Mitglieder, Symbol, gesicherte Punkte und eindeutige Farb-ID. Neue Partien enthalten zwei bis zehn Parteien; Teams enthalten je mindestens zwei Personen, balanciert auf höchstens ein Mitglied Unterschied.
- **Angezeigte Punkte**: `gesichert + vorläufig` während einer Karte, sonst gesichert. Diese abgeleitete Zahl kann bei einer falschen Antwort sinken; sie ersetzt nicht die internen getrennten Werte.
- **Farben**: höchstens zehn eindeutig vergebene IDs, deterministisch aus der festen Reihenfolge ableitbar und im Spielstand gespeichert. Symbole/Nummern und zugängliche Namen ergänzen die Farbe.

## Karte und Feldresultat

- Die bestehende Karte besitzt eine feste ID, eine gemeinsame Frage, einen Typ und zehn eindeutige Feld-IDs. Alternativkarten werden weiter pro Wandposition ausgewählt und ihre IDs gespeichert.
- Ein belegtes Feld erhält genau ein Resultat: `correct` mit vorhandener Partei-ID, `incorrect` ohne Gewinnerzuordnung oder `unknown` für nicht rekonstruierbare ältere Ergebnisse.
- Resultate beziehen sich nur auf gewertete Felder; das aktuell zur Bewertung ausgewählte Feld ist noch nicht gewertet. Eine falsche Antwort darf nicht als richtiger Gewinn einer Partei erscheinen.
- Die Zuordnung einer früheren richtigen Antwort bleibt auch nach dem späteren Verlust vorläufiger Punkte erhalten.

## Spielzustand und Übergänge

- **Partie**: Revision, feste Parteienreihenfolge, gewählte 30 Karten-IDs, verbrauchte Karten, Wahlindex und Phase. Eine neue Partie nutzt ausschließlich Reihum.
- **Kartenstand**: Karten-ID, zehn Feld-IDs, gewertete Feldresultate, gegebenenfalls ausgewähltes Feld, aktive Partei-IDs, aktuelle Partei und vorläufige Punkte je Partei.
- **`wall → select`**: Freie Karte wählen; die wählende Partei beginnt.
- **`select → revealed`**: Freies Feld wählen; Lösung erscheint sofort, ohne Punktänderung. Passen ist nur vor Feldwahl erlaubt.
- **`revealed → select`**: Einmalig manuell richtig/falsch bewerten, Resultat und Punkte speichern; bei falsch aktuelle Partei entfernen und ihre vorläufigen Punkte auf null setzen; nächste aktive Partei wählen.
- **`revealed/pass → summary`**: Nach zehntem gewerteten Feld oder Ausscheiden aller Parteien die noch offenen Punkte aktiver Parteien einmalig sichern.
- **`summary → wall/finished`**: Nächste Partei wählt oder der Endstand erscheint. Revanche übernimmt gespeicherte Namen und Avatare, aber nicht Punkte, Wand oder Feldresultate.
- Jede Aktion erwartet die aktuelle Revision; doppelte oder veraltete Aktionen ändern den Zustand nicht. Der neue Zustand wird erst nach erfolgreicher Speicherung angezeigt.

## Version-1-Migration

1. Version 1 anhand ihrer ursprünglichen Struktur validieren; unbekannte Versionen, beschädigte Daten und nicht auflösbare Karten ausdrücklich melden.
2. Bestehende Parteien, Punkte, gewählte und verbrauchte Karten, Felder, aktive Parteien und Auswahl übernehmen; jeder Partei eine stabile, eindeutige Farb-ID geben.
3. Jedes bereits gewertete Feld als `unknown` übernehmen. Keine Partei und kein richtig/falsch-Ergebnis dafür ableiten.
4. `open-selected`, `open-revealed` und `true-false` mit bestehender Auswahl werden `revealed`; es erfolgt dabei keine Wertung. Ein gespeicherter `streak-decision`-Zustand geht ohne neue Punkte zum nächsten aktiven Reihum-Zug über; `select`, `wall`, `summary` und `finished` bleiben entsprechend erhalten.
5. Das migrierte Ergebnis und die zugehörigen Karten validieren. Erst nach bewusster Auswahl von „Fortsetzen“ Version 2 speichern; bei Fehler keine Erfolgsmeldung und keine absichtliche Löschung des ursprünglichen Eintrags.
