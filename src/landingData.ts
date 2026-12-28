export type Language = "en" | "hi";

export type ScreenKey = "post" | "jobs" | "services";

export type GalleryCategory = "all" | "social_work" | "rates_markets" | "travel_visa";

export type LegalDocKey = "privacy" | "terms" | "support";

export const APP_LOGO_PATH =
  "/assets/aistudio/Messenger_creation_257804681_559cdd0e.png";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.aistudio.premiumconverter.vtxbcz";

export const SUPPORT_EMAIL = "pcinfotech.labs@gmail.com";

export const DEVELOPER_NAME = "ApexpcFin";

export interface AppScreen {
  key: ScreenKey;
  tabLabel: Record<Language, string>;
  title: Record<Language, string>;
  caption: Record<Language, string>;
  detailLine: Record<Language, string>;
  src: string;
  alt: string;
}

export interface LightboxSlide {
  src: string;
  alt: string;
  label: Record<Language, string>;
  title: Record<Language, string>;
}

export const APP_SCREENS: AppScreen[] = [
  {
    key: "post",
    tabLabel: { en: "Create Post", hi: "पोस्ट बनाएं" },
    title: {
      en: "Share posts with formatting and AI captions",
      hi: "फ़ोटो, लोकेशन और AI कैप्शन के साथ पोस्ट शेयर करें",
    },
    caption: {
      en: "Add up to 5 photos or a video, choose your audience and location, format text, and draft captions quickly with the built-in AI Caption tool.",
      hi: "एक साथ 5 फ़ोटो या वीडियो जोड़ें, ऑडियंस और लोकेशन चुनें, टेक्स्ट को फ़ॉर्मेट करें और AI Caption से तुरंत कैप्शन लिखें।",
    },
    detailLine: {
      en: "Public posts · Bold, Italic & Heading · Location tag · AI Caption",
      hi: "पब्लिक पोस्ट · फ़ॉर्मेटिंग · लोकेशन टैग · AI कैप्शन",
    },
    src: "/assets/aistudio/Screenshot_2026-12-27-11-46-30-971_com.aistudio.premiumconverter.vtxbcz_1d25d6fe.jpg",
    alt: "GlobalWise Create Post screen showing photo attachment, text formatting toolbar, AI Caption button, and location tag",
  },
  {
    key: "jobs",
    tabLabel: { en: "Jobs", hi: "नौकरियाँ (Jobs)" },
    title: {
      en: "Browse Gulf jobs or post an opening",
      hi: "गल्फ की नौकरियाँ देखें या नई जॉब पोस्ट करें",
    },
    caption: {
      en: "See company and office names, exact locations, Iqama transfer status, and applicant counts directly inside each job card.",
      hi: "हर जॉब कार्ड पर कंपनी या ऑफिस का नाम, लोकेशन, Transferable Iqama की जानकारी और आवेदकों की संख्या सीधे देखें।",
    },
    detailLine: {
      en: "Post Job · Transferable Iqama details · Direct applicant count",
      hi: "जॉब पोस्ट करें · Transferable Iqama जानकारी · सीधे आवेदन",
    },
    src: "/assets/aistudio/Screenshot_2026-12-27-11-46-39-086_com.aistudio.premiumconverter.vtxbcz_76ad7d85.jpg",
    alt: "GlobalWise Jobs tab displaying Helper and Electrician job listings in Riyadh with Transferable Iqama status and applicant counts",
  },
  {
    key: "services",
    tabLabel: { en: "Services", hi: "सर्विसेज़" },
    title: {
      en: "Find skilled services and compare daily rates",
      hi: "लोकल सर्विसेज़ खोजें और ज़रूरी टूल्स इस्तेमाल करें",
    },
    caption: {
      en: "Discover drivers, technicians, and IT specialists with upfront starting prices, alongside quick access to Offices, Compare, Markets, and Flights/Visa.",
      hi: "ड्राइवर, टेक्नीशियन और डेवलपर जैसी सर्विसेज़ शुरुआती रेट के साथ खोजें। साथ में Offices, Compare, Markets और Flights/Visa के शॉर्टकट भी पाएं।",
    },
    detailLine: {
      en: "Offices · Compare · Markets · Flights & Visa · Request tracking",
      hi: "Offices · Compare · Markets · Flights & Visa · रिक्वेस्ट ट्रैकिंग",
    },
    src: "/assets/aistudio/Screenshot_2026-12-27-11-46-41-097_com.aistudio.premiumconverter.vtxbcz_3810baf2.jpg",
    alt: "GlobalWise Services tab displaying Driver and Developer service cards with starting prices and shortcut buttons for Offices, Compare, Markets, and Flights/Visa",
  },
];

