# Feature Specification: Best game ever – Spielarena

**Feature Branch**: Nicht festgelegt

**Created**: 2026-12-08

**Status**: Draft

**Input**: Vereinfachte Auswahl des Spielmodus, Teamaufstellung als vollständig sichtbare Arena, Vollbild auf jeder Ansicht, Sternbewertung der Karten und deutliche Anzeige der startenden und aktiven Partei.

## Clarifications

### Session 2026-12-08

- Q: Was soll passieren, wenn lange gültige Inhalte bei 1280 × 720 nicht gleichzeitig lesbar und ohne Scrollen in die Arena passen? → A: Schriftgröße anpassen, Textlängen prüfen, Fragen bei Bedarf anpassen und Namen beziehungsweise Teamnamen begrenzen, damit Überläufe nicht vorkommen.
- Q: Was soll mit einem bestehenden Spielstand passieren, dessen Personen- oder Teamname länger als das neue Limit ist? → A: Es gibt keine solchen Spielstände; Namen und Teamnamen werden bereits bei der Einrichtung geprüft und begrenzt.
- Q: Wie klein darf Spieltext bei der automatischen Anpassung höchstens werden? → A: Mindestens 14 CSS-Pixel.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Spielmodus direkt wählen (Priority: P1)

Nach der Eingabe der Personen wählt die Gruppe mit einer einzelnen Schaltfläche Einzelspiel oder eine zulässige Anzahl von Teams und gelangt unmittelbar zur Aufstellung.

**Why this priority**: Die Einrichtung soll ohne überflüssige Hinweise und Zwischenaktionen zum Spiel führen.

**Independent Test**: Mit zwei, sieben und zehn Personen die angebotenen Optionen und den Übergang zur Aufstellung prüfen.

**Acceptance Scenarios**:

1. **Given** zwei gültige Personen, **When** die Spielmodusansicht erscheint, **Then** gibt es eine Schaltfläche für Einzelspiel und keine unzulässige Teamoption.
2. **Given** sieben Personen, **When** die Spielmodusansicht erscheint, **Then** stehen Einzelspiel sowie zwei und drei Teams als Schaltflächen zur Wahl; vier und fünf Teams werden nicht angeboten.
3. **Given** zehn Personen, **When** die Spielmodusansicht erscheint, **Then** stehen Einzelspiel und zwei, drei, vier oder fünf Teams zur Wahl.
4. **Given** eine gültige Auswahl, **When** die Gruppe auf deren Schaltfläche drückt, **Then** erscheint unmittelbar die entsprechende Aufstellung ohne zusätzliche Bestätigung.
5. **Given** die Spielmodusansicht, **When** sie angezeigt wird, **Then** fehlen die Überschrift „Choose how to play“, der bisherige Regelhinweis und die „Players“-Zurück-Schaltfläche einschließlich ihrer lettischen Fassungen.

### User Story 2 - Teams in der Arena benennen (Priority: P1)

Die zufällig zugewiesenen Personen erscheinen mit großen Avataren und zugehörigen Namen in einer vollständig sichtbaren kreisförmigen Arena. Teams haben unterscheidbare Farben und können benannt werden.

**Why this priority**: Die Aufstellung soll gleichzeitig verständlich, spielerisch und ohne Scrollen gemeinsam sichtbar sein.

**Independent Test**: Sieben Personen auf drei Teams verteilen, Teamnamen eingeben und alle Mitglieder sowie die gesamte Arena in einer unterstützten Ansicht prüfen.

**Acceptance Scenarios**:

