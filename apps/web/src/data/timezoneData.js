/**
 * timezoneData.js
 * Data for all /timezone/:tz pages — unique content, FAQs, schema per timezone.
 */
import { getZoneFacts, formatOffset } from '../lib/zoneFacts.js';

export const TIMEZONE_DATA = {
  utc: {
    abbr: 'UTC', fullName: 'Coordinated Universal Time',
    ianaTz: 'UTC',
    countries: ['Used worldwide as the international time standard'],
    cities: ['Reykjavik', 'Accra', 'Dakar', 'Monrovia', 'Abidjan'],
    description: 'Coordinated Universal Time (UTC) is the primary time standard by which the world regulates clocks and time. It is maintained by a network of over 400 atomic clocks in 70 national laboratories worldwide, coordinated by the International Bureau of Weights and Measures (BIPM). UTC replaced Greenwich Mean Time (GMT) as the world standard in 1972 and serves as the reference point from which all other time zones are calculated. UTC+0 is observed as a local time in Iceland, Ghana, and several West African nations, and is used universally in aviation, maritime navigation, computing, and international broadcasting.',
    faqs: [
      { q: 'What is UTC?', a: 'UTC (Coordinated Universal Time) is the world\'s primary time standard, maintained by atomic clocks and used as the reference point for all other time zones. It replaced GMT as the international standard in 1972.' },
      { q: 'What is the difference between UTC and GMT?', a: 'UTC and GMT are both UTC+0, but they differ technically. UTC is maintained by atomic clocks and is the international civil standard. GMT is a time zone based on solar time at the Greenwich meridian. For practical purposes of telling the time, they are identical.' },
      { q: 'Which countries use UTC as their local time?', a: 'Iceland (year-round), Ghana, Ivory Coast, Senegal, Guinea, Togo, Burkina Faso, Mali, Sierra Leone, and several other West African countries use UTC+0 as their permanent local time.' },
      { q: 'How do I convert UTC to EST?', a: 'EST is UTC\u22125, so subtract 5 hours: 12:00 PM UTC is 7:00 AM EST. In summer the US East Coast uses EDT (UTC\u22124) instead, so 12:00 PM UTC is 8:00 AM EDT. The same rule gives UTC to CST: subtract 6 hours, so 12:00 PM UTC is 6:00 AM CST (7:00 AM CDT in summer).' },
      { q: 'Why is UTC used in aviation and computing?', a: 'UTC provides a single unambiguous reference time that eliminates confusion caused by different time zones and daylight saving schedules. Aviation uses UTC (called Zulu time) for flight plans and communications. Computing systems log events in UTC to allow accurate cross-timezone comparison.' },
    ],
    relatedTimezones: ['gmt', 'est', 'cet', 'ist'],
    relatedCities: ['london', 'reykjavik'],
  },

  gmt: {
    abbr: 'GMT', fullName: 'Greenwich Mean Time',
    offsetType: 'standard', // defined offset is the standard one; name has no Standard/Daylight marker
    ianaTz: 'Europe/London',
    countries: ['United Kingdom (winter)', 'Ireland (winter)', 'Portugal (winter)', 'Ghana', 'Iceland'],
    cities: ['London', 'Dublin', 'Lisbon', 'Reykjavik', 'Accra', 'Dakar'],
    description: 'Greenwich Mean Time (GMT) is the time zone at UTC+0, historically defined by the mean solar time at the Royal Observatory in Greenwich, London. It is the time standard from which all other world time zones are offset. In winter, the United Kingdom, Ireland, and Portugal observe GMT. In summer, these countries switch to daylight saving time (BST, WEST respectively). GMT itself does not change—it remains at UTC+0 year-round. Some countries (like Ghana and Iceland) use GMT as a permanent local time without seasonal adjustments.',
    faqs: [
      { q: 'What is GMT?', a: 'GMT (Greenwich Mean Time) is the time at UTC+0, historically defined by the mean solar time at the Royal Observatory in Greenwich, London. It is the baseline from which all other time zones are measured.' },
      { q: 'Is GMT the same as UTC?', a: 'For practical purposes of telling the time, yes—both are UTC+0. The difference is technical: UTC is maintained by atomic clocks, while GMT is based on the Earth\'s rotation. They are never more than 0.9 seconds apart.' },
      { q: 'Which countries are in GMT?', a: 'The UK and Ireland use GMT in winter (switching to BST in summer). Portugal uses WET (Western European Time, also UTC+0) in winter. Iceland and Ghana use UTC+0 year-round.' },
      { q: 'How do I convert GMT to EST or CST?', a: 'GMT is UTC+0. EST is 5 hours behind GMT, so 12:00 PM GMT is 7:00 AM EST (8:00 AM EDT in summer). CST is 6 hours behind GMT, so 12:00 PM GMT is 6:00 AM CST (7:00 AM CDT in summer).' },
      { q: 'What countries are currently on GMT year-round?', a: 'Iceland uses UTC+0 permanently. Most West African countries (Ghana, Ivory Coast, Senegal, Gambia, Togo, Burkina Faso, Guinea, Sierra Leone, Liberia) observe UTC+0 without DST.' },
    ],
    relatedTimezones: ['utc', 'bst', 'cet', 'est', 'wat'],
    relatedCities: ['london', 'dublin', 'lisbon'],
  },

  est: {
    abbr: 'EST', fullName: 'Eastern Standard Time',
    ianaTz: 'America/New_York',
    countries: ['United States (eastern states, winter)', 'Canada (Ontario, Quebec, winter)', 'Jamaica', 'Panama'],
    cities: ['New York', 'Toronto', 'Boston', 'Miami', 'Washington DC', 'Atlanta', 'Philadelphia', 'Kingston', 'Panama City'],
    description: 'Eastern Standard Time (EST) is the time zone at UTC−5, observed in the eastern United States and Canada during the winter months (November to March). EST covers the US East Coast—including New York, Boston, Washington DC, Miami, and Toronto—the most economically significant time zone in the Western Hemisphere. During daylight saving time (second Sunday in March to first Sunday in November), most EST regions switch to Eastern Daylight Time (EDT, UTC−4). EST is home to the New York Stock Exchange and NASDAQ, making it the financial time zone of the Americas.',
    faqs: [
      { q: 'What is EST time now?', a: 'EST time now refers to the current time in the Eastern Standard Time zone (UTC−5), covering the US East Coast and eastern Canada during winter months. EST is only active from early November to mid-March; the rest of the year the same region uses EDT (UTC−4). Check a live world clock for the current EST time.' },
      { q: 'What is Eastern Standard Time (EST)?', a: 'EST is UTC−5, observed in the eastern United States and Canada during winter (first Sunday in November to second Sunday in March). It switches to EDT (UTC−4) during summer daylight saving time.' },
      { q: 'What states are in the EST zone?', a: 'All or part of: New York, New Jersey, Connecticut, Massachusetts, Rhode Island, Vermont, New Hampshire, Maine, Pennsylvania, Delaware, Maryland, Virginia, West Virginia, North Carolina, South Carolina, Georgia, Florida, Ohio, Indiana (most), Michigan, and Kentucky (eastern part).' },
      { q: 'What is the difference between EST and EDT?', a: 'EST is UTC−5 (standard time, winter). EDT is UTC−4 (daylight saving time, summer). The switch happens on the second Sunday of March (forward) and the first Sunday of November (back).' },
      { q: 'How do I convert EST to PST or CST?', a: 'EST is 3 hours ahead of PST and 1 hour ahead of CST. So 12:00 PM EST is 9:00 AM PST and 11:00 AM CST; 4:00 PM EST is 1:00 PM PST. In summer the same gaps hold between EDT, PDT and CDT because all three regions change clocks together.' },
      { q: 'What is the time difference between EST and GMT?', a: 'EST (UTC−5) is 5 hours behind GMT (UTC+0). When it is 12:00 PM (noon) GMT, it is 7:00 AM EST.' },
    ],
    relatedTimezones: ['edt', 'cst', 'gmt', 'pst'],
    relatedCities: ['new-york', 'toronto', 'miami', 'boston'],
  },

  edt: {
    abbr: 'EDT', fullName: 'Eastern Daylight Time',
    ianaTz: 'America/New_York',
    countries: ['United States (eastern states, summer)', 'Canada (Ontario, Quebec, summer)'],
    cities: ['New York', 'Toronto', 'Boston', 'Miami', 'Washington DC', 'Atlanta', 'Philadelphia'],
    description: 'Eastern Daylight Time (EDT) is the daylight saving time zone at UTC−4, observed in the eastern United States and Canada from the second Sunday in March to the first Sunday in November. During EDT, clocks are set 1 hour ahead of Eastern Standard Time (EST, UTC−5) to extend evening daylight. EDT is active for approximately 7–8 months of the year—longer than EST—making it the dominant offset for eastern North America for most of the calendar year.',
    faqs: [
      { q: 'What is Eastern Daylight Time (EDT)?', a: 'EDT is UTC−4, the daylight saving time offset for the eastern US and Canada, active from the second Sunday in March to the first Sunday in November.' },
      { q: 'When does EDT start and end?', a: 'EDT begins on the second Sunday in March (clocks spring forward 1 hour at 2:00 AM) and ends on the first Sunday in November (clocks fall back at 2:00 AM).' },
      { q: 'What is the difference between EDT and EST?', a: 'EDT (UTC−4) is 1 hour ahead of EST (UTC−5). EDT is summer/spring time; EST is winter time.' },
      { q: 'What major cities use EDT in summer?', a: 'New York, Boston, Washington DC, Miami, Philadelphia, Toronto, and Ottawa use EDT during their daylight saving period.' },
      { q: 'What is the time difference between EDT and London time?', a: 'London is 5 hours ahead of EDT (UTC−4) while London is on BST (UTC+1), which covers most of the EDT period. For a few weeks in March and late October, when the US has changed clocks but the UK has not, London is on GMT (UTC+0) and is 4 hours ahead of EDT.' },
    ],
    relatedTimezones: ['est', 'cst', 'gmt'],
    relatedCities: ['new-york', 'toronto', 'boston'],
  },

  cst: {
    abbr: 'CST', fullName: 'Central Standard Time',
    ianaTz: 'America/Chicago',
    countries: ['United States (central states, winter)', 'Canada (Manitoba, Saskatchewan)', 'Mexico (most regions)', 'Costa Rica', 'Guatemala', 'Honduras', 'El Salvador', 'Nicaragua', 'Belize'],
    cities: ['Chicago', 'Houston', 'Dallas', 'Minneapolis', 'Kansas City', 'Mexico City', 'Monterrey', 'San Jose (CR)', 'Guatemala City'],
    description: 'Central Standard Time (CST) is the time zone at UTC−6, observed in the central United States and much of Central America. During winter months, CST covers Chicago, Houston, Dallas, and Minneapolis. Chicago is home to CME Group—the world\'s largest futures and derivatives exchange. During daylight saving time (second Sunday in March to first Sunday in November), most CST regions switch to CDT (UTC−5). Mexico abolished nationwide daylight saving time in 2022, so Mexico City now stays on CST (UTC−6) all year. Some Central American countries (Costa Rica, Guatemala, Nicaragua) also use CST permanently without DST.',
    faqs: [
      { q: 'What is Central Standard Time (CST)?', a: 'CST is UTC−6, the standard time zone for the central United States, Canada\'s Manitoba province, and most Central American countries. It switches to CDT (UTC−5) in summer for US and Canadian regions.' },
      { q: 'What is the time difference between CST and EST?', a: 'CST (UTC−6) is 1 hour behind EST (UTC−5). When it is 12:00 PM EST, it is 11:00 AM CST.' },
      { q: 'Which countries use CST year-round without DST?', a: 'Costa Rica, Guatemala, Honduras, El Salvador, Nicaragua, and Belize all use UTC−6 year-round without observing daylight saving time.' },
      { q: 'What major US cities use CST?', a: 'Chicago, Houston, Dallas, Austin, Minneapolis, Kansas City, New Orleans, and Memphis use Central Standard Time in winter and Central Daylight Time in summer.' },
      { q: 'How do I convert CST to EST or PST?', a: 'CST is 1 hour behind EST and 2 hours ahead of PST. So 11:00 AM CST is 12:00 PM EST and 9:00 AM PST; 7:00 PM CST is 8:00 PM EST. In summer the same gaps hold between CDT, EDT and PDT.' },
      { q: 'Is Mexico City time the same as Chicago time?', a: 'Only in winter. Both are on CST (UTC−6) then, but Chicago switches to CDT (UTC−5) in summer while Mexico City stays on CST year-round since Mexico ended nationwide daylight saving time in 2022, making Chicago one hour ahead in summer.' },
      { q: 'What is CST in relation to UTC?', a: 'CST is six hours behind UTC, so UTC−6 is also written as 06:00 UTC in timezone offset calculations.' },
    ],
    relatedTimezones: ['cdt', 'est', 'mst', 'pst'],
    relatedCities: ['chicago', 'houston', 'dallas', 'mexico-city'],
  },

  pst: {
    abbr: 'PST', fullName: 'Pacific Standard Time',
    ianaTz: 'America/Los_Angeles',
    countries: ['United States (western coast, winter)'],
    cities: ['Los Angeles', 'San Francisco', 'Seattle', 'Portland', 'Las Vegas'],
    description: 'Pacific Standard Time (PST) is UTC−8, the standard time for the US West Coast during winter months. Los Angeles, San Francisco, Seattle, and Las Vegas all use PST in winter. Silicon Valley—home to Apple, Google, Meta, and hundreds of major tech companies—operates on PST/PDT, making it the tech industry\'s home time zone. PST is active from the first Sunday in November to the second Sunday in March, when it switches to PDT (UTC−7).',
    faqs: [
      { q: 'What is Pacific Standard Time (PST)?', a: 'PST is UTC−8, the standard time zone for the US West Coast, active from the first Sunday of November to the second Sunday of March, when it switches to PDT (UTC−7). Vancouver has traditionally used PST in winter, although the newest time zone rules keep it on UTC−7 year-round.' },
      { q: 'What is the time difference between PST and EST?', a: 'PST (UTC−8) is 3 hours behind EST (UTC−5). When it is 12:00 PM EST, it is 9:00 AM PST.' },
      { q: 'What major cities use PST?', a: 'Los Angeles, San Francisco, San Jose (Silicon Valley), Seattle, Portland, and Las Vegas all use PST in winter. Vancouver has traditionally used PST in winter too, although the newest time zone rules keep it on UTC−7 year-round.' },
      { q: 'When does PST become PDT?', a: 'PST switches to PDT (UTC−7) on the second Sunday in March and remains on PDT until the first Sunday in November.' },
      { q: 'What is 9 AM or 10 AM PST in EST?', a: 'PST is 3 hours behind EST, so 9:00 AM PST is 12:00 PM EST and 10:00 AM PST is 1:00 PM EST. In summer PDT is also 3 hours behind EDT, so the same clock conversions apply. PST to CST adds 2 hours instead: 10:00 AM PST is 12:00 PM CST.' },
      { q: 'How do I convert PST to GMT or UTC?', a: 'PST is 8 hours behind UTC and GMT at UTC+0, so 9:00 AM PST is 5:00 PM UTC. During PDT, add only 7 hours.' },
    ],
    relatedTimezones: ['pdt', 'mst', 'est', 'jst', 'akst'],
    // Vancouver excluded: newest IANA rules keep it on UTC−7 year-round,
    // so it is not a PST (UTC−8) city. It remains listed under PDT.
    relatedCities: ['los-angeles', 'seattle', 'san-francisco', 'las-vegas'],
  },

  ist: {
    abbr: 'IST', fullName: 'India Standard Time',
    ianaTz: 'Asia/Kolkata',
    countries: ['India', 'Sri Lanka'],
    cities: ['Mumbai', 'New Delhi', 'Bengaluru', 'Chennai', 'Hyderabad', 'Kolkata', 'Colombo'],
    description: 'India Standard Time (IST) is UTC+5:30, one of the most unusual time zones in the world due to its half-hour offset from the full-hour UTC grid. India uses a single time zone for the entire country despite spanning approximately 30 degrees of longitude—equivalent to two natural time zones. IST was established in 1905 as a compromise between Bombay Time and Calcutta Time. India does not observe daylight saving time. With over 1.4 billion people, IST is the time zone of the world\'s most populous country, covering the Bombay Stock Exchange (BSE), the National Stock Exchange (NSE), and a massive IT industry based in Bengaluru.',
    faqs: [
      { q: 'What is IST time?', a: 'IST time refers to India Standard Time, fixed at UTC+5:30 year-round across all of India. Unlike US or European time zones, IST never changes for daylight saving. Check the current IST time using the dedicated India time page.' },
      { q: 'What is India Standard Time (IST)?', a: 'IST is UTC+5:30, India\'s single national time zone. India does not observe daylight saving time, and IST applies everywhere from Mumbai to Kolkata.' },
      { q: 'Why does India use a half-hour offset?', a: 'India chose UTC+5:30 as a compromise between its easternmost and westernmost time zone needs. This avoids the disruption of having two separate time zones across the country.' },
      { q: 'What is the time difference between IST and GMT?', a: 'IST (UTC+5:30) is 5 hours and 30 minutes ahead of GMT (UTC+0).' },
      { q: 'What is the time difference between IST and EST?', a: 'IST (UTC+5:30) is 10 hours 30 minutes ahead of EST (UTC−5) in winter, and 9 hours 30 minutes ahead of EDT (UTC−4) in summer.' },
      { q: 'What is the time difference between IST and GST (Dubai)?', a: 'IST (UTC+5:30) is 1 hour 30 minutes ahead of GST/Dubai time (UTC+4). When it is 10:00 AM in Dubai, it is 11:30 AM in India.' },
    ],
    relatedTimezones: ['pkt', 'gst', 'sgt', 'gmt', 'npt'],
    relatedCities: ['mumbai', 'delhi', 'bangalore', 'colombo'],
  },

  gst: {
    abbr: 'GST', fullName: 'Gulf Standard Time',
    ianaTz: 'Asia/Dubai',
    countries: ['United Arab Emirates', 'Oman'],
    cities: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Muscat', 'Salalah'],
    description: 'Gulf Standard Time (GST) is UTC+4, the permanent time zone for the United Arab Emirates and Oman. No daylight saving time is ever observed in these countries, making GST one of the world\'s most stable and predictable offsets. Dubai—the UAE\'s largest city—uses GST and serves as a major global aviation, finance, and logistics hub. GST places the Gulf between the time zones of Europe (CET, UTC+1 to UTC+2) and South Asia (IST, UTC+5:30), giving it a natural position as a bridge between Western and Eastern business hours.',
    faqs: [
      { q: 'What is Gulf Standard Time (GST)?', a: 'GST is UTC+4, the permanent time zone for the United Arab Emirates (Dubai, Abu Dhabi, Sharjah) and Oman (Muscat). No daylight saving time is observed.' },
      { q: 'Which countries use GST?', a: 'The United Arab Emirates and Oman use Gulf Standard Time (UTC+4) year-round without daylight saving.' },
      { q: 'What is the time difference between GST and GMT?', a: 'GST (UTC+4) is 4 hours ahead of GMT (UTC+0).' },
      { q: 'Is GST the same as Dubai time?', a: 'Yes. Dubai time is Gulf Standard Time (GST, UTC+4), so there is nothing to convert between GST and Dubai time — 2:00 PM GST is 2:00 PM in Dubai. Abu Dhabi, Sharjah, and Muscat keep the same time.' },
      { q: 'What is the time difference between GST and India (IST)?', a: 'GST (UTC+4) is 1 hour 30 minutes behind India Standard Time (IST, UTC+5:30). When it is 12:00 PM GST in Dubai, it is 1:30 PM in India.' },
      { q: 'Is GST the same as Gulf Cooperation Council time?', a: 'Not entirely. Qatar, Bahrain, Saudi Arabia, Kuwait, and Iraq use UTC+3 (Arabia Standard Time), not UTC+4. Only the UAE and Oman use GST (UTC+4).' },
    ],
    relatedTimezones: ['ast', 'ist', 'gmt', 'msk'],
    relatedCities: ['dubai', 'abu-dhabi', 'muscat'],
  },

  cet: {
    abbr: 'CET', fullName: 'Central European Time',
    offsetType: 'standard', // defined offset is the standard one; name has no Standard/Daylight marker
    ianaTz: 'Europe/Paris',
    countries: ['Germany', 'France', 'Italy', 'Spain', 'Poland', 'Netherlands', 'Belgium', 'Austria', 'Switzerland', 'Czech Republic', 'Hungary', 'Sweden', 'Norway', 'Denmark', 'Croatia', 'Serbia', 'and more'],
    cities: ['Paris', 'Berlin', 'Rome', 'Madrid', 'Amsterdam', 'Brussels', 'Vienna', 'Warsaw', 'Stockholm', 'Oslo', 'Copenhagen', 'Zurich'],
    description: 'Central European Time (CET) is UTC+1, the standard time for most of Central and Western Europe during winter months. It is one of the most widely used time zones in the world by number of countries, covering over 20 European nations. In summer, CET regions switch to Central European Summer Time (CEST, UTC+2) from the last Sunday in March to the last Sunday in October. CET is home to major European stock exchanges including Frankfurt (Deutsche Börse), Paris (Euronext), Amsterdam (Euronext), and Milan (Borsa Italiana).',
    faqs: [
      { q: 'What is Central European Time (CET)?', a: 'CET is UTC+1, the standard time for most of Central and Western Europe during winter. In summer, it becomes CEST (UTC+2).' },
      { q: 'Which countries use CET?', a: 'Major CET countries include Germany, France, Italy, Spain, Poland, Netherlands, Belgium, Austria, Switzerland, Czech Republic, Hungary, Sweden, Norway, Denmark, and over a dozen others.' },
      { q: 'What is the difference between CET and GMT?', a: 'CET (UTC+1) is 1 hour ahead of GMT (UTC+0). In summer, CEST (UTC+2) is 2 hours ahead of GMT.' },
      { q: 'What is the difference between CET and EST?', a: 'CET (UTC+1) is 6 hours ahead of EST (UTC−5). In summer, CEST (UTC+2) is 6 hours ahead of EDT (UTC−4).' },
    ],
    relatedTimezones: ['cest', 'gmt', 'est', 'eet', 'wat'],
    relatedCities: ['paris', 'berlin', 'rome', 'madrid', 'amsterdam'],
  },

  eet: {
    abbr: 'EET', fullName: 'Eastern European Time',
    offsetType: 'standard', // defined offset is the standard one; name has no Standard/Daylight marker
    ianaTz: 'Africa/Cairo',
    countries: ['Greece', 'Romania', 'Bulgaria', 'Ukraine', 'Finland', 'Estonia', 'Latvia', 'Lithuania', 'Egypt', 'Jordan', 'Israel', 'Lebanon', 'South Africa'],
    cities: ['Athens', 'Bucharest', 'Sofia', 'Kyiv', 'Helsinki', 'Tallinn', 'Riga', 'Vilnius', 'Cairo', 'Johannesburg'],
    description: 'Eastern European Time (EET) is UTC+2 in winter and UTC+3 during Egypt’s daylight-saving period. Egypt reinstated daylight saving time in 2023, so Cairo changes between EET and Eastern European Summer Time (EEST). Other countries using the EET label may follow different rules, including fixed offsets and separate European transition dates. Use the IANA zone for exact dates and transition weeks when planning international calls.',
    faqs: [
      { q: 'What is Eastern European Time (EET)?', a: 'EET is UTC+2 in winter. Egypt observes EEST (UTC+3) in summer after reinstating daylight saving time in 2023.' },
      { q: 'Which countries use EET?', a: 'The EET label is used by several countries with different DST rules. Cairo uses UTC+2/UTC+3; other countries may remain fixed or follow separate European transition dates.' },
      { q: 'How do I convert EET (UTC+2) to UTC?', a: 'EET is 2 hours ahead of UTC, so subtract 2 hours: 12:00 PM EET is 10:00 AM UTC. During Egypt\u2019s summer period EEST (UTC+3) applies instead, so check the date before converting.' },
      { q: 'What is the difference between EET and CET?', a: 'EET (UTC+2) is 1 hour ahead of CET (UTC+1). Both are European winter time zones.' },
      { q: 'Does every country in EET observe daylight saving time?', a: 'No. Egypt observes DST after 2023, while South Africa remains fixed at UTC+2 and European EET regions follow their own transition dates. Check the specific IANA timezone rather than assuming all countries follow the same rules.' },
      { q: 'What is EEST and how does it differ from EET?', a: 'EEST is Eastern European Summer Time at UTC+3. EET is the standard offset at UTC+2. Most European EET regions advance one hour for summer.' },
    ],
    relatedTimezones: ['cet', 'msk', 'gmt', 'ast'],
    relatedCities: ['athens', 'cairo', 'johannesburg', 'kyiv'],
  },

  jst: {
    abbr: 'JST', fullName: 'Japan Standard Time',
    ianaTz: 'Asia/Tokyo',
    countries: ['Japan', 'South Korea (KST, same offset)'],
    cities: ['Tokyo', 'Osaka', 'Yokohama', 'Sapporo', 'Fukuoka', 'Seoul', 'Busan'],
    description: 'Japan Standard Time (JST) is UTC+9, the permanent time zone of Japan. Japan has not observed daylight saving time since 1952. JST is shared by South Korea, whose Korea Standard Time (KST) has the same UTC+9 offset. JST is 9 hours ahead of UTC, 9 hours ahead of London in winter, and 14 hours ahead of New York in winter. The Tokyo Stock Exchange—the third largest in the world by market capitalization—operates on JST, and trading hours are 9:00 AM to 3:30 PM JST.',
    faqs: [
      { q: 'What is Japan Standard Time (JST)?', a: 'JST is UTC+9, Japan\'s permanent time zone. Japan does not observe daylight saving time. JST is also shared by South Korea (KST, UTC+9).' },
      { q: 'Does Japan observe daylight saving time?', a: 'No. Japan abandoned daylight saving time in 1952 and has not observed it since. JST stays at UTC+9 year-round.' },
      { q: 'What is the time difference between JST and GMT?', a: 'JST (UTC+9) is 9 hours ahead of GMT (UTC+0).' },
      { q: 'How do I convert JST (UTC+9) to UTC?', a: 'JST is 9 hours ahead of UTC, so subtract 9 hours: 9:00 PM JST is 12:00 PM (noon) UTC on the same day, and 9:00 AM JST is 12:00 AM UTC.' },
      { q: 'What is the time difference between JST and EST?', a: 'JST (UTC+9) is 14 hours ahead of EST (UTC−5) in winter and 13 hours ahead of EDT (UTC−4) in summer.' },
    ],
    relatedTimezones: ['kst', 'cst', 'sgt', 'aest'],
    relatedCities: ['tokyo', 'osaka', 'seoul'],
  },

  sgt: {
    abbr: 'SGT', fullName: 'Singapore Standard Time',
    ianaTz: 'Asia/Singapore',
    countries: ['Singapore', 'Malaysia (MYT, same offset)', 'Brunei', 'Philippines', 'China (CST)', 'Hong Kong', 'Taiwan', 'Western Australia (AWST)'],
    cities: ['Singapore', 'Kuala Lumpur', 'Hong Kong', 'Beijing', 'Shanghai', 'Taipei', 'Manila', 'Perth'],
    description: 'Singapore Standard Time (SGT) is UTC+8, a highly significant time zone shared by Singapore, Malaysia, Hong Kong, China, Taipei, Manila, and Perth. UTC+8 covers some of the world\'s most economically dynamic cities and is the time zone for a combined GDP that rivals any other regional bloc. Singapore, Hong Kong, and Shanghai are all major global financial centers operating on UTC+8. No country or territory using UTC+8 as a primary time zone currently observes daylight saving time.',
    faqs: [
      { q: 'What is Singapore Standard Time (SGT)?', a: 'SGT is UTC+8, the permanent time zone of Singapore. It is shared by Malaysia, Hong Kong, China, Taiwan, Philippines, and Perth (Australia).' },
      { q: 'What does SGT stand for?', a: 'SGT stands for Singapore Standard Time, the UTC+8 time zone used in Singapore. It is also written as Singapore time; Malaysia, Hong Kong and China use the same UTC+8 offset under their own names.' },
      { q: 'Which cities share the UTC+8 time zone?', a: 'Singapore, Kuala Lumpur, Hong Kong, Beijing, Shanghai, Taipei, Manila, and Perth all use UTC+8. None observe daylight saving time.' },
      { q: 'What is the time difference between SGT and GMT?', a: 'SGT (UTC+8) is 8 hours ahead of GMT (UTC+0).' },
      { q: 'What is the time difference between SGT and EST?', a: 'SGT (UTC+8) is 13 hours ahead of EST (UTC−5) in winter and 12 hours ahead of EDT (UTC−4) in summer.' },
    ],
    relatedTimezones: ['jst', 'cst', 'ist', 'aest', 'awst'],
    relatedCities: ['singapore', 'hong-kong', 'kuala-lumpur', 'beijing'],
  },

  aest: {
    abbr: 'AEST', fullName: 'Australian Eastern Standard Time',
    ianaTz: 'Australia/Sydney',
    countries: ['Australia (Queensland, New South Wales, Victoria, ACT, Tasmania in winter)'],
    cities: ['Sydney (winter)', 'Melbourne (winter)', 'Brisbane', 'Canberra (winter)', 'Hobart (winter)'],
    description: 'Australian Eastern Standard Time (AEST) is UTC+10, the standard time for eastern Australia. Queensland uses AEST year-round with no daylight saving time. New South Wales, Victoria, ACT, and Tasmania use AEST in winter (April to October) and switch to AEDT (UTC+11) in summer. The Australian Securities Exchange (ASX) in Sydney operates on AEST/AEDT. Brisbane (Queensland) is notable for using AEST permanently—it never observes daylight saving time.',
    faqs: [
      { q: 'What does AEST stand for?', a: 'AEST stands for Australian Eastern Standard Time, UTC+10. It is used year-round in Queensland and in winter (April to October) in New South Wales, Victoria, the ACT and Tasmania, which switch to AEDT (UTC+11) in summer.' },
      { q: 'What is Australian Eastern Standard Time (AEST)?', a: 'AEST is UTC+10, the standard time for eastern Australia. Queensland uses it year-round; other eastern states switch to AEDT (UTC+11) in summer (October to April).' },
      { q: 'What is the difference between AEST and AEDT?', a: 'AEST is UTC+10 (standard time, Australian winter). AEDT is UTC+11 (daylight saving time, Australian summer, October to April).' },
      { q: 'Which Australian states use AEST permanently?', a: 'Queensland uses AEST (UTC+10) year-round without observing daylight saving time. New South Wales, Victoria, ACT, and Tasmania switch to AEDT in summer.' },
      { q: 'What is the time difference between AEST and Sydney?', a: 'Sydney is on AEST at UTC+10 during Australian winter and AEDT at UTC+11 during Australian summer.' },
      { q: 'How do I convert AEST to UTC?', a: 'AEST is 10 hours ahead of UTC. For example, 9:00 AM AEST is 11:00 PM UTC on the previous date.' },
    ],
    relatedTimezones: ['aedt', 'jst', 'sgt', 'nzst', 'acst'],
    relatedCities: ['sydney', 'melbourne', 'brisbane'],
  },

  hkt: {
    abbr: 'HKT', fullName: 'Hong Kong Time',
    ianaTz: 'Asia/Hong_Kong',
    countries: ['Hong Kong'],
    cities: ['Hong Kong'],
    description: 'Hong Kong Time (HKT) is the permanent UTC+8 time zone of Hong Kong. Hong Kong does not observe daylight saving time, so its UTC offset remains constant throughout the year. HKT is shared by Singapore, China, Malaysia, and several major Asia-Pacific financial centers. The Hong Kong Stock Exchange trades on HKT, with a morning and afternoon session separated by a lunch break.',
    faqs: [
      { q: 'What is Hong Kong Time (HKT)?', a: 'HKT is the permanent UTC+8 time zone used in Hong Kong. Hong Kong does not observe daylight saving time.' },
      { q: 'Is HKT the same as Singapore time?', a: 'Yes. Hong Kong and Singapore are both at UTC+8, with no time difference.' },
      { q: 'What is the time difference between HKT and GMT?', a: 'HKT is 8 hours ahead of GMT (UTC+0) and does not change for DST.' },
      { q: 'What are Hong Kong Stock Exchange hours?', a: 'HKEX normally trades Monday to Friday with a morning session from 9:30 AM to 12:00 PM and an afternoon session from 1:00 PM to 4:00 PM HKT.' },
    ],
    relatedTimezones: ['sgt', 'jst', 'cst'],
    relatedCities: ['hong-kong', 'singapore'],
  },

  wet: {
    abbr: 'WET', fullName: 'Western European Time',
    offsetType: 'standard', // defined offset is the standard one; name has no Standard/Daylight marker
    ianaTz: 'Europe/Lisbon',
    countries: ['Portugal (winter)', 'United Kingdom territories', 'West Africa'],
    cities: ['Lisbon', 'Funchal', 'Casablanca'],
    description: 'Western European Time (WET) is UTC+0 and is used by parts of Western Europe in winter and by several Atlantic and West African locations year-round. Portugal observes WET in winter and Western European Summer Time (WEST, UTC+1) during the summer period. WET shares the same UTC offset as GMT, although the abbreviations describe different regional usage. Morocco keeps Casablanca on UTC+1 most of the year and moves clocks back to UTC+0 during Ramadan. WET is commonly relevant for Lisbon, Casablanca, the Madeira and Azores islands, and international rail, aviation, and broadcasting schedules.',
    faqs: [
      { q: 'What is Western European Time (WET)?', a: 'WET is UTC+0, used in Portugal in winter and year-round in several West African locations.' },
      { q: 'Is WET the same as GMT?', a: 'WET and GMT both have a UTC+0 offset. GMT is historically tied to Greenwich, while WET is the regional abbreviation used in western Europe.' },
      { q: 'When does Portugal switch to WEST?', a: 'Portugal moves from WET (UTC+0) to WEST (UTC+1) on the last Sunday in March and returns to WET on the last Sunday in October.' },
      { q: 'How do I convert WET to EST or EDT?', a: 'WET at UTC+0 is 5 hours ahead of EST (UTC−5) and 4 hours ahead of EDT (UTC−4). Always check whether the US region is currently observing summer time.' },
    ],
    relatedTimezones: ['gmt', 'cet', 'bst'],
    relatedCities: ['lisbon', 'madrid', 'casablanca'],
  },

  trt: {
    abbr: 'TRT', fullName: 'Turkey Time',
    ianaTz: 'Europe/Istanbul',
    countries: ['Turkiye'],
    cities: ['Istanbul', 'Ankara', 'Izmir'],
    description: 'Turkey Time (TRT) is the permanent UTC+3 time zone of Turkiye. The country stopped changing clocks for daylight saving time in 2016 and now remains at UTC+3 throughout the year. Istanbul, Ankara, and Izmir therefore have a stable offset for international calls and travel planning. TRT is also 3 hours ahead of UTC and 1 hour ahead of Central European Time in winter, with that relationship remaining consistent because Turkiye does not make a seasonal clock change.',
    faqs: [
      { q: 'What is Turkey Time (TRT)?', a: 'TRT is UTC+3 and is the permanent time zone of Turkiye. Turkiye does not currently observe daylight saving time.' },
      { q: 'Does Istanbul change its clocks for DST?', a: 'No. Istanbul and the rest of Turkiye remain at UTC+3 year-round.' },
      { q: 'What is the time difference between Istanbul and London?', a: 'Istanbul is 3 hours ahead of London in winter and 2 hours ahead in summer.' },
      { q: 'What is the time difference between Istanbul and Dubai?', a: 'Istanbul and Dubai are both fixed at UTC+3 and UTC+4 respectively, so Dubai is 1 hour ahead of Istanbul throughout the year.' },
    ],
    relatedTimezones: ['eet', 'msk', 'gst'],
    relatedCities: ['istanbul', 'ankara'],
  },

  ict: {
    abbr: 'ICT', fullName: 'Indochina Time',
    ianaTz: 'Asia/Bangkok',
    countries: ['Thailand', 'Vietnam', 'Cambodia', 'Laos', 'Parts of Indonesia'],
    cities: ['Bangkok', 'Ho Chi Minh City', 'Hanoi', 'Phnom Penh', 'Vientiane', 'Jakarta'],
    description: 'Indochina Time (ICT) is UTC+7 and is used by Thailand, Vietnam, Cambodia, Laos, and western Indonesian areas. ICT does not observe daylight saving time, so Bangkok, Hanoi, Phnom Penh, and Vientiane remain on UTC+7 throughout the year. The region is 7 hours ahead of Coordinated Universal Time and provides a stable bridge between South Asian and East Asian working hours for multinational teams and international flights.',
    faqs: [
      { q: 'What is Indochina Time (ICT)?', a: 'ICT is UTC+7 and is used permanently in Thailand, Vietnam, Cambodia, and Laos.' },
      { q: 'Does Bangkok observe daylight saving time?', a: 'No. Bangkok remains on UTC+7 year-round.' },
      { q: 'What is the time difference between Bangkok and Singapore?', a: 'Singapore is 1 hour ahead of Bangkok; Singapore uses UTC+8 and Bangkok uses UTC+7.' },
      { q: 'Which countries use ICT time?', a: 'Thailand, Vietnam, Cambodia and Laos use Indochina Time (ICT, UTC+7) all year; western Indonesia uses the same UTC+7 offset as WIB.' },
      { q: 'What is the time difference between ICT and India?', a: 'ICT at UTC+7 is 1 hour 30 minutes ahead of India Standard Time at UTC+5:30.' },
    ],
    relatedTimezones: ['sgt', 'myt', 'ist', 'wib'],
    relatedCities: ['bangkok', 'jakarta'],
  },

  myt: {
    abbr: 'MYT', fullName: 'Malaysia Time',
    ianaTz: 'Asia/Kuala_Lumpur',
    countries: ['Malaysia'],
    cities: ['Kuala Lumpur', 'Johor Bahru', 'George Town'],
    description: 'Malaysia Time (MYT) is UTC+8 throughout Malaysia. It is permanent and has no daylight saving time, so Kuala Lumpur and other Malaysian cities use the same offset on every date. MYT shares its UTC offset with Singapore, Hong Kong, Beijing, Manila, and Perth. This consistent alignment makes it an important standard for Southeast Asian finance, travel, manufacturing, and remote-team scheduling.',
    faqs: [
      { q: 'What is Malaysia Time (MYT)?', a: 'MYT is UTC+8 and is used throughout Malaysia with no daylight saving.' },
      { q: 'Is Kuala Lumpur time the same as Singapore time?', a: 'Yes. Kuala Lumpur and Singapore are both at UTC+8 with no time difference.' },
      { q: 'What is the time difference between Kuala Lumpur and London?', a: 'Kuala Lumpur is 8 hours ahead of London in winter and 7 hours ahead in summer.' },
      { q: 'What is the time difference between MYT and JST?', a: 'MYT at UTC+8 is 1 hour behind Japan Standard Time at UTC+9.' },
    ],
    relatedTimezones: ['sgt', 'hkt', 'ict', 'pht'],
    relatedCities: ['kuala-lumpur', 'singapore'],
  },

  eat: {
    abbr: 'EAT', fullName: 'East Africa Time',
    ianaTz: 'Africa/Nairobi',
    countries: ['Kenya', 'Uganda', 'Tanzania', 'Somalia', 'Comoros', 'Djibouti', 'Madagascar'],
    cities: ['Nairobi', 'Addis Ababa', 'Kampala', 'Dar es Salaam', 'Mogadishu'],
    description: 'East Africa Time (EAT) is UTC+3 and is used in Kenya, Uganda, Tanzania, Somalia, and several nearby countries. EAT does not observe daylight saving time, so Nairobi, Kampala, Dar es Salaam, and Mogadishu maintain a stable year-round offset. EAT is 3 hours ahead of Coordinated Universal Time and provides predictable scheduling for East African government, finance, aviation, logistics, telecommunications, and technology services. It is also important for international teams coordinating between Europe, the Gulf, and South Asia, because EAT never changes seasonally.',
    faqs: [
      { q: 'What is East Africa Time (EAT)?', a: 'EAT is UTC+3 and is used in Kenya, Uganda, Tanzania, Somalia, and several other East African countries.' },
      { q: 'Does Kenya observe daylight saving time?', a: 'No. Nairobi and Kenya remain on UTC+3 year-round.' },
      { q: 'What is the time difference between Nairobi and Dubai?', a: 'Nairobi is 1 hour behind Dubai. Nairobi is UTC+3 while Dubai is UTC+4.' },
      { q: 'What is the time difference between EAT and London?', a: 'EAT at UTC+3 is 3 hours ahead of London in winter and 2 hours ahead during UK summer time.' },
    ],
    relatedTimezones: ['ast', 'gst', 'msk', 'cat'],
    relatedCities: ['nairobi', 'addis-ababa'],
  },

  sast: {
    abbr: 'SAST', fullName: 'South Africa Standard Time',
    ianaTz: 'Africa/Johannesburg',
    countries: ['South Africa', 'Zimbabwe', 'Lesotho', 'Eswatini', 'Botswana', 'Namibia'],
    cities: ['Johannesburg', 'Cape Town', 'Pretoria', 'Durban'],
    description: 'South Africa Standard Time (SAST) is UTC+2 and is used throughout South Africa without daylight saving time. Johannesburg, Cape Town, Pretoria, and Durban share the same offset year-round. SAST is 2 hours ahead of UTC and is also used by neighboring countries including Lesotho, Eswatini, Zimbabwe, Botswana, and Namibia. This stable, no-DST arrangement makes South African business and travel scheduling consistent across the entire calendar.',
    faqs: [
      { q: 'What is South Africa Standard Time (SAST)?', a: 'SAST is UTC+2 and is used throughout South Africa year-round.' },
      { q: 'Does South Africa observe daylight saving time?', a: 'No. Johannesburg and all of South Africa remain at UTC+2 without clock changes.' },
      { q: 'What is the time difference between Johannesburg and London?', a: 'Johannesburg is 2 hours ahead of London in winter and 1 hour ahead in summer.' },
      { q: 'What is the time difference between SAST and Dubai?', a: 'Dubai at UTC+4 is 2 hours ahead of Johannesburg at UTC+2 throughout the year.' },
    ],
    relatedTimezones: ['eet', 'gmt', 'eat', 'cat'],
    relatedCities: ['johannesburg', 'cape-town'],
  },

  msk: {
    abbr: 'MSK', fullName: 'Moscow Standard Time',
    ianaTz: 'Europe/Moscow',
    countries: ['Russia (western regions)', 'Belarus', 'Turkey (TRT, same offset)'],
    cities: ['Moscow', 'Saint Petersburg', 'Istanbul', 'Ankara', 'Minsk', 'Kazan', 'Nizhny Novgorod'],
    description: 'Moscow Standard Time (MSK) is UTC+3, the time zone for western Russia including Moscow, Saint Petersburg, and Kazan. Russia abolished daylight saving time in 2014, and MSK is now permanent year-round. Turkey adopted the same UTC+3 offset permanently in 2016. MSK is shared with Istanbul, making it the time zone of the two countries that bridge Europe and Asia. MSK is 3 hours ahead of London in winter, 1 hour behind Dubai, and 5 hours behind Singapore.',
    faqs: [
      { q: 'What is Moscow Standard Time (MSK)?', a: 'MSK is UTC+3, the permanent time zone for Moscow and western Russia. Russia abolished DST in 2014, so MSK is observed year-round.' },
      { q: 'Does Russia observe daylight saving time?', a: 'No. Russia permanently abolished daylight saving time in 2014. Moscow and western Russia stay at UTC+3 year-round.' },
      { q: 'Is Istanbul time the same as Moscow time?', a: 'Yes. Turkey permanently switched to UTC+3 (Turkey Time, TRT) in 2016, the same offset as Moscow Standard Time.' },
      { q: 'What is the time difference between MSK and GMT?', a: 'MSK (UTC+3) is 3 hours ahead of GMT (UTC+0).' },
    ],
    relatedTimezones: ['ast', 'eet', 'gst', 'gmt'],
    relatedCities: ['moscow', 'istanbul', 'saint-petersburg'],
  },

  // ── BATCH 1 (2026-11) ────────────────────────────────────────────────────

  aedt: {
    abbr: "AEDT", fullName: "Australian Eastern Daylight Time",
    ianaTz: "Australia/Sydney",
    countries: ["Australia (New South Wales, Victoria, ACT, Tasmania — summer only)"],
    cities: ["Sydney", "Melbourne", "Canberra", "Hobart"],
    description: "Australian Eastern Daylight Time (AEDT) is UTC+11, the daylight saving time used by New South Wales, Victoria, the Australian Capital Territory and Tasmania. Clocks go forward one hour at 2:00 AM on the first Sunday in October and back at 3:00 AM on the first Sunday in April, so AEDT runs through the Southern Hemisphere summer. Queensland, the Northern Territory and Western Australia never use it, which means the gap between Sydney and Brisbane grows to one hour for six months of the year. South Australia and Broken Hill follow a separate half-hour zone, Australian Central Daylight Time (UTC+10:30).",
    faqs: [
      { q: "What is AEDT?", a: "AEDT is Australian Eastern Daylight Time, UTC+11. It is the summer clock for Sydney, Melbourne, Canberra and Hobart, one hour ahead of Australian Eastern Standard Time (AEST, UTC+10)." },
      { q: "When does AEDT start and end?", a: "AEDT starts at 2:00 AM on the first Sunday in October, when clocks move forward to 3:00 AM, and ends at 3:00 AM on the first Sunday in April, when clocks move back to 2:00 AM AEST." },
      { q: "Does Queensland use AEDT?", a: "No. Queensland stays on AEST (UTC+10) all year, so during AEDT Sydney and Melbourne are one hour ahead of Brisbane." },
      { q: "What is the time difference between AEDT and GMT?", a: "AEDT (UTC+11) is 11 hours ahead of GMT. When the UK is on British Summer Time (UTC+1), the gap between London and Sydney is 10 hours." },
      { q: "What is the time difference between AEDT and New York?", a: "AEDT is 16 hours ahead of Eastern Standard Time (UTC−5) and 15 hours ahead of Eastern Daylight Time (UTC−4). Because the hemispheres change clocks at different times, the gap shifts by an hour in several weeks of the year." },
    ],
    relatedTimezones: ["aest", "nzst", "jst", "sgt"],
    relatedCities: ["sydney", "melbourne", "auckland"],
  },

  ast: {
    abbr: "AST", fullName: "Arabia Standard Time",
    ianaTz: "Asia/Riyadh",
    countries: ["Saudi Arabia", "Iraq", "Kuwait", "Qatar", "Bahrain", "Yemen"],
    cities: ["Riyadh", "Jeddah", "Mecca", "Baghdad", "Kuwait City", "Doha", "Manama"],
    description: "Arabia Standard Time (AST) is UTC+3, the permanent time zone of the Arabian Peninsula's western and central states and Iraq. None of these countries observes daylight saving time, so the offset to UTC never changes. It sits one hour behind the Gulf Standard Time used in the UAE and Oman (UTC+4) and the same distance ahead of Eastern European Time in winter. Note that on this site AST means Arabia Standard Time; in North America the same letters usually mean Atlantic Standard Time (UTC−4), used in Puerto Rico and parts of Atlantic Canada.",
    faqs: [
      { q: "What is Arabia Standard Time (AST)?", a: "AST is UTC+3, the standard time of Saudi Arabia, Iraq, Kuwait, Qatar, Bahrain and Yemen. It does not change during the year." },
      { q: "Is AST the same as Atlantic Standard Time?", a: "No. Arabia Standard Time is UTC+3. Atlantic Standard Time, also abbreviated AST, is UTC−4 and is used in places such as Puerto Rico and Nova Scotia in winter. The two are seven hours apart." },
      { q: "Does Saudi Arabia observe daylight saving time?", a: "No. Saudi Arabia has used UTC+3 all year for decades, so Riyadh and Jeddah never change their clocks." },
      { q: "What is the time difference between AST and Dubai?", a: "Dubai uses Gulf Standard Time (UTC+4), so it is one hour ahead of AST. When it is noon in Riyadh it is 1:00 PM in Dubai." },
      { q: "What is the time difference between AST and London?", a: "AST (UTC+3) is 3 hours ahead of London in winter (GMT) and 2 hours ahead in summer (British Summer Time)." },
    ],
    relatedTimezones: ["gst", "msk", "eet", "pkt"],
    relatedCities: ["riyadh", "doha", "kuwait-city", "baghdad"],
  },

  bst: {
    abbr: "BST", fullName: "British Summer Time",
    ianaTz: "Europe/London",
    countries: ["United Kingdom (summer only)"],
    cities: ["London", "Manchester", "Edinburgh", "Cardiff", "Belfast", "Birmingham"],
    description: "British Summer Time (BST) is UTC+1, the daylight saving time of the United Kingdom. Clocks go forward at 1:00 AM GMT on the last Sunday in March and back at 2:00 AM BST on the last Sunday in October, giving lighter evenings through spring and summer. Between those dates London is one hour ahead of Greenwich Mean Time and level with Central European Time in winter. The UK has experimented with other arrangements: from 1968 to 1971 it kept British Standard Time (UTC+1) all year, and during the Second World War it used Double Summer Time (UTC+2). The abbreviation BST can also mean Bangladesh Standard Time (UTC+6), so check the context.",
    faqs: [
      { q: "What is British Summer Time (BST)?", a: "BST is UTC+1, the UK's daylight saving time. It runs from the last Sunday in March to the last Sunday in October." },
      { q: "When do the clocks change in the UK?", a: "Clocks go forward one hour at 1:00 AM on the last Sunday in March (GMT becomes BST) and back one hour at 2:00 AM on the last Sunday in October (BST becomes GMT)." },
      { q: "What is the difference between GMT and BST?", a: "GMT is UTC+0 and is used in the UK in winter. BST is UTC+1 and is used in summer. London is therefore on GMT roughly five months of the year and on BST roughly seven." },
      { q: "Is BST the same as Central European Time?", a: "In winter, Central European Time (UTC+1) matches BST, but the two are not the same zone: when the UK is on BST in summer, central Europe is on CEST (UTC+2), so Paris and Berlin stay one hour ahead of London all year." },
      { q: "Does Ireland use BST?", a: "Ireland uses Irish Standard Time, also UTC+1, over the same dates, so Dublin and London share the same clock time all year." },
    ],
    relatedTimezones: ["gmt", "cest", "utc", "est"],
    relatedCities: ["london", "paris", "new-york"],
  },

  cdt: {
    abbr: "CDT", fullName: "Central Daylight Time",
    ianaTz: "America/Chicago",
    countries: ["United States (central states, summer)", "Canada (Manitoba and parts of Ontario, Saskatchewan border areas, summer)"],
    cities: ["Chicago", "Dallas", "Houston", "Austin", "Minneapolis", "New Orleans", "Kansas City", "Winnipeg"],
    description: "Central Daylight Time (CDT) is UTC−5, the summer clock for the central United States and parts of Canada. It runs from the second Sunday in March to the first Sunday in November, when clocks move one hour ahead of Central Standard Time (CST, UTC−6). The Central zone includes Chicago, Dallas, Houston and the Mississippi valley, and it is home to major commodity and futures trading at the CME Group. Mexico, which once followed the same schedule, ended nationwide daylight saving time in 2022, so Mexico City now stays on CST all year and is an hour behind Chicago in summer.",
    faqs: [
      { q: "What is Central Daylight Time (CDT)?", a: "CDT is UTC−5, the daylight saving time used in the US Central time zone from the second Sunday in March to the first Sunday in November." },
      { q: "What is the difference between CDT and CST?", a: "CST is UTC−6 (winter). CDT is UTC−5 (summer). Moving from CST to CDT puts clocks forward one hour." },
      { q: "Which US states use Central time?", a: "All or most of Illinois, Wisconsin, Minnesota, Iowa, Missouri, Arkansas, Louisiana, Mississippi, Alabama, Oklahoma and Texas, plus parts of several other states, including Kansas, Nebraska, the Dakotas, Tennessee, Kentucky, Indiana, Michigan and Florida." },
      { q: "What is the time difference between CDT and London?", a: "CDT (UTC−5) is 6 hours behind London in summer (BST, UTC+1). For a few weeks in March and in late October the gap is 5 hours because the US and UK change clocks on different dates." },
      { q: "Is Mexico City on CDT?", a: "Not any more. Mexico abolished most daylight saving time in 2022, so Mexico City stays on UTC−6 all year and matches Chicago only in winter." },
    ],
    relatedTimezones: ["cst", "est", "mst", "pdt"],
    relatedCities: ["chicago", "dallas", "mexico-city"],
  },

  cest: {
    abbr: "CEST", fullName: "Central European Summer Time",
    ianaTz: "Europe/Berlin",
    countries: ["Germany", "France", "Italy", "Spain", "Netherlands", "Belgium", "Switzerland", "Austria", "Poland", "Czechia", "Hungary", "Norway", "Sweden", "Denmark"],
    cities: ["Berlin", "Paris", "Rome", "Madrid", "Amsterdam", "Vienna", "Zurich", "Stockholm", "Oslo", "Warsaw", "Prague", "Budapest", "Brussels"],
    description: "Central European Summer Time (CEST) is UTC+2, the daylight saving time of most of continental Europe. Across the European Union, clocks move forward at 01:00 UTC on the last Sunday in March and back at 01:00 UTC on the last Sunday in October, so every country changes at the same instant. CEST places Berlin, Paris, Rome and Madrid two hours ahead of UTC and one hour ahead of London, which is on British Summer Time. Spain follows Central European Time even though most of it lies in the geographic range of UTC+0 or UTC−1, which gives Madrid unusually late sunsets in summer.",
    faqs: [
      { q: "What is CEST?", a: "CEST is Central European Summer Time, UTC+2. It is used from the last Sunday in March to the last Sunday in October by most countries in central and western continental Europe." },
      { q: "What is the difference between CET and CEST?", a: "CET (Central European Time) is UTC+1 and is used in winter. CEST is UTC+2 and is used in summer, one hour later." },
      { q: "When do the clocks change in Europe?", a: "At 01:00 UTC on the last Sunday in March (forward one hour) and the last Sunday in October (back one hour). In Paris and Berlin that is 2:00 AM becoming 3:00 AM in March, and 3:00 AM becoming 2:00 AM in October." },
      { q: "What is the time difference between CEST and London?", a: "CEST (UTC+2) is 1 hour ahead of London in summer, when the UK is on BST (UTC+1). The gap is also 1 hour in winter between CET and GMT." },
      { q: "What is the time difference between CEST and New York?", a: "CEST is 6 hours ahead of Eastern Daylight Time (UTC−4). For a short period in March and late October the gap is 5 hours because the US and Europe switch on different dates." },
    ],
    relatedTimezones: ["cet", "eet", "bst", "edt"],
    relatedCities: ["paris", "berlin", "rome", "madrid"],
  },

  kst: {
    abbr: "KST", fullName: "Korea Standard Time",
    ianaTz: "Asia/Seoul",
    countries: ["South Korea", "North Korea"],
    cities: ["Seoul", "Busan", "Incheon", "Daegu", "Daejeon", "Pyongyang"],
    description: "Korea Standard Time (KST) is UTC+9, the single time zone of South Korea and, since 2018, North Korea. South Korea does not use daylight saving time today, although it ran it briefly in 1987 and 1988 around the Seoul Olympics. KST has the same offset as Japan Standard Time, so Seoul and Tokyo always show the same clock time. North Korea moved its clocks 30 minutes back to UTC+8:30 in 2015 and returned to UTC+9 in May 2018 after the inter-Korean summit. For business, KST is 5 hours ahead of Dubai and 9 hours ahead of London in winter.",
    faqs: [
      { q: "What is Korea Standard Time (KST)?", a: "KST is UTC+9, the standard time of South Korea and North Korea. It stays the same all year." },
      { q: "Does South Korea have daylight saving time?", a: "No. South Korea last used daylight saving time in 1987 and 1988. Clocks remain at UTC+9 throughout the year." },
      { q: "Is KST the same as Japan time?", a: "Yes. Korea Standard Time and Japan Standard Time are both UTC+9, so Seoul and Tokyo have no time difference." },
      { q: "What is the time difference between KST and London?", a: "KST is 9 hours ahead of London in winter (GMT) and 8 hours ahead in summer (BST)." },
      { q: "What is the time difference between KST and New York?", a: "KST is 14 hours ahead of New York in winter (EST) and 13 hours ahead during US daylight saving time (EDT)." },
    ],
    relatedTimezones: ["jst", "sgt", "hkt", "aedt"],
    relatedCities: ["seoul", "tokyo", "beijing"],
  },

  mst: {
    abbr: "MST", fullName: "Mountain Standard Time",
    ianaTz: "America/Denver",
    countries: ["United States (Mountain states, winter; Arizona all year)", "Canada (Alberta, eastern British Columbia, winter)", "Mexico (Sonora)"],
    cities: ["Denver", "Salt Lake City", "Phoenix", "Albuquerque", "Boise", "Calgary", "Edmonton"],
    description: "Mountain Standard Time (MST) is UTC−7, the winter time of the Rocky Mountain region of the United States and Canada. Most Mountain-zone places switch to Mountain Daylight Time (MDT, UTC−6) from the second Sunday in March to the first Sunday in November. Arizona is the major exception: apart from the Navajo Nation, the state stays on MST all year, so in summer Phoenix has the same clock time as Los Angeles rather than Denver. Sonora in Mexico also keeps UTC−7 permanently. MST sits one hour behind Central time and one hour ahead of Pacific time.",
    faqs: [
      { q: "What is Mountain Standard Time (MST)?", a: "MST is UTC−7, the standard time for the US and Canadian Rocky Mountain region during winter." },
      { q: "Does Arizona observe daylight saving time?", a: "Most of Arizona does not. Phoenix and the rest of the state use MST all year, except the Navajo Nation, which follows daylight saving time." },
      { q: "What is the difference between MST and MDT?", a: "MST is UTC−7 and MDT is UTC−6. MDT is used from the second Sunday in March to the first Sunday in November." },
      { q: "What is the time difference between MST and London?", a: "MST is 7 hours behind London in winter (GMT). In summer, Denver on MDT is 7 hours behind London on BST, while Phoenix on MST is 8 hours behind." },
      { q: "What is the time difference between MST and New York?", a: "MST is 2 hours behind Eastern Standard Time. Over the summer, Denver is 2 hours behind New York, while Phoenix is 3 hours behind." },
    ],
    relatedTimezones: ["cst", "pst", "pdt", "est", "mdt"],
    relatedCities: ["los-angeles", "chicago", "vancouver"],
  },

  nzst: {
    abbr: "NZST", fullName: "New Zealand Standard Time",
    ianaTz: "Pacific/Auckland",
    countries: ["New Zealand", "Antarctica (Ross Dependency)"],
    cities: ["Auckland", "Wellington", "Christchurch", "Hamilton", "Dunedin"],
    description: "New Zealand Standard Time (NZST) is UTC+12, used in winter by New Zealand. From the last Sunday in September to the first Sunday in April the country moves to New Zealand Daylight Time (NZDT, UTC+13), which is why Auckland is one of the first major cities in the world to start each new day. The Chatham Islands keep their own zone, 45 minutes ahead of the mainland (UTC+12:45 standard, UTC+13:45 in summer). NZST is two hours ahead of Sydney's winter time. Auckland is 11 hours ahead of London in July (NZST vs BST) and 13 hours ahead in January (NZDT vs GMT), so calls between New Zealand and Europe or the Americas fall at the edge of the working day.",
    faqs: [
      { q: "What is New Zealand Standard Time (NZST)?", a: "NZST is UTC+12, used in New Zealand from the first Sunday in April to the last Sunday in September." },
      { q: "When does New Zealand change its clocks?", a: "Clocks go forward one hour at 2:00 AM on the last Sunday in September (NZST to NZDT) and back one hour at 3:00 AM on the first Sunday in April (NZDT to NZST)." },
      { q: "What is the time difference between NZST and Sydney?", a: "In winter, Auckland (NZST, UTC+12) is 2 hours ahead of Sydney (AEST, UTC+10). In summer, both are on daylight saving, so the gap is 2 hours (NZDT UTC+13 vs AEDT UTC+11), with small differences in the weeks when only one country has changed." },
      { q: "What is the time difference between NZST and London?", a: "NZST is 12 hours ahead of London in winter (GMT). When New Zealand is on NZDT and the UK on GMT the gap is 13 hours; when both are on daylight saving at different times it can be 11 or 12." },
      { q: "Does the Chatham Islands use NZST?", a: "No. The Chatham Islands use Chatham Standard Time, UTC+12:45, which is 45 minutes ahead of mainland New Zealand." },
    ],
    relatedTimezones: ["aedt", "aest", "jst", "sgt", "nzdt", "sst"],
    relatedCities: ["auckland", "sydney", "melbourne"],
  },

  pdt: {
    abbr: "PDT", fullName: "Pacific Daylight Time",
    ianaTz: "America/Los_Angeles",
    countries: ["United States (California, Oregon, Washington, Nevada — summer)", "Canada (British Columbia — UTC−7 year-round under current rules)"],
    cities: ["Los Angeles", "San Francisco", "Seattle", "San Diego", "Portland", "Las Vegas", "Vancouver"],
    description: "Pacific Daylight Time (PDT) is UTC−7, the summer time of the US west coast. It starts on the second Sunday in March, when clocks jump from 2:00 AM to 3:00 AM, and ends on the first Sunday in November, when they fall back to PST (UTC−8). Vancouver has traditionally switched seasonally with the US Pacific zone, although the newest time zone rules keep it on UTC−7 year-round. The Pacific zone covers Hollywood and Silicon Valley, so many film, technology and gaming announcements are timed to 9:00 or 10:00 AM PDT. During PDT, Los Angeles is 3 hours behind New York, 8 hours behind London on BST and 15 hours behind Tokyo.",
    faqs: [
      { q: "What is Pacific Daylight Time (PDT)?", a: "PDT is UTC−7, the daylight saving time of the Pacific zone, observed from the second Sunday in March to the first Sunday in November." },
      { q: "What is the difference between PST and PDT?", a: "PST is UTC−8 (winter) and PDT is UTC−7 (summer). Moving to PDT puts clocks forward one hour." },
      { q: "What is the time difference between PDT and London?", a: "PDT is 8 hours behind London in summer (BST). In the weeks in March and late October when the US and UK are on different schedules, the gap is 7 hours." },
      { q: "What is the time difference between PDT and Dubai?", a: "Dubai (UTC+4) is 11 hours ahead of PDT. When PST is in effect in winter, Dubai is 12 hours ahead." },
      { q: "Which cities use Pacific time?", a: "Los Angeles, San Francisco, San Diego, Seattle, Portland, Las Vegas, along with most of California, Oregon, Washington and Nevada. Vancouver also uses Pacific time, and sits at UTC−7 year-round under the newest time zone rules." },
    ],
    relatedTimezones: ["pst", "mst", "cdt", "edt", "hst"],
    relatedCities: ["los-angeles", "seattle", "vancouver"],
  },

  pkt: {
    abbr: "PKT", fullName: "Pakistan Standard Time",
    ianaTz: "Asia/Karachi",
    countries: ["Pakistan"],
    cities: ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Peshawar", "Quetta"],
    description: "Pakistan Standard Time (PKT) is UTC+5, the single time zone covering the whole of Pakistan. Daylight saving time was tried briefly in 2002 and again in 2008 and 2009 but has not been used since, so Karachi, Lahore and Islamabad keep the same clock all year. PKT is one hour ahead of Dubai and 30 minutes behind India Standard Time (UTC+5:30), an unusual half-hour offset that catches many schedulers out. Pakistan's federal government works Monday to Friday, with a shortened Friday for congregational prayers, which shapes the best times to call.",
    faqs: [
      { q: "What is Pakistan Standard Time (PKT)?", a: "PKT is UTC+5, the standard time of the whole of Pakistan. It does not change during the year." },
      { q: "Does Pakistan have daylight saving time?", a: "Not currently. Pakistan used daylight saving time briefly in 2002, 2008 and 2009 but has not used it since." },
      { q: "What is the time difference between Pakistan and India?", a: "India Standard Time (UTC+5:30) is 30 minutes ahead of PKT. When it is 12:00 noon in Lahore it is 12:30 PM in Delhi." },
      { q: "What is the time difference between Pakistan and Dubai?", a: "Dubai (UTC+4) is 1 hour behind PKT. When it is 5:00 PM in Karachi it is 4:00 PM in Dubai." },
      { q: "What is the time difference between Pakistan and London?", a: "PKT is 5 hours ahead of London in winter (GMT) and 4 hours ahead in summer (BST)." },
    ],
    relatedTimezones: ["ist", "gst", "ast", "sgt"],
    relatedCities: ["karachi", "lahore", "islamabad", "dubai"],
  },

  // ── Keyword expansion batch 1 (2026-12-16) ─────────────────────────────

  mdt: {
    abbr: "MDT", fullName: "Mountain Daylight Time",
    ianaTz: "America/Denver",
    countries: ["United States (Mountain states, summer)", "Canada (Alberta, eastern British Columbia, summer)"],
    cities: ["Denver", "Salt Lake City", "Albuquerque", "Boise", "Calgary", "Edmonton"],
    description: "Mountain Daylight Time (MDT) is UTC−6, the daylight saving time of the Rocky Mountain region of the United States and Canada. It runs from the second Sunday in March to the first Sunday in November, when Denver, Salt Lake City, Albuquerque, Boise, Calgary and Edmonton move one hour ahead of Mountain Standard Time (MST, UTC−7). Most of Arizona is the famous exception: Phoenix stays on MST all year, so in summer it matches Los Angeles rather than Denver, although the Navajo Nation in north-eastern Arizona does observe daylight saving time. Yukon also keeps UTC−7 permanently.",
    faqs: [
      { q: "What is Mountain Daylight Time (MDT)?", a: "MDT is UTC−6, the summer clock for the US and Canadian Mountain time zone, used from the second Sunday in March to the first Sunday in November." },
      { q: "What is the difference between MDT and MST?", a: "MST (Mountain Standard Time) is UTC−7 and is used in winter. MDT is UTC−6 and is used in summer, one hour later. Denver switches between the two; Phoenix stays on MST all year." },
      { q: "Does Arizona use MDT?", a: "Most of Arizona does not. Phoenix remains on MST (UTC−7) year-round, so during MDT Denver is 1 hour ahead of Phoenix. The Navajo Nation is the exception and does observe daylight saving time." },
      { q: "What is the time difference between MDT and London?", a: "Denver on MDT (UTC−6) is 7 hours behind London while the UK is on British Summer Time (UTC+1). In the March and late-October transition weeks, when London is still or again on GMT, Denver is 6 hours behind London." },
      { q: "What is the time difference between MDT and New York?", a: "Denver on MDT is 2 hours behind New York on Eastern Daylight Time (UTC−4), because both regions change clocks on the same US dates." },
    ],
    relatedTimezones: ["mst", "cdt", "pdt", "cst"],
    relatedCities: ["chicago", "los-angeles", "vancouver"],
  },

  akst: {
    abbr: "AKST", fullName: "Alaska Standard Time",
    ianaTz: "America/Anchorage",
    countries: ["United States (Alaska, winter)"],
    cities: ["Anchorage", "Juneau", "Fairbanks", "Sitka", "Ketchikan"],
    description: "Alaska Standard Time (AKST) is UTC−9, the winter time for most of Alaska, including Anchorage, Juneau and Fairbanks. From the second Sunday in March to the first Sunday in November the state moves to Alaska Daylight Time (AKDT, UTC−8). The Aleutian Islands west of 169°30′W are the exception, keeping Hawaii–Aleutian Time one hour further behind. Alaska consolidated into a single time zone in 1983; before that the state spanned four zones, which made even in-state scheduling complicated. AKST sits one hour behind Pacific time and four hours behind Eastern time throughout the year.",
    faqs: [
      { q: "What is Alaska Standard Time (AKST)?", a: "AKST is UTC−9, the standard time for most of Alaska, including Anchorage, Juneau and Fairbanks, used from early November to mid-March." },
      { q: "Does Alaska observe daylight saving time?", a: "Yes. Alaska switches to Alaska Daylight Time (AKDT, UTC−8) on the second Sunday in March and returns to AKST on the first Sunday in November, on the same dates as the rest of the United States." },
      { q: "What is the time difference between Anchorage and Seattle?", a: "Anchorage is 1 hour behind Seattle throughout the year: AKST (UTC−9) against PST (UTC−8) in winter, and AKDT (UTC−8) against PDT (UTC−7) in summer." },
      { q: "What is the time difference between AKST and Hawaii?", a: "Anchorage on AKST (UTC−9) is 1 hour ahead of Honolulu on Hawaii Standard Time (UTC−10) in winter. In summer Anchorage moves to AKDT (UTC−8) while Hawaii does not change, so Anchorage is 2 hours ahead of Honolulu." },
      { q: "Which part of Alaska is not on AKST?", a: "The Aleutian Islands west of 169°30′W use Hawaii–Aleutian Time, one hour behind the rest of Alaska: UTC−10 in winter and UTC−9 in summer." },
    ],
    relatedTimezones: ["hst", "pst", "pdt", "mst"],
    relatedCities: ["seattle", "vancouver", "los-angeles"],
  },

  hst: {
    abbr: "HST", fullName: "Hawaii Standard Time",
    ianaTz: "Pacific/Honolulu",
    countries: ["United States (Hawaii)", "United States (Aleutian Islands, winter)"],
    cities: ["Honolulu", "Hilo", "Kailua-Kona", "Lihue", "Adak"],
    description: "Hawaii Standard Time (HST) is UTC−10, the permanent time zone of Hawaii. The state does not observe daylight saving time and has not done so since 1947, so Honolulu, Hilo and the other islands keep the same clock all year. The Aleutian Islands of Alaska share the HST offset in winter but move to Hawaii–Aleutian Daylight Time (UTC−9) in summer, which Hawaii never does. Because the mainland United States changes clocks and Hawaii does not, the gap between Honolulu and the West Coast grows by an hour every March and shrinks again in November.",
    faqs: [
      { q: "What is Hawaii Standard Time (HST)?", a: "HST is UTC−10, the permanent time zone of Hawaii. It is used all year with no daylight saving time." },
      { q: "Does Hawaii observe daylight saving time?", a: "No. Hawaii last observed daylight saving time in 1947 and stays on HST (UTC−10) throughout the year." },
      { q: "What is the time difference between Hawaii and Los Angeles?", a: "Honolulu is 2 hours behind Los Angeles in winter, when California is on PST (UTC−8), and 3 hours behind Los Angeles in summer, when California moves to PDT (UTC−7) and Hawaii does not change." },
      { q: "What is the time difference between HST and New York?", a: "Honolulu (UTC−10) is 5 hours behind New York in winter (EST, UTC−5) and 6 hours behind New York in summer (EDT, UTC−4)." },
      { q: "What is the time difference between HST and Tokyo?", a: "Tokyo (JST, UTC+9) is 19 hours ahead of Honolulu (UTC−10), so when it is noon on Monday in Tokyo it is still 5:00 PM on Sunday in Honolulu." },
    ],
    relatedTimezones: ["akst", "pst", "sst", "pdt"],
    relatedCities: ["los-angeles", "auckland", "tokyo"],
  },

  acst: {
    abbr: "ACST", fullName: "Australian Central Standard Time",
    ianaTz: "Australia/Adelaide",
    countries: ["Australia (South Australia in winter, Northern Territory year-round)", "Australia (Broken Hill, New South Wales, in winter)"],
    cities: ["Adelaide", "Darwin", "Alice Springs", "Broken Hill", "Port Augusta"],
    description: "Australian Central Standard Time (ACST) is UTC+9:30, the half-hour time zone of South Australia and the Northern Territory. Adelaide moves to Australian Central Daylight Time (ACDT, UTC+10:30) from the first Sunday in October to the first Sunday in April, but the Northern Territory never changes its clocks, so Darwin stays on ACST all year. Broken Hill, although in New South Wales, also follows central time. The half-hour offset puts Adelaide exactly 30 minutes behind Sydney in every season, an arrangement dating from 1899, when South Australia moved its clocks back half an hour from eastern time.",
    faqs: [
      { q: "What is Australian Central Standard Time (ACST)?", a: "ACST is UTC+9:30, used by South Australia in winter and by the Northern Territory all year. Adelaide and Darwin are its main cities." },
      { q: "Does Adelaide observe daylight saving time?", a: "Yes. Adelaide moves to ACDT (UTC+10:30) on the first Sunday in October and returns to ACST on the first Sunday in April. Darwin and the Northern Territory stay on ACST year-round." },
      { q: "What is the time difference between Adelaide and Sydney?", a: "Adelaide is 30 minutes behind Sydney throughout the year, because both cities change clocks on the same dates: ACST (UTC+9:30) against AEST (UTC+10) in winter, and ACDT (UTC+10:30) against AEDT (UTC+11) in summer." },
      { q: "What is the time difference between Darwin and Sydney?", a: "Darwin stays on ACST (UTC+9:30), so Darwin is 30 minutes behind Sydney in winter and 1 hour 30 minutes behind Sydney in summer, when Sydney is on AEDT (UTC+11)." },
      { q: "What is the time difference between ACST and Perth?", a: "ACST (UTC+9:30) is 1 hour 30 minutes ahead of Perth on AWST (UTC+8). In summer Adelaide on ACDT (UTC+10:30) is 2 hours 30 minutes ahead of Perth, while Darwin remains 1 hour 30 minutes ahead." },
    ],
    relatedTimezones: ["aest", "aedt", "awst", "nzst"],
    relatedCities: ["sydney", "melbourne", "perth"],
  },

  awst: {
    abbr: "AWST", fullName: "Australian Western Standard Time",
    ianaTz: "Australia/Perth",
    countries: ["Australia (Western Australia)"],
    cities: ["Perth", "Fremantle", "Broome", "Bunbury", "Geraldton"],
    description: "Australian Western Standard Time (AWST) is UTC+8, the permanent time zone of Western Australia, Australia's largest state. Perth, Fremantle and Broome keep the same clock all year: Western Australia trialled daylight saving time from 2006 to 2009, but voters rejected it in a 2009 referendum, the fourth time they had done so. AWST shares its offset with Singapore, Hong Kong, Beijing and Manila, which makes Perth a convenient base for business with East and Southeast Asia. The gap to Sydney widens from two hours to three when the eastern states move to daylight saving time in October.",
    faqs: [
      { q: "What is Australian Western Standard Time (AWST)?", a: "AWST is UTC+8, the permanent time zone of Western Australia, including Perth. It does not change during the year." },
      { q: "Does Perth observe daylight saving time?", a: "No. Western Australia trialled daylight saving time between 2006 and 2009, but a 2009 referendum rejected it, and Perth has stayed on AWST (UTC+8) since." },
      { q: "Is Perth time the same as Singapore time?", a: "Yes. Perth and Singapore are both at UTC+8 year-round, with no time difference. Hong Kong, Beijing and Manila share the same offset." },
      { q: "What is the time difference between Perth and Sydney?", a: "Perth is 2 hours behind Sydney in winter, when Sydney is on AEST (UTC+10), and 3 hours behind Sydney in summer, when Sydney moves to AEDT (UTC+11) and Perth does not change." },
      { q: "What is the time difference between AWST and London?", a: "Perth (UTC+8) is 8 hours ahead of London in winter (GMT) and 7 hours ahead of London in summer (BST)." },
    ],
    relatedTimezones: ["sgt", "acst", "aest", "hkt"],
    relatedCities: ["perth", "singapore", "sydney"],
  },

  nzdt: {
    abbr: "NZDT", fullName: "New Zealand Daylight Time",
    ianaTz: "Pacific/Auckland",
    countries: ["New Zealand (summer only)", "Antarctica (Ross Dependency, summer only)"],
    cities: ["Auckland", "Wellington", "Christchurch", "Hamilton", "Dunedin"],
    description: "New Zealand Daylight Time (NZDT) is UTC+13, the daylight saving time of New Zealand. Clocks go forward at 2:00 AM on the last Sunday in September and back at 3:00 AM on the first Sunday in April, so NZDT covers the Southern Hemisphere summer, including Christmas and New Year. At UTC+13 Auckland is among the first major cities in the world to begin each new day, a full calendar day ahead of places such as Hawaii and American Samoa. The Chatham Islands run 45 minutes further ahead again, at UTC+13:45 during daylight saving time.",
    faqs: [
      { q: "What is New Zealand Daylight Time (NZDT)?", a: "NZDT is UTC+13, New Zealand's daylight saving time, used from the last Sunday in September to the first Sunday in April." },
      { q: "When does NZDT start and end?", a: "NZDT starts at 2:00 AM on the last Sunday in September, when clocks move forward to 3:00 AM, and ends at 3:00 AM on the first Sunday in April, when clocks move back to NZST (UTC+12)." },
      { q: "What is the time difference between NZDT and Sydney?", a: "Auckland on NZDT (UTC+13) is 2 hours ahead of Sydney on AEDT (UTC+11) for most of the summer. For about a week in late September, after New Zealand has changed clocks but New South Wales has not, Auckland is 3 hours ahead of Sydney." },
      { q: "What is the time difference between NZDT and London?", a: "Auckland on NZDT is 13 hours ahead of London while the UK is on GMT, as in January. During the brief overlaps when the UK is on British Summer Time (UTC+1), Auckland is 12 hours ahead of London." },
      { q: "What is the time difference between NZDT and Los Angeles?", a: "Auckland on NZDT (UTC+13) is 21 hours ahead of Los Angeles on PST (UTC−8) and 20 hours ahead of Los Angeles on PDT (UTC−7), so it is usually the next calendar day in New Zealand." },
    ],
    relatedTimezones: ["nzst", "aedt", "aest", "sst"],
    relatedCities: ["auckland", "sydney", "melbourne"],
  },

  wat: {
    abbr: "WAT", fullName: "West Africa Time",
    ianaTz: "Africa/Lagos",
    countries: ["Nigeria", "Cameroon", "Niger", "Chad", "Benin", "Gabon", "Angola", "Algeria", "Tunisia"],
    cities: ["Lagos", "Abuja", "Douala", "Yaounde", "Algiers", "Tunis", "Luanda"],
    description: "West Africa Time (WAT) is UTC+1, the permanent time zone of Nigeria and much of west-central Africa, including Cameroon, Niger, Chad, Benin, Gabon and Angola. Algeria and Tunisia also keep UTC+1 year-round. No WAT country observes daylight saving time, so Lagos and Abuja keep the same offset in every season. WAT matches Central European Time in winter, which makes working hours with Paris and Berlin simple for half the year; when Europe moves to CEST in summer, Lagos falls one hour behind continental Europe and level with London on British Summer Time.",
    faqs: [
      { q: "What is West Africa Time (WAT)?", a: "WAT is UTC+1, the standard time of Nigeria, Cameroon, Niger, Chad, Benin, Gabon, Angola, Algeria and Tunisia. It is used all year with no daylight saving time." },
      { q: "Does Nigeria observe daylight saving time?", a: "No. Lagos, Abuja and the rest of Nigeria stay on WAT (UTC+1) throughout the year." },
      { q: "What is the time difference between Lagos and London?", a: "Lagos (UTC+1) is 1 hour ahead of London in winter (GMT). In summer, when London moves to British Summer Time (UTC+1), Lagos and London show the same time." },
      { q: "What is the time difference between WAT and Paris?", a: "Lagos and Paris are level in winter, when Paris is on CET (UTC+1). In summer Paris moves to CEST (UTC+2), so Paris is 1 hour ahead of Lagos." },
      { q: "What is the time difference between WAT and Dubai?", a: "Dubai (GST, UTC+4) is 3 hours ahead of Lagos (UTC+1) throughout the year, because neither place changes its clocks." },
    ],
    relatedTimezones: ["gmt", "cet", "cat", "eat"],
    relatedCities: ["lagos", "london", "accra"],
  },

  cat: {
    abbr: "CAT", fullName: "Central Africa Time",
    ianaTz: "Africa/Johannesburg",
    countries: ["Zambia", "Zimbabwe", "Malawi", "Mozambique", "Botswana", "Namibia", "Burundi", "Rwanda"],
    cities: ["Lusaka", "Harare", "Maputo", "Gaborone", "Windhoek", "Lilongwe", "Kigali", "Johannesburg"],
    description: "Central Africa Time (CAT) is UTC+2, the permanent time zone of Zambia, Zimbabwe, Malawi, Mozambique, Botswana, Namibia, Burundi and Rwanda, as well as the eastern part of the Democratic Republic of the Congo. No CAT country observes daylight saving time; Namibia, the last to try it, abolished its seasonal clock change in 2017. CAT has exactly the same offset as South Africa Standard Time (SAST): Johannesburg and Lusaka always show the same time, and the two abbreviations simply reflect regional naming — SAST is the label used in South Africa, Lesotho and Eswatini, while CAT is used further north.",
    faqs: [
      { q: "What is Central Africa Time (CAT)?", a: "CAT is UTC+2, the standard time of Zambia, Zimbabwe, Malawi, Mozambique, Botswana, Namibia, Burundi and Rwanda. It is used all year with no daylight saving time." },
      { q: "What is the difference between CAT and SAST?", a: "There is no time difference. Central Africa Time and South Africa Standard Time are both UTC+2 year-round, so Lusaka and Johannesburg always show the same clock time; only the regional name differs." },
      { q: "Does any CAT country observe daylight saving time?", a: "No. Namibia was the last Central Africa Time country to change clocks seasonally and abolished daylight saving time in 2017." },
      { q: "What is the time difference between CAT and London?", a: "Lusaka and Harare (UTC+2) are 2 hours ahead of London in winter (GMT) and 1 hour ahead of London in summer (BST)." },
      { q: "What is the time difference between CAT and Nairobi?", a: "Nairobi uses East Africa Time (UTC+3), so Nairobi is 1 hour ahead of Lusaka and the rest of the CAT zone throughout the year." },
    ],
    relatedTimezones: ["sast", "wat", "eat", "eet"],
    relatedCities: ["johannesburg", "nairobi", "lagos"],
  },

  wib: {
    abbr: "WIB", fullName: "Western Indonesian Time",
    ianaTz: "Asia/Jakarta",
    countries: ["Indonesia (Java, Sumatra, West and Central Kalimantan)"],
    cities: ["Jakarta", "Surabaya", "Bandung", "Medan", "Semarang", "Palembang"],
    description: "Western Indonesian Time (WIB, Waktu Indonesia Barat) is UTC+7, the time zone of Java, Sumatra and western Kalimantan, including the capital, Jakarta. Indonesia spans three time zones: WIB in the west, WITA (UTC+8) in Bali and Sulawesi, and WIT (UTC+9) in Papua. None of them observes daylight saving time, so Jakarta keeps the same offset all year. WIB shares its offset with Indochina Time, meaning Jakarta, Bangkok and Hanoi always show the same time, while Singapore and Kuala Lumpur sit one hour ahead — a gap that matters for the region's dense flight and business traffic.",
    faqs: [
      { q: "What is Western Indonesian Time (WIB)?", a: "WIB is UTC+7, the time zone of western Indonesia, including Jakarta, Surabaya, Bandung and Medan. It is used all year with no daylight saving time." },
      { q: "How many time zones does Indonesia have?", a: "Indonesia has three: WIB (UTC+7) in Java and Sumatra, WITA (UTC+8) in Bali, Sulawesi and East Kalimantan, and WIT (UTC+9) in Maluku and Papua." },
      { q: "What is the time difference between Jakarta and Singapore?", a: "Singapore (UTC+8) is 1 hour ahead of Jakarta (UTC+7) throughout the year." },
      { q: "Is Jakarta time the same as Bangkok time?", a: "Yes. Jakarta on WIB and Bangkok on Indochina Time are both UTC+7 year-round, with no time difference." },
      { q: "What is the time difference between WIB and Dubai?", a: "Jakarta (UTC+7) is 3 hours ahead of Dubai (GST, UTC+4) throughout the year, because neither place observes daylight saving time." },
    ],
    relatedTimezones: ["ict", "sgt", "myt", "ist"],
    relatedCities: ["jakarta", "bangkok", "singapore"],
  },

  pht: {
    abbr: "PHT", fullName: "Philippine Time",
    ianaTz: "Asia/Manila",
    countries: ["Philippines"],
    cities: ["Manila", "Quezon City", "Cebu City", "Davao City", "Makati"],
    description: "Philippine Time (PHT) is UTC+8, the single permanent time zone of the Philippines, covering Manila, Quezon City, Cebu and Davao. The country does not observe daylight saving time; a brief experiment in 1978 was never repeated. PHT shares its offset with Singapore, Hong Kong, Beijing, Taipei and Perth, placing Manila in the same working day as most of East and Southeast Asia's financial centres. The Philippines' large overseas workforce and business-process-outsourcing industry make PHT conversions to North American and Gulf time zones some of the most commonly needed in the region.",
    faqs: [
      { q: "What is Philippine Time (PHT)?", a: "PHT is UTC+8, the standard time of the whole Philippines, including Manila, Cebu and Davao. It is used all year with no daylight saving time." },
      { q: "Does the Philippines observe daylight saving time?", a: "No. The Philippines briefly used daylight saving time in 1978 but has kept PHT (UTC+8) unchanged since." },
      { q: "Is Manila time the same as Singapore time?", a: "Yes. Manila and Singapore are both at UTC+8 year-round, with no time difference. Hong Kong, Beijing and Perth share the same offset." },
      { q: "What is the time difference between PHT and Tokyo?", a: "Tokyo (JST, UTC+9) is 1 hour ahead of Manila (UTC+8) throughout the year." },
      { q: "What is the time difference between Manila and Dubai?", a: "Manila (UTC+8) is 4 hours ahead of Dubai (GST, UTC+4) throughout the year, because neither place changes its clocks." },
    ],
    relatedTimezones: ["sgt", "myt", "hkt", "wib"],
    relatedCities: ["manila", "singapore", "hong-kong"],
  },

  npt: {
    abbr: "NPT", fullName: "Nepal Time",
    ianaTz: "Asia/Kathmandu",
    countries: ["Nepal"],
    cities: ["Kathmandu", "Pokhara", "Lalitpur", "Biratnagar", "Bhaktapur"],
    description: "Nepal Time (NPT) is UTC+5:45, one of the world's few quarter-hour time zones and the only one at this offset. Nepal adopted it on 1 January 1986, moving its clocks 15 minutes ahead of India Standard Time to assert a distinct national time. Kathmandu, Pokhara and the rest of the country keep NPT all year; Nepal does not observe daylight saving time. The unusual offset means conversions rarely land on the hour: Nepal is 15 minutes ahead of India, 15 minutes behind Bangladesh, and 1 hour 45 minutes ahead of Dubai, so meeting invitations involving Kathmandu need particular care.",
    faqs: [
      { q: "What is Nepal Time (NPT)?", a: "NPT is UTC+5:45, the permanent time zone of Nepal, including Kathmandu and Pokhara. It is one of the world's few quarter-hour offsets." },
      { q: "Why is Nepal 15 minutes ahead of India?", a: "Nepal moved its clocks from UTC+5:30 to UTC+5:45 on 1 January 1986 to establish a time distinct from India Standard Time. Kathmandu is therefore 15 minutes ahead of Delhi and Mumbai." },
      { q: "Does Nepal observe daylight saving time?", a: "No. Nepal keeps NPT (UTC+5:45) throughout the year and does not change its clocks seasonally." },
      { q: "What is the time difference between Kathmandu and Dhaka?", a: "Dhaka uses Bangladesh Standard Time (UTC+6), so Dhaka is 15 minutes ahead of Kathmandu (UTC+5:45) throughout the year." },
      { q: "What is the time difference between NPT and London?", a: "Kathmandu (UTC+5:45) is 5 hours 45 minutes ahead of London in winter (GMT) and 4 hours 45 minutes ahead of London in summer (BST)." },
    ],
    relatedTimezones: ["ist", "pkt", "gst", "sgt"],
    relatedCities: ["kathmandu", "delhi", "dhaka"],
  },

  sst: {
    abbr: "SST", fullName: "Samoa Standard Time",
    ianaTz: "Pacific/Pago_Pago",
    countries: ["American Samoa", "Niue (Niue Time, same offset)"],
    cities: ["Pago Pago", "Tafuna", "Alofi"],
    description: "Samoa Standard Time (SST) is UTC−11, the permanent time zone of American Samoa, the United States territory whose capital is Pago Pago. Niue keeps the same UTC−11 offset. American Samoa does not observe daylight saving time. SST is easily confused with the time in the independent country of Samoa, just 160 kilometres away: Apia jumped across the International Date Line in December 2011 and now keeps UTC+13 year-round, so Apia and Pago Pago show the same clock time but sit a full calendar day apart. Few neighbouring places on Earth illustrate the date line so sharply.",
    faqs: [
      { q: "What is Samoa Standard Time (SST)?", a: "SST is UTC−11, the standard time of American Samoa, including Pago Pago. It is used all year with no daylight saving time." },
      { q: "Is SST the time in the country of Samoa?", a: "No. SST (UTC−11) is used in American Samoa. The independent country of Samoa, whose capital is Apia, crossed the International Date Line in 2011 and keeps UTC+13 year-round, a full day ahead of Pago Pago." },
      { q: "What is the time difference between Pago Pago and Apia?", a: "Apia (UTC+13) is 24 hours ahead of Pago Pago (UTC−11), so the two capitals show the same clock time but on different calendar days." },
      { q: "What is the time difference between SST and Hawaii?", a: "Honolulu (HST, UTC−10) is 1 hour ahead of Pago Pago (UTC−11) throughout the year, because neither place observes daylight saving time." },
      { q: "What is the time difference between SST and Los Angeles?", a: "Pago Pago (UTC−11) is 3 hours behind Los Angeles in winter (PST, UTC−8) and 4 hours behind Los Angeles in summer (PDT, UTC−7)." },
    ],
    relatedTimezones: ["hst", "nzdt", "nzst", "pst"],
    relatedCities: ["auckland", "los-angeles"],
  },

};

