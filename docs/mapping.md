# Mapping: vom Template auf die Flächen

Stand: 10.12.2026 (Ticket #7). Bezug: [ADR 0001](adr/0001-front-only-2d-projection-mapping.md) (2D-Mapping pro Surface), [ADR 0002](adr/0002-projector-reads-the-design-canvas-directly.md) (eine Design-Canvas, das Beamer-Fenster verzerrt nur), [statue.md](statue.md) (Maße).

## Modell

- **Eine Design-Canvas** zeigt die ganze Statue von vorne, maßstabsgetreu: deckt die Bounding Box der Statue (ca. 110 × 134 cm plus kleiner Rand) mit fest **8 px/cm** ab, also ca. 900 × 1100 px. Das ist mehr als die ca. 5–6 Beamerpixel pro cm.
- Die Konva-Stage auf dem Bildschirm wird unabhängig davon auf die Template-Fläche skaliert. Die Beamer-Textur ist diese Canvas, nicht das ganze Fenster.
- Jede Surface hat eine **feste Region** in der Canvas: Kreis pro Ball, Rechteck pro Panel (Arm Panels um 30° gedreht). Das Beamer-Fenster schneidet jede Region aus und verzerrt sie auf ihre kalibrierte Form: Affin + Ellipsen-Clip pro Ball, Homographie pro Panel. Keine eigenen Canvases pro Surface.

## Regeln

- **Vorderste Surface gewinnt.** Jeder Punkt gehört höchstens einer Surface. Head vor Hat Panel, Torso vor den inneren Enden der Arm Panels, oberer Ball vor unterem (Head/Torso überlappen ca. 1,5 cm am Schnitt). Im Beamer wird z. B. das Hat Panel mit der kalibrierten Ellipse des Head maskiert, nichts erscheint doppelt.
- **Strokes:** überall auf dem Template zeichenbar. Was außerhalb jeder Surface liegt (Lücken, Umgebung), wird auch **auf dem Bildschirm** nicht gezeigt: Bildschirm = Projektion. Ein Stroke über die Lücke Torso→Arm läuft auf dem Arm weiter und ist in der Lücke unsichtbar.
- **Stickers:** nur Pixel in der Canvas, an Surface-Kanten abgeschnitten wie Strokes, dürfen über zwei Surfaces reichen. Ein Sticker ganz neben der Statue verschwindet; keine Warnung oder Zurückschnappen in v1.
- **Keine Kugelkorrektur.** Die Frontansicht wird direkt auf die Bälle projiziert; von etwa der Beamerposition sieht sie aus wie gezeichnet, von der Seite gestreckt.
- **Snow Base kommt vom Beamer.** Die Design-Canvas ist dort transparent, wo nichts gezeichnet ist. Der Shader legt jede Region über Weiß; der Radierer macht Pixel wieder transparent, das zeigt den Schnee. Auf dem Bildschirm sind die Surfaces ebenfalls weiß.

## Weitergegeben an #8 (Kalibrierung)

- Helligkeit der Snow Base als lichtabhängiger Wert im Operator-Modus.
- Pro Surface "wachsen/schrumpfen um n px" und "weiche Kante", gegen Überstrahlen auf Plinth/Wand oder weiße Ränder bei ungenauer Kalibrierung.
