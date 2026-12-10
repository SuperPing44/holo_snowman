# Hardware: Beamer und Zeichentablett

Stand: 10.12.2026. Modelle anhand der Fotos der echten Geräte identifiziert, technische Daten aus Hersteller- und Datenbankquellen (siehe unten).

Legende:
- ✅ **bestätigt**: direkt auf dem Gerät/Karton abgelesen oder vom Hersteller (Wacom/NEC) angegeben
- 📄 **Quelle**: aus Datenbanken/Händlern, mehrere Quellen stimmen überein
- ⚠️ **unsicher**: Quellen widersprechen sich oder Wert ist abgeleitet

---

## 1. Beamer: NEC NP905

### Am Gerät abgelesen ✅

| Feld | Wert |
|---|---|
| Hersteller | NEC (NEC Display Solutions, Tokyo) |
| Modell | NP905 (Typenschild: „MODEL NP905“, Seriennummer-Etikett: **NP905G**) |
| Herstellungsdatum | August 2010 |
| Netzanschluss | 100–240 V ~ 50/60 Hz, 3,7–1,5 A (Kaltgeräte-Buchse) |
| Bedienfeld-LEDs | USB, LAMP, STATUS |
| Sonstiges | Objektivdeckel an Schnur |

### Technische Daten

| Eigenschaft | Wert | Status |
|---|---|---|
| Technik | 3LCD, 3 × 0,63″ LCD-Panels | 📄 |
| Native Auflösung | **1024 × 768 (XGA), Seitenverhältnis 4:3** | 📄 |
| Max. Eingangsauflösung | 1600 × 1200 (UXGA, wird herunterskaliert) | 📄 |
| Helligkeit | **3000 ANSI-Lumen** | ✅ (NEC-Broschüre) |
| Kontrast | 500:1 (Full on/off) | 📄 |
| Projektionsverhältnis (Throw Ratio) | **1,48–1,77 : 1** | 📄 |
| Zoom / Fokus | 1,2× manuell / manuell | 📄 |
| Brennweite / Blende | 18,9–22,7 mm / F1,7–2,27 | 📄 |
| Lens Shift | nein | 📄 |
| Trapezkorrektur | digital, vertikal ±40°, horizontal ±30° | 📄 |
| Geometrie-Korrektur | NEC-Werkzeug für Projektion auf Kugeln, Zylinder und Ecken | ✅ (NEC-Broschüre) |
| Bildgröße | 40″–300″ Diagonale | 📄 |
| Projektionsabstand | ca. 1,4 m bis 9 m (4,7–29,4 ft) | 📄 |
| Lampe | 210 W (172 W im Eco-Modus), Lebensdauer 2500 h (3500 h Eco) | 📄 |
| Ersatzlampe | NP05LP (Teilenr. 60002094) | 📄 |
| Leistungsaufnahme | 310 W (260 W Eco) | 📄 |
| Lautstärke | 35 dB (29 dB Eco) | 📄 |
| Gewicht | ca. 3,7 kg | 📄 |
| Maße (B × H × T) | 310 × 125 × 289 mm | 📄 |
| Bildfrequenz | vertikal 48–120 Hz, horizontal 15–108 kHz | 📄 |
| Markteinführung | 2008 (eingestellt ca. 2011) | 📄 |

### Anschlüsse

| Anschluss | Status |
|---|---|
| 2 × VGA-Eingang (D-Sub 15-polig), 1 × VGA-Monitorausgang | 📄 / ✅ (NEC: „two computer inputs, monitor output“) |
| HDMI-Eingang mit HDCP (HDMI 1.3) | ✅ (NEC-Broschüre) – Anzahl ⚠️ (ProjectorCentral: 2, andere Quellen: 1) |
| Composite-Video (Cinch), S-Video | ✅ |
| Audio-Ein-/Ausgang (Cinch) | 📄 |
| RJ-45 LAN (10/100) | ✅ |
| RS-232 (D-Sub 9-polig) | 📄 |
| USB-A (für Maus/Tastatur bei Remote-Desktop-Betrieb, nicht als Videoeingang) | ✅ (NEC-Broschüre) |
| WLAN IEEE 802.11b/g | ⚠️ in der Broschüre erwähnt, je nach Variante evtl. nur als Zubehör-Modul |

