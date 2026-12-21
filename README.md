# MyZoneTime

**[MyZoneTime.com](https://myzonetime.com)** — a free worldwide time and date platform: live world clocks for 363 supported cities, time zone tools, and an international meeting planner.

Built by **Saadat Ali**, Founder & Editor, based in the UAE, to make global time coordination simpler for remote workers, international businesses, travellers, and digital nomads.

## Live tools

- [World Clock](https://myzonetime.com/world-clock) — live local time in cities worldwide
- [International Meeting Planner](https://myzonetime.com/meeting-planner) — fair meeting times across cities, with .ics / Google Calendar export
- [Time Zone Converter](https://myzonetime.com/timezone-converter) — DST-aware conversion between cities and zones
- [Time Calculator](https://myzonetime.com/time-calculator) — add/subtract time, hours between times
- [India Time](https://myzonetime.com/india-time) — current IST (UTC+5:30) vs major world cities
- [Global Meeting Overlap Index](https://myzonetime.com/global-meeting-overlap-index) — shared 9-to-5 hours across 17 cities, 2027 (dataset CC BY 4.0)
- [Daylight Saving Time](https://myzonetime.com/daylight-saving-time) — when clocks change, 2027 transition calendar
- [Time Zone Map](https://myzonetime.com/time-zone-map) — interactive UTC offset bands, UTC−12 to UTC+14
- [Hijri Calendar](https://myzonetime.com/hijri-calendar) — Hijri date converter

How-to videos: [youtube.com/@MyZoneTime](https://www.youtube.com/@MyZoneTime)

## Tech

React app (`apps/web`) prerendered to static pages, served by a Node/Express server (`server.js`). Time zone maths uses IANA zone names with the platform `Intl` APIs, so conversions stay correct across daylight saving transitions — including 30/45-minute offsets such as India (UTC+5:30) and Nepal (UTC+5:45).

```bash
npm install
npm run build
npm start
```

Node >= 20 (22 pinned in `.nvmrc`).

## Contact

- Website: [https://myzonetime.com](https://myzonetime.com)
- Email: info@myzonetime.com
