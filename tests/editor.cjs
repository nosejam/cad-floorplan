const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  });
  try {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage();
    p.setDefaultTimeout(7000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(process.argv[2] || pathToFileURL("floorplan_cad.html").href);
    const ev = (fn) => p.evaluate(fn);
    const xy = (x, y) =>
      p.evaluate(
        ([x, y]) => {
          const pt = new DOMPoint(wx(x), wy(y)).matrixTransform(
            drawingWorldEl.getScreenCTM(),
          );
          return [pt.x, pt.y];
        },
        [x, y],
      );
    const near = (x, y) => assert(Math.abs(x - y) < 1e-5, x + " != " + y);
    await p.click("[data-tool=wall]");
    await p.selectOption("#draft-start", "inside");
    await p.selectOption("#draft-end", "inside");
    await p.mouse.click(...(await xy(5, 5)));
    for (const [x, y, l] of [
      [14, 5, 12],
      [17.375, 13, 10],
      [8, 15.375, 12],
      [5, 5, 10],
    ]) {
      await p.mouse.move(...(await xy(x, y)));
      await p.keyboard.type(String(l));
      await p.keyboard.press("Enter");
    }
    await p.keyboard.press("Escape");
    const spans = await ev(() => data.walls.map((w) => wallSpan(w).length));
    [12, 10, 12, 10].forEach((expected, i) => near(spans[i], expected));
    assert.equal(await ev(() => data.constraints.length), 8);
    await p.mouse.click(...(await xy(10, 5)));
    await p.click("#wall-dim");
    await p.fill("#w-len", "14");
    await p.press("#w-len", "Enter");
    near(await ev(() => wallSpan(data.walls[2]).length), 14);
    await p.mouse.move(...(await xy(19.375, 10)));
    await p.mouse.down();
    await p.mouse.move(...(await xy(21.375, 10)), { steps: 5 });
    await p.mouse.up();
    near(await ev(() => drawingDimensions()[0].length), 16);
    assert.equal(
      await ev(() => data.walls[1].x1),
      await ev(() => data.walls[0].x2),
    );
    await p.click("#btn-undo");
    near(await ev(() => wallSpan(data.walls[2]).length), 14);
    await p.click("#btn-redo");
    near(await ev(() => wallSpan(data.walls[2]).length), 16);
    assert.deepEqual(errors, []);
    console.log("Input and drag passed");
    await p.locator("#layer-walls .cad-selectable").first().click();
    await p.selectOption("#w-ref2", "outside");
    near(await ev(() => drawingDimensions()[0].length), 16.375);
    await p.selectOption("#w-ref1", "outside");
    near(await ev(() => drawingDimensions()[0].length), 16.75);
    await p.selectOption("#relation", "length");
    await p.click("#apply-rule");
    await p.fill("#w-len", "19");
    await p.press("#w-len", "Enter");
    near(await ev(() => wallSpan(data.walls[0]).length), 16.75);
    assert.equal(
      await ev(
        () =>
          document.querySelectorAll(
            '#layer-walls path[fill="url(#pat-wall-hatch)"]',
          ).length,
      ),
      1,
    );
    assert(await ev(() => getCleanExportSVG().str.includes("16'-9\"")));
    p.once("dialog", (d) => d.accept("Second floor"));
    await p.click("#floor-copy");
    await p.locator("#layer-walls .cad-selectable").first().click();
    await p.fill("#w-thick", "8");
    await p.press("#w-thick", "Enter");
    await p.click("[data-rtab=sheet]");
    await p.selectOption("#sh-size", "letter");
    await p.selectOption("#floor-list", "0");
    assert.equal(await ev(() => ui.sheetSize), "tabloid");
    near(await ev(() => data.walls[0].thickness), 4.5);
    await p.reload();
    assert.equal(await ev(() => building.floors[1].plan.walls[0].thickness), 8);
    const load = async (buffer, append = false) => {
      await p.click("#btn-load-json");
      if (append) await p.check("#append-floors");
      const wait = p.waitForEvent("filechooser");
      await p.click("#file-local");
      await (
        await wait
      ).setFiles({ name: "test.json", mimeType: "application/json", buffer });
      await p.waitForSelector("#file-dialog", { state: "hidden" });
    };
    await load(
      Buffer.from(
        JSON.stringify({
          meta: { title: "Original format" },
          walls: [
            { id: "f", x1: 0, y1: 0, x2: 20, y2: 0, thickness: 8 },
            { id: "g", x1: 10, y1: 0, x2: 10, y2: 6, thickness: 4 },
          ],
        }),
      ),
      true,
    );
    assert.equal(await ev(() => building.floors.length), 3);
    await p.click("[data-ltab=layers]");
    await p.click("#connect-existing");
    assert.equal(await ev(() => data.constraints[0].kind), "onWall");
    await ev(() => {
      data.walls[1].startRef = "inside";
      solveWalls([{ ...data.walls[0], y1: 1, y2: 1 }]);
      render();
      pushHistory();
    });
    near(await ev(() => wallSpan(data.walls[1]).length), 5 - 4 / 12);
    await p.click("#btn-save-json");
    const wait = p.waitForEvent("download");
    await p.click("#file-local");
    const saved = fs.readFileSync(await (await wait).path());
    p.once("dialog", (d) => d.accept());
    await p.click("#btn-close-plan");
    assert.equal(await ev(() => building.floors.length), 1);
    await load(saved);
    assert.equal(await ev(() => data.meta.title), "Original format");
    assert.equal(await ev(() => building.activeFloor), 2);
    await p.selectOption("#floor-list", "1");
    assert.equal(await ev(() => ui.sheetSize), "letter");
    near(await ev(() => data.walls[0].thickness), 8);
    await p.selectOption("#floor-list", "0");
    near(await ev(() => drawingDimensions()[0].length), 16.75);
    assert.equal(await ev(() => data.constraints.length), 9);
    assert.deepEqual(errors, []);
    console.log(
      "Dimensions, locks, linked dimension export, floor isolation, legacy T-junction, autosave and multi-floor JSON passed",
    );
    const mixed = await ev(() => {
      importProject(
        JSON.stringify({
          walls: [
            {
              id: "side",
              x1: 0,
              y1: 0,
              x2: 10,
              y2: 0,
              startRef: "inside",
              endRef: "outside",
            },
            { id: "near", x1: 0, y1: 0, x2: 0, y2: 8, thickness: 6 },
            { id: "far", x1: 10, y1: 0, x2: 10, y2: -6, thickness: 4 },
          ],
        }),
      );
      return wallSpan(data.walls[0]);
    });
    near(mixed.x1, 6 / 24);
    near(mixed.x2, 10 + 4 / 24);
    const diagonal = await ev(() => {
      data.walls[0].thickness = 6;
      data.walls[1].x2 = 8;
      return wallSpan(data.walls[0]).x1;
    });
    near(diagonal, 0.25 * (Math.SQRT2 + 1));
    console.log("Mixed faces, unequal thicknesses and angled returns passed");
    for (const kind of [
      "coincident",
      "parallel",
      "perpendicular",
      "equal",
      "collinear",
      "tangent",
      "angle",
      "horizontal",
      "vertical",
      "length",
      "midpoint",
      "onWall",
      "fixed",
    ]) {
      await ev(() => {
        importProject(
          JSON.stringify({
            walls: [
              { id: "a", x1: 0, y1: 0, x2: 8, y2: 4 },
              { id: "b", x1: 10, y1: 4, x2: 20, y2: 4 },
            ],
          }),
        );
        ui.selected = { type: "wall", id: "a" };
        renderInspector();
        render();
      });
      await p.selectOption("#relation", kind);
      await p.click("#apply-rule");
      const result = await ev(() => {
        const [a, b] = data.walls;
        const rule = data.constraints[0];
        if (!rule) return { error: "no constraint" };
        const moved = solveWalls([{ ...b, x1: 12, y1: 6, x2: 23, y2: 10 }]);
        const delta = wallAngle(a) - wallAngle(b);
        const side = (t) =>
          Math.abs(
            (t.x - b.x1) * (b.y2 - b.y1) - (t.y - b.y1) * (b.x2 - b.x1),
          ) / wallLength(b);
        return {
          moved,
          check: {
            parallel: Math.sin(delta),
            perpendicular: Math.cos(delta),
            angle: delta - Math.PI / 4,
            equal: wallLength(a) - wallLength(b),
            tangent:
              separation(endpoint(a, 2), endpoint(b, 1)) +
              Math.abs(Math.sin(delta)),
            coincident: separation(endpoint(a, 2), endpoint(b, 1)),
            length: wallLength(a) - Math.sqrt(80),
            collinear: side(endpoint(a, 1)) + side(endpoint(a, 2)),
            onWall: side(endpoint(a, 2)),
            midpoint: separation(endpoint(a, 2), { x: 17.5, y: 8 }),
            horizontal: a.y1 - a.y2,
            vertical: a.x1 - a.x2,
            fixed: separation(endpoint(a, 2), { x: 8, y: 4 }),
          }[rule.kind],
        };
      });
      console.log(kind, result);
      assert(result.moved);
      near(result.check, 0);
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
