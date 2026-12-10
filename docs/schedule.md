# Bauplan bis zum Tag der offenen Tür

Stand: 10.12.2026 (Ticket #10). Solo-Entwicklung, Event **Fr 29. – Sa 30.01.2027**.

## Zeitbudget

| Zeitraum | Stunden/Woche | frei |
|---|---|---|
| Schulwochen (10.–23.12, 07.–28.01) | ca. 10 h | – |
| Weihnachtsferien (24.12–06.01) | ca. 25 h | 24.–26.12, 31.12–01.01 |

Ergibt ca. 90 h bis zum Feature Freeze.

## Reihenfolge

Riskantestes zuerst: erst ein **vertikaler Durchstich** (Stroke → Design-Canvas → Beamer-Warp, ADR 0002), dann Kalibrierung, dann Visitor-Oberfläche, dann Stickers, dann der Ablauf zwischen Visitors. Kiosk-Härtung, Autosave und Bilder speichern zuletzt.

## Meilensteine

Jeder Meilenstein ist ein GitHub-Milestone; die Build-Tickets werden dort einsortiert.

| Meilenstein | Zeitraum | Inhalt | Fertig, wenn |
|---|---|---|---|
| **M1 First light** | Do 10.12 – Mi 23.12 | localhost-Server + `start.cmd`, Zeichenfenster öffnet Beamer-Fenster, Design-Canvas mit Stift (Konva + perfect-freehand), WebGL-Warp mit fest eingetragener Kalibrierung | ein Stroke erscheint verzerrt am Beamer |
| **M2 Calibrated** | So 27.12 – Mi 30.12 | Operator-Modus (Griffe, Feinjustierung, Alles auswählen, Testbild), `calibration.json`, Einstellungen ([calibration.md](calibration.md)) | **First-light-Test an der Statue** (bis 30.12) |
| **M3 Visitor screen** | Sa 02.01 – Mi 06.01 | Snow-Day-Oberfläche, Werkzeuge (8 Farben, 3 Größen, Radierer, Rückgängig, Alles löschen), Sticker-Modus mit den Kern-12, Template nach Ist-Maßen | ganzer Bildschirm funktioniert mit dem Stift |
| **M4 Event flow** | Do 07.01 – Fr 15.01 | Fertig/Danke, Idle-Warnung + Reset, Autosave + Wiederherstellen nach Absturz, Bilder speichern, Kiosk-Härtung | **Ablauftest** mit einer fremden Person (Fr 15.01) |
| **M5 Freeze** | Sa 16.01 – Fr 22.01 | Fehler aus dem Ablauftest, danach Nice-to-haves (weitere Stickers, Attract Mode) | **Feature Freeze Fr 22.01** |
| **M6 Event** | Sa 23.01 – Sa 30.01 | Puffer, **Generalprobe im Event-Raum Di 26. – Mi 27.01**, Event Fr 29. – Sa 30.01 | – |

## Parallel: Statue und Stickers

- **Statue:** Material bestellen bis **So 13.12**, bauen bis **So 20.12**, am selben Tag Ist-Maße nehmen und in [statue.md](statue.md) eintragen. M1/M2 dürfen mit Sollmaßen arbeiten (Kalibrierung liegt in Beamerpixeln); das Template folgt in M3 den Ist-Maßen.
- **Raum:** Bis **Fr 18.12** beim Veranstalter der Schule klären: welcher Raum, freier Abstand vor der Statue (3–3,3 m nötig), Zugang für die Generalprobe am 26.–27.01.
- **Stickers:** in Procreate an Abenden/müden Tagen, nicht auf Kosten des Codes. Kern-12 bis **Mi 06.01**, die übrigen bis ca. 28 nur bei Zeit.

## Tests mit echtem Beamer und Statue

1. **First light** (bis Mi 30.12): Durchstich und Kalibrierung an der Statue.
2. **Ablauftest** (Fr 15.01): eine fremde Person dekoriert ohne Hilfe; Fehler gehen in M5.
3. **Generalprobe** (Di 26. – Mi 27.01): Aufbau, Kalibrierung, mehrstündiger Dauerlauf im Event-Raum.

## Regeln bei Verzug

- **Feature Freeze (22.01) und Generalprobe verschieben sich nie.** Nach dem Freeze nur noch Fehlerbehebung und Tests.
- Ist ein Meilenstein **mehr als 2 Tage** hinter Plan, wird von oben aus der Streichliste gestrichen, bis es passt. Spätere Meilensteine werden nicht verschoben.

## Streichliste (zuerst gestrichen → zuletzt)

1. Attract Mode (inkl. seiner Inhalte)
2. Stickers über die Kern-12 hinaus
3. Designs als Bild speichern
4. Test-Design-Umschalter und Setup-Checkliste im Operator-Modus
5. Sticker drehen
6. Idle-Warnung (nur harter Reset bleibt)
7. Weiche Kante pro Surface

**Nie gestrichen:** Live-Zeichnen und Projektion, Kalibrierung, Rückgängig/Alles löschen, Fertig.

## Offene Punkte, die in Build-Tickets entschieden werden

- Wiederherstellen nach Absturz über die `start.cmd`-Schleife hinaus (M4), ob Edge `--kiosk` das Beamer-Fenster erlaubt (M4).
- Ablageformat und -ort der gespeicherten Designs, Slideshow ja/nein (M4).
- Ob ein Design nach Idle-Reset auch als Bild gespeichert wird (M4).

Die Spezifikation ist die Map (#1) plus `docs/`, `GLOSSARY.md` und `docs/adr/`; es gibt kein separates Spec-Dokument.
