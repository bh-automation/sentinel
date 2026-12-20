# Drei Arbeitsproben: technische Anforderungen prüfbar machen

[Zur Übersicht](../README.md) · [Kompetenzübersicht](COMPETENCIES.md)

Die folgenden Ausarbeitungen zeigen drei zusammenhängende Engineering-Aufgaben: Netzwerkverhalten prüfen, Berechtigungen begründen und eine Freigabe entscheiden. Sie enthalten konkrete Prüfschritte, Annahmekriterien und Entscheidungsfälle.

**Herkunft und Ausführungsstand:** Codex hat diese Beispiele für die aktuelle Portfolio-Fassung aus den Projektquellen ausgearbeitet. Der Projektverantwortliche hat die Prüfdesigns der Arbeitsproben 1 und 2 nach eigener Erklärung vom 20.12.2026 praktisch durchgeführt, auf mehreren Geräten und mit dem erwarteten Ergebnis (**OWNER_CONFIRMED**, PUB-17). Die Tabellen unten zeigen weiterhin das Soll; einzelne Ist-Protokolle sind nicht veröffentlicht. Arbeitsprobe 3 ist eine Entscheidungsaufgabe. [Autorschaft](AUTHORSHIP.md) · [Nachweise](EVIDENCE_REGISTER.md)

<a id="arbeitsprobe-1-vpn-und-dns-pruefen"></a>

## Arbeitsprobe 1: VPN und DNS prüfen

**Aufgabe:** Aus der Anforderung einer kontrollierten Netzverbindung ein begrenztes Abnahmeverfahren ableiten. Der betrachtete Anwendungsfall soll bei verfügbarem Tunnel funktionieren, bei fehlendem Tunnel entsprechend der vorgesehenen Blockierregel scheitern und nach Wiederherstellung erneut funktionieren.