---

## 2. Zeichentablett: Wacom Intuos Medium, Bluetooth, Schwarz

### Am Karton abgelesen ✅

„Wacom Intuos – Creative Pen Tablet“, Größe **Medium (M)**, Farbe **Black**, **Bluetooth**, „4K Pen“, „Battery free“ (Stift ohne Akku), 3 Bonus-Software-Downloads.

Die Modellnummer steht nicht auf den Fotos. Medium + Bluetooth + Schwarz entspricht bei Wacom dem Modell **CTL-6100WL** (Variante CTL-6100WLK0). ⚠️ abgeleitet, bitte bei Gelegenheit am Etikett auf der Unterseite prüfen.

### Technische Daten (Herstellerangaben Wacom) ✅

| Eigenschaft | Wert |
|---|---|
| Modell | CTL-6100WL |
| Aktive Fläche | **216 × 135 mm** (8,5 × 5,3 in), Seitenverhältnis 16:10 |
| Gerätemaße | 264 × 200 × 8,8 mm |
| Gewicht | 410 g |
| Stift | Wacom Pen 4K (LP-1100K), EMR-Technik, ohne Batterie |
| Druckstufen | **4096** |
| Neigungserkennung (Tilt) | nein (von Wacom nicht angegeben) |
| Auflösung | 2540 lpi |
| Lesegeschwindigkeit | 133 Punkte/s |
| ExpressKeys | 4, frei belegbar (Windows/macOS) |
| Verbindung | Bluetooth Classic **oder** USB-Kabel (USB-A auf Micro-USB, 1,5 m, beiliegend) |
| Akku (Tablett) | eingebaut, ≥ 15 h Betrieb, Ladezeit bis 3,5 h |
| Betriebssysteme | Windows 7 oder neuer (nicht Windows 10 S), macOS 10.15+, Android 6.0+ (mit OTG), ChromeOS |

---

## 3. Bedeutung für das Schneemann-Projekt

Bezug: [ADR 0001](adr/0001-front-only-2d-projection-mapping.md): ein Beamer von vorne, 2D-Mapping pro Fläche.

**Beamer**
- **Ausgabe-Canvas = 1024 × 768 (4:3).** Das Fenster im Betreiber-/Projektionsmodus sollte genau diese Auflösung nutzen. Höhere Auflösungen werden vom Beamer nur herunterskaliert und machen Kanten unschärfer.
- **Anschluss am Laptop: HDMI** (oder VGA als Fallback). USB am Beamer ist kein Bildeingang.
- **Abstand berechnen:** Bildbreite = Abstand ÷ Throw Ratio, Bildhöhe = Breite × 0,75. ⚠️ abgeleitet:

  | Abstand | Bildbreite (Weitwinkel – Tele) | Bildhöhe |
  |---|---|---|
  | 1,5 m | 1,01 – 0,85 m | 0,76 – 0,64 m |
  | 2,0 m | 1,35 – 1,13 m | 1,01 – 0,85 m |
  | 2,5 m | 1,69 – 1,41 m | 1,27 – 1,06 m |
  | 3,0 m | 2,03 – 1,69 m | 1,52 – 1,27 m |

  Der Schneemann sollte das Bild in der Höhe möglichst ganz füllen, damit wenig der 768 Pixelzeilen verloren gehen. Ist er höher als breit, kann man überlegen, den Beamer hochkant zu stellen (vorher Lüftung/Herstellerfreigabe prüfen).
