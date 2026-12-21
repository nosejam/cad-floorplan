# Floor Plan CAD

[Open Floor Plan CAD](https://nosejam.github.io/cad-floorplan/)

Draw dimensioned floor plans, prepare sheets for permit submissions, and record building systems such as outlets, plumbing fixtures, and HVAC equipment. The editor runs entirely in your browser. It needs no account, server, or installation.

## Start a drawing

1. Open the editor or choose **Load JSON** to continue an existing plan.
2. Select **Wall** (`W`), click a starting point, and move the pointer in the desired direction. Click the endpoint or type a length in decimal feet and press **Enter**. For example, enter `12.5` for 12 feet 6 inches. Press **Esc** to finish.
3. Add doors, windows, stairs, dimensions, and room labels. Use **Select** (`V`) to edit an object's properties in the **Selection** panel.
4. Open **Layers & Snap** to adjust the grid, snapping, and visible layers.
5. Choose **Save JSON** to download an editable copy. Keep a separate file for each building or floor.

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

The editor keeps one working plan in browser storage for the current site. Refreshing or reopening the editor restores that plan when storage is available. The hosted editor and a local HTML copy have separate storage. Use **Save JSON** and **Load JSON** to move a plan between them.

**Save JSON before switching plans or clearing browser data.** Autosave does not update a downloaded file. **Close Plan** clears the browser autosave and undo history after confirmation and opens a blank drawing. Saved files stay on disk.

The editor reads JSON locally and does not upload your plans to GitHub. Keep building files outside the public repository. The included `.gitignore` excludes JSON plans and common drawing exports.

## Run offline or publish changes

Download [floorplan_cad.html](https://github.com/nosejam/cad-floorplan/raw/refs/heads/main/floorplan_cad.html) and open it in a browser. All editor code and styles are in that file.

GitHub Pages publishes the repository root from `main`. The site's `index.html` opens `floorplan_cad.html` so the hosted and offline versions use the same code. Push updates to `main` to redeploy.
