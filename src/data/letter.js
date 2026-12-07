// ✏️  EDIT YOUR LETTER HERE
export const HER = "My Pahinga";
export const ME = "My Programmer";
export const ENVELOPE_DATE = "DECEMBER 10, 2026";

// Put your own photos in /public/photos and change the file names here.
const photo = (f) => `${import.meta.env.BASE_URL}photos/${f}`;
export const PHOTOS = {
  lights: photo("light.jpeg"),
  heart: photo("heart.jpeg"),
  letter: photo("letter.jpeg"),
};

// Dates used by the day counter on the last page (YYYY-MM-DD).
export const MILESTONES = [
  { iso: "2026-10-01", label: "days since we started talking" },
  { iso: "2026-11-10", label: "days since the shoreline" },
];

export const BACKGROUNDS = {
  opening: { top: "#163a46", bottom: "#0a1a26", glow: "#f6d27a", accent: "#f6d27a", paper: "#fff0f2", sticker: "heart-bow.png", art: "stars" },
  conversation: { top: "#214b50", bottom: "#10252f", glow: "#8ce0d0", accent: "#8ce0d0", paper: "#f1f5df", sticker: "open-envelope.png", art: "chat" },
  reflection: { top: "#263454", bottom: "#101a30", glow: "#c5caff", accent: "#c5caff", paper: "#f3effb", sticker: "winged-heart.png", art: "moon" },
  shoreline: { top: "#31566a", bottom: "#142733", glow: "#ffd29a", accent: "#ffd29a", paper: "#edf5fb", sticker: "heart-balloon.png", art: "shore" },
  memories: { top: "#4b3b50", bottom: "#201d31", glow: "#ffc4bc", accent: "#ffc4bc", paper: "#f4effa", sticker: "mailbox.png", art: "memories" },
  gratitude: { top: "#4b3442", bottom: "#211b2a", glow: "#ff9eaa", accent: "#ff9eaa", paper: "#fff5d9", sticker: "gift-box.png", art: "heart" },
  dreams: { top: "#28424d", bottom: "#101c2a", glow: "#b2e6cf", accent: "#b2e6cf", paper: "#fff0e8", sticker: "winged-heart.png", art: "hills" },
  ending: { top: "#493347", bottom: "#1d1b2b", glow: "#ffd27a", accent: "#ffd27a", paper: "#fff0f2", sticker: "hug-heart.png", art: "heart" },
};

// Gentle replies she can tap at the end (they only show on her screen).
export const REPLIES = {
  thanks: "Salamat gid sa pagbasa, lablab. Happy gid ko nga na-read mo ni po. — My Programmer",
  time: "Okay lang gid, lablab. Take all the time you need. Ara lang ko diri, ginahulat ka po. — My Programmer",
  hug: "Hug received po! Gina-send ko sa imo ang isa ka dako nga hug. — My Programmer",
};

export const SURPRISES = [
  { id: "wish", label: "A little wish", message: "I hope something small and lovely makes you smile today." },
  { id: "hug", label: "A warm hug", message: "One gentle virtual hug, sent with care. No need to send one back." },
  { id: "reminder", label: "A reminder", message: "You are appreciated simply for being you." },
];

