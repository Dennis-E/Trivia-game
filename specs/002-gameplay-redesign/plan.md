# Implementation Plan: Best game ever – Spielablauf und Oberfläche

**Branch**: `002-gameplay-redesign` (Spec-Kit-Featurekennung; kein Branch wurde erstellt) | **Date**: 2026-12-08 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from [spec.md](spec.md)

## Summary

Die bestehende statische Anwendung erhält eine durchgehend zweisprachige Oberfläche mit Flaggen, einen vereinfachten Aufbau für Personen und Teams, eine ringförmige Start- und Kartenansicht, sofortige manuelle Auflösung aller Fragetypen sowie Parteifarben, Gesamtpunktanzeige und Vollbild. Die Reihum-Regeln und die Speicherung bleiben zustandsbasiert; gültige Version-1-Spielstände werden ausdrücklich migriert. Designentscheidungen stehen in [research.md](research.md), Zustände in [data-model.md](data-model.md) und die Benutzeroberfläche in [contracts/ui.md](contracts/ui.md).

## Technical Context

**Language/Version**: TypeScript, Node.js 24 für Entwicklung und Tests.

**Primary Dependencies**: Vite und TypeScript; native Browserfunktionen, keine neue Laufzeitbibliothek geplant.

**Storage**: Versionierter Spielstand in `localStorage` unter dem bestehenden Schlüssel `quizrunde.game`.

**Testing**: `node --test` über `npm test`; `npm run build` einschließlich TypeScript-Prüfung; gezielte Browserprüfungen für Eingabe, Layout, Vollbild und Neuladen.

**Target Platform**: Aktuelle Desktop- und mobile Browser mit Tastatur- und Touchbedienung; 320 CSS-Pixel schmal bis Laptop/TV.

**Project Type**: Backendfreie statische Webanwendung.

**Performance Goals**: Kein zusätzlicher Bestätigungs- oder Netzwerkschritt zwischen Feldwahl und Auflösung; Aktionen reagieren unmittelbar auf dem Gerät.

**Constraints**: Die zehn zweisprachigen Felder und die zentrale Frage bleiben bei 320 CSS-Pixeln bedienbar und lesbar; bei Bedarf ist ein klar erkennbarer, tastaturbedienbarer horizontaler Bildlauf zulässig. Keine Bedieninformation ausschließlich durch Farbe oder Flagge. Speicherfehler explizit anzeigen. Kein Netzwerk für das laufende Spiel erforderlich.

**Scale/Scope**: 2–10 Personen, maximal 5 Teams, 3 Runden, 30 Wandpositionen mit je 10 Feldern und bestehendem Alternativkartenfundus.

## Constitution Check

**Vor Phase 0**: `.specify/memory/constitution.md` enthält ausschließlich eine unbefüllte Vorlage; daraus lassen sich keine projektspezifischen Gates ableiten. Es werden daher keine erfundenen Prinzipien als bindend ausgegeben.

**Nach Phase 1**: Keine festgelegten Constitution-Gates verletzt. Die Spezifikation und die hier beschriebenen Prüfungen bleiben verbindlich; die fehlende Projektverfassung ist als bestehende Lücke dokumentiert.

## Project Structure

### Documentation (this feature)

```text
specs/002-gameplay-redesign/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── contracts/
│   └── ui.md
├── quickstart.md
└── tasks.md             # erst durch /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── content/             # bestehende Fragen, Alternativkarten und Validierung
├── game/
│   ├── game.ts          # Spielaktionen und Wertung
│   ├── setup.ts         # Personen- und Teamlogik
│   ├── storage.ts       # Prüfung und Migration alter Spielstände
│   └── types.ts         # Zustands- und Aktionstypen
├── ui/
│   ├── setup.ts         # Personen, Teamnamen, Startaufstellung
│   └── game.ts          # Wand, Karte, Punkte und Ergebnis
├── main.ts              # Start, Wiederaufnahme und Fehleranzeige
└── style.css            # responsives Layout und Zustandsdarstellung
tests/
├── setup.test.js
├── game.test.js
├── persistence.test.js
├── content.test.js
└── catalog.test.js
```

**Structure Decision**: Die vorhandene TypeScript-/Vite-Struktur wird beibehalten. Gemeinsame zweisprachige Darstellung und Vollbildverhalten werden nur soweit nötig gemeinsam genutzt; Fragen und Alternativkarten bleiben unverändert. `index.html` und `README.md` werden für Titel, Start und geänderte Regeln angepasst.

## Implementation Approach

1. **Spielkern und Migration zuerst**: Aufdecken direkt bei Feldwahl; gemeinsame manuelle Bewertung für offene und Wahr/Falsch-Felder; Reihum-Wechsel, Passen, Punkte und Kartenende beibehalten. Feldresultate mit Parteizuordnung versioniert speichern und Version 1 nach [data-model.md](data-model.md) migrieren. Wiederholte Aktionen bleiben revisionsgeschützt.
2. **Einrichtung**: Ausgefüllte letzte Namenszeile erhält vorwärts per Tab eine neue Zeile; Touch erhält eine zusätzliche Hinzufügen-Aktion. Leere Namen werden beim Fortfahren herausgefiltert. Bestehende Teamverteilung wiederverwenden, Teamnamen bearbeiten und gültige eindeutige Avatare zufällig ändern.
3. **Präsentation**: Gemeinsame EN/LV-Darstellung, zugängliche Parteifarben und eine kreisförmige Ansicht für Aufstellung und Karte; fokussierte Aktionen und lesbare Inhalte auch bei engem Bildschirm. Nur Gesamtpunkte sichtbar, interne Sicherung bleibt bestehen.
4. **Integration**: Vollbild mit sichtbarem Fehler bei Ablehnung; Fortsetzen, Revanche, Quelle, Alternativkarten und Content-Warnung erhalten. Dokumentation auf tatsächliche neue Regeln und Startanleitung aktualisieren.
5. **Nachweis**: Bestehende Tests gezielt an die geänderten Regeln anpassen und Regressionen für jede Migrationsphase, Feldzuordnung, Zugwechsel und Spielende ergänzen. Browserabläufe anhand [quickstart.md](quickstart.md) ausführen.

## Complexity Tracking

Keine Constitution-Verletzung bekannt. Zusätzliche Zustandsversion und Migrationslogik sind wegen vorhandener gespeicherter Partien und neuer Feldzuordnung erforderlich.
