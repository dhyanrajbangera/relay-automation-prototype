# RELAY

**Independent AI automation and workflow engineering project by Dhyan Raj Bangera.**

Relay explores practical ways to reduce repetitive work for local businesses while keeping people in control. The site presents capability concepts and three browser-based prototypes. It does not claim client deployments, revenue, or measured business outcomes.

## Project lab

### Customer support prototype

A small chat interface for a fictional repair shop. It matches common questions against a fixed local sample FAQ, keeps conversation history for the current page session, and routes unknown questions to a human. It does not use an AI model or a network service.

### Lead management prototype

Add, edit, search, filter, update, and remove fictional leads. The pipeline statistics update with the records. State persists in browser `localStorage` and stays on the current device. Use **Reset sample data** to return to the starter set.

### Workflow builder prototype

Arrange trigger, condition, and action stages; add, remove, or reorder them; then run a timed simulation with per-stage status and logs. No external trigger or business service is connected.

The hero workflow visualization is also interactive. All examples use simulated data. Do not enter real customer information.

## Run locally

The project has no package dependencies or build step. Serve the repository root with any static HTTP server. For example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`. Serving over HTTP is needed for JavaScript modules; opening the HTML directly with `file://` may block them.

## Contact form configuration

The contact form validates the fields and prepares a message locally. It never submits to a server. Set `CONTACT_EMAIL` in `js/config.js` to an inbox you control to open a prefilled email draft. Visitors must review and send the draft in their own email app. If no address is configured, the page offers a copyable draft and clearly says nothing was sent.

## Deploy to GitHub Pages

The site deploys automatically with GitHub Actions whenever code is pushed to `main`. The workflow in `.github/workflows/deploy-pages.yml` publishes the static site files from the repository root; no package install or build step is needed. GitHub Pages is configured to use GitHub Actions as its publishing source. The workflow can also be started manually from the Actions tab. `404.html` provides the not-found page.

Live project URL: <https://dhyanrajbangera.github.io/relay-automation-prototype/>.

## Structure

- `index.html` — semantic page structure, metadata, and prototype controls
- `styles.css` — responsive dark theme, focus states, reduced-motion handling, and component styles
- `js/main.js` — navigation and progressive section reveals
- `js/hero-workflow.js` — interactive hero workflow preview
- `js/chat.js` — local sample FAQ chat
- `js/leads.js` — lead management and local persistence
- `js/workflow-builder.js` — editable workflow stages and execution simulation
- `js/contact.js` and `js/config.js` — validation and configurable email-draft behavior
- `favicon.svg` and `social-preview.svg` — project identity assets
- `404.html` — GitHub Pages not-found page
- `.nojekyll` — serve the static project without Jekyll processing

## Privacy and scope

No analytics, external APIs, backend, or real business integrations are used. Lead samples are fictional and stored only in local browser storage. The support and workflow prototypes use deterministic local examples.

## License

No license is included. The repository is public, but no reuse rights are granted unless a license is added.
