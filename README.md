# SENTINEL

**Mobile Sicherheit mit einem dokumentierten Engineering- und Qualitätssystem.**

SENTINEL verbindet eine mobile Sicherheitsumgebung rund um GrapheneOS, Mullvad und Proton mit einem dokumentierten Qualitätssystem: Anforderungen, Arbeitsanweisungen, Sicht- und Funktionsprüfung, Fotodokumentation, Konfigurationsstand, Revision und Übergabe. Die Arbeitsprobe zeigt, wie aus einem technischen Aufbau ein beschreibbarer Prüf- und Freigabeprozess entsteht.

**Lokaler Entwurf · Veröffentlichungsstatus: HOLD · Dokumentationsstand: 15.10.2026**

[Projektprofil auf GitHub](https://github.com/bh-automation)

![Konzeptionelle SENTINEL-Architektur](assets/architecture.svg)

## In zwei Minuten

| Frage | Antwort |
|---|---|
| Welches Problem? | Ein technischer Aufbau braucht nachvollziehbare Anforderungen, einen beschriebenen Prüfablauf und einen erkennbaren Umgang mit Abweichungen. |
| Welcher Lösungsweg? | Das dokumentierte QM-System v1.1 verbindet Arbeitsanweisungen mit Sicht-, Funktions- und Fotoprüfung sowie Revision und Übergabe. [PUB-10](docs/EVIDENCE_REGISTER.md) |
| Was ist konkret vorhanden? | QM-Vorlagen mit A/B/C-Fehlerklassen, Retest und acht vorgesehenen Pflichtfotos. Die Struktur ist **VERIFIED** als Quelleninhalt; ausgefüllte technische Geräteläufe sind damit nicht belegt. [PUB-10](docs/EVIDENCE_REGISTER.md) |
| Was bestätigt der Projektverantwortliche? | Die vollständige Durchführung und der Erfolg der SENTINEL-Prüfprotokolle sind **OWNER_CONFIRMED**. Ausgefüllte technische Geräte-Laufprotokolle fehlen weiterhin für den Einzelabgleich. [PUB-01, PUB-03](docs/EVIDENCE_REGISTER.md) |
| Welche zusätzliche Arbeitsprobe liegt vor? | Ein Druck-/Vektorprotokoll enthält 19 `[OK]`-Markierungen zur grafischen Druckvorbereitung. Das sind Quellenangaben mit Status **PARTIAL**, keine bestandenen mobilen Sicherheitstests. [PUB-11](docs/EVIDENCE_REGISTER.md) |
| Was ist offen? | Der tatsächlich geprüfte Geräte- und Konfigurationsstand sowie der Abgleich von Vorlage, Beobachtung und Einzelergebnis. |

## Für Geschäftskunden und Headhunter

Die Arbeitsprobe verbindet IT-Sicherheit mit Industrial Engineering: Anforderungen werden in Arbeits- und Prüfschritte übersetzt, Abweichungen klassifiziert und Nachprüfung sowie Übergabe vorgesehen. Geschäftskunden und Headhunter können so konkrete Dokumentations- und Qualitätsarbeit beurteilen.

Für ein erstes Fachgespräch liefert das Portfolio drei konkrete Arbeitsproben:

- **Systemverständnis:** Das Architekturmodell erklärt Komponenten, Zuständigkeiten und Vertrauensgrenzen.
- **Qualitätssicherung:** Das dokumentierte QM-System verbindet Prüfvorlagen, Fehlerklassen, Retest und Freigabe.
- **Technische Kommunikation:** Die Fallstudie macht Entscheidungen und offene Punkte auch ohne Kenntnis des ursprünglichen Handbuchs verständlich.

Das Projekt ist ein Gesprächseinstieg über technische Problemlösung und persönliche Entwicklung. Es stellt kein freigegebenes Kundenprodukt und keinen Nachweis einer unabhängigen Zertifizierung dar.

## Projektunterlagen

- [Fallstudie: Problem, Vorgehen und Entwicklung](docs/CASE_STUDY.md)
- [Qualitätssystem: Anforderungen bis Übergabe](docs/QUALITY_SYSTEM.md)
- [Architektur und Vertrauensgrenzen](docs/ARCHITECTURE.md)
- [Nachweisregister und Quellenstatus](docs/EVIDENCE_REGISTER.md)
- [Prüfmethode und Abnahmekriterien](docs/TEST_METHOD.md)
- [Security](SECURITY.md) und [Grenzen](docs/LIMITATIONS.md)
- [Chronologie](docs/TIMELINE.md), [Projekthistorie](docs/PROJECT_HISTORY.md) und [Roadmap](docs/ROADMAP.md)

## Nachweise lesen

**VERIFIED** bedeutet: Der jeweils genannte Primärnachweis wurde überprüft. Der Status gilt nur für die konkrete Aussage, beispielsweise die Existenz eines Dokuments. **OWNER_CONFIRMED** kennzeichnet die Bestätigung durch den Projektverantwortlichen. **PARTIAL** bedeutet teilweise nachgewiesen, **PLANNED** geplant und **OPEN** derzeit nicht belegbar.

Dokumentenprüfung und Portfolio-Prüfungen sind kein unabhängiges Audit der mobilen Umgebung. QM-Vorlagen belegen den dokumentierten Prozess; das Druckprotokoll beschreibt einen gesonderten grafischen Teilprozess. Beide Nachweisarten sind von ausgefüllten technischen Geräte-Laufprotokollen zu trennen. [PUB-10, PUB-11](docs/EVIDENCE_REGISTER.md)

## Nächster Freigabeschritt

Ausgefüllte technische Geräte-Laufprotokolle privat prüfen, widersprüchliche Ablaufbeschreibungen abgleichen und ausschließlich bereinigte, freigegebene Ableitungen ergänzen. Erst nach den verbleibenden Nachweis- und Datenschutzprüfungen kann eine gesonderte Veröffentlichungsentscheidung erfolgen. Die lokale Vorbereitung umfasst keinen Push und keine Veröffentlichung.