1. **Given** sieben Personen und drei Teams, **When** die Aufstellung erscheint, **Then** sind alle sieben Avatare und zugehörigen Namen sichtbar und eindeutig Teams der Größen drei, zwei und zwei zugeordnet.
2. **Given** eine Teamaufstellung, **When** sie angezeigt wird, **Then** steht „Name your team“ mit lettischer Fassung in der Mitte des Kreises und alle Teams können einen nichtleeren Namen festlegen oder ihren Standardnamen behalten.
3. **Given** mehrere Teams, **When** ihre Mitglieder in der Arena erscheinen, **Then** ist jedes Team durch eine eigene unterscheidbare Farbe und eine zusätzliche nicht ausschließlich farbliche Kennzeichnung erkennbar.
4. **Given** die Aufstellung, **When** die Gruppe startbereit ist, **Then** kann sie mit „Let's go“ starten; Schaltflächen „Shuffle teams“ und „Settings“ erscheinen nicht.
5. **Given** eine unterstützte Bildschirmgröße, **When** zwei bis zehn Personen aufgestellt sind, **Then** ist der vollständige Kreis ohne vertikales oder horizontales Scrollen sichtbar.

### User Story 3 - Ohne Scrollen in der Spielarena spielen (Priority: P1)

Alle Ansichten werden innerhalb einer vom Hintergrund umrahmten Spielarena dargestellt. Vollbild ist überall über ein kleines Symbol oben rechts erreichbar. Die Kartenwand zeigt für jede Schwierigkeitsstufe Sterne statt wiederholter „Choose“-Beschriftungen.

**Why this priority**: Die Gruppe soll den Spielstand und die verfügbaren Aktionen auf einen Blick sehen und bedienen können.

**Independent Test**: Einrichtung, Aufstellung, Wand, offene Karte, Zusammenfassung und Endstand bei 1280 × 720 im Querformat durchgehen, Vollbild aktivieren und beenden sowie die fünf Schwierigkeitsstufen überprüfen.

**Acceptance Scenarios**:

1. **Given** eine Spielansicht bei mindestens 1280 × 720 nutzbaren Pixeln im Querformat, **When** sie angezeigt wird, **Then** sind alle Inhalte und Aktionen vollständig sichtbar und ohne vertikales oder horizontales Scrollen erreichbar.
2. **Given** eine Spielansicht, **When** sie dargestellt wird, **Then** ist die Spielarena erkennbar vom umgebenden Hintergrund eingerahmt und das Vollbildsymbol befindet sich oben rechts in der Arena.
3. **Given** eine unterstützte Vollbildfunktion, **When** das Symbol auf einer beliebigen Ansicht aktiviert und anschließend zum Beenden verwendet wird, **Then** wechselt der Modus ohne Verlust des Zustands.
4. **Given** eine Wandposition der Stufe eins bis fünf, **When** sie angezeigt wird, **Then** zeigt sie fünf Sterne mit entsprechend einem bis fünf gefüllten Sternen; die verbleibenden Sterne sind leer und „Choose“ wird nicht wiederholt. Verbrauchte Positionen sind zusätzlich als gespielt erkennbar und nicht auswählbar.
5. **Given** eine Spielansicht, **When** sie angezeigt wird, **Then** erscheint der bisherige Hinweis zur ausstehenden unabhängigen Prüfung von Inhalt und Übersetzungen nicht in der Spieloberfläche.

### User Story 4 - Start und aktuellen Zug erkennen (Priority: P1)

Die Gruppe erfährt beim Partiestart in einem Popup, welche Partei beginnt. Während der Partie ist die aktuell handelnde Partei in einem eigenständigen, auffälligen Bereich erkennbar.

**Why this priority**: Die Gruppe soll jederzeit wissen, wer beginnt und wer aktuell handelt.

**Independent Test**: Eine Partie starten, das Popup bestätigen und nach Kartenwahl, richtiger Antwort, falscher Antwort und Passen die aktive Partei überprüfen.

**Acceptance Scenarios**:

1. **Given** eine abgeschlossene Aufstellung, **When** „Let's go“ gewählt wird, **Then** nennt ein einmaliges Popup die erste Person beziehungsweise das erste Team, bevor die erste Kartenwahl möglich ist.
2. **Given** das Start-Popup, **When** es bestätigt wird, **Then** kann die angezeigte Partei beginnen; die bestehende Reihenfolge und der Spielstand bleiben unverändert.
3. **Given** die Kartenwahl oder eine aktive Karte, **When** die handelnde Partei wechselt, **Then** zeigt ein separater, auffälliger Bereich unmittelbar die richtige Person beziehungsweise das richtige Team an.
4. **Given** eine richtig bewertete Antwort, **When** das Ergebnis auf der Karte sichtbar bleibt, **Then** trägt das Feld die Farbe und eine weitere Kennzeichnung der antwortenden Partei.

