# Automatisierte Prüfungen und Werkzeuggrenzen

Prüfdatum: 2026-10-15, Veröffentlichungsfassung nach RC5. Geltungsbereich: lokale Portfolio-Dateien. Diese Prüfungen sind kein Sicherheitstest des Smartphones und kein unabhängiges Audit. Der Prüfumfang umfasst jetzt zwölf Dateichecks einschließlich lokaler Sprungmarken. Unveränderte Secret-/Pfad-/SVG-Prüflogik und deren vier Negativkontrollen stammen aus RC1; für die neue Sprungmarkenprüfung gibt es einen eigenen positiven und negativen Kontrolllauf.

RC4 aktualisiert die ausdrückliche Eigentümerbestätigung zum Test- und Konfigurationsabschluss und zur erfolgreichen Inbetriebnahme. Die zwölf Dateichecks werden für diesen Textstand erneut ausgeführt; Negativkontrollen und unveränderte Sichtbefunde aus RC1–RC3 werden übernommen.

RC5 korrigiert vier SVG-/Mermaid-Paare zum bestätigten fertigen Produktstatus. Alle sechs SVGs wurden erneut als XML geprüft; vier geänderte Grafiken bei 390/1280 Pixel angesehen. Zwölf Dateichecks und Build werden erneut ausgeführt. Unveränderte Negativkontrollen und die übrigen Sichtbefunde werden übernommen.

Für die autorisierte Veröffentlichungsfassung werden die zwölf Dateichecks und der reproduzierbare Build erneut ausgeführt. Die geänderte Timeline und der Testfluss werden bei 390/1280 Pixel geprüft; übrige Sichtbefunde werden übernommen. Der vollständige erreichbare Git-Verlauf wird zusätzlich privat mit dokumentierten Heuristiken geprüft. Kein Online-Erfolg wird daraus abgeleitet.

## Reproduktion

Node.js ab Version 20 und Git erforderlich; die öffentlichen Skripte benötigen keine externen Pakete.

```sh
node scripts/build-visuals.mjs
node scripts/check.mjs
git diff --check
git diff --cached --check
```

`check.mjs` gibt maschinenlesbares JSON aus und beendet sich bei einem Fehler mit Exitcode 1. Der abschließende Lauf wird außerhalb des Repositorys im lokalen Freigabepaket gespeichert. Ein grüner Lauf besagt nur, dass die nachstehenden Dateiregeln erfüllt sind.

| Prüfung | Verfahren | Grenze |
| --- | --- | --- |
| Pflichtdateien | Existenz der vereinbarten Dokumente | Keine inhaltliche Vollständigkeitsgarantie |
| Dateitypen | Positivliste und Ausschluss symbolischer Links | Nur aktueller Dateibaum |
| Secrets | Muster für private Schlüssel, Tokens, JWT und zugewiesene Geheimnisse | Heuristik; kein vollständiger Gitleaks-Lauf |
| Private Angaben | Suche nach lokalen Pfaden, E-Mail-Adressen und zugewiesenen Gerätekennungen | Indirekte Personenbezüge benötigen manuelle Prüfung |
| Links | Lokale Markdown-Ziele vorhanden und innerhalb des Repositorys | Kein automatischer HTTP-Gesamtcheck |
| Sprungmarken | Verlinkte explizite HTML-Anker und einfache Markdown-Überschriften vorhanden | Begrenzte Slug-Regeln; kein vollständiger GitHub-Markdown-Renderer |
| Markdown | Überschriften, Codeblockpaare, Listenabstände, Ersatzzeichen | Eigener Basischeck, kein vollständiger Markdownlint-Lauf |
| SVG | Titel, Beschreibung, Viewbox; keine aktiven oder externen Ressourcen | Zusätzlicher XML-Parser- und Sichtcheck separat |
| Status | Fünf vereinbarte Definitionen vorhanden | Semantik durch Red Team geprüft |
| Quellenverweise | Verwendete PUB-IDs müssen in der Matrix definiert sein | Beleginhalt benötigt menschlichen Abgleich |
| Red Team | Exakt 50 eindeutige IDs T01 bis T50 | Ergebnisse werden nicht auf PASS erzwungen |
| Git-Diff | Aktueller und vorgemerkter Diff ohne Whitespacefehler | Erst nach Staging aussagekräftig für neue Dateien |

