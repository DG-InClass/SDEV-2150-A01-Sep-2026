# Client-side rendering: one document, many views

Open `index.html` directly in a modern browser. It is a single, self-contained
HTML file with inline CSS and JavaScript. No build, packages, internet connection,
or running lesson servers are needed.

Choose a sequence, then use **Play**, **Pause**, **Back**, **Step**, **Restart**,
the step slider, or the playback speed selector. The controls remain visible
when you scroll. Each sequence can be viewed independently:

1. **First visit:** request the HTML and application assets, run the initial
   route loader in the browser, fetch API data, then render the directory.
2. **Click Admin:** retain the document and current view while `adminLoader()`
   fetches data, then commit `/admin` and render the Admin view.
3. **Refresh /admin:** request a new document through Vite's SPA fallback,
   reload the application, run its initial Admin loader, and render again.

The moving markers represent network requests and responses. The browser panel
tracks the current URL, document identity, simplified application view, and
client-side code execution. The illustrated Network log distinguishes document
requests from fetch requests. Playback starts paused; reduced-motion preferences
replace moving markers with stationary ones.

## Basis and simplifications

Based on the local `2150-A01/src/lesson-21` demonstration, inspected on
2026-11-15:

- `frontend/src/main.jsx`, `router.js`, `App.jsx`, `components/Header.jsx`,
  `pages/ResourceDirectoryPage.jsx`, and `pages/AdminPage.jsx`.
- `backend/server.js`, including its optional `--slow` response delay.

The browser-side loaders call `fetchResources()`, which fetches
`http://localhost:3000/resources`. Both route components are imported up front.
The animation shows this app's behavior, rather than making a claim about all
React Router configurations.

The animation does not call the real API or embed the running application.
Assets are grouped, request timing is illustrative, and the delay stage models
the server's three-second slow mode at 1× speed. Reloads assume cache is disabled.
Development-tool and extension traffic is omitted. Expand the on-page notes for
the DevTools comparison exercise and documentation links.

This workspace already ignores `RnD` in `.gitignore`, so these local files are
not included in the documentation site's build or tracked by Git.
