import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Users, Globe, X, Search, Share2, Check, Calendar, CalendarPlus, Download, ChevronLeft, ChevronRight, Clock, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { citiesData } from '@/data/citiesData.js';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import { SUPPORTED_CITY_COUNT } from '@/data/cityCount.js';
import { getLocalHourForUtcDate, isISODate } from '@/utils/timeZoneHour.js';
import {
  DEFAULT_MEETING_WORK_HOURS as DEFAULT_WORK_HOURS,
  getMeetingHourStatus,
  MAX_MEETING_CITIES as MAX_CITIES,
  rankMeetingHours,
} from '@/utils/meetingSlots.js';
import { buildIcs, googleCalendarUrl, buildPlannerExport } from '@/lib/calendarExport.js';
import { getPageLastModified } from '@/data/pageDates.js';

// ─── helpers ────────────────────────────────────────────────────────────────

function getLocalTime(timezone) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

function getUTCOffsetLabel(timezone) {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      timeZoneName: 'shortOffset',
    });
    const parts = formatter.formatToParts(now);
    const offset = parts.find(p => p.type === 'timeZoneName');
    return offset ? offset.value : '';
  } catch {
    return '';
  }
}

function getCellClass(localHour, startHour, endHour) {
  const status = getMeetingHourStatus(localHour, startHour, endHour);
  if (status === 'work') return 'bg-green-500/80 hover:bg-green-500';
  if (status === 'near') return 'bg-yellow-400/70 hover:bg-yellow-400';
  if (status === 'off') return 'bg-red-500/50 hover:bg-red-500/70';
  return 'bg-muted/50';
}

function isOverlapHour(utcHour, cities, date, workHours) {
  return cities.every(city => {
    const h = getLocalHourForUtcDate(utcHour, city.timezone, date);
    const hours = workHours[city.id] || DEFAULT_WORK_HOURS;
    return hours.end > hours.start && h >= hours.start && h < hours.end;
  });
}

function formatHour(h) {
  const ampm = h < 12 ? 'AM' : 'PM';
  const display = h % 12 === 0 ? 12 : h % 12;
  return `${display}${ampm}`;
}

function decodeCities(param) {
  if (!param) return [];
  return param.split(',').filter(Boolean);
}

function decodeWorkHours(param, cities) {
  const result = Object.fromEntries(cities.map(city => [city.id, { ...DEFAULT_WORK_HOURS }]));
  for (const entry of (param || '').split(',')) {
    const [cityId, startValue, endValue] = entry.split(':');
    const start = Number(startValue);
    const end = Number(endValue);
    if (
      cityId in result &&
      Number.isInteger(start) && start >= 0 && start < 24 &&
      Number.isInteger(end) && end > start && end <= 24
    ) {
      result[cityId] = { start, end };
    }
  }
  return result;
}

// ─── component ──────────────────────────────────────────────────────────────

const DEFAULT_CITIES = ['lon', 'nyc', 'tyo'];

// ─── FAQ data ────────────────────────────────────────────────────────────────

