import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import { SUPPORTED_CITY_COUNT } from '@/data/cityCount.js';
import { citiesData } from '@/data/citiesData.js';
import { isISODate } from '@/utils/timeZoneHour.js';
import { buildMeetingCandidates, MAX_MEETING_CITIES } from '@/utils/meetingSlots.js';
import { Bot, Send, Clock, Globe2, AlertTriangle, Lightbulb, Calendar, Users, ChevronRight, RotateCcw, Copy, Check } from 'lucide-react';

// ─── Structured data ─────────────────────────────────────────────────────────
const webAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'AI Meeting Planner Worldwide',
  url: 'https://myzonetime.com/ai-meeting-planner',
  description: 'AI-assisted meeting planning with candidate local times calculated using IANA time-zone and daylight-saving rules.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myzonetime.com/' },
    { '@type': 'ListItem', position: 2, name: 'Meeting Planner', item: 'https://myzonetime.com/meeting-planner' },
    { '@type': 'ListItem', position: 3, name: 'AI Meeting Planner', item: 'https://myzonetime.com/ai-meeting-planner' },
  ],
};

// ─── Example prompts ──────────────────────────────────────────────────────────
const EXAMPLE_PROMPTS = [
  'Schedule a 1-hour meeting between Dubai, London, and New York next Monday',
  'Find the best time for a standup with Abu Dhabi, Singapore, and Paris next Tuesday',
  'Schedule a 30-minute call between Sydney and San Francisco next Friday',
  'Find the overlap between Tokyo, Dubai, and Berlin for next Wednesday',
  'Meet between Riyadh and New York next Thursday, avoiding early mornings',
  'Plan a 2-hour strategy session with Toronto, London, and Mumbai next Wednesday',
];

// ─── FAQ data ─────────────────────────────────────────────────────────────────
const AI_FAQS = [
  {
    question: 'What is an AI meeting planner worldwide?',
    answer: 'The AI meeting planner interprets a plain-language request, then a deterministic IANA time-zone engine calculates valid candidate slots and local times. The AI ranks those calculated candidates without generating clock times.'
  },
  {
    question: 'How does the AI worldwide meeting planner work?',
    answer: 'Describe the cities, date, duration, and preferences in plain language. The AI extracts those details, the IANA time-zone engine computes local times for the selected date, and the AI ranks only the resulting valid candidates.'
  },
  {
    question: 'How can AI find the best meeting time across time zones?',
    answer: 'Describe the cities, date, meeting length, and preferences. The planner calculates date-specific local times deterministically, then ranks slots that fit the default 9 AM–5 PM work hours.',
  },
  {
    question: 'Can I use it as an international conference call scheduler?',
    answer: 'It calculates candidate times for an international call using each selected city’s IANA time zone, then ranks them against the preferences you describe.',
  },
  {
    question: 'Can the AI meeting planner handle Abu Dhabi and Gulf time zones?',
    answer: 'You can include Abu Dhabi, Dubai, and Riyadh in a prompt. The planner resolves each city to its IANA time zone and calculates the local times for the requested date, including daylight-saving changes where applicable.'
  },
  {
    question: 'What makes this different from a regular meeting planner?',
    answer: 'The AI planner accepts plain-language requests and ranks valid time slots calculated by the same kind of IANA time-zone rules used by the regular planner. The regular meeting planner adds a visual grid and per-city work-hour settings.'
  },
  {
    question: 'Does the AI planner account for daylight saving time?',
    answer: 'Yes. Candidate slots are converted with IANA time-zone rules for the selected date, so daylight-saving offsets are applied to each participant city.'
  },
  {
    question: 'Can I ask follow-up questions to refine the meeting plan?',
    answer: 'Yes. The AI meeting planner supports multi-turn conversation. After getting an initial plan, you can follow up with requests like "can we move it one hour earlier?", "what about Thursday instead?", or "add Singapore to the mix" — and the AI will refine the plan based on the full conversation context.'
  },
  {
    question: 'Is the AI worldwide meeting planner free?',
    answer: 'Yes, completely free. No account, signup, or payment required. The AI meeting planner is available directly in your browser on any device.'
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard?.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      className="p-1.5 rounded-lg hover:bg-border/50 transition-colors text-muted-foreground hover:text-foreground"
      title="Copy"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

function parseJsonResponse(text, stage) {
  const match = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  try {
    const parsed = JSON.parse(match ? match[1] : text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Expected a JSON object.');
    }
    return parsed;
  } catch {
    throw new Error(`The AI returned an unreadable ${stage} response. Please try again.`);
  }
}

async function requestAI(system, messages) {
  const response = await fetch('/api/ai-meeting', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system, messages }),
  });
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('The AI service returned an unreadable response.');
  }
  if (!response.ok) {
    throw new Error(data?.error || 'The AI request failed. Please try again.');
  }
  const content = data.content?.[0]?.text;
  if (typeof content !== 'string' || !content.trim()) {
    throw new Error('The AI service returned an empty response.');
  }
  return content.trim();
}

