/* ==========================================================
   সাইটের সব স্ট্যাটিক কনটেন্ট (ডেমো)।
   প্রকৃত তথ্য বসাতে শুধু এই ফাইলটি এডিট করুন।
   ========================================================== */

export const ORG = {
  nameEn: "Social Solvency Human Society",
  nameBn: "সামাজিক স্বচ্ছলতামূলক মানবিক সোসাইটি",
  short: "SSMS",
  site: "socialsolvency.org",
  logo: "/images/logo/ssms-logo.jpeg",
  hotline: "+৮৮০১XXXXXXXXX",
  hotlineRaw: "+8801XXXXXXXXX",
  whatsapp: "+৮৮০১XXXXXXXXX",
  email: "info@socialsolvency.org",
  address: "প্রধান কার্যালয়: (ঠিকানা আপডেট করুন), বাংলাদেশ",
  addressEn: "Head Office: (update address), Bangladesh",
  officeHours: "শনি–বৃহস্পতি, সকাল ১০টা – বিকাল ৫টা",
  regNo: "রেজি. নং: (আপডেট করুন)",
  established: "২০২৫",
};

export type NavItem = { href: string; bn: string; en: string; children?: NavItem[] };

export const NAV: NavItem[] = [
  { href: "/", bn: "হোম", en: "Home" },
  {
    href: "/about", bn: "আমাদের সম্পর্কে", en: "About Us",
    children: [
      { href: "/about#background", bn: "আমাদের প্রেক্ষাপট", en: "Our Background" },
      { href: "/about#vision", bn: "আমাদের ভিশন", en: "Our Vision" },
      { href: "/about#mission", bn: "আমাদের মিশন", en: "Our Mission" },
      { href: "/about#objectives", bn: "লক্ষ্য ও উদ্দেশ্য", en: "Objectives" },
      { href: "/about#how", bn: "আমরা কীভাবে কাজ করি", en: "How We Work" },
    ],
  },
  {
    href: "/management", bn: "ব্যবস্থাপনা", en: "Management",
    children: [
      { href: "/management#executive", bn: "কার্যনির্বাহী কমিটি", en: "Executive Committee" },
      { href: "/management#general", bn: "সাধারণ সদস্যবৃন্দ", en: "General Members" },
      { href: "/management#advisory", bn: "উপদেষ্টা পরিষদ", en: "Advisory Board" },
      { href: "/management#team", bn: "ব্যবস্থাপনা দল", en: "Management Team" },
      { href: "/management#staff", bn: "কর্মকর্তা ও কর্মচারী", en: "Staff Directory" },
      { href: "/management#organogram", bn: "সাংগঠনিক কাঠামো", en: "Organogram" },
    ],
  },
  {
    href: "/programs", bn: "কার্যক্রম", en: "Programs",
    children: [
      { href: "/programs", bn: "১৫ দফা কার্যক্রম", en: "15-Point Programs" },
      { href: "/qard-hasanah", bn: "কর্জে হাসানাহ মডিউল", en: "Qard-e-Hasanah Module" },
      { href: "/transparency", bn: "স্বচ্ছতা ও তহবিল", en: "Transparency & Funds" },
    ],
  },
  {
    href: "/join", bn: "যুক্ত হোন", en: "Join Us",
    children: [
      { href: "/join", bn: "সদস্য ফরম", en: "Membership Form" },
      { href: "/join#volunteer", bn: "স্বেচ্ছাসেবক হোন", en: "Become a Volunteer" },
      { href: "/donate", bn: "দান করুন", en: "Donate" },
    ],
  },
  { href: "/notice", bn: "নোটিশ বোর্ড", en: "Notice Board" },
  { href: "/contact", bn: "যোগাযোগ", en: "Contact" },
];

export const TICKER = [
  "১০০% সুদমুক্ত কর্জে হাসানাহ — কোনো সার্ভিস চার্জ নেই",
  "জানুয়ারি ২০২৭ থেকে সাপ্তাহিক সঞ্চয় ও কিস্তি আদায় মডিউল চালু হচ্ছে",
  "নতুন সদস্য ভর্তি চলছে — অনলাইনে ফরম পূরণ করুন",
  "শীতবস্ত্র বিতরণ কর্মসূচিতে স্বেচ্ছাসেবক আহ্বান",
];

