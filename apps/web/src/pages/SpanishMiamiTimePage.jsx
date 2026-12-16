import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Globe2 } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { correctedNow } from '@/lib/serverTime.js';

const CITIES = [
  { name: 'Miami', country: 'Estados Unidos', timezone: 'America/New_York', zone: 'Hora del Este (EST/EDT)' },
  { name: 'Bogotá', country: 'Colombia', timezone: 'America/Bogota', zone: 'Hora de Colombia (COT)' },
  { name: 'Caracas', country: 'Venezuela', timezone: 'America/Caracas', zone: 'Hora de Venezuela (VET)' },
];

const FAQS = [
  { question: '¿Qué hora es en Miami ahora?', answer: 'El reloj en vivo de esta página muestra la hora actual en Miami. La ciudad usa la hora del Este de Estados Unidos: EST en invierno y EDT durante el horario de verano.' },
  { question: '¿Cuál es la hora en Colombia?', answer: 'Colombia usa la hora de Colombia (COT, UTC−5) durante todo el año y no cambia al horario de verano. El reloj de Bogotá muestra la hora actual en Colombia.' },
  { question: '¿Qué hora es en Venezuela?', answer: 'Venezuela usa la hora de Venezuela (VET, UTC−4) durante todo el año. El reloj de Caracas muestra la hora local actual.' },
  { question: '¿Miami tiene la misma hora que Colombia?', answer: 'Miami y Bogotá suelen tener la misma hora cuando Miami está en EST (UTC−5). Durante el horario de verano de Miami (EDT, UTC−4), Miami está una hora adelante de Colombia.' },
];

export default function SpanishMiamiTimePage() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const update = () => setNow(correctedNow());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const title = 'Hora en Miami Ahora — Reloj en Vivo | MyZoneTime';
  const description = 'Consulta la hora actual en Miami, Colombia y Venezuela con relojes en vivo. Miami cambia entre EST y EDT; Colombia y Venezuela no usan horario de verano.';
  const schema = {
    '@type': 'WebPage',
    name: title,
    description,
    url: 'https://myzonetime.com/es/hora-miami',
    inLanguage: 'es',
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://myzonetime.com/es' },
      { '@type': 'ListItem', position: 2, name: 'Hora en Miami', item: 'https://myzonetime.com/es/hora-miami' },
    ],
  };

  return (
    <>
      <Helmet htmlAttributes={{ lang: 'es' }}>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://myzonetime.com/es/hora-miami" />
        <link rel="alternate" hrefLang="es" href="https://myzonetime.com/es/hora-miami" />
        <link rel="alternate" hrefLang="en" href="https://myzonetime.com/miami" />
        <link rel="alternate" hrefLang="x-default" href="https://myzonetime.com/miami" />
      </Helmet>
      <CanonicalTag pathname="/es/hora-miami" />
      <StructuredData schemas={[schema, breadcrumb]} />
      <main lang="es" className="flex-1 w-full bg-background text-foreground" id="main-content">
        <section className="py-16 md:py-20 border-b border-border/40 bg-gradient-to-b from-card/50 to-background">
          <div className="container max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
              <Globe2 className="w-4 h-4" aria-hidden="true" /> Reloj mundial en español
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Hora actual en Miami</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Consulta la hora en Miami y compárala con la hora de Colombia y Venezuela. Los relojes se actualizan en vivo y aplican las reglas de horario de verano de cada ciudad.</p>
          </div>
        </section>
        <section className="container max-w-4xl mx-auto px-4 py-12">
          <div className="grid gap-4 md:grid-cols-3">
            {CITIES.map(city => (
              <article key={city.name} className="rounded-2xl border border-border/50 bg-card/70 p-6 text-center">
                <Clock className="w-6 h-6 text-primary mx-auto mb-2" aria-hidden="true" />
                <h2 className="text-xl font-bold">{city.name}</h2>
                <p className="text-xs text-muted-foreground">{city.country} · {city.zone}</p>
                <p className="mt-4 text-3xl font-mono font-bold tabular-nums text-primary" aria-live="off">
                  {now ? new Intl.DateTimeFormat('es', { timeZone: city.timezone, hour: 'numeric', minute: '2-digit', second: '2-digit' }).format(now) : '--:--:--'}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {now ? new Intl.DateTimeFormat('es', { timeZone: city.timezone, weekday: 'long', month: 'long', day: 'numeric' }).format(now) : ''}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
            <h2 className="text-2xl font-bold text-foreground">Diferencia horaria entre Miami, Colombia y Venezuela</h2>
            <p>La hora en Miami cambia entre EST (UTC−5) y EDT (UTC−4) según el horario de verano de Estados Unidos. Colombia mantiene COT (UTC−5) y Venezuela mantiene VET (UTC−4) todo el año. Por eso, la diferencia con Miami puede cambiar durante el año; usa el reloj y la fecha actual para comparar.</p>
            <p>Consulta también las páginas de <Link to="/es/hora-colombia" className="text-primary hover:underline">hora en Colombia</Link>, <Link to="/es/hora-venezuela" className="text-primary hover:underline">hora en Venezuela</Link>, <Link to="/miami" className="text-primary hover:underline">hora en Miami (en inglés)</Link>, <Link to="/bogota" className="text-primary hover:underline">hora en Bogotá, Colombia</Link> y el <Link to="/timezone-converter" className="text-primary hover:underline">convertidor de zonas horarias</Link>.</p>
          </div>
        </section>
        <FAQSection faqs={FAQS} title="Preguntas frecuentes sobre la hora en Miami" alwaysVisible />
      </main>
    </>
  );
}
