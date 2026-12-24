# Refuge City Church Website

A responsive six-page static website for Refuge City Church: Home, About, Gatherings, Resources, Get Involved, and Contact & Visit Us.

## Run locally

From the project directory, start a simple local server:

```powershell
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). A local server is recommended so browser navigation, image loading, and scripts behave consistently.

## Project structure

```text
index.html                 Home page
about.html                 About page
gatherings.html            Gatherings page
get-involved.html          Get Involved page
resources.html             Resources page
visit.html                 Contact and Visit Us page
assets/
  images/home/             Supplied and optimized Home page photos
  images/visit/            Supplied Contact & Visit hero photo
  images/resources/        Optimized Resources page photos
  images/get-involved/     Get Involved design photography
css/
  main.css                 Imports the shared stylesheet architecture
  base/                    Reset, design tokens, and typography
  components/              Shared header, footer, buttons, and cards
  layout/                  Containers and reusable section patterns
  pages/                   Page-specific styles, including visit.css
js/
  main.js                  Shared page initialization
  components/              Shared navigation, footer, menu, and animations
  pages/                   Page-specific behavior, including visit form validation
```

## Images and other assets

Add images to the matching `assets/images/<page>/` folder and reference them with relative paths, for example `assets/images/visit/example.jpg`. Keep images appropriately sized and compressed. Shared fonts or icons can be placed in `assets/fonts/` or `assets/icons/`.

The Home, Resources, Get Involved, and Visit pages use supplied design photography. The Resources page shows clear empty states for messages, audio, and written materials until real resources are available; it does not link to sample or unavailable media. The Visit form validates locally and prepares an email for the visitor to review and send; the static site does not submit messages to a server.

## Shared CSS and JavaScript

`css/main.css` imports the reset, global variables, typography, shared components, layout rules, and page styles. Put reusable colors, spacing, and typography in `css/base/variables.css`; keep component styles in `css/components/`; and keep page-specific rules in `css/pages/`.

The shared navigation and footer are rendered by `js/components/navigation.js` and `js/components/footer.js`. Mobile menu behavior and optional scroll-reveal effects are in their own component scripts. Each HTML page includes the shared scripts, while `js/main.js` initializes the components and the active navigation state.

## Adding another page

1. Add a new HTML file at the project root and set its `data-page` value on `<body>`.
2. Include the shared header and footer mount elements, `css/main.css`, and the shared component scripts used by the existing pages.
3. Add a navigation entry in `js/components/navigation.js` and the matching footer link in `js/components/footer.js`.
4. Add page-specific styles in `css/pages/` and import the stylesheet from `css/main.css` if needed. Put page-only behavior in `js/pages/`.
5. Use relative paths for internal links and assets.
