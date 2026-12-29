# TARS V3.1 build companion

A step-by-step build app for TARS V3.1, a fork of [TARS-AI V3](https://github.com/TARS-AI-Community/TARS-AI/wiki/V3) with redesigned hands, arms, shoulders and leg mounts. V3.1 has not been merged into the official project yet.

GitHub only shows the code when you click `index.html` here. To use the app, download the repository as a zip, unzip it, and double-click `index.html` in this folder.

To host it, copy this folder to any static web host, such as GitHub Pages, and open `index.html`. It has no build step or server. You can also unzip the folder and double-click `index.html`; the 3D model works that way too. Keep the files together, and unzip before opening.

All steps, prints, parts, wiring, servo and fix text is in `data.js`. The page and 3D viewer are in `index.html` and `app.js`.

The 3D library is three.js 0.149 (MIT licence), included in `files`. Browsers that can't draw 3D show the pictures in `files/steps`.

The Print page makes ready-arranged plates as 3MF files. `plate.js` builds them in the browser from the shapes in `files/mesh` and the layouts in `files/plates.js`. It zips them with fflate 0.8.2 (MIT licence), also in `files`.

Progress is kept in each builder's own browser.

## Credits and licence

Based on the mechanical puppet designs by Christopher Nolan, Nathan Crowley, and the production team who originally brought TARS to life. This is a fan-made project based on the character TARS from the film *Interstellar*.

- **Original:** miniaturized CAD by Charlie Diaz, [published on Hackster.io in 2023](https://www.hackster.io/charlesdiaz/how-to-build-your-own-replica-of-tars-from-interstellar-224833) and listed there as GPL3+.
- **First updates:** Andrew ([Daft Ninja](https://github.com/DaftNinja)) updated Charlie Diaz's STEP files and shared the work in the Hackster.io thread.
- **TARS-AI and [V1](https://github.com/TARS-AI-Community/TARS-AI/tree/V1/3d%20Printer%20Files/A.%20Required):** started by [pyrater](https://github.com/pyrater/TARS-AI) in December 2024 from those updated files, and later moved to the TARS-AI Community repository. Simplified legs by Manthis.
- **[V2](https://github.com/TARS-AI-Community/TARS-AI/tree/V2/3d%20Printer%20Files/A.%20Required):** contributors alexander-wang03, atomikspace, Autosuffisant, BiosUp, DaftNinja, holmesha, latishab, mossed1, mspierg, pyrater, sirbitsalot, URL42, xanomanox.
- **[V3](https://github.com/TARS-AI-Community/TARS-AI/tree/V3/3d%20Printer%20Files/A.%20Required):** the version V3.1 is built on. Contributors: everyone listed for V2, plus rob_67 and robottwo. Contains contributions by Charles-Olivier Dion (AtomikSpace).
- **V3.1:** redesigned hands, arms, shoulders and leg mounts by [Daft Ninja](https://github.com/DaftNinja).

The TARS-AI repository is published under CC BY-NC 4.0. See [ATTRIBUTION.md](../../ATTRIBUTION.md) and [DUAL-LICENSE.md](../../DUAL-LICENSE.md).
