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
panel('architecture','Schutz durch getrennte Ebenen','Referenzmodell · tatsächliche Konfiguration offen',[
  ['01 / GERÄT · GrapheneOS','Berechtigungen, Profile, Updates, Sperrbildschirm','Ziel: Daten und App-Zugriffe begrenzen.'],
  ['02 / NETZ · Mullvad VPN','Verschlüsselter Tunnel bis zum VPN-Endpunkt','VPN-Anbieter bleibt eine Vertrauensstelle.'],
  ['03 / DIENST · Proton','E-Mail und Konto mit eigenen Schutzgrenzen','Externe E-Mail ist nicht pauschal Ende-zu-Ende.'],
  ['04 / BETRIEB · Projektverantwortlicher','Wiederherstellung, Updates und Wiederholungstests','Bedienfehler und kompromittierte Endpunkte bleiben.']
], 'Logische Ebenen · kein vermessener Datenfluss');
panel('timeline','Projekthistorie mit Herkunft','Datierungen getrennt von praktischen Testergebnissen',[
  ['01 / 2026-08 · DOKUMENTSTAND','Historisches Handbuch nennt diesen Inhaltsstand.','Kein Nachweis eines abgeschlossenen Testlaufs.'],
  ['02 / OWNER_CONFIRMED · OHNE LAUFDATUM','Prüfprotokolle laut Projektverantwortlichem erfolgreich.','Ausgefüllte Originalprotokolle fehlen im Abgleich.','#a25a16'],
  ['03 / 2026-10-15 · PORTFOLIO','Lokale Quellenprüfung und Aufbereitung.','Keine rückdatierte Entwicklungs- oder Commit-Historie.'],
  ['04 / PLANNED · NÄCHSTER SCHRITT','Originale abgleichen, Konfiguration dokumentieren.','Danach erneute fachliche Prüfung und Freigabe.']
], 'Zeitachse ohne erfundene Implementierungsdaten');
panel('test-flow','Vom Prüffall zum Nachweis','Reproduzierbarer Sollprozess · kein Laufprotokoll',[
  ['01 / VORBEREITEN','Build, App-Version und Voraussetzungen notieren.','Anonymisierte Lauf-ID und Sollverhalten festlegen.'],
  ['02 / PRÜFEN','Normalfall und Ausfallfall gezielt auslösen.','Istverhalten beobachten und lokal belegen.'],
  ['03 / ZUORDNEN','Original privat sichern; bereinigten Auszug prüfen.','Behauptung, Quelle und Status verknüpfen.'],
  ['04 / ENTSCHEIDEN','Abweichung korrigieren und betroffene Tests erneut prüfen.','Fehlender Beleg → OPEN; Veröffentlichung → HOLD.','#a25a16']
], 'Portfolio-QA und Gerätesicherheit getrennt bewerten');
panel('quality-matrix','Qualität ist nachvollziehbar','Statusübersicht · keine Sicherheitsnoten',[
  ['VERIFIED / QUELLENPRÜFUNG','Ein Primärbeleg wurde für eine konkrete Aussage geprüft.','Das bestätigt nicht automatisch den Gerätezustand.'],
  ['OWNER_CONFIRMED / PRAXIS','Erfolg der Prüfprotokolle vom Verantwortlichen bestätigt.','Kein unabhängiges Audit.','#a25a16'],
  ['PARTIAL + OPEN / BELEGLÜCKEN','Handbuch vorhanden; ausgefüllte Laufprotokolle fehlen.','Konfiguration und praktische Reproduktion offen.','#a25a16'],
  ['PLANNED / NÄCHSTE PRÜFUNG','Originalabgleich und gezielte Wiederholungstests.','Veröffentlichung bleibt bis zur Freigabe gesperrt.']
], 'Evidenzstatus ist kein Sicherheits- oder Produktreifegrad');
const diagrams = {
 'architecture': 'flowchart TB\n  A[Gerät: GrapheneOS] --> B[Netz: Mullvad VPN]\n  B --> C[Internet / TLS-Verbindungen]\n  C --> D[Dienst: Proton]\n  E[Betrieb: Updates und Wiederherstellung] -.-> A\n  E -.-> D\n  N[Referenzmodell: tatsächliche Konfiguration OPEN] -.-> A\n',
 'test-flow': 'flowchart TB\n  A[Voraussetzungen und Soll dokumentieren] --> B[Normal- und Ausfallfall prüfen]\n  B --> C[Ist und privaten Originalbeleg sichern]\n  C --> D{Abweichung oder Beleglücke?}\n  D -->|Ja| E[Korrektur oder OPEN / HOLD]\n  E --> B\n  D -->|Nein| F[Quelle prüfen und Status zuweisen]\n  F --> G[Separates menschliches Veröffentlichungsgate]\n',
 'timeline': 'flowchart TB\n  A[2026-08: Inhaltsstand Handbuch] --> B[Praktischer Erfolg: OWNER_CONFIRMED / Laufdatum offen]\n  B --> C[2026-10-15: lokale Portfolio-Aufbereitung]\n  C --> D[PLANNED: Originalabgleich und Freigabeprüfung]\n',
 'quality-matrix': 'flowchart TB\n  A[Behauptung] --> B{Nachweislage}\n  B --> V[VERIFIED: konkreter Primärbeleg geprüft]\n  B --> O[OWNER_CONFIRMED: Eigenbestätigung]\n  B --> P[PARTIAL: Teilnachweis]\n  B --> N[OPEN: nicht belegbar]\n  B --> L[PLANNED: geplant]\n'
};
for(const [name,body] of Object.entries(diagrams)) fs.writeFileSync(path.join(out,name+'.mmd'),body);
console.log('Built 4 SVG assets and 4 Mermaid sources; SVGs are rendered independently from Mermaid.');
