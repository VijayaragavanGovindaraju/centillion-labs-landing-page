import { expect, test } from "@playwright/test";

test.describe("HoldToLaunchWorkbench Obsidian Launch Module", () => {
  test("renders in right-hand desktop column with obsidian radial dial and stacks cleanly on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const section = page.locator("#palantir");
    const grid = section.locator(".palantir-hero-grid");
    const btn = section.locator("button.hold-workbench-module");

    await btn.scrollIntoViewIfNeeded();
    await expect(btn).toBeVisible();

    await expect(btn).toContainText("INTERACTIVE ENVIRONMENT // READY");
    await expect(btn).toContainText("HOLD");
    await expect(btn).toContainText("Enter Live Workbench ↗");
    await expect(btn).toContainText("Press & hold for 0.5s to launch simulation");

    const layoutCheck = await grid.evaluate(() => {
      const copy = document
        .querySelector("#palantir .palantir-hero-copy")!
        .getBoundingClientRect();
      const action = document
        .querySelector("#palantir .palantir-hero-action")!
        .getBoundingClientRect();
      const moduleEl = document.querySelector(
        "#palantir button.hold-workbench-module",
      )!;
      const cs = getComputedStyle(moduleEl);
      const ring = document
        .querySelector("#palantir svg.hold-workbench-ring")!
        .getBoundingClientRect();
      return {
        isRightColumn: action.left >= copy.right - 1,
        backgroundColor: cs.backgroundColor,
        borderColor: cs.borderColor,
        paddingTop: cs.paddingTop,
        boxShadow: cs.boxShadow,
        ringWidth: Math.round(ring.width),
        ringHeight: Math.round(ring.height),
      };
    });

    expect(layoutCheck.isRightColumn).toBe(true);
    expect(layoutCheck.backgroundColor).toBe("rgb(8, 10, 9)");
    expect(layoutCheck.borderColor).toBe("rgb(8, 10, 9)");
    expect(layoutCheck.paddingTop).toBe("28px");
    expect(layoutCheck.boxShadow).not.toBe("none");
    expect(layoutCheck.ringWidth).toBe(88);
    expect(layoutCheck.ringHeight).toBe(88);

    // Verify stacked layout and zero horizontal overflow on 375px mobile
    await page.setViewportSize({ width: 375, height: 900 });
    await btn.scrollIntoViewIfNeeded();
    const mobileCheck = await page.evaluate(() => {
      const copy = document
        .querySelector("#palantir .palantir-hero-copy")!
        .getBoundingClientRect();
      const action = document
        .querySelector("#palantir .palantir-hero-action")!
        .getBoundingClientRect();
      return {
        isStacked: action.top >= copy.bottom - 1,
        scrollWidth: document.documentElement.scrollWidth,
      };
    });

    expect(mobileCheck.isStacked).toBe(true);
    expect(mobileCheck.scrollWidth).toBeLessThanOrEqual(375);
  });

  test("early pointer release rewinds ring and shows Keep holding cue without navigating", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const btn = page.locator("#palantir button.hold-workbench-module");
    await btn.scrollIntoViewIfNeeded();

    const box = await btn.boundingBox();
    expect(box).not.toBeNull();

    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(150);

    const midReadout = await btn
      .locator(".hold-workbench-readout")
      .innerText();
    expect(midReadout).toMatch(/\d+%/);

    await page.mouse.up();

    await expect(btn.locator(".hold-workbench-sub")).toHaveText(
      "Keep holding for 0.5s...",
    );
    await expect(btn.locator(".hold-workbench-readout")).toHaveText("HOLD");
    expect(page.url()).not.toContain("/workbench");
  });

  test("full 0.5s pointer hold flashes ACCESS GRANTED // LAUNCHING... and navigates to /workbench", async ({
    page,
  }) => {
    await page.route("**/workbench**", (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/html",
        body: "<html><body>Workbench Mock</body></html>",
      }),
    );

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const btn = page.locator("#palantir button.hold-workbench-module");
    await btn.scrollIntoViewIfNeeded();

    const box = await btn.boundingBox();
    expect(box).not.toBeNull();

    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.mouse.down();

    await page.waitForFunction(
      () =>
        document
          .querySelector("#palantir button.hold-workbench-module")
          ?.textContent?.includes("ACCESS GRANTED // LAUNCHING...") ?? false,
      undefined,
      { timeout: 2500 },
    );
    await page.waitForURL("**/workbench", { timeout: 2500 });
    expect(page.url()).toContain("/workbench");
  });

  test("keyboard Space early release and Enter full hold work properly", async ({
    page,
  }) => {
    await page.route("**/workbench**", (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/html",
        body: "<html><body>Workbench Mock</body></html>",
      }),
    );

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const btn = page.locator("#palantir button.hold-workbench-module");
    await btn.scrollIntoViewIfNeeded();
    await btn.focus();

    // Early release with Space
    await page.keyboard.down("Space");
    await page.waitForTimeout(150);
    await page.keyboard.up("Space");
    await expect(btn.locator(".hold-workbench-sub")).toHaveText(
      "Keep holding for 0.5s...",
    );

    // Full hold with Enter
    await page.keyboard.down("Enter");
    await page.waitForFunction(
      () =>
        document
          .querySelector("#palantir button.hold-workbench-module")
          ?.textContent?.includes("ACCESS GRANTED // LAUNCHING...") ?? false,
      undefined,
      { timeout: 2500 },
    );
    await page.waitForURL("**/workbench", { timeout: 2500 });
    await page.keyboard.up("Enter");
    expect(page.url()).toContain("/workbench");
  });
});
