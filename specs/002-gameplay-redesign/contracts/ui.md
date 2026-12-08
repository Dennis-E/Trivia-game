# UI Contract: Best game ever

## Gemeinsam

- Sichtbarer Titel und Browserseitentitel: „Best game ever“. Spieltexte stehen EN und LV in gleich großen Zeilen mit britischer beziehungsweise lettischer Flagge; sprachliche Kennzeichnungen bleiben für Screenreader verfügbar. Identische Eigennamen und Zahlen müssen nicht künstlich wiederholt werden.
- Pro Partei eine unverwechselbare Farbe und eine zusätzliche unterscheidbare Nummer oder ein Symbol. Punkte prominent als eine Zahl; keine Anzeige von „secured“ oder „on card“.
- Alle interaktiven Elemente sind mit Tastatur und Touch erreichbar; sichtbarer Fokus und verständliche Fehlermeldungen bleiben vorhanden.
- Vollbild kann bei Unterstützung aktiviert und beendet werden; eine Ablehnung zeigt einen zweisprachigen Hinweis und lässt das Spiel unverändert.

## Einrichtung und Start

- 2–10 Personen, nummerierte Zeilen, einmalige Spaltenüberschriften, keine Entfernen-Schaltflächen. Leere Namenszeilen werden beim Fortfahren nicht gezählt.
- Vorwärts-Tab aus der letzten ausgefüllten Zeile erzeugt unterhalb der Obergrenze eine neue Zeile und fokussiert deren Namensfeld. Shift+Tab bleibt normale Rückwärtsnavigation; eine Hinzufügen-Aktion deckt Touch ab.
- Große eindeutige Avatare mit „Change“; kein Wechsel zu belegtem oder demselben Avatar. Die Aktion ist deaktiviert, wenn keine Alternative frei ist.
- Einzelspiel oder zulässige 2–5 Teams auswählen, zufällig und ausgeglichen verteilen, Teamnamen bearbeiten und bei Bedarf neu mischen.
- Ringförmige, spielerische Aufstellung mit allen Parteien und Mitgliedern; „Let's go“ startet die festgelegte Reihenfolge.

## Wand und Karte

- Sechs Kategorien mal fünf Stufen, pro Partie 30 gewählte Karten-IDs; genutzte Positionen bleiben verbraucht. Runde, wählende Partei und Gesamtpunkte bleiben erkennbar.
- Pro Karte stehen Frage und zehn lesbare Felder im Ring. Bei schmaler Ansicht darf die Ringfläche horizontal gescrollt werden, muss aber per Tastatur und Touch zugänglich sein.
- Ein freies Feld wird nach der mündlichen Antwort einmal gewählt und direkt mit Lösung, Varianten und Quellenlink angezeigt. Offene und Wahr/Falsch-Felder bieten danach beide „richtig“ und „falsch“.
- Nach Bewertung folgt die nächste aktive Partei oder das Kartenende. Richtig gewertete Felder zeigen Farbe und Identität der Partei; falsch gewertete und historische Felder mit unbekannter Zuordnung erscheinen nicht als richtiger Gewinn.
- Pass, Zusammenfassung, Endstand mit allen punktgleichen Gewinnern und Revanche bleiben verfügbar.

## Wiederaufnahme und Fehler

- Neuladen nach Auflösung, aber vor Bewertung, erhält Lösung und Bewertungsaktionen ohne Punktänderung. Neuladen nach Bewertung erhält Resultat, Zuordnung und nächste Partei.
- Ein gültiger alter Spielstand wird vor dem Fortsetzen migriert. Unbekannte ältere Feldzuordnungen werden neutral und verständlich angezeigt.
- Fehler beim Lesen, Migrieren, Validieren oder Speichern werden sichtbar gemeldet; ein fehlerhafter oder alter gespeicherter Stand wird nicht stillschweigend gelöscht.