const MEETING_FAQS = [
  {
    question: 'What is an international meeting planner?',
    answer: `An international meeting planner (also called a world meeting planner or global time zone scheduler) helps you coordinate meeting times for participants in different countries. Unlike simple time zone converters, it handles up to ${MAX_CITIES} cities at once, automatically applies daylight saving time rules for every location, and highlights overlapping work hours in real time. The default work hours are 9 AM–5 PM and can be customized for each city.`
  },
  {
    question: 'What is the time difference between Abu Dhabi and other major cities?',
    answer: 'Abu Dhabi runs on Gulf Standard Time (GST, UTC+4) year-round with no daylight saving time. Key time differences: Abu Dhabi is 4 hours ahead of London (GMT) or 3 hours ahead when London is on BST. It is 9 hours ahead of New York (EST) or 8 hours ahead during EDT. It is 4 hours behind Singapore (SGT, UTC+8). Add Abu Dhabi and any city to the planner above to see the exact overlap for your chosen date.'
  },
  {
    question: 'What is the best meeting time for Abu Dhabi and London?',
    answer: 'Abu Dhabi (GST, UTC+4) and London (GMT/BST) have a 3-4 hour gap. In winter (London on GMT), the best overlap is 9 AM-1 PM London / 1 PM-5 PM Abu Dhabi. In summer (London on BST), it shifts to 9 AM-2 PM London / 12 PM-5 PM Abu Dhabi. Both windows keep everyone within core business hours.'
  },
  {
    question: 'What is the best time to schedule a global meeting with New York, London, and Dubai?',
    answer: 'For New York (EST), London (GMT), and Dubai (GST) in winter: the sweet spot is 9-11 AM New York / 2-4 PM London / 5-7 PM Dubai. In summer (EDT/BST) it shifts one hour earlier. Add all three cities to the meeting planner above to see the exact grid for your chosen date.'
  },
  {
    question: 'How do I use the meeting planner time and date feature?',
    answer: 'Select your meeting date using the date picker at the top of the planner. The grid recalculates instantly for that exact date, applying correct daylight saving time rules for every city. This is especially useful around DST transitions in March and November, when the US, UK, and Europe change clocks on different weekends — shifting the overlap window.'
  },
  {
    question: 'What is the best time for an international meeting schedule across US and Europe?',
    answer: 'For US East Coast (EST/EDT) and Europe (CET/CEST), the best international meeting schedule window is 9 AM-12 PM Eastern / 3-6 PM Central European. For US West Coast (PST/PDT), the window is very limited — 9 AM Pacific is already 6 PM in Europe. Use the planner to find the least inconvenient slot for your specific cities.'
  },
  {
    question: 'How many cities can I add to the international meeting planner?',
    answer: `The MyZoneTime global meeting planner supports up to ${MAX_CITIES} cities at once, searchable from ${SUPPORTED_CITY_COUNT} supported cities. Add each participant city and customize its work hours; the planner highlights UTC slots that fit everyone's hours.`
  },
  {
    question: 'Does the international meeting planner handle daylight saving time?',
    answer: 'Yes. The planner automatically applies DST for every city based on the exact date you select — BST vs GMT for London, EDT vs EST for New York, CEST vs CET for Europe. Abu Dhabi, Dubai, and most Middle East cities do not observe DST, so their offset stays fixed at UTC+4 year-round.'
  },
  {
    question: 'Can I share an international meeting schedule with my team?',
    answer: 'Yes. Click the Share button to copy a URL to your clipboard. The link encodes your full city selection and date so anyone who opens it sees the identical worldwide meeting grid. No account or signup required.'
  },
  {
    question: 'How do we rotate meeting times fairly across time zones?',
    answer: 'When no slot falls inside everyone\'s work hours, rotate who takes the early or late call instead of fixing one city with the inconvenient time every week. Alternate between a slot that favours the easternmost city and one that favours the westernmost, and use the planner\'s ranked alternatives to pick the least-bad option for each rotation. Sharing the planner link for each date lets every participant check their own local time before the invite goes out.',
  },
  {
    question: 'Can I add the meeting to my calendar?',
    answer: 'Yes. In the Add to calendar section, pick a start hour (shared overlap hours are listed first) and duration, then download an .ics file for Outlook, Apple Calendar or any calendar app, or open the pre-filled Google Calendar event. The event is stored in UTC and its description lists the local start time in every selected city.',
  },
  {
    question: 'What is a world meeting planner?',
    answer: `A world meeting planner is the same tool as an international meeting planner: it lines up the local time in every participant's city on one grid so you can spot the hours that fall inside working hours everywhere. This one compares up to ${MAX_CITIES} cities at once, applies each city's daylight saving rules for the date you pick, and ranks the least-bad alternatives when no hour works for everyone.`,
  },
  {
    question: 'What is a time and date meeting planner?',
    answer: 'A time and date meeting planner plans for a specific calendar date, not just a generic time difference. That matters because daylight saving changes move the gap between cities on set weekends each year, so a slot that works in January can shift by an hour in July. Pick the actual meeting date above and the grid recalculates every city for that day.',
  },
  {
    question: 'How do I plan a meeting with Turkey (Istanbul)?',
    answer: 'Turkey stays on TRT (UTC+3) year-round with no daylight saving time, so Istanbul is a stable anchor: it is 3 hours ahead of London in winter and 2 hours ahead in summer, 1 hour behind Dubai (GST, UTC+4), and 8 hours ahead of New York in winter or 7 in summer. A 9 AM-5 PM Istanbul day overlaps London from 9 AM to 2 PM GMT in winter. Add Istanbul and your other cities to the planner above for the exact window on your date.',
  },
  {
    question: 'How do I set up an international meeting?',
    answer: 'Add each participant city to the planner, pick the exact meeting date, and adjust work hours if a team does not work 9 AM-5 PM. Choose a green shared-overlap hour, or the highest-ranked alternative when no hour fits everyone, then share the planner link or add the slot to your calendar so every participant sees their own local time.'
  },
  {
    question: 'What is the best meeting time between Los Angeles and Tokyo?',
    answer: 'Los Angeles and Tokyo have almost no shared 9 AM-5 PM overlap: Tokyo is 17 hours ahead of Los Angeles in winter (PST) and 16 hours ahead in summer (PDT). A common compromise is 5 PM-6 PM in Los Angeles, which is 10 AM-11 AM the next day in Tokyo in winter, or 9 AM-10 AM Tokyo time in summer. Add both cities above to check your exact date.'
  },
  {
    question: 'Is there a free international meeting scheduler that needs no sign-up?',
    answer: `Yes. The MyZoneTime meeting planner works as an international meeting scheduler with no account or payment. Add up to ${MAX_CITIES} cities, configure each city's work hours, see the overlap for your date, and copy a share link so your team opens the same grid.`,
  },
];