export const PROMISES = [
  { bn: "কোনো সুদ নেই", en: "No Interest" },
  { bn: "কোনো প্রসেসিং ফি নেই", en: "No Processing Fee" },
  { bn: "কোনো লুকানো চার্জ নেই", en: "No Hidden Charge" },
  { bn: "শতভাগ স্বচ্ছ হিসাব", en: "100% Transparent" },
];

export const STATS = [
  { value: 4850000, prefix: "৳", suffix: "+", bn: "মোট তহবিল সংগ্রহ", en: "Funds Raised" },
  { value: 3680000, prefix: "৳", suffix: "+", bn: "কর্জে হাসানাহ বিতরণ", en: "Qard Disbursed" },
  { value: 1240, prefix: "", suffix: "+", bn: "উপকারভোগী পরিবার", en: "Families Served" },
  { value: 12, prefix: "", suffix: "", bn: "শাখা / কেন্দ্র", en: "Branches" },
];

export type Program = { no: number; icon: IconName; bn: string; en: string; desc: string; amount?: string };
export type IconName =
  | "hand" | "piggy" | "book" | "health" | "water" | "home" | "wheel" | "cow" | "tools"
  | "child" | "relief" | "cloth" | "moon" | "mosque" | "tree" | "users" | "user" | "shield"
  | "award" | "sitemap" | "id" | "phone" | "mail" | "pin" | "clock" | "lock" | "chart" | "check"
  | "bell" | "file" | "logout" | "menu" | "wallet" | "collect";

export const PROGRAMS: Program[] = [
  { no: 1, icon: "hand", bn: "কর্জে হাসানাহ (সুদমুক্ত ঋণ)", en: "Qard-e-Hasanah", desc: "ক্ষুদ্র ব্যবসা, দোকান ও স্বনির্ভরতার জন্য সম্পূর্ণ সুদমুক্ত ঋণ, সাপ্তাহিক সহজ কিস্তিতে পরিশোধ।", amount: "৳৩৬.৮ লক্ষ+" },
  { no: 2, icon: "piggy", bn: "সাপ্তাহিক সঞ্চয় কর্মসূচি", en: "Weekly Savings", desc: "সদস্যদের মাঝে নিয়মিত সঞ্চয়ের অভ্যাস গড়ে তোলা; ডিজিটাল পাসবুকে প্রতিটি জমার হিসাব।" },
  { no: 3, icon: "book", bn: "শিক্ষা বৃত্তি ও সহায়তা", en: "Education Support", desc: "অসচ্ছল মেধাবী শিক্ষার্থীদের বৃত্তি, বই-খাতা ও পরীক্ষার ফি প্রদান।", amount: "৳২.৮ লক্ষ+" },
  { no: 4, icon: "health", bn: "স্বাস্থ্যসেবা ক্যাম্প", en: "Health Camp", desc: "গ্রামাঞ্চলে বিনামূল্যে চিকিৎসা পরামর্শ ও প্রয়োজনীয় ওষুধ বিতরণ।" },
  { no: 5, icon: "water", bn: "বিশুদ্ধ পানি (নলকূপ স্থাপন)", en: "Clean Water", desc: "পানির সংকটপূর্ণ এলাকায় গভীর নলকূপ স্থাপন ও রক্ষণাবেক্ষণ।" },
  { no: 6, icon: "home", bn: "গৃহ নির্মাণ ও মেরামত", en: "Housing Support", desc: "গৃহহীন ও দুর্যোগে ক্ষতিগ্রস্ত পরিবারের ঘর নির্মাণ ও মেরামতে সহায়তা।" },
  { no: 7, icon: "wheel", bn: "প্রতিবন্ধী সহায়তা", en: "Disability Aid", desc: "হুইলচেয়ার, সহায়ক উপকরণ ও স্বাবলম্বী হওয়ার জন্য বিশেষ সহায়তা।" },
  { no: 8, icon: "cow", bn: "গবাদিপশু পালন প্রকল্প", en: "Livestock Project", desc: "গরু-ছাগল পালনের জন্য সুদমুক্ত ঋণ ও প্রশিক্ষণ।" },
  { no: 9, icon: "tools", bn: "কারিগরি প্রশিক্ষণ", en: "Skill Training", desc: "সেলাই, ইলেকট্রিক, কম্পিউটারসহ বিভিন্ন হাতে-কলমে প্রশিক্ষণ।" },
  { no: 10, icon: "child", bn: "ইয়াতিম প্রতিপালন", en: "Orphan Sponsorship", desc: "ইয়াতিম শিশুদের ভরণপোষণ, শিক্ষা ও স্বাস্থ্যের দায়িত্ব গ্রহণ।" },
  { no: 11, icon: "relief", bn: "দুর্যোগকালীন ত্রাণ", en: "Disaster Relief", desc: "বন্যা, ঘূর্ণিঝড়সহ যেকোনো দুর্যোগে জরুরি খাদ্য ও ত্রাণ সহায়তা।" },
  { no: 12, icon: "cloth", bn: "শীতবস্ত্র বিতরণ", en: "Winter Clothing", desc: "উত্তরাঞ্চলের শীতার্ত মানুষের মাঝে কম্বল ও গরম কাপড় বিতরণ।" },
  { no: 13, icon: "moon", bn: "ইফতার ও কুরবানি", en: "Iftar & Qurbani", desc: "রমজানে ইফতার সামগ্রী এবং ঈদুল আযহায় কুরবানির গোশত বিতরণ।" },
  { no: 14, icon: "mosque", bn: "মসজিদ-মক্তব সহায়তা", en: "Mosque & Maktab", desc: "মসজিদ সংস্কার ও মক্তব পরিচালনায় সহায়তা।", amount: "৳৮ লক্ষ+" },
  { no: 15, icon: "tree", bn: "বৃক্ষরোপণ ও পরিবেশ", en: "Tree Plantation", desc: "সবুজ বাংলাদেশ গড়তে বৃক্ষরোপণ ও পরিবেশ সচেতনতা কার্যক্রম।" },
];

