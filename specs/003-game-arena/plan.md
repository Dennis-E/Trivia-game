# Implementation Plan: Best game ever – Spielarena

**Branch**: `003-game-arena` (Spec-Kit-Featurekennung; kein Git-Repository) | **Date**: 2026-12-08 | **Spec**: [spec.md](spec.md)

**Input**: [Feature specification](spec.md)

## Summary

Die vorhandene Browser-Anwendung erhält einen gemeinsamen Arenarahmen mit stets verfügbarem Vollbildsymbol, direkte Spielmodus-Schaltflächen, eine kompakte Teamaufstellung, eine Stern-Kartenwand sowie einen einmaligen Starthinweis und einen getrennten Zugbereich. Ab 1280 × 720 CSS-Pixeln im Querformat müssen alle Ansichten mit mindestens 14 CSS-Pixeln Schriftgröße ohne Scrollen oder Abschneiden funktionieren. Dafür werden Namen bei der Einrichtung begrenzt und Kartentexte bei Bedarf bedeutungserhaltend gekürzt. Darunter bleibt die Arena mit Vollbild und Größenhinweis verfügbar, ohne Eingaben oder Spielzustand zu verlieren. Die bestehenden Spielregeln, Kartenauswahl und Spielstände bleiben erhalten.

## Technical Context

**Language/Version**: TypeScript 5.9; Node.js 24 für Entwicklung und Tests.

**Primary Dependencies**: vorhandene DOM- und CSS-Implementierung, Vite 7; keine neue Laufzeitbibliothek geplant.

**Storage**: `localStorage`, Schlüssel `quizrunde.game`, bestehendes Version-2-Format und Version-1-Migration.

**Testing**: `npm test` (`node --test`), `npm run build`; zusätzliche gezielte Browserprüfungen einschließlich Größenmessungen, Tastatur, Touch und Vollbild.

**Target Platform**: Browser mit mindestens 1280 × 720 verfügbaren CSS-Pixeln im Querformat; kleinere Ansichten zeigen einen Hinweis. Vollbild ist abhängig von Browserunterstützung.

**Project Type**: lokale zweisprachige Single-Page-Browseranwendung ohne Serverzustand.

**Performance Goals**: Umschalten zwischen Ansichten und Größenänderungen ohne merkliche Verzögerung; keine willkürliche Leistungsgrenze ohne Messbasis.

**Constraints**: kein Scrollen und kein Abschneiden auf unterstützter Fläche; sichtbare Spieltexte mindestens 14 CSS-Pixel; Englisch und Lettisch gleich groß untereinander; Tastatur- und Touch-Bedienung; Speicher- und Vollbildfehler sichtbar; keine Änderung bestehender Punkte, Karten-/Feld-IDs, fachlich richtiger Antworten oder Quellen.

**Scale/Scope**: 2–10 Personen, maximal 10 Parteien oder 5 Teams; 30 Positionen, 5 Stufen, 10 Felder je Karte; alle 58 vorhandenen Original- und Alternativkarten einschließlich erforderlicher bedeutungserhaltender Textkürzungen. Multiplayer, dauerhafte Bestenliste, Smartphone-Mitspielen und neue Fragen nach Schwierigkeitsgrad aus `to-do.md` gehören nicht zu diesem Feature.

## Constitution Check

**Vor Phase 0**: `.specify/memory/constitution.md` enthält ausschließlich unveränderte Vorlagenplatzhalter und keine ratifizierten Projektprinzipien. Es bestehen daraus keine prüfbaren zusätzlichen Gates. Die Tests, bestehende Datenkompatibilität und die Spezifikation bleiben verbindlich.

**Nach Phase 1**: Keine neue Abhängigkeit oder Speicherung erforderlich. Wiederaufnahme und Fehlerbehandlung bleiben erhalten. Die Größenprüfung umfasst alle vorhandenen Karten, längste zulässige Namen, tatsächliche Textbegrenzungen und die Mindestschriftgröße. Falls selbst nach sinnwahrender Kürzung und geeigneten Eingabegrenzen die Anforderungen nicht gemeinsam erreichbar sind, wird vor einer weiteren Einschränkung Rücksprache gehalten.

## Project Structure

### Documentation (this feature)

```text
specs/003-game-arena/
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
├── main.ts              # Start, Wiederaufnahme und gemeinsame Ansicht
├── ui/
│   ├── setup.ts         # Moduswahl und Aufstellung
│   ├── game.ts          # Wand, Karte, Punktestand und Zug
│   └── text.ts          # gemeinsame EN/LV-Texte
├── game/
│   ├── setup.ts         # Teamverteilung und Avatare
│   ├── game.ts          # bestehende Zug- und Farblogik
│   ├── storage.ts       # bestehende Speicherung und Migration
│   └── types.ts
├── content/             # Kartentexte bei Bedarf bedeutungserhaltend kürzen
└── style.css
index.html               # statischer Start- und Fehlerzustand
tests/
├── setup.test.js
├── game.test.js
├── persistence.test.js
└── catalog.test.js
```

