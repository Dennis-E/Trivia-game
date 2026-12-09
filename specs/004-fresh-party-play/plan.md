# Implementation Plan: Frische Partie und abwechslungsreiche Fragen

**Branch**: `004-fresh-party-play` (durch Spec Kit gemeldeter Feature-Kontext; kein Branchwechsel vorgenommen) | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: [Feature-Spezifikation](spec.md)

## Summary

Spielzustand ausschließlich im Arbeitsspeicher führen und beim Öffnen neu beginnen; einspaltige Eingabe mit automatisch verfügbarer leerer Zeile und abwechslungsreichen Avataren anbieten. Einzelspiel überspringt die Aufstellung, Teamspiel behält sie. Antworten und Endergebnis werden in zugänglichen Popups angezeigt; Flaggen, Punktestand und Rangfolge werden angepasst. Alle Karten und Alternativen erhalten pro Kategorie und Stufe überprüft unterschiedliche Fragenkonzepte. Details und Abnahme stehen in [research.md](research.md), [data-model.md](data-model.md), [UI-Vertrag](contracts/ui.md) und [quickstart.md](quickstart.md).

## Technical Context

**Language/Version**: TypeScript 5.9, Node.js 24.
**Primary Dependencies**: Vite 7, Browser-DOM und bestehendes CSS; keine neue Laufzeitbibliothek vorgesehen.
**Storage**: Nur flüchtiger Zustand im laufenden Tab; existierende Spielstände werden weder gelesen noch geschrieben oder gelöscht.
**Testing**: `node --test` über `npm test`; `npm run build` für Typecheck und Vite-Build; browserbasierte Interaktions- und Layoutprüfung.
**Target Platform**: Aktuelle Desktopbrowser; sichtbarer Bereich mindestens 1280 × 720 CSS-Pixel im Querformat, Tastatur und Touch im unterstützten Bereich.
**Project Type**: Lokale zweisprachige Webanwendung ohne Backend.
**Performance Goals**: Interaktionen und Zustandswechsel unmittelbar ohne Netzwerkzugriff; lokale Inhalte und Flaggen werden mit der Anwendung ausgeliefert.
**Constraints**: Kein persistierter Fortschritt, keine Veränderung alter Spielstände; keine Überläufe, Überlappungen oder Scrollen, sichtbare Schrift mindestens 14 CSS-Pixel; externe Quellen nur bei bewusstem Öffnen; Animation respektiert reduzierte Bewegung.
**Scale/Scope**: 2–10 Personen, 2–5 zulässige Teams, 6 Kategorien × 5 Stufen, 30 ausgewählte Karten mit je 10 Feldern; derzeit 30 Originale und 28 spielbare Alternativen.

## Constitution Check

- **Vor Forschung**: `.specify/memory/constitution.md` ist eine unveränderte Vorlage mit Platzhaltern, keine verabschiedete Projektverfassung; daraus lassen sich keine konkreten zusätzlichen Gates ableiten. Kein Verstoß festgestellt.
- **Nach Entwurf**: Keine neuen Dienste, Speicher, Laufzeitabhängigkeiten oder Projektstrukturen; bestehende Spielregeln bleiben bis auf spezifizierte Änderungen erhalten. Sicherheits- und Qualitätsprüfung der Inhalte bleibt explizit Pflicht, nicht durch Strukturtests ersetzt. Gate bestanden.

## Project Structure

### Dokumentation dieser Funktion

```text
specs/004-fresh-party-play/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── contracts/
│   └── ui.md
├── quickstart.md
└── tasks.md             # erst durch /speckit-tasks
```

### Bestehender Quellcode

```text
src/
├── main.ts              # Bootstrap und Partiebeginn
├── content/             # Karten, Alternativen, Auswahl und Validierung
├── game/                # Spielregeln, Einrichtung und bisherige Speicherung
├── ui/                  # Arena, Einrichtung, Spiel und zweisprachiger Text
└── style.css            # Layout und Bewegung
tests/                   # Node-Tests für Inhalt, Einrichtung, Regeln, Speicherung
README.md                # Nutzungs- und Inhaltsprüfungshinweise
```

**Structure Decision**: Vorhandene Browseranwendung und reine Spiellogik erweitern; keine zusätzliche Anwendung. Falls lokale Flaggenbilder als Dateien benötigt werden, innerhalb von `src/` ablegen und per Bundler referenzieren. Bestehende Speicher-/Migrationstests nicht als Beleg für neue Laufzeitpersistenz interpretieren.

## Implementation Design

