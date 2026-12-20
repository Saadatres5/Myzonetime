import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Search, X, Plus, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { citiesData } from '@/data/citiesData.js';
import { SUPPORTED_CITY_COUNT } from '@/data/cityCount.js';
import { correctedNow } from '@/lib/serverTime.js';

// ─── Default 8 cities (matching screenshot order) ─────────────────────────
const DEFAULT_CITY_IDS = ['dxb', 'auh', 'shj', 'ruh', 'jed', 'dmm', 'mcc', 'med'];
const DEFAULT_CITIES = DEFAULT_CITY_IDS.map(id => citiesData.find(city => city.id === id)).filter(Boolean);

const STORAGE_KEY = 'mzt_displayed_cities';

function loadDisplayedCities() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const ids = JSON.parse(saved);
      if (Array.isArray(ids) && ids.length === 8) {
        const cities = ids.map(id => citiesData.find(c => c.id === id)).filter(Boolean);
        if (cities.length === 8) return cities;
      }
    }
  } catch (_) {}
  return DEFAULT_CITIES;
}

function saveDisplayedCities(cities) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cities.map(c => c.id)));
  } catch (_) {}
}

function getUTCOffset(timezone, instant) {
  if (!instant) return '—';
  try {
    const date = instant;
    const utc = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
    const tz  = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
    const diff = (tz - utc) / (1000 * 60 * 60);
    const h = Math.floor(Math.abs(diff));
    const m = Math.round((Math.abs(diff) - h) * 60);
    const sign = diff >= 0 ? '+' : '-';
    return m > 0
      ? `UTC${sign}${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`
      : `UTC${sign}${h}`;
  } catch (_) { return 'UTC'; }
}

const knownRoutes = new Set([
  'london','dubai','new-york','newyork','tokyo','singapore',
  'sydney','riyadh','abu-dhabi','abudhabi','istanbul','paris',
  'oslo','bangkok','kuala-lumpur','kualalumpur'
]);

function getCityPath(cityName) {
  const slug = cityName.toLowerCase().replace(/\s+/g, '-');
  const slugNoHyphen = slug.replace(/-/g,'');
  if (knownRoutes.has(slug) || knownRoutes.has(slugNoHyphen)) return `/${slug}`;
  return null;
}

