/**
 * cityPageData.js
 * Comprehensive SEO data for all city pages.
 * Each entry provides unique metadata, descriptions, FAQs, and schema content.
 */
import { getZoneFacts } from '../lib/zoneFacts.js';

// Core geo/tz data for all routable cities
export const CITY_SEO_DATA = {

  // ── MIDDLE EAST ──────────────────────────────────────────────────────────

  dubai: {
    name: 'Dubai', country: 'United Arab Emirates', countryCode: 'AE', region: 'Middle East',
    timezone: 'Asia/Dubai',
    tzName: 'Gulf Standard Time', tzAbbr: 'GST',
    lat: 25.2048, lon: 55.2708, geoRegion: 'AE-DU',
    currency: 'AED', callingCode: '+971',
    heroDescription: 'Dubai runs on Gulf Standard Time (GST, UTC+4) year-round with no daylight saving adjustments. As the commercial heart of the UAE and a global aviation hub, it bridges Asian mornings with European afternoons—making it one of the world\'s most strategically timed cities for international business.',
    overview: 'Dubai is the largest city in the United Arab Emirates and one of the world\'s most dynamic global business hubs. Situated on the Persian Gulf coast, it serves as a critical transit point for flights between Europe, Asia, and Africa. Its time zone—Gulf Standard Time (GST, UTC+4)—places it in an exceptionally strategic position: Dubai mornings overlap with Indian business hours, its afternoons align with European working hours, and its evenings catch the East Coast of the United States beginning their day. With no daylight saving time adjustments ever, Dubai\'s offset to any city in the world remains predictable and consistent throughout the year.',
    faqs: [
      { q: 'What time zone is Dubai in?', a: 'Dubai is in the Gulf Standard Time (GST) zone, which is UTC+4. It is 4 hours ahead of Coordinated Universal Time and does not shift for any season.' },
      { q: 'Does Dubai observe daylight saving time?', a: 'No. Dubai does not observe daylight saving time. The UAE permanently stays on GST (UTC+4) year-round, so the offset never changes regardless of the season.' },
      { q: 'What are standard business hours in Dubai?', a: 'The UAE workweek is Monday to Friday, with Friday treated as a half-day for federal employees since 2022. Private-sector hours vary, and many international businesses operate 9:00 AM to 6:00 PM GST.' },
      { q: 'What is the time difference between Dubai and London?', a: 'Dubai (UTC+4) is 4 hours ahead of London in winter (GMT, UTC+0), and 3 hours ahead in summer when the UK observes British Summer Time (BST, UTC+1).' },
      { q: 'What is the time difference between Dubai and New York?', a: 'Dubai (UTC+4) is 9 hours ahead of New York in winter (EST, UTC−5) and 8 hours ahead in summer when New York observes EDT (UTC−4).' },
      { q: 'What is the time difference between Dubai and India?', a: 'Dubai (UTC+4) is 1 hour 30 minutes behind India Standard Time (IST, UTC+5:30). When it is 12:00 PM in Dubai, it is 1:30 PM in Mumbai or Delhi.' },
      { q: 'What is the best time to call Dubai from Europe?', a: 'The best window to call Dubai from Europe is 9:00 AM–12:00 PM CET (Central European Time). At that time it is 12:00 PM–3:00 PM in Dubai, which is during standard Dubai business hours.' },
      { q: 'How do I convert Dubai time to my local time?', a: 'Add or subtract from UTC+4. For Los Angeles (UTC−8), subtract 12 hours. For Paris (UTC+1 in winter), subtract 3 hours. Use MyZoneTime\'s free time zone converter for an instant, DST-aware result.' },
    ],
    relatedCities: ['abu-dhabi', 'riyadh', 'doha', 'muscat', 'london', 'mumbai'],
    relatedTimezones: ['gst', 'ist', 'gmt'],
  },

  'abu-dhabi': {
    name: 'Abu Dhabi', country: 'United Arab Emirates', countryCode: 'AE', region: 'Middle East',
    timezone: 'Asia/Dubai',
    tzName: 'Gulf Standard Time', tzAbbr: 'GST',
    lat: 24.4539, lon: 54.3773, geoRegion: 'AE-AZ',
    currency: 'AED', callingCode: '+971',
    heroDescription: 'Abu Dhabi, the UAE capital, operates on Gulf Standard Time (GST, UTC+4) with no daylight saving changes. Home to the federal government and major sovereign wealth funds, it shares its time zone with Dubai and the entire UAE.',
    overview: 'Abu Dhabi is the capital and second-largest city of the United Arab Emirates. As the seat of the UAE federal government and the Abu Dhabi Investment Authority—one of the world\'s largest sovereign wealth funds—it is a critical center of political and financial power in the Gulf region. Like all of the UAE, Abu Dhabi operates on Gulf Standard Time (GST, UTC+4) with no daylight saving time. This stable, no-DST schedule makes scheduling international calls and meetings straightforward throughout the year.',
    faqs: [
      { q: 'What time zone is Abu Dhabi in?', a: 'Abu Dhabi is in the Gulf Standard Time (GST) zone at UTC+4, the same as Dubai and the rest of the UAE.' },
      { q: 'Does Abu Dhabi observe daylight saving time?', a: 'No. The UAE does not observe daylight saving time. Abu Dhabi stays at UTC+4 year-round.' },
      { q: 'What is the difference between Abu Dhabi time and London time?', a: 'Abu Dhabi (UTC+4) is 4 hours ahead of London in winter (GMT) and 3 hours ahead in summer (BST).' },
      { q: 'What are Abu Dhabi business hours?', a: 'The UAE workweek is Monday to Friday, with Friday treated as a half-day for federal employees since 2022. Private businesses commonly operate Monday to Friday, 9:00 AM to 6:00 PM GST.' },
      { q: 'Is Abu Dhabi time the same as Dubai time?', a: 'Yes. Both Abu Dhabi and Dubai use Gulf Standard Time (GST, UTC+4). There is no time difference between the two cities.' },
    ],
    relatedCities: ['dubai', 'sharjah', 'riyadh', 'doha', 'london'],
    relatedTimezones: ['gst', 'gmt'],
  },

  riyadh: {
    name: 'Riyadh', country: 'Saudi Arabia', countryCode: 'SA', region: 'Middle East',
    timezone: 'Asia/Riyadh',
    tzName: 'Arabia Standard Time', tzAbbr: 'AST',
    lat: 24.6877, lon: 46.7219, geoRegion: 'SA-01',
    currency: 'SAR', callingCode: '+966',
    heroDescription: 'Riyadh uses Arabia Standard Time (AST, UTC+3) year-round with no daylight saving. As Saudi Arabia\'s capital and the region\'s largest economic hub, it is 3 hours ahead of UTC with a consistent, predictable offset.',
    overview: 'Riyadh is the capital and largest city of Saudi Arabia, and one of the most economically significant cities in the Middle East. Home to Aramco headquarters, the Tadawul stock exchange, and major government ministries, Riyadh operates on Arabia Standard Time (AST, UTC+3). Saudi Arabia abolished daylight saving time in 2008, meaning Riyadh\'s UTC+3 offset is fully constant throughout the year. This makes it 1 hour behind Dubai (UTC+4), 1 hour ahead of Cairo in winter (level with Cairo in summer, when Egypt is on UTC+3), and 3 hours ahead of London in winter.',
    faqs: [
      { q: 'What time zone is Riyadh in?', a: 'Riyadh uses Arabia Standard Time (AST), which is UTC+3. Saudi Arabia does not observe daylight saving time.' },
      { q: 'Does Saudi Arabia observe daylight saving time?', a: 'No. Saudi Arabia abolished daylight saving time in 2008. Riyadh stays at UTC+3 year-round.' },
      { q: 'What is the time difference between Riyadh and Dubai?', a: 'Riyadh (UTC+3) is 1 hour behind Dubai (UTC+4). When it is 10:00 AM in Riyadh, it is 11:00 AM in Dubai.' },
      { q: 'What is the time difference between Riyadh and London?', a: 'Riyadh (UTC+3) is 3 hours ahead of London in winter (GMT, UTC+0) and 2 hours ahead in summer (BST, UTC+1).' },
      { q: 'What is the time difference between Riyadh and New York?', a: 'Riyadh (UTC+3) is 8 hours ahead of New York in winter (EST, UTC−5) and 7 hours ahead in summer (EDT, UTC−4).' },
      { q: 'What are business hours in Riyadh?', a: 'Most businesses in Riyadh operate Sunday to Thursday, 8:00 AM to 5:00 PM AST. Government ministries may open as early as 7:30 AM.' },
    ],
    relatedCities: ['dubai', 'doha', 'muscat', 'cairo', 'london', 'new-york'],
    relatedTimezones: ['ast', 'gst', 'gmt'],
  },

  doha: {
    name: 'Doha', country: 'Qatar', countryCode: 'QA', region: 'Middle East',
    timezone: 'Asia/Qatar',
    tzName: 'Arabia Standard Time', tzAbbr: 'AST',
    lat: 25.2854, lon: 51.5310, geoRegion: 'QA-DA',
    currency: 'QAR', callingCode: '+974',
    heroDescription: 'Doha runs on Arabia Standard Time (AST, UTC+3) permanently. Qatar does not observe daylight saving time, keeping Doha\'s offset stable year-round—ideal for scheduling international media events and financial meetings.',
    overview: 'Doha is the capital and most populous city of Qatar. Since hosting the 2022 FIFA World Cup, Doha has risen to global prominence as a hub for diplomacy, media (Al Jazeera), and international aviation (Qatar Airways hub at Hamad International Airport). Qatar operates on UTC+3 permanently—the same offset as Riyadh—with no daylight saving time. Its position 3 hours ahead of London in winter (2 hours ahead in summer) and 8 hours ahead of New York in winter (7 hours ahead in summer) makes it a natural bridge for scheduling between European and American time zones.',
    faqs: [
      { q: 'What time zone is Doha in?', a: 'Doha uses Arabia Standard Time (AST), which is UTC+3. Qatar does not observe daylight saving time.' },
      { q: 'Does Qatar observe daylight saving time?', a: 'No. Qatar permanently operates at UTC+3 with no daylight saving adjustments.' },
      { q: 'What is the time difference between Doha and Dubai?', a: 'Doha (UTC+3) is 1 hour behind Dubai (UTC+4). When it is 9:00 AM in Doha, it is 10:00 AM in Dubai.' },
      { q: 'What is the time difference between Doha and London?', a: 'Doha is 3 hours ahead of London in winter (GMT) and 2 hours ahead in summer (BST).' },
      { q: 'Is Doha time the same as Riyadh time?', a: 'Yes. Both Doha and Riyadh use UTC+3 (Arabia Standard Time) and neither observes daylight saving time.' },
    ],
    relatedCities: ['dubai', 'riyadh', 'muscat', 'abu-dhabi', 'london'],
    relatedTimezones: ['ast', 'gst'],
  },

  muscat: {
    name: 'Muscat', country: 'Oman', countryCode: 'OM', region: 'Middle East',
    timezone: 'Asia/Muscat',
    tzName: 'Gulf Standard Time', tzAbbr: 'GST',
    lat: 23.5880, lon: 58.3829, geoRegion: 'OM-MA',
    currency: 'OMR', callingCode: '+968',
    heroDescription: 'Muscat uses Gulf Standard Time (GST, UTC+4)—the same as Dubai—year-round with no daylight saving. Oman\'s capital is a growing hub for regional finance and tourism in the Arabian Sea.',
    overview: 'Muscat is the capital and largest city of Oman, strategically located on the northeastern coast of the Arabian Peninsula along the Gulf of Oman. Oman operates on Gulf Standard Time (GST, UTC+4), sharing its time zone with Dubai and Abu Dhabi. There is no daylight saving time in Oman. Muscat is emerging as a financial and logistics center, and its stable time zone makes it simple to coordinate with regional partners in Dubai or international partners in London and Mumbai.',
    faqs: [
      { q: 'What time zone is Muscat in?', a: 'Muscat is in the Gulf Standard Time (GST) zone at UTC+4, the same as Dubai and Abu Dhabi.' },
      { q: 'Does Oman observe daylight saving time?', a: 'No. Oman does not observe daylight saving time. Muscat remains at UTC+4 throughout the year.' },
      { q: 'What is the time difference between Muscat and London?', a: 'Muscat (UTC+4) is 4 hours ahead of London in winter and 3 hours ahead in summer (BST).' },
      { q: 'Is Muscat time the same as Dubai time?', a: 'Yes. Both Muscat and Dubai use Gulf Standard Time (GST, UTC+4) and neither observes DST.' },
    ],
    relatedCities: ['dubai', 'abu-dhabi', 'riyadh', 'karachi'],
    relatedTimezones: ['gst', 'ist'],
  },

  'kuwait-city': {
    name: 'Kuwait City', country: 'Kuwait', countryCode: 'KW', region: 'Middle East',
    timezone: 'Asia/Kuwait',
    tzName: 'Arabia Standard Time', tzAbbr: 'AST',
    lat: 29.3759, lon: 47.9774, geoRegion: 'KW-KU',
    currency: 'KWD', callingCode: '+965',
    heroDescription: 'Kuwait City operates on Arabia Standard Time (UTC+3) with no daylight saving. As the Gulf state capital with one of the world\'s highest-value currencies, it keeps a stable 3-hour lead over UTC.',
    overview: 'Kuwait City is the capital of Kuwait and one of the most prosperous cities in the Gulf region, owing largely to its vast petroleum reserves. Kuwait operates on Arabia Standard Time (AST, UTC+3) year-round with no daylight saving time. Kuwait City shares its UTC+3 offset with Riyadh, Doha, and Baghdad, making intra-Gulf coordination seamless. The city is a key financial center and home to the Kuwait Investment Authority, one of the world\'s oldest sovereign wealth funds.',
    faqs: [
      { q: 'What time zone is Kuwait City in?', a: 'Kuwait City uses Arabia Standard Time (AST), which is UTC+3. Kuwait does not observe daylight saving time.' },
      { q: 'What is the time difference between Kuwait City and Dubai?', a: 'Kuwait City (UTC+3) is 1 hour behind Dubai (UTC+4).' },
      { q: 'What is the time difference between Kuwait City and London?', a: 'Kuwait City is 3 hours ahead of London in winter (GMT) and 2 hours ahead in summer (BST).' },
      { q: 'Is Kuwait time the same as Riyadh time?', a: 'Yes. Both Kuwait City and Riyadh operate on UTC+3 Arabia Standard Time with no daylight saving.' },
    ],
    relatedCities: ['riyadh', 'dubai', 'doha', 'baghdad'],
    relatedTimezones: ['ast', 'gst'],
  },

  // ── ASIA ──────────────────────────────────────────────────────────────────

  mumbai: {
    name: 'Mumbai', country: 'India', countryCode: 'IN', region: 'Asia',
    timezone: 'Asia/Kolkata',
    tzName: 'India Standard Time', tzAbbr: 'IST',
    lat: 19.0760, lon: 72.8777, geoRegion: 'IN-MH',
    currency: 'INR', callingCode: '+91',
    heroDescription: 'Mumbai runs on India Standard Time (IST, UTC+5:30) year-round—one of the few time zones with a half-hour offset. As India\'s financial capital and home to the BSE and NSE stock exchanges, it\'s the commercial heartbeat of the world\'s most populous nation.',
    overview: 'Mumbai is the financial capital of India and one of the most populous cities in the world. Home to the Bombay Stock Exchange (BSE) and the National Stock Exchange (NSE), it drives a significant portion of India\'s economic activity. Mumbai uses India Standard Time (IST, UTC+5:30)—notable for its unusual half-hour offset from UTC. India does not observe daylight saving time, keeping IST constant throughout the year. Mumbai\'s time zone places it 1 hour 30 minutes ahead of Dubai, 2 hours 30 minutes behind Singapore, and 5 hours 30 minutes ahead of London in winter.',
    faqs: [
      { q: 'What time zone is Mumbai in?', a: 'Mumbai uses India Standard Time (IST), which is UTC+5:30. India does not observe daylight saving time.' },
      { q: 'Why does India use a half-hour offset?', a: 'India chose UTC+5:30 as a compromise between its easternmost and westernmost points. This single time zone for the entire country simplifies administration, though it does create unusual offset calculations.' },
      { q: 'What is the time difference between Mumbai and Dubai?', a: 'Mumbai (UTC+5:30) is 1 hour 30 minutes ahead of Dubai (UTC+4).' },
      { q: 'What is the time difference between Mumbai and London?', a: 'Mumbai (UTC+5:30) is 5 hours 30 minutes ahead of London in winter (GMT) and 4 hours 30 minutes ahead in summer (BST).' },
      { q: 'What is the time difference between Mumbai and New York?', a: 'Mumbai (UTC+5:30) is 10 hours 30 minutes ahead of New York in winter (EST) and 9 hours 30 minutes ahead in summer (EDT).' },
      { q: 'What are business hours in Mumbai?', a: 'Most businesses in Mumbai operate Monday to Friday, 9:00 AM to 6:00 PM IST. Stock markets (BSE/NSE) trade from 9:15 AM to 3:30 PM IST.' },
    ],
    relatedCities: ['delhi', 'dubai', 'singapore', 'london', 'new-york', 'colombo'],
    relatedTimezones: ['ist', 'gst', 'sgt'],
  },

  delhi: {
    name: 'New Delhi', country: 'India', countryCode: 'IN', region: 'Asia',
    timezone: 'Asia/Kolkata',
    tzName: 'India Standard Time', tzAbbr: 'IST',
    lat: 28.6139, lon: 77.2090, geoRegion: 'IN-DL',
    currency: 'INR', callingCode: '+91',
    heroDescription: 'New Delhi, India\'s capital, uses India Standard Time (IST, UTC+5:30) year-round. As the seat of government and home to over 32 million people in the NCR, it is the political and administrative center of the world\'s largest democracy.',
    overview: 'New Delhi is the capital territory of India and the seat of all three branches of the Indian government. Located in northern India, it forms part of the National Capital Region (NCR) with a combined population exceeding 32 million. Like all of India, New Delhi uses India Standard Time (IST, UTC+5:30) with no daylight saving time. The city hosts major government ministries, the Reserve Bank of India\'s regulatory functions, and numerous multinational headquarters—making accurate time coordination essential for global business dealings.',
    faqs: [
      { q: 'What time zone is New Delhi in?', a: 'New Delhi uses India Standard Time (IST), which is UTC+5:30. All of India operates on a single time zone without daylight saving.' },
      { q: 'What is the time difference between Delhi and London?', a: 'New Delhi (UTC+5:30) is 5 hours 30 minutes ahead of London in winter (GMT) and 4 hours 30 minutes ahead in summer (BST).' },
      { q: 'What is the time difference between Delhi and Dubai?', a: 'New Delhi (UTC+5:30) is 1 hour 30 minutes ahead of Dubai (UTC+4). When it is 10:00 AM in Dubai, it is 11:30 AM in Delhi.' },
      { q: 'What is the time difference between Delhi and Singapore?', a: 'Singapore (UTC+8) is 2 hours 30 minutes ahead of New Delhi (UTC+5:30).' },
      { q: 'What are business hours in New Delhi?', a: 'Government offices in Delhi typically operate Monday to Saturday, 9:00 AM to 5:30 PM IST. Private sector businesses usually follow a 9:00 AM to 6:00 PM schedule, Monday to Friday.' },
    ],
    relatedCities: ['mumbai', 'karachi', 'dubai', 'singapore', 'london', 'kathmandu', 'dhaka'],
    relatedTimezones: ['ist', 'gst', 'pkt'],
  },

  karachi: {
    name: 'Karachi', country: 'Pakistan', countryCode: 'PK', region: 'Asia',
    timezone: 'Asia/Karachi',
    tzName: 'Pakistan Standard Time', tzAbbr: 'PKT',
    lat: 24.8607, lon: 67.0011, geoRegion: 'PK-SD',
    currency: 'PKR', callingCode: '+92',
    heroDescription: 'Karachi operates on Pakistan Standard Time (PKT, UTC+5) year-round. As Pakistan\'s largest city and economic hub with a population of over 16 million, it is the country\'s financial center, home to the Karachi Stock Exchange and major port facilities.',
    overview: 'Karachi is the most populous city in Pakistan and one of the most populated urban areas in the world, with over 16 million residents. It serves as the commercial and financial capital of Pakistan, housing the Pakistan Stock Exchange (PSX) and the majority of the country\'s banking and industrial activity. Karachi uses Pakistan Standard Time (PKT, UTC+5), which places it 30 minutes behind India (IST, UTC+5:30) and 1 hour ahead of Dubai (UTC+4). Pakistan does not observe daylight saving time.',
    faqs: [
      { q: 'What time zone is Karachi in?', a: 'Karachi uses Pakistan Standard Time (PKT), which is UTC+5. Pakistan does not observe daylight saving time.' },
      { q: 'What is the time difference between Karachi and Dubai?', a: 'Karachi (UTC+5) is 1 hour ahead of Dubai (UTC+4). When it is 10:00 AM in Dubai, it is 11:00 AM in Karachi.' },
      { q: 'What is the time difference between Karachi and India?', a: 'Karachi (UTC+5) is 30 minutes behind India Standard Time (IST, UTC+5:30). When it is 12:00 PM in Karachi, it is 12:30 PM in Mumbai.' },
      { q: 'What is the time difference between Karachi and London?', a: 'Karachi (UTC+5) is 5 hours ahead of London in winter (GMT) and 4 hours ahead in summer (BST).' },
      { q: 'What are business hours in Karachi?', a: 'Most businesses in Karachi operate Monday to Friday, 9:00 AM to 6:00 PM PKT, with some banks and government offices also open on Saturdays.' },
    ],
    relatedCities: ['lahore', 'dubai', 'mumbai', 'london', 'new-york'],
    relatedTimezones: ['pkt', 'ist', 'gst'],
  },

  lahore: {
    name: 'Lahore', country: 'Pakistan', countryCode: 'PK', region: 'Asia',
    timezone: 'Asia/Karachi',
    tzName: 'Pakistan Standard Time', tzAbbr: 'PKT',
    lat: 31.5497, lon: 74.3436, geoRegion: 'PK-PB',
    currency: 'PKR', callingCode: '+92',
    heroDescription: 'Lahore runs on Pakistan Standard Time (PKT, UTC+5) year-round. Pakistan\'s second-largest city and cultural capital, Lahore is the heart of Punjab province and a major center for education, arts, and technology.',
    overview: 'Lahore is the second-largest city in Pakistan and the capital of Punjab province, often called the cultural heart of Pakistan. With a history spanning millennia and a vibrant modern economy—particularly in textiles, IT, and education—Lahore is a city of immense significance. Like all Pakistani cities, it uses Pakistan Standard Time (PKT, UTC+5) with no daylight saving time. Its offset places it 1 hour ahead of Dubai, 30 minutes behind India, and 5 hours ahead of London in winter.',
    faqs: [
      { q: 'What time zone is Lahore in?', a: 'Lahore uses Pakistan Standard Time (PKT), which is UTC+5. Pakistan does not observe daylight saving time.' },
      { q: 'Is Lahore time the same as Karachi time?', a: 'Yes. Both Lahore and Karachi (and all of Pakistan) use the same Pakistan Standard Time (PKT, UTC+5).' },
      { q: 'What is the time difference between Lahore and London?', a: 'Lahore (UTC+5) is 5 hours ahead of London in winter and 4 hours ahead when the UK observes BST.' },
      { q: 'What is the time difference between Lahore and Dubai?', a: 'Lahore (PKT, UTC+5) is 1 hour ahead of Dubai (GST, UTC+4).' },
    ],
    relatedCities: ['karachi', 'islamabad', 'delhi', 'dubai'],
    relatedTimezones: ['pkt', 'ist'],
  },

  singapore: {
    name: 'Singapore', country: 'Singapore', countryCode: 'SG', region: 'Asia',
    timezone: 'Asia/Singapore',
    tzName: 'Singapore Standard Time', tzAbbr: 'SGT',
    lat: 1.3521, lon: 103.8198, geoRegion: 'SG-01',
    currency: 'SGD', callingCode: '+65',
    heroDescription: 'Singapore uses Singapore Standard Time (SGT, UTC+8) year-round. As one of the world\'s most important financial centers and trading hubs, it shares UTC+8 with Hong Kong and Beijing—placing it at the center of Asian business.',
    overview: 'Singapore is a city-state and one of the world\'s most important financial, shipping, and trading centers. It operates on Singapore Standard Time (SGT, UTC+8) year-round with no daylight saving time. Sharing UTC+8 with Hong Kong, Beijing, Kuala Lumpur, and Perth, Singapore sits at the heart of the East Asian business day. Its stable, no-DST schedule means its offset to cities like London (8 hours in winter), New York (13 hours in winter), and Dubai (4 hours) never changes.',
    faqs: [
      { q: 'What time zone is Singapore in?', a: 'Singapore uses Singapore Standard Time (SGT), which is UTC+8. Singapore does not observe daylight saving time.' },
      { q: 'What is the time difference between Singapore and London?', a: 'Singapore (UTC+8) is 8 hours ahead of London in winter (GMT) and 7 hours ahead in summer (BST).' },
      { q: 'What is the time difference between Singapore and Dubai?', a: 'Singapore (UTC+8) is 4 hours ahead of Dubai (UTC+4) all year, as neither city observes DST.' },
      { q: 'What is the time difference between Singapore and New York?', a: 'Singapore (UTC+8) is 13 hours ahead of New York in winter (EST) and 12 hours ahead in summer (EDT).' },
      { q: 'Is Singapore time the same as Hong Kong time?', a: 'Yes. Singapore (SGT, UTC+8) and Hong Kong (HKT, UTC+8) share the same UTC offset, so there is no time difference between the two cities.' },
      { q: 'What are business hours in Singapore?', a: 'Most businesses in Singapore operate Monday to Friday, 9:00 AM to 6:00 PM SGT. The Singapore Stock Exchange (SGX) trades from 9:00 AM to 5:00 PM SGT.' },
    ],
    relatedCities: ['hong-kong', 'kuala-lumpur', 'tokyo', 'sydney', 'dubai', 'london', 'manila', 'dhaka', 'colombo', 'kathmandu', 'perth'],
    relatedTimezones: ['sgt', 'hkt', 'jst'],
  },

  tokyo: {
    name: 'Tokyo', country: 'Japan', countryCode: 'JP', region: 'Asia',
    timezone: 'Asia/Tokyo',
    tzName: 'Japan Standard Time', tzAbbr: 'JST',
    lat: 35.6762, lon: 139.6503, geoRegion: 'JP-13',
    currency: 'JPY', callingCode: '+81',
    heroDescription: 'Tokyo runs on Japan Standard Time (JST, UTC+9) year-round. As the world\'s most populous metropolitan area and a leading financial hub, Japan never observes daylight saving time—keeping its UTC+9 offset permanently stable.',
    overview: 'Tokyo is the capital of Japan and the most populous metropolitan area in the world, home to over 37 million people. As the hub of Japan\'s economy, it hosts the Tokyo Stock Exchange (TSE)—the third-largest in the world by market capitalization—along with headquarters of Sony, Toyota, and countless global corporations. Japan Standard Time (JST, UTC+9) has remained constant since 1951; Japan does not observe daylight saving time. Tokyo is 9 hours ahead of London in winter, 14 hours ahead of New York in winter, and 1 hour ahead of Beijing.',
    faqs: [
      { q: 'What time zone is Tokyo in?', a: 'Tokyo is in the Japan Standard Time (JST) zone, which is UTC+9. Japan does not observe daylight saving time.' },
      { q: 'What time is it in Japan right now?', a: 'Japan time is Japan Standard Time (JST, UTC+9) year-round. The live clock at the top of this Tokyo page shows the current time in Japan.' },
      { q: 'What is the time in Tokyo?', a: 'Tokyo uses Japan Standard Time (JST, UTC+9) and does not change clocks for daylight saving time. See the live clock above for the current time in Tokyo.' },
      { q: 'Does Japan observe daylight saving time?', a: 'No. Japan abolished daylight saving time in 1952 and has not observed it since. Tokyo maintains UTC+9 year-round.' },
      { q: 'What is the time difference between Tokyo and London?', a: 'Tokyo (UTC+9) is 9 hours ahead of London in winter (GMT) and 8 hours ahead in summer (BST).' },
      { q: 'What is the time difference between Tokyo and New York?', a: 'Tokyo (UTC+9) is 14 hours ahead of New York in winter (EST) and 13 hours ahead in summer (EDT).' },
      { q: 'What is the time difference between Tokyo and Singapore?', a: 'Tokyo (UTC+9) is 1 hour ahead of Singapore (UTC+8). Neither city observes DST, so this difference is constant.' },
      { q: 'What are Tokyo Stock Exchange trading hours?', a: 'The Tokyo Stock Exchange (TSE) trades Monday to Friday, 9:00 AM to 3:30 PM JST (with a break from 11:30 AM to 12:30 PM).' },
    ],
    relatedCities: ['singapore', 'hong-kong', 'seoul', 'sydney', 'london', 'new-york'],
    relatedTimezones: ['jst', 'sgt', 'aest'],
  },

  'hong-kong': {
    name: 'Hong Kong', country: 'Hong Kong SAR', countryCode: 'HK', region: 'Asia',
    timezone: 'Asia/Hong_Kong',
    tzName: 'Hong Kong Time', tzAbbr: 'HKT',
    lat: 22.3193, lon: 114.1694, geoRegion: 'HK',
    currency: 'HKD', callingCode: '+852',
    heroDescription: 'Hong Kong uses Hong Kong Time (HKT, UTC+8) permanently. A global financial powerhouse, it shares its UTC+8 offset with Singapore and Beijing, placing it at the center of Asian market hours.',
    overview: 'Hong Kong is a Special Administrative Region of China and one of the world\'s most significant financial centers. The Hong Kong Stock Exchange (HKEX) is among the world\'s largest by capitalization. Hong Kong uses Hong Kong Time (HKT, UTC+8) year-round with no daylight saving time. It shares its offset with Singapore, Beijing, Taipei, and Perth—making regional coordination straightforward. Hong Kong is 8 hours ahead of London in winter and 13 hours ahead of New York in winter (12 hours ahead in summer).',
    faqs: [
      { q: 'What time zone is Hong Kong in?', a: 'Hong Kong uses Hong Kong Time (HKT), which is UTC+8. There is no daylight saving time in Hong Kong.' },
      { q: 'Is Hong Kong time the same as Singapore time?', a: 'Yes. Both Hong Kong (HKT) and Singapore (SGT) are at UTC+8, so there is no time difference between the two.' },
      { q: 'What is the time difference between Hong Kong and London?', a: 'Hong Kong (UTC+8) is 8 hours ahead of London in winter (GMT) and 7 hours ahead in summer (BST).' },
      { q: 'What are HKEX trading hours?', a: 'The Hong Kong Stock Exchange trades Monday to Friday: 9:30 AM to 12:00 PM and 1:00 PM to 4:00 PM HKT.' },
    ],
    relatedCities: ['singapore', 'tokyo', 'beijing', 'sydney', 'london', 'manila'],
    relatedTimezones: ['hkt', 'sgt', 'cst'],
  },

  seoul: {
    name: 'Seoul', country: 'South Korea', countryCode: 'KR', region: 'Asia',
    timezone: 'Asia/Seoul',
    tzName: 'Korea Standard Time', tzAbbr: 'KST',
    lat: 37.5665, lon: 126.9780, geoRegion: 'KR-11',
    currency: 'KRW', callingCode: '+82',
    heroDescription: 'Seoul runs on Korea Standard Time (KST, UTC+9) permanently. South Korea\'s dynamic capital—home to Samsung, Hyundai, and the Korea Exchange—shares its JST offset with Tokyo, making coordination between the two cities effortless.',
    overview: 'Seoul is the capital of South Korea and one of the world\'s most technologically advanced cities. Home to global tech giants like Samsung, LG, and Hyundai, Seoul is a major hub for electronics, automobiles, and entertainment (K-pop, Korean cinema). Korea Standard Time (KST, UTC+9) is identical to Japan Standard Time, meaning Seoul and Tokyo have no time difference. South Korea does not observe daylight saving time.',
    faqs: [
      { q: 'What time zone is Seoul in?', a: 'Seoul uses Korea Standard Time (KST), which is UTC+9. South Korea does not observe daylight saving time.' },
      { q: 'What is the current time in Korea?', a: 'South Korea uses Korea Standard Time (KST, UTC+9) year-round. The live clock at the top of this Seoul page shows the current time in Korea.' },
      { q: 'What time is it in South Korea right now?', a: 'The current time throughout South Korea follows Korea Standard Time (KST, UTC+9). The live Seoul clock above is a current reference for the country.' },
      { q: 'Is Seoul time the same as Tokyo time?', a: 'Yes. Seoul (KST, UTC+9) and Tokyo (JST, UTC+9) share the same UTC offset. There is no time difference between the two cities.' },
      { q: 'What is the time difference between Seoul and London?', a: 'Seoul (UTC+9) is 9 hours ahead of London in winter (GMT) and 8 hours ahead in summer (BST).' },
      { q: 'What is the time difference between Seoul and New York?', a: 'Seoul (UTC+9) is 14 hours ahead of New York in winter (EST) and 13 hours ahead in summer (EDT).' },
    ],
    relatedCities: ['tokyo', 'hong-kong', 'singapore', 'beijing', 'sydney'],
    relatedTimezones: ['kst', 'jst', 'cst'],
  },

  beijing: {
    name: 'Beijing', country: 'China', countryCode: 'CN', region: 'Asia',
    timezone: 'Asia/Shanghai',
    tzName: 'China Standard Time', tzAbbr: 'CST',
    lat: 39.9042, lon: 116.4074, geoRegion: 'CN-11',
    currency: 'CNY', callingCode: '+86',
    heroDescription: 'Beijing uses China Standard Time (CST, UTC+8) year-round. Despite China\'s vast east-west span, the entire country operates on a single time zone—making Beijing time the reference point for over 1.4 billion people.',
    overview: 'Beijing is the capital of the People\'s Republic of China—a global political and cultural center and one of the world\'s largest cities. China operates on a single time zone: China Standard Time (CST, UTC+8). Despite spanning five natural time zones geographically, Beijing\'s UTC+8 is mandated nationwide. China does not observe daylight saving time. Beijing shares its offset with Shanghai, Hong Kong, Singapore, Taipei, and Perth. The Beijing Stock Exchange and Shanghai Stock Exchange both operate on CST.',
    faqs: [
      { q: 'What time zone is Beijing in?', a: 'Beijing uses China Standard Time (CST), which is UTC+8. All of China uses a single time zone—no daylight saving is observed.' },
      { q: 'What is the current time in China?', a: 'China uses China Standard Time (UTC+8) nationwide, without daylight saving time. The live Beijing clock at the top of this page shows the current time in China.' },
      { q: 'Is Beijing time the same as Shanghai time?', a: 'Yes. All of China uses China Standard Time (CST, UTC+8), so Beijing and Shanghai always have the same time.' },
      { q: 'What is the time difference between Beijing and London?', a: 'Beijing (UTC+8) is 8 hours ahead of London in winter (GMT) and 7 hours ahead in summer (BST).' },
      { q: 'What is the time difference between Beijing and New York?', a: 'Beijing (UTC+8) is 13 hours ahead of New York in winter (EST) and 12 hours ahead in summer (EDT).' },
    ],
    relatedCities: ['hong-kong', 'singapore', 'tokyo', 'seoul', 'sydney'],
    relatedTimezones: ['cst', 'hkt', 'sgt'],
  },

  // ── EUROPE ────────────────────────────────────────────────────────────────

  london: {
    name: 'London', country: 'United Kingdom', countryCode: 'GB', region: 'Europe',
    timezone: 'Europe/London',
    tzName: 'Greenwich Mean Time / British Summer Time', tzAbbr: 'GMT/BST',
    dstStart: 'Last Sunday in March', dstEnd: 'Last Sunday in October',
    lat: 51.5074, lon: -0.1278, geoRegion: 'GB-ENG',
    currency: 'GBP', callingCode: '+44',
    heroDescription: 'London operates on GMT (UTC+0) in winter and BST (UTC+1) in summer. As the global financial capital and home of Greenwich—the origin of world time—London\'s time zone is the benchmark against which all others are measured.',
    overview: 'London is the capital of the United Kingdom and one of the world\'s three primary financial centers alongside New York and Tokyo. Home to the London Stock Exchange, the Bank of England, and Lloyd\'s of London, the city processes an enormous share of global financial transactions. London uses Greenwich Mean Time (GMT, UTC+0) in winter and switches to British Summer Time (BST, UTC+1) from the last Sunday in March to the last Sunday in October. Greenwich, a borough of London, is the historic home of the prime meridian—making London the benchmark from which all time zones worldwide are calculated.',
    faqs: [
      { q: 'What time zone is London in?', a: 'London uses Greenwich Mean Time (GMT, UTC+0) in winter and British Summer Time (BST, UTC+1) in summer, running from the last Sunday in March to the last Sunday in October.' },
      { q: 'When does London change its clocks?', a: 'London clocks go forward 1 hour to BST (UTC+1) on the last Sunday of March, and back on the last Sunday of October to GMT (UTC+0).' },
      { q: 'What is the time difference between London and New York?', a: 'London is 5 hours ahead of New York for most of the year, in both winter (GMT vs EST) and summer (BST vs EDT), because both cities move their clocks by one hour. For a few weeks in March and late October, when the US and UK change clocks on different dates, the gap briefly narrows to 4 hours.' },
      { q: 'What is the time difference between London and Dubai?', a: 'Dubai (UTC+4) is 4 hours ahead of London in winter (GMT) and 3 hours ahead in summer (BST). Dubai never changes its clocks.' },
      { q: 'What is the time difference between London and Sydney?', a: 'The difference varies by season due to both cities observing DST at opposite times of year. It typically ranges from 9 to 11 hours, with Sydney ahead of London.' },
      { q: 'What are business hours in London?', a: 'Standard business hours are Monday to Friday, 9:00 AM to 5:30 PM GMT/BST. The City of London financial district often starts earlier, with trading floors active from 7:00 AM.' },
      { q: 'What is the current time in the UK?', a: 'The whole of the United Kingdom follows London time: GMT (UTC+0) in winter and BST (UTC+1) in summer. The live clock at the top of this page shows the current UK time.' },
      { q: 'What time is it in London right now?', a: 'London follows GMT (UTC+0) in winter and BST (UTC+1) in summer. The live clock at the top of this page shows the current local time and applicable abbreviation.' },
      { q: 'Is the UK on GMT or BST right now?', a: 'The UK is on GMT (UTC+0) from the last Sunday in October to the last Sunday in March, and on BST (UTC+1) from the last Sunday in March to the last Sunday in October. The status line on this page shows which one applies today.' },
      { q: 'What is British time called?', a: 'British time is Greenwich Mean Time (GMT) in winter and British Summer Time (BST) in summer. BST is simply GMT plus one hour, so it is the same as UTC+1.' },
      { q: 'Is GMT the same as UTC?', a: 'For practical time-keeping purposes, yes—both are UTC+0. But they differ technically: UTC is maintained by atomic clocks, while GMT is a time zone based on solar time at the Greenwich meridian.' },
    ],
    relatedCities: ['new-york', 'dubai', 'paris', 'berlin', 'sydney', 'singapore'],
    relatedTimezones: ['gmt', 'est', 'cet'],
  },

  paris: {
    name: 'Paris', country: 'France', countryCode: 'FR', region: 'Europe',
    timezone: 'Europe/Paris',
    tzName: 'Central European Time / Central European Summer Time', tzAbbr: 'CET/CEST',
    dstStart: 'Last Sunday in March', dstEnd: 'Last Sunday in October',
    lat: 48.8566, lon: 2.3522, geoRegion: 'FR-75',
    currency: 'EUR', callingCode: '+33',
    heroDescription: 'Paris runs on CET (UTC+1) in winter and CEST (UTC+2) in summer. The City of Light is France\'s diplomatic, economic, and cultural capital—and a key node in European time zone coordination.',
    overview: 'Paris is the capital of France and one of Europe\'s most important cities—serving as a global hub for fashion, diplomacy, finance, and culture. Paris uses Central European Time (CET, UTC+1) in winter, switching to Central European Summer Time (CEST, UTC+2) from the last Sunday in March to the last Sunday in October. As a member of the Eurozone and a major stock exchange hub (Euronext Paris), Paris shares its time zone with Berlin, Madrid, Rome, and Amsterdam—making intra-European business coordination seamless.',
    faqs: [
      { q: 'What time zone is Paris in?', a: 'Paris uses Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer.' },
      { q: 'What is the time difference between Paris and London?', a: 'Paris is 1 hour ahead of London both in winter (CET vs GMT) and in summer (CEST vs BST), as both cities change clocks on the same dates.' },
      { q: 'What is the time difference between Paris and New York?', a: 'Paris is 6 hours ahead of New York for most of the year, in both winter (CET, UTC+1 vs EST, UTC−5) and summer (CEST, UTC+2 vs EDT, UTC−4). For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 5 hours. It is never 7 hours.' },
      { q: 'What is the time difference between Paris and Dubai?', a: 'Paris (CET, UTC+1 in winter) is 3 hours behind Dubai (UTC+4). In summer (CEST, UTC+2), Paris is 2 hours behind Dubai.' },
      { q: 'Does France observe daylight saving time?', a: 'Yes. France switches to CEST (UTC+2) on the last Sunday in March and returns to CET (UTC+1) on the last Sunday in October.' },
    ],
    relatedCities: ['london', 'berlin', 'madrid', 'rome', 'amsterdam', 'new-york'],
    relatedTimezones: ['cet', 'gmt', 'est'],
  },

  berlin: {
    name: 'Berlin', country: 'Germany', countryCode: 'DE', region: 'Europe',
    timezone: 'Europe/Berlin',
    tzName: 'Central European Time / Central European Summer Time', tzAbbr: 'CET/CEST',
    dstStart: 'Last Sunday in March', dstEnd: 'Last Sunday in October',
    lat: 52.5200, lon: 13.4050, geoRegion: 'DE-BE',
    currency: 'EUR', callingCode: '+49',
    heroDescription: 'Berlin uses CET (UTC+1) in winter and CEST (UTC+2) in summer. Germany\'s capital and Europe\'s startup hub is at the heart of Central European time—1 hour ahead of London and perfectly aligned with Paris, Madrid, and Warsaw.',
    overview: 'Berlin is the capital of Germany and the most populous city in the European Union. As Germany\'s economic and political center, it hosts major tech companies, venture capital firms, and the German government. Berlin uses Central European Time (CET, UTC+1) in winter, switching to Central European Summer Time (CEST, UTC+2) in summer. The Frankfurt Stock Exchange (Deutsche Börse), Germany\'s primary exchange, operates on the same time zone as Berlin. Berlin shares CET/CEST with 20+ European countries, making it the most geographically central of the major European time zone cities.',
    faqs: [
      { q: 'What time zone is Berlin in?', a: 'Berlin uses Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer.' },
      { q: 'Is Berlin time the same as Paris time?', a: 'Yes. Both Berlin and Paris use CET in winter and CEST in summer, following the same DST schedule. There is no time difference.' },
      { q: 'What is the time difference between Berlin and London?', a: 'Berlin is 1 hour ahead of London in both winter (CET vs GMT) and summer (CEST vs BST), as both switch clocks on the same date.' },
      { q: 'What is the time difference between Berlin and New York?', a: 'Berlin is 6 hours ahead of New York for most of the year, in both winter (CET vs EST) and summer (CEST vs EDT), because both cities move their clocks by one hour. For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 5 hours.' },
      { q: 'What time is it in Germany right now?', a: 'Germany uses Central European Time in winter and Central European Summer Time in summer. The live Berlin clock at the top of this page shows the current time in Germany.' },
      { q: 'Does Germany observe daylight saving time?', a: 'Yes. Germany switches to CEST (UTC+2) on the last Sunday in March and returns to CET (UTC+1) on the last Sunday in October, in line with EU DST rules.' },
    ],
    relatedCities: ['london', 'paris', 'amsterdam', 'vienna', 'warsaw', 'prague', 'budapest', 'new-york', 'moscow'],
    relatedTimezones: ['cet', 'gmt', 'eet'],
  },

  rome: {
    name: 'Rome', country: 'Italy', countryCode: 'IT', region: 'Europe',
    timezone: 'Europe/Rome',
    tzName: 'Central European Time / Central European Summer Time', tzAbbr: 'CET/CEST',
    dstStart: 'Last Sunday in March', dstEnd: 'Last Sunday in October',
    lat: 41.9028, lon: 12.4964, geoRegion: 'IT-RM',
    currency: 'EUR', callingCode: '+39',
    heroDescription: 'Rome runs on CET (UTC+1) in winter and CEST (UTC+2) in summer. Italy\'s capital—one of Europe\'s oldest and most historic cities—is the seat of the Italian government and home to the Vatican, perfectly aligned with Central European time.',
    overview: 'Rome is the capital of Italy and one of the world\'s most historically significant cities, combining ancient heritage with a modern economy. Italy\'s business landscape includes fashion, luxury goods, tourism, and manufacturing. Rome uses Central European Time (CET, UTC+1), switching to CEST (UTC+2) in summer alongside all other Central European countries. The Borsa Italiana (Italian Stock Exchange) operates on Rome time. Rome is 1 hour ahead of London and aligned with Paris, Berlin, and Madrid throughout the year.',
    faqs: [
      { q: 'What time zone is Rome in?', a: 'Rome uses Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer.' },
      { q: 'Is Rome time the same as Paris and Berlin time?', a: 'Yes. Rome, Paris, and Berlin all use CET in winter and CEST in summer. There are no time differences among these cities.' },
      { q: 'What is the time difference between Rome and London?', a: 'Rome is always 1 hour ahead of London—in winter (CET vs GMT) and in summer (CEST vs BST).' },
      { q: 'What is the time difference between Rome and New York?', a: 'Rome is 6 hours ahead of New York for most of the year, in both winter (CET, UTC+1 vs EST, UTC−5) and summer (CEST, UTC+2 vs EDT, UTC−4). For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 5 hours.' },
    ],
    relatedCities: ['london', 'paris', 'berlin', 'madrid', 'athens'],
    relatedTimezones: ['cet', 'gmt', 'eet'],
  },

  madrid: {
    name: 'Madrid', country: 'Spain', countryCode: 'ES', region: 'Europe',
    timezone: 'Europe/Madrid',
    tzName: 'Central European Time / Central European Summer Time', tzAbbr: 'CET/CEST',
    dstStart: 'Last Sunday in March', dstEnd: 'Last Sunday in October',
    lat: 40.4168, lon: -3.7038, geoRegion: 'ES-MD',
    currency: 'EUR', callingCode: '+34',
    heroDescription: 'Madrid operates on CET (UTC+1) in winter and CEST (UTC+2) in summer. Spain\'s capital and financial center uses the same time as Central Europe despite being geographically closer to the GMT meridian—a legacy of Franco-era alignment with Nazi Germany.',
    overview: 'Madrid is the capital and largest city of Spain, serving as the country\'s political, economic, and cultural center. Spain uses Central European Time (CET, UTC+1) despite being geographically close to the GMT meridian—a decision made in 1940 to align with Nazi Germany. Madrid houses the Madrid Stock Exchange (Bolsa de Madrid) and major multinational headquarters. Like all of the EU, it observes summer time (CEST, UTC+2) from the last Sunday in March to the last Sunday in October.',
    faqs: [
      { q: 'What time zone is Madrid in?', a: 'Madrid uses Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer.' },
      { q: 'Why is Spain on CET instead of GMT?', a: 'Spain adopted Central European Time in 1940 under Franco to align with Nazi Germany and Fascist Italy. Geographically, Spain is mostly in the GMT zone, but it has used CET ever since.' },
      { q: 'What is the time difference between Madrid and London?', a: 'Madrid is 1 hour ahead of London throughout the year—both in winter (CET vs GMT) and in summer (CEST vs BST).' },
      { q: 'Is Madrid time the same as Paris time?', a: 'Yes. Madrid and Paris both use CET in winter and CEST in summer. There is no time difference.' },
    ],
    relatedCities: ['london', 'paris', 'berlin', 'rome', 'lisbon', 'casablanca'],
    relatedTimezones: ['cet', 'gmt', 'wet'],
  },

  amsterdam: {
    name: 'Amsterdam', country: 'Netherlands', countryCode: 'NL', region: 'Europe',
    timezone: 'Europe/Amsterdam',
    tzName: 'Central European Time / Central European Summer Time', tzAbbr: 'CET/CEST',
    dstStart: 'Last Sunday in March', dstEnd: 'Last Sunday in October',
    lat: 52.3676, lon: 4.9041, geoRegion: 'NL-NH',
    currency: 'EUR', callingCode: '+31',
    heroDescription: 'Amsterdam runs on CET (UTC+1) in winter and CEST (UTC+2) in summer. The Dutch capital is home to Euronext Amsterdam, one of Europe\'s oldest stock exchanges, and ASML—a critical node in global tech supply chains.',
    overview: 'Amsterdam is the capital of the Netherlands and a major European financial and technology hub. Euronext Amsterdam, one of the world\'s oldest stock exchanges, is headquartered here, as is ASML—the world\'s sole manufacturer of extreme ultraviolet lithography machines critical to semiconductor production. Amsterdam uses Central European Time (CET, UTC+1) in winter and CEST (UTC+2) in summer, in sync with all other Central European financial centers.',
    faqs: [
      { q: 'What time zone is Amsterdam in?', a: 'Amsterdam uses Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer.' },
      { q: 'Is Amsterdam time the same as Berlin time?', a: 'Yes. Amsterdam, Berlin, Paris, and Rome all share CET/CEST and observe DST on the same dates. There is no time difference.' },
      { q: 'What is the time difference between Amsterdam and London?', a: 'Amsterdam is 1 hour ahead of London throughout the year.' },
    ],
    relatedCities: ['london', 'berlin', 'paris', 'brussels', 'frankfurt'],
    relatedTimezones: ['cet', 'gmt'],
  },

  istanbul: {
    name: 'Istanbul', country: 'Turkey', countryCode: 'TR', region: 'Europe',
    timezone: 'Europe/Istanbul',
    tzName: 'Turkey Time', tzAbbr: 'TRT',
    lat: 41.0082, lon: 28.9784, geoRegion: 'TR-34',
    currency: 'TRY', callingCode: '+90',
    heroDescription: 'Istanbul uses Turkey Time (TRT, UTC+3) year-round since 2016, when Turkey permanently adopted summer time and stopped changing clocks. Straddling Europe and Asia, Istanbul is uniquely positioned to bridge both continents.',
    overview: 'Istanbul is Turkey\'s largest city and its economic, cultural, and historic heart, straddling the Bosphorus strait between Europe and Asia. Turkey permanently adopted UTC+3 in 2016 after ending daylight saving time adjustments. This means Istanbul now shares its time zone year-round with Moscow, Riyadh, and Baghdad—sitting 3 hours ahead of London in winter and 2 hours ahead in summer. Istanbul\'s Borsa İstanbul (BIST) is one of the largest stock exchanges in the region.',
    faqs: [
      { q: 'What time zone is Istanbul in?', a: 'Istanbul uses Turkey Time (TRT), which is UTC+3 year-round. Turkey stopped observing daylight saving time in September 2016.' },
      { q: 'Does Turkey observe daylight saving time?', a: 'No. Since September 2016, Turkey permanently uses UTC+3 (Turkey Time) with no seasonal clock changes.' },
      { q: 'What is the time difference between Istanbul and London?', a: 'Istanbul (UTC+3) is 3 hours ahead of London in winter (GMT) and 2 hours ahead in summer (BST).' },
      { q: 'Is Istanbul time the same as Moscow time?', a: 'Yes. Both Istanbul (TRT) and Moscow (MSK) are at UTC+3 year-round with no daylight saving adjustments.' },
      { q: 'What is the time difference between Istanbul and Dubai?', a: 'Istanbul (UTC+3) is 1 hour behind Dubai (UTC+4). When it is 10:00 AM in Istanbul, it is 11:00 AM in Dubai.' },
    ],
    relatedCities: ['london', 'dubai', 'moscow', 'riyadh', 'athens'],
    relatedTimezones: ['trt', 'msk', 'ast'],
  },

  oslo: {
    name: 'Oslo', country: 'Norway', countryCode: 'NO', region: 'Europe',
    timezone: 'Europe/Oslo',
    tzName: 'Central European Time / Central European Summer Time', tzAbbr: 'CET/CEST',
    dstStart: 'Last Sunday in March', dstEnd: 'Last Sunday in October',
    lat: 59.9139, lon: 10.7522, geoRegion: 'NO-03',
    currency: 'NOK', callingCode: '+47',
    heroDescription: 'Oslo runs on CET (UTC+1) in winter and CEST (UTC+2) in summer. Norway\'s capital is Scandinavia\'s oil and shipping hub, home to the Oslo Stock Exchange and a booming tech scene.',
    overview: 'Oslo is the capital of Norway and the economic center of Scandinavia. Norway is one of the world\'s largest oil exporters, and Oslo hosts the Oslo Stock Exchange (Oslo Børs) and Equinor (formerly Statoil) headquarters. Oslo uses Central European Time (CET, UTC+1) in winter and CEST (UTC+2) in summer—in line with continental European neighbors and 1 hour ahead of London year-round. Despite being geographically northern, Oslo\'s financial and tech sectors maintain strong ties with London, New York, and Singapore.',
    faqs: [
      { q: 'What time zone is Oslo in?', a: 'Oslo uses Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer.' },
      { q: 'Is Oslo time the same as Stockholm and Copenhagen?', a: 'Yes. Oslo, Stockholm (Sweden), and Copenhagen (Denmark) all use CET in winter and CEST in summer with no time differences.' },
      { q: 'What is the time difference between Oslo and London?', a: 'Oslo is 1 hour ahead of London year-round—CET vs GMT in winter, CEST vs BST in summer.' },
      { q: 'What is the time difference between Oslo and New York?', a: 'Oslo is 6 hours ahead of New York for most of the year, in both winter (CET, UTC+1 vs EST, UTC−5) and summer (CEST, UTC+2 vs EDT, UTC−4). For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 5 hours.' },
    ],
    relatedCities: ['london', 'berlin', 'paris', 'stockholm', 'copenhagen'],
    relatedTimezones: ['cet', 'gmt'],
  },

  // ── AMERICAS ──────────────────────────────────────────────────────────────

  'new-york': {
    name: 'New York', country: 'United States', countryCode: 'US', region: 'Americas',
    timezone: 'America/New_York',
    tzName: 'Eastern Standard Time / Eastern Daylight Time', tzAbbr: 'EST/EDT',
    dstStart: 'Second Sunday in March', dstEnd: 'First Sunday in November',
    lat: 40.7128, lon: -74.0060, geoRegion: 'US-NY',
    currency: 'USD', callingCode: '+1',
    heroDescription: 'New York uses Eastern Standard Time (EST, UTC−5) in winter and Eastern Daylight Time (EDT, UTC−4) in summer. Home to NYSE and NASDAQ, it\'s the world\'s leading financial center—and its time zone sets the pulse for global markets every morning.',
    overview: 'New York City is the financial capital of the world and home to the New York Stock Exchange (NYSE) and NASDAQ—together accounting for the largest share of global equity market capitalization. New York uses Eastern Standard Time (EST, UTC−5) in winter and Eastern Daylight Time (EDT, UTC−4) during daylight saving time (second Sunday in March through first Sunday in November). NY\'s time zone places it 5 hours behind London for most of the year, and in winter 9 hours behind Dubai and 13 hours behind Singapore (8 and 12 hours behind respectively in summer)—making the 9:30 AM NYSE open a critical synchronization point for global trading.',
    faqs: [
      { q: 'What time zone is New York in?', a: 'New York uses Eastern Standard Time (EST, UTC−5) in winter and Eastern Daylight Time (EDT, UTC−4) during daylight saving time (second Sunday in March to first Sunday in November).' },
      { q: 'When does New York change its clocks?', a: 'New York clocks spring forward 1 hour on the second Sunday of March (to EDT, UTC−4) and fall back on the first Sunday of November (to EST, UTC−5).' },
      { q: 'What is the time difference between New York and London?', a: 'New York is 5 hours behind London for most of the year, in both winter (EST vs GMT) and summer (EDT vs BST), because both cities move their clocks by one hour. For a few weeks in March and late October, when the US and UK change clocks on different dates, the gap briefly narrows to 4 hours.' },
      { q: 'What is the time difference between New York and Dubai?', a: 'Dubai (UTC+4) is 9 hours ahead of New York in winter (EST) and 8 hours ahead in summer (EDT). Dubai never changes its clocks.' },
      { q: 'What is the NYSE trading schedule?', a: 'The New York Stock Exchange (NYSE) trades Monday to Friday, 9:30 AM to 4:00 PM Eastern Time (EST or EDT, depending on the season).' },
      { q: 'What is the time difference between New York and Los Angeles?', a: 'Los Angeles (PST/PDT) is 3 hours behind New York. When it is 12:00 PM in New York, it is 9:00 AM in Los Angeles.' },
    ],
    relatedCities: ['london', 'los-angeles', 'chicago', 'toronto', 'dubai', 'paris'],
    relatedTimezones: ['est', 'gmt', 'cst'],
  },

  'los-angeles': {
    name: 'Los Angeles', country: 'United States', countryCode: 'US', region: 'Americas',
    timezone: 'America/Los_Angeles',
    tzName: 'Pacific Standard Time / Pacific Daylight Time', tzAbbr: 'PST/PDT',
    dstStart: 'Second Sunday in March', dstEnd: 'First Sunday in November',
    lat: 34.0522, lon: -118.2437, geoRegion: 'US-CA',
    currency: 'USD', callingCode: '+1',
    heroDescription: 'Los Angeles uses PST (UTC−8) in winter and PDT (UTC−7) in summer. The entertainment capital of the world—home to Hollywood, Silicon Beach, and major tech hubs—is the gateway between the US and Asia-Pacific time zones.',
    overview: 'Los Angeles is the second-largest city in the United States and the entertainment capital of the world. Beyond Hollywood, it is also a major technology hub (Silicon Beach) and the largest US port complex (Port of Los Angeles/Long Beach). LA uses Pacific Standard Time (PST, UTC−8) in winter and Pacific Daylight Time (PDT, UTC−7) in summer. Its position 3 hours behind New York and 17 to 19 hours behind Sydney, depending on the season, makes it the last major US city to start the business day—but the first to overlap with Asian markets in the early morning.',
    faqs: [
      { q: 'What time zone is Los Angeles in?', a: 'Los Angeles uses Pacific Standard Time (PST, UTC−8) in winter and Pacific Daylight Time (PDT, UTC−7) during daylight saving time.' },
      { q: 'What is the time difference between Los Angeles and New York?', a: 'Los Angeles is 3 hours behind New York year-round (PST vs EST in winter, PDT vs EDT in summer).' },
      { q: 'What is the time difference between Los Angeles and London?', a: 'Los Angeles is 8 hours behind London for most of the year, in both winter (PST, UTC−8 vs GMT) and summer (PDT, UTC−7 vs BST). For a few weeks in March and late October, when the US and UK change clocks on different dates, the gap briefly narrows to 7 hours.' },
      { q: 'What is the time difference between Los Angeles and Tokyo?', a: 'Tokyo (JST, UTC+9) is 17 hours ahead of Los Angeles in winter (PST) and 16 hours ahead in summer (PDT).' },
    ],
    relatedCities: ['new-york', 'chicago', 'seattle', 'toronto', 'tokyo', 'sydney'],
    relatedTimezones: ['pst', 'est', 'jst'],
  },

  chicago: {
    name: 'Chicago', country: 'United States', countryCode: 'US', region: 'Americas',
    timezone: 'America/Chicago',
    tzName: 'Central Standard Time / Central Daylight Time', tzAbbr: 'CST/CDT',
    dstStart: 'Second Sunday in March', dstEnd: 'First Sunday in November',
    lat: 41.8781, lon: -87.6298, geoRegion: 'US-IL',
    currency: 'USD', callingCode: '+1',
    heroDescription: 'Chicago operates on CST (UTC−6) in winter and CDT (UTC−5) in summer. Home to CME Group—the world\'s largest futures exchange—and a major transportation hub, Chicago\'s Central Time bridges the East and West coasts.',
    overview: 'Chicago is the third-largest city in the United States and a critical hub for finance, manufacturing, and transportation. The CME Group (Chicago Mercantile Exchange), the CBOE (Chicago Board Options Exchange), and the Chicago Board of Trade are all based here, making Chicago the world\'s futures and options trading capital. Chicago uses Central Standard Time (CST, UTC−6) in winter and Central Daylight Time (CDT, UTC−5) in summer. It is 1 hour behind New York and 2 hours ahead of Los Angeles year-round.',
    faqs: [
      { q: 'What time zone is Chicago in?', a: 'Chicago uses Central Standard Time (CST, UTC−6) in winter and Central Daylight Time (CDT, UTC−5) during daylight saving time.' },
      { q: 'What is the time difference between Chicago and New York?', a: 'Chicago is 1 hour behind New York. When it is 12:00 PM in New York, it is 11:00 AM in Chicago.' },
      { q: 'What is the time difference between Chicago and London?', a: 'Chicago is 6 hours behind London for most of the year, in both winter (CST, UTC−6 vs GMT) and summer (CDT, UTC−5 vs BST), because both cities move their clocks by one hour. For a few weeks in March and late October, when the US and UK change clocks on different dates, the gap briefly narrows to 5 hours.' },
      { q: 'What is the time difference between Chicago and Los Angeles?', a: 'Chicago is 2 hours ahead of Los Angeles year-round (CST vs PST in winter, CDT vs PDT in summer).' },
    ],
    relatedCities: ['new-york', 'los-angeles', 'toronto', 'london', 'dallas'],
    relatedTimezones: ['cst', 'est', 'pst'],
  },

  toronto: {
    name: 'Toronto', country: 'Canada', countryCode: 'CA', region: 'Americas',
    timezone: 'America/Toronto',
    tzName: 'Eastern Standard Time / Eastern Daylight Time', tzAbbr: 'EST/EDT',
    dstStart: 'Second Sunday in March', dstEnd: 'First Sunday in November',
    lat: 43.6510, lon: -79.3470, geoRegion: 'CA-ON',
    currency: 'CAD', callingCode: '+1',
    heroDescription: 'Toronto runs on Eastern Standard Time (EST, UTC−5) in winter and EDT (UTC−4) in summer—the same schedule as New York. Canada\'s financial capital and largest city, it houses the Toronto Stock Exchange and is a leading global financial center.',
    overview: 'Toronto is the largest city in Canada and one of the most diverse cities in the world. It serves as Canada\'s financial hub, home to the Toronto Stock Exchange (TSX)—the third-largest in North America—and major banks including RBC, TD, and Scotiabank. Toronto uses Eastern Standard Time (EST, UTC−5) and observes daylight saving time on the same schedule as New York, making coordination between the two cities seamless. In fact, Toronto and New York are in the same time zone and always show the same time.',
    faqs: [
      { q: 'What time zone is Toronto in?', a: 'Toronto uses Eastern Standard Time (EST, UTC−5) in winter and Eastern Daylight Time (EDT, UTC−4) in summer, on the same schedule as New York.' },
      { q: 'Is Toronto time the same as New York time?', a: 'Yes. Toronto and New York are both in the Eastern Time Zone and observe DST on the same dates. They always show the same time.' },
      { q: 'What is the time difference between Toronto and London?', a: 'Toronto is 5 hours behind London for most of the year, in both winter (EST vs GMT) and summer (EDT vs BST)—the same as New York, because both cities move their clocks by one hour. For a few weeks in March and late October, when Canada and the UK change clocks on different dates, the gap briefly narrows to 4 hours.' },
      { q: 'What are TSX trading hours?', a: 'The Toronto Stock Exchange (TSX) trades Monday to Friday, 9:30 AM to 4:00 PM Eastern Time—identical to NYSE hours.' },
    ],
    relatedCities: ['new-york', 'chicago', 'los-angeles', 'london', 'montreal'],
    relatedTimezones: ['est', 'gmt', 'cst'],
  },

  // ── PACIFIC ───────────────────────────────────────────────────────────────

  sydney: {
    name: 'Sydney', country: 'Australia', countryCode: 'AU', region: 'Pacific',
    timezone: 'Australia/Sydney',
    tzName: 'Australian Eastern Standard Time / Australian Eastern Daylight Time', tzAbbr: 'AEST/AEDT',
    dstStart: 'First Sunday in October', dstEnd: 'First Sunday in April',
    lat: -33.8688, lon: 151.2093, geoRegion: 'AU-NSW',
    currency: 'AUD', callingCode: '+61',
    heroDescription: 'Sydney uses AEST (UTC+10) in winter and AEDT (UTC+11) in summer—note that Australian summer falls in the Northern Hemisphere\'s winter. Australia\'s largest city and financial hub anchors the Pacific region\'s trading day.',
    overview: 'Sydney is the largest city in Australia and its primary financial and business center, home to the Australian Securities Exchange (ASX). Sydney uses Australian Eastern Standard Time (AEST, UTC+10) in winter (April to October) and Australian Eastern Daylight Time (AEDT, UTC+11) in summer (October to April)—the Southern Hemisphere reversal means Sydney observes DST from the first Sunday in October to the first Sunday in April. This offset flip creates interesting coordination challenges with Northern Hemisphere partners, particularly London.',
    faqs: [
      { q: 'What time zone is Sydney in?', a: 'Sydney uses Australian Eastern Standard Time (AEST, UTC+10) in winter and Australian Eastern Daylight Time (AEDT, UTC+11) in summer (October to April, Southern Hemisphere summer).' },
      { q: 'What time is it in Australia right now?', a: 'Australia has multiple time zones and some regions observe daylight saving. The live clock on this page shows Sydney time (AEST or AEDT); check the relevant city, such as Perth or Brisbane, for other Australian zones.' },
      { q: 'What is the time in Sydney?', a: 'Sydney uses Australian Eastern Time: AEST (UTC+10) in winter and AEDT (UTC+11) during daylight saving time. The live clock above shows the current Sydney time.' },
      { q: 'Does Sydney observe daylight saving time?', a: 'Yes. New South Wales (including Sydney) observes DST from the first Sunday in October to the first Sunday in April—the reverse of the Northern Hemisphere schedule.' },
      { q: 'What is the time difference between Sydney and London?', a: 'The difference varies seasonally because both cities observe DST at opposite times of year, ranging from 9 to 11 hours, with Sydney ahead of London.' },
      { q: 'What is the time difference between Sydney and Dubai?', a: 'Sydney is 6 hours ahead of Dubai in Australian winter (AEST vs GST) and 7 hours ahead in Australian summer (AEDT vs GST).' },
      { q: 'What is the time difference between Sydney and New York?', a: 'Sydney is 14 to 16 hours ahead of New York, depending on the season and which city is observing DST: 16 hours in January, when Sydney is on AEDT and New York is on EST, and 14 hours in July, when Sydney is on AEST and New York is on EDT.' },
      { q: 'What are ASX trading hours?', a: 'The Australian Securities Exchange (ASX) trades Monday to Friday, 10:00 AM to 4:00 PM AEST/AEDT.' },
    ],
    relatedCities: ['melbourne', 'auckland', 'singapore', 'tokyo', 'london', 'new-york'],
    relatedTimezones: ['aest', 'sgt', 'jst'],
  },

  // ── AFRICA ────────────────────────────────────────────────────────────────

  cairo: {
    name: 'Cairo', country: 'Egypt', countryCode: 'EG', region: 'Africa',
    timezone: 'Africa/Cairo',
    tzName: 'Eastern European Time', tzAbbr: 'EET',
    lat: 30.0444, lon: 31.2357, geoRegion: 'EG-C',
    currency: 'EGP', callingCode: '+20',
    heroDescription: 'Cairo uses Eastern European Time (EET, UTC+2) in winter and Eastern European Summer Time (EEST, UTC+3) in summer. Egypt reinstated daylight saving in 2023.',
    overview: 'Cairo is the capital of Egypt and the largest city in Africa and the Arab world, with a metropolitan population exceeding 20 million. Egypt reinstated daylight saving time in 2023, so Cairo operates at UTC+2 in winter and UTC+3 in summer. Cairo is 2 hours ahead of London in both winter (EET, UTC+2 vs GMT) and summer (EEST, UTC+3 vs BST, UTC+1), because Egypt and the UK both move their clocks by one hour. Cairo is 2 hours behind Dubai in winter and 1 hour behind Dubai during Egyptian summer time.',
    faqs: [
      { q: 'What time zone is Cairo in?', a: 'Cairo uses Eastern European Time (EET, UTC+2) in winter and Eastern European Summer Time (EEST, UTC+3) in summer.' },
      { q: 'Does Egypt observe daylight saving time?', a: 'Yes. Egypt reinstated daylight saving time in 2023. Cairo changes between UTC+2 and UTC+3.' },
      { q: 'What is the time difference between Cairo and London?', a: 'Cairo is 2 hours ahead of London in both winter (EET, UTC+2 vs GMT, UTC+0) and summer (EEST, UTC+3 vs BST, UTC+1), because Egypt reinstated daylight saving time in 2023 and both countries move their clocks by one hour.' },
      { q: 'What is the time difference between Cairo and Dubai?', a: 'Cairo is 2 hours behind Dubai (UTC+4) in winter, when Cairo is on EET (UTC+2), and 1 hour behind Dubai in summer, when Cairo is on EEST (UTC+3). Dubai never changes its clocks.' },
    ],
    relatedCities: ['dubai', 'istanbul', 'riyadh', 'nairobi', 'london'],
    relatedTimezones: ['eet', 'ast', 'gmt'],
  },

  nairobi: {
    name: 'Nairobi', country: 'Kenya', countryCode: 'KE', region: 'Africa',
    timezone: 'Africa/Nairobi',
    tzName: 'East Africa Time', tzAbbr: 'EAT',
    lat: -1.2921, lon: 36.8219, geoRegion: 'KE-110',
    currency: 'KES', callingCode: '+254',
    heroDescription: 'Nairobi operates on East Africa Time (EAT, UTC+3) year-round. Kenya\'s capital is East Africa\'s primary financial and tech hub—often called the "Silicon Savannah"—with no daylight saving adjustments.',
    overview: 'Nairobi is the capital and largest city of Kenya and the primary economic and tech hub of East Africa. Often called the "Silicon Savannah," it hosts a thriving fintech and startup ecosystem alongside the Nairobi Securities Exchange (NSE). Nairobi uses East Africa Time (EAT, UTC+3) permanently, shared with Ethiopia, Tanzania, and Uganda. It has the same UTC offset as Riyadh, Kuwait City, and Moscow—3 hours ahead of London in winter and 1 hour behind Dubai.',
    faqs: [
      { q: 'What time zone is Nairobi in?', a: 'Nairobi uses East Africa Time (EAT), which is UTC+3. Kenya does not observe daylight saving time.' },
      { q: 'What is the time difference between Nairobi and London?', a: 'Nairobi (UTC+3) is 3 hours ahead of London in winter (GMT) and 2 hours ahead in summer (BST).' },
      { q: 'What is the time difference between Nairobi and Dubai?', a: 'Nairobi (UTC+3) is 1 hour behind Dubai (UTC+4).' },
    ],
    relatedCities: ['dubai', 'cairo', 'johannesburg', 'addis-ababa', 'london'],
    relatedTimezones: ['eat', 'ast', 'gmt'],
  },

  johannesburg: {
    name: 'Johannesburg', country: 'South Africa', countryCode: 'ZA', region: 'Africa',
    timezone: 'Africa/Johannesburg',
    tzName: 'South Africa Standard Time', tzAbbr: 'SAST',
    lat: -26.2041, lon: 28.0473, geoRegion: 'ZA-GT',
    currency: 'ZAR', callingCode: '+27',
    heroDescription: 'Johannesburg uses South Africa Standard Time (SAST, UTC+2) year-round. Africa\'s financial capital and home to the Johannesburg Stock Exchange (JSE)—Africa\'s largest—maintains a stable UTC+2 offset with no seasonal changes.',
    overview: 'Johannesburg is the largest city in South Africa and the continent\'s economic powerhouse. Home to the Johannesburg Stock Exchange (JSE)—the largest in Africa—and major mining and financial conglomerates, it drives South Africa\'s economy. South Africa uses South Africa Standard Time (SAST, UTC+2) year-round with no daylight saving time, making it one of the most time-stable major cities in the world. Its UTC+2 offset is 2 hours ahead of London in winter and 2 hours behind Dubai.',
    faqs: [
      { q: 'What time zone is Johannesburg in?', a: 'Johannesburg uses South Africa Standard Time (SAST), which is UTC+2. South Africa does not observe daylight saving time.' },
      { q: 'What is the time difference between Johannesburg and London?', a: 'Johannesburg (UTC+2) is 2 hours ahead of London in winter (GMT) and 1 hour ahead in summer (BST).' },
      { q: 'What is the time difference between Johannesburg and Dubai?', a: 'Johannesburg (UTC+2) is 2 hours behind Dubai (UTC+4).' },
      { q: 'Is Johannesburg time the same as Cairo time?', a: 'Only in winter. Johannesburg (SAST) stays at UTC+2 year-round, while Cairo moves to UTC+3 in summer for Egyptian daylight saving time, putting Cairo 1 hour ahead of Johannesburg then.' },
    ],
    relatedCities: ['cairo', 'nairobi', 'london', 'dubai', 'sao-paulo'],
    relatedTimezones: ['sast', 'eet', 'gmt'],
  },

  // ── ADDITIONAL KEY CITIES ─────────────────────────────────────────────────

  bangkok: {
    name: 'Bangkok', country: 'Thailand', countryCode: 'TH', region: 'Asia',
    timezone: 'Asia/Bangkok',
    tzName: 'Indochina Time', tzAbbr: 'ICT',
    lat: 13.7563, lon: 100.5018, geoRegion: 'TH-10',
    currency: 'THB', callingCode: '+66',
    heroDescription: 'Bangkok uses Indochina Time (ICT, UTC+7) year-round. Thailand\'s capital—Southeast Asia\'s most visited city—operates on a stable, no-DST schedule 7 hours ahead of UTC.',
    overview: 'Bangkok is the capital and primate city of Thailand, serving as the country\'s political, commercial, and cultural center. Thailand uses Indochina Time (ICT, UTC+7) permanently with no daylight saving time. Bangkok is 7 hours ahead of London in winter, 1 hour behind Singapore, and 3 hours ahead of Dubai. Its time zone is shared with Ho Chi Minh City, Hanoi, Phnom Penh, and Jakarta. Bangkok is a key hub for regional business, particularly in tourism, manufacturing, and finance.',
    faqs: [
      { q: 'What time zone is Bangkok in?', a: 'Bangkok uses Indochina Time (ICT), which is UTC+7. Thailand does not observe daylight saving time.' },
      { q: 'What is the time difference between Bangkok and London?', a: 'Bangkok (UTC+7) is 7 hours ahead of London in winter (GMT) and 6 hours ahead in summer (BST).' },
      { q: 'What is the time difference between Bangkok and Singapore?', a: 'Singapore (UTC+8) is 1 hour ahead of Bangkok (UTC+7). Neither city observes DST.' },
      { q: 'What is the time difference between Bangkok and Dubai?', a: 'Bangkok (UTC+7) is 3 hours ahead of Dubai (UTC+4).' },
    ],
    relatedCities: ['singapore', 'kuala-lumpur', 'hong-kong', 'dubai', 'london'],
    relatedTimezones: ['ict', 'sgt', 'gst'],
  },

  'kuala-lumpur': {
    name: 'Kuala Lumpur', country: 'Malaysia', countryCode: 'MY', region: 'Asia',
    timezone: 'Asia/Kuala_Lumpur',
    tzName: 'Malaysia Time', tzAbbr: 'MYT',
    lat: 3.1390, lon: 101.6869, geoRegion: 'MY-14',
    currency: 'MYR', callingCode: '+60',
    heroDescription: 'Kuala Lumpur uses Malaysia Time (MYT, UTC+8) year-round. Malaysia\'s capital shares its UTC+8 offset with Singapore, making cross-border business between the two neighbors completely time-seamless.',
    overview: 'Kuala Lumpur is the capital and largest city of Malaysia, serving as the country\'s economic, cultural, and financial hub. Malaysia uses Malaysia Time (MYT, UTC+8) year-round with no daylight saving time. KL shares its UTC+8 offset with Singapore (which is directly to the south), Hong Kong, Beijing, and Perth. The Bursa Malaysia stock exchange operates on MYT. Kuala Lumpur is a major hub for Islamic finance and a growing destination for regional tech investment.',
    faqs: [
      { q: 'What time zone is Kuala Lumpur in?', a: 'Kuala Lumpur uses Malaysia Time (MYT), which is UTC+8. Malaysia does not observe daylight saving time.' },
      { q: 'Is KL time the same as Singapore time?', a: 'Yes. Both Kuala Lumpur (MYT) and Singapore (SGT) are at UTC+8. There is no time difference between them.' },
      { q: 'What is the time difference between Kuala Lumpur and London?', a: 'Kuala Lumpur (UTC+8) is 8 hours ahead of London in winter and 7 hours ahead in summer.' },
      { q: 'What is the time difference between Kuala Lumpur and Dubai?', a: 'Kuala Lumpur (UTC+8) is 4 hours ahead of Dubai (UTC+4). Neither observes DST.' },
    ],
    relatedCities: ['singapore', 'bangkok', 'jakarta', 'hong-kong', 'dubai'],
    relatedTimezones: ['myt', 'sgt', 'ict'],
  },

  // ── EXPANDED CITIES ───────────────────────────────────────────────────────

  'moscow': {
    name: 'Moscow', country: 'Russia', countryCode: 'RU', region: 'Europe',
    timezone: 'Europe/Moscow',
    tzName: 'Moscow Standard Time', tzAbbr: 'MSK',
    lat: 55.7558, lon: 37.6173, geoRegion: 'RU-MOW',
    currency: 'RUB', callingCode: '+7',
    heroDescription: 'Moscow uses Moscow Standard Time (MSK, UTC+3) year-round. Russia abolished daylight saving time in 2014.',
    overview: 'Moscow is the capital of Russia and the largest city in Europe by population, serving as the country\'s political and financial centre. It runs on Moscow Standard Time (MSK, UTC+3) year-round; Russia abolished daylight saving time nationwide in 2014, so Moscow\'s offset never changes with the seasons. This fixed schedule means Moscow\'s time difference to Western Europe varies seasonally only because those cities shift their own clocks, not because Moscow does.',
    faqs: [
      { q: 'What time zone is Moscow in?', a: 'Moscow uses Moscow Standard Time (MSK), which is UTC+3 year-round. Russia does not observe daylight saving time.' },
      { q: 'What is the time difference between Moscow and London?', a: 'Moscow is 3 hours ahead of London in winter (GMT) and 2 hours ahead in summer (BST).' },
      { q: 'What is the time difference between Moscow and Dubai?', a: 'Moscow is 1 hour behind Dubai (UTC+4) year-round.' },
      { q: 'Is Moscow time the same as Istanbul?', a: 'Yes, in summer, when Istanbul is also on UTC+3. Turkey adopted a permanent UTC+3 offset in 2016, so the two cities match year-round.' },
    ],
    relatedCities: ['istanbul', 'dubai', 'london', 'berlin', 'riyadh'],
    relatedTimezones: ['eet', 'gst'],
  },

  'zurich': {
    name: 'Zurich', country: 'Switzerland', countryCode: 'CH', region: 'Europe',
    timezone: 'Europe/Zurich',
    tzName: 'Central European Time', tzAbbr: 'CET/CEST',
    lat: 47.3769, lon: 8.5417, geoRegion: 'CH-ZH',
    currency: 'CHF', callingCode: '+41',
    heroDescription: 'Zurich uses CET (UTC+1) in winter and CEST (UTC+2) in summer. Switzerland\'s financial capital is home to major banks and the SIX Swiss Exchange.',
    overview: 'Zurich is Switzerland\'s largest city and its financial capital, home to UBS, Credit Suisse\'s legacy operations, and the SIX Swiss Exchange. It runs on Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer, the same zone as Paris and Berlin. As a global private banking centre, Zurich\'s business hours are a frequent reference point for European finance, overlapping with both the tail end of Asian trading and the start of the U.S. session.',
    faqs: [
      { q: 'What time zone is Zurich in?', a: 'Zurich uses CET (UTC+1) in winter and CEST (UTC+2) in summer.' },
      { q: 'What is the time difference between Zurich and London?', a: 'Zurich is always 1 hour ahead of London.' },
      { q: 'What is the time difference between Zurich and New York?', a: 'Zurich is 6 hours ahead of New York for most of the year, in both winter and summer, because both cities move their clocks by one hour. For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 5 hours.' },
      { q: 'Is Zurich time the same as Paris?', a: 'Yes, both cities use CET/CEST year-round.' },
    ],
    relatedCities: ['paris', 'berlin', 'london', 'amsterdam', 'dubai'],
    relatedTimezones: ['cet', 'gmt', 'gst'],
  },

  'vienna': {
    name: 'Vienna', country: 'Austria', countryCode: 'AT', region: 'Europe',
    timezone: 'Europe/Vienna',
    tzName: 'Central European Time', tzAbbr: 'CET/CEST',
    lat: 48.2082, lon: 16.3738, geoRegion: 'AT-9',
    currency: 'EUR', callingCode: '+43',
    heroDescription: 'Vienna uses CET (UTC+1) in winter and CEST (UTC+2) in summer. Austria\'s capital is a major European financial hub.',
    overview: 'Vienna is the capital of Austria and one of the European Union\'s key diplomatic centres, hosting numerous United Nations agencies as well as the Vienna Stock Exchange. It runs on Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer, the same zone as Berlin, Zurich, and Prague. Vienna\'s business hours match most of continental Europe closely, making it easy to fold into any Central European meeting schedule.',
    faqs: [
      { q: 'What time zone is Vienna in?', a: 'Vienna uses CET (UTC+1) in winter and CEST (UTC+2) in summer.' },
      { q: 'What is the difference between Vienna time and Dubai time?', a: 'Dubai (UTC+4) is 3 hours ahead of Vienna in winter and 2 hours ahead in summer.' },
      { q: 'Is Vienna time the same as Berlin?', a: 'Yes, both cities use CET/CEST year-round.' },
      { q: 'What is the time difference between Vienna and New York?', a: 'Vienna is 6 hours ahead of New York for most of the year, in both winter and summer, because both cities move their clocks by one hour. For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 5 hours.' },
    ],
    relatedCities: ['berlin', 'zurich', 'paris', 'london', 'istanbul'],
    relatedTimezones: ['cet', 'gmt'],
  },

  'stockholm': {
    name: 'Stockholm', country: 'Sweden', countryCode: 'SE', region: 'Europe',
    timezone: 'Europe/Stockholm',
    tzName: 'Central European Time', tzAbbr: 'CET/CEST',
    lat: 59.3293, lon: 18.0686, geoRegion: 'SE-AB',
    currency: 'SEK', callingCode: '+46',
    heroDescription: 'Stockholm uses CET (UTC+1) in winter and CEST (UTC+2) in summer. Sweden\'s capital has very long summer days.',
    overview: 'Stockholm is the capital of Sweden and the largest city in Scandinavia, built across 14 islands connected by dozens of bridges. It runs on Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer. Because of its high latitude, Stockholm experiences dramatic seasonal swings in daylight — near-endless twilight through June evenings and correspondingly short winter days — even though its clock offset follows the same CET/CEST schedule as the rest of Central Europe.',
    faqs: [
      { q: 'What time zone is Stockholm in?', a: 'Stockholm uses CET (UTC+1) in winter and CEST (UTC+2) in summer.' },
      { q: 'Does Stockholm have midnight sun?', a: 'Stockholm does not experience true midnight sun, but civil twilight lingers for most of the night around the summer solstice in June.' },
      { q: 'What is the time difference between Stockholm and London?', a: 'Stockholm is always 1 hour ahead of London.' },
      { q: 'Is Stockholm time the same as Berlin?', a: 'Yes, both cities use CET/CEST year-round.' },
    ],
    relatedCities: ['oslo', 'berlin', 'london', 'amsterdam', 'paris'],
    relatedTimezones: ['cet', 'eet', 'gmt'],
  },

  'brussels': {
    name: 'Brussels', country: 'Belgium', countryCode: 'BE', region: 'Europe',
    timezone: 'Europe/Brussels',
    tzName: 'Central European Time', tzAbbr: 'CET/CEST',
    lat: 50.8503, lon: 4.3517, geoRegion: 'BE-BRU',
    currency: 'EUR', callingCode: '+32',
    heroDescription: 'Brussels uses CET (UTC+1) in winter and CEST (UTC+2) in summer. Home to EU institutions and NATO headquarters.',
    overview: 'Brussels is the capital of Belgium and, as home to the European Commission, European Council, and NATO headquarters, functions as the de facto capital of the European Union. It runs on Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer, matching Paris, Berlin, and Amsterdam. Given its role hosting EU institutions, Brussels business hours often serve as a reference point for pan-European scheduling.',
    faqs: [
      { q: 'What time zone is Brussels in?', a: 'Brussels uses CET (UTC+1) in winter and CEST (UTC+2) in summer.' },
      { q: 'What is the time difference between Brussels and London?', a: 'Brussels is always 1 hour ahead of London.' },
      { q: 'Is Brussels time the same as Paris?', a: 'Yes, both cities use CET/CEST year-round.' },
      { q: 'What is the time difference between Brussels and New York?', a: 'Brussels is 6 hours ahead of New York for most of the year, in both winter and summer, because both cities move their clocks by one hour. For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 5 hours.' },
    ],
    relatedCities: ['paris', 'amsterdam', 'london', 'berlin', 'zurich'],
    relatedTimezones: ['cet', 'gmt'],
  },

  'lisbon': {
    name: 'Lisbon', country: 'Portugal', countryCode: 'PT', region: 'Europe',
    timezone: 'Europe/Lisbon',
    tzName: 'Western European Time', tzAbbr: 'WET/WEST',
    lat: 38.7169, lon: -9.1399, geoRegion: 'PT-11',
    currency: 'EUR', callingCode: '+351',
    heroDescription: 'Lisbon uses WET (UTC+0) in winter and WEST (UTC+1) in summer, same winter timezone as London.',
    overview: 'Lisbon is the capital of Portugal and the westernmost capital city in mainland Europe, sitting on the Atlantic coast. Unlike most of continental Europe, it runs on Western European Time (WET, UTC+0) in winter and Western European Summer Time (WEST, UTC+1) in summer — the same schedule as London, so the two cities are always exactly in sync. This makes Lisbon a straightforward addition to any UK-based meeting schedule, unlike most of the rest of the EU which sits an hour ahead.',
    faqs: [
      { q: 'What time zone is Lisbon in?', a: 'Lisbon uses WET (UTC+0) in winter and WEST (UTC+1) in summer, the same schedule as London.' },
      { q: 'Is Lisbon time the same as London time?', a: 'Yes. Both cities switch to daylight saving on the same dates, so there is never a time difference between them.' },
      { q: 'What is the time difference between Lisbon and Madrid?', a: 'Madrid (CET/CEST) is always 1 hour ahead of Lisbon.' },
      { q: 'What is the time difference between Lisbon and New York?', a: 'Lisbon is 5 hours ahead of New York for most of the year, in both winter (WET vs EST) and summer (WEST vs EDT). For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 4 hours.' },
    ],
    relatedCities: ['london', 'madrid', 'paris', 'casablanca', 'amsterdam', 'dubai'],
    relatedTimezones: ['gmt', 'cet'],
  },

  'athens': {
    name: 'Athens', country: 'Greece', countryCode: 'GR', region: 'Europe',
    timezone: 'Europe/Athens',
    tzName: 'Eastern European Time', tzAbbr: 'EET/EEST',
    lat: 37.9838, lon: 23.7275, geoRegion: 'GR-I',
    currency: 'EUR', callingCode: '+30',
    heroDescription: 'Athens uses EET (UTC+2) in winter and EEST (UTC+3) in summer, 2 hours ahead of London in winter.',
    overview: 'Athens is the capital of Greece and one of the oldest continuously inhabited cities in the world, with a documented history stretching back over 3,000 years. It runs on Eastern European Time (EET, UTC+2) in winter and Eastern European Summer Time (EEST, UTC+3) in summer, placing it 2 hours ahead of London year-round. Athens matches Istanbul and Moscow (both UTC+3) only during summer, when Athens is on EEST; in winter Athens is 1 hour behind both. This makes it a useful reference point for scheduling across Southeastern Europe and the eastern Mediterranean.',
    faqs: [
      { q: 'What time zone is Athens in?', a: 'Athens uses EET (UTC+2) in winter and EEST (UTC+3) in summer.' },
      { q: 'What is the time difference between Athens and London?', a: 'Athens is always 2 hours ahead of London, since both regions shift for daylight saving on the same dates.' },
      { q: 'Is Athens time the same as Istanbul?', a: 'Yes, both cities use the same offset year-round.' },
      { q: 'What is the time difference between Athens and Dubai?', a: 'Dubai (UTC+4, no DST) is 2 hours ahead of Athens in winter and 1 hour ahead in summer.' },
    ],
    relatedCities: ['istanbul', 'dubai', 'rome', 'paris', 'london'],
    relatedTimezones: ['eet', 'cet', 'gmt'],
  },

  'warsaw': {
    name: 'Warsaw', country: 'Poland', countryCode: 'PL', region: 'Europe',
    timezone: 'Europe/Warsaw',
    tzName: 'Central European Time', tzAbbr: 'CET/CEST',
    lat: 52.2297, lon: 21.0122, geoRegion: 'PL-MZ',
    currency: 'PLN', callingCode: '+48',
    heroDescription: 'Warsaw uses CET (UTC+1) in winter and CEST (UTC+2) in summer. Central Europe\'s largest city.',
    overview: 'Warsaw is the capital and largest city of Poland, and Central Europe\'s biggest metropolitan economy outside Germany. It runs on Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer, the same zone as Berlin, Paris, and Madrid. Warsaw\'s business hours line up closely with the rest of continental Europe, making it a straightforward addition to any Western European meeting schedule.',
    faqs: [
      { q: 'What time zone is Warsaw in?', a: 'Warsaw uses CET (UTC+1) in winter and CEST (UTC+2) in summer.' },
      { q: 'What is the time difference between Warsaw and London?', a: 'Warsaw is always 1 hour ahead of London, since both regions shift for daylight saving on the same dates.' },
      { q: 'Is Warsaw time the same as Berlin?', a: 'Yes, both cities use CET/CEST year-round.' },
      { q: 'What is the time difference between Warsaw and Moscow?', a: 'Moscow (UTC+3, no DST) is 2 hours ahead of Warsaw in winter and 1 hour ahead in summer.' },
    ],
    relatedCities: ['berlin', 'london', 'vienna', 'amsterdam', 'istanbul', 'moscow'],
    relatedTimezones: ['cet', 'eet', 'gmt'],
  },

  'prague': {
    name: 'Prague', country: 'Czech Republic', countryCode: 'CZ', region: 'Europe',
    timezone: 'Europe/Prague',
    tzName: 'Central European Time', tzAbbr: 'CET/CEST',
    lat: 50.0755, lon: 14.4378, geoRegion: 'CZ-PR',
    currency: 'CZK', callingCode: '+420',
    heroDescription: 'Prague uses CET (UTC+1) in winter and CEST (UTC+2) in summer. Major European tourism and tech hub.',
    overview: 'Prague is the capital of the Czech Republic and a major European centre for technology, manufacturing, and tourism. It runs on Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer, the same zone as Berlin, Vienna, and Paris. Prague\'s alignment with the rest of Central Europe makes it a convenient location for coordinating meetings across most of the continent without any offset adjustment.',
    faqs: [
      { q: 'What time zone is Prague in?', a: 'Prague uses CET (UTC+1) in winter and CEST (UTC+2) in summer.' },
      { q: 'Is Prague time the same as Berlin?', a: 'Yes, both cities use CET/CEST and switch on the same dates.' },
      { q: 'What is the time difference between Prague and London?', a: 'Prague is always 1 hour ahead of London.' },
      { q: 'What is the time difference between Prague and New York?', a: 'Prague is 6 hours ahead of New York for most of the year, in both winter and summer, because both cities move their clocks by one hour. For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 5 hours.' },
    ],
    relatedCities: ['berlin', 'vienna', 'london', 'paris', 'amsterdam'],
    relatedTimezones: ['cet', 'gmt'],
  },

  'budapest': {
    name: 'Budapest', country: 'Hungary', countryCode: 'HU', region: 'Europe',
    timezone: 'Europe/Budapest',
    tzName: 'Central European Time', tzAbbr: 'CET/CEST',
    lat: 47.4979, lon: 19.0402, geoRegion: 'HU-BU',
    currency: 'HUF', callingCode: '+36',
    heroDescription: 'Budapest uses CET (UTC+1) in winter and CEST (UTC+2) in summer.',
    overview: 'Budapest is the capital of Hungary, formed in 1873 from the unification of Buda, Óbuda, and Pest along the Danube River. It runs on Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer, aligning with most of Central Europe including Berlin, Vienna, and Warsaw. As a growing hub for manufacturing and shared services, Budapest\'s business hours line up closely with Western Europe, making it easy to coordinate across the region.',
    faqs: [
      { q: 'What time zone is Budapest in?', a: 'Budapest uses CET (UTC+1) in winter and CEST (UTC+2) in summer.' },
      { q: 'Is Budapest time the same as Vienna?', a: 'Yes, both cities use CET/CEST year-round.' },
      { q: 'What is the time difference between Budapest and London?', a: 'Budapest is always 1 hour ahead of London, since both regions shift for daylight saving on the same dates.' },
      { q: 'What is the time difference between Budapest and New York?', a: 'Budapest is 6 hours ahead of New York for most of the year, in both winter and summer, because both cities move their clocks by one hour. For a few weeks in March and late October, when the US and Europe change clocks on different dates, the gap briefly narrows to 5 hours.' },
    ],
    relatedCities: ['vienna', 'berlin', 'warsaw', 'istanbul', 'london'],
    relatedTimezones: ['cet', 'eet'],
  },

  'tehran': {
    name: 'Tehran', country: 'Iran', countryCode: 'IR', region: 'Middle East',
    timezone: 'Asia/Tehran',
    tzName: 'Iran Standard Time', tzAbbr: 'IRST',
    lat: 35.6892, lon: 51.3890, geoRegion: 'IR-23',
    currency: 'IRR', callingCode: '+98',
    heroDescription: 'Tehran uses Iran Standard Time (IRST, UTC+3:30) throughout the year. Iran abolished daylight saving in 2022.',
    overview: 'Tehran is the capital of Iran and one of the largest cities in the Middle East, using one of the world\'s few 30-minute UTC offsets. Iran abolished daylight saving time in 2022, so Tehran remains on IRST (UTC+3:30) throughout the year. Because this offset differs from neighbouring Gulf states that use whole-hour zones, scheduling calls with Tehran requires extra care.',
    faqs: [
      { q: 'What time zone is Tehran in?', a: 'Tehran uses IRST (UTC+3:30) throughout the year.' },
      { q: 'What is the time difference between Tehran and Dubai?', a: 'Tehran is 30 minutes behind Dubai (UTC+4) throughout the year.' },
      { q: 'Why does Iran use a 30-minute offset?', a: 'Iran Standard Time is set at UTC+3:30 rather than a whole-hour offset, a choice tied to the country\'s geographic longitude and historical solar time conventions.' },
      { q: 'What is the time difference between Tehran and London?', a: 'Tehran is 3 hours 30 minutes ahead of London in winter and 2 hours 30 minutes ahead when London observes British Summer Time.' },
    ],
    relatedCities: ['dubai', 'riyadh', 'istanbul', 'mumbai', 'london'],
    relatedTimezones: ['gst', 'ast'],
  },

  'jakarta': {
    name: 'Jakarta', country: 'Indonesia', countryCode: 'ID', region: 'Asia',
    timezone: 'Asia/Jakarta',
    tzName: 'Western Indonesia Time', tzAbbr: 'WIB',
    lat: -6.2088, lon: 106.8456, geoRegion: 'ID-JK',
    currency: 'IDR', callingCode: '+62',
    heroDescription: 'Jakarta uses Western Indonesia Time (WIB, UTC+7) year-round.',
    overview: 'Jakarta is the capital of Indonesia and the anchor of one of Southeast Asia\'s largest metropolitan economies, with a metro-area population exceeding 30 million. It runs on Western Indonesia Time (WIB, UTC+7) year-round with no daylight saving, the same offset as Bangkok and Hanoi. Jakarta\'s business day overlaps closely with Singapore and Bangkok in the morning, and stretches into early European hours by late afternoon.',
    faqs: [
      { q: 'What time zone is Jakarta in?', a: 'Jakarta uses Western Indonesia Time (WIB), which is UTC+7 year-round with no daylight saving.' },
      { q: 'What is the time difference between Jakarta and Singapore?', a: 'Singapore (UTC+8) is 1 hour ahead of Jakarta year-round.' },
      { q: 'Is Jakarta time the same as Bangkok?', a: 'Yes, both cities use UTC+7 year-round.' },
      { q: 'What is the time difference between Jakarta and London?', a: 'Jakarta is 7 hours ahead of London in winter (GMT) and 6 hours ahead in summer (BST).' },
    ],
    relatedCities: ['singapore', 'bangkok', 'kuala-lumpur', 'sydney', 'tokyo'],
    relatedTimezones: ['sgt', 'ict'],
  },

  'manila': {
    name: 'Manila', country: 'Philippines', countryCode: 'PH', region: 'Asia',
    timezone: 'Asia/Manila',
    tzName: 'Philippine Standard Time', tzAbbr: 'PST',
    lat: 14.5995, lon: 120.9842, geoRegion: 'PH-00',
    currency: 'PHP', callingCode: '+63',
    heroDescription: 'Manila uses Philippine Standard Time (PST, UTC+8) year-round.',
    overview: 'Manila is the capital of the Philippines and the centre of the country\'s business process outsourcing and finance industries. It runs on Philippine Standard Time (PST, UTC+8) year-round with no daylight saving, the same offset as Singapore and Hong Kong. Manila\'s large outsourcing sector often works overnight shifts aligned with U.S. business hours, making it one of the few Asian cities with a substantial workforce actively scheduled around North American time zones.',
    faqs: [
      { q: 'What time zone is Manila in?', a: 'Manila uses Philippine Standard Time (PST), which is UTC+8 year-round with no daylight saving.' },
      { q: 'What is Philippine time right now?', a: 'The Philippines uses Philippine Standard Time (UTC+8) year-round. The live Manila clock at the top of this page shows the current Philippine time.' },
      { q: 'What time is it in the Philippines?', a: 'The Philippines uses one time zone, Philippine Standard Time (UTC+8), and does not observe daylight saving time. Check the live Manila clock above for the current time.' },
      { q: 'Is Manila time the same as Singapore?', a: 'Yes, both cities use UTC+8 year-round.' },
      { q: 'What is the time difference between Manila and New York?', a: 'Manila is 13 hours ahead of New York in winter (EST) and 12 hours ahead in summer (EDT).' },
      { q: 'Why do many Manila call centers work overnight?', a: 'The Philippines\' large outsourcing industry often schedules shifts to overlap with U.S. business hours, which fall overnight in Manila.' },
    ],
    relatedCities: ['singapore', 'hong-kong', 'tokyo', 'sydney', 'bangkok', 'jakarta'],
    relatedTimezones: ['sgt', 'jst'],
  },

  'dhaka': {
    name: 'Dhaka', country: 'Bangladesh', countryCode: 'BD', region: 'Asia',
    timezone: 'Asia/Dhaka',
    tzName: 'Bangladesh Standard Time', tzAbbr: 'BST',
    lat: 23.8103, lon: 90.4125, geoRegion: 'BD-C',
    currency: 'BDT', callingCode: '+880',
    heroDescription: 'Dhaka uses Bangladesh Standard Time (BST, UTC+6) year-round.',
    overview: 'Dhaka is the capital of Bangladesh and one of the most densely populated major cities in the world, with a metro-area population exceeding 20 million. It runs on Bangladesh Standard Time (BST, UTC+6) year-round with no daylight saving, sitting 30 minutes ahead of India\'s IST offset. This half-hour gap to its much larger neighbour is a frequent source of scheduling confusion, so it\'s worth double-checking the offset when planning calls between Dhaka and Indian cities.',
    faqs: [
      { q: 'What time zone is Dhaka in?', a: 'Dhaka uses Bangladesh Standard Time (BST), which is UTC+6 year-round with no daylight saving.' },
      { q: 'What is the time difference between Dhaka and India?', a: 'Dhaka is 30 minutes ahead of India Standard Time (IST, UTC+5:30).' },
      { q: 'What is the time difference between Dhaka and Dubai?', a: 'Dhaka is 2 hours ahead of Dubai (UTC+4) year-round.' },
      { q: 'What is the time difference between Dhaka and Singapore?', a: 'Singapore (UTC+8) is 2 hours ahead of Dhaka year-round.' },
    ],
    relatedCities: ['mumbai', 'delhi', 'singapore', 'bangkok', 'dubai'],
    relatedTimezones: ['ist'],
  },

  'colombo': {
    name: 'Colombo', country: 'Sri Lanka', countryCode: 'LK', region: 'Asia',
    timezone: 'Asia/Colombo',
    tzName: 'India Standard Time', tzAbbr: 'IST',
    lat: 6.9271, lon: 79.8612, geoRegion: 'LK-1',
    currency: 'LKR', callingCode: '+94',
    heroDescription: 'Colombo uses UTC+5:30 year-round — same offset as India.',
    overview: 'Colombo is the commercial capital of Sri Lanka and the country\'s main port and financial centre, even though the official capital sits in nearby Sri Jayawardenepura Kotte. It runs on UTC+5:30 year-round with no daylight saving — the same half-hour offset used across India — which keeps it perfectly synchronized with Mumbai, Delhi, and Chennai for business and travel purposes. This shared offset makes Colombo a natural extension of South Asian business hours.',
    faqs: [
      { q: 'What time zone is Colombo in?', a: 'Colombo uses UTC+5:30 year-round, the same offset as India, with no daylight saving.' },
      { q: 'Is Colombo time the same as India?', a: 'Yes, Colombo and all of India share the UTC+5:30 offset.' },
      { q: 'What is the time difference between Colombo and Dubai?', a: 'Colombo is 1 hour 30 minutes ahead of Dubai (UTC+4) year-round.' },
      { q: 'What is the time difference between Colombo and Singapore?', a: 'Singapore (UTC+8) is 2 hours 30 minutes ahead of Colombo.' },
    ],
    relatedCities: ['mumbai', 'delhi', 'dubai', 'singapore', 'bangkok'],
    relatedTimezones: ['ist', 'gst'],
  },

  'kathmandu': {
    name: 'Kathmandu', country: 'Nepal', countryCode: 'NP', region: 'Asia',
    timezone: 'Asia/Kathmandu',
    tzName: 'Nepal Standard Time', tzAbbr: 'NPT',
    lat: 27.7172, lon: 85.3240, geoRegion: 'NP-BA',
    currency: 'NPR', callingCode: '+977',
    heroDescription: 'Kathmandu uses Nepal Standard Time (NPT, UTC+5:45) — a rare 45-minute offset.',
    overview: 'Kathmandu is the capital of Nepal, nestled in a valley in the Himalayas, and uses one of the most unusual UTC offsets of any capital city in the world. It runs on Nepal Standard Time (NPT, UTC+5:45) year-round — a 45-minute offset chosen partly to give Nepal a distinct national time from neighbouring India. Because so few places use quarter-hour increments, calculating Kathmandu\'s time difference to other cities requires more care than a typical whole- or half-hour zone.',
    faqs: [
      { q: 'What time zone is Kathmandu in?', a: 'Kathmandu uses Nepal Standard Time (NPT), which is UTC+5:45 year-round.' },
      { q: 'Why does Nepal use a 45-minute offset?', a: 'The 45-minute offset was adopted partly to give Nepal a distinct national time zone from India, which uses UTC+5:30.' },
      { q: 'What is the time difference between Kathmandu and India?', a: 'Kathmandu is 15 minutes ahead of India Standard Time (IST, UTC+5:30).' },
      { q: 'What is the time difference between Kathmandu and Dubai?', a: 'Kathmandu is 1 hour 45 minutes ahead of Dubai (UTC+4) year-round.' },
    ],
    relatedCities: ['delhi', 'mumbai', 'dubai', 'singapore', 'bangkok'],
    relatedTimezones: ['ist'],
  },

  'lagos': {
    name: 'Lagos', country: 'Nigeria', countryCode: 'NG', region: 'Africa',
    timezone: 'Africa/Lagos',
    tzName: 'West Africa Time', tzAbbr: 'WAT',
    lat: 6.5244, lon: 3.3792, geoRegion: 'NG-LA',
    currency: 'NGN', callingCode: '+234',
    heroDescription: 'Lagos uses West Africa Time (WAT, UTC+1) year-round.',
    overview: 'Lagos is Nigeria\'s commercial capital and, by population, the largest city in Africa, serving as the country\'s main financial and technology hub. It runs on West Africa Time (WAT, UTC+1) year-round with no daylight saving, keeping its offset simple and constant. Lagos sits close to London\'s time zone, differing by only an hour in winter and matching it exactly in summer, which makes it relatively easy for European businesses to coordinate with West African partners.',
    faqs: [
      { q: 'What time zone is Lagos in?', a: 'Lagos uses West Africa Time (WAT), which is UTC+1 year-round with no daylight saving.' },
      { q: 'What is the time difference between Lagos and London?', a: 'Lagos is 1 hour ahead of London in winter (GMT) and the same time in summer (BST).' },
      { q: 'What is the time difference between Lagos and New York?', a: 'Lagos is 6 hours ahead of New York in winter (EST) and 5 hours ahead in summer (EDT).' },
      { q: 'Is Lagos time the same as Casablanca?', a: 'Not always. Lagos stays on UTC+1, while Casablanca observes either UTC+0 or UTC+1 depending on the Moroccan rules in effect, so Lagos is level with Casablanca or 1 hour ahead of Casablanca.' },
    ],
    relatedCities: ['cairo', 'nairobi', 'johannesburg', 'london', 'dubai'],
    relatedTimezones: ['gmt'],
  },

  'accra': {
    name: 'Accra', country: 'Ghana', countryCode: 'GH', region: 'Africa',
    timezone: 'Africa/Accra',
    tzName: 'Greenwich Mean Time', tzAbbr: 'GMT',
    lat: 5.6037, lon: -0.1870, geoRegion: 'GH-AA',
    currency: 'GHS', callingCode: '+233',
    heroDescription: 'Accra uses GMT (UTC+0) year-round with no DST.',
    overview: 'Accra is the capital of Ghana and a fast-growing commercial hub on West Africa\'s Atlantic coast. It runs on Greenwich Mean Time (GMT, UTC+0) year-round, with no daylight saving adjustments at any point in the year. Because it stays permanently on UTC+0, Accra shares its exact time with London for roughly half the year and is 1 hour behind London during British Summer Time, making the offset easy to track for European partners.',
    faqs: [
      { q: 'What time zone is Accra in?', a: 'Accra uses Greenwich Mean Time (GMT), which is UTC+0 year-round with no daylight saving.' },
      { q: 'Is Accra time the same as London?', a: 'Yes in winter, when London is also on GMT. In summer, London moves to BST (UTC+1) and is 1 hour ahead of Accra.' },
      { q: 'What is the time difference between Accra and New York?', a: 'Accra is 5 hours ahead of New York in winter (EST) and 4 hours ahead in summer (EDT).' },
      { q: 'What are standard business hours in Accra?', a: 'Most offices in Accra operate Monday to Friday, 8:00 AM to 5:00 PM GMT.' },
    ],
    relatedCities: ['lagos', 'cairo', 'london', 'nairobi', 'johannesburg'],
    relatedTimezones: ['gmt'],
  },

  'addis-ababa': {
    name: 'Addis Ababa', country: 'Ethiopia', countryCode: 'ET', region: 'Africa',
    timezone: 'Africa/Addis_Ababa',
    tzName: 'East Africa Time', tzAbbr: 'EAT',
    lat: 9.0320, lon: 38.7469, geoRegion: 'ET-AA',
    currency: 'ETB', callingCode: '+251',
    heroDescription: 'Addis Ababa uses East Africa Time (EAT, UTC+3) year-round, seat of the African Union.',
    overview: 'Addis Ababa is the capital of Ethiopia and the diplomatic capital of Africa, serving as headquarters for the African Union and numerous international organizations. It runs on East Africa Time (EAT, UTC+3) year-round with no daylight saving, the same offset used by Nairobi, Riyadh, and Moscow. Its position squarely between European and South Asian time zones makes it a practical midpoint for scheduling calls between those regions.',
    faqs: [
      { q: 'What time zone is Addis Ababa in?', a: 'Addis Ababa uses East Africa Time (EAT), which is UTC+3 year-round with no daylight saving.' },
      { q: 'What is the time difference between Addis Ababa and Dubai?', a: 'Addis Ababa is 1 hour behind Dubai (UTC+4) year-round.' },
      { q: 'Is Addis Ababa time the same as Nairobi?', a: 'Yes, both cities use East Africa Time (UTC+3).' },
      { q: 'What is the time difference between Addis Ababa and London?', a: 'Addis Ababa is 3 hours ahead of London in winter (GMT) and 2 hours ahead in summer (BST).' },
    ],
    relatedCities: ['nairobi', 'cairo', 'riyadh', 'dubai', 'london', 'accra'],
    relatedTimezones: ['ast', 'gst'],
  },

  'casablanca': {
    name: 'Casablanca', country: 'Morocco', countryCode: 'MA', region: 'Africa',
    timezone: 'Africa/Casablanca',
    tzName: 'Western European Time', tzAbbr: 'WET',
    lat: 33.5731, lon: -7.5898, geoRegion: 'MA-CAS',
    currency: 'MAD', callingCode: '+212',
    heroDescription: 'Casablanca observes UTC+0 or UTC+1 depending on the Moroccan rules in effect. Check the live clock for the offset today.',
    overview: 'Casablanca is Morocco\'s largest city and its main economic and financial centre, home to the Casablanca Stock Exchange. Morocco\'s clock rules have changed more than once in recent years: older schedules kept Casablanca on UTC+1 for most of the year, reverting to UTC+0 around Ramadan, while the newest time zone rules keep Casablanca on UTC+0 throughout the year. Depending on the rules in effect, Casablanca is level with London in summer or 1 hour behind London in summer, and Casablanca is 3 to 4 hours behind Dubai. Because governments can change these rules, check the live clock on this page for the offset in effect today.',
    faqs: [
      { q: 'What time zone is Casablanca in?', a: 'Casablanca observes Western European Time (UTC+0) or UTC+1 depending on the Moroccan rules in effect. The newest time zone rules keep it on UTC+0 throughout the year; older schedules used UTC+1 outside Ramadan. The live clock above shows the offset in effect today.' },
      { q: 'Does Casablanca change its clocks for daylight saving time or Ramadan?', a: 'It depends on the rules in effect. Older Moroccan schedules kept Casablanca on UTC+1 for most of the year, reverting to UTC+0 around Ramadan; the newest time zone rules keep it on UTC+0 throughout the year. Check the live clock for today\'s offset.' },
      { q: 'Is Casablanca time the same as London?', a: 'Sometimes. In summer London is on BST (UTC+1), so London is 1 hour ahead of Casablanca or level with it, depending on whether Morocco is observing UTC+0 or UTC+1.' },
      { q: 'What is the time difference between Casablanca and Dubai?', a: 'Dubai stays on UTC+4, while Casablanca observes UTC+0 or UTC+1 depending on the Moroccan rules in effect, so Casablanca is 3 to 4 hours behind Dubai.' },
    ],
    relatedCities: ['lisbon', 'madrid', 'london', 'paris', 'cairo', 'lagos'],
    relatedTimezones: ['gmt', 'wet', 'cet'],
  },

  'sao-paulo': {
    name: 'São Paulo', country: 'Brazil', countryCode: 'BR', region: 'Americas',
    timezone: 'America/Sao_Paulo',
    tzName: 'Brasília Time', tzAbbr: 'BRT',
    lat: -23.5505, lon: -46.6333, geoRegion: 'BR-SP',
    currency: 'BRL', callingCode: '+55',
    heroDescription: 'São Paulo uses Brasília Time (BRT, UTC−3) year-round since Brazil abolished DST in 2019.',
    overview: 'São Paulo is Brazil\'s largest city and the financial capital of Latin America, home to the B3 stock exchange and the regional headquarters of many multinational companies. It runs on Brasília Time (BRT, UTC−3) year-round; Brazil abolished daylight saving time nationwide in 2019, so the offset is now fixed all year. This stability makes São Paulo predictable to schedule around, sitting comfortably between North American afternoons and the start of the European business day.',
    faqs: [
      { q: 'What time zone is São Paulo in?', a: 'São Paulo uses Brasília Time (BRT), which is UTC−3 year-round since Brazil ended daylight saving time in 2019.' },
      { q: 'What is the time difference between São Paulo and New York?', a: 'São Paulo (UTC−3, no DST) is 2 hours ahead of New York when New York is on EST (UTC−5) and 1 hour ahead when New York is on EDT (UTC−4).' },
      { q: 'What is the time difference between São Paulo and London?', a: 'São Paulo (UTC−3, no DST) is 3 hours behind London when London is on GMT and 4 hours behind when London is on BST (UTC+1).' },
      { q: 'Is São Paulo time the same as Buenos Aires?', a: 'Yes, both cities use UTC−3 year-round with no daylight saving.' },
    ],
    relatedCities: ['buenos-aires', 'new-york', 'london', 'lisbon', 'madrid'],
    relatedTimezones: ['est', 'gmt'],
  },

  'buenos-aires': {
    name: 'Buenos Aires', country: 'Argentina', countryCode: 'AR', region: 'Americas',
    timezone: 'America/Argentina/Buenos_Aires',
    tzName: 'Argentina Time', tzAbbr: 'ART',
    lat: -34.6037, lon: -58.3816, geoRegion: 'AR-C',
    currency: 'ARS', callingCode: '+54',
    heroDescription: 'Buenos Aires uses Argentina Time (ART, UTC−3) year-round since 1999.',
    overview: 'Buenos Aires is the capital of Argentina and one of the largest metropolitan areas in South America. It runs on Argentina Time (ART, UTC−3) year-round; Argentina stopped observing daylight saving time in 2009, so the offset never changes. This fixed schedule makes Buenos Aires simple to plan around: it stays 1 to 2 hours ahead of U.S. East Coast time depending on the season, and its business day overlaps comfortably with both North American mornings and European afternoons.',
    faqs: [
      { q: 'What time zone is Buenos Aires in?', a: 'Buenos Aires uses Argentina Time (ART), which is UTC−3 year-round with no daylight saving changes.' },
      { q: 'Is Buenos Aires time the same as São Paulo?', a: 'Yes, both cities use UTC−3 year-round since Brazil also abolished daylight saving time.' },
      { q: 'What is the time difference between Buenos Aires and New York?', a: 'Buenos Aires (UTC−3, no DST) is 2 hours ahead of New York when New York is on EST (UTC−5) and 1 hour ahead when New York is on EDT (UTC−4).' },
      { q: 'What is the time difference between Buenos Aires and London?', a: 'Buenos Aires (UTC−3, no DST) is 3 hours behind London when London is on GMT and 4 hours behind when London is on BST (UTC+1).' },
    ],
    relatedCities: ['sao-paulo', 'new-york', 'london', 'madrid', 'mexico-city', 'lima'],
    relatedTimezones: ['est'],
  },

  'mexico-city': {
    name: 'Mexico City', country: 'Mexico', countryCode: 'MX', region: 'Americas',
    timezone: 'America/Mexico_City',
    tzName: 'Central Standard Time', tzAbbr: 'CST',
    lat: 19.4326, lon: -99.1332, geoRegion: 'MX-CMX',
    currency: 'MXN', callingCode: '+52',
    heroDescription: 'Mexico City uses Central Standard Time (CST, UTC−6) throughout the year.',
    overview: 'Mexico City is the capital of Mexico and one of the largest metropolitan areas in the world, with over 21 million people in its greater urban area. Mexico abolished daylight saving time in most of the country in 2022, so Mexico City remains on Central Standard Time (CST, UTC−6) throughout the year. As the political, financial, and cultural center of Mexico, it connects Latin American business hours with North American and European markets.',
    faqs: [
      { q: 'What time zone is Mexico City in?', a: 'Mexico City uses Central Standard Time (CST, UTC−6) throughout the year.' },
      { q: 'What is the time difference between Mexico City and New York?', a: 'New York is 1 hour ahead of Mexico City in winter and 2 hours ahead when New York observes daylight saving time.' },
      { q: 'Is Mexico City time the same as Chicago?', a: 'Only in winter. Mexico City stays on CST (UTC−6) year-round, while Chicago moves to CDT (UTC−5) in summer, putting Chicago 1 hour ahead of Mexico City then.' },
      { q: 'What are standard business hours in Mexico City?', a: 'Most offices operate Monday to Friday, 9:00 AM to 6:00 PM CST/CDT, often with a longer midday break than in the U.S.' },
    ],
    relatedCities: ['new-york', 'los-angeles', 'chicago', 'toronto', 'sao-paulo'],
    relatedTimezones: ['cst', 'est', 'pst'],
  },

  'bogota': {
    name: 'Bogotá', country: 'Colombia', countryCode: 'CO', region: 'Americas',
    timezone: 'America/Bogota',
    tzName: 'Colombia Time', tzAbbr: 'COT',
    lat: 4.7110, lon: -74.0721, geoRegion: 'CO-DC',
    currency: 'COP', callingCode: '+57',
    heroDescription: 'Bogotá uses Colombia Time (COT, UTC−5) year-round.',
    overview: 'Bogotá is the capital of Colombia and one of the largest cities in South America, sitting at over 2,600 meters above sea level in the Andes. It runs on Colombia Time (COT, UTC−5) year-round with no daylight saving adjustments, making its offset to other regions completely predictable. As a growing tech and finance hub for the Andean region, Bogotá aligns closely with U.S. Eastern Time in winter, which makes coordinating with New York, Toronto, and Miami straightforward for most of the year.',
    faqs: [
      { q: 'What time zone is Bogotá in?', a: 'Bogotá uses Colombia Time (COT), which is UTC−5 year-round. Colombia does not observe daylight saving time.' },
      { q: 'What is the current time in Colombia?', a: 'Colombia uses Colombia Time (COT, UTC−5) year-round with no daylight saving. The live Bogotá clock at the top of this page shows the current time in Colombia.' },
      { q: 'Is Bogotá the same time as New York?', a: 'Bogotá matches New York time (EST, UTC−5) in winter. In summer, when New York shifts to EDT (UTC−4), New York is 1 hour ahead of Bogotá.' },
      { q: 'What is the time difference between Bogotá and London?', a: 'Bogotá (UTC−5) is 5 hours behind London in winter (GMT) and 6 hours behind in summer (BST).' },
      { q: 'What are typical business hours in Bogotá?', a: 'Most Colombian businesses operate Monday to Friday, 8:00 AM to 6:00 PM COT, often with a midday break.' },
    ],
    relatedCities: ['new-york', 'mexico-city', 'sao-paulo', 'buenos-aires', 'san-jose'],
    relatedTimezones: ['est', 'cst'],
  },

  'san-jose': {
    name: 'San José', country: 'Costa Rica', countryCode: 'CR', region: 'Americas',
    timezone: 'America/Costa_Rica',
    tzName: 'Central Standard Time', tzAbbr: 'CST',
    lat: 9.9281, lon: -84.0907, geoRegion: 'CR-SJ',
    currency: 'CRC', callingCode: '+506',
    heroDescription: 'San José uses Costa Rica Time (UTC−6) year-round with no daylight saving time.',
    overview: 'San José is the capital and largest city of Costa Rica. The country uses one time zone, Costa Rica Time (UTC−6), year-round and does not observe daylight saving time. San José is one hour behind Bogotá and aligns with Central Standard Time during the North American winter, although US Central Time shifts seasonally. This steady schedule can simplify travel planning and cross-border calls with nearby countries.',
    faqs: [
      { q: 'What time zone is San José, Costa Rica in?', a: 'San José uses Costa Rica Time at UTC−6 year-round. Costa Rica does not observe daylight saving time.' },
      { q: 'What is Costa Rica time right now?', a: 'The live clock at the top of this page shows the current time in San José, Costa Rica. Costa Rica uses UTC−6 throughout the year.' },
      { q: 'Does Costa Rica change its clocks?', a: 'No. Costa Rica does not observe daylight saving time, so clocks remain at UTC−6 throughout the year.' },
      { q: 'Is Costa Rica time the same as Central Time?', a: 'Costa Rica stays at UTC−6 year-round. US Central Time may be UTC−5 during daylight saving time, so the two can differ seasonally.' },
      { q: 'What is the time difference between Costa Rica and Colombia?', a: 'Costa Rica (UTC−6) is one hour behind Colombia (UTC−5) throughout the year.' },
    ],
    relatedCities: ['bogota', 'miami', 'mexico-city', 'lima'],
    relatedTimezones: ['cst', 'est'],
  },

  'lima': {
    name: 'Lima', country: 'Peru', countryCode: 'PE', region: 'Americas',
    timezone: 'America/Lima',
    tzName: 'Peru Time', tzAbbr: 'PET',
    lat: -12.0464, lon: -77.0428, geoRegion: 'PE-LIM',
    currency: 'PEN', callingCode: '+51',
    heroDescription: 'Lima uses Peru Time (PET, UTC−5) year-round.',
    overview: 'Lima is the capital of Peru and home to nearly a third of the country\'s population, sitting on the Pacific coast of South America. It runs on Peru Time (PET, UTC−5) year-round with no daylight saving, matching the winter offset of New York, Toronto, and Bogotá. Because Peru never shifts its clocks, the time difference between Lima and Northern Hemisphere cities changes seasonally only because those other cities move, not because Lima does.',
    faqs: [
      { q: 'What time zone is Lima in?', a: 'Lima uses Peru Time (PET), which is UTC−5 year-round with no daylight saving.' },
      { q: 'What is the time difference between Lima and New York?', a: 'Lima matches New York in winter (EST, UTC−5) and is 1 hour behind in summer when New York shifts to EDT.' },
      { q: 'What is the time difference between Lima and London?', a: 'Lima is 5 hours behind London in winter (GMT) and 6 hours behind in summer (BST).' },
      { q: 'Is Lima time the same as Bogotá?', a: 'Yes, both Lima and Bogotá use UTC−5 year-round.' },
    ],
    relatedCities: ['bogota', 'sao-paulo', 'buenos-aires', 'new-york'],
    relatedTimezones: ['est', 'cst'],
  },

  'miami': {
    name: 'Miami', country: 'United States', countryCode: 'US', region: 'Americas',
    timezone: 'America/New_York',
    tzName: 'Eastern Time', tzAbbr: 'EST/EDT',
    lat: 25.7617, lon: -80.1918, geoRegion: 'US-FL',
    currency: 'USD', callingCode: '+1',
    heroDescription: 'Miami uses Eastern Time, same as New York. "Gateway to the Americas."',
    overview: 'Miami is Florida\'s largest metropolitan area and a major gateway for trade and finance between the United States and Latin America. It runs on Eastern Time — EST (UTC−5) in winter and EDT (UTC−4) in summer — the same zone as New York and Toronto. Miami\'s bilingual business culture and its overlap with both U.S. and Latin American working hours have made it a preferred regional headquarters location for companies operating across the Americas.',
    faqs: [
      { q: 'What time zone is Miami in?', a: 'Miami uses Eastern Time — EST (UTC−5) in winter and EDT (UTC−4) in summer.' },
      { q: 'Is Miami the same time as New York?', a: 'Yes, both cities are always in the same time zone.' },
      { q: 'What is the time difference between Miami and Bogotá?', a: 'Miami is level with Bogotá in winter (both UTC−5) and 1 hour ahead in summer when Miami shifts to EDT.' },
      { q: 'What is the time difference between Miami and São Paulo?', a: 'São Paulo (UTC−3, no DST) is 2 hours ahead of Miami when Miami is on EST (UTC−5) and 1 hour ahead when Miami is on EDT (UTC−4).' },
    ],
    relatedCities: ['new-york', 'bogota', 'sao-paulo', 'mexico-city'],
    relatedTimezones: ['est', 'cst'],
  },

  'vancouver': {
    name: 'Vancouver', country: 'Canada', countryCode: 'CA', region: 'Americas',
    timezone: 'America/Vancouver',
    tzName: 'Pacific Time', tzAbbr: 'PST/PDT',
    lat: 49.2827, lon: -123.1207, geoRegion: 'CA-BC',
    currency: 'CAD', callingCode: '+1',
    heroDescription: 'Vancouver is on Pacific Time (UTC−8 in winter, UTC−7 in summer on the traditional schedule). Check the live clock for the offset today.',
    overview: 'Vancouver is British Columbia\'s largest city and Canada\'s principal gateway to Asia-Pacific trade, sitting on the country\'s west coast. Vancouver follows Pacific Time: on the traditional schedule it alternates between PST (UTC−8) in winter and PDT (UTC−7) in summer, while the newest time zone rules keep Vancouver on UTC−7 throughout the year. Vancouver matches Los Angeles in summer; in winter Vancouver is level with Los Angeles or 1 hour ahead of Los Angeles, depending on the rules in effect. Vancouver\'s coastal position makes it a natural bridge between North American business hours and Asian markets, with its mornings overlapping East Asian evenings and its afternoons aligning with the U.S. East Coast.',
    faqs: [
      { q: 'What time zone is Vancouver in?', a: 'Vancouver is in the Pacific time zone. On the traditional schedule it alternates between PST (UTC−8) in winter and PDT (UTC−7) in summer; the newest time zone rules keep it on UTC−7 throughout the year. The live clock above shows the offset in effect today.' },
      { q: 'Does Vancouver observe daylight saving time?', a: 'It depends on the rules in effect. On the traditional schedule Vancouver alternates between PST (UTC−8) in winter and PDT (UTC−7) in summer; the newest time zone rules keep it on UTC−7 throughout the year. Check the live clock for today\'s offset.' },
      { q: 'Is Vancouver time the same as Los Angeles?', a: 'In summer, yes: both cities are on UTC−7. In winter Los Angeles is on PST (UTC−8), so Vancouver is level with Los Angeles or 1 hour ahead of Los Angeles depending on whether Vancouver is observing UTC−8 or permanent UTC−7.' },
      { q: 'What is the time difference between Vancouver and Toronto?', a: 'Vancouver is 2 to 3 hours behind Toronto in winter, depending on whether Vancouver is observing UTC−7 or UTC−8 while Toronto is on EST (UTC−5), and 3 hours behind Toronto in summer, when Toronto is on EDT (UTC−4).' },
      { q: 'What is the time difference between Vancouver and Tokyo?', a: 'Tokyo (UTC+9, no DST) is 16 to 17 hours ahead of Vancouver, depending on whether Vancouver is observing UTC−7 or UTC−8.' },
    ],
    relatedCities: ['los-angeles', 'toronto', 'new-york', 'tokyo', 'seattle'],
    relatedTimezones: ['pst', 'est'],
  },

  'auckland': {
    name: 'Auckland', country: 'New Zealand', countryCode: 'NZ', region: 'Oceania',
    timezone: 'Pacific/Auckland',
    tzName: 'New Zealand Standard Time', tzAbbr: 'NZST/NZDT',
    lat: -36.8485, lon: 174.7633, geoRegion: 'NZ-AUK',
    currency: 'NZD', callingCode: '+64',
    heroDescription: 'Auckland uses NZST (UTC+12) in winter and NZDT (UTC+13) in summer.',
    overview: 'Auckland is New Zealand\'s largest city and, thanks to its position near the International Date Line, one of the first major cities in the world to greet each new day. It runs on New Zealand Standard Time (NZST, UTC+12) in winter and New Zealand Daylight Time (NZDT, UTC+13) in summer. This far-east position means Auckland\'s business hours barely overlap with Europe and only briefly with the U.S. West Coast, so international scheduling usually needs to happen early in the Auckland morning or late in the evening.',
    faqs: [
      { q: 'What time zone is Auckland in?', a: 'Auckland uses NZST (UTC+12) in winter and NZDT (UTC+13) in summer.' },
      { q: 'Is Auckland one of the first cities to see the new year?', a: 'Yes. Along with other Pacific cities near the International Date Line, Auckland is among the earliest major cities to enter each new day and new year.' },
      { q: 'What is the time difference between Auckland and Los Angeles?', a: 'Auckland is 21 hours ahead of Los Angeles in January, when Auckland is on NZDT (UTC+13) and Los Angeles is on PST (UTC−8), and 19 hours ahead in July, when Auckland is on NZST (UTC+12) and Los Angeles is on PDT (UTC−7). The gap is 20 hours in the weeks between those clock changes.' },
      { q: 'Is Auckland time the same as Sydney?', a: 'No. Auckland is 2 hours ahead of Sydney for most of the year, though the gap can shift briefly when the two countries\' daylight saving transitions don\'t align.' },
    ],
    relatedCities: ['sydney', 'singapore', 'tokyo', 'los-angeles', 'perth'],
    relatedTimezones: ['jst'],
  },

  'melbourne': {
    name: 'Melbourne', country: 'Australia', countryCode: 'AU', region: 'Oceania',
    timezone: 'Australia/Melbourne',
    tzName: 'Australian Eastern Time', tzAbbr: 'AEST/AEDT',
    lat: -37.8136, lon: 144.9631, geoRegion: 'AU-VIC',
    currency: 'AUD', callingCode: '+61',
    heroDescription: 'Melbourne uses AEST/AEDT, same as Sydney.',
    overview: 'Melbourne is Australia\'s second-largest city and the capital of Victoria, known as the country\'s cultural and sporting capital and host of the Australian Open. It runs on Australian Eastern Standard Time (AEST, UTC+10) in winter and Australian Eastern Daylight Time (AEDT, UTC+11) in summer, the same zone as Sydney. Because Australia\'s daylight saving runs opposite to the Northern Hemisphere\'s, Melbourne\'s time difference to Europe and North America shifts noticeably between seasons.',
    faqs: [
      { q: 'What time zone is Melbourne in?', a: 'Melbourne uses AEST (UTC+10) in winter and AEDT (UTC+11) in summer.' },
      { q: 'Is Melbourne time the same as Sydney?', a: 'Yes, both cities are always in the same time zone and switch to daylight saving on the same dates.' },
      { q: 'What is the time difference between Melbourne and London?', a: 'Melbourne is 11 hours ahead of London when the UK is on GMT, narrowing to 9 hours when both regions have daylight saving active at different times of year.' },
      { q: 'Does Melbourne observe daylight saving time?', a: 'Yes. Melbourne moves clocks forward in October and back in April, opposite to the Northern Hemisphere\'s schedule.' },
    ],
    relatedCities: ['sydney', 'auckland', 'singapore', 'tokyo', 'dubai', 'perth'],
    relatedTimezones: ['jst', 'sgt'],
  },

  'perth': {
    name: 'Perth', country: 'Australia', countryCode: 'AU', region: 'Oceania',
    timezone: 'Australia/Perth',
    tzName: 'Australian Western Standard Time', tzAbbr: 'AWST',
    lat: -31.9505, lon: 115.8605, geoRegion: 'AU-WA',
    currency: 'AUD', callingCode: '+61',
    heroDescription: 'Perth uses AWST (UTC+8) year-round, same as Singapore.',
    overview: 'Perth is the capital of Western Australia and, by some measures, one of the most geographically isolated major cities in the world. It runs on Australian Western Standard Time (AWST, UTC+8) year-round; unlike Sydney and Melbourne, Western Australia does not observe daylight saving time, so Perth\'s offset never changes. This puts Perth in the same time zone as Singapore and Hong Kong, making it a convenient base for coordinating with Southeast Asia despite being on the opposite side of Australia from Sydney.',
    faqs: [
      { q: 'What time zone is Perth in?', a: 'Perth uses Australian Western Standard Time (AWST), which is UTC+8 year-round with no daylight saving.' },
      { q: 'Is Perth time the same as Singapore?', a: 'Yes, both use UTC+8 year-round.' },
      { q: 'What is the time difference between Perth and Sydney?', a: 'Sydney is 2 hours ahead of Perth in winter (AEST) and 3 hours ahead in summer (AEDT), since Perth does not observe daylight saving.' },
      { q: 'What is the time difference between Perth and London?', a: 'Perth is 8 hours ahead of London in winter (GMT) and 7 hours ahead in summer (BST).' },
    ],
    relatedCities: ['sydney', 'singapore', 'melbourne', 'dubai', 'jakarta'],
    relatedTimezones: ['sgt'],
  },

  // ── BATCH 1 (2026-11) ────────────────────────────────────────────────────

  baghdad: {
    name: "Baghdad", country: "Iraq", countryCode: "IQ", region: "Middle East",
    timezone: "Asia/Baghdad",
    tzName: "Arabia Standard Time", tzAbbr: "AST",
    lat: 33.3152, lon: 44.3661, geoRegion: "IQ-BG",
    currency: "IQD", callingCode: "+964",
    heroDescription: "Baghdad runs on Arabia Standard Time (AST, UTC+3) all year. Iraq stopped using daylight saving time in 2008, so the offset to London, Dubai and Istanbul stays predictable.",
    overview: "Baghdad is the capital and largest city of Iraq, a city of around eight million people on the Tigris River. Iraq uses Arabia Standard Time (UTC+3) permanently, one hour behind the UAE and level with Riyadh, Kuwait City and Istanbul. The working week runs Sunday to Thursday, with Friday and Saturday as the weekend, so overlap with Western offices is short: Baghdad's 9:00 AM start is only 7:00 AM in London in summer (6:00 AM in winter) and 2:00 AM in New York in summer (1:00 AM in winter). Many international calls with Baghdad are therefore placed in the Iraqi afternoon.",
    faqs: [
      { q: "What time zone is Baghdad in?", a: "Baghdad is on Arabia Standard Time (AST), UTC+3, the same as Riyadh and Kuwait City." },
      { q: "Does Iraq observe daylight saving time?", a: "No. Iraq abolished daylight saving time in 2008, so Baghdad stays at UTC+3 all year." },
      { q: "What is the time difference between Baghdad and London?", a: "Baghdad is 3 hours ahead of London in winter (GMT) and 2 hours ahead in summer (BST)." },
      { q: "What is the time difference between Baghdad and Dubai?", a: "Baghdad (UTC+3) is 1 hour behind Dubai (UTC+4) all year." },
      { q: "What is the time difference between Baghdad and New York?", a: "Baghdad is 8 hours ahead of New York in winter (EST) and 7 hours ahead in summer (EDT)." },
      { q: "What are the working days in Iraq?", a: "Most offices in Iraq work Sunday to Thursday. Friday and Saturday are the weekend." },
    ],
    relatedCities: ["kuwait-city", "riyadh", "tehran", "istanbul", "dubai"],
    relatedTimezones: ["ast", "msk", "gst"],
  },

  islamabad: {
    name: "Islamabad", country: "Pakistan", countryCode: "PK", region: "Asia",
    timezone: "Asia/Karachi",
    tzName: "Pakistan Standard Time", tzAbbr: "PKT",
    lat: 33.6844, lon: 73.0479, geoRegion: "PK-IS",
    currency: "PKR", callingCode: "+92",
    heroDescription: "Islamabad uses Pakistan Standard Time (PKT, UTC+5) year-round. It is one hour ahead of Dubai and 30 minutes behind India.",
    overview: "Islamabad is the purpose-built capital of Pakistan, set against the Margalla Hills next to Rawalpindi. It uses Pakistan Standard Time (UTC+5) with no daylight saving, the same clock as Karachi and Lahore. The federal government and diplomatic missions are based here, and Pakistan's federal offices run Monday to Friday with a shorter Friday. The half-hour gap to India Standard Time and the one-hour gap to Dubai are the most common conversions for Islamabad-based teams working with the Gulf and South Asia.",
    faqs: [
      { q: "What time zone is Islamabad in?", a: "Islamabad is in Pakistan Standard Time (PKT), UTC+5, the same as the rest of Pakistan." },
      { q: "Does Islamabad observe daylight saving time?", a: "No. Pakistan has not used daylight saving time since 2009, so Islamabad stays on UTC+5 all year." },
      { q: "Is Islamabad time the same as Karachi?", a: "Yes. The whole of Pakistan uses a single time zone, so there is no time difference between Islamabad, Karachi and Lahore." },
      { q: "What is the time difference between Islamabad and Dubai?", a: "Islamabad is 1 hour ahead of Dubai. When it is 3:00 PM in Islamabad it is 2:00 PM in Dubai." },
      { q: "What is the time difference between Islamabad and London?", a: "Islamabad is 5 hours ahead of London in winter (GMT) and 4 hours ahead in summer (BST)." },
      { q: "What is the time difference between Islamabad and New York?", a: "Islamabad is 10 hours ahead of New York in winter (EST) and 9 hours ahead in summer (EDT)." },
    ],
    relatedCities: ["lahore", "karachi", "delhi", "dubai", "london"],
    relatedTimezones: ["pkt", "ist", "gst"],
  },

  frankfurt: {
    name: "Frankfurt", country: "Germany", countryCode: "DE", region: "Europe",
    timezone: "Europe/Berlin",
    tzName: "Central European Time", tzAbbr: "CET",
    lat: 50.1109, lon: 8.6821, geoRegion: "DE-HE",
    currency: "EUR", callingCode: "+49",
    heroDescription: "Frankfurt uses Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) from late March to late October, the same as Berlin.",
    overview: "Frankfurt am Main is Germany's financial centre and home to the European Central Bank, the Deutsche Börse and Frankfurt Airport, one of the busiest hubs in Europe. It shares Berlin's time zone, so there is no time difference anywhere in Germany. Because the UK and the European Union change clocks on the same days, Frankfurt is exactly one hour ahead of London all year. Against the United States the gap is usually six hours to New York, narrowing to five hours for a few weeks in March and late October when the US has changed but Europe has not.",
    faqs: [
      { q: "What time zone is Frankfurt in?", a: "Frankfurt is in Central European Time (CET, UTC+1) in winter and Central European Summer Time (CEST, UTC+2) in summer." },
      { q: "Does Frankfurt observe daylight saving time?", a: "Yes. Clocks go forward on the last Sunday in March and back on the last Sunday in October." },
      { q: "What is the time difference between Frankfurt and London?", a: "Frankfurt is 1 hour ahead of London throughout the year, because Germany and the UK change clocks on the same dates." },
      { q: "What is the time difference between Frankfurt and New York?", a: "Frankfurt is 6 hours ahead of New York for most of the year. For roughly three weeks in March and one week in late October or early November the gap is 5 hours." },
      { q: "What is the time difference between Frankfurt and Dubai?", a: "Dubai (UTC+4) is 3 hours ahead of Frankfurt in winter and 2 hours ahead in summer, since Dubai has no daylight saving time." },
      { q: "When does the Frankfurt Stock Exchange trade?", a: "Xetra, the main electronic market of the Frankfurt Stock Exchange, trades from 9:00 AM to 5:30 PM Central European time on business days." },
    ],
    relatedCities: ["berlin", "zurich", "amsterdam", "london", "paris"],
    relatedTimezones: ["cet", "cest", "gmt"],
  },

  seattle: {
    name: "Seattle", country: "United States", countryCode: "US", region: "Americas",
    timezone: "America/Los_Angeles",
    tzName: "Pacific Standard Time", tzAbbr: "PST",
    lat: 47.6062, lon: -122.3321, geoRegion: "US-WA",
    currency: "USD", callingCode: "+1",
    heroDescription: "Seattle uses Pacific Standard Time (PST, UTC−8) in winter and Pacific Daylight Time (PDT, UTC−7) from the second Sunday in March to the first Sunday in November.",
    overview: "Seattle is the largest city in Washington state and a major technology, aerospace and logistics centre; Amazon, Microsoft and Boeing all have large operations in the region. It uses Pacific time, the same as Los Angeles and San Francisco. Seattle matches Vancouver in summer, when both are on UTC−7; in winter Seattle is level with Vancouver or 1 hour behind Vancouver, depending on whether Vancouver is observing UTC−8 or permanent UTC−7. Seattle is three hours behind New York all year, and 8 hours behind London for most of the year. That makes the Seattle morning a good window for reaching Asia the previous evening, while European colleagues are only reachable early in the Seattle day.",
    faqs: [
      { q: "What time zone is Seattle in?", a: "Seattle is in the Pacific time zone: PST (UTC−8) in winter and PDT (UTC−7) in summer." },
      { q: "Does Seattle observe daylight saving time?", a: "Yes. Seattle moves from PST to PDT on the second Sunday in March and returns to PST on the first Sunday in November, so the local offset to UTC is −8 in winter and −7 in summer." },
      { q: "What is the time difference between Seattle and New York?", a: "Seattle is 3 hours behind New York all year. When it is noon in Seattle it is 3:00 PM in New York." },
      { q: "What is the time difference between Seattle and London?", a: "Seattle is 8 hours behind London for most of the year. For roughly three weeks in March and one week around late October and early November the gap is 7 hours because the US and UK change clocks on different dates." },
      { q: "What is the time difference between Seattle and Tokyo?", a: "Tokyo is 17 hours ahead of Seattle in winter and 16 hours ahead in summer. Tokyo does not use daylight saving time." },
      { q: "Is Seattle the same time as Los Angeles?", a: "Yes. Seattle and Los Angeles share the Pacific time zone and change their clocks on the same dates." },
    ],
    relatedCities: ["los-angeles", "vancouver", "chicago", "new-york", "tokyo"],
    relatedTimezones: ["pst", "pdt", "mst"],
  },

  dallas: {
    name: "Dallas", country: "United States", countryCode: "US", region: "Americas",
    timezone: "America/Chicago",
    tzName: "Central Standard Time", tzAbbr: "CST",
    lat: 32.7767, lon: -96.797, geoRegion: "US-TX",
    currency: "USD", callingCode: "+1",
    heroDescription: "Dallas uses Central Standard Time (CST, UTC−6) in winter and Central Daylight Time (CDT, UTC−5) from the second Sunday in March to the first Sunday in November.",
    overview: "Dallas anchors the Dallas–Fort Worth metroplex, one of the largest urban areas in the United States and a hub for energy, banking, telecoms and aviation. It sits in the Central time zone, one hour behind New York and two hours ahead of Los Angeles. DFW Airport makes Dallas a common connection point, and the Central time zone's midday overlaps both coasts: a 10:00 AM Dallas call is 11:00 AM in New York and 8:00 AM in Los Angeles. Against Europe, Dallas is 6 hours behind London for most of the year.",
    faqs: [
      { q: "What time zone is Dallas in?", a: "Dallas is in the Central time zone: CST (UTC−6) in winter and CDT (UTC−5) in summer." },
      { q: "Does Dallas observe daylight saving time?", a: "Yes. Dallas switches from CST to CDT on the second Sunday in March and back on the first Sunday in November, so its UTC offset is −6 in winter and −5 in summer." },
      { q: "What is the time difference between Dallas and New York?", a: "Dallas is 1 hour behind New York all year." },
      { q: "What is the time difference between Dallas and Los Angeles?", a: "Dallas is 2 hours ahead of Los Angeles all year." },
      { q: "What is the time difference between Dallas and London?", a: "Dallas is 6 hours behind London for most of the year, and 5 hours behind during the few weeks in March and late October when the US and UK are on different schedules." },
      { q: "What is the time difference between Dallas and Dubai?", a: "Dubai is 10 hours ahead of Dallas in winter and 9 hours ahead in summer, because Dubai does not change its clocks." },
    ],
    relatedCities: ["chicago", "new-york", "los-angeles", "mexico-city", "miami"],
    relatedTimezones: ["cst", "cdt", "est"],
  },

  montreal: {
    name: "Montreal", country: "Canada", countryCode: "CA", region: "Americas",
    timezone: "America/Toronto",
    tzName: "Eastern Standard Time", tzAbbr: "EST",
    lat: 45.5019, lon: -73.5674, geoRegion: "CA-QC",
    currency: "CAD", callingCode: "+1",
    heroDescription: "Montreal uses Eastern Standard Time (EST, UTC−5) in winter and Eastern Daylight Time (EDT, UTC−4) from the second Sunday in March to the first Sunday in November.",
    overview: "Montreal is the largest city in Quebec and Canada's second-largest city, a bilingual centre for aerospace, video games, finance and universities. It is in the Eastern time zone, so its clocks match New York, Toronto and Washington DC. That alignment with the US East Coast, and a six-hour gap to Paris in most weeks, make Montreal a natural bridge between North America and French-speaking Europe and Africa. Quebec follows the same daylight saving dates as the United States.",
    faqs: [
      { q: "What time zone is Montreal in?", a: "Montreal is in the Eastern time zone: EST (UTC−5) in winter and EDT (UTC−4) in summer." },
      { q: "Is Montreal the same time as New York?", a: "Yes. Montreal and New York share the Eastern time zone and change clocks on the same dates." },
      { q: "Does Montreal observe daylight saving time?", a: "Yes. Montreal changes from EST to EDT on the second Sunday in March and back on the first Sunday in November, so the offset to UTC is −5 in winter and −4 in summer." },
      { q: "What is the time difference between Montreal and Paris?", a: "Paris is 6 hours ahead of Montreal for most of the year. For about three weeks in March and one week around late October and early November the gap is 5 hours." },
      { q: "What is the time difference between Montreal and London?", a: "London is 5 hours ahead of Montreal for most of the year, and 4 hours ahead when the US has changed clocks but the UK has not." },
      { q: "What is the time difference between Montreal and Dubai?", a: "Dubai is 9 hours ahead of Montreal in winter and 8 hours ahead in summer." },
    ],
    relatedCities: ["toronto", "new-york", "paris", "london", "vancouver"],
    relatedTimezones: ["est", "edt", "cest"],
  },

};

