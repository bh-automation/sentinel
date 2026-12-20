# Architekturentscheidungen

Diese Entscheidungen beschreiben die redaktionelle Architektur von SENTINEL. Sie sind keine rückdatierte Entwicklungshistorie. Stand: 2026-10-15. Konkrete Einrichtung und Versionen benötigen eigene Nachweise.

| ID | Entscheidung | Begründung | Nachteil / Alternative | Nachweisstatus |
| --- | --- | --- | --- | --- |
| D01 | GrapheneOS als betrachtete Gerätebasis | Geräteschutz als eigene Schicht verständlich machen | Kompatibilität, Pflege und Geräteunterstützung müssen separat geprüft werden; andere Betriebssysteme wurden hier nicht vergleichend getestet | OPEN für konkrete Implementierungsnachweise |
| D02 | Mullvad als betrachtete Netzwerkschicht | Tunnelzustand und Unterbrechungsverhalten explizit prüfbar machen | Zusätzliche Anbieterabhängigkeit; Ausfälle können Kommunikation blockieren | OPEN für konkrete Implementierungsnachweise |
| D03 | Proton Mail als betrachtete Kommunikationsschicht | Nachrichteninhalt, Konto und Empfängergrenze getrennt darstellen | Externe Empfänger erfordern eine bewusste Wahl des Verschlüsselungswegs | OPEN für konkrete Implementierungsnachweise |
| D04 | Kontrollen pro tatsächlichem Nutzungsprofil beschreiben | Ein erfolgreich geprüftes Profil soll nicht stellvertretend für alle gelten | Höherer Dokumentations- und Retestaufwand | PLANNED für den ergänzenden Nachweisrahmen |
| D05 | Originalnachweise außerhalb des öffentlichen Repositorys | Öffentliche Aussagen prüfbar zuordnen, ohne private Rohdaten zu verbreiten | Öffentliche Leser können die Originale nicht vollständig reproduzieren | Originale bleiben privat. Die Einhaltung wird vor jeder Freigabe geprüft. |
| D06 | Praktischen Erfolg als OWNER_CONFIRMED kennzeichnen | Verantwortlichenbestätigung anerkennen und von unabhängiger Verifikation unterscheiden | Weniger starke öffentliche Aussage als ein reproduzierbarer Originalbefund | OWNER_CONFIRMED für die Gesamtbestätigung; Einzelnachweise gesondert |

Die technische Grundlage und ihre Herstellerquellen stehen im [Bedrohungsmodell](THREAT_MODEL.md). Die Quellenprüfung ist **VERIFIED** ausschließlich für die dort genannten Dokumentationsaussagen. Die tatsächliche Implementierung ist dadurch nicht verifiziert.

## Abnahmekriterium für spätere Konkretisierung

Jede konkrete Einstellungsbehauptung benötigt eine Quellen-ID, einen sachlich passenden Ausschnitt, ein Prüfdatum und eine Beschreibung der Beobachtung. Jede Testergebnisbehauptung benötigt zusätzlich Soll, Ist und Grenzen des Verfahrens. Ein nachträglicher Test erhält sein tatsächliches Datum. Fehlende Informationen bleiben **OPEN**, eingeschränkt passende Belege **PARTIAL**. Geplante Nachweise bleiben **PLANNED**, bis sie durchgeführt und geprüft wurden.

Die vollständige Konfiguration und erfolgreiche Inbetriebnahme des Produkts sind **OWNER_CONFIRMED** (PUB-01). Die OPEN-Einträge der Tabelle betreffen die Zuordnung konkreter Implementierungsnachweise; sie stellen den bestätigten Produktabschluss nicht infrage.

## Bewusst offene Entscheidungen

Anzahl der Profile, installierte App-/OS-Versionen, aktivierte Zusatzfunktionen, Wiederherstellungskonfiguration und Wartungsrhythmus sind ohne passende Originalbelege **OPEN**. Hier werden weder optimale Einstellungen noch bereits realisierte Funktionen unterstellt.
