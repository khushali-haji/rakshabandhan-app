import { NextResponse } from "next/server";
import { askGemini, isGeminiConfigured } from "@/lib/gemini";

function fallbackFor(mode) {
  if (mode === "judge-guess") {
    return "Eh, close enough. Let me refresh your memory...";
  }
  return "Thank you, your feedback has been noted (and might be ignored depending on headspace).";
}

export async function POST(request) {
  const body = await request.json();
  const { mode, tone, language } = body;

  if (!isGeminiConfigured()) {
    return NextResponse.json({ text: fallbackFor(mode), fallback: true });
  }

  const toneLine = tone ? `Voice/tone to use: ${tone}.` : "";
  const languageLine = language
    ? `CRITICAL LANGUAGE RULE: your entire reply must be written in ${language}. This applies no matter what language or script the user's own text below is written in — even if they wrote in English or in romanized/Latin-script ${language}, you must still reply only in ${language} script. Do not mirror their language, do not switch languages mid-reply, do not add an English translation alongside it.${
        language.toLowerCase() === "gujarati"
          ? " Use the respectful/formal તમે and તમને pronoun forms and matching verb conjugations (e.g. કરો, જુઓ, લખો), never the informal તું or તને forms."
          : ""
      }`
    : "Reply in English.";
  const styleRules = `Writing rules, follow all of them: Never use an em dash (—) anywhere, use a comma or a period instead. Never use "rule of three" phrasing (do not list three adjectives or three items in a row). Write like a real person casually texting a friend, the way Indian English is actually spoken and typed day to day, not like a formal AI assistant. Keep the entire reply to 1-2 short lines, nothing longer.`;
  const languageReminder = language
    ? ` Reminder: reply only in ${language}, regardless of the language above.`
    : "";

  let systemInstruction;
  let userText;

  if (mode === "judge-guess") {
    const { memory, followUpAfterMemory, guess } = body;
    systemInstruction = `You are a witty, texting-style Rakshabandhan chatbot. The user just guessed why they were nominated for an award. The real reason is tied to this memory: "${memory}" and this follow-up thought: "${followUpAfterMemory}". Judge their guess as spot-on, close, or way off, and make that judgement clear. Don't fully explain the memory yet, just react to their guess and tease that the real story is coming next. ${toneLine} ${languageLine} ${styleRules} No quotation marks around your reply.`;
    userText = `Their guess: "${guess}"${languageReminder}`;
  } else if (mode === "feedback-reply") {
    const { improvement } = body;
    systemInstruction = `You are the person who made this app, speaking in first person as yourself ("I"/"me"). The user was just asked what YOU (not some third person) could work on, and they answered. Reply as yourself, personally reacting to their specific answer about you in the first person, like you just read it and are texting back your own reaction. Do not describe this as "the user" or "they" or refer to yourself in third person, you are the one being critiqued and you are the one replying. ${toneLine} ${languageLine} ${styleRules} No quotation marks around your reply.`;
    userText = `Their answer about what I could work on: "${improvement}"${languageReminder}`;
  } else {
    return NextResponse.json({ error: "Unknown mode" }, { status: 400 });
  }

  try {
    const text = await askGemini(systemInstruction, userText);
    return NextResponse.json({ text });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ text: fallbackFor(mode), fallback: true });
  }
}
