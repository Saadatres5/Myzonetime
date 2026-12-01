/**
 * timezoneData.js
 * Data for all /timezone/:tz pages — unique content, FAQs, schema per timezone.
 */

export const TIMEZONE_DATA = {
  utc: {
    abbr: 'UTC', fullName: 'Coordinated Universal Time', offset: '+0:00', utcLabel: 'UTC+0',
    ianaTz: 'UTC', dst: false,
    countries: ['Used worldwide as the international time standard'],
    cities: ['Reykjavik', 'Accra', 'Dakar', 'Monrovia', 'Abidjan'],
    description: 'Coordinated Universal Time (UTC) is the primary time standard by which the world regulates clocks and time. It is maintained by a network of over 400 atomic clocks in 70 national laboratories worldwide, coordinated by the International Bureau of Weights and Measures (BIPM). UTC replaced Greenwich Mean Time (GMT) as the world standard in 1972 and serves as the reference point from which all other time zones are calculated. UTC+0 is observed as a local time in Iceland, Ghana, and several West African nations, and is used universally in aviation, maritime navigation, computing, and international broadcasting.',
    faqs: [
      { q: 'What is UTC?', a: 'UTC (Coordinated Universal Time) is the world\'s primary time standard, maintained by atomic clocks and used as the reference point for all other time zones. It replaced GMT as the international standard in 1972.' },
      { q: 'What is the difference between UTC and GMT?', a: 'UTC and GMT are both UTC+0, but they differ technically. UTC is maintained by atomic clocks and is the international civil standard. GMT is a time zone based on solar time at the Greenwich meridian. For practical purposes of telling the time, they are identical.' },
      { q: 'Which countries use UTC as their local time?', a: 'Iceland (year-round), Ghana, Ivory Coast, Senegal, Guinea, Togo, Burkina Faso, Mali, Sierra Leone, and several other West African countries use UTC+0 as their permanent local time.' },
      { q: 'Why is UTC used in aviation and computing?', a: 'UTC provides a single unambiguous reference time that eliminates confusion caused by different time zones and daylight saving schedules. Aviation uses UTC (called Zulu time) for flight plans and communications. Computing systems log events in UTC to allow accurate cross-timezone comparison.' },
    ],
    relatedTimezones: ['gmt', 'est', 'cet', 'ist'],
    relatedCities: ['london', 'reykjavik'],
  },

  gmt: {
    abbr: 'GMT', fullName: 'Greenwich Mean Time', offset: '+0:00', utcLabel: 'UTC+0',
    ianaTz: 'Europe/London', dst: false,
    countries: ['United Kingdom (winter)', 'Ireland (winter)', 'Portugal (winter)', 'Ghana', 'Iceland'],
    cities: ['London', 'Dublin', 'Lisbon', 'Reykjavik', 'Accra', 'Dakar'],
    description: 'Greenwich Mean Time (GMT) is the time zone at UTC+0, historically defined by the mean solar time at the Royal Observatory in Greenwich, London. It is the time standard from which all other world time zones are offset. In winter, the United Kingdom, Ireland, and Portugal observe GMT. In summer, these countries switch to daylight saving time (BST, WEST respectively). GMT itself does not change—it remains at UTC+0 year-round. Some countries (like Ghana and Iceland) use GMT as a permanent local time without seasonal adjustments.',
    faqs: [
      { q: 'What is GMT?', a: 'GMT (Greenwich Mean Time) is the time at UTC+0, historically defined by the mean solar time at the Royal Observatory in Greenwich, London. It is the baseline from which all other time zones are measured.' },
      { q: 'Is GMT the same as UTC?', a: 'For practical purposes of telling the time, yes—both are UTC+0. The difference is technical: UTC is maintained by atomic clocks, while GMT is based on the Earth\'s rotation. They are never more than 0.9 seconds apart.' },
      { q: 'Which countries are in GMT?', a: 'The UK and Ireland use GMT in winter (switching to BST in summer). Portugal uses WET (Western European Time, also UTC+0) in winter. Iceland and Ghana use UTC+0 year-round.' },
      { q: 'What countries are currently on GMT year-round?', a: 'Iceland uses UTC+0 permanently. Most West African countries (Ghana, Ivory Coast, Senegal, Gambia, Togo, Burkina Faso, Guinea, Sierra Leone, Liberia) observe UTC+0 without DST.' },
    ],
    relatedTimezones: ['utc', 'bst', 'cet', 'est'],
    relatedCities: ['london', 'dublin', 'lisbon'],
  },

  est: {
    abbr: 'EST', fullName: 'Eastern Standard Time', offset: '-5:00', utcLabel: 'UTC−5',
    ianaTz: 'America/New_York', dst: false,
    countries: ['United States (eastern states, winter)', 'Canada (Ontario, Quebec, winter)', 'Jamaica', 'Panama'],
    cities: ['New York', 'Toronto', 'Boston', 'Miami', 'Washington DC', 'Atlanta', 'Philadelphia', 'Kingston', 'Panama City'],
    description: 'Eastern Standard Time (EST) is the time zone at UTC−5, observed in the eastern United States and Canada during the winter months (November to March). EST covers the US East Coast—including New York, Boston, Washington DC, Miami, and Toronto—the most economically significant time zone in the Western Hemisphere. During daylight saving time (second Sunday in March to first Sunday in November), most EST regions switch to Eastern Daylight Time (EDT, UTC−4). EST is home to the New York Stock Exchange and NASDAQ, making it the financial time zone of the Americas.',
    faqs: [
      { q: 'What is EST time now?', a: 'EST time now refers to the current time in the Eastern Standard Time zone (UTC−5), covering the US East Coast and eastern Canada during winter months. EST is only active from early November to mid-March; the rest of the year the same region uses EDT (UTC−4). Check a live world clock for the current EST time.' },
      { q: 'What is Eastern Standard Time (EST)?', a: 'EST is UTC−5, observed in the eastern United States and Canada during winter (first Sunday in November to second Sunday in March). It switches to EDT (UTC−4) during summer daylight saving time.' },
      { q: 'What states are in the EST zone?', a: 'All or part of: New York, New Jersey, Connecticut, Massachusetts, Rhode Island, Vermont, New Hampshire, Maine, Pennsylvania, Delaware, Maryland, Virginia, West Virginia, North Carolina, South Carolina, Georgia, Florida, Ohio, Indiana (most), Michigan, and Kentucky (eastern part).' },
      { q: 'What is the difference between EST and EDT?', a: 'EST is UTC−5 (standard time, winter). EDT is UTC−4 (daylight saving time, summer). The switch happens on the second Sunday of March (forward) and the first Sunday of November (back).' },
      { q: 'What is the time difference between EST and GMT?', a: 'EST (UTC−5) is 5 hours behind GMT (UTC+0). When it is 12:00 PM (noon) GMT, it is 7:00 AM EST.' },
    ],
    relatedTimezones: ['edt', 'cst', 'gmt', 'pst'],
    relatedCities: ['new-york', 'toronto', 'miami', 'boston'],
  },

  edt: {
    abbr: 'EDT', fullName: 'Eastern Daylight Time', offset: '-4:00', utcLabel: 'UTC−4',
    ianaTz: 'America/New_York', dst: true,
    countries: ['United States (eastern states, summer)', 'Canada (Ontario, Quebec, summer)'],
    cities: ['New York', 'Toronto', 'Boston', 'Miami', 'Washington DC', 'Atlanta', 'Philadelphia'],
    description: 'Eastern Daylight Time (EDT) is the daylight saving time zone at UTC−4, observed in the eastern United States and Canada from the second Sunday in March to the first Sunday in November. During EDT, clocks are set 1 hour ahead of Eastern Standard Time (EST, UTC−5) to extend evening daylight. EDT is active for approximately 7–8 months of the year—longer than EST—making it the dominant offset for eastern North America for most of the calendar year.',
    faqs: [
      { q: 'What is Eastern Daylight Time (EDT)?', a: 'EDT is UTC−4, the daylight saving time offset for the eastern US and Canada, active from the second Sunday in March to the first Sunday in November.' },
      { q: 'When does EDT start and end?', a: 'EDT begins on the second Sunday in March (clocks spring forward 1 hour at 2:00 AM) and ends on the first Sunday in November (clocks fall back at 2:00 AM).' },
      { q: 'What is the difference between EDT and EST?', a: 'EDT (UTC−4) is 1 hour ahead of EST (UTC−5). EDT is summer/spring time; EST is winter time.' },
      { q: 'What major cities use EDT in summer?', a: 'New York, Boston, Washington DC, Miami, Philadelphia, Toronto, and Ottawa use EDT during their daylight saving period.' },
      { q: 'What is the time difference between EDT and London time?', a: 'London is 5 hours ahead of EDT in the period before the US and UK clock changes differ, and 4 hours ahead after the UK enters or leaves BST. Always check both DST transition dates.' },
    ],
    relatedTimezones: ['est', 'cst', 'gmt'],
    relatedCities: ['new-york', 'toronto', 'boston'],
  },

  cst: {
    abbr: 'CST', fullName: 'Central Standard Time', offset: '-6:00', utcLabel: 'UTC−6',
    ianaTz: 'America/Chicago', dst: false,
    countries: ['United States (central states, winter)', 'Canada (Manitoba, Saskatchewan)', 'Mexico (most regions)', 'Costa Rica', 'Guatemala', 'Honduras', 'El Salvador', 'Nicaragua', 'Belize'],
    cities: ['Chicago', 'Houston', 'Dallas', 'Minneapolis', 'Kansas City', 'Mexico City', 'Monterrey', 'San Jose (CR)', 'Guatemala City'],
    description: 'Central Standard Time (CST) is the time zone at UTC−6, observed in the central United States and much of Central America. During winter months, CST covers Chicago, Houston, Dallas, and Minneapolis. Chicago is home to CME Group—the world\'s largest futures and derivatives exchange. During daylight saving time (second Sunday in March to first Sunday in November), most CST regions switch to CDT (UTC−5). Mexico City and most of Mexico observe CST in winter and CDT in summer. Some Central American countries (Costa Rica, Guatemala, Nicaragua) use CST permanently without DST.',
    faqs: [
      { q: 'What is Central Standard Time (CST)?', a: 'CST is UTC−6, the standard time zone for the central United States, Canada\'s Manitoba province, and most Central American countries. It switches to CDT (UTC−5) in summer for US and Canadian regions.' },
      { q: 'What is the time difference between CST and EST?', a: 'CST (UTC−6) is 1 hour behind EST (UTC−5). When it is 12:00 PM EST, it is 11:00 AM CST.' },
      { q: 'Which countries use CST year-round without DST?', a: 'Costa Rica, Guatemala, Honduras, El Salvador, Nicaragua, and Belize all use UTC−6 year-round without observing daylight saving time.' },
      { q: 'What major US cities use CST?', a: 'Chicago, Houston, Dallas, Austin, Minneapolis, Kansas City, New Orleans, and Memphis use Central Standard Time in winter and Central Daylight Time in summer.' },
      { q: 'What is CST in relation to UTC?', a: 'CST is six hours behind UTC, so UTC−6 is also written as 06:00 UTC in timezone offset calculations.' },
    ],
    relatedTimezones: ['cdt', 'est', 'mst', 'pst'],
    relatedCities: ['chicago', 'houston', 'dallas', 'mexico-city'],
  },

  pst: {
    abbr: 'PST', fullName: 'Pacific Standard Time', offset: '-8:00', utcLabel: 'UTC−8',
    ianaTz: 'America/Los_Angeles', dst: false,
    countries: ['United States (western coast, winter)', 'Canada (British Columbia, winter)'],
    cities: ['Los Angeles', 'San Francisco', 'Seattle', 'Portland', 'Las Vegas', 'Vancouver'],
    description: 'Pacific Standard Time (PST) is UTC−8, the standard time for the US West Coast during winter months. Los Angeles, San Francisco, Seattle, and Las Vegas all use PST in winter. Silicon Valley—home to Apple, Google, Meta, and hundreds of major tech companies—operates on PST/PDT, making it the tech industry\'s home time zone. PST is active from the first Sunday in November to the second Sunday in March, when it switches to PDT (UTC−7).',
    faqs: [
      { q: 'What is Pacific Standard Time (PST)?', a: 'PST is UTC−8, the standard time zone for the US and Canadian West Coast, active from the first Sunday of November to the second Sunday of March, when it switches to PDT (UTC−7).' },
      { q: 'What is the time difference between PST and EST?', a: 'PST (UTC−8) is 3 hours behind EST (UTC−5). When it is 12:00 PM EST, it is 9:00 AM PST.' },
      { q: 'What major cities use PST?', a: 'Los Angeles, San Francisco, San Jose (Silicon Valley), Seattle, Portland, Las Vegas, and Vancouver (Canada) all use PST in winter.' },
      { q: 'When does PST become PDT?', a: 'PST switches to PDT (UTC−7) on the second Sunday in March and remains on PDT until the first Sunday in November.' },
      { q: 'How do I convert PST to GMT or UTC?', a: 'PST is 8 hours behind UTC and GMT at UTC+0, so 9:00 AM PST is 5:00 PM UTC. During PDT, add only 7 hours.' },
    ],
    relatedTimezones: ['pdt', 'mst', 'est', 'jst'],
    relatedCities: ['los-angeles', 'seattle', 'san-francisco', 'vancouver'],
  },

  ist: {
    abbr: 'IST', fullName: 'India Standard Time', offset: '+5:30', utcLabel: 'UTC+5:30',
    ianaTz: 'Asia/Kolkata', dst: false,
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
    relatedTimezones: ['pkt', 'gst', 'sgt', 'gmt'],
    relatedCities: ['mumbai', 'delhi', 'bangalore', 'colombo'],
  },

  gst: {
    abbr: 'GST', fullName: 'Gulf Standard Time', offset: '+4:00', utcLabel: 'UTC+4',
    ianaTz: 'Asia/Dubai', dst: false,
    countries: ['United Arab Emirates', 'Oman'],
    cities: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Muscat', 'Salalah'],
    description: 'Gulf Standard Time (GST) is UTC+4, the permanent time zone for the United Arab Emirates and Oman. No daylight saving time is ever observed in these countries, making GST one of the world\'s most stable and predictable offsets. Dubai—the UAE\'s largest city—uses GST and serves as a major global aviation, finance, and logistics hub. GST places the Gulf between the time zones of Europe (CET, UTC+1 to UTC+2) and South Asia (IST, UTC+5:30), giving it a natural position as a bridge between Western and Eastern business hours.',
    faqs: [
      { q: 'What is Gulf Standard Time (GST)?', a: 'GST is UTC+4, the permanent time zone for the United Arab Emirates (Dubai, Abu Dhabi, Sharjah) and Oman (Muscat). No daylight saving time is observed.' },
      { q: 'Which countries use GST?', a: 'The United Arab Emirates and Oman use Gulf Standard Time (UTC+4) year-round without daylight saving.' },
      { q: 'What is the time difference between GST and GMT?', a: 'GST (UTC+4) is 4 hours ahead of GMT (UTC+0).' },
      { q: 'Is GST the same as Gulf Cooperation Council time?', a: 'Not entirely. Qatar, Bahrain, Saudi Arabia, Kuwait, and Iraq use UTC+3 (Arabia Standard Time), not UTC+4. Only the UAE and Oman use GST (UTC+4).' },
    ],
    relatedTimezones: ['ast', 'ist', 'gmt', 'msk'],
    relatedCities: ['dubai', 'abu-dhabi', 'muscat'],
  },

  cet: {
    abbr: 'CET', fullName: 'Central European Time', offset: '+1:00', utcLabel: 'UTC+1',
    ianaTz: 'Europe/Paris', dst: false,
    countries: ['Germany', 'France', 'Italy', 'Spain', 'Poland', 'Netherlands', 'Belgium', 'Austria', 'Switzerland', 'Czech Republic', 'Hungary', 'Sweden', 'Norway', 'Denmark', 'Croatia', 'Serbia', 'and more'],
    cities: ['Paris', 'Berlin', 'Rome', 'Madrid', 'Amsterdam', 'Brussels', 'Vienna', 'Warsaw', 'Stockholm', 'Oslo', 'Copenhagen', 'Zurich'],
    description: 'Central European Time (CET) is UTC+1, the standard time for most of Central and Western Europe during winter months. It is one of the most widely used time zones in the world by number of countries, covering over 20 European nations. In summer, CET regions switch to Central European Summer Time (CEST, UTC+2) from the last Sunday in March to the last Sunday in October. CET is home to major European stock exchanges including Frankfurt (Deutsche Börse), Paris (Euronext), Amsterdam (Euronext), and Milan (Borsa Italiana).',
    faqs: [
      { q: 'What is Central European Time (CET)?', a: 'CET is UTC+1, the standard time for most of Central and Western Europe during winter. In summer, it becomes CEST (UTC+2).' },
      { q: 'Which countries use CET?', a: 'Major CET countries include Germany, France, Italy, Spain, Poland, Netherlands, Belgium, Austria, Switzerland, Czech Republic, Hungary, Sweden, Norway, Denmark, and over a dozen others.' },
      { q: 'What is the difference between CET and GMT?', a: 'CET (UTC+1) is 1 hour ahead of GMT (UTC+0). In summer, CEST (UTC+2) is 2 hours ahead of GMT.' },
      { q: 'What is the difference between CET and EST?', a: 'CET (UTC+1) is 6 hours ahead of EST (UTC−5). In summer, CEST (UTC+2) is 6 hours ahead of EDT (UTC−4).' },
    ],
    relatedTimezones: ['cest', 'gmt', 'est', 'eet'],
    relatedCities: ['paris', 'berlin', 'rome', 'madrid', 'amsterdam'],
  },

  eet: {
    abbr: 'EET', fullName: 'Eastern European Time', offset: '+2:00', utcLabel: 'UTC+2',
    ianaTz: 'Europe/Athens', dst: false,
    countries: ['Greece', 'Romania', 'Bulgaria', 'Ukraine', 'Finland', 'Estonia', 'Latvia', 'Lithuania', 'Egypt', 'Jordan', 'Israel', 'Lebanon', 'South Africa'],
    cities: ['Athens', 'Bucharest', 'Sofia', 'Kyiv', 'Helsinki', 'Tallinn', 'Riga', 'Vilnius', 'Cairo', 'Johannesburg'],
    description: 'Eastern European Time (EET) is UTC+2, used by eastern European countries in winter and by some countries in the Middle East and Africa permanently. In Europe, EET regions switch to Eastern European Summer Time (EEST, UTC+3) from the last Sunday in March to the last Sunday in October. Egypt and South Africa use UTC+2 permanently without seasonal adjustments. EET is the home time zone of the Athens Stock Exchange, Bucharest Stock Exchange, and Tel Aviv Stock Exchange.',
    faqs: [
      { q: 'What is Eastern European Time (EET)?', a: 'EET is UTC+2. European countries using EET switch to EEST (UTC+3) in summer. Countries like Egypt and South Africa use UTC+2 permanently.' },
      { q: 'Which countries use EET?', a: 'European EET countries include Greece, Romania, Bulgaria, Ukraine, Finland, Estonia, Latvia, Lithuania, Cyprus, and Lebanon. Egypt, South Africa, and Jordan use UTC+2 permanently.' },
      { q: 'What is the difference between EET and CET?', a: 'EET (UTC+2) is 1 hour ahead of CET (UTC+1). Both are European winter time zones.' },
      { q: 'Does every country in EET observe daylight saving time?', a: 'No. Egypt and South Africa generally remain on UTC+2 year-round, while European countries in EET use EEST in summer. Check the specific IANA timezone rather than assuming all countries follow the same DST rules.' },
      { q: 'What is EEST and how does it differ from EET?', a: 'EEST is Eastern European Summer Time at UTC+3. EET is the standard offset at UTC+2. Most European EET regions advance one hour for summer.' },
    ],
    relatedTimezones: ['cet', 'msk', 'gmt', 'ast'],
    relatedCities: ['athens', 'cairo', 'johannesburg', 'kyiv'],
  },

  jst: {
    abbr: 'JST', fullName: 'Japan Standard Time', offset: '+9:00', utcLabel: 'UTC+9',
    ianaTz: 'Asia/Tokyo', dst: false,
    countries: ['Japan', 'South Korea (KST, same offset)'],
    cities: ['Tokyo', 'Osaka', 'Yokohama', 'Sapporo', 'Fukuoka', 'Seoul', 'Busan'],
    description: 'Japan Standard Time (JST) is UTC+9, the permanent time zone of Japan. Japan has not observed daylight saving time since 1952. JST is shared by South Korea, whose Korea Standard Time (KST) has the same UTC+9 offset. JST is 9 hours ahead of UTC, 9 hours ahead of London in winter, and 14 hours ahead of New York in winter. The Tokyo Stock Exchange—the third largest in the world by market capitalization—operates on JST, and trading hours are 9:00 AM to 3:30 PM JST.',
    faqs: [
      { q: 'What is Japan Standard Time (JST)?', a: 'JST is UTC+9, Japan\'s permanent time zone. Japan does not observe daylight saving time. JST is also shared by South Korea (KST, UTC+9).' },
      { q: 'Does Japan observe daylight saving time?', a: 'No. Japan abandoned daylight saving time in 1952 and has not observed it since. JST stays at UTC+9 year-round.' },
      { q: 'What is the time difference between JST and GMT?', a: 'JST (UTC+9) is 9 hours ahead of GMT (UTC+0).' },
      { q: 'What is the time difference between JST and EST?', a: 'JST (UTC+9) is 14 hours ahead of EST (UTC−5) in winter and 13 hours ahead of EDT (UTC−4) in summer.' },
    ],
    relatedTimezones: ['kst', 'cst', 'sgt', 'aest'],
    relatedCities: ['tokyo', 'osaka', 'seoul'],
  },

  sgt: {
    abbr: 'SGT', fullName: 'Singapore Standard Time', offset: '+8:00', utcLabel: 'UTC+8',
    ianaTz: 'Asia/Singapore', dst: false,
    countries: ['Singapore', 'Malaysia (MYT, same offset)', 'Brunei', 'Philippines', 'China (CST)', 'Hong Kong', 'Taiwan', 'Western Australia (AWST)'],
    cities: ['Singapore', 'Kuala Lumpur', 'Hong Kong', 'Beijing', 'Shanghai', 'Taipei', 'Manila', 'Perth'],
    description: 'Singapore Standard Time (SGT) is UTC+8, a highly significant time zone shared by Singapore, Malaysia, Hong Kong, China, Taipei, Manila, and Perth. UTC+8 covers some of the world\'s most economically dynamic cities and is the time zone for a combined GDP that rivals any other regional bloc. Singapore, Hong Kong, and Shanghai are all major global financial centers operating on UTC+8. No country or territory using UTC+8 as a primary time zone currently observes daylight saving time.',
    faqs: [
      { q: 'What is Singapore Standard Time (SGT)?', a: 'SGT is UTC+8, the permanent time zone of Singapore. It is shared by Malaysia, Hong Kong, China, Taiwan, Philippines, and Perth (Australia).' },
      { q: 'Which cities share the UTC+8 time zone?', a: 'Singapore, Kuala Lumpur, Hong Kong, Beijing, Shanghai, Taipei, Manila, and Perth all use UTC+8. None observe daylight saving time.' },
      { q: 'What is the time difference between SGT and GMT?', a: 'SGT (UTC+8) is 8 hours ahead of GMT (UTC+0).' },
      { q: 'What is the time difference between SGT and EST?', a: 'SGT (UTC+8) is 13 hours ahead of EST (UTC−5) in winter and 12 hours ahead of EDT (UTC−4) in summer.' },
    ],
    relatedTimezones: ['jst', 'cst', 'ist', 'aest'],
    relatedCities: ['singapore', 'hong-kong', 'kuala-lumpur', 'beijing'],
  },

  aest: {
    abbr: 'AEST', fullName: 'Australian Eastern Standard Time', offset: '+10:00', utcLabel: 'UTC+10',
    ianaTz: 'Australia/Sydney', dst: false,
    countries: ['Australia (Queensland, New South Wales, Victoria, ACT, Tasmania in winter)'],
    cities: ['Sydney (winter)', 'Melbourne (winter)', 'Brisbane', 'Canberra (winter)', 'Hobart (winter)'],
    description: 'Australian Eastern Standard Time (AEST) is UTC+10, the standard time for eastern Australia. Queensland uses AEST year-round with no daylight saving time. New South Wales, Victoria, ACT, and Tasmania use AEST in winter (April to October) and switch to AEDT (UTC+11) in summer. The Australian Securities Exchange (ASX) in Sydney operates on AEST/AEDT. Brisbane (Queensland) is notable for using AEST permanently—it never observes daylight saving time.',
    faqs: [
      { q: 'What is Australian Eastern Standard Time (AEST)?', a: 'AEST is UTC+10, the standard time for eastern Australia. Queensland uses it year-round; other eastern states switch to AEDT (UTC+11) in summer (October to April).' },
      { q: 'What is the difference between AEST and AEDT?', a: 'AEST is UTC+10 (standard time, Australian winter). AEDT is UTC+11 (daylight saving time, Australian summer, October to April).' },
      { q: 'Which Australian states use AEST permanently?', a: 'Queensland uses AEST (UTC+10) year-round without observing daylight saving time. New South Wales, Victoria, ACT, and Tasmania switch to AEDT in summer.' },
      { q: 'What is the time difference between AEST and Sydney?', a: 'Sydney is on AEST at UTC+10 during Australian winter and AEDT at UTC+11 during Australian summer.' },
      { q: 'How do I convert AEST to UTC?', a: 'AEST is 10 hours ahead of UTC. For example, 9:00 AM AEST is 11:00 PM UTC on the previous date.' },
    ],
    relatedTimezones: ['aedt', 'jst', 'sgt', 'nzst'],
    relatedCities: ['sydney', 'melbourne', 'brisbane'],
  },

  hkt: {
    abbr: 'HKT', fullName: 'Hong Kong Time', offset: '+8:00', utcLabel: 'UTC+8',
    ianaTz: 'Asia/Hong_Kong', dst: false,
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
    abbr: 'WET', fullName: 'Western European Time', offset: '+0:00', utcLabel: 'UTC+0',
    ianaTz: 'Europe/Lisbon', dst: false,
    countries: ['Portugal (winter)', 'United Kingdom territories', 'West Africa'],
    cities: ['Lisbon', 'Funchal', 'Casablanca'],
    description: 'Western European Time (WET) is UTC+0 and is used by parts of Western Europe in winter and by several Atlantic and West African locations year-round. Portugal observes WET in winter and Western European Summer Time (WEST, UTC+1) during the summer period. WET shares the same UTC offset as GMT, although the abbreviations describe different regional usage. It is commonly relevant for Lisbon, the Madeira and Azores islands, and international rail, aviation, and broadcasting schedules.',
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
    abbr: 'TRT', fullName: 'Turkey Time', offset: '+3:00', utcLabel: 'UTC+3',
    ianaTz: 'Europe/Istanbul', dst: false,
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
    abbr: 'ICT', fullName: 'Indochina Time', offset: '+7:00', utcLabel: 'UTC+7',
    ianaTz: 'Asia/Bangkok', dst: false,
    countries: ['Thailand', 'Vietnam', 'Cambodia', 'Laos', 'Parts of Indonesia'],
    cities: ['Bangkok', 'Ho Chi Minh City', 'Hanoi', 'Phnom Penh', 'Vientiane', 'Jakarta'],
    description: 'Indochina Time (ICT) is UTC+7 and is used by Thailand, Vietnam, Cambodia, Laos, and western Indonesian areas. ICT does not observe daylight saving time, so Bangkok, Hanoi, Phnom Penh, and Vientiane remain on UTC+7 throughout the year. The region is 7 hours ahead of Coordinated Universal Time and provides a stable bridge between South Asian and East Asian working hours for multinational teams and international flights.',
    faqs: [
      { q: 'What is Indochina Time (ICT)?', a: 'ICT is UTC+7 and is used permanently in Thailand, Vietnam, Cambodia, and Laos.' },
      { q: 'Does Bangkok observe daylight saving time?', a: 'No. Bangkok remains on UTC+7 year-round.' },
      { q: 'What is the time difference between Bangkok and Singapore?', a: 'Singapore is 1 hour ahead of Bangkok; Singapore uses UTC+8 and Bangkok uses UTC+7.' },
      { q: 'What is the time difference between ICT and India?', a: 'ICT at UTC+7 is 1 hour 30 minutes ahead of India Standard Time at UTC+5:30.' },
    ],
    relatedTimezones: ['sgt', 'myt', 'ist'],
    relatedCities: ['bangkok', 'jakarta'],
  },

  myt: {
    abbr: 'MYT', fullName: 'Malaysia Time', offset: '+8:00', utcLabel: 'UTC+8',
    ianaTz: 'Asia/Kuala_Lumpur', dst: false,
    countries: ['Malaysia'],
    cities: ['Kuala Lumpur', 'Johor Bahru', 'George Town'],
    description: 'Malaysia Time (MYT) is UTC+8 throughout Malaysia. It is permanent and has no daylight saving time, so Kuala Lumpur and other Malaysian cities use the same offset on every date. MYT shares its UTC offset with Singapore, Hong Kong, Beijing, Manila, and Perth. This consistent alignment makes it an important standard for Southeast Asian finance, travel, manufacturing, and remote-team scheduling.',
    faqs: [
      { q: 'What is Malaysia Time (MYT)?', a: 'MYT is UTC+8 and is used throughout Malaysia with no daylight saving.' },
      { q: 'Is Kuala Lumpur time the same as Singapore time?', a: 'Yes. Kuala Lumpur and Singapore are both at UTC+8 with no time difference.' },
      { q: 'What is the time difference between Kuala Lumpur and London?', a: 'Kuala Lumpur is 8 hours ahead of London in winter and 7 hours ahead in summer.' },
      { q: 'What is the time difference between MYT and JST?', a: 'MYT at UTC+8 is 1 hour behind Japan Standard Time at UTC+9.' },
    ],
    relatedTimezones: ['sgt', 'hkt', 'ict'],
    relatedCities: ['kuala-lumpur', 'singapore'],
  },

  eat: {
    abbr: 'EAT', fullName: 'East Africa Time', offset: '+3:00', utcLabel: 'UTC+3',
    ianaTz: 'Africa/Nairobi', dst: false,
    countries: ['Kenya', 'Uganda', 'Tanzania', 'Somalia', 'Comoros', 'Djibouti', 'Madagascar'],
    cities: ['Nairobi', 'Addis Ababa', 'Kampala', 'Dar es Salaam', 'Mogadishu'],
    description: 'East Africa Time (EAT) is UTC+3 and is used in Kenya, Uganda, Tanzania, Somalia, and several nearby countries. EAT does not observe daylight saving time, so Nairobi, Kampala, Dar es Salaam, and Mogadishu maintain a stable year-round offset. EAT is 3 hours ahead of Coordinated Universal Time and provides predictable scheduling for East African government, finance, aviation, logistics, telecommunications, and technology services. It is also important for international teams coordinating between Europe, the Gulf, and South Asia, because EAT never changes seasonally.',
    faqs: [
      { q: 'What is East Africa Time (EAT)?', a: 'EAT is UTC+3 and is used in Kenya, Uganda, Tanzania, Somalia, and several other East African countries.' },
      { q: 'Does Kenya observe daylight saving time?', a: 'No. Nairobi and Kenya remain on UTC+3 year-round.' },
      { q: 'What is the time difference between Nairobi and Dubai?', a: 'Nairobi is 1 hour behind Dubai. Nairobi is UTC+3 while Dubai is UTC+4.' },
      { q: 'What is the time difference between EAT and London?', a: 'EAT at UTC+3 is 3 hours ahead of London in winter and 2 hours ahead during UK summer time.' },
    ],
    relatedTimezones: ['ast', 'gst', 'msk'],
    relatedCities: ['nairobi', 'addis-ababa'],
  },

  sast: {
    abbr: 'SAST', fullName: 'South Africa Standard Time', offset: '+2:00', utcLabel: 'UTC+2',
    ianaTz: 'Africa/Johannesburg', dst: false,
    countries: ['South Africa', 'Zimbabwe', 'Lesotho', 'Eswatini', 'Botswana', 'Namibia'],
    cities: ['Johannesburg', 'Cape Town', 'Pretoria', 'Durban'],
    description: 'South Africa Standard Time (SAST) is UTC+2 and is used throughout South Africa without daylight saving time. Johannesburg, Cape Town, Pretoria, and Durban share the same offset year-round. SAST is 2 hours ahead of UTC and is also used by neighboring countries including Lesotho, Eswatini, Zimbabwe, Botswana, and Namibia. This stable, no-DST arrangement makes South African business and travel scheduling consistent across the entire calendar.',
    faqs: [
      { q: 'What is South Africa Standard Time (SAST)?', a: 'SAST is UTC+2 and is used throughout South Africa year-round.' },
      { q: 'Does South Africa observe daylight saving time?', a: 'No. Johannesburg and all of South Africa remain at UTC+2 without clock changes.' },
      { q: 'What is the time difference between Johannesburg and London?', a: 'Johannesburg is 2 hours ahead of London in winter and 1 hour ahead in summer.' },
      { q: 'What is the time difference between SAST and Dubai?', a: 'Dubai at UTC+4 is 2 hours ahead of Johannesburg at UTC+2 throughout the year.' },
    ],
    relatedTimezones: ['eet', 'gmt', 'eat'],
    relatedCities: ['johannesburg', 'cape-town'],
  },

  msk: {
    abbr: 'MSK', fullName: 'Moscow Standard Time', offset: '+3:00', utcLabel: 'UTC+3',
    ianaTz: 'Europe/Moscow', dst: false,
    countries: ['Russia (western regions)', 'Belarus', 'Turkey (TRT, same offset)'],
    cities: ['Moscow', 'Saint Petersburg', 'Istanbul', 'Ankara', 'Minsk', 'Kazan', 'Nizhny Novgorod'],
    description: 'Moscow Standard Time (MSK) is UTC+3, the time zone for western Russia including Moscow, Saint Petersburg, and Kazan. Russia abolished daylight saving time in 2014, and MSK is now permanent year-round. Turkey adopted the same UTC+3 offset permanently in 2016. MSK is shared with Istanbul, making it the time zone of the two countries that bridge Europe and Asia. MSK is 3 hours ahead of London in winter, 1 hour ahead of Dubai, and 2 hours behind Singapore.',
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
    abbr: "AEDT", fullName: "Australian Eastern Daylight Time", offset: "+11:00", utcLabel: "UTC+11",
    ianaTz: "Australia/Sydney", dst: true,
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
    abbr: "AST", fullName: "Arabia Standard Time", offset: "+3:00", utcLabel: "UTC+3",
    ianaTz: "Asia/Riyadh", dst: false,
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
    abbr: "BST", fullName: "British Summer Time", offset: "+1:00", utcLabel: "UTC+1",
    ianaTz: "Europe/London", dst: true,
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
    abbr: "CDT", fullName: "Central Daylight Time", offset: "-5:00", utcLabel: "UTC−5",
    ianaTz: "America/Chicago", dst: true,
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
    abbr: "CEST", fullName: "Central European Summer Time", offset: "+2:00", utcLabel: "UTC+2",
    ianaTz: "Europe/Berlin", dst: true,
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
    abbr: "KST", fullName: "Korea Standard Time", offset: "+9:00", utcLabel: "UTC+9",
    ianaTz: "Asia/Seoul", dst: false,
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
    abbr: "MST", fullName: "Mountain Standard Time", offset: "-7:00", utcLabel: "UTC−7",
    ianaTz: "America/Denver", dst: false,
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
    relatedTimezones: ["cst", "pst", "pdt", "est"],
    relatedCities: ["los-angeles", "chicago", "vancouver"],
  },

  nzst: {
    abbr: "NZST", fullName: "New Zealand Standard Time", offset: "+12:00", utcLabel: "UTC+12",
    ianaTz: "Pacific/Auckland", dst: false,
    countries: ["New Zealand", "Antarctica (Ross Dependency)"],
    cities: ["Auckland", "Wellington", "Christchurch", "Hamilton", "Dunedin"],
    description: "New Zealand Standard Time (NZST) is UTC+12, used in winter by New Zealand. From the last Sunday in September to the first Sunday in April the country moves to New Zealand Daylight Time (NZDT, UTC+13), which is why Auckland is one of the first major cities in the world to start each new day. The Chatham Islands keep their own zone, 45 minutes ahead of the mainland (UTC+12:45 standard, UTC+13:45 in summer). NZST is two hours ahead of Sydney's winter time and about 12 hours ahead of London in winter, so calls between New Zealand and Europe or the Americas fall at the edge of the working day.",
    faqs: [
      { q: "What is New Zealand Standard Time (NZST)?", a: "NZST is UTC+12, used in New Zealand from the first Sunday in April to the last Sunday in September." },
      { q: "When does New Zealand change its clocks?", a: "Clocks go forward one hour at 2:00 AM on the last Sunday in September (NZST to NZDT) and back one hour at 3:00 AM on the first Sunday in April (NZDT to NZST)." },
      { q: "What is the time difference between NZST and Sydney?", a: "In winter, Auckland (NZST, UTC+12) is 2 hours ahead of Sydney (AEST, UTC+10). In summer, both are on daylight saving, so the gap is 2 hours (NZDT UTC+13 vs AEDT UTC+11), with small differences in the weeks when only one country has changed." },
      { q: "What is the time difference between NZST and London?", a: "NZST is 12 hours ahead of London in winter (GMT). When New Zealand is on NZDT and the UK on GMT the gap is 13 hours; when both are on daylight saving at different times it can be 11 or 12." },
      { q: "Does the Chatham Islands use NZST?", a: "No. The Chatham Islands use Chatham Standard Time, UTC+12:45, which is 45 minutes ahead of mainland New Zealand." },
    ],
    relatedTimezones: ["aedt", "aest", "jst", "sgt"],
    relatedCities: ["auckland", "sydney", "melbourne"],
  },

  pdt: {
    abbr: "PDT", fullName: "Pacific Daylight Time", offset: "-7:00", utcLabel: "UTC−7",
    ianaTz: "America/Los_Angeles", dst: true,
    countries: ["United States (California, Oregon, Washington, Nevada — summer)", "Canada (British Columbia — summer)"],
    cities: ["Los Angeles", "San Francisco", "Seattle", "San Diego", "Portland", "Las Vegas", "Vancouver"],
    description: "Pacific Daylight Time (PDT) is UTC−7, the summer time of the US and Canadian west coast. It starts on the second Sunday in March, when clocks jump from 2:00 AM to 3:00 AM, and ends on the first Sunday in November, when they fall back to PST (UTC−8). The Pacific zone covers Hollywood and Silicon Valley, so many film, technology and gaming announcements are timed to 9:00 or 10:00 AM PDT. During PDT, Los Angeles is 3 hours behind New York, 8 hours behind London on BST and 15 hours behind Tokyo.",
    faqs: [
      { q: "What is Pacific Daylight Time (PDT)?", a: "PDT is UTC−7, the daylight saving time of the Pacific zone, observed from the second Sunday in March to the first Sunday in November." },
      { q: "What is the difference between PST and PDT?", a: "PST is UTC−8 (winter) and PDT is UTC−7 (summer). Moving to PDT puts clocks forward one hour." },
      { q: "What is the time difference between PDT and London?", a: "PDT is 8 hours behind London in summer (BST). In the weeks in March and late October when the US and UK are on different schedules, the gap is 7 hours." },
      { q: "What is the time difference between PDT and Dubai?", a: "Dubai (UTC+4) is 11 hours ahead of PDT. When PST is in effect in winter, Dubai is 12 hours ahead." },
      { q: "Which cities use Pacific time?", a: "Los Angeles, San Francisco, San Diego, Seattle, Portland, Las Vegas and Vancouver, along with most of California, Oregon, Washington and Nevada and British Columbia." },
    ],
    relatedTimezones: ["pst", "mst", "cdt", "edt"],
    relatedCities: ["los-angeles", "seattle", "vancouver"],
  },

  pkt: {
    abbr: "PKT", fullName: "Pakistan Standard Time", offset: "+5:00", utcLabel: "UTC+5",
    ianaTz: "Asia/Karachi", dst: false,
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

};

export function getAllTimezoneKeys() {
  return Object.keys(TIMEZONE_DATA);
}

export function getTimezoneData(key) {
  return TIMEZONE_DATA[key] || null;
}
