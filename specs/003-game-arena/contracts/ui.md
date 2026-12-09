# UI Contract: Spielarena

## Gemeinsam

- Jede Ansicht einschließlich Start, Fehler und Größenhinweis liegt in einem vom Hintergrund umrahmten Arenabereich. Das kleine Vollbildsymbol ist oben rechts und hat eine zugängliche EN/LV-Bezeichnung und einen erkennbaren Zustand.
- Vollbild kann angefordert und beendet werden; eine Ablehnung oder fehlende Unterstützung wird zweisprachig gemeldet. Externes Beenden aktualisiert das Symbol. Kein Wechsel verändert Eingaben, Karten, Punkte oder Zugfolge.
- Ab 1280 × 720 verfügbaren CSS-Pixeln und Querformat sind alle Inhalte und Aktionen vollständig sichtbar und ohne horizontales oder vertikales Scrollen erreichbar. Überläufe dürfen nicht lediglich versteckt werden.
- Unter der Mindestgröße oder im Hochformat sind Spielinhalte nicht bedienbar; ein Hinweis nennt die Anforderungen, das Vollbildsymbol bleibt bedienbar. Beim Wiedervergrößern bleiben Eingaben und Spielphase erhalten.
- Texte stehen EN und LV mit Flaggen, Sprachkennzeichnung und gleicher Schriftgröße untereinander. Sichtbare Spieltexte einschließlich Namen sind mindestens 14 CSS-Pixel groß. Aktionen sind mit Tastatur und Touch erreichbar; sichtbarer Fokus bleibt erhalten.

## Einrichtung und Aufstellung

- Die Spielmodusansicht bietet direkte Schaltflächen für Einzelspiel und zulässige 2–5 Teams. Eine Auswahl führt unmittelbar in die Aufstellung; alte Regelbeschreibung, „Choose how to play“, „Players“, „Settings“ und „Shuffle teams“ erscheinen nicht.
- Jede Person ist einzeln als großer Avatar mit zugehörigem kleinerem Namen sichtbar. Teammitglieder tragen dieselbe Teamfarbe und zusätzliche Teamidentität. In der Mitte steht „Name your team“ mit lettischer Fassung; die nichtleeren Teamnamen sind editierbar.
- Der gesamte Kreis, alle Namen, Eingaben und die Startaktion bleiben gleichzeitig sichtbar. Teamverteilung und angezeigte Farben bleiben bis und nach Start stabil.
- Personen- und Teamnamen werden bei der Einrichtung auf eine per Layoutprüfung ermittelte Zeichen- und Breitenbegrenzung geprüft. Eingaben, die nicht passen, führen zu einer verständlichen zweisprachigen Meldung statt stillschweigender Kürzung.

## Spiel

- Ein bestätigungspflichtiges Popup nennt die erste Partei nach dem Start einer neuen Partie; eine Kartenwahl ist erst danach möglich. Beim Fortsetzen erscheint es nicht erneut. Fokus und Tastaturbedienung müssen für das Popup funktionieren.
- Die aktive Partei steht bei Wand und Karte in einem getrennten, prominenten Bereich; ihr Name und die Parteifarbe entsprechen dem gespeicherten Zustand.
- Die 30 Wandpositionen haben je fünf Sterne, mit eins bis fünf gefüllten Sternen entsprechend der Stufe. Auf keiner Position steht „Choose“; verbrauchte Positionen sind zusätzlich als gespielt erkennbar und nicht auswählbar. Zugängliche Namen enthalten Kategorie und Stufe.
- Zehn Felder und die zentrale Frage bleiben vollständig sichtbar. Bewertete richtige Felder zeigen ihre Partei anhand von Farbe und zusätzlicher Identität; falsche und unbekannte Resultate bleiben neutral. Lösung, Varianten, Fakten und Quellen bleiben ohne Abschneiden zugänglich.
- Der bisherige Hinweis zur unabhängigen Inhaltsprüfung entfällt nur in der Spieloberfläche. Die Dokumentation behält den Hinweis.
- Kartentexte dürfen bei Bedarf für die Darstellung gekürzt werden, sofern Bedeutung, richtige Antworten, Varianten, Quellen und beide Sprachfassungen erhalten bleiben.

## Wiederaufnahme und Fehler

- Version-1- und Version-2-Spielstände behalten Karten, Punkte, Farben beziehungsweise migrierte Farben, Feldzuordnungen und aktuelle Partei. Das Laden allein überschreibt den vorhandenen Eintrag nicht.
- Fehler bei Speicherung, Laden und Vollbild werden sichtbar gemeldet; Ansicht und unveränderte Daten bleiben zugänglich, soweit möglich.
