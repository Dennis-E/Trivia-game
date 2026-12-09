# Feature Specification: Best game ever – frische Partie und abwechslungsreiche Fragen

**Feature Branch**: Nicht festgelegt

**Created**: 2026-12-09

**Status**: Draft

**Input**: Bei jedem Start eine neue Partie ohne Speichern; einspaltige Spielereingabe mit abwechslungsreicheren Avataren; direkte Einzelpartie; Flaggen, Punktestand und Antwort-Popup überarbeiten; unterschiedliche Kartenfragen je Kategorie; Sieger-Popup mit Feuerwerk und Plätzen zwei und drei.

## Clarifications

### Session 2026-12-09

- Q: Was entfällt bei „Everyone for themselves“? → A: Nur die Aufstellungsansicht entfällt; das Spiel startet direkt. Der umrahmte Arenabereich bleibt auch im Einzelspiel erhalten.
- Q: Wie sollen sich Fragen innerhalb einer Kategorie unterscheiden? → A: Jede Karte beziehungsweise Schwierigkeitsstufe hat eine andere Frage; ihre zehn Felder teilen sich weiterhin diese Frage.

## User Scenarios & Testing *(mandatory)*

### User Story 1 – Eine neue Partie einrichten (Priority: P1)

Die Gruppe gelangt beim Öffnen oder Neuladen immer zur Eingabe einer neuen Partie. Sie trägt zwei bis zehn Personen untereinander ein und wählt unter vielfältigen, spielerischen Avataren. Bei Einzelspiel beginnt die Partie ohne Aufstellungsbildschirm; bei Teams bleibt die Teamaufstellung erhalten.

**Why this priority**: Der Einstieg soll einfach und unabhängig von früheren Spielständen sein.

**Independent Test**: Mit und ohne vorherige Spielstände neu starten, zwei und zehn Personen eingeben und Einzel- sowie Teamspiel auswählen.

**Acceptance Scenarios**:

1. **Given** eine frische oder bereits zuvor genutzte Anwendung, **When** sie geöffnet oder neu geladen wird, **Then** erscheint die leere Personeneingabe für eine neue Partie, ohne Fortsetzen-Angebot oder Wiederherstellung.
2. **Given** die Personeneingabe, **When** Namen eingegeben werden, **Then** stehen alle Zeilen in einer Spalte; zusätzliche Personen können weiterhin mit Tab und auch ohne Tastatur bis zum Maximum hinzugefügt werden, ohne eine „Add player“-Schaltfläche.
3. **Given** eine Person, **When** „Change“ verwendet wird, **Then** erhält sie zufällig einen anderen, nicht bereits belegten Avatar aus einer sichtbar vielfältigen und spielerischen Auswahl; die Schaltfläche ist gegenüber dem Avatar kleiner.
4. **Given** mindestens zwei gültige Namen, **When** „Start game“ gewählt wird, **Then** erscheint die direkte Auswahl zwischen Einzelspiel und zulässigen Teamzahlen.
5. **Given** die Modusauswahl, **When** „Everyone for themselves“ gewählt wird, **Then** beginnt die Partie direkt mit dem Start-Popup und ohne einzelne Aufstellungsansicht.
6. **Given** die Modusauswahl, **When** eine zulässige Teamzahl gewählt wird, **Then** erscheinen die zufällig und ausgeglichen verteilten Personen in der Teamaufstellung; Teamnamen bleiben editierbar und „Let's go“ startet die Partie.

### User Story 2 – Antworten und Punkte übersichtlich anzeigen (Priority: P1)

Die Gruppe sieht die aktuelle Partei und deren Punkte gut lesbar. Die Auswahl eines Antwortfeldes öffnet sofort ein Popup mit der Lösung und den Entscheidungen „Correct“ und „Wrong“.

**Why this priority**: Die Antwortentscheidung soll unmittelbar sichtbar sein und das Spiel ohne Zwischenbestätigung weiterlaufen.

**Independent Test**: Eine Karte öffnen, ein Feld auswählen, korrekt und falsch bewerten und dabei Punktestand, aktive Partei und weitere Spielbarkeit prüfen.

**Acceptance Scenarios**:

1. **Given** die erste Runde einer neuen Partie, **When** das Spiel beginnt, **Then** zeigt ein einmalig zu bestätigendes Popup die startende Person beziehungsweise das startende Team, bevor die erste Kartenwahl möglich ist.
2. **Given** die Kartenwand, **When** sie angezeigt wird, **Then** erscheint der Text „Choose any open tile“ einschließlich seiner lettischen Fassung nicht.
3. **Given** die Punkteanzeige, **When** sie angezeigt wird, **Then** stehen für jede Partei ein großer Avatar beziehungsweise ein großes Parteisymbol, ein kleinerer Name und die Punkte unmittelbar nebeneinander; die Spielernummer wird dort nicht angezeigt.
4. **Given** ein auswählbares Antwortfeld, **When** es gewählt wird, **Then** zeigt ein Popup sofort dessen Lösung, Varianten und Quellen sowie die Aktionen „Correct“ und „Wrong“ in beiden Sprachen. Andere Spielaktionen bleiben bis zur Bewertung gesperrt.
5. **Given** das Antwort-Popup, **When** genau eine Bewertung vorgenommen wird, **Then** schließt es sich, das Ergebnis und die Punkte werden gemäß den bestehenden Regeln aktualisiert und die nächste aktive Partei kann weiterspielen oder die Karte ist abgeschlossen.
6. **Given** zweisprachiger Text an einer beliebigen Stelle, **When** er angezeigt wird, **Then** stehen vor Englisch und Lettisch kleine erkennbare Flaggenbilder statt der Buchstaben „GB“ und „LV“; beide Texte bleiben gleich groß, untereinander und für assistive Technik verständlich.

### User Story 3 – Vielfältige Kartenfragen je Kategorie (Priority: P1)

Die fünf Schwierigkeitsstufen einer Kategorie bieten verschiedene Fragenkonzepte, statt etwa bei Musik immer nach dem Interpreten eines Liedes zu fragen. Eine Karte behält ihre gemeinsame Frage und zehn passende Antwortfelder.

**Why this priority**: Die Wahl unterschiedlicher Karten soll sich inhaltlich abwechslungsreich anfühlen.

**Independent Test**: Für jede Kategorie alle fünf Kartenpositionen einschließlich möglicher Alternativen prüfen und beliebige gleichzeitig spielbare Karten öffnen.

**Acceptance Scenarios**:

1. **Given** eine Kategorie, **When** ihre fünf Schwierigkeitsstufen betrachtet werden, **Then** verwendet jede Stufe ein inhaltlich anderes Fragenkonzept; bloße Umformulierungen oder andere Beispiele derselben Frage zählen nicht als verschieden.
2. **Given** alternative Karten an einer Position, **When** eine beliebige gültige Kombination für eine Partie gewählt wird, **Then** bleiben die fünf Fragenkonzepte der Kategorie voneinander verschieden.
3. **Given** eine Karte, **When** sie gespielt wird, **Then** passen alle zehn Felder zu ihrer gemeinsamen zweisprachigen Frage; Lösungen, akzeptierte Varianten und Quellen sind fachlich nachvollziehbar und in beiden Sprachen verständlich.
4. **Given** eine neue Partie, **When** die Kartenwand erscheint, **Then** bleiben sechs Kategorien, fünf Schwierigkeitsstufen, Sternanzeige, 30 Positionen und der bestehende Ablauf mit drei Runden erhalten.

### User Story 4 – Das Ergebnis feiern (Priority: P1)

Nach Abschluss der dritten Runde sieht die Gruppe ein Sieger-Popup mit Feuerwerk und den weiteren Podiumsplätzen.

**Why this priority**: Der Abschluss einer Partie soll eindeutig und feierlich sein.

**Independent Test**: Eine Partie mit drei oder mehr Parteien beenden und zusätzlich Gleichstände und zwei Parteien prüfen.

**Acceptance Scenarios**:

