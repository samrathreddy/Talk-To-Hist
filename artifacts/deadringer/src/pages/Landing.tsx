import { useCallback } from "react";
import { useLocation } from "wouter";
import teslaPng from "@/assets/tesla.png";
import lincolnPng from "@/assets/lincoln.png";
import gandhiPng from "@/assets/gandhi.png";
import bgHero from "@/assets/bg-hero.png";

const FIGURES = [
  {
    id: "tesla",
    name: "Tesla",
    fullName: "Nikola Tesla",
    years: "1856–1943",
    title: "Inventor & Visionary",
    image: teslaPng,
    description: "Master of electricity, prophet of the wireless age",
  },
  {
    id: "lincoln",
    name: "Lincoln",
    fullName: "Abraham Lincoln",
    years: "1809–1865",
    title: "16th US President",
    image: lincolnPng,
    description: "Uniter of a nation, abolisher of slavery",
  },
  {
    id: "gandhi",
    name: "Gandhi",
    fullName: "Mahatma Gandhi",
    years: "1869–1948",
    title: "Father of the Nation",
    image: gandhiPng,
    description: "Champion of nonviolence, liberator of India",
  },
];

const NUM_PARTICLES = 35;

function Particles() {
  return (
    <div className="particles-container">
      {Array.from({ length: NUM_PARTICLES }).map((_, i) => {
        const size = Math.random() * 3 + 1;
        const left = Math.random() * 100;
        const duration = Math.random() * 18 + 10;
        const delay = Math.random() * 18;
        const drift = (Math.random() - 0.5) * 100;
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
      {/* Background hero image with overlay */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${bgHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Dark overlay gradient */}
      <div
        className="fixed inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,8,8,0.72) 0%, rgba(8,8,8,0.85) 40%, rgba(8,8,8,0.97) 100%)",
        }}
      />

      <Particles />

      <div className="relative z-10 flex flex-col items-center px-4 py-12 md:py-16">
        {/* Header */}
        <div className="text-center mb-4">
          <div className="gold-divider w-48 mx-auto mb-8" />
          <h1
            className="title-flicker font-serif font-black tracking-widest mb-4"
            style={{
              color: "#c9a84c",
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(3rem, 12vw, 9rem)",
              lineHeight: 1,
            }}
          >
            DEADRINGER
          </h1>
          <div className="gold-divider w-64 mx-auto mb-5" />
          <p
            className="tracking-[0.4em] uppercase"
            style={{
              color: "#8a6e2f",
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(0.75rem, 2vw, 1.1rem)",
            }}
          >
            The Dead Have Answers
          </p>
          <p
            className="text-base md:text-lg max-w-xl mx-auto mt-5 italic leading-relaxed"
            style={{ color: "#9a8860" }}
          >
            Step beyond the veil. Speak with those who shaped history.
            <br />
            Their voices echo still.
          </p>
        </div>

        {/* Ornament */}
        <div className="flex items-center gap-4 my-10">
          <div className="gold-divider w-24" />
          <span style={{ color: "#c9a84c", fontSize: "18px" }}>✦</span>
          <div className="gold-divider w-24" />
        </div>

        {/* Figure Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl w-full">
          {FIGURES.map((fig) => (
            <div
              key={fig.id}
              className="figure-card rounded-lg overflow-hidden flex flex-col cursor-pointer group"
              style={{ minHeight: 380 }}
              onClick={() => handleSummon(fig.id)}
            >
              {/* Portrait image */}
              <div
                className="relative overflow-hidden"
                style={{ height: 220, flexShrink: 0 }}
              >
                <img
                  src={fig.image}
                  alt={fig.fullName}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: "sepia(20%) contrast(1.05)" }}
                />
                {/* Gradient overlay at bottom of image */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 40%, rgba(15,10,5,0.95) 100%)",
                  }}
                />
                {/* Years badge */}
                <div
                  className="absolute bottom-2 right-3 text-xs tracking-widest"
                  style={{
                    color: "#8a6e2f",
                    fontFamily: "'Cinzel', serif",
                  }}
                >
                  {fig.years}
                </div>
              </div>

              {/* Card text content */}
              <div className="flex flex-col flex-1 p-5 items-center text-center">
                <h2
                  className="text-base font-bold tracking-widest mb-0.5"
                  style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
                >
                  {fig.fullName.toUpperCase()}
                </h2>
                <p
                  className="text-xs tracking-wide mb-2"
                  style={{ color: "#c9a84c99", fontFamily: "'Cinzel', serif" }}
                >
                  {fig.title}
                </p>
                <p
                  className="text-sm italic mb-5 flex-1 leading-snug"
                  style={{ color: "#7a6850" }}
                >
                  {fig.description}
                </p>

                {/* Summon button */}
                <button
                  className="summon-btn w-full py-2.5 text-xs font-bold tracking-widest rounded border transition-all duration-300"
                  style={{
                    background: "rgba(201, 168, 76, 0.08)",
                    borderColor: "#c9a84c",
                    color: "#c9a84c",
                    fontFamily: "'Cinzel', serif",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "rgba(201, 168, 76, 0.22)";
                    (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "rgba(201, 168, 76, 0.08)";
                    (e.currentTarget as HTMLButtonElement).style.color = "#c9a84c";
                  }}
                >
                  SUMMON
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="gold-divider w-48 mx-auto mb-6" />
          <p
            className="text-xs tracking-wider mb-3"
            style={{ color: "#4a3a25" }}
          >
            Allow microphone access when prompted &middot; Works best on Chrome &amp; Safari
          </p>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-sm italic" style={{ color: "#5a4a30" }}>
              Powered by
            </span>
            <a
              href="https://elevenlabs.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold tracking-wide transition-opacity duration-200 hover:opacity-80"
              style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
            >
              ElevenLabs
            </a>
            <span className="text-sm" style={{ color: "#5a4a30" }}>×</span>
            <a
              href="https://replit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold tracking-wide transition-opacity duration-200 hover:opacity-80"
              style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
            >
              Replit
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