export type AboutSection = { id: string; bn: string; en: string; body: string[]; list?: string[] };

export const ABOUT: AboutSection[] = [
  {
    id: "background", bn: "আমাদের প্রেক্ষাপট", en: "Our Background",
    body: [
      "সমাজের অসচ্ছল, সুবিধাবঞ্চিত ও সুদের জালে আটকে পড়া মানুষদের পাশে দাঁড়ানোর লক্ষ্যে একদল সমাজসচেতন মানুষের উদ্যোগে সামাজিক স্বচ্ছলতামূলক মানবিক সোসাইটি (Social Solvency Human Society) গঠিত হয়।",
      "আমরা বিশ্বাস করি — দান নয়, বরং সম্মানজনক সুযোগ ও সুদমুক্ত পুঁজির মাধ্যমেই একটি পরিবার স্থায়ীভাবে স্বাবলম্বী হতে পারে। সেই বিশ্বাস থেকেই কর্জে হাসানাহ, সাপ্তাহিক সঞ্চয় ও মানবিক সেবামূলক কার্যক্রম পরিচালিত হচ্ছে।",
    ],
  },
  {
    id: "vision", bn: "আমাদের ভিশন", en: "Our Vision",
    body: ["একটি সুদমুক্ত, স্বচ্ছল ও মানবিক সমাজ — যেখানে কোনো পরিবার অর্থের অভাবে মর্যাদাহীন জীবনযাপন করবে না।"],
  },
  {
    id: "mission", bn: "আমাদের মিশন", en: "Our Mission",
    body: ["স্বচ্ছ ও জবাবদিহিমূলক ব্যবস্থাপনায় সুদমুক্ত ঋণ, সঞ্চয়, শিক্ষা, স্বাস্থ্য ও দক্ষতা উন্নয়ন কর্মসূচির মাধ্যমে প্রান্তিক জনগোষ্ঠীকে আত্মনির্ভরশীল করে তোলা।"],
    list: ["শাখা ও কেন্দ্রভিত্তিক মাঠপর্যায়ের কার্যক্রম", "ডিজিটাল পাসবুক ও অনলাইন হিসাব", "দাতা ও সদস্যদের জন্য রিয়েল-টাইম ফান্ড ট্র্যাকিং"],
  },
  {
    id: "objectives", bn: "আমাদের লক্ষ্য ও উদ্দেশ্য", en: "Our Objectives",
    body: ["সোসাইটির প্রধান লক্ষ্য ও উদ্দেশ্যসমূহ:"],
    list: [
      "সমাজ থেকে সুদভিত্তিক ঋণের নির্ভরতা কমানো",
      "অসচ্ছল পরিবারকে সুদমুক্ত পুঁজি দিয়ে উপার্জনক্ষম করা",
      "সদস্যদের মাঝে নিয়মিত সঞ্চয়ের অভ্যাস তৈরি করা",
      "শিক্ষা, স্বাস্থ্য ও বিশুদ্ধ পানির মতো মৌলিক চাহিদা পূরণে সহায়তা",
      "দুর্যোগে দ্রুত মানবিক সহায়তা পৌঁছে দেওয়া",
      "প্রতিটি টাকার হিসাব প্রকাশ করে শতভাগ স্বচ্ছতা নিশ্চিত করা",
    ],
  },
  {
    id: "how", bn: "আমরা কীভাবে কাজ করি?", en: "How We Work?",
    body: ["আমাদের কার্যক্রম ধাপে ধাপে পরিচালিত হয়:"],
    list: [
      "আবেদন গ্রহণ ও মাঠকর্মীর মাধ্যমে সরেজমিন যাচাই",
      "কেন্দ্রভিত্তিক গ্রুপ গঠন ও সদস্য প্রশিক্ষণ",
      "কমিটির অনুমোদনক্রমে কর্জে হাসানাহ বিতরণ",
      "সাপ্তাহিক কেন্দ্র সভায় সঞ্চয় ও কিস্তি আদায়",
      "অ্যাডমিন যাচাই শেষে ডিজিটাল পাসবুক হালনাগাদ ও এসএমএস",
      "পরিশোধিত অর্থ পুনরায় নতুন উপকারভোগীর মাঝে বিতরণ (ফান্ড রোটেশন)",
    ],
  },
];