/**
 * An abbreviation denotes a DEFINED offset, not whatever offset its IANA
 * zone happens to be on today: MDT is UTC-6 even in December, when Denver
 * is on MST (UTC-7). Daylight/Summer abbreviations take the zone's
 * daylight offset, Standard abbreviations the standard offset, fixed
 * zones are the same either way. Entries whose name carries no
 * Standard/Daylight/Summer marker but whose zone observes DST (GMT, CET,
 * EET, WET) set offsetType explicitly above.
 */
export function getAbbreviationOffsetType(data) {
  if (data.offsetType) return data.offsetType;
  return /daylight|summer/i.test(data.fullName) ? 'daylight' : 'standard';
}

export function getDefinedOffset(data, facts = getZoneFacts(data.ianaTz)) {
  const type = getAbbreviationOffsetType(data);
  const offset = type === 'daylight' ? facts.daylightOffset : facts.standardOffset;
  const counterpart = Object.values(TIMEZONE_DATA).find(other =>
    other.abbr !== data.abbr && other.ianaTz === data.ianaTz &&
    getAbbreviationOffsetType(other) !== type);
  return {
    type,
    offset,
    label: formatOffset(offset),
    inEffect: offset === facts.currentOffset,
    // CET/CEST entries use different representative cities (Paris/Berlin),
    // so fall back to the abbreviation Intl reports as currently in effect.
    counterpartAbbr: counterpart?.abbr ||
      (offset !== facts.currentOffset && /^[A-Z]{2,5}$/.test(facts.currentName) ? facts.currentName : null),
  };
}

export function getAllTimezoneKeys() {
  return Object.keys(TIMEZONE_DATA);
}

export function getTimezoneData(key) {
  return TIMEZONE_DATA[key] || null;
}
