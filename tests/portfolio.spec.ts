import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = [
  "/",
  "/about",
  "/work",
  "/work/marketforge-ai",
  "/work/campus-compass",
  "/work/independent-press",
  "/work/everyday-objects",
  "/learn",
  "/learn/design-styles",
  "/learn/persuasion",
  "/learn/archetypes",
  "/studio",
];

test("MarketForge is discoverable and distinguishes live evidence from unfinished automation", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Explore the MarketForge case study ↗" })
    .click();
  await expect(page).toHaveURL(/\/work\/marketforge-ai$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "MarketForge AI",
  );
  await expect(page.locator(".mf-status")).toHaveText(
    "Live Pilot, Active Development",
  );
  await expect(
    page.getByRole("img", {
      name: "MarketForge AI architecture and human release checkpoints",
    }),
  ).toBeVisible();
  await expect(page.locator(".mf-workflow > li")).toHaveCount(8);
  await expect(page.locator(".mf-product-grid h3")).toHaveText([
    "Christmas Cabin Shirt",
    "Christmas Market Tote",
    "Winter Village Mug",
  ]);
  for (const id of ["4637047338", "4637047478", "4637047604"]) {
    await expect(
      page.locator(
        `.mf-product-grid a[href="https://www.etsy.com/listing/${id}"]`,
      ),
    ).toHaveCount(2);
  }
  await expect(page.locator("#contributions")).toContainText("Peter Balasis");
  await expect(page.locator("#contributions")).toContainText("AI-assisted");
  await expect(page.locator("#status")).toContainText(
    "Verify a real customer order through delivery",
  );
  await expect(page.locator(".mf-boundary")).toContainText(
    "are not verified live capabilities",
  );
  await expect(
    page.getByRole("link", { name: /^Authenticated dashboard ↗/ }),
  ).toHaveAttribute("href", "https://marketforge-159-223-171-193.sslip.io/");
  await expect(page.locator('a[href*="is373-marketforge-ai"]')).toHaveCount(0);
  await page
    .getByRole("link", { name: "← Back to all work", exact: true })
    .click();
  await expect(
    page.getByRole("region", { name: "MarketForge AI", exact: true }),
  ).toBeVisible();
});

test("all pages and local illustrations load without browser errors", async ({
  page,
}) => {
  const errors: string[] = [];
  test.setTimeout(90_000);
  page.on("pageerror", (error) => errors.push(error.message));
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("main h1")).toHaveCount(1);
    for (const img of await page.locator("main img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          img.evaluate(
            (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
  }
  expect(errors).toEqual([]);
  expect((await page.goto("/work/missing-project"))?.status()).toBe(404);
});

test("themes persist through navigation, reload, and synchronize across tabs", async ({
  page,
  context,
}) => {
  await page.goto("/studio");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "systems");
  await page.getByRole("button", { name: /Swiss Precise/ }).click();
  await expect(page.getByLabel("Color and design theme")).toHaveValue("swiss");
  await page.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "swiss");
  await page.reload();
  await expect(page.getByLabel("Color and design theme")).toHaveValue("swiss");
  const second = await context.newPage();
  await second.goto("/");
  await second.getByLabel("Color and design theme").selectOption("punk");
  await expect(page.getByLabel("Color and design theme")).toHaveValue("punk");
  await page.getByLabel("Color and design theme").selectOption("base");
  await expect(second.locator("html")).toHaveAttribute("data-theme", "base");
});

test("invalid stored theme falls back and switching works without storage", async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem("is373-theme", "not-a-theme"),
  );
  await page.goto("/");
  await expect(page.getByLabel("Color and design theme")).toHaveValue(
    "systems",
  );
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage blocked");
      },
    });
  });
  await page.reload();
  await page.getByLabel("Color and design theme").selectOption("swiss");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "swiss");
});

test("history filters and brand brief reflect student choices", async ({
  page,
}) => {
  await page.goto("/learn/design-styles");
  await expect(page.locator(".style-entry")).toHaveCount(10);
  await page.getByRole("button", { name: "Reactions & experiments" }).click();
  await expect(page.locator(".style-entry")).toHaveCount(4);
  await expect(
    page.getByRole("heading", { name: "New Wave / Swiss Punk" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator(".style-entry")).toHaveCount(10);
  await page.goto("/learn/archetypes");
  await page.getByLabel("Primary archetype").selectOption("Sage");
  await page.getByLabel("Who do you want to reach?").fill("a research team");
  await page
    .getByLabel("What real project supports this promise?")
    .fill("My campus interview study");
  await expect(page.locator(".brief-preview")).toContainText("a research team");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download your brief" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("portfolio-brand-brief.txt");
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  expect(Buffer.concat(chunks).toString()).toContain(
    "My campus interview study",
  );
});

for (const theme of ["systems", "brutalist", "base", "swiss", "punk"]) {
  test(`${theme}: responsive layout and accessible page controls`, async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.goto("/");
    await page.getByLabel("Color and design theme").selectOption(theme);
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of [
        "/",
        "/about",
        "/work",
        "/work/marketforge-ai",
        "/studio",
        "/learn/design-styles",
        "/learn/archetypes",
      ]) {
        await page.goto(route);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          `${theme} ${route} at ${width}`,
        ).toBe(true);
      }
    }
    await page.setViewportSize({ width: 1280, height: 900 });
    for (const route of [
      "/",
      "/about",
      "/work",
      "/work/marketforge-ai",
      "/studio",
      "/learn/archetypes",
      "/learn/persuasion",
    ]) {
      await page.goto(route);
      const accessibility = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(accessibility.violations, `${theme} ${route}`).toEqual([]);
    }
  });
}

