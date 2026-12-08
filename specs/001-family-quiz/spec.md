# Feature Specification: Quizrunde - zweisprachiges Familienquiz

**Feature Branch**: Keine (Arbeitsverzeichnis ist kein Git-Repository)

**Created**: 2026-12-08

**Status**: Draft

**Input**: Englisch-lettisches, lokal spielbares Familienquiz mit gemeinsamem Bildschirm, drei Runden und 30 vollständigen Karten. Die spätere Änderung auf zwei Spielsprachen ersetzt die ursprüngliche Vorgabe mit Deutsch.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Gemeinsam eine Partie spielen (Priority: P1)

Zwei bis zehn Personen legen Namen und unterscheidbare Avatare an, wählen Einzel- oder Teamspiel und einen Antwortmodus und spielen an einem Bildschirm.

**Why this priority**: Der vollständige Spielablauf ist der Kern des Produkts.

**Independent Test**: Mit mindestens zwei Parteien eine Karte auswählen, beantworten, Punkte abrechnen und zur nächsten Wahl zurückkehren; beide Antwortmodi prüfen.

**Acceptance Scenarios**:

1. **Given** sechs Personen, **When** drei Teams gewählt werden, **Then** entstehen drei Paare; bei sieben Personen entstehen Teams mit drei, zwei und zwei Mitgliedern.
2. **Given** eine fertige Aufstellung, **When** die Partie beginnt, **Then** wird eine zufällige Reihenfolge einmal ausgelost und angezeigt.
3. **Given** eine Partei hat eine Karte gewählt, **When** die Karte beginnt, **Then** antwortet sie zuerst und die übrigen aktiven Parteien folgen zyklisch.
4. **Given** drei Parteien, **When** drei vollständige Runden gespielt wurden, **Then** sind genau neun verschiedene Karten gespielt und jede Partei hat genau drei gewählt und begonnen.

### User Story 2 - Frei wählen und fair punkten (Priority: P1)

Die Gruppe wählt freie Felder der Kategorienwand und spielt die zehn Hinweise einer Karte, bis alle aufgedeckt sind oder niemand mehr aktiv ist.

**Why this priority**: Wahlfreiheit, Reihenfolge und Risiko machen das Spiel aus.

**Independent Test**: Die Regelbeispiele C bis F und I aus dem Auftrag mit kontrollierten Antworten ausführen.

**Acceptance Scenarios**:

1. **Given** der erste Zug, **When** Sport auf der höchsten Stufe gewählt wird, **Then** ist die Karte sofort spielbar und anschließend ausschließlich dieses Wandfeld verbraucht.
2. **Given** Reihum-Modus, **When** A richtig, B richtig, A richtig, B passt und A falsch antwortet, **Then** erhält B einen gesicherten Punkt, A null und die Karte endet.
3. **Given** Serienmodus, **When** A dreimal richtig antwortet und sichert und B zweimal richtig und dann falsch antwortet, **Then** behält A drei Punkte, B erhält null und C spielt dieselbe Karte mit vier freien Feldern weiter.
4. **Given** A und B haben vorläufige Punkte und A beantwortet das zehnte Feld falsch, **When** die Karte endet, **Then** verliert A die eigenen vorläufigen Punkte und Bs vorläufige Punkte werden genau einmal gesichert.
5. **Given** alle Parteien passen sofort, **When** die Karte endet, **Then** bleibt der Punktestand unverändert und die nächste Partei wählt ein anderes freies Feld.
6. **Given** zwei richtige Antworten auf unterschiedlichen Schwierigkeitsstufen, **When** sie bewertet werden, **Then** zählt jede genau einen vorläufigen Punkt; bei gleichem höchstem Endstand gewinnen alle entsprechenden Parteien.

### User Story 3 - Ohne Sprachwechsel gemeinsam spielen (Priority: P1)

Englisch- und lettischsprachige Personen können gleichzeitig jede spielrelevante Information in ihrer Sprache lesen.

**Why this priority**: Gleichberechtigte Zweisprachigkeit ist Voraussetzung für das gemeinsame Spiel.

**Independent Test**: Eine vollständige Karte einschließlich Aktionen, Lösungen und Endstand mit englisch- und lettischsprachigen Personen ohne Sprachumschaltung durchspielen.