### Edge Cases

- Bei weniger als vier Personen ist keine Teamoption zulässig; insgesamt sind weiterhin zwei bis zehn Personen möglich. Teams haben mindestens zwei Mitglieder und ihre Größen unterscheiden sich höchstens um eins.
- Ein leerer Teamname verhindert den Start und wird verständlich angezeigt. Einzelspiel benötigt keine Teamnamen.
- Die Aufstellung und die aktiven Parteien können bis zu zehn Avatare enthalten; die Eingabe von Personen- und Teamnamen wird auf eine für die Arena geeignete Länge begrenzt. Lesbare Inhalte und bedienbare Aktionen dürfen nicht abgeschnitten werden.
- Vorhandene Fragen, Lösungen und sonstige angezeigte Kartentexte werden auf ihre Länge geprüft und bei Bedarf so gekürzt, dass Inhalt und Antwort weiterhin korrekt und verständlich bleiben.
- Ansichten unter 1280 × 720 nutzbaren Pixeln oder im Hochformat zeigen in der Arena einen verständlichen Hinweis auf die benötigte größere Querformatansicht statt der abgeschnittenen oder scrollbaren Spielinhalte. Das Vollbildsymbol bleibt verfügbar. Nach Vergrößerung oder Drehen wird der aktuelle Zustand wieder angezeigt.
- Wenn Vollbild nicht unterstützt oder verweigert wird oder extern endet, bleiben Zustand und Bedienung erhalten; eine Fehlermeldung erklärt eine gescheiterte Anfrage.
- Nach Neuladen einer laufenden Partie bleibt die aktive Partei korrekt; das einmalige Start-Popup wird nicht erneut als neuer Partiebeginn ausgegeben.
- Falsche Antworten und historische Antworten ohne bekannte Zuordnung erhalten keine erfundene Farbe als richtige Antwort. Farben werden durch Namen oder andere eindeutige Kennzeichnung ergänzt.
- Inhaltliche und sprachliche Prüfung ist weiterhin offen, auch wenn der Hinweis nicht mehr in der Spieloberfläche erscheint.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Nach der Personenerfassung MUSS eine Ansicht Schaltflächen für Einzelspiel und für jede bei der Personenzahl zulässige Teamzahl von zwei bis fünf anbieten; die Auswahl MUSS unmittelbar zur Aufstellung führen.
- **FR-002**: Die Spielmodusansicht DARF weder die Überschrift „Choose how to play“, den bisherigen Regelhinweis „Correct answers earn points. Pass to keep them; a wrong answer loses points on this card.“ noch eine „Players“-Zurück-Schaltfläche oder deren lettische Fassungen enthalten.
- **FR-003**: Teams MÜSSEN weiterhin zufällig, vollständig und ausgeglichen verteilt werden. Teamnamen MÜSSEN vor dem Start bearbeitet oder als nichtleere Standardnamen übernommen werden können.
- **FR-004**: In der Teamaufstellung MUSS in der Kreismitte „Name your team“ mit lettischer Fassung stehen. Alle Personen MÜSSEN einzeln durch einen großen Avatar und einen kleineren zugehörigen Namen in der Arena erkennbar sein; ihre Teamzugehörigkeit MUSS sichtbar sein.
- **FR-005**: Die Aufstellung MUSS vollständig innerhalb der sichtbaren Arena bleiben, ohne horizontales oder vertikales Scrollen. „Shuffle teams“ und „Settings“ sowie ihre lettischen Fassungen entfallen; „Let's go“ bleibt die Startaktion.
- **FR-006**: Jede Partei MUSS eine innerhalb der Partie eindeutige unterscheidbare Farbe und eine zusätzliche nicht allein farbliche Kennzeichnung haben. Diese Zuordnung MUSS über Aufstellung, Spiel und Wiederaufnahme konsistent bleiben; richtig beantwortete Felder zeigen die entsprechende Partei.
- **FR-007**: Jede Ansicht einschließlich Einrichtung, Aufstellung, Spiel, Zusammenfassung, Endstand, Wiederaufnahme und Fehlermeldungen MUSS eine vom Hintergrund umrahmte Spielarena zeigen.
- **FR-008**: Auf jeder Ansicht MUSS oben rechts in der Arena ein kleines, allgemein erkennbares Vollbildsymbol mit zugänglicher Bezeichnung zum Aktivieren und Beenden des Vollbilds verfügbar sein. Statusänderungen und Fehler MÜSSEN erkennbar sein und den Spielzustand erhalten.
- **FR-009**: Bei mindestens 1280 × 720 nutzbaren Pixeln im Querformat MÜSSEN sämtliche Ansichten, Inhalte und Aktionen vollständig sichtbar und bedienbar sein, ohne horizontales oder vertikales Scrollen oder Abschneiden von Inhalten.
- **FR-010**: Unterhalb dieser Mindestgröße oder im Hochformat MUSS in der Arena statt der Spielinhalte ein zweisprachiger Hinweis die erforderliche Größe und Ausrichtung nennen; das Vollbildsymbol bleibt verfügbar und der Zustand MUSS beim Wechsel zu einer unterstützten Ansicht erhalten bleiben.
- **FR-011**: Jede Kartenposition MUSS statt „Choose“ fünf Sterne anzeigen, von denen entsprechend ihrer Schwierigkeitsstufe eins bis fünf gefüllt und die übrigen leer sind. Verbrauchte Positionen bleiben zusätzlich als gespielt erkennbar und nicht auswählbar. Kategorie und Stufe MÜSSEN auch ohne visuelle Interpretation zugänglich bleiben.
- **FR-012**: Beim Beginn einer neuen Partie MUSS vor der ersten Kartenwahl ein einmalig zu bestätigendes Popup die gemäß bestehender Reihenfolge startende Partei anzeigen. Beim Fortsetzen einer laufenden Partie DARF es nicht erneut einen Partiebeginn vortäuschen.
- **FR-013**: Während Kartenwahl und aktiver Karte MUSS ein separater, prominenter Bereich die aktuell handelnde Partei anzeigen und nach jeder zustandsändernden Aktion aktualisiert werden.
- **FR-014**: Der Hinweis über ungeprüfte Inhalte und Übersetzungen DARF nicht in der Spieloberfläche erscheinen. Die Entfernung des Hinweises bedeutet keine fachliche Freigabe des Inhalts.
- **FR-015**: Spieltexte bleiben gleichzeitig auf Englisch und Lettisch, gleich groß und untereinander mit jeweils britischer beziehungsweise lettischer Flagge; alle Aktionen einschließlich Popup und Vollbild sind mit Tastatur und Touch bedienbar.
- **FR-016**: Bestehende Spielregeln, drei Runden, Karten und Alternativen einschließlich ihrer IDs und fachlichen Bedeutung, Reihum-Züge, Bewertung, Punkte, Quellen, Wiederaufnahme und Revanche bleiben unverändert, soweit diese Spezifikation sie nicht ausdrücklich ändert.
- **FR-017**: Die Darstellung MUSS die Schriftgröße bei Bedarf anpassen; sichtbare Spieltexte einschließlich Namen und beider Sprachfassungen MÜSSEN mindestens 14 CSS-Pixel groß sein. Personen- und Teamnamen MÜSSEN durch überprüfbare Eingabegrenzen so beschränkt werden, dass zulässige Namen in allen relevanten Ansichten bei der Mindestgröße vollständig darstellbar sind.
- **FR-018**: Die vorhandenen Kartentexte MÜSSEN auf Darstellbarkeit geprüft und bei Bedarf sprachlich gekürzt werden, ohne korrekte Bedeutung, Antwort, Übersetzungen oder Quellen zu verlieren. Die Grenzen MÜSSEN für die Kombination aus zehn Parteien, zweisprachigen Texten und vollständig bewerteter Karte überprüft werden.