// ─── Single city card ──────────────────────────────────────────────────────
function CityCard({ city, time, onRemove, index }) {
  const timeStr = time
    ? time.toLocaleTimeString('en-US', {
        timeZone: city.timezone,
        hour12: true,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : '--:--:--';

  const path = getCityPath(city.name);
  const offset = getUTCOffset(city.timezone, time);

  const CardContent = (
    <div className="bg-card border border-border rounded-2xl p-6 h-full flex flex-col justify-between
                    transition-all hover:shadow-md hover:border-foreground/20 group relative">
      {/* Remove button */}
      <button
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); onRemove(index); }}
        className="absolute top-3 right-3 p-1.5 rounded-full text-muted-foreground/40
                   hover:text-red-400 hover:bg-red-400/10 transition-all opacity-0 group-hover:opacity-100
                   focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Remove ${city.name}`}
        title="Remove city"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      <div>
        <h3 className="text-xl font-semibold group-hover:text-primary transition-colors pr-6">
          {city.name}
        </h3>
        <p className="text-sm text-muted-foreground">{city.country}</p>
      </div>

      <div className="mt-6">
        <div className="text-3xl font-medium tabular-nums tracking-tight">{timeStr}</div>
        <p className="text-sm text-muted-foreground mt-1">{offset}</p>
      </div>
    </div>
  );

  if (path) {
    return (
      <Link to={path} className="block h-full" aria-label={`View time in ${city.name}`}>
        {CardContent}
      </Link>
    );
  }
  return <div className="h-full">{CardContent}</div>;
}

// ─── Main page ─────────────────────────────────────────────────────────────

const WORLD_CLOCK_FAQS = [
  { question: 'Does the world clock show seconds?', answer: `Yes. Each displayed city card shows seconds and refreshes every second. Search all ${SUPPORTED_CITY_COUNT} supported cities and compare up to eight clocks at once.` },
  { question: 'How do I read 24-hour (military) time?', answer: 'In 24-hour time the day runs from 00:00 to 23:59. Times from 00:00 to 12:59 match the 12-hour clock (00:00 is midnight, 12:00 is noon). For 13:00 and later, subtract 12 to get the PM hour: 16:00 is 4:00 PM, 20:00 is 8:00 PM and 23:00 is 11:00 PM. The world clock cards show 12-hour time with AM and PM.' },
  { question: 'How many time zones are there in the world?', answer: 'The world is divided into 24 standard one-hour time zones, but some countries use half-hour or 45-minute offsets (such as India at UTC+5:30 and Nepal at UTC+5:45), so more than 35 different UTC offsets are in use. Add several cities to the world clock to compare them side by side.' },
  { question: 'What is the current world time?', answer: 'There is no single world time, because local time depends on where you are. UTC (Coordinated Universal Time) is the global reference, and each city is a fixed offset from it, adjusted for daylight saving where it applies. Add UTC or any city to the world clock to see the exact current time.' },
  { question: 'What time is it right now in another country?', answer: 'Search for a city in the world clock and its live local time appears instantly. For a specific hour, such as what 11 PM your time is in another country, use the time zone converter to convert it for any date.' },

  { question: 'What is the world clock time in the UK?', answer: 'The UK uses Greenwich Mean Time (GMT, UTC+0) in winter and British Summer Time (BST, UTC+1) from late March to late October. Add London to the world clock above to see the current UK time with seconds, and compare it with any other city side by side.' },
  { question: 'What is global time right now?', answer: 'Global time is tracked against UTC, the worldwide reference. Every city clock on this page is UTC plus or minus its local offset, adjusted for daylight saving where it applies, so the world clock shows the same moment in each place rather than one single global clock time.' },
  { question: 'Where can I see a time zone map?', answer: 'Use the interactive time zone map at myzonetime.com/time-zone-map: select any UTC offset band from UTC−12 to UTC+14 to see its live time and example cities, including half-hour zones such as India at UTC+5:30.' },
  { question: 'Can I plan a meeting from the world clock?', answer: 'Yes. Note the cities you are comparing, then open the meeting planner to see their full 24-hour overlap for a chosen date, with work hours and daylight saving applied. The world clock shows the current moment; the planner finds the best future slot.' },
  { question: 'What is a world clock?', answer: 'A world clock displays the current local time in multiple cities and time zones simultaneously. Unlike a single clock that shows one time, a world clock lets you compare times across different countries at a glance — essential for international business, remote teams, and global travel.' },
  { question: 'How do I add a city to the world clock?', answer: `Type a city or country in the search box. The search covers ${SUPPORTED_CITY_COUNT} supported cities. Select a result to replace a clock card; your selection is saved automatically.` },
  { question: 'What is the difference between UTC and GMT?', answer: 'UTC (Coordinated Universal Time) is the modern international time standard, while GMT (Greenwich Mean Time) is a time zone. For practical purposes they show the same time, but UTC is the technical reference used for time zone calculations. Most modern systems use UTC as the base.' },
  { question: 'Why do some cities have a half-hour time difference?', answer: 'Some countries chose time zones that are offset by 30 or 45 minutes from UTC instead of full hours. India (UTC+5:30), Afghanistan (UTC+4:30), Iran (UTC+3:30), and Nepal (UTC+5:45) are the most common examples. These offsets were adopted as compromises between geographic position and political preference for a single national time zone.' },
  { question: 'What is daylight saving time and which countries observe it?', answer: 'Daylight saving time (DST) is the practice of advancing clocks by one hour in summer to extend daylight into the evening. Most of North America, Europe, and parts of Australia and South America observe DST. The Middle East (including UAE, Saudi Arabia), most of Asia, Africa, and Japan do not. This means the time difference between UAE and UK is 4 hours in winter and 3 hours in summer.' },
  { question: 'Which cities are in the same time zone as Dubai?', answer: 'Dubai uses Gulf Standard Time (GST, UTC+4). Other cities sharing this time zone include Abu Dhabi, Muscat, Baku, Tbilisi, and Yerevan. No major European or US city shares this exact offset. GST has no daylight saving adjustment, so the offset from UTC stays fixed year-round.' },
  { question: 'Is GMT the same as UTC?', answer: 'UTC (Coordinated Universal Time) is the global time standard. GMT (Greenwich Mean Time) is the time zone used in the UK in winter; in normal use, GMT and UTC read the same clock time. UTC is the more precise reference for time-zone calculations and is not itself a DST-adjusting regional time.' },
  { question: 'What is an online clock with seconds?', answer: 'An online clock with seconds displays the live local time and updates continuously, unlike an ordinary hour-and-minute clock. MyZoneTime shows seconds for every city added to the world clock and includes the current UTC offset and daylight-saving status.' },
  { question: 'How many time zones are shown around the world?', answer: 'A world map may show 24 standard hourly time zones, but real-world offsets include half-hour and 45-minute differences. Use the world clock to compare each city directly: every card uses the city IANA timezone and automatically applies any current DST rule.' },
];
export default function WorldClockPage() {
  const [displayedCities, setDisplayedCities] = useState(DEFAULT_CITIES);
  const [citiesLoaded, setCitiesLoaded]       = useState(false);
  const [time, setTime]                       = useState(null);
  const [search, setSearch]                   = useState('');
  const [dropdownOpen, setDropdownOpen]       = useState(false);
  const [activeIdx, setActiveIdx]             = useState(-1);
  const searchRef  = useRef(null);
  const dropdownRef = useRef(null);

  // Tick every second
  useEffect(() => {
    setTime(correctedNow());
    const t = setInterval(() => setTime(correctedNow()), 1000);
    return () => clearInterval(t);
  }, []);

  // Load saved cities after hydration so server and client start with the same cards.
  useEffect(() => {
    setDisplayedCities(loadDisplayedCities());
    setCitiesLoaded(true);
  }, []);

  // Persist displayed cities
  useEffect(() => {
    if (citiesLoaded) saveDisplayedCities(displayedCities);
  }, [displayedCities, citiesLoaded]);

  // Close dropdown on outside click
  useEffect(() => {
    function handler(e) {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target) &&
        searchRef.current  && !searchRef.current.contains(e.target)
      ) {
        setDropdownOpen(false);
        setSearch('');
        setActiveIdx(-1);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Filter cities for dropdown — exclude already displayed
  const displayedIds = new Set(displayedCities.map(c => c.id));
  const searchResults = search.trim().length > 0
    ? citiesData
        .filter(c =>
          !displayedIds.has(c.id) &&
          (c.name.toLowerCase().includes(search.toLowerCase()) ||
           c.country.toLowerCase().includes(search.toLowerCase()))
        )
        .slice(0, 40)
    : [];

  const addCity = useCallback((city) => {
    setDisplayedCities(prev => {
      // Remove first (oldest), add new city at the end
      const next = [...prev.slice(1), city];
      return next;
    });
    setSearch('');
    setDropdownOpen(false);
    setActiveIdx(-1);
    searchRef.current?.blur();
  }, []);

  const removeCity = useCallback((index) => {
    setDisplayedCities(prev => {
      // Replace removed slot with a fallback city not already displayed
      const remaining = prev.filter((_, i) => i !== index);
      const remainingIds = new Set(remaining.map(c => c.id));
      const fallback = citiesData.find(c =>
        !remainingIds.has(c.id) &&
        !DEFAULT_CITY_IDS.slice(0, 8).some(id => id === c.id && remainingIds.has(id))
      );
      if (fallback) return [...remaining, fallback];
      return remaining; // allow < 8 if no fallback (edge case)
    });
  }, []);

  // Keyboard navigation for dropdown
  const handleKeyDown = (e) => {
    if (!dropdownOpen || searchResults.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx(i => Math.min(i + 1, searchResults.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && activeIdx >= 0) {
      e.preventDefault();
      addCity(searchResults[activeIdx]);
    } else if (e.key === 'Escape') {
      setDropdownOpen(false);
      setSearch('');
      setActiveIdx(-1);
    }
  };

  // Schemas
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'World Clock',
    applicationCategory: 'UtilityApplication',
    description: `Live world clock with seconds for ${SUPPORTED_CITY_COUNT} cities. Search any city and compare up to eight clocks at once.`,
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',        item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'World Clock', item: 'https://myzonetime.com/world-clock' },
    ],
  };

  return (
    <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-6xl">
      <Helmet>
        <title>{`World Clock – Live Time in ${SUPPORTED_CITY_COUNT} Cities with Seconds`}</title>
        <meta name="description" content={`Live world clock for ${SUPPORTED_CITY_COUNT} cities: compare up to 8 clocks side by side with seconds, UTC offsets and daylight-saving status. Free, no signup.`} />
        <meta property="og:title"       content={`World Clock – Live Time in ${SUPPORTED_CITY_COUNT} Cities with Seconds`} />
        <meta property="og:description" content={`Live world clock for ${SUPPORTED_CITY_COUNT} cities: compare up to 8 clocks side by side with seconds, UTC offsets and daylight-saving status. Free, no signup.`} />
        <meta property="og:image"       content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card"       content="summary_large_image" />
        <meta name="twitter:site"       content="@myzonetime" />
        <meta name="twitter:title"      content={`World Clock – Live Time in ${SUPPORTED_CITY_COUNT} Cities with Seconds`} />
        <meta name="twitter:description" content={`Live world clock for ${SUPPORTED_CITY_COUNT} cities: compare up to 8 clocks side by side with seconds, UTC offsets and daylight-saving status. Free, no signup.`} />
        <meta name="twitter:image"      content="https://myzonetime.com/og-image.png" />
      </Helmet>
      <CanonicalTag pathname="/world-clock" />
      <StructuredData schema={schema} breadcrumbSchema={breadcrumbSchema} />

      <div className="space-y-12">

        {/* Heading */}
        <div className="space-y-4 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
            World Clock with Seconds — Live Time
          </h1>
          <p className="text-lg text-muted-foreground">
            See current local time in cities worldwide, including seconds, UTC offsets, and daylight-saving status.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative max-w-md mx-auto" ref={dropdownRef}>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            <input
              ref={searchRef}
              type="text"
              role="combobox"
              aria-expanded={dropdownOpen}
              aria-autocomplete="list"
              aria-controls="city-search-listbox"
              aria-activedescendant={activeIdx >= 0 ? `city-option-${activeIdx}` : undefined}
              placeholder="Search cities..."
              className="w-full pl-12 pr-10 h-12 rounded-full bg-secondary/50 border border-transparent
                         focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-ring
                         text-foreground placeholder:text-muted-foreground text-sm transition-all"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setDropdownOpen(true);
                setActiveIdx(-1);
              }}
              onFocus={() => { if (search.trim()) setDropdownOpen(true); }}
              onKeyDown={handleKeyDown}
            />
            {search && (
              <button
                onClick={() => { setSearch(''); setDropdownOpen(false); setActiveIdx(-1); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Dropdown results */}
          {dropdownOpen && searchResults.length > 0 && (
            <ul
              id="city-search-listbox"
              role="listbox"
              className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-2xl
                         shadow-xl overflow-hidden z-50 divide-y divide-border/50"
            >
              {searchResults.map((city, i) => (
                <li
                  key={city.id}
                  id={`city-option-${i}`}
                  role="option"
                  aria-selected={i === activeIdx}
                  className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors
                    ${i === activeIdx ? 'bg-primary/10 text-primary' : 'hover:bg-secondary/60'}`}
                  onMouseDown={(e) => { e.preventDefault(); addCity(city); }}
                  onMouseEnter={() => setActiveIdx(i)}
                >
                  <div>
                    <span className="font-medium text-sm">{city.name}</span>
                    <span className="text-xs text-muted-foreground ml-2">{city.country}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground font-mono">
                      {getUTCOffset(city.timezone)}
                    </span>
                    <Plus className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                  </div>
                </li>
              ))}
              <li className="px-4 py-2 text-xs text-muted-foreground text-center bg-secondary/20">
                <Clock className="w-3 h-3 inline mr-1" aria-hidden="true" />
                Click or press Enter to add — replaces the oldest city
              </li>
            </ul>
          )}

          {dropdownOpen && search.trim().length > 0 && searchResults.length === 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border
                            rounded-2xl shadow-xl px-4 py-4 z-50 text-center text-sm text-muted-foreground">
              No cities found for "{search}"
            </div>
          )}
        </div>

        {/* 8-city grid */}
        <h2 className="text-2xl font-bold tracking-tight text-center">Current City Times</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedCities.map((city, i) => (
            <CityCard
              key={city.id}
              city={city}
              time={time}
              onRemove={removeCity}
              index={i}
            />
          ))}
        </div>

        {/* Hint */}
        <p className="text-center text-xs text-muted-foreground">
          Hover a card and click ✕ to remove a city · Search above to add any city in the world
        </p>

      </div>

      {/* SEO content section */}
      <section className="py-16 border-t border-border/40" aria-labelledby="worldclock-about">
        <div className="container max-w-4xl mx-auto px-4">
          <h2 id="worldclock-about" className="text-2xl font-bold tracking-tight mb-4">About the MyZoneTime World Clock</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            The MyZoneTime world clock shows live local time with seconds. Search all {SUPPORTED_CITY_COUNT} supported cities and compare up to eight clock cards at once. Your selection is saved automatically so your dashboard is ready each time you return.
          </p>
          <h2 className="text-2xl font-bold tracking-tight mb-4">How to Use the World Clock</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Search for any city in the world and it appears instantly on your board. Click a city card to open its dedicated time zone page with full details — UTC offset, DST status, business hours, and time differences to other major cities. Each card also links directly to our time zone converter so you can calculate exact meeting windows in seconds.
          </p>
          <h3 className="text-xl font-semibold mb-3">DST-Aware and Always Accurate</h3>
          <p className="text-muted-foreground leading-relaxed">
            All clocks automatically adjust for daylight saving time changes. When clocks spring forward or fall back in any country, MyZoneTime updates immediately — no manual changes needed. This makes it the reliable choice for remote teams scheduling across the US, Europe, and Australia where DST rules differ.
          </p>
          <h3 className="text-xl font-semibold mt-8 mb-3">World Time, UTC, and GMT</h3>
          <p className="text-muted-foreground leading-relaxed">
            There is no single local time for the entire world. UTC is the shared reference for global clock calculations, while GMT refers to the UK winter time zone and local places add or subtract an offset from UTC. The cards show the live time with seconds, the UTC offset, and the active standard or daylight-saving abbreviation where available.
          </p>
          <h3 className="text-xl font-semibold mt-8 mb-3">Time Zone Map: Reading UTC Offset Bands</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            On a time zone map, each band is one hour from the next, running from UTC−12 in the Pacific to UTC+14 in Kiribati. Places east of Greenwich are ahead of UTC — Dubai is UTC+4, India is UTC+5:30 and Tokyo is UTC+9 — while places west are behind it, such as London at UTC+0 in winter, New York at UTC−5 and Los Angeles at UTC−8. Not every band is a full hour: India, Iran and Afghanistan use half-hour offsets and Nepal uses UTC+5:45, and daylight saving time moves many northern-hemisphere bands one hour east in summer.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Open the <Link to="/time-zone-map" className="text-primary hover:underline">interactive time zone map</Link> to select an offset band and see its live time, use the <Link to="/timezone" className="text-primary hover:underline">time zone index</Link> for every abbreviation and offset, compare <Link to="/india-time" className="text-primary hover:underline">India time</Link> with <Link to="/tokyo" className="text-primary hover:underline">Tokyo</Link> or <Link to="/sydney" className="text-primary hover:underline">Sydney</Link>, or convert a specific hour with the <Link to="/timezone-converter" className="text-primary hover:underline">time zone converter</Link>.
          </p>
          <h3 className="text-xl font-semibold mt-8 mb-3">More Time Tools</h3>
          <p className="text-muted-foreground leading-relaxed">
            Compare two places with the <Link to="/timezone-converter" className="text-primary hover:underline">time zone converter</Link>, see how many hours apart they are with the <Link to="/time-difference-calculator" className="text-primary hover:underline">time difference calculator</Link>, pick a call time that works for everyone in the <Link to="/meeting-planner" className="text-primary hover:underline">meeting planner</Link>, or add and subtract hours with the <Link to="/time-calculator" className="text-primary hover:underline">time calculator</Link>, put a live clock on your own website with the free <Link to="/world-clock-widget" className="text-primary hover:underline">embeddable world clock widget</Link>, or fix a wrong PC clock with our <Link to="/windows-time-settings" className="text-primary hover:underline">Windows time settings</Link> guide.
          </p>
        </div>
      </section>

      <FAQSection faqs={WORLD_CLOCK_FAQS} title="World Clock — Frequently Asked Questions" alwaysVisible />

    </main>
  );
}
