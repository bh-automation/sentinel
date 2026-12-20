# Grenzen und offene Nachweise

[Zur Übersicht](../README.md)

**Veröffentlichung autorisiert; Nachweisgrenzen bleiben bestehen.** Die verfügbare Quellenlage erlaubt eine nachvollziehbare Darstellung des Projekts und seiner Dokumentation. Sie erlaubt derzeit keine detaillierte unabhängige Bestätigung des praktischen Systemverhaltens.

| Bereich | Aktueller Stand | Konsequenz |
|---|---|---|
| Vollständige Tests, Konfiguration und erfolgreiche Inbetriebnahme | **OWNER_CONFIRMED**, PUB-01. | Als Bestätigung des Projektverantwortlichen zitierbar; kein unabhängiger Auditbefund. |
| Früherer Handbuchbestand | **PARTIAL**, PUB-02, für Inventar von 37 Markdown-Dateien und inhaltliche Sichtung ausgewählter Dokumente. | Getrennt vom neu geprüften Handbuchbestand mit 40 Markdown-Dateien. |
| Zusätzliches Paket | **VERIFIED**, PUB-09, für Inventar von 73 Dateien; darin Handbuch mit 40 Markdown-Dateien und QM mit 13 Markdown-Dateien plus einer CSV-Datei. | Dateianzahlen sind keine Testanzahlen; ein Inventar verifiziert keine Implementierung. |
| QM-System v1.1 | **VERIFIED**, PUB-10, für dokumentierte Struktur und Kriterien. | Vorlagen, Fehlerklassen, Retest und acht Pflichtfotos sind beschrieben; deren tatsächliche Anwendung ist damit nicht belegt. |
| Druck-/Vektorprotokoll | **PARTIAL**, PUB-11, für einen Datensatz mit 19 `[OK]`-Markierungen. | Quellenangaben zur grafischen Druckvorbereitung; keine mobilen Sicherheitstests, keine unabhängig neu geprüfte Druckkonformität. Abschließender X4-Check bei der Druckerei vorgesehen. |
| Arbeitsanweisungen und Änderungsnotizen | **PARTIAL**, PUB-12. | Widersprüche benötigen Abgleich; v1–v8 sind ohne Datum genannt und belegen keine ausgeführten Geräteänderungen. |
| Historischer Zeitpunkt | **PARTIAL**, PUB-02, ausschließlich für den im Handbuch genannten Stand August 2026. | Kein Schluss auf Projektbeginn, Abschluss oder Testdatum. |
| Prüfvorlagen | **PARTIAL**, PUB-02, für leere Pre-Delivery- und Deployment-Checklisten. | Vorlagen zeigen eine beabsichtigte Struktur; keine ausgefüllten Laufnachweise. |
| Ausgefüllte technische Geräte-Laufprotokolle | **OPEN**, PUB-03, für die ursprünglichen Läufe. Ein neuer Einzelprüfschritt vom 2026-12-20 ist **VERIFIED**, PUB-16. | Für den USB-C-Prüfschritt liegt ein datiertes Soll/Ist vor. Für alle übrigen Einstellungen ist kein Einzelabgleich konkreter Ergebnisse möglich. |
| Benanntes Starterpaket und vollständiger früherer Auftrags-/Ablaufbestand | **OPEN**, PUB-08. | Das benannte Starterpaket ist nicht zugeordnet. Das neue Paket mit 73 Dateien wurde geprüft; es belegt keine vollständige Übernahme aller früheren Aufträge. |
| Konfigurationsabschluss und Detailstand | Abschluss **OWNER_CONFIRMED**, PUB-01; einzelne Werte und Versionen **OPEN**. | Das Produkt ist laut Projektverantwortlichem vollständig konfiguriert und erfolgreich in Betrieb. Der Einzelabgleich konkreter Einstellungen und Versionsstände steht aus. |
| Quantitative Wirkung | **OPEN**. | Keine Sicherheitsquote, Risikoreduktion, Verfügbarkeit oder Zeitersparnis angegeben. |
| Öffentliche Reproduzierbarkeit | **PARTIAL**: Methode ist beschrieben, Originalnachweise bleiben privat und müssen ergänzt werden. | Leser können das Vorgehen beurteilen; die ursprüngliche Durchführung nicht vollständig anhand dieses Repositorys reproduzieren. |

## Technische Aussagegrenzen

Herstellerdokumentation erklärt Produkteigenschaften. Sie beweist weder eine richtige Einrichtung noch einen erfolgreichen Test der persönlichen Umgebung. Schutz hängt zudem vom Systemstand, der Nutzung, Empfängern und weiteren Vertrauensbereichen ab. Das [Bedrohungsmodell](THREAT_MODEL.md) beschreibt diese Grenzen und nennt die geprüften Herstellerquellen.

Das Portfolio behauptet keine vollständige Anonymität, universelle Leckfreiheit, unabhängige Zertifizierung oder Übertragbarkeit auf jede Umgebung. Es beschreibt kein freigegebenes Kundenprodukt und enthält keine Zusage zu Serviceumfang oder Sicherheitsniveau.

## Dokumentarische Aussagegrenzen

Die aktuelle Aufbereitung am 15.10.2026 ist von der ursprünglichen Projektarbeit zu trennen. Es werden keine historischen Tests nachdatiert, keine Arbeitsstunden geschätzt und keine persönlichen Lernereignisse erfunden. Neue technische Prüfungen würden ihr tatsächliches Ausführungsdatum und eigene Nachweise erhalten.

Beschriebene Hardware- und Fotoanforderungen sind keine Bestätigung tatsächlich vorgenommener baulicher Änderungen. Eine in den QM-Unterlagen vorgesehene unabhängige Endkontrolle belegt keine erfolgte unabhängige Prüfung. Der dokumentierte Inhaltsstand August 2026 und undatierte Versionsbezeichnungen erlauben keine taggenaue Rekonstruktion der Entwicklung.

Zur Auflösung der Nachweislücken siehe [Roadmap](ROADMAP.md). Maßgeblich für jede konkrete Aussage bleibt das [Nachweisregister](EVIDENCE_REGISTER.md).
