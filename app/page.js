"use client";

import { useRef, useState } from "react";
import { contractTermsByLanguage, findBannedCategory } from "./rakhi-data";
import { getStrings } from "./translations";

const STEPS = [
  "name",
  "password",
  "nomination",
  "guess",
  "memory",
  "turn",
  "contract",
  "survey",
  "confirmation",
];

// ---------- decorative bits ----------

function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="blob-a absolute -top-24 -left-28 h-72 w-72 rotate-6 rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-pink" />
      <div className="blob-b absolute -bottom-28 -left-20 h-52 w-52 -rotate-6 rounded-[55%_45%_40%_60%/45%_55%_50%_55%] bg-teal" />
      <div className="blob-c absolute -top-16 -right-24 h-60 w-60 rotate-3 rounded-[50%_50%_45%_55%/55%_45%_55%_45%] bg-amber" />
    </div>
  );
}

function Star({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={className}>
      <path d="M12 2l1.8 5.8L20 9l-5.2 3.6L16.5 19 12 15.3 7.5 19l1.7-6.4L4 9l6.2-1.2z" />
    </svg>
  );
}

function Sparkle({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className}>
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
    </svg>
  );
}

function HeartOutline({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={className}>
      <path d="M12 20s-7-4.6-9.5-9C.8 7.8 2.6 4 6.3 4c2 0 3.4 1.1 4.2 2.2C11.3 5.1 12.7 4 14.7 4 18.4 4 20.2 7.8 18 11c-2.5 4.4-6 9-6 9z" />
    </svg>
  );
}

function PaperPlane({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M3 12l18-8-8 18-2.5-6.5L3 12z" />
    </svg>
  );
}

