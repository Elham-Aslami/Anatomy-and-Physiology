# Anatomy Lab

A personal study release for musculoskeletal anatomy. Start with **Integrated Anatomy**, select **Biceps brachii**, then use **Attachment landmarks → Insertion · Radial tuberosity**. Rotate the arm and examine the relationship between the muscle and radius. Open **Practice Center** to test the same region.

This release contains 206 individually counted adult bones and an expanding muscle and joint atlas. It is intended for noncommercial education. Treat test scores as practice feedback. The database and model annotations have not undergone comprehensive independent medical review. Do not use them for diagnosis, treatment or credentialing.

## Open the app

- **Single file**. Download AnatomyLab.html and open the saved file in a current desktop browser with WebGL 2 enabled. All models, plates, fonts and application code are embedded. The file can take a few seconds to open. Chat and email attachment previews may disable scripts. The local edition starts with the first name Elham, editable under Settings.
- **Prebuilt site**. Extract the whole archive. Open a terminal in Anatomy-Lab. Run the appropriate command below, then open http://localhost:8080 in the same browser each time. Stop the server with Ctrl+C. Opening dist/index.html directly can block external model files.

Windows with Python installed

```powershell
py -m http.server 8080 --bind 127.0.0.1 --directory dist
```

macOS or Linux

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

The hosted build starts with a blank name. No login, API key, analytics service or external model server is required. The source links in References need internet access.

## Study guide

1. Press **Ctrl+K**, **Cmd+K** or **/** outside a session to search. Try ACL, biceps or a named vertebra. Open a record to compare structures, take notes, bookmark it or start practice.
2. Use the skeletal, muscular and joint viewers for focused study. In Integrated Anatomy, use layer controls to combine systems. Drag to rotate, scroll or pinch to zoom and right-drag to pan. Use the view menu for standard orientations. Select Focus to recenter. Isolate removes surrounding structures and Fade retains context. Reset restores the view. A pin identifies a landmark. A joint context view displays related anatomy.
3. In Practice Center choose a region, topic, answer format and difficulty. Check the available count before starting. Find the structure uses selected regional bone sets. Image stations use static model renders. Text mode avoids WebGL. Matching selects one compatible category. Scored descriptions use choices to avoid grading free prose.
4. Examination Center delays results until submission. Set total minutes and station seconds independently, using zero for no limit. Without a station limit, return to prior questions with the numbered buttons. A station timer advances automatically. It includes loading time, so load the desired system before starting a short timed test.
5. Save flashcard decks, reveal each response, then rate recall. Review Center prioritizes due facts. A miss schedules a retry in ten minutes. Good advances through 1, 3, 7, 14, 30 and 60 days. Hard and Easy modify those intervals. Five consecutive successes mark the individual fact mastered. My Progress tracks performance separately by prompt.
6. **Settings → Export study data** creates a JSON backup. Do this before moving the file, changing browser, changing site or clearing local data. Import an Anatomy Lab backup to replace the current profile. Compatible earlier app histories are kept separately. Use only trusted backups. Browser storage is local to the current origin and profile. File storage and private browsing can be temporary. Finish a session to save it. There is no cloud synchronization or recovery of unfinished attempts.

## Build and maintain

Use Node.js 24 and npm with access to the package registry. The included dist folder already works without building.

```sh
npm ci
npm test
npm run coverage
npm run build
```

The build writes dist and replaces ../AnatomyLab.html. Keep personal edits elsewhere. npm start uses Python 3 to serve dist. The tests/browser folder contains additional smoke tests. See [testing](docs/Testing.md).

| Path | Responsibility |
| --- | --- |
| data/anatomy.json | Canonical entries, stable IDs, aliases, fields, references, model names, local marker positions and relation IDs |
| data/plates.json and data/credits.json | Image station IDs, source links, bundled license texts |
| src/main.js | Screens, study sessions, navigation, controls, notes and persistence |
| src/engine.js and src/legacy.js | Question construction, scoring, normalization, scheduling and import compatibility |
| src/viewer.js and src/resources.js | Three.js, orbit controls, model caching, selection and resource locations |
| src/style.css and src/icons.js | Responsive themes and icons |
| assets and licenses | Three GLB layers, Draco decoder, local font, images and notices |
| docs | [Audit, coverage and backlog](docs/Audit.md), [test report](docs/Testing.md) and CSV inventories |

Keep IDs stable across releases. Add reciprocal links and map only exact model names. Set review to true on supplemental muscle entries pending review. Add only supported fields to scored. Inspect a question in its actual camera view and rerun tests before expanding the assessed set. Rebuild the marker distance report if a model or coordinate changes. The coverage command refreshes the database inventories only.

## Install and deploy

A separate local Git repository was created. Neither original project was changed. No remote was created and no site was published. Use the included bundle with Git to recover the initial commit if desired, or work directly from the extracted directory.

1. Review [source terms](docs/Audit.md) and confirm redistribution rights for your intended audience. Keep all attribution and notices. Do not deploy personal backups or workbook files.
2. Create an empty GitHub repository named Anatomy-Lab. Push the main branch from the cloned bundle or initialize the extracted project with Git and commit its source. Keep the hidden .github directory. The dist folder is regenerated by the workflow.
3. In repository Settings → Pages, choose GitHub Actions. In Actions run **Publish Anatomy Lab** manually. It tests and builds the site before deploying only dist. Alternatively serve the contents of dist from a static HTTPS host with WebAssembly support. The app uses relative links and works under a project subpath.
4. Visit the HTTPS site, let the first cache download finish, reload and verify offline operation. Use your browser's Install option or Add to Home Screen where supported. A service worker needs HTTPS or localhost. It precaches all assets for offline use. Model decoding is deferred by system. A device may evict cached files. Reopen online after updates. The standalone HTML works separately from PWA installation.

See [Audit.md](docs/Audit.md) before relying on any one structure or distributing the project.
