# Coupled Water Fluxes and Pore Scale Dynamics under Joint Precision Irrigation and Evaporation Control Mulching: Mapping Non Linear Soil to Atmosphere Feedback Loops

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE) ![Python](https://img.shields.io/badge/Python-3.10%2B-blue) ![Simulations](https://img.shields.io/badge/Daisy%20runs-10%2C190-154378)

**Author:** Naziru Halilu

<p align="center">
  <a href="https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/releases/download/v1.1.0/SWAFL.exe">
    <img src="Software/download_swafl_exe.svg" width="100%" alt="Download SWAFL Desktop 1.1.0 for Windows: SWAFL.exe (138 MB)">
  </a>
</p>

<table>
  <tr><td align="center" width="50%"><a href="https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/releases/download/v1.1.0/SWAFL.exe"><img src="Software/badges/dl.svg" width="100%" alt="DOWNLOAD: SWAFL.exe for Windows"></a></td><td align="center" width="50%"><a href="https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/releases/tag/v1.1.0"><img src="Software/badges/rel.svg" width="100%" alt="RELEASE: SWAFL Desktop 1.1.0"></a></td></tr>
  <tr><td align="center" width="50%"><a href="CHANGELOG.md"><img src="Software/badges/chg.svg" width="100%" alt="WHAT'S NEW: Changelog of 1.1.0"></a></td><td align="center" width="50%"><a href="https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/description.html"><img src="Software/badges/desc.svg" width="100%" alt="DESCRIPTION: Read the full description"></a></td></tr>
  <tr><td align="center" width="50%"><a href="https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/raw/main/Software/v1.1.0/SWAFL_Desktop/docs/manual_v1.1.0/SWAFL_Manual_v1.1.0.pdf"><img src="Software/badges/man.svg" width="100%" alt="MANUAL: SWAFL manual (PDF)"></a></td><td align="center" width="50%"><a href="https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0"><img src="Software/badges/web.svg" width="100%" alt="ONLINE: SWAFL 1.1.0 workbench"></a></td></tr>
  <tr><td align="center" width="50%"><a href="https://doi.org/10.5281/zenodo.23043626"><img src="Software/badges/data.svg" width="100%" alt="DATA: Open on Zenodo"></a></td><td></td></tr>
</table>


## Abstract

Irrigation and evaporation-control mulching are usually tuned one soil at a time, and the water that a mulch or a lower evaporation rate "saves" is routinely counted as water gained. This project asks what is left of such a saving once the soil, the weather and the irrigation rule are allowed to act. It runs one process model, the [Daisy model](https://github.com/daisy-model) (version 7.1, developed at the University of Copenhagen), over a designed ensemble of **10,190 simulations**, ten soils and 17 experiments, extracts transferable rules from it, audits the water balance those rules rest on, and turns the result into an open, offline decision-support suite, **SWAFL Desktop**, in which every number leads to a numbered equation with a stated origin. The suite also contains a graphical workbench for Daisy itself, a bridge that brings Daisy output into the decision layers, tools for the real field (field sketch, Sentinel-2 indices, zone-by-zone irrigation), a library of 48 crops and a deterministic phenotyping layer.

## Novelty at a glance

The three journal versions, ordered from the most novel (Agricultural Water Management twice, SoftwareX once). Each one is set against the closest prior work in its own table of what was established before and what is new.

| Rank | Manuscript | What is new | Closest prior work |
|:-:|:--|:--|:--|
| **1** | [The Reach of Suction-Triggered Irrigation and the Marginal Fate of Irrigation Water](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Journal_versions/2_Agricultural_Water_Management_Paper4/Manuscript_The_Reach_of_Suction-Triggered_Irrigation_and_the_Marginal_Fate_of_Irrigation_Water.pdf)<br>*Agricultural Water Management*<br>[Supplementary S1](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Journal_versions/2_Agricultural_Water_Management_Paper4/Supplementary_Material_S1_Complete_Text.pdf) · [Data and analysis (zip)](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Journal_versions/2_Agricultural_Water_Management_Paper4/Data_and_analysis.zip) | A closed form from the van Genuchten and Mualem parameters gives the largest suction a crop can impose at a sensor, the **reach of a trigger**: triggers beyond it never fire and leave the crop rainfed, and it predicts held-out soils within a factor of 2.3. A reach-scaled trigger puts the irrigation responses of all soils on one axis. The **marginal fate of one irrigation millimetre** is 38 percent transpired and 16 percent drained, the rest evaporates; the drained share rises with the dose on a soil-independent scale of about 4 mm; overhead irrigation adds no transpiration. | Soil-specific sensor thresholds and FAO 56 depletion scheduling, which give no closed reach and no marginal fate |
| **2** | [Soil Hydraulic Memory and the Recoverability of Evaporation Savings and the Closure of the Water Balance](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Journal_versions/1_Agricultural_Water_Management_Paper1/Manuscript_Soil_Hydraulic_Memory_and_the_Recoverability_of_Evaporation_Savings_and_the_Closure_of_the_Water_Balance.pdf)<br>*Agricultural Water Management*<br>[Supplementary S1](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Journal_versions/1_Agricultural_Water_Management_Paper1/Supplementary_Material_S1_Complete_Text.pdf) · [Data and analysis (zip)](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Journal_versions/1_Agricultural_Water_Management_Paper1/Data_and_analysis.zip) | A soil and climate specific **recoverable share** of an evaporation saving, measured as a soil property (soil hydraulic memory); a **closure-first** invariant search with a permutation null that recovers the water balance and exposes an unclosed evaporative term; a map of which flux a compact law can emulate and which it cannot. | Soil moisture memory in land-atmosphere studies; equation discovery applied to model output without a closure audit |
| **3** | [SWAFL: An Open Desktop Application for Equation-Traceable Irrigation Scheduling and Design with a Graphical Interface to the Daisy Model](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Journal_versions/3_SoftwareX_SWAFL/Manuscript_SWAFL_An_Open_Desktop_Application_for_Equation-Traceable_Irrigation_Scheduling_and_Design_with_a_Graphical_Interface_to_the_Daisy_Model.pdf)<br>*SoftwareX*<br>[Supplementary S1](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Journal_versions/3_SoftwareX_SWAFL/Supplementary_Material_S1_Complete_Text.pdf) · [Data and analysis (zip)](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Journal_versions/3_SoftwareX_SWAFL/Data_and_analysis.zip) | A graphical workbench, open and traceable, that checks every Daisy design against a catalogue of what Daisy can vary and keeps an exact run budget; **two auditable rules** (every number leads to an equation with its origin, and a Daisy layer shows a Daisy result only from a Daisy run); procedures checked against published worked examples, with defects found and removed by that check, including a shared denitrification function found by comparison with 792 Daisy results; scenario sweeps fast enough for interactive use; the whole suite, with the Daisy program and the manual, in **one portable file that needs no installation and no network**. | CROPWAT-type calculators and hydraulic design sheets, which are separate and untraceable; Daisy run from text set-up files, with field, design, satellite and model tools as separate programs |

The full-length manuscripts, from which the journal articles were cut, are also in PDF: [Paper 1](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Paper1_Hydraulic_Memory_and_Water_Balance_Closure.pdf) · [Paper 2](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Paper2_Modeling_Soil_Water_Atmosphere_Irrigation.pdf) · [Paper 3](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Paper3_Soil_Water_Modelling_DSS_and_Daisy_User_Interface.pdf) · [Paper 4](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Paper4_Reach_of_a_Suction_Trigger_and_Fate_of_Irrigation.pdf).

**New in version 1.1.0 of the software.** Seasons projected 10 or 20 years beyond the simulated ones, with a stated warming and rainfall trend, in every seasonal layer, the dashboard and the yearly figure; pipes drawn in the field sketch (mainline, submain, lateral, valve, pump, filter, tank) with Hazen and Williams losses, speed checks and pump head, handed to the irrigation designs; a drip wetting pattern that follows the soil; a Daisy scenario designer that lists every irrigation system; a guide and a manual that say where every number comes from and how it was generated.

**Proof of the analysis.** Every paper is also an editable Word document, and each paper has one Python file that regenerates all of its figures from the archived ensemble: [`Data/Manuscript_Documents`](Data/Manuscript_Documents). A fifth, standalone supplement lists the languages, libraries, techniques and tools of the whole software ([`Supplementary5`](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/blob/main/Manuscripts/pdf/Supplementary/Supplementary5_Software_Languages_Libraries_Tools.pdf)).

## The problem

1. **A setting that works on one soil is reported without saying how much of the result is the management and how much is the soil.** A fixed suction trigger such as minus 300 cm means 84 percent of the available water depleted in a sand and 24 percent in a silty clay loam.
2. **An evaporation saving is not automatically a saving.** The saved water can stay in the root zone, where a crop can use it, or drain below it, where it cannot. No transferable soil property had been defined that says how much of an evaporation change is recoverable.
3. **Models that explain such results are rarely checked for closure.** Equation-discovery and machine-learning studies of process models seldom first ask whether the partitions they are given close the water balance, or recover a known answer before anything new is believed.
4. **Irrigation software seldom shows where its numbers come from.** The map, the satellite data, the crop-water calculator, the hydraulic design sheet and the simulation model are separate programs, none of which shows which relation produced a number or the range in which it holds.

## Contributions

| | Contribution | Evidence in this repository |
|---|---|---|
| **1** | **A soil independent irrigation trigger law.** Expressed as root-zone depletion instead of suction, irrigation and yield responses of ten soils collapse onto single curves (pooled R squared 0.48 to 0.75 for irrigation, 0.23 to 0.70 for yield). One depletion target (about 0.45 of the available water) becomes ten soil specific sensor suctions. | [`Results/00_Novel_Contributions`](Results/00_Novel_Contributions), [`Results/07_Derived_Data_Tables`](Results/07_Derived_Data_Tables); layer [Trigger law](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0&layer=n1) |
| **2** | **Where mulch-saved evaporation goes.** A closed four-way partition (irrigation saved, extra transpiration, extra drainage, residual) shows about 60 percent becoming less irrigation in dry years and about 63 percent becoming extra drainage in wet years, with the crossover near 1.2 times the baseline rainfall. | [`Results/00_Novel_Contributions`](Results/00_Novel_Contributions); layer [Fate of saved water](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0&layer=n2) |
| **3** | **A regime map of evaporation against drainage** and the non-additive share of the climate and mulch interaction, up to 15 percent of irrigation at the climate extremes. | [`Results/00_Novel_Contributions`](Results/00_Novel_Contributions); layer [Regime map](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0&layer=n3) |
| **4** | **Soil hydraulic memory.** The recoverable share of an evaporation saving is defined and measured as a soil property. The memory fate of antecedent storage, estimated from initial moisture alone, predicts the loss fate of evaporation changes across soils and experiments, and a rate-competition law with one fitted parameter (saturated conductivity against a withdrawal rate) explains the ordering for soils held out of the fit. Nitrogen supply, used as a negative control, has no effect. Every formulation tried is kept in a hypothesis register, failures included. | [`Manuscripts/pdf`](Manuscripts/pdf), [`Manuscripts/results`](Manuscripts/results) |
| **5** | **Closure auditing before interpretable machine learning.** A blind linear-invariant search must first recover the water balance, with a permutation null; every partition used as a target is audited for closure. The audit exposes an unattributed evaporative flux that is a substantial share of evapotranspiration and two experiments in which stored water does not close. A three-term law matches gradient boosting on withheld experiments and soils, while drainage resists both. The protocol is given as rules for other process models. The audit is joined to the memory result: judged against the reported soil evaporation instead of the closed non-transpiration term, the drainage share of an evaporation change differs by more than 0.1 in six of ten soils and changes sign in two. | [`Manuscripts/pdf`](Manuscripts/pdf), [`Manuscripts/reproducibility/analysis`](Manuscripts/reproducibility/analysis), [`Manuscripts/results/p1_audit_link.json`](Manuscripts/results/p1_audit_link.json) |
| **6** | **A traceable, offline decision-support suite.** 22 decision layers in nine groups, three computing engines (a meta-model of the 10,190 runs, a daily 40-layer water balance, closed-form design modules for surface, drip and sprinkler systems) and one project shared by all layers. About 470 numbered equations carry a label of origin (literature, data-driven or engineered). | [`Software/v1.1.0`](Software/v1.1.0); [the manual](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/raw/main/Software/v1.1.0/SWAFL_Desktop/docs/manual_v1.1.0/SWAFL_Manual_v1.1.0.pdf) |
| **7** | **A graphical workbench for Daisy.** A guided path of nine steps, 17 prepared experiments with compact designs and run-time estimates, 69 factors, a process map (14 processes, 76 components), a soil-column solver (Richards equation, van Genuchten and Mualem hydraulics, Feddes uptake), response curves and a calibration tool (sequential, CMA-ES, Bayesian), usable before Daisy is started. Daisy 7.1.14 is bundled for Windows. A planner turns a request in plain words into a design that is checked against the catalogue of what Daisy can vary (offline reader, or an online assistant whose answer cannot add a factor or a value outside the catalogue); the choices are tied to the sections of the Daisy reference manual (107 chapters, 999 sections); every figure carries a citation of its weather, soil and run, and the files Daisy wrote are kept unchanged. | menu Daisy of the [online workbench](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0); [the manual](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/raw/main/Software/v1.1.0/SWAFL_Desktop/docs/manual_v1.1.0/SWAFL_Manual_v1.1.0.pdf) [`Manuscripts/reproducibility/p456/p7_planner_checks.js`](Manuscripts/reproducibility/p456/p7_planner_checks.js) |
| **8** | **A bridge from Daisy to the decision layers with one rule of origin:** a Daisy layer shows only a Daisy run made in the workbench, and otherwise says there is none. Log parsers, a decision table, a chemical budget tested for closure, a mapping of eight of the ten soils to Daisy soils (two flagged as unmapped) and a return path for the project weather. | layers [Daisy decision table](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0&layer=dsum), [Fate of a chemical](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0&layer=chem) |
| **9** | **Tools for the real field.** Field sketch, Sentinel-2 indices (NDVI, EVI, SAVI, NDRE, NDWI), image analysis of the satellite photograph, water sources, terrain and soil from open data, management zones, zone-by-zone variable-rate irrigation, gully and soil-loss risk, field report and prescription files. Each online service falls back to simulated data and the program says what it used. | field tools of the toolbar; [the manual](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/raw/main/Software/v1.1.0/SWAFL_Desktop/docs/manual_v1.1.0/SWAFL_Manual_v1.1.0.pdf) |
| **10** | **A library of 75 crops** (refined with the FAO-56 edition of 2025), each coefficient with a stated source, and daily crop coefficient curves. | layer [Crop water requirement](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0&layer=crop) |
| **11** | **Deterministic virtual phenotyping.** One plant of a chosen crop and genotype grows in the soil, weather and management of the project, well watered and under drought, with no random numbers. Repeated runs are identical and the soil water balance closes to 4e-5 mm. | layer [Deterministic phenotyping](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0&layer=dph) |
| **11b** | **Volumetric phenotyping.** A virtual 3D scanner (six calibration spheres and a turning camera) scans the plant of the layer above, joins the views by self-registration and ICP, and measures height, crown, canopy volume, leaf area and leaf count against the model, after Wang et al. (2025) and Zhu et al. (2018). It follows the soil, weather, mulch and irrigation of the project. | layer [Volumetric phenotyping](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0&layer=vph) |
| **12** | **Verification that can be repeated.** Every test has a script, one command regenerates every reported number and figure, and each limit is stated. | [`Manuscripts/reproducibility`](Manuscripts/reproducibility) |

### What this adds beyond the closest prior work

| Contribution | Closest existing work | What this repository adds |
|---|---|---|
| Soil independent trigger law | FAO 56 depletion scheduling (Allen et al., 1998); depletion to matric potential tables; sensor studies with soil specific thresholds | The quantified cross-soil collapse in a Richards equation model and the resulting per soil sensor suction table |
| Fate of mulch-saved evaporation | Balwinder-Singh et al. (2011), saved water mostly went to transpiration in field wheat; HYDRUS-2D mulch studies | A closed four-way partition across a continuous rainfall gradient, the redirection from irrigation saving to drainage located near rain scale 1.2, and its link to nitrate leaching |
| Evaporation and drainage regime map | The Budyko framework; Sobol type interaction analyses | The evaporation equals drainage boundary located jointly across a climate and a management axis, with the non-additive share quantified |
| Hydraulic memory | Soil moisture memory in land-atmosphere studies (Koster et al.) | A measurable, transferable soil property for the recoverable share of an evaporation change, with a one-parameter law and a negative control |
| Closure-first discovery protocol | Equation discovery and symbolic regression applied to model output | Recovery of a known balance, a permutation null and a closure audit before any discovered relation is believed |
| Traceable decision support | FAO-56 calculators, CROPWAT-type tools, hydraulic design sheets | One offline project in which each output leads to a numbered, origin-labelled equation, tested against independent references |

## Key results

| Result | Value |
|---|---|
| Controllability of drainage by management vs plant available water | Spearman rho +0.79 to +0.95 across ten soils; soil structure the only lever that works the other way (rho minus 0.58) |
| Same trigger, different soils | minus 300 cm = 84 percent depletion in sand, 24 percent in silty clay loam |
| Warming and rain | +1 degree C about +46 mm/yr irrigation and +57 mm/yr evapotranspiration; +1 percent rain about minus 3.0 mm/yr irrigation |
| Irrigation, drainage, nitrate | each mm of irrigation about 0.21 mm more drainage; each mm of drainage about 1.06 kg N/ha more nitrate leached |
| Pareto set | 170 runs optimal for irrigation efficiency, drainage fraction and nitrogen leaching fraction |
| Design modules | reproduce FAO-45 and textbook worked examples within 3 percent (median error 0.08 percent for the surface procedure) |
| Meta-model | ranks held-out scenarios, Spearman 0.64 to 0.97; 10^5 scenarios in about 2 s |
| Daily model | conserves mass to 0.1 percent of inflow (median) |
| Software tests | all 22 layers open and run without a script error; Daisy parts tested against independent solvers and 792 stored Daisy outputs, which exposed and corrected one defect |
| Phenotyping | repeated runs identical; drought pulse cuts grain mass by 14 to 42 percent across seven genotypes |

## Scope and honesty

* The pore network is represented through hydraulic proxies in a one-dimensional matrix-flow model, so the findings about hydraulic memory and closure are mechanistic hypotheses; confirmation needs measured drainage under controlled evaporation.
* **No field measurement is used and no field validation is claimed.** Verification is against worked examples, held-out simulations, independent solvers and stored model output.
* Daisy could not be run end to end in the environment where the 1.1.0 checks were made; the satellite and open-data services were exercised on test data only; the Windows installer was not tested there.
* The phenotyping constants are typical editable values, not data of an experiment.

## Software

**SWAFL** (Soil Water, Atmosphere, Feedback and Layout) is an open-source desktop and browser workbench: Layers on the left, Properties on the right, a Dashboard of results beside the drawing. It works offline; open data are used when a connection exists.

<p align="center"><img src="Software/v1.1.0/SWAFL_Desktop/docs/swafl_pf_view_110.png" alt="SWAFL Desktop 1.1.0: Daisy soil water suction (pF) over depth and time, 2009 to 2026" width="900"></p>

| Group | Layers |
|---|---|
| Irrigation design | surface, drip and sprinkler design with layouts, pipe network, pump, hydraulic grade line, design checks and schedule |
| Irrigation control | sensor and trigger; trigger law |
| Mulch and evaporation | mulch against bare soil; mulch control; evaporation; fate of saved water; regime map |
| Soil structure and tillage | tillage and structure; soil hydraulic drivers; root structure |
| Deterministic phenotyping | virtual plant under well-watered and drought treatments |
| Volumetric phenotyping | virtual 3D scan of that plant: volume, crown, leaves, height |
| Field water balance | field balance; soil, plant and air; profile evolution |
| Seasonal data | reliability over 20 seasons; full water balance; nitrogen budget |
| Crops | crop water requirement (75 crops) |
| Feedback loops | seven soil-atmosphere feedback loops |
| Daisy output | decision table; fate of a chemical (shown only for live Daisy runs) |

**Working date and weather (many options, not one record).** Weather is chosen in the software from five sources: the built-in benchmark record, the bundled Daisy stations, the user's own file, online weather of any place, and DMI open data. The archived 10,190 runs used Taastrup 1980 to 1999 only so that the experiments are comparable. The user sets the date: any day from 1980 to 2100 can be typed in the toolbar, and the whole workbench (crop water need, irrigation dates, dashboard) follows it. The built-in benchmark record covers 1980 to 1999 as recorded weather; 2000 to 2100 is projected from a chosen baseline year (typical, dry, wet or a specific year). Projections are simulations, not forecasts. The user can also bring their own weather: import a file (CSV, Excel, DWF, DLF or DAI) or fetch the weather of any location online, and the choice carries into every layer and into Daisy runs. For comparison and testing there is a wide range of benchmark weather: the built-in Taastrup record (Denmark, 1965 to 2000) and Daisy sample stations in Denmark (Taastrup, Foulum, Jyndevad), Italy (Bologna), Poland (Jadwisin), Slovakia (Bratislava) and the Czech Republic (Valecov).

**Also in the workbench.** A **Daisy workbench** with a single process map of every component (open any component to see its settings, results and figures), experiments on the built-in, bundled, online or own weather over the full year range, and publication-style figures; a **Field sketch to design** window (corners, water source, inlet, CAD tools; grid and snap switches, save and open, import of KML, GeoJSON or CSV outlines, export to PNG, DXF or CSV, automatic restore of the last sketch) with a manual page for every step; a **Field on the map** window with satellite indices; touch-friendly scrolling and controls; and a one-file Windows installer (**SWAFL.exe**, no administrator rights needed) with a licence page, a choice of folder and a start-up splash. A notice appears in the desktop app when a newer version is published.

**Documentation.** The manual documents every control, screen and equation of the release, with labelled screenshots, and the equation ledger with its provenance labels.

## Download the software (Windows)

**Windows app:** the 1.1.0 app is run from source or from the online workbench (see below).

> Windows may show a SmartScreen warning because the app is not code-signed: click **More info**, then **Run anyway**.

**Prefer to build it yourself?** Use the options below.

**Option A - one paste in VS Code** (needs [Node.js LTS](https://nodejs.org) and [Git](https://git-scm.com); restart VS Code after installing them). Open `Terminal -> New Terminal` and paste:

```
git clone https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops.git
cd Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops\Software\v1.1.0\SWAFL_Desktop
npm.cmd install
npm.cmd run get-app
```

It downloads the app, builds `SWAFL.exe`, puts it on your Desktop and starts it. Next time just double-click **SWAFL** on the Desktop. Use `npm.cmd` (not `npm`) so PowerShell never blocks it. To update later: `git pull` in the `Software\v1.1.0\SWAFL_Desktop` folder, then `npm.cmd run get-app`.

**Option B - download the zip:** [SWAFL_Desktop.zip](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/raw/main/Software/v1.1.0/SWAFL_Desktop.zip). Extract it, open the inner `SWAFL_Desktop` folder (the one that contains `package.json`) in VS Code and run `npm.cmd install` then `npm.cmd run get-app`.

**Nothing to install - open the full SWAFL workbench online:** [https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Software/v1.1.0/SWAFL_Desktop/app/index.html?v=1.1.0) (works in any browser, no server, no Node). Or the [SWAFL web explorer](https://halilunaziru73-creator.github.io/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/Results/04_Interactive_Charts/10_SWAFL_Fused_Explorer.html).



## Study design

The [Daisy model](https://github.com/daisy-model) (Daisy 7.1, developed at the University of Copenhagen) is a one-dimensional, Richards-equation soil-plant-atmosphere model with van Genuchten and Mualem hydraulics and the WEPP dynamic structure model for tillage and consolidation. Ten soils from sand to silty clay loam (USDA texture, Ap and Bt horizons) were simulated under two weather records: Taastrup, Denmark, 1980 to 1999, and Bologna, Italy, 1994 to 2005 (the Mediterranean nitrogen and water experiment).

**10,190 simulations across 17 experiments (E0 to E16):**

| Experiment | Name | Runs | What was varied |
|---|---|---:|---|
| E0 | Baselines | 10 | Rainfed baseline, one run per soil |
| E1 | Dose | 200 | Irrigation dose x duration, all soils |
| E2 | Trigger pressure | 200 | Irrigation trigger suction, all soils |
| E3 | Sensor depth | 200 | Soil moisture sensor installation depth |
| E4 | Methods | 100 | Irrigation method (overhead, surface, drip at three depths) |
| E5 | SHP dynamics | 300 | Tillage system x structural consolidation rate |
| E6 | Mediterranean pollution | 210 | N rate x water strategy, Bologna climate |
| E7 | Mulching | 200 | Mulch vapour flux factor x interception capacity |
| E8 | Rain intensity, moisture | 1,000 | Rain intensity x initial soil moisture |
| E9 | Soil moisture, rain | 1,000 | Initial suction x rain scale x soil |
| E10 | Amount, timing, soil | 1,000 | Irrigation amount per event x timing window x soil |
| E11 | Temperature, evaporation, rain | 1,000 | Temperature shift x soil evaporation factor x rain scale |
| E12 | Sensor, trigger, rain | 1,000 | Sensor depth x trigger x rain scale |
| E13 | N, water, soil | 1,000 | N rate x water strategy x soil |
| E14 | Mulch, rain | 1,000 | Mulch vapour flux factor x interception capacity x rain scale |
| E15 | Method, depth, amount | 1,000 | Irrigation method x rooting depth x amount |
| E16 | Edge cases | 770 | 77 stress tested factorial edge cases per soil |


## Reproducibility

`Manuscripts/reproducibility` is a self-contained package: pinned software versions, fixed random seeds, SHA-256 checksums, and one command (`bash run_all.sh`) that regenerates every result and figure from the archived ensemble and compares each value with the archived result and with the headline numbers printed in the manuscripts. Each table and figure names its script. The complete outputs of all 10,190 runs are archived on [Zenodo](https://doi.org/10.5281/zenodo.23043626).

## Repository map

| Folder | Contents |
|---|---|
| [`Data`](Data) | the Zenodo link, the raw run table (`daisy_ensemble.csv.gz`, 10,190 runs), the summary of every experiment and a linked list of every data file |
| [`Software`](Software) | SWAFL Desktop 1.1.0 (source, manual, zip) and the archived version 1.0 |
| [`Manuscripts`](Manuscripts) | three journal versions and four full-length manuscripts (PDF and LaTeX source), their supplements (five with the software stack), figures, numeric results, graphical abstracts and the reproducibility package |
| [`Data/Manuscript_Documents`](Data/Manuscript_Documents) | each manuscript as an editable Word document, with one Python file that regenerates all of its figures (the proof of the data analysis) |
| `Results/00_Key_Synthesis_Figure`, `00_Novel_Contributions` | the integrating figure and the three synthesis figures (trigger law, fate of saved evaporation, regime map) |
| `Results/01_Charts_50`, `02_Additional_Figures` | 50 charts in eight themes and the additional figures (texture triangle, pore domains, PCA, random forest, validation) |
| `Results/03_Excel_Analysis` | `Results_Analysis.xlsx`, all runs with analysis sheets, live formulas and native charts |
| `Results/04_Interactive_Charts`, `05_Videos`, `06_3D_Project` | interactive pages, animations and a 3D model of the system |
| `Results/07_Derived_Data_Tables`, `08_Scripts` | effect sizes, elasticities, Pareto runs, trigger tables and the scripts that derive them |
| `Results/Figure_Catalogue.csv` | title, caption and data source of every figure |

## Symbol and abbreviation key

| Symbol | Meaning |
|---|---|
| IE | Irrigation efficiency: yield (kg dry matter) per cubic metre of irrigation applied |
| IWUE | Irrigation water use efficiency: yield per cubic metre of total water (rain plus irrigation) |
| DPF | Deep percolation fraction: drainage below 1 m as a fraction of total water input |
| NLF | Nitrogen leaching fraction: nitrogen leached as a fraction of nitrogen applied |
| PFPn | Partial factor productivity of nitrogen: yield per kg of nitrogen applied |
| TAW | Total available water: plant available water capacity in 0 to 100 cm, field capacity minus wilting point |
| f | Root zone depletion fraction: share of TAW already used, 0 = full, 1 = at wilting point |
| h | Soil water pressure head (suction), cm; negative by convention, reported here as magnitude |
| pF | log10 of suction in cm; pF 2 is approximately field capacity, pF 4.2 is approximately wilting point |
| Ksat | Saturated hydraulic conductivity |
| K(Se), K(h) | Unsaturated hydraulic conductivity as a function of effective saturation or suction |
| vff | Mulch vapour flux factor: 1 = no mulch, lower values = stronger evaporation suppression |
| cap | Mulch or litter layer interception capacity, mm |
| Ep, EpFactor | Soil evaporation factor: multiplier on potential soil evaporation |
| trig | Irrigation trigger: the suction or depletion value that starts an irrigation event |
| E0 to E16 | Experiment identifiers; see the experiment table above |
| rho | Spearman rank correlation coefficient |
| R squared | Coefficient of determination |
| N1, N2, N3 | The three novel synthesis figures (trigger law, fate of saved evaporation, feedback regime map) |


## Note on scale

Daisy is a Darcy-scale model. The pore-scale dynamics discussed here are represented through validated proxies derived from the van Genuchten to Mualem parameters (pore-size distribution from n and alpha, unsaturated conductivity K(Se), dynamic bulk density from the WEPP structure model), not through a resolved pore network.

## Viewing

Figures are PNG (220 dpi). Interactive pages work offline; keep `plotly.min.js` in the same folder, or open them online through GitHub Pages.

## Results and decisions deduced from the 10,190 simulations: figure by figure

Every figure below is computed from the 10,190 Daisy simulations ([`Data`](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/tree/main/Data): the raw run table and the Zenodo archive) and stored with its script, derived tables and caption in [`Results`](https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops/tree/main/Results). Each entry gives what the figure shows, the mechanism behind the pattern, and the decision that can be deduced from it (a trigger setting, a mulch expectation, a regime to avoid). The four figures in **New Synthesis** and the key synthesis figure additionally give the supporting literature and argue explicitly for what is new about the approach; treat the novelty claims as offered, not as checked exhaustively against the literature (see the caveats in each entry).

<details><summary><b>Key Synthesis Figure (00_Key_Synthesis_Figure)</b></summary>


**Figure 1. Soil pore structure gates management controllability**

![Soil pore structure gates management controllability](Results/00_Key_Synthesis_Figure/Soil_pore_structure_gates_management_controllability.png)

*Controllability of yield, IE, drainage and N-leaching fractions by seven management levers across ten soils, and its rank correlation with plant-available water.* (data: E1-E7)

**Why this happens.** Controllability here means how much an outcome moves when a lever is changed, as a percentage of its own median. A lever can only move drainage if the soil has somewhere to put the water it withholds or releases: on a soil with a large plant-available water capacity (TAW), delaying or advancing irrigation changes how much water is stored in the root zone versus lost below it, so the trigger, dose, method and N/water pathway all show strong positive rank correlation with TAW (ρ = +0.79 to +0.95, panel e). On coarse sand, water passes through the profile in days regardless of when or how it is applied, so those same levers barely move drainage at all (panel f): the soil's pore network sets an upper bound on what management can achieve before any lever is even considered. Soil structure is the one exception, and it runs the opposite way (ρ = −0.58): it is the only lever that changes the pore network itself rather than working within it, so it matters most exactly where the other levers matter least, on coarse soils with little water-holding capacity to begin with. Yield and irrigation efficiency follow the reverse logic: they are most controllable on the driest, lowest-TAW soils, because a small change in water supply or evaporative demand there is a large fraction of what the crop has to work with.

<details><summary><b>Idea and literature</b></summary>

This follows directly from unsaturated flow theory: Miller and Miller's (1956) similar-media scaling and the van Genuchten (1980)/Mualem (1976) hydraulic functions used throughout this study both predict that a soil's characteristic pore-size distribution sets its retention and conductivity behaviour, and therefore how it responds to any external forcing. Irrigation scheduling research has long shown, soil by soil, that coarse soils need more frequent, smaller applications (the logic behind FAO-56's management-allowed-depletion approach, Allen et al., 1998) and that structural degradation reduces infiltration and available water capacity (captured here through the WEPP dynamic structure model, Flanagan and Nearing, 1995). What is usually shown, however, is that management effect sizes differ by soil. This figure instead asks a comparative question directly: for a fixed outcome, which lever dominates, on which soil, and does the ranking itself change with soil physical properties. Reducing seven experiments and ten soils to one soil × lever controllability map with a single explanatory variable (TAW) asks a comparative question that related work, which has looked at single-lever sensitivity per soil, has not directly asked: which lever dominates, on which soil, and does the ranking itself change with soil physical properties.

</details>


</details>

<details open><summary><b>New Synthesis Figures (00_Novel_Contributions)</b></summary>


The three results argued for in full under "Contributions relative to existing work" near the top of this README, the soil independent trigger law, the closed water balance account of saved evaporation, and the feedback regime map, each with a figure below.

<a id="fig-trigger-law"></a>

**Figure 2. Soil-independent trigger law (data collapse)**

![Soil-independent trigger law (data collapse)](Results/00_Novel_Contributions/N1_Depletion_trigger_law.png)

*E2 (10 soils × 20 triggers): relative irrigation and yield collapse onto single curves when the trigger is expressed as root-zone depletion f instead of suction; f* = 5 % yield-loss threshold and the soil-specific suction triggers that achieve it.* (data: E2 + soil hydraulics)

**Why this happens.** A suction-based trigger (e.g. −300 cm) is a single number, but the same tension corresponds to a very different fraction of available water depending on the retention curve: in sand, −300 cm is already 84 % depletion (h* = −143 cm gets you to 5 % yield loss); in silty clay loam, the same −300 cm is only 24 % depletion (h* = −729 cm). This is exactly why the conventional plot (panel a, trigger in suction) scatters across soils, R² = 0.48, because the x-axis is not measuring the same underlying quantity in every soil. Root-zone depletion f, the fraction of plant-available water already used, is that same-footing quantity: it is defined relative to each soil's own field capacity and wilting point, so a given f means the same amount of remaining accessible water regardless of texture. Re-expressing the trigger this way collapses the irrigation curves onto one line (panel b, R² = 0.75) and the yield curves even more tightly (panel c, R² = 0.70 vs 0.23 in suction), because yield loss begins once the crop has used a soil-independent share of what it can extract, not once suction crosses a soil-specific number.

<details><summary><b>Idea and literature</b></summary>

This is the same physical idea behind FAO-56 management-allowed depletion (Allen et al., 1998), which already recommends scheduling by depletion fraction rather than by a fixed tension, and behind Miller and Miller (1956) similar-media scaling, which formalises why two soils with different pore-size distributions require different absolute suctions to reach comparable relative water status. What this figure adds is a direct, data-driven test of that idea across ten simulated soils and twenty trigger settings from one consistent model run: it shows the R² gain from switching variables explicitly (0.48 → 0.75, 0.23 → 0.70) rather than assuming depletion is the better variable, and it turns the collapse into an operational table (panel d) of the suction each soil's sensor should actually be set to in order to reach the same 5 %-yield-loss depletion point. The underlying concept, schedule by depletion rather than by tension, is established practice; the contribution here is the demonstration across ten soils and the resulting soil-specific suction table, not the invention of the depletion concept itself.

</details>

<a id="fig-mulch-water-balance"></a>

**Figure 3. Fate of water saved by mulching**

![Fate of water saved by mulching](Results/00_Novel_Contributions/N2_Fate_of_saved_evaporation.png)

*E14: total evaporation saved (soil + canopy + mulch layer) partitioned by water balance into reduced irrigation, extra transpiration, extra drainage and residual, vs mulch strength and rain; with the resulting change in N leaching.* (data: E14)

**Why this happens.** Mulch reduces the vapour-flux factor at the soil surface, so soil evaporation falls by a physically fixed amount for a given mulch strength, but where that saved water goes afterwards is decided by the water balance, not by the mulch itself. In a dry year (rain ×0.6), the crop is water-limited and the profile has spare storage capacity, so most of the saved water (about 60 % of ≈87 mm) is redirected into less irrigation being applied, with the rest going to extra transpiration. In a wet year (rain ×1.4), the profile is already close to field capacity, so it cannot absorb more; instead of reducing irrigation, the saved water simply adds to the surplus that drains below 1 m (63 % of ≈130 mm, panel c). The crossover between these two regimes, drainage overtaking irrigation-saving as the dominant fate, sits near rain ×1.2 (panel d). Nitrate leaching keeps falling at every rain level because less evaporation always means somewhat less concentrated soil water, but the size of the benefit shrinks in wet years because the extra drainage carries part of that nitrate straight out of the root zone, offsetting the gain from applying less fertiliser-linked irrigation.

<details><summary><b>Idea and literature</b></summary>

Mulch's effect on evaporation is well established (surface residue and plastic mulch studies going back decades consistently report reduced soil evaporation and water savings, broadly summarised in agronomy and soil-physics reviews of mulching). What is less commonly quantified is a full water-balance accounting of the saved evaporation itself: most mulch studies report the evaporation reduction or the resulting yield/water-use benefit, not a four-way partition (irrigation saved, extra transpiration, extra drainage, residual) tracked across a rainfall gradient with a closed balance (residual ≤ 6 %) and linked through to the nitrate consequence. That closed-balance, rainfall-conditioned partition, and the explicit statement that mulch's practical benefit changes character (and shrinks) as climate gets wetter, is the synthesis offered here.

</details>

<a id="fig-regime-map"></a>

**Figure 4. Feedback regime map and non-additivity**

![Feedback regime map and non-additivity](Results/00_Novel_Contributions/N3_Feedback_regime_map.png)

*Loss-pathway index (evaporation vs drainage dominance) across climate (E11) and mulch-management (E14) planes, with the regime boundary E = D, irrigation contours, and maps of where drivers interact non-additively.* (data: E11, E14)

**Why this happens.** Evaporation and drainage are two competing exits for the same water: evaporation is atmosphere-driven and acts at the surface, drainage is gravity-driven and acts once the profile is full. Which one dominates is therefore a balance, not a fixed property of the system. Hotter, drier conditions and less surface cover push the balance toward evaporation (brown region, panels a-b) because atmospheric demand is high and there is little surplus water to drain; wetter conditions and stronger mulch push it toward drainage (green region) because evaporation is suppressed exactly where there is already more water than the profile can hold. The black contour in each panel marks the line where the two losses are equal, so its position and slope summarise, in one line, how climate and management jointly decide the dominant loss pathway. The non-additive maps (panels c-d) show something distinct: because both drivers act on the same soil-water store rather than on independent pools, their combined effect is not the sum of their individual effects. The interaction is largest at the hot/dry and cold/dry extremes (up to 15 % of irrigation), precisely where the store is smallest and therefore most sensitive to how two drivers compete for it at once.

<details><summary><b>Idea and literature</b></summary>

Partitioning evapotranspiration and drainage as competing water-balance terms is standard practice (e.g. FAO-56 soil water balance, Allen et al., 1998); what is not standard is mapping the regime boundary between them as an explicit function of two drivers at once (climate in panel a, management in panel b) and separately quantifying non-additivity, the part of the combined response that a single-factor sensitivity analysis would miss entirely. Sensitivity-analysis methods that decompose variance into main effects and interactions (in the spirit of Sobol'/ANOVA-type decompositions, applied here in Fig. 67) are established; this figure applies that logic specifically to locate where the evaporation/drainage regime boundary sits and where interactions are largest.

</details>


</details>

### 50 Charts in 8 Themes (01_Charts_50)

<details><summary><b>A. System, Forcing and Baseline</b></summary>


**Figure 5. Feedback loops with data-derived effect sizes**

![Feedback loops with data-derived effect sizes](Results/01_Charts_50/A_System_Forcing_Baseline/01_Feedback_loop_diagram.png)

*Causal-loop diagram; arrow labels are regression slopes from E11, E14, E12, E1/E10 and E13.* (data: E1,E10-E14)

**What it shows and why.** Every arrow is a regression slope taken from the simulations, so the diagram is a quantified map of how the system reinforces or damps itself. Warmer air raises atmospheric demand, which increases evaporation and transpiration (+57 mm ET per °C) and dries the root zone, so the irrigation controller applies more water (+46 mm per °C). This is a balancing loop (B1): irrigation restores soil water, which feeds back on evaporation. Rain works in the opposite direction (−3.0 mm irrigation per +1 % rain), and a drier sensor threshold reduces irrigation (about 9 mm less per 100 cm). Downstream, every mm of irrigation adds 0.21 mm of drainage, and every mm of drainage carries 1.06 kg N out of the root zone. Mulch closes a second loop by lowering the evaporative demand on the topsoil (+9.8 mm soil evaporation per +0.1 in vapour-flux factor).

**Figure 6. Experiment design matrix**

![Experiment design matrix](Results/01_Charts_50/A_System_Forcing_Baseline/02_Experiment_design_matrix.png)

*Number of levels of each factor per experiment (from the run names) and the number of simulations; red = runs excluded for solver failure.* (data: All)

**What it shows and why.** This is the map of the whole study. Each row is an experiment and each column a factor; the number in a cell is how many levels of that factor were varied, and the bars on the right give the number of simulations per experiment (10,190 in total). Red marks the 149 runs flagged as solver failures, which are excluded everywhere. No single experiment varies everything, but soil, rain, trigger and sensor depth recur across experiments, which is what lets later figures compare management levers on common ground and explains why the synthesis figures pool E1-E7 or E10-E16 rather than a single experiment.

**Figure 7. Climate forcing**

![Climate forcing](Results/01_Charts_50/A_System_Forcing_Baseline/03_Climate_forcing.png)

*Annual rain, reference ET and temperature for the two climates used (Taastrup: E0 to E5, E7 to E16; Bologna: E6).* (data: Weather files, E0)

**What it shows and why.** Weather drives everything downstream. Taastrup is a temperate site where annual rain (roughly 300-650 mm) is well below reference evapotranspiration (about 800-900 mm after the ×0.7 course correction and +2 °C), giving a mean aridity ET₀/P of 1.97, so the crop is water-limited in most years and irrigation matters. Bologna is warmer with a lower aridity index (1.38) but much larger year-to-year swings in rain, which is why it is used as the Mediterranean nitrogen-and-water case (E6). What makes irrigation useful is the mismatch in timing between when rain falls and when the crop needs water, not the annual totals alone.

**Figure 8. Rainfed yields per year and soil**

![Rainfed yields per year and soil](Results/01_Charts_50/A_System_Forcing_Baseline/04_Rainfed_yields_all_years.png)

*Harvest-by-harvest yields from the E0 baselines (re-run for per-year output; matches the user's runs within 0.4 %).* (data: E0)

**What it shows and why.** Rainfed yield follows water availability. Dry years (the dips around 1985, 1990 and 1995) depress every soil, while wet years lift them, and the alternation of spring barley, winter barley, winter rape and winter wheat adds a crop-specific pattern. The sandy soils yield least and vary most, because their small plant-available water capacity means the crop runs out of stored water within a few dry weeks, whereas loams and silty soils buffer the same weather. This year-to-year spread is the baseline against which every irrigation benefit in later figures is measured.

**Figure 9. Rainfed water balance per soil**

![Rainfed water balance per soil](Results/01_Charts_50/A_System_Forcing_Baseline/05_Rainfed_water_balance.png)

*Mean annual partitioning of rain in the 10 rainfed baselines.* (data: E0)

**What it shows and why.** Rain has several possible fates, and soil texture decides how it is split. Fine and medium soils hold water in the root zone long enough for transpiration (about 155-160 mm on loams and silt loams), whereas sand transpires only about 85 mm and loses 166 mm to drainage below 1 m, because water passes through its large, poorly retentive pores before roots can use it. Soil evaporation is also lower in sand (58 mm against 146 mm in coarse loam): its conductivity collapses as the surface dries (Fig. 12), so it cannot resupply the surface from below. Interception and ponded-water losses (about 105-118 mm) are similar everywhere because they depend on the canopy and surface, not on soil hydraulics.


</details>

<details><summary><b>B. Pore-Scale Proxies and Structure</b></summary>


**Figure 10. Retention curves of the 10 soils**

![Retention curves of the 10 soils](Results/01_Charts_50/B_PoreScale_Structure/06_Retention_curves.png)

*van Genuchten θ(h) with field capacity (pF 2), the −300 cm trigger and wilting point (pF 4.2).* (data: Soil files)

**What it shows and why.** A retention curve shows how tightly a soil holds water at a given suction. Sands release almost all their water over a narrow suction range, so little is left between field capacity (pF 2) and wilting point (pF 4.2), while fine-textured soils release water gradually because they contain many small pores; this is why plant-available water differs so much between soils. The red dotted line, the −300 cm irrigation trigger, therefore falls on an almost empty part of the curve in sand but on a well-filled part in silty clay loam. The same trigger means very different plant stress on different soils, which is the starting point of the trigger law in Fig. 2.

**Figure 11. Pore-size distribution**

![Pore-size distribution](Results/01_Charts_50/B_PoreScale_Structure/07_Pore_size_distribution.png)

*Derivative of the retention curve (−dθ/dpF) for each soil; top axis converts suction to equivalent pore radius.* (data: Soil files)

**What it shows and why.** The peak marks the dominant pore class. Sand has a tall, narrow peak at low suction (pF ≈ 0.9, equivalent pore radius of roughly 200 µm), meaning almost all of its water sits in large pores that drain freely. Silty clay loam has a low, broad peak near pF 2.6 (about 4 µm) with a long tail to high suction, meaning a wide mix of pore sizes and strong capillary holding. Pore size sets both how much water is retained and how fast it moves, so this is the pore-scale explanation behind the differences in Figs. 9, 10 and 12. The pore radii come from the Young-Laplace relation applied to the van Genuchten parameters, so they are a proxy for pore structure, not a measured pore network.

**Figure 12. Unsaturated conductivity**

![Unsaturated conductivity](Results/01_Charts_50/B_PoreScale_Structure/08_Unsaturated_conductivity.png)

*Mualem to van Genuchten K(Se) and K(h) (Ap horizon), mm/day; dotted line = trigger.* (data: Soil files)

**What it shows and why.** Texture matters in both directions. At saturation sand conducts water fastest (roughly 10³-10⁴ mm/day), but as it dries its conductivity collapses by many orders of magnitude within a small suction range, because the large pores that carried the flow empty first and the remaining water films are thin and disconnected. Finer soils start lower but lose conductivity gradually because their small pores stay water-filled. At the −300 cm trigger (dotted line) the fine soils therefore still conduct more water than sand, so they can resupply the roots and the surface from below, while sand cannot. This is the physical reason sand has both low evaporation and high drainage.

**Figure 13. Available water, air entry and Ksat**

![Available water, air entry and Ksat](Results/01_Charts_50/B_PoreScale_Structure/09_TAW_airentry_Ksat.png)

*Soil-physical indicators computed from the hydraulic parameters of each soil.* (data: Soil files)

**What it shows and why.** These three bars summarise each soil's pore structure in three numbers, and they pull in opposite directions. Fine silty soils hold the most plant-available water (silt loam ≈ 220 mm in 0-100 cm) because they have many pores that retain water against gravity yet release it to roots; sand holds almost none, because its large pores drain at very low suction. Air-entry suction (1/α) is largest for the finest soils (about 100 cm in silty clay loam against about 7 cm in sand), so they stay saturated longer as suction rises. Saturated conductivity runs the other way: sand passes several hundred mm/h, silty clay loam under 1 mm/h. High Ksat means water moves through quickly; high TAW means it stays. The balance between the two is behind most later results, including the controllability map in Fig. 1.

**Figure 14. Topsoil conductivity and water content over time**

![Topsoil conductivity and water content over time](Results/01_Charts_50/B_PoreScale_Structure/10_Topsoil_logK_theta_20yr.png)

*Daily log10 K and θ at 3.75 cm (30-day rolling statistics), E5 re-runs.* (data: E5 daily)

**What it shows and why.** Topsoil conductivity and water content swing with every wetting and drying cycle because the surface layer equilibrates quickly with rain, irrigation and evaporation. K changes by about three orders of magnitude (log₁₀ K from roughly −1.5 to −5) as the water content moves, because conductivity depends steeply on how many pores are water-filled (Fig. 12). The three tillage systems are almost indistinguishable: in the model, tillage only alters structure slowly through the WEPP consolidation process, so the weather-driven signal dominates the structural one over 20 years.

**Figure 15. Structural degradation rate effects**

![Structural degradation rate effects](Results/01_Charts_50/B_PoreScale_Structure/11_Consolidation_rate_effects.png)

*E5: change in yield, drainage and irrigation relative to tc = 0.001/day, per tillage system.* (data: E5)

**What it shows and why.** Faster time-consolidation means a loosened topsoil re-densifies sooner after tillage, which slightly reduces its large pores, so it stores a little less water and passes a little more. The effects are small in absolute terms: yield changes stay within about ±0.002 Mg/ha, and drainage and irrigation rise by only about 1-1.5 mm/yr at the fastest rate. They are largest for conventional plough, which is loosened the most and so has the most structure to lose, smaller for reduced tillage, and zero for no-till, where no loosening is imposed. The error bars (SD across 10 soils) are as large as the means, so structural degradation on its own hardly moves the water balance over 20 years.

**Figure 16. Tillage × water-regime interaction**

![Tillage × water-regime interaction](Results/01_Charts_50/B_PoreScale_Structure/12_Tillage_water_heatmaps.png)

*E5 means over the five consolidation rates.* (data: E5)

**What it shows and why.** The water regime matters far more than the tillage system. Irrigation raises yield by several Mg/ha (for example sand 1.5 → 5.0) and raises drainage sharply where storage is small (coarse sand from about 52 to 164 mm/yr), because water added to a soil that cannot hold it percolates below the root zone. Within a regime the three tillage systems differ by only a few mm of drainage and about 0-0.1 Mg/ha of yield; no-till drains slightly less in irrigated coarse loam (28 → 21 mm) because, in the model, its unloosened, structurally stable topsoil holds water slightly longer than plough-loosened soil.

**Figure 17. Wetting to drying loops**

![Wetting to drying loops](Results/01_Charts_50/B_PoreScale_Structure/13_Wetting_drying_loops.png)

*Daily θ vs pF at 3.75 cm through the 1994 season for each tillage system.* (data: E5 daily)

**What it shows and why.** Each dot is a day, and the points lie on essentially one curve because water content and suction at a given depth are tied together by the soil's retention relationship, so a wetting-drying cycle just moves the state up and down the same curve (the retention curve is single-valued in this setup). The colour gradient and the slight drift show structural change through the season: as the topsoil consolidates, a given suction corresponds to a slightly different water content. Conventional plough drifts the most and no-till the least, matching the ordering of the consolidation effects in Fig. 15.


</details>

<details><summary><b>C. Coupled Water Fluxes</b></summary>


**Figure 18. Water-flux Sankey, loam vs sand**

![Water-flux Sankey, loam vs sand](Results/01_Charts_50/C_Coupled_Water_Fluxes/14_Flux_Sankey_loam_sand.png)

*Mean annual inputs (rain, irrigation) and outputs (T, E, interception, other evaporation, drainage) from E2 at the course trigger.* (data: E2)

**What it shows and why.** The same 464 mm of rain ends up in very different places. In coarse loam, 228 mm of irrigation supports 222 mm of transpiration with only 19 mm of drainage. In coarse sand, 411 mm of irrigation is needed for about the same transpiration (234 mm), and 169 mm drains below 1 m. Sand cannot store water in the root zone, so each application is partly lost below the roots and more water has to be applied to keep the crop supplied. Evaporation from ponded water, snow and litter is also larger in sand (271 against 196 mm), because more water is applied and wets the surface. The arrows are drawn to scale, so the width of each flow is directly comparable between the two soils.

**Figure 19. Seasonal E/T partitioning**

![Seasonal E/T partitioning](Results/01_Charts_50/C_Coupled_Water_Fluxes/15_E_T_partitioning_season.png)

*Daily transpiration and soil evaporation (7-day means) with LAI, rainfed vs irrigated vs mulched.* (data: E0,E2,E7 daily)

**What it shows and why.** The share of soil evaporation in total water loss falls step by step as management adds cover between the soil and the atmosphere. Rainfed, evaporation is 40% of E+T because canopy cover is intermittent and rain wets bare soil between growth stages. Irrigating at the surface wets the soil directly at each event, but the crop also grows better, so canopy shading rises and evaporation's share falls to 26%. Strong mulch removes almost all of the remaining surface exposure, dropping evaporation to 3% of E+T: transpiration becomes the water loss, which is the intended effect of mulch. LAI (black line) rises and falls together across all three panels because the crop calendar is the same; what differs is how much of the ground beneath the canopy is left bare to evaporate from.

**Figure 20. Daily drainage vs rain events**

![Daily drainage vs rain events](Results/01_Charts_50/C_Coupled_Water_Fluxes/16_Daily_drainage_vs_rain.png)

*Daily rain and irrigation (bars, top) and drainage at 1 m (shaded, inverted) in the driest and wettest years.* (data: E2 daily)

**What it shows and why.** Drainage responds to a threshold in stored water, not directly to rain. In 1983 (290 mm rain, a dry year) irrigation supplied 355 mm to keep the crop alive, but the soil rarely filled enough to drain, so only 17 mm left the profile below 1 m all year. In 1999 (667 mm rain, a wet year) irrigation demand was lower (209 mm) because rain did most of the work, but with far more total water arriving, drainage rose to 30 mm. The rain and irrigation bars are dense and irregular through both years, while drainage (the shaded band) only responds after the profile is already close to full, which is why the two panels look so different even though total water input (rain plus irrigation) is not that different.

**Figure 21. Cumulative fluxes by method**

![Cumulative fluxes by method](Results/01_Charts_50/C_Coupled_Water_Fluxes/17_Cumulative_fluxes_by_method.png)

*Cumulative irrigation, drainage and canopy evaporation 1980 to 2000 for four methods.* (data: E4 daily)

**What it shows and why.** Irrigation method decides where water is placed, and that changes how much of it a plant can intercept before it either drains or evaporates. Overhead irrigation wets the whole surface repeatedly, so it accumulates the most cumulative irrigation (over 4,000 mm across 20 years) and also the most canopy evaporation, because water lands on leaves as well as soil. Deep drip (50-60 cm) places water below most of the evaporating surface and near the active root zone, roughly halving both cumulative drainage and irrigation relative to overhead. Surface drip sits between the two. This is the same water-placement logic as Fig. 23-24, shown here as a running 20-year total rather than an annual mean, so the gap between methods can be seen compounding year on year.

**Figure 22. Partitioning by method × soil**

![Partitioning by method × soil](Results/01_Charts_50/C_Coupled_Water_Fluxes/18_Partitioning_method_x_soil.png)

*Stacked mean annual fluxes for 10 methods in all 10 soils; dots = irrigation.* (data: E4)

**What it shows and why.** The same ranking of methods (overhead wettest, deep drip driest at the surface, see Fig. 21) repeats on every soil, but the total bar height and the drainage share both scale with the soil's own water-holding capacity. Coarse sand needs by far the most total water input (the tallest bars) and loses the largest share of it to drainage (dark blue), because it cannot retain what is applied. On loam and the finer soils the bars are shorter and the transpiration (green) share is larger, because more of what is applied is actually used by the crop rather than lost below the roots. This is essentially the Sankey diagram of Fig. 18 repeated for every soil and method at once, which is why the sand panel needs a much larger y-axis worth of water to reach the same crop outcome as the other nine soils.

**Figure 23. Drip depth vs drainage and evaporation**

![Drip depth vs drainage and evaporation](Results/01_Charts_50/C_Coupled_Water_Fluxes/19_Drip_depth_drainage_evap.png)

*E4 lines per soil; E15 averaged over the 10 amounts per rooting depth.* (data: E4,E15)

**What it shows and why.** Placing the drip line deeper moves water closer to where roots are actively extracting it and further from the surface where it can evaporate, so both drainage and soil evaporation fall as drip depth increases, most sharply in the first 20-30 cm (left and centre panels). Sand is the exception in the drainage panel: its drainage fraction stays high (around 30%) regardless of depth, because the soil's own poor retention, not the placement depth, is what is losing the water. The right panel shows the effect only becomes large once the rooting depth is shallow relative to where water is placed: at a 150 cm rooting depth, drainage fraction stays low even as drip depth increases, because roots can still reach the water; at a 30 cm rooting depth, drainage fraction rises sharply once drip placement goes deeper than the roots can follow.

**Figure 24. Method × rooting depth × amount**

![Method × rooting depth × amount](Results/01_Charts_50/C_Coupled_Water_Fluxes/20_E15_method_depth_amount_IE.png)

*IE for 1,000 runs; each panel one application method.* (data: E15)

**What it shows and why.** Irrigation efficiency (yield per m³ applied) is highest, in yellow, where placement depth is well matched to rooting depth: for a given method, moving too far below where roots can reach wastes water below the point of uptake, which is why every panel dims toward its bottom-right, i.e. deep placement paired with a shallow root zone. Larger application amounts (mm per event) also tend to reduce IE within each panel, because bigger pulses are more likely to exceed what the root zone can immediately use. The deep-drip panels (bottom row) show a wider spread than the shallow methods, because deep placement makes the match to rooting depth much more consequential: get it right and IE is high, get it wrong (dark purple) and it falls further than a shallow method ever does.

**Figure 25. Annual drainage vs water input**

![Annual drainage vs water input](Results/01_Charts_50/C_Coupled_Water_Fluxes/21_Annual_drainage_vs_rain.png)

*One point per year; lines = linear fits per soil.* (data: E0,E2 per year)

**What it shows and why.** Every extra mm of water input, whether rain or irrigation, has to go somewhere once the crop's demand is met, and the slope of each fitted line is the marginal share that goes to drainage. Coarse sand's slope (0.67, right panel) is far steeper than coarse loam's (0.21), because sand's small water-holding capacity is filled quickly, after which almost every additional mm drains straight through. The left panel (rainfed, all ten soils) shows the same ordering: the lightest, coarsest soils have the steepest slopes, and the effect compounds with irrigation added, because irrigation is applied precisely to keep the profile topped up, which is also when it is most likely to overflow into drainage on a coarse soil.

**Figure 26. Profile pressure-head evolution**

![Profile pressure-head evolution](Results/01_Charts_50/C_Coupled_Water_Fluxes/22_Profile_pF_heatmap_1994.png)

*Depth × date pF with the trigger iso-line; dashed line = sensor depth.* (data: E2 daily)

**What it shows and why.** The black contour is the −300 cm trigger line, so where it sits and how far it moves shows how differently the two soils are managed by the same rule. In coarse loam the contour stays fairly stable and close to the surface through the season, because the soil's moderate conductivity and larger available water capacity let a single trigger keep the root zone in a narrow suction band. In coarse sand the whole profile swings through orange/red (drier) far more often and more abruptly, because sand's small buffer capacity means the same trigger is crossed and re-crossed on the timescale of days rather than weeks, forcing more frequent, larger swings in profile suction between irrigation events (consistent with Fig. 28's tensiometer trace).

**Figure 27. Year-to-year variability**

![Year-to-year variability](Results/01_Charts_50/C_Coupled_Water_Fluxes/23_Interannual_variability.png)

*Boxplots across the 20 harvest years for each trigger and method.* (data: E2,E4 per year)

**What it shows and why.** Both trigger and method act mostly by shifting the whole distribution up or down rather than by changing its spread: a wetter trigger (more negative, further left in each panel) raises yield and irrigation and lowers drainage across nearly all 20 years at once, and the boxes shrink as the trigger gets wetter because the crop is rarely water-stressed regardless of the particular year's rain. The same is true across irrigation methods; the differences in the medians (Fig. 21-22's ranking) are larger than the year-to-year spread within any one method. This confirms the management effect from Figs. 21-24 is systematic, not an artefact of a few unusual years, since it holds up consistently across two decades of different weather.


</details>

<details><summary><b>D. Irrigation Control</b></summary>


**Figure 28. Sensor suction time series**

![Sensor suction time series](Results/01_Charts_50/D_Irrigation_Control/24_Sensor_suction_1994.png)

*Daily suction at 20 cm (log) with the trigger and irrigation days.* (data: E0,E2 daily)

**What it shows and why.** This is the signal the irrigation controller actually reacts to. Under rainfed conditions (grey), suction climbs steadily as the soil dries between rains, reaching values far above the trigger. Under the −300 cm rule (orange), suction is capped: every time it approaches the dashed threshold, an irrigation event (shaded band) is triggered and pulls suction back down. Coarse sand needs almost continuous irrigation (June-September is one long shaded band) because its suction rises quickly once the small water reserve is used; coarse loam needs only a few separated events, because its larger buffer takes longer to dry down to the trigger. This is the mechanism behind Fig. 23's finding that events per year differ so much by soil.

**Figure 29. Trigger pressure response**

![Trigger pressure response](Results/01_Charts_50/D_Irrigation_Control/25_Trigger_response.png)

*Irrigation, yield and IE vs trigger for each soil.* (data: E2)

**What it shows and why.** As the trigger gets wetter (moving right along the x-axis, i.e. a smaller magnitude suction number means irrigation starts sooner), irrigation rises because the controller intervenes before much depletion has occurred, yield rises and then plateaus once water stress is essentially eliminated, and efficiency (IE, yield per m³) falls because the marginal water applied near the plateau produces little extra yield. The vertical red line at −300 cm sits past the yield plateau for most soils, meaning it already protects yield; soils that diverge most from the rest, particularly coarse sand (the flattest, lowest curves), are the ones whose retention curve gives them the least buffer, consistent with Fig. 10.

**Figure 30. Sensor depth response**

![Sensor depth response](Results/01_Charts_50/D_Irrigation_Control/26_Sensor_depth_response.png)

*Events, irrigation and IE vs sensor depth per soil.* (data: E3)

**What it shows and why.** Sensor depth changes how early the controller detects drying, and how early depends on where roots are actively extracting water relative to where the sensor sits. A shallow sensor dries out fast because the topsoil loses water to both evaporation and root uptake, triggering frequent small events (left and centre panels, low depths); a deeper sensor lags behind actual root-zone depletion, so events become less frequent but each one is triggered later, after more of the profile has already dried. Coarse sand (gold) needs by far the most events and irrigation at every depth because of its small buffer capacity (same reasoning as Fig. 25), and its IE stays lowest throughout because, regardless of sensor depth, much of the water applied still drains before the crop can use it.

**Figure 31. Sensor depth × trigger × rain**

![Sensor depth × trigger × rain](Results/01_Charts_50/D_Irrigation_Control/27_E12_depth_trigger_rain.png)

*1,000 runs; each panel one rainfall scaling.* (data: E12)

**What it shows and why.** Sensor depth and rain scale interact rather than acting separately: as rain increases (top row to bottom row), the whole colour scale shifts from red (high demand) to yellow (low demand), because rain substitutes directly for irrigation. Within any single panel, irrigation demand still rises as the trigger gets wetter and, more weakly, as sensor depth increases, but the contour lines (100/200/300 mm) bend rather than running straight, showing that how much a wetter trigger costs in extra irrigation itself depends on how much rain is falling that year. This is why a single 'typical' sensor-depth-and-trigger recommendation is fragile: it is implicitly tuned to one rainfall regime.

**Figure 32. Dose × duration**

![Dose × duration](Results/01_Charts_50/D_Irrigation_Control/28_E1_dose_duration.png)

*IE and DPF per soil for 4 doses × 5 durations.* (data: E1)

**What it shows and why.** Longer duration events (same dose, spread over more hours) infiltrate more gently, which raises efficiency slightly and lowers drainage fraction, visible as the mild left-to-right brightening in the top row and darkening in the bottom row. But the much stronger pattern is the missing tiles: coarse sand and sand at low doses solved but produced no meaningful IE and DPF signal, and sand, loamy sand and sandy loam at high dose/short duration are blank because the solver failed to converge, a numerical symptom of trying to force a lot of water into a highly conductive soil in a short time, consistent with those same soils' near-total lack of buffering capacity seen throughout this study (Figs. 13, 25, 29).

**Figure 33. Amount × timing window**

![Amount × timing window](Results/01_Charts_50/D_Irrigation_Control/29_E10_amount_timing.png)

*IE per soil; x = irrigation window, y = amount per event.* (data: E10)

**What it shows and why.** Efficiency (top panels) is highest with an intermediate application amount arriving mid-season (the pale green band, not the extremes), because too little water repeated too often barely relieves stress while too much delivered outside the window when the crop can use it is wasted. Coarse sand's panel is almost entirely dark purple/black across every window and amount, meaning irrigation timing and amount barely matter there. It fails the same way regardless of when water is added, because the soil's own poor retention (not the scheduling) is the binding constraint. The blanks for pure sand and loamy sand are excluded solver failures, the same issue as Fig. 32, again concentrated on the most conductive soils.

**Figure 34. Irrigation production function**

![Irrigation production function](Results/01_Charts_50/D_Irrigation_Control/30_Irrigation_production_function.png)

*All irrigated runs; saturating fits anchored at each soil's rainfed yield.* (data: E1-E4,E10)

**What it shows and why.** A saturating curve is what is expected when a single resource (water) relieves stress up to a point, after which the crop's other constraints (radiation, temperature, nutrient supply) start to bind instead, so each further mm of irrigation buys less additional yield. The fitted parameter b is the irrigation amount that already captures 63% of the total possible gain, and it differs by more than 12-fold across soils, from 164 mm in silty clay loam to 2,027 mm in coarse sand, because sand needs to replace, many times over, water that keeps draining away before the crop can use it, whereas silty clay loam retains most of what is applied. The total achievable gain also differs (a = +22.6 Mg/ha in coarse sand against +4.5 to +6.2 Mg/ha on the finer soils), because sand's rainfed yield (Fig. 8) starts so much lower that irrigation has more headroom to fill.

**Figure 35. Irrigation events per year**

![Irrigation events per year](Results/01_Charts_50/D_Irrigation_Control/31_Events_per_year_by_trigger.png)

*Number of irrigation starts per calendar year.* (data: E2 daily)

**What it shows and why.** Wetter triggers (top rows, less negative in the label's actual meaning as magnitude but read here as the smaller-magnitude, wetter settings toward −50) force more frequent irrigation because the controller intervenes at a higher (wetter) suction, well before much of the available water is depleted; drier triggers (bottom rows) allow the soil to dry much further between interventions, so fewer, larger events suffice. Wet years (visible as generally cooler columns in certain years) reduce events at every trigger, because rain itself keeps suction below the trigger more often, doing part of the controller's job for free. The scattered black cells (7 events, the maximum shown) mark years and triggers where irrigation was needed almost continuously.


</details>

<details><summary><b>E. Evaporation Control and Mulching</b></summary>


**Figure 36. Mulch evaporation reduction × interception**

![Mulch evaporation reduction × interception](Results/01_Charts_50/E_Evaporation_Mulching/32_E7_mulch_soil_evaporation.png)

*Soil evaporation (mm/yr); titles give the no-mulch value (E2, −300 cm).* (data: E7,E2)

**What it shows and why.** Both axes control the same thing, how much of the surface's evaporative capacity mulch intercepts, so evaporation falls as either the vapour-flux factor drops (stronger mulch, moving down each panel) or interception capacity rises (moving right). The no-mulch reference value in each title shows how much there was to save in the first place: coarse loam and the finer soils start around 138-175 mm/yr, while sand and loamy sand start much lower (58-102 mm/yr) simply because they hold less water near the surface to evaporate from (Fig. 9). Mulch therefore has the most absolute water to save on the finer, higher-evaporation soils, even though its fractional effect (Fig. 37-38) can look similar everywhere.

**Figure 37. Non-linearity of the mulch effect**

![Non-linearity of the mulch effect](Results/01_Charts_50/E_Evaporation_Mulching/33_Mulch_nonlinearity.png)

*Saved soil evaporation relative to no mulch; dotted lines = proportional (linear) response.* (data: E7,E14)

**What it shows and why.** Water saved from evaporation rises with mulch strength on every soil, but the curve bends upward (accelerating, not a straight line) rather than tracking the dotted linear reference in the right panel. This is a threshold effect: a thin mulch layer still lets most of the surface dry out between light covers, but as the vapour-flux factor drops further, the remaining exposed fraction of the surface shrinks disproportionately, so the marginal mm of mulch strength saves more water than the previous one. Practically, this means light mulching gives only a modest return, while committing to strong mulch is worth more per unit of material than a linear extrapolation from light mulching would suggest.

**Figure 38. Mulch × rain interaction**

![Mulch × rain interaction](Results/01_Charts_50/E_Evaporation_Mulching/34_E14_mulch_rain_irrigation_saved.png)

*Irrigation saved relative to vff = 1.0 at the same capacity and rain.* (data: E14)

**What it shows and why.** Saved irrigation depends on both mulch settings and rain together, not on mulch alone: the deepest blue (most saving) sits at low vapour-flux factor and high interception capacity in every panel, but that blue region is largest at low rain scales (top-left panels) and shrinks toward the dry, red corner as rain scale increases. At high rain (bottom-right panels), part of the grid turns red, meaning mulch can, in some settings, cost irrigation rather than save it: with enough rain the profile is already wet, so suppressing evaporation there mostly redirects water to drainage instead of relieving the irrigation controller (the same mechanism as Fig. 3/N2), and in a few combinations the interception layer itself intercepts water that would otherwise have infiltrated, at the margin outweighing the saved soil evaporation.

**Figure 39. Interception loss vs capacity**

![Interception loss vs capacity](Results/01_Charts_50/E_Evaporation_Mulching/35_Interception_loss_vs_capacity.png)

*Evaporation of water held in the mulch/litter layer (with ponded water and snow).* (data: E7,E14)

**What it shows and why.** A mulch or litter layer has its own small storage capacity for intercepted water, and any water held there evaporates directly rather than reaching the soil, so a larger interception capacity means more water is caught and lost at that layer rather than reaching the roots, which is why evaporation from the mulch layer rises with interception capacity in both panels. The left panel shows this saturates as vapour-flux factor increases toward 1 (no suppression at the soil itself, so the mulch layer's own evaporation becomes relatively less important); the right panel shows sand and loamy sand losing the least in absolute terms simply because they have less water arriving at the surface overall (consistent with Fig. 9's lower interception losses on coarse soils), not because their mulch behaves differently.

**Figure 40. Mulch to irrigation substitution**

![Mulch to irrigation substitution](Results/01_Charts_50/E_Evaporation_Mulching/36_Mulch_irrigation_substitution.png)

*Irrigation saved per mm of soil evaporation saved; 1:1 line for reference.* (data: E7,E14)

**What it shows and why.** If a mulch-saved mm of soil evaporation were converted one-for-one into a mm of avoided irrigation, every point would sit on the 1:1 line; the fitted slopes (0.57 for E7, 0.66 for E14) show that only a bit over half of the saved water actually shows up as less irrigation, and the rest is redirected to extra transpiration or extra drainage instead, depending on the conditions (this is the mechanism quantified fully in Fig. 3/N2). The right panel's colour gradient makes the rain dependency explicit: points from wetter years (dark blue) sit further below the 1:1 line, meaning proportionally less of the saved evaporation reaches irrigation savings as rain scale increases, exactly the wet-climate drainage-dominant regime described in N2 and N3.

**Figure 41. Soil evaporation factor response**

![Soil evaporation factor response](Results/01_Charts_50/E_Evaporation_Mulching/37_EpFactor_response.png)

*E11 lines per temperature shift at normal rain.* (data: E11)

**What it shows and why.** Warmer temperatures raise atmospheric demand, so at any fixed soil evaporation factor, both soil evaporation and irrigation demand shift upward as temperature rises from −1 °C to +3.5 °C (left and right panels, red lines above blue). Soil evaporation itself plateaus and even bends down slightly at high EpFactor and high temperature, because once the surface is evaporating close to its atmospheric limit, further increases to the model's evaporation factor input have little left to act on, atmospheric demand, not the factor, becomes the binding constraint. Irrigation demand does not plateau the same way, because the crop keeps needing more water even after surface evaporation has maxed out, which is why the two panels diverge in shape at high EpFactor.

**Figure 42. Mulch benefit by soil**

![Mulch benefit by soil](Results/01_Charts_50/E_Evaporation_Mulching/38_Mulch_benefit_by_soil.png)

*Differences between the strongest mulch and the unmulched reference.* (data: E7,E2)

**What it shows and why.** These three panels ask the same question three ways, does strong mulch help, and by how much depends heavily on the soil. Fine and medium soils (loam, silt loam, silty clay loam) save the most soil evaporation (140-155 mm/yr) and gain meaningfully in yield, because they had the most surface evaporation to suppress in the first place (Fig. 36) and enough water-holding capacity to redirect the saving into transpiration rather than drainage. Sand and loamy sand barely benefit in irrigation terms (near zero or slightly negative) despite saving a fair amount of soil evaporation, because their poor retention means the saved water mostly drains rather than reducing how much irrigation the controller needs to apply, consistent with Figs. 3/N2 and 40's substitution-slope story.


</details>

<details><summary><b>F. Non-Linear Feedbacks</b></summary>


**Figure 43. Temperature × rain response surfaces**

![Temperature × rain response surfaces](Results/01_Charts_50/F_Nonlinear_Feedbacks/39_Temp_rain_response_surfaces.png)

*Filled contours of yield, irrigation and drainage.* (data: E11)

**What it shows and why.** Yield rises with rain and falls with temperature (left panel) because warmth raises atmospheric demand faster than the irrigation controller can fully offset it under this fixed schedule. Irrigation itself increases strongly with temperature at any rain level (centre panel), consistent with the +46 mm/°C effect size quantified in Fig. 5/6. Drainage responds almost only to rain, and barely to temperature (right panel, contour lines nearly vertical), because drainage is set by how much water arrives in total, while temperature mainly redistributes how much of the water present is lost to evaporation and transpiration rather than adding or removing water from the system.

**Figure 44. Threshold detection**

![Threshold detection](Results/01_Charts_50/F_Nonlinear_Feedbacks/40_Threshold_breakpoints.png)

*Grid-search two-segment linear fits; red dotted line = breakpoint.* (data: E9,E12,E14)

**What it shows and why.** A single straight-line fit forces one slope onto the whole range, hiding a change in the underlying mechanism. Drainage vs rain scale (left) is nearly flat below a rain scale of about 0.96 (the profile has spare storage to absorb the extra rain) and then rises 7.5 times faster above it (the profile is full, so extra rain drains almost directly). Irrigation vs rain scale (centre) has a similar but inverted logic: it falls fast with rain up to about 1.25 (rain is substituting directly for irrigation) then falls more gently after that (the controller has already cut irrigation for most events, so there is less left to cut). Yield vs initial suction (right) shows a shallow decline until about 660 cm suction, then a much steeper one, marking the point where the starting soil-water deficit is large enough to constrain early-season growth before the crop can recover.

**Figure 45. Elasticities**

![Elasticities](Results/01_Charts_50/F_Nonlinear_Feedbacks/41_Elasticity_matrix.png)

*Log-log slopes of factor-level means (temperature is a semi-elasticity per °C).* (data: E10-E15)

**What it shows and why.** Each cell is how many percent an output changes for a 1% change in a driver, so the colour intensity directly ranks which drivers matter most for which outcome. Drainage is most sensitive to rain (+5.40, deep red) and to the soil evaporation factor (−2.11, deep blue: more evaporation means less water left to drain), both far larger in magnitude than any irrigation-scheduling lever (trigger suction only −0.46). Nitrogen leaching is overwhelmingly driven by N rate (+0.80) rather than by any water-management lever, confirming that, in this system, fertiliser rate is the dominant nitrogen control and irrigation scheduling is a secondary one. The mulch vapour factor's strong positive elasticity on soil evaporation (+0.77) is the single largest management (as opposed to weather) elasticity in the table, underlining mulch as the most leveraged non-irrigation control available.

**Figure 46. Two-way interaction plots**

![Two-way interaction plots](Results/01_Charts_50/F_Nonlinear_Feedbacks/42_Two_way_interactions.png)

*Mean irrigation for each pair of drivers.* (data: E11,E12,E14)

**What it shows and why.** Parallel lines would mean the two drivers act independently; the fanning pattern in all three panels means they do not. In the left panel, the temperature effect on irrigation is much larger at low soil-evaporation factor (lines further apart at low Ep, colours compressed together at high Ep), because once evaporation is already suppressed, raising temperature has less room to increase irrigation demand further. In the centre panel, the trigger effect flattens out at high rain (lines converge at the right), because rain increasingly does the controller's job regardless of the threshold setting. In the right panel, mulch's effect on irrigation strengthens as rain decreases (lines diverge more at low rain scale), the same mechanism quantified in Figs. 3-4/N2-N3: mulch matters most exactly when water is scarce.

**Figure 47. Rain intensity × starting moisture**

![Rain intensity × starting moisture](Results/01_Charts_50/F_Nonlinear_Feedbacks/43_E8_intensity_moisture.png)

*Heatmaps averaged over intensity; right panel averaged over rain and moisture.* (data: E8)

**What it shows and why.** Yield and drainage both depend overwhelmingly on how wet the soil already is at the start of the season (initial suction, y-axis), and barely on how that same total rain is delivered, in few intense storms or many gentle ones (x-axis in the heatmaps is flat top-to-bottom within any given row). This makes physical sense for a 1-D water-balance model without surface runoff or ponding limits playing a large role at these intensities: what infiltrates eventually reaches the root zone regardless of storm intensity, so total seasonal rain and starting soil water dominate over within-season timing. The right panel confirms this by intensity directly: both drainage and yield stay essentially flat as rain is compressed from many hours per day into few, only soil evaporation drifts slightly.

**Figure 48. Soil × initial moisture × rain**

![Soil × initial moisture × rain](Results/01_Charts_50/F_Nonlinear_Feedbacks/44_E9_soil_moisture_rain.png)

*1,000 single-season runs.* (data: E9)

**What it shows and why.** Yield responds to the interaction of texture, starting soil moisture and seasonal rain, and the panels split cleanly into two groups. Coarse loam, loamy sand and sandy loam through silty clay loam show the expected pattern, yield rises toward the top-left (wet start, high rain), because these soils can retain and use that extra water. Sand and loamy sand are almost blank, near-zero yield everywhere in the grid, because rainfed sand cannot hold enough water between rain events to support the crop regardless of how wet the season starts, the same fundamental limitation seen in Figs. 8, 9 and 25. Coarse sand sits between the two groups, showing a small but visible response, consistent with it having slightly more retention than pure sand (Fig. 13).

**Figure 49. Feedback phase diagram**

![Feedback phase diagram](Results/01_Charts_50/F_Nonlinear_Feedbacks/45_Feedback_phase_diagram.png)

*Daily trajectories of pF at the sensor vs actual ET.* (data: E0,E2,E7 daily)

**What it shows and why.** Each loop traces one season's daily journey through suction-versus-ET space, and its shape reveals how tightly water supply is coupled to atmospheric demand. Rainfed (left), the trajectory swings widely, actual ET collapses toward zero whenever suction crosses the red 2.5 pF line, because the crop is running out of accessible water and can no longer transpire at the atmosphere's demand rate. Irrigated at −300 cm (centre), the loop is pulled toward the left, staying at lower suction, and ET tracks demand far more consistently. With strong mulch added (right), the whole loop compresses into an even narrower suction range, because reduced surface evaporation means the controller has to intervene less often to keep suction low. The progression rainfed to irrigated to irrigated-plus-mulch is a direct visual account of the feedback loop in Fig. 5 tightening step by step.


</details>

<details><summary><b>G. Nitrogen Coupling</b></summary>


**Figure 50. N rate × water strategy**

![N rate × water strategy](Results/01_Charts_50/G_Nitrogen_Coupling/46_E13_N_rate_water_strategy.png)

*Means over soils for each of 10 water strategies.* (data: E13)

**What it shows and why.** Higher N rate raises yield up to a point and then plateaus (right panel, all strategies flatten past about 80-100% of the coarse rate), because nitrogen stops being the limiting factor once crop demand is met; further N mostly ends up unused. N-leaching fraction falls sharply as rate increases from very low values then flattens (left panel) because at very low N rates, most of the crop's limited N uptake still leaves a similar residual fraction relative to the (also low) amount applied; the ratio only stabilises once uptake is no longer rate-limited. PFPn (partial factor productivity of N, centre) declines monotonically by definition, since it is yield per unit N applied and yield growth cannot keep pace with a proportionally rising N rate once the yield plateau is reached.

**Figure 51. Mediterranean pathways**

![Mediterranean pathways](Results/01_Charts_50/G_Nitrogen_Coupling/47_E6_Mediterranean_pathways.png)

*Bars = means over 10 soils; whiskers = SD.* (data: E6)

**What it shows and why.** The same N-rate-and-strategy logic as Fig. 50 holds in the Bologna climate, but the much larger error bars (± SD across 10 soils) show that soil identity matters more here than in the Taastrup results, because Bologna's more erratic, drier Mediterranean rainfall (Fig. 7) interacts with each soil's own retention behaviour to produce more soil-to-soil spread in both yield and leaching outcomes. The relative ranking of strategies (full, deficit, drip) is preserved, though, meaning the water-management choice still matters in the same direction, just against a noisier, more variable Mediterranean baseline.

**Figure 52. Drainage nitrate concentration**

![Drainage nitrate concentration](Results/01_Charts_50/G_Nitrogen_Coupling/48_Drainage_concentration.png)

*c = N leached / drainage × 100; log axes; dashed = EU nitrate limit.* (data: E6,E13)

**What it shows and why.** Nitrate concentration in drainage water depends on two things pulling in opposite directions: how much nitrate is present to be leached, and how much drainage water is available to dilute it. Coarse soils (browns/golds, right side of the plot) combine high drainage volumes with a wide concentration range extending to very high values, because water moves through them so fast that leached nitrate has little opportunity to be diluted by slow, steady through-flow. Fine soils (blues/greys, left side) show mostly low concentrations at low drainage volumes, because when they do drain, it tends to be a smaller, more concentrated event, but their much lower drainage volumes overall mean less total nitrate mass reaches depth, consistent with Fig. 6/N-leaching's soil-specific fraction pattern. Many points sit above the EU drinking-water limit line, concentrated on the coarser soils.


</details>

<details><summary><b>H. Synthesis</b></summary>


**Figure 53. Edge-case robustness and factor ranking**

![Edge-case robustness and factor ranking](Results/01_Charts_50/H_Synthesis/49_Edge_cases_and_tornado.png)

*Left: 77 cases per soil; right: main effects (high − low level) from the 64-case factorial, as % of the mean.* (data: E16)

**What it shows and why.** Coarse loam, loam, silt loam, clay loam and silty clay loam show the widest yield ranges across the 77 stress-tested edge cases (tall boxes), because these soils are responsive to management in the first place, so pushing every factor to an extreme actually moves their yield a lot. Sand, loamy sand and sandy loam show narrow, low boxes, because they are already constrained by their poor water-holding capacity under most edge-case combinations (the same ceiling effect seen throughout, e.g. Figs. 8, 48), so extreme settings cannot push their yield much higher or lower. The tornado panel ranks which single factor swing moves the four tracked outputs the most: the irrigation trigger has by far the largest main effect (up to roughly −150% of the mean on N leached moving from a wet to a very dry trigger), confirming irrigation scheduling as the dominant lever identified throughout this study, ahead of N rate, dose, temperature, rain and the soil evaporation factor.

**Figure 54. Trade-off (Pareto) front**

![Trade-off (Pareto) front](Results/01_Charts_50/H_Synthesis/50_Pareto_tradeoff.png)

*Non-dominated runs for (max IE, min DPF, min NLF), irrigation ≥ 20 mm/yr.* (data: All)

**What it shows and why.** A Pareto-optimal run is one where no other run does better on all three objectives (high IE, low drainage fraction, low N-leaching fraction) at once, so the front (black-ringed points, left panel) traces the best achievable trade-off given everything the model was asked to try. Runs cluster along a boundary rather than filling the whole space, because the three objectives are not independent, pushing IE higher without increasing drainage or leaching runs into the same soil-physics limits documented throughout (Figs. 1, 9, 25). The right panel shows which experiments actually reach that front: E12 (sensor depth × trigger × rain) and E10 (amount × timing) contribute the most Pareto-optimal runs, meaning the combination of precise trigger control and well-timed, well-sized applications, not any single lever alone, is what gets closest to the achievable trade-off frontier; mulching (E7) contributes the fewest, consistent with its comparatively small, soil-dependent leverage on irrigation quantified in Figs. 40 and 42.


</details>

<details><summary><b>Additional Figures (02_Additional_Figures)</b></summary>


**Figure 55. Texture triangle**

![Texture triangle](Results/02_Additional_Figures/X01_Texture_triangle.png)

*Sand to silt-clay of each soil from the soil files.* (data: Soil files)

**What it shows and why.** Texture (the sand/silt/clay split) is the raw material the van Genuchten-Mualem hydraulic functions are built from, so this triangle is the physical starting point for every soil-driven pattern in the study. Sand and loamy sand sit in the sand-dominated corner, silty clay loam and clay loam sit toward the clay/silt corner, and the visual spread across the triangle is deliberate: the ten soils were chosen to span the texture space broadly, which is what allows later figures (e.g. Figs. 1, 9, 25) to show clean, monotonic trends against soil properties rather than a narrow, clustered range. Coarse loam and coarse sand share the same coarse ResFarm texture class but differ in their hydraulic parameters (n, Ksat), which is why they can behave differently in later figures despite the similar texture label.

**Figure 56. Pore-domain decomposition**

![Pore-domain decomposition](Results/02_Additional_Figures/X02_Pore_domains.png)

*Macro/meso/micro pore water split at pF 1.5 and 4.2 (after the multi-domain concept in the examples).* (data: Soil files)

**What it shows and why.** Splitting total water content into macro-, meso- and micropore water shows why a retention curve has the shape it does: the steep drop between pF 0 and pF 1.5 (panel a) is macropore water draining under very little suction, because large pores empty first: the long, gentle tail beyond pF 2 is micropore water, held tightly enough that only high suction removes it. Panel b shows this split differs by soil in exactly the way texture predicts: sand and loamy sand are dominated by macropore volume (grey), which drains fast and explains their high Ksat and low TAW (Fig. 13), while silty clay loam has a much larger micropore share (orange), which is what lets it retain water against gravity and gives it the largest TAW of the ten soils.

**Figure 57. Near-saturated conductivity over time**

![Near-saturated conductivity over time](Results/02_Additional_Figures/X03_Ksat_proxy_timeseries.png)

*Topsoil K on wet days (a Ksat proxy) and subsoil K, per tillage system.* (data: E5 daily)

**What it shows and why.** Topsoil conductivity when wet (top panel) is highly variable and occasionally spikes to very high values, because it is measured only on days the topsoil is actually near-saturated, a condition that depends on recent rain or irrigation, so the sampling itself is intermittent. Subsoil conductivity at 40 cm (bottom panel) is smoother and shows a clear repeating seasonal pattern with periodic sharp peaks, because deeper layers respond to the slower, cumulative wetting of the profile rather than to individual surface events. The three tillage systems track each other closely in both panels, the same finding as Fig. 14: over 20 years, weather-driven wetting and drying dominates the conductivity signal far more than the slow structural drift from tillage.

**Figure 58. Seasonal envelopes**

![Seasonal envelopes](Results/02_Additional_Figures/X04_Seasonal_envelopes.png)

*Mean and 10 to 90 % band by day of year across 1980 to 2000; blue = mean net precipitation (rain − ET₀).* (data: E5, E0 daily)

**What it shows and why.** Plotting mean and 10-90% band together separates the typical seasonal cycle from how much it varies year to year. Topsoil water content (top row) rises through winter and falls through summer in all three tillage systems, tracking net precipitation (rain minus ET₀, blue line) with a lag, since the soil integrates water input over time rather than responding instantly. Conductivity (bottom row, log scale) falls even faster than water content in summer, because conductivity depends non-linearly on saturation (Fig. 12): a moderate drop in θ can mean an order-of-magnitude drop in K. The bands are widest exactly where the mean is falling fastest (into summer), showing year-to-year weather variability matters most during the drying phase, not the wetting phase.

**Figure 59. Evaporation decline after wetting**

![Evaporation decline after wetting](Results/02_Additional_Figures/X05_Evaporation_decline_after_wetting.png)

*Composite of all Apr to Sep events 1980 to 2000 (> 5 mm) followed by 7 dry days; band = interquartile range.* (data: E0,E7 daily)

**What it shows and why.** This is a textbook two-stage drying curve, and it shows directly why mulch's effect on evaporation compounds over time rather than being a fixed daily reduction. Stage 1 (day 0-1) is energy-limited: the surface is wet enough that evaporation proceeds at close to the atmospheric demand rate for all three treatments, so the curves start together. Stage 2 begins once the surface dries below what the soil can resupply by capillary rise, and the curves separate sharply: rainfed, bare soil evaporation stays relatively high and declines only slowly, weak mulch behaves similarly to bare soil because it barely impedes vapour loss, while strong mulch collapses almost to zero within a day, because it cuts off the vapour pathway before stage 2 even properly begins. This is the event-level mechanism behind every mulch result in Figs. 3-4, 36-42.

**Figure 60. Model structure with fluxes**

![Model structure with fluxes](Results/02_Additional_Figures/X06_Model_structure_with_fluxes.png)

*Model compartments annotated with the 20-year mean fluxes of one run (after the Daisy diagrams in the examples).* (data: E2)

**What it shows and why.** This is the model's own accounting structure, drawn with the actual 20-year mean fluxes for one representative run, so every number here is a totals check for the process-level figures elsewhere in the catalogue: rain (464 mm) plus irrigation (228 mm, 1,904 events over 20 years) enters through the atmosphere box, splits into canopy interception evaporation (80 mm), surface/litter evaporation (196 mm) and the soil-water store; the soil-water store feeds transpiration (222 mm, supporting 6.16 Mg/ha yield) and drainage below 1 m (19 mm, carrying 29 kg N/ha leached), with 175 mm lost directly as soil evaporation. These are the same coarse-loam, E2, −300 cm numbers that anchor the Sankey diagram in Fig. 18, shown here as the underlying model diagram rather than a flow-width chart.

**Figure 61. Root and LAI development**

![Root and LAI development](Results/02_Additional_Figures/X07_Root_LAI_development.png)

*Daily LAI and rooting depth from the crop module.* (data: E2 daily)

**What it shows and why.** LAI (top) rises and falls sharply each growing season as the crop emerges, canopies and senesces, with a clear rotation pattern repeating roughly every few years matching the barley/rape/wheat sequence. Rooting depth (bottom) deepens over the same season as roots explore downward, then resets between crops; the 1 m balance border line marks the depth below which drainage is counted, so root growth approaching that line is exactly what determines how much of a deep drainage event the crop could plausibly intercept before it happens, a mechanism relevant to Fig. 23's drip-depth-versus-rooting-depth interaction.

**Figure 62. Correlation matrix**

![Correlation matrix](Results/02_Additional_Figures/X08_Correlation_matrix.png)

*Spearman rank correlations between long-term outputs.* (data: All)

**What it shows and why.** This is the correlation structure behind nearly every bivariate relationship shown elsewhere in the catalogue, so it works as a map of which figures relate to which. Irrigation and drainage correlate positively (+0.61), consistent with the annual drainage-vs-input slopes in Fig. 25; yield and irrigation correlate positively (+0.46) but yield and drainage correlate weakly, showing the production function (Fig. 34) is not simply mirrored by a water-loss penalty. Water-stress days correlate strongly negatively with yield (−0.91) and IE (−0.67), confirming stress days are close to a direct proxy for the yield loss mechanism used throughout. N-leached correlates most strongly with drainage (+0.56) rather than with N-uptake or rate directly, reinforcing Fig. 45's elasticity finding that leaching is water-transport-limited as much as it is N-supply-driven.

**Figure 63. Random-forest drivers**

![Random-forest drivers](Results/02_Additional_Figures/X09_RandomForest_drivers.png)

*Impurity-based importance of design factors and soil properties; out-of-bag R² shown. Moderate R² for irrigation/drainage reflects strong soil × management interactions.* (data: E10-E16)

**What it shows and why.** A random forest ranks which inputs it actually needed to predict each output well, independent of any assumption about linearity. Irrigation is most controlled by the trigger setting and TAW together (the two tallest bars are close), which is exactly the soil-gated controllability story of Fig. 1/Key Synthesis stated in predictive-modelling terms rather than correlation terms. Drainage is dominated by soil identity (soil n, log Ksat, TAW) even more than by the management factors, consistent with Fig. 25's finding that soil sets the ceiling on drainage response. Yield achieves the highest out-of-bag R² (0.85) of the three, meaning yield is the most predictable output from these design factors, while irrigation and drainage's more moderate R² (0.44, 0.38) reflects genuine soil×management interaction that a factor-importance ranking alone cannot fully capture, the same interactions quantified directly in Figs. 46 and 67.

**Figure 64. Validation of re-runs**

![Validation of re-runs](Results/02_Additional_Figures/X10_Validation_reruns.png)

*1:1 comparison; median difference < 0.3 %, all within 2 %.* (data: Re-runs)

**What it shows and why.** Every point sits almost exactly on the 1:1 line (r = 1.0000 for yield, irrigation, drainage and N) because these 36 setups were deliberately re-run with daily output using Daisy 7.1.14 and compared against the original 7.1.12 batch results at the same annual resolution. This is a reproducibility check, not a new experiment: it confirms the daily-resolution figures used elsewhere in the catalogue (e.g. Figs. 19-20, 26, 28, 45, 57-59) are built on results consistent with the main batch run to within 2% (median under 0.3%, as stated in the project README), so conclusions drawn from the daily figures can be read alongside the annual ones without a version-mismatch caveat.

**Figure 65. PCA biplot**

![PCA biplot](Results/02_Additional_Figures/X11_PCA_biplot.png)

*Standardised outputs; points coloured by experiment; arrows = loadings.* (data: All)

**What it shows and why.** A PCA biplot compresses many correlated outputs into the two directions of greatest joint variation, and the arrow directions show which raw variables move together. Drainage, DPF, irrigation and soil evaporation point in a similar direction (upper right), meaning runs high in one tend to be high in the others, essentially the 'wet, high-throughput' axis of the system. Yield and N-uptake point in a distinct direction (lower right), separate from the water-loss cluster, meaning high yield does not automatically imply high water loss, they are correlated with the input drivers but not mechanically tied to each other. Water-stress days point opposite to yield, the same relationship quantified numerically in Fig. 62. The colour-by-experiment clustering shows E10-E16 (irrigation and mulch experiments) occupy a different region of this space than E1-E7, reflecting their different factor combinations.

**Figure 66. Parallel coordinates of best runs**

![Parallel coordinates of best runs](Results/02_Additional_Figures/X12_Parallel_coordinates_best_runs.png)

*Each line one Pareto-optimal run (min to max scaled).* (data: Pareto set)

**What it shows and why.** Each line is one of the 170 Pareto-optimal runs from Fig. 54, scaled 0-1 per axis so different units can share one plot; the coloured experiment groups show which parts of factor space actually produce trade-off-optimal outcomes. Lines cluster toward high yield and high IE (left two axes) while staying low on irrigation, drainage, soil evaporation and N-leached (right-hand axes), which is definitionally what Pareto-optimal means here. E12 and E4 (green and dark-yellow families) contribute a visibly dense band of lines, consistent with Fig. 54's finding that sensor-trigger-rain and method experiments dominate the optimal set; the wide vertical spread on the irrigation_mm axis shows Pareto-optimal solutions are not a single recipe, several different irrigation levels can all be optimal depending on which soil and method they are paired with.

**Figure 67. Variance decomposition**

![Variance decomposition](Results/02_Additional_Figures/X13_Variance_decomposition.png)

*Main-effect sums of squares per factor; remainder = interactions (non-additivity).* (data: E8-E15)

**What it shows and why.** This decomposes each experiment's outcome variance into how much is explained by each factor's main effect versus how much is left over as interaction (grey). E8's yield is almost entirely explained by soil identity alone (96%, top bar), meaning rainfall intensity and timing barely matter once soil is accounted for, the same conclusion as Fig. 47. E10's irrigation is split roughly 70/17/13% across soil, amount and window, with real but modest interaction. E14's irrigation is dominated by rain (93%), leaving little room for mulch's main effect or interaction to show up in this particular decomposition, even though Figs. 3-4 and 36-42 show mulch's effect is real and rain-dependent, precisely because that dependency is itself an interaction, which this chart's grey segment (8% for E14) is measuring, not erasing. Interaction shares are generally modest (8-32%) across experiments, meaning most of the outcome variance in this study is explained by main effects rather than higher-order interactions.

</details>


## License

MIT License, see [LICENSE](./LICENSE).

## Citation

If you use this repository, please cite it as:

Halilu, N. (2026). Coupled Water Fluxes and Pore-Scale Dynamics under Joint Precision Irrigation and Evaporation-Control Mulching: Mapping Non-Linear Soil-Atmosphere Feedback Loops. GitHub repository. https://github.com/halilunaziru73-creator/Coupled-Water-Fluxes-Pore-Scale-Dynamics-Precision-Irrigation-Mulching-Feedback-Loops

For the underlying dataset itself, please cite:

> Naziru Halilu. (2026). Data_coupled_water_fluxes_pore_scale_dynamics [Dataset]. Zenodo. [https://doi.org/10.5281/zenodo.23043626](https://doi.org/10.5281/zenodo.23043626)

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.23043626-2ea44f?style=flat-square&logo=zenodo&logoColor=white)](https://doi.org/10.5281/zenodo.23043626)

## Related work

- [NaCROP](https://github.com/halilunaziru73-creator/NaCROP): reference/crop evapotranspiration, soil-water balance, and irrigation scheduling for five crops around Zaria, Nigeria.
- [Digital Twin for Gully Biocontrol](https://github.com/halilunaziru73-creator/Digital-Twin-for-the-Evaluation-of-Experimental-Gully-Biocontrol-Using-Morning-Glory-Ipomoea-spp): a Bayesian-grounded digital twin for a different soil-water process, gully erosion, validated against real field-sensor data.
- [Geometry-Agnostic Contrastive Learning (GACL)](https://github.com/halilunaziru73-creator/Geometry-Agnostic-Contrastive-Learning-GACL): a separate line of work on crop-disease imaging, unrelated in method but part of the same broader digital-agriculture programme.

---

<p align="center">
  <a href="https://doi.org/10.5281/zenodo.23043626">
    <img src="Software/badges/data.svg" width="420" alt="DATA: Open on Zenodo">
  </a>
</p>

### Toward a stronger, predictive result

The three results above describe patterns in this dataset. A referee's strongest objection would be that they are
descriptive rather than predictive. The most direct way to answer that, not yet done here, would be:

- **A predicted, not fitted, threshold.** Derive the crossover in N2 analytically, for example from when saved
  evaporation exceeds the root zone's remaining storage headroom, then test whether the simulations agree, rather
  than locating the crossover by fitting the simulations after the fact.
- **A dimensionless predictor tested out of sample.** Screen candidates such as TAW divided by annual rain, or
  storage headroom divided by evaporation saved, using leave one soil out validation (fit on nine soils, predict
  the tenth), rather than reporting only the pooled fit across all ten.
- **Generalisation beyond ten soils.** Refit and test the trigger law (N1) on 100 or more soils drawn from a
  hydraulic database such as Rosetta, HYPRES or UNSODA.
- **A second model.** Reproduce the central collapse in HYDRUS-1D, AquaCrop or SWAP to show it is not specific to
  Daisy's numerics.
- **Field validation.** Compare against lysimeter or field sensor data, since everything here is simulation only.

None of these has been carried out. They are listed as the concrete next step, not as results, and are not claimed
as findings anywhere else in this README.

