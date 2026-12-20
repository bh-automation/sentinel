# Fallstudie: Anforderungen in prüfbare Entscheidungen übersetzen

[Zur Übersicht](../README.md) · [Arbeitsproben](WORK_SAMPLES.md) · [Kompetenzübersicht](COMPETENCIES.md)

## Das technische Problem

Eine mobile Sicherheitsumgebung umfasst mehrere Ebenen: das Gerät mit seinen Apps und Profilen, den Netzwerkweg und die Kommunikation mit anderen Konten oder Empfängern. Eine Aussage wie „VPN verbunden“ beantwortet deshalb nur einen Teil der Fragen. Welche Freigaben benötigt eine App? Was soll bei einer Unterbrechung geschehen? Welcher Befund verhindert eine Übergabe?

SENTINEL verbindet diese technischen Fragen mit einem dokumentierten Qualitätssystem. Das Ergebnis ist ein Arbeitsansatz, der Anforderungen, Ausführungsvorgaben, Prüfung, Abweichungen und Übergabe zusammen betrachtet.

**Einordnung:** SENTINEL wurde nach Bestätigung des Projektverantwortlichen vollständig getestet und konfiguriert sowie erfolgreich in Betrieb genommen; die ursprünglichen Prüfprotokolle wurden erfolgreich durchgeführt (**OWNER_CONFIRMED**, PUB-01). Codex hat die Arbeitsproben für das Portfolio ausgearbeitet. Der Projektverantwortliche bestätigt die praktische Durchführung der Prüfdesigns 1 und 2 auf mehreren Geräten mit dem erwarteten Ergebnis (**OWNER_CONFIRMED**, PUB-17). Arbeitsprobe 3 zeigt hypothetische Freigabeentscheidungen. Einzelne historische Geräteläufe sind weiterhin abzugleichen. [Herkunft und Autorschaft](AUTHORSHIP.md) · [Nachweisregister](EVIDENCE_REGISTER.md) · [Grenzen](LIMITATIONS.md)

## Technischer Lösungsweg

### 1. Die richtige Systemgrenze wählen

GrapheneOS, Mullvad und Proton werden im [Architekturmodell](ARCHITECTURE.md) nach ihrer Aufgabe betrachtet. Geräteschutz, Netzwerkverbindung und Nachrichtenverschlüsselung haben unterschiedliche Grenzen und benötigen unterschiedliche Beobachtungen. Die Herstellerquellen werden im [Bedrohungsmodell](THREAT_MODEL.md) eingeordnet (PUB-04–PUB-06).

Diese Trennung führt zu präziseren Fragen: Eine VPN-Unterbrechung verlangt eine Prüfung des Netzwerkverhaltens im betroffenen Profil. Eine App-Freigabe verlangt eine Betrachtung des tatsächlichen Funktionsbedarfs. Der Verschlüsselungsweg einer E-Mail verlangt eine Betrachtung des Empfängertyps.

### 2. Anforderungen in Arbeits- und Prüfschritte übersetzen

Das dokumentierte QM-System v1.1 enthält Anforderungen, Arbeitsanweisungen, Sicht- und Funktionsprüfung, Fotodokumentation, Konfigurationsstand, Revision und Übergabe. Seine Struktur ist als Quelleninhalt geprüft (PUB-10).

Die [erste Arbeitsprobe](WORK_SAMPLES.md#arbeitsprobe-1-vpn-und-dns-pruefen) macht den Übergang von Anforderung zu Prüflogik konkret: Ausgangszustand festhalten, einen begrenzten Fehlerzustand betrachten, erwartetes Verhalten bestimmen und die geeignete Beobachtung auswählen. Ein sichtbarer Verbindungsstatus allein genügt dabei nicht als Nachweis des gesamten Verkehrswegs.

Die [zweite Arbeitsprobe](WORK_SAMPLES.md#arbeitsprobe-2-profile-und-berechtigungen) verbindet Funktionsbedarf und Berechtigung. Sie zeigt, wie sich eine notwendige Freigabe begründen und eine spätere Änderung auf die betroffenen Prüfungen zurückführen lässt.

### 3. Abweichungen bis zur Entscheidung verfolgen

Die QM-Unterlagen unterscheiden A/B/C-Fehlerklassen. A blockiert die Freigabe, B erfordert Nacharbeit und erneute Prüfung, C wird dokumentiert. Eine Freigabe verlangt erfüllte Pflichtpunkte, erfolgreiche Attestation, keine offenen A/B-Mängel und Unterschriften. Diese Regeln sind dokumentierte Verfahrensanforderungen (PUB-10).

Die [dritte Arbeitsprobe](WORK_SAMPLES.md#arbeitsprobe-3-abweichung-und-wiederfreigabe) übersetzt sie in eine Entscheidungslogik: Ein Befund wird nicht allein dadurch geschlossen, dass eine Korrektur beschrieben wurde. Die betroffene Anforderung und der relevante Systemstand bestimmen, welcher Retest und welcher Nachweis für die Entscheidung nötig sind.

## Was sich daran beurteilen lässt

Für potenzielle Geschäftskunden und Headhunter wird die technische Denkweise an konkreten Fragen sichtbar: Ist die Anforderung eindeutig? Passt die Beobachtung zur Aussage? Sind notwendige Funktionen und Einschränkungen abgewogen? Ist die Freigabeentscheidung nachvollziehbar?

Die [Kompetenzübersicht](COMPETENCIES.md) ordnet diesen Fragen sechs Fachgebiete zu: Systemverständnis, Prüfplanung, Berechtigungen und Datenschutz, Qualitätsmanagement, Änderungsmanagement sowie technische Kommunikation. Diese Zuordnung ist eine redaktionelle Interpretation der Arbeitsgegenstände (PUB-15); sie kann im Fachgespräch anhand der Quellen und persönlichen Erläuterungen vertieft werden.

## Persönliche Praxis und Entwicklung

Der Projektverantwortliche bestätigt den vollständigen Test- und Konfigurationsabschluss sowie die erfolgreiche Inbetriebnahme von SENTINEL. Damit ist der praktische Produktabschluss als OWNER_CONFIRMED dokumentiert (PUB-01). Diese Bestätigung bleibt als eigene Aussage sichtbar. Aus ihr werden keine einzelnen selbst beobachteten Fehler, konkreten Geräteumbauten oder zeitlich datierten Lernerlebnisse abgeleitet.

Die Projektunterlagen verbinden mobile Sicherheit mit Qualitätsarbeit. Das gibt einer persönlichen Rückschau einen greifbaren Rahmen: Wie wurde aus einer technischen Anforderung ein Prüfschritt? Welche Entscheidung erwies sich als wichtig? Welche Abweichung führte zu einer Überarbeitung? Die Antworten darauf sollten aus der eigenen Erfahrung des Projektverantwortlichen kommen. Die aktuelle Portfolio-Aufbereitung stellt die fachlichen Anknüpfungspunkte dafür bereit.

## Nächste fachliche Vertiefung

Die nächsten Schritte sind der gezielte Abgleich ausgefüllter technischer Geräte-Laufprotokolle und die Klärung widersprüchlicher Ablaufbeschreibungen. Daraus können konkrete Beobachtungen und persönliche Entscheidungen ergänzt werden. Der [Fahrplan](ROADMAP.md) beschreibt die Abhängigkeiten; die drei Arbeitsproben stehen bereits jetzt als ausgearbeitete Prüffalldesigns für ein Fachgespräch zur Verfügung.
