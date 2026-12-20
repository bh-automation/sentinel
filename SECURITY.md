# Sicherheit und Veröffentlichungsgrenze

SENTINEL ist ein Dokumentations- und Lernportfolio. Dieses Repository liefert weder einen produktiven Sicherheitsdienst noch eine zertifizierte Sicherheitskonfiguration. Das [Bedrohungsmodell](docs/THREAT_MODEL.md) erläutert Schutzabsichten und Grenzen; das [Evidence Register](docs/EVIDENCE_REGISTER.md) ordnet Aussagen ihren Nachweisen zu.

## Umgang mit Nachweisen

Originalprotokolle, unbearbeitete Screenshots, Zugangsmittel und private Arbeitsunterlagen gehören nicht in das öffentliche Repository. Eine datensparsame Ableitung braucht eine getrennte inhaltliche und visuelle Prüfung. Schwärzungen dürfen die Originale nicht verändern. Ein Hash kann Dateiintegrität dokumentieren, beweist aber weder Wahrheit noch Zeitpunkt der ursprünglichen Beobachtung.

Öffentliche Artefakte dürfen keine Kontokennungen, Gerätekennungen, Wiederherstellungsmittel, Kundendaten oder internen Organisationsinformationen enthalten. Der Prüfbereich umfasst Text, Bilder, SVG-Metadaten, Links und Git-Diffs. Automatische Prüfungen ergänzen die Sichtprüfung; sie ersetzen sie nicht.

## Fehler melden

Sicherheitsrelevante Hinweise bitte vertraulich über **Security → Report a vulnerability** in diesem Repository melden (private Meldefunktion von GitHub). Keine sensiblen Details in öffentliche Issues oder Kommentare schreiben. Inhaltliche Fehler ohne Sicherheitsbezug können als normales Issue gemeldet werden. Diese Dokumentation verspricht keine Reaktionszeit und betreibt kein Bug-Bounty-Programm.

## Änderungen und Freigabe

Der Projektverantwortliche hat die öffentliche SENTINEL-Veröffentlichung ausdrücklich autorisiert. Änderungen laufen über nachvollziehbare Commits; der Dateicheck ist für Pushes auf main, Pull Requests und manuelle Starts eingerichtet. Jede Änderung an Sicherheitseinstellungen würde ein eigenes, autorisiertes Vorhaben mit passenden Retests darstellen. In dieser Portfolio-Arbeit werden keine Geräte- oder Kontoeinstellungen verändert.
