# AXON — Agentic B2B Core

Minimalist B2B infrastructure and execution HUD featuring a `#060505` (Black), `#F2ECE1` (Cream), and `#E0222D` (Fire-Red) interface paired with Python, PHP, and Java backend modules.

## Quick Start (Local)
1. Run `python backend\python\app.py` in terminal to start the worker on `http://127.0.0.1:8088`.
2. Open `index.html` in your browser and trigger a task from the HUD to view live execution logs.

## Repository Structure
- `index.html`, `src/style.css`, `src/app.js` — Frontend HUD, styling, and task execution client
- `backend/python/app.py` — Local HTTP worker (`127.0.0.1:8088`) handling `/health` and `/task`
- `backend/php/api.php` — PHP gateway module
- `backend/java/AxonCore.java` — Java core service module
- `wiki-docs/` — Source documentation for GitHub Wiki (`Home`, `Agentic-Workflow`, `Roadmap`)
