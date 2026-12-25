# Floor Plan CAD

[Open Floor Plan CAD](https://nosejam.github.io/cad-floorplan/)

Draw dimensioned floor plans, prepare sheets for permit submissions, and record building systems such as outlets, plumbing fixtures, and HVAC equipment. The editor runs entirely in your browser. Local editing needs no account, server, or installation.

## Start a drawing

1. Open the editor or choose **Load JSON** to continue an existing plan.
2. Select **Wall** (`W`), click a starting point, and move the pointer in the desired direction. Click the endpoint or type a length in decimal feet and press **Enter**. For example, enter `12.5` for 12 feet 6 inches. Press **Esc** to finish.
3. Add doors, windows, stairs, dimensions, and room labels. Use **Select** (`V`) to edit an object's properties in the **Selection** panel.
4. Open **Layers & Snap** to adjust the grid, snapping, and visible layers.
5. Choose **Save JSON** to download an editable copy. Keep all floors of a building in one file.

## Measure a room

The editor stores wall centerlines. With **Wall** active, choose a thickness in inches and choose the start and end references independently. For a measured room, select **Inside** at both ends, click the first point, move the pointer in the direction of the wall, type the clear distance in feet, and press **Enter**. Continue around the room and snap to the first point to close it.

For a 12-foot centerline with 4½-inch return walls meeting it at right angles, the spans are:

| Start A | End B | Measured span |
| --- | --- | --- |
| Inside | Inside | 11 ft 7½ in |
| Centerline | Centerline | 12 ft |
| Inside | Outside | 12 ft |
| Outside | Outside | 12 ft 4½ in |

Select an existing wall to see **A** and **B** on the drawing. Changing references changes the reported span without moving the wall. Choose which end to hold fixed, then edit **Span (ft)** to resize. Use **Add linked dimension** for a measurement that tracks the wall. The **Dim** tool also links a new dimension when you select both endpoints of one wall. Other dimensions, including older annotations, remain independent.

At a corner, the editor uses the adjoining wall's thickness and the angle between walls. Inside measures to the near face and Outside to the far face. At an open end the editor assumes a perpendicular return of the same thickness. Recheck the span after adding a different return or changing thickness. At a complex junction the editor favors a through wall, then the most perpendicular return. Check these junctions before using a drawing for a permit.

## Keep walls connected

- **Auto-join** connects matching endpoints as you draw or drag a handle. An endpoint on another wall creates a sliding point-on-wall constraint. **Lock axes** adds horizontal or vertical constraints to new axis-aligned walls while Ortho is on.
- For a drawing made before constraints were available, choose **Layers & Snap → Join touching walls**. This applies to the current floor. Undo reverses it.
- Select a wall, scroll to **Constraints**, choose a relation, and select a reference wall from the list or Shift-click it. For a corner, choose **Coincident** and check the A/B endpoints. Click **Add constraint**. Click **×** on a relation to remove it.
- Use **Midpoint** to attach an endpoint to the center of a wall. **Parallel**, **Perpendicular**, **Collinear**, and **Angle between** control direction or alignment. Angles are clockwise from the reference. **Tangent** joins two straight walls end to end on one line. Curved walls are not supported.
- **Equal length** and **Lock length** use centerline lengths. **Fix wall** holds both endpoints. Incompatible edits are rejected. Remove conflicting axis or length locks before changing a wall's direction or size.

Constraints apply to walls. Check the placement of doors, windows, labels, and fixtures after moving walls. Matching wall fills share a hatch across intersections on the sheet and in SVG, PNG, and PDF. DXF exports wall centerlines.

## Work with multiple floors

Use the **Floor** dropdown to switch drawings. **+ Add** creates a blank floor. **Duplicate** copies a floor so you can reuse its layout and edit it independently. **Rename** and **Delete floor** affect the selected floor. Each floor has its own title block, sheet layout, geometry, constraints, and symbols.

To combine existing files, load the first plan, then choose **Load JSON**, check **Add as floors in the current building**, and choose the next file. Without the checkbox, loading replaces the whole building.

**Save JSON** includes all floors and the current selection in one file, locally or on Google Drive. Older single-plan files open as Floor 1. A single drawing named Floor 1 keeps the original top-level drawing format. Named or multi-floor projects use version 2 with an array of named plans and a zero-based active floor index. Use the updated editor to open these files. Print, PDF, DXF, SVG, and PNG use only the active floor.

## Choose where to load or save JSON

Click **Load JSON** or **Save JSON** and choose a location.

- **This device** opens a local file or downloads a dated JSON copy.
- **Google Drive** on the hosted editor lets you choose **Continue with Google**. Select your Google account and grant access when prompted. Loading opens Google Picker. Saving creates a new JSON copy in My Drive, even if another file has the same name. While the app is in testing, use an account on its test-user list.
- **Manual transfers** are available in the offline editor or when sign-in is unavailable. To load a plan, download it in Drive, return to the editor, and click **Choose downloaded JSON**. To save, click **Download JSON copy**, open Drive, and drag the downloaded file into the desired folder.
- **Synced folder** is available under **Google Drive** if you use Google Drive for desktop. Choose your Google Drive folder in the system file window. If the browser does not support choosing a save location, move the download into the synced folder yourself.

Signing in to Chrome alone does not grant the editor access to your Drive. Browser autosave stays local in all cases.

## Record an outlet's circuit

Under **MEP & Stairs**, choose a duplex outlet and click to place it. Select the outlet and enter a label such as `Panel A / Circuit 12` in **Custom Tag**. Save the plan as JSON to keep the tag with the outlet. Use the electrical layer to show or hide the symbols.

## Prepare a sheet

Open **Sheet / Title Block** to set the paper size, title block layout, project details, scale note, and general notes. The editor supports Letter and 11 × 17 inch sheets.

Use **Scope** and enable **Show Scope Box** to mark the limit of work. Click **Drafting** to switch to permit mode for black-and-white output with areas outside the scope faded. Check the dimensions, scale, and local submission requirements before filing.

| Output | Use |
| --- | --- |
| Save JSON | Editable project, including geometry, notes, and symbol tags |
| Print / PDF | Print a sheet or choose Save as PDF in the browser's print dialog |
| DXF | Exchange drawing geometry with CAD software in inches |
| SVG | Vector drawing |
| PNG | 3,000-pixel-wide image |

## Autosave and privacy

The editor keeps one working building, including all its floors, in browser storage for the current site. Refreshing or reopening the editor restores that plan when storage is available. The hosted editor and a local HTML copy have separate storage. Use **Save JSON** and **Load JSON** to move a plan between them.

**Save JSON before switching plans or clearing browser data.** Autosave does not update a downloaded file. **Close Plan** clears the browser autosave and undo history after confirmation and opens a blank drawing. Saved files stay on disk.

The editor reads JSON locally and does not upload your plans to GitHub. Keep building files outside the public repository. The included `.gitignore` excludes JSON plans and common drawing exports.

## Run offline or publish changes

Download [floorplan_cad.html](https://github.com/nosejam/cad-floorplan/raw/refs/heads/main/floorplan_cad.html) and open it in a browser. All editor code and styles are in that file.

GitHub Pages publishes the repository root from `main`. The site's `index.html` opens `floorplan_cad.html` so the hosted and offline versions use the same code. Push updates to `main` to redeploy.

## Browser regression tests

With Node.js, Playwright, and its Chromium browser installed, run `node tests/editor.cjs` from the repository root. The test uses a fresh browser context and synthetic drawings. Pass the full URL of the hosted editor as the first argument to check a deployment.

## Optional direct Google Drive integration for site owners

If you host your own copy, replace the public settings with your own Google Cloud project values or clear them to disable sign-in. Configure this once per deployment to let users choose their own Google account and open files with Google Picker. No backend or client secret is needed.

1. In one [Google Cloud project](https://console.cloud.google.com/), enable Google Drive API and Google Picker API. Configure the OAuth audience and consent screen for the `https://www.googleapis.com/auth/drive.file` scope. Add test users if the app is in testing.
2. Create a **Web application** OAuth client. Add the editor's origin to **Authorized JavaScript origins**, e.g. `https://nosejam.github.io` without the repository path. For local testing, add the exact localhost origin and port.
3. Create a browser API key restricted to Google Picker API and Google Drive API. Allow both the hosting site (e.g. `https://nosejam.github.io/*`) and the Picker iframe (`https://docs.google.com/*`) under website restrictions. Follow the [Google Picker setup guide](https://developers.google.com/workspace/drive/picker/guides/sample).
4. In `floorplan_cad.html`, set the three public values in `const DRIVE`. Use the web client ID for `clientId`, the numeric project number as a string for `appId`, and the restricted browser key for `apiKey`. Never put a client secret, access token, or service account key in this repository.
5. Serve the editor over HTTPS or localhost. Under **Google Drive**, click **Continue with Google** and allow the pop-up. Test a new save and open the resulting JSON file with Picker.

Direct saves create a new copy in My Drive each time. Files with identical names can coexist. Only the requested transfer uses the temporary access token. The editor does not store it in project files or browser storage. Direct sign-in is disabled for local `file://` copies.