function createRankedSchedule(intent, candidates, ranking) {
  const candidatesById = new Map(candidates.map(candidate => [candidate.id, candidate]));
  const best = candidatesById.get(ranking.bestId);
  if (!best) {
    throw new Error('The AI did not select a valid calculated time slot. Please try again.');
  }
  if (!Array.isArray(ranking.alternativeIds)) {
    throw new Error('The AI returned an invalid alternative-slot list. Please try again.');
  }
  if (ranking.alternativeIds.some(id => !candidatesById.has(id))) {
    throw new Error('The AI selected an invalid alternative slot. Please try again.');
  }

  const reasonDescriptions = {
    preference_match: 'Highest-ranked valid slot for your stated preferences.',
    balanced_hours: 'Keeps participants’ local work hours balanced.',
    earlier_finish: 'Finishes earlier for more participants.',
    fewer_early_starts: 'Avoids the earliest available starts for more participants.',
  };
  if (!Object.prototype.hasOwnProperty.call(reasonDescriptions, ranking.reason)) {
    throw new Error('The AI returned an unknown slot-ranking reason. Please try again.');
  }
  const alternatives = [...new Set(ranking.alternativeIds)]
    .filter(id => id !== best.id)
    .slice(0, 3)
    .map(id => {
      const candidate = candidatesById.get(id);
      return {
        utc: candidate.utc,
        localSummary: candidate.localTimes.map(local => `${local.city}: ${local.time}`).join(' / '),
        rating: 'Alternative',
      };
    });

  return JSON.stringify({
    bestSlot: {
      utc: best.utc,
      description: reasonDescriptions[ranking.reason] || reasonDescriptions.preference_match,
      localTimes: best.localTimes,
    },
    alternatives,
    warnings: [],
    tips: [`Meeting duration: ${intent.durationMinutes} minutes. All displayed local times are calculated for the selected date.`],
    summary: 'The AI ranked these candidates; UTC and local times were calculated deterministically from the cities’ IANA time zones.',
  });
}

