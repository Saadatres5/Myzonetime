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
  // Keyword expansion batch 1 (2026-12-16): pairs below already earned
  // Search Console impressions at positions 5-10 while non-indexable
  // (GSC 2026-11-17 to 2026-12-14, impressions/avg position in comments),
  // so they are promoted into the indexable set.
  'madrid-and-singapore', // 467 imp, pos 9.6
  'istanbul-and-doha', // 153, 8.7
  'doha-and-mumbai', // 117, 8.9
  'muscat-and-kuala-lumpur', // 83, 6.4
  'london-and-lahore', // 80, 7.4
  'madrid-and-johannesburg', // 76, 7.6
  'amsterdam-and-tokyo', // 75, 8.1
  'lahore-and-sydney', // 73, 8.6
  'rome-and-singapore', // 64, 7.6
  'nairobi-and-bangkok', // 51, 7.2
  'muscat-and-singapore', // 48, 10
  'rome-and-nairobi', // 43, 9.4
  'rome-and-doha', // 43, 9.4
  'los-angeles-and-johannesburg', // 36, 7.8
  'madrid-and-dubai', // 34, 8.1
  'karachi-and-kuala-lumpur', // 24, 7.2
  'kuwait-city-and-seoul', // 24, 9.5
  'london-and-berlin', // 23, 6.7
  'toronto-and-rome', // 23, 7.0
  'los-angeles-and-rome', // 22, 8.3
  'lahore-and-kuala-lumpur', // 19, 5.6
  'berlin-and-hong-kong', // 19, 7.9
  'madrid-and-cairo', // 18, 6.3
  'los-angeles-and-hong-kong', // 18, 7.8
  'toronto-and-mumbai', // 17, 7.5
  'kuwait-city-and-lahore', // 17, 8.7
  'rome-and-karachi', // 16, 5.9
  'toronto-and-muscat', // 14, 5.4
  'madrid-and-karachi', // 13, 7.2
  'chicago-and-johannesburg', // 12, 8.3
  'los-angeles-and-istanbul', // 10, 5.2
  'dubai-and-hong-kong', // 7, 9.6
  'new-york-and-karachi', // 6, 5.5
  'madrid-and-tokyo', // 6, 6.0
  // Major travel/business corridors (reasoned additions, demand not yet
  // validated in Search Console).
  'london-and-toronto',
  'dubai-and-toronto',
  'london-and-frankfurt',
  'dubai-and-manila',
  'london-and-dhaka',
  'dubai-and-dhaka',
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
 * for the pair page's Related block. The two cities' lists are interleaved
 * and, within each list, pairs whose other city has the fewest indexable
 * pairs come first. The previous first-city-first order filled all 12 slots
 * with hub pairs, so extra pairs (e.g. dubai-and-dhaka) received almost no
 * related-block inbound links (Semrush 2026-12-23: six Dubai pair pages
 * with only one internal link in the crawled sample). Hub pairs keep their
 * city-page inbound links, so surfacing rare pairs here balances the graph.
 */
export function relatedIndexablePairs(canonicalSlug, limit = 12) {
  const cities = pairCities(canonicalSlug);
  if (!cities) return [];
  const degree = {};
  for (const pair of INDEXABLE_PAIRS) {
    for (const city of pairCities(pair)) degree[city] = (degree[city] || 0) + 1;
  }
  const lists = cities.map(slug => indexablePairsForCity(slug)
    .sort((a, b) => (degree[a.other] - degree[b.other]) || a.pair.localeCompare(b.pair)));
  const seen = new Set([canonicalSlug]);
  const out = [];
  for (let i = 0; out.length < limit && lists.some(list => i < list.length); i++) {
    for (const list of lists) {
      if (i >= list.length || seen.has(list[i].pair)) continue;
      seen.add(list[i].pair);
      out.push(list[i].pair);
      if (out.length >= limit) break;
    }
  }
  return out;
}
