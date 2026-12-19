# HWR Feldriss · Testversion 7

ZIP entpacken und index.html öffnen. Für den automatischen Import den Auftragsordner auswählen oder Vorher- und Nachher-ZIP gemeinsam markieren. Einzeldateien können ebenfalls kombiniert werden. In der Übersicht die Auswahl prüfen und „Auftrag öffnen“ drücken. Bei mehreren Aufträgen oder mehreren möglichen Karten zuerst die richtige Quelle auswählen. Über „Dateien“ oder „Ordner“ lässt sich die Auswahl ergänzen.

„NAS“ rechts auf der Karte ergänzt eine Karte. „Erweiterte Auswahl“ öffnet den Dateibaum, unter anderem für ASC und CSV. Feldrisse stehen nach dem Import unter „Feldrisse vergleichen“ bereit. Der Dateibaum und die Bilder sind sitzungsbezogen. Originaldateien aufbewahren. Vor einem Auftragswechsel das Projekt sichern und ein leeres Projekt öffnen.

Verschlüsselte Archive und 7z bitte separat entpacken. Hinweise in der Übersicht zeigen ausgelassene Dateien. Begrenzung auf 350 MiB entpackte Archivdaten, 128 MiB je Archiveintrag und fünf Verschachtelungsebenen. Die NAS benötigt einen eindeutigen Kartenbezug. Fehlende Angaben unter Ebenen prüfen. Für Auftragsflächen ohne eigenen Bezug den passenden EPSG-Code laut Begleitunterlagen wählen.

# Leica-Import und NAS-Abgleich · Teststand 6

Öffne nach dem Entpacken index.html. Sichere ein laufendes Projekt und beginne für einen neuen Auftrag mit einer leeren Karte. Lade die NAS-Karte und die Leica-XML desselben Auftrags. Die Reihenfolge ist frei. Unter „Meine Messpunkte“ findest du „NAS-Abgleich“. Öffne die Zusammenfassung, um nach Ergebnis oder Punktkennung zu filtern.

Die App vergleicht aktive NAS-Punkte und importierte Punktlagen in UTM 32. Sie entfernt das Zonenpräfix nur für den Vergleich und rundet Ost und Nord auf Millimeter. Bei identischer Kennung oder einer über den Bestand derselben Datei zugeordneten Kontrolle werden die Differenzen angezeigt. „Nur Lage“ bedeutet, dass die Koordinaten übereinstimmen und die Identität offen ist. „Kein Treffer“ kann bei neuen Gebäudepunkten normal sein. Höhen und amtliche Qualitätsgrenzen werden nicht geprüft. Bei unklarem Kartenbezug zuerst die Achsen und das Bezugssystem prüfen.

Für 90001 bis 90004 bleiben Einzelmessungen und gelieferte Mittelwerte getrennt. Unter „Anschluss / Bogenschlag“ kannst du nach Aufstellung oder Referenz suchen. Ältere Projekte behalten ihre bisherigen Zuordnungen. Für einen Vergleich die Original-XML neu in ein leeres Projekt importieren.

# HWR Feldriss · Private Testversion

Die Oberfläche ersetzt die bisherigen Einstiegsschritte in START.md. Unter „Weitere Funktionen“ sind die zusätzlichen HWR-Werkzeuge erreichbar.

## Erstes Beispiel

„Beispielhaus ausprobieren“ öffnet einen künstlichen Auftrag. Obere rote Wand A–B antippen und 5,00 m eingeben. Die Vorschau zeigt die Verschiebung von B und C. „Maß übernehmen“ speichert die Änderung. „Messung“ oder „Zuordnen“ öffnen, erst die Ecke und dann den blauen Punkt wählen. A, B und C gehören zu 101, 102 und 103. D bleibt offen. Unter „Berechnen“ die vierte Ecke aus A, B und C konstruieren. Bei gleichem Namen die Zuordnung bestätigen.

## Eigener Auftrag

