// Fallback used only when Google Sheets env vars aren't set yet (local demo).
export const people = {
  demo: {
    firstName: "Demo",
    password: "rakhi2026",
    category: "Bestie",
    language: "English",
    awardTitle: "Bestie of the Year",
    memory: "you showed up at 2am with maggi because I said I was 'fine'",
    followUpAfterMemory:
      "Yeah, I thought so. Well — I just wanted to take a moment this Rakshabandhan to actually thank you. And also...",
    finalMessage: "Congrats on renewing one more year of our bond!",
    tone: "Warm, playful, sarcastic best-friend energy.",
  },
};

export const contractTermsByLanguage = {
  English: [
    "Continued tolerance of my chaos. No refunds, no exceptions.",
    "Free emotional-support sessions, disguised as “just venting,” unlimited.",
    "Emergency snack/ride/backup availability remains active 24/7.",
    "Mutual roasting rights remain fully intact and unregulated.",
    "This contract auto-renews every Rakshabandhan whether you like it or not.",
  ],
  Gujarati: [
    "મારા ચાળા સહન કરવાનું ચાલુ રાખવાનું છે. કોઈ રિફંડ નહીં, કોઈ બહાનું નહીં.",
    "ફ્રી ઈમોશનલ-સપોર્ટ સેશન્સ, જે “બસ મન હલકું કરવું છે” ના નામે ચાલશે, અનલિમિટેડ.",
    "ઈમરજન્સી નાસ્તો/રાઈડ/બેકઅપ 24/7 એક્ટિવ રહેશે.",
    "એકબીજાની મજાક ઉડાવવાનો હક પૂરેપૂરો અકબંધ રહેશે.",
    "આ કોન્ટ્રાક્ટ દર રક્ષાબંધને ઓટોમેટિક રિન્યુ થશે, તમને ગમે કે ના ગમે.",
  ],
};

// Each category has its own tailored "invalid" response (see translations.js:
// invalidAnswer / invalidAnswerDomestic / invalidAnswerReligious).
export const bannedWordCategories = [
  {
    id: "marriage",
    words: [
      // weight/diet — kept bucketed here, uses the generic message
      "diet",
      "weight",

      // marriage/wedding — English
      "shaadi",
      "marriage",
      "married",
      "marry",
      "marrying",
      "wedding",
      "weds",
      "matrimony",
      "matrimonial",
      "husband",
      "wife",
      "spouse",
      "groom",
      "bride",
      "fiance",
      "fiancé",
      "fiancée",
      "engagement",
      "engaged",
      "proposal",
      "rishta",
      "rishte",
      "vivah",
      "sagai",
      "mangni",
      "settle down",
      "suitable boy",
      "suitable girl",
      "biodata",
      "boy",
      "jamai",
      "son-in-law",
      "daughter-in-law",
      "bahu",
      "in-laws",
      "sasural",

      // weight/diet, marriage/wedding — Gujarati
      "વજન",
      "ડાયેટ",
      "લગ્ન",
      "શાદી",
      "પરણ",
      "જમાઈ",
      "સાસરે",
      "સાસરિયા",
      "વહુ",
      "વર",
      "કન્યા",
      "પતિ",
      "પત્ની",
      "સગાઈ",
      "મંગની",
      "છોકરો",
    ],
  },
  {
    id: "domestic",
    words: [
      // cooking/cleaning/housework — English
      "cooking",
      "cook",
      "cleaning",
      "clean",
      "housework",
      "house work",
      "chores",
      "chore",
      "dishes",
      "laundry",
      "kitchen",

      // cooking/cleaning/housework — Gujarati
      "રસોઈ",
      "સાફસફાઈ",
      "સફાઈ",
      "ઘરકામ",
      "કામકાજ",
      "વાસણ",
    ],
  },
  {
    id: "religious",
    words: [
      // religion/Jainism/puja — English
      "jainism",
      "jain",
      "religion",
      "religious",
      "puja",
      "pooja",
      "temple",
      "prayer",
      "praying",
      "fasting",
      "upvas",
      "paryushan",
      "samvatsari",

      // religion/Jainism/puja — Gujarati
      "ધર્મ",
      "પૂજા",
      "જૈન",
      "મંદિર",
      "ઉપવાસ",
      "પર્યુષણ",
    ],
  },
];

// Returns the id of the first banned category whose word appears in `text`,
// or null if none match.
export function findBannedCategory(text) {
  const lower = text.toLowerCase();
  const hit = bannedWordCategories.find((cat) =>
    cat.words.some((w) => lower.includes(w))
  );
  return hit ? hit.id : null;
}
