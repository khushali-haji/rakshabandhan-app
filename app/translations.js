// Static UI copy, switched per-person by their sheet's Language column.
// The name-entry screen always stays English since we don't know who's
// typing yet — everything from the password screen onward switches.
//
// Gujarati strings here are informal/colloquial, written the way people
// actually text — common English words spelled out in Gujarati script
// (e.g. "સિક્રેટ" for secret) rather than formal literary Gujarati.
// AI-drafted: worth a native read-through before this goes out for real.

export const translations = {
  English: {
    passwordHeadingPre: (name) => `Hi ${name}. What's your`,
    passwordHeadingAccent: "super secret password?",
    passwordPlaceholder: "Password",
    wrongPassword: "nice try, wrong password. try again.",
    networkError: "couldn't reach the server, try again.",
    unlockButton: "Unlock",
    checkingButton: "Checking...",
    demoHint: "(demo password: rakhi2026 — until the sheet is wired up)",

    breakingNews: "Breaking News",
    nominatedFor: "You've been nominated for",
    alsoWon: "You also won. There was no voting. I decided.",
    mayWonder: "You may wonder why.",
    goOnButton: "Go on...",

    guessHeadingPre: "So...",
    guessHeadingAccent: "why do you think?",
    guessPlaceholder: "take a guess...",
    submitGuessButton: "Submit guess",
    thinkingButton: "Thinking...",
    seeHowCloseButton: "Let's see how close you were",

    becauseRemember: (memory) => `Because remember when ${memory}`,
    doYouRemember: "Do you remember?",
    yesLabel: "Yes",
    noLabel: "No",
    dodgeHint: "(try clicking No. i dare you.)",
    turnFallback:
      "Yeah, I thought so. Well — I just wanted to take a moment this Rakshabandhan to actually thank you. And also...",

    signRenewButton: "Sign & Renew",
    rejectButton: "Reject & Negotiate",
    contractHeadingPre: "May we",
    contractHeadingAccent: "renew our contract",
    contractHeadingPost: "for another year of our relationship?",

    oneLastThing: "One last thing.",
    writeToHerLabel: "Anything you want to write to me:",
    awesomeLabel: "How awesome am I, 1-10?",
    workOnLabel: "What's something that I can work on?",
    invalidAnswer: "Invalid. Try something non-marriage related.",
    invalidAnswerDomestic: "Invalid. Try something a little more feminist, not chores.",
    invalidAnswerReligious: "Invalid. Try something a little less religious.",
    giveMeSomething: "come on, give me something.",
    submitButton: "Submit",
    finishButton: "Finish",
    savingButton: "Saving...",
    submitErrorMsg: "couldn't save that, try again.",

    startOverLink: "start over",
  },

  Gujarati: {
    passwordHeadingPre: (name) => `હેય ${name},`,
    passwordHeadingAccent: "તમારો સિક્રેટ પાસવર્ડ શું છે?",
    passwordPlaceholder: "પાસવર્ડ",
    wrongPassword: "સરસ પ્રયત્ન, પણ પાસવર્ડ ખોટો છે. ફરી ટ્રાય કરો.",
    networkError: "સર્વર સુધી પહોંચાયું નહીં, ફરી ટ્રાય કરો.",
    unlockButton: "અનલોક કરો",
    checkingButton: "ચેક કરું છું...",
    demoHint: "(demo password: rakhi2026 — until the sheet is wired up)",

    breakingNews: "બ્રેકિંગ ન્યૂઝ",
    nominatedFor: "તમારા માટે નોમિનેશન છે",
    alsoWon: "અને જીત પણ થઈ ગઈ. કોઈ વોટિંગ નહોતું, મેં જ નક્કી કરી લીધું.",
    mayWonder: "તમને થતું હશે કેમ.",
    goOnButton: "આગળ વધો...",

    guessHeadingPre: "તો...",
    guessHeadingAccent: "તમને શું લાગે છે?",
    guessPlaceholder: "એક ગેસ કરી લો...",
    submitGuessButton: "ગેસ સબમિટ કરો",
    thinkingButton: "વિચારું છું...",
    seeHowCloseButton: "ચાલો, જવાબ કેટલો સાચો હતો એ જોઈએ",

    becauseRemember: (memory) => `કારણ કે યાદ છે, ${memory}`,
    doYouRemember: "તમને યાદ છે?",
    yesLabel: "હા",
    noLabel: "ના",
    dodgeHint: "('ના' પર ક્લિક કરી જુઓ. હિંમત છે?)",
    turnFallback:
      "હા, મને ખબર જ હતી. બસ આ રક્ષાબંધન પર તમારો આભાર માનવો હતો. અને ઉપરાંત...",

    signRenewButton: "સાઈન કરી રિન્યુ કરો",
    rejectButton: "ના પાડી નેગોશિયેટ કરો",
    contractHeadingPre: "શું આપણે",
    contractHeadingAccent: "કોન્ટ્રાક્ટ રિન્યુ",
    contractHeadingPost: "કરીએ, આ 'જે પણ છે' એનો, એક વર્ષ માટે?",

    oneLastThing: "છેલ્લી એક વાત.",
    writeToHerLabel: "અને કંઈ મારા બારામાં લખવું હોય તો:",
    awesomeLabel: "એ કેટલી અવસમ છે, 1-10?",
    workOnLabel: "અને મારે શેના પર કામ કરવાની જરૂર છે?",
    invalidAnswer: "આ જવાબ નહીં ચાલે. લગ્ન સિવાય કંઈક બીજું ટ્રાય કરો.",
    invalidAnswerDomestic: "આ જવાબ નહીં ચાલે. ઘરકામ નહીં, થોડું ફેમિનિસ્ટ ટ્રાય કરો.",
    invalidAnswerReligious: "આ જવાબ નહીં ચાલે. ધર્મ સિવાય કંઈક બીજું ટ્રાય કરો.",
    giveMeSomething: "ચાલો ને, કંઈક તો લખો.",
    submitButton: "સબમિટ કરો",
    finishButton: "પૂરું કરો",
    savingButton: "સેવ કરું છું...",
    submitErrorMsg: "એ સેવ ના થયું, ફરી ટ્રાય કરો.",

    startOverLink: "ફરી શરૂ કરો",
  },
};

export function getStrings(language) {
  return translations[language] || translations.English;
}
