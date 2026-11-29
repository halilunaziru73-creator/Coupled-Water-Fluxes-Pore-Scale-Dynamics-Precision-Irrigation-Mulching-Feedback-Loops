# Changelog

Author: Naziru Halilu. This list records the major changes made to the repository, newest first. The full history of every change is in the [commit log](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/commits/main).

## Version 1.1.0 (20 October to 29 November 2026)

About 716 changes were made in this period. They are grouped below by folder and by part of the application.

### 1. SWAFL Desktop application (`Software/v1.1.0/SWAFL_Desktop`)

**Graphical Daisy workbench and process map**
- Graphical workbench for the Daisy model with Daisy 7.1.14 bundled for Windows: a guided nine-step path, prepared experiments and 43 ready combinations from the Daisy reference, the soil column, response curves and calibration.
- New Daisy process map: linked components, coloured zones for water, soil nitrogen and organic matter, and the crop, a groundwater cross-section, roots in the soil, and the SWAFL layers connected to the processes.
- The process map can run Daisy for any of the 75 SWAFL crops, using each crop's own characteristics. The crop is shared with the SWAFL layers both ways.
- Each component shows only the outputs Daisy wrote for it, read by name from the run's logs. Clicking a process opens its figures.
- The desktop app always runs Daisy itself. Runs made in advance are used only in the browser version.

**Experiments**
- Experiments editor: the number of runs is exactly the number typed (automatic raising is now an option). The My experiments row and the editor stay in step. Sections open and close. There is a "Save this experiment and go back to the list" button, and clear options (things to change, settings, whole experiment) with Undo.
- One place to run and save. "Run the ticked" starts the runs at once.
- Full statistical analysis of the runs: ANOVA table, checks, means with groups, simple effects, regression optimum and correlations.
- Journal-style figures: factor interactions, heat maps, range, ranked runs, trade-off, slope and share charts, time series of every ticked factor, and process figures. Every figure is saved at 300 dpi with the numbers behind it.
- Fertiliser by soil nitrogen (manual 15.11) now runs correctly. The interaction map appears only when enough runs have results, and the output files come after the figures.
- Results text written from the numbers of the runs; warnings when a design leaves values of a factor untested.
- Smooth running: logs read in the background, Daisy runs at lower priority and limited to the free cores and memory, non-blocking saving, a progress card with percentage and time left, and Stop ends Daisy at once.

**Layers and designs**
- New drainage design layer: Hooghoudt and Glover-Dumm spacing, pipes, control gate and ditch, with its own manual chapter.
- Drip layer: catalogue pressure-compensating drippers, GR pipes, working pressure, filtration, plant volume, run time and leaching checks.
- Irrigation designs (surface, drip, sprinkler, drainage) connected to the daily soil-water model and the next irrigation. A clear banner shows the daily model and weather in use, and the simple-method check agrees with the daily model.
- New layer: Volumetric phenotyping (P2), a virtual 3D scan of the plant with a six-step moving simulation and a season growth strip.
- Deterministic phenotyping and a library of 48 crops (75 named crops in the phenotyping box).
- Feedback loops: animated pore-scale sections, clickable graphs, and eight questions of the vadose zone computed for the selected soil.
- Trigger law and Sensor and trigger: speed of depletion for each soil, the year shown from January to December following the working date, and the Results panel reading the same sensor as the picture.
- Soil triangle: type your own sand, silt and clay mixture. Realistic soil pictures in the simulation engine.
- Field sketch with AutoCAD-style tools (draw, modify, snaps, ortho, layers, command line, DXF), pipe design handed to the irrigation designs, and the outline locked once its indices are computed.
- Field on the map: Sentinel-2 indices, satellite image analysis, water sources, and variable-rate irrigation zone by zone.
- Projections of the seasons over 10 and 20 years in the seasonal layers.

**Weather**
- Weather of your choice: the built-in benchmark record, bundled Daisy stations, your own file, online weather of any place (Open-Meteo), and DMI open data. Working dates from 1980 to 2100.
- Weather fetched online can be downloaded as .dwf, .dlf, CSV, TSV, Excel, JSON or one .zip.

**Speed and appearance**
- Faster start: the map and sketch tools load when first opened, the licence and weather question are asked once, and engine files load while the licence is read.
- The simulation picture rests while a window covers it, figures are drawn in short slices, statistics run in background threads, and a frame-rate and resolution governor helps slower computers.
- Formulas typeset in scientific notation in every design layer. Sharper layer pictures that always fit the window. Results written in the program's own font.
- Small screens show one pane at a time with a bottom bar.

**Installation and running**
- SWAFL.exe setup window: licence, folder and shortcuts, without administrator rights.
- End User Licence Agreement (`EULA.txt`) in the app, web version, installer and launchers. Source code under the MIT licence (`LICENSE`).
- Linux and macOS builds; safe mode; a compressed cached server.
- Run in VS Code: open the `SWAFL_Desktop` folder and press Ctrl+Shift+B (`RUN_IN_VSCODE.md`).
- Release workflows in `.github/workflows`: one click publishes a release with the zip, the manual and the notes.

### 2. Manual (`Software/v1.1.0/Manual`)
- The SWAFL 1.1.0 manual was rewritten so that every screen is documented. Each chapter holds all of its subject, and every figure has arrows.
- New chapters for the drainage layer, volumetric phenotyping, online weather and what is inside SWAFL.exe.
- The manual source is included as `SWAFL_Manual_source_v1.1.0.zip`.

### 3. Manuscripts (`Manuscripts`)
- Four papers set in journal format, with abstracts without numbers or equations, grouped lists of symbols, and data availability statements.
- New figures: the depletion trigger law, flux and controllability figures in Paper 4, and the mulch fate and regime figures in Paper 1. The Daisy process map figure in Paper 3 was re-captured from the current app.
- Supplements arranged by topic, with the author's equations derived line by line, and Supplementary 5 listing every language, library, tool and service.
- Workbook with the equations of the four papers as live Excel formulas connected to the run table.
- Reproducibility folder with plot data, intermediates and analysis scripts.

### 4. Textbook and presentation (`Manuscripts/pdf/Supplementary`)
- Textbook `Pore-Scale_Dynamics_Textbook.pdf`, rebuilt to 481 pages: three parts, including the Daisy process map in three chapters, worked examples laid out step by step, design examples in every chapter, and drawings without overlapping labels.
- Presentation `SWAFL_Presentation.pptx`: a 30-slide doctoral defence deck covering the four manuscripts, every SWAFL layer and the Daisy workbench, with real Daisy run figures and a scannable barcode.

### 5. Results and data (`Results`, `Data`)
- Figure catalogue with the derivation equations, symbols, Daisy output sources and screenshots (`Results/Figure_Derivation_Catalogue.pdf`).
- Data folder with derived-table derivations, system variables and documentation for the manuscripts.

### 6. Website and description page (`index.html`, `go`, `Software/v1.1.0/description.html`)
- Description page presenting SWAFL as a decision support system for the Daisy model, with the process map, the SWAFL layers, numbered references and the Daisy bibliography.
- Landing page for the presentation barcode (`go`): choose the workbench, manual, textbook, repository, data or releases.
- Newsletter form for release notices.
- README files updated, with one row of buttons and a single update notice.

## Version 1.0

The first version of SWAFL Desktop is kept in [`Software/Old_Version_1.0`](Software/Old_Version_1.0).