- Projekt vor einem Wechsel über das Ordnersymbol sichern. Keine automatische Cloud-Sicherung. Die JSON-Datei kann vollständige NAS-Daten und personenbezogene Angaben enthalten.
- Auf dem Windows-Rechner den gewünschten Auftragsordner auf E: auswählen. Die App listet die Dateien nach Typ. Auf Geräten ohne Ordnerauswahl einzelne Dateien auswählen. Alte PDFs und Bilder werden nach dem erneuten Öffnen des Projekts wieder aus dem Ordner geladen, sobald du ihn erneut auswählst.
- Eine .info.json liefert den Auftragsumring. Für tatsächliche Gebäude, Grenzen oder Punkte den NAS-Bestandsauszug zusätzlich auswählen. Bei mehreren XML-Kandidaten in einem ZIP zuerst entpacken.
- Messdaten im Vorschaufenster prüfen. Nur dann den Vorschlag für UTM 32N mit oder ohne Zonenpräfix bestätigen, wenn die Exportangaben passen. Für Leica DBX vorher die Punktliste aus Captivate exportieren. Bei unbekanntem Lagebezug bleiben die Punkte zunächst in der Liste.
- Riss und Karte verwenden dieselbe Zeichenfläche. Das freie Blatt hat eine vorläufige Lage. Erst über gemessene oder anderweitig belegte Koordinaten erhält eine Ecke ihre tatsächliche Lage. Bei räumlich getrennten Daten die Messpunktliste zur Zuordnung verwenden.
- „Bestand“ und „Neu“ am Kartenrand bestimmen den Stil neuer Geometrie. Gebäude durch Antippen der Ecken zeichnen. Der erste Punkt schließt den Umring. Linien lassen sich auch offen beenden. 90° und 45° orientieren sich an der vorherigen Kante. Punktfang hat Vorrang.
- „Maß“ öffnet die Wand. Eine gemessene Länge verschiebt auf Wunsch die Endpunkte angrenzender senkrechter Kanten. Bei komplexen Umringen immer die Vorschau prüfen. Kein allgemeiner geometrischer Ausgleich. Messpunktzuordnungen sind gesperrt. Kontrollmaße werden separat gespeichert und bei der Zuordnung beibehalten.
- Im Vergleich die Trennung am Griff verschieben. Auf kleinen Handys wird das Dokument einzeln angezeigt. Über „Weitere Funktionen“ zwischen heller und dunkler Oberfläche wechseln.
- Zum Drucken die Ausgabe im Menü verwenden. Die Skizze wird im PDF als hochauflösende Rasterebene ausgegeben. Projektdatei unabhängig vom PDF sichern.

## Fachliche Grenzen

Der Entwurf unterstützt die Arbeitskontrolle. Er ist kein geprüftes Auswerteprogramm nach Anlage 9 des niedersächsischen LiegVermErlasses. Keine automatische Freigabe, keine freie Stationierung, keine Verbindung zu Messgeräten und keine automatische Einstufung der Punktqualität. Vermessungsverfahren und Zuverlässigkeit sind anhand des Auftrags zu prüfen. Konstruktionen und Strecken beziehen sich auf ebene UTM-Koordinaten. Streckenreduktion, Höhen- und Projektionskorrektion sind nicht enthalten. Vier Zentimeter beim Wandvergleich sind eine zusätzliche Warnschwelle. Der Polygonabschluss wird getrennt nach Achsen aus manuell eingetragenen Wandmaßen bestimmt.

Die GNSS-Arbeitskontrolle prüft für zwei Aufstellungen mit mindestens je drei Messungen die Komponentenabweichungen gegen das Aufstellungsmittel und die Abweichungen der Aufstellungsmittel vom Gesamtmittel. Das Programm übernimmt den Zeitabstand und die Neuinitialisierung als manuelle Angaben. Es kennt die Punktart nicht automatisch. Das Verfahren passt nicht für alle Punktarten. Originalwerte bleiben in der Projektdatei. Vor Einsatz im Kataster sind die amtlichen Prüfdatensätze und eine dokumentierte Eignungsprüfung erforderlich.

## Maßkette und Textausrichtung

Ecke antippen, „Maßkette ab …“ wählen und den Endpunkt antippen. Alternativ über „Maß“ und „Maßkette“ beide Endpunkte nacheinander auswählen. Die Zwischenwerte werden aus den Skizzenecken auf der Strecke abgeleitet (maximal 1 mm seitlicher Abstand). Sie beginnen bei null und laufen bis zum doppelt unterstrichenen Endmaß. Beim Verschieben einer Ecke werden die Zwischenpunkte erneut ermittelt. Kette antippen, um Seite, Richtung oder Abstand zu ändern. Eine Wand antippen und „Textfuß zur Linie“ aktivieren, um das Maß auch nach einem Seitenwechsel zur Wand auszurichten.

## Messpunkte finden

Oben links „Meine“ öffnen. Die erste Liste zeigt eigene importierte Messpunkte und einfache Mittelwerte. Für NAS-Punkte, berechnete Punkte und GNSS-Anschlusspunkte gibt es eigene Reiter. Enthält eine Messdatei selbst amtliche Punkte, die Liste nach Datei, Nummer oder Code einschränken. Einen ausgewählten Code kannst du gezielt ausblenden. „Auf Karte zeigen“ zoomt zu den Treffern mit gültigem Lagebezug. Die NAS-Flächen bleiben erhalten. „Punktfilter aufheben“ stellt die vollständige Ansicht wieder her. Der Filter dient der Bildschirmansicht und ändert weder Originaldaten noch Druckauswahl.
