# Feature Specification: Best game ever – Spielablauf und Oberfläche

**Feature Branch**: Nicht festgelegt

**Created**: 2026-12-08

**Status**: Draft

**Input**: Zweisprachige Oberfläche mit Flaggen und neuem Titel, vereinfachte Spielereinrichtung und Teamnamen, Reihum-Spiel, kreisförmige Karte mit direkter Auflösung, eindeutige Parteifarben, Punktanzeige und Vollbild.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Personen und Teams schnell einrichten (Priority: P1)

Die Gruppe erfasst zwei bis zehn Personen in einer übersichtlichen, nummerierten Liste. Sie kann Avatare zufällig ändern, Einzelspiel oder eine zulässige Teamzahl auswählen, Teams benennen und die zufällige Aufstellung auf einer einladenden Startansicht sehen.

**Why this priority**: Eine verständliche Einrichtung ermöglicht jeder Gruppe den Einstieg.

**Independent Test**: Zwei und zehn Personen mit Tastatur und Touch erfassen; Einzelspiel und mehrere zulässige Teamzahlen einrichten, Namen ändern und die Partie starten.

**Acceptance Scenarios**:

1. **Given** die letzte ausgefüllte Namenszeile, **When** die Person Tab drückt und noch weniger als zehn Personen erfasst sind, **Then** erscheint eine weitere nummerierte Zeile und ihr Namensfeld erhält den Fokus.
2. **Given** eine Personenliste, **When** sie angezeigt wird, **Then** stehen die Überschriften für Namen und Avatare jeweils nur einmal über den Spalten; einzelne Zeilen tragen keine Entfernen-Schaltfläche und keinen wiederholten Titel.
3. **Given** eine Person, **When** sie „Change“ für ihren Avatar auswählt, **Then** erhält sie zufällig einen anderen, noch nicht von einer anderen Person verwendeten Avatar.
4. **Given** sieben Personen und drei Teams, **When** Teams gewählt werden, **Then** werden alle Personen zufällig auf Teams der Größen drei, zwei und zwei verteilt und jedes Team kann benannt werden.
5. **Given** eine vollständige Aufstellung, **When** die Gruppe zur Startansicht gelangt, **Then** sieht sie die Parteien und ihre Avatare spielerisch ringförmig angeordnet und kann die Partie mit „Let's go“ starten.

### User Story 2 - Eine Karte ohne Unterbrechung spielen (Priority: P1)

Die Gruppe spielt ausschließlich reihum. Die Frage steht in der Mitte, ihre zehn Felder liegen kreisförmig darum. Nach der mündlichen Antwort deckt die aktive Partei das gewählte Feld unmittelbar auf; anschließend bewertet die Gruppe die Antwort und die nächste aktive Partei kann fortfahren.

**Why this priority**: Die Partie muss ohne unnötige Zwischenschritte und ohne Stillstand spielbar sein.

**Independent Test**: Auf einer Karte richtige und falsche Antworten sowie Passen durchspielen und nach jeder Bewertung den Punktestand und den nächsten Zug prüfen.

**Acceptance Scenarios**:

1. **Given** eine offene oder Wahr/Falsch-Frage und ein freies Feld, **When** die aktive Partei das Feld auswählt, **Then** erscheint unmittelbar die Lösung samt Varianten und Quelle ohne zusätzlichen Aufdecken-Schritt; die Gruppe bewertet die mündliche Antwort als richtig oder falsch.
2. **Given** eine aufgedeckte Lösung, **When** die Gruppe „richtig“ oder „falsch“ wählt, **Then** wird die Wertung genau einmal verarbeitet und, sofern die Karte noch nicht beendet ist, kann die nächste aktive Partei sofort ein freies Feld wählen.
3. **Given** eine falsche Antwort, **When** sie bewertet wird, **Then** verliert ausschließlich diese Partei ihre ungesicherten Punkte auf der Karte und scheidet für diese Karte aus; die nächste aktive Partei ist an der Reihe.
4. **Given** eine richtig beantwortete Position, **When** sie aufgedeckt bleibt, **Then** ist die verantwortliche Partei anhand ihrer Farbe und einer zusätzlichen nicht farbabhängigen Kennzeichnung erkennbar.
5. **Given** alle zehn Felder sind bewertet oder keine Partei ist mehr aktiv, **When** die letzte Aktion abgeschlossen ist, **Then** endet die Karte gemäß den bestehenden Abrechnungsregeln.