## Tatsächliche Korrekturen

Der erste Zwischenlauf schlug bei noch fehlenden QA-Dokumenten sowie zwei Scannerfehlern fehl. Der Pfadfilter behandelte einen Teil von HTTPS-URLs als Laufwerkspfad; eine Wortgrenze korrigiert dies. Der Listencheck behandelte aufeinanderfolgende Listeneinträge als fehlenden Absatz; der Vorgänger wird nun ausgewertet. Uneinheitliche Quellen-IDs wurden vereinheitlicht und durch eine zusätzliche Referenzprüfung abgesichert. Betroffene Prüfungen werden im Abschlusslauf erneut ausgeführt.

Zusätzliche Negativkontrollen wurden in einer getrennten privaten Kopie durchgeführt: ein künstliches Token, ein erfundener lokaler Pfad, ein fehlendes Linkziel und aktiver SVG-Inhalt. Alle vier wurden erkannt; der Scanner lieferte erwartungsgemäß Exitcode 1. Ein anfänglicher Fehler im Testaufbau (fehlende rekursive Kopieroption) wurde korrigiert, danach lief der Negativtest erfolgreich. Es wurden keine echten Zugangsdaten als Testdaten verwendet.

## Darstellung und Metadaten

Sechs eigene SVG-Dateien sind vorhanden. Die neue Arbeitsproben-Grafik wurde in RC3 bei 390 und 1280 Pixel Breite rasterisiert und gesichtet. Für die fünf unveränderten Motive gelten die RC1-/RC2-Sichtbefunde weiter. Die PNG-Vorschauen bleiben außerhalb dieses Repositorys. Keine abgeschnittenen Zeilen oder Überlagerungen in den betrachteten Ansichten. Die Textdokumente bieten dieselben Inhalte ohne Skalierungszwang. Die Sichtprüfung ist keine vollständige Barrierefreiheitsprüfung.

Die PNGs sind Rastervorschauen der SVGs, keine Browser- oder GitHub-Screenshots. Für eine tatsächliche GitHub- und Browseransicht stand kein steuerbarer Browser zur Verfügung; diese Prüfung bleibt **HOLD**. Der erste Downloadversuch des lokalen Renderers scheiterte an Sandbox-Zugriffsbeschränkungen; der genehmigte Wiederholungsversuch war erfolgreich. Der Renderer ist keine Abhängigkeit der öffentlichen Build-Skripte.

Historische Originalbilder und PDF-Dateien werden nicht veröffentlicht. In RC2 wurden drei ausgewählte PDFs mit insgesamt 18 Seiten privat geparst, gerendert und inhaltlich geprüft. Das ist keine vollständige Inhalts-/Metadatenfreigabe aller Originaldateien und kein PDF/X-Preflight. Die öffentlichen SVGs enthalten keine EXIF-, Autoren- oder externen Bildressourcen.

## Nicht ausgeführte Spezialprüfungen

- **Mermaid-Rendering: HOLD.** Mermaid-Quellen sind vorhanden; ein Mermaid-Renderer ist nicht eingerichtet. SVG-Rendering ersetzt diesen Test nicht.
- **Vollständiger Secret-Scanner: HOLD.** Kein Gitleaks-Lauf behauptet. Automatische Musterprüfung und manuelles Inhaltsreview sind begrenzte zusätzliche Kontrollen.
- **Externe Links:** Die drei technischen Primärquellen wurden für die fachliche Prüfung geöffnet. Ein automatischer HTTP-Statuslauf für alle zukünftigen Veröffentlichungsziele ist nicht erfolgt.
- **Original-Gerätetests: OPEN.** Keine erneute praktische Durchführung durch diese Portfolio-Aufbereitung.

Die [Release-Checkliste](RELEASE_CHECKLIST.md) trennt die inzwischen erteilte Veröffentlichungsfreigabe von offenen Detailnachweisen und der Verifikation des externen Vollzugs. Ein grüner Dateicheck hebt keine technische Zugriffssperre auf.
