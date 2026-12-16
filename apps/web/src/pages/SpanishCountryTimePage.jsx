import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Globe2 } from 'lucide-react';
import CanonicalTag from '@/components/CanonicalTag.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import StructuredData from '@/components/StructuredData.jsx';
import { correctedNow } from '@/lib/serverTime.js';
import { getPageLastModified } from '@/data/pageDates.js';

/**
 * SpanishCountryTimePage — /es/hora-colombia and /es/hora-venezuela.
 * Follows the SpanishMiamiTimePage pattern: self-referencing hreflang="es",
 * canonical, Spanish FAQ visible == FAQ schema, live clocks with IANA zones.
 * Colombia: Bogotá, COT UTC−5, no DST. Venezuela: Caracas, VET UTC−4, no DST.
 */
const CONFIG = {
  colombia: {
    path: '/es/hora-colombia',
    title: 'Hora en Colombia Ahora — Reloj en Vivo | MyZoneTime',
    description: 'Consulta la hora actual en Colombia con el reloj en vivo de Bogotá. Colombia usa COT (UTC−5) todo el año, sin horario de verano.',
    h1: 'Hora actual en Colombia',
    intro: 'Consulta la hora en Colombia con el reloj en vivo de Bogotá y compárala con Miami y Caracas. Colombia mantiene la misma hora todo el año: no adelanta ni atrasa el reloj por horario de verano.',
    cities: [
      { name: 'Bogotá', country: 'Colombia', timezone: 'America/Bogota', zone: 'Hora de Colombia (COT, UTC−5)' },
      { name: 'Miami', country: 'Estados Unidos', timezone: 'America/New_York', zone: 'Hora del Este (EST/EDT)' },
      { name: 'Caracas', country: 'Venezuela', timezone: 'America/Caracas', zone: 'Hora de Venezuela (VET, UTC−4)' },
    ],
    sections: [
      {
        heading: 'La zona horaria de Colombia: COT (UTC−5) todo el año',
        paragraphs: [
          'Colombia usa una sola zona horaria en todo el país: la hora de Colombia (COT), que equivale a UTC−5. Bogotá, Medellín, Cali, Barranquilla y Cartagena muestran siempre la misma hora, y el reloj no cambia en ninguna época del año porque Colombia no aplica horario de verano.',
          'Esa estabilidad hace sencilla la conversión: para pasar de la hora de Colombia a UTC se suman cinco horas, y la diferencia con ciudades que tampoco cambian el reloj, como Ciudad de México (UTC−6), es siempre la misma. Bogotá va una hora adelante de Ciudad de México durante todo el año.',
        ],
      },
      {
        heading: 'Diferencia horaria entre Colombia, Miami, Venezuela y España',
        paragraphs: [
          'Con Miami la diferencia cambia según la temporada: cuando Miami está en EST (UTC−5), en invierno, Miami y Bogotá tienen la misma hora; cuando Miami pasa a EDT (UTC−4) en horario de verano, Miami va una hora adelante de Colombia. Venezuela, con VET (UTC−4) todo el año, va siempre una hora adelante de Colombia.',
          'Con España la diferencia es mayor: Madrid va seis horas adelante de Bogotá en invierno (CET, UTC+1) y siete horas adelante en verano (CEST, UTC+2), porque España sí cambia el reloj y Colombia no. Para una fecha concreta, usa el convertidor de zonas horarias y elige Bogotá como ciudad de origen.',
        ],
      },
    ],
    faqs: [
      { question: '¿Qué hora es en Colombia ahora?', answer: 'El reloj en vivo de Bogotá en esta página muestra la hora actual en Colombia. Todo el país usa la hora de Colombia (COT, UTC−5) durante todo el año.' },
      { question: '¿Cuál es la zona horaria de Colombia?', answer: 'Colombia usa la hora de Colombia (COT), equivalente a UTC−5. Es una sola zona horaria para todo el país, con Bogotá como referencia.' },
      { question: '¿Colombia cambia la hora por horario de verano?', answer: 'No. Colombia no aplica horario de verano: mantiene COT (UTC−5) en todos los meses, sin adelantar ni atrasar el reloj.' },
      { question: '¿Colombia tiene la misma hora que Miami?', answer: 'Solo en invierno. Cuando Miami está en EST (UTC−5) coincide con Bogotá; durante el horario de verano de Miami (EDT, UTC−4), Miami va una hora adelante de Colombia.' },
      { question: '¿Qué diferencia hay entre Colombia y Venezuela?', answer: 'Venezuela (VET, UTC−4) va una hora adelante de Colombia (COT, UTC−5) durante todo el año, porque ninguno de los dos países cambia el reloj.' },
      { question: '¿Qué diferencia hay entre Colombia y España?', answer: 'Madrid va seis horas adelante de Bogotá en invierno y siete horas adelante en verano, cuando España usa CEST (UTC+2). Colombia se mantiene en UTC−5.' },
    ],
    englishAlternate: 'https://myzonetime.com/bogota',
    relatedLinks: [
      { to: '/es/hora-miami', label: 'hora en Miami' },
      { to: '/es/hora-venezuela', label: 'hora en Venezuela' },
      { to: '/bogota', label: 'hora en Bogotá (en inglés)' },
      { to: '/timezone-converter', label: 'convertidor de zonas horarias' },
    ],
  },
  venezuela: {
    path: '/es/hora-venezuela',
    title: 'Hora en Venezuela Ahora — Reloj en Vivo | MyZoneTime',
    description: 'Consulta la hora actual en Venezuela con el reloj en vivo de Caracas. Venezuela usa VET (UTC−4) todo el año, sin horario de verano.',
    h1: 'Hora actual en Venezuela',
    intro: 'Consulta la hora en Venezuela con el reloj en vivo de Caracas y compárala con Bogotá y Miami. Venezuela mantiene la misma hora todo el año: no adelanta ni atrasa el reloj por horario de verano.',
    cities: [
      { name: 'Caracas', country: 'Venezuela', timezone: 'America/Caracas', zone: 'Hora de Venezuela (VET, UTC−4)' },
      { name: 'Bogotá', country: 'Colombia', timezone: 'America/Bogota', zone: 'Hora de Colombia (COT, UTC−5)' },
      { name: 'Miami', country: 'Estados Unidos', timezone: 'America/New_York', zone: 'Hora del Este (EST/EDT)' },
    ],
    sections: [
      {
        heading: 'La zona horaria de Venezuela: VET (UTC−4) todo el año',
        paragraphs: [
          'Venezuela usa una sola zona horaria en todo el país: la hora de Venezuela (VET), que equivale a UTC−4. Caracas, Maracaibo, Valencia, Barquisimeto y Maracay muestran siempre la misma hora, y el reloj no cambia en ninguna época del año porque Venezuela no aplica horario de verano.',
          'Venezuela volvió a UTC−4 en 2016, después de haber usado UTC−4:30 durante varios años. Desde entonces su diferencia con los países vecinos es estable: Caracas va una hora adelante de Bogotá y una hora detrás de São Paulo (UTC−3) durante todo el año.',
        ],
      },
      {
        heading: 'Diferencia horaria entre Venezuela, Colombia, Miami y España',
        paragraphs: [
          'Con Colombia la diferencia nunca cambia: Venezuela (UTC−4) va siempre una hora adelante de Colombia (UTC−5). Con Miami depende de la temporada: cuando Miami está en EDT (UTC−4), en horario de verano, Miami y Caracas tienen la misma hora; cuando Miami vuelve a EST (UTC−5) en invierno, Caracas va una hora adelante.',
          'Con España, Madrid va cinco horas adelante de Caracas en invierno (CET, UTC+1) y seis horas adelante en verano (CEST, UTC+2), porque España sí cambia el reloj y Venezuela no. Para una fecha concreta, usa el convertidor de zonas horarias y elige Caracas como ciudad de origen.',
        ],
      },
    ],
    faqs: [
      { question: '¿Qué hora es en Venezuela ahora?', answer: 'El reloj en vivo de Caracas en esta página muestra la hora actual en Venezuela. Todo el país usa la hora de Venezuela (VET, UTC−4) durante todo el año.' },
      { question: '¿Cuál es la zona horaria de Venezuela?', answer: 'Venezuela usa la hora de Venezuela (VET), equivalente a UTC−4. Es una sola zona horaria para todo el país, con Caracas como referencia.' },
      { question: '¿Venezuela cambia la hora por horario de verano?', answer: 'No. Venezuela no aplica horario de verano: mantiene VET (UTC−4) en todos los meses, sin adelantar ni atrasar el reloj.' },
      { question: '¿Venezuela tiene la misma hora que Miami?', answer: 'Solo en verano. Cuando Miami está en EDT (UTC−4) coincide con Caracas; en invierno, con Miami en EST (UTC−5), Caracas va una hora adelante.' },
      { question: '¿Qué diferencia hay entre Venezuela y Colombia?', answer: 'Venezuela (VET, UTC−4) va una hora adelante de Colombia (COT, UTC−5) durante todo el año, porque ninguno de los dos países cambia el reloj.' },
      { question: '¿Qué diferencia hay entre Venezuela y España?', answer: 'Madrid va cinco horas adelante de Caracas en invierno y seis horas adelante en verano, cuando España usa CEST (UTC+2). Venezuela se mantiene en UTC−4.' },
    ],
    englishAlternate: null,
    relatedLinks: [
      { to: '/es/hora-colombia', label: 'hora en Colombia' },
      { to: '/es/hora-miami', label: 'hora en Miami' },
      { to: '/bogota', label: 'hora en Bogotá (en inglés)' },
      { to: '/timezone-converter', label: 'convertidor de zonas horarias' },
    ],
  },
};