**Acceptance Scenarios**:

1. **Given** eine Karte mit zehn freien Hinweisen, **When** sie angezeigt wird, **Then** sind Aufgabe und Hinweise in EN / LV sichtbar, ohne Lösungen vorzeitig zu verraten.
2. **Given** eine offene Antwort auf Englisch oder Lettisch, **When** die Lösung angezeigt wird, **Then** können die Spielenden diese anhand aller akzeptierten Varianten als richtig oder falsch bewerten.
3. **Given** eine Wahr/Falsch-Aussage, **When** eine Antwort vor der Auflösung gewählt wird, **Then** wird sie automatisch bewertet.

### User Story 4 - Unterbrechen, fortsetzen und erneut spielen (Priority: P2)

Die Gruppe kann eine Partie nach einem Neuladen fortsetzen und nach dem Endstand mit denselben Personen erneut spielen.

**Why this priority**: Eine längere Familienpartie muss Unterbrechungen überstehen.

**Independent Test**: Nach jeder verbindlichen Aktion und insbesondere zwischen Lösungsanzeige und Bewertung neu laden und Zustand und Punkte vergleichen.

**Acceptance Scenarios**:

1. **Given** eine angezeigte Lösung vor der Bewertung, **When** die Seite neu geladen wird, **Then** erscheinen dieselbe Lösung und Bewertungsmöglichkeiten ohne Gutschrift.
2. **Given** ein bewerteter Versuch, **When** erneut geladen oder doppelt geklickt wird, **Then** entstehen keine doppelten Punkte und kein Zug wird übersprungen.
3. **Given** der Endstand, **When** Revanche gewählt wird, **Then** bleiben Namen und Avatare erhalten und Wand und Punkte werden zurückgesetzt.

### User Story 5 - Inhalt und Veröffentlichung (Priority: P2)

Die Familie spielt eine eigenständig gestaltete statische Anwendung auf Laptop, Tablet oder schmalem Smartphone und kann sie unter einem Projekt-Unterpfad veröffentlichen.

**Why this priority**: Ausreichender Inhalt und lesbare Bedienung ermöglichen eine vollständige Partie.

**Independent Test**: Alle 30 Positionen und 300 Inhalte validieren, eine vollständig belegte Karte auf großem und schmalem Bildschirm prüfen und den Produktionsbuild unter einem Unterpfad aufrufen.

**Acceptance Scenarios**:

1. **Given** die Kategorienwand, **When** sie vollständig ist, **Then** enthält sie sechs Kategorien mit jeweils fünf Schwierigkeitsstufen und eine Karte je Position.
2. **Given** eine Karte, **When** ihr Inhalt geprüft wird, **Then** enthält sie genau zehn unterschiedliche Felder mit vollständigen Fassungen und gültigen Lösungen auf Englisch und Lettisch.
3. **Given** ein schmaler Bildschirm, **When** die Wand nicht vollständig hineinpasst, **Then** bleibt sie horizontal bedienbar und Kategorien und Stufen bleiben zugeordnet.

### Edge Cases

- Zwei Personen im Teammodus ergeben keine zwei Teams mit mindestens zwei Mitgliedern; ungültige Teamzahlen werden nicht angeboten.
- Eine aktive Partei darf allein weiterspielen oder vor jedem neuen Versuch passen.
- Nach Lösungsanzeige ist Passen für diesen Versuch ausgeschlossen; ein bewertetes Feld bleibt aufgedeckt und verbraucht.
- Das zehnte Feld wird vor der automatischen Sicherung bewertet; nur weiterhin aktive Parteien sichern offene Punkte.
- Bereits verbrauchte Wandfelder behalten ihren Platz als ruhige leere Position und können auch nach Neuladen nicht geöffnet werden.
- Speicherfehler oder beschädigte gespeicherte Daten werden ausdrücklich angezeigt; sie dürfen nicht als erfolgreiche Speicherung dargestellt werden.

### Verbindliche Akzeptanzfälle

