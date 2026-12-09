# Quickstart: Validierung der frischen Partie

Voraussetzungen: Node.js 24, vorhandene Projektabhängigkeiten und ein Browser. Dies ist ein Abnahmeleitfaden, keine Behauptung bereits bestandener Tests. Keine persönlichen Spielstände löschen; für Browserprüfungen einen neuen isolierten Ursprung verwenden.

```powershell
npm test
npm run build
npm run dev
```

1. **Kein Speichern**: Auf isoliertem Ursprung nacheinander keinen, einen gültigen und einen ungültigen alten Spielstand bereitstellen. Öffnen und Neuladen müssen jeweils leere Eingabe zeigen. Namen, Modus, offene Antwort, Punkte und Endstand durchspielen; nach Neuladen beginnt die Eingabe erneut. Instrumentierung für Speicherlese-/Schreib-/Löschzugriffe verwenden und Altwerte vor/nach der Partie bytegenau vergleichen.
2. **Spieler und Avatare**: 2–10 Personen per Tab und auf einem Touch-fähigen Testgerät bzw. mit Touch-Emulation eingeben. Die zusätzliche leere Zeile muss beim Tippen und Einfügen in der letzten Zeile ohne Fokus-/Cursorverlust erscheinen, bis zehn erreicht sind. Leere Zeilen ignorieren, leere/überlange Namen prüfen, Change bei zehn Personen mehrfach testen, mindestens 20 Motive und drei Motivgruppen prüfen. Eine Spalte und „Start game“, kein „Add player“.
3. **Modi und Starter**: Einzelspiel muss ohne Aufstellung zum Starterdialog führen; vor Bestätigung keine Kartenwahl. Für 4–10 Personen alle zulässigen Teamzahlen prüfen, bei 7/3 insbesondere Größen 3/2/2, Teamnamen und Farbstabilität. Starterdialog erscheint nur zu Beginn der jeweiligen neuen Partie, auch nach Revanche.
4. **Antworten**: Offenes Feld direkt wählen, Lösung, Varianten, Fakten und alle Quellen im Dialog prüfen. Andere Spielaktionen müssen gesperrt bleiben, Vollbild und Quellen erreichbar sein. Korrekt, falsch, Pass, doppelte Eingaben und veraltete Aktionen testen; Punkte, Farbe, nächste Partei und Kartenabschluss vergleichen. Bereits bewertete Antworten erneut öffnen.
5. **Inhalt**: Für alle 30 Positionen Original und jede Alternative inventarisieren. An jeder Kategorie alle Paare von Kandidaten unterschiedlicher Stufen auf fachlich verschiedene Konzepte prüfen; keine Paraphrasen als Unterschied werten. Alle zehn Felder jeder spielbaren Karte gegen gemeinsame Frage, Lösung, Varianten, Quellen und EN/LV prüfen. Besonders die zuvor unvollständigen Importkarten und ihre Ergänzungen prüfen. Strukturelle Tests ergänzen fachliche Prüfung, ersetzen sie aber nicht.
6. **Ergebnis**: Drei Runden vollständig oder mit reproduzierbar erzeugten Spielzuständen beenden. Zwei Parteien, eindeutige Plätze 1–3, `1,1,3`, `1,2,2,4` und zehn gemeinsame Sieger prüfen. Alle relevanten Namen und Punkte erscheinen; Revanche startet eine neue Partie. Feuerwerk mit aktivierter und deaktivierter reduzierter Bewegung prüfen.
7. **Größe und Bedienbarkeit**: Bei 1280 × 720 tatsächliche Element-, Text- und Scrollgrenzen sowie Überlappungen und berechnete Schriftgrößen prüfen: zehn vertikale Eingabezeilen mit breiten und lettischen Namen, jede spielbare Karte und jedes Antwort-Popup samt Quelle, volle Punkteanzeige, alle zehn Sieger und Fehlermeldungen. Auch größere Querformate, 1279 × 720, 1280 × 719 und Hochformat samt Rückkehr testen. Vollbild, externe Beendigung, Fehler, Fokus und Touch auf allen Ansichten einschließlich offener Popups prüfen.
8. **Flaggen und Abschluss**: In Zielbrowsern einschließlich Windows-Browsern ohne farbige Emoji-Flaggen prüfen, dass kleine Flaggenbilder statt `GB`/`LV` erscheinen, Sprachen identifizierbar sind und Texte gleich groß untereinander stehen. README auf flüchtige Partien aktualisieren und Inhaltswarnung beibehalten. Testergebnisse und nicht verifizierte Fälle dokumentieren.

Einzelheiten: [UI-Vertrag](contracts/ui.md), [Datenmodell](data-model.md), [Forschungsentscheidungen](research.md).

## Bisherige Ergebnisse

- Baseline vor Änderungen: 38 Tests und Build erfolgreich. Nach bisherigen Änderungen: 39 Tests und Build erfolgreich.
- Browser bei 1280 × 720: zehn Eingabezeilen und Revanche mit zehn Personen, eindeutige Avatarwahl, direkter Einzelstart, Starterdialog, Antwortdialog, korrekt/falsch und Antwortdetail geprüft. Drei Runden wurden tatsächlich abgeschlossen; zehn gemeinsame Sieger waren sichtbar. Teamtest mit sieben Personen ergab 3/2/2 und erlaubte das Umbenennen.
- Eine instrumentierte Browserpartie vom Neuladen bis zur Bewertung meldete keine Storage-Methodenaufrufe. Altwerte wurden in dieser Prüfung nicht angelegt oder verändert.
- Größenhinweis bei 1279 × 720, 1280 × 719 und Hochformat sowie Erhalt eines offenen Antwortdialogs nach Rückkehr geprüft.
- Tab zur nächsten Person, Fokus und Cursor beim Anfügen einer Zeile sowie Vollbild ein/aus bei offenem Antwortdialog in einer Browserstichprobe geprüft.
- Die Karten wurden anschließend nach fünf verschiedenen Fragenkonzepten je Kategorie neu zugeordnet; die ursprünglichen Karten gleicher Art sind Alternativen an derselben Position. Einzelheiten und Einschränkungen stehen in der [Inhaltsprüfung](../../docs/content-review.md).
- Offen: vollständige Quellen-/Übersetzungsprüfung, umfassende Messungen aller Karten und Fehlerzustände, reale Touch- und Windows-Flaggendarstellung sowie Vollbild auf allen Ansichten und reduzierte Bewegung. Die bisherigen Stichproben ersetzen diese Abnahme nicht.