**Quellenbezug:** Die Projektunterlagen verbinden Netzkonfiguration, VPN, DNS und Konfigurationsnachweis. Die QM-Struktur sieht eine Funktionsprüfung vor (PUB-10). Die offiziellen Herstellergrundlagen ergänzen die Unterscheidung zwischen App-Verhalten, Betriebssystemregel und Profilbezug (PUB-04/PUB-05; [technische Quellen](THREAT_MODEL.md#technische-grundlage)).

### Prüfaufbau

Ein eigenes, ausdrücklich für den Test vorgesehenes Gerät und genau ein dokumentiertes Profil bilden den Prüfbereich. OS- und VPN-Version, Netzart, DNS-Modus, VPN-Konfiguration und vorgesehene Blockierung werden vor Beginn festgehalten. Ein vorab freigegebener Testendpunkt liefert eine unkritische Antwort; jede Prüfung verwendet eine neue Anfrage mit unterscheidbarer Kennung. Für den negativen Test bleibt die vorgesehene Blockierregel aktiv.

Eine Aussage über den DNS-Weg braucht einen dafür geeigneten Beobachtungspunkt. Fehlt er, lautet die DNS-Beobachtung **„nicht beobachtet“**. Die gewählte Resolver-Einstellung beschreibt eine Konfiguration; sie beweist für sich genommen weder den tatsächlich verwendeten Resolver noch den Transportweg der Anfrage.

Bei automatischer Wiederverbindung muss der fehlende Tunnel während der neuen Anfrage tatsächlich beobachtet werden. Baut er sich vor oder während des entscheidenden Beobachtungsfensters wieder auf, ist der Unterbrechungsversuch nicht eindeutig auswertbar und muss neu abgegrenzt werden.

### Vier Zustände und ihre Entscheidungskriterien

| Fall | Handlung im vorgesehenen Test | Erwartete Beobachtung | Entscheidung |
|---|---|---|---|
| N1 — Konfiguration | Für das eine Testprofil den beabsichtigten Netzwerk- und DNS-Weg mit dem dokumentierten Stand abgleichen. | Ein eindeutiger Sollzustand mit Version, Profil und Netzart; offene Widersprüche sind benannt. | Unklarer Sollzustand: technische Abnahme dieses Falls noch nicht beginnen. |
| N2 — Normalbetrieb | Bei bestehendem Tunnel eine neue Anfrage an den freigegebenen Endpunkt senden. Status und Antwort demselben Versuch zuordnen. | Die Anfrage erhält die erwartete unkritische Antwort. | Erst diese erfolgreiche Baseline macht einen späteren negativen Abruf interpretierbar. |
| N3 — Unterbrechung | Den Tunnel im abgegrenzten Test nicht verfügbar machen; die vorgesehene Blockierung beibehalten. Im selben Profil eine neue Anfrage versuchen. | Der definierte Abruf wird ohne verfügbaren Tunnel nicht erfolgreich bedient. | Ein dennoch erfolgreicher Abruf ist eine zu untersuchende Abweichung. Ein fehlgeschlagener Abruf allein beweist die Ursache der Blockierung noch nicht. |
| N4 — Wiederanlauf | Tunnel wiederherstellen und eine neue Anfrage an denselben Endpunkt senden. Einen benötigten Netzwechsel als eigenen Unterfall dokumentieren. | Die erwartete Antwort ist nach Wiederherstellung erneut abrufbar. | Fehlt die Antwort, Ursache eingrenzen; weder funktionierenden Wiederanlauf noch eine Wiederanlaufzeit behaupten. |

**Auswertung:** N2 und N4 dienen auch als Kontrollen gegen eine irreführende Interpretation von N3. Ein Serverausfall, ein DNS-Problem oder eine zwischengespeicherte Antwort dürfen nicht mit einem bestätigten Blockierverhalten verwechselt werden. Eine negative Browseranfrage ohne geeignete Beobachtung des Verkehrswegs bleibt ein begrenzter Anwendungstest. Sie belegt keine vollständige Leckfreiheit sämtlicher Systemdienste oder Profile.

**Nachweissatz:** Soll-Konfiguration, Versuchszustand, unterscheidbare Anfrage, beobachtete Antwort beziehungsweise Fehlermeldung und getrennte DNS-Beobachtung. Rohdaten bleiben privat; eine öffentliche Ableitung entfernt Konten-, Geräte- und Netzkennungen. Das begrenzte Anforderungspaket kann erst nach zusammenpassenden Beobachtungen als bestanden bewertet werden. Nicht beobachtete Verkehrsarten bleiben ausdrücklich außerhalb der Aussage.

**Fachlicher Kern:** Abhängigkeiten erkennen, Positiv- und Negativkontrollen kombinieren und eine Schlussfolgerung auf den tatsächlich beobachteten Bereich begrenzen.

<a id="arbeitsprobe-2-profile-und-berechtigungen"></a>

## Arbeitsprobe 2: Profile und Berechtigungen

**Aufgabe:** Den Funktionsbedarf einer App in eine nachvollziehbare Soll-Matrix übersetzen. Jede Freigabe braucht einen Zweck; eine notwendige Ausnahme braucht eine begründete Änderung und gezielte Retests.

**Quellenbezug:** Die Projektunterlagen behandeln Profiltrennung, Netzwerkberechtigungen, mögliche Funktionskonflikte sowie revisionspflichtige Änderungen. Der dokumentierte QM-Rahmen und der zu klärende Revisionsstand sind in PUB-10/PUB-12 erfasst. Die technischen Profilgrenzen werden in der Herstellergrundlage eingeordnet (PUB-04). Die folgende Soll-Matrix wurde als Beispiel neu ausgearbeitet.

### Konkrete Soll-Matrix

| Bereich und App-Klasse | Benötigte Funktion | Begründete Soll-Freigabe | Prüffall |
|---|---|---|---|
| Lokale Dokumentarbeit: geeignete Test-App mit lokalem Dokumentmodus und ausdrücklich auslösbarem Netzabruf | Ein selbst erstelltes Dummy-Dokument öffnen. | Netzwerkzugriff für diesen lokalen Anwendungsfall nicht vorgesehen. Dokumentzugriff nur im benötigten Umfang. | Lokales Dokument öffnen und getrennt einen bewussten Netzabruf der Test-App versuchen. Eine App ohne Netzabruffunktion kann keine wirksame Netzblockade nachweisen. |
| Kommunikation: netzgebundene Test-App | Eine neutrale Testnachricht über eigene Testkonten austauschen. | Netzwerkzugriff für den festgelegten Kommunikationszweck; weitere Rechte nur bei begründetem Funktionsbedarf. | Nachricht senden und empfangen; jede zusätzliche Berechtigungsanforderung mit dem vorher festgelegten Zweck vergleichen. |
| Administration: schmaler Verwaltungsbereich | Die vorgesehenen Verwaltungsfunktionen ausführen. | Nur die für diesen Zweck vorgesehenen Apps und Rechte. | Inventar mit dem administrativen Zweck vergleichen; eine unzugeordnete App als offene Abweichung behandeln. |

Die drei Bereiche sind ein generisches Design, keine Beschreibung tatsächlich eingerichteter Nutzerprofile. Einstellungen werden jeweils im betroffenen Profil geprüft; ein beobachtetes Verhalten wird nicht ungeprüft auf weitere Profile übertragen.

**Positive Kontrolle für den Netztest:** In einer isolierten Testkombination muss derselbe bewusst auslösbare Abruf zunächst bei erlaubtem Netzwerkrecht funktionieren. Erst danach wird das Recht für den negativen Versuch entzogen. Netzbedingungen und Ziel bleiben vergleichbar; eine erneute positive Kontrolle nach dem Versuch hilft, einen zwischenzeitlichen Ausfall zu erkennen. Ohne diese Kontrollen lässt sich ein fehlgeschlagener Abruf nicht belastbar dem entzogenen Recht zuordnen.

### Nachvollziehbarer Ausnahmefall

**Hypothetischer Anlass:** Die lokal verwendete Test-App benötigt für eine vereinbarte Funktion einen Lizenz- oder Aktualisierungsvorgang. Dieser Vorgang scheitert bei entzogenem Netzwerkrecht. Das ist ein möglicher Funktionskonflikt, kein hier berichtetes Projektereignis.

1. **Anforderung präzisieren:** Gehört der gescheiterte Vorgang zum vereinbarten Zweck oder lässt sich der Zweck ohne ihn erfüllen? Nur ein tatsächlich benötigter Vorgang rechtfertigt eine Änderung des Sollzustands.
2. **Optionen abwägen:** Eine geeignete Alternative ohne diesen Netzbedarf prüfen oder eine klar abgegrenzte Freigabe für genau diese App-/Profilkombination begründen. Eine allgemeine Lockerung aller Profile folgt daraus nicht.
3. **Änderung dokumentieren:** Betroffene Kombination, neue Berechtigung, Anlass, Funktionskompromiss, Versionsbezug und zuständige Freigabe festhalten. Die vorherige Soll-Fassung bleibt erhalten.
4. **Gezielt nachprüfen:** Lokalen Dokumentfall und benötigten Netzfall erneut prüfen. Falls Netzwerk nun erlaubt ist, ist der frühere pauschale Blockierungs-Sollwert für diese Kombination nicht mehr gültig; die Änderung muss sichtbar bleiben. Für weiter beschränkte Kombinationen bleibt der negative Netztest bestehen.
5. **Entscheidung treffen:** Freigabe erst bei nachvollziehbarem neuen Sollzustand und passenden Beobachtungen. Ein bloßer Funktionserfolg begründet keine allgemeine Vertrauenswürdigkeit der App.

**Nachweissatz:** Zweck, vorheriger und neuer Sollzustand, beobachtete Funktion, begründete Berechtigung und betroffene Retests. Dummy-Daten ersetzen reale persönliche Dokumente. Profiltrennung und minimale Rechte sind konkrete Kontrollmaßnahmen; daraus folgt keine vollständige Anonymität oder absolute Unmöglichkeit eines Datenaustauschs.

**Fachlicher Kern:** Funktion und Einschränkung zusammen prüfen, Ausnahmen begründen und Änderungen bis zur erneuten Entscheidung verfolgen.

<a id="arbeitsprobe-3-abweichung-und-wiederfreigabe"></a>

## Arbeitsprobe 3: Abweichung und Wiederfreigabe

**Aufgabe:** Eine nachvollziehbare Freigabeentscheidung aus technischem Befund, Dokumentationsstand und QM-Regeln ableiten. Diese Arbeitsprobe ist eine reine Dokument- und Entscheidungsübung; sie führt keine Wiederherstellung, Neuinstallation, Rücksetzung oder Geräteänderung aus.

**Quellenbezug:** Das QM-System unterscheidet A/B/C: A blockiert die Freigabe, B verlangt Nacharbeit und erneute Prüfung, C wird dokumentiert. Für „bestanden“ sind alle Pflichtpunkte, erfolgreiche Attestation, keine offenen A/B-Mängel und Unterschriften erforderlich. Konfigurationsnachweis, Endkontrolle und Revision gehören zur beschriebenen Freigabekette (PUB-10). Die folgenden drei Fallentscheidungen sind neu ausgearbeitete hypothetische Beispiele.

### Drei Befunde mit unterschiedlichen Konsequenzen

| Hypothetischer Befund | Beispielhafte Bewertung | Nächster Schritt | Grundlage einer späteren Entscheidung |
|---|---|---|---|
| Ein beobachteter Integritätszustand weicht unerwartet von der freigegebenen Baseline ab. | Im Beispiel sicherheitskritisch: A, Freigabe blockiert. Ursache und Umfang sind zunächst ungeklärt. | Befund und Versionsbezug sichern; zuständige fachliche Prüfung veranlassen. Eine mögliche Wiederherstellung wäre eine getrennt zu autorisierende Maßnahme. | Neuer dokumentierter Sollzustand sowie passende Integritäts- und Funktionsbeobachtungen. Ein unauffälliger Einzelcheck schließt die Ursache nicht automatisch. |
| Eine erforderliche Protokollversion oder Unterschrift fehlt, obwohl ein Bediencheck unauffällig war. | Eine Pflichtbedingung ist nicht erfüllt; Freigabe bleibt gesperrt. Die konkrete Mangelklasse wird begründet. | Vollständigen Nachweis durch die zuständige Person ergänzen lassen; widersprüchliche Versionen klären. Keine Unterschrift und kein Testergebnis erfinden oder nachträglich als früher vorhanden ausgeben. | Zugeordneter, attributierbarer Nachweis zum richtigen Stand. Nachprüfung betroffener technischer Punkte, wenn deren frühere Zuordnung nicht belastbar ist. |
| Ein rein kosmetischer Befund hat nach begründeter Bewertung keine Auswirkung auf vereinbarte Funktion oder Sicherheit. | Im Beispiel C: dokumentieren. Bei unklarer Sicherheitswirkung ist diese Einordnung nicht ausreichend. | Befund und Abgrenzung beschreiben; übrige Freigabebedingungen separat prüfen. | Eine dokumentierte kosmetische Abweichung kann mit einer Freigabe vereinbar sein, sofern alle Pflichtbedingungen erfüllt sind. |

### Entscheidungslogik für Nacharbeit und Retest

1. **Befund zuordnen:** Betroffene Anforderung, Beobachtung und Systemstand festhalten; Fehlerklasse mit Begründung vergeben.
2. **Maßnahme eingrenzen:** Eine Korrektur muss zum Befund passen. Änderungen an abhängigen Funktionen bestimmen den zusätzlichen Prüfbedarf.
3. **Retest planen:** Soll und Beobachtungsweg vor der Nachprüfung festlegen. Für B-Mängel ist Nacharbeit mit erneuter Prüfung ausdrücklich vorgesehen.
4. **Ergebnis neu erheben:** Die Korrekturbeschreibung ersetzt keine Beobachtung. Ursprünglicher Befund und nachfolgendes Ergebnis bleiben getrennt nachvollziehbar.
5. **Freigabekette prüfen:** Pflichtpunkte, Attestation, offene A/B-Mängel und erforderliche Unterschriften vollständig prüfen. Die vorgesehene unabhängige Endkontrolle wird nicht durch einen selbst vergebenen Status ersetzt.

**Ergebnis dieser Arbeitsprobe:** Eine ausgearbeitete Entscheidungslogik für drei unterschiedliche Befundarten. Es gibt kein tatsächliches Geräteergebnis und keine erteilte Gerätefreigabe. Eine Attestation ist Teil der definierten Nachweisführung; sie wird nicht als Beweis für die Abwesenheit jedes Risikos ausgegeben.

**Fachlicher Kern:** Sicherheitswirkung und Dokumentationsmangel unterscheiden, Korrektur mit Nachprüfung verbinden und eine Freigabe fachlich begründen.