- **A - Runden und Kartenwahlen**: Drei Teams spielen genau neun Karten; jedes Team wählt und beginnt genau dreimal. Zehn Einzelpersonen spielen 30 unterschiedliche Karten.
- **B - Freie Wandwahl**: Team A darf zuerst Sport auf der höchsten Stufe wählen. Nach Kartenende ist ausschließlich dieses Feld verbraucht; es lässt sich weder mit Maus noch Tastatur oder nach einem Reload erneut öffnen.
- **C - Reihum**: A trifft, B trifft, A trifft, B passt, A antwortet falsch. B hat einen gesicherten Punkt, A null. Die Karte endet, obwohl Felder übrig sind.
- **D - Serie**: A trifft dreimal und sichert. B erhält dieselbe Karte mit sieben freien Feldern, trifft zweimal und scheitert beim dritten Versuch. A behält drei Punkte, B erhält null; bei einem dritten Team erhält C dieselbe Karte mit vier freien Feldern.
- **E - Zehntes Feld**: A und B haben vorläufige Punkte. A beantwortet das letzte Feld falsch und verliert nur die eigenen vorläufigen Kartenpunkte. Bs vorläufige Punkte werden automatisch genau einmal gesichert.
- **F - Alle passen**: Alle Parteien passen sofort. Die Karte endet ohne neue Punkte, das Wandfeld ist verbraucht und die nächste Partei darf eine neue Karte wählen.
- **G - Reload während Bewertung**: Nach „Lösung zeigen“ und vor der Bewertung lädt die Gruppe neu. Dieselbe Lösung und Bewertungsmöglichkeit erscheinen wieder. Nach dem Bewerten führt ein weiterer Reload zu keiner zweiten Gutschrift.
- **H - Zwei Sprachen**: Eine englischsprachige und eine lettischsprachige Person können dieselbe Partie vollständig am selben Gerät spielen und jede Aufgabe, jeden Hinweis, jede Lösung und jede erforderliche Aktion in ihrer Sprache lesen, ohne die Ansicht für die andere Person umzustellen.
- **I - Gleiche Punkte und Gleichstand**: Eine richtige Antwort auf der niedrigsten und auf der höchsten Stufe ergibt jeweils einen vorläufigen Punkt. Bei gleichem höchstem Gesamtstand zeigt die Anwendung alle Gewinner an.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Die Anwendung MUSS 2 bis 10 Personen mit Namen und unterscheidbaren Avataren ohne weitere persönliche Angaben erfassen.
- **FR-002**: Nach der Personenerfassung MUSS Einzelspiel oder zufälliges Teamspiel mit zulässiger Teamzahl wählbar sein. Jedes Team hat mindestens zwei Mitglieder; jede Person gehört genau einem Team an; Teamgrößen unterscheiden sich um höchstens eins. Aufstellung und erneutes Mischen sind vor Start verfügbar.
- **FR-003**: Die Anwendung MUSS eine zufällige, sichtbare und für die Partie feste Reihenfolge der Parteien auslosen.
- **FR-004**: Eine Kartenwahl bezeichnet die Auswahl eines freien Wandfelds durch die nächste Partei. Ein Antwortzug bezeichnet die Gelegenheit einer aktiven Partei, auf der aktuellen Karte zu antworten oder zu passen. Eine Runde umfasst genau eine Kartenwahl jeder Partei in der festen Reihenfolge.
- **FR-005**: Eine Partie MUSS genau drei vollständige Runden umfassen. Die wählende Partei beginnt die gewählte Karte; spätere Kartenwahlen folgen ausschließlich der festen Reihenfolge.
- **FR-006**: Die Wand MUSS die Kategorien Musik, Film & Serien, Sport, Rund um die Welt, Alltag & Wissenschaft und Essen & Trinken sowie fünf aufsteigende Schwierigkeitsstufen mit je einem Feld pro Kombination zeigen. Kategorien und Stufen sind auf Englisch und Lettisch benannt. Die Stufen heißen in aufsteigender Reihenfolge „Warm-up / Iesildīšanās“, „Nice and easy / Pa spēkam“, „Brain teaser / Prāta mežģis“, „Tough nut / Ciets rieksts“ und „Quiz masters / Erudītu izaicinājums“. Jedes freie Feld ist von Anfang an wählbar.
- **FR-007**: Ein gespieltes Wandfeld MUSS bis zum Ende der Partie einmalig verbraucht bleiben, ohne andere Positionen oder Zustände zu verändern.
- **FR-008**: Jede Karte MUSS eine gemeinsame Aufgabe und genau zehn unterschiedliche Hinweise mit zunächst verborgenen Lösungen enthalten. Gewertete Felder bleiben an ihrer Position aufgedeckt und sind verbraucht.
- **FR-009**: Offene Antworten dürfen auf Englisch oder Lettisch gegeben werden; nach Lösungsanzeige bewertet die Gruppe anhand der angezeigten akzeptierten Varianten manuell. Wahr/Falsch-Antworten werden vor der Auflösung gewählt und automatisch bewertet.
- **FR-010**: Richtige Antworten ergeben unabhängig von der Schwierigkeit genau einen vorläufigen Kartenpunkt für die antwortende Partei. Gesicherte und vorläufige Punkte jeder Partei sind getrennt sichtbar.
- **FR-011**: Freiwilliges Passen vor einem neuen Versuch sichert die eigenen vorläufigen Punkte genau einmal und beendet die eigene Teilnahme an der Karte; Passen mit null Punkten ist zulässig. Eine falsche Antwort verwirft ausschließlich die eigenen vorläufigen Kartenpunkte und beendet die Teilnahme.
- **FR-012**: Im Reihum-Modus folgt auf eine richtige Antwort die nächste aktive Partei zyklisch; eine allein verbleibende Partei darf fortfahren.
- **FR-013**: Im Serienmodus darf eine Partei nach jeder richtigen Antwort weiterspielen oder sichern und ausscheiden. Nach Ausscheiden spielt die nächste aktive Partei dieselbe Karte mit den verbleibenden Feldern.
- **FR-014**: Eine Karte endet ausschließlich nach zehn gewerteten Feldern oder wenn keine Partei mehr aktiv ist. Nach Bewertung des zehnten Felds werden alle noch offenen Punkte aktiver Parteien genau einmal gesichert.
- **FR-015**: Nach jeder Karte MUSS eine Zusammenfassung und anschließend die nächste Wahl beziehungsweise der Endstand angezeigt werden. Ungespielte Lösungen dürfen optional ohne Wertung gezeigt werden. Alle Parteien mit dem höchsten Endstand gewinnen gemeinsam.
- **FR-016**: Einstieg, Regeln, Aufstellung, Kategorien, Schwierigkeitsnamen, Aufgaben, Hinweise, Lösungen, Varianten, Zusatzwissen, Aktionen, Status und Endstand MÜSSEN gleichzeitig auf Englisch und Lettisch in der Reihenfolge EN / LV lesbar sein. Deutsch ist keine Spielsprache. Eigennamen und identische Zahlen dürfen bei klarer Zuordnung einmal erscheinen. Übersetzungen dürfen die Lösung nicht verraten.
- **FR-017**: Die Anwendung MUSS 30 vollständige, eigenständig formulierte Karten mit je zehn Feldern und vollständigen englischen und lettischen Sprachfassungen enthalten, einschließlich Zuordnungs-/Kurzantwort- und Wahr/Falsch-Karten. Zeitabhängige Aussagen nennen ihren Bezugsstand. Zusatzwissen ist optional, zweisprachig und mit passender erreichbarer Quelle; es darf den nächsten Zug nicht blockieren.
- **FR-018**: Inhalte MÜSSEN stabile Kennungen haben und getrennt von Spielzustand und Anzeigetexten geführt werden. Eine Validierung MUSS 30 eindeutige Wandpositionen, zehn Felder je Karte, eindeutige IDs, gültige Lösungen und nichtleere vollständige Sprachfassungen prüfen.
- **FR-019**: Die Anwendung MUSS mit Touch und Tastatur auf gemeinsamem Bildschirm und schmalem Smartphone bedienbar sein; Zustand, Auswahl und Punkte dürfen nicht ausschließlich durch Farbe erkennbar sein.
- **FR-020**: Nach jeder verbindlichen Aktion MUSS die Partie lokal gespeichert werden. Fortsetzen stellt Wand, Runde, Reihenfolge, Karte, Feld, Bewertungsphase und Punkte wieder her; wiederholte Eingaben oder Neuladen dürfen weder doppelt punkten noch Züge überspringen.
- **FR-021**: Nach dem Endstand MUSS eine Revanche Namen und Avatare übernehmen und die Partie einschließlich Punkten und Wand zurücksetzen.
- **FR-022**: Die Anwendung MUSS ohne Backend, Anmeldung, API-Schlüssel oder Übersetzungsdienst während der Partie funktionieren und als statische Website auch unter einem GitLab-Pages-Projekt-Unterpfad betreibbar sein.
- **FR-023**: Eine Anleitung MUSS lokale Entwicklung, Regeltests, Inhaltsvalidierung, Produktionsbuild und Veröffentlichung beschreiben; eine tatsächliche Veröffentlichung ist ausgeschlossen.
- **FR-024**: Vor Veröffentlichung MÜSSEN für jedes Feld Antwort und akzeptierte Varianten anhand geeigneter, erreichbarer Quellen geprüft und die Quellen dokumentiert werden; eine Quelle darf mehrere Felder einer Karte belegen. Jede Feldlösung MUSS nach ihrer Auflösung einen passenden Quellenlink anbieten. Die englischen und lettischen Fassungen MÜSSEN gesondert auf Bedeutungsgleichheit und Verständlichkeit geprüft werden. Der nächste Zug und das Spiel selbst dürfen nicht vom Öffnen einer Quelle oder von Internetzugang abhängen.

