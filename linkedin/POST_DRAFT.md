# LinkedIn-Beitrag

**Fassung nach unabhängigem Review vom 20.12.2026.**

---

„Wir verschicken das verschlüsselt.“ Auf welcher Strecke eigentlich?

Sie schicken einem Kunden ein Angebot vom Firmenhandy. Das Gerät ist gesperrt, sobald Sie es aus der Hand legen. Die Verbindung läuft über ein VPN. Wer kann jetzt den Inhalt der E-Mail lesen?

In meinem privaten Projekt SENTINEL habe ich drei Fragen getrennt.

1. Was schützt die Bildschirmsperre?

Die Bildschirmsperre erschwert anderen den Zugriff auf das Handy. Wie die Mail beim Kunden ankommt, sagt sie uns nicht.

2. Wie weit reicht die geschützte Verbindung?

Ein VPN verschlüsselt den Weg vom Handy bis zum VPN-Server für den Datenverkehr, der durch diesen Tunnel läuft. Was danach mit der Mail passiert, hängt vom Versandverfahren ab.

3. Wer kann die Nachricht lesen?

Bei Proton Mail ist der Inhalt zwischen zwei Proton-Konten Ende-zu-Ende-verschlüsselt. Bei einer normalen Mail an einen anderen Anbieter gilt das nicht automatisch. Auch der Betreff bleibt bei Proton von der Ende-zu-Ende-Verschlüsselung ausgenommen.

Aus der Instandhaltung kenne ich eine einfache Regel. Vor dem Test schreibe ich auf, was passieren soll. Danach halte ich fest, was tatsächlich passiert ist.

Auf mehreren Geräten habe ich unter anderem geprüft, ob bei unterbrochenem VPN ein bestimmter Testabruf noch gelingt. Damit kann ich keine Aussage über den gesamten Datenverkehr treffen.

Wie konkret so ein Ergebnis sein kann, zeigt mein USB-C-Test vom 20.12.2026. Auf der Stufe „Off“ lud das Handy bei laufendem GrapheneOS am Kabel nicht. Ausgeschaltet lud es. Eine Datenverbindung zum PC habe ich dabei nicht geprüft.

Auf GitHub finden Sie die Prüfmethode, das Bedrohungsmodell und ein Register, das zeigt, wie gut die Kernaussagen belegt sind. Die Originalprotokolle bleiben privat.

https://github.com/bh-automation/sentinel

Die Tests habe ich selbst durchgeführt. Eine unabhängige Stelle hat sie nicht überprüft. Das Projekt ist keine Sicherheitsberatung, ersetzt keine Prüfung in Ihrem Betrieb und verspricht kein Schutzniveau.

Wenn Sie morgen einen vertraulichen Vertrag verschicken, wie stellen Sie fest, wer den Inhalt lesen kann?

#ITSicherheit #Mittelstand #Datenschutz