export interface PlayStoreScreenshot {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "all">;
  ratio: "2:3" | "9:16" | "tall";
  title: Record<Language, string>;
  caption: Record<Language, string>;
}

export const PLAY_STORE_SCREENSHOTS: PlayStoreScreenshot[] = [
  {
    id: "ps-community",
    src: "/assets/playstore/screen_1.jpg",
    alt: "GlobalWise Play Store screenshot showcasing community feed, posts, likes, comments, and chat",
    category: "social_work",
    ratio: "2:3",
    title: { en: "Community Feed", hi: "कम्युनिटी फ़ीड" },
    caption: {
      en: "Share posts, react, comment, and connect across the Gulf.",
      hi: "पोस्ट शेयर करें, लाइक/कमेंट करें और कम्युनिटी से जुड़ें।",
    },
  },
  {
    id: "ps-jobs-services",
    src: "/assets/playstore/screen_8.jpg",
    alt: "GlobalWise Play Store screenshot highlighting Jobs, Services, and Travel tools",
    category: "social_work",
    ratio: "2:3",
    title: { en: "Jobs & Services", hi: "जॉब्स और सर्विसेज़" },
    caption: {
      en: "Browse job openings and list everyday skilled services.",
      hi: "जॉब्स खोजें और अपनी स्किल के हिसाब से सर्विस लिस्ट करें।",
    },
  },
  {
    id: "ps-converter",
    src: "/assets/playstore/screen_5.jpg",
    alt: "GlobalWise Play Store screenshot displaying live SAR to INR currency converter",
    category: "rates_markets",
    ratio: "2:3",
    title: { en: "Currency Converter", hi: "करेंसी कनवर्टर" },
    caption: {
      en: "Convert 160+ global currencies including SAR, AED, INR, PKR, and BDT.",
      hi: "SAR, AED, INR, PKR और BDT समेत 160+ करेंसी के लाइव रेट देखें।",
    },
  },
  {
    id: "ps-overview",
    src: "/assets/playstore/screen_2.jpg",
    alt: "GlobalWise Play Store collage showing Services, Jobs, Currency Converter, and Community feed together",
    category: "social_work",
    ratio: "2:3",
    title: { en: "All-in-One Workspace", hi: "सब कुछ एक ही ऐप में" },
    caption: {
      en: "Jobs, services, converter, and social feed inside one app.",
      hi: "जॉब्स, सर्विसेज़, कनवर्टर और फ़ीड — सब एक साथ।",
    },
  },
  {
    id: "ps-compare",
    src: "/assets/playstore/screen_4.jpg",
    alt: "GlobalWise Play Store screenshot comparing bank and wallet transfer rates and fees",
    category: "rates_markets",
    ratio: "9:16",
    title: { en: "Compare Transfer Rates", hi: "बैंक रेट की तुलना" },
    caption: {
      en: "Compare bank and wallet fees, margins, and final payout amounts side by side.",
      hi: "पैसे भेजने से पहले अलग-अलग बैंकों और वॉलेट्स की फीस व रेट की तुलना करें।",
    },
  },
  {
    id: "ps-passport",
    src: "/assets/playstore/screen_3.jpg",
    alt: "GlobalWise Play Store screenshot displaying Passport Index ranking and visa-free destinations",
    category: "travel_visa",
    ratio: "9:16",
    title: { en: "Passport Index", hi: "पासपोर्ट इंडेक्स" },
    caption: {
      en: "Check passport rank and explore visa-free or visa-on-arrival destinations.",
      hi: "अपने पासपोर्ट की रैंक और वीज़ा-फ्री / वीज़ा-ऑन-अराइवल देश देखें।",
    },
  },
  {
    id: "ps-visa",
    src: "/assets/playstore/screen_6.jpg",
    alt: "GlobalWise Play Store screenshot showing Visa Requirements and Fees calculator",
    category: "travel_visa",
    ratio: "9:16",
    title: { en: "Visa Rules & Fees", hi: "वीज़ा नियम और फीस" },
    caption: {
      en: "Check entry rules, visa types, stay validity, and estimated travel fees.",
      hi: "वीज़ा नियम, एंट्री टाइप, ठहरने की अवधि और अनुमानित फीस तुरंत जानें।",
    },
  },
];