// ─── Message renderer ─────────────────────────────────────────────────────────
function AIMessageCard({ content }) {
  // Parse the AI's structured JSON response
  let parsed = null;
  try {
    parsed = parseJsonResponse(content, 'assistant message');
  } catch {}

  // If we have structured data, render beautiful cards
  if (parsed) {
    return (
      <div className="space-y-4">
        {/* Best slot */}
        {parsed.bestSlot && (
          <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-5">
            <div className="flex items-center gap-2 mb-3 text-green-400 font-semibold text-sm uppercase tracking-wide">
              <Clock className="w-4 h-4" /> Suggested Meeting Slot
            </div>
            <div className="text-xl font-bold text-foreground mb-1">{parsed.bestSlot.utc}</div>
            <div className="text-sm text-muted-foreground mb-3">{parsed.bestSlot.description}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {parsed.bestSlot.localTimes?.map((lt, i) => (
                <div key={i} className="flex items-center gap-2 text-sm bg-background/40 rounded-xl px-3 py-2">
                  <Globe2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  <span className="font-medium text-foreground">{lt.city}</span>
                  <span className="ml-auto text-muted-foreground font-mono">{lt.time}</span>
                  {lt.note && <span className="text-xs text-yellow-400 ml-1">{lt.note}</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Alternative slots */}
        {parsed.alternatives?.length > 0 && (
          <div className="rounded-2xl border border-border/50 bg-card/50 p-5">
            <div className="flex items-center gap-2 mb-3 text-primary font-semibold text-sm uppercase tracking-wide">
              <Calendar className="w-4 h-4" /> Alternative Slots
            </div>
            <div className="space-y-2">
              {parsed.alternatives.map((alt, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-1 text-sm border border-border/30 rounded-xl px-3 py-2.5 bg-background/30">
                  <span className="font-semibold text-foreground min-w-[120px]">{alt.utc}</span>
                  <span className="text-muted-foreground flex-1">{alt.localSummary}</span>
                  <span className="text-xs text-primary/80 font-medium">{alt.rating}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Warnings */}
        {parsed.warnings?.length > 0 && (
          <div className="rounded-2xl border border-yellow-500/30 bg-yellow-500/8 p-5">
            <div className="flex items-center gap-2 mb-3 text-yellow-400 font-semibold text-sm uppercase tracking-wide">
              <AlertTriangle className="w-4 h-4" /> Things to Watch
            </div>
            <ul className="space-y-1.5">
              {parsed.warnings.map((w, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-yellow-400 mt-0.5">•</span>{w}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tips */}
        {parsed.tips?.length > 0 && (
          <div className="rounded-2xl border border-primary/20 bg-primary/8 p-5">
            <div className="flex items-center gap-2 mb-3 text-primary font-semibold text-sm uppercase tracking-wide">
              <Lightbulb className="w-4 h-4" /> Scheduling Tips
            </div>
            <ul className="space-y-1.5">
              {parsed.tips.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-primary mt-0.5">→</span>{t}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Summary note */}
        {parsed.summary && (
          <p className="text-sm text-muted-foreground leading-relaxed px-1">{parsed.summary}</p>
        )}
      </div>
    );
  }

  // Fallback: render plain text with basic formatting
  return (
    <div className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{content.replace(/```json[\s\S]*?```/g, '').trim()}</div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function AIMeetingPlannerPage() {
  const [messages, setMessages] = useState([]); // { role: 'user'|'assistant', content: string }
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = useCallback(async (text) => {
    const userMsg = text.trim();
    if (!userMsg || loading) return;

    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const conversation = newMessages
        .filter(m => m.role === 'user' || !m.content.trimStart().startsWith('{'))
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content.slice(-600) }));
      const nameCounts = new Map();
      for (const city of citiesData) {
        nameCounts.set(city.name, (nameCounts.get(city.name) || 0) + 1);
      }
      const cityCatalog = citiesData.map(city =>
        `${city.id}|${city.name}${nameCounts.get(city.name) > 1 ? `, ${city.country}` : ''}`
      ).join('; ');
      const extractionPrompt = `You parse meeting requests. Do not calculate, suggest, or output any clock times.
Today's UTC date is ${new Date().toISOString().slice(0, 10)}. Interpret relative dates using the UTC calendar and choose the next future occurrence.
Extract explicitly requested cities, a date, meeting duration, per-city work-hour constraints, and scheduling preferences from the full conversation.
Use exact city IDs from this catalog; if a city is not listed, report it in unsupportedCities:
${cityCatalog}

Return one JSON object only:
{"cityIds":["..."],"unsupportedCities":[],"date":"YYYY-MM-DD or null","durationMinutes":60,"workHours":{"city-id":{"start":9,"end":17}},"preferences":"short description","clarification":null}
Use 9 AM–5 PM for every city unless the user specifies different hours. Apply shared hours to all cities and city-specific hours only to the named city. Hours are integers from 0 to 24, and end must be later than start. Ask a brief clarification instead of guessing if fewer than two supported cities or a date are missing/ambiguous. Use 60 minutes when no duration is stated. Duration must be 15-480 minutes in 15-minute increments.`;
      const intentText = await requestAI(extractionPrompt, conversation);
      const intent = parseJsonResponse(intentText, 'request interpretation');
      if (typeof intent.clarification === 'string' && intent.clarification.trim()) {
        setMessages(prev => [...prev, { role: 'assistant', content: intent.clarification.trim() }]);
        return;
      }
      if (Array.isArray(intent.unsupportedCities) && intent.unsupportedCities.length) {
        throw new Error(`Unsupported city name(s): ${intent.unsupportedCities.join(', ')}. Please choose from the ${SUPPORTED_CITY_COUNT} supported cities.`);
      }

      const cityIds = Array.isArray(intent.cityIds) ? [...new Set(intent.cityIds)] : [];
      if (cityIds.length < 2 || cityIds.some(id => typeof id !== 'string' || !citiesData.some(city => city.id === id))) {
        throw new Error('I could not identify at least two supported cities. Please name them explicitly and try again.');
      }
      if (cityIds.length > MAX_MEETING_CITIES) {
        throw new Error(`The meeting planner supports up to ${MAX_MEETING_CITIES} cities. Please remove some participants and try again.`);
      }
      if (!isISODate(intent.date)) {
        throw new Error('I could not identify a valid meeting date. Please specify an exact date and try again.');
      }
      const durationMinutes = intent.durationMinutes === undefined ? 60 : intent.durationMinutes;
      if (
        !Number.isInteger(durationMinutes) ||
        durationMinutes < 15 ||
        durationMinutes > 480 ||
        durationMinutes % 15 !== 0
      ) {
        throw new Error('Meeting duration must be between 15 minutes and 8 hours, in 15-minute increments.');
      }

      const cities = cityIds.map(id => citiesData.find(city => city.id === id));
      const workHours = {};
      if (intent.workHours !== undefined) {
        if (!intent.workHours || typeof intent.workHours !== 'object' || Array.isArray(intent.workHours)) {
          throw new Error('The AI returned invalid work-hour settings. Please try again.');
        }
        for (const [cityId, hours] of Object.entries(intent.workHours)) {
          if (!cityIds.includes(cityId)) {
            throw new Error('The AI assigned work hours to an unselected city. Please try again.');
          }
          if (
            !hours ||
            !Number.isInteger(hours.start) || hours.start < 0 || hours.start > 23 ||
            !Number.isInteger(hours.end) || hours.end <= hours.start || hours.end > 24
          ) {
            throw new Error(`The requested work hours for ${cityId} are invalid.`);
          }
          workHours[cityId] = { start: hours.start, end: hours.end };
        }
      }
      const candidates = buildMeetingCandidates({
        cities,
        date: intent.date,
        durationMinutes,
        workHours,
      });
      if (!candidates.length) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: 'No slot fits the default 9 AM–5 PM work hours for every city on that UTC date. Try another date or customize each city’s hours in the regular meeting planner.',
        }]);
        return;
      }

      const rankingPrompt = `Rank only the valid candidate IDs supplied in the final user message, using the stated scheduling preferences.
The candidate UTC and local times were calculated by deterministic IANA time-zone code. Never calculate, alter, paraphrase, or output any times or dates.
Return one JSON object only:
{"bestId":"existing candidate ID","alternativeIds":["existing candidate IDs"],"reason":"preference_match|balanced_hours|earlier_finish|fewer_early_starts"}
Select one best candidate and up to three distinct alternatives. Do not include any other fields or text.`;
      const compactCandidates = candidates.map(candidate => ({
        id: candidate.id,
        utc: candidate.utc,
        localTimes: candidate.localTimes.map((local, index) => `${cities[index].id}=${local.time}`),
      }));
      const rankingMessages = [{
        role: 'user',
        content: JSON.stringify({
          cities: cities.map(city => ({ id: city.id, name: city.name })),
          date: intent.date,
          durationMinutes,
          workHours,
          preferences: typeof intent.preferences === 'string' ? intent.preferences : '',
          candidates: compactCandidates,
        }),
      }];
      const rankingText = await requestAI(rankingPrompt, rankingMessages);
      const ranking = parseJsonResponse(rankingText, 'slot ranking');
      const aiContent = createRankedSchedule({ durationMinutes }, candidates, ranking);
      setMessages(prev => [...prev, { role: 'assistant', content: aiContent }]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'The AI meeting plan could not be completed.');
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [messages, loading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setMessages([]);
    setInput('');
    setError(null);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const isEmpty = messages.length === 0;

  return (
    <>
      <CanonicalTag path="/ai-meeting-planner" />
      <Helmet>
        <title>AI Meeting Planner for Global Teams | MyZoneTime</title>
        <meta name="description" content="Describe a global meeting in plain English. IANA time-zone rules calculate local times and AI ranks valid DST-aware meeting slots." />
        <meta property="og:title" content="AI Meeting Planner Worldwide | MyZoneTime" />
        <meta property="og:description" content="Get date-specific meeting slots calculated with IANA time-zone rules and ranked by AI for your preferences." />
        <meta property="og:image" content="https://myzonetime.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Meeting Planner Worldwide | MyZoneTime" />
        <meta name="twitter:description" content="Describe your meeting; deterministic IANA time-zone calculations produce valid local slots for AI to rank." />
      </Helmet>
      <StructuredData schemas={[webAppSchema]} breadcrumbSchema={breadcrumbSchema} />

      <main id="main-content" className="min-h-screen bg-background">

        {/* ── Hero ── */}
        <section className="relative py-14 md:py-20 border-b border-border/40 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] max-w-3xl bg-primary/15 rounded-full blur-[80px] opacity-40" aria-hidden="true" />
          </div>
          <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/25 text-sm font-medium text-primary mb-6">
              <Bot className="w-4 h-4" />
              AI-ranked · DST-aware · Free
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">
              AI Meeting Planner<br />
              <span className="text-primary">Worldwide</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
              Describe the cities, date, and preferences. IANA time-zone rules calculate valid local meeting times, and AI ranks the available slots.
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
              {[`${SUPPORTED_CITY_COUNT} cities`, 'Time suggestions', 'Multi-turn chat', 'Free'].map(f => (
                <span key={f} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted/40 border border-border/40">
                  <Check className="w-3.5 h-3.5 text-green-400" />{f}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="container max-w-3xl mx-auto px-4 sm:px-6 pt-6">
          <div role="note" className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-muted-foreground">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
            <p>
              The AI interprets your request and ranks candidates; UTC and local times are calculated with IANA daylight-saving rules. Dates use the UTC calendar, and work hours default to 9 AM–5 PM per city. Specify custom hours in your request or adjust them in the <Link to="/meeting-planner" className="text-primary underline">meeting planner</Link>.
            </p>
          </div>
        </div>

        {/* ── Chat UI ── */}
        <section className="py-10 md:py-14" aria-label="AI meeting planner chat">
          <div className="container max-w-3xl mx-auto px-4 sm:px-6">

            {/* Message thread */}
            <div className="rounded-2xl border border-border/60 bg-card/60 overflow-hidden shadow-xl shadow-black/10 mb-4">

              {/* Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/40 bg-muted/20">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">AI Meeting Planner</div>
                    <div className="text-xs text-muted-foreground">Worldwide · AI-generated suggestions</div>
                  </div>
                </div>
                {!isEmpty && (
                  <button onClick={resetChat} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-border/40">
                    <RotateCcw className="w-3.5 h-3.5" /> New chat
                  </button>
                )}
              </div>

              {/* Messages */}
              <div className="min-h-[340px] max-h-[560px] overflow-y-auto p-5 space-y-5">
                {isEmpty ? (
                  <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <Globe2 className="w-8 h-8 text-primary/60" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">Ask about any worldwide meeting</p>
                      <p className="text-sm text-muted-foreground max-w-sm">Tell me at least two cities and an exact date — I’ll calculate valid slots and rank them by your preferences. Dates use the UTC calendar.</p>
                    </div>
                  </div>
                ) : (
                  messages.map((msg, i) => (
                    <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      {msg.role === 'assistant' && (
                        <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Bot className="w-4 h-4 text-primary" />
                        </div>
                      )}
                      <div className={`max-w-[85%] ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-3 text-sm' : 'flex-1'}`}>
                        {msg.role === 'assistant' ? (
                          <div className="group relative">
                            <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity">
                              <CopyButton text={msg.content} />
                            </div>
                            <AIMessageCard content={msg.content} />
                          </div>
                        ) : msg.content}
                      </div>
                      {msg.role === 'user' && (
                        <div className="w-8 h-8 rounded-xl bg-muted border border-border/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Users className="w-4 h-4 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                  ))
                )}

                {loading && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                    <div className="bg-muted/40 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                      {[0,1,2].map(i => (
                        <span key={i} className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                      ))}
                    </div>
                  </div>
                )}

                {error && (
                  <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />{error}
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-border/40 p-4">
                <form onSubmit={handleSubmit} className="flex gap-3">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder={isEmpty ? 'e.g. Schedule a 1-hour meeting between Dubai, London and New York next Monday' : 'Ask a follow-up or refine the plan…'}
                    className="flex-1 bg-muted/40 border border-border/50 rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/50 focus:bg-muted/60 transition-colors"
                    disabled={loading}
                    maxLength={500}
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-xl text-sm font-semibold hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Plan</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Example prompts */}
            {isEmpty && (
              <div>
                <p className="text-xs text-muted-foreground mb-3 font-medium uppercase tracking-wide">Try an example</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {EXAMPLE_PROMPTS.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(p)}
                      className="text-left text-sm text-muted-foreground hover:text-foreground bg-muted/20 hover:bg-muted/40 border border-border/30 hover:border-border/60 rounded-xl px-4 py-3 transition-all flex items-start gap-2 group"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── SEO content ── */}
        <section className="border-t border-border/40 py-12 md:py-16 bg-muted/10">
          <div className="container max-w-4xl mx-auto px-4 sm:px-6 space-y-10">

            <div className="prose prose-sm max-w-none text-muted-foreground space-y-4">
              <h2 className="text-2xl font-bold text-foreground">AI-assisted worldwide meeting planner</h2>
              <p>
                Describe the cities, UTC date, meeting duration, and preferences in plain language. The AI extracts those details and ranks candidates computed by a deterministic IANA time-zone engine.
              </p>
              <p>
                The deterministic engine applies <strong className="text-foreground">daylight saving time</strong> rules for each city and date. The AI receives only calculated candidate slots and cannot create or change the displayed times.
              </p>
              <p>
                For teams across different time zones, the AI ranks valid work-hour overlaps by the preferences you describe. If no overlap fits, adjust the date or customize each city's hours in the regular meeting planner.
              </p>
            </div>

            {/* How it works */}
            <div className="premium-card p-6 md:p-8">
              <h2 className="text-lg font-bold mb-6">How the AI meeting planner works</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { step: '1', title: 'Describe your meeting', desc: 'Type your request in plain English — cities, date, duration, and preferences.' },
                  { step: '2', title: 'Calculate valid slots', desc: 'The IANA time-zone engine applies date-specific offsets and daylight-saving rules to every city.' },
                  { step: '3', title: 'Rank the candidates', desc: 'AI ranks only the calculated slots against your preferences; it does not generate or alter times.' },
                ].map(s => (
                  <div key={s.step} className="flex gap-4">
                    <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">{s.step}</div>
                    <div>
                      <div className="font-semibold text-foreground mb-1 text-sm">{s.title}</div>
                      <div className="text-sm text-muted-foreground leading-relaxed">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related tool link */}
            <div className="flex items-center justify-between rounded-2xl border border-border/50 bg-card/50 px-5 py-4">
              <div>
                <div className="font-semibold text-sm text-foreground">Need the visual grid instead?</div>
                <div className="text-xs text-muted-foreground mt-0.5">Use the interactive worldwide meeting planner with colour-coded time grid</div>
              </div>
              <Link to="/meeting-planner" className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors flex-shrink-0 ml-4">
                Open planner <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </section>

        {/* ── FAQ ── */}
        <FAQSection
          faqs={AI_FAQS}
          title="AI Meeting Planner Worldwide — Frequently Asked Questions"
        />

      </main>
    </>
  );
}