- **Kein Lens Shift:** Der Beamer muss ungefähr mittig vor der Statue stehen. Die eingebaute Trapezkorrektur **ausschalten** und die Verzerrung nur in unserer Software kalibrieren, sonst wird doppelt verzerrt und Auflösung verschenkt.
- **3000 Lumen / 500:1 Kontrast** reichen in einem abgedunkelten Raum gut. Bei Tageslicht wird es blass. Schwarz ist nie ganz schwarz, daher den Hintergrund außerhalb der Statue im Bild schwarz lassen.
- **Lampe:** Gerät von 2010, Lampenstunden im Menü prüfen. Für zwei Veranstaltungstage ggf. Eco-Modus (leiser, Lampe hält länger) und eine Ersatzlampe NP05LP einplanen. Nach dem Ausschalten abkühlen lassen, bevor man ihn bewegt. Wird er bewegt, muss neu kalibriert werden (ADR 0001).

**Tablett**
- **Seitenverhältnis:** Tablett 16:10, Zeichenvorlage evtl. anders. Im Wacom-Treiber „Proportionen beibehalten“ aktivieren oder das Tablett auf das Zeichenfenster des Besucher-Bildschirms mappen, damit Kreise nicht oval werden.
- **Druck nutzen:** 4096 Druckstufen kommen im Browser über Pointer Events (`event.pressure`) an, sofern der Wacom-Treiber installiert ist (Windows: Windows Ink aktiviert). ⚠️ am Event-Laptop testen.
- **Keine Neigung:** `tiltX`/`tiltY` sind immer 0, also keine Pinsel-Features darauf aufbauen.
- **Für die Veranstaltung USB statt Bluetooth** verwenden: stabiler, keine Pairing-Probleme und lädt gleichzeitig. Der Stift braucht keinen Akku.
- **ExpressKeys** können auf Tastenkürzel gelegt werden (z. B. Rückgängig, Löschen, Fertig), falls die Besucher-Oberfläche das unterstützt.

---

## Quellen

- NEC NP905 bei ProjectorCentral: https://www.projectorcentral.com/NEC-NP905.htm
- NEC NP905 in der HCinema-Projektordatenbank: https://www.projector-database.com/pro/necnp905-en.html
- NEC NP901W/NP905 Spezifikations-Broschüre (ManualOwl): https://www.manualowl.com/m/NEC/NP905/Manual/154764
- Wacom Intuos, offizielle Produktseite mit technischen Daten: https://www.wacom.com/zh-hk/products/wacom-intuos
- Fotos der Geräte (Typenschild, Bedienfeld, Karton), vom Nutzer am 10.12.2026 hochgeladen

Hinweis: ProjectorCentral nennt zusätzlich ein „100-Segment-Farbrad“. Das passt nicht zu einem LCD-Beamer und ist vermutlich ein Datenbankfehler. Zwei andere Quellen sowie NEC selbst („XGA LCD projector“) bestätigen LCD.

---

## 4. Raum und Aufbau (Ticket #4)

Stand: 10.12.2026.

| Frage | Antwort |
|---|---|
| Raum / Standort der Statue | **noch offen** |
| Freier Abstand vor der Statue | **noch offen** (Bildgröße siehe Tabelle in Abschnitt 3) |
| Aufstellung Beamer | **Tisch oder Stativ**, ungefähr mittig vor der Statue (kein Lens Shift) |
| Abdunkelung | **teilweise dunkel bis hell, nicht steuerbar**: mit Restlicht rechnen |
| Steckdosen | **vorhanden, in der Nähe**: Mehrfachsteckdose für PC, Monitor, Beamer mitbringen |

Folgen:
- Weil Abstand und Licht erst vor Ort feststehen, stellt der Betreiber sie im **Einstellungsbereich des Betreibermodus** ein (siehe Ticket #8). Der Abstand selbst braucht keine Einstellung, weil die Kalibrierung pro Fläche die Geometrie abdeckt. Einstellbar sein sollten aber Werte, die vom Licht abhängen, z. B. Helligkeit/Deckkraft der Snow Base und der Projektion.
- Bei Restlicht wirkt das Bild blass (3000 lm, 500:1). Kräftige Farben und dicke Linien helfen, und der Hintergrund außerhalb der Flächen bleibt schwarz.
