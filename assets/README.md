# Diagramme

Die sechs SVG-Dateien sind eigens erzeugte technische Illustrationen. Sie enthalten keine Originalfotos, Screenshots, eingebetteten Dateien, Tracking-Elemente oder Messdaten. Farben: Anthrazit, Weiß, Petrol; Orange kennzeichnet offene Nachweispunkte. Status steht zusätzlich im Text.

| Darstellung | Zugängliche Grafik | Editierbare Mermaid-Quelle | Textfassung |
| --- | --- | --- | --- |
| Produktstatus und Architektur | [SVG](architecture.svg) | [Mermaid](architecture.mmd) | [Architektur](../docs/ARCHITECTURE.md) |
| Historie | [SVG](timeline.svg) | [Mermaid](timeline.mmd) | [Historie](../docs/TIMELINE.md) |
| Testfluss | [SVG](test-flow.svg) | [Mermaid](test-flow.mmd) | [Testmethode](../docs/TEST_METHOD.md) |
| Qualität | [SVG](quality-matrix.svg) | [Mermaid](quality-matrix.mmd) | [Nachweismatrix](../docs/EVIDENCE_REGISTER.md) |
| QM-Prozess | [SVG](quality-system.svg) | [Mermaid](quality-system.mmd) | [Qualitätssystem](../docs/QUALITY_SYSTEM.md) |
| Arbeitsproben | [SVG](skills.svg) | [Mermaid](skills.mmd) | [Kompetenzübersicht](../docs/COMPETENCIES.md) |

Die Hauptgrafik sowie Historie, Qualitätsmatrix und QM-Prozess zeigen den bestätigten Abschluss: vollständig konfiguriert, getestet, funktional und erfolgreich in Betrieb (**OWNER_CONFIRMED**, PUB-01). Offene Einzelbelegzuordnung und Veröffentlichungsfreigabe bezeichnen keine unfertige Produktkonfiguration.

Reproduktion mit Node.js ab Version 20, ohne externe Pakete:

```sh
node scripts/build-visuals.mjs
node scripts/check.mjs
```

SVG und Mermaid sind zwei eigenständige, inhaltlich abgestimmte Darstellungen. Die SVGs werden nicht aus Mermaid gerendert. Ein automatischer Mermaid-Renderlauf ist gesondert im QA-Bericht auszuweisen; bloße Existenz der Quelldatei ist kein Rendernachweis. Alle SVGs enthalten Titel und ausführliche Textbeschreibungen. Die Dokumente bieten die Inhalte zusätzlich als Text.