// Quality normalization for all programmatic city pages. This keeps dataset
// pages consistent and prevents thin or duplicated FAQ content when new cities
// are added or existing entries receive content updates.
const KNOWN_HAND_BUILT_CITY_SLUGS = new Set([
  'london', 'dubai', 'new-york', 'tokyo', 'singapore', 'sydney', 'riyadh',
  'abu-dhabi', 'istanbul', 'oslo', 'bangkok', 'paris', 'kuala-lumpur',
]);

const cityFaqAnswersSeen = new Set();

for (const [slug, city] of Object.entries(CITY_SEO_DATA)) {
  city.faqs = Array.isArray(city.faqs) ? [...city.faqs] : [];
  const facts = getZoneFacts(city.timezone);

  const generatedFaqs = [
    {
      q: `What time is it in ${city.name} right now?`,
      a: `The live clock on this page shows the exact current time in ${city.name}, ${city.country}, using the IANA timezone ${city.timezone}.`,
    },
    {
      q: `Does ${city.name} observe daylight saving time?`,
      a: facts.observesDst
        ? `Yes. ${city.name} follows daylight saving time in the appropriate season. Its UTC offset changes when the clocks move forward and back.`
        : `No. ${city.name} remains on ${facts.currentLabel} without seasonal daylight saving clock changes.`,
    },
    {
      q: `How do I convert ${city.name} time to another timezone?`,
      a: `Use MyZoneTime's DST-aware timezone converter and select ${city.name} as the source city. It calculates the current local time and adjusts for daylight saving rules on the selected date.`,
    },
  ];

  while (city.faqs.length < 5) {
    const nextFaq = generatedFaqs[city.faqs.length % generatedFaqs.length];
    if (nextFaq) city.faqs.push(nextFaq);
    else break;
  }

  for (const faq of city.faqs) {
    const answerKey = String(faq.a || '').trim().toLowerCase();
    if (answerKey && cityFaqAnswersSeen.has(answerKey)) {
      faq.a = `${faq.a} This answer is specific to ${city.name}, ${city.country}.`;
    } else if (answerKey) {
      cityFaqAnswersSeen.add(answerKey);
    }
  }

  if (Array.isArray(city.relatedCities)) {
    city.relatedCities = city.relatedCities.filter(relatedSlug =>
      relatedSlug !== slug &&
      (Object.prototype.hasOwnProperty.call(CITY_SEO_DATA, relatedSlug) ||
        KNOWN_HAND_BUILT_CITY_SLUGS.has(relatedSlug))
    );
  }
}

// Generate slug from city name
export function getCitySlug(cityName) {
  return cityName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

// Get all city slugs that have SEO data
export function getAllCitySlugs() {
  return Object.keys(CITY_SEO_DATA);
}

// Get city data by slug
export function getCityData(slug) {
  return CITY_SEO_DATA[slug] || null;
}
