# LinkedIn-Beitrag

**Veröffentlichte Fassung vom 20.12.2026. Auf Wunsch des Projektverantwortlichen als Entwicklungsprojekt erzählt; von Codex in drei Durchgängen ausgearbeitet und bewertet, von Claude übernommen.**

---

Wenn eine Maschine nach einer Störung wieder läuft, weiß ich noch lange nicht, woran es lag.

Ich arbeite als Industriemechaniker in der Instandhaltung. Bei der Fehlersuche grenze ich die Ursache Schritt für Schritt ein. Genauso bin ich bei meinem privaten Entwicklungsprojekt SENTINEL vorgegangen. Ich wollte selbst herausfinden, wie es um die Sicherheit eines Smartphones steht und welche Einstellungen sich in der Praxis bewähren.

Dafür habe ich GrapheneOS eingerichtet. Das ist ein Betriebssystem für Smartphones, das auf Sicherheit und Datenschutz ausgelegt ist und Android-Apps unterstützt.

Kommt ein bestimmter Abruf noch durch, wenn die verschlüsselte Verbindung zum VPN-Server abbricht? Die Sperre für Verbindungen ohne VPN blieb eingeschaltet.

Das habe ich auf mehreren Geräten ausprobiert.

Mit VPN kam die Antwort.
Als ich den VPN-Tunnel unterbrach, blieb sie aus.
Nachdem ich die Verbindung wiederhergestellt hatte, kam die Antwort wieder.

Eine fehlende Antwort allein hätte mir wenig gesagt. Vielleicht war der Server gerade nicht erreichbar. Deshalb prüfe ich vor und nach der Unterbrechung, ob der Abruf funktioniert. Was andere Apps währenddessen übertragen, lässt sich daraus nicht ableiten.

Bei einer Test-App bin ich ähnlich vorgegangen. Erst habe ich geprüft, ob sie Daten abrufen kann. Dann habe ich ihr den Netzwerkzugriff entzogen. Derselbe Abruf klappte danach nicht mehr.

Beim USB-C-Anschluss habe ich die Einstellung „Off“ ausprobiert. Bei laufendem System lud das Handy am Kabel nicht. Ausgeschaltet lud es. Ob eine Datenverbindung zum PC möglich war, habe ich dabei nicht geprüft.

Die Prüfschritte und den dokumentierten Ladetest finden Sie hier.

https://github.com/bh-automation/sentinel

#Instandhaltung #GrapheneOS #Funktionsprüfung