### User Story 3 - Gemeinsam klar und gut lesbar spielen (Priority: P1)

Englische und lettische Texte stehen gleich groß untereinander und sind mit der jeweiligen Flagge gekennzeichnet. Die aktive Partie zeigt Parteifarben und Punktzahlen prominent; ein Vollbildmodus verbessert die gemeinsame Ansicht.

**Why this priority**: Beide Sprachgruppen müssen Spielstand und nächste Aktion auf demselben Bildschirm verstehen können.

**Independent Test**: Einrichtung, Karte und Endstand auf großem und schmalem Bildschirm sowie mit Tastatur durchgehen; Vollbild ein- und ausschalten.

**Acceptance Scenarios**:

1. **Given** ein zweisprachiger spielrelevanter Text, **When** er erscheint, **Then** stehen Englisch und Lettisch gleich groß in separaten Zeilen, jeweils mit britischer beziehungsweise lettischer Flagge statt eines Schrägstrichs als Sprachtrenner.
2. **Given** die laufende Partie, **When** die Punkte angezeigt werden, **Then** zeigt jede Parteikachel die Punktzahl prominent ohne die Beschriftungen „secured“ oder „on card“.
3. **Given** eine Umgebung mit Vollbildunterstützung, **When** die Gruppe Vollbild aktiviert und wieder beendet, **Then** bleibt der aktuelle Spielzustand erhalten.
4. **Given** eine Karte mit zehn Feldern, **When** sie auf großem oder schmalem Bildschirm angezeigt wird, **Then** bleiben Aufgabe, Hinweise und Aktionen lesbar und bedienbar.

### User Story 4 - Bestehende Partie fortsetzen (Priority: P2)

Eine unterbrochene Partie kann nach dem Neuladen ohne doppelte Wertung fortgesetzt werden; auch gespeicherte Partien aus dem bisherigen Ablauf bleiben soweit anhand ihrer gespeicherten Daten möglich nutzbar.

**Why this priority**: Die Umgestaltung darf Spielstände nicht stillschweigend beschädigen.

**Independent Test**: Neue und bisherige Spielstände in verschiedenen Phasen laden und nach einer Bewertung erneut laden.

**Acceptance Scenarios**:

1. **Given** ein neu gespeicherter Zustand nach dem Aufdecken, **When** die Seite neu geladen wird, **Then** bleiben Lösung und Bewertungsmöglichkeiten sichtbar und es wurde noch kein Punkt vergeben.
2. **Given** eine bereits bewertete Antwort, **When** neu geladen oder dieselbe Aktion erneut ausgelöst wird, **Then** werden weder Punkte doppelt vergeben noch Züge übersprungen; die Zuordnung richtig beantworteter Felder bleibt erhalten.
3. **Given** eine bisherige gespeicherte Partie ohne gespeicherte Zuordnung früherer Antworten, **When** sie fortgesetzt wird, **Then** bleiben vorhandene Punkt- und Spielstände erhalten und unbekannte Zuordnungen werden nicht erfunden.

### Edge Cases

