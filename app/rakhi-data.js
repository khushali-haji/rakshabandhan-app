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

export const bannedSurveyWords = [
  // weight/diet — kept as-is
  "diet",
  "weight",

  // cooking
  "cooking",
  "cook",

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

  // weight/diet, cooking, marriage/wedding — Gujarati
  "વજન",
  "ડાયેટ",
  "રસોઈ",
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
];
