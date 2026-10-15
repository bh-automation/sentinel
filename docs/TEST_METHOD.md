# Prüfmethode

[Zur Übersicht](../README.md)

![Prüfablauf von Anforderung bis Freigabe](../assets/test-flow.svg)

## Was diese Datei beschreibt

Diese Datei verbindet das dokumentierte QM-System v1.1 mit einem ergänzenden Nachweisrahmen. Sie ist kein ausgefülltes technisches Geräte-Laufprotokoll. Die vollständige erfolgreiche Durchführung der bestehenden SENTINEL-Prüfprotokolle ist **OWNER_CONFIRMED** (PUB-01); ausgefüllte technische Geräte-Laufprotokolle fehlen weiterhin für den Einzelabgleich (**OPEN**, PUB-03). Die QM-Vorlagen sind als Quelleninhalt **VERIFIED** (PUB-10).

## Dokumentierter QM-Prüfrahmen

Die Quellen sehen Sicht- und Funktionsprüfungen, acht Pflichtfotos, Konfigurationsdokumentation und eine strukturierte Übergabe vor. Fehler werden in A/B/C eingeteilt; für B-Mängel sind Nacharbeit und erneute Prüfung beschrieben. Abnahmekriterien sind erfüllte Pflichtpunkte, erfolgreiche Attestation, keine offenen A/B-Mängel und Unterschriften. Die vorgesehene unabhängige Endkontrolle ist eine Verfahrensanforderung, kein nachgewiesenes Audit. [PUB-10](EVIDENCE_REGISTER.md)

Der Nachweis dieser Struktur belegt keine ausgefüllten Vorlagen oder tatsächlich vorhandenen Fotos. Widersprüche zwischen Arbeitsanweisungen und Änderungsnotizen müssen vor der Behauptung eines einheitlich angewendeten Verfahrens abgeglichen werden (**PARTIAL**, PUB-12). Siehe [Qualitätssystem](QUALITY_SYSTEM.md).

## Getrennte Prüfgegenstände

| Ebene | Gegenstand | Was ein Ergebnis aussagt |
|---|---|---|
| Technische Systemprüfung | Tatsächliche mobile Konfiguration und beobachtbares Verhalten. | Gilt nur für den protokollierten Systemstand, Kontext und Prüfschritt. |
| Grafische Druckvorbereitung | Druck-/Vektorprotokoll mit 19 `[OK]`-Markierungen. | Quellenangaben zur Grafik, **PARTIAL** (PUB-11); keine mobilen Gerätetests, Konformität nicht unabhängig neu geprüft, abschließender X4-Check bei der Druckerei vorgesehen. |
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
- Angewandte QM-Fehlerklasse sowie Erfüllung oder offene Punkte der Abnahmekriterien.
- Freigabe einer bereinigten öffentlichen Ableitung.

## Geplante Prüfungsklassen

Die folgenden Klassen sind **PLANNED** für den Einzelabgleich mit ausgefüllten technischen Geräte-Laufprotokollen. Sie sind keine Behauptung über tatsächlich protokollierte Ergebnisse.

| Klasse | Prüfziel | Für eine Erfolgsaussage benötigter Nachweis |
|---|---|---|
| Plattform und Updates | Dokumentierter Systemstand und definierter Wartungsprozess. | Beobachteter Stand sowie dokumentierter Prüfschritt zum Update-Verhalten. |
| Netzwerkverhalten | Tatsächliche Route und Verhalten in vorgesehenen Verbindungszuständen. | Kontextbezogene Beobachtungen einschließlich gezielt geprüfter Fehlerzustände. |
| Konten und Wiederherstellung | Nachvollziehbarer Zugangsschutz und beherrschbarer Wiederherstellungsablauf. | Bereinigte Protokolle ohne Zugangsdaten, Wiederherstellungscodes oder Kontoidentifikatoren. |
| Betriebsabweichungen | Sichtbare Grenzen bei Ausfall oder veränderten Bedingungen. | Konkreter Fehlerfall, Erwartung, Beobachtung und Entscheidung. |

## Bewertungsregeln

Ein bestandenes Ergebnis erfordert eine zuvor definierte Erwartung und eine passende Beobachtung. Eine leere Checkliste, ein Produktmerkmal oder eine allgemeine Bestätigung ersetzt diesen Abgleich nicht. Ein fehlender Nachweis erhält **OPEN**; ein unvollständiger Nachweis **PARTIAL**. Die Bestätigung des Projektverantwortlichen bleibt als **OWNER_CONFIRMED** sichtbar, bis ein konkreter Primärnachweis für die jeweilige Aussage geprüft wurde.

Nach einer Korrektur werden die betroffenen Prüfungen wiederholt. Ein Retest erhält einen eigenen Bezug zum Befund und darf den ursprünglichen Nachweis nicht überschreiben. Prüfungen dieses Portfolios sind keine unabhängige Zertifizierung.
