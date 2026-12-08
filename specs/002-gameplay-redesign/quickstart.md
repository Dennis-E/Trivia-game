# Validation quickstart

Nach der Implementierung Node.js 24 und die vorhandenen Projektabhängigkeiten verwenden:

```powershell
npm test
npm run build
npm run dev
```

Die vom Entwicklungsserver angezeigte Adresse öffnen; alternativ unter Windows `start-quiz.cmd` starten. Diese Anleitung beschreibt Prüfungen, nicht bereits bestandene Ergebnisse.

1. Mit zwei Personen starten; aus dem letzten ausgefüllten Namensfeld vorwärts mit Tab weitere Zeilen erzeugen. Zehn Personen, Rückwärts-Tab, leere Zeilen, Hinzufügen per Touch und Avatarwechsel mit und ohne freien Avatar prüfen.
2. Bei sieben Personen drei Teams wählen: eine 3/2/2-Verteilung, benennbare Teams, erneutes Mischen und die ringförmige „Let's go“-Ansicht überprüfen.
3. Eine offene und eine Wahr/Falsch-Karte testen: mündlich antworten, Feld anklicken, unmittelbare Lösung und Quellenlink prüfen, manuell richtig beziehungsweise falsch bewerten. Nach jeder Bewertung müssen Punkte und nächste aktive Partei korrekt sein. Passen, Ausscheiden und zehntes Feld prüfen.
4. Richtig beantwortete Felder auf Partei, Farbe und zusätzliche Kennzeichnung prüfen; aufgedeckte und bereits bewertete Zustände neu laden. Einen gültigen Version-1-Spielstand für jede alte Phase und einen beschädigten Stand prüfen; unbekannte historische Zuordnungen bleiben neutral.
5. Einrichtung, Wand, Karte und Endstand auf Laptop und bei 320 CSS-Pixeln prüfen. Beide Sprachfassungen müssen gleich groß und mit Flagge lesbar sein; Feldring, etwaiger Bildlauf und alle Aktionen funktionieren mit Tastatur und Touch.
6. Vollbild aktivieren, extern beenden und, soweit testbar, verweigern. Der Spielstand bleibt jeweils unverändert. Rematch, Gleichstand, Alternativkarten und Speicherfehler kontrollieren.

Die genauen UI- und Migrationsregeln stehen in [contracts/ui.md](contracts/ui.md) und [data-model.md](data-model.md).
