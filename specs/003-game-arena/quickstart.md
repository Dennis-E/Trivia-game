# Quickstart: Validierung der Spielarena

Voraussetzung: Node.js 24 und die vorhandenen Projektabhängigkeiten. Die folgenden Schritte sind Abnahmeanweisungen und behaupten kein bereits bestandenes Ergebnis.

```powershell
npm test
npm run build
npm run dev
```

Die ausgegebene lokale Adresse in einem Browser öffnen. Für Speicherfälle einen isolierten Test-Ursprung verwenden; vorhandene persönliche Spielstände nicht löschen oder überschreiben.

1. Bei 1280 × 720 CSS-Pixeln im Querformat für alle Personenzahlen 2–10 die direkten Modusoptionen prüfen. Für sieben Personen drei Teams wählen und 3/2/2-Mitglieder, eindeutige Farben, Teamnamen, große einzelne Avatare und die vollständige ringförmige Aufstellung kontrollieren. Fehlende alte Texte und Schaltflächen verifizieren.
2. Alle Ansichten bei 1280 × 720 und größer durchlaufen: zehn Personen mit maximal zulässigen Namen einschließlich breiter und lettischer Zeichen, Teamnamen, Wand, alle 58 Original- und Alternativkarten, jede aufgedeckte Lösung mit Varianten/Quelle, zehn bewertete Felder, Zusammenfassung, Endstand, Wiederaufnahme und Fehlermeldungen. Tatsächliche horizontale und vertikale Überläufe, abgeschnittene oder überlappende Inhalte, berechnete Schriftgrößen von mindestens 14 CSS-Pixeln, Fokus und Touch-Ziele prüfen; versteckte Scrollleisten allein sind kein Erfolg.
3. Größen auf 1279 × 720, 1280 × 719 und Hochformat ändern. Den Hinweis und das Vollbildsymbol prüfen; anschließend wieder auf 1280 × 720 wechseln. Unfertige Namenseingaben, Teamverteilung, Popup und Spielzustand müssen erhalten bleiben.
4. Auf jeder Ansicht Vollbild aktivieren und beenden; externes Beenden sowie eine verweigerte oder nicht unterstützte Anfrage prüfen. Fehler müssen zweisprachig sichtbar sein und der Spielzustand unverändert bleiben.
5. Wand mit 30 Positionen prüfen: je fünf Sterne, Stufen eins bis fünf jeweils korrekte Füllung, zugänglicher Kategorie-/Stufenname und keine „Choose“-Beschriftung. Original- und Alternativkarten müssen an ihrer richtigen Position bleiben.
6. Neue Partie starten: das Popup nennt die startende Partei und sperrt Kartenwahl bis zur Bestätigung. Nach richtig, falsch, Passen und Kartenende stimmen der getrennte Zugbereich, die Punkte und die farblich plus nichtfarblich markierten Ergebnisse. Nach Wiederaufnahme erscheint das Start-Popup nicht erneut.
7. Version-1- und Version-2-Spielstände, unbekannte historische Zuordnungen, offene und bewertete Felder, Speicherfehler, Revanche und Gleichstand kontrollieren. Vor dem bestätigten Fortsetzen darf der ursprüngliche Eintrag nicht überschrieben werden.
8. Für beide Namensarten den festgelegten Grenzwert, breite Zeichen, lettische Zeichen, Einfügen über der Grenze und nichtleere Eingaben testen. Überschreitungen müssen verständlich angezeigt werden; ursprüngliche Eingaben dürfen nicht unerklärt abgeschnitten werden. Eventuell gekürzte Inhalte beider Sprachen auf unveränderte Bedeutung, richtige Antworten, Varianten, Quellen und stabile IDs prüfen.

Für Einzelheiten siehe [UI-Vertrag](contracts/ui.md) und [Datenmodell](data-model.md). Für neue Namen gelten höchstens 16 UTF-16-Codeeinheiten und zusätzlich höchstens 78 CSS-Pixel Textbreite in `700 14px system-ui`; breite Zeichen benötigen entsprechend mehr Platz. Bestehende Spielstände unterliegen dieser Eingabegrenze nicht. Falls die vollständige Darstellung nach sinnwahrender Kürzung und Namensbegrenzung bei der Mindestgröße nicht gelingt, Einschränkung nicht verstecken, sondern Nutzerentscheidung einholen.

## Prüfergebnis

- Chromium: 58 Karten, jeweils alle zehn Auswahl- und Aufdeckzustände, vollständig richtige Karte und alle zehn Detailansichten bei 1280 × 720 auf Elementüberlauf und Mindestschrift geprüft; außerdem alle zehn falschen Bewertungen und 58 Karten bei 1920 × 1080 auf Überlauf geprüft. Keine Inhaltskürzung war dafür erforderlich.
- Aufstellungen für 2–10 Personen und zulässige Teamzahlen, 7/3-Verteilung, Größenwechsel, Starterdialog, Zugwechsel, Wiederaufnahme, Gleichstand, Revanche und Vollbild inklusive Fehlerfall wurden stichprobenartig im Browser geprüft. `npm test` und `npm run build` bestanden.
- Offen: vollständige Touch- und Zwischenablageprüfung, Vollbild auf jeder einzelnen Ansicht sowie die vollständige Prüfung aller Fehler- und Wiederaufnahmeszenarien im Browser. Die entsprechenden Aufgaben bleiben daher unmarkiert.
