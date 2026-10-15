# Prüfmethode

[Zur Übersicht](../README.md)

![Prüfablauf von Anforderung bis Freigabe](../assets/test-flow.svg)

## Was diese Datei beschreibt

Diese Datei definiert eine Methode für nachvollziehbare Prüfungen. Sie ist kein ausgefülltes Laufprotokoll. Die vollständige erfolgreiche Durchführung der bestehenden SENTINEL-Prüfprotokolle ist **OWNER_CONFIRMED** (PUB-01); deren Originale sind für den Abgleich **OPEN** (PUB-03). Die gesichteten leeren Checklisten belegen einen vorgesehenen Ablauf (PUB-02).

## Drei getrennte Prüfebenen

| Ebene | Gegenstand | Was ein Ergebnis aussagt |
|---|---|---|
| Technische Systemprüfung | Tatsächliche mobile Konfiguration und beobachtbares Verhalten. | Gilt nur für den protokollierten Systemstand, Kontext und Prüfschritt. |
| Nachweisprüfung | Zuordnung von Aussage, Quelle und Beobachtung. | Zeigt, ob die konkrete Aussage durch die verfügbare Quelle getragen wird. |
| Portfolio-Prüfung | Texte, Links, Visuals, Datenschutz und Veröffentlichungsumfang. | Bewertet die bereitgestellten Artefakte; belegt keine Laufzeitsicherheit. |

## Erforderlicher Datensatz je technischem Test

- Test-ID und zugehörige Anforderung.
- Zweck, Bedrohungsannahme und erwartetes Verhalten.
- Systemstand und Vorbedingungen, privat so vollständig wie für die Reproduktion nötig.
- Durchführungsschritte und tatsächlicher Ausführungszeitpunkt.
- Beobachtung und unveränderter Originalnachweis im privaten Bestand.
- Ergebnis, Aussagegrenze, Abweichung und Risiko.
- Gegebenenfalls Korrektur, betroffene Anforderungen und gezielter Retest.
- Freigabe einer bereinigten öffentlichen Ableitung.

## Geplante Prüfungsklassen

Die folgenden Klassen sind **PLANNED** für den Abgleich mit den Originalprotokollen. Sie sind keine Behauptung über deren tatsächlichen Inhalt.

| Klasse | Prüfziel | Für eine Erfolgsaussage benötigter Nachweis |
|---|---|---|
| Plattform und Updates | Dokumentierter Systemstand und definierter Wartungsprozess. | Beobachteter Stand sowie dokumentierter Prüfschritt zum Update-Verhalten. |
| Netzwerkverhalten | Tatsächliche Route und Verhalten in vorgesehenen Verbindungszuständen. | Kontextbezogene Beobachtungen einschließlich gezielt geprüfter Fehlerzustände. |
| Konten und Wiederherstellung | Nachvollziehbarer Zugangsschutz und beherrschbarer Wiederherstellungsablauf. | Bereinigte Protokolle ohne Zugangsdaten, Wiederherstellungscodes oder Kontoidentifikatoren. |
| Betriebsabweichungen | Sichtbare Grenzen bei Ausfall oder veränderten Bedingungen. | Konkreter Fehlerfall, Erwartung, Beobachtung und Entscheidung. |

## Bewertungsregeln

Ein bestandenes Ergebnis erfordert eine zuvor definierte Erwartung und eine passende Beobachtung. Eine leere Checkliste, ein Produktmerkmal oder eine allgemeine Bestätigung ersetzt diesen Abgleich nicht. Ein fehlender Nachweis erhält **OPEN**; ein unvollständiger Nachweis **PARTIAL**. Die Bestätigung des Projektverantwortlichen bleibt als **OWNER_CONFIRMED** sichtbar, bis ein konkreter Primärnachweis für die jeweilige Aussage geprüft wurde.

Nach einer Korrektur werden die betroffenen Prüfungen wiederholt. Ein Retest erhält einen eigenen Bezug zum Befund und darf den ursprünglichen Nachweis nicht überschreiben. Prüfungen dieses Portfolios sind keine unabhängige Zertifizierung.