/* ---------- ব্যবস্থাপনা (ডেমো নাম) ---------- */
export type Person = { name: string; role: string; area?: string; phone?: string; bio?: string };

const FIRST = ["মোঃ আব্দুর রহমান", "মোঃ শফিকুল ইসলাম", "মোঃ নাজমুল হক", "মোঃ রফিকুল আলম", "মোঃ জাহিদ হাসান", "মোঃ কামরুজ্জামান", "মোঃ মাহবুবুর রহমান", "মোঃ সাইফুল ইসলাম", "মোঃ আনিসুর রহমান", "মোঃ হাবিবুর রহমান", "মোঃ মিজানুর রহমান", "মোঃ তরিকুল ইসলাম", "মোঃ আশরাফুল আলম", "মোঃ ফারুক হোসেন", "মোঃ রাশেদুল করিম", "মোঃ মনিরুজ্জামান"];
const AREAS = ["জয়পুরহাট", "সাভার", "বগুড়া", "আলমপুর", "পাঁচবিবি", "আক্কেলপুর", "ক্ষেতলাল", "কালাই"];

const EXEC_ROLES = ["সভাপতি", "সহ-সভাপতি", "সহ-সভাপতি", "সাধারণ সম্পাদক", "যুগ্ম সাধারণ সম্পাদক", "সাংগঠনিক সম্পাদক", "কোষাধ্যক্ষ", "অর্থ সম্পাদক", "প্রচার ও প্রকাশনা সম্পাদক", "সমাজকল্যাণ সম্পাদক", "নির্বাহী সদস্য"];

const mk = (count: number, roles: string[] | string, offset = 0): Person[] =>
  Array.from({ length: count }, (_, i) => ({
    name: FIRST[(i + offset) % FIRST.length],
    role: Array.isArray(roles) ? roles[i] ?? roles[roles.length - 1] : roles,
    area: AREAS[(i + offset) % AREAS.length],
    phone: "০১৭XXXXXXXX",
    bio: "সমাজসেবা ও মানবিক কার্যক্রমে দীর্ঘদিন ধরে যুক্ত। সোসাইটির নীতি ও লক্ষ্য বাস্তবায়নে নিবেদিতপ্রাণ। (ডেমো জীবনবৃত্তান্ত)",
  }));

export type Group = { id: string; icon: IconName; bn: string; en: string; sub: string; people?: Person[] };