**Structure Decision**: Die bestehende Struktur weiterverwenden. Einen kleinen gemeinsamen UI-Rahmen für Arena, Größenprüfung und Vollbild ergänzen oder aus vorhandener Logik extrahieren, statt für jede Ansicht eigene Listener und Zustände anzulegen. Parteifarben zentral gemeinsam für Aufstellung und Spiel darstellen. Den Spielkern und das Speicherformat nur ändern, falls gezielte Tests eine tatsächliche Notwendigkeit belegen.

## Implementation Approach

1. **Rahmen und Größenwechsel**: Arena unabhängig vom wechselnden Ansichtsinhalt erstellen; eine zentrale Vollbildsteuerung mit zugänglichem Status und sichtbaren zweisprachigen Fehlern. Verfügbare CSS-Pixel und Ausrichtung beobachten. Unterhalb des Grenzwerts Eingaben und Ansichtszustand erhalten, Spielinhalte vorübergehend unzugänglich halten und den Hinweis mit Vollbildsymbol anzeigen. Nach Rückkehr Fokus und Ansicht sinnvoll wiederherstellen.
2. **Einrichtung**: Aus `validTeamCounts` direkte Aktionsschaltflächen erzeugen; eine Auswahl ruft die bestehende einmalige Teamverteilung auf. Überschrift, Regeln, Zurück-, Einstellungs- und Mischaktionen entfernen. Die Aufstellung aus einzelnen Mitgliedern statt zusammengesetzter Textzeilen darstellen; Teamnamen zentral bearbeiten. Für neue Personen- und Teamnamen zunächst 16 UTF-16-Codeeinheiten als gemeinsames Eingabelimit ansetzen, zusätzlich die tatsächlich verfügbare Textbreite berücksichtigen und bei Überschreitung zweisprachig melden. Dies ist ein zu prüfender Entwurfswert, keine bereits verifizierte Garantie: Grenzwerte anhand aller Ansichten und breiter Zeichen bei 14 px festlegen und dokumentieren; keine stillschweigende Kürzung. Farbe nach der endgültig ausgelosten Parteienreihenfolge vergeben, damit `createGame` dieselbe ID und Farbe verwendet.
3. **Arena, Inhalt und Spiel**: Aufstellung, 6×5-Wand, zehn Feldpositionen und Punktkacheln auf den verfügbaren Arenabereich auslegen. Schriften bei Bedarf bis maximal auf 14 CSS-Pixel verkleinern. Alle Original- und Alternativkarten inklusive Frage, Hinweise, Lösungen, Varianten und Quellen bei 1280 × 720 im Browser messen; nur tatsächlich zu lange Texte zweisprachig und sinnwahrend kürzen. Identität, korrekte Antwort, Varianten, Quellen, Karten- und Feld-IDs erhalten; unverkürzbare Eigennamen nicht verstümmeln. Sterne aus der Position in `content.difficulties` ableiten, auch auf verbrauchten Positionen, die zusätzlich als gespielt erkennbar bleiben; zugängliche Namen enthalten Kategorie und Stufe. Die aktive Partei für Wand und Karte jeweils aus dem bestehenden Spielzustand ableiten.
4. **Popup und Wiederaufnahme**: Das Start-Popup nur für den unmittelbar ausgeführten Neustart nach erfolgreichem Speichern anzeigen; Kartenwahl bis zur Bestätigung sperren. Fortsetzen zeigt kein Popup und verändert keine Daten. Revanche ist nach erneuter Einrichtung wieder ein Neustart. Farbe und Ergebniszuordnung aus vorhandenen Version-2-Daten und Version-1-Migration wiederverwenden.
5. **Validierung**: gezielte Regel-, Inhalts- und Speicherregressionen beibehalten; Namensgrenzen, ungültige Einfüge- und Randfälle testen. Bei 1280 × 720 und größer tatsächliche Schriftgrößen, `scrollWidth/clientWidth`, `scrollHeight/clientHeight`, Textbegrenzungen und Überlappungen messen, nicht bloß Scrollleisten verstecken. Jede der 58 Karten mit allen zehn Hinweisen, jeder aufgedeckten Lösung und einer vollständig bewerteten Karte prüfen; zehn maximal lange Namen mit breiten und lettischen Zeichen sowie alle übrigen Ansichten einbeziehen. Die Werte nach bestandener Messung festschreiben und die Anleitung aktualisieren.

## Complexity Tracking

Keine festgestellten Verfassungsverletzungen; keine zusätzliche Architektur oder Abhängigkeit vorgesehen.
