/**
 * timeDiffPairs.js — single source of truth for /time-difference/:pair URLs.
 *
 * Shared by the React page, the sitemap generator, the pre-renderer and
 * server.js, so every layer agrees on:
 *   - which city slugs are valid
 *   - the ONE canonical URL for a pair (city order is fixed, "-and-" separator)
 *   - which pairs are worth indexing (the rest stay usable but are noindex)
 *
 * Plain ESM, no JSX / no browser APIs, so Node can import it directly.
 */

// slug -> id in citiesData.js
export const SLUG_TO_ID = {
  'new-york':         'nyc',
  'london':           'lon',
  'dubai':            'dxb',
  'singapore':        'sin',
  'sydney':           'syd',
  'tokyo':            'tyo',
  'riyadh':           'ruh',
  'abu-dhabi':        'auh',
  'oslo':             'osl',
  'paris':            'par',
  'istanbul':         'ist',
  'bangkok':          'bkk',
  'kuala-lumpur':     'kul',
  'hong-kong':        'hkg',
  'mumbai':           'bom',
  'toronto':          'yyz',
  'los-angeles':      'lax',
  'chicago':          'chi2',
  'amsterdam':        'ams',
  'berlin':           'ber',
  'doha':             'doh',
  'cairo':            'cai',
  'nairobi':          'nai',
  'johannesburg':     'jnb',
  'auckland':         'akl',
  'delhi':            'del',
  'karachi':          'khi',
  'lahore':           'lhe',
  'rome':             'rom',
  'madrid':           'mad',
  'beijing':          'bjs',
  'seoul':            'sel',
  'muscat':           'mct',
  'kuwait-city':      'kwi',
  'moscow':           'mow',
  'frankfurt':        'fra',
  'zurich':           'zur',
  'brussels':         'bru',
  'vienna':           'vie',
  'warsaw':           'waw',
  'athens':           'ath',
  'stockholm':        'sto',
  'copenhagen':       'cph',
  'helsinki':         'hel',
  'lisbon':           'lis',
  'dublin':           'dub',
  'melbourne':        'mel',
  'brisbane':         'bne',
  'perth':            'per',
  'san-francisco':    'sfc',
  'seattle':          'sea',
  'miami':            'mia',
  'boston':           'bos',
  'washington-dc':    'wdc',
  'houston':          'hou',
  'dallas':           'dal',
  'denver':           'den',
  'las-vegas':        'las',
  'montreal':         'yul',
  'vancouver':        'yvr',
  'mexico-city':      'mex',
  'sao-paulo':        'sao',
  'buenos-aires':     'bue',
  'bogota':           'bog',
  'lima':             'lim',
  'santiago':         'scl',
  'lagos':            'lax2',
  'addis-ababa':      'add',
  'accra':            'acc',
  'casablanca':       'cas',
  'tunis':            'tun',
  'algiers':          'alg',
  'manila':           'mnl',
  'jakarta':          'jkt',
  'colombo':          'cmb',
  'dhaka':            'dac',
  'kathmandu':        'ktm',
  'tehran':           'thr',
  'baghdad':          'bgw',
  'amman':            'amm',
  'beirut':           'bey',
  'tel-aviv':         'tlv',
  'kyiv':             'kyi',
  'bucharest':        'buc',
  'budapest':         'bud',
  'prague':           'pra',
  'sofia':            'sof',
  'zagreb':           'zag',
  'tallinn':          'tal',
  'riga':             'rig',
  'vilnius':          'vil',
  'reykjavik':        'rey',
  'taipei':           'tpe',
  'osaka':            'osa',
};

// Explicit order for the main hubs, then every remaining slug in declaration order.
const PRIMARY_ORDER = [
  'new-york','los-angeles','chicago','toronto',
  'london','oslo','paris','berlin','amsterdam',
  'dubai','abu-dhabi','riyadh','doha','istanbul','cairo',
  'mumbai','singapore','kuala-lumpur','bangkok','hong-kong','tokyo',
  'nairobi','johannesburg',
  'sydney','auckland',
];
export const CANONICAL_ORDER = [
  ...PRIMARY_ORDER,
  ...Object.keys(SLUG_TO_ID).filter(s => !PRIMARY_ORDER.includes(s)),
];

export const TIER1_SLUGS = [
  'london', 'dubai', 'new-york', 'tokyo', 'singapore', 'sydney', 'riyadh',
  'abu-dhabi', 'istanbul', 'oslo', 'bangkok', 'paris', 'kuala-lumpur',
];

export function canonicalOrder(a, b) {
  return CANONICAL_ORDER.indexOf(a) <= CANONICAL_ORDER.indexOf(b) ? [a, b] : [b, a];
}