export const GROUPS: Group[] = [
  { id: "executive", icon: "users", bn: "কার্যনির্বাহী কমিটি", en: "Executive Committee", sub: "১১ সদস্যের জীবনবৃত্তান্ত", people: mk(11, EXEC_ROLES) },
  { id: "general", icon: "users", bn: "সাধারণ সদস্যবৃন্দ", en: "General Members", sub: "৩২ সদস্যের জীবনবৃত্তান্ত", people: mk(32, "সাধারণ সদস্য", 3) },
  { id: "advisory", icon: "award", bn: "উপদেষ্টা পরিষদ", en: "Advisory Board", sub: "৫ জনের জীবনবৃত্তান্ত", people: mk(5, ["প্রধান উপদেষ্টা", "উপদেষ্টা (শরিয়াহ)", "উপদেষ্টা (আইন)", "উপদেষ্টা (অর্থ)", "উপদেষ্টা (শিক্ষা)"], 6) },
  { id: "team", icon: "shield", bn: "ব্যবস্থাপনা দল", en: "Management Team", sub: "পরিচালনা কর্মকর্তা ও সমন্বয়কারী", people: mk(6, ["নির্বাহী পরিচালক", "প্রোগ্রাম সমন্বয়কারী", "হিসাব রক্ষণ কর্মকর্তা", "আইটি কর্মকর্তা", "শাখা ব্যবস্থাপক", "মনিটরিং কর্মকর্তা"], 9) },
  { id: "staff", icon: "id", bn: "কর্মকর্তা ও কর্মচারী তালিকা", en: "Staff Directory", sub: "অফিসিয়াল টিম ও বিভাগভিত্তিক তালিকা", people: mk(10, ["অফিস সহকারী", "মাঠকর্মী", "মাঠকর্মী", "মাঠকর্মী", "হিসাব সহকারী", "ডাটা এন্ট্রি অপারেটর", "মাঠকর্মী", "মাঠকর্মী", "অফিস সহায়ক", "নিরাপত্তা প্রহরী"], 2) },
  { id: "organogram", icon: "sitemap", bn: "সাংগঠনিক কাঠামো", en: "Organogram", sub: "সংগঠনের স্তরভিত্তিক কাঠামো চিত্র" },
];

/* ---------- নোটিশ ---------- */
export type Notice = { id: number; date: string; cat: "সাধারণ" | "জরুরি" | "সভা" | "নিয়োগ" | "প্রকল্প"; title: string; body: string };

export const NOTICES: Notice[] = [
  { id: 1, date: "2026-12-10", cat: "প্রকল্প", title: "জানুয়ারি ২০২৭ থেকে সাপ্তাহিক সঞ্চয় ও কিস্তি আদায় মডিউল চালু", body: "সম্মানিত সদস্যদের জানানো যাচ্ছে যে, আগামী ১ জানুয়ারি ২০২৭ থেকে সকল শাখায় ডিজিটাল পাসবুক ও সাপ্তাহিক সঞ্চয়-কিস্তি আদায় কার্যক্রম চালু হবে। সদস্য আইডি ও মোবাইল নম্বর হালনাগাদ রাখার অনুরোধ করা হলো।" },
  { id: 2, date: "2026-12-05", cat: "সভা", title: "কার্যনির্বাহী কমিটির মাসিক সভার নোটিশ", body: "আগামী ২০ ডিসেম্বর ২০২৬, শনিবার বিকাল ৩টায় প্রধান কার্যালয়ে কার্যনির্বাহী কমিটির মাসিক সভা অনুষ্ঠিত হবে। সকল সদস্যের উপস্থিতি একান্ত কাম্য।" },
  { id: 3, date: "2026-12-01", cat: "জরুরি", title: "শীতবস্ত্র বিতরণে স্বেচ্ছাসেবক আহ্বান", body: "উত্তরাঞ্চলে শীতবস্ত্র বিতরণ কর্মসূচিতে অংশ নিতে আগ্রহী স্বেচ্ছাসেবকদের ১৫ ডিসেম্বরের মধ্যে নাম নিবন্ধনের অনুরোধ করা হলো।" },
  { id: 4, date: "2026-11-25", cat: "নিয়োগ", title: "মাঠকর্মী নিয়োগ বিজ্ঞপ্তি (৬টি পদ)", body: "আলমপুর ও সাভার শাখার জন্য ৬ জন মাঠকর্মী নিয়োগ দেওয়া হবে। ন্যূনতম যোগ্যতা: এইচএসসি। আবেদনের শেষ তারিখ: ৩১ ডিসেম্বর ২০২৬।" },
  { id: 5, date: "2026-11-18", cat: "সাধারণ", title: "অক্টোবর ২০২৬ মাসের আয়-ব্যয়ের হিসাব প্রকাশ", body: "অক্টোবর ২০২৬ মাসের সংগৃহীত তহবিল, কর্জে হাসানাহ বিতরণ ও আদায়ের বিস্তারিত হিসাব স্বচ্ছতা পাতায় প্রকাশ করা হয়েছে।" },
  { id: 6, date: "2026-11-10", cat: "প্রকল্প", title: "জয়পুরহাটে ৫টি গভীর নলকূপ স্থাপন সম্পন্ন", body: "দাতাদের সহায়তায় জয়পুরহাট সদর ও পাঁচবিবি উপজেলায় ৫টি গভীর নলকূপ স্থাপন সম্পন্ন হয়েছে।" },
  { id: 7, date: "2026-11-02", cat: "সাধারণ", title: "নতুন সদস্য ভর্তি কার্যক্রম চলছে", body: "অনলাইনে সদস্য ফরম পূরণ করে সাধারণ, আজীবন ও দাতা সদস্য হিসেবে যুক্ত হওয়া যাবে।" },
  { id: 8, date: "2026-10-20", cat: "সভা", title: "বার্ষিক সাধারণ সভা ২০২৬", body: "বার্ষিক সাধারণ সভা আগামী ১০ জানুয়ারি ২০২৭ অনুষ্ঠিত হবে। বিস্তারিত পরবর্তীতে জানানো হবে।" },
  { id: 9, date: "2026-10-12", cat: "জরুরি", title: "বন্যা দুর্গতদের জন্য জরুরি তহবিল সংগ্রহ", body: "উত্তরাঞ্চলের বন্যা দুর্গতদের জন্য জরুরি ত্রাণ তহবিল গঠন করা হয়েছে। দান করুন পাতার মাধ্যমে অংশ নিন।" },
];