export default function MeetingPlannerPage() {
  const [selectedCities, setSelectedCities] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [hoveredHour, setHoveredHour] = useState(null);
  const [copied, setCopied] = useState(false);
  const [exportHour, setExportHour] = useState(null);
  const [exportDuration, setExportDuration] = useState(60);
  const [selectedDate, setSelectedDate] = useState('');
  const [cityWorkHours, setCityWorkHours] = useState({});
  const [currentTime, setCurrentTime] = useState(new Date());
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);
  const urlNeedsUpdateRef = useRef(false);

  // ── init from URL or defaults ──
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedDate = params.get('date');
    const cityIds = decodeCities(params.get('cities'));
    const initial = cityIds.length
      ? [...new Set(cityIds)].map(id => citiesData.find(c => c.id === id)).filter(Boolean).slice(0, MAX_CITIES)
      : DEFAULT_CITIES.map(id => citiesData.find(c => c.id === id)).filter(Boolean);
    setSelectedCities(initial);
    setCityWorkHours(decodeWorkHours(params.get('hours'), initial));
    setSelectedDate(isISODate(sharedDate) ? sharedDate : new Date().toISOString().slice(0, 10));
  }, []);

  // ── tick every minute ──
  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const writeStateToUrl = (cities, date, workHours) => {
    if (!cities.length) return;
    const ids = cities.map(c => c.id).join(',');
    const url = new URL(window.location.href);
    url.searchParams.set('cities', ids);
    url.searchParams.set('date', date);
    url.searchParams.set('hours', cities.map(city => {
      const hours = workHours[city.id] || DEFAULT_WORK_HOURS;
      return `${city.id}:${hours.start}:${hours.end}`;
    }).join(','));
    window.history.replaceState({}, '', url.toString());
  };

  // ── sync URL after explicit user changes only ──
  useEffect(() => {
    if (!urlNeedsUpdateRef.current) return;
    urlNeedsUpdateRef.current = false;
    writeStateToUrl(selectedCities, selectedDate, cityWorkHours);
  }, [selectedCities, selectedDate, cityWorkHours]);

  // ── close dropdown on outside click ──
  useEffect(() => {
    function handle(e) {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target) &&
        searchRef.current && !searchRef.current.contains(e.target)
      ) {
        setShowDropdown(false);
        setSearchQuery('');
      }
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  const selectedIds = new Set(selectedCities.map(c => c.id));

  const filteredCities = searchQuery.trim().length > 0
    ? citiesData.filter(c =>
        !selectedIds.has(c.id) &&
        (
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.region?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      ).slice(0, 30)
    : [];

  const addCity = useCallback((city) => {
    if (selectedCities.length >= MAX_CITIES || selectedIds.has(city.id)) return;
    urlNeedsUpdateRef.current = true;
    setSelectedCities(prev => [...prev, city]);
    setCityWorkHours(prev => ({ ...prev, [city.id]: { ...DEFAULT_WORK_HOURS } }));
    setSearchQuery('');
    setShowDropdown(false);
  }, [selectedCities, selectedIds]);

  const removeCity = useCallback((id) => {
    urlNeedsUpdateRef.current = true;
    setSelectedCities(prev => prev.filter(c => c.id !== id));
    setCityWorkHours(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const updateWorkHour = (cityId, field, value) => {
    urlNeedsUpdateRef.current = true;
    setCityWorkHours(prev => ({
      ...prev,
      [cityId]: { ...(prev[cityId] || DEFAULT_WORK_HOURS), [field]: Number(value) },
    }));
  };

  const moveCity = useCallback((id, dir) => {
    urlNeedsUpdateRef.current = true;
    setSelectedCities(prev => {
      const idx = prev.findIndex(c => c.id === id);
      if (idx < 0) return prev;
      const next = [...prev];
      const swap = idx + dir;
      if (swap < 0 || swap >= next.length) return prev;
      [next[idx], next[swap]] = [next[swap], next[idx]];
      return next;
    });
  }, []);

  const handleShare = () => {
    writeStateToUrl(selectedCities, selectedDate, cityWorkHours);
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const hasInvalidWorkHours = selectedCities.some(city => {
    const hours = cityWorkHours[city.id] || DEFAULT_WORK_HOURS;
    return hours.end <= hours.start;
  });
  const overlapHours = selectedCities.length >= 2
    ? Array.from({ length: 24 }, (_, i) => i).filter(h => isOverlapHour(h, selectedCities, selectedDate, cityWorkHours))
    : [];
  const rankedHours = selectedCities.length >= 2 && !hasInvalidWorkHours && isISODate(selectedDate)
    ? rankMeetingHours({ cities: selectedCities, date: selectedDate, workHours: cityWorkHours })
    : [];

  // ── Calendar export (.ics download + Google Calendar) ──
  const exportCandidateHours = overlapHours.length
    ? overlapHours
    : rankedHours.slice(0, 5).map(r => r.hour);
  const chosenExportHour = exportCandidateHours.includes(exportHour)
    ? exportHour
    : exportCandidateHours[0];
  const buildExport = () => buildPlannerExport({
    cities: selectedCities,
    date: selectedDate,
    startHourUtc: chosenExportHour,
    durationMinutes: exportDuration,
    overlapHoursUtc: overlapHours,
    plannerUrl: `https://myzonetime.com/meeting-planner?cities=${selectedCities.map(c => c.id).join(',')}&date=${selectedDate}`,
  });
  const handleDownloadIcs = () => {
    const payload = buildExport();
    const blob = new Blob([buildIcs(payload)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `myzonetime-meeting-${selectedDate}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };


  // ── Structured data (client-side supplement to server-side SSR) ──
  const webAppSchema = {
    '@type': 'WebApplication',
    name: 'Global Meeting Planner — International & Worldwide Time Zone Scheduler',
    url: 'https://myzonetime.com/meeting-planner',
    description: `Free international meeting planner for calls across time zones. Compare working-hour overlap for up to ${MAX_CITIES} cities on a selected UTC date, with per-city work-hour settings.`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    dateModified: getPageLastModified('/meeting-planner'),
  };
  const howToSchema = {
    '@type': 'HowTo',
    name: 'How to Plan a Meeting Across Time Zones',
    description: 'Step-by-step guide to finding the best meeting time for a global team.',
    totalTime: 'PT2M',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Add your cities', text: `Search for each city your team members are in and click to add them. You can add up to ${MAX_CITIES} cities and set work hours for each city.` },
      { '@type': 'HowToStep', position: 2, name: 'Pick your meeting date', text: 'Select the date of the planned meeting. The grid automatically adjusts for daylight saving time.' },
      { '@type': 'HowToStep', position: 3, name: 'Read the colour grid', text: 'Green = business hours. Yellow = early/late. Red = off hours. Look for columns where all rows are green.' },
      { '@type': 'HowToStep', position: 4, name: 'Use the overlap summary', text: 'The Best Times to Meet section lists all shared work-hour slots, or ranks alternatives by fewest red cells and then fewest yellow cells when there is no full overlap.' },
      { '@type': 'HowToStep', position: 5, name: 'Add to calendar', text: 'Choose a start hour and duration in the Add to calendar section, then download the .ics file or open the Google Calendar event.' },
      { '@type': 'HowToStep', position: 6, name: 'Share with your team', text: 'Click Share to copy a URL pre-loaded with your city selection.' },
    ]
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
      { '@type': 'ListItem', position: 2, name: 'Meeting Planner', item: 'https://myzonetime.com/meeting-planner' },
    ],
  };

  return (
    <>
      <Helmet>
        <title>International Meeting Planner – Find Overlapping Work Hours</title>
        <meta name="description" content={`Plan meetings across up to ${MAX_CITIES} cities for free: see overlapping work hours on one grid, DST-aware for any date, with shareable links. No signup needed.`} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:title" content="International Meeting Planner – Find Overlapping Work Hours" />
        <meta property="og:description" content={`Plan meetings across up to ${MAX_CITIES} cities for free: see overlapping work hours on one grid, DST-aware for any date, with shareable links. No signup needed.`} />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="International Meeting Planner – Find Overlapping Work Hours" />
        <meta name="twitter:description" content={`Plan meetings across up to ${MAX_CITIES} cities for free: see overlapping work hours on one grid, DST-aware for any date, with shareable links. No signup needed.`} />
        <meta name="twitter:image" content="https://myzonetime.com/og-image.png" />
      </Helmet>

      <CanonicalTag pathname="/meeting-planner" />
      <StructuredData schemas={[webAppSchema, howToSchema]} breadcrumbSchema={breadcrumbSchema} />

      <main className="flex-1 container mx-auto px-4 py-10 max-w-6xl">
        <div className="space-y-8">

          {/* ── Header ── */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              International Meeting Planner
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A free global meeting planner and scheduler for worldwide teams. Compare up to {MAX_CITIES} cities with DST-aware local times, per-city work hours, and shareable links.
            </p>
            {/* Feature pills */}
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              {[
                { icon: <Zap className="w-3.5 h-3.5" />, label: 'DST-aware' },
                { icon: <Users className="w-3.5 h-3.5" />, label: `Up to ${MAX_CITIES} cities` },
                { icon: <Share2 className="w-3.5 h-3.5" />, label: 'Shareable links' },
                { icon: <Shield className="w-3.5 h-3.5" />, label: 'Free, no signup' },
              ].map(f => (
                <span key={f.label} className="inline-flex items-center gap-1.5 text-xs px-3 py-1 bg-muted rounded-full text-muted-foreground border border-border/40">
                  {f.icon} {f.label}
                </span>
              ))}
            </div>
          </div>

          {/* ── Controls Row ── */}
          <div className="premium-card p-6 space-y-5">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">

              {/* Date picker */}
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary shrink-0" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={e => {
                    urlNeedsUpdateRef.current = true;
                    setSelectedDate(e.target.value);
                  }}
                  className="h-10 rounded-xl border border-border/50 bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label="Select meeting date"
                />
                <span className="text-xs text-muted-foreground">UTC date · the grid converts each UTC hour to local city time</span>
              </div>

              {/* City search */}
              <div className="relative flex-1 max-w-sm" ref={searchRef}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
                  <input
                    type="text"
                    placeholder={selectedCities.length >= MAX_CITIES ? `Max ${MAX_CITIES} cities reached` : 'Search city or country…'}
                    value={searchQuery}
                    disabled={selectedCities.length >= MAX_CITIES}
                    onChange={e => { setSearchQuery(e.target.value); setShowDropdown(true); }}
                    onFocus={() => setShowDropdown(true)}
                    className="w-full h-10 pl-9 pr-4 rounded-xl border border-border/50 bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                    aria-label="Search and add a city"
                    aria-autocomplete="list"
                    aria-controls="city-dropdown"
                  />
                </div>

                {/* Dropdown */}
                {showDropdown && filteredCities.length > 0 && (
                  <div
                    id="city-dropdown"
                    ref={dropdownRef}
                    role="listbox"
                    className="absolute z-50 top-full mt-1 w-full max-h-64 overflow-y-auto rounded-xl border border-border/50 bg-popover shadow-xl"
                  >
                    {filteredCities.map(city => (
                      <button
                        key={city.id}
                        role="option"
                        aria-selected="false"
                        onMouseDown={() => addCity(city)}
                        className="w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-muted/60 text-left transition-colors"
                      >
                        <span>
                          <span className="font-medium">{city.name}</span>
                          <span className="text-muted-foreground ml-1">{city.country}</span>
                        </span>
                        <span className="text-xs text-muted-foreground ml-4 shrink-0">{city.region}</span>
                      </button>
                    ))}
                  </div>
                )}
                {showDropdown && searchQuery.length > 0 && filteredCities.length === 0 && (
                  <div ref={dropdownRef} className="absolute z-50 top-full mt-1 w-full rounded-xl border border-border/50 bg-popover shadow-xl px-4 py-3 text-sm text-muted-foreground">
                    No cities found for "{searchQuery}"
                  </div>
                )}
              </div>

              {/* Share button */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="flex items-center gap-2 shrink-0"
                aria-label="Copy shareable link to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Share2 className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Share'}
              </Button>
            </div>

            {/* Selected city pills */}
            <div className="grid gap-3 sm:grid-cols-2" role="list" aria-label="Selected cities">
              {selectedCities.map((city, idx) => (
                <div
                  key={city.id}
                  role="listitem"
                  className="rounded-xl border border-border/40 bg-muted/40 p-3 space-y-2"
                >
                  <div className="flex items-center gap-1.5 text-sm">
                    <button
                      onClick={() => moveCity(city.id, -1)}
                      disabled={idx === 0}
                      className="text-muted-foreground hover:text-foreground disabled:opacity-20 transition-colors"
                      aria-label={`Move ${city.name} left`}
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-medium">{city.name}</span>
                    <span className="text-muted-foreground text-xs hidden sm:inline">{city.country}</span>
                    <button
                      onClick={() => moveCity(city.id, 1)}
                      disabled={idx === selectedCities.length - 1}
                      className="text-muted-foreground hover:text-foreground disabled:opacity-20 transition-colors"
                      aria-label={`Move ${city.name} right`}
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeCity(city.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors ml-auto"
                      aria-label={`Remove ${city.name}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <details className="text-xs">
                    <summary className="cursor-pointer text-muted-foreground">
                      Work hours: {formatHour((cityWorkHours[city.id] || DEFAULT_WORK_HOURS).start)}–{formatHour((cityWorkHours[city.id] || DEFAULT_WORK_HOURS).end)}
                    </summary>
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <label htmlFor={`work-start-${city.id}`}>Start</label>
                      <select
                        id={`work-start-${city.id}`}
                        value={(cityWorkHours[city.id] || DEFAULT_WORK_HOURS).start}
                        onChange={event => updateWorkHour(city.id, 'start', event.target.value)}
                        className="rounded-md border border-border/50 bg-background px-2 py-1"
                      >
                        {Array.from({ length: 24 }, (_, hour) => (
                          <option key={hour} value={hour}>{String(hour).padStart(2, '0')}:00</option>
                        ))}
                      </select>
                      <label htmlFor={`work-end-${city.id}`}>End</label>
                      <select
                        id={`work-end-${city.id}`}
                        value={(cityWorkHours[city.id] || DEFAULT_WORK_HOURS).end}
                        onChange={event => updateWorkHour(city.id, 'end', event.target.value)}
                        className="rounded-md border border-border/50 bg-background px-2 py-1"
                      >
                        {Array.from({ length: 25 }, (_, hour) => (
                          <option key={hour} value={hour}>{String(hour).padStart(2, '0')}:00</option>
                        ))}
                      </select>
                      {(cityWorkHours[city.id] || DEFAULT_WORK_HOURS).end <= (cityWorkHours[city.id] || DEFAULT_WORK_HOURS).start && (
                        <span className="basis-full text-destructive">End time must be later than start time.</span>
                      )}
                    </div>
                  </details>
                </div>
              ))}
              {selectedCities.length === 0 && (
                <p className="text-sm text-muted-foreground">Search and add cities above to get started.</p>
              )}
            </div>
          </div>

          {/* ── Legend ── */}
          <div className="flex flex-wrap items-center gap-4 text-sm" aria-label="Colour legend">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded bg-green-500/80" aria-hidden="true" />
              <span className="text-muted-foreground">Configured work hours (default 9 AM–5 PM)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded bg-yellow-400/70" aria-hidden="true" />
              <span className="text-muted-foreground">Near work hours (2 hours before / 3 hours after)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded bg-red-500/50" aria-hidden="true" />
              <span className="text-muted-foreground">Night / off hours</span>
            </div>
            {overlapHours.length > 0 && (
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded bg-green-400 ring-2 ring-green-300" aria-hidden="true" />
                <span className="text-muted-foreground font-medium text-green-400">Best overlap</span>
              </div>
            )}
          </div>

          {/* ── Time Grid ── */}
          {selectedCities.length >= 1 && (
            <section aria-labelledby="time-grid-heading" className="premium-card p-6 overflow-x-auto">
              <h2 id="time-grid-heading" className="text-xl font-bold mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" aria-hidden="true" />
                Time Grid
                {hoveredHour !== null && (
                  <span className="ml-auto text-sm font-normal text-muted-foreground">
                    UTC {hoveredHour}:00
                  </span>
                )}
              </h2>

              <div className="min-w-[700px]">
                {/* Hour header */}
                <div className="flex items-center gap-2 mb-2" aria-hidden="true">
                  <div className="w-36 shrink-0" />
                  <div className="flex-1 flex">
                    {Array.from({ length: 24 }, (_, i) => (
                      <div
                        key={i}
                        className={`flex-1 text-center text-[10px] text-muted-foreground select-none
                          ${hoveredHour === i ? 'text-foreground font-semibold' : ''}
                          ${i % 6 === 0 ? 'font-medium' : 'opacity-60'}
                        `}
                      >
                        {i % 6 === 0 ? `${i}:00` : ''}
                      </div>
                    ))}
                  </div>
                </div>

                {/* City rows */}
                <div className="space-y-2">
                  {selectedCities.map(city => {
                    const localNow = getLocalTime(city.timezone);
                    const offset = getUTCOffsetLabel(city.timezone);
                    return (
                      <div key={city.id} className="flex items-center gap-2 group">
                        <div className="w-36 shrink-0 pr-2">
                          <div className="font-semibold text-sm truncate">{city.name}</div>
                          <div className="text-xs text-muted-foreground truncate">{city.country}</div>
                          <div className="text-xs text-primary font-mono">{localNow} <span className="text-muted-foreground">{offset}</span></div>
                        </div>
                        <div
                          className="flex-1 flex h-10 rounded-lg overflow-hidden border border-border/30"
                          role="img"
                          aria-label={`${city.name} 24-hour business hours grid`}
                        >
                          {Array.from({ length: 24 }, (_, utcH) => {
                            const localH = getLocalHourForUtcDate(utcH, city.timezone, selectedDate);
                            const isOverlap = overlapHours.includes(utcH) && selectedCities.length >= 2;
                            const hours = cityWorkHours[city.id] || DEFAULT_WORK_HOURS;
                            const cellClass = getCellClass(localH, hours.start, hours.end);
                            return (
                              <div
                                key={utcH}
                                className={`flex-1 border-r border-background/10 last:border-0 cursor-default transition-all
                                  ${cellClass}
                                  ${isOverlap ? 'ring-inset ring-1 ring-green-300/60' : ''}
                                  ${hoveredHour === utcH ? 'brightness-125 scale-y-110' : ''}
                                `}
                                onMouseEnter={() => setHoveredHour(utcH)}
                                onMouseLeave={() => setHoveredHour(null)}
                                title={`${city.name}: ${formatHour(localH)} (UTC ${utcH}:00)`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Hour footer labels */}
                <div className="flex items-center gap-2 mt-1" aria-hidden="true">
                  <div className="w-36 shrink-0" />
                  <div className="flex-1 flex justify-between text-xs text-muted-foreground px-1">
                    <span>0:00</span>
                    <span>6:00</span>
                    <span>12:00</span>
                    <span>18:00</span>
                    <span>23:00</span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ── Overlap Summary ── */}
          {selectedCities.length >= 2 && (
            <section aria-labelledby="overlap-heading" className="premium-card p-6">
              <h2 id="overlap-heading" className="text-xl font-bold mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" aria-hidden="true" />
                Best Times to Meet
              </h2>

              {overlapHours.length > 0 ? (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    These UTC hours fall within each selected city's configured work hours:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {overlapHours.map(h => (
                      <div
                        key={h}
                        className="px-4 py-2 bg-green-500/20 border border-green-500/40 rounded-xl text-sm font-semibold text-green-400 flex flex-col items-center min-w-[72px]"
                      >
                        <span className="text-xs text-muted-foreground mb-0.5">UTC {h}:00</span>
                        {selectedCities.map(city => (
                          <span key={city.id} className="text-xs text-foreground/80">
                            {city.name}: {formatHour(getLocalHourForUtcDate(h, city.timezone, selectedDate))}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : hasInvalidWorkHours ? (
                <p className="text-center py-6 text-sm text-muted-foreground">
                  Choose an end time later than each start time to see meeting suggestions.
                </p>
              ) : rankedHours.length > 0 ? (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    No all-green overlap. These alternatives are ranked by fewest red cells first, then fewest yellow cells:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {rankedHours.slice(0, 5).map(({ hour, redCells, yellowCells }, index) => (
                      <div
                        key={hour}
                        className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-xl text-sm font-semibold flex flex-col items-center min-w-[112px]"
                      >
                        <span className="text-xs text-muted-foreground mb-0.5">#{index + 1} · UTC {hour}:00</span>
                        {selectedCities.map(city => (
                          <span key={city.id} className="text-xs text-foreground/80">
                            {city.name}: {formatHour(getLocalHourForUtcDate(hour, city.timezone, selectedDate))}
                          </span>
                        ))}
                        <span className="mt-1 text-[11px] text-muted-foreground">
                          {redCells} red · {yellowCells} yellow
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 space-y-2">
                  <p className="text-muted-foreground">No overlapping business hours found for these cities.</p>
                  <p className="text-sm text-muted-foreground">
                    Try adjusting the date, or consider scheduling outside standard hours. Remote teams across distant time zones (e.g. US West Coast and South-East Asia) often have no business-hour overlap and rely on asynchronous communication.
                  </p>
                </div>
              )}
            </section>
          )}

          {/* ── Add to calendar ── */}
          {selectedCities.length >= 2 && exportCandidateHours.length > 0 && isISODate(selectedDate) && (
            <section aria-labelledby="calendar-export-heading" className="premium-card p-6">
              <h2 id="calendar-export-heading" className="text-xl font-bold mb-2 flex items-center gap-2">
                <CalendarPlus className="w-5 h-5 text-primary" aria-hidden="true" />
                Add to calendar
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                Export the chosen slot as a calendar event. Times are converted to UTC, and the
                event description lists the local start time in every selected city plus the
                shared overlap window for {selectedDate}.
              </p>
              <div className="flex flex-wrap items-end gap-3">
                <label className="flex flex-col gap-1 text-sm font-medium">
                  Start (UTC)
                  <select
                    value={chosenExportHour}
                    onChange={event => setExportHour(Number(event.target.value))}
                    className="rounded-lg border border-border bg-background px-3 py-2"
                    aria-label="Meeting start hour in UTC"
                  >
                    {exportCandidateHours.map(h => (
                      <option key={h} value={h}>
                        {String(h).padStart(2, '0')}:00 UTC{overlapHours.includes(h) ? ' (overlap)' : ' (ranked alternative)'}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium">
                  Duration
                  <select
                    value={exportDuration}
                    onChange={event => setExportDuration(Number(event.target.value))}
                    className="rounded-lg border border-border bg-background px-3 py-2"
                    aria-label="Meeting duration"
                  >
                    {[30, 45, 60, 90, 120].map(mins => (
                      <option key={mins} value={mins}>{mins} minutes</option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-btn-primary text-primary-foreground text-sm font-semibold hover:brightness-110 transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" /> Download .ics
                </button>
                <a
                  href={googleCalendarUrl(buildExport())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 transition-colors"
                >
                  <CalendarPlus className="w-4 h-4" aria-hidden="true" /> Google Calendar
                </a>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                {selectedCities.map(city => `${city.name}: ${formatHour(getLocalHourForUtcDate(chosenExportHour, city.timezone, selectedDate))}`).join(' · ')}
              </p>
            </section>
          )}

          {/* ── City detail cards ── */}
          {selectedCities.length >= 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {selectedCities.map(city => {
                const localTime = getLocalTime(city.timezone);
                const offset = getUTCOffsetLabel(city.timezone);
                return (
                  <div key={city.id} className="premium-card p-5 flex flex-col gap-1 relative">
                    <button
                      onClick={() => removeCity(city.id)}
                      className="absolute top-3 right-3 text-muted-foreground hover:text-destructive transition-colors"
                      aria-label={`Remove ${city.name}`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="text-base font-bold">{city.name}</div>
                    <div className="text-sm text-muted-foreground">{city.country}</div>
                    <div className="text-2xl font-mono font-semibold text-primary mt-1">{localTime}</div>
                    <div className="text-xs text-muted-foreground">{city.timezone} · {offset}</div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ── How to use ── */}
          <section aria-labelledby="howto-heading" className="premium-card p-6 space-y-4">
            <h2 id="howto-heading" className="text-lg font-semibold">How to use this meeting planner</h2>
            <ol className="space-y-3 text-sm text-muted-foreground list-none">
              {[
                { n: 1, t: 'Add your cities', d: `Type any city or country name in the search box and click to add it. You can add up to ${MAX_CITIES} cities. Try common combinations like London + New York + Dubai for cross-regional teams.` },
                { n: 2, t: 'Pick a date', d: 'Use the date picker to select your planned meeting date. The grid recalculates immediately, applying the correct daylight saving time rules for every city on that exact date.' },
                { n: 3, t: 'Read the colour grid', d: 'Green = configured work hours (default 9 AM–5 PM local). Yellow = near work hours. Red = off hours. Hover any cell to see the exact local time for that hour. Look for a column where all rows are green — that is your ideal slot.' },
                { n: 4, t: 'Use the overlap summary', d: 'The "Best Times to Meet" section lists every shared work-hour slot. If none exist, it ranks the top alternatives by fewest red cells, then fewest yellow cells, with local times for every city.' },
                { n: 5, t: 'Share with your team', d: 'Click the Share button to copy a URL to your clipboard. The link is pre-loaded with your city selection and date, so your colleagues see the exact same grid when they open it.' },
              ].map(step => (
                <li key={step.n} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">{step.n}</span>
                  <div>
                    <span className="font-semibold text-foreground">{step.t} — </span>
                    {step.d}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="about-heading" className="prose prose-sm max-w-none text-muted-foreground space-y-4">
            <h2 id="about-heading" className="text-xl font-semibold text-foreground">About this world meeting planner</h2>
            <p>
              Scheduling an international meeting is one of the biggest friction points for remote and distributed teams. The MyZoneTime world meeting planner solves this by displaying the 24-hour day as a colour-coded grid for every city in your team — so you can see at a glance which hours fall within business hours for everyone worldwide, without doing manual time zone arithmetic. As a time and date meeting planner, it plans for the exact calendar date you select, so daylight saving changes are already reflected in the grid.
            </p>
            <p>
              Unlike simple time zone converters, this international meeting planner handles up to {MAX_CITIES} simultaneous cities. It is built for teams that span multiple continents: a company with offices in New York, London, Dubai, Abu Dhabi, and Singapore, for example. Each city's work hours can be customized; green highlights the shared overlap, while yellow marks nearby hours.
            </p>
            <p>
              The tool automatically accounts for <strong className="text-foreground">daylight saving time (DST)</strong> based on the exact date you select. US cities switch between EST and EDT, UK cities between GMT and BST, and European cities between CET and CEST — often on different weekends. Abu Dhabi and Dubai stay on GST (UTC+4) year-round with no DST, making them a stable anchor for international meeting schedules.
            </p>
            <p>
              Share any meeting plan instantly — the Share button copies a URL encoding your full city selection and chosen date. Your global team members open the same worldwide meeting grid without needing an account.
            </p>
          </section>

          {/* ── Abu Dhabi time section ── */}
          <section aria-labelledby="abudhabi-heading" className="premium-card p-6">
            <h2 id="abudhabi-heading" className="text-lg font-semibold mb-3">Abu Dhabi time and international meeting schedule</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Abu Dhabi (Gulf Standard Time, GST, UTC+4) does not observe daylight saving time. This makes it a predictable reference point for worldwide meeting planning. Below are the key time differences and best meeting windows with Abu Dhabi:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
              {[
                { city: 'Abu Dhabi → London', diff: '−4 hrs (GMT) / −3 hrs (BST)', window: '1–5 PM Abu Dhabi / 9 AM–1 PM London' },
                { city: 'Abu Dhabi → New York', diff: '−9 hrs (EST) / −8 hrs (EDT)', window: '5–9 PM Abu Dhabi / 8 AM–12 PM NY' },
                { city: 'Abu Dhabi → Dubai', diff: 'Same time zone (GST, UTC+4)', window: 'Any business hour works' },
                { city: 'Abu Dhabi → Singapore', diff: '+4 hrs (SGT)', window: '9 AM–1 PM Abu Dhabi / 1–5 PM Singapore' },
                { city: 'Abu Dhabi → Paris', diff: '−3 hrs (CET) / −2 hrs (CEST)', window: '12–5 PM Abu Dhabi / 9 AM–2 PM Paris' },
                { city: 'Abu Dhabi → Sydney', diff: '+6/+7 hrs (AEST/AEDT)', window: 'Very limited — async recommended' },
              ].map(r => (
                <div key={r.city} className="rounded-xl border border-border/40 bg-muted/30 p-4 space-y-1">
                  <div className="font-semibold text-foreground text-xs">{r.city}</div>
                  <div className="text-xs text-muted-foreground">Time difference: {r.diff}</div>
                  <div className="text-xs text-primary font-medium">Best window: {r.window}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Turkey / Istanbul section ── */}
          <section aria-labelledby="turkey-heading" className="premium-card p-6">
            <h2 id="turkey-heading" className="text-lg font-semibold mb-3">Turkey meeting planner: Istanbul time and overlap</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Turkey uses TRT (UTC+3) all year and does not observe daylight saving time, which makes
              Istanbul easy to plan around: its gap to London is 3 hours in winter and 2 hours in summer,
              Dubai is always 1 hour ahead of Istanbul, and New York is 8 hours behind in winter and
              7 hours behind in summer. A standard 9 AM–5 PM Istanbul working day overlaps a London day
              from 9 AM to 2 PM GMT in winter (9 AM to 3 PM BST in summer) and a Dubai day from 10 AM to
              5 PM GST. Add Istanbul to the planner above alongside your other cities to see the shared
              window for your exact meeting date.
            </p>
          </section>

          {/* ── Popular worldwide combinations ── */}
          <section aria-labelledby="popular-heading" className="premium-card p-6">
            <h2 id="popular-heading" className="text-lg font-semibold mb-4">Popular worldwide meeting combinations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
              {[
                { label: 'US + Europe', cities: 'New York · London · Paris', window: '9 AM–12 PM ET / 2–5 PM GMT' },
                { label: 'US + Middle East', cities: 'New York · Dubai · Riyadh', window: '9–11 AM ET / 5–7 PM GST' },
                { label: 'Europe + Asia', cities: 'London · Dubai · Singapore', window: '9 AM–1 PM GMT / 12–4 PM GST' },
                { label: 'MENA + Europe', cities: 'Abu Dhabi · Dubai · London · Paris', window: '9 AM–1 PM GMT / 1–5 PM GST' },
                { label: 'Global all-hands', cities: 'New York · London · Abu Dhabi · Singapore', window: '8–9 AM ET / 1–2 PM GMT / 4–5 PM GST' },
                { label: 'US + Asia Pacific', cities: 'Los Angeles · Tokyo · Sydney', window: 'Very limited — async recommended' },
              ].map(c => (
                <div key={c.label} className="rounded-xl border border-border/40 bg-muted/30 p-4 space-y-1">
                  <div className="font-semibold text-foreground">{c.label}</div>
                  <div className="text-xs text-muted-foreground">{c.cities}</div>
                  <div className="text-xs text-primary font-medium">Best window: {c.window}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ── AI Meeting Planner promo ── */}
          <div className="premium-card p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🤖</span>
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-foreground mb-1">Try the AI Meeting Planner</h2>
              <p className="text-sm text-muted-foreground">
                Prefer plain English? Describe your meeting — cities, date, preferences — and our AI returns the best worldwide time slot with DST notes, alternatives, and tips.
              </p>
            </div>
            <Link
              to="/ai-meeting-planner"
              className="flex items-center gap-2 bg-btn-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold hover:brightness-110 transition-colors flex-shrink-0"
            >
              Try AI Planner →
            </Link>
          </div>

          <section className="premium-card p-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <h2 className="font-semibold text-foreground">Need to convert one exact time?</h2>
              <p className="text-sm text-muted-foreground mt-1">Use the time zone converter for a date-specific conversion between two cities.</p>
            </div>
            <Link to="/timezone-converter" className="text-sm font-semibold text-primary hover:underline whitespace-nowrap">
              Open Time Zone Converter →
            </Link>
            <Link to="/global-meeting-overlap-index" className="text-sm font-semibold text-primary hover:underline whitespace-nowrap">
              Global Meeting Overlap Index →
            </Link>
            <Link to="/daylight-saving-time" className="text-sm font-semibold text-primary hover:underline whitespace-nowrap">
              DST Transition Calendar 2027 →
            </Link>
          </section>

        </div>
      </main>

      {/* ── FAQ section ── */}
      <FAQSection
        faqs={MEETING_FAQS}
        title="Global Meeting Planner — Frequently Asked Questions"
        alwaysVisible
      />
    </>
  );
}
