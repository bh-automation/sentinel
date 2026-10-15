# Bedrohungsmodell

SENTINEL betrachtet ein privates Smartphone mit GrapheneOS, Mullvad und Proton Mail. Geschützt werden sollen lokale Daten, Kontozugänge und Kommunikation. Der folgende Entwurf beschreibt Risiken und überprüfbare Kontrollziele; er bestätigt keine konkrete Gerätekonfiguration.

## Nachweisgrenze

Die vollständige Durchführung und der Erfolg der ursprünglichen SENTINEL-Prüfprotokolle sind **OWNER_CONFIRMED**. Diese Aussage des Projektverantwortlichen ist keine unabhängige Prüfung. Die Zuordnung einzelner Konfigurationen und Ergebnisse zu überprüfbaren Originalnachweisen bleibt **OPEN**, soweit das [Evidence Register](EVIDENCE_REGISTER.md) keinen engeren Beleg nennt. Herstellerdokumentation belegt Funktionen, nicht deren Aktivierung auf einem bestimmten Gerät.

## Vertrauensgrenzen

1. **Gerät und Apps:** App-Berechtigungen und Profile begrenzen Zugriffe. Bewusst freigegebene Daten können diese Grenze verlassen.
2. **Netzwerk und VPN:** Der VPN-Tunnel endet beim VPN-Anbieter. Dienste und angemeldete Konten bleiben eigene Vertrauensbereiche.
3. **Nachrichten und Empfänger:** Schutz auf dem Transportweg ersetzt weder Kontoschutz noch Kontrolle über Empfängergeräte.
4. **Privater Nachweis und Portfolio:** Nur redaktionell geprüfte, datensparsame Aussagen dürfen die Veröffentlichungsgrenze passieren.

## Risiken und Prüfkriterien

Alle nachstehenden Kontrollen sind **PLANNED** als gezielt nachweisbarer Prüfrahmen. Ihre Aufnahme behauptet keine zusätzliche praktische Testdurchführung. Die Risikoeinschätzung ist qualitativ, ohne erfundene Eintrittswahrscheinlichkeit.

| ID | Szenario / Auswirkung | Kontrollziel und begrenzter Nachweis | Restrisiko / Zielkonflikt |
| --- | --- | --- | --- |
| T01 | Geräteverlust ermöglicht Datenzugriff | Sperrkonzept und Wiederherstellungsweg dokumentieren; Test nur mit eigenen Testdaten | Entsperrtes Gerät und kompromittierte Sitzung bleiben kritisch |
| T02 | App erhält unnötigen Datenzugriff | Berechtigungen und Profilzuordnung begründen; verweigerte Zugriffe mit Testdaten prüfen | Erteilte Freigaben und App-zu-App-Kommunikation bleiben relevant |
| T03 | Tunnelunterbrechung verändert Datenweg | Start, Unterbrechung und Wiederverbindung mit definiertem Soll/Ist prüfen | Verfügbarkeit sinkt bei blockiertem Tunnel; Einzeltest deckt nicht jede Paketklasse ab |
| T04 | Weiteres Profil nutzt andere Netzkonfiguration | Jedes tatsächlich verwendete Profil separat inventarisieren und prüfen | Erfolgreicher Test in einem Profil gilt nicht automatisch für andere |
| T05 | DNS- oder Systemverkehr wird übersehen | Prüfverfahren, Netzwechsel, Beobachtungspunkt und untersuchte Verkehrsarten festhalten | Browser-Leaktest allein beweist keine vollständige Leckfreiheit |
| T06 | Phishing oder Wiederherstellungsfehler gefährdet Konto | Authentisierung und Wiederherstellung mit Testkonto und ohne öffentliche Geheimnisse überprüfen | Bedienfehler, Sitzungsklau und verlorene Wiederherstellungsmittel |
| T07 | Externe E-Mail wird pauschal als Ende-zu-Ende-verschlüsselt behandelt | Empfängertyp und gewählten Verschlüsselungsweg vor Test festlegen | Empfängerkopie, Header und Endgeräte bleiben außerhalb der Inhaltskontrolle |
| T08 | Portfolio legt private Daten offen | Text, Bildinhalt, Metadaten und Git-Änderungen vor Freigabe prüfen | Automatische Suche erkennt nicht jede indirekte Zuordnung |

## Technische Grundlage

**VERIFIED – Quellenprüfung:** GrapheneOS beschreibt App-Härtung und optionales Sandboxed Google Play ohne besondere Systemprivilegien. Außerdem dokumentiert es VPN-Konfiguration pro Profil und zusätzliche Leckblockaden, bezeichnet deren Ausbau jedoch als unvollständig. Daraus folgt für SENTINEL: Profile separat prüfen und keine universelle Leckfreiheit behaupten. [GrapheneOS Features](https://grapheneos.org/features), abgerufen am 2026-10-15.

**VERIFIED – Quellenprüfung:** Mullvad unterscheidet den App-Kill-Switch von den Android-Einstellungen „Always-on VPN“ und „Block connections without VPN“. Die Blockierung betrifft auch ausgeschlossene Apps und lokale Verbindungen. Allgemeine Android-Hinweise müssen gegen die eingesetzte GrapheneOS-Version geprüft werden. [Mullvad Android-Anleitung](https://mullvad.net/en/help/using-mullvad-vpn-on-android), abgerufen am 2026-10-15.

**VERIFIED – Quellenprüfung:** Proton Mail nutzt zwischen Proton-Konten Ende-zu-Ende-Verschlüsselung. Für normale externe E-Mails gilt diese Zusage nicht pauschal; zusätzlicher passwortgeschützter Versand beziehungsweise PGP ist gesondert zu betrachten. Betreff und Adressfelder sind nicht Ende-zu-Ende-verschlüsselt. [Proton Verschlüsselungsmodell](https://proton.me/support/proton-mail-encryption-explained), abgerufen am 2026-10-15.

## Außerhalb der belegten Abdeckung

SENTINEL belegt keinen Schutz gegen alle gezielten Angriffe, kompromittierte Endgeräte, böswillige Empfänger oder Kontenverknüpfung. Ein VPN ist keine Anonymitätsgarantie. Es gibt keine gemessene Risikoreduktion, keine Zertifizierung und keinen unabhängigen Penetrationstest. Der technische Aufbau ist ein privates Lernprojekt; ein Betrieb fremder Systeme ist nicht Teil dieses Portfolios.
