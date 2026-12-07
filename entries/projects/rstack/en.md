---
title: "rstack"
type: project
layout: case-study
lang: en
slug: rstack
permalink: /entries/rstack/
date: 2026-04-01
year: 2026
label: "TOOL"
role: "Creator & Maintainer"
technologies: [Research Workflow, Claude Code, Codex, Antigravity, Provenance, Python]
code: "https://github.com/taixuann/rstack"
demo: "https://taixuann.github.io/rstack/"
paper: ""
excerpt: "A multi-host research workflow plugin that guides a scientific project from initial exploration and experimental design through analysis and manuscript writing."
---

## Overview

**rstack** is the research counterpart to engineering workflow plugins like pstack. It helps run scientific projects with explicit rigor: state the research question, select the right playbook for the current phase, delegate routine steps deliberately, and verify every reported number against a script or source file.

## Architecture & Capabilities

rstack organizes research into state-gated phases (`explore → design → analysis → write → closed`), supported by 20 playbooks, 27 principles, a `critic` review agent, and domain skills:

- **1. Analysis:** `analysis-plan`, `analysis-run`, `analysis-review`, and `package-results`, where every figure records its own provenance folder (inputs with hashes, scripts, environment, logs, and checks).
- **2. Experimental Design:** `experimental-design`, `statistical-power`, `hypotheses`, and `what-if-oracle` for deciding what to measure and how to test it.
- **3. Project Admin:** `project-admin`, `init`, and `setup-research` for maintaining `tasks.md`, phase gates, and exit reviews.
- **4. Literature, Intake & Writing:** `literature-review`, `inquiry`, `raw-intake`, and structured `write` playbooks (`paper-preparation`, `paper-critique`, `presentation`, `peer-review`), while keeping the scientist as the author of every paragraph.

## Cross-Host Support

Documentation is at [taixuann.github.io/rstack](https://taixuann.github.io/rstack/). The source is on GitHub at `taixuann/rstack`, and the plugin is installable across **Claude Code**, **Codex**, **Antigravity**, and **Hermes**, integrating with external tools including `raw-viewer`, `figrecipe`, `zotero-cli`, `qmd`, and `hyperresearch`.
