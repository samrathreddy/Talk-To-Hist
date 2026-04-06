import { useCallback, useEffect, useRef } from "react";
import { useLocation } from "wouter";

const FIGURES = [
  {
    id: "tesla",
    name: "Nikola Tesla",
    years: "1856–1943",
    title: "Inventor & Visionary",
    initial: "T",
    description: "Master of electricity, prophet of the wireless age",
  },
  {
    id: "lincoln",
    name: "Abraham Lincoln",
    years: "1809–1865",
    title: "16th US President",
    initial: "L",
    description: "Uniter of a nation, abolisher of slavery",
  },
  {
    id: "einstein",
    name: "Albert Einstein",
    years: "1879–1955",
    title: "Theoretical Physicist",
    initial: "E",
    description: "Architect of relativity, philosopher of the cosmos",
  },
  {
    id: "gandhi",
    name: "Mahatma Gandhi",
    years: "1869–1948",
    title: "Father of the Nation",
    initial: "G",
    description: "Champion of nonviolence, liberator of India",
  },
  {
    id: "cleopatra",
    name: "Cleopatra VII",
    years: "69–30 BC",
    title: "Queen of Egypt",
    initial: "C",
    description: "Last pharaoh, ruler of the ancient world",
  },
];

const NUM_PARTICLES = 30;

function Particles() {
  return (
    <div className="particles-container">
      {Array.from({ length: NUM_PARTICLES }).map((_, i) => {
        const size = Math.random() * 4 + 1;
        const left = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 15;
        const drift = (Math.random() - 0.5) * 120;
        return (
          <div
            key={i}
            className="particle"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
              "--drift": `${drift}px`,
            } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}

export default function Landing() {
  const [, navigate] = useLocation();

  const handleSummon = useCallback(
    (figureId: string) => {
      navigate(`/chat/${figureId}`);
    },
    [navigate]
  );

  return (
    <div className="relative min-h-screen" style={{ background: "#080808" }}>
      <Particles />

      <div className="relative z-10 flex flex-col items-center px-4 py-12 md:py-20">
        {/* Header */}
        <div className="text-center mb-4">
          <div className="gold-divider w-48 mx-auto mb-8" />
          <h1
            className="title-flicker font-serif text-6xl md:text-8xl lg:text-9xl font-black tracking-widest mb-4"
            style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
          >
            DEADRINGER
          </h1>
          <div className="gold-divider w-64 mx-auto mb-6" />
          <p
            className="text-xl md:text-2xl tracking-[0.3em] uppercase mb-2"
            style={{ color: "#8a6e2f", fontFamily: "'Cinzel', serif" }}
          >
            The Dead Have Answers
          </p>
          <p
            className="text-base md:text-lg max-w-lg mx-auto mt-4 italic"
            style={{ color: "#a09070" }}
          >
            Step beyond the veil. Speak with those who shaped history. Their
            voices echo still.
          </p>
        </div>

        {/* Subtitle decoration */}
        <div className="flex items-center gap-4 my-8">
          <div className="gold-divider flex-1 w-16" />
          <span style={{ color: "#c9a84c", fontSize: "20px" }}>✦</span>
          <div className="gold-divider flex-1 w-16" />
        </div>

        {/* Figure Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl w-full mt-4">
          {FIGURES.map((fig) => (
            <div
              key={fig.id}
              className="figure-card rounded-lg p-6 flex flex-col items-center text-center cursor-pointer"
              style={{ minHeight: 280 }}
            >
              {/* Avatar circle */}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-4 border"
                style={{
                  background: "rgba(201, 168, 76, 0.08)",
                  borderColor: "#8a6e2f",
                  boxShadow: "0 0 20px rgba(201, 168, 76, 0.2)",
                }}
              >
                <span
                  className="text-3xl font-bold"
                  style={{
                    color: "#c9a84c",
                    fontFamily: "'Cinzel', serif",
                  }}
                >
                  {fig.initial}
                </span>
              </div>

              {/* Name */}
              <h2
                className="text-lg font-bold mb-1 tracking-wide"
                style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
              >
                {fig.name.split(" ")[0].toUpperCase()}
              </h2>
              <p
                className="text-xs tracking-widest mb-1"
                style={{ color: "#8a6e2f" }}
              >
                {fig.years}
              </p>
              <p
                className="text-sm mb-2"
                style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
              >
                {fig.title}
              </p>
              <p
                className="text-sm italic mb-6 flex-1"
                style={{ color: "#7a6850" }}
              >
                {fig.description}
              </p>

              {/* Summon button */}
              <button
                onClick={() => handleSummon(fig.id)}
                className="summon-btn w-full py-3 text-sm font-bold tracking-widest rounded border transition-all duration-300"
                style={{
                  background: "rgba(201, 168, 76, 0.1)",
                  borderColor: "#c9a84c",
                  color: "#c9a84c",
                  fontFamily: "'Cinzel', serif",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(201, 168, 76, 0.25)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(201, 168, 76, 0.1)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#c9a84c";
                }}
              >
                SUMMON
              </button>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-16 text-center">
          <div className="gold-divider w-48 mx-auto mb-6" />
          <p
            className="text-sm italic tracking-wider"
            style={{ color: "#5a4a30" }}
          >
            Powered by ElevenLabs Conversational AI · Allow microphone access
            when prompted
          </p>
        </div>
      </div>
    </div>
  );
}
