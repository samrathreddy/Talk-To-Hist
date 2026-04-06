import { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useLocation } from "wouter";
import { useConversation } from "@elevenlabs/react";

interface TranscriptEntry {
  id: string;
  role: "user" | "agent";
  text: string;
  timestamp: Date;
}

const FIGURE_META: Record<
  string,
  { name: string; fullName: string; initial: string; era: string }
> = {
  tesla: {
    name: "Tesla",
    fullName: "Nikola Tesla",
    initial: "T",
    era: "1856–1943",
  },
  lincoln: {
    name: "Lincoln",
    fullName: "Abraham Lincoln",
    initial: "L",
    era: "1809–1865",
  },
  einstein: {
    name: "Einstein",
    fullName: "Albert Einstein",
    initial: "E",
    era: "1879–1955",
  },
  gandhi: {
    name: "Gandhi",
    fullName: "Mahatma Gandhi",
    initial: "G",
    era: "1869–1948",
  },
  cleopatra: {
    name: "Cleopatra",
    fullName: "Cleopatra VII",
    initial: "C",
    era: "69–30 BC",
  },
};

function RippleRings() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="ripple-ring"
          style={{
            width: "100%",
            height: "100%",
            top: 0,
            left: 0,
            animationDelay: `${i * 0.6}s`,
          }}
        />
      ))}
    </>
  );
}

