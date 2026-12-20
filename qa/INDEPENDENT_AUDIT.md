# Unabhängiges Audit vom 20.12.2026

[Zur Übersicht](../README.md)

Codex hat das öffentliche Repository und den LinkedIn-Beitrag in drei Runden geprüft. Codex hatte nur Lesezugriff auf einen frischen Klon. Die Korrekturen zwischen den Runden hat Claude im Auftrag des Projektverantwortlichen eingearbeitet. Das Audit betrifft das Portfolio. Es bestätigt kein Schutzniveau eines Geräts und ersetzt keine unabhängige Prüfung der Gerätetests.

| Runde | Geprüfter Stand | Repository | Beitrag | Wesentliche Befunde |
|---|---|---|---|---|
| 1 | Version 1.1.0 | 83/100, nicht freigegeben | 6,0/10 | USB-Aussage zu allgemein formuliert; Status der Arbeitsproben in Fallstudie und Grafik veraltet; Beitrag überzeichnete den Testumfang. |
| 2 | Version 1.2.0 | 93/100, nicht freigegeben | 9,25/10 | Projektbeginn im LinkedIn-Projekteintrag nicht durch das Register belegt; Herkunft der Beitragsfassung ungenau. |
| 3 | Version 1.3.0 | 98/100, freigegeben | 9,5/10, freigabereif | Kein Blocker. Zwei redaktionelle Hinweise zu Changelog und Reichweite des Statuschecks, in 1.3.1 umgesetzt. |

Bewertet wurden Technik, Nachweise, Datenschutz und Historie, GitHub-Handwerk und Außenwirkung. Sieben Blocker-Prüfungen umfassten unter anderem Geheimnisse in der gesamten Git-Historie, private Angaben, Arbeitgeberbezug und Aussagen, die stärker sind als ihr Status im [Nachweisregister](../docs/EVIDENCE_REGISTER.md).

Nicht geprüft wurden laut Auditbericht: private Rohbelege, echte Geräte, der Live-Lauf der CI, der Meldeweg auf GitHub und die visuelle Darstellung. Die vollständigen Auditberichte liegen beim Projektverantwortlichen.