// Dedicated featured screenshot for the Gold, Silver & Fuel spotlight
export const MARKET_RATES_SPOTLIGHT: PlayStoreScreenshot = {
  id: "ps-markets",
  src: "/assets/playstore/screen_7.jpg",
  alt: "GlobalWise Play Store screenshot showing live 24K gold, 999 fine silver, and petrol fuel price tracker",
  category: "rates_markets",
  ratio: "tall",
  title: {
    en: "Gold, Silver & Fuel Price Tracker",
    hi: "सोना, चाँदी और पेट्रोल-डीज़ल के लाइव रेट",
  },
  caption: {
    en: "Track 24K, 22K, 21K, and 18K gold rates alongside silver prices and fuel updates tailored to your country and currency.",
    hi: "अपने देश और करेंसी के हिसाब से 24K, 22K, 21K व 18K सोना, चाँदी और ईंधन के ताज़ा रेट देखें।",
  },
};

export interface FeatureItem {
  index: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  meta: Record<Language, string>;
  targetSrc: string;
  wide?: boolean;
}

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    index: "01",
    title: {
      en: "Live Currency Converter & Rate Comparison",
      hi: "लाइव करेंसी कनवर्टर और बैंक रेट तुलना",
    },
    description: {
      en: "Check exchange rates for 160+ global currencies including SAR, AED, KWD, QAR, USD, INR, PKR, BDT, NPR, and PHP. Compare bank and wallet transfer fees and final payout amounts side by side before sending money.",
      hi: "SAR, AED, KWD, QAR, USD, INR, PKR, BDT, NPR और PHP समेत 160+ करेंसी के रेट देखें। पैसे भेजने से पहले अलग-अलग बैंकों और वॉलेट्स की फीस व कुल मिलने वाली रकम की तुलना करें।",
    },
    meta: {
      en: "160+ currencies · Rate alerts · Trend charts",
      hi: "160+ करेंसी · रेट अलर्ट · चार्ट",
    },
    targetSrc: "/assets/playstore/screen_4.jpg",
    wide: true,
  },
  {
    index: "02",
    title: {
      en: "Community Posts and Reels",
      hi: "कम्युनिटी पोस्ट और रील्स",
    },
    description: {
      en: "Share daily updates, photos, and short vertical video Reels with Public or Followers-only controls. Format captions with Bold, Italic, and Heading tools, tag your city, or write faster using AI Caption.",
      hi: "पब्लिक या फ़ॉलोअर्स कंट्रोल के साथ फ़ोटो, अपडेट और शॉर्ट वीडियो रील्स शेयर करें। Bold, Italic, Heading और AI Caption से लिखना और भी आसान है।",
    },
    meta: {
      en: "Reels · AI Caption · Private chat",
      hi: "रील्स · AI कैप्शन · प्राइवेट चैट",
    },
    targetSrc:
      "/assets/aistudio/Screenshot_2026-12-27-11-46-30-971_com.aistudio.premiumconverter.vtxbcz_1d25d6fe.jpg",
  },
  {
    index: "03",
    title: {
      en: "Gulf Jobs & Local Services",
      hi: "गल्फ जॉब्स और लोकल सर्विसेज़",
    },
    description: {
      en: "Browse job openings with Transferable Iqama details and applicant counts, or discover skilled service providers from drivers to IT developers with upfront starting prices in SAR and INR.",
      hi: "Transferable Iqama जानकारी के साथ जॉब्स देखें या खुद पोस्ट करें। ड्राइवर, टेक्नीशियन और IT डेवलपर जैसी सर्विसेज़ शुरुआती कीमत (SAR/INR) के साथ खोजें।",
    },
    meta: {
      en: "Post Job · Transferable Iqama · Service requests",
      hi: "जॉब पोस्ट करें · Transferable Iqama · सर्विस रिक्वेस्ट",
    },
    targetSrc:
      "/assets/aistudio/Screenshot_2026-12-27-11-46-39-086_com.aistudio.premiumconverter.vtxbcz_76ad7d85.jpg",
  },
  {
    index: "04",
    title: {
      en: "Gold, Markets, Passport & Visa Utilities",
      hi: "गोल्ड, मार्केट, पासपोर्ट और वीज़ा टूल्स",
    },
    description: {
      en: "Follow live 24K–18K gold, silver, and fuel prices, explore your Passport Index ranking, verify visa requirements and travel fees, locate nearby exchange offices, and keep private expense and document reminders on your device.",
      hi: "24K–18K सोना, चाँदी व पेट्रोल के रेट ट्रैक करें, पासपोर्ट इंडेक्स व वीज़ा फीस जांचें, नज़दीकी ऑफिस खोजें और अपने डिवाइस पर खर्च व डॉक्यूमेंट एक्सपायरी रिमाइंडर सुरक्षित रखें।",
    },
    meta: {
      en: "Gold & Silver · Passport Index · Visa Fees · Smart Money Manager",
      hi: "सोना-चाँदी · पासपोर्ट इंडेक्स · वीज़ा फीस · मनी मैनेजर",
    },
    targetSrc: "/assets/playstore/screen_6.jpg",
    wide: true,
  },
];

