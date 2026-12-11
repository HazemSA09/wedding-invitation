/**
 * كل نص وكل تاريخ وكل رابط تعرضه الدعوة.
 * تعديل هذا الملف وحده كافٍ لإعادة استخدام التصميم لعرس آخر.
 *
 * Every piece of copy, every date and every link the invitation renders.
 * Editing this file is the only thing needed to re-use the design for
 * another wedding.
 */


// يُبنى من قاعدة الموقع، لأن GitHub Pages يخدم الصفحة تحت مسار فرعي لا تحت الجذر.
const A = `${import.meta.env.BASE_URL}assets/lace`;

export const invitation = {
  couple: {
    first: 'حنين',
    second: 'قصي',
    /** حرف الوصل بين الاسمين. */
    ampersand: 'و',
    /** يظهران تحت اسمَي العروسين وفي نصّ الدعوة. */
    firstFather: 'إسماعيل سعادة',
    secondFather: 'حاتم أبو جبارة',
  },

  /** Drives both the printed dates and the live countdown. */
  date: {
    /** Local wedding date & time — the countdown target. */
    iso: '2027-01-10T19:00:00',
    dots: '10.01.2027',
    long: '10 كانون الثاني 2027',
    time: 'الساعة 7 مساءً',
  },

  venue: {
    name: 'قاعة الروبي للاحتفالات',
    city: 'عمّان، الأردن',
    mapQuery: 'قاعة الروبي للاحتفالات، عمّان، الأردن',
  },

  hero: {
    introLine1: 'بمشاركة عائلتَي',
    introLine2: 'سعادة وأبو جبارة',
  },

  welcome: {
    headingLine1: 'عائلتا',
    headingLine2: 'سعادة وأبو جبارة',
    message:
      'يتشرّف السيد إسماعيل سعادة والسيد حاتم أبو جبارة بدعوتكم لمشاركتهما فرحة زفاف ولديهما حنين وقصي، وبداية هذا الفصل الجديد من حياتهما بين أحبّ الناس إلى قلبيهما.',
  },

  countdown: {
    heading: 'العدّ التنازلي',
    labels: { days: 'أيام', hours: 'ساعات', minutes: 'دقائق', seconds: 'ثوانٍ' },
  },

  location: {
    heading: 'المكان',
    paragraphs: [
      'تحتضن قاعة الروبي للاحتفالات في عمّان حفل زفافنا، ويبدأ الاستقبال عند الساعة السابعة مساءً.',
      'نوصي بالوصول قبل الموعد بقليل لأخذ مقاعدكم قبل أن يبدأ الحفل.',
    ],
    buttonLabel: 'عرض الاتجاهات',
  },

  closing: {
    /**
     * من أغاني الأعراس الفلسطينية: الطير يحمل البشارة إلى الأهل والأحبّة.
     * السطران يُعرضان أحدهما تحت الآخر.
     */
    messageLine1: 'دخلك يا طير الطاير،',
    messageLine2: 'بشّر أهلنا وحبايبنا.',
    withLove: 'مع كل الحب،',
  },

  cover: {
    label: 'اضغط لفتح الدعوة',
    poster: `${A}/cover.webp`,
    video: `${A}/open.mp4`,
  },
} as const;

export const assets = {
  heroVideo: `${A}/hero-bg.mp4`,
  villaIllustration: `${A}/villa-illustration-thick.svg`,
  swans: `${A}/art-1.svg`,
  rings: `${A}/art-4.svg`,
  tulleTexture: `${A}/tulle-texture-burgundy.webp`,
  countdownBows: `${A}/countdown-bows-ivory.webp`,
  laceBorder: `${A}/lace-border-white.webp`,
  venueOval: `${A}/transport-lace-oval.webp`,
  laceCornerSwag: `${A}/lace-corner-swag.webp`,
} as const;