/** Split "x-and-y" (or legacy "x-y") into two known slugs, or null. */
export function splitPair(pair) {
  if (!pair || typeof pair !== 'string') return null;
  const andIdx = pair.indexOf('-and-');
  if (andIdx !== -1) {
    const s1 = pair.slice(0, andIdx);
    const s2 = pair.slice(andIdx + 5);
    if (SLUG_TO_ID[s1] && SLUG_TO_ID[s2] && s1 !== s2) return [s1, s2];
    return null;
  }
  const parts = pair.split('-');
  for (let i = 1; i < parts.length; i++) {
    const s1 = parts.slice(0, i).join('-');
    const s2 = parts.slice(i).join('-');
    if (SLUG_TO_ID[s1] && SLUG_TO_ID[s2] && s1 !== s2) return [s1, s2];
  }
  return null;
}

/** Canonical URL slug ("london-and-dubai") for any accepted spelling, or null. */
export function canonicalPairSlug(pair) {
  const parts = splitPair(pair);
  if (!parts) return null;
  const [a, b] = canonicalOrder(parts[0], parts[1]);
  return `${a}-and-${b}`;
}

/** Canonical site path for two city slugs, or null if either is unsupported. */
export function pairPath(a, b) {
  const slug = canonicalPairSlug(`${a}-and-${b}`);
  return slug ? `/time-difference/${slug}` : null;
}

// ── Indexable set ───────────────────────────────────────────────────────────
// Pairs among the 13 hand-built hub cities, plus pairs that Search Console
// showed real demand for. Everything else is still served (the tool works)
// but is noindex,follow and kept out of the sitemap, so the index holds
// fewer, stronger pages instead of hundreds of near-identical ones.
const EXTRA_PAIRS = [
  'london-and-doha',
  'abu-dhabi-and-doha',
  'dubai-and-nairobi',
  'doha-and-nairobi',
  'riyadh-and-doha',
  'dubai-and-kuwait-city',
  'doha-and-kuwait-city',
  'toronto-and-kuwait-city',
  'singapore-and-nairobi',
  'dubai-and-muscat',
  'amsterdam-and-rome',
  'paris-and-rome',
  'rome-and-madrid',
  'doha-and-bangkok',
  'singapore-and-seoul',
  'london-and-amsterdam',
  'london-and-lisbon',
  'cairo-and-muscat',
  'london-and-johannesburg',
  'madrid-and-kuwait-city',
  'doha-and-lahore',
  'paris-and-amsterdam',
  'new-york-and-doha',
  'london-and-nairobi',
  'karachi-and-lahore',
  'amsterdam-and-sydney',
  // Linked from the /ar, /hi and /es home pages — must be real, indexable pages
  'dubai-and-mumbai',
  'london-and-delhi',
  'london-and-madrid',
  'madrid-and-buenos-aires',
  'madrid-and-mexico-city',
  'mumbai-and-tokyo',
  'new-york-and-madrid',
  'new-york-and-mumbai',
  'singapore-and-delhi',
];

const HUB_PAIRS = TIER1_SLUGS.flatMap((a, i) =>
  TIER1_SLUGS.slice(i + 1).map(b => canonicalPairSlug(`${a}-and-${b}`)).filter(Boolean)
);

export const INDEXABLE_PAIRS = new Set([
  ...HUB_PAIRS,
  ...EXTRA_PAIRS.map(pair => canonicalPairSlug(pair)).filter(Boolean),
]);

export function isIndexablePair(canonicalSlug) {
  return INDEXABLE_PAIRS.has(canonicalSlug);
}

/** The two city slugs of a canonical pair slug, or null. */
export function pairCities(canonicalSlug) {
  const parts = splitPair(canonicalSlug);
  return parts ? canonicalOrder(parts[0], parts[1]) : null;
}

/**
 * Every indexable pair involving `slug`, as { pair, other } sorted by the
 * other city's canonical order. City pages link to all of these so no
 * indexable pair page is an orphan relying on the sitemap alone.
 */
export function indexablePairsForCity(slug) {
  const out = [];
  for (const pair of INDEXABLE_PAIRS) {
    const cities = pairCities(pair);
    if (!cities || !cities.includes(slug)) continue;
    out.push({ pair, other: cities[0] === slug ? cities[1] : cities[0] });
  }
  return out.sort((a, b) => CANONICAL_ORDER.indexOf(a.other) - CANONICAL_ORDER.indexOf(b.other));
}

/**
 * Indexable pairs sharing a city with `canonicalSlug` (excluding itself),
 * for the pair page's Related block. Pairs sharing the first city come
 * first, then pairs sharing the second, each in canonical order.
 */
export function relatedIndexablePairs(canonicalSlug, limit = 12) {
  const cities = pairCities(canonicalSlug);
  if (!cities) return [];
  const seen = new Set([canonicalSlug]);
  const out = [];
  for (const slug of cities) {
    for (const { pair } of indexablePairsForCity(slug)) {
      if (seen.has(pair)) continue;
      seen.add(pair);
      out.push(pair);
    }
  }
  return out.slice(0, limit);
}
