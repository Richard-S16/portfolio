import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects, lenovoProjects } from "../src/data/portfolio";
import { en } from "../src/data/en";
import { ptBr } from "../src/data/pt-br";

for (const locale of ["en", "pt-br"] as const) {
  const prefix = locale === "en" ? "" : "/pt-br";
  test(`${locale}: content, metadata, language switch and accessibility`, async ({
    page,
    baseURL,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(prefix || "/");
    await expect(page.locator("html")).toHaveAttribute(
      "lang",
      locale === "en" ? "en" : "pt-BR",
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Richard Schmidt");
    await expect(page.locator("#work article:has(img)")).toHaveCount(projects.length);
    await expect(page.locator("#experience article")).toHaveCount(lenovoProjects.length);
    const images = page.locator("#work article img, #experience article img");
    await expect(images).toHaveCount(projects.length + lenovoProjects.length);
    const dictionary = locale === "en" ? en : ptBr;
    const privateProject = page.locator("#work article").filter({
      has: page.getByRole("heading", { name: "SharePoint MCP Integration", exact: true }),
    });
    await expect(privateProject.getByText(dictionary.work.privateProject)).toBeVisible();
    await expect(privateProject.getByText(dictionary.work.sharePoint)).toBeVisible();
    await expect(privateProject.getByText("MCP · Microsoft Graph")).toBeVisible();
    await expect(privateProject.locator("a, img")).toHaveCount(0);
    const hero = page.locator('[aria-labelledby="hero-title"]');
    const role = locale === "en" ? "Software Engineer" : "Engenheiro de Software";
    await expect(hero.getByText(role, { exact: true })).toBeVisible();
    await expect(page).toHaveTitle(`${role} — Richard Schmidt`);
    await expect(hero.locator(`a[href="${prefix}/work/archlens"]`)).toHaveCount(0);
    await expect(page.locator("main h2 > p")).toHaveCount(0);
    for (const [slug, name, liveUrl] of [
      ["archlens", "ArchLens", "https://arch-lens-ai.vercel.app/"],
      ["core-web-vitals-playground", "Core Web Vitals Playground", "https://core-web-vitals-playground.vercel.app/"],
      ["xbox-menu", "Xbox Menu", "https://xbox-menu.vercel.app/"],
    ]) {
      const card = page.locator("#work article").filter({
        has: page.getByRole("link", { name, exact: true }),
      });
      const title = card.getByRole("link", { name, exact: true });
      await expect(title).toHaveAttribute("href", liveUrl);
      await expect(card.locator("a:has(img)")).toHaveAttribute("href", liveUrl);
      await expect(card.getByRole("link", { name: dictionary.work.caseStudy }))
        .toHaveAttribute("href", `${prefix}/work/${slug}`);
    }
    expect(await images.evaluateAll(imgs => imgs.map(img => img.getAttribute("alt")))).toEqual([
      ...projects.map(project => dictionary.projects[project.slug].imageAlt),
      ...lenovoProjects.map(project => dictionary.experience.imageAlts[project.id]),
    ]);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveAttribute("alt", /\S+/);
      await expect.poll(() => image.evaluate((img: HTMLImageElement) =>
        img.complete && img.naturalWidth > 0,
      )).toBe(true);
    }
    const thumbnailSize = await page.locator("#experience article div:has(> img)").first().boundingBox();
    for (const panel of await page.locator("#work article div:has(> img), #experience article div:has(> img)").all()) {
      const bounds = await panel.boundingBox();
      expect(bounds!.width).toBeGreaterThan(250);
      expect(bounds!.width / bounds!.height).toBeCloseTo(16 / 9, 1);
      expect(bounds!.width).toBeCloseTo(thumbnailSize!.width, 0);
      expect(bounds!.height).toBeCloseTo(thumbnailSize!.height, 0);
    }
    await expect(page.locator("#experience ol h4").first()).toHaveText(
      locale === "en" ? "Software Engineer II" : "Engenheiro de Software II",
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://portfolio-rschmidt.vercel.app${prefix}`,
    );
    await expect(page.locator('link[hreflang="pt-BR"]')).toHaveCount(1);
    const anchors = await page
      .locator('a[href*="#"]')
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLAnchorElement).hash),
      );
    for (const hash of new Set(anchors))
      await expect(page.locator(hash)).toHaveCount(1);
    const accessibility = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(accessibility.violations).toEqual([]);
    expect(errors).toEqual([]);
    const other = locale === "en" ? "/pt-br" : "/";
    await page.locator("header a[hreflang]").click();
    await page.waitForURL(new URL(other, baseURL).toString(), { waitUntil: "load" });
    await page.getByRole("button", { name: (locale === "en" ? ptBr : en).nav.theme }).click();
    const otherTheme = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(otherTheme.violations).toEqual([]);
  });

  test(`${locale}: every case study, sources, metadata and route-preserving switch`, async ({
    page,
  }) => {
    for (const project of projects) {
      const response = await page.goto(`${prefix}/work/${project.slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(project.name);
      const image = page.locator("main img");
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveAttribute("alt", (locale === "en" ? en : ptBr).projects[project.slug].imageAlt);
      await expect.poll(() => image.evaluate((img: HTMLImageElement) =>
        img.complete && img.naturalWidth > 0,
      )).toBe(true);
      const ratio = await image.evaluate(img => img.clientWidth / img.clientHeight);
      expect(ratio).toBeCloseTo(project.image.width / project.image.height, 1);
      await expect(page.locator("html")).toHaveAttribute(
        "lang",
        locale === "en" ? "en" : "pt-BR",
      );
      await expect(page.locator("main a:has(code)")).toHaveCount(
        project.sourcePaths.length,
      );
      const target = `${locale === "en" ? "/pt-br" : ""}/work/${project.slug}`;
      await expect(page.locator("header a[hreflang]")).toHaveAttribute(
        "href",
        target,
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    const accessibility = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(accessibility.violations).toEqual([]);
  });

  test(`${locale}: readable metadata and uncompressed small headings`, async ({
    page,
  }) => {
    await page.goto(prefix || "/");
    const failures = await page.evaluate(() => {
      const problems: string[] = [];
      for (const element of document.querySelectorAll(
        '#work article > span, #work article h3 ~ p, #experience ol h4 + p, #experience article p, #expertise article p, #about p, [aria-labelledby="hero-title"] > div:last-child, footer',
      )) {
        if (parseFloat(getComputedStyle(element).fontSize) < 12)
          problems.push(
            `Small metadata: ${element.className || element.tagName}`,
          );
      }
      for (const element of document.querySelectorAll(
        "#experience ol li > p, #experience article h4 + p, #expertise article h3 + p",
      )) {
        if (parseFloat(getComputedStyle(element).fontSize) < 14)
          problems.push(
            `Small supporting prose: ${element.className || element.tagName}`,
          );
      }
      for (const element of document.querySelectorAll("h3, h4")) {
        const style = getComputedStyle(element);
        if (
          parseFloat(style.fontSize) < 16 &&
          parseFloat(style.letterSpacing) < 0
        )
          problems.push(`Compressed heading: ${element.textContent}`);
      }
      return problems;
    });
    expect(failures).toEqual([]);
  });
}

test("Portuguese missing pages retain their language and return 404", async ({
  page,
  request,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  for (const path of [
    "/pt-br/not-a-page",
    "/pt-br/work/not-a-project",
    "/pt-br/work/archlens/extra",
    "/pt-br/404",
  ]) {
    const serverResponse = await request.get(path);
    const html = await serverResponse.text();
    expect(serverResponse.status()).toBe(404);
    expect(html).toContain('lang="pt-BR"');
    expect(html).toContain("<h1>Página não encontrada</h1>");
    expect(html).not.toContain('id="__next_error__"');
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("h1")).toHaveText("Página não encontrada");
    await expect(
      page.getByRole("link", { name: "Voltar ao portfólio" }),
    ).toHaveAttribute("href", "/pt-br");
  }
  await page.evaluate(() => localStorage.setItem("theme", "light"));
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("theme persists, follows system without a saved choice, and tolerates denied storage", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: en.nav.theme }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator("header a[hreflang]").click();
  // Locale changes cross root layouts and perform a full document navigation.
  await page.waitForURL("**/pt-br", { waitUntil: "load" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.evaluate(() => localStorage.removeItem("theme"));
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.addInitScript(() => {
    Object.defineProperty(Storage.prototype, "getItem", {
      value() {
        throw new DOMException("Denied", "SecurityError");
      },
    });
    Object.defineProperty(Storage.prototype, "setItem", {
      value() {
        throw new DOMException("Denied", "SecurityError");
      },
    });
  });
  await page.reload();
  await page.getByRole("button", { name: ptBr.nav.theme }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("keyboard access, mobile menu and narrow layout", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: en.nav.skip })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
  if (isMobile) {
    await page.locator("header details summary").click();
    const menu = page.getByRole("navigation", { name: en.nav.menu });
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: en.nav.contact }).click();
    await expect(page).toHaveURL(/#contact$/);
  }
  for (const width of [320, 390, 768, 1024, 1440, 1496]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/pt-br"]) {
      await page.goto(path);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${path} at ${width}`,
      ).toBe(true);
    }
  }
});

test("404, sitemap, robots, localized social images and resume redirect", async ({
  request,
}) => {
  for (const path of [
    "/does-not-exist",
    "/work/does-not-exist",
    "/pt-br/work/does-not-exist",
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(404);
  }
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain("/pt-br/work/archlens");
  expect((await request.get("/robots.txt")).ok()).toBe(true);
  for (const locale of ["en", "pt-br"]) {
    const image = await request.get(`/social/${locale}`);
    expect(image.ok()).toBe(true);
    expect(image.headers()["content-type"]).toContain("image/png");
  }
  const resume = await request.get("/resume.pdf", { maxRedirects: 0 });
  expect(resume.status()).toBe(307);
  expect(resume.headers().location).toMatch(
    /^https:\/\/docs\.google\.com\/document\/d\/[^/]+\/export\?format=pdf$/,
  );
});