test("skip link is reachable by keyboard", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("professional navigation leads to real summaries and separates course examples", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "JORGESANCHEZ.",
  );
  await page.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/\/work$/);
  await page.locator("#freight-estimator").scrollIntoViewIfNeeded();
  await expect(page.locator("#freight-estimator")).toContainText(
    "Sole developer",
  );
  await expect(page.locator("#freight-estimator")).toContainText(
    "pending review",
  );
  await page.getByRole("link", { name: "Skills", exact: true }).click();
  await expect(page).toHaveURL(/\/#skills$/);
  await expect(
    page.getByRole("heading", {
      name: "Different tools. One connected picture.",
    }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page.locator("#contact a").first()).toHaveAttribute(
    "href",
    "mailto:sanchezrjorge0223@gmail.com",
  );
  await expect(page.locator("#contact a").nth(1)).toHaveAttribute(
    "href",
    "tel:+19739083972",
  );
  await page.getByRole("link", { name: /IS373 field guide/ }).click();
  await expect(page).toHaveURL(/\/learn$/);
});

test("About reflects the current role, in-progress delivery, and resume credentials", async ({
  page,
}) => {
  await page.goto("/about");
  const current = page.getByRole("region", {
    name: "Business Systems Analyst",
    exact: true,
  });
  await expect(current).toContainText("Services for the Underserved (S:US)");
  await expect(current).toContainText("September 2026 — present");
  await expect(current).toContainText(
    "In development · Launch target: January 2, 2027",
  );
  await expect(current).toContainText("Workflow Core");
  await expect(current).toContainText(
    "Current work includes Dataverse-level access controls",
  );
  await expect(page.locator(".biography-copy")).not.toContainText(
    "transitioning",
  );
  await expect(
    page.getByRole("region", { name: "Education", exact: true }),
  ).toContainText("In progress");
  await expect(
    page.getByRole("region", { name: "Certifications", exact: true }),
  ).toContainText("PL-900");
  await page.getByRole("link", { name: "Skills", exact: true }).click();
  await expect(page.locator(".skills-grid section")).toHaveCount(6);
  await expect(page.locator("#skills")).toContainText("C# / Azure Functions");
  await expect(page.locator("#skills")).toContainText(
    "Solution ALM / Managed environments",
  );
});

test("live work has the requested order, real previews, and public destinations", async ({
  page,
}) => {
  await page.goto("/");
  const feature = page.getByRole("region", { name: /Ancient wisdom/ });
  await expect(feature).toContainText("A RAG system that shows its sources.");
  await expect(
    feature.getByRole("link", { name: /Explore Stoic Companion/ }),
  ).toHaveAttribute("href", "https://stoic-companion-jet.vercel.app/");
  await page.getByRole("link", { name: "Inside the project ↗" }).click();
  await expect(page).toHaveURL(/\/work#stoic-companion$/);
  await expect(page.locator(".live-project h2")).toHaveText([
    "Stoic Companion",
    "USA Doors & Windows",
    "ResumeButler",
    "CRT Pomodoro",
    "Infinite Affinity Board",
  ]);
  await expect(page.locator("#resumebutler")).toHaveCount(1);
  for (const article of await page.locator(".live-project").all()) {
    await article.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        article
          .locator("img")
          .evaluate(
            (image: HTMLImageElement) =>
              image.complete && image.naturalWidth > 0,
          ),
      )
      .toBe(true);
    await expect(article.locator(".project-stack li").first()).toBeVisible();
  }
  await expect(
    page.locator("#crt-pomodoro .project-actions a").first(),
  ).toHaveAttribute("href", "https://crt-pomodoro.vercel.app/");
  await expect(page.locator("#stoic-companion")).toContainText("GPT-4.1-mini");
  await expect(page.locator(".project-record h2")).toHaveText([
    "Freight Estimator API",
    "ProdTrack",
    "Printing from CRM",
  ]);
  await expect(
    page.getByRole("heading", { name: "Starter teaching examples" }),
  ).toBeVisible();
});
