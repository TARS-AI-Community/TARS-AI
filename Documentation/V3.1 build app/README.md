# TARS V3.1 build companion

A step-by-step build app for TARS V3.1, a fork of [TARS-AI V3](https://github.com/TARS-AI-Community/TARS-AI/wiki/V3) with redesigned hands, arms, shoulders and leg mounts. V3.1 has not been merged into the official project yet.

GitHub only shows the code when you click `index.html` here. To use the app, download the repository as a zip, unzip it, and double-click `index.html` in this folder.

To host it, copy this folder to any static web host, such as GitHub Pages, and open `index.html`. It has no build step or server. You can also unzip the folder and double-click `index.html`; the 3D model works that way too. Keep the files together, and unzip before opening.

All steps, prints, parts, wiring, servo and fix text is in `data.js`. The page and 3D viewer are in `index.html` and `app.js`.

The 3D library is three.js 0.149 (MIT licence), included in `files`. Browsers that can't draw 3D show the pictures in `files/steps`.

The Print page makes ready-arranged plates as 3MF files. `plate.js` builds them in the browser from the shapes in `files/mesh` and the layouts in `files/plates.js`. It zips them with fflate 0.8.2 (MIT licence), also in `files`.

Progress is kept in each builder's own browser.

Contains contributions by Charles-Olivier Dion (AtomikSpace). Based on [TARS-AI V3](https://github.com/TARS-AI-Community/TARS-AI/wiki/V3) by AtomikSpace, licensed CC BY-NC 4.0. Credit the original. No commercial use.
