# Red-Team-Gegenprüfung

Stand: 2026-10-15. Genau **50 unterschiedliche Prüfpunkte**, jeweils zehn zu Technik, Datenschutz, Nachweisen, Verständlichkeit und Präsentation. Dies ist eine agenteninterne redaktionelle Gegenprüfung des lokalen Portfolios, kein unabhängiges Audit und kein Gerätetest.

## Methode und Reichweite

Geprüft wurden die vorhandenen Markdown-Texte, der Visualgenerator, der lokale Prüfcode sowie vier erzeugte SVG- und vier Mermaid-Dateien. Die SVGs wurden als XML eingelesen; Texte und Metadaten wurden kontrolliert. Rasterisierte Ansichten wurden tatsächlich betrachtet. Die drei offiziellen technischen Quellen wurden online gelesen. Private Originalnamen, Identifikatoren und lokale Personenpfade werden hier nicht wiedergegeben.

**PASS** gilt nur für die bezeichnete Dokumentationsprüfung. **HOLD** bedeutet: Für diese Prüffrage fehlen notwendige Nachweise oder ein tatsächlicher Prüflauf. **FAIL** bezeichnet einen beobachteten, noch nicht korrigierten Fehler. Schweregrade bewerten die Auswirkung einer fehlerhaften Veröffentlichung, nicht das Sicherheitsniveau eines Geräts. „Nicht erforderlich“ in der Retest-Spalte bedeutet, dass kein Fehler korrigiert werden musste; es behauptet keinen zusätzlichen Test.

## Technische Korrektheit

| ID | Prüfpunkt und Methode | Ergebnis | Beleg: Datei / Abschnitt | Risiko | Korrektur | Retest |
| --- | --- | --- | --- | --- | --- | --- |
| T01 | Betriebssystemfunktion von konkreter Einrichtung trennen; Text und offizielle GrapheneOS-Quelle vergleichen | PASS: kein bestätigter Gerätezustand abgeleitet | docs/THREAT_MODEL.md: Technische Grundlage | Hoch bei Übertreibung | Keine erforderlich | Nicht erforderlich |
| T02 | VPN-Tunnelgrenze und Anbieterabhängigkeit lesen | PASS: Endpunkt und verbleibendes Vertrauen benannt | docs/THREAT_MODEL.md: Vertrauensgrenzen; assets/architecture.svg: Netz | Hoch | Keine erforderlich | Nicht erforderlich |
| T03 | Always-on, App-Kill-Switch und Blockierung gegen Mullvad-Dokumentation prüfen | PASS: unterschiedliche Mechanismen beschrieben | docs/THREAT_MODEL.md: Technische Grundlage | Hoch | Keine erforderlich | Nicht erforderlich |
| T04 | Allgemeine Android-Leckhinweise gegen GrapheneOS-eigene Verbesserungen abgleichen | PASS: keine pauschale Übertragung; verbleibende Grenzen sichtbar | docs/THREAT_MODEL.md: Technische Grundlage | Hoch | Keine erforderlich | Nicht erforderlich |
| T05 | VPN-Konfiguration pro Profil fachlich prüfen | PASS: jedes benutzte Profil benötigt eigene Prüfung | docs/THREAT_MODEL.md: Risiken und Prüfkriterien, T04 | Hoch | Keine erforderlich | Nicht erforderlich |
| T06 | Externe E-Mail gegen Proton-Verschlüsselungsmodell prüfen | PASS: externe Nachrichten nicht pauschal E2EE | docs/THREAT_MODEL.md: Technische Grundlage | Hoch | Keine erforderlich | Nicht erforderlich |
| T07 | Inhaltsverschlüsselung von Headern und Endpunkten trennen | PASS: Betreff, Adressfelder und Empfängergrenzen genannt | docs/THREAT_MODEL.md: Technische Grundlage und T07 | Hoch | Keine erforderlich | Nicht erforderlich |
| T08 | Aussagekraft eines Browser-Leaktests kritisch lesen | PASS: kein vollständiger Paket- oder Leckfreiheitsbeweis behauptet | docs/THREAT_MODEL.md: Risiken und Prüfkriterien, T05 | Hoch | Keine erforderlich | Nicht erforderlich |
| T09 | Modellentscheidung und Umsetzungsstatus auf Mehrdeutigkeit prüfen | PASS nach Korrektur: tatsächliche Implementierungsnachweise OPEN | docs/DECISIONS.md: D01–D03 | Mittel | PLANNED für bereits beschriebenes Modell durch präzises OPEN für Implementierung ersetzt | D01–D03 erneut eingelesen; drei korrekte OPEN-Zuordnungen |
| T10 | Versions- und Konfigurationsbehauptungen gegen Laufnachweise abgleichen | HOLD: konkrete Systemstände fehlen | docs/DECISIONS.md: Bewusst offene Entscheidungen | Hoch | Private Originalbelege mit Konfigurationsbezug ergänzen | Ausstehend; kein Gerätezugriff erfolgt |

