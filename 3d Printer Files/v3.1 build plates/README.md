# TARS V3.1 build plates

Every printed part for TARS V3.1, already arranged on the bed. Pick the folder for your bed size, then "With arms" or "No arms", and print each plate in it once.

V3.1 is a fork of [TARS-AI V3](https://github.com/TARS-AI-Community/TARS-AI/wiki/V3) with redesigned hands, arms, shoulders and leg mounts. The plates hold both the new parts and the unchanged V3 parts, so you don't need any other print files.

| Bed size | Printers | Plates with arms | Plates without arms |
|---|---|---|---|
| 256 x 256 mm | Elegoo Centauri Carbon, Bambu Lab A1, P1S, X1 Carbon | 7 | 6 |
| 220 x 220 mm | Creality Ender-3 V3 SE and K1, Elegoo Neptune 4 | 9 | 8 |
| 300 x 300 mm | Creality K1 Max and other large beds | 6 | 5 |
| 180 x 180 mm | Bambu Lab A1 mini | 12 | 11 |

If your bed isn't listed, use the largest size that fits inside it.

## Before you print

- **Print plate 1 first.** It has the test pieces. Check your fits before starting the rest.
- **Choose your printer and filament in the slicer, then open the plate.** Keep the layout as it is.
- **Check that the settings came through.** Each file carries the walls, infill and supports for every part, but some slicers only read the shapes. The defaults are 0.2 mm layers, 3 walls, 20% gyroid infill and tree supports at a 10 degree threshold. The leg cases use normal snug supports. Stronger parts need more walls and infill, and the hinge gears use 0.12 mm layers.
- **Pick the right screen plate.** The main plates have the Waveshare 800x480 screen support. For a Hosyond 800x480 or UeeKKoo 1024x600 screen, print the plate from "Other screens" in place of the one with the same number.
- **The last plate is TPU.** It has the foot pads, plus the grip pads if you're building arms. Everything else is PETG.
- **On a 180 mm bed**, the leg cases come within 1 mm of the edge. Check that plate in your slicer first.
- If small links and gears come loose, add a 1.5 mm brim.

## Rearranged on 27 December 2026

The first set gave errors and warnings in ElegooSlicer, so every plate has been rearranged. The file names are the same as before, so replace any copies you downloaded earlier. Don't mix old and new plates, because parts have moved between them.

- **No-print corners.** On the 256 mm plates, nothing sits in the front right 10 x 20 mm (Elegoo Centauri Carbon) or the front left 18 x 28 mm (Bambu Lab P1S and X1 Carbon).
- **Spacing.** Slicers based on OrcaSlicer draw a tight outline round each part and warn if two outlines overlap. Small parts no longer sit inside the frames or curves of bigger ones, and outlines are at least 4 mm apart.
- **Purge line.** On the 256 mm plates, everything stays 5 mm from the front and left edges, clear of the line the Centauri Carbon draws before printing.

## Main arm cases changed on 28 December 2026

A strengthening rib was blocking half of the wire slot at the top of both main arm cases, so servo plugs could not pass. The slot is back to V3's full 12 x 5 mm. The new shape needs **5 walls and 40% infill** for its strength. The files set this for you, but check it in your slicer. If you saved a plate with a main arm case on it before this date, download it again.

## Nuts in place of heat-set inserts, 28 December 2026

The main arm cases and shoulder cranks no longer use heat-set inserts. Each now has a six-sided pocket on the back for a standard M3 nut, and the screw cuts its own thread in the plastic before it reaches the nut. The screw at the main arm is now M3 x 16 mm. If you saved a plate with a main arm case or a shoulder crank on it before this date, download it again.

## Wider pin holes in the hand cranks and level links, 28 December 2026

The first prints of these parts came out too tight for a 2 mm rod, so their pin holes are now 2.5 mm across in place of 2.2 mm. This covers both cranks and the two level links in each hand. The jaws, forearms and arm hinges keep their closer holes, so clear them with a 2 mm bit turned by hand if a pin won't go in.

Already printed the hands? "Replacement parts" has a small plate for a 256 mm bed with just the new cranks and links, plus a gauge with holes from 2.1 to 2.6 mm to check your printer against your rod. Or clear the old holes with a 2.1 mm bit turned by hand. The 2.5 mm holes have been test printed in PETG and fit a 2 mm rod.

## Wider wire notch in the leg hubs, 29 December 2026

On the first hubs, the notch that lets the servo and speaker wires through from the torso nearly closed when a leg was fully up or down and swung forward or back. Both hubs now have a wider notch that stays open through the whole leg movement. In the 3D model the smallest opening goes from about 5 mm² to at least 50 mm², and the five leads need about 25 mm². The estimated strength is about the same as V3's hub.

If you saved a plate with a leg hub on it before this date, download it again. Already printed the hubs? "Replacement parts" has a small plate for a 256 mm bed with just the two new ones. Print them in PETG with 5 walls and 60% infill. They have not been test printed yet, so move each leg by hand through its full travel, with the wires in place, before you close the hulls or switch on.

## Letters on the parts, 29 December 2026

Most upgrade parts now have a short code cut into them, 0.3 to 0.4 mm deep, so you can tell them apart. The codes are all on inside faces, so none show on the outer walls of the finished robot. L and R match "left" and "right" in the print file names. A code without L or R fits both sides, because those parts are identical.

The hinge gears and hinge links have no code. They are the same on both sides too, and the inner link is 8.9 mm wide while the outer one is 7.5 mm. Parts taken unchanged from V3 aren't marked.

Outer sizes and plate layouts haven't changed, so parts printed before this date still fit. The letters have not been test printed yet.

![Where the letters are on each part](part%20marks.png)

| Mark | Part | Where to look |
|---|---|---|
| BC | Lower chassis, fan cooled | Inside, on the floor |
| BL | Lower lid, vented | Inside, near the edge |
| FC | Fan cover | Beside the grille |
| FG | Fit gauge | Underneath |
| SA | Servo arm | Flat side |
| PU L or PU R | Pusher | Flat side |
| CH L or CH R | Leg channel | Flat side, beside the slot |
| L or R | Leg shaft | Flat end, away from the tongue |
| TC L or TC R | Leg connector, twist lock | Flat side, near the rim |
| HB | Leg hub | On the arch |
| LC L or LC R | Leg case, keyed | Inside, on the floor |
| UL L or UL R | Leg upper lid, pin stop | Inside |
| AM L or AM R | Main arm case | Inside, on the floor |
| AL L or AL R | Main arm lid | Inside |
| L or R | Shoulder crank | On the raised block |
| L or R | Shoulder rod | On the bend at one end |
| FA L or FA R | Forearm | Inside, on the floor |
| JP L or JP R | Plain jaw | Inside |
| JM L or JM R | Magnet jaw | Inside |
| CD L or CD R | Driven crank | Side |
| CF | Following crank | Side |
| LK | Level link | Side |
| HR | Hand rod | Side |
| GP | Grip pad | Flat back |

## What has been tested

Every plate passes the no-print area and spacing rules in the published ElegooSlicer 1.5.3 source, run as a separate check. Every main plate was also sliced in PrusaSlicer 2.7.2 with no failures and nothing off the bed. The "Other screens" plates share those layouts and were only put through the rules check. The revised plates have not been opened in ElegooSlicer, OrcaSlicer or Bambu Studio yet, and nobody has done a full build with the new parts. Dry fit each part, and have someone qualified check the build before you rely on it.

## What's on each plate

Weights are estimates and include supports.

### 256 x 256 mm, with arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 271 g | Right hull; Lower chassis base; Left leg lid; Right leg lid; Left main arm case; Left hull lid; Right main arm lid; Fan cover; Right servo clip; Right leg shaft, straight screws; Right shoulder crank; Left servo arm; Right chassis connector |
| 3 | PETG | 241 g | Upper chassis; Screen support; Lower lid, vented; Buck converter support; Left hull servo clip; Right pusher; Right shoulder rod; Left shoulder crank; Middle chassis connector; Right forearm pusher; Right hinge link, outer **(screen plate)** |
| 4 | PETG | 181 g | Raspberrypi support (pi4-5); PCA9685 support; Right leg upper lid, pin stop; Left leg channel; Left forearm; Right forearm; Left leg hub; Right leg hub; Right plain jaw; Left magnet jaw; Left plain jaw; Left forearm lid; Right leg connector, twist lock; Left leg connector, twist lock; Left leg shaft, straight screws; Right pusher guide; Left pusher guide; Left driven crank; Buck converter bracket; Left following crank; Left forearm pusher |
| 5 | PETG | 274 g | Upper lid 5inch; Lower chassis, fan cooled; Left hull; Left main arm lid; Right leg channel; Right magnet jaw; Right hull servo clip; Raspberrypi bracket; Left chassis connector; Right following crank; Right level link; Left hinge gear, keyed; Right hinge gear, keyed; Left hinge link, outer; Left hinge link, inner |
| 6 | PETG | 335 g | Right leg case, keyed; Left leg case, keyed; Right main arm case; Right hull lid; Left leg upper lid, pin stop; Power door; Right forearm lid; Left pusher; Left servo clip; Left shoulder rod; Right servo arm; Soundcard brace; Right driven crank; Left hand rod; Right hand rod; Left level link x2; Right level link; Right hinge link, inner |
| 7 | TPU | 46 g | Chassis foot pad; Left leg foot pad; Right leg foot pad; Right grip pad x2; Left grip pad x2 |

### 256 x 256 mm, no arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 205 g | Lower chassis, fan cooled; Screen support; Lower lid, vented; Buck converter support; Power door; Right leg connector, twist lock; Left hull servo clip; Left pusher; Right servo clip; Right leg shaft, straight screws; Left servo arm; Right chassis connector; Middle chassis connector **(screen plate)** |
| 3 | PETG | 224 g | Upper chassis; Upper lid 5inch; Lower chassis base; Raspberrypi support (pi4-5); Right hull servo clip; Left servo clip; Soundcard brace; Buck converter bracket |
| 4 | PETG | 180 g | Left leg no-arm lid; Right leg no-arm lid; Right hull lid; Left hull lid; Fan cover; Left leg channel; Left leg hub; Right leg hub; Left leg connector, twist lock; Left leg shaft, straight screws; Right pusher guide; Left pusher guide; Right servo arm; Left chassis connector |
| 5 | PETG | 462 g | Left leg no-arm case; Right leg no-arm case; Right hull; Left hull; PCA9685 support; Right leg channel; Right pusher; Raspberrypi bracket |
| 6 | TPU | 52 g | Chassis foot pad; Left leg no-arm foot pad; Right leg no-arm foot pad |

### 220 x 220 mm, with arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 69 g | Right leg connector, twist lock; Left leg connector, twist lock; Left pusher; Left leg shaft, straight screws; Right leg shaft, straight screws; Right shoulder crank; Left shoulder crank; Right pusher guide; Left pusher guide; Right servo arm; Left servo arm; Left chassis connector |
| 3 | PETG | 229 g | Lower chassis, fan cooled; Right hull; Lower chassis base; Raspberrypi support (pi4-5); Right pusher; Left driven crank; Right driven crank; Middle chassis connector; Right following crank |
| 4 | PETG | 186 g | Right leg case, keyed; Screen support; Left hull lid; Left main arm lid; Left leg channel; Left leg hub; Right hull servo clip; Right shoulder rod; Buck converter bracket **(screen plate)** |
| 5 | PETG | 146 g | Lower lid, vented; Buck converter support; Left leg lid; Right leg lid; Right leg channel; Right leg hub; Right plain jaw; Left plain jaw |
| 6 | PETG | 185 g | Right main arm case; Left main arm case; Right hull lid; PCA9685 support; Left leg upper lid, pin stop; Right forearm; Right magnet jaw; Left forearm lid; Right forearm lid; Left hull servo clip; Left servo clip; Right servo clip; Left following crank; Left forearm pusher |
| 7 | PETG | 170 g | Upper lid 5inch; Left leg case, keyed; Right main arm lid; Power door; Left shoulder rod; Raspberrypi bracket; Soundcard brace; Right hand rod; Left hand rod; Left level link; Right hinge gear, keyed; Left hinge link, outer; Left hinge link, inner |
| 8 | PETG | 307 g | Upper chassis; Left hull; Right leg upper lid, pin stop; Fan cover; Left forearm; Left magnet jaw; Right chassis connector; Right forearm pusher; Left level link; Right level link x2; Left hinge gear, keyed; Right hinge link, outer; Right hinge link, inner |
| 9 | TPU | 46 g | Chassis foot pad; Left leg foot pad; Right leg foot pad; Right grip pad x2; Left grip pad x2 |

### 220 x 220 mm, no arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 62 g | PCA9685 support; Left leg connector, twist lock; Right leg connector, twist lock; Right leg shaft, straight screws; Left leg shaft, straight screws; Right pusher guide; Left servo arm; Left chassis connector; Middle chassis connector |
| 3 | PETG | 183 g | Upper lid 5inch; Right leg no-arm case; Right leg channel; Power door; Left servo clip; Raspberrypi bracket; Soundcard brace |
| 4 | PETG | 226 g | Upper chassis; Left leg no-arm lid; Fan cover; Left leg channel; Left leg hub; Right leg hub; Buck converter bracket |
| 5 | PETG | 177 g | Screen support; Lower lid, vented; Buck converter support; Left hull; Right pusher; Right servo clip **(screen plate)** |
| 6 | PETG | 115 g | Right leg no-arm lid; Lower chassis base; Raspberrypi support (pi4-5); Right hull lid; Left hull lid; Left hull servo clip; Left pusher; Right servo arm; Right chassis connector |
| 7 | PETG | 307 g | Lower chassis, fan cooled; Left leg no-arm case; Right hull; Right hull servo clip; Left pusher guide |
| 8 | TPU | 52 g | Chassis foot pad; Left leg no-arm foot pad; Right leg no-arm foot pad |

### 300 x 300 mm, with arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 320 g | Upper chassis; Upper lid 5inch; Lower chassis, fan cooled; Screen support; Left main arm lid; Right main arm lid; Power door; Left hull servo clip; Left servo clip; Right servo clip; Right chassis connector; Left chassis connector; Middle chassis connector; Left hand rod; Right hand rod; Left hinge link, outer **(screen plate)** |
| 3 | PETG | 161 g | Left leg channel; Right forearm; Left forearm; Right leg hub; Right magnet jaw; Left plain jaw; Left leg connector, twist lock; Right leg connector, twist lock; Left leg shaft, straight screws; Right leg shaft, straight screws; Right shoulder rod; Left shoulder rod; Left shoulder crank; Right shoulder crank; Left pusher guide; Right pusher guide; Right driven crank; Left driven crank; Buck converter bracket; Right following crank |
| 4 | PETG | 525 g | Left leg case, keyed; Right leg case, keyed; Lower lid, vented; Right hull; Left hull; Lower chassis base; Right leg upper lid, pin stop; Right leg channel; Right plain jaw; Left forearm lid; Right hull servo clip; Raspberrypi bracket; Right servo arm; Soundcard brace; Left level link x2; Right level link; Left hinge gear, keyed |
| 5 | PETG | 286 g | Buck converter support; Left leg lid; Right leg lid; Raspberrypi support (pi4-5); Left main arm case; Right main arm case; Left hull lid; Right hull lid; PCA9685 support; Left leg upper lid, pin stop; Fan cover; Left leg hub; Left magnet jaw; Right forearm lid; Left pusher; Right pusher; Left servo arm; Left following crank; Right forearm pusher; Left forearm pusher; Right level link; Right hinge gear, keyed; Right hinge link, outer; Left hinge link, inner; Right hinge link, inner |
| 6 | TPU | 46 g | Chassis foot pad; Left leg foot pad; Right leg foot pad; Right grip pad x2; Left grip pad x2 |

### 300 x 300 mm, no arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 344 g | Upper chassis; Upper lid 5inch; Lower chassis, fan cooled; Screen support; Right hull lid; Right leg channel; Power door; Right leg connector, twist lock; Left leg connector, twist lock; Soundcard brace **(screen plate)** |
| 3 | PETG | 349 g | Left leg no-arm lid; Right hull; Left hull; Lower chassis base; Left hull lid; PCA9685 support; Fan cover; Left leg hub; Right leg hub; Left pusher; Right leg shaft, straight screws; Left leg shaft, straight screws; Left pusher guide; Left servo arm; Right chassis connector; Left chassis connector; Middle chassis connector; Buck converter bracket |
| 4 | PETG | 378 g | Right leg no-arm case; Left leg no-arm case; Right leg no-arm lid; Lower lid, vented; Buck converter support; Raspberrypi support (pi4-5); Left leg channel; Left hull servo clip; Right hull servo clip; Right pusher; Left servo clip; Right servo clip; Raspberrypi bracket; Right pusher guide; Right servo arm |
| 5 | TPU | 52 g | Chassis foot pad; Left leg no-arm foot pad; Right leg no-arm foot pad |

### 180 x 180 mm, with arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 89 g | Buck converter support; Left leg lid; Raspberrypi support (pi4-5); Left leg hub; Right leg connector, twist lock; Left leg shaft, straight screws; Right servo arm |
| 3 | PETG | 41 g | Left leg connector, twist lock; Right pusher; Right leg shaft, straight screws; Right shoulder crank; Left pusher guide; Right pusher guide; Left servo arm; Right forearm pusher; Left forearm pusher |
| 4 | PETG | 183 g | Upper chassis; Left main arm lid; Left leg channel; Left servo clip; Right servo clip; Left hinge link, outer |
| 5 | PETG | 159 g | Left leg case, keyed; Lower lid, vented; PCA9685 support; Left hull servo clip |
| 6 | PETG | 163 g | Right hull; Right hull lid; Right leg hub; Left plain jaw; Left magnet jaw; Right forearm lid; Right hull servo clip; Left pusher; Left shoulder rod; Right driven crank; Middle chassis connector |
| 7 | PETG | 69 g | Upper lid 5inch; Left leg upper lid, pin stop; Right leg upper lid, pin stop; Fan cover; Right hinge link, inner |
| 8 | PETG | 144 g | Lower chassis, fan cooled; Right main arm lid; Right leg channel; Left forearm; Right shoulder rod; Raspberrypi bracket; Buck converter bracket; Right level link; Right hinge gear, keyed; Right hinge link, outer |
| 9 | PETG | 157 g | Right leg case, keyed; Right leg lid; Left hull lid; Power door; Left hinge gear, keyed; Left hinge link, inner |
| 10 | PETG | 140 g | Lower chassis base; Right main arm case; Left main arm case; Right magnet jaw; Left forearm lid; Left shoulder crank; Soundcard brace; Right chassis connector; Left driven crank; Right hand rod; Left level link x2 |
| 11 | PETG | 148 g | Screen support; Left hull; Right forearm; Right plain jaw; Left chassis connector; Right following crank; Left following crank; Left hand rod; Right level link **(screen plate)** |
| 12 | TPU | 45 g | Chassis foot pad; Left leg foot pad; Right leg foot pad; Right grip pad x2; Left grip pad x2 |

### 180 x 180 mm, no arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 148 g | Upper chassis |
| 3 | PETG | 19 g | Lower chassis base |
| 4 | PETG | 128 g | Lower chassis, fan cooled; Right leg hub; Left pusher; Left leg shaft, straight screws; Raspberrypi bracket; Right pusher guide; Left servo arm; Left chassis connector; Middle chassis connector |
| 5 | PETG | 76 g | Upper lid 5inch; PCA9685 support; Right leg channel; Right hull servo clip; Soundcard brace; Buck converter bracket |
| 6 | PETG | 173 g | Left hull; Left hull lid; Right hull lid; Left leg connector, twist lock; Right leg connector, twist lock; Right pusher; Right leg shaft, straight screws; Left pusher guide; Right servo arm |
| 7 | PETG | 136 g | Left leg no-arm case; Screen support; Power door; Left servo clip; Right chassis connector **(screen plate)** |
| 8 | PETG | 90 g | Right leg no-arm lid; Lower lid, vented; Left leg channel; Left hull servo clip; Right servo clip |
| 9 | PETG | 231 g | Right leg no-arm case; Right hull; Fan cover; Left leg hub |
| 10 | PETG | 71 g | Left leg no-arm lid; Buck converter support; Raspberrypi support (pi4-5) |
| 11 | TPU | 52 g | Chassis foot pad; Left leg no-arm foot pad; Right leg no-arm foot pad |

## Credits and licence

Based on the mechanical puppet designs by Christopher Nolan, Nathan Crowley, and the production team who originally brought TARS to life. This is a fan-made project based on the character TARS from the film *Interstellar*.

- **Original:** miniaturized CAD by Charlie Diaz, [published on Hackster.io in 2023](https://www.hackster.io/charlesdiaz/how-to-build-your-own-replica-of-tars-from-interstellar-224833) and listed there as GPL3+.
- **First updates:** Andrew ([Daft Ninja](https://github.com/DaftNinja)) updated Charlie Diaz's STEP files and shared the work in the Hackster.io thread.
- **TARS-AI and [V1](https://github.com/TARS-AI-Community/TARS-AI/tree/V1/3d%20Printer%20Files/A.%20Required):** started by [pyrater](https://github.com/pyrater/TARS-AI) in December 2024 from those updated files, and later moved to the TARS-AI Community repository. Simplified legs by Manthis.
- **[V2](https://github.com/TARS-AI-Community/TARS-AI/tree/V2/3d%20Printer%20Files/A.%20Required):** contributors alexander-wang03, atomikspace, Autosuffisant, BiosUp, DaftNinja, holmesha, latishab, mossed1, mspierg, pyrater, sirbitsalot, URL42, xanomanox.
- **[V3](https://github.com/TARS-AI-Community/TARS-AI/tree/V3/3d%20Printer%20Files/A.%20Required):** the version V3.1 is built on. Contributors: everyone listed for V2, plus rob_67 and robottwo. Contains contributions by Charles-Olivier Dion (AtomikSpace).
- **V3.1:** redesigned hands, arms, shoulders and leg mounts by [Daft Ninja](https://github.com/DaftNinja).

The TARS-AI repository is published under CC BY-NC 4.0. See [ATTRIBUTION.md](../../ATTRIBUTION.md) and [DUAL-LICENSE.md](../../DUAL-LICENSE.md).
