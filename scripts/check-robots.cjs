const fs = require("fs");
const path = require("path");

const robotsPath = path.join(__dirname, "../apps/web/public/robots.txt");
const robots = fs.readFileSync(robotsPath, "utf8");

const requiredRules = [
  "Disallow: /health",
  "Disallow: /api/",
  "Disallow: /embed/",
  "Disallow: /_next/",
  "Sitemap: https://myzonetime.com/sitemap.xml",
];

const missing = requiredRules.filter((rule) => !robots.includes(rule));
if (missing.length) {
  console.error("Invalid robots.txt. Missing:");
  missing.forEach((rule) => console.error(`- ${rule}`));
  process.exit(1);
}

// Semrush 2026-12-23 flagged non-standard directives (Content-Signal,
// Agentmap) as invalid robots.txt format; keep only standard directives.
const nonStandard = robots.split(/\r?\n/).filter((line) => {
  const directive = line.split(":")[0].trim().toLowerCase();
  return line.includes(":") && !line.trim().startsWith("#")
    && !["user-agent", "allow", "disallow", "sitemap", "crawl-delay"].includes(directive);
});
if (nonStandard.length) {
  console.error("Invalid robots.txt. Non-standard directives:");
  nonStandard.forEach((rule) => console.error(`- ${rule}`));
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
