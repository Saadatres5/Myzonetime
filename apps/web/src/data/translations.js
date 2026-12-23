/**
 * translations.js
 * Core UI translations for Arabic (ar), Hindi (hi), Spanish (es).
 * Used by multilingual landing pages targeting non-English search traffic.
 */

import { SUPPORTED_CITY_COUNT } from './cityCount.js';

export const TRANSLATIONS = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    locale: 'ar_AE',
    langName: 'العربية',
    flag: '🇦🇪',
    // Meta
    homeTitle: 'ساعة عالمية ومحول المناطق الزمنية — مجاني | MyZoneTime',
    homeDesc: `ساعة عالمية مجانية لـ${SUPPORTED_CITY_COUNT} مدينة: اعرف الوقت الآن في دبي والرياض ولندن ونيويورك، حوّل المناطق الزمنية وخطط الاجتماعات والتقويم الهجري. بدون تسجيل.`,
    // Hero
    heroTitle: 'الساعة العالمية ومحول المناطق الزمنية',
    heroSubtitle: `أداة مجانية لمعرفة الوقت الحالي في أكثر من ${SUPPORTED_CITY_COUNT} مدينة حول العالم`,
    // Tools
    tools: 'الأدوات',
    worldClock: 'الساعة العالمية',
    timezoneConverter: 'محول المناطق الزمنية',
    meetingPlanner: 'مخطط الاجتماعات',
    hijriCalendar: 'التقويم الهجري',
    timeDifference: 'فرق التوقيت',
    sunriseSunset: 'وقت الشروق والغروب',
    weekNumber: 'رقم الأسبوع',
    unixTime: 'التوقيت الموحد (Unix)',
    // Cities section
    popularCities: 'المدن الشائعة',
    currentTimeIn: 'الوقت الحالي في',
    // Nav
    home: 'الرئيسية',
    about: 'حول الموقع',
    // Content
    whyUseTitle: 'لماذا تستخدم MyZoneTime؟',
    whyUseText: `MyZoneTime أداة مجانية بالكامل لا تحتاج إلى تسجيل. نوفر أدوات دقيقة لتحويل المناطق الزمنية، والتقويم الهجري، ووقت الشروق والغروب لأكثر من ${SUPPORTED_CITY_COUNT} مدينة حول العالم. مثالية للفرق العالمية والمسافرين ومستخدمي منطقة الخليج العربي. عند التخطيط لاجتماع دولي، لا يكفي معرفة فرق الساعات اليوم فقط، لأن التوقيت الصيفي يغيّر الفرق في دول كثيرة مرتين كل سنة. لذلك تحسب أدواتنا الوقت حسب التاريخ الذي تختاره وقواعد قاعدة بيانات IANA، وتوضح الوقت المحلي لكل مدينة قبل إرسال الدعوة. يمكنك أيضًا مقارنة ساعات العمل المشتركة بين دبي والرياض ولندن ونيويورك وسنغافورة، واختيار موعد عادل لا يجعل فريقًا واحدًا يبدأ دائمًا في وقت مبكر جدًا أو متأخر جدًا. وينطبق الأمر نفسه على السفر وحجز الرحلات ومواعيد تسليم الأعمال: اكتب اسم المدينة والتاريخ مع الوقت دائمًا، لأن اختصار المنطقة الزمنية وحده قد يعني إزاحة مختلفة في بلد آخر أو في موسم آخر. وإذا كنت تعمل مع فريق في الهند فتذكّر أن توقيتها يتقدم دبي بساعة ونصف، وأن نيبال تستخدم إزاحة ربع ساعة، وهي تفاصيل صغيرة تسبب أخطاء كبيرة عندما تُحسب يدويًا بسرعة.`,
    features: [
      'تحديث الوقت كل ثانية — دقيق دائمًا',
      `أكثر من ${SUPPORTED_CITY_COUNT} مدينة في كل قارة`,
      'التقويم الهجري الإسلامي مدمج',
      'حساب أوقات الصلاة وتوقيت الشروق والغروب',
      'بدون تسجيل، بدون إعلانات مزعجة',
      'يعمل على جميع الأجهزة',
    ],
    // Time differences (popular Gulf queries)
    diffSection: 'فروق التوقيت الشائعة',
    diffs: [
      { label: 'دبي → لندن', path: '/time-difference/london-and-dubai' },
      { label: 'دبي → نيويورك', path: '/time-difference/new-york-and-dubai' },
      { label: 'دبي → الهند', path: '/time-difference/dubai-and-mumbai' },
      { label: 'الرياض → لندن', path: '/time-difference/london-and-riyadh' },
      { label: 'أبوظبي → سنغافورة', path: '/time-difference/abu-dhabi-and-singapore' },
    ],
    // FAQ
    faqs: [
      { question: 'كيف أعرف الوقت الحالي في دبي؟', answer: 'دبي تستخدم توقيت الخليج القياسي (GST) وهو UTC+4 على مدار السنة بدون تغيير للتوقيت الصيفي. يمكنك رؤية الوقت الحالي في دبي على صفحة دبي في MyZoneTime.' },
      { question: 'ما الفرق بين توقيت دبي ولندن؟', answer: 'دبي (UTC+4) تسبق لندن بـ 4 ساعات في الشتاء (GMT)، وبـ 3 ساعات في الصيف (BST). يتغير الفرق مرتين في السنة بسبب التوقيت الصيفي في المملكة المتحدة.' },
      { question: 'كيف أحول الوقت بين المناطق الزمنية؟', answer: 'استخدم محول المناطق الزمنية المجاني في MyZoneTime. أدخل المدينة الأولى والثانية وسيظهر لك الوقت المقابل مع مراعاة التوقيت الصيفي تلقائيًا.' },
      { question: 'كيف أختار وقت اجتماع عادلًا بين دبي ولندن ونيويورك؟', answer: 'قارن ساعات العمل المشتركة في تاريخ الاجتماع نفسه، لأن التوقيت الصيفي في بريطانيا وأمريكا يغيّر الفرق خلال السنة بينما تبقى دبي على UTC+4. غالبًا يكون بعد الظهر في دبي مناسبًا لصباح نيويورك ونهاية يوم لندن، لكن الأفضل تدوير الموعد أسبوعيًا حتى لا يتحمل فريق واحد دائمًا الوقت الأصعب.' },
      { question: 'ما هو التقويم الهجري اليوم؟', answer: 'يمكنك مشاهدة التاريخ الهجري الحالي على صفحة التقويم الهجري في MyZoneTime، والتي تُحدَّث يوميًا وتدعم التحويل بين التقويم الهجري والميلادي.' },
    ],
  },

  hi: {
    lang: 'hi',
    dir: 'ltr',
    locale: 'hi_IN',
    langName: 'हिन्दी',
    flag: '🇮🇳',
    homeTitle: 'विश्व घड़ी और टाइम ज़ोन कनवर्टर — मुफ़्त | MyZoneTime',
    homeDesc: `${SUPPORTED_CITY_COUNT} शहरों के लिए मुफ़्त विश्व घड़ी: मुंबई, दिल्ली, दुबई और लंदन का मौजूदा समय देखें, टाइम ज़ोन बदलें और मीटिंग प्लान करें। कोई साइनअप नहीं।`,
    heroTitle: 'विश्व घड़ी और टाइम ज़ोन कनवर्टर',
    heroSubtitle: '363 शहरों में मौजूदा समय जानने का मुफ़्त टूल',
    tools: 'टूल्स',
    worldClock: 'विश्व घड़ी',
    timezoneConverter: 'टाइम ज़ोन कनवर्टर',
    meetingPlanner: 'मीटिंग प्लानर',
    hijriCalendar: 'हिजरी कैलेंडर',
    timeDifference: 'समय का अंतर',
    sunriseSunset: 'सूर्योदय और सूर्यास्त',
    weekNumber: 'सप्ताह संख्या',
    unixTime: 'Unix टाइम',
    popularCities: 'लोकप्रिय शहर',
    currentTimeIn: 'अभी समय है',
    home: 'होम',
    about: 'हमारे बारे में',
    whyUseTitle: 'MyZoneTime क्यों इस्तेमाल करें?',
    whyUseText: 'MyZoneTime पूरी तरह मुफ़्त है और बिना साइनअप के काम करता है। भारत और दुनिया भर के 363 शहरों के लिए सटीक समय, IST कनवर्टर, और सूर्योदय-सूर्यास्त की जानकारी पाएं। रिमोट टीम, यात्री और बिज़नेस प्रोफेशनल्स के लिए आदर्श। अंतरराष्ट्रीय मीटिंग तय करते समय केवल आज का समय अंतर देखना काफ़ी नहीं होता, क्योंकि कई देशों में डेलाइट सेविंग टाइम के कारण अंतर साल में दो बार बदल जाता है। इसलिए हमारे टूल चुनी हुई तारीख़ और IANA टाइम ज़ोन नियमों के आधार पर हर शहर का स्थानीय समय निकालते हैं। आप मुंबई, दुबई, लंदन, न्यूयॉर्क और सिंगापुर के साझा कार्य-घंटे देखकर ऐसा समय चुन सकते हैं जो किसी एक टीम के लिए बहुत सुबह या बहुत देर रात न हो। यही बात यात्रा, फ़्लाइट बुकिंग और काम की डेडलाइन पर भी लागू होती है: समय के साथ शहर का नाम और तारीख़ हमेशा लिखें, क्योंकि अकेला टाइम ज़ोन संक्षेप किसी दूसरे देश या मौसम में अलग ऑफ़सेट दिखा सकता है। दुबई भारत से डेढ़ घंटा पीछे है और नेपाल क्वार्टर-घंटे का ऑफ़सेट इस्तेमाल करता है — ये छोटी जानकारी हाथ से हिसाब करते समय बड़ी गलती बन सकती है।',
    features: [
      'हर सेकंड अपडेट होने वाला सटीक समय',
      '363 शहर — हर महाद्वीप पर',
      'IST से किसी भी ज़ोन में तुरंत कनवर्ट करें',
      'DST-aware — ऑटोमेटिक अपडेट',
      'कोई साइनअप नहीं, कोई परेशानी नहीं',
      'मोबाइल और डेस्कटॉप दोनों पर काम करता है',
    ],
    diffSection: 'लोकप्रिय समय अंतर',
    diffs: [
      { label: 'दुबई → मुंबई', path: '/time-difference/dubai-and-mumbai' },
      { label: 'लंदन → दिल्ली', path: '/time-difference/london-and-delhi' },
      { label: 'न्यूयॉर्क → मुंबई', path: '/time-difference/new-york-and-mumbai' },
      { label: 'सिंगापुर → दिल्ली', path: '/time-difference/singapore-and-delhi' },
      { label: 'टोक्यो → मुंबई', path: '/time-difference/mumbai-and-tokyo' },
    ],
    faqs: [
      { question: 'दुबई और भारत में कितने घंटे का फ़र्क है?', answer: 'दुबई (UTC+4) भारतीय समय (IST, UTC+5:30) से 1 घंटा 30 मिनट पीछे है। जब दुबई में दोपहर 12 बजे होते हैं, तो भारत में 1:30 बज रहे होते हैं।' },
      { question: 'IST का मतलब क्या है?', answer: 'IST का मतलब India Standard Time है, जो UTC+5:30 है। भारत पूरे साल एक ही टाइम ज़ोन पर रहता है — डेलाइट सेविंग टाइम नहीं बदलता।' },
      { question: 'अभी भारत में क्या समय है?', answer: 'MyZoneTime के India Time पेज पर जाएं जहाँ भारतीय समय लाइव अपडेट होता रहता है। IST हमेशा UTC से 5 घंटे 30 मिनट आगे रहता है।' },
      { question: 'मुंबई, दुबई, लंदन और न्यूयॉर्क के बीच मीटिंग का सही समय कैसे चुनें?', answer: 'मीटिंग की तारीख़ पर साझा कार्य-घंटे देखें, क्योंकि ब्रिटेन और अमेरिका में डेलाइट सेविंग से अंतर बदलता है जबकि भारत और दुबई का ऑफ़सेट स्थिर रहता है। आमतौर पर भारत की शाम लंदन की दोपहर और न्यूयॉर्क की सुबह से मिलती है, लेकिन हर हफ़्ते समय बदलते रहना सबसे न्यायसंगत तरीका है ताकि एक ही टीम को हमेशा देर रात न जागना पड़े।' },
      { question: 'लंदन और भारत में कितने घंटे का अंतर है?', answer: 'सर्दियों में लंदन (GMT) भारत (IST) से 5 घंटे 30 मिनट पीछे होता है। गर्मियों में (BST) यह अंतर 4 घंटे 30 मिनट हो जाता है।' },
    ],
  },

  es: {
    lang: 'es',
    dir: 'ltr',
    locale: 'es_ES',
    langName: 'Español',
    flag: '🇪🇸',
    homeTitle: 'Reloj Mundial y Conversor Horario | MyZoneTime',
    homeDesc: `Reloj mundial gratuito para ${SUPPORTED_CITY_COUNT} ciudades: hora actual en Madrid, Miami y Ciudad de México, conversor de zonas horarias y planificador de reuniones.`,
    heroTitle: 'Reloj Mundial y Convertidor de Zonas Horarias',
    heroSubtitle: `La hora exacta en más de ${SUPPORTED_CITY_COUNT} ciudades del mundo — gratis y sin registro`,
    tools: 'Herramientas',
    worldClock: 'Reloj Mundial',
    timezoneConverter: 'Convertidor de Zona Horaria',
    meetingPlanner: 'Planificador de Reuniones',
    hijriCalendar: 'Calendario Hijri',
    timeDifference: 'Diferencia Horaria',
    sunriseSunset: 'Amanecer y Atardecer',
    weekNumber: 'Número de Semana',
    unixTime: 'Tiempo Unix',
    popularCities: 'Ciudades Populares',
    currentTimeIn: 'Hora actual en',
    home: 'Inicio',
    about: 'Acerca de',
    whyUseTitle: '¿Por qué usar MyZoneTime?',
    whyUseText: `MyZoneTime es completamente gratuito y no requiere registro. Ofrecemos herramientas precisas para convertir zonas horarias, planificar reuniones internacionales y consultar la hora actual en más de ${SUPPORTED_CITY_COUNT} ciudades. Ideal para equipos remotos, viajeros y profesionales que trabajan con múltiples zonas horarias. Al planificar una reunión internacional no basta con mirar la diferencia de horas de hoy, porque el horario de verano cambia esa diferencia dos veces al año en muchos países. Por eso nuestras herramientas calculan la hora local de cada ciudad para la fecha exacta que elijas, usando las reglas de la base de datos IANA. También puedes comparar el horario laboral compartido entre Madrid, Miami, Ciudad de México, Londres y Nueva York, y elegir una hora justa que no obligue siempre al mismo equipo a conectarse de madrugada.`,
    features: [
      'Actualizaciones de tiempo en tiempo real — siempre preciso',
      '363 ciudades en todos los continentes',
      'Conversiones con ajuste automático de horario de verano',
      'Planificador de reuniones con ventanas de horario compartido',
      'Sin registro, sin suscripción, sin coste',
      'Compatible con móvil y escritorio',
    ],
    diffSection: 'Diferencias Horarias Populares',
    diffs: [
      { label: 'Madrid → Nueva York', path: '/time-difference/new-york-and-madrid' },
      { label: 'Madrid → Londres', path: '/time-difference/london-and-madrid' },
      { label: 'Buenos Aires → Madrid', path: '/time-difference/madrid-and-buenos-aires' },
      { label: 'Ciudad de México → Madrid', path: '/time-difference/madrid-and-mexico-city' },
      { label: 'Londres → Tokio', path: '/time-difference/london-and-tokyo' },
    ],
    faqs: [
      { question: '¿Qué hora es en Nueva York ahora mismo?', answer: 'Nueva York usa Eastern Time — EST (UTC−5) en invierno y EDT (UTC−4) en verano. Puedes ver la hora exacta en la página de Nueva York de MyZoneTime, que se actualiza cada segundo.' },
      { question: '¿Cuántas horas de diferencia hay entre España y México?', answer: 'España (CET, UTC+1) está 7 horas por delante de Ciudad de México (CST, UTC−6) en invierno. En verano, con los cambios de horario, la diferencia puede ser de 6 horas.' },
      { question: '¿Cómo convierto una hora entre zonas horarias?', answer: 'Usa el convertidor de zonas horarias gratuito de MyZoneTime. Introduce las dos ciudades y obtendrás el tiempo equivalente al instante, teniendo en cuenta el horario de verano.' },
      { question: '¿Qué es UTC y cómo funciona?', answer: 'UTC (Tiempo Universal Coordinado) es el estándar horario mundial con offset 0. Todas las zonas horarias se expresan como UTC+ o UTC−. Por ejemplo, España en invierno es UTC+1 y en verano UTC+2.' },
    ],
  },
};

export const LANG_PATHS = {
  ar: '/ar',
  hi: '/hi',
  es: '/es',
};
