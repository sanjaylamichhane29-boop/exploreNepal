# Explore Nepal

A premium, responsive static website project about Nepal, built with HTML, CSS and vanilla JavaScript.

## Run locally

Because the site loads JSON with `fetch()` and uses JavaScript modules, open it through a local development server rather than double-clicking `index.html`.

### Option 1: VS Code Live Server
1. Open the `explore-nepal` folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

### Option 2: Python
From this folder, run:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500` in your browser.

## Project structure

- `index.html` — homepage
- `assets/css/` — modular stylesheets
- `assets/js/` — JavaScript entry point and feature modules
- `data/` — JSON content used by the site
- `pages/` — topic pages grouped by subject
- `assets/images/` — local image assets (add optimised images here)
- `assets/icons/` — icons and interface graphics
- `assets/maps/` — map assets

## Current homepage features

- Responsive navigation with mobile menu
- Light/dark theme toggle (saved in local storage)
- Search suggestions for the initial topic sections
- Province cards generated from JSON
- Responsive content sections and image cards

## Important content note

This is the initial foundation, not a finished reference encyclopedia. Verify facts with reliable sources before publishing detailed articles. Keep source links and a last-reviewed date for factual pages. External Unsplash images are temporary visual assets; replace them with properly licensed, optimised images before public launch.

## Growing the project

Add content as reusable page templates and structured JSON rather than creating hundreds of empty files. A large site is easier to maintain when each topic has a clear content structure, shared components and consistent navigation.
