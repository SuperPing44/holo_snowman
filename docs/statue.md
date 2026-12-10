# Statue: Maße und Aufbau

Stand: 10.12.2026 (Ticket #5). Das sind **Sollmaße**. Nach dem Bau wird die Statue nachgemessen, und die Ist-Maße ersetzen die Werte hier. Die Zeichenvorlage folgt immer den Ist-Maßen.

Bezug: [ADR 0001](adr/0001-front-only-2d-projection-mapping.md) (ein Beamer von vorne, 2D-Mapping pro Fläche), [hardware.md](hardware.md) (Beamer NEC NP905).

## Übersicht

| Teil | Material | Maße |
|---|---|---|
| Head (Ball) | Styroporkugel | Ø 30 cm |
| Torso (Ball) | Styroporkugel | Ø 40 cm |
| Base (Ball) | Styroporkugel (meist zwei Hohlhälften) | Ø 50 cm |
| Hat Panel | Kapa-/Forex-Platte 10 mm, matt weiß | Rechteck 50 × 40 cm |
| Arm Panel (2×) | Kapa-/Forex-Platte 10 mm, matt weiß | Rechteck 45 × 12 cm, davon ca. 35 cm sichtbar |
| Plinth | Holz, matt schwarz lackiert | 60 × 60 cm, 40 cm hoch |
| Gewindestange | Stahl M10 | ca. 1,2 m, im Grundbrett verschraubt |

Gesamt: ca. **1,34 m hoch** (ab Oberkante Plinth bis Oberkante Hat Panel), ca. **1,1 m breit** an den Armspitzen, Grundfläche 60 × 60 cm, oberste Kante ca. 1,74 m über dem Boden.

## Höhen (ab Oberkante Plinth)

Die Bälle werden an den Berührungsstellen flach angeschnitten (Heißdraht oder Messer):

| Schnitt | Abschnitt | Durchmesser der Schnittfläche |
|---|---|---|
| Base unten (Standfläche) | 4 cm | ca. 27 cm |
| Base oben / Torso unten | je 2 cm | ca. 20 / 17 cm |
| Torso oben / Head unten | je 1,5 cm | ca. 15 / 13 cm |

| Punkt | Höhe |
|---|---|
| Base: Oberkante | 44 cm |
| Torso: Mitte (breiteste Stelle, Armschlitze) | 62 cm |
| Torso: Oberkante | 80,5 cm |
| Head: Mitte = Unterkante Hat Panel | 94 cm |
| Head: Oberkante | 109 cm |
| Hat Panel: Oberkante | 134 cm |

## Skizze (Frontansicht, nicht maßstäblich)

```
          +-------------------------+   134   Hat Panel 50 × 40
          |                         |
          |         .-----.         |   109
          |       /  Head   \       |
          +------|   Ø 30    |------+    94   (Unterkante Hat Panel = Head-Mitte)
                  \         /
       \\          '-------'          //  Arm Panels: 30° nach oben,
        \\       .-----------.       //   ca. 35 cm sichtbar
         \\    /    Torso      \    //
          \\==|      Ø 40       |==//        62   (Armschlitze)
               \               /
                '-------------'              44
              .-----------------.
            /       Base          \
           |        Ø 50           |
            \                     /
          ===='-----------------'====        0    Grundbrett auf Plinth
          |         Plinth           |
          |   60 × 60, 40 hoch       |
          |   matt schwarz           |
          +--------------------------+      -40   Boden
```

## Aufbau

- **Bälle:** gekaufte Styroporkugeln in Standardgrößen. Die Naht der 50-cm-Kugel senkrecht **seitlich**, nicht nach vorne.
- **Stapeln:** M10-Gewindestange senkrecht im Grundbrett verschraubt. Die Bälle werden mittig durchbohrt und **ohne Kleber** aufgesteckt. Der Head wird oben mit Mutter und Unterlegscheibe gehalten. Für den Transport lässt sich alles zerlegen; durch die Stange steht die Statue nach dem Aufbau wieder gleich, die Kalibrierung braucht dann nur eine Nachjustierung.
- **Hat Panel:** direkt an der Rückseite des Head (dort flach angeschnitten), senkrecht und parallel zur Bildebene. Gehalten von der oben aus dem Head ragenden Gewindestange über einen Winkel. Weil der Beamer etwa auf Höhe des Betrachters steht, fällt der Schatten des Head genau dorthin, wo der Head das Panel verdeckt.
- **Arm Panels:** in ca. 10 cm tiefe Schlitze an der breitesten Stelle des Torso gesteckt, durch Reibung oder zwei Holzspieße gehalten, abnehmbar. Sie zeigen flach nach vorne (nicht in die Tiefe gedreht) und stehen in der Frontebene **30° nach oben**.
- **Plinth:** 60 × 60 × 40 cm, matt schwarz, damit danebengehendes Beamerlicht nicht auffällt. Oben das Grundbrett, in dem die Gewindestange steckt.

## Folgen für Projektion und Software

- **Beamer:** quer (4:3), auf Tisch oder Stativ in ca. 1 m Höhe (etwa Mitte der Statue), ca. **3–3,3 m** vor der Statue. Bei 3 m ist das Bild in Weitwinkelstellung ca. 2,03 × 1,52 m, in Telestellung nur ca. 1,69 × 1,27 m (zu niedrig für 1,34 m). Also Richtung Weitwinkel zoomen oder etwas weiter weg stellen. Das ergibt ca. 5–6 Beamerpixel pro cm.
- **Überdeckung:** Bälle liegen immer vor Panels, ein oberer Ball vor einem unteren. Der Head verdeckt die untere Mitte des Hat Panel, der Torso die inneren Enden der Arm Panels.
- **Kalibrierpunkte der Panels:** jeweils die vier **sichtbaren** Ecken. Beim Hat Panel sind alle vier Plattenecken sichtbar (50 cm breiter als der 30-cm-Head). Bei den Arm Panels sind die inneren Ecken die Stellen, an denen die Platte aus dem Torso kommt.
- **Zeichenvorlage:** maßstabsgetreu, 1 Vorlageneinheit = 1 cm. Ein Kreis auf dem Bildschirm wird so auch auf der Statue ein Kreis.

## Offen

- Ist-Maße nach dem Bau nachmessen und hier eintragen.
- Raum und freier Abstand vor der Statue (siehe [hardware.md](hardware.md), Abschnitt 4).