1. **Given** die letzte abgeschlossene Karte der dritten Runde, **When** die Gruppe zum Spielende fortfährt, **Then** zeigt ein Popup die Siegerpartei mit ihrem Ergebnis groß und ein sichtbares Feuerwerk.
2. **Given** mindestens drei unterschiedlich platzierte Parteien, **When** das Ergebnis erscheint, **Then** sind Platz zwei und drei mit Namen und Punkten kleiner als die Siegerpartei dargestellt.
3. **Given** einen Gleichstand, **When** das Ergebnis erscheint, **Then** erhalten Parteien mit gleicher Punktzahl denselben Platz und alle Parteien auf den Plätzen eins bis drei werden angezeigt; nach einem geteilten Platz werden die entsprechenden nächsten Platznummern übersprungen.
4. **Given** nur zwei Parteien oder weniger als drei belegte Plätze, **When** das Ergebnis erscheint, **Then** werden nur tatsächlich belegte Plätze angezeigt, ohne fiktiven dritten Platz.
5. **Given** das Ergebnis-Popup, **When** die Gruppe eine Revanche wählt, **Then** kann sie eine neue Partie einrichten, ohne die beendete Partie wiederherzustellen.

### Edge Cases

- Neuladen, Schließen und erneutes Öffnen während einer Partie beginnen erneut bei der leeren Personeneingabe; laufende Punkte und Antworten gehen dabei verloren. Bereits vorhandene alte Spielstände werden nicht angeboten oder verändert.
- Zwei bis zehn Personen bleiben unterstützt; leere oder zu lange Namen werden wie bisher verständlich behandelt. Ohne Hinzufügen-Schaltfläche muss eine zusätzliche leere Eingabe auch für Touch erreichbar sein, bis zehn Personen erreicht sind.
- Bei zehn Personen muss mindestens ein anderer, nicht bereits verwendeter Avatar verfügbar bleiben; ein Avatarwechsel verändert weder Namen noch andere Avatare.
- Bei einer Teamwahl bleibt die bestehende Regel von mindestens zwei Personen pro Team sowie ausgeglichener Zufallsverteilung erhalten. Teamfarben und zusätzliche Parteiidentität bleiben im Spiel eindeutig.
- Sind alle Parteien punktgleich, erscheinen alle als gemeinsame Sieger; das Ergebnis muss auch bei zehn Parteien lesbar und ohne Scrollen passen. Animation darf bei reduzierter Bewegung durch eine ruhige Darstellung ersetzt werden.
- Das Antwort-Popup darf eine Antwort nicht mehrfach bewerten. Fehlende oder ungültige Inhalte müssen erkennbar gemeldet werden; Varianten und Quellen dürfen nicht verloren gehen.
- Alle Inhalte und Aktionen bleiben bei mindestens 1280 × 720 verfügbaren CSS-Pixeln im Querformat vollständig sichtbar, ohne Scrollen oder Überlappungen, mit mindestens 14 CSS-Pixeln für sichtbaren Text. Bei kleinerer oder Hochformatansicht gelten der bestehende Größenhinweis und Zustandserhalt während einer Größenänderung; Neuladen startet dagegen eine neue Partie.
- Vollbild bleibt auf allen Ansichten einschließlich Popups zugänglich. Tastatur- und Touchbedienung sowie verständliche Fokusführung bleiben möglich.
- Inhaltliche und sprachliche Prüfung der Fragen und Quellen bleibt erforderlich; eine veränderte Frage gilt nicht allein wegen ihrer Aufnahme als fachlich freigegeben.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Beim Öffnen und Neuladen MUSS die Anwendung eine neue, leere Personeneingabe zeigen und DARF keine vorherige Partie automatisch wiederherstellen oder zum Fortsetzen anbieten.
- **FR-002**: Der Fortschritt einer Partie DARF nicht dauerhaft gespeichert werden. Vorhandene alte Spielstände DÜRFEN weder geladen noch ohne gesonderte Zustimmung gelöscht oder überschrieben werden.
- **FR-003**: Die Personeneingabe MUSS zwei bis zehn Personen in einer einzigen vertikalen Liste zeigen. „Add player“ und die bisherige „Continue“-Beschriftung entfallen; die Weiteraktion heißt „Start game“ und hat eine passende lettische Fassung.
- **FR-004**: Zusätzliche Personen MÜSSEN durch Tab sowie ohne Tastatur bis zum Maximum eingegeben werden können. Eine leere zusätzliche Zeile DARF die Erstellung einer Partie mit mindestens zwei gültigen Namen nicht verhindern.
- **FR-005**: Die Avatar-Auswahl MUSS mindestens 20 unterscheidbare, spielerische Motive aus mindestens drei erkennbar unterschiedlichen Motivgruppen enthalten. „Change“ MUSS zufällig einen anderen, nicht belegten Avatar wählen und visuell kleiner als der Avatar sein.
- **FR-006**: Nach „Start game“ MUSS die bestehende direkte Auswahl zulässiger Einzel- und Teammodi erscheinen. Einzelspiel MUSS die Aufstellung überspringen und unmittelbar die Partie starten; Teamspiel MUSS weiterhin die Teamaufstellung mit Namenseingabe zeigen.
- **FR-007**: Das erste Popup einer neuen Partie MUSS vor der ersten Kartenwahl die startende Partei nennen und bestätigt werden müssen. Die tatsächliche Startreihenfolge und die vorhandenen Reihumregeln bleiben maßgeblich; spätere Runden benötigen kein erneutes Starter-Popup.
- **FR-008**: Die Kartenwand DARF „Choose any open tile“ oder die entsprechende lettische Fassung nicht anzeigen.
- **FR-009**: Sprachkennzeichnungen MÜSSEN überall als kleine sichtbare britische beziehungsweise lettische Flaggenbilder erscheinen, nicht als ausgeschriebene Länderbuchstaben. Englisch und Lettisch bleiben gleich groß und untereinander; Sprachzuordnung bleibt unabhängig von Bildern zugänglich.
- **FR-010**: Die Punkteanzeige MUSS pro Partei einen großen Avatar oder ein großes Parteisymbol, den kleineren Namen und den Punktestand unmittelbar nebeneinander zeigen. Spielernummern entfallen dort; Farben und nicht allein farbliche Parteiidentität bleiben erhalten.
- **FR-011**: Die Auswahl eines offenen Antwortfeldes MUSS ohne vorherige Bestätigung ein Popup mit der gewählten Antwort, Varianten, gegebenenfalls Fakten und Quellen sowie zweisprachigen „Correct“- und „Wrong“-Aktionen öffnen.
- **FR-012**: Während des Antwort-Popups DARF keine andere Spielaktion ausgeführt werden. Eine Bewertung MUSS genau einmal angewendet werden, das Popup schließen und Punkte, Ergebnis sowie nächste aktive Partei gemäß bestehenden Regeln aktualisieren.
- **FR-013**: In jeder Kategorie MÜSSEN die fünf Kartenpositionen unterschiedliche Fragenkonzepte haben; diese Bedingung MUSS auch für jede mögliche Kombination der angebotenen Alternativkarten gelten. Eine reine Umformulierung oder der Austausch eines Beispiels genügt nicht.
- **FR-014**: Jede Karte MUSS weiterhin eine gemeinsame Frage und zehn dazu passende Felder enthalten. Fragen, Antworten, akzeptierte Varianten und Quellen MÜSSEN inhaltlich korrekt, verständlich und zweisprachig verfügbar sein; abweichend von früheren Anforderungen dürfen bestehende Fragen zur Erfüllung von FR-013 ersetzt werden.
- **FR-015**: Nach Abschluss der dritten Runde MUSS ein Ergebnis-Popup die Siegerpartei und ihre Punkte groß, ein Feuerwerk sowie die belegten Plätze zwei und drei mit Namen und Punkten kleiner darstellen.
- **FR-016**: Gleiche Punktzahlen MÜSSEN denselben Platz erhalten; nach geteilten Plätzen werden Platznummern entsprechend der Anzahl vorgelagerter Parteien übersprungen. Alle Parteien auf den Plätzen eins bis drei MÜSSEN erscheinen, auch bei Gleichstand; nicht belegte Plätze werden nicht erfunden.
- **FR-017**: Das Ergebnis MUSS auch ohne Bewegung verständlich sein; bei bevorzugter reduzierter Bewegung MUSS statt bewegtem Feuerwerk eine ruhige feierliche Darstellung erscheinen. Eine Revanche MUSS eine neue Partie ermöglichen.
- **FR-018**: Die bestehende umrahmte Spielarena, Vollbild auf allen Ansichten, Mindestgröße 1280 × 720 im Querformat, Größenhinweis, Mindestschriftgröße 14 CSS-Pixel sowie scroll- und überlappungsfreie Darstellung bleiben erhalten.
- **FR-019**: Drei Runden, Kartenwand, Sterne, ausgewogene Teams, Parteifarben, korrekte Punktevergabe, Quellenzugang und Reihumzüge bleiben erhalten, soweit diese Spezifikation sie nicht ausdrücklich ändert.