1. **Flüchtige Partie**: `src/main.ts` startet nach Inhaltsprüfung immer `showSetup` und entfernt alle Laufzeitpfade zu `loadGame`, `saveGame` und Wiederaufnahme; `src/ui/game.ts` übernimmt gültige `transition`-Ergebnisse direkt in den lokalen Zustand. Keine alte Speicherkennung anfassen, auch nicht bei ungültigen Daten oder Revanche. `src/game/storage.ts` nicht vorschnell löschen: Nur tatsächlich unbenutzte Code- und Testteile nach Aufrufsuche und ohne Änderungen an gespeicherten Daten behandeln. Echte Fehler weiterhin sichtbar melden.
2. **Eingabe und Modi**: In `src/ui/setup.ts` eine einzelne vertikale Liste rendern. Beim ersten nichtleeren Wert in der letzten Zeile bis insgesamt zehn automatisch eine zusätzliche leere, berührbare Zeile hinzufügen, ohne die aktive Eingabe oder den Cursor zu ersetzen. Tab springt zur nächsten vorhandenen Zeile; leere Zeilen werden beim Start ignoriert. Für Revanchen mit zehn ausgefüllten Personen keine zusätzliche elfte Zeile erzeugen. Avatarvorrat um mindestens drei erkennbare Motivgruppen erweitern, zufälligen Ausschluss belegter Motive beibehalten; Schaltfläche kompakt, aber weiterhin bedienbar. „Start game“ führt zur Moduswahl. Einzelparteien einmal mischen und mit derselben Reihenfolge direkt starten; Teams weiterhin einmal verteilen, mischen und benennen.
3. **Symbole und Anzeige**: `src/ui/text.ts` als gemeinsamen Einstieg für lokal verfügbare kleine britische und lettische Flaggenbilder verwenden; keine plattformabhängigen Länderbuchstaben-Emoji. Sprachattribute und barrierefreie Beschriftungen beibehalten; statische Start-/Fehleransichten und alle übrigen direkten Textstellen ebenfalls prüfen. Score-Kacheln zeigen größeres Parteisymbol, kleineren Namen und direkt benachbarte Punkte ohne Spielernummer; Parteiidentität und Farben korrekt halten.
4. **Popup-Zustände**: `phase === 'revealed'` öffnet unmittelbar ein Antwort-Popup mit Hinweis, Lösung, Varianten, Fakten und Quellen sowie „Correct“/„Wrong“. Hintergrund-Spielaktionen sind inert; Bewertung benutzt die bestehende Revision und darf nur einmal wirken. Fehler bleiben sichtbar, ohne den Zustand als erfolgreich darzustellen. Fokus, Quelle, Größenwechsel und Vollbild außerhalb der gesperrten Spielfläche erhalten. Vorhandenes Start-Popup bleibt einmalig vor der ersten Kartenwahl; bestehende Detailansicht für bewertete Antworten bleibt nutzbar.
5. **Konzeptvielfalt**: Inhalte und Alternativen positionsweise inventarisieren und für jede Kategorie fünf inhaltlich unabhängige Konzepte definieren. Für jedes Original und jede Alternative Konzept und alle zehn Felder manuell anhand von Frage, Antwort, Varianten und Quellen prüfen. Fehlende passende Felder kuratieren, nicht fremde Konzepte als Füllmaterial übernehmen. Ein explizites kuratiertes Konzeptmerkmal oder positionsbezogener Katalog erlaubt automatisierte paarweise Tests über **alle** Alternativen verschiedener Stufen; die inhaltliche Zuordnung benötigt zusätzlich menschliche Prüfung. IDs und vorhandene Fragen dort erhalten, wo ihre fachliche Bedeutung unverändert bleibt; fachlich andere Inhalte nicht unter falscher Identität ausgeben.
6. **Ergebnis**: Endstand aus finalen Punkten berechnen; gleiche Punktzahl = gleicher Wettbewerbsrang `1 + Anzahl höher platzierter Parteien`. Alle Parteien mit Rang ≤ 3 zeigen, auch zehn gemeinsame Sieger. Sieger optisch hervorheben; Feuerwerk bei `prefers-reduced-motion` statisch darstellen. Revanche erstellt eine neue Partie über bestehende Einrichtung.
7. **Abnahme und Dokumentation**: Gezielt Tests für neue Verhaltensweisen ergänzen, bestehende Regeltests erhalten und nur durch den Inhalt betroffene Erwartungen korrekt anpassen. `README.md` von Wiederaufnahme auf flüchtige Partien umstellen und Inhaltswarnung erhalten. Bei 1280 × 720 alle zehn Zeilen, maximale Namen, alle neuen Karten-/Popup-Inhalte und zehn gleichplatzierte Parteien tatsächlich ausmessen; größere Ansichten, Touch, Fokus, Vollbild, Größenwechsel und reduzierte Bewegung zusätzlich prüfen.

## Validation Gates

- Für jede Kategorie paarweiser Vergleich aller Kandidaten an unterschiedlichen Stufen, nicht nur eines zufällig gezogenen Kartensatzes; geprüfte Konzeptmatrix und Quellenreview sind erforderlich.
- Zwei bis zehn Personen per Tastatur und Touch, einschließlich automatisch erscheinender Zeile, zehnter Person, ungültiger Eingaben und Revanche prüfen.
- Unveränderten gültigen und ungültigen Altstand auf isoliertem Ursprung bytegenau vergleichen; während aller Spielphasen keine Speicherlese-/Schreib-/Löschzugriffe für Spielstände.
- Einzel- und Teamspiel, Start, richtig/falsch/passen, doppeltes Klicken, Antwortdetail, dritter Rundenabschluss, alle Gleichstandsformen und Revanche testen.
- Mindestens 14 CSS-Pixel, Element- und Textgrenzen, Intersections, Fokus, alle sichtbaren Inhalte und kein Scrollen bei 1280 × 720 messen; Flaggen in Browsern ohne native Emoji-Flaggen prüfen.
- `npm test` und `npm run build` nach den Änderungen ausführen; Ergebnisse und nicht verifizierte Szenarien ehrlich dokumentieren.
