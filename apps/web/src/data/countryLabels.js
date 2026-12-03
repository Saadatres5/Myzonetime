/**
 * countryLabels.js — how people actually name countries when they search
 * ("UK", "Saudi Arabia", "UAE"), used to add country wording to city-pair pages.
 *
 * Only countries that run on ONE standard time across their main territory are
 * listed, so a sentence like "Saudi Arabia is 3 hours ahead of the UK" is accurate.
 * Multi-zone countries (US, Canada, Australia, Russia, Brazil, Mexico, Indonesia,
 * China, ...) are deliberately left out.
 */
const SINGLE_ZONE = new Set([
  'United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 'Netherlands', 'Belgium', 'Austria',
  'Switzerland', 'Sweden', 'Norway', 'Poland', 'Czech Republic', 'Hungary', 'Greece', 'Portugal',
  'Ireland', 'Finland', 'Turkey', 'Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Oman', 'Kuwait',
  'Bahrain', 'Israel', 'Iran', 'India', 'Pakistan', 'Bangladesh', 'Sri Lanka', 'Nepal', 'Japan',
  'South Korea', 'Thailand', 'Malaysia', 'Philippines', 'Vietnam', 'Egypt', 'Kenya', 'Nigeria',
  'Ghana', 'South Africa', 'Morocco', 'Ethiopia', 'Colombia', 'Peru', 'Argentina',
]);
const SHORT = { 'United Kingdom': 'UK', 'United Arab Emirates': 'UAE' };
const TAKES_THE = new Set(['United Kingdom', 'United Arab Emirates', 'Netherlands', 'Philippines']);

/** @returns {{plain:string, inSentence:string}|null} null when the country is multi-zone or unknown */
export function countryLabel(country) {
  if (!country || !SINGLE_ZONE.has(country)) return null;
  const plain = SHORT[country] || country;
  return { plain, inSentence: TAKES_THE.has(country) ? `the ${plain}` : plain };
}
