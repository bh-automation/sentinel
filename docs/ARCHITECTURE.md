# Architektur und Vertrauensgrenzen

[Zur Übersicht](../README.md)

**Konzeptionelles Modell.** Die Darstellung ordnet die betrachteten Komponenten ein. Sie ist kein aus Originalprotokollen rekonstruierter Ist-Stand. Konkrete Einstellungen, Versionen, Profilanzahl und beobachtete Datenwege sind **OPEN**, solange das [Nachweisregister](EVIDENCE_REGISTER.md) keinen passenden Beleg nennt.

![SENTINEL-Systemmodell mit Vertrauensgrenzen](../assets/architecture.svg)

## Komponenten und Verantwortung

| Ebene | Betrachtete Komponente | Rolle im Modell | Separat zu prüfende Grenze |
|---|---|---|---|
| Gerät und Anwendungen | GrapheneOS | Betriebssystem als Basis für App-Isolation, Berechtigungen und Nutzungsprofile. | Die konkrete Konfiguration sowie bewusst gewährte App-Zugriffe und Profilgrenzen. |
| Netzwerk | Mullvad | VPN-Verbindung als gesonderte Netzwerkschicht. | Tunnelende beim Anbieter, Fehlerzustände und Verhalten jedes verwendeten Profils. |
| Kommunikation und Konto | Proton Mail | E-Mail-Dienst mit getrennten Fragen zu Kontozugang, Nachrichteninhalt und Empfängern. | Verschlüsselungsweg abhängig vom Empfängertyp; Empfängergerät und Metadaten gesondert betrachten. |
| Qualität und Nachweise | Privater Nachweisbestand und öffentliches Portfolio | Anforderungen, Beobachtungen und veröffentlichbare Aussagen zuordnen. | Rohdaten bleiben privat; nur geprüfte, bereinigte Ableitungen passieren die Freigabegrenze. |

Die Herstellergrundlagen dieser Rollen wurden für das [Bedrohungsmodell](THREAT_MODEL.md) geprüft. Diese Quellenprüfung belegt keine Aktivierung der Funktionen im konkreten Projekt.

## Datenwege richtig lesen

Die Ebenen sind keine Garantie einer lückenlosen Schutzkette. Eine VPN-Verbindung beantwortet eine andere Frage als die Verschlüsselung einer Nachricht. Weder ein Tunnel noch die Wahl eines E-Mail-Anbieters belegt vollständige Anonymität, die Sicherheit eines Empfängergeräts oder die Verhinderung einer Kontenverknüpfung.

Für den Nachweis eines tatsächlichen Datenwegs wären mindestens der konkrete Systemstand, das verwendete Profil, relevante Einstellungen, ein definierter Netzwerkzustand und eine geeignete Beobachtung nötig. Ein einzelner Browser-Test reicht nicht als allgemeiner Beleg für sämtlichen Geräteverkehr. Siehe [Bedrohungsmodell](THREAT_MODEL.md).

## Vom Modell zum überprüften Systemstand

1. Jede konkrete Konfigurationsaussage einer Anforderung und einem Originalnachweis zuordnen.
2. Beobachtungsumfang und Fehlerzustände festhalten.
3. Abweichungen als solche dokumentieren und gezielt nachprüfen.
4. Erst danach das Modell um nachgewiesene Details ergänzen.

Diese Schritte sind **PLANNED** für die Ergänzung der Portfolio-Nachweise. Die übergreifende Erfolgsbestätigung des Projektverantwortlichen bleibt **OWNER_CONFIRMED** (PUB-01).

Weitere Begründungen: [Architekturentscheidungen](DECISIONS.md), [Prüfmethode](TEST_METHOD.md) und [Grenzen](LIMITATIONS.md).