export default function Chat() {
  const params = useParams<{ figure: string }>();
  const [, navigate] = useLocation();
  const figure = params.figure?.toLowerCase() ?? "";
  const meta = FIGURE_META[figure];

  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  const conversation = useConversation({
    onConnect: () => {
      setErrorMsg(null);
    },
    onDisconnect: () => {},
    onMessage: (msg: { message: string; source: string }) => {
      setTranscript((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${Math.random()}`,
          role: msg.source === "user" ? "user" : "agent",
          text: msg.message,
          timestamp: new Date(),
        },
      ]);
    },
    onError: (err: unknown) => {
      const message =
        err instanceof Error
          ? err.message
          : typeof err === "string"
            ? err
            : "Unknown error";
      if (message.toLowerCase().includes("permission") || message.toLowerCase().includes("denied") || message.toLowerCase().includes("notallowed")) {
        setErrorMsg(
          "The spirits cannot hear you. Allow microphone access and try again."
        );
      } else {
        setErrorMsg("The beyond is unreachable. Try again.");
      }
    },
  });

  const status = conversation.status;
  const isSpeaking = conversation.isSpeaking;

  // Scroll transcript to bottom
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript]);

  // Redirect if unknown figure
  useEffect(() => {
    if (!meta) {
      navigate("/");
    }
  }, [meta, navigate]);

  const startConversation = useCallback(async () => {
    if (!figure) return;
    setErrorMsg(null);

    try {
      // Request mic permission first
      await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setErrorMsg(
        "The spirits cannot hear you. Allow microphone access when prompted."
      );
      return;
    }

    try {
      const res = await fetch(`/api/signed-url?figure=${encodeURIComponent(figure)}`);
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setErrorMsg(
          data.error ?? "The beyond is unreachable. Try again."
        );
        return;
      }
      const { signedUrl } = (await res.json()) as { signedUrl: string };
      await conversation.startSession({ signedUrl });
    } catch {
      setErrorMsg("The séance was interrupted. Refresh to retry.");
    }
  }, [figure, conversation]);

  const endConversation = useCallback(async () => {
    try {
      await conversation.endSession();
    } catch {
      // ignore
    }
  }, [conversation]);

  if (!meta) return null;

  const isConnected = status === "connected";
  const isConnecting = status === "connecting";
  const isDisconnected = status === "disconnected";

  let avatarClass = "";
  let statusText = "";
  if (isConnected && isSpeaking) {
    avatarClass = "avatar-speaking";
    statusText = `${meta.name} is speaking...`;
  } else if (isConnected) {
    avatarClass = "avatar-listening";
    statusText = `${meta.name} is listening...`;
  } else if (isConnecting) {
    avatarClass = "avatar-connecting";
    statusText = `Summoning ${meta.name} from the beyond...`;
  } else {
    statusText = `${meta.name} awaits your call`;
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#080808", color: "#e8d9b5" }}
    >
      {/* TOP BAR */}
      <header
        className="flex items-center justify-between px-4 md:px-8 py-4 border-b"
        style={{ borderColor: "#2a1f10" }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="text-sm tracking-widest hover:opacity-70 transition-opacity"
            style={{ color: "#8a6e2f", fontFamily: "'Cinzel', serif" }}
          >
            ← DEADRINGER
          </button>
          <div
            className="hidden md:block w-px h-5"
            style={{ background: "#3a2a15" }}
          />
          <h1
            className="hidden md:block text-lg font-bold tracking-widest"
            style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
          >
            {meta.fullName.toUpperCase()}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          {/* Status indicator */}
          <div className="flex items-center gap-2">
            {isConnected ? (
              <>
                <div
                  className="dot-active w-2.5 h-2.5 rounded-full"
                  style={{ background: "#22c55e" }}
                />
                <span
                  className="text-xs tracking-widest hidden sm:block"
                  style={{ color: "#22c55e", fontFamily: "'Cinzel', serif" }}
                >
                  SESSION ACTIVE
                </span>
              </>
            ) : isConnecting ? (
              <>
                <div
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ background: "#c9a84c" }}
                />
                <span
                  className="text-xs tracking-widest hidden sm:block"
                  style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
                >
                  SUMMONING
                </span>
              </>
            ) : (
              <>
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: "#8b0000" }}
                />
                <span
                  className="text-xs tracking-widest hidden sm:block"
                  style={{ color: "#8b0000", fontFamily: "'Cinzel', serif" }}
                >
                  DISCONNECTED
                </span>
              </>
            )}
          </div>

          {isConnected && (
            <button
              onClick={endConversation}
              className="px-4 py-2 text-xs tracking-widest border rounded transition-all duration-200 hover:bg-red-900/20"
              style={{
                borderColor: "#8b0000",
                color: "#ff4444",
                fontFamily: "'Cinzel', serif",
              }}
            >
              END SESSION
            </button>
          )}
        </div>
      </header>

      {/* MAIN AREA */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Center — Avatar */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
          {/* Avatar */}
          <div className="relative flex items-center justify-center mb-8">
            {/* Ripple rings (only when speaking) */}
            {isConnected && isSpeaking && (
              <div
                className="absolute"
                style={{ width: 180, height: 180 }}
              >
                <RippleRings />
              </div>
            )}

            {/* Circle */}
            <div
              className={`w-36 h-36 md:w-44 md:h-44 rounded-full flex items-center justify-center border-2 relative z-10 ${avatarClass}`}
              style={{
                background:
                  isConnected && isSpeaking
                    ? "rgba(201, 168, 76, 0.12)"
                    : "rgba(201, 168, 76, 0.06)",
                borderColor: "#c9a84c",
              }}
            >
              <span
                className="text-5xl md:text-6xl font-bold"
                style={{
                  color: "#c9a84c",
                  fontFamily: "'Cinzel', serif",
                }}
              >
                {meta.initial}
              </span>
            </div>
          </div>

          {/* Figure name */}
          <h2
            className="text-2xl md:text-3xl font-bold tracking-widest mb-1"
            style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
          >
            {meta.fullName.toUpperCase()}
          </h2>
          <p
            className="text-sm tracking-widest mb-6"
            style={{ color: "#8a6e2f" }}
          >
            {meta.era}
          </p>

          {/* Status text */}
          <p
            className="text-base md:text-lg italic mb-8"
            style={{ color: isConnected ? "#c9a84c" : "#7a6850" }}
          >
            {statusText}
          </p>

          {/* Error message */}
          {errorMsg && (
            <div
              className="mb-6 px-6 py-3 rounded border text-center max-w-sm"
              style={{
                borderColor: "#8b0000",
                background: "rgba(139, 0, 0, 0.15)",
                color: "#ff6b6b",
                fontFamily: "'Crimson Text', serif",
              }}
            >
              {errorMsg}
            </div>
          )}

          {/* Start button */}
          {isDisconnected && (
            <button
              onClick={startConversation}
              className="summon-btn px-10 py-4 text-base font-bold tracking-widest rounded border transition-all duration-300"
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
              START CONVERSATION
            </button>
          )}

          {/* Mic note */}
          {isDisconnected && (
            <p
              className="mt-4 text-sm italic"
              style={{ color: "#5a4a30" }}
            >
              Allow microphone access when prompted
            </p>
          )}

          {/* Active session info */}
          {isConnected && (
            <div
              className="mt-4 px-6 py-3 rounded border text-center"
              style={{
                borderColor: "#3a2a15",
                background: "rgba(201, 168, 76, 0.04)",
              }}
            >
              <p
                className="text-sm tracking-wider"
                style={{ color: "#8a6e2f" }}
              >
                HOLD TO SPEAK — Speak naturally, {meta.name} is listening
              </p>
            </div>
          )}
        </div>

        {/* Transcript panel */}
        <div
          className="lg:w-80 xl:w-96 flex flex-col border-t lg:border-t-0 lg:border-l"
          style={{
            borderColor: "#2a1f10",
            background: "rgba(10, 6, 2, 0.8)",
          }}
        >
          <div
            className="px-4 py-3 border-b flex items-center gap-2"
            style={{ borderColor: "#2a1f10" }}
          >
            <span
              className="text-xs tracking-widest font-bold"
              style={{ color: "#8a6e2f", fontFamily: "'Cinzel', serif" }}
            >
              TRANSCRIPT
            </span>
            {transcript.length > 0 && (
              <span
                className="text-xs"
                style={{ color: "#5a4a30" }}
              >
                ({transcript.length} exchanges)
              </span>
            )}
          </div>

          <div
            className="flex-1 overflow-y-auto transcript-scroll p-4 space-y-3"
            style={{ maxHeight: "calc(100vh - 200px)" }}
          >
            {transcript.length === 0 ? (
              <p
                className="text-sm italic text-center mt-8"
                style={{ color: "#4a3a25" }}
              >
                The séance has not yet begun...
              </p>
            ) : (
              transcript.map((entry) => (
                <div
                  key={entry.id}
                  className={`flex flex-col ${
                    entry.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <span
                    className="text-xs mb-1 tracking-wider"
                    style={{
                      color: entry.role === "user" ? "#7a8090" : "#8a6e2f",
                      fontFamily: "'Cinzel', serif",
                    }}
                  >
                    {entry.role === "user" ? "YOU" : meta.name.toUpperCase()}
                  </span>
                  <div
                    className="max-w-[85%] px-3 py-2 rounded text-sm"
                    style={{
                      background:
                        entry.role === "user"
                          ? "rgba(80, 80, 100, 0.25)"
                          : "rgba(201, 168, 76, 0.08)",
                      border:
                        entry.role === "user"
                          ? "1px solid rgba(80,80,100,0.3)"
                          : "1px solid rgba(201,168,76,0.2)",
                      color:
                        entry.role === "user" ? "#c8d0e0" : "#c9a84c",
                    }}
                  >
                    {entry.text}
                  </div>
                </div>
              ))
            )}
            <div ref={transcriptEndRef} />
          </div>
        </div>
      </main>
    </div>
  );
}
