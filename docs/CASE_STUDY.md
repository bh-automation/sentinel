# Fallstudie: SENTINEL

[Zur Übersicht](../README.md)

## Ausgangslage

SENTINEL ist ein persönliches Engineering-Projekt rund um eine mobile Sicherheitsumgebung mit GrapheneOS, Mullvad und Proton. Die Quellen dokumentieren neben dem technischen Konzept ein QM-System v1.1: Anforderungen, Arbeitsanweisungen, Sicht- und Funktionsprüfung, Fotos, Konfiguration, Revision und Übergabe. [PUB-10](EVIDENCE_REGISTER.md)

Das Engineering-Problem besteht daher auch in der Nachvollziehbarkeit: Anforderungen, technische Rollen, Beobachtungen und Aussagen müssen zueinander passen. Das ist für ein technisches Auswahlgespräch ebenso relevant wie für ein erstes Gespräch mit potenziellen Geschäftskunden.

## Lösungsweg

1. **System abgrenzen:** Betriebssystem, Netzwerkverbindung und Kontodienste als unterschiedliche Ebenen betrachten. Ihre Grenzen und Wechselwirkungen werden im [Architekturmodell](ARCHITECTURE.md) sichtbar.
2. **Arbeitsablauf strukturieren:** Das dokumentierte [Qualitätssystem](QUALITY_SYSTEM.md) führt von Anforderungen über Arbeitsanweisungen zu Sicht-, Funktions- und Fotoprüfung.
3. **Abweichungen behandeln:** Die QM-Vorlagen sehen A/B/C-Fehlerklassen, Nacharbeit und Retest vor. Acht Pflichtfotos sollen den Nachweis ergänzen; ihre Anforderung belegt nicht ihr Vorliegen.
4. **Übergabe begründen:** Die beschriebenen Abnahmekriterien verlangen erfüllte Pflichtpunkte, erfolgreiche Attestation, keine offenen A/B-Mängel und Unterschriften. Eine unabhängige Endkontrolle ist vorgesehen, ihre Durchführung hier nicht nachgewiesen.
5. **Ergebnisse nachvollziehbar kommunizieren:** Das [Nachweisregister](EVIDENCE_REGISTER.md) trennt dokumentierte Prozesse, Eigenbestätigung und konkret geprüfte Belege.

## Vorliegendes Ergebnis

Der frühere Bestand enthält ein Handbuch mit 37 Markdown-Dateien (**PARTIAL**, PUB-02). Das zusätzlich geprüfte Paket enthält 73 Dateien, darunter ein Handbuch mit 40 Markdown-Dateien und QM-Unterlagen mit 13 Markdown-Dateien sowie einer CSV-Datei (**VERIFIED** für das Inventar, PUB-09). Diese Bestände werden getrennt gezählt; die Zahlen sind keine Testanzahlen.

Die QM-Struktur ist als Quelleninhalt **VERIFIED** (PUB-10). Sie ist eine konkrete Arbeitsprobe für Prozessbeschreibung, Prüfplanung und Abweichungsbehandlung. Die Vorlagen sind keine ausgefüllten technischen Geräte-Laufprotokolle. Arbeitsanweisungen und Änderungsnotizen erfordern zudem einen Abgleich widersprüchlicher Beschreibungen (**PARTIAL**, PUB-12).

Ein weiterer Teilprozess betrifft die grafische Druckvorbereitung: Ein Druck-/Vektorprotokoll enthält 19 `[OK]`-Markierungen (**PARTIAL**, PUB-11). Diese Quellenangaben wurden nicht unabhängig auf Druckdatenkonformität nachgeprüft und belegen keine mobilen Sicherheitstests. Der abschließende X4-Check ist laut Quelle bei der Druckerei vorgesehen.

Der Projektverantwortliche bestätigt, dass die SENTINEL-Prüfprotokolle vollständig und erfolgreich durchgeführt wurden (**OWNER_CONFIRMED**, PUB-01). Ausgefüllte technische Geräte-Laufprotokolle fehlen weiterhin für den Einzelabgleich (**OPEN**, PUB-03). Deshalb werden hier keine einzelnen Geräte-, Netzwerk- oder Wiederherstellungstests als nachgewiesen erfolgreich dargestellt. Die genaue Konfiguration und der ursprüngliche Testzeitpunkt bleiben offen.

Die vorliegende Portfolio-Fassung ergänzt eine nachvollziehbare Dokumentationsstruktur, konzeptionelle Visualisierungen und einen Veröffentlichungsentscheid mit klaren Restpunkten. Diese redaktionellen Ergebnisse dürfen nicht als zusätzliche Laufzeitprüfung des Systems verstanden werden.

## Persönliche technische Entwicklung

Die Unterlagen zeigen die inhaltliche Erweiterung des technischen Themas um Qualitätsarbeit: Ein System wird beschrieben, Anforderungen werden in prüfbare Arbeitsschritte übersetzt und Fehlerbehandlung, Revision und Übergabe werden mitgedacht. Diese Verbindung von Systemverständnis und strukturiertem Vorgehen macht das Projekt als Arbeitsprobe interessant.

Die Quellen erlauben jedoch keine verlässliche Datierung einzelner Lernschritte, Arbeitsstunden oder einer gemessenen Kompetenzsteigerung. Eine persönliche Rückschau kann konkrete Entscheidungen und Lernmomente ergänzen, sobald sie vom Projektverantwortlichen beschrieben und mit dem Projektverlauf abgeglichen sind.

## Einordnung für potenzielle Zusammenarbeit

Als Arbeitsprobe eröffnet SENTINEL ein Gespräch über Systemdokumentation, Qualitätssicherung und technische Kommunikation. Aus der Fallstudie lässt sich derzeit keine Zusage zu Produktreife, Serviceumfang, Reaktionszeiten oder einem erreichbaren Sicherheitsniveau ableiten.

**Status: HOLD.** Nächster Schritt ist der private Abgleich ausgefüllter technischer Geräte-Laufprotokolle und eine präzise Zuordnung der tatsächlich geprüften Anforderungen. Siehe [Grenzen](LIMITATIONS.md) und [Roadmap](ROADMAP.md).