export const FAQS = [
  { q: "কর্জে হাসানাহ পেতে কী কী লাগে?", a: "সদস্য ফরম, জাতীয় পরিচয়পত্রের কপি, একজন জামিনদার এবং মাঠকর্মীর সরেজমিন যাচাই। কোনো ফি বা সার্ভিস চার্জ লাগে না।" },
  { q: "আমি কীভাবে সদস্য হতে পারি?", a: "‘যুক্ত হোন’ পাতা থেকে অনলাইন ফরম পূরণ করুন। যাচাই শেষে আপনাকে সদস্য আইডি ও পোর্টালের পাসওয়ার্ড এসএমএসে পাঠানো হবে।" },
  { q: "আমার দানের টাকা কোথায় ব্যয় হলো তা কীভাবে জানব?", a: "সদস্য পোর্টালে লগইন করে ‘আমার ফান্ড ব্যবহার’ অংশে প্রকল্পভিত্তিক হিসাব দেখতে পারবেন। মাসিক হিসাব স্বচ্ছতা পাতাতেও প্রকাশ করা হয়।" },
  { q: "যাকাতের টাকা কি দেওয়া যাবে?", a: "হ্যাঁ। দান করার সময় ‘যাকাত তহবিল’ নির্বাচন করুন। যাকাতের অর্থ শুধুমাত্র শরিয়াহসম্মত খাতে ব্যয় করা হয়।" },
];

export const FUNDS = [
  { id: "general", bn: "সাধারণ তহবিল", en: "General Fund" },
  { id: "qard", bn: "কর্জে হাসানাহ তহবিল", en: "Qard-e-Hasanah Fund" },
  { id: "zakat", bn: "যাকাত তহবিল", en: "Zakat Fund" },
  { id: "education", bn: "শিক্ষা বৃত্তি তহবিল", en: "Education Fund" },
  { id: "relief", bn: "জরুরি ত্রাণ তহবিল", en: "Emergency Relief" },
  { id: "water", bn: "নলকূপ / বিশুদ্ধ পানি", en: "Clean Water" },
];

export const TRANSPARENCY = [
  { month: "অক্টোবর ২০২৬", income: 412000, qard: 320000, recovered: 186500, other: 54000 },
  { month: "সেপ্টেম্বর ২০২৬", income: 389500, qard: 300000, recovered: 171000, other: 61200 },
  { month: "আগস্ট ২০২৬", income: 356000, qard: 280000, recovered: 158400, other: 47800 },
  { month: "জুলাই ২০২৬", income: 402300, qard: 310000, recovered: 149900, other: 52500 },
];

/* ---------- Helpers ---------- */
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export const bn = (v: number | string) => String(v).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
export const money = (n: number) => "৳" + bn(Math.round(n).toLocaleString("en-IN"));

const BN_MONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
/** "2026-12-10" → "১০ ডিসেম্বর ২০২৬" (স্ট্রিং থেকে, তাই প্রিরেন্ডারে নিরাপদ) */
export const bnDate = (iso: string) => {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${bn(d)} ${BN_MONTHS[m - 1]} ${bn(y)}`;
};
export const bnDay = (iso: string) => bn(Number(iso.slice(8, 10)));
export const bnMonShort = (iso: string) => BN_MONTHS[Number(iso.slice(5, 7)) - 1];
