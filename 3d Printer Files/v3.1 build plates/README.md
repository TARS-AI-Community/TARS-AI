# TARS V3.1 build plates

Every printed part for TARS V3.1, already arranged on the bed. Pick the folder for your bed size, then "With arms" or "No arms", and print each plate in it once.

V3.1 is a fork of [TARS-AI V3](https://github.com/TARS-AI-Community/TARS-AI/wiki/V3) with redesigned hands, arms, shoulders and leg mounts. The plates hold both the new parts and the unchanged V3 parts, so you don't need any other print files.

| Bed size | Printers | Plates with arms | Plates without arms |
|---|---|---|---|
| 256 x 256 mm | Elegoo Centauri Carbon, Bambu Lab A1, P1S, X1 Carbon | 7 | 6 |
| 220 x 220 mm | Creality Ender-3 V3 SE and K1, Elegoo Neptune 4 | 8 | 7 |
| 300 x 300 mm | Creality K1 Max and other large beds | 5 | 5 |
| 180 x 180 mm | Bambu Lab A1 mini | 11 | 11 |

If your bed isn't listed, use the largest size that fits inside it.

## Before you print

- **Print plate 1 first.** It has the test pieces. Check your fits before starting the rest.
- **Choose your printer and filament in the slicer, then open the plate.** Keep the layout as it is.
- **Check that the settings came through.** Each file carries the walls, infill and supports for every part, but some slicers only read the shapes. The defaults are 0.2 mm layers, 3 walls, 20% gyroid infill and tree supports at a 10 degree threshold. The leg cases use normal snug supports. Stronger parts need more walls and infill, and the hinge gears use 0.12 mm layers.
- **Pick the right screen plate.** The main plates have the Waveshare 800x480 screen support. For a Hosyond 800x480 or UeeKKoo 1024x600 screen, print the plate from "Other screens" in place of the one with the same number.
- **The last plate is TPU.** It has the foot pads, plus the grip pads if you're building arms. Everything else is PETG.
- **On a 180 mm bed**, the leg cases come within 1 mm of the edge. Check that plate in your slicer first.
- If small links and gears come loose, add a 1.5 mm brim.

## What has been tested

Every plate was sliced in PrusaSlicer 2.7.2 with no failures and nothing off the bed. The plates have not been tested in OrcaSlicer, Bambu Studio or the Elegoo slicer, and nobody has done a full build with the new parts yet. Dry fit each part, and have someone qualified check the build before you rely on it.

## What's on each plate

Weights are estimates and include supports.

### 256 x 256 mm, with arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 231 g | Lower chassis, fan cooled; Screen support; Lower lid, vented; Buck converter support; Right leg upper lid, pin stop; Left forearm lid; Right hull servo clip; Right pusher; Left leg shaft, straight screws; Right leg shaft, straight screws; Raspberrypi bracket; Right shoulder crank; Left pusher guide; Right servo arm; Soundcard brace; Left driven crank **(screen plate)** |
| 3 | PETG | 63 g | Lower chassis base; PCA9685 support; Right leg hub; Left leg hub; Right plain jaw; Right magnet jaw |
| 4 | PETG | 348 g | Upper lid 5inch; Left leg case, keyed; Right hull; Left leg upper lid, pin stop; Right main arm lid; Fan cover; Right leg channel; Left leg channel; Left plain jaw; Left hull servo clip; Left servo clip; Left shoulder crank; Left servo arm; Right driven crank |
| 5 | PETG | 285 g | Left hull; Left leg lid; Raspberrypi support (pi4-5); Left main arm case; Right hull lid; Left hull lid; Left forearm; Right forearm; Right forearm lid; Right leg connector, twist lock; Left leg connector, twist lock; Left shoulder rod; Right shoulder rod; Right pusher guide; Middle chassis connector; Right following crank; Left following crank; Left forearm pusher; Right forearm pusher |
| 6 | PETG | 365 g | Upper chassis; Right leg case, keyed; Right leg lid; Right main arm case; Left main arm lid; Power door; Left magnet jaw; Left pusher; Right servo clip; Right chassis connector; Left chassis connector; Buck converter bracket; Left hand rod; Right hand rod; Right level link x2; Left level link x2; Right hinge gear, keyed; Left hinge gear, keyed; Left hinge link, outer; Left hinge link, inner; Right hinge link, outer; Right hinge link, inner |
| 7 | TPU | 46 g | Chassis foot pad; Left leg foot pad; Right leg foot pad; Right grip pad x2; Left grip pad x2 |

### 256 x 256 mm, no arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 287 g | Upper chassis; Upper lid 5inch; Raspberrypi support (pi4-5); Left hull lid; Fan cover; Right leg hub; Right leg connector, twist lock; Right pusher; Left servo clip; Left leg shaft, straight screws; Right leg shaft, straight screws; Left pusher guide; Middle chassis connector |
| 3 | PETG | 313 g | Lower chassis, fan cooled; Left leg no-arm lid; Lower lid, vented; Left hull; Right leg channel; Left leg channel; Left leg connector, twist lock; Left pusher; Right pusher guide; Left servo arm; Soundcard brace; Left chassis connector; Buck converter bracket |
| 4 | PETG | 168 g | Screen support; Buck converter support; Right hull; Lower chassis base; Left leg hub; Power door **(screen plate)** |
| 5 | PETG | 306 g | Left leg no-arm case; Right leg no-arm case; Right leg no-arm lid; Right hull lid; PCA9685 support; Right hull servo clip; Left hull servo clip; Right servo clip; Raspberrypi bracket; Right servo arm; Right chassis connector |
| 6 | TPU | 52 g | Chassis foot pad; Left leg no-arm foot pad; Right leg no-arm foot pad |

### 220 x 220 mm, with arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 155 g | Upper lid 5inch; Lower lid, vented; Buck converter support; Right leg upper lid, pin stop; Right leg channel; Left plain jaw; Left leg shaft, straight screws; Middle chassis connector |
| 3 | PETG | 230 g | Left hull; Raspberrypi support (pi4-5); Right main arm case; Right hull lid; Left hull lid; Left leg upper lid, pin stop; Right forearm lid; Left servo clip; Right servo clip; Right leg shaft, straight screws; Left servo arm |
| 4 | PETG | 170 g | Left main arm case; PCA9685 support; Left leg channel; Right forearm; Left leg hub; Right leg hub; Right plain jaw; Right magnet jaw; Left magnet jaw; Left leg connector, twist lock; Right leg connector, twist lock; Left pusher; Right shoulder crank; Left shoulder crank; Right pusher guide; Left chassis connector |
| 5 | PETG | 124 g | Screen support; Lower chassis base; Left leg lid; Right leg lid; Fan cover; Left forearm; Left forearm lid; Left hull servo clip; Right hull servo clip; Right servo arm; Right following crank; Left following crank; Right forearm pusher **(screen plate)** |
| 6 | PETG | 286 g | Upper chassis; Right leg case, keyed; Right main arm lid; Left main arm lid; Power door; Soundcard brace; Right chassis connector; Buck converter bracket; Left level link x2; Right level link; Right hinge gear, keyed; Left hinge link, outer; Right hinge link, inner |
| 7 | PETG | 323 g | Lower chassis, fan cooled; Left leg case, keyed; Right hull; Right pusher; Left shoulder rod; Right shoulder rod; Raspberrypi bracket; Left pusher guide; Left driven crank; Right driven crank; Left forearm pusher; Right hand rod; Left hand rod; Right level link; Left hinge gear, keyed; Left hinge link, inner; Right hinge link, outer |
| 8 | TPU | 46 g | Chassis foot pad; Left leg foot pad; Right leg foot pad; Right grip pad x2; Left grip pad x2 |

### 220 x 220 mm, no arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 138 g | Upper lid 5inch; Lower lid, vented; Buck converter support; Left leg channel; Power door; Right leg connector, twist lock; Left pusher; Left servo clip; Left chassis connector |
| 3 | PETG | 296 g | Upper chassis; Left leg no-arm case; PCA9685 support; Fan cover; Left leg connector, twist lock; Left servo arm; Buck converter bracket |
| 4 | PETG | 193 g | Screen support; Left hull; Lower chassis base; Raspberrypi support (pi4-5); Left leg hub; Right hull servo clip; Left hull servo clip; Left leg shaft, straight screws; Right leg shaft, straight screws; Left pusher guide; Right pusher guide **(screen plate)** |
| 5 | PETG | 311 g | Lower chassis, fan cooled; Right leg no-arm case; Right hull; Right pusher; Raspberrypi bracket; Right chassis connector; Middle chassis connector |
| 6 | PETG | 135 g | Right leg no-arm lid; Left leg no-arm lid; Left hull lid; Right hull lid; Right leg channel; Right leg hub; Right servo clip; Right servo arm; Soundcard brace |
| 7 | TPU | 52 g | Chassis foot pad; Left leg no-arm foot pad; Right leg no-arm foot pad |

### 300 x 300 mm, with arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 52 g | Leg spacer tool; Right leg channel; Right leg hub; Fit gauge; Calibration tool |
| 2 | PETG | 318 g | Lower chassis base; Left leg lid; Raspberrypi support (pi4-5); Left main arm case; Right hull lid; Left hull lid; PCA9685 support; Left leg upper lid, pin stop; Right main arm lid; Left main arm lid; Left leg channel; Left forearm; Left leg hub; Power door; Right plain jaw; Left plain jaw; Left magnet jaw; Left forearm lid; Right leg connector, twist lock; Left pusher; Left servo clip; Right leg shaft, straight screws; Left leg shaft, straight screws; Left shoulder crank; Left pusher guide; Left servo arm; Left chassis connector; Right chassis connector; Middle chassis connector; Right following crank; Left following crank |
| 3 | PETG | 534 g | Upper chassis; Lower chassis, fan cooled; Right leg case, keyed; Left leg case, keyed; Lower lid, vented; Right magnet jaw; Left leg connector, twist lock; Right pusher; Right servo clip; Right shoulder rod; Raspberrypi bracket; Right pusher guide; Right servo arm; Soundcard brace; Left forearm pusher; Left hand rod; Right hand rod; Right level link x2; Left level link; Right hinge gear, keyed; Left hinge gear, keyed; Right hinge link, outer; Left hinge link, outer; Left hinge link, inner; Right hinge link, inner |
| 4 | PETG | 407 g | Upper lid 5inch; Screen support; Buck converter support; Left hull; Right hull; Right leg lid; Right main arm case; Right leg upper lid, pin stop; Fan cover; Right forearm; Right forearm lid; Left hull servo clip; Right hull servo clip; Left shoulder rod; Right shoulder crank; Left driven crank; Right driven crank; Buck converter bracket; Right forearm pusher; Left level link **(screen plate)** |
| 5 | TPU | 46 g | Chassis foot pad; Left leg foot pad; Right leg foot pad; Right grip pad x2; Left grip pad x2 |

### 300 x 300 mm, no arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 378 g | Upper lid 5inch; Lower chassis, fan cooled; Lower lid, vented; Buck converter support; Left hull; Raspberrypi support (pi4-5); PCA9685 support; Left leg channel; Right leg hub; Left leg hub; Power door; Left leg connector, twist lock; Left pusher; Left leg shaft, straight screws; Left pusher guide; Right chassis connector |
| 3 | PETG | 414 g | Upper chassis; Right leg no-arm lid; Left leg no-arm lid; Right hull; Lower chassis base; Left hull lid; Right hull lid; Fan cover; Right leg channel; Right servo clip; Right servo arm; Left servo arm; Soundcard brace; Left chassis connector; Middle chassis connector; Buck converter bracket |
| 4 | PETG | 281 g | Left leg no-arm case; Right leg no-arm case; Screen support; Right leg connector, twist lock; Right hull servo clip; Left hull servo clip; Right pusher; Left servo clip; Right leg shaft, straight screws; Raspberrypi bracket; Right pusher guide **(screen plate)** |
| 5 | TPU | 52 g | Chassis foot pad; Left leg no-arm foot pad; Right leg no-arm foot pad |

### 180 x 180 mm, with arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 155 g | Lower lid, vented; Right hull; PCA9685 support; Left main arm lid; Power door; Right chassis connector; Left following crank |
| 3 | PETG | 171 g | Lower chassis, fan cooled; Right main arm case; Left forearm; Left leg connector, twist lock; Right shoulder rod; Right pusher guide; Right servo arm; Left chassis connector |
| 4 | PETG | 55 g | Lower chassis base; Right leg hub; Left leg hub; Left plain jaw; Right leg connector, twist lock; Left shoulder rod; Soundcard brace; Right driven crank; Middle chassis connector; Right forearm pusher |
| 5 | PETG | 90 g | Buck converter support; Right leg lid; Left hull lid; Fan cover; Left hull servo clip; Left shoulder crank |
| 6 | PETG | 117 g | Upper lid 5inch; Left main arm case; Right leg upper lid, pin stop; Left leg upper lid, pin stop; Left leg shaft, straight screws; Raspberrypi bracket; Buck converter bracket |
| 7 | PETG | 97 g | Left leg lid; Raspberrypi support (pi4-5); Right hull lid; Left magnet jaw; Right forearm lid; Left forearm lid; Right leg shaft, straight screws; Right shoulder crank; Left pusher guide; Left servo arm |
| 8 | PETG | 181 g | Screen support; Left hull; Left leg channel; Right forearm; Right magnet jaw; Right plain jaw; Left pusher; Right following crank; Left forearm pusher **(screen plate)** |
| 9 | PETG | 186 g | Upper chassis; Right main arm lid; Right leg channel; Right hull servo clip; Left servo clip; Right hand rod; Left hand rod; Right level link; Left level link; Right hinge gear, keyed; Left hinge gear, keyed; Right hinge link, outer; Right hinge link, inner |
| 10 | PETG | 240 g | Right leg case, keyed; Left leg case, keyed; Right pusher; Right servo clip; Left driven crank; Left level link; Right level link; Left hinge link, outer; Left hinge link, inner |
| 11 | TPU | 45 g | Chassis foot pad; Left leg foot pad; Right leg foot pad; Right grip pad x2; Left grip pad x2 |

### 180 x 180 mm, no arms

| Plate | Material | About | Parts |
|---|---|---|---|
| 1, print first | PETG | 24 g | Leg spacer tool; Fit gauge; Calibration tool |
| 2 | PETG | 148 g | Upper chassis |
| 3 | PETG | 90 g | Lower chassis, fan cooled |
| 4 | PETG | 19 g | Lower chassis base |
| 5 | PETG | 100 g | Upper lid 5inch; Fan cover; Right leg channel; Left leg hub; Left leg connector, twist lock; Right hull servo clip; Left servo clip; Right servo clip; Left pusher guide; Right servo arm; Soundcard brace |
| 6 | PETG | 91 g | Right leg no-arm lid; Lower lid, vented; Power door; Right pusher; Right leg shaft, straight screws; Raspberrypi bracket; Middle chassis connector |
| 7 | PETG | 95 g | Left leg no-arm lid; Screen support; Left leg channel; Right leg hub; Left pusher; Left leg shaft, straight screws; Left servo arm **(screen plate)** |
| 8 | PETG | 158 g | Left leg no-arm case; Buck converter support; Raspberrypi support (pi4-5); Right pusher guide |
| 9 | PETG | 234 g | Right leg no-arm case; Right hull; PCA9685 support; Right leg connector, twist lock; Left hull servo clip; Right chassis connector; Buck converter bracket |
| 10 | PETG | 139 g | Left hull; Left hull lid; Right hull lid; Left chassis connector |
| 11 | TPU | 52 g | Chassis foot pad; Left leg no-arm foot pad; Right leg no-arm foot pad |

## Credits and licence

Based on the mechanical puppet designs by Christopher Nolan, Nathan Crowley, and the production team who originally brought TARS to life. Miniaturized CAD by Charlie Diaz, with additional modifications by the TARS-AI Community. This is a fan-made project based on the character TARS from the film *Interstellar*.

Contains contributions by Charles-Olivier Dion (AtomikSpace). V3.1 changes by [Daft Ninja](https://github.com/DaftNinja).

CC BY-NC 4.0, non-commercial use only. See [ATTRIBUTION.md](../../ATTRIBUTION.md) and [DUAL-LICENSE.md](../../DUAL-LICENSE.md).
