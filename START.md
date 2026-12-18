# HWR Außendienst





## Handy und iPad

- Auf schmalen Handys sind **Import**, **Ebenen** und **Standort** direkt erreichbar. Die Flurstückssuche, Projekte, Darstellung und Optionen findest du im **Menü**. Die Zeichenwerkzeuge stehen unten in antippbaren Gruppen.
- Auf dem Handy ist **Mit Finger zeichnen** als Vorgabe aktiv. Auf dem iPad ist die Fingereingabe standardmäßig aus, damit der Apple Pencil zum Zeichnen verwendet wird. Du kannst im **Menü** oder bei breitem Fenster oben in der Leiste umschalten. Der Browser merkt sich deine Wahl. Zwei Finger bewegen und zoomen die Karte.
- Unter **Karte → Drucken** bleibt der Druckmaßstab separat einstellbar. Für den Gerätestandort verwende auf dem Handy und iPad eine HTTPS-Adresse mit Standortfreigabe. Halte beim Bereitstellen der Web-App den Ordner `vendor` mit der HTML-Datei zusammen.

## Wandmaße am Umring

Bei neuen Umringen liegt das Maß mittig außen an der Wand. Die Schriftunterkante zeigt zur dazugehörigen Linie, sodass eine Beschriftung je nach Wandrichtung auch um 180° gedreht stehen kann. **Maßseite wechseln** spiegelt den Maßtext und dreht ihn um 180°. Wenn du ein Wandmaß manuell gedreht hast, kannst du es über **Textfuß zur Linie** neu ausrichten. Dasselbe geht mit älteren Maßtexten. Die Schriftorientierung wird mit dem Projekt gespeichert und beim PDF- und PNG-Export verwendet.

## Rissansicht mit Raster

Tippe neben **Karte** auf **Rissansicht**. Das dunkle Raster, die Konturpunkte und die Maßhilfslinien geben Orientierung beim Bearbeiten. Die roten Maßtexte lassen sich weiterhin bewegen, drehen oder auf die andere Seite setzen. In dieser Ansicht blendet die App die Online-Karte und die Katasterebenen vorübergehend aus. Messpunkte bleiben über **Ebenen** steuerbar. **Zur Karte** kehrt zum gleichen Ausschnitt zurück.

**Karte → Beispiel starten** lädt vier künstliche Eckpunkte. Tippe die Punkte 1 bis 4 an und bestätige den Umring. Den gleichen Ablauf kannst du mit einem eigenen Punktimport verwenden. Die Maßhilfslinien sind eine Anzeigehilfe im Lageplan. Für PDF und PNG verwendest du weiterhin die Druckvorschau mit ihren Ebenen und Ausgabemaßstäben.

## Hintergrundkarte auswählen

Öffne **Ebenen → Hintergrundkarte** und wähle **Online-Liegenschaftskarte Niedersachsen**, **OpenStreetMap** oder **OpenTopoMap**. **Online-Hintergrund anzeigen** blendet diese Karte aus oder wieder ein. NAS, Messpunkte und Zeichnungen haben weiterhin eigene Schalter. Die Auswahl wird in der Projektdatei gespeichert.

OpenStreetMap und OpenTopoMap werden für die Ansicht online geladen. Die Quellenangaben stehen direkt auf der Karte. Optionaler Online-Hintergrund im PDF/PNG bleibt Online-ALKIS. Die neuen Karten sind für die Orientierung im Lageplan vorgesehen.

## Kartenoberfläche ausprobieren

- Öffne **Karte → Beispiel starten** in einem leeren Außendienst-Projekt. Tippe die vier Eckpunkte in der Reihenfolge **1 → 2 → 3 → 4** an und wähle **Übernehmen**.
- Tippe eine Linie oder ein Maß an. **Verschieben** aktiviert das Ziehen des ausgewählten Objekts. Der Drehgriff am Objekt erlaubt eine freie Drehung. **Bemaßen** legt ein Maß an oder wählt das bestehende Maß aus. Maßtexte lassen sich auf die andere Seite setzen und umfärben.
- **Dunkel** und **Hell** wechseln die Darstellung für dieses Gerät. Die in der Zeichnung gespeicherten Farben bleiben für den Export erhalten.
- **Import** bündelt NAS und Messdaten. **Karte** enthält Sprungziele, Plotbox und Druck. Die Zeichengruppen liegen unten. **Optionen** enthält weiterhin den Handballenschutz. 

