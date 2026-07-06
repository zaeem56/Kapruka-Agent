function svgData(markup) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(markup)}`;
}

function productArt(kind, label, bg1, bg2) {
  const icons = {
    bouquet: `<g transform="translate(112 64)"><path d="M26 118h116l-22 66H48z" fill="#ff8fb7"/><path d="M45 121l42 64 42-64" fill="#ffbdd3"/><circle cx="44" cy="46" r="28" fill="#ff6d9f"/><circle cx="82" cy="35" r="34" fill="#ff9cbd"/><circle cx="122" cy="52" r="30" fill="#f14f89"/><circle cx="70" cy="76" r="31" fill="#ffc2d5"/><circle cx="111" cy="88" r="28" fill="#ff7baa"/><path d="M46 104c22-34 44-47 70-72M74 110c1-43 9-70 34-98M99 111c8-32 24-56 58-70" stroke="#247a44" stroke-width="5" stroke-linecap="round"/></g>`,
    cake: `<g transform="translate(82 78)"><ellipse cx="100" cy="123" rx="98" ry="34" fill="#5a2417"/><rect x="2" y="60" width="196" height="66" rx="13" fill="#7a3522"/><ellipse cx="100" cy="60" rx="98" ry="34" fill="#3a1c16"/><path d="M19 64c13 22 18 39 31 0 10 25 25 27 36 0 11 25 28 26 39 0 12 25 25 23 36 0 8 21 18 22 25 7v39H19z" fill="#c87a47"/><circle cx="63" cy="52" r="8" fill="#fff3e4"/><circle cx="103" cy="43" r="7" fill="#fff3e4"/><circle cx="137" cy="54" r="8" fill="#fff3e4"/><path d="M101 16c14 18 12 32 0 32S87 34 101 16z" fill="#ef3333"/><path d="M101 13v-18" stroke="#4d251b" stroke-width="4"/></g>`,
    hamper: `<g transform="translate(82 58)"><rect x="5" y="100" width="210" height="104" rx="16" fill="#ff8ca8"/><path d="M23 100c19-46 55-70 86-70s71 22 88 70" fill="none" stroke="#845231" stroke-width="9"/><rect x="35" y="55" width="45" height="58" rx="8" fill="#f54565"/><rect x="91" y="42" width="50" height="71" rx="8" fill="#f8d264"/><rect x="152" y="64" width="39" height="49" rx="8" fill="#ffefef"/><circle cx="62" cy="140" r="33" fill="#d9a066"/><circle cx="60" cy="132" r="10" fill="#5f321e"/><circle cx="111" cy="136" r="26" fill="#fff0e8"/><path d="M109 120l9 16 18 2-13 12 4 18-17-9-16 9 4-18-13-12 18-2z" fill="#ff4f71"/><path d="M18 100h196v20H18z" fill="#f35b82"/></g>`,
    necklace: `<g transform="translate(74 38)"><path d="M34 8c18 116 152 116 170 0" fill="none" stroke="#d7a35e" stroke-width="5"/><path d="M91 122c-31-43-78-22-62 15 13 30 55 4 90-32 35 36 77 62 90 32 16-37-31-58-62-15-13 18-25 32-28 36-3-4-15-18-28-36z" fill="none" stroke="#f4c17a" stroke-width="11" stroke-linecap="round"/><path d="M92 122c-31-43-78-22-62 15 13 30 55 4 90-32 35 36 77 62 90 32 16-37-31-58-62-15" fill="none" stroke="#7d4a21" stroke-width="4" stroke-linecap="round"/></g>`,
    card: `<g transform="translate(78 62)"><rect x="0" y="42" width="190" height="130" rx="14" fill="#fff"/><path d="M0 61l95 66 95-66" fill="none" stroke="#ff79a9" stroke-width="9"/><path d="M95 126L8 169M95 126l87 43" stroke="#ffd2e2" stroke-width="7"/><path d="M95 20c19-34 69-12 45 25-10 16-28 30-45 46-17-16-35-30-45-46-24-37 26-59 45-25z" fill="#ef4f8e"/></g>`,
    spa: `<g transform="translate(82 54)"><rect x="20" y="72" width="70" height="122" rx="18" fill="#f7d6be"/><rect x="108" y="38" width="72" height="156" rx="20" fill="#89d7cd"/><path d="M125 38c0-20 38-20 38 0" fill="none" stroke="#276c64" stroke-width="8"/><circle cx="54" cy="48" r="28" fill="#ffd9c8"/><path d="M18 158c42 24 95 28 166 0" stroke="#d78b70" stroke-width="9" stroke-linecap="round"/></g>`
  };
  return svgData(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="360" viewBox="0 0 500 360"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#102d6c" flood-opacity=".22"/></filter></defs><rect width="500" height="360" rx="28" fill="url(#bg)"/><circle cx="412" cy="46" r="78" fill="#fff" opacity=".18"/><circle cx="74" cy="298" r="90" fill="#fff" opacity=".16"/><g filter="url(#s)">${icons[kind]}</g><text x="250" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="800" fill="#07194c">${label}</text></svg>`);
}