### Key Entities

- **Person**: Name und individuell ausgewählter Avatar.
- **Partei**: Einzelperson oder Team mit Namen, Symbol, Farbe und Punkten innerhalb der laufenden Partie.
- **Kartenposition**: Kategorie und Schwierigkeitsstufe mit einer gemeinsamen Frage, zehn Feldern und gegebenenfalls alternativen Karten.
- **Partie**: Flüchtige Reihenfolge, aktive Partei, gewählte Karten, Antworten und Punkte bis zum Verlassen oder Neuladen.
- **Platzierung**: Aus Punkten abgeleiteter Rang einer oder mehrerer Parteien, einschließlich gemeinsamer Plätze.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Beim Öffnen und Neuladen mit keinem, gültigem oder ungültigem Altstand erscheint in allen drei Fällen direkt eine neue Personeneingabe; während der Partie werden keine Spielstände dauerhaft geschrieben.
- **SC-002**: Bei jeder Personenzahl von zwei bis zehn stehen alle Eingabezeilen und Aktionen bei 1280 × 720 in einer Spalte sichtbar; zusätzliche Personen können sowohl per Tab als auch per Touch erfasst werden.
- **SC-003**: In einer Einzelpartie folgt auf die Moduswahl unmittelbar das Starter-Popup; in Teamtests bleiben Verteilung und Benennung vor dem Start verfügbar.
- **SC-004**: Jedes neu ausgewählte Antwortfeld öffnet unmittelbar genau ein Antwort-Popup; nach jeder Bewertung stimmen Ergebnis, Punktestand und nächste aktive Partei, ohne doppelte Wertung.
- **SC-005**: Für alle sechs Kategorien sind die fünf Fragenkonzepte aller gleichzeitig möglichen Kartenkombinationen paarweise verschieden; jede Karte besitzt zehn zum Konzept passende Felder.
- **SC-006**: Bei Abschluss der dritten Runde zeigt das Ergebnis für zwei bis zehn Parteien alle tatsächlich belegten Podiumsplätze mit korrekten Punktzahlen und Gleichständen; Sieger und Feuerwerk sind sichtbar.
- **SC-007**: Sämtliche neuen Ansichten und Popups bleiben bei 1280 × 720 im Querformat ohne Scrollen, Abschneiden oder Überlappung bedienbar, mit mindestens 14 CSS-Pixeln sichtbarer Schrift und erreichbarem Vollbildsymbol.
- **SC-008**: In jeder zweisprachigen Ansicht einschließlich Popups erscheinen erkennbare Flaggenbilder statt „GB“-/„LV“-Text; Sprachen und Aktionen sind auch per Tastatur und assistiver Technik unterscheidbar.

## Assumptions

- „Start game“ auf dem Personenbildschirm führt zuerst zur bestehenden Moduswahl, nicht unmittelbar an der Teamwahl vorbei.
- Ein zusätzliches leeres Namensfeld ist die erwartete berührbare Alternative zu Tab; die genaue Darstellung bleibt der Planung überlassen.
- Bereits vorhandene Spielstände werden ignoriert, nicht gelöscht. Es gibt keine automatische Wiederaufnahme; ein Neuladen beendet die laufende Partie.
- „Unterschiedliche Fragen“ bedeutet unterschiedliche inhaltliche Fragenkonzepte zwischen den fünf Stufen einer Kategorie und nicht zehn Einzel-Fragen pro Karte.
- Der Siegerdialog erscheint nach dem bestehenden Bestätigungsschritt für den Abschluss der letzten Karte; Revanche darf die bisherigen Personen zur erneuten Einrichtung übernehmen, ist aber eine neue Partie.
- Die Bedingungen der bisherigen Arena-Spezifikation gelten weiter, soweit sie hier nicht ausdrücklich geändert werden. Multiplayer, dauerhafte Bestenlisten und eine mobile Spielversion sind nicht Bestandteil dieser Spezifikation.