// Each part: icon (see src/art/illustrations.js) OR photos, a title, text paragraphs, optional list.
export const PAGES = [
 {background:"opening", sticker:"sparkles", stickerTrail:["hearts","star"], icon:"star", title:"My letter for my lablab", text:[
  `I know nga medyo nagaliko-liko akon way of expressing myself kung i-verbalize ko ni, so gin-letter ko na lang sya po.`,
  `Almost 2 months na ta since we started talking last October 1, 2026. Sang una, may boundaries or fine lines pa kita, pero the way we communicated—exchanging messages and sharing your random thoughts—made me laugh and genuinely happy, kay nag-align gid sya sa way ko mag-think in way, kag nag-click dayon kita.`]},
 {background:"conversation", sticker:"chat", stickerTrail:["sparkles","heart"], icon:"chat", title:"Something new", text:[
  `Ever since nag-start ta mag-istoryahanay, I felt something new sa akon daily routine. Wala man gid ko bi nagalagaw-lagaw kag more on balay and work lang ko since medyo damo na akon clients, which included you also po. Happy gid ko every time ga-message ko sa imo—bisag ga-share na ko sang mga bagay nga out of topic na, just to keep our conversation going po.`]},
 {background:"reflection", sticker:"idea", stickerTrail:["star","sparkles"], icon:"tree", title:"A question to myself", text:[
  `That time, I asked myself, "Mark, ready ka na bala mag-enter sa isa ka relationship? Bisan hindi ka pa fully ready mag-commit pareho sang sa imo 4-year crush before?" Sang una bi, medyo nahadlok kag na-pressure ko since wala pa ko experience to be in a relationship kag 1st year pa lang ko at that time, so in the end, wala ko na lang gin-try i-pursue po. Pero different ka gid bi in a way nga basta happy lang ko—hindi ko sya ma-explain, basta masadya ko while ga-chat sa imo po.`,
  `Those feelings built up over time until na-discover ko na lang.`]},
 {background:"shoreline", sticker:"waves", stickerTrail:["heart","star"], icon:"shore", title:"November 10, 2026", text:[
  `Then I made a decision to ask you last November 10, 2026 at the shoreline to make more formal and cute po. Nakulbaan gid ko ato basi ma-reject ko sa akon first try, pero your response made me so happy kay nag-approved ka and may chance pa gali—even though ara ka pa sa stage sang healing process. I completely understand naman po nga you need time and that you want to try something new nga wala mo na-experience sa imo past relationship.`]},
 {background:"memories", sticker:"camera", stickerTrail:["hearts","sparkles"], photos:[{src:PHOTOS.lights,cap:"Under the sunset"},{src:PHOTOS.heart,cap:"The heart by the shore"},{src:PHOTOS.letter,cap:"A letter for you"}], title:"Our little memories", text:[
  `A little corner for the places and moments I want to keep with you.`]},
 {background:"gratitude", sticker:"gift", stickerTrail:["heart","sparkles"], icon:"gift", title:"Thank you", text:[
  `Subong nga December 10, 2026, 1 month na since nag-start ko mangaluyag sa imo po. Isa lang gid ka bagay ang mahambal ko subong—“Thank you”—in so many ways:`],
  list:[`Thank you kay nakilala taka po.`,`Thank you kay may naka-appreciate pa gali sa akon.`,`Thank you kay ara ka sa mga times nga hindi ko okay, bisan wala ko na ginahambal sa imo.`,`Thank you kay na experience ko to talk sa imo about my life same as you po.`,`Thank you kay ga-reply ka gihapon sa akon mga nonsense nga messages.`,`And thank you for giving me a chance bisan hindi mo ko type HAHAHA, but I’m working on it po!`]},
 {background:"dreams", sticker:"star", stickerTrail:["heart","sparkles"], icon:"grad", title:"Until you say “Yes”", text:[
  `I hope we can maintain this kind of connection until the day you finally say "Yes." I know hindi na sya automatically ma-achieve kay may mga challenges pa kita nga maagyan to test our resilience, pero I’m hoping nga atubangon naton na together bisan medyo layuanay ta po. Hoping man ko nga i-bless kita next year sa aton mga goals sa life—sa imo internship, graduation, kag sa pagpasar sa LET, kag sa akon man nga maka-obra na para maka-provide sa family while having each other po. If we’re dating someday, I want to be your second priority, and I want your first priority to be yourself po—your ambitions in life and your future. I want the best for you po. Don't let me be your distraction; instead, let me be your source of motivation, your support, and someone who helps you grow po. I know nga same man kita sang way mag-think about this po.`]},
 {background:"ending", sticker:"heart", stickerTrail:["star","sparkles"], icon:"heart", title:"Thank you for coming into my life", text:[
  `To end this letter po, gusto ko lang ihambal liwat: “Thank you for coming into my life.” Na-fulfill mo na ang 2026 ko, aside sa successful OJT kag graduation nakon po.`]}
];
