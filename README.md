# MediStock AI

A browser-based demonstration dashboard for medicine inventory and healthcare supply intelligence.

## Features
- Medicine inventory and facility-level views
- Stockout risk estimates based on simulated 7-day consumption history
- Expiry monitoring and FEFO recommendations
- Simulated inter-facility redistribution proposals with human authorization
- Procurement planning and draft purchase orders
- CSV export

## Run locally
Open `index.html` in a modern browser. Alternatively run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Automated checks
Requires Node.js 18 or later:
- `npm test` runs the regression and static safety checks.
- `npm run check` checks JavaScript syntax and verifies HTML/DOM wiring.

These checks are not a substitute for full browser, integration, security, or clinical validation.

## Data and safety notice
This is an educational prototype. Facilities, medicine stock levels, consumption histories, forecasts, transfers, and purchase orders are simulated. It is not connected to hospital systems and must not be used for real clinical, dispensing, procurement, or patient-care decisions.
