# SENTINEL

**Mobile Sicherheit verstehen, systematisch prüfen und nachvollziehbar übergeben.**

SENTINEL verbindet GrapheneOS, Mullvad und Proton mit Industrial Engineering: Aus technischen Anforderungen werden Arbeitsanweisungen, Prüfentscheidungen und ein dokumentierter Umgang mit Abweichungen. Das Projekt zeigt Wissen über Systemgrenzen, Berechtigungen und Qualitätsplanung — und macht dieses Wissen an konkreten Arbeitsproben besprechbar.

**Erfahrung und Nachweise:** SENTINEL ist nach Bestätigung des Projektverantwortlichen vollständig abgeschlossen, konfiguriert, getestet und funktional sowie erfolgreich in Betrieb genommen (**OWNER_CONFIRMED**, PUB-01). Die folgenden Arbeitsproben wurden von Codex für dieses Portfolio aus den Projektquellen ausgearbeitet; ihre zusätzliche Ausführung ist **PLANNED** (PUB-14). Der Abgleich einzelner ursprünglicher Geräteläufe bleibt offen. [Nachweise](docs/EVIDENCE_REGISTER.md) · [Herkunft](docs/AUTHORSHIP.md) · [Grenzen](docs/LIMITATIONS.md)

[Projektprofil auf GitHub](https://github.com/bh-automation) · Portfolio-Stand 15.10.2026. Der Projektverantwortliche hat die Veröffentlichung ausdrücklich freigegeben; der externe Vollzug wird separat verifiziert.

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
