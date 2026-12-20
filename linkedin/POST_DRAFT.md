# LinkedIn-Beitrag

**Fassung aus dem Codex-Review vom 20.12.2026, Runde 2; von Claude übernommen.**

---

„Wir verschicken das verschlüsselt.“ Auf welcher Strecke eigentlich?

Sie schicken einem Kunden ein Angebot vom Firmenhandy. Die Verbindung läuft über ein VPN. Nach dem Versand sperren Sie das Handy.

Wer kann jetzt den Inhalt der E-Mail lesen?

In meinem privaten Projekt SENTINEL habe ich dafür drei Fragen getrennt.

1. Was schützt die Bildschirmsperre?

Sie erschwert anderen den Zugriff auf Ihr Handy. Wie die Mail beim Kunden ankommt, sagt sie Ihnen nicht.

2. Wo endet der Schutz durch das VPN?

Für Daten im VPN ist die Strecke vom Handy bis zum VPN-Server verschlüsselt. Dort endet der Tunnel. Wie die Mail auf dem weiteren Weg geschützt ist, hängt vom Versandverfahren ab.

3. Wer kann den Inhalt entschlüsseln?

Bei einer Ende-zu-Ende-verschlüsselten Mail können nur Absender und Empfänger den Inhalt entschlüsseln. Bei Proton Mail gilt das für Nachrichten zwischen zwei Proton-Konten. Bei einer normalen Mail an einen Kunden mit einem anderen Anbieter gilt es nicht automatisch. Auch der Betreff ist bei Proton nicht Ende-zu-Ende-verschlüsselt.

Aus der Instandhaltung kenne ich eine einfache Regel. Vor dem Test schreibe ich auf, was passieren soll. Danach halte ich fest, was tatsächlich passiert ist.

Auf mehreren Geräten habe ich geprüft, ob bei unterbrochenem VPN ein bestimmter Testabruf noch gelingt. Das Ergebnis gilt für diesen Abruf. Es sagt mir weder, wie sich der gesamte Datenverkehr verhält, noch wer das Angebot lesen kann.

Beim Versand würde ich deshalb zuerst nachsehen, welches Verschlüsselungsverfahren für genau diesen Empfänger aktiv ist.

Auf GitHub finden Sie meine Prüfmethode, das Bedrohungsmodell und ein Register zum Stand der Nachweise. Die Originalprotokolle bleiben privat.

https://github.com/bh-automation/sentinel

Die Tests habe ich selbst durchgeführt. Eine unabhängige Stelle hat sie nicht überprüft. Das Projekt ist keine Sicherheitsberatung, ersetzt keine Prüfung in Ihrem Betrieb und verspricht kein Schutzniveau.

Wie würden Sie vor dem Versand des Angebots prüfen, wer den Inhalt lesen kann?

#ITSicherheit #Mittelstand #Datenschutz
