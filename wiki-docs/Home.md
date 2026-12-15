# AXON — Agentic B2B Core

Modular B2B infrastructure featuring a `#060505` (Black), `#F2ECE1` (Cream), and `#E0222D` (Fire-Red) interface paired with Python, PHP, and Java backend modules.

## Agentic Architecture
- **Planner:** Parses incoming B2B tasks and sets execution context.
- **Python Worker (`backend/python/app.py`):** Handles `/health` and `/task` JSON endpoints.
- **PHP Gateway (`backend/php/api.php`):** Validates and handles gateway payloads.
- **Java Core (`backend/java/AxonCore.java`):** Executes core service routing logic.
- **Frontend HUD (`index.html`, `src/style.css`, `src/app.js`):** Shows live pipeline stages, execution stream logs, and module inspection.

## Pages
- [[Home]]
- [[Agentic-Workflow]]
- [[Roadmap]]