function avatarArt(kind) {
  const skin = kind === "male" ? "#c78158" : "#d18a65";
  const hair = kind === "male" ? "#151724" : "#171521";
  const sari = kind === "male" ? "#276dff" : "#0861dd";
  const body = kind === "large" ? `<path d="M116 260c22-58 64-87 126-87s104 29 126 87v72H116z" fill="${sari}"/><path d="M124 304c88-18 159-64 218-125" stroke="#73b7ff" stroke-width="18" opacity=".55"/><text x="250" y="284" text-anchor="middle" font-family="Arial" font-size="24" font-weight="900" fill="#fff">Kapruka</text>` : `<path d="M92 168c13-42 45-64 88-64s75 22 88 64v52H92z" fill="${sari}"/>`;
  return svgData(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe6f2"/><stop offset=".5" stop-color="#dbe7ff"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs><rect width="500" height="500" rx="250" fill="url(#b)"/><circle cx="250" cy="210" r="142" fill="#fff" opacity=".38"/><path d="M154 172c-12-86 33-137 96-137s108 49 96 137c-10 70-50 113-96 113s-86-43-96-113z" fill="${hair}"/><path d="M176 150c6-56 37-91 74-91s68 35 74 91v57c0 48-34 88-74 88s-74-40-74-88z" fill="${skin}"/><path d="M175 161c45-5 85-25 118-67 12 25 26 43 45 55-8-59-42-96-89-96s-77 39-74 108z" fill="${hair}"/><circle cx="220" cy="184" r="7" fill="#171521"/><circle cx="280" cy="184" r="7" fill="#171521"/><path d="M222 228c18 18 40 18 58 0" fill="none" stroke="#8d352f" stroke-width="8" stroke-linecap="round"/><path d="M250 201l-9 20h18z" fill="#b86d51"/><circle cx="192" cy="213" r="12" fill="#e8a083" opacity=".55"/><circle cx="308" cy="213" r="12" fill="#e8a083" opacity=".55"/>${body}</svg>`);
}

const assetMap = {
  mayaHead: "assets/images/maya-avatar-square.png",
  mayaLarge: avatarArt("large"),
  twin: avatarArt("male"),
  Zaeem: avatarArt("male"),
  support1: avatarArt("female"),
  support2: avatarArt("male"),
  support3: avatarArt("female"),
  headphones: productArt("spa", "Audio Deal", "#ecf4ff", "#f4e9ff"),
  watch: productArt("necklace", "Watch", "#d8e8ff", "#ffffff"),
  perfume: productArt("spa", "Perfume", "#fff0d9", "#f9d6ff"),
  shoes: productArt("card", "Shoes", "#ffe3ea", "#eaf4ff"),
  bag: productArt("hamper", "Bag", "#f3ebff", "#ffffff")
};

document.querySelectorAll("[data-asset]").forEach((img) => {
  img.src = assetMap[img.dataset.asset];
});

const products = [];

let cart = [];
let cartSummary = null;
let deliveryResult = null;
let deliveryDetails = null;
let checkoutOrder = null;
let isPreparingCheckout = false;
let speechRecognition = null;
let selectedVoiceLang = localStorage.getItem("kaprukaVoiceLang") || "si-LK";
let shoppingMemoryState = { consent: false, memory: {} };
let deliveryDetailsState = null;
let checkoutOrderState = null;

let slideIndex = 0;
let isRecording = false;
let productsGridMode = false;
let displayedProducts = [];
let productSearchState = {
  payload: null,
  nextOffset: 0,
  nextCursor: null,
  hasMore: false,
  loadingMore: false,
  totalHint: null
};
let comparisonProducts = [];
let setupBundles = [];
let isSendingMessage = false;
let lastCompatibilitySignature = "";
let lastFutureSignature = "";
let futureRequestId = 0;
let lastBudgetAdvisorSignature = "";
let budgetAdvisorRequestId = 0;
const safetyCache = new Map();
const socialProofCache = new Map();

const REQUIRED_SUGGESTION_CHIPS = [
  "Gift for Amma under Rs. 10,000",
  "Birthday cake Colombo tomorrow",
  "à¶¸à¶§ wedding gift à¶‘à¶šà¶šà·Š à¶•à¶±",
  "Build a full birthday surprise"
];

const CHAT_HISTORY_KEY = "kaprukaGiftGenieChatHistory";
const FAKE_AUTH_KEY = "kaprukaFakeAuthUser";
const MAX_CHAT_HISTORY_ITEMS = 120;
const FAST_PRODUCT_LIMIT = 12;
const LOAD_MORE_PRODUCT_LIMIT = 24;
let fastProductSearchRequestId = 0;

const productTrack = document.getElementById("productTrack");
const liveCatalogBar = document.getElementById("liveCatalogBar");
const productResultMeta = document.getElementById("productResultMeta");
const loadMoreProductsBtn = document.getElementById("loadMoreProducts");
const viewAllProductsBtn = document.getElementById("viewAllProductsBtn");
const cartItems = document.getElementById("cartItems");
const comparisonTray = document.getElementById("comparisonTray");
const comparisonModalEl = document.getElementById("comparisonModal");
const comparisonModalBody = document.getElementById("comparisonModalBody");
const comparisonModalTitle = document.getElementById("comparisonModalTitle");
const productDetailBody = document.getElementById("productDetailBody");
const productDetailTitle = document.getElementById("productDetailTitle");
const recentChatList = document.getElementById("recentChatList");
const setupCard = document.getElementById("setupCard");
const setupGrid = document.getElementById("setupGrid");
const clearSetupBtn = document.getElementById("clearSetupBtn");
const appToast = document.getElementById("appToast");
const compatibilityCard = document.getElementById("compatibilityCard");
const compatibilityScore = document.getElementById("compatibilityScore");
const compatibilityMessage = document.getElementById("compatibilityMessage");
const compatibilitySuggestions = document.getElementById("compatibilitySuggestions");
const checkDeliveryBtn = document.getElementById("checkDeliveryBtn");
const deliveryModalEl = document.getElementById("deliveryModal");
const deliveryConsentStep = document.getElementById("deliveryConsentStep");
const deliveryAgreeBtn = document.getElementById("deliveryAgreeBtn");
const deliveryForm = document.getElementById("deliveryForm");
const deliveryStatus = document.getElementById("deliveryStatus");
const deliveryModalTitle = document.getElementById("deliveryModalTitle");
const lifePlannerModalEl = document.getElementById("lifePlannerModal");
const lifePlannerForm = document.getElementById("lifePlannerForm");
const checkoutReadyModalEl = document.getElementById("checkoutReadyModal");
const checkoutReadyBody = document.getElementById("checkoutReadyBody");
const couponForm = document.getElementById("couponForm");
const couponInput = document.getElementById("couponInput");
const couponMessage = document.getElementById("couponMessage");
const negotiatorBtn = document.getElementById("negotiatorBtn");
const negotiatorCard = document.getElementById("negotiatorCard");
const budgetAdvisorCard = document.getElementById("budgetAdvisorCard");
const budgetAdvisorStatus = document.getElementById("budgetAdvisorStatus");
const budgetProgressFill = document.getElementById("budgetProgressFill");
const budgetAdvisorMessage = document.getElementById("budgetAdvisorMessage");
const budgetReduceBtn = document.getElementById("budgetReduceBtn");
const futurePredictorCard = document.getElementById("futurePredictorCard");
const futurePredictionList = document.getElementById("futurePredictionList");
const refreshFutureBtn = document.getElementById("refreshFutureBtn");
const subtotalEl = document.getElementById("subtotal");
const deliveryEl = document.getElementById("delivery");
const discountEl = document.getElementById("discount");
const totalEl = document.getElementById("total");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const newChatBtn = document.getElementById("newChatBtn");
const micBtn = document.getElementById("micBtn");
const voiceBtn = document.getElementById("voiceBtn");
const voiceShoppingBar = document.getElementById("voiceShoppingBar");
const voiceLangToggle = document.getElementById("voiceLangToggle");
const memorySubtitle = document.getElementById("memorySubtitle");
const memoryBody = document.getElementById("memoryBody");
const memoryTags = document.getElementById("memoryTags");
const memoryActions = document.getElementById("memoryActions");
const sideNav = document.getElementById("sideNav");
const menuBtn = document.getElementById("menuBtn");
const backdrop = document.getElementById("backdrop");
const quickReplies = document.getElementById("quickReplies");
const liveStatusText = document.getElementById("liveStatusText");
const composerCoach = document.getElementById("composerCoach");
const themeToggle = document.getElementById("themeToggle");
const languageToggle = document.getElementById("languageToggle");
const authControls = document.getElementById("authControls");
const authModalEl = document.getElementById("authModal");
const authModalTitle = document.getElementById("authModalTitle");
const fakeLoginForm = document.getElementById("fakeLoginForm");
const fakeSignupForm = document.getElementById("fakeSignupForm");
const authMessage = document.getElementById("authMessage");
const mayaAvatar = document.getElementById("mayaAvatar");
const assistantPortrait = document.querySelector(".assistant-portrait");
const mayaEmotionalStatus = document.getElementById("mayaEmotionalStatus");
const mayaWhisper = document.getElementById("mayaWhisper");
let mayaPresenceResetTimer = null;
let mayaSpeakingTimer = null;

const MAYA_STATUS_TEXT = {
  idle: "Thinking about the best gift",
  thinking: "Thinking about the best gift",
  listening: "Listening to you",
  speaking: "Speaking with you",
  delivery: "Checking delivery",
  value: "Finding better value",
  checkout: "Preparing checkout"
};

const MAYA_MICRO_MESSAGES = {
  idle: [
    "Hmm, this one feels more thoughtful.",
    "Iâ€™m keeping it personal, not just pretty."
  ],
  thinking: [
    "Hmm, this one feels more thoughtful.",
    "Iâ€™m checking what feels right for the person."
  ],
  value: [
    "Let me keep this within your budget.",
    "Iâ€™ll protect the feeling and the price."
  ],
  delivery: [
    "Iâ€™ll keep the delivery details private.",
    "Let me check the timing before you pay."
  ],
  happy: [
    "Iâ€™d pick this if itâ€™s for Amma.",
    "This feels like a kind choice."
  ],
  concerned: [
    "Letâ€™s make this feel right before moving ahead.",
    "Iâ€™ll find a better path for this."
  ],
  celebrating: [
    "Everything feels ready.",
    "This is ready for a lovely surprise."
  ]
};

const fitNotes = {
  en: {
    bouquet: "Soft pinks feel warm and respectful for Amma.",
    cake: "Adds celebration without making the gift feel too flashy.",
    hamper: "Feels fuller when you want a complete surprise.",
    necklace: "Premium keepsake if you want one memorable item.",
    card: "Best for making the gift sound like you.",
    spa: "Gentle self-care option for a slower, calmer mood."
  },
  si: {
    bouquet: "à¶…à¶¸à·Šà¶¸à¶§ à¶‹à¶«à·”à·ƒà·”à¶¸à·Š, à¶œà·žà¶»à·€à¶ºà·™à¶±à·Š à¶´à·’à¶»à·”à¶«à·” à¶­à·‘à¶œà·Šà¶œà¶šà·Š à¶½à·™à·ƒ à·„à·œà¶³à¶ºà·’.",
    cake: "à¶­à·‘à¶œà·Šà¶œ à¶…à¶­à·’à·à¶º à·€à·à¶©à·’ à¶±à·œà¶šà¶» à·ƒà·à¶¸à¶»à·”à¶¸à·Š à·„à·à¶Ÿà·“à¶¸ à¶‘à¶šà¶­à·” à¶šà¶»à¶ºà·’.",
    hamper: "à·ƒà¶¸à·Šà¶´à·–à¶»à·Šà¶« surprise à¶‘à¶šà¶šà·Š à·€à¶œà·š à¶¯à·à¶±à·™à¶± à¶­à·šà¶»à·“à¶¸à¶šà·Š.",
    necklace: "à¶¸à¶­à¶šà¶ºà·š à¶»à·à¶³à·™à¶± premium à¶­à·‘à¶œà·Šà¶œà¶šà·Š.",
    card: "à¶”à¶¶à·š à·„à¶¯à·€à¶­à·š à·€à¶ à¶± à¶‘à¶šà¶­à·” à¶šà·’à¶»à·“à¶¸à¶§ à·„à·œà¶³à¶¸ à¶‘à¶š.",
    spa: "à·ƒà¶±à·Šà·ƒà·”à¶±à·Š, à¶†à¶¯à¶»à¶«à·“à¶º care à¶­à·‘à¶œà·Šà¶œà¶šà·Š."
  },
  ta: {
    bouquet: "à®…à®®à¯à®®à®¾à®µà¯à®•à¯à®•à¯ à®®à¯†à®©à¯à®®à¯ˆà®¯à®¾à®©, à®®à®°à®¿à®¯à®¾à®¤à¯ˆà®¯à®¾à®© à®ªà®°à®¿à®šà¯ à®‰à®£à®°à¯à®µà¯ à®¤à®°à¯à®®à¯.",
    cake: "à®…à®¤à®¿à®•à®®à®¾à®• à®‡à®²à¯à®²à®¾à®®à®²à¯ à®•à¯Šà®£à¯à®Ÿà®¾à®Ÿà¯à®Ÿ à®‰à®£à®°à¯à®µà¯ˆ à®šà¯‡à®°à¯à®•à¯à®•à¯à®®à¯.",
    hamper: "à®®à¯à®´à¯à®®à¯ˆà®¯à®¾à®© surprise à®ªà®°à®¿à®šà®¾à®• à®‰à®£à®°à®ªà¯à®ªà®Ÿà¯à®®à¯.",
    necklace: "à®¨à®¿à®©à¯ˆà®µà®¿à®²à¯ à®¨à®¿à®±à¯à®•à¯à®®à¯ premium à®ªà®°à®¿à®šà¯.",
    card: "à®‰à®™à¯à®•à®³à¯ à®µà®¾à®°à¯à®¤à¯à®¤à¯ˆà®•à®³à¯ˆ à®‡à®¤à®®à®¾à®• à®šà¯‡à®°à¯à®•à¯à®• à®šà®¿à®±à®¨à¯à®¤à®¤à¯.",
    spa: "à®…à®®à¯ˆà®¤à®¿à®¯à®¾à®©, à®…à®©à¯à®ªà®¾à®© care à®ªà®°à®¿à®šà¯."
  }
};

const productCopy = {
  en: {
    bouquet: { title: "Pink Romance Flower Bouquet", category: "Flowers", badge: "Best match" },
    cake: { title: "Chocolate Truffle Cake (1kg)", category: "Cake", badge: "Popular" },
    hamper: { title: "Love & Care Gift Hamper", category: "Hamper", badge: "Complete gift" },
    necklace: { title: "Infinity Love Silver Necklace", category: "Jewellery", badge: "Keepsake" },
    card: { title: "Handwritten Premium Gift Card", category: "Greeting Card", badge: "Personal touch" },
    spa: { title: "Relaxing Amma Spa Set", category: "Wellness", badge: "Gentle choice" }
  },
  si: {
    bouquet: { title: "Pink Romance à¶¸à¶½à·Š à¶¶à·”à¶šà·š", category: "à¶¸à¶½à·Š", badge: "à·„à·œà¶³à¶¸ à¶œà·à¶½à¶´à·“à¶¸" },
    cake: { title: "Chocolate Truffle à¶šà·šà¶šà·Š (1kg)", category: "à¶šà·šà¶šà·Š", badge: "à¶¢à¶±à¶´à·Šâ€à¶»à·’à¶º" },
    hamper: { title: "Love & Care à¶­à·‘à¶œà·’ à·„à·à¶¸à·Šà¶´à¶»à·Š", category: "à·„à·à¶¸à·Šà¶´à¶»à·Š", badge: "à·ƒà¶¸à·Šà¶´à·–à¶»à·Šà¶« à¶­à·‘à¶œà·Šà¶œ" },
    necklace: { title: "Infinity Love Silver Necklace", category: "à¶¢à·”à·€à¶½à¶»à·’", badge: "à¶¸à¶­à¶š à¶­à·‘à¶œà·Šà¶œ" },
    card: { title: "à¶…à¶­à·’à¶±à·Š à¶½à·’à¶ºà¶± Premium Card", category: "à¶šà·à¶©à·Š", badge: "à¶´à·”à¶¯à·Šà¶œà¶½à·’à¶š à·ƒà·Šà¶´à¶»à·Šà·à¶º" },
    spa: { title: "Relaxing Amma Spa Set", category: "Wellness", badge: "à¶¸à·˜à¶¯à·” à¶­à·šà¶»à·“à¶¸" }
  },
  ta: {
    bouquet: { title: "Pink Romance à®®à®²à®°à¯ à®ªà¯‚à®™à¯à®•à¯Šà®¤à¯à®¤à¯", category: "à®®à®²à®°à¯à®•à®³à¯", badge: "à®šà®¿à®±à®¨à¯à®¤ à®ªà¯Šà®°à¯à®¤à¯à®¤à®®à¯" },
    cake: { title: "Chocolate Truffle à®•à¯‡à®•à¯ (1kg)", category: "à®•à¯‡à®•à¯", badge: "à®ªà®¿à®°à®ªà®²à®®à®¾à®©à®¤à¯" },
    hamper: { title: "Love & Care à®ªà®°à®¿à®šà¯ à®¹à®¾à®®à¯à®ªà®°à¯", category: "à®¹à®¾à®®à¯à®ªà®°à¯", badge: "à®®à¯à®´à¯ à®ªà®°à®¿à®šà¯" },
    necklace: { title: "Infinity Love Silver Necklace", category: "à®¨à®•à¯ˆ", badge: "à®¨à®¿à®©à¯ˆà®µà¯à®ªà¯ à®ªà®°à®¿à®šà¯" },
    card: { title: "à®•à¯ˆà®¯à¯†à®´à¯à®¤à¯à®¤à¯ Premium Card", category: "à®•à®¾à®°à¯à®Ÿà¯", badge: "à®¤à®©à®¿à®ªà¯à®ªà®Ÿà¯à®Ÿ à®¤à¯Šà®Ÿà¯à®¤à®²à¯" },
    spa: { title: "Relaxing Amma Spa Set", category: "Wellness", badge: "à®®à¯†à®©à¯à®®à¯ˆà®¯à®¾à®© à®¤à¯‡à®°à¯à®µà¯" }
  }
};

const i18n = {
  en: {
    htmlLang: "en",
    title: "Kapruka Gift Genie",
    dark: "Dark",
    light: "Light",
    online: "Online",
    brandSub: "Sri Lanka's No.1 Online Shop",
    navTitles: ["AI Shopping Tools", "Smart Shopping", "More Ways To Shop"],
    nav: ["Home", "My Cart", "Orders", "Wishlist", "My Designs", "Surprise Planner", "Occasions", "Addresses", "Offers & Deals", "Help & Support", "Settings"],
    helpTitle: "Need help from a human?",
    helpText: "Chat with our team",
    hello: "Hi Zaeem",
    intro: "I'm Maya, your personal shopping assistant. What can I help you find today?",
    promises: ["Kind tone", "Budget protected", "Colombo-ready"],
    rewards: "Rewards Points",
    secure: "Secure Shopping",
    protection: "100% Buyer Protection",
    cartPill: "Cart",
    instinctLabel: "Maya's gift instinct",
    instinctTitle: "Thoughtful, not flashy",
    instinctText: "I am balancing love, budget, and delivery timing.",
    assistantOpening1: "Hi, I am Maya. Tell me who you are shopping for, your budget, and where it needs to be delivered.",
    assistantOpening2: "I will help you find live Kapruka options and keep the gift feeling personal.",
    userOpening: "à¶¸à¶§ à¶…à¶¸à·Šà¶¸à¶§ birthday à¶‘à¶šà¶§ gift à¶‘à¶šà¶šà·Š à¶•à¶±, budget 10,000, Colombo delivery tomorrow",
    care: [["Relationship", "Amma, warm birthday mood"], ["Budget", "Keep close to Rs. 10,000"], ["Timing", "Tomorrow Colombo delivery"]],
    moods: ["I'm learning your taste", "I found the best value option", "This gift matches your Amma's birthday mood"],
    quick: { perfect: "Yes, perfect", cake: "Add cake too", premium: "Make it premium", card: "Add a card", note: "Write note" },
    quickMessages: { perfect: "Yes, perfect", cake: "Add cake too", premium: "Make it premium", card: "Add a card", note: "Write a warm Sinhala note" },
    productsHeading: "Handpicked gifts for Amma",
    viewAll: "View all",
    actions: ["Check Delivery Time", "Add Gift Message", "Apply Coupon", "Compare Prices", "Save for Later"],
    coach: "Maya can shop from a feeling: \"simple but loving\", \"premium but not too much\", or \"Amma will smile\".",
    placeholder: "Type a message or voice...",
    listening: "Listening... tell Maya what you need",
    suggestions: { birthday: "Birthday gifts", parents: "Gifts for parents", anniversary: "Anniversary", office: "Office gifts", all: "All Categories" },
    suggestionMessages: { birthday: "Birthday gifts", parents: "Gifts for parents", anniversary: "Anniversary gifts", office: "Office gifts", all: "All categories" },
    twinTitle: "Shopping Twin Activated",
    twinText: "I've learned your taste, family reminders, and budget comfort. I will nudge you gently before you overpay.",
    twinButton: "Chat with Twin",
    features: [["AI Mind Reader", "Understands your needs"], ["Future Predictor", "Suggests before you need"], ["Financial Advisor", "Smart budget planning"], ["Scam Detector", "Shop with confidence"], ["Value Score", "Best value always"]],
    conciergeTitle: "Maya is with you",
    conciergeText: "I am checking freshness, delivery fit, and whether this feels like a gift from you.",
    cartTitle: "My Cart",
    items: "items",
    edit: "Edit",
    subtotal: "Subtotal",
    delivery: "Delivery",
    discount: "Discount",
    total: "Total",
    checkout: "Proceed to Secure Checkout",
    saving: "You saved Rs. 2,300 with AI Best Price Finder",
    details: "View Details",
    trustTitle: "Why shop with Kapruka?",
    trust: ["Islandwide<br>Delivery", "100%<br>Genuine", "Easy<br>Returns", "1M+ Happy<br>Customers"],
    insights: "AI Shopping Insights for You",
    bestTime: "Best Time to Buy",
    inDays: "In 3 days",
    saveUp: "Save up to 12%",
    priceAlert: "Price Drop Alert",
    drops: "Drops in 2 days",
    watch: "Watch",
    profileTitle: "Zaeem's Gift Profile",
    profileSub: "Premium, family-first, Colombo delivery",
    memory: [["Emotional style", "Warm and respectful"], ["Next reminder", "Amma birthday tomorrow"]],
    profileTags: ["Amma: Birthday Jun 30", "Prefers flowers + cake", "Warm Sinhala notes"],
    missionTitle: "AI Shopping Mission",
    missionText: "Autonomous Shopping Agent is tracking delivery windows, social proof intelligence, compatibility, and emotion-based shopping fit.",
    missionList: ["Social proof looks strong", "Delivery route is low risk", "Waiting for your final gift-note tone"],
    recent: "Recently Viewed",
    add: "Add",
    added: "Added",
    fit: "Fit",
    typing: "Maya is thinking like your personal shopper",
    replies: {
      general: "I found a warm, high-value gift path for you. Flowers, cake, and a heartfelt card will feel personal without overpaying.",
      cake: "Lovely choice. Cake makes the gift feel like a real celebration, not just a delivery. I will keep it balanced with the bouquet.",
      premium: "I can make it premium in a tasteful way: better presentation, a keepsake item, and no unnecessary expensive extras.",
      note: "Here is a gentle note idea: \"Amma, oyage adareta godak sthuthi. Suba upandinayak. Api oyata godak adarei.\"",
      perfect: "Beautiful. I will protect the warm feeling of the gift and only suggest upgrades that add meaning."
    },
    addedCoach: "Want me to write the message so it sounds like you?",
    productStatus: "fits the birthday plan. I am keeping an eye on total cost and delivery comfort.",
    familyStatus: "I am matching the gift to your family tone, not just the product list.",
    voiceStatus: "I am listening for the feeling behind the gift, not only the words.",
    suggestionCoach: "Good start. Add a mood or person, and Maya will narrow it down like a real conversation.",
    voiceSample: "Find a premium birthday gift for Amma tomorrow"
  },
  si: {
    htmlLang: "si",
    title: "Kapruka Gift Genie",
    dark: "Dark",
    light: "Light",
    online: "Online",
    brandSub: "à·à·Šâ€à¶»à·“ à¶½à¶‚à¶šà·à·€à·š à¶…à¶‚à¶š 1 Online Shop",
    navTitles: ["AI Shopping Tools", "Smart Shopping", "à¶­à·€à¶­à·Š shopping à¶šà·Šâ€à¶»à¶¸"],
    nav: ["Home", "My Cart", "Orders", "Wishlist", "My Designs", "Surprise Planner", "Occasions", "Addresses", "Offers & Deals", "Help & Support", "Settings"],
    helpTitle: "à¶¸à¶±à·”à·‚à·Šâ€à¶º à·ƒà·„à·à¶º à¶…à·€à·à·Šâ€à¶ºà¶¯?",
    helpText: "à¶…à¶´à·š team à¶‘à¶šà¶§ message à¶šà¶»à¶±à·Šà¶±",
    hello: "Hi Zaeem",
    intro: "à¶¸à¶¸ Maya, à¶”à¶¶à·š personal shopping assistant. à¶…à¶¯ à¶¸à·œà¶±à·€à¶¯ à·„à·œà¶ºà¶½à· à¶¯à·™à¶±à·Šà¶±?",
    promises: ["à¶¸à·˜à¶¯à·” à¶šà¶­à·à¶¶à·„", "Budget à¶†à¶»à¶šà·Šà·‚à·’à¶­à¶ºà·’", "Colombo delivery à·ƒà·–à¶¯à·à¶±à¶¸à·Š"],
    rewards: "Rewards Points",
    secure: "Secure Shopping",
    protection: "100% Buyer Protection",
    cartPill: "Cart",
    instinctLabel: "Mayaà¶œà·š gift instinct",
    instinctTitle: "à¶…à¶»à·Šà¶®à·€à¶­à·Š, à·€à·à¶©à·’à¶º flashy à¶±à·à·„à·",
    instinctText: "à¶†à¶¯à¶»à¶º, budget, delivery timing à¶‘à¶š à¶¸à¶¸ balance à¶šà¶»à¶±à·€à·.",
    assistantOpening1: "මම Maya. ඔබ කාටද shopping කරන්නේ, budget එක, delivery city එක කියන්න.",
    assistantOpening2: "මම live Kapruka options හොයාගෙන තෑග්ග personal feel වෙන විදිහට help කරන්නම්.",
    userOpening: "à¶¸à¶§ à¶…à¶¸à·Šà¶¸à¶§ birthday à¶‘à¶šà¶§ gift à¶‘à¶šà¶šà·Š à¶•à¶±, budget 10,000, Colombo delivery tomorrow",
    care: [["à·ƒà¶¸à·Šà¶¶à¶±à·Šà¶°à¶­à·à·€", "à¶…à¶¸à·Šà¶¸à·, à¶‹à¶«à·”à·ƒà·”à¶¸à·Š birthday mood"], ["Budget", "Rs. 10,000 à·…à¶Ÿ à¶­à¶¶à·à¶œà¶±à·Šà¶±"], ["à¶šà·à¶½à¶º", "à·„à·™à¶§ Colombo delivery"]],
    moods: ["à¶”à¶¶à·š à¶»à·”à¶ à·’à¶º à¶¸à¶¸ à¶‰à¶œà·™à¶± à¶œà¶±à·Šà¶±à·€à·", "à·„à·œà¶³à¶¸ value option à¶‘à¶š à·„à¶¸à·” à·€à·”à¶«à·", "à¶¸à·™à¶º à¶…à¶¸à·Šà¶¸à¶œà·š birthday mood à¶‘à¶šà¶§ à¶œà·à¶½à¶´à·™à¶±à·€à·"],
    quick: { perfect: "à¶”à·€à·Š, à·„à·œà¶³à¶ºà·’", cake: "Cake à¶‘à¶šà¶­à·Š à¶¯à·à¶±à·Šà¶±", premium: "Premium à¶šà¶»à¶±à·Šà¶±", card: "Card à¶‘à¶šà¶šà·Š à¶¯à·à¶±à·Šà¶±", note: "Note à¶½à·’à¶ºà¶±à·Šà¶±" },
    quickMessages: { perfect: "à¶”à·€à·Š, à·„à·œà¶³à¶ºà·’", cake: "Cake à¶‘à¶šà¶­à·Š à¶¯à·à¶±à·Šà¶±", premium: "Premium à¶šà¶»à¶±à·Šà¶±", card: "Card à¶‘à¶šà¶šà·Š à¶¯à·à¶±à·Šà¶±", note: "à¶‹à¶«à·”à·ƒà·”à¶¸à·Š Sinhala note à¶‘à¶šà¶šà·Š à¶½à·’à¶ºà¶±à·Šà¶±" },
    productsHeading: "à¶…à¶¸à·Šà¶¸à¶§ à¶­à·à¶»à·à¶œà¶­à·Š à¶­à·‘à¶œà·’",
    viewAll: "à·ƒà·’à¶ºà¶½à·Šà¶½",
    actions: ["Delivery time à¶¶à¶½à¶±à·Šà¶±", "Gift message à¶¯à·à¶±à·Šà¶±", "Coupon à¶¯à·à¶±à·Šà¶±", "Prices compare à¶šà¶»à¶±à·Šà¶±", "à¶´à·ƒà·”à·€à¶§ save à¶šà¶»à¶±à·Šà¶±"],
    coach: "Mayaà¶§ feeling à¶‘à¶šà·™à¶±à·Š shop à¶šà¶»à¶±à·Šà¶± à¶´à·”à·…à·”à·€à¶±à·Š: \"à·ƒà¶»à¶½ à¶±à¶¸à·”à¶­à·Š à¶†à¶¯à¶»à¶«à·“à¶º\", \"premium à¶±à¶¸à·”à¶­à·Š à·€à·à¶©à·’à¶º à¶±à·à·„à·\", à·„à· \"à¶…à¶¸à·Šà¶¸à· à·„à·’à¶±à· à·€à·™à¶ºà·’\".",
    placeholder: "Message à¶‘à¶šà¶šà·Š type à¶šà¶»à¶±à·Šà¶± à·„à· voice à¶¯à·™à¶±à·Šà¶±...",
    listening: "à¶…à·„à¶¸à·’à¶±à·Š à¶‰à¶±à·Šà¶±à·€à·... à¶”à¶¶à¶§ à¶…à·€à·à·Šâ€à¶º à¶¯à·š à¶šà·’à¶ºà¶±à·Šà¶±",
    suggestions: { birthday: "Birthday gifts", parents: "Parents à·ƒà¶³à·„à· gifts", anniversary: "Anniversary", office: "Office gifts", all: "All Categories" },
    suggestionMessages: { birthday: "Birthday gifts", parents: "Parents à·ƒà¶³à·„à· gifts", anniversary: "Anniversary gifts", office: "Office gifts", all: "All categories" },
    twinTitle: "Shopping Twin Activated",
    twinText: "à¶”à¶¶à·š à¶»à·”à¶ à·’à¶º, family reminders, budget comfort à¶¸à¶¸ à¶¸à¶­à¶š à¶­à¶¶à·à¶œà¶­à·Šà¶­à·. à·€à·à¶©à·’à¶´à·”à¶» à¶œà·™à·€à¶±à·Šà¶± à¶ºà¶± à·€à·™à¶½à·à·€à¶§ à¶¸à¶¸ à¶¸à·˜à¶¯à·” à¶½à·™à·ƒ à¶¯à·à¶±à·”à¶¸à·Š à¶¯à·™à¶±à·Šà¶±à¶¸à·Š.",
    twinButton: "Twin à·ƒà¶¸à¶Ÿ chat à¶šà¶»à¶±à·Šà¶±",
    features: [["AI Mind Reader", "à¶”à¶¶à¶§ à¶…à·€à·à·Šâ€à¶º à¶¯à·š à¶­à·šà¶»à·”à¶¸à·Š à¶œà¶±à·“"], ["Future Predictor", "à¶…à·€à·à·Šâ€à¶º à·€à·“à¶¸à¶§ à¶šà¶½à·’à¶±à·Š suggest à¶šà¶»à¶ºà·’"], ["Financial Advisor", "Smart budget planning"], ["Scam Detector", "à·€à·’à·à·Šà·€à·à·ƒà¶ºà·™à¶±à·Š shop à¶šà¶»à¶±à·Šà¶±"], ["Value Score", "à·„à·œà¶³ value à¶‘à¶š à·ƒà·œà¶ºà· à¶¯à·™à¶ºà·’"]],
    conciergeTitle: "Maya à¶”à¶¶à¶­à·Š à¶‘à¶šà·Šà¶šà¶ºà·’",
    conciergeText: "Freshness, delivery fit, à·ƒà·„ à¶¸à·™à¶º à¶”à¶¶à¶œà·™à¶±à·Š à¶‘à¶± à¶­à·‘à¶œà·Šà¶œà¶šà·Š à·€à¶œà·š à¶¯à·à¶±à·™à¶±à·€à¶¯ à¶šà·’à¶ºà¶½à· à¶¸à¶¸ à¶¶à¶½à¶±à·€à·.",
    cartTitle: "My Cart",
    items: "items",
    edit: "Edit",
    subtotal: "Subtotal",
    delivery: "Delivery",
    discount: "Discount",
    total: "Total",
    checkout: "Secure Checkout à·€à·™à¶­ à¶ºà¶±à·Šà¶±",
    saving: "AI Best Price Finder à¶±à·’à·ƒà· à¶”à¶¶ Rs. 2,300 save à¶šà·…à·",
    details: "Details à¶¶à¶½à¶±à·Šà¶±",
    trustTitle: "Kapruka à¶­à·à¶»à¶±à·Šà¶±à·š à¶‡à¶ºà·’?",
    trust: ["Islandwide<br>Delivery", "100%<br>Genuine", "Easy<br>Returns", "1M+ Happy<br>Customers"],
    insights: "à¶”à¶¶ à·ƒà¶³à·„à· AI Shopping Insights",
    bestTime: "à¶¸à·’à¶½à¶¯à·“ à¶œà·à¶±à·“à¶¸à¶§ à·„à·œà¶³ à·€à·™à¶½à·à·€",
    inDays: "à¶¯à·’à¶± 3à¶šà·’à¶±à·Š",
    saveUp: "12% à¶¯à¶šà·Šà·€à· save",
    priceAlert: "Price Drop Alert",
    drops: "à¶¯à·’à¶± 2à¶šà·’à¶±à·Š à¶…à¶©à·” à·€à·š",
    watch: "Watch",
    profileTitle: "Zaeemà¶œà·š Gift Profile",
    profileSub: "Premium, family-first, Colombo delivery",
    memory: [["Emotional style", "à¶‹à¶«à·”à·ƒà·”à¶¸à·Š à·ƒà·„ à¶œà·žà¶»à·€à¶ºà·™à¶±à·Š"], ["Next reminder", "à¶…à¶¸à·Šà¶¸à¶œà·š birthday à·„à·™à¶§"]],
    profileTags: ["Amma: Birthday Jun 30", "Flowers + cake à¶šà·à¶¸à¶­à·’à¶ºà·’", "à¶‹à¶«à·”à·ƒà·”à¶¸à·Š Sinhala notes"],
    missionTitle: "AI Shopping Mission",
    missionText: "Delivery windows, social proof, compatibility, emotion-based fit à¶¸à¶¸ track à¶šà¶»à¶±à·€à·.",
    missionList: ["Social proof à·„à·œà¶³à¶ºà·’", "Delivery route risk à¶…à¶©à·”à¶ºà·’", "Gift-note tone à¶‘à¶šà¶§ à¶”à¶¶à·š final choice à¶¶à¶½à·à¶œà·™à¶± à¶‰à¶±à·Šà¶±à·€à·"],
    recent: "Recently Viewed",
    add: "à¶‘à¶šà¶­à·” à¶šà¶»à¶±à·Šà¶±",
    added: "à¶‘à¶šà¶­à·” à¶šà·…à·",
    fit: "à¶œà·à¶½à¶´à·“à¶¸",
    typing: "Maya à¶”à¶¶à·š personal shopper à·€à¶œà·š à·ƒà·’à¶­à¶±à·€à·",
    replies: {
      general: "à¶†à¶¯à¶»à¶«à·“à¶º à·ƒà·„ value à¶­à·’à¶ºà·™à¶± gift path à¶‘à¶šà¶šà·Š à·„à¶¸à·” à·€à·”à¶«à·. Flowers, cake, heartfelt card à¶‘à¶šà¶šà·Š à¶‘à¶šà·Šà¶š overpay à¶±à·œà¶šà¶» personal à·„à·à¶Ÿà·“à¶¸à¶šà·Š à¶¯à·™à¶±à·Šà¶± à¶´à·”à·…à·”à·€à¶±à·Š.",
      cake: "à·„à·œà¶³ à¶­à·šà¶»à·“à¶¸à¶šà·Š. Cake à¶‘à¶š gift à¶‘à¶šà¶§ à·ƒà·à¶¸à¶»à·”à¶¸à·Š à·„à·à¶Ÿà·“à¶¸à¶šà·Š à¶¯à·™à¶±à·€à·. Bouquet à¶‘à¶šà¶­à·Š à¶‘à¶šà·Šà¶š balance à¶šà¶»à¶±à·Šà¶±à¶¸à·Š.",
      premium: "Premium à¶šà¶»à¶±à·Šà¶± à¶´à·”à·…à·”à·€à¶±à·Š, à¶±à¶¸à·”à¶­à·Š tasteful à·€à·’à¶¯à·’à¶ºà¶§: presentation à¶‘à¶š, keepsake item à¶‘à¶š, unnecessary extras à¶±à·à¶­à·”à·€.",
      note: "à¶¸à·™à·„à·™à¶¸ note à¶‘à¶šà¶šà·Š à·„à·œà¶³à¶ºà·’: \"Amma, oyage adareta godak sthuthi. Suba upandinayak. Api oyata godak adarei.\"",
      perfect: "à¶½à·ƒà·Šà·ƒà¶±à¶ºà·’. Gift à¶‘à¶šà·š warm feeling à¶‘à¶š à¶¸à¶¸ à¶†à¶»à¶šà·Šà·‚à· à¶šà¶»à¶±à·€à·."
    },
    addedCoach: "Message à¶‘à¶š à¶”à¶¶à·š style à¶‘à¶šà¶§ à¶½à·’à¶ºà¶½à· à¶¯à·™à¶±à·Šà¶±à¶¯?",
    productStatus: "birthday plan à¶‘à¶šà¶§ à¶œà·à¶½à¶´à·™à¶±à·€à·. Total cost à·ƒà·„ delivery comfort à¶¸à¶¸ à¶¶à¶½à¶±à·€à·.",
    familyStatus: "Product list à¶‘à¶šà¶§ à·€à¶©à· à¶”à¶¶à·š family tone à¶‘à¶šà¶§ match à¶šà¶»à¶±à·€à·.",
    voiceStatus: "à·€à¶ à¶± à·€à¶½à¶§ à·€à¶©à· gift à¶‘à¶šà·š feeling à¶‘à¶š à¶¸à¶¸ à¶…à·„à¶±à·€à·.",
    suggestionCoach: "à·„à·œà¶³ à¶†à¶»à¶¸à·Šà¶·à¶ºà¶šà·Š. Mood à¶‘à¶š à·„à· à¶´à·”à¶¯à·Šà¶œà¶½à¶ºà· à¶‘à¶šà¶­à·” à¶šà·…à·œà¶­à·Š Maya conversation à¶‘à¶šà¶šà·Š à·€à¶œà·š narrow à¶šà¶»à¶ºà·’.",
    voiceSample: "à¶…à¶¸à·Šà¶¸à¶§ à·„à·™à¶§ delivery à·€à·™à¶± premium birthday gift à¶‘à¶šà¶šà·Š à·„à·œà¶ºà¶±à·Šà¶±"
  },
  ta: {
    htmlLang: "ta",
    title: "Kapruka Gift Genie",
    dark: "Dark",
    light: "Light",
    online: "Online",
    brandSub: "à®‡à®²à®™à¯à®•à¯ˆà®¯à®¿à®©à¯ No.1 Online Shop",
    navTitles: ["AI Shopping Tools", "Smart Shopping", "à®®à¯‡à®²à¯à®®à¯ shopping à®µà®´à®¿à®•à®³à¯"],
    nav: ["Home", "My Cart", "Orders", "Wishlist", "My Designs", "Surprise Planner", "Occasions", "Addresses", "Offers & Deals", "Help & Support", "Settings"],
    helpTitle: "à®®à®©à®¿à®¤ à®‰à®¤à®µà®¿ à®µà¯‡à®£à¯à®Ÿà¯à®®à®¾?",
    helpText: "à®Žà®™à¯à®•à®³à¯ team à®‰à®Ÿà®©à¯ chat à®šà¯†à®¯à¯à®¯à¯à®™à¯à®•à®³à¯",
    hello: "Hi Zaeem",
    intro: "à®¨à®¾à®©à¯ Maya, à®‰à®™à¯à®•à®³à¯ personal shopping assistant. à®‡à®©à¯à®±à¯ à®Žà®©à¯à®© à®¤à¯‡à®Ÿà®¿à®¤à¯ à®¤à®°à®²à®¾à®®à¯?",
    promises: ["à®®à¯†à®©à¯à®®à¯ˆà®¯à®¾à®© tone", "Budget à®ªà®¾à®¤à¯à®•à®¾à®ªà¯à®ªà¯", "Colombo-ready"],
    rewards: "Rewards Points",
    secure: "Secure Shopping",
    protection: "100% Buyer Protection",
    cartPill: "Cart",
    instinctLabel: "Maya gift instinct",
    instinctTitle: "à®…à®°à¯à®¤à¯à®¤à®®à¯à®³à¯à®³, flashy à®‡à®²à¯à®²à¯ˆ",
    instinctText: "à®…à®©à¯à®ªà¯, budget, delivery timing à®†à®•à®¿à®¯à®µà®±à¯à®±à¯ˆ balance à®šà¯†à®¯à¯à®•à®¿à®±à¯‡à®©à¯.",
    assistantOpening1: "நான் Maya. யாருக்காக shopping செய்கிறீர்கள், budget, delivery city சொல்லுங்கள்.",
    assistantOpening2: "நான் live Kapruka options தேடி, gift personal feel ஆக உதவுகிறேன்.",
    userOpening: "Amma birthday gift à®µà¯‡à®£à¯à®Ÿà¯à®®à¯, budget 10,000, Colombo delivery tomorrow",
    care: [["à®‰à®±à®µà¯", "Amma, warm birthday mood"], ["Budget", "Rs. 10,000à®•à¯à®•à¯ à®…à®°à¯à®•à®¿à®²à¯ à®µà¯ˆà®¤à¯à®¤à¯à®•à¯à®•à¯Šà®³à¯"], ["à®¨à¯‡à®°à®®à¯", "à®¨à®¾à®³à¯ˆ Colombo delivery"]],
    moods: ["à®‰à®™à¯à®•à®³à¯ taste à®•à®±à¯à®±à¯à®•à¯à®•à¯Šà®³à¯à®•à®¿à®±à¯‡à®©à¯", "à®šà®¿à®±à®¨à¯à®¤ value option à®•à®£à¯à®Ÿà¯‡à®©à¯", "à®‡à®¨à¯à®¤ gift Amma birthday moodà®•à¯à®•à¯ à®ªà¯Šà®°à¯à®¨à¯à®¤à¯à®•à®¿à®±à®¤à¯"],
    quick: { perfect: "à®†à®®à¯, à®šà®°à®¿", cake: "Cake à®šà¯‡à®°à¯à®•à¯à®•à®µà¯à®®à¯", premium: "Premium à®†à®•à¯à®•à®µà¯à®®à¯", card: "Card à®šà¯‡à®°à¯à®•à¯à®•à®µà¯à®®à¯", note: "Note à®Žà®´à¯à®¤à®µà¯à®®à¯" },
    quickMessages: { perfect: "à®†à®®à¯, à®šà®°à®¿", cake: "Cake à®šà¯‡à®°à¯à®•à¯à®•à®µà¯à®®à¯", premium: "Premium à®†à®•à¯à®•à®µà¯à®®à¯", card: "Card à®šà¯‡à®°à¯à®•à¯à®•à®µà¯à®®à¯", note: "Warm Sinhala note à®Žà®´à¯à®¤à®µà¯à®®à¯" },
    productsHeading: "Ammaà®•à¯à®•à®¾à®© à®¤à¯‡à®°à¯à®¨à¯à®¤à¯†à®Ÿà¯à®¤à¯à®¤ gifts",
    viewAll: "à®…à®©à¯ˆà®¤à¯à®¤à¯à®®à¯",
    actions: ["Delivery time à®ªà®¾à®°à¯à®•à¯à®•", "Gift message à®šà¯‡à®°à¯à®•à¯à®•", "Coupon apply à®šà¯†à®¯à¯à®¯", "Prices compare à®šà¯†à®¯à¯à®¯", "à®ªà®¿à®©à¯à®©à®°à¯ save à®šà¯†à®¯à¯à®¯"],
    coach: "Maya feeling à®®à¯‚à®²à®®à¯ shop à®šà¯†à®¯à¯à®¯ à®®à¯à®Ÿà®¿à®¯à¯à®®à¯: \"simple but loving\", \"premium but not too much\", à®…à®²à¯à®²à®¤à¯ \"Amma smile à®šà¯†à®¯à¯à®µà®¾à®°à¯\".",
    placeholder: "Message type à®šà¯†à®¯à¯à®¯à¯à®™à¯à®•à®³à¯ à®…à®²à¯à®²à®¤à¯ voice...",
    listening: "à®•à¯‡à®Ÿà¯à®•à®¿à®±à¯‡à®©à¯... à®‰à®™à¯à®•à®³à¯à®•à¯à®•à¯ à®µà¯‡à®£à¯à®Ÿà®¿à®¯à®¤à¯ à®šà¯Šà®²à¯à®²à¯à®™à¯à®•à®³à¯",
    suggestions: { birthday: "Birthday gifts", parents: "Parents gifts", anniversary: "Anniversary", office: "Office gifts", all: "All Categories" },
    suggestionMessages: { birthday: "Birthday gifts", parents: "Parents gifts", anniversary: "Anniversary gifts", office: "Office gifts", all: "All categories" },
    twinTitle: "Shopping Twin Activated",
    twinText: "à®‰à®™à¯à®•à®³à¯ taste, family reminders, budget comfort à®•à®±à¯à®±à¯à®•à¯à®•à¯Šà®£à¯à®Ÿà¯‡à®©à¯. à®…à®¤à®¿à®•à®®à¯ à®šà¯†à®²à®µà®¿à®Ÿà¯à®®à¯ à®®à¯à®©à¯ à®®à¯†à®¤à¯à®µà®¾à®• à®¨à®¿à®©à¯ˆà®µà¯‚à®Ÿà¯à®Ÿà¯à®µà¯‡à®©à¯.",
    twinButton: "Twin à®‰à®Ÿà®©à¯ chat",
    features: [["AI Mind Reader", "à®‰à®™à¯à®•à®³à¯ à®¤à¯‡à®µà¯ˆà®¯à¯ˆ à®ªà¯à®°à®¿à®•à®¿à®±à®¤à¯"], ["Future Predictor", "à®¤à¯‡à®µà¯ˆà®ªà¯à®ªà®Ÿà¯à®®à¯ à®®à¯à®©à¯ suggest à®šà¯†à®¯à¯à®•à®¿à®±à®¤à¯"], ["Financial Advisor", "Smart budget planning"], ["Scam Detector", "à®¨à®®à¯à®ªà®¿à®•à¯à®•à¯ˆà®¯à¯à®Ÿà®©à¯ shop à®šà¯†à®¯à¯à®¯"], ["Value Score", "à®šà®¿à®±à®¨à¯à®¤ value à®Žà®ªà¯à®ªà¯‹à®¤à¯à®®à¯"]],
    conciergeTitle: "Maya à®‰à®™à¯à®•à®³à¯à®Ÿà®©à¯ à®‡à®°à¯à®•à¯à®•à®¿à®±à®¾à®°à¯",
    conciergeText: "Freshness, delivery fit, à®®à®±à¯à®±à¯à®®à¯ à®‡à®¤à¯ à®‰à®™à¯à®•à®³à®¿à®Ÿà®®à®¿à®°à¯à®¨à¯à®¤à¯ à®µà®°à¯à®®à¯ gift à®ªà¯‹à®² à®‰à®£à®°à®ªà¯à®ªà®Ÿà¯à®•à®¿à®±à®¤à®¾ à®Žà®©à¯à®±à¯ à®ªà®¾à®°à¯à®•à¯à®•à®¿à®±à¯‡à®©à¯.",
    cartTitle: "My Cart",
    items: "items",
    edit: "Edit",
    subtotal: "Subtotal",
    delivery: "Delivery",
    discount: "Discount",
    total: "Total",
    checkout: "Secure Checkout à®šà¯†à®²à¯à®²à®µà¯à®®à¯",
    saving: "AI Best Price Finder à®®à¯‚à®²à®®à¯ Rs. 2,300 save à®šà¯†à®¯à¯à®¤à¯€à®°à¯à®•à®³à¯",
    details: "Details à®ªà®¾à®°à¯à®•à¯à®•",
    trustTitle: "à®à®©à¯ Kapruka?",
    trust: ["Islandwide<br>Delivery", "100%<br>Genuine", "Easy<br>Returns", "1M+ Happy<br>Customers"],
    insights: "à®‰à®™à¯à®•à®³à¯à®•à¯à®•à®¾à®© AI Shopping Insights",
    bestTime: "à®µà®¾à®™à¯à®• à®šà®¿à®±à®¨à¯à®¤ à®¨à¯‡à®°à®®à¯",
    inDays: "3 à®¨à®¾à®Ÿà¯à®•à®³à®¿à®²à¯",
    saveUp: "12% à®µà®°à¯ˆ save",
    priceAlert: "Price Drop Alert",
    drops: "2 à®¨à®¾à®Ÿà¯à®•à®³à®¿à®²à¯ à®•à¯à®±à¯ˆà®¯à¯à®®à¯",
    watch: "Watch",
    profileTitle: "Zaeem Gift Profile",
    profileSub: "Premium, family-first, Colombo delivery",
    memory: [["Emotional style", "Warm and respectful"], ["Next reminder", "Amma birthday tomorrow"]],
    profileTags: ["Amma: Birthday Jun 30", "Flowers + cake à®µà®¿à®°à¯à®ªà¯à®ªà®®à¯", "Warm Sinhala notes"],
    missionTitle: "AI Shopping Mission",
    missionText: "Delivery windows, social proof, compatibility, emotion-based fit à®†à®•à®¿à®¯à®µà®±à¯à®±à¯ˆ track à®šà¯†à®¯à¯à®•à®¿à®±à¯‡à®©à¯.",
    missionList: ["Social proof à®µà®²à¯à®µà®¾à®• à®‰à®³à¯à®³à®¤à¯", "Delivery route low risk", "Gift-note tone final choice à®•à®¾à®¤à¯à®¤à®¿à®°à¯à®•à¯à®•à®¿à®±à®¤à¯"],
    recent: "Recently Viewed",
    add: "à®šà¯‡à®°à¯",
    added: "à®šà¯‡à®°à¯à®•à¯à®•à®ªà¯à®ªà®Ÿà¯à®Ÿà®¤à¯",
    fit: "à®ªà¯Šà®°à¯à®¤à¯à®¤à®®à¯",
    typing: "Maya à®‰à®™à¯à®•à®³à¯ personal shopper à®ªà¯‹à®² à®¯à¯‹à®šà®¿à®•à¯à®•à®¿à®±à®¾à®°à¯",
    replies: {
      general: "Warm, high-value gift path à®’à®©à¯à®±à¯ à®•à®¿à®Ÿà¯ˆà®¤à¯à®¤à®¤à¯. Flowers, cake, heartfelt card à®‰à®Ÿà®©à¯ overpay à®šà¯†à®¯à¯à®¯à®¾à®®à®²à¯ personal feel à®¤à®°à®²à®¾à®®à¯.",
      cake: "à®¨à®²à¯à®² à®¤à¯‡à®°à¯à®µà¯. Cake giftà®•à¯à®•à¯ celebration feel à®¤à®°à¯à®®à¯. Bouquet à®‰à®Ÿà®©à¯ balance à®šà¯†à®¯à¯à®•à®¿à®±à¯‡à®©à¯.",
      premium: "Premium à®†à®•à¯à®•à®²à®¾à®®à¯, tasteful à®®à¯à®±à¯ˆà®¯à®¿à®²à¯: à®¨à®²à¯à®² presentation, keepsake item, unnecessary extras à®‡à®²à¯à®²à®¾à®®à®²à¯.",
      note: "à®‡à®¤à¯à®ªà¯‹à®©à¯à®± note à®¨à®²à¯à®²à®¤à¯: \"Amma, oyage adareta godak sthuthi. Suba upandinayak. Api oyata godak adarei.\"",
      perfect: "à®…à®´à®•à¯. Giftà®©à¯ warm feeling à®ªà®¾à®¤à¯à®•à®¾à®•à¯à®•à®¿à®±à¯‡à®©à¯."
    },
    addedCoach: "Message à®‰à®™à¯à®•à®³à¯ styleà®²à¯ à®Žà®´à¯à®¤à®¿à®¤à¯ à®¤à®°à®µà®¾?",
    productStatus: "birthday planà®•à¯à®•à¯ à®ªà¯Šà®°à¯à®¨à¯à®¤à¯à®•à®¿à®±à®¤à¯. Total cost à®®à®±à¯à®±à¯à®®à¯ delivery comfort à®ªà®¾à®°à¯à®•à¯à®•à®¿à®±à¯‡à®©à¯.",
    familyStatus: "Product list à®®à®Ÿà¯à®Ÿà¯à®®à¯ à®‡à®²à¯à®²à¯ˆ, à®‰à®™à¯à®•à®³à¯ family toneà®•à¯à®•à¯à®®à¯ match à®šà¯†à®¯à¯à®•à®¿à®±à¯‡à®©à¯.",
    voiceStatus: "à®µà®¾à®°à¯à®¤à¯à®¤à¯ˆà®•à®³à¯ˆ à®µà®¿à®Ÿ giftà®©à¯ feeling à®•à¯‡à®Ÿà¯à®•à®¿à®±à¯‡à®©à¯.",
    suggestionCoach: "à®¨à®²à¯à®² à®¤à¯Šà®Ÿà®•à¯à®•à®®à¯. Mood à®…à®²à¯à®²à®¤à¯ person à®šà¯‡à®°à¯à®¤à¯à®¤à®¾à®²à¯ Maya real conversation à®ªà¯‹à®² narrow à®šà¯†à®¯à¯à®µà®¾à®°à¯.",
    voiceSample: "Ammaà®•à¯à®•à®¾à®• à®¨à®¾à®³à¯ˆ delivery à®†à®•à¯à®®à¯ premium birthday gift à®¤à¯‡à®Ÿà¯"
  }
};

const languageNames = { en: "English", si: "Sinhala", ta: "Tamil" };
let currentLang = localStorage.getItem("kaprukaLang") || "en";
let currentTheme = localStorage.getItem("kaprukaTheme") || "light";

function installProfessionalLanguageCopy() {
  Object.assign(MAYA_MICRO_MESSAGES, {
    idle: ["Hmm, this one feels more thoughtful.", "I am keeping it personal, not just pretty."],
    thinking: ["Hmm, this one feels more thoughtful.", "I am checking what feels right for the person."],
    listening: ["I am listening. Tell me what you need.", "Take your time, I am with you."],
    speaking: ["I am saying this with you in mind.", "Let me talk you through it."],
    value: ["Let me keep this within your budget.", "I will protect the feeling and the price."],
    delivery: ["I will keep the delivery details private.", "Let me check the timing before you pay."],
    happy: ["I would pick this if it is for Amma.", "This feels like a kind choice."],
    concerned: ["Let us make this feel right before moving ahead.", "I will find a better path for this."],
    celebrating: ["Everything feels ready.", "This is ready for a lovely surprise."]
  });

  REQUIRED_SUGGESTION_CHIPS.splice(
    0,
    REQUIRED_SUGGESTION_CHIPS.length,
    "Gift for Amma under Rs. 10,000",
    "Birthday cake Colombo tomorrow",
    "මට wedding gift එකක් ඕන",
    "Build a full birthday surprise"
  );

  Object.assign(fitNotes.si, {
    bouquet: "අම්මට උණුසුම්, ගෞරවයෙන් පිරුණු තෑග්ගක් ලෙස හොඳයි.",
    cake: "තෑග්ග වැඩි කර නොගෙන සැමරුම් හැඟීම එකතු කරයි.",
    hamper: "සම්පූර්ණ surprise එකක් වගේ දැනෙන තේරීමක්.",
    necklace: "මතකයේ රැඳෙන premium තෑග්ගක්.",
    card: "ඔබේ හදවතේ වචන එකතු කරන්න හොඳම එක.",
    spa: "සන්සුන්, ආදරණීය care තෑග්ගක්."
  });

  Object.assign(fitNotes.ta, {
    bouquet: "அம்மாவுக்கு மென்மையான, மரியாதையான பரிசாக உணரப்படும்.",
    cake: "அதிகமாக இல்லாமல் கொண்டாட்ட உணர்வை சேர்க்கும்.",
    hamper: "முழுமையான surprise பரிசாக உணரப்படும்.",
    necklace: "நினைவில் நிற்கும் premium பரிசு.",
    card: "உங்கள் வார்த்தைகளை அன்பாக சேர்க்க சிறந்தது.",
    spa: "அமைதியான, அன்பான care பரிசு."
  });

  productCopy.si = {
    bouquet: { title: "Pink Romance මල් බුකේ", category: "මල්", badge: "හොඳම ගැලපීම" },
    cake: { title: "Chocolate Truffle කේක් (1kg)", category: "කේක්", badge: "ජනප්‍රිය" },
    hamper: { title: "Love & Care තෑගි හැම්පර්", category: "හැම්පර්", badge: "සම්පූර්ණ තෑග්ග" },
    necklace: { title: "Infinity Love Silver Necklace", category: "ජුවලරි", badge: "මතක තෑග්ග" },
    card: { title: "අතින් ලියන Premium Card", category: "කාඩ්", badge: "පුද්ගලික ස්පර්ශය" },
    spa: { title: "Relaxing Amma Spa Set", category: "Wellness", badge: "මෘදු තේරීම" }
  };

  productCopy.ta = {
    bouquet: { title: "Pink Romance மலர் பூங்கொத்து", category: "மலர்கள்", badge: "சிறந்த பொருத்தம்" },
    cake: { title: "Chocolate Truffle கேக் (1kg)", category: "கேக்", badge: "பிரபலமானது" },
    hamper: { title: "Love & Care பரிசு ஹாம்பர்", category: "ஹாம்பர்", badge: "முழு பரிசு" },
    necklace: { title: "Infinity Love Silver Necklace", category: "நகை", badge: "நினைவுப் பரிசு" },
    card: { title: "கையெழுத்து Premium Card", category: "கார்டு", badge: "தனிப்பட்ட தொடுதல்" },
    spa: { title: "Relaxing Amma Spa Set", category: "Wellness", badge: "மென்மையான தேர்வு" }
  };

  i18n.si = {
    ...i18n.en,
    htmlLang: "si",
    brandSub: "ශ්‍රී ලංකාවේ No.1 Online Shop",
    navTitles: ["AI Shopping Tools", "Smart Shopping", "තවත් shopping ක්‍රම"],
    helpTitle: "මනුෂ්‍ය සහාය අවශ්‍යද?",
    helpText: "අපේ team එකට message කරන්න",
    hello: "Hi Zaeem",
    intro: "මම Maya, ඔබේ personal shopping assistant. අද මොනවද හොයලා දෙන්න?",
    promises: ["මෘදු කතාබහ", "Budget ආරක්ෂිතයි", "Colombo delivery සූදානම්"],
    instinctLabel: "Mayaගේ gift instinct",
    instinctTitle: "අර්ථවත්, වැඩිය flashy නැහැ",
    instinctText: "ආදරය, budget, delivery timing එක මම balance කරනවා.",
    assistantOpening1: "මම Maya. කාටද shopping කරන්නේ, budget එක, delivery city එක කියන්න.",
    assistantOpening2: "මම live Kapruka options හොයලා gift එක personal feel කරන්න උදව් කරන්නම්.",
    care: [["සම්බන්ධතාව", "අම්මා, warm birthday mood"], ["Budget", "Rs. 10,000 ළඟ තබාගන්න"], ["කාලය", "හෙට Colombo delivery"]],
    moods: ["ඔබේ රුචිය මම ඉගෙන ගන්නවා", "හොඳම value option එක හමු වුණා", "මෙය අම්මගේ birthday mood එකට ගැලපෙනවා"],
    quick: { perfect: "ඔව්, හොඳයි", cake: "Cake එකත් දාන්න", premium: "Premium කරන්න", card: "Card එකක් දාන්න", note: "Note ලියන්න" },
    quickMessages: { perfect: "ඔව්, හොඳයි", cake: "Cake එකත් දාන්න", premium: "Premium කරන්න", card: "Card එකක් දාන්න", note: "උණුසුම් Sinhala note එකක් ලියන්න" },
    productsHeading: "අම්මට තෝරාගත් තෑගි",
    actions: ["Delivery time බලන්න", "Gift message දාන්න", "Coupon දාන්න", "Prices compare කරන්න", "පසුවට save කරන්න"],
    coach: "Mayaට feeling එකෙන් shop කරන්න පුළුවන්: simple but loving, premium but not too much, හෝ Amma will smile.",
    placeholder: "Message එකක් type කරන්න හෝ voice දෙන්න...",
    listening: "අහමින් ඉන්නවා... Mayaට ඔබට අවශ්‍ය දේ කියන්න.",
    twinText: "ඔබේ රුචිය, family reminders, budget comfort මම මතක තබාගන්නම්. වැඩිපුර ගෙවන්න යන විට මෘදු ලෙස දැනුම් දෙන්නම්.",
    conciergeTitle: "Maya ඔබත් එක්කයි",
    conciergeText: "Freshness, delivery fit, සහ මෙය ඔබගෙන් එන තෑග්ගක් වගේ දැනෙනවද කියලා මම බලනවා.",
    checkout: "Secure Checkout වෙත යන්න",
    recent: "Recently Viewed",
    add: "එකතු කරන්න",
    added: "එකතු කළා",
    fit: "ගැලපීම",
    typing: "Maya ඔබේ personal shopper වගේ සිතනවා",
    replies: {
      general: "ආදරණීය සහ value තියෙන gift path එකක් හමු වුණා. Flowers, cake, heartfelt card එක්ක overpay නොකර personal හැඟීමක් දෙන්න පුළුවන්.",
      cake: "හොඳ තේරීමක්. Cake එක gift එකට සැමරුම් හැඟීමක් දෙනවා. Bouquet එකත් එක්ක balance කරන්නම්.",
      premium: "Premium කරන්න පුළුවන්, නමුත් tasteful විදියට: presentation එක, keepsake item එක, unnecessary extras නැතුව.",
      note: "මෙහෙම note එකක් හොඳයි: Amma, oyage adareta godak sthuthi. Suba upandinayak. Api oyata godak adarei.",
      perfect: "ලස්සනයි. Gift එකේ warm feeling එක මම ආරක්ෂා කරනවා."
    }
  };

  i18n.ta = {
    ...i18n.en,
    htmlLang: "ta",
    brandSub: "இலங்கையின் No.1 Online Shop",
    navTitles: ["AI Shopping Tools", "Smart Shopping", "மேலும் shopping வழிகள்"],
    helpTitle: "மனித உதவி வேண்டுமா?",
    helpText: "எங்கள் team உடன் chat செய்யுங்கள்",
    intro: "நான் Maya, உங்கள் personal shopping assistant. இன்று என்ன தேடித் தரலாம்?",
    promises: ["மென்மையான tone", "Budget பாதுகாப்பு", "Colombo-ready"],
    instinctLabel: "Maya gift instinct",
    instinctTitle: "அர்த்தமுள்ள, flashy இல்லை",
    instinctText: "அன்பு, budget, delivery timing ஆகியவற்றை balance செய்கிறேன்.",
    assistantOpening1: "நான் Maya. யாருக்காக shopping செய்கிறீர்கள், budget, delivery city சொல்லுங்கள்.",
    assistantOpening2: "நான் live Kapruka options தேடி, gift personal feel ஆக உதவுகிறேன்.",
    care: [["உறவு", "Amma, warm birthday mood"], ["Budget", "Rs. 10,000க்கு அருகில் வைத்துக்கொள்"], ["நேரம்", "நாளை Colombo delivery"]],
    moods: ["உங்கள் taste கற்றுக்கொள்கிறேன்", "சிறந்த value option கண்டேன்", "இந்த gift Amma birthday moodக்கு பொருந்துகிறது"],
    quick: { perfect: "ஆம், சரி", cake: "Cake சேர்க்கவும்", premium: "Premium ஆக்கவும்", card: "Card சேர்க்கவும்", note: "Note எழுதவும்" },
    quickMessages: { perfect: "ஆம், சரி", cake: "Cake சேர்க்கவும்", premium: "Premium ஆக்கவும்", card: "Card சேர்க்கவும்", note: "Warm Sinhala note எழுதவும்" },
    productsHeading: "Ammaக்கான தேர்ந்தெடுத்த gifts",
    actions: ["Delivery time பார்க்க", "Gift message சேர்க்க", "Coupon apply செய்ய", "Prices compare செய்ய", "பின்னர் save செய்ய"],
    coach: "Maya feeling மூலம் shop செய்ய முடியும்: simple but loving, premium but not too much, அல்லது Amma smile செய்வார்.",
    placeholder: "Message type செய்யுங்கள் அல்லது voice...",
    listening: "கேட்கிறேன்... Mayaக்கு உங்களுக்கு வேண்டியது சொல்லுங்கள்.",
    twinText: "உங்கள் taste, family reminders, budget comfort கற்றுக்கொண்டேன். அதிகம் செலவிடும் முன் மெதுவாக நினைவூட்டுவேன்.",
    conciergeTitle: "Maya உங்களுடன் இருக்கிறார்",
    conciergeText: "Freshness, delivery fit, மற்றும் இது உங்களிடமிருந்து வரும் gift போல உணரப்படுகிறதா என்று பார்க்கிறேன்.",
    checkout: "Secure Checkout செல்லவும்",
    recent: "Recently Viewed",
    add: "சேர்",
    added: "சேர்க்கப்பட்டது",
    fit: "பொருத்தம்",
    typing: "Maya உங்கள் personal shopper போல யோசிக்கிறார்",
    replies: {
      general: "Warm, high-value gift path ஒன்று கிடைத்தது. Flowers, cake, heartfelt card உடன் overpay செய்யாமல் personal feel தரலாம்.",
      cake: "நல்ல தேர்வு. Cake giftக்கு celebration feel தரும். Bouquet உடன் balance செய்கிறேன்.",
      premium: "Premium ஆக்கலாம், tasteful முறையில்: நல்ல presentation, keepsake item, unnecessary extras இல்லாமல்.",
      note: "இதுபோன்ற note நல்லது: Amma, oyage adareta godak sthuthi. Suba upandinayak. Api oyata godak adarei.",
      perfect: "அழகு. Giftன் warm feeling பாதுகாக்கிறேன்."
    }
  };
}

installProfessionalLanguageCopy();

function repairVisibleEncodingText(root = document.body) {
  if (!root) return;

  const replacements = [
    [/â€™|Ã¢â‚¬â„¢|Ã¢Â€Â™/g, "'"],
    [/â€œ|Ã¢â‚¬Å“|Ã¢Â€Âœ/g, '"'],
    [/â€|Ã¢â‚¬Â|Ã¢Â€Â/g, '"'],
    [/Â·/g, "·"],
    [/â€¦/g, "..."],
    [/âœ“/g, "✓"],
    [/â˜…/g, "★"],
    [/â™¡/g, "♡"]
  ];

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  textNodes.forEach((node) => {
    let value = node.nodeValue;
    replacements.forEach(([pattern, replacement]) => {
      value = value.replace(pattern, replacement);
    });
    node.nodeValue = value;
  });
}

function t() {
  return i18n[currentLang] || i18n.en;
}

function productText(productId) {
  return productCopy[currentLang]?.[productId] || productCopy.en[productId];
}

function productRatingValue(product = {}) {
  const candidates = [
    product.rating,
    product.average_rating,
    product.avg_rating,
    product.rating_average,
    product.review_rating,
    product.reviews_average,
    product.star_rating,
    product.stars,
    product.ratingValue,
    product.aggregateRating?.ratingValue,
    product.aggregateRating?.rating_value,
    product.aggregate_rating?.ratingValue,
    product.aggregate_rating?.rating_value
  ];

  for (const candidate of candidates) {
    if (candidate === null || candidate === undefined || candidate === "") continue;
    const text = typeof candidate === "object"
      ? candidate.ratingValue ?? candidate.rating_value ?? candidate.average_rating ?? candidate.average ?? candidate.rating ?? candidate.value
      : candidate;
    if (text === null || text === undefined || text === "") continue;

    const numeric = typeof text === "number" ? text : Number(String(text).match(/\b([0-5](?:\.\d+)?)\b/)?.[1] ?? text);
    if (Number.isFinite(numeric) && numeric >= 0 && numeric <= 5) {
      return Math.round(numeric * 100) / 100;
    }
  }

  return null;
}

function getProductDisplay(product) {
  const fallbackCopy = productText(product.id) || {};
  const title = product.title || product.name || fallbackCopy.title || "Kapruka Gift";
  const rawPrice = product.price ?? product.amount ?? 0;
  const price = typeof rawPrice === "string" ? Number(rawPrice.replace(/[^\d.]/g, "")) : Number(rawPrice);
  const category = product.category || product.type || fallbackCopy.category || "Gift";
  const description = product.description || product.summary || product.fit_note || product.fitNote || fitNotes[currentLang]?.[product.id] || "A thoughtful Kapruka recommendation selected for this request.";
  const valueScore = product.value_score ?? product.valueScore ?? product.fitScore ?? product.fit_score ?? product.score ?? "92";
  const valueLabel = product.value_label || product.valueLabel || "AI Value";
  const safety = product.safety && typeof product.safety === "object" ? product.safety : {};
  const safeBadge = product.safe_badge || product.safeBadge || product.safety_badge || safety.badge || "Verified Safe";
  const safetyScore = product.safety_score ?? product.safetyScore ?? product.scam_score ?? product.scamScore ?? safety.score ?? null;
  const safetyWarnings = product.safety_warnings || product.safetyWarnings || safety.warnings || [];
  const reason = product.reason || product.recommendation_reason || product.fit_note || product.fitNote || description;
  const image = product.image || product.image_url || product.imageUrl || fallbackImageForProduct({ title, category });

  return {
    id: product.id || product.sku || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    title,
    category,
    badge: product.badge || product.label || fallbackCopy.badge || "Maya pick",
    fitNote: reason,
    description,
    reason,
    image,
    url: product.url || product.link || "",
    price: Number.isFinite(price) ? price : 0,
    rating: productRatingValue(product),
    reviewCount: product.review_count ?? product.reviewCount ?? product.reviews_count ?? product.reviewsCount ?? null,
    valueScore: String(valueScore).includes("%") ? String(valueScore).replace("%", "") : String(valueScore),
    valueLabel,
    safeBadge,
    safetyScore,
    safetyWarnings: Array.isArray(safetyWarnings) ? safetyWarnings : [],
    socialProof: product.social_proof || product.socialProof || null,
    source: product.source || "kapruka",
    raw: product
  };
}

function fallbackImageForProduct(product) {
  const text = `${product?.title || product?.name || ""} ${product?.category || ""}`.toLowerCase();
  if (text.includes("cake")) return productArt("cake", "Cake", "#fff2df", "#ffe4ef");
  if (text.includes("flower") || text.includes("bouquet")) return productArt("bouquet", "Flowers", "#fff1f7", "#dff0ff");
  if (text.includes("necklace") || text.includes("jewel")) return productArt("necklace", "Keepsake", "#222536", "#05070d");
  if (text.includes("card")) return productArt("card", "Gift Card", "#fff5fa", "#e6f1ff");
  if (text.includes("spa") || text.includes("wellness")) return productArt("spa", "Wellness", "#e4fff9", "#fff0dc");
  return productArt("hamper", "Gift Hamper", "#fff7d8", "#ffe2ec");
}

function getProductById(productId) {
  const targetId = String(productId || "");
  return displayedProducts.find((item) => String(getProductDisplay(item).id) === targetId)
    || products.find((item) => String(getProductDisplay(item).id) === targetId)
    || cart.find((item) => String(getProductDisplay(item).id) === targetId)
    || null;
}

function formatRating(rating) {
  if (rating === null || rating === undefined || rating === "") return "Not listed";
  if (String(rating).includes("(")) return String(rating);
  const numeric = Number(rating);
  if (!Number.isFinite(numeric)) return String(rating);
  return Number.isInteger(numeric) ? numeric.toFixed(1) : String(Number(numeric.toFixed(2)));
}

function hasLiveRating(rating) {
  return rating !== null && rating !== undefined && rating !== "";
}

function ratingMarkup(rating, reviewCount = null) {
  const live = hasLiveRating(rating);
  const icon = live ? "bi-star-fill" : "bi-star";
  const className = live ? "rating-live" : "rating-unavailable";
  const count = reviewCount !== null && reviewCount !== undefined && reviewCount !== "" && Number(reviewCount) > 0
    ? ` <small>(${escapeHtml(String(reviewCount))})</small>`
    : "";
  return `<span class="${className}"><i class="bi ${icon}"></i> ${escapeHtml(formatRating(rating))}${count}</span>`;
}

function ratingOrTrustMarkup(item) {
  if (hasLiveRating(item.rating)) {
    return ratingMarkup(item.rating, item.reviewCount);
  }

  const source = String(item.source || "").toLowerCase() === "kapruka" ? "Live Kapruka" : item.source || "Live item";
  return `<span class="rating-trust"><i class="bi bi-patch-check-fill"></i> ${escapeHtml(source)}</span>`;
}

function valueScoreLabel(score) {
  const numeric = Number(String(score).replace(/[^\d.]/g, ""));
  return Number.isFinite(numeric) ? `${Math.round(numeric)}%` : "92%";
}

function safetyScoreLabel(score) {
  const numeric = Number(String(score ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(numeric) ? `${Math.round(numeric)}/100` : "Checking...";
}

function selectorEscape(value) {
  const text = String(value ?? "");
  if (window.CSS?.escape) return CSS.escape(text);
  return text.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function safetyCacheKey(product) {
  const item = getProductDisplay(product);
  return item.id || item.url || item.title;
}

function safetyPayload(product) {
  const item = getProductDisplay(product);
  return {
    id: item.id,
    name: item.title,
    price: item.price,
    image: item.image,
    url: item.url,
    category: item.category,
    description: item.description,
    source: item.source
  };
}

function socialProofPayload(product) {
  const item = getProductDisplay(product);
  return {
    id: item.id,
    name: item.title,
    price: item.price,
    image: item.image,
    url: item.url,
    rating: item.rating,
    category: item.category,
    description: item.description,
    value_score: Number(String(item.valueScore).replace(/[^\d.]/g, "")) || 0,
    source: item.source
  };
}

function applySafetyResult(product, result) {
  if (!product || !result?.success) return;
  product.safe = Boolean(result.safe);
  product.safe_badge = result.badge || "Verified Safe";
  product.safeBadge = result.badge || "Verified Safe";
  product.safety_badge = result.badge || "Verified Safe";
  product.safety_score = Number(result.score) || 0;
  product.safetyScore = Number(result.score) || 0;
  product.safety_warnings = Array.isArray(result.warnings) ? result.warnings : [];
  product.safetyWarnings = product.safety_warnings;
}

function applySocialProofResult(product, result) {
  if (!product || !result?.success) return;
  product.social_proof = {
    signals: Array.isArray(result.signals) ? result.signals : [],
    confidence: Number(result.confidence) || 0,
    message: result.message || ""
  };
  product.socialProof = product.social_proof;
}

async function ensureProductSafety(product) {
  if (!product || !window.KaprukaAPI?.checkProductSafety) return null;
  const key = safetyCacheKey(product);
  if (key && safetyCache.has(key)) {
    const cached = safetyCache.get(key);
    applySafetyResult(product, cached);
    return cached;
  }

  const result = await window.KaprukaAPI.checkProductSafety(safetyPayload(product));
  if (result?.success) {
    if (key) safetyCache.set(key, result);
    applySafetyResult(product, result);
    return result;
  }

  return null;
}

async function ensureProductSocialProof(product) {
  if (!product || !window.KaprukaAPI?.getSocialProof) return null;
  const key = safetyCacheKey(product);
  if (key && socialProofCache.has(key)) {
    const cached = socialProofCache.get(key);
    applySocialProofResult(product, cached);
    return cached;
  }

  const result = await window.KaprukaAPI.getSocialProof(socialProofPayload(product));
  if (result?.success) {
    if (key) socialProofCache.set(key, result);
    applySocialProofResult(product, result);
    return result;
  }

  return null;
}

function updateProductSafetyBadge(product) {
  const item = getProductDisplay(product);
  const card = productTrack?.querySelector(`[data-product-id="${selectorEscape(item.id)}"]`);
  const badge = card?.querySelector(".safe-badge");
  if (!badge) return;

  badge.innerHTML = `<i class="bi ${item.safeBadge === "Verified Safe" ? "bi-shield-check" : "bi-shield-exclamation"}"></i> ${escapeHtml(item.safeBadge)}`;
  if (item.safetyScore !== null && item.safetyScore !== undefined) {
    badge.title = `Scam Detector Score: ${safetyScoreLabel(item.safetyScore)}`;
  }
  badge.classList.toggle("review-needed", item.safeBadge !== "Verified Safe");
}

function refreshProductSafety(productList) {
  if (!Array.isArray(productList) || !productList.length) return;
  productList.forEach(async (product) => {
    await ensureProductSafety(product);
    updateProductSafetyBadge(product);
  });
}

function getChatContext(extra = {}) {
  return {
    language: currentLang,
    theme: currentTheme,
    cart: cart.map((item) => ({
      id: item.id,
      title: productText(item.id)?.title || item.title || item.name,
      price: item.price,
      qty: item.qty || item.quantity || 1
    })),
    assistantName: window.APP_CONFIG?.assistantName || "Maya",
    ...extra
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getAssistantReply(response) {
  if (!response || typeof response !== "object") return "";

  if (typeof response.reply === "string") return response.reply;
  if (typeof response.message === "string") return response.message;
  if (typeof response.answer === "string") return response.answer;
  if (typeof response.assistant_reply === "string") return response.assistant_reply;
  if (response.reply && typeof response.reply.message === "string") return response.reply.message;
  if (response.assistant && typeof response.assistant.message === "string") return response.assistant.message;

  return "";
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function setHTML(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.innerHTML = value;
}

function labelButton(button, label) {
  if (!button || !label) return;
  const icon = button.querySelector("i");
  button.innerHTML = `${icon ? icon.outerHTML : ""} ${label}`;
}

function pickMayaMessage(group = "idle") {
  const messages = MAYA_MICRO_MESSAGES[group] || MAYA_MICRO_MESSAGES.idle;
  return messages[Math.floor(Math.random() * messages.length)] || MAYA_MICRO_MESSAGES.idle[0];
}

function setMayaPresence(state = "idle", status = "", whisper = "", options = {}) {
  if (!mayaAvatar) return;

  const allowedStates = ["idle", "thinking", "listening", "speaking", "happy", "concerned", "celebrating"];
  const nextState = allowedStates.includes(state) ? state : "idle";
  mayaAvatar.classList.remove(...allowedStates);
  mayaAvatar.classList.add(nextState);
  if (assistantPortrait) {
    assistantPortrait.classList.remove(...allowedStates);
    assistantPortrait.classList.add(nextState);
  }
  mayaAvatar.setAttribute("aria-label", `Maya is ${nextState}`);

  const statusText = status || MAYA_STATUS_TEXT[nextState] || MAYA_STATUS_TEXT.idle;
  const whisperText = whisper || pickMayaMessage(nextState);
  if (mayaEmotionalStatus) mayaEmotionalStatus.textContent = statusText;
  if (mayaWhisper) mayaWhisper.textContent = whisperText;
  if (options.syncLive && liveStatusText) liveStatusText.textContent = whisperText;

  window.clearTimeout(mayaPresenceResetTimer);
  if (options.resetAfter) {
    mayaPresenceResetTimer = window.setTimeout(() => {
      setMayaPresence("idle", MAYA_STATUS_TEXT.idle, pickMayaMessage("idle"));
    }, options.resetAfter);
  }
}

function startMayaSpeaking(text = "") {
  window.clearTimeout(mayaSpeakingTimer);
  const length = String(text || "").length;
  const duration = Math.min(4200, Math.max(1200, length * 22));
  setMayaPresence("speaking", MAYA_STATUS_TEXT.speaking, "I am saying this with you in mind.");
  mayaSpeakingTimer = window.setTimeout(() => {
    setMayaPresence("happy", MAYA_STATUS_TEXT.thinking, pickMayaMessage("happy"), { resetAfter: 2200 });
  }, duration);
}

function stopMayaSpeaking() {
  window.clearTimeout(mayaSpeakingTimer);
  if (mayaAvatar?.classList.contains("speaking") || assistantPortrait?.classList.contains("speaking")) {
    setMayaPresence("idle", MAYA_STATUS_TEXT.idle, pickMayaMessage("idle"));
  }
}

function applyTheme(theme) {
  currentTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = currentTheme;
  localStorage.setItem("kaprukaTheme", currentTheme);

  const copy = t();
  const isDark = currentTheme === "dark";
  themeToggle.innerHTML = `<i class="bi ${isDark ? "bi-sun" : "bi-moon-stars"}"></i><span>${isDark ? copy.light : copy.dark}</span>`;
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

function applyLanguage(lang) {
  currentLang = i18n[lang] ? lang : "en";
  localStorage.setItem("kaprukaLang", currentLang);
  const copy = t();

  document.documentElement.lang = copy.htmlLang;
  document.title = copy.title;
  setText(".brand-wrap p", copy.brandSub);

  document.querySelectorAll(".nav-title").forEach((node, index) => {
    node.textContent = copy.navTitles[index] || node.textContent;
  });
  document.querySelectorAll(".nav-link span").forEach((node, index) => {
    node.textContent = copy.nav[index] || node.textContent;
  });

  setText(".human-help h3", copy.helpTitle);
  setText(".human-help p", copy.helpText);
  setHTML(".hello-line", `${copy.hello} <small><i></i> ${copy.online}</small>`);
  setText(".maya-head p", copy.intro);

  document.querySelectorAll(".assistant-promise span").forEach((node, index) => {
    const icon = node.querySelector("i")?.outerHTML || "";
    node.innerHTML = `${icon} ${copy.promises[index]}`;
  });

  const miniStats = document.querySelectorAll(".mini-stat span");
  if (miniStats[0]) miniStats[0].innerHTML = `${copy.rewards}<b>2,450 pts</b>`;
  if (miniStats[1]) miniStats[1].innerHTML = `${copy.secure}<b>${copy.protection}</b>`;

  setText(".connection-card span", copy.instinctLabel);
  setText(".connection-card strong", copy.instinctTitle);
  setText(".connection-card small", copy.instinctText);

  const assistantBubble = document.querySelector(".assistant-bubble");
  if (assistantBubble) {
    const paragraphs = assistantBubble.querySelectorAll("p");
    if (paragraphs[0]) paragraphs[0].textContent = copy.assistantOpening1;
    if (paragraphs[1]) paragraphs[1].textContent = copy.assistantOpening2;
  }
  setText(".user-bubble p", copy.userOpening);

  document.querySelectorAll(".care-plan article").forEach((article, index) => {
    const row = copy.care[index];
    if (!row) return;
    article.querySelector("b").textContent = row[0];
    article.querySelector("span").textContent = row[1];
  });

  document.querySelectorAll(".mood-row span").forEach((node, index) => {
    const icon = node.querySelector("i")?.outerHTML || "";
    node.innerHTML = `${icon} ${copy.moods[index]}`;
  });

  renderQuickReplies();

  setText(".products-card .section-head h2", copy.productsHeading);
  setText(".products-card .section-head button", copy.viewAll);

  document.querySelectorAll(".action-row button").forEach((button, index) => {
    labelButton(button, copy.actions[index]);
  });

  setText("#composerCoach span", copy.coach);
  messageInput.placeholder = copy.placeholder;
  renderSuggestionChips();

  setText(".twin-banner h2", copy.twinTitle);
  setText(".twin-banner p", copy.twinText);
  setText(".twin-banner button", copy.twinButton);

  document.querySelectorAll(".feature-ribbon article").forEach((article, index) => {
    const row = copy.features[index];
    if (!row) return;
    article.querySelector("b").textContent = row[0];
    article.querySelector("span").textContent = row[1];
  });

  setText(".concierge-card h2", copy.conciergeTitle);
  setText("#liveStatusText", copy.conciergeText);
  setText(".cart-head button", copy.edit);
  setText(".totals div:nth-child(1) span", copy.subtotal);
  setText(".totals div:nth-child(2) span", copy.delivery);
  setText(".totals div:nth-child(3) span", copy.discount);
  setText(".grand-total span", copy.total);
  labelButton(document.querySelector(".checkout-btn"), copy.checkout);
  setHTML(".saving-card h3", `<i class="bi bi-graph-down-arrow"></i> ${copy.saving}`);
  setText(".saving-card button", copy.details);
  setText(".trust-card h3", copy.trustTitle);
  document.querySelectorAll(".trust-grid span").forEach((node, index) => {
    const icon = node.querySelector("i")?.outerHTML || "";
    node.innerHTML = `${icon} ${copy.trust[index]}`;
  });
  setText(".insights-card .section-head h2", copy.insights);
  setText(".insight-grid article:first-child b", copy.bestTime);
  setText(".calendar-mini span", copy.inDays);
  setText(".insight-grid article:first-child small", copy.saveUp);
  setText(".insight-grid article:nth-child(2) b", copy.priceAlert);
  setHTML(".insight-grid article:nth-child(2) p", `Sony WH-1000XM5<br><small>${copy.drops}</small>`);
  setText(".insight-grid article:nth-child(2) button", copy.watch);

  setText(".profile-card h3", copy.profileTitle);
  setText(".profile-top p", copy.profileSub);
  document.querySelectorAll(".profile-memory div").forEach((node, index) => {
    const row = copy.memory[index];
    if (!row) return;
    node.querySelector("span").textContent = row[0];
    node.querySelector("b").textContent = row[1];
  });
  document.querySelectorAll(".profile-tags span").forEach((node, index) => {
    node.textContent = copy.profileTags[index] || node.textContent;
  });
  setText(".mission-card h3", copy.missionTitle);
  setText(".mission-card p", copy.missionText);
  document.querySelectorAll(".mission-list li").forEach((node, index) => {
    const icon = node.querySelector("i")?.outerHTML || "";
    node.innerHTML = `${icon} ${copy.missionList[index]}`;
  });
  setText(".recent-card .section-head h2", copy.recent);
  setText(".recent-card .section-head button", copy.viewAll);

  languageToggle.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.lang === currentLang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-label", languageNames[button.dataset.lang]);
    button.textContent = button.dataset.lang === "si" ? "සිං" : button.dataset.lang === "ta" ? "தமிழ்" : "EN";
  });

  applyTheme(currentTheme);
  setMayaPresence("idle", MAYA_STATUS_TEXT.idle, pickMayaMessage("idle"));
  repairVisibleEncodingText();
  renderProducts(displayedProducts);
  renderCart();
  updateSlider();
}

function money(value) {
  return `Rs. ${value.toLocaleString("en-LK")}`;
}

function renderQuickReplies(actions = null) {
  if (!quickReplies) return;

  if (Array.isArray(actions) && actions.length) {
    quickReplies.innerHTML = actions.map((action) => {
      const label = typeof action === "string" ? action : action.label || action.text || action.title || "";
      return label ? `<button data-api-action="${label}"><i class="bi bi-reply"></i> ${label}</button>` : "";
    }).join("");
    return;
  }

  const quickIconMap = {
    perfect: "bi-check2-circle",
    cake: "bi-cake2",
    premium: "bi-stars",
    card: "bi-envelope-heart",
    note: "bi-pen"
  };

  quickReplies.innerHTML = Object.keys(t().quick).map((intent) => `
    <button data-intent="${intent}"><i class="bi ${quickIconMap[intent] || "bi-chat-heart"}"></i> ${t().quick[intent]}</button>
  `).join("");
  quickReplies.scrollLeft = 0;
}

function renderSuggestionChips() {
  const chips = document.querySelector(".suggestion-chips");
  if (!chips) return;

  const icons = ["bi-gift", "bi-cake2", "bi-heart", "bi-stars"];
  chips.innerHTML = REQUIRED_SUGGESTION_CHIPS.map((label, index) => `
    <button data-chip-message="${label}"><i class="bi ${icons[index] || "bi-chat"}"></i> ${label}</button>
  `).join("");
  chips.scrollLeft = 0;
}

function renderProductSkeletons(count = 4) {
  displayedProducts = [];
  setMayaPresence("thinking", MAYA_STATUS_TEXT.value, "Let me keep this within your budget.");
  productTrack.innerHTML = Array.from({ length: count }).map(() => `
    <article class="product-card product-skeleton" aria-hidden="true">
      <div class="skeleton-image"></div>
      <div class="product-info">
        <span class="skeleton-line short"></span>
        <span class="skeleton-line title"></span>
        <span class="skeleton-line"></span>
        <span class="skeleton-line tiny"></span>
        <div class="skeleton-actions">
          <span></span><span></span><span></span>
        </div>
      </div>
    </article>
  `).join("");
  updateSlider();
}

function productKey(product) {
  const item = getProductDisplay(product || {});
  return String(item.id || item.url || item.title || "").toLowerCase();
}

function mergeLiveProducts(existing = [], incoming = []) {
  const seen = new Set();
  const merged = [];

  [...existing, ...incoming].forEach((product) => {
    if (!product || typeof product !== "object") return;
    const key = productKey(product);
    if (!key || seen.has(key)) return;
    seen.add(key);
    merged.push(product);
  });

  return merged;
}

function productCardMarkup(product) {
  const item = getProductDisplay(product);
  const safeImage = fallbackImageForProduct(item);
  const listingBadge = String(item.source || "").toLowerCase() === "kapruka"
    ? "Kapruka Listing Verified"
    : item.safeBadge;

  return `
    <article class="product-card" data-product-id="${escapeHtml(item.id)}">
      <div class="product-image-wrap">
        <span class="product-badge value-score"><i class="bi bi-award"></i> ${escapeHtml(item.valueLabel || "Excellent Match")}</span>
        <span class="safe-badge"><i class="bi bi-shield-check"></i> ${escapeHtml(listingBadge)}</span>
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" onerror="this.onerror=null;this.src='${safeImage}'">
      </div>
      <div class="product-info">
        <small>${escapeHtml(item.category)}</small>
        <h3>${escapeHtml(item.title)}</h3>
        <div class="rating-line">
          ${ratingOrTrustMarkup(item)}
          <span>${hasLiveRating(item.rating) ? escapeHtml(item.source) : "Verified source"}</span>
        </div>
        <div class="fit-note"><i class="bi bi-heart-fill"></i>${escapeHtml(item.reason)}</div>
        <div class="price-line">
          <b>${money(item.price)}</b>
        </div>
        <div class="product-actions">
          <button class="add-btn" data-add="${escapeHtml(item.id)}"><i class="bi bi-plus"></i> ${t().add}</button>
          <a class="studio-mini-btn" href="${escapeHtml(giftStudioUrl(product))}"><i class="bi bi-palette"></i> Design</a>
          <button class="ghost-btn" data-view="${escapeHtml(item.id)}"><i class="bi bi-eye"></i> View</button>
          <button class="ghost-btn" data-compare="${escapeHtml(item.id)}"><i class="bi bi-arrow-left-right"></i> Compare</button>
        </div>
      </div>
    </article>
  `;
}

function updateLiveCatalogBar() {
  if (!liveCatalogBar || !productResultMeta || !loadMoreProductsBtn) return;

  if (!displayedProducts.length) {
    liveCatalogBar.hidden = true;
    return;
  }

  liveCatalogBar.hidden = false;
  const count = displayedProducts.length;
  productResultMeta.textContent = productSearchState.hasMore
    ? `Showing ${count} live Kapruka products. More matches are available.`
    : `Showing ${count} live Kapruka products.`;

  loadMoreProductsBtn.hidden = !productSearchState.hasMore;
  loadMoreProductsBtn.disabled = productSearchState.loadingMore;
  loadMoreProductsBtn.innerHTML = productSearchState.loadingMore
    ? `<i class="bi bi-hourglass-split"></i> Loading live products...`
    : `<i class="bi bi-arrow-down-circle"></i> Load more live Kapruka products`;
}

function renderProducts(productList = [], options = {}) {
  const settings = typeof options === "boolean" ? { reveal: options } : options;
  const hasApiProducts = Array.isArray(productList) && productList.length > 0;
  const pagination = settings.pagination && typeof settings.pagination === "object" ? settings.pagination : null;

  if (pagination) {
    productSearchState.nextOffset = Number(pagination.next_offset ?? pagination.nextOffset ?? productSearchState.nextOffset) || 0;
    productSearchState.nextCursor = pagination.next_cursor ?? pagination.nextCursor ?? null;
    productSearchState.hasMore = Boolean(pagination.has_more ?? pagination.hasMore);
    productSearchState.totalHint = pagination.total_hint || pagination.totalHint || null;
  } else if (!settings.append) {
    productSearchState.hasMore = false;
    productSearchState.nextOffset = 0;
    productSearchState.nextCursor = null;
    productSearchState.totalHint = null;
  }

  displayedProducts = hasApiProducts
    ? (settings.append ? mergeLiveProducts(displayedProducts, productList) : productList)
    : (settings.append ? displayedProducts : []);

  if (!settings.append) {
    slideIndex = 0;
    productsGridMode = false;
  }

  if (!displayedProducts.length) {
    setMayaPresence("concerned", MAYA_STATUS_TEXT.thinking, "Iâ€™ll try a different way to find something lovely.", { resetAfter: 3600 });
    productTrack.innerHTML = `
      <article class="product-empty-state">
        <i class="bi bi-search-heart"></i>
        <h3>No live Kapruka products found.</h3>
        <p>Try a different product name, budget, or category. Maya will only show live Kapruka results here.</p>
      </article>
    `;
    updateLiveCatalogBar();
    updateSlider();
    return;
  }

  productTrack.innerHTML = displayedProducts.map(productCardMarkup).join("");

  if (settings.reveal) {
    document.querySelector(".products-card")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  setMayaPresence("happy", MAYA_STATUS_TEXT.thinking, "Hmm, this one feels more thoughtful.", { resetAfter: 3200 });
  updateLiveCatalogBar();
  updateSlider();
  refreshProductSafety(displayedProducts);
  refreshFuturePredictor();
}

function getCartItemDisplay(item) {
  const quantity = Number(item.quantity ?? item.qty ?? 1);
  const display = getProductDisplay(item);
  return {
    ...display,
    id: item.id || display.id,
    title: item.name || item.title || display.title,
    image: item.image || display.image,
    price: Number(item.price) || 0,
    quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
    customized: Boolean(item.customized),
    designId: item.design_id || item.designId || "",
    productType: item.product_type || item.productType || "",
    editUrl: item.edit_url || item.editUrl || ""
  };
}

function studioProductType(product) {
  const item = getProductDisplay(product || {});
  const text = `${item.title} ${item.category} ${item.description}`.toLowerCase();

  if (text.includes("cake")) return "cake";
  if (text.includes("mug") || text.includes("cup")) return "mug";
  if (text.includes("card") || text.includes("greeting")) return "card";
  if (text.includes("frame") || text.includes("photo")) return "frame";
  if (text.includes("t-shirt") || text.includes("tshirt") || text.includes("shirt")) return "tshirt";
  if (text.includes("portrait") || text.includes("print")) return "frame";
  if (text.includes("gift") || text.includes("hamper") || text.includes("flower") || text.includes("bouquet")) return "card";

  return "mug";
}

function giftStudioUrl(product) {
  const item = getProductDisplay(product || {});
  const params = new URLSearchParams({
    product: studioProductType(product) || "card",
    title: item.title,
    price: String(item.price || 0),
    source_id: item.id || "",
    source_url: item.url || ""
  });

  if (item.image) params.set("image", item.image);
  return `gift-studio.php?${params.toString()}`;
}

function cartCompatibilitySignature(cartItemsList) {
  return (cartItemsList || []).map((item) => {
    const display = getCartItemDisplay(item);
    return `${display.id}:${display.quantity}`;
  }).sort().join("|");
}

function renderCompatibilityCard(result = null, loading = false) {
  if (!compatibilityCard || !compatibilityScore || !compatibilityMessage || !compatibilitySuggestions) return;

  if (!cart.length) {
    compatibilityCard.hidden = true;
    compatibilityCard.classList.remove("loading", "warning", "strong");
    return;
  }

  compatibilityCard.hidden = false;
  compatibilityCard.classList.toggle("loading", loading);

  if (loading || !result) {
    compatibilityCard.classList.remove("warning", "strong");
    compatibilityScore.textContent = "Checking...";
    compatibilityMessage.textContent = "Maya is checking if these gifts work well together.";
    compatibilitySuggestions.innerHTML = "";
    return;
  }

  const score = Number(result.score || 0);
  compatibilityScore.textContent = `Bundle Match: ${Math.round(score)}%`;
  compatibilityMessage.textContent = result.message || "Maya checked this gift bundle.";
  compatibilityCard.classList.toggle("strong", score >= 85);
  compatibilityCard.classList.toggle("warning", score < 70 || result.compatible === false);

  const suggestions = Array.isArray(result.suggestions) ? result.suggestions : [];
  compatibilitySuggestions.innerHTML = suggestions.length
    ? suggestions.map((suggestion) => `<span>${escapeHtml(suggestion)}</span>`).join("")
    : `<span>Looks thoughtful</span>`;
}

async function refreshCartCompatibility(force = false) {
  if (!window.KaprukaAPI?.checkCompatibility) return;

  const signature = cartCompatibilitySignature(cart);
  if (!cart.length) {
    lastCompatibilitySignature = "";
    renderCompatibilityCard();
    return;
  }

  if (!force && signature === lastCompatibilitySignature) return;
  lastCompatibilitySignature = signature;
  renderCompatibilityCard(null, true);

  const response = await window.KaprukaAPI.checkCompatibility(cart);
  if (response?.success) {
    renderCompatibilityCard(response);
    return;
  }

  renderCompatibilityCard({
    compatible: false,
    score: 0,
    message: "Maya could not check this bundle right now.",
    suggestions: ["Try again in a moment"]
  });
}

function futurePredictorSignature() {
  const cartPart = (cart || []).map((item) => {
    const display = getCartItemDisplay(item);
    return `${display.id}:${display.quantity}`;
  }).sort().join("|");
  const productsPart = displayedProducts.slice(0, 3).map((product) => {
    const display = getProductDisplay(product);
    return display.id || display.title;
  }).join("|");
  return `${cartPart}::${productsPart}::${currentLang}`;
}

function futurePredictorContext() {
  const visible = displayedProducts.slice(0, 4).map((product) => {
    const display = getProductDisplay(product);
    return {
      name: display.title,
      category: display.category,
      price: display.price
    };
  });

  return {
    language: currentLang,
    cart_total: cartSummary?.total || 0,
    visible_products: visible,
    assistant: window.APP_CONFIG?.assistantName || "Maya"
  };
}

function renderFuturePredictions(predictions = [], loading = false) {
  if (!futurePredictorCard || !futurePredictionList) return;
  futurePredictorCard.classList.toggle("loading", loading);

  if (loading) {
    futurePredictionList.innerHTML = `
      <article class="future-loading">
        <span class="delivery-spinner"></span>
        <div>
          <b>Maya is thinking ahead...</b>
          <p>Checking what this shopping moment usually needs next.</p>
        </div>
      </article>
    `;
    return;
  }

  const rows = Array.isArray(predictions) ? predictions : [];
  futurePredictionList.innerHTML = rows.map((prediction) => `
    <article>
      <span class="future-icon"><i class="bi bi-stars"></i></span>
      <div>
        <b>${escapeHtml(prediction.title || "Maya has a next thought")}</b>
        <p>${escapeHtml(prediction.reason || "This may help complete the shopping moment.")}</p>
      </div>
      ${prediction.action ? `<button type="button" data-future-action="${escapeHtml(prediction.action)}">${escapeHtml(prediction.action)}</button>` : ""}
    </article>
  `).join("");
}

async function refreshFuturePredictor(force = false) {
  if (!window.KaprukaAPI?.futurePredictor) {
    return;
  }
  const signature = futurePredictorSignature();
  if (!force && signature === lastFutureSignature) return;
  lastFutureSignature = signature;

  renderFuturePredictions([], true);
  const requestId = ++futureRequestId;
  const response = await window.KaprukaAPI.futurePredictor(futurePredictorContext(), cart);
  if (requestId !== futureRequestId) return;
  if (response?.success) {
    renderFuturePredictions(response.predictions || []);
    return;
  }

  renderFuturePredictions([
    {
      title: "Maya needs a moment",
      reason: "The future predictor could not refresh right now.",
      action: "Refresh"
    }
  ]);
}

function budgetAdvisorSignature() {
  return `${Number(cartSummary?.total || 0)}::${Number(cartSummary?.item_count || 0)}::${currentLang}`;
}

function inferBudgetOccasion() {
  const source = [
    ...cart.map((item) => `${item.name || ""} ${item.category || ""}`),
    ...displayedProducts.slice(0, 3).map((product) => {
      const display = getProductDisplay(product);
      return `${display.title} ${display.category}`;
    })
  ].join(" ").toLowerCase();

  if (source.includes("wedding")) return "wedding";
  if (source.includes("anniversary")) return "anniversary";
  if (source.includes("baby")) return "new baby";
  if (source.includes("corporate")) return "corporate gift";
  if (source.includes("birthday") || source.includes("cake")) return "birthday";
  return "gift";
}

function renderBudgetAdvisor(response = null, loading = false) {
  if (!budgetAdvisorCard || !budgetAdvisorStatus || !budgetProgressFill || !budgetAdvisorMessage) return;
  budgetAdvisorCard.classList.remove("over-budget", "near-limit", "under-budget", "loading");
  budgetAdvisorCard.classList.toggle("loading", loading);

  if (loading || !response) {
    budgetAdvisorStatus.textContent = "Checking";
    budgetProgressFill.style.width = "0%";
    budgetAdvisorMessage.textContent = "Maya is checking your cart against the comfort budget.";
    if (Number(cartSummary?.item_count || 0)) {
      setMayaPresence("thinking", MAYA_STATUS_TEXT.value, "Let me keep this within your budget.");
    }
    return;
  }

  const budget = Number(response.budget || 10000);
  const total = Number(response.cart_total || cartSummary?.total || 0);
  const progress = budget > 0 ? Math.min(130, Math.round((total / budget) * 100)) : 0;
  const status = response.status || "under_budget";
  const label = status === "over_budget" ? "Over budget" : status === "near_limit" ? "Near limit" : "Within budget";

  budgetAdvisorCard.classList.add(status.replace("_", "-"));
  budgetAdvisorStatus.textContent = label;
  budgetProgressFill.style.width = `${Math.min(100, progress)}%`;
  budgetAdvisorMessage.textContent = response.message || "Maya checked your budget comfort.";
  budgetReduceBtn?.classList.toggle("d-none", status !== "over_budget");

  if (Number(cartSummary?.item_count || 0) && status === "over_budget") {
    setMayaPresence("concerned", MAYA_STATUS_TEXT.value, "Let me keep this within your budget.", { resetAfter: 3600 });
  }
}

async function refreshBudgetAdvisor(force = false) {
  if (!window.KaprukaAPI?.budgetAdvisor) return;

  const signature = budgetAdvisorSignature();
  if (!force && signature === lastBudgetAdvisorSignature) return;
  lastBudgetAdvisorSignature = signature;

  const budget = Number(shoppingMemoryState.memory?.preferred_budget_max || 10000);
  const cartTotal = Number(cartSummary?.total || 0);
  renderBudgetAdvisor(null, true);
  const requestId = ++budgetAdvisorRequestId;
  const response = await window.KaprukaAPI.budgetAdvisor({
    budget,
    cart_total: cartTotal,
    occasion: inferBudgetOccasion()
  });

  if (requestId !== budgetAdvisorRequestId) return;
  if (response?.success) {
    renderBudgetAdvisor(response);
  } else {
    renderBudgetAdvisor({
      success: true,
      status: "under_budget",
      budget,
      cart_total: cartTotal,
      message: "Maya could not check budget right now, but your cart is still visible.",
      suggestions: []
    });
  }
}

function calculateLocalCartSummary(cartItemsList) {
  const subtotal = cartItemsList.reduce((sum, item) => {
    const display = getCartItemDisplay(item);
    return sum + display.price * display.quantity;
  }, 0);
  const itemCount = cartItemsList.reduce((sum, item) => sum + getCartItemDisplay(item).quantity, 0);
  const delivery = itemCount ? 850 : 0;
  const discount = 0;
  return {
    subtotal,
    delivery,
    discount,
    total: subtotal + delivery - discount,
    item_count: itemCount
  };
}

function renderCart(nextCart = cart, summary = cartSummary) {
  cart = Array.isArray(nextCart) ? nextCart : [];
  cartSummary = summary || calculateLocalCartSummary(cart);
  const visibleItemCount = Number(cartSummary.item_count || 0);
  const hasCartItems = visibleItemCount > 0;

  document.body.classList.toggle("cart-empty", !hasCartItems);
  document.body.classList.toggle("cart-has-items", hasCartItems);

  if (!cart.length) {
    cartItems.innerHTML = `
      <article class="cart-empty-state">
        <i class="bi bi-bag-heart"></i>
        <p>Maya is ready to help you build the perfect cart.</p>
      </article>
    `;
  } else {
    cartItems.innerHTML = cart.map((item) => {
      const display = getCartItemDisplay(item);
      return `
        <article class="cart-item cart-item-live">
          <img src="${escapeHtml(display.image)}" alt="${escapeHtml(display.title)}">
          <div>
            <h3>${escapeHtml(display.title)}</h3>
            <b>${money(display.price)}</b>
            ${display.customized ? `<span class="custom-badge"><i class="bi bi-palette"></i> Customized</span>` : ""}
            ${display.editUrl ? `<a class="edit-design-link" href="${escapeHtml(display.editUrl)}"><i class="bi bi-pencil-square"></i> Edit design</a>` : ""}
            ${display.customized ? `<button class="duplicate-design-link" type="button" data-cart-action="increase" data-product-id="${escapeHtml(display.id)}"><i class="bi bi-files"></i> Duplicate</button>` : ""}
          </div>
          <div class="qty" aria-label="${escapeHtml(display.title)} quantity">
            <button data-cart-action="decrease" data-product-id="${escapeHtml(display.id)}" aria-label="Decrease ${escapeHtml(display.title)}">-</button>
            <span>${display.quantity}</span>
            <button data-cart-action="increase" data-product-id="${escapeHtml(display.id)}" aria-label="Increase ${escapeHtml(display.title)}">+</button>
          </div>
          <button class="delete-btn" data-cart-action="remove" data-product-id="${escapeHtml(display.id)}" aria-label="Remove ${escapeHtml(display.title)}"><i class="bi bi-trash"></i></button>
        </article>
      `;
    }).join("");
  }

  const subtotal = Number(cartSummary.subtotal || 0);
  const delivery = Number(cartSummary.delivery || 0);
  const discount = Number(cartSummary.discount || 0);
  const total = Number(cartSummary.total || 0);
  const itemCount = visibleItemCount;

  subtotalEl.textContent = money(subtotal);
  deliveryEl.textContent = money(delivery);
  discountEl.textContent = `- ${money(discount)}`;
  totalEl.textContent = money(total);

  const cartPill = document.getElementById("mobileCartBtn");
  const cartPillLabel = cartPill?.querySelector("span");
  if (cartPillLabel) {
    cartPillLabel.innerHTML = `${t().cartPill} (${itemCount})<b>${money(total)}</b>`;
  }
  const cartCount = document.querySelector(".cart-head h2 span");
  if (cartCount) cartCount.textContent = `(${itemCount} ${t().items})`;
  document.querySelectorAll('.nav-link[href="#cartItems"] b').forEach((badge) => {
    badge.textContent = String(itemCount);
    badge.hidden = !hasCartItems;
  });

  refreshCartCompatibility();
  refreshFuturePredictor();
  refreshBudgetAdvisor();
}

function updateSlider() {
  const productsCard = productTrack?.closest(".products-card");
  productsCard?.classList.toggle("products-grid-mode", productsGridMode);
  if (viewAllProductsBtn) viewAllProductsBtn.textContent = productsGridMode ? "Show slider" : t().viewAll;

  if (productsGridMode) {
    productTrack.parentElement?.scrollTo({ left: 0, behavior: "auto" });
    document.getElementById("prevProducts")?.toggleAttribute("disabled", true);
    document.getElementById("nextProducts")?.toggleAttribute("disabled", true);
    return;
  }

  const visible = window.innerWidth <= 560 ? 1 : window.innerWidth <= 880 ? 2 : window.innerWidth <= 1390 ? 3 : 4;
  const maxIndex = Math.max(0, displayedProducts.length - visible);
  slideIndex = Math.min(slideIndex, maxIndex);
  const cardWidth = productTrack.children[0]?.getBoundingClientRect().width || 0;
  const gap = 18;
  const target = slideIndex * (cardWidth + gap);
  productTrack.parentElement?.scrollTo({ left: target, behavior: "smooth" });

  const prev = document.getElementById("prevProducts");
  const next = document.getElementById("nextProducts");
  prev?.toggleAttribute("disabled", maxIndex === 0 || slideIndex === 0);
  next?.toggleAttribute("disabled", maxIndex === 0 || slideIndex >= maxIndex);
}

function showToast(message) {
  if (!appToast) return;
  appToast.querySelector(".toast-body").textContent = message;
  const toast = bootstrap.Toast.getOrCreateInstance(appToast, { delay: 2200 });
  toast.show();
}

function fakeAuthNameFromValue(value = "") {
  const cleaned = String(value || "").trim();
  if (!cleaned) return "Zaeem";
  const base = cleaned.includes("@") ? cleaned.split("@")[0] : cleaned;
  return base
    .replace(/[._-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase()) || "Zaeem";
}

function getFakeAuthUser() {
  try {
    return JSON.parse(localStorage.getItem(FAKE_AUTH_KEY) || "null");
  } catch (error) {
    return null;
  }
}

function setFakeAuthMode(mode = "login") {
  const isSignup = mode === "signup";
  authModalTitle && (authModalTitle.textContent = isSignup ? "Create your account" : "Welcome back");
  fakeLoginForm?.classList.toggle("d-none", isSignup);
  fakeSignupForm?.classList.toggle("d-none", !isSignup);
  document.querySelectorAll("[data-auth-tab]").forEach((button) => {
    button.classList.toggle("active", button.dataset.authTab === mode);
  });
  if (authMessage) {
    authMessage.textContent = isSignup
      ? "Demo only. This creates a fake local account."
      : "Demo only. Any email/mobile and password will work.";
    authMessage.className = "auth-note";
  }
}

function openFakeAuth(mode = "login") {
  if (!authModalEl) return;
  setFakeAuthMode(mode);
  bootstrap.Modal.getOrCreateInstance(authModalEl).show();
}

function applyFakeAuthState(user = getFakeAuthUser()) {
  const name = user?.name || "Zaeem";
  const isSignedIn = Boolean(user);
  document.body.classList.toggle("fake-signed-in", isSignedIn);

  const helloLine = document.querySelector(".hello-line");
  if (helloLine) {
    helloLine.innerHTML = `Hi ${escapeHtml(name)}! <small><i></i> ${isSignedIn ? "Signed in" : "Online"}</small>`;
  }

  document.querySelectorAll(".sidebar-user-card strong").forEach((node) => {
    node.textContent = name;
  });
  document.querySelectorAll(".sidebar-user-card span").forEach((node) => {
    node.textContent = isSignedIn ? "Signed in Member" : "Premium Member";
  });
  document.querySelectorAll(".sidebar-user-card small").forEach((node) => {
    node.textContent = isSignedIn ? "Fake demo account" : "12,540 Points";
  });

  if (authControls) {
    authControls.innerHTML = isSignedIn
      ? `
        <button class="auth-account-btn" type="button" data-auth-open="login">
          <i class="bi bi-person-check"></i><span>${escapeHtml(name)}</span>
        </button>
        <button class="auth-btn auth-logout-btn" type="button" data-auth-logout>
          <i class="bi bi-box-arrow-right"></i><span>Logout</span>
        </button>
      `
      : `
        <button class="auth-btn auth-login-btn" type="button" data-auth-open="login"><i class="bi bi-person"></i><span>Login</span></button>
        <button class="auth-btn auth-signup-btn" type="button" data-auth-open="signup"><i class="bi bi-person-plus"></i><span>Sign up</span></button>
      `;
  }
}

function completeFakeAuth(user, message) {
  localStorage.setItem(FAKE_AUTH_KEY, JSON.stringify(user));
  applyFakeAuthState(user);
  bootstrap.Modal.getOrCreateInstance(authModalEl).hide();
  showToast(message);
  addChatBubble(`You are signed in as ${user.name}. I will personalize this demo for you.`, "assistant");
}

async function addToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const normalized = getProductDisplay(product);
  const payload = {
    id: normalized.id,
    name: normalized.title,
    price: normalized.price,
    currency: "LKR",
    image: normalized.image,
    category: normalized.category,
    url: normalized.url,
    value_score: Number(String(normalized.valueScore).replace(/[^\d.]/g, "")) || 0
  };

  const response = await window.KaprukaAPI?.cartAction?.("add", payload, 1);
  if (response?.success) {
    renderCart(response.cart, response.summary);
    setMayaPresence("happy", MAYA_STATUS_TEXT.thinking, "Iâ€™d pick this if itâ€™s for Amma.", { resetAfter: 3600 });
    updateShoppingMemory({
      favorite_categories: [normalized.category],
      last_products: [normalized.title],
      preferred_budget_max: normalized.price,
      language_preference: currentLang
    });
    addChatBubble("Perfect choice. I added it to your cart.", "assistant");
    showToast(`${normalized.title} added to cart`);
  } else {
    showToast("I could not update the cart. Please try again.");
  }

  if (liveStatusText) {
    liveStatusText.textContent = `${normalized.title} ${t().productStatus}`;
  }
}

async function addEntireSetup(bundleIndex) {
  const bundle = setupBundles[Number(bundleIndex)];
  if (!bundle || !Array.isArray(bundle.items) || !bundle.items.length) return;

  let latestResponse = null;
  const button = setupGrid?.querySelector(`[data-add-setup="${selectorEscape(bundleIndex)}"]`);
  if (button) {
    button.disabled = true;
    button.innerHTML = `<i class="bi bi-hourglass-split"></i> Adding...`;
  }

  for (const product of bundle.items) {
    const normalized = getProductDisplay(product);
    const payload = {
      id: normalized.id,
      name: normalized.title,
      price: normalized.price,
      currency: "LKR",
      image: normalized.image,
      category: normalized.category,
      url: normalized.url,
      value_score: Number(String(normalized.valueScore).replace(/[^\d.]/g, "")) || 0
    };
    latestResponse = await window.KaprukaAPI?.cartAction?.("add", payload, 1);
  }

  if (latestResponse?.success) {
    renderCart(latestResponse.cart, latestResponse.summary);
    addChatBubble(`Beautiful choice. I added the full ${bundle.name || "setup"} to your cart.`, "assistant");
    showToast("Entire setup added to cart");
    updateShoppingMemory({
      favorite_categories: bundle.items.map((item) => getProductDisplay(item).category).filter(Boolean),
      last_products: bundle.items.map((item) => getProductDisplay(item).title).filter(Boolean).slice(0, 4),
      preferred_budget_max: Number(bundle.total || 0),
      language_preference: currentLang
    });
  } else {
    showToast("I could not add the full setup. Please try again.");
  }

  if (button) {
    button.disabled = false;
    button.innerHTML = `<i class="bi bi-bag-plus"></i> Add Entire Setup`;
  }
}

function showProductDetails(productId) {
  const product = getProductById(productId);
  if (!product || !productDetailBody || !productDetailTitle) return;

  const item = getProductDisplay(product);
  setMayaPresence("happy", MAYA_STATUS_TEXT.thinking, "Hmm, this one feels more thoughtful.", { resetAfter: 3200 });
  const socialProof = item.socialProof && typeof item.socialProof === "object" ? item.socialProof : null;
  const socialSignals = Array.isArray(socialProof?.signals) ? socialProof.signals : [];
  const socialSignalList = socialSignals.length
    ? socialSignals.map((signal) => `<li>${escapeHtml(signal)}</li>`).join("")
    : "";
  const socialConfidence = Number(socialProof?.confidence || 0);
  const warnings = item.safetyWarnings.length
    ? item.safetyWarnings.map((warning) => `<li>${escapeHtml(warning)}</li>`).join("")
    : "";
  productDetailTitle.textContent = item.title;
  productDetailBody.innerHTML = `
    <div class="product-detail-grid">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" onerror="this.onerror=null;this.src='${fallbackImageForProduct(item)}'">
      <div class="product-detail-copy">
        <div class="detail-badges">
          <span><i class="bi bi-award"></i> AI Value ${valueScoreLabel(item.valueScore)}</span>
          <span><i class="bi bi-shield-check"></i> ${escapeHtml(item.safeBadge)}</span>
        </div>
        <div class="safety-panel" data-safety-panel="${escapeHtml(item.id)}">
          <strong><i class="bi bi-shield-lock"></i> Scam Detector Score: ${safetyScoreLabel(item.safetyScore)}</strong>
          ${warnings ? `<ul>${warnings}</ul>` : `<p>${item.safetyScore === null || item.safetyScore === undefined ? "Maya is checking this Kapruka listing now." : "This product looks safe to buy through Kapruka."}</p>`}
        </div>
        <div class="social-proof-panel" data-social-proof-panel="${escapeHtml(item.id)}">
          <strong><i class="bi bi-people-fill"></i> Social Proof Intelligence ${socialConfidence ? `${Math.round(socialConfidence)}%` : ""}</strong>
          ${socialSignalList ? `<ul>${socialSignalList}</ul><p>${escapeHtml(socialProof.message || "This looks like a trusted gift choice.")}</p>` : `<p>Maya is reading rating, gift fit, value, and Kapruka trust signals.</p>`}
        </div>
        <p class="detail-category">${escapeHtml(item.category)}</p>
        <h3>${money(item.price)}</h3>
        <p>${escapeHtml(item.description)}</p>
        <div class="fit-note"><i class="bi bi-heart-fill"></i>${escapeHtml(item.reason)}</div>
        <div class="detail-actions">
          <button class="add-btn" data-modal-add="${escapeHtml(item.id)}"><i class="bi bi-plus"></i> ${t().add}</button>
          ${studioProductType(product) ? `<a class="studio-customize-btn" href="${escapeHtml(giftStudioUrl(product))}"><i class="bi bi-magic"></i> Customize with Maya</a>` : ""}
          ${item.url ? `<a class="ghost-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Kapruka</a>` : ""}
        </div>
      </div>
    </div>
  `;

  bootstrap.Modal.getOrCreateInstance(document.getElementById("productDetailModal")).show();
  ensureProductSafety(product).then((result) => {
    if (!result?.success) return;
    updateProductSafetyBadge(product);

    const updated = getProductDisplay(product);
    const panel = productDetailBody.querySelector(`[data-safety-panel="${selectorEscape(updated.id)}"]`);
    if (!panel) return;

    const updatedWarnings = updated.safetyWarnings.length
      ? `<ul>${updated.safetyWarnings.map((warning) => `<li>${escapeHtml(warning)}</li>`).join("")}</ul>`
      : "<p>This product looks safe to buy through Kapruka.</p>";
    panel.innerHTML = `
      <strong><i class="bi bi-shield-lock"></i> Scam Detector Score: ${safetyScoreLabel(updated.safetyScore)}</strong>
      ${updatedWarnings}
    `;
    panel.classList.toggle("warning", updated.safeBadge !== "Verified Safe");
  });

  ensureProductSocialProof(product).then((result) => {
    if (!result?.success) return;

    const updated = getProductDisplay(product);
    const panel = productDetailBody.querySelector(`[data-social-proof-panel="${selectorEscape(updated.id)}"]`);
    if (!panel) return;

    const signals = Array.isArray(result.signals) ? result.signals : [];
    panel.innerHTML = `
      <strong><i class="bi bi-people-fill"></i> Social Proof Intelligence ${Math.round(Number(result.confidence) || 0)}%</strong>
      ${signals.length ? `<ul>${signals.map((signal) => `<li>${escapeHtml(signal)}</li>`).join("")}</ul>` : ""}
      <p>${escapeHtml(result.message || "This looks like a trusted Kapruka gift choice.")}</p>
    `;
  });
}

function renderComparisonTray() {
  if (!comparisonTray) return;
  if (!comparisonProducts.length) {
    comparisonTray.classList.remove("show");
    comparisonTray.innerHTML = "";
    return;
  }

  comparisonTray.classList.add("show");
  comparisonTray.innerHTML = `
    <div>
      <strong><i class="bi bi-arrow-left-right"></i> Compare</strong>
      <span>${comparisonProducts.length} item${comparisonProducts.length === 1 ? "" : "s"} selected</span>
    </div>
    <div class="compare-items">
      ${comparisonProducts.map((product) => {
        const item = getProductDisplay(product);
        return `<button type="button" data-view="${escapeHtml(item.id)}"><img src="${escapeHtml(item.image)}" alt=""> ${escapeHtml(item.title)}</button>`;
      }).join("")}
    </div>
    <button type="button" class="compare-open" data-open-compare><i class="bi bi-columns-gap"></i> Compare now</button>
    <button type="button" class="compare-clear" data-clear-compare><i class="bi bi-x-lg"></i></button>
  `;
}

function renderComparisonModal() {
  if (!comparisonModalBody || !comparisonModalTitle) return;

  const items = comparisonProducts.map(getProductDisplay);
  comparisonModalTitle.textContent = items.length > 1
    ? `Compare ${items.length} products`
    : "Compare products";

  if (!items.length) {
    comparisonModalBody.innerHTML = `
      <article class="comparison-empty">
        <i class="bi bi-columns-gap"></i>
        <h3>No products selected yet</h3>
        <p>Choose Compare on a product card and Maya will line up the details for you.</p>
      </article>
    `;
    return;
  }

  const bestValue = items.reduce((best, item) => Number(item.valueScore || 0) > Number(best.valueScore || 0) ? item : best, items[0]);
  const lowestPrice = items.reduce((best, item) => Number(item.price || 0) < Number(best.price || 0) ? item : best, items[0]);

  comparisonModalBody.innerHTML = `
    <section class="comparison-summary">
      <article>
        <span>Best value</span>
        <strong>${escapeHtml(bestValue.title)}</strong>
        <small>${valueScoreLabel(bestValue.valueScore)} match</small>
      </article>
      <article>
        <span>Lowest price</span>
        <strong>${escapeHtml(lowestPrice.title)}</strong>
        <small>${money(lowestPrice.price)}</small>
      </article>
      <article>
        <span>Maya's note</span>
        <strong>${items.length > 1 ? "Compare feeling + value" : "Add one more product"}</strong>
        <small>${items.length > 1 ? "Pick the gift that fits the person, not only the price." : "Select another item to see side-by-side differences."}</small>
      </article>
    </section>
    <div class="comparison-grid" style="--compare-count:${Math.max(1, items.length)}">
      ${items.map((item) => `
        <article class="comparison-product">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" onerror="this.onerror=null;this.src='${fallbackImageForProduct(item)}'">
          <div class="comparison-product-head">
            <small>${escapeHtml(item.category)}</small>
            <h3>${escapeHtml(item.title)}</h3>
          </div>
          <dl>
            <div><dt>Price</dt><dd>${money(item.price)}</dd></div>
            <div><dt>Rating</dt><dd>${ratingMarkup(item.rating, item.reviewCount)}</dd></div>
            <div><dt>AI Value</dt><dd>${escapeHtml(item.valueLabel)} ${valueScoreLabel(item.valueScore)}</dd></div>
            <div><dt>Safety</dt><dd><i class="bi bi-shield-check"></i> ${escapeHtml(item.safeBadge)}</dd></div>
            <div><dt>Source</dt><dd>${escapeHtml(item.source)}</dd></div>
          </dl>
          <p>${escapeHtml(item.reason)}</p>
          <div class="comparison-actions">
            <button type="button" class="add-btn" data-modal-add="${escapeHtml(item.id)}"><i class="bi bi-plus"></i> ${t().add}</button>
            <button type="button" class="ghost-btn" data-comparison-view="${escapeHtml(item.id)}"><i class="bi bi-eye"></i> View</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function openComparisonModal() {
  renderComparisonModal();
  if (comparisonModalEl && window.bootstrap?.Modal) {
    bootstrap.Modal.getOrCreateInstance(comparisonModalEl).show();
  }
}

function addToCompare(productId, openModal = true) {
  const product = getProductById(productId);
  if (!product) {
    showToast("I could not find that product to compare.");
    return;
  }
  const item = getProductDisplay(product);
  if (!comparisonProducts.some((entry) => getProductDisplay(entry).id === item.id)) {
    comparisonProducts = [...comparisonProducts, product].slice(-3);
  }
  renderComparisonTray();
  showToast(`${item.title} added to compare`);
  if (openModal) {
    openComparisonModal();
  }
}

function getChatThreadElement() {
  return document.getElementById("chatThread") || document.querySelector(".conversation");
}

function getFormattedChatTime(date = new Date()) {
  return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

function readChatHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CHAT_HISTORY_KEY) || "[]");
    return Array.isArray(parsed)
      ? parsed.filter((entry) => entry && typeof entry.text === "string" && ["user", "assistant"].includes(entry.type))
        .filter((entry) => !entry.text.includes("quick history test"))
        .filter((entry) => !entry.text.includes("I am here with you. Tell me who you are shopping for"))
      : [];
  } catch (error) {
    return [];
  }
}

function writeChatHistory(history) {
  try {
    localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(history.slice(-MAX_CHAT_HISTORY_ITEMS)));
  } catch (error) {
    // Local storage can be unavailable in private browsing; chat still works in-memory.
  }
}

function formatRecentChatTime(createdAt) {
  const created = new Date(createdAt || Date.now());
  const diff = Date.now() - created.getTime();
  if (!Number.isFinite(diff) || diff < 60000) return "Just now";

  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;

  return created.toLocaleDateString("en-LK", { month: "short", day: "numeric" });
}

function recentChatTitle(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 72) || "New shopping chat";
}

function renderRecentChats() {
  if (!recentChatList) return;

  const recentUserMessages = readChatHistory()
    .filter((entry) => entry.type === "user" && entry.text.trim())
    .reverse()
    .filter((entry, index, list) => {
      const title = recentChatTitle(entry.text).toLowerCase();
      return list.findIndex((item) => recentChatTitle(item.text).toLowerCase() === title) === index;
    })
    .slice(0, 4);

  if (!recentUserMessages.length) {
    recentChatList.innerHTML = `
      <p class="recent-chat-empty">Your real chats will appear here after you message Maya.</p>
    `;
    return;
  }

  recentChatList.innerHTML = recentUserMessages.map((entry, index) => `
    <button type="button" class="recent-chat-item${index === 0 ? " active" : ""}" data-chat-entry-id="${escapeHtml(entry.id)}">
      <img src="${assetMap.mayaHead}" alt="">
      <span>
        <b>${escapeHtml(recentChatTitle(entry.text))}</b>
        <small>${escapeHtml(formatRecentChatTime(entry.createdAt))}</small>
      </span>
    </button>
  `).join("");
}

function rememberChatEntry(entry) {
  const history = readChatHistory();
  history.push({
    id: entry.id || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type: entry.type,
    text: String(entry.text || ""),
    time: entry.time || getFormattedChatTime(),
    createdAt: entry.createdAt || new Date().toISOString()
  });
  writeChatHistory(history);
  renderRecentChats();
}

function createChatBubbleElement(entry) {
  const bubble = document.createElement("div");
  const type = entry.type === "assistant" ? "assistant" : "user";
  bubble.className = `bubble ${type === "user" ? "user-bubble" : "assistant-bubble"}`;
  if (entry.id) bubble.dataset.chatEntryId = entry.id;
  const safeText = escapeHtml(entry.text || "").replace(/\n/g, "<br>");
  const avatar = type === "assistant"
    ? `<span class="bubble-avatar"><img src="${assetMap.mayaHead}" alt="Maya"></span>`
    : "";
  const seen = type === "user" ? ` <i class="bi bi-check2-all"></i>` : "";
  bubble.innerHTML = `${avatar}<div class="bubble-content"><p>${safeText}</p><time>${entry.time || getFormattedChatTime()}${seen}</time></div>`;
  return bubble;
}

function focusRecentChatEntry(entryId) {
  const chatThread = getChatThreadElement();
  const target = chatThread?.querySelector(`[data-chat-entry-id="${selectorEscape(entryId)}"]`);
  if (!target) return;

  target.scrollIntoView({ behavior: "smooth", block: "center" });
  target.classList.add("bubble-highlight");
  setTimeout(() => target.classList.remove("bubble-highlight"), 1600);
  toggleMenu(false);
}

function scrollChatToBottom(behavior = "smooth") {
  const chatThread = getChatThreadElement();
  if (!chatThread) return;
  chatThread.scrollTo({ top: chatThread.scrollHeight, behavior });
}

function initializeChatHistory() {
  const chatThread = getChatThreadElement();
  if (!chatThread) return;

  const history = readChatHistory();
  renderRecentChats();
  if (history.length) {
    chatThread.innerHTML = "";
    history.forEach((entry) => chatThread.appendChild(createChatBubbleElement(entry)));
    scrollChatToBottom("auto");
    return;
  }

  const openingText = Array.from(chatThread.querySelectorAll(".assistant-bubble .bubble-content p"))
    .map((node) => node.textContent.trim())
    .filter(Boolean)
    .join("\n");

  if (openingText) {
    writeChatHistory([{
      id: "opening-message",
      type: "assistant",
      text: openingText,
      time: "Now",
      createdAt: new Date().toISOString()
    }]);
    renderRecentChats();
  }
}

function getOpeningChatEntry() {
  return {
    id: `opening-${Date.now()}`,
    type: "assistant",
    text: "Hi, I am Maya. Tell me who you are shopping for, your budget, and where it needs to be delivered.\nI will help you find live Kapruka options and keep the gift feeling personal.",
    time: "Now",
    createdAt: new Date().toISOString()
  };
}

function renderFreshProductState() {
  displayedProducts = [];
  slideIndex = 0;
  productSearchState = {
    payload: null,
    nextOffset: 0,
    nextCursor: null,
    hasMore: false,
    loadingMore: false,
    totalHint: null
  };

  if (productTrack) {
    productTrack.innerHTML = `
      <article class="product-empty-state fresh-chat-state">
        <i class="bi bi-chat-heart"></i>
        <h3>Start by asking Maya for a gift or product.</h3>
        <p>Live Kapruka products will appear here after your next search.</p>
      </article>
    `;
  }

  updateLiveCatalogBar();
  updateSlider();
}

function startNewChat() {
  const chatThread = getChatThreadElement();
  if (!chatThread) return;

  isSendingMessage = false;
  stopMayaSpeaking();
  stopVoiceShopping?.();

  const openingEntry = getOpeningChatEntry();
  chatThread.innerHTML = "";
  chatThread.appendChild(createChatBubbleElement(openingEntry));
  writeChatHistory([openingEntry]);
  renderRecentChats();

  messageInput.value = "";
  renderQuickReplies();
  renderSuggestionChips();
  renderFreshProductState();

  comparisonProducts = [];
  renderComparisonTray?.();

  setupBundles = [];
  setupGrid && (setupGrid.innerHTML = "");
  setupCard?.classList.add("d-none");

  setMayaPresence("happy", "Ready for a new gift plan", "Fresh chat started. Tell me what you need.", { resetAfter: 3200 });
  showToast("New chat started");
  toggleMenu(false);
  messageInput.focus();
  scrollChatToBottom("auto");
}

function addChatBubble(text, type = "user", options = {}) {
  const conversation = document.querySelector(".conversation");
  const chatThread = getChatThreadElement() || conversation;
  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type: type === "assistant" ? "assistant" : "user",
    text: String(text || ""),
    time: options.time || getFormattedChatTime(),
    createdAt: options.createdAt || new Date().toISOString()
  };
  const bubble = createChatBubbleElement(entry);
  chatThread.appendChild(bubble);
  scrollChatToBottom(options.scrollBehavior || "smooth");
  if (options.persist !== false) {
    rememberChatEntry(entry);
  }
  if (entry.type === "assistant" && options.speak !== false) {
    startMayaSpeaking(text);
  }
  return bubble;
}

function showMayaTyping() {
  const conversation = document.querySelector(".conversation");
  const chatThread = getChatThreadElement() || conversation;
  stopMayaSpeaking();
  setMayaPresence("thinking", MAYA_STATUS_TEXT.thinking, "Hmm, this one feels more thoughtful.");
  const typing = document.createElement("div");
  typing.className = "bubble assistant-bubble typing-reply";
  typing.innerHTML = `
    <span class="bubble-avatar"><img src="${assetMap.mayaHead}" alt="Maya"></span>
    <div class="bubble-content">
      <p>${escapeHtml(t().typing)}<span class="typing-dots">...</span></p>
      <time>Maya is typing</time>
    </div>
  `;
  chatThread.appendChild(typing);
  scrollChatToBottom("smooth");
  return typing;
}

function getFallbackReply(userText, intent = "general") {
  const lowerText = userText.toLowerCase();
  let replyKey = intent;
  if (replyKey === "general") {
    if (lowerText.includes("cake")) replyKey = "cake";
    if (lowerText.includes("premium")) replyKey = "premium";
    if (lowerText.includes("note") || lowerText.includes("sinhala")) replyKey = "note";
    if (lowerText.includes("perfect")) replyKey = "perfect";
  }
  return t().replies[replyKey] || t().replies.general;
}

function shouldSearchProducts(response, userText) {
  const intent = response?.intent || "";
  if (["product_search", "life_event_plan"].includes(intent)) return true;
  return /gift|cake|flower|flowers|bouquet|rose|roses|hamper|birthday|wedding|anniversary|amma|mother|dress|saree|shirt|toy|watch|bag|shoe|shoes|perfume|chocolate|jewellery|jewelry|necklace|phone|laptop|à¶­à·à¶œ|à®•à¯‡à®•à¯|à®ªà®°à®¿à®šà¯/i.test(userText);
}

function inferFastSearchEntities(userText = "") {
  const text = String(userText || "");
  const lower = text.toLowerCase();
  const categoryMap = [
    ["cake", /\bcakes?\b|birthday cake/i],
    ["flowers", /\bflowers?\b|\bbouquets?\b|\broses?\b/i],
    ["chocolate", /\bchocolates?\b/i],
    ["hamper", /\bhampers?\b/i],
    ["dress", /\bdress(?:es)?\b|\bsaree\b|\bshirt\b/i],
    ["jewellery", /\bjewellery\b|\bjewelry\b|\bnecklace\b|\bring\b/i],
    ["perfume", /\bperfumes?\b/i],
    ["toy", /\btoys?\b/i],
    ["watch", /\bwatches?\b/i],
    ["bag", /\bbags?\b/i],
    ["shoes", /\bshoes?\b/i]
  ];
  const category = categoryMap.find(([, pattern]) => pattern.test(text))?.[0] || "";
  const budgetMatch = lower.match(/(?:under|below|budget|rs\.?|lkr)\s*(\d[\d,]{2,})|(\d[\d,]{2,})\s*(?:budget|rs|lkr)/i);
  const cityMatch = text.match(/\b(Colombo|Kandy|Galle|Jaffna|Negombo|Nugegoda|Rajagiriya|Dehiwala|Moratuwa)\b/i);
  const occasionMatch = lower.match(/\b(birthday|anniversary|wedding|graduation|valentine|corporate|get well|new baby)\b/);
  const recipientMatch = lower.match(/\b(amma|mother|father|wife|husband|friend|child|daughter|son|client|teacher)\b/);

  return {
    product_keyword: category || text,
    category,
    budget: budgetMatch ? Number(String(budgetMatch[1] || budgetMatch[2]).replace(/,/g, "")) : null,
    city: cityMatch ? cityMatch[1] : "",
    occasion: occasionMatch ? occasionMatch[1] : "",
    recipient: recipientMatch ? recipientMatch[1] : ""
  };
}

function buildProductSearchPayload(userText, entities = {}, options = {}) {
  return {
    query: entities.product_keyword || entities.category || userText,
    budget: entities.budget || null,
    category: entities.category || "",
    occasion: entities.occasion || "",
    recipient: entities.recipient || entities.relationship || "",
    city: entities.city || "",
    limit: options.limit || FAST_PRODUCT_LIMIT,
    offset: 0
  };
}

async function startFastProductSearch(userText, entities = {}) {
  if (!window.KaprukaAPI?.searchProducts || !shouldSearchProducts({}, userText)) {
    return false;
  }

  const requestId = ++fastProductSearchRequestId;
  const inferred = { ...inferFastSearchEntities(userText), ...entities };
  const payload = buildProductSearchPayload(userText, inferred, { limit: FAST_PRODUCT_LIMIT });

  renderProductSkeletons(4);
  productSearchState = {
    payload,
    nextOffset: 0,
    nextCursor: null,
    hasMore: false,
    loadingMore: false,
    totalHint: null
  };

  const response = await apiWithTimeout(
    window.KaprukaAPI.searchProducts(payload),
    { success: true, products: [], message: "No live Kapruka products found." },
    18000
  );

  if (requestId !== fastProductSearchRequestId) {
    return false;
  }

  if (response?.success && Array.isArray(response.products) && response.products.length) {
    renderProducts(response.products, { reveal: true, pagination: response.pagination });
    updateShoppingMemory(inferSafeMemoryFromSearch(userText, inferred, response.products));
    return true;
  }

  return false;
}

function shouldBuildEntireSetup(response, userText, intent = "general") {
  const responseIntent = response?.intent || intent || "";
  if (responseIntent === "build_setup") return true;
  return /\b(build|plan|need|want|get)\b.*\b(entire|everything|full|complete|setup|surprise)\b|\b(entire|everything|full|complete)\b.*\b(setup|gift|anniversary|birthday|surprise)\b/i.test(userText);
}

function inferSetupPayload(userText, entities = {}) {
  const text = String(userText || "");
  const lower = text.toLowerCase();
  const occasionMatch = lower.match(/\b(birthday|anniversary|wedding|graduation|valentine|corporate gift|corporate|new baby|get well soon|get well)\b/);
  const recipientMatch = lower.match(/\b(amma|mother|father|wife|husband|friend|child|client|teacher)\b/);
  const cityMatch = lower.match(/\b(colombo|kandy|galle|jaffna|negombo|gampaha|nugegoda|dehiwala|moratuwa)\b/);
  const moodMatch = lower.match(/\b(emotional|luxury|simple|romantic|family|premium|elegant|warm)\b/);
  const budgetMatch = text.match(/(?:rs\.?|lkr|budget|under)?\s*([0-9][0-9,]{2,})/i);

  return {
    occasion: entities.occasion || occasionMatch?.[1] || "birthday",
    recipient: entities.recipient || entities.relationship || recipientMatch?.[1] || "mother",
    budget: Number(entities.budget || (budgetMatch ? budgetMatch[1].replace(/,/g, "") : 15000)),
    city: entities.city || cityMatch?.[1]?.replace(/^\w/, (letter) => letter.toUpperCase()) || "Colombo",
    mood: entities.mood || moodMatch?.[1] || "emotional"
  };
}

function renderSetupSkeleton() {
  if (!setupCard || !setupGrid) return;
  setupCard.classList.remove("d-none");
  setupGrid.innerHTML = Array.from({ length: 3 }).map(() => `
    <article class="setup-bundle setup-skeleton" aria-hidden="true">
      <span class="skeleton-line short"></span>
      <span class="skeleton-line title"></span>
      <span class="skeleton-line"></span>
      <span class="skeleton-line"></span>
    </article>
  `).join("");
  setupCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderSetupBundles(bundles = []) {
  if (!setupCard || !setupGrid) return;
  setupBundles = Array.isArray(bundles) ? bundles : [];
  setupCard.classList.remove("d-none");

  if (!setupBundles.length) {
    setupGrid.innerHTML = `
      <article class="setup-empty-state">
        <i class="bi bi-boxes"></i>
        <h3>No live Kapruka setup products found.</h3>
        <p>Maya will only build complete setups from real Kapruka products.</p>
      </article>
    `;
    setupCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }

  setupGrid.innerHTML = setupBundles.map((bundle, index) => {
    const items = Array.isArray(bundle.items) ? bundle.items : [];
    return `
      <article class="setup-bundle" data-bundle-index="${index}">
        <div class="setup-bundle-head">
          <span><i class="bi bi-stars"></i> ${escapeHtml(bundle.name || "Gift Setup")}</span>
          <b>${valueScoreLabel(bundle.value_score || 90)}</b>
        </div>
        <h3>${money(Number(bundle.total || 0))}</h3>
        <p>${escapeHtml(bundle.reason || "A thoughtful Kapruka setup selected by Maya.")}</p>
        <ul>
          ${items.map((item) => {
            const display = getProductDisplay(item);
            return `<li><i class="bi bi-check-circle-fill"></i><span>${escapeHtml(display.title)}</span><b>${money(display.price)}</b></li>`;
          }).join("")}
        </ul>
        <button type="button" class="add-btn setup-add-btn" data-add-setup="${index}">
          <i class="bi bi-bag-plus"></i> Add Entire Setup
        </button>
      </article>
    `;
  }).join("");

  setupCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function buildSetupAndRender(userText, entities = {}) {
  renderSetupSkeleton();
  const payload = inferSetupPayload(userText, entities);
  const response = await window.KaprukaAPI?.buildSetup?.(payload);

  if (response?.success && Array.isArray(response.bundles) && response.bundles.length) {
    renderSetupBundles(response.bundles);
    const bundleProducts = response.bundles.flatMap((bundle) => Array.isArray(bundle.items) ? bundle.items : []);
    if (bundleProducts.length) {
      renderProducts(bundleProducts, { reveal: false });
    }
    updateShoppingMemory({
      common_recipients: [payload.recipient],
      preferred_budget_max: payload.budget,
      preferred_city: payload.city,
      occasions: [payload.occasion],
      favorite_categories: bundleProducts.map((product) => product.category || product.setup_role).filter(Boolean),
      last_products: bundleProducts.map((product) => product.name).filter(Boolean).slice(0, 4),
      language_preference: currentLang
    });
    showToast("Maya built complete setup options");
    return true;
  }

  renderSetupBundles([]);
  showToast(response?.message || "No live Kapruka setup products found.");
  return false;
}

function memoryDefaults() {
  return {
    favorite_categories: [],
    common_recipients: [],
    preferred_budget_min: null,
    preferred_budget_max: null,
    preferred_city: "",
    occasions: [],
    last_products: [],
    language_preference: currentLang
  };
}

function renderShoppingMemory(state = shoppingMemoryState) {
  if (!memoryBody || !memoryActions || !memoryTags || !memorySubtitle) return;
  const memory = { ...memoryDefaults(), ...(state.memory || {}) };

  if (!state.consent) {
    memorySubtitle.textContent = "maya can remember your shopping style to help faster next time.";
    memoryBody.innerHTML = `
      <div><i class="bi bi-shield-lock"></i><span>Privacy first</span><b>Only shopping preferences</b></div>
    `;
    memoryTags.innerHTML = "";
    memoryActions.innerHTML = `<button type="button" data-memory-action="consent">Allow memory</button>`;
    return;
  }

  memorySubtitle.textContent = "Your Shopping Twin remembers:";
  const recipient = memory.common_recipients[0] || "Amma";
  const occasion = memory.occasions[0] || "birthday";
  const city = memory.preferred_city || "Colombo";
  const maxBudget = Number(memory.preferred_budget_max || 10000);
  const categories = memory.favorite_categories.length ? memory.favorite_categories.join(" and ") : "cakes and flowers";

  memoryBody.innerHTML = `
    <div><i class="bi bi-gift"></i><span>${escapeHtml(recipient)} ${escapeHtml(occasion)} gifts</span><b>Remembered</b></div>
    <div><i class="bi bi-wallet2"></i><span>Budget around ${money(maxBudget)}</span><b>Comfort zone</b></div>
    <div><i class="bi bi-truck"></i><span>${escapeHtml(city)} delivery</span><b>Preferred city</b></div>
    <div><i class="bi bi-heart"></i><span>Likes ${escapeHtml(categories)}</span><b>Gift style</b></div>
  `;

  memoryTags.innerHTML = [
    `${recipient}: ${occasion}`,
    `Budget around ${money(maxBudget)}`,
    `${city} delivery`,
    `Likes ${categories}`
  ].map((item) => `<span>${escapeHtml(item)}</span>`).join("");

  memoryActions.innerHTML = `
    <button type="button" data-memory-action="clear">Clear memory</button>
    <button type="button" data-memory-action="update">Update preferences</button>
  `;
}

async function loadShoppingMemory() {
  const response = await window.KaprukaAPI?.getMemory?.();
  if (response?.success) {
    shoppingMemoryState = { consent: !!response.consent, memory: response.memory || {} };
    renderShoppingMemory();
    refreshBudgetAdvisor(true);
  }
}

function inferSafeMemoryFromSearch(userText, entities = {}, productList = []) {
  const categories = productList.map((product) => product.category || product.name || "").filter(Boolean);
  return {
    favorite_categories: categories,
    common_recipients: [entities.recipient || entities.relationship].filter(Boolean),
    preferred_budget_min: entities.budget ? Math.max(0, Number(entities.budget) * 0.7) : null,
    preferred_budget_max: entities.budget ? Number(entities.budget) : null,
    preferred_city: entities.city || "",
    occasions: [entities.occasion].filter(Boolean),
    last_products: productList.map((product) => product.name).filter(Boolean).slice(0, 4),
    language_preference: currentLang
  };
}

async function updateShoppingMemory(data) {
  if (!shoppingMemoryState.consent) return;
  const response = await window.KaprukaAPI?.updateMemory?.(data);
  if (response?.success) {
    shoppingMemoryState = { consent: true, memory: response.memory || {} };
    renderShoppingMemory();
  }
}

async function searchAndRenderProducts(userText, entities = {}) {
  renderProductSkeletons();
  const payload = buildProductSearchPayload(userText, entities, { limit: FAST_PRODUCT_LIMIT });
  productSearchState = {
    payload,
    nextOffset: 0,
    nextCursor: null,
    hasMore: false,
    loadingMore: false,
    totalHint: null
  };

  const response = await apiWithTimeout(
    window.KaprukaAPI?.searchProducts?.(payload),
    { success: true, products: [], message: "No live Kapruka products found." },
    18000
  );
  if (response?.success && Array.isArray(response.products) && response.products.length) {
    renderProducts(response.products, { reveal: true, pagination: response.pagination });
    updateShoppingMemory(inferSafeMemoryFromSearch(userText, entities, response.products));
    return;
  }

  renderProducts([], { reveal: true });
  if (response?.message) {
    showToast(response.message);
  }
}

async function loadInitialLiveProducts() {
  renderProductSkeletons();
  const payload = {
    query: "birthday cake",
    budget: 10000,
    category: "cake",
    occasion: "birthday",
    recipient: "mother",
    city: "Colombo",
    limit: FAST_PRODUCT_LIMIT,
    offset: 0
  };
  productSearchState = {
    payload,
    nextOffset: 0,
    nextCursor: null,
    hasMore: false,
    loadingMore: false,
    totalHint: null
  };

  const response = await apiWithTimeout(
    window.KaprukaAPI?.searchProducts?.(payload),
    { success: true, products: [], message: "No live Kapruka products found." },
    18000
  );

  if (response?.success && Array.isArray(response.products) && response.products.length) {
    renderProducts(response.products, { pagination: response.pagination });
    return;
  }

  renderProducts([]);
}

async function loadMoreLiveProducts() {
  if (!productSearchState.payload || productSearchState.loadingMore || !productSearchState.hasMore) return false;

  productSearchState.loadingMore = true;
  updateLiveCatalogBar();

  const payload = {
    ...productSearchState.payload,
    offset: productSearchState.nextOffset || displayedProducts.length,
    cursor: productSearchState.nextCursor || null,
    limit: LOAD_MORE_PRODUCT_LIMIT
  };

  const response = await apiWithTimeout(
    window.KaprukaAPI?.searchProducts?.(payload),
    { success: true, products: [], message: "No live Kapruka products found." },
    24000
  );

  productSearchState.loadingMore = false;

  if (response?.success && Array.isArray(response.products) && response.products.length) {
    renderProducts(response.products, { append: true, pagination: response.pagination });
    showToast(`Loaded ${response.products.length} more live Kapruka products.`);
    return true;
  }

  productSearchState.hasMore = false;
  updateLiveCatalogBar();
  showToast(response?.message || "No more live Kapruka products found.");
  return false;
}

async function showAllProductsGrid() {
  if (!displayedProducts.length) {
    showToast("Ask Maya for products first.");
    return;
  }

  productsGridMode = !productsGridMode;
  slideIndex = 0;
  updateSlider();

  if (!productsGridMode) {
    return;
  }

  document.querySelector(".products-card")?.scrollIntoView({ behavior: "smooth", block: "start" });

  let pagesLoaded = 0;
  while (productSearchState.hasMore && pagesLoaded < 6) {
    const loaded = await loadMoreLiveProducts();
    if (!loaded) break;
    productsGridMode = true;
    updateSlider();
    pagesLoaded += 1;
  }
}

async function loadCartFromApi() {
  const response = await window.KaprukaAPI?.cartAction?.("get");
  if (response?.success) {
    renderCart(response.cart, response.summary);
    return;
  }

  renderCart([], null);
}


function delay(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function apiWithTimeout(promise, fallback, ms = 12000) {
  return Promise.race([
    Promise.resolve(promise).catch(() => fallback),
    delay(ms).then(() => fallback)
  ]);
}

function openDeliveryModalFromCheckout() {
  resetDeliveryModal();
  bootstrap.Modal.getOrCreateInstance(deliveryModalEl).show();
  showToast("Please check delivery first");
}

function resolvePlannerField(formData, field) {
  const value = String(formData.get(field) || "").trim();
  if (value !== "Custom") return value;
  return String(formData.get(`${field}_custom`) || "").trim();
}

function formatPlannerBudget(value) {
  const numeric = Number(String(value || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(numeric) && numeric > 0 ? numeric.toLocaleString("en-LK") : "";
}

function formatPlannerDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-LK", { year: "numeric", month: "short", day: "numeric" });
}

function syncPlannerCustomFields() {
  if (!lifePlannerForm) return;

  lifePlannerForm.querySelectorAll("[data-custom-select]").forEach((select) => {
    const input = lifePlannerForm.elements[`${select.name}_custom`];
    if (!input) return;
    const isCustom = select.value === "Custom";
    input.classList.toggle("d-none", !isCustom);
    input.required = isCustom;
    if (!isCustom) {
      input.value = "";
      input.classList.remove("is-invalid");
    }
  });
}

function validateLifePlannerForm() {
  if (!lifePlannerForm) return false;
  syncPlannerCustomFields();

  let valid = true;
  lifePlannerForm.querySelectorAll("[required]").forEach((field) => {
    const hasValue = String(field.value || "").trim() !== "";
    field.classList.toggle("is-invalid", !hasValue);
    if (!hasValue) valid = false;
  });

  return valid;
}

function buildLifePlannerMessage() {
  const formData = new FormData(lifePlannerForm);
  const eventType = String(formData.get("event_type") || "").trim();
  const recipient = resolvePlannerField(formData, "recipient");
  const budget = formatPlannerBudget(resolvePlannerField(formData, "budget"));
  const city = resolvePlannerField(formData, "city");
  const date = formatPlannerDate(String(formData.get("delivery_date") || "").trim());
  const mood = String(formData.get("mood") || "").trim().toLowerCase();

  return `Plan a ${mood} ${eventType} gift for ${recipient} under Rs. ${budget} delivered to ${city} on ${date}.`;
}

function renderLifePlannerSetup(message) {
  const match = message.match(/^Plan a (.+?) (.+?) gift for (.+?) under Rs\. (.+?) delivered to (.+?) on (.+?)\.$/i);
  const mood = match?.[1] || "thoughtful";
  const eventType = match?.[2] || "life event";
  const recipient = match?.[3] || "someone special";
  const budget = match?.[4] || "your budget";
  const city = match?.[5] || "their city";
  const date = match?.[6] || "the selected date";

  addChatBubble(
    `Lovely. I will plan this like a real gift moment: a main ${eventType} gift, one warm add-on, and a personal card for ${recipient}. Budget: Rs. ${budget}. Delivery: ${city}, ${date}. Mood: ${mood}.`,
    "assistant"
  );
}

async function submitLifePlanner(event) {
  event.preventDefault();
  if (!validateLifePlannerForm()) {
    showToast("Maya needs a few details to plan this well.");
    return;
  }

  const message = buildLifePlannerMessage();
  bootstrap.Modal.getOrCreateInstance(lifePlannerModalEl).hide();
  if (liveStatusText) {
    liveStatusText.textContent = "Maya is building a life-event gift setup from your answers.";
  }
  await sendMessage(message, "life_event_plan");
  renderLifePlannerSetup(message);
}

function renderCheckoutLoading() {
  setMayaPresence("thinking", MAYA_STATUS_TEXT.checkout, "Iâ€™m making sure everything is ready before payment.");
  checkoutReadyBody.innerHTML = `
    <article class="checkout-loading-card">
      <span class="delivery-spinner"></span>
      <h3>Preparing secure checkout...</h3>
      <p>Maya is confirming your cart, delivery fee, and secure Kapruka payment handoff.</p>
    </article>
  `;
  bootstrap.Modal.getOrCreateInstance(checkoutReadyModalEl).show();
}

function renderCheckoutReady(order) {
  setMayaPresence("celebrating", MAYA_STATUS_TEXT.checkout, "Everything feels ready.", { resetAfter: 5200 });
  const summary = cartSummary || calculateLocalCartSummary(cart);
  const itemCount = Number(summary.item_count || 0);
  const recipient = deliveryDetails?.recipient_name || "Recipient";
  const city = deliveryDetails?.city || "Delivery city";
  const date = deliveryDetails?.date || "Delivery date";

  checkoutReadyBody.innerHTML = `
    <section class="checkout-ready-card">
      <div class="checkout-ready-hero">
        <i class="bi bi-shield-lock-fill"></i>
        <div>
          <h3>Your gift is ready</h3>
          <p>Everything is prepared for secure payment on Kapruka.</p>
        </div>
      </div>
      <div class="checkout-summary-grid">
        <div><span>Item count</span><b>${itemCount}</b></div>
        <div><span>Subtotal</span><b>${money(Number(summary.subtotal || 0))}</b></div>
        <div><span>Delivery fee</span><b>${money(Number(summary.delivery || 0))}</b></div>
        <div><span>Discount</span><b>${money(Number(summary.discount || 0))}</b></div>
        <div class="checkout-total"><span>Total</span><b>${money(Number(summary.total || 0))}</b></div>
      </div>
      <div class="checkout-delivery-card">
        <div><span>Recipient</span><b>${escapeHtml(recipient)}</b></div>
        <div><span>Delivery city</span><b>${escapeHtml(city)}</b></div>
        <div><span>Delivery date</span><b>${escapeHtml(date)}</b></div>
      </div>
      <div class="secure-payment-badge"><i class="bi bi-patch-check-fill"></i> Secure payment protected by Kapruka</div>
      <button type="button" class="checkout-pay-btn" data-payment-url="${escapeHtml(order.payment_url || "https://www.kapruka.com/")}">
        <i class="bi bi-lock-fill"></i> Pay Securely on Kapruka
      </button>
    </section>
  `;
}

function renderCheckoutError(message) {
  setMayaPresence("concerned", MAYA_STATUS_TEXT.checkout, "Letâ€™s fix this before you pay.", { resetAfter: 4200 });
  checkoutReadyBody.innerHTML = `
    <article class="checkout-error-card">
      <i class="bi bi-exclamation-triangle"></i>
      <h3>Checkout needs one more check</h3>
      <p>${escapeHtml(message || "Something went wrong. Please try again.")}</p>
      <button type="button" class="delivery-primary-btn" data-retry-checkout>Try Again</button>
    </article>
  `;
  bootstrap.Modal.getOrCreateInstance(checkoutReadyModalEl).show();
}

async function handleCheckout() {
  if (isPreparingCheckout) return;
  const itemCount = Number(cartSummary?.item_count || 0);
  if (!itemCount) {
    setMayaPresence("concerned", MAYA_STATUS_TEXT.thinking, "Letâ€™s add something lovely first.", { resetAfter: 3600 });
    addChatBubble("Let's add something lovely first.", "assistant");
    showToast("Your cart is empty");
    return;
  }

  if (!deliveryResult?.available) {
    setMayaPresence("thinking", MAYA_STATUS_TEXT.delivery, "Let me check the timing before you pay.");
    openDeliveryModalFromCheckout();
    return;
  }

  isPreparingCheckout = true;
  renderCheckoutLoading();

  try {
    const response = await window.KaprukaAPI?.createOrder?.({}, "");
    if (!response?.success || !response.payment_url) {
      renderCheckoutError(response?.message || "I could not prepare checkout right now.");
      showToast("Checkout could not be prepared");
      return;
    }

    checkoutOrder = response;
    renderCheckoutReady(response);
    addChatBubble("I've prepared everything. You can complete the secure payment on Kapruka.", "assistant");
    showToast("Secure checkout is ready");
    if (liveStatusText) {
      liveStatusText.textContent = "Everything is prepared. You can complete secure payment on Kapruka.";
    }
  } catch (error) {
    renderCheckoutError("I had a small issue preparing checkout. Please try again.");
    showToast("Checkout could not be prepared");
  } finally {
    isPreparingCheckout = false;
  }
}

function resetDeliveryModal() {
  if (!deliveryModalEl) return;
  deliveryModalTitle.textContent = "Before I arrange delivery";
  deliveryConsentStep.classList.remove("d-none");
  deliveryForm.classList.add("d-none");
  deliveryStatus.classList.add("d-none");
  deliveryStatus.innerHTML = "";
  deliveryForm.classList.remove("was-validated");
  deliveryForm.querySelectorAll(".form-control").forEach((field) => field.setCustomValidity(""));
}

function showDeliveryForm() {
  setMayaPresence("thinking", MAYA_STATUS_TEXT.delivery, "Iâ€™ll keep the delivery details private.");
  deliveryModalTitle.textContent = "Delivery details";
  deliveryConsentStep.classList.add("d-none");
  deliveryForm.classList.remove("d-none");
  deliveryStatus.classList.add("d-none");
  deliveryForm.querySelector('[name="recipient_name"]')?.focus();
}

function sriLankanPhoneValid(phone) {
  return /^(?:0?7\d{8}|\+947\d{8}|00947\d{8})$/.test(String(phone || "").replace(/[\s\-()]/g, ""));
}

function getDeliveryPayload() {
  const formData = new FormData(deliveryForm);
  return {
    recipient_name: String(formData.get("recipient_name") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    city: String(formData.get("city") || "").trim(),
    address: String(formData.get("address") || "").trim(),
    date: String(formData.get("date") || "").trim(),
    gift_message: String(formData.get("gift_message") || "").trim()
  };
}

function validateDeliveryForm(payload) {
  const phoneInput = deliveryForm.querySelector('[name="phone"]');
  if (!sriLankanPhoneValid(payload.phone)) {
    phoneInput.setCustomValidity("Invalid Sri Lankan phone number");
  } else {
    phoneInput.setCustomValidity("");
  }

  const valid = deliveryForm.checkValidity();
  deliveryForm.classList.add("was-validated");
  return valid;
}

function showDeliveryChecking() {
  setMayaPresence("thinking", MAYA_STATUS_TEXT.delivery, "Let me check the timing before you pay.");
  deliveryModalTitle.textContent = "Checking delivery";
  deliveryForm.classList.add("d-none");
  deliveryStatus.classList.remove("d-none");
  deliveryStatus.innerHTML = `
    <article class="delivery-checking-card">
      <span class="delivery-spinner"></span>
      <h3>Maya is checking delivery availability...</h3>
      <p>Iâ€™m matching the address, delivery date, and your current cart before we move ahead.</p>
    </article>
  `;
}

function applyDeliveryResultToCart(result) {
  if (!cartSummary) cartSummary = calculateLocalCartSummary(cart);
  const deliveryFee = Number(result.delivery_fee || 0);
  cartSummary = {
    ...cartSummary,
    delivery: deliveryFee,
    total: Number(cartSummary.subtotal || 0) + deliveryFee - Number(cartSummary.discount || 0)
  };
  renderCart(cart, cartSummary);
}

function showDeliveryResult(result) {
  deliveryStatus.classList.remove("d-none");
  deliveryModalTitle.textContent = result.available ? "Delivery available" : "Delivery options";
  const icon = result.available ? "bi-check-circle-fill" : "bi-calendar2-heart";
  const title = result.available ? "Good news, delivery is available." : "This date may not work.";
  const message = result.available
    ? (result.message || `${result.estimated_time || "Delivery time confirmed"} - ${money(Number(result.delivery_fee || 0))}`)
    : "Shall I check the next available date or a nearby delivery area?";
  const action = result.available
    ? `<button type="button" class="delivery-primary-btn" data-delivery-done>Continue to checkout</button>`
    : `<button type="button" class="delivery-secondary-btn" data-delivery-retry>Try another date</button>`;

  deliveryStatus.innerHTML = `
    <article class="delivery-result-card ${result.available ? "success" : "warning"}">
      <i class="bi ${icon}"></i>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(message)}</p>
      <small><i class="bi bi-shield-lock"></i> ${escapeHtml(result.privacy_note || "Your delivery details are used only to complete this order.")}</small>
      ${action}
    </article>
  `;
}

async function submitDeliveryForm(event) {
  event.preventDefault();
  const payload = getDeliveryPayload();
  if (!validateDeliveryForm(payload)) return;

  showDeliveryChecking();
  const response = await window.KaprukaAPI?.checkDelivery?.(payload);
  deliveryResult = response || { success: false, available: false };

  if (deliveryResult.success && deliveryResult.available) {
    deliveryDetails = payload;
    applyDeliveryResultToCart(deliveryResult);
    showDeliveryResult(deliveryResult);
    setMayaPresence("happy", MAYA_STATUS_TEXT.delivery, "Good, this delivery timing works.", { resetAfter: 3600 });
    addChatBubble("Good news, I can arrange this delivery.", "assistant");
    showToast("Delivery is available");
    return;
  }

  showDeliveryResult({
    ...deliveryResult,
    available: false,
    message: deliveryResult.message || "This date may not work."
  });
  setMayaPresence("concerned", MAYA_STATUS_TEXT.delivery, "Iâ€™ll find another delivery option.", { resetAfter: 4200 });
  addChatBubble("This date may not work. Shall I check the next available date?", "assistant");
  showToast("Delivery needs another option");
}

async function sendMessage(text = messageInput.value.trim(), intent = "general") {
  if (!text) return;
  if (isSendingMessage) return;

  isSendingMessage = true;
  addChatBubble(text, "user");
  messageInput.value = "";
  const typing = showMayaTyping();
  const fastSearchShouldRun = shouldSearchProducts({}, text) && !shouldBuildEntireSetup({}, text, intent);
  const fastProductSearchPromise = fastSearchShouldRun
    ? startFastProductSearch(text, inferFastSearchEntities(text))
    : Promise.resolve(false);

  try {
    const api = window.KaprukaAPI;
    const response = api?.sendChatMessage
      ? await api.sendChatMessage(text, getChatContext({ skipProductAttach: fastSearchShouldRun }))
      : { success: false };

    typing.remove();

    if (!response || response.success === false) {
      setMayaPresence("concerned", MAYA_STATUS_TEXT.thinking, "Letâ€™s try that once more, gently.", { resetAfter: 3600 });
      addChatBubble("Sorry, I had a small issue finding that. Can you try once more?", "assistant");
      return;
    }

    const reply = getAssistantReply(response) || getFallbackReply(text, intent);
    setMayaPresence("happy", MAYA_STATUS_TEXT.thinking, "This feels like a kind direction.", { resetAfter: 3200 });
    addChatBubble(reply, "assistant");

    const wantsSetup = shouldBuildEntireSetup(response, text, intent);

    if (wantsSetup) {
      await buildSetupAndRender(text, response.entities || {});
    } else if (Array.isArray(response.products) && response.products.length) {
      const payload = buildProductSearchPayload(text, response.entities || {});
      fastProductSearchRequestId++;
      productSearchState = {
        payload,
        nextOffset: response.products.length,
        nextCursor: response.pagination?.next_cursor || response.pagination?.nextCursor || null,
        hasMore: Boolean(response.pagination?.next_cursor || response.pagination?.nextCursor) || response.products.length >= (payload.limit || FAST_PRODUCT_LIMIT),
        loadingMore: false,
        totalHint: null
      };
      renderProducts(response.products, {
        reveal: true,
        pagination: response.pagination || {
          next_offset: response.products.length,
          has_more: productSearchState.hasMore,
          returned: response.products.length
        }
      });
    } else if (shouldSearchProducts(response, text)) {
      const fastRendered = await fastProductSearchPromise;
      if (!fastRendered && !displayedProducts.length) {
        await searchAndRenderProducts(text, response.entities || {});
      }
    }

    if (Array.isArray(response.suggested_actions) && response.suggested_actions.length) {
      renderQuickReplies(response.suggested_actions);
    }

    if (liveStatusText) {
      liveStatusText.textContent = t().familyStatus;
    }
  } catch (error) {
    typing.remove();
    setMayaPresence("concerned", MAYA_STATUS_TEXT.thinking, "Letâ€™s try that once more, gently.", { resetAfter: 3600 });
    addChatBubble("Sorry, I had a small issue finding that. Can you try once more?", "assistant");
  } finally {
    isSendingMessage = false;
  }
}

productTrack.addEventListener("click", async (event) => {
  const addButton = event.target.closest("[data-add]");
  const viewButton = event.target.closest("[data-view]");
  const compareButton = event.target.closest("[data-compare]");

  if (addButton) {
    await addToCart(addButton.dataset.add);
    addButton.innerHTML = `<i class="bi bi-check2"></i> ${t().added}`;
    const product = getProductById(addButton.dataset.add);
    if (product) {
      composerCoach.querySelector("span").textContent = `${t().added} ${getProductDisplay(product).title}. ${t().addedCoach}`;
    }
    window.setTimeout(() => {
      addButton.innerHTML = `<i class="bi bi-plus"></i> ${t().add}`;
    }, 900);
    return;
  }

  if (viewButton) {
    showProductDetails(viewButton.dataset.view);
    return;
  }

  if (compareButton) {
    addToCompare(compareButton.dataset.compare);
  }
});

productDetailBody?.addEventListener("click", async (event) => {
  const addButton = event.target.closest("[data-modal-add]");
  if (!addButton) return;
  await addToCart(addButton.dataset.modalAdd);
  addButton.innerHTML = `<i class="bi bi-check2"></i> ${t().added}`;
});

comparisonTray?.addEventListener("click", (event) => {
  const clearButton = event.target.closest("[data-clear-compare]");
  const viewButton = event.target.closest("[data-view]");
  const openButton = event.target.closest("[data-open-compare]");

  if (clearButton) {
    comparisonProducts = [];
    renderComparisonTray();
  }

  if (openButton) {
    openComparisonModal();
  }

  if (viewButton) {
    showProductDetails(viewButton.dataset.view);
  }
});

comparisonModalBody?.addEventListener("click", async (event) => {
  const addButton = event.target.closest("[data-modal-add]");
  const viewButton = event.target.closest("[data-comparison-view]");

  if (addButton) {
    await addToCart(addButton.dataset.modalAdd);
    addButton.innerHTML = `<i class="bi bi-check2"></i> ${t().added}`;
  }

  if (viewButton) {
    bootstrap.Modal.getOrCreateInstance(comparisonModalEl).hide();
    showProductDetails(viewButton.dataset.comparisonView);
  }
});

setupGrid?.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-setup]");
  if (!addButton) return;
  addEntireSetup(addButton.dataset.addSetup);
});

clearSetupBtn?.addEventListener("click", () => {
  setupBundles = [];
  setupCard?.classList.add("d-none");
  if (setupGrid) setupGrid.innerHTML = "";
});

async function runCartAction(action, productId) {
  if (!productId) return;
  cartItems.classList.add("updating");

  const response = await window.KaprukaAPI?.cartAction?.(action, null, null, productId);
  cartItems.classList.remove("updating");

  if (!response?.success) {
    showToast("Cart update failed. Please try again.");
    return;
  }

  renderCart(response.cart, response.summary);

  if (action === "remove") {
    setMayaPresence("happy", MAYA_STATUS_TEXT.thinking, "We can choose something better.", { resetAfter: 3200 });
    addChatBubble("I removed that from your cart. We can choose something better.", "assistant");
    showToast("Removed from cart");
  } else {
    showToast("Cart updated");
    setMayaPresence("happy", MAYA_STATUS_TEXT.value, "I recalculated the total for you.", { resetAfter: 3000 });
    if (liveStatusText) {
      liveStatusText.textContent = "I updated your cart and recalculated the total.";
    }
  }
}

async function handleCouponSubmit(event) {
  event.preventDefault();
  const coupon = couponInput.value.trim().toUpperCase().replace(/\s+/g, "");
  couponInput.value = coupon;

  if (!coupon) {
    couponMessage.textContent = "Please enter a coupon code.";
    couponMessage.className = "coupon-message error";
    return;
  }

  couponForm.classList.add("loading");
  couponMessage.textContent = "Checking coupon...";
  couponMessage.className = "coupon-message";
  setMayaPresence("thinking", MAYA_STATUS_TEXT.value, "Let me keep this within your budget.");

  const response = await window.KaprukaAPI?.applyCoupon?.(coupon);
  couponForm.classList.remove("loading");

  if (response?.success) {
    cartSummary = response.summary || cartSummary;
    renderCart(cart, cartSummary);
    couponMessage.textContent = response.message || "Coupon applied.";
    couponMessage.className = "coupon-message success";
    setMayaPresence("happy", MAYA_STATUS_TEXT.value, "Nice, that saved you a little.", { resetAfter: 3600 });
    addChatBubble("Nice, I applied the coupon for you.", "assistant");
    showToast(response.message || "Coupon applied");
    return;
  }

  couponMessage.textContent = response?.message || "That coupon does not seem active. I can still find a better value option.";
  couponMessage.className = "coupon-message error";
  setMayaPresence("concerned", MAYA_STATUS_TEXT.value, "Iâ€™ll look for another way to save.", { resetAfter: 3600 });
  showToast("Coupon was not applied");
}

function renderNegotiatorCard(response, loading = false) {
  if (!negotiatorCard) return;
  negotiatorCard.classList.remove("d-none", "success", "optimized");
  negotiatorCard.classList.toggle("loading", loading);

  if (loading) {
    setMayaPresence("thinking", MAYA_STATUS_TEXT.value, "Let me keep this within your budget.");
    negotiatorCard.innerHTML = `
      <div class="negotiator-loading">
        <span class="delivery-spinner"></span>
        <p>Maya is checking coupons, optional add-ons, and better-value swaps...</p>
      </div>
    `;
    return;
  }

  if (!response?.success) {
    negotiatorCard.innerHTML = `
      <div class="negotiator-message">
        <i class="bi bi-exclamation-circle"></i>
        <p>${escapeHtml(response?.message || "I could not negotiate this cart right now.")}</p>
      </div>
    `;
    return;
  }

  const changes = Array.isArray(response.changes) ? response.changes : [];
  negotiatorCard.classList.toggle("optimized", Boolean(response.optimized));
  negotiatorCard.classList.toggle("success", Number(response.saving || 0) > 0);
  negotiatorCard.innerHTML = `
    <div class="negotiator-head">
      <span><i class="bi bi-people-fill"></i> AI Negotiator</span>
      <strong>${Number(response.saving || 0) > 0 ? `${money(Number(response.saving))} saved` : "Optimized"}</strong>
    </div>
    <div class="negotiator-prices">
      <div><span>Before</span><b>${money(Number(response.old_total || 0))}</b></div>
      <i class="bi bi-arrow-right"></i>
      <div><span>After</span><b>${money(Number(response.new_total || 0))}</b></div>
    </div>
    <p>${escapeHtml(response.message || "Maya found a better-value path.")}</p>
    <ul>
      ${changes.map((change) => `<li><i class="bi bi-check-circle-fill"></i>${escapeHtml(change)}</li>`).join("")}
    </ul>
    ${response.optimized ? "" : `
      <div class="negotiator-actions">
        <button type="button" class="delivery-primary-btn" data-accept-negotiation><i class="bi bi-check2-circle"></i> Accept Changes</button>
        <button type="button" class="delivery-secondary-btn" data-dismiss-negotiation>Keep Cart</button>
      </div>
    `}
  `;
}

async function runPriceNegotiator() {
  const itemCount = Number(cartSummary?.item_count || 0);
  if (!itemCount) {
    setMayaPresence("concerned", MAYA_STATUS_TEXT.value, "Letâ€™s add something lovely first.", { resetAfter: 3600 });
    addChatBubble("Let's add something lovely first, then I can negotiate the total.", "assistant");
    showToast("Your cart is empty");
    return;
  }

  renderNegotiatorCard(null, true);
  negotiatorBtn?.setAttribute("disabled", "disabled");

  const targetBudget = 10000;
  const response = await window.KaprukaAPI?.runNegotiator?.(targetBudget);
  negotiatorBtn?.removeAttribute("disabled");
  renderNegotiatorCard(response);

  if (response?.success) {
    setMayaPresence(Number(response.saving || 0) > 0 ? "happy" : "idle", MAYA_STATUS_TEXT.value, "Iâ€™ll protect the feeling and the price.", { resetAfter: 4200 });
    addChatBubble(response.message || "I checked the cart and found the best value path.", "assistant");
    showToast(Number(response.saving || 0) > 0 ? "Maya found savings" : "Cart is optimized");
  } else {
    showToast(response?.message || "Negotiation failed");
  }
}

async function acceptNegotiatorChanges() {
  const response = await window.KaprukaAPI?.acceptNegotiation?.();
  if (!response?.success) {
    showToast(response?.message || "Could not apply negotiation");
    return;
  }

  renderCart(response.cart, response.summary);
  negotiatorCard?.classList.add("d-none");
  setMayaPresence("happy", MAYA_STATUS_TEXT.value, "Nice, the cart feels lighter now.", { resetAfter: 4200 });
  addChatBubble("Done. I applied the negotiated savings to your cart.", "assistant");
  showToast("Negotiated savings applied");
}

cartItems.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-cart-action]");
  if (!actionButton) return;
  runCartAction(actionButton.dataset.cartAction, actionButton.dataset.productId);
});

document.getElementById("nextProducts").addEventListener("click", () => {
  if (productsGridMode) return;
  const visible = window.innerWidth <= 560 ? 1 : window.innerWidth <= 880 ? 2 : window.innerWidth <= 1390 ? 3 : 4;
  slideIndex = Math.min(slideIndex + 1, Math.max(0, displayedProducts.length - visible));
  updateSlider();
});

document.getElementById("prevProducts").addEventListener("click", () => {
  if (productsGridMode) return;
  slideIndex = Math.max(0, slideIndex - 1);
  updateSlider();
});

viewAllProductsBtn?.addEventListener("click", showAllProductsGrid);
loadMoreProductsBtn?.addEventListener("click", loadMoreLiveProducts);
recentChatList?.addEventListener("click", (event) => {
  const item = event.target.closest("[data-chat-entry-id]");
  if (!item) return;
  focusRecentChatEntry(item.dataset.chatEntryId);
});

document.querySelector(".checkout-btn")?.addEventListener("click", handleCheckout);
document.querySelectorAll("[data-open-life-planner]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    lifePlannerForm?.reset();
    lifePlannerForm?.querySelectorAll(".is-invalid").forEach((field) => field.classList.remove("is-invalid"));
    syncPlannerCustomFields();
    bootstrap.Modal.getOrCreateInstance(lifePlannerModalEl).show();
    toggleMenu(false);
  });
});
document.querySelectorAll("[data-build-setup]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    toggleMenu(false);
    sendMessage("Build a birthday surprise setup", "build_setup");
  });
});
document.querySelectorAll("[data-open-future-predictor]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    toggleMenu(false);
    refreshFuturePredictor(true);
    futurePredictorCard?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
checkDeliveryBtn?.addEventListener("click", () => {
  resetDeliveryModal();
  bootstrap.Modal.getOrCreateInstance(deliveryModalEl).show();
});
document.getElementById("sidebarDeliveryBtn")?.addEventListener("click", () => {
  toggleMenu(false);
  checkDeliveryBtn?.click();
});
deliveryAgreeBtn?.addEventListener("click", showDeliveryForm);
deliveryForm?.addEventListener("submit", submitDeliveryForm);
lifePlannerForm?.addEventListener("change", syncPlannerCustomFields);
lifePlannerForm?.addEventListener("input", (event) => {
  event.target.classList?.remove("is-invalid");
});
lifePlannerForm?.addEventListener("submit", submitLifePlanner);
couponForm?.addEventListener("submit", handleCouponSubmit);
negotiatorBtn?.addEventListener("click", runPriceNegotiator);
budgetReduceBtn?.addEventListener("click", () => {
  runPriceNegotiator();
  negotiatorCard?.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
negotiatorCard?.addEventListener("click", (event) => {
  if (event.target.closest("[data-accept-negotiation]")) {
    acceptNegotiatorChanges();
  }

  if (event.target.closest("[data-dismiss-negotiation]")) {
    negotiatorCard.classList.add("d-none");
    showToast("Kept your current cart");
  }
});
refreshFutureBtn?.addEventListener("click", () => refreshFuturePredictor(true));
authControls?.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-auth-open]");
  const logoutButton = event.target.closest("[data-auth-logout]");

  if (logoutButton) {
    localStorage.removeItem(FAKE_AUTH_KEY);
    applyFakeAuthState(null);
    showToast("Logged out of fake account");
    return;
  }

  if (openButton) {
    openFakeAuth(openButton.dataset.authOpen || "login");
  }
});
document.querySelectorAll("[data-auth-tab]").forEach((button) => {
  button.addEventListener("click", () => setFakeAuthMode(button.dataset.authTab || "login"));
});
fakeLoginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(fakeLoginForm);
  const loginId = String(formData.get("login_id") || "").trim();

  if (!loginId) {
    authMessage.textContent = "Enter an email or mobile number.";
    authMessage.className = "auth-note error";
    return;
  }

  completeFakeAuth({
    name: fakeAuthNameFromValue(loginId),
    loginId,
    mode: "login",
    signedInAt: new Date().toISOString()
  }, "Fake login successful");
});
fakeSignupForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(fakeSignupForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();

  if (!name || !email) {
    authMessage.textContent = "Enter a name and email to create the fake account.";
    authMessage.className = "auth-note error";
    return;
  }

  completeFakeAuth({
    name: fakeAuthNameFromValue(name),
    email,
    mode: "signup",
    signedInAt: new Date().toISOString()
  }, "Fake account created");
});
futurePredictionList?.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-future-action]");
  if (!actionButton) return;
  sendMessage(actionButton.dataset.futureAction);
});
memoryActions?.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-memory-action]");
  if (!button) return;

  if (button.dataset.memoryAction === "consent") {
    const response = await window.KaprukaAPI?.consentMemory?.({
      language_preference: currentLang
    });
    if (response?.success) {
      shoppingMemoryState = { consent: true, memory: response.memory || {} };
      renderShoppingMemory();
      addChatBubble("I will remember only your shopping style, not private delivery details.", "assistant");
      showToast("Shopping Twin memory is on");
    }
  }

  if (button.dataset.memoryAction === "clear") {
    const response = await window.KaprukaAPI?.clearMemory?.();
    if (response?.success) {
      shoppingMemoryState = { consent: false, memory: response.memory || {} };
      renderShoppingMemory();
      showToast("Shopping Twin memory cleared");
    }
  }

  if (button.dataset.memoryAction === "update") {
    const categories = cart.map((item) => getCartItemDisplay(item).category).filter(Boolean);
    const productsInCart = cart.map((item) => getCartItemDisplay(item).title).filter(Boolean);
    await updateShoppingMemory({
      favorite_categories: categories,
      last_products: productsInCart,
      preferred_budget_max: cartSummary?.total || null,
      language_preference: currentLang
    });
    showToast("Shopping Twin preferences updated");
  }
});
deliveryStatus?.addEventListener("click", (event) => {
  if (event.target.closest("[data-delivery-done]")) {
    bootstrap.Modal.getOrCreateInstance(deliveryModalEl).hide();
    showToast("Delivery confirmed");
  }

  if (event.target.closest("[data-delivery-retry]")) {
    showDeliveryForm();
  }
});
checkoutReadyBody?.addEventListener("click", (event) => {
  const payButton = event.target.closest("[data-payment-url]");
  const retryButton = event.target.closest("[data-retry-checkout]");

  if (payButton) {
    const paymentUrl = payButton.dataset.paymentUrl || checkoutOrder?.payment_url || "https://www.kapruka.com/";
    window.open(paymentUrl, "_blank", "noopener");
  }

  if (retryButton) {
    handleCheckout();
  }
});

sendBtn.addEventListener("click", () => sendMessage());
newChatBtn?.addEventListener("click", startNewChat);

messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage();
  }
});

function getSpeechRecognitionCtor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function syncVoiceLangButtons() {
  voiceLangToggle?.querySelectorAll("[data-voice-lang]").forEach((button) => {
    const active = button.dataset.voiceLang === selectedVoiceLang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function setVoiceShoppingState(active, helperText = "") {
  isRecording = active;
  micBtn.classList.toggle("recording", active);
  voiceBtn?.classList.toggle("recording", active);
  voiceShoppingBar?.classList.toggle("listening", active);
  messageInput.placeholder = active ? "Listening... tell Maya what you need." : t().placeholder;
  if (active) {
    stopMayaSpeaking();
    setMayaPresence("listening", MAYA_STATUS_TEXT.listening, "I am listening. Tell Maya what you need.");
  } else if (!isSendingMessage) {
    setMayaPresence("idle", MAYA_STATUS_TEXT.idle, pickMayaMessage("idle"));
  }

  if (helperText && liveStatusText) {
    liveStatusText.textContent = helperText;
  } else if (liveStatusText) {
    liveStatusText.textContent = active ? "Listening... tell Maya what you need." : t().conciergeText;
  }
}

function stopVoiceShopping() {
  if (speechRecognition && isRecording) {
    speechRecognition.stop();
  }
  setVoiceShoppingState(false);
}

function startVoiceShopping() {
  const RecognitionCtor = getSpeechRecognitionCtor();
  if (!RecognitionCtor) {
    const message = "Voice shopping is not supported in this browser yet. You can type it instead.";
    addChatBubble(message, "assistant");
    showToast(message);
    return;
  }

  if (isRecording) {
    stopVoiceShopping();
    return;
  }

  speechRecognition = new RecognitionCtor();
  speechRecognition.lang = selectedVoiceLang;
  speechRecognition.interimResults = true;
  speechRecognition.continuous = false;
  speechRecognition.maxAlternatives = 1;

  let finalTranscript = "";
  let recognitionHadError = false;
  setVoiceShoppingState(true, "Listening... tell Maya what you need.");

  speechRecognition.onresult = (event) => {
    let interimTranscript = "";
    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      const transcript = event.results[index][0]?.transcript || "";
      if (event.results[index].isFinal) {
        finalTranscript += transcript;
      } else {
        interimTranscript += transcript;
      }
    }

    messageInput.value = (finalTranscript || interimTranscript).trim();
  };

  speechRecognition.onerror = (event) => {
    recognitionHadError = true;
    const permissionErrors = ["not-allowed", "service-not-allowed", "audio-capture"];
    const message = permissionErrors.includes(event.error)
      ? "I could not access the microphone. Please allow mic permission or type it instead."
      : "Voice shopping had a small issue. You can type it instead.";
    setVoiceShoppingState(false, message);
    addChatBubble(message, "assistant");
    showToast(message);
  };

  speechRecognition.onend = () => {
    const transcript = messageInput.value.trim();
    setVoiceShoppingState(false);
    if (transcript && !recognitionHadError) {
      sendMessage(transcript, "voice_input");
    }
  };

  try {
    speechRecognition.start();
  } catch (error) {
    setVoiceShoppingState(false);
    showToast("Voice shopping is already listening.");
  }
}

voiceLangToggle?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-voice-lang]");
  if (!button) return;
  selectedVoiceLang = button.dataset.voiceLang;
  localStorage.setItem("kaprukaVoiceLang", selectedVoiceLang);
  syncVoiceLangButtons();
  if (isRecording) {
    stopVoiceShopping();
    startVoiceShopping();
  }
});

micBtn.addEventListener("click", startVoiceShopping);
voiceBtn?.addEventListener("click", startVoiceShopping);

quickReplies.addEventListener("click", (event) => {
  const button = event.target.closest("[data-intent]");
  const apiAction = event.target.closest("[data-api-action]");
  if (button) sendMessage(t().quickMessages[button.dataset.intent], button.dataset.intent);
  if (apiAction) sendMessage(apiAction.dataset.apiAction);
});

document.querySelector(".suggestion-chips").addEventListener("click", (event) => {
  const chip = event.target.closest("[data-chip-message]");
  const button = event.target.closest("[data-suggestion]");
  if (chip) {
    sendMessage(chip.dataset.chipMessage);
    return;
  }
  if (!button) return;
  messageInput.value = t().suggestionMessages[button.dataset.suggestion];
  messageInput.focus();
  composerCoach.querySelector("span").textContent = t().suggestionCoach;
});

function toggleMenu(force) {
  const open = typeof force === "boolean" ? force : !sideNav.classList.contains("open");
  sideNav.classList.toggle("open", open);
  backdrop.classList.toggle("show", open);
}

menuBtn.addEventListener("click", () => toggleMenu());
backdrop.addEventListener("click", () => toggleMenu(false));

themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

languageToggle.addEventListener("click", (event) => {
  const button = event.target.closest("[data-lang]");
  if (!button) return;
  applyLanguage(button.dataset.lang);
});

window.addEventListener("resize", updateSlider);

applyTheme(currentTheme);
applyLanguage(currentLang);
applyFakeAuthState();
repairVisibleEncodingText();
initializeChatHistory();
const textRepairObserver = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    mutation.addedNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        repairVisibleEncodingText(node.parentElement || document.body);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        repairVisibleEncodingText(node);
      }
    });
  });
});
textRepairObserver.observe(document.body, { childList: true, subtree: true });
syncVoiceLangButtons();
renderShoppingMemory();
loadShoppingMemory();
loadInitialLiveProducts();
loadCartFromApi();
