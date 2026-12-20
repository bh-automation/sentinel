import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'assets');
fs.mkdirSync(out, { recursive: true });
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function panel(name, title, subtitle, rows, footer) {
  const height = 172 + rows.length * 116 + 80;
  const lines = rows.map((r,i) => {
    const y = 166 + i * 116;
    return `<g><rect x="28" y="${y}" width="584" height="96" rx="4" fill="#ffffff" stroke="#c5d1d3"/><rect x="28" y="${y}" width="5" height="96" fill="${r[3] || '#087e83'}"/><text x="48" y="${y+28}" class="label">${escape(r[0])}</text><text x="48" y="${y+53}" class="body">${escape(r[1])}</text><text x="48" y="${y+77}" class="body">${escape(r[2])}</text></g>`;
  }).join('\n');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="${height}" viewBox="0 0 640 ${height}" role="img" aria-labelledby="title desc">
<title id="title">${escape(title)}</title><desc id="desc">${escape(subtitle + ' ' + rows.map(r=>r.slice(0,3).join('. ')).join('. ') + '. ' + footer)}</desc>
<defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="#dce5e5" stroke-width="0.5"/></pattern></defs>
<style>text{font-family:Arial,Helvetica,sans-serif;fill:#1e2b30}.label{font-size:20px;font-weight:700}.body{font-size:18px}.meta{font-size:17px;fill:#42595d}</style>
<rect width="640" height="${height}" fill="#f3f6f5"/><rect width="640" height="${height}" fill="url(#grid)"/>
<rect width="640" height="10" fill="#087e83"/><text x="28" y="48" class="meta">SENTINEL / ENGINEERING NOTES / 2026-10-15</text>
<text x="28" y="91" font-size="30" font-weight="700">${escape(title)}</text><text x="28" y="125" class="body">${escape(subtitle)}</text>
${lines}<path d="M28 ${height-66} H612" stroke="#a6babc"/><text x="28" y="${height-35}" class="meta">${escape(footer)}</text></svg>\n`;
  fs.writeFileSync(path.join(out,name+'.svg'),svg);
}
panel('architecture','SENTINEL erfolgreich in Betrieb','Abgeschlossen · funktional · OWNER_CONFIRMED',[
  ['01 / PRODUKTABSCHLUSS BESTÄTIGT','Vollständig konfiguriert, getestet und funktional.','Erfolgreiche Inbetriebnahme durch Eigentümer bestätigt.'],
  ['02 / GERÄT · GrapheneOS','Berechtigungen, Profile, Updates, Sperrbildschirm','Geräteschutz und App-Zugriffe als eigene Ebene.'],
  ['03 / NETZ · Mullvad VPN','Verschlüsselter Tunnel bis zum VPN-Endpunkt','VPN-Anbieter bleibt eine Vertrauensstelle.'],
  ['04 / DIENST · Proton','E-Mail und Konto mit eigenen Schutzgrenzen','Externe E-Mail ist nicht pauschal Ende-zu-Ende.']
], 'Projektverantwortlicher bestätigt den Abschluss · PUB-01');
panel('timeline','Projekthistorie mit Herkunft','Datierungen getrennt von praktischen Testergebnissen',[
  ['01 / 2026-08 · DOKUMENTSTAND','Handbuch, QM-Vorlagen und Änderungsdokumente.','Dokumenthistorie ist kein datierter Geräte-Testlauf.'],
  ['02 / PRODUKT ERFOLGREICH ABGESCHLOSSEN','Konfiguriert, vollständig getestet und funktional.','Inbetriebnahme erfolgreich · OWNER_CONFIRMED.'],
  ['03 / 2026-10-15 · BESTÄTIGUNG ERFASST','Projektverantwortlicher bestätigt den Produktabschluss.','Bestätigungsdatum ist kein Inbetriebnahmedatum.'],
  ['04 / PORTFOLIO SEPARAT VORBEREITET','Originalbelege zuordnen und Darstellung prüfen.','Veröffentlichung autorisiert; Vollzug separat prüfen.']
], 'Zeitachse ohne erfundene Implementierungsdaten');
panel('test-flow','Vom Prüffall zum Nachweis','Reproduzierbarer Sollprozess · kein Laufprotokoll',[
  ['01 / VORBEREITEN','Build, App-Version und Voraussetzungen notieren.','Anonymisierte Lauf-ID und Sollverhalten festlegen.'],
  ['02 / PRÜFEN','Normalfall und Ausfallfall gezielt auslösen.','Istverhalten beobachten und lokal belegen.'],
  ['03 / ZUORDNEN','Original privat sichern; bereinigten Auszug prüfen.','Behauptung, Quelle und Status verknüpfen.'],
  ['04 / ENTSCHEIDEN','Abweichung korrigieren und betroffene Tests erneut prüfen.','Fehlenden Beleg als OPEN kennzeichnen.','#a25a16']
], 'Portfolio-QA und Gerätesicherheit getrennt bewerten');
panel('quality-matrix','Qualität ist nachvollziehbar','Statusübersicht · keine Sicherheitsnoten',[
  ['VERIFIED / QUELLENPRÜFUNG','Ein Primärbeleg wurde für eine konkrete Aussage geprüft.','Das bestätigt nicht automatisch den Gerätezustand.'],
  ['OWNER_CONFIRMED / PRODUKT FERTIG','Vollständig konfiguriert, getestet und funktional.','Erfolgreiche Inbetriebnahme vom Eigentümer bestätigt.'],
  ['PARTIAL + OPEN / EINZELBELEGABGLEICH','Einzelwerte und ursprüngliche Laufbelege zuordnen.','Der bestätigte Produktabschluss bleibt bestehen.','#a25a16'],
  ['PLANNED / ERGÄNZENDER EINZELABGLEICH','Weitere Soll/Ist-Belege zuordnen (PUB-07).','Prüfungen 1 und 2 laut Projektverantwortlichem erfolgt (PUB-17).']
], 'Evidenzstatus ist kein Sicherheits- oder Produktreifegrad');
panel('quality-system','Qualität als dokumentierter Prozess','Produkt fertig und funktional · OWNER_CONFIRMED',[
  ['01 / ANFORDERUNG + PRÜFANWEISUNG','Prüfgegenstand und Abnahmekriterien festlegen.','Sichtprüfung und Funktionsprüfung getrennt führen.'],
  ['02 / NACHWEISE ZUORDNEN','Konfiguration und acht vorgesehene Pflichtbilder.','Die Vorgabe belegt noch keine vorhandenen Testfotos.'],
  ['03 / FEHLERKLASSE + REAKTION','A: Freigabe sperren. B: Nacharbeit und Retest.','C: dokumentieren; alle Abnahmekriterien prüfen.'],
  ['04 / ÜBERGABE + ÄNDERUNG','Prüfakte, Freigabe und Revisionsstand zusammenführen.','Gesichtete Vorlagen sind nicht ausgefüllte Abnahmen.','#a25a16']
], 'PUB-01: Produktabschluss · PUB-10: Prozessdokumentation');
panel('skills','Arbeitsproben aus SENTINEL','Systemdenken · Prüfplanung · Qualitätsarbeit',[
  ['01 / SYSTEM VERSTEHEN','Gerät, Netzwerk und Dienste getrennt betrachten.','Schutzgrenzen und verbleibende Risiken erklären.'],
  ['02 / PRÜFUNGEN ENTWERFEN','Anforderung → Sollverhalten → Beobachtung.','Normalfall und Abweichung nachvollziehbar prüfen.'],
  ['03 / QUALITÄT ENTSCHEIDEN','Fehler bewerten, nacharbeiten und gezielt nachprüfen.','Freigabe anhand dokumentierter Kriterien begründen.'],
  ['04 / WISSEN VERMITTELN','Abläufe und Entscheidungen verständlich beschreiben.','Projektquellen, bestätigte Praxis und Entwurf trennen.']
], 'Fachliche Arbeitsprobe · keine Kompetenzbewertung');
const diagrams = {
 'skills': 'flowchart TB\n  A[SENTINEL-Projektquellen] --> B[Systemverständnis]\n  A --> C[Prüfplanung]\n  A --> D[Qualitätsentscheidungen]\n  A --> E[Technische Kommunikation]\n  B --> F[Konkrete Arbeitsproben und Fachgespräch]\n  C --> F\n  D --> F\n  E --> F\n  G[Bestätigte Praxis getrennt von neuen Prüfdesigns] -.-> F\n',
 'architecture': 'flowchart TB\n  S[SENTINEL abgeschlossen und funktional] --> N[Konfiguriert, getestet, erfolgreich in Betrieb: OWNER_CONFIRMED]\n  N -.-> A[Gerät: GrapheneOS]\n  A --> B[Netz: Mullvad VPN]\n  B --> C[Internet / TLS-Verbindungen]\n  C --> D[Dienst: Proton]\n  E[Betrieb: Updates und Wiederherstellung] -.-> A\n  E -.-> D\n  P[Bestätigung durch Projektverantwortlichen: PUB-01] -.-> N\n',
 'test-flow': 'flowchart TB\n  A[Voraussetzungen und Soll dokumentieren] --> B[Normal- und Ausfallfall prüfen]\n  B --> C[Ist und privaten Originalbeleg sichern]\n  C --> D{Abweichung oder Beleglücke?}\n  D -->|Ja| E[Korrektur und Aussageumfang begrenzen]\n  E --> B\n  E -->|Aussageumfang geklärt| F[Quelle prüfen und Status zuweisen]\n  D -->|Nein| F\n  F --> G[Autorisierte Veröffentlichung separat verifizieren]\n',
 'timeline': 'flowchart TB\n  A[2026-08: Handbuch und QM-Dokumenthistorie] --> B[Produkt abgeschlossen: konfiguriert, getestet und funktional]\n  B --> C[2026-10-15: erfolgreiche Inbetriebnahme vom Eigentümer bestätigt]\n  C --> D[Portfolio separat: Einzelbelegabgleich und autorisierte Veröffentlichung]\n  N[OWNER_CONFIRMED: ursprünglicher Inbetriebnahmetag nicht angegeben] -.-> B\n',
 'quality-system': 'flowchart TB\n  A[Anforderung und Prüfanweisung] --> B[Sicht- und Funktionsprüfung]\n  B --> C[Konfiguration und Fotobelege]\n  C --> D{Fehlerklasse}\n  D -->|A| H[Freigabe sperren]\n  H --> E[Nacharbeit und erneute Prüfung]\n  D -->|B| E\n  E --> B\n  D -->|C| I[Befund dokumentieren]\n  I --> J{Alle Abnahmekriterien erfüllt?}\n  D -->|Keine Abweichung| J\n  J -->|Nein| H\n  J -->|Ja| F[Freigabe und Übergabe]\n  K[Pflichtpunkte und Attestation erfolgreich; keine offenen A/B; Unterschriften] -.-> J\n  F --> G[Revision und Änderungsnachweis]\n  N[Produktabschluss und Funktion OWNER_CONFIRMED; Prozess laut QM-Unterlagen] -.-> A\n',
 'quality-matrix': 'flowchart TB\n  A[Behauptung] --> B{Nachweislage}\n  B --> V[VERIFIED: konkreter Primärbeleg geprüft]\n  B --> O[OWNER_CONFIRMED: Produkt fertig, konfiguriert, getestet und funktional]\n  O --> I[Erfolgreiche Inbetriebnahme vom Projektverantwortlichen bestätigt]\n  B --> P[PARTIAL: Teilnachweis]\n  B --> N[OPEN: Zuordnung einzelner Werte und Laufbelege]\n  B --> L[PLANNED: ergänzender Einzelabgleich PUB-07]\n'
};
for(const [name,body] of Object.entries(diagrams)) fs.writeFileSync(path.join(out,name+'.mmd'),body);
console.log('Built 6 SVG assets and 6 Mermaid sources; SVGs are rendered independently from Mermaid.');