export const ALL_LIGHTBOX_SLIDES: LightboxSlide[] = [
  ...APP_SCREENS.map((s) => ({
    src: s.src,
    alt: s.alt,
    label: s.tabLabel,
    title: s.title,
  })),
  ...PLAY_STORE_SCREENSHOTS.map((p) => ({
    src: p.src,
    alt: p.alt,
    label: p.title,
    title: p.caption,
  })),
  {
    src: MARKET_RATES_SPOTLIGHT.src,
    alt: MARKET_RATES_SPOTLIGHT.alt,
    label: MARKET_RATES_SPOTLIGHT.title,
    title: MARKET_RATES_SPOTLIGHT.caption,
  },
];

export interface FaqItem {
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: {
      en: "Where do I download the official GlobalWise app?",
      hi: "असली GlobalWise ऐप कहाँ से डाउनलोड करें?",
    },
    answer: {
      en: "Download GlobalWise directly from Google Play using any Get on Google Play button on this page. It installs safely on Android phones and keeps receiving updates through the Play Store.",
      hi: "इस पेज पर दिए गए किसी भी Get on Google Play बटन पर क्लिक करके आप सीधे Google Play Store से सुरक्षित रूप से ऐप इंस्टॉल कर सकते हैं। सभी नए अपडेट Play Store पर ही मिलेंगे।",
    },
  },
  {
    question: {
      en: "What features are included inside GlobalWise?",
      hi: "GlobalWise ऐप के अंदर कौन-कौन से फीचर्स हैं?",
    },
    answer: {
      en: "GlobalWise includes a live currency converter for 160+ currencies, bank remittance rate comparison, gold/silver/fuel price tracking, community posts and Reels with AI captions, Gulf jobs and local services, Passport Index, visa rules and fees, and a device-private Smart Money Manager.",
      hi: "GlobalWise में 160+ करेंसी कनवर्टर, बैंक रेट तुलना, सोना-चाँदी व ईंधन के भाव, AI Caption के साथ पोस्ट व रील्स, गल्फ जॉब्स व लोकल सर्विसेज़, पासपोर्ट इंडेक्स, वीज़ा नियम व फीस और डिवाइस-प्राइवेट स्मार्ट मनी मैनेजर शामिल हैं।",
    },
  },
  {
    question: {
      en: "Can I post my own job opening or offer a service?",
      hi: "क्या मैं खुद जॉब पोस्ट कर सकता हूँ या अपनी सर्विस जोड़ सकता हूँ?",
    },
    answer: {
      en: "Yes. Inside the Work tab, tap + Post Job to share a new job opening, or switch to Services to list your skill, starting price, and city so people can send you requests.",
      hi: "हाँ। ऐप के Work टैब में जाकर + Post Job से नई नौकरी डाल सकते हैं, या Services सेक्शन में अपनी सर्विस, शहर और शुरुआती कीमत जोड़कर सीधे रिक्वेस्ट प्राप्त कर सकते हैं।",
    },
  },
  {
    question: {
      en: "How can I contact support for account or app help?",
      hi: "अकाउंट या ऐप से जुड़ी सहायता के लिए कैसे संपर्क करें?",
    },
    answer: {
      en: "For help or account support, email the GlobalWise team at pcinfotech.labs@gmail.com or visit the official GlobalWise listing on Google Play.",
      hi: "सहायता या अकाउंट सपोर्ट के लिए pcinfotech.labs@gmail.com पर ईमेल करें या Google Play पर GlobalWise के ऑफिशियल पेज पर जाएँ।",
    },
  },
];

