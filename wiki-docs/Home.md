# AXON — Agentic B2B Core

Modular B2B workflow and execution HUD featuring a `#060505` (Black), `#F2ECE1` (Cream), and `#E0222D` (Fire-Red) interface paired with Python, PHP, and Java backend components.

## Positioning
- **Startup Vision:** Streamline B2B task routing, payload checks, and multi-step execution logs with a clean operator interface.
- **Internship & Engineering Scope:** Demonstrates end-to-end UI flow, local API integration (``127.0.0.1` port `8088` (local machine only)`), Git/GitHub CLI (`gh`) automation, and modular project organization.

## Architecture
- **Planner:** Breaks down B2B tasks and sets execution context.
- **Python Worker (`backend/python/app.py`):** Serves local `/health` and `/task` endpoints on port `8088`.
- **PHP Gateway (`backend/php/api.php`):** Handles gateway payload structure and validation.
- **Java Core (`backend/java/AxonCore.java`):** Models core service routing logic.
- **Frontend HUD (`index.html`, `src/style.css`, `src/app.js`):** Displays pipeline stages, live execution stream logs, and module details.

## Wiki Pages
- [[Home]]
- [[Agentic-Workflow]]
- [[Roadmap]]