### Key Entities

- **Person**: Name und eindeutiger Avatar; eine Person ist genau einer Partei zugeordnet.
- **Partei**: Einzelperson oder Team mit Namen, Mitgliedern, unverwechselbarer Farbe, zusätzlicher Kennzeichnung und Punkten.
- **Spielarena**: Vom Hintergrund umgebene sichtbare Fläche für die jeweils aktuelle Ansicht und ihre Aktionen.
- **Kartenposition**: Kategorie und Schwierigkeitsstufe mit fünf Sternen und gegebenenfalls einer spielbaren Karte.
- **Partie**: Gespeicherte Reihenfolge, aktuelle Partei, Karten, Punkte und zugeordnete Felder.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Für jede Personenzahl von zwei bis zehn zeigt die Auswahl genau die zulässigen Spielmodi; ein einziger Auswahlklick öffnet die Aufstellung.
- **SC-002**: In Tests mit zwei bis zehn Personen sind alle Avatare, Namen und Teamzugehörigkeiten in der vollständigen Aufstellung bei 1280 × 720 ohne Scrollen sichtbar; bei sieben Personen entstehen für drei Teams die Größen drei, zwei und zwei.
- **SC-003**: Einrichtung, Aufstellung, Wand, aufgedeckte Karte, Kartenende, Endstand und Wiederaufnahme sind bei 1280 × 720 im Querformat ohne Scrollen und ohne abgeschnittene Inhalte bedienbar.
- **SC-004**: Alle 30 Wandpositionen zeigen genau fünf Sterne mit der für ihre jeweilige Stufe richtigen Anzahl gefüllter Sterne; „Choose“ erscheint nicht auf den Positionen.
- **SC-005**: Bei bis zu zehn Parteien sind Partei und zugehörige richtige Felder über Farbe und zusätzlich ohne Farbe unterscheidbar; diese Zuordnung bleibt nach Wiederaufnahme erhalten.
- **SC-006**: Beim Start jeder neuen Testpartie erscheint genau ein Popup mit der ersten Partei; nach Bestätigung und bei Wiederaufnahme wird der aktuelle Zug richtig angezeigt.
- **SC-007**: Auf jeder Ansicht ist das Vollbildsymbol erreichbar; Ein- und Ausschalten in einer unterstützten Umgebung verändert keine Namen, Punkte, Karten oder Zugfolge.
- **SC-008**: Ansichten unter 1280 × 720 oder im Hochformat zeigen den Größenhinweis; nach Rückkehr zu einer unterstützten Ansicht ist der Spielzustand unverändert.
- **SC-009**: Bei der Mindestgröße passen die längsten zulässigen Personen- und Teamnamen sowie alle vorhandenen, gegebenenfalls angepassten Kartentexte in allen relevanten Zuständen vollständig ohne Scrollen in die Arena; sichtbare Spieltexte sind mindestens 14 CSS-Pixel groß.