export const UI_COPY = {
  nav: {
    overview: { en: "Overview", hi: "परिचय" },
    features: { en: "Features", hi: "फीचर्स" },
    screenshots: { en: "Screenshots", hi: "स्क्रीनशॉट्स" },
    markets: { en: "Rates", hi: "लाइव रेट" },
    cta: { en: "Get on Google Play", hi: "Google Play से लें" },
  },
  hero: {
    kicker: {
      en: "Official Android App · Free on Google Play",
      hi: "ऑफिशियल Android ऐप · Google Play पर उपलब्ध",
    },
    headline: {
      en: "Rates, jobs, services, and community in one app.",
      hi: "लाइव रेट, जॉब्स, सर्विसेज़ और कम्युनिटी — एक ही ऐप में।",
    },
    subtitle: {
      en: "GlobalWise brings live currency conversion for 160+ currencies, bank transfer comparison, gold and market prices, Gulf jobs, local services, travel visa tools, and a social feed together on Android.",
      hi: "GlobalWise में 160+ करेंसी कनवर्टर, बैंक रेट तुलना, सोना-चाँदी व मार्केट भाव, गल्फ जॉब्स, लोकल सर्विसेज़, पासपोर्ट व वीज़ा टूल्स और सोशल कम्युनिटी एक साथ मिलते हैं।",
    },
    primaryCta: {
      en: "Get on Google Play",
      hi: "Google Play से डाउनलोड करें",
    },
    secondaryCta: {
      en: "Browse Play Store screenshots",
      hi: "Play Store स्क्रीनशॉट्स देखें",
    },
    subNote: {
      en: "Android app · English & Hindi · Dark and Light modes",
      hi: "Android ऐप · English व हिंदी · Dark और Light मोड",
    },
    screenHint: {
      en: "Click screen to inspect full view",
      hi: "बड़ा देखने के लिए स्क्रीन पर क्लिक करें",
    },
  },
  features: {
    kicker: { en: "Inside GlobalWise", hi: "ऐप की खास बातें" },
    title: {
      en: "Built for everyday money, work, and travel decisions.",
      hi: "रोज़ के पैसे, काम और सफ़र से जुड़े फैसलों के लिए।",
    },
    description: {
      en: "Check rates before sending money, share updates with your network, apply for jobs, or inspect visa rules without jumping across separate apps.",
      hi: "पैसे भेजने से पहले रेट जांचें, कम्युनिटी में पोस्ट करें, जॉब्स देखें या वीज़ा नियम जानें — सब कुछ बिना अलग-अलग ऐप खोले।",
    },
    viewScreen: { en: "View screen", hi: "स्क्रीन देखें" },
  },
  playstoreGallery: {
    kicker: { en: "Play Store Gallery", hi: "Play Store स्क्रीनशॉट्स" },
    title: {
      en: "Official screenshots from Google Play.",
      hi: "Google Play पर लगे असली स्क्रीनशॉट्स।",
    },
    description: {
      en: "Explore the full visual tour published on the GlobalWise Play Store listing. Click any image to inspect it up close.",
      hi: "Google Play लिस्टिंग पर मौजूद GlobalWise के सभी आधिकारिक स्क्रीनशॉट्स यहाँ देखें। बड़ा देखने के लिए किसी भी इमेज पर क्लिक करें।",
    },
    tabs: {
      all: { en: "All", hi: "सभी" },
      social_work: { en: "Community & Work", hi: "कम्युनिटी और जॉब्स" },
      rates_markets: { en: "Rates & Compare", hi: "रेट और तुलना" },
      travel_visa: { en: "Travel & Visa", hi: "पासपोर्ट और वीज़ा" },
    },
    liveScreensHeading: {
      en: "Direct Android interface previews",
      hi: "असली Android ऐप इंटरफ़ेस की झलक",
    },
  },
  spotlight: {
    kicker: { en: "Live Market Tracker", hi: "लाइव मार्केट ट्रैकर" },
    title: {
      en: "Track gold, silver, and fuel prices in your local currency.",
      hi: "अपनी करेंसी में सोना, चाँदी और पेट्रोल-डीज़ल के भाव देखें।",
    },
    description: {
      en: "Monitor daily 24K, 22K, 21K, and 18K gold rates alongside 999 fine silver and local fuel prices. Switch countries anytime to compare city spot rates before you buy.",
      hi: "रोज़ाना 24K, 22K, 21K और 18K सोने के भाव, चाँदी और अपने शहर के पेट्रोल/डीज़ल के रेट एक नज़र में ट्रैक करें।",
    },
    bullets: {
      en: [
        "24K, 22K, 21K, and 18K gold rates per gram",
        "Silver spot pricing updated for your selected country",
        "Local fuel prices and city-by-city comparisons",
      ],
      hi: [
        "प्रति ग्राम 24K, 22K, 21K और 18K सोने के रेट",
        "आपके देश और करेंसी के हिसाब से चाँदी के भाव",
        "लोकल ईंधन के दाम और शहरों के रेट की तुलना",
      ],
    },
    inspectBtn: { en: "Inspect full screenshot", hi: "पूरा स्क्रीनशॉट देखें" },
    downloadBtn: { en: "Open on Google Play", hi: "Google Play पर खोलें" },
  },
  downloadBand: {
    kicker: { en: "Official Listing", hi: "ऑफिशियल Google Play ऐप" },
    title: {
      en: "Install GlobalWise safely from Google Play.",
      hi: "Google Play से सुरक्षित रूप से GlobalWise इंस्टॉल करें।",
    },
    description: {
      en: "Live currency rates, bank remittance comparisons, jobs, local services, and travel utilities — updated directly through the Play Store.",
      hi: "लाइव करेंसी रेट, बैंक रेट तुलना, जॉब्स, लोकल सर्विसेज़ और ट्रैवल टूल्स — सीधे Play Store अपडेट के साथ।",
    },
    primaryBtn: { en: "Get on Google Play", hi: "Google Play से डाउनलोड करें" },
    copyBtn: { en: "Copy Play Store link", hi: "ऐप लिंक कॉपी करें" },
    copiedBtn: { en: "Link copied", hi: "लिंक कॉपी हो गया" },
  },
  faq: {
    kicker: { en: "Common Questions", hi: "आम सवाल" },
    title: {
      en: "Quick answers before you install.",
      hi: "इंस्टॉल करने से पहले ज़रूरी जानकारी।",
    },
  },
  finalCta: {
    title: {
      en: "Ready to use GlobalWise on your phone?",
      hi: "अपने फ़ोन पर GlobalWise शुरू करने के लिए तैयार हैं?",
    },
    subtitle: {
      en: "Download the official Android app from Google Play to check live rates, compare transfers, browse jobs and services, and access travel tools.",
      hi: "लाइव रेट देखने, ट्रांसफ़र तुलना करने, जॉब्स व सर्विसेज़ ब्राउज़ करने और ट्रैवल टूल्स इस्तेमाल करने के लिए Google Play से डाउनलोड करें।",
    },
    cta: {
      en: "Download on Google Play",
      hi: "Google Play से डाउनलोड करें",
    },
  },
  footer: {
    note: {
      en: "Official web page for the GlobalWise Android app by ApexpcFin.",
      hi: "ApexpcFin द्वारा निर्मित GlobalWise Android ऐप का ऑफिशियल वेब पेज।",
    },
    privacy: { en: "Privacy Policy", hi: "प्राइवेसी पॉलिसी" },
    terms: { en: "Terms of Use", hi: "नियम और शर्तें" },
    support: { en: "Support", hi: "सहायता (Support)" },
    playStore: { en: "Google Play", hi: "Google Play" },
    email: { en: "Email Support", hi: "ईमेल सपोर्ट" },
    copyright: {
      en: "GlobalWise. All rights reserved.",
      hi: "GlobalWise. सर्वाधिकार सुरक्षित।",
    },
  },
} as const;