Geprüft im ChatGPT-Browser mit breitem und schmalem Fenster. Die Prüfung umfasst den Beispielumring, die Kontextleiste, die Maßbearbeitung sowie den Darstellungswechsel. Ein Test auf einem iPad mit Apple Pencil steht aus. Die Daten im Beispiel sind künstlich.

## Start

1. ZIP vollständig entpacken. Den Ordner mit `index.html`, `sw.js` und `vendor` zusammenlassen.
2. Am Computer kannst du `index.html` für die lokale Arbeit im Browser öffnen. Für den Gerätestandort öffne die App über HTTPS oder am selben Computer über localhost und erlaube den Standort im Browser.
3. Auf dem iPad nutze die App als Webseite über HTTPS in Safari. Ein lokaler WLAN-Server mit einer normalen HTTP-Adresse reicht für die Standortfunktion nicht aus. Diese ZIP enthält die App-Dateien. Sie veröffentlicht die App nicht und richtet keine HTTPS-Adresse ein.
4. Über HTTPS oder localhost kann der Browser nach dem ersten erfolgreichen Aufruf die App-Dateien für einen späteren Offline-Start zwischenspeichern. Eigene Projekte separat sichern. Online-Kartenkacheln werden nicht durch die App für die Offline-Nutzung gespeichert.

## Standortfreigabe

Öffne **Optionen → Standort-Einstellungen**. Dort siehst du, ob die App den Standort anfragen kann. Über **Standort anfragen / erneut versuchen** startest du die Abfrage. Ist die Freigabe auf „Blockieren“ gestellt, ändere sie in den Website-Berechtigungen des Browsers und prüfe die Ortungsdienste des Geräts. Öffne eine blockierte ChatGPT-Vorschau als dieselbe App-Adresse direkt in einem normalen Browser auf demselben Computer.

## Auftrag bearbeiten

- **Messdaten importieren** öffnet die Vorschau. Spalten und Koordinatenbezug prüfen, dann gültige Punkte importieren.
- **NAS laden** öffnet NAS-, XML- und GML-Dateien sowie GZIP-Dateien und ZIP-Archive mit genau einem passenden Datensatz. Bei mehreren NAS-/XML-Dateien im Archiv entpacke es und wähle den gewünschten Bestandsauszug einzeln. Für Archive und daraus entpackte NAS-Dateien gilt eine Grenze von 128 MiB. Ist die Dekompression im Browser nicht verfügbar, entpacke das Archiv vor dem Laden. **Zu NAS** blendet eine passend verortete NAS ein und springt zu ihrer Ausdehnung. Unter **Ebenen** stehen Quelle und Status. Dort kannst du benötigte Angaben zu Bezugssystem und Achsenfolge aus den NAS-Unterlagen übernehmen.
- Unter **Ebenen** lassen sich **Punktnamen** und **Punktcodes** getrennt anzeigen. Die Druckvorschau hat eigene Schalter dafür.
- Nach dem Zeichnen einer Linie oder eines Rechtecks ist das Objekt ausgewählt. Ziehe es zum Verschieben. Greife den runden **↻**-Griff zum freien Drehen, oder tippe auf **90° drehen**. Zum späteren Bearbeiten tippe das Objekt erneut an.
- **Zu Messpunkten** passt den Kartenausschnitt an die platzierten Punkte an. Mit **Ansicht → Flurstücks-Info** lassen sich auch Messpunkte antippen.
- **Plotbox** aktiviert den Arbeitsrahmen. Rahmen aufziehen, an den Ecken korrigieren oder innen verschieben. Danach das gewünschte HWR-Werkzeug wählen.
- Auf dem iPad zeichnet der Apple Pencil, solange **Mit Finger zeichnen** ausgeschaltet ist. Mit gesetztem Häkchen kann auch ein Finger zeichnen. Zwei Finger bewegen und zoomen die Karte. Am Computer funktionieren Maus und Trackpad.
- **Drucken** öffnet die Blattvorschau. Ziehe die Vorschau, um den Druckausschnitt zu verschieben. Der Maßstab ändert den sichtbaren Kartenausschnitt bei festem Blattformat.
- **Projekt sichern** lädt eine neue HWR-Außendienst-Projektdatei herunter. Geladene NAS-Rohdaten werden dabei in die Datei eingebettet. Bitte berücksichtige das vor dem Weitergeben einer Projektkopie.

