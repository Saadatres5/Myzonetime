const fs = require("fs");
const path = require("path");

const robotsPath = path.join(__dirname, "../apps/web/public/robots.txt");
const robots = fs.readFileSync(robotsPath, "utf8");

const requiredRules = [
  "Disallow: /*?*",
  "Disallow: /health",
  "Disallow: /api/",
  "Disallow: /embed/",
  "Sitemap: https://myzonetime.com/sitemap-index.xml",
  "Sitemap: https://myzonetime.com/sitemap.xml",
];

const missing = requiredRules.filter((rule) => !robots.includes(rule));
if (missing.length) {
  console.error("Invalid robots.txt. Missing:");
  missing.forEach((rule) => console.error(`- ${rule}`));
  process.exit(1);
}

const accidentallyBlocked = [
  "Disallow: /*.html",
];
const invalid = accidentallyBlocked.filter((rule) => robots.includes(rule));
if (invalid.length) {
  console.error("Invalid robots.txt. Accidental full-site blocks:");
  invalid.forEach((rule) => console.error(`- ${rule}`));
  process.exit(1);
}

console.log("robots.txt checks passed.");