export default function SpanishCountryTimePage({ country }) {
  const config = CONFIG[country];
  const [now, setNow] = useState(null);

  useEffect(() => {
    const update = () => setNow(correctedNow());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!config) return null;

  const schema = {
    '@type': 'WebPage',
    name: config.title,
    description: config.description,
    url: `https://myzonetime.com${config.path}`,
    inLanguage: 'es',
    dateModified: getPageLastModified(config.path),
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://myzonetime.com/es' },
      { '@type': 'ListItem', position: 2, name: config.h1, item: `https://myzonetime.com${config.path}` },
    ],
  };

  return (
    <>
      <Helmet htmlAttributes={{ lang: 'es' }}>
        <title>{config.title}</title>
        <meta name="description" content={config.description} />
        <meta property="og:title" content={config.title} />
        <meta property="og:description" content={config.description} />
        <meta property="og:url" content={`https://myzonetime.com${config.path}`} />
        <link rel="alternate" hrefLang="es" href={`https://myzonetime.com${config.path}`} />
        {config.englishAlternate ? <link rel="alternate" hrefLang="en" href={config.englishAlternate} /> : null}
        {config.englishAlternate ? <link rel="alternate" hrefLang="x-default" href={config.englishAlternate} /> : null}
      </Helmet>
      <CanonicalTag pathname={config.path} />
      <StructuredData schemas={[schema, breadcrumb]} />
      <main lang="es" className="flex-1 w-full bg-background text-foreground" id="main-content">
        <section className="py-16 md:py-20 border-b border-border/40 bg-gradient-to-b from-card/50 to-background">
          <div className="container max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm">
              <Globe2 className="w-4 h-4" aria-hidden="true" /> Reloj mundial en español
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{config.h1}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{config.intro}</p>
          </div>
        </section>
        <section className="container max-w-4xl mx-auto px-4 py-12">
          <div className="grid gap-4 md:grid-cols-3">
            {config.cities.map(city => (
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
          <div className="mt-8 space-y-8 text-muted-foreground leading-relaxed">
            {config.sections.map(section => (
              <div key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">{section.heading}</h2>
                {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
            ))}
            <p>
              Consulta también:{' '}
              {config.relatedLinks.map((link, i) => (
                <span key={link.to}>
                  {i > 0 ? ', ' : ''}
                  <Link to={link.to} className="text-primary hover:underline">{link.label}</Link>
                </span>
              ))}
              .
            </p>
          </div>
        </section>
        <FAQSection faqs={config.faqs} title={`Preguntas frecuentes sobre la ${config.h1.toLowerCase()}`} alwaysVisible />
      </main>
    </>
  );
}