## LGLN-Auftrags-Info öffnen

Über **NAS / Auftrags-Info laden** lässt sich auch die Datei mit der Endung `.info.json` öffnen. Die App liest `ANTRAGSGEBIET`, `BBOX` und `BBOX_AP`. In **Ebenen** den Koordinatenbezug laut Begleitunterlagen wählen und **Bezug bestätigen und anzeigen** drücken. Die Flächen sind einzeln schaltbar. Über **Zum Auftragsgebiet** gelangst du erneut zum Ausschnitt. Die App speichert im Projekt nur diese Flächen, den bestätigten Bezug und die Sichtbarkeit aus der Info-Datei.

Die Info-Datei beschreibt das Gebiet der Bestellung. Für Flurstücke und Gebäude die separat gelieferte NAS-/XML-/GML-Datei über denselben Import öffnen oder **Online-Liegenschaftskarte Niedersachsen** einschalten. Ein ZIP mit einer NAS und einer Info-Datei wird als NAS geladen. Soll auch der Auftragsumring erscheinen, öffne die Info-Datei anschließend einzeln. Der Umring dient zur Orientierung im Lageplan.

## Fortführungsriss

1. Lade NAS und Messpunkte zum selben Auftrag. Bestätige den Koordinatenbezug und springe mit **Zu Messpunkten** oder **Zu NAS** zum Arbeitsbereich.
2. Wähle **Riss** und dann **Punkte verbinden**, **Gebäudeumring** oder **Maßkette**. Tippe die Punkte in der gewünschten Reihenfolge an und schließe mit **Übernehmen** ab. Beim Gebäudeumring schließt die App die letzte Wand selbst.
3. Wandmaße stehen außen am Umring. Eine Maßkette beginnt bei 0,00 m und summiert die Abstände entlang der Achse vom ersten zum letzten Punkt. Das letzte Maß ist doppelt unterstrichen. Alle Maßwerte haben zwei Nachkommastellen und beziehen sich auf die ebenen Projektkoordinaten.
4. Unter **Riss** stellst du die Farben für neue Wände, Messpunkte sowie neue Maße und Maßketten getrennt ein. In neuen Projekten ist Rot voreingestellt. Tippe eine vorhandene Wand an und wähle **Wandfarbe**, um sie einzeln umzufärben. Ein Maß kannst du später auswählen, ziehen, über den Drehgriff drehen und mit **Maßseite wechseln** auf die Gegenseite setzen.
5. Lade aus Captivate einen Punktexport als ASC, TXT oder CSV. Für einen DBX-Job wird zunächst ein solcher Export benötigt.

## Linientyp in der Rissansicht

Unter **Riss → Linientyp für neue Wände** stehen **Durchgezogen** (Vorgabe), **Gestrichelt** und **Gepunktet** zur Auswahl. Die Einstellung gilt für neue Wände und Linien, die du mit **Gebäudeumring** oder **Punkte verbinden** erstellst. Wähle eine vorhandene Linie an und stelle sie über **Linientyp** um. Das Projekt und die PDF- und PNG-Ausgabe übernehmen den gewählten Typ.

## Maßdarstellung in der Rissansicht

Öffne **Maße** und schalte **Maßhilfslinien anzeigen** bei Bedarf aus. Die Wandmaßtexte bleiben dabei sichtbar. Gib unter **Textabstand zur Wand (m)** zum Beispiel `0,75` ein und wähle **Auf alle Wandmaße anwenden**. Die Texte behalten ihre gewählte Wandseite und Drehung. Du kannst sie danach einzeln weiter verschieben. Die Einstellung gilt auch für neue Wandmaße und wird im Projekt gespeichert.

## Koordinaten und Quellen

Die Kartenansicht arbeitet in ETRS89 / UTM 32N (EPSG:25832). Für passende Eingaben werden EPSG:3044 und die unterstützten Varianten mit UTM-Zonenpräfix EPSG:4647 und EPSG:5652 berücksichtigt. Bei anderen oder ungeklärten Bezugssystemen bleiben die Daten im Projekt und werden im gemeinsamen Lageplan nicht auf Verdacht dargestellt. Alte HWR-Projekte ohne Kartenanker der neuen App öffnen in der bisherigen Blattansicht. Alte Blattzeichnungen werden nicht automatisch georeferenziert.