## Assumptions

- Die nutzbare Größe bezeichnet den tatsächlich für die Anwendung verfügbaren Bereich, nicht die nominelle Bildschirmauflösung. Die Mindestgröße gilt auch für Vollbild.
- Die Auswahl einer Spielmodus-Schaltfläche führt unmittelbar zur Aufstellung. Dort bleiben Standard-Teamnamen editierbar, und die zufällige Verteilung bleibt bis zum Start unverändert.
- Für überlange Namen in bestehenden Spielständen ist keine gesonderte Umstellung vorgesehen; die Begrenzung greift bei der Einrichtung. Die reguläre Wiederaufnahme dieser Version bleibt erhalten.
- Die Startpartei wird weiterhin durch die bestehende zufällige Aufstellungsreihenfolge bestimmt. Das Popup erscheint einmal zu Beginn einer neuen Partie, nicht vor jeder Karte oder Runde.
- Die bisherige scrollbare Smartphone-Darstellung wird durch den Größen- und Ausrichtungshinweis ersetzt.
- Die Warnung über ungeprüfte Inhalte bleibt außerhalb der Spieloberfläche, insbesondere in der Dokumentation, erhalten.
- Diese Spezifikation ersetzt abweichende Darstellungs- und Navigationsanforderungen der vorherigen Spielablauf-Spezifikation; andere Regeln bleiben bestehen.
