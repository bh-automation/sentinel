# SENTINEL

**Mobile Sicherheit verstehen, systematisch prüfen und nachvollziehbar übergeben.**

Woran erkennt man, ob eine Sicherheitseinstellung am Smartphone so wirkt wie gedacht? SENTINEL überträgt Prüfplanung aus der industriellen Instandhaltung auf mobile Sicherheit mit GrapheneOS, Mullvad und Proton: Aus Anforderungen werden Arbeitsanweisungen, Prüfdesigns und ein dokumentierter Umgang mit Abweichungen.

[![check](https://github.com/bh-automation/sentinel/actions/workflows/check.yml/badge.svg)](https://github.com/bh-automation/sentinel/actions/workflows/check.yml) · Texte und Grafiken [CC BY 4.0](LICENSE) · Skripte [MIT](LICENSE-CODE)

> **In English:** SENTINEL is a personal engineering project on mobile security (GrapheneOS, Mullvad, Proton). It applies inspection planning from industrial maintenance to mobile security through work instructions, two test designs and a worked example of a hypothetical release decision. An evidence register records how well the key claims are supported. The documentation is written in German.

## Stand der Nachweise

| Aussage | Status | Nachweis |
|---|---|---|
| Projekt abgeschlossen, konfiguriert, getestet und in Betrieb | **OWNER_CONFIRMED** | Bestätigung des Projektverantwortlichen, PUB-01 |
| USB-C-Port „Off“: Im Eigentest lud das Gerät bei laufendem GrapheneOS am Kabel nicht und ausgeschaltet lud es. Eine Datenverbindung zum PC wurde nicht geprüft. | **VERIFIED** | Eigentest vom 20.12.2026, erwartet und beobachtet, PUB-16 |
| QM-System mit Prüfanweisung, Fehlerklassen A/B/C, Retest und Übergabe | **VERIFIED** als Dokumentbestand | PUB-10 |
| Prüfdesigns 1 (VPN/DNS) und 2 (Berechtigungen) auf mehreren Geräten durchgeführt; Arbeitsprobe 3 ist eine Fallaufgabe mit hypothetischen Befunden | **OWNER_CONFIRMED** | Bestätigung vom 20.12.2026, PUB-17 |
| Ursprüngliche Geräteläufe einzeln zugeordnet | **OPEN** | PUB-03 |

Gerätemodell, Versionsstände und Kennungen bleiben bewusst privat. [Alle Nachweise](docs/EVIDENCE_REGISTER.md) · [Herkunft und KI-Anteil](docs/AUTHORSHIP.md) · [Grenzen](docs/LIMITATIONS.md)

[Projektprofil auf GitHub](https://github.com/bh-automation) · Portfolio-Stand 20.12.2026 · [Changelog](CHANGELOG.md)

![SENTINEL: Produktabschluss und Funktion durch Projektverantwortlichen bestätigt; technische Ebenen](assets/architecture.svg)

## Drei Arbeitsproben für das Fachgespräch

| Technische Frage | Ausgearbeiteter Lösungsweg | Sichtbare Engineering-Methode |
|---|---|---|
| Was passiert, wenn eine VPN-Verbindung unterbrochen wird? | [VPN-/DNS-Prüfdesign](docs/WORK_SAMPLES.md#arbeitsprobe-1-vpn-und-dns-pruefen): Voraussetzungen, Negativtest, Beobachtungsgrenzen und Wiederverbindung. | Abhängigkeiten verstehen, Normal- und Fehlerzustände unterscheiden, passende Nachweise wählen. |
| Welche App benötigt welche Freigabe in welchem Profil? | [Profil- und Berechtigungsmatrix](docs/WORK_SAMPLES.md#arbeitsprobe-2-profile-und-berechtigungen): begründete Freigaben, Funktionskompromisse und gezielte Retests. | Systemgrenzen modellieren, Berechtigungen abwägen und Änderungen kontrollieren. |
| Wann darf ein Befund geschlossen und eine Freigabe erteilt werden? | [Abweichungsentscheidung](docs/WORK_SAMPLES.md#arbeitsprobe-3-abweichung-und-wiederfreigabe): A/B/C-Regeln, Nacharbeit, Retest und dokumentierte Entscheidung. | Qualitätsanforderungen in eine verständliche Entscheidungslogik übersetzen. |

## Engineering im Projekt

Das dokumentierte QM-System v1.1 verbindet Anforderungen, Arbeitsanweisungen, Sicht-/Funktionsprüfungen, Fotodokumentation, Konfigurationsstand, Revision und Übergabe. Es sieht Fehlerklassen, Nacharbeit und erneute Prüfung vor. Damit reicht das Projekt über die Auswahl einzelner Sicherheitsprodukte hinaus: Es behandelt auch, wie technische Arbeit kontrollierbar und verständlich wird. [Qualitätssystem](docs/QUALITY_SYSTEM.md)

Das Architekturmodell unterscheidet Geräteschutz, Netzverbindung und Kommunikation. Ein VPN-Zustand beantwortet eine andere Frage als eine App-Berechtigung oder der Verschlüsselungsweg einer E-Mail. Diese Trennung hilft, Anforderungen präzise zu formulieren und Prüfungen auf die passende Ebene zu richten. [Architektur](docs/ARCHITECTURE.md)

## Für Geschäftskunden und Headhunter

SENTINEL bietet einen konkreten Gesprächseinstieg zu Systemverständnis, Prüfplanung, Qualitätsmanagement und technischer Dokumentation. Die [Kompetenzübersicht](docs/COMPETENCIES.md) verbindet sechs Fachgebiete mit Projektartefakten und nachvollziehbaren Engineering-Handlungen. Die [Fallstudie](docs/CASE_STUDY.md) erklärt Problem, Lösungsweg und persönliche Praxisbestätigung im Zusammenhang.

## Vertiefung

- [Arbeitsproben](docs/WORK_SAMPLES.md) und [Kompetenzen](docs/COMPETENCIES.md)
- [Qualitätssystem](docs/QUALITY_SYSTEM.md), [Prüfmethode](docs/TEST_METHOD.md) und [Bedrohungsmodell](docs/THREAT_MODEL.md)
- [Architekturentscheidungen](docs/DECISIONS.md), [Chronologie](docs/TIMELINE.md) und [Projekthistorie](docs/PROJECT_HISTORY.md)
- [Roadmap](docs/ROADMAP.md), [Security](SECURITY.md) und [Nachweisregister](docs/EVIDENCE_REGISTER.md)

## Selbst nachprüfen

```sh
node scripts/build-visuals.mjs
node scripts/check.mjs
```

Node.js ab Version 20, keine weiteren Pakete. Der Check prüft Dateitypen, Links, Nachweisverweise und einfache Muster für Geheimnisse und private Angaben. Er ist kein Sicherheitstest eines Geräts. [Details](qa/AUTOMATED_CHECKS.md)

## Lizenz

Texte und Grafiken stehen unter [CC BY 4.0](LICENSE), die Skripte unter der [MIT-Lizenz](LICENSE-CODE). Produktnamen gehören ihren jeweiligen Inhabern; dieses Projekt ist mit GrapheneOS, Mullvad und Proton nicht verbunden.
