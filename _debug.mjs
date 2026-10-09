import { chromium } from "playwright";
const outDir = process.argv[2];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

await page.goto("http://localhost:5173", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2800);

await page.click(".navbar__burger");
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/mobile-menu-top.png` });

const info = await page.evaluate(() => {
  const links = document.querySelector(".navbar__links");
  const navbar = document.querySelector(".navbar");
  const rectLinks = links.getBoundingClientRect();
  const rectNavbar = navbar.getBoundingClientRect();
  const csLinks = getComputedStyle(links);
  const csNavbar = getComputedStyle(navbar);
  return {
    linksRect: { top: rectLinks.top, left: rectLinks.left, width: rectLinks.width, height: rectLinks.height },
    navbarRect: { top: rectNavbar.top, left: rectNavbar.left, width: rectNavbar.width, height: rectNavbar.height },
    navbarHasScrolledClass: navbar.className,
    linksPosition: csLinks.position,
    linksTransform: csLinks.transform,
    navbarFilter: csNavbar.filter,
    navbarBackdropFilter: csNavbar.backdropFilter,
    navbarTransform: csNavbar.transform,
  };
});
console.log(JSON.stringify(info, null, 2));

// scroll the whole page down to see if menu panel scrolls with it
await page.evaluate(() => window.scrollTo(0, 2000));
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/mobile-menu-after-scroll.png` });

console.log("CONSOLE_ERRORS:", JSON.stringify(errors));
await browser.close();
