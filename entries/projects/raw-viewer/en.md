---
title: "RawView"
type: project
layout: case-study
lang: en
slug: raw-viewer
permalink: /entries/raw-viewer/
date: 2026-04-15
year: 2026
label: "TOOL"
role: "Creator & Maintainer"
technologies: [Rust, SwiftUI, Tauri, Scientific Data, CLI, Publication Plots]
code: "https://github.com/taixuann/raw-viewer"
demo: ""
paper: ""
excerpt: "An offline, strictly read-only desktop viewer and agentic CLI for laboratory instrument raw data, with publication-style plots."
---

## Overview

**RawView** is an offline, read-only scientific measurement viewer and CLI built to inspect laboratory instrument raw data directly from the local filesystem. It removes the manual friction of spreadsheets and ad-hoc scripts before plotting and analysis begin.

## Core Design Principles

- **100% Offline & Local:** Zero telemetry and zero cloud dependencies; experimental runs stay on the researcher's machine.
- **Strict Read-Only Guarantee:** Never mutates, moves, or tags original raw data files in `data/raw/`. Indexes and caches live outside the project repository.
- **Rust Core + Native Frontends:** Pairs a fast Rust parsing core with native desktop frontends (SwiftUI on macOS, Tauri on Windows and Linux) and an automation-first CLI.
- **Smart Filename Grammar Engine:** Extracts structured metadata (`date`, `sample`, `device`, `mode`, `remarks`) from laboratory filename conventions.
- **Publication-Style Presets:** Styling presets calibrated to dimensions and typography for Nature, Science, ACS, and IEEE.
- **Agent-Ready CLI:** Provides `--json` envelopes, deterministic exit codes, and built-in skills (`set-grammar`, `set-profile`, `setup-rawviewer`) for AI coding agents such as Claude Code, Codex, and Antigravity.

## Supported Workflows

- Inventory `data/raw/` and match instrument files against per-project profiles (Keithley 2400, Autolab CV/EIS, Keysight, etc.) after explicit project approval.
- Inspect and export structured measurements via `raw-viewer doctor`, `raw-viewer grammar test`, `raw-viewer profiles list`, `raw-viewer files scan`, and `raw-viewer files inspect`.