export const LEGAL_DOCS: Record<
  LegalDocKey,
  { title: Record<Language, string>; paragraphs: Record<Language, string[]> }
> = {
  privacy: {
    title: { en: "Privacy Policy Summary", hi: "प्राइवेसी पॉलिसी संक्षेप" },
    paragraphs: {
      en: [
        "This official web page is an informational introduction to the GlobalWise Android app. It does not require you to sign in, enter personal credentials, or submit payment details.",
        "When you install GlobalWise from Google Play, app permissions and data practices are listed directly on the Google Play Store listing under Data safety. Review that section before installing for the most up-to-date details.",
        "Exchange rates, bank fees, and market prices are provided for informational and comparison purposes; confirm final quotes directly with your chosen provider before transacting.",
      ],
      hi: [
        "यह ऑफिशियल वेब पेज सिर्फ़ GlobalWise Android ऐप की जानकारी देने के लिए है। यहाँ किसी तरह के लॉगिन, पासवर्ड या पेमेंट की ज़रूरत नहीं है।",
        "Google Play से GlobalWise इंस्टॉल करते समय ऐप की परमिशन और डेटा सुरक्षा (Data safety) से जुड़ी पूरी जानकारी Play Store पेज पर ही उपलब्ध रहती है।",
        "करेंसी रेट, बैंक फीस और मार्केट के भाव सिर्फ़ जानकारी और तुलना के लिए हैं; कोई भी लेन-देन करने से पहले अपने बैंक या प्रोवाइडर से अंतिम रेट ज़रूर जांचें।",
      ],
    },
  },
  terms: {
    title: { en: "Terms of Use", hi: "नियम और शर्तें" },
    paragraphs: {
      en: [
        "GlobalWise is an independent private platform developed by ApexpcFin and is not affiliated with, endorsed by, or representing any government agency, bank, or money transfer service.",
        "Job listings, service offers, and community posts inside the Android app are submitted by users and third-party offices. Always verify job terms, visa or Iqama status, and service agreements independently before making any payment or commitment.",
        "Screenshots shown on this page reflect the GlobalWise Android app and its official Google Play listing; layouts and features may evolve with future Play Store updates.",
      ],
      hi: [
        "GlobalWise एक स्वतंत्र प्राइवेट प्लेटफ़ॉर्म है (डेवलपर: ApexpcFin)। इसका किसी सरकारी एजेंसी, बैंक या मनी ट्रांसफ़र कंपनी से कोई आधिकारिक संबंध नहीं है।",
        "ऐप के अंदर डाली गई जॉब्स, सर्विसेज़ और कम्युनिटी पोस्ट अलग-अलग यूज़र्स या ऑफिस द्वारा शेयर की जाती हैं। कोई भी भुगतान या समझौता करने से पहले जॉब की शर्तों, वीज़ा/इकामा स्थिति और रेट की जांच खुद ज़रूर कर लें।",
        "इस पेज पर दिखाए गए स्क्रीनशॉट्स GlobalWise Android ऐप और Google Play लिस्टिंग से लिए गए हैं; नए अपडेट के साथ फीचर्स और डिज़ाइन में समय-समय पर सुधार हो सकता है।",
      ],
    },
  },
  support: {
    title: { en: "Support & Contact", hi: "सहायता और संपर्क" },
    paragraphs: {
      en: [
        "Need help with your account, a listing, or app feedback? Contact the GlobalWise team directly at pcinfotech.labs@gmail.com.",
        "You can also visit the official GlobalWise page on Google Play to check updates, read app details, or leave feedback.",
      ],
      hi: [
        "अकाउंट, किसी लिस्टिंग या ऐप से जुड़ी सहायता के लिए GlobalWise टीम को सीधे pcinfotech.labs@gmail.com पर ईमेल करें।",
        "ऐप के नए अपडेट देखने और जानकारी पढ़ने के लिए आप Google Play पर GlobalWise के ऑफिशियल पेज पर भी जा सकते हैं।",
      ],
    },
  },
};