Die Onlinekarte nutzt den offenen ALKIS-WMS des LGLN für Niedersachsen. Im Kartenbild und bei enthaltenem WMS-Bild auch im Export steht der Quellenvermerk © GeoBasis-DE/LGLN mit Abrufjahr und Lizenz. Der WMS ist bis zum Maßstabsnenner 5000 dokumentiert. Bei größerer Übersicht oder nicht erreichbarem Dienst kannst du mit passenden lokalen Daten weiterarbeiten. Ist die Online-Karte beim Export nicht abrufbar, nennt die App die ausgelassene Ebene.

- Amtliche Produktseite: https://lgln-geodaten.niedersachsen.de/startseite/karten/liegenschaftskarten_bis_1_2_000/amtliches_liegenschaftskataster_informationssystem_alkis/amtliches-liegenschaftskataster-informationssystem-alkis-232331.html
- Dienst: https://opendata.lgln.niedersachsen.de/doorman/noauth/alkis_wms
- Quellenvermerke: https://www.lgln.niedersachsen.de/AGNB/-97401.html

## Prüfung dieser Fassung

Der NAS-Leser benutzt wieder die Objekterkennung der ursprünglichen HWR-App für einzelne GML- und WFS-Mitglieder. Kartenbezüge aus verschachtelten GML-Rahmen werden berücksichtigt. Bei offenen Angaben bleibt der Import im Lageplan und zeigt die Einstellungen zum Koordinatenbezug. Technisch geprüft wurden auch Angaben in Nord-/Ost-Reihenfolge und die Lage von Flurstückstexten.


Der Import wurde mit einer echten LGLN-Auftrags-Info geprüft. Der lokale Test deckt die drei Flächen, das Bestätigen und Ablehnen der Achsenfolge, die Kartenposition und das Speichern und Wiederöffnen ab. Die Prüfung umfasst auch eine beschädigte Info-Datei und einen ZIP-Import mit einer einzelnen Info-Datei.


Der NAS-Import wurde mit amtlichen AFIS-Testdaten des LGLN und einer ALKIS-Stichprobe aus dem LGLN-NBA-Testbestand geprüft. Der lokale Test hat ZIP/GZIP, alte GML-Koordinatenschreibweise, Navigation, ungültige Archive sowie fehlende und abweichende Koordinatenbezüge abgedeckt. Bei fehlendem Bezug öffnet die App **Ebenen**. Dort den EPSG-Code laut Begleitunterlagen eintragen und **Bezug anwenden und zur NAS** wählen. Ein iPad-Test und die Prüfung mit einer Auftragsdatei des Nutzers stehen aus.

Quelle für die Testdaten: https://lgln-geodaten.niedersachsen.de/startseite/informationen_und_links/testdaten_ubersichten/testdaten/testdaten-51644.html

## Prüfungen früherer Fassungen

In dieser Riss-Testfassung wurden sieben reale ASC-Zeilen und künstliche NAS- und Gebäudedaten verwendet. Der automatisierte Test prüfte Umring, Wandmaße, Maßkette, Bearbeitung, PDF-Erzeugung und das Wiederöffnen. Ein gemeinsamer Praxistest mit NAS und Messpunkten desselben Auftrags steht aus. Die folgenden Prüfungen stammen aus der vorherigen Fassung.

Die Startansicht wurde im ChatGPT-Browser auf einem Mac geöffnet. Der Browser-Dateitest wurde durch einen Verbindungsabbruch unterbrochen. Der lokale technische Test prüfte CSV-Daten, die NAS-Verarbeitung mit XML-Testdaten, Abweisung einer abweichenden UTM-Zone, Punktfang, Projekt-Speichern und Wiederöffnen, alte Blattansicht und die Meldung bei verweigerter Standortfreigabe. Die ausgelesene Vektorstrecke im PDF beträgt im Test 20 mm für 10 m bei 1:500. Der offizielle WMS lieferte im Netzwerktest ein PNG mit CORS-Freigabe. iPad/Safari, Apple Pencil sowie Chrome und Edge auf Windows wurden nicht am Gerät geprüft.

Bibliotheken: jsPDF 2.5.1 (MIT) und Proj4js (MIT). Lizenzhinweise stehen in den mitgelieferten JavaScript-Dateien und in `LIZENZEN.txt`.