function RakhiMotif({
  className = "",
  animated = false,
  mirrored = false,
  circleSize = "42%",
}) {
  return (
    <div className={`${animated ? "rakhi-sway" : ""} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/rakhi-band.png"
        alt=""
        className={`h-full w-full object-contain ${mirrored ? "-scale-x-100" : ""}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/rakhi-circle.png"
        alt=""
        style={{ height: circleSize, width: circleSize }}
        className={`rakhi-circle-pos absolute left-1/2 top-1/2 object-contain ${
          animated ? "rakhi-spin" : ""
        }`}
      />
    </div>
  );
}

function Squiggle({ className }) {
  return (
    <svg viewBox="0 0 200 20" preserveAspectRatio="none" className={className}>
      <path
        d="M2 12 Q30 2 60 12 T118 12 T176 12"
        fill="none"
        stroke="var(--amber-dark)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Reveal({ children, index = 0, className = "" }) {
  return (
    <div
      className={`animate-reveal ${className}`}
      style={{ animationDelay: `${index * 400}ms` }}
    >
      {children}
    </div>
  );
}

function StickerBadge() {
  return (
    <div className="mb-8 flex flex-col items-center gap-1.5">
      <span className="-rotate-2 rounded-md border-2 border-ink bg-pink px-5 py-1.5 font-display text-base font-bold tracking-widest text-white shadow-[3px_3px_0_0_var(--ink)]">
        RAKHI
      </span>
      <span className="rotate-1 rounded-md border-2 border-ink bg-amber px-5 py-1.5 font-display text-base font-bold tracking-widest text-ink shadow-[3px_3px_0_0_var(--ink)]">
        RENEWAL
      </span>
      <span className="-rotate-1 rounded-md border-2 border-ink bg-teal px-5 py-1.5 font-display text-base font-bold tracking-widest text-white shadow-[3px_3px_0_0_var(--ink)]">
        PORTAL
      </span>
    </div>
  );
}

function Shell({ children, onTouchStart, onTouchEnd, showBadge }) {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-cream">
      <Blobs />
      <PaperPlane className="pointer-events-none absolute left-6 top-8 z-10 h-8 w-8 -rotate-12 text-pink/70" />
      <Star className="pointer-events-none absolute right-10 top-20 z-10 h-6 w-6 text-amber-dark/70" />
      <Star className="pointer-events-none absolute left-8 bottom-36 z-10 h-5 w-5 text-teal-dark/60" />
      <Sparkle className="pointer-events-none absolute right-14 bottom-52 z-10 h-7 w-7 text-pink-dark/50" />
      <HeartOutline className="pointer-events-none absolute left-14 top-40 z-10 h-6 w-6 text-pink-dark/40" />
      <RakhiMotif
        animated
        mirrored
        circleSize="220px"
        className="pointer-events-none absolute -bottom-32 -right-64 z-10 h-[26rem] w-[38rem]"
      />

      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative z-20 mx-auto flex min-h-dvh w-full max-w-md touch-pan-y flex-col items-center justify-center px-6 py-8"
      >
        {showBadge && <StickerBadge />}
        {children}
      </div>
    </div>
  );
}

function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`w-full rounded-full border-2 border-ink bg-amber px-8 py-4 font-display text-xl font-bold text-ink shadow-[5px_5px_0_0_var(--ink)] transition active:translate-x-[4px] active:translate-y-[4px] active:shadow-[1px_1px_0_0_var(--ink)] disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      {children}
    </button>
  );
}

const fieldClass =
  "w-full rounded-2xl border-2 border-dashed border-pink bg-white/80 px-5 py-4 text-center font-body text-xl text-ink outline-none placeholder:text-ink/40 focus:border-solid focus:border-pink-dark";

const smallFieldClass =
  "w-full rounded-xl border-2 border-pink/60 bg-white px-4 py-3 text-left font-body text-2xl leading-snug text-ink outline-none focus:border-pink-dark";

// The Yes/Sign button sits left-anchored at 6% with a 42%-of-container
// width, so its own center is fixed at 6 + 42/2 = 27%. It grows via
// `scale()` as its dodge count climbs; capping that growth at 1.2x keeps
// its right edge from ever eating the entire dodge box, which is what
// leaves the No/Reject button room to land somewhere that doesn't overlap it.
const DODGE_GROWTH_CAP = 1.2;
const dodgeScale = (count) => Math.min(1 + count * 0.12, DODGE_GROWTH_CAP);

const YES_CENTER = 27;
const YES_HALF_WIDTH = 21;
const NO_HALF_WIDTH = 21;
const NO_MARGIN = 3;
const NO_MAX_LEFT = 77; // keeps the No/Reject button's right edge inside the box

// Picks a spot for the No/Reject button that's guaranteed clear of the
// Yes/Sign button at its current (post-dodge) size, instead of a plain
// random point that can land right on top of it.
function dodgePosition(nextCount) {
  const yesRightEdge = YES_CENTER + YES_HALF_WIDTH * dodgeScale(nextCount);
  const safeMin = Math.min(yesRightEdge + NO_MARGIN + NO_HALF_WIDTH, NO_MAX_LEFT);
  const left = safeMin + Math.random() * (NO_MAX_LEFT - safeMin);
  const top = 10 + Math.random() * 70;
  return { top: `${top}%`, left: `${left}%` };
}

// Owns its own dodge state so it resets automatically whenever it's
// unmounted and remounted (e.g. re-entering this step) instead of carrying
// a stale scale/position over from a previous playthrough.
function DodgeButtonPair({
  className = "",
  style,
  primaryLabel,
  primaryClassName = "",
  onPrimary,
  secondaryLabel,
  secondaryClassName = "",
}) {
  const [dodgeCount, setDodgeCount] = useState(0);
  const [dodgePos, setDodgePos] = useState({ top: "50%", left: "73%" });
  const scale = dodgeScale(dodgeCount);

  function dodge() {
    const nextCount = Math.min(dodgeCount + 1, 8);
    setDodgeCount(nextCount);
    setDodgePos(dodgePosition(nextCount));
  }

  return (
    <div
      style={style}
      className={`relative h-40 w-full overflow-hidden rounded-2xl border-2 border-dashed border-teal bg-white/60 ${className}`}
    >
      <button
        style={{ left: "6%", top: "50%", transform: `translateY(-50%) scale(${scale})` }}
        onClick={onPrimary}
        className={`absolute w-[42%] rounded-full border-2 border-ink bg-amber font-display font-bold text-ink shadow-[3px_3px_0_0_var(--ink)] transition-transform duration-200 ${primaryClassName}`}
      >
        {primaryLabel}
      </button>
      <button
        onMouseEnter={dodge}
        onPointerDown={(e) => {
          e.preventDefault();
          dodge();
        }}
        style={{ top: dodgePos.top, left: dodgePos.left, transform: "translate(-50%, -50%)" }}
        className={`absolute w-[42%] rounded-full border-2 border-ink/30 bg-white font-display font-bold text-ink/60 transition-all duration-150 ${secondaryClassName}`}
      >
        {secondaryLabel}
      </button>
    </div>
  );
}

export default function Home() {
  const [stepIndex, setStepIndex] = useState(0);
  const [firstName, setFirstName] = useState("");
  const [nameError, setNameError] = useState("");
  const [isCheckingName, setIsCheckingName] = useState(false);
  const [language, setLanguage] = useState("English");
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isCheckingPassword, setIsCheckingPassword] = useState(false);
  const [person, setPerson] = useState(null);
  const [message, setMessage] = useState("");
  const [awesomeScore, setAwesomeScore] = useState(8);
  const [sliderPos, setSliderPos] = useState(8);
  const [improveInput, setImproveInput] = useState("");
  const [improveError, setImproveError] = useState("");
  const [improveAccepted, setImproveAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [guessInput, setGuessInput] = useState("");
  const [guessVerdict, setGuessVerdict] = useState("");
  const [isJudgingGuess, setIsJudgingGuess] = useState(false);
  const [feedbackReply, setFeedbackReply] = useState("");
  const [isGeneratingReply, setIsGeneratingReply] = useState(false);

  const touchStartX = useRef(null);
  const step = STEPS[stepIndex];
  const t = getStrings(language);
  const personContractTerms = person?.contract
    ? person.contract
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
    : [];
  const contractTerms =
    personContractTerms.length > 0
      ? personContractTerms
      : contractTermsByLanguage[language] || contractTermsByLanguage.English;

  function goTo(name) {
    setStepIndex(STEPS.indexOf(name));
  }

  async function checkName() {
    setIsCheckingName(true);
    setNameError("");
    try {
      const res = await fetch("/api/check-name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: firstName }),
      });
      const data = await res.json();
      if (data.status === "exact") {
        setLanguage(data.language || "English");
        setIsDemoMode(Boolean(data.demoMode));
        goTo("password");
      } else if (data.status === "close") {
        setNameError("Did you forget your first name spelling?");
      } else {
        setNameError("Sorry, you didn't make it to the VIP list.");
      }
    } catch {
      setNameError("couldn't reach the server, try again.");
    } finally {
      setIsCheckingName(false);
    }
  }

  async function checkPassword() {
    setIsCheckingPassword(true);
    setPasswordError("");
    try {
      const res = await fetch("/api/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: firstName, passcode: passwordInput }),
      });
      if (!res.ok) {
        setPasswordError(t.wrongPassword);
        return;
      }
      const data = await res.json();
      setPerson(data);
      goTo("nomination");
    } catch {
      setPasswordError(t.networkError);
    } finally {
      setIsCheckingPassword(false);
    }
  }

  async function submitGuess() {
    setIsJudgingGuess(true);
    setGuessVerdict("");
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "judge-guess",
          guess: guessInput,
          memory: person.memory,
          followUpAfterMemory: person.followUpAfterMemory,
          tone: person.tone,
          language: person.language,
        }),
      });
      const data = await res.json();
      setGuessVerdict(data.text);
    } catch {
      setGuessVerdict("Eh, close enough. Let me refresh your memory...");
    } finally {
      setIsJudgingGuess(false);
    }
  }

  function checkImprovement() {
    const category = findBannedCategory(improveInput);
    if (category) {
      const messageByCategory = {
        marriage: t.invalidAnswer,
        domestic: t.invalidAnswerDomestic,
        religious: t.invalidAnswerReligious,
      };
      setImproveError(messageByCategory[category] || t.invalidAnswer);
      setImproveAccepted(false);
      return;
    }
    if (improveInput.trim().length === 0) {
      setImproveError(t.giveMeSomething);
      setImproveAccepted(false);
      return;
    }
    setImproveError("");
    setImproveAccepted(true);
    generateFeedbackReply();
  }

  async function generateFeedbackReply() {
    setIsGeneratingReply(true);
    setFeedbackReply("");
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "feedback-reply",
          improvement: improveInput,
          tone: person.tone,
          language: person.language,
        }),
      });
      const data = await res.json();
      setFeedbackReply(data.text);
    } catch {
      setFeedbackReply(
        "Thank you, your feedback has been noted (and might be ignored depending on headspace)."
      );
    } finally {
      setIsGeneratingReply(false);
    }
  }

  async function submitAndFinish() {
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: firstName,
          category: person?.category || "",
          note: message,
          awesomeScore,
          improvement: improveInput,
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      goTo("confirmation");
    } catch {
      setSubmitError(t.submitErrorMsg);
    } finally {
      setIsSubmitting(false);
    }
  }

  // Which steps a left-swipe can advance, and under what condition — mirrors
  // each step's PrimaryButton exactly. Steps needing a deliberate tap (the
  // memory dodge-game, the multi-field survey) are left out on purpose.
  const stepActions = {
    name: {
      enabled: Boolean(firstName.trim()) && !isCheckingName,
      onNext: checkName,
    },
    password: {
      enabled: Boolean(passwordInput) && !isCheckingPassword,
      onNext: checkPassword,
    },
    nomination: { enabled: true, onNext: () => goTo("guess") },
    guess: guessVerdict
      ? { enabled: true, onNext: () => goTo("memory") }
      : {
          enabled: Boolean(guessInput.trim()) && !isJudgingGuess,
          onNext: submitGuess,
        },
    turn: { enabled: true, onNext: () => goTo("contract") },
  };
  const swipeAction = stepActions[step];

  const swipeIgnoreTags = new Set(["INPUT", "TEXTAREA", "SELECT", "BUTTON"]);

  function handleTouchStart(e) {
    touchStartX.current = swipeIgnoreTags.has(e.target.tagName)
      ? null
      : e.touches[0].clientX;
  }

  function handleTouchEnd(e) {
    if (touchStartX.current === null) return;
    const startX = touchStartX.current;
    touchStartX.current = null;
    const deltaX = e.changedTouches[0].clientX - startX;
    const threshold = 60;
    if (deltaX < -threshold && swipeAction?.enabled) {
      swipeAction.onNext();
    } else if (deltaX > threshold && stepIndex > 0) {
      goTo(STEPS[stepIndex - 1]);
    }
  }

  return (
    <Shell
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      showBadge={step === "name"}
    >
    <div key={step} className="w-full animate-step-in">
      {step === "name" && (
        <div className="flex flex-col items-center gap-5 text-center">
          <Reveal index={0}>
            <h1 className="font-display text-4xl font-extrabold leading-tight text-ink">
              What&apos;s your{" "}
              <span className="block font-script text-6xl font-bold text-pop">
                first name?
              </span>
            </h1>
          </Reveal>
          <Reveal index={1}>
            <Squiggle className="-mt-2 h-4 w-44 text-amber-dark" />
          </Reveal>
          <Reveal index={2} className="w-full">
            <input
              autoFocus
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                setNameError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && firstName.trim() && checkName()}
              placeholder="Type your first name"
              className={fieldClass}
            />
          </Reveal>
          {nameError && (
            <p className="animate-reveal font-body text-sm font-bold text-pop">
              {nameError}
            </p>
          )}
          <Reveal index={3} className="w-full">
            <PrimaryButton
              disabled={!firstName.trim() || isCheckingName}
              onClick={checkName}
            >
              {isCheckingName ? "Checking..." : <>Let&apos;s go! →</>}
            </PrimaryButton>
          </Reveal>
        </div>
      )}

      {step === "password" && (
        <div className="flex flex-col items-center gap-5 text-center">
          <Reveal index={0}>
            <h1 className="font-display text-3xl font-extrabold text-ink">
              {t.passwordHeadingPre(firstName)}{" "}
              <span className="font-script text-4xl text-pop">
                {t.passwordHeadingAccent}
              </span>
            </h1>
          </Reveal>
          <Reveal index={1} className="w-full">
            <input
              autoFocus
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && checkPassword()}
              placeholder={t.passwordPlaceholder}
              className={fieldClass}
            />
          </Reveal>
          {passwordError && (
            <p className="animate-reveal font-body text-sm font-bold text-pop">
              {passwordError}
            </p>
          )}
          {isDemoMode && (
            <Reveal index={2}>
              <p className="font-body text-xs text-ink/50">{t.demoHint}</p>
            </Reveal>
          )}
          <Reveal index={3} className="w-full">
            <PrimaryButton
              onClick={checkPassword}
              disabled={!passwordInput || isCheckingPassword}
            >
              {isCheckingPassword ? t.checkingButton : t.unlockButton}
            </PrimaryButton>
          </Reveal>
        </div>
      )}

      {step === "nomination" && (
        <div className="flex flex-col items-center gap-3 text-center">
          <Reveal index={0}>
            <p className="text-6xl">🏆</p>
          </Reveal>
          <Reveal index={1}>
            <p className="font-newsy text-4xl font-bold italic text-pop">
              {t.breakingNews}
            </p>
          </Reveal>
          <Reveal index={2}>
            <p className="font-body text-3xl text-ink">{t.nominatedFor}</p>
          </Reveal>
          <Reveal index={3} className="w-full">
            <div
              className="w-full overflow-hidden border-2 border-ink bg-yellow-bright px-9 py-5"
              style={{
                clipPath:
                  "polygon(8% 0%, 92% 0%, 100% 50%, 92% 100%, 8% 100%, 0% 50%)",
                filter: "drop-shadow(3px 5px 0 var(--ink))",
              }}
            >
              <p className="whitespace-nowrap text-center font-display text-2xl font-extrabold leading-tight text-ink">
                {person.awardTitle || `${person.category} of the Year`}
              </p>
            </div>
          </Reveal>
          <Reveal index={4} className="mt-3">
            <p className="font-body text-xl leading-relaxed text-ink">{t.alsoWon}</p>
          </Reveal>
          <Reveal index={5}>
            <p className="font-script text-3xl text-neutral-600">{t.mayWonder}</p>
          </Reveal>
          <Reveal index={6} className="w-full">
            <PrimaryButton onClick={() => goTo("guess")}>{t.goOnButton}</PrimaryButton>
          </Reveal>
        </div>
      )}

      {step === "guess" && (
        <div className="flex flex-col items-center gap-5 text-center">
          <Reveal index={0}>
            <h1 className="font-display text-3xl font-extrabold text-ink">
              {t.guessHeadingPre}{" "}
              <span className="font-script text-4xl text-pop">
                {t.guessHeadingAccent}
              </span>
            </h1>
          </Reveal>
          <Reveal index={1} className="w-full">
            <textarea
              autoFocus
              value={guessInput}
              onChange={(e) => setGuessInput(e.target.value)}
              rows={2}
              placeholder={t.guessPlaceholder}
              className={smallFieldClass}
            />
          </Reveal>

          {guessVerdict && (
            <p className="animate-reveal w-full rotate-1 rounded-xl border-2 border-ink bg-amber/30 p-4 font-script text-2xl text-ink shadow-[3px_3px_0_0_var(--ink)]">
              {guessVerdict}
            </p>
          )}

          {!guessVerdict ? (
            <Reveal index={2} className="w-full">
              <PrimaryButton
                onClick={submitGuess}
                disabled={!guessInput.trim() || isJudgingGuess}
              >
                {isJudgingGuess ? t.thinkingButton : t.submitGuessButton}
              </PrimaryButton>
            </Reveal>
          ) : (
            <div className="animate-reveal w-full">
              <PrimaryButton onClick={() => goTo("memory")}>
                {t.seeHowCloseButton}
              </PrimaryButton>
            </div>
          )}
        </div>
      )}

      {step === "memory" && (
        <div className="flex flex-col items-center gap-6 text-center">
          <Reveal index={0}>
            <p className="font-body text-xl leading-relaxed text-ink">
              {t.becauseRemember(person.memory)}
            </p>
          </Reveal>
          <Reveal index={1}>
            <p className="font-display text-xl font-bold text-ink">{t.doYouRemember}</p>
          </Reveal>
          <DodgeButtonPair
            style={{ animationDelay: "800ms" }}
            className="animate-reveal"
            primaryLabel={t.yesLabel}
            primaryClassName="px-3 py-3 text-lg"
            onPrimary={() => goTo("turn")}
            secondaryLabel={t.noLabel}
            secondaryClassName="px-3 py-3 text-lg"
          />
          <Reveal index={3}>
            <p className="font-body text-xs text-ink/50">{t.dodgeHint}</p>
          </Reveal>
        </div>
      )}

      {step === "turn" && (
        <div className="flex flex-col items-center gap-5 text-center">
          <Reveal index={0}>
            <p className="whitespace-pre-line font-body text-xl leading-relaxed text-ink">
              {person.followUpAfterMemory || t.turnFallback}
            </p>
          </Reveal>
          <Reveal index={1}>
            <p className="animate-pulse text-4xl">🥁🥁🥁</p>
          </Reveal>
          <Reveal index={2} className="w-full">
            <PrimaryButton onClick={() => goTo("contract")}>...</PrimaryButton>
          </Reveal>
        </div>
      )}

      {step === "contract" && (
        <div className="flex flex-col items-center gap-5 text-center">
          <Reveal index={0}>
            <h1 className="font-display text-2xl font-extrabold leading-relaxed text-ink">
              {t.contractHeadingPre}{" "}
              <span className="font-script text-4xl text-pop">
                {t.contractHeadingAccent}
              </span>{" "}
              {t.contractHeadingPost}
            </h1>
          </Reveal>
          <Reveal index={1} className="w-full">
            <ul className="w-full space-y-2 rounded-2xl border-2 border-dashed border-ink bg-white/80 p-4 text-left font-body text-base leading-relaxed text-ink">
              {contractTerms.map((term, i) => (
                <li key={i}>
                  <span className="font-display font-extrabold text-pop">{i + 1}.</span>{" "}
                  {term}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal index={2} className="w-full">
            <DodgeButtonPair
              primaryLabel={t.signRenewButton}
              primaryClassName="px-2 py-3 text-sm leading-tight"
              onPrimary={() => goTo("survey")}
              secondaryLabel={t.rejectButton}
              secondaryClassName="px-2 py-3 text-sm leading-tight"
            />
          </Reveal>
        </div>
      )}

      {step === "survey" && (
        <div className="flex w-full flex-col items-center gap-5 text-center">
          <Reveal index={0}>
            <h1 className="font-display text-3xl font-extrabold text-ink">
              {t.oneLastThing}
            </h1>
          </Reveal>

          <Reveal index={1} className="w-full text-left">
            <label className="mb-1 block font-display text-base font-bold text-neutral-600">
              {t.writeToHerLabel}
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={2}
              className={smallFieldClass}
            />
          </Reveal>

          <Reveal index={2} className="w-full text-left">
            <label className="mb-1 block font-display text-base font-bold text-neutral-600">
              {t.awesomeLabel}
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={1}
                max={10}
                value={sliderPos}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  const delta = Math.abs(next - sliderPos);
                  setSliderPos(next);
                  if (delta > 0) setAwesomeScore((prev) => prev + delta);
                }}
                style={{ accentColor: "var(--teal)" }}
                className="flex-1"
              />
              <span className="w-8 text-center font-display font-extrabold text-pop">
                {awesomeScore}
              </span>
            </div>
          </Reveal>

          <Reveal index={3} className="w-full text-left">
            <label className="mb-1 block font-display text-base font-bold text-neutral-600">
              {t.workOnLabel}
            </label>
            <input
              value={improveInput}
              onChange={(e) => {
                setImproveInput(e.target.value);
                setImproveAccepted(false);
                setImproveError("");
              }}
              className={smallFieldClass}
            />
            {improveError && (
              <p className="animate-reveal mt-1 font-body text-sm font-bold text-pop">
                {improveError}
              </p>
            )}
            {improveAccepted && (
              <p className="animate-reveal mt-1 font-script text-xl text-neutral-600">
                {isGeneratingReply ? "..." : feedbackReply}
              </p>
            )}
          </Reveal>

          {submitError && (
            <p className="animate-reveal font-body text-sm font-bold text-pop">
              {submitError}
            </p>
          )}
          <Reveal index={4} className="w-full">
            {!improveAccepted ? (
              <PrimaryButton onClick={checkImprovement}>{t.submitButton}</PrimaryButton>
            ) : (
              <PrimaryButton onClick={submitAndFinish} disabled={isSubmitting || isGeneratingReply}>
                {isSubmitting ? t.savingButton : t.finishButton}
              </PrimaryButton>
            )}
          </Reveal>
        </div>
      )}

      {step === "confirmation" && (
        <div className="flex flex-col items-center gap-5 text-center">
          <Reveal index={0}>
            <h1 className="font-display text-3xl font-extrabold text-pop">
              {person.finalMessage || "Congrats on renewing one more year of our bond!"}
            </h1>
          </Reveal>
          <Reveal index={1}>
            <p className="font-script text-3xl text-neutral-600">
              {person.name || firstName},{" "}
              {person.awardTitle || `${person.category} of the Year`},{" "}
              {new Date().getFullYear()}.
            </p>
          </Reveal>
          <button
            onClick={() => {
              setStepIndex(0);
              setFirstName("");
              setNameError("");
              setLanguage("English");
              setIsDemoMode(false);
              setPasswordInput("");
              setPasswordError("");
              setPerson(null);
              setMessage("");
              setAwesomeScore(8);
              setSliderPos(8);
              setImproveInput("");
              setImproveError("");
              setImproveAccepted(false);
              setSubmitError("");
              setGuessInput("");
              setGuessVerdict("");
              setFeedbackReply("");
            }}
            style={{ animationDelay: "800ms" }}
            className="animate-reveal font-body text-sm text-ink/50 underline"
          >
            {t.startOverLink}
          </button>
        </div>
      )}
    </div>
      {swipeAction?.enabled && (
        <p className="animate-swipe-hint mt-4 font-body text-xs text-ink/40">
          swipe or tap to continue →
        </p>
      )}
    </Shell>
  );
}
