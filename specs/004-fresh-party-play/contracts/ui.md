# UI Contract: Frische Partie und abwechslungsreiche Fragen

## Globale Arena und Sprache

- Jede Ansicht behält den umrahmten Arenabereich, das oben rechts zugängliche Vollbildsymbol und den Größenhinweis unter 1280 × 720 CSS-Pixeln oder im Hochformat. Verkleinern und Wiedervergrößern erhalten Eingaben, Partie und offenen Dialog.
- Englisch und Lettisch stehen gleich groß untereinander, vor jeder Fassung ein lokal verfügbares, auf allen Zielbrowsern erkennbares Flaggenbild. Sprachattribute und verständliche zugängliche Namen bleiben erhalten; sichtbare Texte mindestens 14 CSS-Pixel.
- Alle Inhalte und Aktionen einschließlich Fehler und Popups bleiben bei der Mindestgröße vollständig sichtbar, ohne Überlauf, Überlappung oder Scrollen. Tastatur und Touch sowie Fokusführung funktionieren. Vollbild bleibt auch während eines Dialogs und beim Größenhinweis verfügbar.

## Start und Einrichtung

- Öffnen und Neuladen führen direkt zur leeren Personeneingabe; keine Wiederaufnahme, kein Laden, Überschreiben oder Löschen früherer Spielstände. Neuladen verwirft die aktuelle Partie.
- Namen und Avatare stehen in einer einzelnen vertikalen Liste. Sobald die letzte Zeile befüllt wird, erscheint bei weniger als zehn Zeilen eine weitere leere, per Touch erreichbare Eingabe. Tab springt zur nächsten Zeile; kein „Add player“-Knopf. „Start game“ führt zur Moduswahl.
- Avatarwechsel ist zufällig, ändert weder Namen noch andere Avatare und vermeidet bereits belegte Motive. Der Vorrat umfasst mindestens 20 Motive in drei erkennbar unterschiedlichen Gruppen. Die Change-Bedienung ist kleiner als der Avatar und bleibt erreichbar.
- Einzelspiel startet direkt ohne Aufstellung; Teamspiel behält zufällige ausgeglichene Aufstellung und editierbare Teamnamen. Die erste Partei wird vor der ersten Kartenwahl einmal angekündigt.

## Spiel und Antworten

- Wand mit sechs Kategorien, fünf Sternstufen und 30 Positionen bleibt; „Choose any open tile“ entfällt. Punkteanzeige zeigt großes Partei-Icon, kleineren Namen und Punkte nebeneinander, ohne Spielernummer.
- Jedes offene Feld öffnet sofort einen Dialog mit Hinweis, Lösung, Varianten, gegebenenfalls Fakten und Quellen sowie „Correct“ und „Wrong“ in beiden Sprachen. Bis zur Bewertung sind andere Spielaktionen gesperrt; Vollbild und Quellen bleiben erreichbar.
- Eine Bewertung kann nur einmal wirksam werden und aktualisiert die richtige Partei, Punkte und den nächsten Zug; die Detailansicht bereits bewerteter Felder bleibt zugänglich.
- Fünf Stufen einer Kategorie verwenden inhaltlich verschiedene Fragenkonzepte, auch wenn beliebige Alternativen gezogen werden. Die zehn Felder einer Karte beantworten jeweils ihre gemeinsame Frage.

## Ergebnis

- Nach Abschluss der dritten Runde zeigt ein Ergebnisdialog alle Parteien mit Wettbewerbsrang eins bis drei und ihre Punkte; alle Sieger sind optisch hervorgehoben, andere belegte Plätze kleiner. Geteilte Plätze überspringen die entsprechende Anzahl nachfolgender Rangnummern.
- Feuerwerk ist sichtbar; bei bevorzugter reduzierter Bewegung wird eine ruhige Darstellung angeboten. Bei zwei Parteien erscheint kein erfundener dritter Platz, bei zehn gleichen Punkten erscheinen alle zehn Sieger.
- Revanche erlaubt eine neue Einrichtung und erstellt keine Fortsetzung; der alte dauerhafte Speicher bleibt unberührt.
