# HWR Außendienst

## Start

1. ZIP vollständig entpacken. Den Ordner mit `index.html`, `sw.js` und `vendor` zusammenlassen.
2. Am Computer kannst du `index.html` für die lokale Arbeit im Browser öffnen. Für den Gerätestandort öffne die App über HTTPS oder am selben Computer über localhost und erlaube den Standort im Browser.
3. Auf dem iPad nutze die App als Webseite über HTTPS in Safari. Ein lokaler WLAN-Server mit einer normalen HTTP-Adresse reicht für die Standortfunktion nicht aus. Diese ZIP enthält die App-Dateien. Sie veröffentlicht die App nicht und richtet keine HTTPS-Adresse ein.
4. Über HTTPS oder localhost kann der Browser nach dem ersten erfolgreichen Aufruf die App-Dateien für einen späteren Offline-Start zwischenspeichern. Eigene Projekte separat sichern. Online-Kartenkacheln werden nicht durch die App für die Offline-Nutzung gespeichert.

## Standortfreigabe

Öffne **Optionen → Standort-Einstellungen**. Dort siehst du, ob die App den Standort anfragen kann. Über **Standort anfragen / erneut versuchen** startest du die Abfrage. Ist die Freigabe auf „Blockieren“ gestellt, ändere sie in den Website-Berechtigungen des Browsers und prüfe die Ortungsdienste des Geräts. Öffne eine blockierte ChatGPT-Vorschau als dieselbe App-Adresse direkt in einem normalen Browser auf demselben Computer.

## Auftrag bearbeiten

- **Messdaten importieren** öffnet die Vorschau. Spalten und Koordinatenbezug prüfen, dann gültige Punkte importieren.
- **NAS laden** öffnet die Katasterdatei. **Zu NAS** blendet eine passend verortete NAS ein und springt zu ihrer Ausdehnung. Unter **Ebenen** stehen Quelle und Status. Dort kannst du benötigte Angaben zu Bezugssystem und Achsenfolge aus den NAS-Unterlagen übernehmen.
- Unter **Ebenen** lassen sich **Punktnamen** und **Punktcodes** getrennt anzeigen. Die Druckvorschau hat eigene Schalter dafür.
- Nach dem Zeichnen einer Linie oder eines Rechtecks ist das Objekt ausgewählt. Ziehe es zum Verschieben. Greife den runden **↻**-Griff zum freien Drehen, oder tippe auf **90° drehen**. Zum späteren Bearbeiten tippe das Objekt erneut an.
- **Zu Messpunkten** passt den Kartenausschnitt an die platzierten Punkte an. Mit **Ansicht → Flurstücks-Info** lassen sich auch Messpunkte antippen.
- **Plotbox** aktiviert den Arbeitsrahmen. Rahmen aufziehen, an den Ecken korrigieren oder innen verschieben. Danach das gewünschte HWR-Werkzeug wählen.
- Auf dem iPad zeichnet der Apple Pencil, solange **Mit Finger zeichnen** ausgeschaltet ist. Mit gesetztem Häkchen kann auch ein Finger zeichnen. Zwei Finger bewegen und zoomen die Karte. Am Computer funktionieren Maus und Trackpad.
- **Drucken** öffnet die Blattvorschau. Ziehe die Vorschau, um den Druckausschnitt zu verschieben. Der Maßstab ändert den sichtbaren Kartenausschnitt bei festem Blattformat.
- **Projekt sichern** lädt eine neue HWR-Außendienst-Projektdatei herunter. Geladene NAS-Rohdaten werden dabei in die Datei eingebettet. Bitte berücksichtige das vor dem Weitergeben einer Projektkopie.

## Koordinaten und Quellen

Die Kartenansicht arbeitet in ETRS89 / UTM 32N (EPSG:25832). Für passende Eingaben werden EPSG:3044 und die unterstützten Varianten mit UTM-Zonenpräfix EPSG:4647 und EPSG:5652 berücksichtigt. Bei anderen oder ungeklärten Bezugssystemen bleiben die Daten im Projekt und werden im gemeinsamen Lageplan nicht auf Verdacht dargestellt. Alte HWR-Projekte ohne Kartenanker der neuen App öffnen in der bisherigen Blattansicht. Alte Blattzeichnungen werden nicht automatisch georeferenziert.

Die Onlinekarte nutzt den offenen ALKIS-WMS des LGLN für Niedersachsen. Im Kartenbild und bei enthaltenem WMS-Bild auch im Export steht der Quellenvermerk © GeoBasis-DE/LGLN mit Abrufjahr und Lizenz. Der WMS ist bis zum Maßstabsnenner 5000 dokumentiert. Bei größerer Übersicht oder nicht erreichbarem Dienst kannst du mit passenden lokalen Daten weiterarbeiten. Ist die Online-Karte beim Export nicht abrufbar, nennt die App die ausgelassene Ebene.

- Amtliche Produktseite: https://lgln-geodaten.niedersachsen.de/startseite/karten/liegenschaftskarten_bis_1_2_000/amtliches_liegenschaftskataster_informationssystem_alkis/amtliches-liegenschaftskataster-informationssystem-alkis-232331.html
- Dienst: https://opendata.lgln.niedersachsen.de/doorman/noauth/alkis_wms
- Quellenvermerke: https://www.lgln.niedersachsen.de/AGNB/-97401.html

## Prüfung dieser Fassung

Die Startansicht wurde im ChatGPT-Browser auf einem Mac geöffnet. Der Browser-Dateitest wurde durch einen Verbindungsabbruch unterbrochen. Der lokale technische Test prüfte CSV-Daten, die NAS-Verarbeitung mit XML-Testdaten, Abweisung einer abweichenden UTM-Zone, Punktfang, Projekt-Speichern und Wiederöffnen, alte Blattansicht und die Meldung bei verweigerter Standortfreigabe. Die ausgelesene Vektorstrecke im PDF beträgt im Test 20 mm für 10 m bei 1:500. Der offizielle WMS lieferte im Netzwerktest ein PNG mit CORS-Freigabe. iPad/Safari, Apple Pencil sowie Chrome und Edge auf Windows wurden nicht am Gerät geprüft.

Bibliotheken: jsPDF 2.5.1 (MIT) und Proj4js (MIT). Lizenzhinweise stehen in den mitgelieferten JavaScript-Dateien und in `LIZENZEN.txt`.