## Datenschutz und Arbeitgebergrenze

| ID | Prüfpunkt und Methode | Ergebnis | Beleg: Datei / Abschnitt | Risiko | Korrektur | Retest |
| --- | --- | --- | --- | --- | --- | --- |
| T11 | Projektumfang der gelesenen Texte vergleichen | PASS: ausschließlich persönliches SENTINEL-Portfolio | README.md: Einleitung; DISCLAIMER.md: Schlussabsatz | Hoch | Keine erforderlich | Nicht erforderlich |
| T12 | Gelesene Dokumente auf betriebliche Prozesse, Programme oder interne Arbeitsanweisungen prüfen | PASS: keine solchen Inhalte im geprüften Textbestand | docs/CASE_STUDY.md: Lösungsweg; SECURITY.md: Umgang mit Nachweisen | Hoch | Nur den isolierten Kandidaten freigeben | Bei neuen Dateien erneut erforderlich |
| T13 | Texte auf Kundendatensätze und konkrete Kundenfälle lesen | PASS: Zielgruppe allgemein; keine Kundenfälle beschrieben | README.md: Für Geschäftskunden und Headhunter; linkedin/POST_DRAFT.md: Beitrag | Hoch | Keine erforderlich | Nicht erforderlich |
| T14 | Geheimnissuche ausführen und Prüfskript fachlich lesen | PASS: keine Treffer der implementierten Heuristik | scripts/check.mjs: secretRules und secret-heuristics | Hoch | Keine Geheimnisse gefunden; Scan bleibt begrenzt | Lauf mit vorhandenem Kandidaten bestanden; kein vollständiger Gitleaks-Nachweis |
| T15 | Automatische Suche nach Personenpfaden, Konten und Gerätekennungen ausführen | PASS: keine Treffer der definierten Literalmuster | scripts/check.mjs: private-literals | Hoch | Keine Treffer; semantische Sichtprüfung zusätzlich beibehalten | Lauf mit vorhandenem Textbestand bestanden |
| T16 | Vier SVG-Dateien als XML lesen und Metadaten prüfen | PASS: keine Originalbilder oder privaten Metadaten eingebettet | assets/architecture.svg; assets/timeline.svg; assets/test-flow.svg; assets/quality-matrix.svg: XML | Hoch | Keine erforderlich | Nicht erforderlich |
| T17 | SVG auf Script, image, foreignObject und externe Ressourcen prüfen | PASS: vier Dateien ohne diese Einbettungen | assets/*.svg: statischer XML-Inhalt; scripts/build-visuals.mjs: panel | Hoch | Keine erforderlich | Nicht erforderlich |
| T18 | Öffentlichen Bestand und Nachweisablage unterscheiden | PASS für sichtbaren Kandidaten: Originale werden nur indirekt referenziert | docs/EVIDENCE_REGISTER.md: Einleitung; SECURITY.md: Umgang mit Nachweisen | Hoch | Ausschluss für späteren Export beibehalten | Erneut am endgültigen Export prüfen |
| T19 | Privaten Sicherheitsmeldekanal auf Nutzbarkeit prüfen | HOLD: noch kein Kanal eingerichtet | SECURITY.md: Fehler melden | Mittel | Projektverantwortlicher legt Kanal vor Veröffentlichung fest | Ausstehend; keine Testnachricht versandt |
| T20 | Versionskontroll-Ausschlüsse gegen finalen Git-Inhalt prüfen | PASS: 32 aufgenommene Dateien, keine Originale oder privaten Unterlagen | .gitignore; .gitattributes; git ls-files; scripts/check.mjs: allowlist | Hoch | Nur den isolierten Dateisatz aufgenommen | Tatsächliche Dateiliste und vorgemerkter Diff geprüft; keine Remotes eingerichtet |

## Nachweise und Historie

| ID | Prüfpunkt und Methode | Ergebnis | Beleg: Datei / Abschnitt | Risiko | Korrektur | Retest |
| --- | --- | --- | --- | --- | --- | --- |
| T21 | Eigentümerbestätigung gegen Unabhängigkeitsbehauptung lesen | PASS: OWNER_CONFIRMED sichtbar und kein unabhängiges Audit abgeleitet | DISCLAIMER.md: Aussagegrenzen; docs/EVIDENCE_REGISTER.md: PUB-01 | Hoch | Keine erforderlich | Nicht erforderlich |
| T22 | Ausgefüllte Originalprotokolle für Erfolgsaussagen verlangen | HOLD: Original-Laufprotokolle im geprüften Bestand nicht gefunden | docs/EVIDENCE_REGISTER.md: PUB-03 | Hoch | Originale privat abgleichen; erst danach einzelne Resultate zuordnen | Ausstehend; Gesamtbestätigung bleibt OWNER_CONFIRMED |
| T23 | Leere Vorlage von ausgeführtem Test unterscheiden | PASS: Vorlagen gelten nicht als Laufnachweis | README.md: Nachweise lesen; docs/TEST_METHOD.md: Bewertungsregeln | Hoch | Keine erforderlich | Nicht erforderlich |
| T24 | Historische Screenshots als technische Belege überprüfen | HOLD: keine überprüften Originalbilder in dieser Prüfung | docs/EVIDENCE_REGISTER.md: PUB-03; assets/README.md: Einleitung | Hoch | Erforderliche Originalbilder privat prüfen; keine Ersatzillustration als Beweis verwenden | Ausstehend; generierte SVGs sind nur Illustrationen |
| T25 | Dokumentdatum und tatsächliches Testdatum auseinanderhalten | PASS: August 2026 wird als Inhaltsstand beschrieben | docs/TIMELINE.md: Tabelle und Schlussabsatz | Hoch | Keine erforderlich | Nicht erforderlich |
| T26 | Hash-Aussagen auf unzulässigen Authentizitätsbeweis prüfen | PASS: Integrität von Wahrheit und ursprünglichem Zeitpunkt getrennt | SECURITY.md: Umgang mit Nachweisen | Mittel | Keine erforderlich | Nicht erforderlich |
| T27 | Drei technische Quellen öffnen und Anspruchsreichweite prüfen | PASS: offizielle Herstellerdokumentation, Abrufdatum und Gerätevorbehalt genannt | docs/THREAT_MODEL.md: Technische Grundlage; docs/EVIDENCE_REGISTER.md: PUB-04–PUB-06 | Mittel | Keine erforderlich | Nicht erforderlich; Webseitenstand kann sich ändern |
| T28 | Quellen-IDs und Dokumentbestand gegen öffentliche Matrix abgleichen | PASS nach Korrektur: PUB-Referenzen vereinheitlicht und Dateizahl präzisiert | README.md: In zwei Minuten; docs/CASE_STUDY.md: Vorliegendes Ergebnis; docs/EVIDENCE_REGISTER.md: Tabelle | Hoch | Abweichende IDs ersetzt; Handbuch einheitlich PARTIAL; Zählung um Übersicht ergänzt: 37 Dateien, davon 36 nummeriert | Vollständige Archivliste erneut gezählt; fünf öffentliche Texte korrigiert; Referenzscan bestanden |
| T29 | Portfolio-QA von Systemprüfung abgrenzen | PASS: drei Prüfebenen ausdrücklich unterschieden | docs/TEST_METHOD.md: Drei getrennte Prüfebenen | Hoch | Keine erforderlich | Nicht erforderlich |
| T30 | Frühere Entwicklungs- und Commit-Historie auf Rekonstruierbarkeit prüfen | HOLD: frühere Implementierungsschritte nicht belegbar | docs/PROJECT_HISTORY.md: Portfolio-Aufbereitung und Historie weiterführen | Mittel | Nur tatsächliche neue Commits erzeugen; frühere Ereignisse erst mit Quelle ergänzen | Ausstehend für historische Rekonstruktion |

## Verständlichkeit

| ID | Prüfpunkt und Methode | Ergebnis | Beleg: Datei / Abschnitt | Risiko | Korrektur | Retest |
| --- | --- | --- | --- | --- | --- | --- |
| T31 | Einstieg auf Problem, Weg, Ergebnis und offene Punkte lesen | PASS redaktionell: alle vier Fragen unmittelbar auffindbar | README.md: In zwei Minuten | Mittel | Keine erforderlich | Nicht erforderlich; kein gemessener Recruiter-Lesetest |
| T32 | Konkretes Ausgangsproblem der Fallstudie identifizieren | PASS: Vermischung von Konzept, Konfiguration und Belegen erklärt | docs/CASE_STUDY.md: Ausgangslage | Mittel | Keine erforderlich | Nicht erforderlich |
| T33 | Vorgehen auf nachvollziehbare Schritte prüfen | PASS: Abgrenzung, Quellen, Prüfung und Freigabe benannt | docs/CASE_STUDY.md: Lösungsweg | Mittel | Keine erforderlich | Nicht erforderlich |
| T34 | Ergebnistext auf tatsächliche Leistung versus geplante Prüfung lesen | PASS: redaktionelles Ergebnis und offene Gerätetests getrennt | docs/CASE_STUDY.md: Vorliegendes Ergebnis | Hoch | Keine erforderlich | Nicht erforderlich |
| T35 | Restunsicherheit auf konkrete nächste Handlung prüfen | PASS: Originalabgleich und Konfigurationszuordnung zuerst | docs/ROADMAP.md: Schritte 1–2 | Mittel | Keine erforderlich | Nicht erforderlich |
| T36 | Nutzerführung von README zu Detaildokumenten kontrollieren | PASS: alle dort verlinkten lokalen Ziele vorhanden | README.md: Projektunterlagen; scripts/check.mjs: local-links | Mittel | Keine erforderlich | README-Ziele im lokalen Linklauf ohne Treffer; Gesamt-QA siehe T46 |
| T37 | Fünf Evidenzstatus von QA- und Phasenstatus trennen | PASS: Definitionen und getrennte Statussysteme vorhanden | DISCLAIMER.md: Statustabelle; docs/EVIDENCE_REGISTER.md: Statusdefinitionen | Mittel | Keine erforderlich | Nicht erforderlich |
| T38 | Profilergänzung auf Einfügeposition und aktuellen Remote-Kontext prüfen | PASS nach Korrektur: öffentlich sichtbares Profil gelesen, konkreter Einfügeanker abgeglichen | README.md: Projektprofil-Link; öffentliches Profil, Abruf 2026-10-15; separater Profilvorschlag | Mittel | Großschreibung des Abschnittsankers auf tatsächliches Featured projects korrigiert | Live-Lesung und separate Patch-Anleitung abgeglichen; Profil unverändert; künftiges Repository bleibt Vorschlag |
| T39 | LinkedIn-Text auf Erfolgsübertreibung und Publikationsstatus lesen | PASS: Entwurf/HOLD und offener Originalabgleich ausdrücklich genannt | linkedin/POST_DRAFT.md: Beitrag und Vor Verwendung | Hoch | Persönliche Ich-Form vor Nutzung bestätigen | Kein Veröffentlichungsretest; nichts versandt |
| T40 | Persönliche Entwicklung auf erfundene Lernhistorie prüfen | PASS: methodische Entwicklung beschrieben, historische Details offen | docs/CASE_STUDY.md: Persönliche technische Entwicklung | Mittel | Konkrete Lernereignisse später durch Eigentümer ergänzen | Nicht erforderlich für begrenzte aktuelle Aussage |

## Präsentationsqualität

| ID | Prüfpunkt und Methode | Ergebnis | Beleg: Datei / Abschnitt | Risiko | Korrektur | Retest |
| --- | --- | --- | --- | --- | --- | --- |
| T41 | Existenz und inhaltliche Rollen der vier Diagramme prüfen | PASS: Architektur, Timeline, Testfluss und Qualitätsmatrix vorhanden | assets/README.md: Darstellungstabelle; assets/*.svg: Titel | Niedrig | Keine erforderlich | Nicht erforderlich |
| T42 | Rasterisierte Grafiken bei 390 und 1280 Pixel Breite tatsächlich ansehen | PASS: in den betrachteten Ansichten keine abgeschnittenen oder überlagerten Texte | assets/README.md: Textfassungen; scripts/build-visuals.mjs: panel | Mittel | Bei kleiner Darstellung ergänzende Textfassungen nutzen | Red Team sah Architektur/Testfluss bei 390 sowie Timeline/Qualität bei 1280; Orchestrator ergänzte übrige Ansichten |
| T43 | Textkontraste aus Generatorfarben rechnerisch prüfen | PASS: betrachtete Paare 14,55:1, 13,38:1 und 6,85:1 | scripts/build-visuals.mjs: style und Hintergrundfarben | Niedrig | Keine erforderlich | Nicht erforderlich; keine vollständige Barrierefreiheitsprüfung |
| T44 | SVG-Titel, Beschreibungen und redundante Statusbeschriftung lesen | PASS: vier title/desc-Paare und Status im Text | assets/*.svg: title, desc und Statuszeilen | Mittel | Keine erforderlich | Nicht erforderlich; Screenreader-Lauf nicht behauptet |
| T45 | Mermaid und tatsächliche GitHub-Darstellung auf Rendernachweis prüfen | HOLD: Mermaid-Renderer und Browser-Sichtprüfung nicht verfügbar | assets/README.md: SVG und Mermaid; assets/*.mmd: flowchart | Niedrig | Plattformdarstellung vor Veröffentlichung prüfen; SVG bleibt eigenständige Darstellung | Ausstehend; PNG-Sichtprüfung ist kein GitHub-/Mermaid-Renderlauf |
| T46 | Markdown-Dateilinks und unzulässige Pfadziele automatisiert prüfen | PASS: keine fehlenden oder nach außen führenden lokalen Dateiziele | scripts/check.mjs: local-links; qa/AUTOMATED_CHECKS.md: Reproduktion | Mittel | Fehlende QA-Datei ergänzt | Lokaler Linklauf ohne Befund; Anker und HTTP-Gesamtcheck nicht umfasst |
| T47 | Markdown-Struktur und Zeichencodierung prüfen; Texte und Tabellen lesen | PASS: Basis-Lint ohne Befund, keine UTF-8-Ersatzzeichen gefunden | scripts/check.mjs: markdown-basic; DISCLAIMER.md: Statustabelle | Mittel | Keine erforderlich | Vorhandener Kandidat geprüft; kein vollständiges Markdownlint behauptet |
| T48 | Visuals auf erfundene Messwerte oder Sicherheitsnoten lesen | PASS: Statusübersicht und Sollprozess statt Erfolgsdiagrammen | assets/quality-matrix.svg: Titel und Fußzeile; assets/test-flow.svg: Untertitel | Hoch | Keine erforderlich | Nicht erforderlich |
| T49 | Historische PDF-/Bildmaterialien auf publizierbare Darstellung prüfen | HOLD: keine Original-PDF-/Bildprüfung als erledigt belegt | assets/README.md: Einleitung; docs/EVIDENCE_REGISTER.md: Einleitung | Mittel | Falls später benötigt: Originale privat sichten, Ableitungen separat prüfen | Ausstehend; öffentliche Fassung enthält keine solchen Originale |
| T50 | Release-Paket und endgültigen Git-Dateisatz auf reproduzierbaren Stand prüfen | PASS: 32 Dateien im lokalen ZIP gegen SHA256-Manifest geprüft; Grafikbuild reproduzierbar | package.json: scripts; scripts/check.mjs; separates Release-Manifest und Archivprüfprotokoll | Hoch | Manifest, Git-Baum, Dateihashes und QA-Ausgabe zum Kandidaten gespeichert | 32 von 32 Archivdateien stimmen überein; 11 lokale Checks bestanden; finalen Bericht erneut verpackt und abgeglichen |

## Ergebnis und nächste Aktion

Der Bericht enthält genau 50 IDs von T01 bis T50: **43 PASS, 7 HOLD, 0 FAIL**. Ein PASS-Anteil ist keine Sicherheitsbewertung. Der lokale automatisierte Lauf ergab **11 PASS, 0 FAIL**. Neue Dateien wurden tatsächlich aufgenommen und der vorgemerkte Git-Diff geprüft.

Die Quellenreferenzen und Dateizählung wurden korrigiert, die erzeugten Darstellungen tatsächlich gesichtet und die vorhandenen Dateien automatisiert geprüft. Der lokale Release-Abgleich ist erfolgt. Offene Punkte: konkrete Konfiguration (T10), Meldekanal (T19), Originalprotokolle (T22), ursprüngliche Testbilder (T24), frühere Implementierungshistorie (T30), GitHub-/Mermaid-Rendering (T45) und historische Bild-/PDF-Prüfung (T49). T10, T22 und T24 bleiben **HOLD** mit hoher Priorität. Die externe Veröffentlichung bleibt gesperrt und benötigt nach Klärung der fachlichen Lücken eine gesonderte ausdrückliche Freigabe.