### Key Entities

- **Person**: Name und Avatar; gehört im Teammodus genau einem Team an.
- **Partei**: Einzelperson oder Team mit Namen, Symbol, Mitgliedern und gesichertem Punktestand.
- **Partie**: Modus, feste Reihenfolge, Runde, Kartenwahl, verbrauchte Wandfelder und Fortsetzungszustand.
- **Karte**: Eindeutige Kategorie-/Stufenkombination, englische und lettische Aufgabe, Typ und zehn Felder.
- **Feld**: Stabile ID, englischer und lettischer Hinweis, Lösung und gegebenenfalls Varianten und Zusatzwissen.
- **Kartenstand**: Aktive Parteien, jeweilige vorläufige Punkte, aktueller Antwortzug und Bewertungsphase.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Drei Parteien wählen und beginnen in einer vollständigen Partie jeweils drei Karten; bei zehn Einzelpersonen werden alle 30 Wandfelder genau einmal gespielt.
- **SC-002**: Alle neun oben dokumentierten verbindlichen Akzeptanzfälle A bis I bestehen, einschließlich Wiederaufnahme zwischen Lösungsanzeige und Bewertung.
- **SC-003**: Alle 30 Karten und 300 Felder bestehen die strukturelle und zweisprachige Inhaltsprüfung ohne leere Texte oder Platzhalter.
- **SC-004**: Englisch- und lettischsprachige Personen können jede erforderliche Aktion und jeden Karteninhalt ohne Sprachumschaltung lesen.
- **SC-005**: Bei einem Test auf Laptop-/Fernseheransicht und einem schmalen Smartphone bleiben alle zehn Felder einer zweisprachigen Karte lesbar und bedienbar.
- **SC-006**: Nach jedem getesteten Neuladen bleibt der zuletzt bestätigte Spielstand erhalten, ohne doppelte Punkte oder übersprungene Züge.
- **SC-007**: Für alle 300 Felder sind Quellen und durchgeführte Fakten- und Übersetzungsprüfungen dokumentiert; alle Quellenlinks waren bei der Prüfung erreichbar und belegen die jeweilige Lösung.

## Assumptions

- Die Gruppe bewertet offene Antworten gemeinsam und ehrlich; eine automatische Spracherkennung ist nicht erforderlich.
- Ein Gerät und ein Browserprofil teilen sich den lokal gespeicherten Spielstand; geräteübergreifende Synchronisierung ist nicht vorgesehen.
- Für optionale externe Quellen kann Internetzugang nötig sein; das Spielen selbst benötigt nach dem Laden keine Übersetzungs- oder KI-Dienste.
- Beim Neustart einer Revanche werden die Einstellungen erneut gewählt und die Reihenfolge erneut ausgelost.
- Das vorhandene Arbeitsverzeichnis enthält bei Beginn nur die Spec-Kit-Integration; eine Projektverfassung ist noch nicht ausgefüllt.
