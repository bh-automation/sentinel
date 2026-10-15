# Öffentliche Nachweismatrix

Stand: 2026-10-15. Diese Matrix beschreibt die Reichweite der Belege. Private Originale, Dateipfade, Gerätekennungen und unbearbeitete Screenshots sind nicht Teil dieses Repositorys. Das vollständige Quelleninventar liegt getrennt im privaten Arbeitsbereich.

| ID | Aussage | Quelle / Fundstelle | Status | Reichweite und Grenze |
| --- | --- | --- | --- | --- |
| PUB-01 | Die vollständige Durchführung und der Erfolg der SENTINEL-Prüfprotokolle wurden vom Projektverantwortlichen bestätigt. | Direkte Erklärung im Projektauftrag, 2026-10-15 | OWNER_CONFIRMED | Eigenbestätigung; keine unabhängige Prüfung und kein eigener Gerätetest durch die Portfolio-Prüfung. |
| PUB-02 | Historische Handbuchunterlagen mit 37 Markdown-Dateien (36 nummerierte Dateien und eine Übersicht), Inhaltsstand 2026-08 und unausgefüllten Prüfchecklisten liegen vor. | Privater Originalbestand; vollständiges Eintragsinventar und inhaltliche Sichtung ausgewählter Dokumente | PARTIAL | Dokumentation vorhanden; kein ausgefüllter Laufnachweis. Dokumentstand ist kein Installations- oder Abschlussdatum. |
| PUB-03 | Einzelne ursprüngliche Prüfergebnisse, Datum und eingesetzte Versionen sind öffentlich überprüfbar zugeordnet. | Ausgefüllte Originalprotokolle im geprüften Bestand nicht gefunden | OPEN | Kein Messwert, keine Erfolgsquote und keine vollständige Testabdeckung abgeleitet. |
| PUB-04 | GrapheneOS dokumentiert Profilgrenzen und zusätzliche VPN-Leckblockaden mit verbleibenden Einschränkungen. | [Offizielle Features](https://grapheneos.org/features), Abschnitt VPN leak blocking, Abruf 2026-10-15 | VERIFIED | Prüfung der Herstellerdokumentation; keine Bestätigung einer aktuellen Gerätekonfiguration. |
| PUB-05 | Mullvad dokumentiert Android-Einstellungen für dauerhafte VPN-Nutzung und Blockierung ohne VPN. | [Offizielle Android-Anleitung](https://mullvad.net/en/help/using-mullvad-vpn-on-android), Abruf 2026-10-15 | VERIFIED | Produktfunktion, kein eigener Tunnel- oder Paketmitschnittnachweis. |
| PUB-06 | Proton Mail unterscheidet interne Ende-zu-Ende-Verschlüsselung von normalen externen E-Mails. | [Offizielles Verschlüsselungsmodell](https://proton.me/support/proton-mail-encryption-explained), Abruf 2026-10-15 | VERIFIED | Dokumentierte Funktion und Grenzen; kein Nachweis der individuellen Kontokonfiguration. |
| PUB-07 | Ein ergänzender reproduzierbarer Prüfplan mit Soll/Ist und privater Originalablage ist beschrieben. | [Testmethode](TEST_METHOD.md) und [Bedrohungsmodell](THREAT_MODEL.md) | PLANNED | Vorgesehenes Vorgehen; nicht als erneut durchgeführter Gerätetest ausgeben. |
| PUB-08 | Das erwähnte Starterpaket und die vollständigen früheren Masterauftrag-/Loop-V2-Unterlagen wurden abgeglichen. | Im geprüften lokalen Bestand nicht verfügbar | OPEN | Der neue Entwurf setzt den aktuellen Auftrag um; vollständige Übernahme früherer Inhalte wird nicht behauptet. |

## Statusdefinitionen

- **VERIFIED:** Primärnachweis für die genau bezeichnete Aussage überprüft. Keine pauschale Gesamtfreigabe.
- **OWNER_CONFIRMED:** Vom Projektverantwortlichen als praktisch erfolgreich bestätigt.
- **PARTIAL:** Nur teilweise nachgewiesen.
- **PLANNED:** Geplant, nicht als abgeschlossen darstellen.
- **OPEN:** Noch nicht belegbar.

Davon getrennt sind QA-Ergebnisse **PASS / HOLD / FAIL** und Phasenergebnisse **DONE / HOLD / FAIL**. Ein bestandener Dokumentationscheck misst keine Gerätesicherheit.

## Freigabestand

**HOLD.** Für eine belegte Veröffentlichung müssen insbesondere PUB-03 und die Zuordnung der tatsächlichen Konfiguration geklärt werden. Nachweise zunächst privat prüfen, dann nur bereinigte und freigegebene Aussagen übernehmen. Ein unabhängiges Audit wird nicht behauptet.
