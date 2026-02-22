"use client";

import { useState } from "react";

type Personality = "bold" | "sweet" | "social" | "indulgent";

interface Answer {
  text: string;
  icon: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "Pick a movie genre for a rainy Sunday.",
    answers: [
      { text: "Action / thriller", icon: "💥", personality: "bold" },
      { text: "Rom-com", icon: "💕", personality: "sweet" },
      { text: "Comedy ensemble", icon: "😂", personality: "social" },
      { text: "Fantasy / feel-good", icon: "✨", personality: "indulgent" },
    ],
  },
  {
    question: "Pick your ideal Saturday morning.",
    answers: [
      { text: "Sunrise hike with a thermos", icon: "🥾", personality: "bold" },
      { text: "Farmers market with a pastry", icon: "🥐", personality: "sweet" },
      { text: "Brunch with friends, obviously", icon: "🥂", personality: "social" },
      { text: "Sleep in, then pancakes", icon: "🥞", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a superpower.",
    answers: [
      { text: "Time travel", icon: "⏳", personality: "bold" },
      { text: "Making anyone smile instantly", icon: "😊", personality: "sweet" },
      { text: "Reading minds", icon: "🧠", personality: "social" },
      { text: "Summoning any food on demand", icon: "🍕", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a vacation destination.",
    answers: [
      { text: "Backpacking through Patagonia", icon: "🏔️", personality: "bold" },
      { text: "A charming small town in Italy", icon: "🇮🇹", personality: "sweet" },
      { text: "Tokyo — neon lights and nightlife", icon: "🌃", personality: "social" },
      { text: "An all-inclusive resort with a spa", icon: "🧖", personality: "indulgent" },
    ],
  },
  {
    question: "How do you recharge after a long week?",
    answers: [
      { text: "Push yourself — gym, run, or a new challenge", icon: "💪", personality: "bold" },
      { text: "Bake something or get creative", icon: "🎨", personality: "sweet" },
      { text: "Call up friends and make plans", icon: "📱", personality: "social" },
      { text: "Full self-care mode — bath, snacks, Netflix", icon: "🛁", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a random object to have on your desk forever.",
    answers: [
      { text: "A compass", icon: "🧭", personality: "bold" },
      { text: "A candle that smells incredible", icon: "🕯️", personality: "sweet" },
      { text: "A tiny disco ball", icon: "🪩", personality: "social" },
      { text: "The world's softest blanket", icon: "🧸", personality: "indulgent" },
    ],
  },
];

const personalityData: Record<
  Personality,
  { name: string; coffee: string; tagline: string; emoji: string; color: string }
> = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    emoji: "☕",
    color: "#8B5A2B",
  },
  sweet: {
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    emoji: "🍯",
    color: "#C68B59",
  },
  social: {
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
    emoji: "🦋",
    color: "#A0724A",
  },
  indulgent: {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
    emoji: "🍫",
    color: "#6D4C41",
  },
};

type Screen = "welcome" | "quiz" | "results";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  function handleStart() {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
  }

  function handleAnswer(personality: Personality, index: number) {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);

    setTimeout(() => {
      const newAnswers = [...answers, personality];
      setAnswers(newAnswers);
      setSelectedAnswer(null);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setScreen("results");
      }
    }, 400);
  }

  function calculateResults() {
    const counts: Record<Personality, number> = {
      bold: 0,
      sweet: 0,
      social: 0,
      indulgent: 0,
    };
    answers.forEach((a) => counts[a]++);

    const total = answers.length;
    const results = (Object.keys(counts) as Personality[])
      .map((key) => ({
        personality: key,
        count: counts[key],
        percentage: Math.round((counts[key] / total) * 100),
      }))
      .sort((a, b) => b.percentage - a.percentage);

    return results;
  }

  function handleRetake() {
    setScreen("welcome");
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
  }

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="max-w-lg w-full text-center">
          <div className="text-7xl mb-6">☕</div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-espresso mb-4 leading-tight">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="font-sans text-lg text-brown-medium mb-10 leading-relaxed">
            Answer 6 fun questions and discover which coffee matches your vibe.
          </p>
          <button
            onClick={handleStart}
            className="font-sans font-semibold text-lg px-10 py-4 rounded-full text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
            style={{ backgroundColor: "var(--brown-dark)" }}
          >
            Start the Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const q = questions[currentQuestion];
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="max-w-2xl w-full">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex justify-between font-sans text-sm text-brown-medium mb-2">
              <span>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span>
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-cream-dark overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  backgroundColor: "var(--brown-dark)",
                }}
              />
            </div>
          </div>

          {/* Question card */}
          <div
            className="rounded-2xl p-8 md:p-10 shadow-lg"
            style={{ backgroundColor: "var(--white)" }}
          >
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-espresso mb-8 text-center">
              {q.question}
            </h2>

            <div className="grid gap-4">
              {q.answers.map((answer, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(answer.personality, index)}
                  className={`font-sans text-left w-full p-4 md:p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-md active:scale-[0.98] ${
                    selectedAnswer === index
                      ? "border-brown-dark bg-cream scale-[1.02]"
                      : "border-cream-dark bg-warm-white hover:border-brown-medium"
                  }`}
                >
                  <span className="text-2xl mr-3">{answer.icon}</span>
                  <span className="text-base md:text-lg text-espresso">
                    {answer.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  const results = calculateResults();
  const topResult = results[0];

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-10">
          <div className="text-6xl mb-4">
            {personalityData[topResult.personality].emoji}
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-2">
            You&apos;re a {personalityData[topResult.personality].name}!
          </h1>
          <p className="font-sans text-lg text-brown-medium italic">
            &ldquo;{personalityData[topResult.personality].tagline}&rdquo;
          </p>
        </div>

        {/* Top result card */}
        <div
          className="rounded-2xl p-8 shadow-lg mb-6 text-center text-white"
          style={{ backgroundColor: personalityData[topResult.personality].color }}
        >
          <p className="font-sans text-sm uppercase tracking-widest mb-1 opacity-80">
            Your Perfect Brew
          </p>
          <h2 className="font-serif text-3xl font-bold mb-2">
            {personalityData[topResult.personality].coffee}
          </h2>
          <p className="font-sans text-4xl font-bold">{topResult.percentage}%</p>
          <p className="font-sans text-sm opacity-80">match</p>
        </div>

        {/* All results */}
        <div className="grid gap-3">
          {results.map((result, index) => {
            const data = personalityData[result.personality];
            const isTop = index === 0;
            return (
              <div
                key={result.personality}
                className={`rounded-xl p-5 flex items-center gap-4 transition-all ${
                  isTop ? "ring-2 ring-brown-dark" : ""
                }`}
                style={{ backgroundColor: "var(--white)" }}
              >
                <span className="text-3xl">{data.emoji}</span>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-serif font-semibold text-espresso">
                      {data.name}
                    </h3>
                    <span className="font-sans font-bold text-brown-dark text-lg">
                      {result.percentage}%
                    </span>
                  </div>
                  <p className="font-sans text-sm text-brown-medium mb-2">
                    {data.coffee} — &ldquo;{data.tagline}&rdquo;
                  </p>
                  {/* Percentage bar */}
                  <div className="w-full h-2 rounded-full bg-cream-dark overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: `${result.percentage}%`,
                        backgroundColor: data.color,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Retake button */}
        <div className="text-center mt-10">
          <button
            onClick={handleRetake}
            className="font-sans font-semibold text-lg px-10 py-4 rounded-full text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
            style={{ backgroundColor: "var(--brown-dark)" }}
          >
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