- Weniger als zwei gültige Personen verhindern den Start; ungültige Teamzahlen werden nicht angeboten. Bei zehn Personen wird keine elfte Zeile erzeugt.
- Leere Namenszeilen zählen nicht als Personen. Eine Person kann durch Leeren ihres Namens aus der Einrichtung entfernt werden; die verbleibenden Zeilen werden neu nummeriert.
- Ein Avatarwechsel darf weder den aktuellen Avatar erneut auswählen noch einen bereits vergebenen Avatar duplizieren; falls keine Alternative frei ist, bleibt der Avatar erhalten und die Aktion ist nicht verfügbar.
- Teams enthalten mindestens zwei Personen; die Größen unterscheiden sich höchstens um eins. Teamnamen dürfen nicht leer sein.
- Nach falscher Antwort oder Passen spielt nur eine noch aktive Partei weiter. Bleibt niemand aktiv, endet die Karte statt auf einen unmöglichen nächsten Zug zu warten.
- Bereits richtig beantwortete Felder behalten ihre Zuordnung auch dann, wenn die betreffende Partei später ihre ungesicherten Kartenpunkte verliert.
- Nach dem letzten Feld wird zuerst die Antwort bewertet; danach werden noch offene Punkte aktiver Parteien einmalig gesichert.
- Vollbild kann vom Gerät verweigert oder beendet werden; die Partie bleibt ohne Vollbild bedienbar und der Status ist erkennbar.
- Bei älteren Spielständen ohne Zuordnung beantworteter Felder wird die unbekannte Zuordnung ausdrücklich neutral dargestellt.
- Ein Speicherfehler wird sichtbar gemeldet; der Spielstand darf nicht als erfolgreich gespeichert erscheinen.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Der sichtbare Spieltitel MUSS durchgehend „Best game ever“ lauten; die bisherige Quizrunde-Markenüberschrift entfällt.
- **FR-002**: Spielrelevante englische und lettische Texte MÜSSEN gleichzeitig, in dieser Reihenfolge, untereinander und in gleicher Schriftgröße erscheinen; jeder Sprachtext trägt die britische beziehungsweise lettische Flagge. Schrägstriche dürfen nicht als Trenner der Sprachfassungen dienen. Eigennamen, Zahlen und von Spielenden vergebene Namen müssen nicht künstlich übersetzt werden.
- **FR-003**: Die Personenerfassung MUSS eine nummerierte Liste mit einmaligen Spaltenüberschriften für Namen und Avatare bieten; wiederholte Zeilentitel und „Remove player“-Schaltflächen entfallen. Der bisherige Hinweis „Add names and choose different avatars.“ und seine lettische Fassung entfallen.
- **FR-004**: Nach Eingabe eines Namens in der letzten Zeile MUSS Tab bei weniger als zehn Personen eine neue Zeile erzeugen und das neue Namensfeld fokussieren. Die Einrichtung MUSS auch ohne Tastatur um weitere Personen erweitert werden können.
- **FR-005**: Jede Person MUSS einen großen, gut erkennbaren und von allen anderen unterscheidbaren Avatar besitzen. „Change“ MUSS einen anderen verfügbaren Avatar zufällig auswählen; ein Wechsel darf keinen anderen Avatar überschreiben.
- **FR-006**: Nach der Personenerfassung MUSS zwischen Einzelspiel und zwei bis fünf Teams gewählt werden können, soweit bei der jeweiligen Personenzahl jedes Team mindestens zwei Mitglieder erhalten kann. Alle Personen werden im Teamspiel zufällig, genau einmal und möglichst gleichmäßig verteilt.
- **FR-007**: Nach der Teamverteilung MUSS jedes Team einen Namen festlegen oder einen angebotenen nichtleeren Standardnamen übernehmen können. Die Aufstellung und ein erneutes Mischen bleiben vor dem Start verfügbar.
- **FR-008**: Die Startansicht MUSS Parteien und Avatare spielerisch in einer ringförmigen Anordnung zeigen und eine eindeutige „Let's go“-Startaktion bieten. Die zufällige Reihenfolge bleibt für die Partie fest.
- **FR-009**: Neue und fortgesetzte Partien MÜSSEN ausschließlich reihum gespielt werden; eine Auswahl des Antwortmodus und der Serienmodus entfallen.
- **FR-010**: Auf jeder Karte MUSS die gemeinsame Frage in der Mitte stehen und die zehn Felder MÜSSEN kreisförmig darum angeordnet sein. Darstellung und Bedienung MÜSSEN auf gemeinsamem Bildschirm und schmalem Smartphone funktionieren.
- **FR-011**: Die Auswahl eines freien Feldes MUSS dessen Lösung unmittelbar anzeigen, ohne zusätzliche Bestätigung oder Aufdecken-Aktion. Vor Auswahl können die Spielenden anhand des sichtbaren Hinweises mündlich antworten. Offene und Wahr/Falsch-Antworten werden danach durch die Gruppe als richtig oder falsch bewertet.
- **FR-012**: Nach jeder Bewertung MUSS der Spielstand genau einmal aktualisiert werden. Ist die Karte noch aktiv, MUSS die nächste aktive Partei unmittelbar ein freies Feld wählen können; bei falscher Antwort scheidet die antwortende Partei für diese Karte aus und verliert nur ihre ungesicherten Kartenpunkte.
- **FR-013**: Jede Partei MUSS eine innerhalb der Partie unterscheidbare Farbe erhalten. Richtig beantwortete Felder MÜSSEN der antwortenden Partei farblich und zusätzlich ohne alleinige Abhängigkeit von Farbe zugeordnet werden. Falsche Antworten dürfen keiner Partei als richtig zugeordnet werden.
- **FR-014**: Die laufende Spielansicht MUSS pro Partei eine prominente Punktzahl anzeigen; Beschriftungen für gesicherte und ungesicherte Punkte entfallen. Die angezeigte Zahl umfasst gesicherte und aktuell ungesicherte Punkte und wird bei deren Verlust entsprechend aktualisiert.
- **FR-015**: Spielende MÜSSEN Vollbild aktivieren und beenden können, wenn das Gerät dies unterstützt. Ein verweigerter oder nicht unterstützter Wechsel darf die Partie nicht unterbrechen.
- **FR-016**: Verbindliche Aktionen einschließlich Feldzuordnung MÜSSEN beim Neuladen erhalten bleiben und dürfen durch Mehrfachauslösung keine doppelten Wertungen oder übersprungenen Züge erzeugen.
- **FR-017**: Bestehende Spielstände MÜSSEN mit ihren vorhandenen Punkten und Karten fortgesetzt werden können. Ein gespeicherter Serienzustand wird für das weitere Spiel in den Reihum-Ablauf überführt; fehlende historische Feldzuordnungen werden neutral gekennzeichnet, nicht geraten.
- **FR-018**: Die bestehenden Regeln zu drei Runden, freier Wandwahl, Passen, Sicherung und Verlust von Kartenpunkten, Kartenende, Gleichstand, Revanche, lokalen Speicherfehlern und alternativen Karten bleiben bestehen, soweit die Anforderungen dieser Spezifikation sie nicht ausdrücklich ändern.
- **FR-019**: Sämtliche spielrelevanten Aktionen MÜSSEN mit Tastatur und Touch erreichbar sein; Flaggen und Farben dürfen nicht die einzige zugängliche Information über Sprache oder Parteizugehörigkeit sein.

