# Kalibrierung: der Operator-Modus

Stand: 10.12.2026 (Ticket #8). Bezug: [ADR 0001](adr/0001-front-only-2d-projection-mapping.md) (2D-Mapping pro Surface), [mapping.md](mapping.md) (Regionen, Warp, Snow Base), [hardware.md](hardware.md) (NEC NP905, 1024 × 768), [statue.md](statue.md) (sichtbare Ecken der Panels).

## Öffnen und Schließen

- **`Ctrl+Shift+O`** öffnet den Operator-Modus, ohne PIN. Die Tastatur steht außer Reichweite der Visitors; der Operator ist meist in der Nähe.
- Schließen mit demselben Kürzel oder dem Button **„Fertig“** im Panel. `Esc` hebt nur die Auswahl auf und schließt nie.
- Das aktuelle Design des Visitors bleibt unverändert darunter und wird nach dem Schließen wieder projiziert. Idle- und Danke-Timer pausieren im Operator-Modus und starten danach neu.

## Wo kalibriert wird

- **Griffe auf dem Beamerbild:** Das Beamer-Fenster (Vollbild, erweiterter Desktop) zeichnet die Griffe; der Operator zieht sie mit der Maus und schaut dabei auf die Statue.
- **Operator-Panel auf dem PC-Monitor** (im Zeichenfenster): Surface-Liste, Einstellungen, Setup-Prüfung, „Zurücksetzen“, „Fertig“.
- **Frei, ohne Assistent:** jede Surface in beliebiger Reihenfolge per Klick auswählen. Die Surface-Liste zeigt, welche Surfaces seit dem Standard-Layout angepasst wurden.

## Griffe

| Surface | Griffe | Warp |
|---|---|---|
| Ball (Head, Torso, Base) | Mitte ziehen = verschieben, 4 Randgriffe für Breite/Höhe, 1 Drehgriff | affin + Ellipsen-Clip |
| Panel (Hat, Arm L, Arm R) | genau 4 Eckgriffe auf den **sichtbaren** Ecken | Homographie |

- Keine freien Randpunkte.
- **Feinjustierung:** Griff oder ganze Surface anklicken, dann Pfeiltasten = 1 px, Shift+Pfeil = 10 px.
- **Alles auswählen** verschiebt/skaliert alle Surfaces gemeinsam: schnelle Nachjustierung, wenn die Statue nach dem Transport wieder auf der Gewindestange steht.

## Testbild

- Jede Surface weiß gefüllt, mit farbiger Kontur, **5-cm-Raster** (im Template-Maß, mitverzerrt) und Namen (Head, Torso, Base, Hat, Arm L, Arm R).
- Die ausgewählte Surface ist hervorgehoben.
- Umschalter auf ein **Test-Design** (z. B. Gesicht + ein paar Stickers), um das echte Ergebnis zu prüfen.
- Alles außerhalb der Surfaces bleibt schwarz.

## Einstellungen (lichtabhängig)

| Wert | Bereich | Gilt für |
|---|---|---|
| Helligkeit der Snow Base | 0–100 % | global |
| Helligkeit der Projektion | 0–100 % | global |
| Wachsen/Schrumpfen | −10 … +10 px | pro Surface |
| Weiche Kante | 0–10 px | pro Surface |

- Jede Änderung ist sofort auf der Statue zu sehen.
- Andere Werte (Idle 60 s, Countdown 10 s, Danke 4 s) sind **nicht** hier, sondern Konstanten in einer Config-Datei. Der Operator-Modus enthält nur, was vom Aufstellort abhängt: Geometrie und Licht.

## Speichern und Laden

- Datei **`calibration.json`**, geschrieben über den localhost-Server, **automatisch bei jeder Änderung** (entprellt). Kein Speichern-Dialog beim Schließen.
- Beim Öffnen des Operator-Modus wird eine **Sicherung mit Zeitstempel** angelegt; „Zurücksetzen“ stellt diesen Stand wieder her.
- Inhalt: Konturen in **Beamerpixeln (1024 × 768)**: pro Ball Mittelpunkt, zwei Radien, Winkel; pro Panel vier Ecken. Dazu die Einstellungen oben.
- Weil die Konturen im Beamerraum liegen, bleibt die Kalibrierung gültig, wenn das Template später auf die Ist-Maße aktualisiert wird: Die Region jeder Surface wird weiter auf dieselbe physische Kontur verzerrt.
- Beim Start wird die Datei automatisch geladen.

## Fehlende oder kaputte Kalibrierung

- Fallback: **Standard-Layout**, das Template eingepasst und zentriert im 1024 × 768-Bild.
- Der Operator-Modus öffnet sich beim Start automatisch.
- Auf dem Visitor-Bildschirm erscheint keine Warnung.

## Setup-Prüfung im Panel

- Zeigt die erkannte Auflösung des Beamer-Bildschirms und **warnt, wenn sie nicht 1024 × 768 ist**.
- Kurze Checkliste: Trapezkorrektur aus, Zoom Richtung Weitwinkel, Beamer nach der Kalibrierung nicht mehr bewegen.
