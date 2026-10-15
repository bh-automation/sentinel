# Fallstudie: SENTINEL

[Zur Übersicht](../README.md)

## Ausgangslage

SENTINEL ist ein persönliches Projekt zur Dokumentation einer mobilen Sicherheitsumgebung mit GrapheneOS, Mullvad und Proton. Seine Außenwirkung soll aus verständlicher technischer Arbeit und belastbaren Nachweisen entstehen. Produktnamen allein beantworten weder, welche Schutzannahmen gelten, noch ob eine konkrete Konfiguration erfolgreich geprüft wurde.

Das Engineering-Problem besteht daher auch in der Nachvollziehbarkeit: Anforderungen, technische Rollen, Beobachtungen und Aussagen müssen zueinander passen. Das ist für ein technisches Auswahlgespräch ebenso relevant wie für ein erstes Gespräch mit potenziellen Geschäftskunden.

## Lösungsweg

1. **System abgrenzen:** Betriebssystem, Netzwerkverbindung und Kontodienste als unterschiedliche Ebenen betrachten. Ihre Grenzen und Wechselwirkungen werden im [Architekturmodell](ARCHITECTURE.md) sichtbar.
2. **Quellen ordnen:** Dokumentierte Absichten, Bestätigungen und überprüfte Nachweise getrennt erfassen. Das [Nachweisregister](EVIDENCE_REGISTER.md) enthält die jeweilige Aussage und deren Reichweite.
3. **Prüfung beschreiben:** Vorbedingung, Handlung, Erwartung, Beobachtung und Entscheidung bilden die Struktur der [Prüfmethode](TEST_METHOD.md).
4. **Kommunikation begrenzen:** Unbelegte Messwerte, Erfolgsquoten, Versionsstände und Sicherheitsversprechen werden nicht aus dem Konzept abgeleitet.
5. **Freigabe begründen:** Offene Originalnachweise führen zu HOLD. Eine optisch fertige Dokumentation ersetzt keine technische Abnahme.

## Vorliegendes Ergebnis

Ein Handbuch mit 37 Markdown-Dateien wurde inventarisiert; ausgewählte Dokumente wurden inhaltlich gesichtet (**PARTIAL**, PUB-02). Es trägt einen dokumentierten Stand August 2026 (**PARTIAL** für dieses Inhaltsdatum, PUB-02). Die darin enthaltenen Pre-Delivery- und Deployment-Checklisten sind leere Vorlagen (**PARTIAL**, PUB-02).

Der Projektverantwortliche bestätigt, dass die SENTINEL-Prüfprotokolle vollständig und erfolgreich durchgeführt wurden (**OWNER_CONFIRMED**, PUB-01). Ausgefüllte Original-Laufprotokolle fehlen im verfügbaren Prüfbestand (**OPEN**, PUB-03). Deshalb werden hier keine einzelnen Geräte-, Netzwerk- oder Wiederherstellungstests als nachgewiesen erfolgreich dargestellt. Die genaue Konfiguration und der ursprüngliche Testzeitpunkt bleiben offen.

Die vorliegende Portfolio-Fassung ergänzt eine nachvollziehbare Dokumentationsstruktur, konzeptionelle Visualisierungen und einen Veröffentlichungsentscheid mit klaren Restpunkten. Diese redaktionellen Ergebnisse dürfen nicht als zusätzliche Laufzeitprüfung des Systems verstanden werden.

## Persönliche technische Entwicklung

Die verfügbare Dokumentation erlaubt keine verlässliche Rekonstruktion einzelner Lernereignisse, Arbeitsstunden oder einer chronologischen Kompetenzentwicklung. Die vorliegende Fassung zeigt jedoch einen konkreten methodischen Schritt: Aus einer umfangreichen Systembeschreibung wird eine Fallstudie, in der jede starke Aussage einen erkennbaren Nachweisstatus erhält.

Das macht mehrere Arbeitsweisen sichtbar: technische Zusammenhänge strukturieren, Quellen kritisch lesen, Prüfanforderungen formulieren und die Grenzen der eigenen Aussagekraft benennen. Eine spätere persönliche Rückschau kann konkrete Entscheidungen und Lernmomente ergänzen, sobald sie vom Projektverantwortlichen beschrieben und mit dem Projektverlauf abgeglichen sind.

## Einordnung für potenzielle Zusammenarbeit

Als Arbeitsprobe eröffnet SENTINEL ein Gespräch über Systemdokumentation, Qualitätssicherung und technische Kommunikation. Aus der Fallstudie lässt sich derzeit keine Zusage zu Produktreife, Serviceumfang, Reaktionszeiten oder einem erreichbaren Sicherheitsniveau ableiten.

**Status: HOLD.** Nächster Schritt ist der private Abgleich der Original-Laufprotokolle und eine präzise Zuordnung der tatsächlich geprüften Anforderungen. Siehe [Grenzen](LIMITATIONS.md) und [Roadmap](ROADMAP.md).