### Key Entities

- **Person**: Name, eindeutiger Avatar und Position in der Eingabeliste.
- **Partei**: Einzelperson oder benanntes Team mit Mitgliedern, unterscheidbarer Farbe und Punktstand.
- **Karte und Feld**: Gemeinsame zweisprachige Frage, zehn Hinweise mit Lösungen und der Partei zugeordnete richtige Antworten.
- **Partie**: Feste Reihenfolge, aktive Parteien, Runden, Punkte und wiederaufnehmbarer Spielzustand.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In Tests mit 2 bis 10 Personen lassen sich alle Namen und eindeutigen Avatare erfassen; Tab erzeugt höchstens zehn nummerierte Zeilen und setzt den Fokus korrekt.
- **SC-002**: Bei allen zulässigen Teamzahlen von zwei bis fünf ist jede Person genau einem Team zugeordnet, jedes Team hat mindestens zwei Mitglieder und die Teamgrößen unterscheiden sich um höchstens eins.
- **SC-003**: In Testpartien mit zwei und drei Parteien führt jede richtige oder falsche Bewertung genau einmal zur korrekten Punktänderung und zum nächsten zulässigen Zug beziehungsweise Kartenende.
- **SC-004**: Alle zehn Felder einer Karte sind um die zentrale Frage angeordnet und bei 320 Pixel sowie auf einer Laptopansicht lesbar und bedienbar.
- **SC-005**: In Einrichtung, Spiel und Endstand erscheinen alle zweisprachigen Spieltexte gleich groß in zwei gekennzeichneten Zeilen; keine Sprachfassungen werden mit einem Schrägstrich getrennt.
- **SC-006**: In Tests mit bis zu zehn Parteien sind alle Parteien und ihre richtig beantworteten Felder sowohl anhand der Farbe als auch einer zusätzlichen Kennzeichnung unterscheidbar.
- **SC-007**: Nach Aufdecken, Bewertung und erneutem Laden bleiben Feld, Punktzahl, nächster Zug und bekannte Feldzuordnung erhalten; es entstehen keine doppelten Punkte.
- **SC-008**: Vollbild kann in einer unterstützten Umgebung ein- und ausgeschaltet werden, ohne die laufende Partie zu verändern.

## Assumptions

- Die bestehenden Kategorien, Schwierigkeitsstufen, englisch-lettischen Inhalte und alternativen Karten bleiben erhalten.
- Der Fokuswechsel mit Tab gilt für die letzte ausgefüllte Namenszeile; andere Tastaturbedienung bleibt möglich.
- Im Zweifel gelten die ursprünglichen Spielregeln weiter, außer wo diese Spezifikation sie ausdrücklich ersetzt.
- Eine angezeigte Gesamtpunktzahl darf sinken, wenn ungesicherte Punkte durch eine falsche Antwort verloren gehen.
- Der Inhalt und seine Übersetzungen bleiben bis zur gesonderten fachlichen Prüfung als ungeprüft gekennzeichnet.
