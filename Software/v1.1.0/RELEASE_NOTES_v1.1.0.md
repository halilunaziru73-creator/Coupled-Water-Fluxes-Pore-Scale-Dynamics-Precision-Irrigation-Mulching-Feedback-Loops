## SWAFL Desktop 1.1.0

SWAFL (Soil Water, Atmosphere, Feedback and Layout workbench) is a soil-water and irrigation decision-support suite: coupled water fluxes, pore-scale dynamics, precision irrigation, mulching and feedback loops, with surface, drip, sprinkler and drainage design and a graphical workbench for the Daisy model (Daisy 7.1.14 is included).

### Download and start (Windows)

**Easiest:** download **SWAFL.exe** below and double-click it: a setup window installs SWAFL, puts the icon on the Desktop and in the Start menu, and starts it.

> **SWAFL.exe is coming soon.** The Windows installer will be added to this release shortly. Until then, use the zip below or the online workbench.

**Or from the zip:**

1. Download **SWAFL_Desktop.zip** below and unzip the whole folder (for example to your Desktop).
2. Open the folder `SWAFL_Desktop` and double-click **START_SWAFL.bat**.
3. Accept the licence agreement. The first start needs an internet connection: if Node.js is not on the computer, a portable copy (about 30 MB) is downloaded into the folder, and the program parts are installed. Later starts are quick and work offline.

Windows may show a SmartScreen warning because the app is not code-signed: click **More info**, then **Run anyway**.

macOS and Linux: run `START_SWAFL.command` (needs Node.js LTS).

No installation at all: the **online workbench** runs in the browser:
https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0
(Daisy itself runs only in the desktop app.)

### What is in this version

- Graphical Daisy workbench: guided nine-step path, prepared experiments and 43 ready combinations from the Daisy reference, process map, soil column, response curves and calibration, with Daisy bundled.
- Figures of an experiment for the paper, interaction maps, time series, efficiencies and budgets, and the figures of every Daisy process; every figure saved at 300 dpi with the numbers behind it.
- Surface, drip, sprinkler and drainage design connected to the daily soil-water model and the next irrigation.
- Library of 48 crops, deterministic and volumetric phenotyping.
- Field sketch and the field on the map (Sentinel-2 indices, satellite image analysis, water sources).
- Weather of your choice: built-in benchmark record, bundled Daisy stations, your own file, online weather of any place, DMI open data. Working date from 1980 to 2100.

### Latest improvements (November 2026)

- Faster everywhere: the simulation picture rests while a window covers it, figures are drawn in short slices, statistics run in background threads; Daisy runs use every core but one and the next run starts at once.
- Experiments: fertiliser by the soil nitrogen (manual 15.11) now runs correctly; new group of process figures; interaction map only when enough runs have results; the output files come after the figures.
- Experiments editor: the number of runs is exactly the number you type (the automatic raising is now an option); the My experiments row and the editor stay in step as you type; the editor sections open and close; "Save this experiment and go back to the list"; clear options (all things to change, the settings, the whole experiment) with Undo.
- Run it in VS Code: open the `SWAFL_Desktop` folder and press Ctrl+Shift+B (see `RUN_IN_VSCODE.md`).
- Sensor and trigger shows the whole year, January to December, and follows the working date.
- Irrigation designs: a clear banner (daily model and weather in use) and a simple-method check that agrees with the daily model.

### Files

- **SWAFL.exe**: the Windows installer of SWAFL 1.1.0 *(coming soon: it will be added here)*.
- **SWAFL_Desktop.zip**: the desktop application, version 1.1.0, with Daisy 7.1.14 for Windows.
- **SWAFL_Manual_v1.1.0.pdf**: the user manual.

### All changes in this version

The full list of major changes, grouped by folder, is in [CHANGELOG.md](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/CHANGELOG.md).

The source code is under the MIT licence (`LICENSE`); use of the program is under the End User Licence Agreement (`EULA.txt`).
