import { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useLocation } from "wouter";
import { useConversation } from "@elevenlabs/react";

function LeaveWarningDialog({
  figureName,
  onStay,
  onEnd,
}: {
  figureName: string;
  onStay: () => void;
  onEnd: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
    >
      <div
        className="relative mx-4 max-w-md w-full rounded-lg p-8 text-center"
        style={{
          background: "rgba(15,10,5,0.97)",
          border: "1px solid #c9a84c",
          boxShadow: "0 0 60px rgba(201,168,76,0.25), 0 0 120px rgba(201,168,76,0.1)",
        }}
      >
        {/* Ornament top */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-5 border"
          style={{
            background: "rgba(201,168,76,0.08)",
            borderColor: "#c9a84c",
          }}
        >
          <span style={{ color: "#c9a84c", fontSize: 18 }}>?</span>
        </div>

        <h2
          className="text-xl font-bold tracking-widest mb-3"
          style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
        >
          END THE SÉANCE?
        </h2>
        <div
          className="w-32 mx-auto mb-4"
          style={{ height: 1, background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }}
        />
        <p
          className="text-base italic leading-relaxed mb-7"
          style={{ color: "#9a8860" }}
        >
          {figureName} is still speaking with you.
          <br />
          Leaving will end this session permanently.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onStay}
            className="flex-1 py-3 text-sm font-bold tracking-widest rounded border transition-all duration-200"
            style={{
              background: "rgba(201,168,76,0.12)",
              borderColor: "#c9a84c",
              color: "#c9a84c",
              fontFamily: "'Cinzel', serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,168,76,0.25)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,168,76,0.12)";
            }}
          >
            STAY
          </button>
          <button
            onClick={onEnd}
            className="flex-1 py-3 text-sm font-bold tracking-widest rounded border transition-all duration-200"
            style={{
              background: "rgba(139,0,0,0.15)",
              borderColor: "#8b0000",
              color: "#ff5555",
              fontFamily: "'Cinzel', serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(139,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(139,0,0,0.15)";
            }}
          >
            END CALL
          </button>
        </div>
      </div>
    </div>
  );
}
import teslaPng from "@/assets/tesla.png";
import lincolnPng from "@/assets/lincoln.png";
import gandhiPng from "@/assets/gandhi.png";
import bgHero from "@/assets/bg-hero.png";

interface TranscriptEntry {
  id: string;
  role: "user" | "agent";
  text: string;
}

const FIGURE_META: Record<
  string,
  {
    name: string;
    fullName: string;
    initial: string;
    era: string;
    title: string;
    image: string;
  }
> = {
  tesla: {
    name: "Tesla",
    fullName: "Nikola Tesla",
    initial: "T",
    era: "1856–1943",
    title: "Inventor & Visionary",
    image: teslaPng,
  },
  lincoln: {
    name: "Lincoln",
    fullName: "Abraham Lincoln",
    initial: "L",
    era: "1809–1865",
    title: "16th US President",
    image: lincolnPng,
  },
  gandhi: {
    name: "Gandhi",
    fullName: "Mahatma Gandhi",
    initial: "G",
    era: "1869–1948",
    title: "Father of the Nation",
    image: gandhiPng,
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
            animationDelay: `${i * 0.65}s`,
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
  const [showLeaveWarning, setShowLeaveWarning] = useState(false);
  const [pendingDest, setPendingDest] = useState<string | null>(null);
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
      if (
        message.toLowerCase().includes("permission") ||
        message.toLowerCase().includes("denied") ||
        message.toLowerCase().includes("notallowed")
      ) {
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

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript]);

  useEffect(() => {
    if (!meta) navigate("/");
  }, [meta, navigate]);

  // Warn on browser-level navigation (refresh / close tab) while in a call
  useEffect(() => {
    const active = status === "connected" || status === "connecting";
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (active) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [status]);

  // Try to navigate — show warning if a call is active
  const tryNavigate = useCallback(
    (dest: string) => {
      if (status === "connected" || status === "connecting") {
        setPendingDest(dest);
        setShowLeaveWarning(true);
      } else {
        navigate(dest);
      }
    },
    [status, navigate]
  );

  const handleStay = useCallback(() => {
    setShowLeaveWarning(false);
    setPendingDest(null);
  }, []);

  const handleEndAndLeave = useCallback(async () => {
    setShowLeaveWarning(false);
    try {
      await conversation.endSession();
    } catch {
      // ignore
    }
    navigate(pendingDest ?? "/");
    setPendingDest(null);
  }, [conversation, navigate, pendingDest]);

  const startConversation = useCallback(async () => {
    if (!figure) return;
    setErrorMsg(null);

    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setErrorMsg(
        "The spirits cannot hear you. Allow microphone access when prompted."
      );
      return;
    }

    try {
      const res = await fetch(
        `/api/signed-url?figure=${encodeURIComponent(figure)}`
      );
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setErrorMsg(data.error ?? "The beyond is unreachable. Try again.");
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
      {/* Leave warning dialog */}
      {showLeaveWarning && meta && (
        <LeaveWarningDialog
          figureName={meta.name}
          onStay={handleStay}
          onEnd={handleEndAndLeave}
        />
      )}

      {/* Background */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${bgHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      />
      <div
        className="fixed inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,8,8,0.8) 0%, rgba(8,8,8,0.92) 100%)",
        }}
      />

      {/* TOP BAR */}
      <header
        className="relative z-10 flex items-center justify-between px-4 md:px-8 py-4 border-b"
        style={{ borderColor: "#2a1f10", background: "rgba(8,6,3,0.7)", backdropFilter: "blur(8px)" }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => tryNavigate("/")}
            className="text-sm tracking-widest hover:opacity-70 transition-opacity"
            style={{ color: "#8a6e2f", fontFamily: "'Cinzel', serif" }}
          >
            ← DEADRINGER
          </button>
          <div className="hidden md:block w-px h-5" style={{ background: "#3a2a15" }} />
          <div className="hidden md:flex items-center gap-3">
            <img
              src={meta.image}
              alt={meta.fullName}
              className="w-8 h-8 rounded-full object-cover object-top border"
              style={{ borderColor: "#8a6e2f" }}
            />
            <h1
              className="text-base font-bold tracking-widest"
              style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
            >
              {meta.fullName.toUpperCase()}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {isConnected ? (
            <div className="flex items-center gap-2">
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
            </div>
          ) : isConnecting ? (
            <div className="flex items-center gap-2">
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
            </div>
          ) : (
            <div className="flex items-center gap-2">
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
            </div>
          )}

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
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Center — Avatar */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-10">
          {/* Portrait + ripple */}
          <div className="relative flex items-center justify-center mb-7">
            {/* Ripple rings when speaking */}
            {isConnected && isSpeaking && (
              <div
                className="absolute"
                style={{ width: 220, height: 220, borderRadius: "50%" }}
              >
                <RippleRings />
              </div>
            )}

            {/* Circular portrait */}
            <div
              className={`relative z-10 rounded-full overflow-hidden border-2 ${avatarClass}`}
              style={{
                width: 180,
                height: 180,
                borderColor: "#c9a84c",
                boxShadow:
                  isConnected && isSpeaking
                    ? "0 0 50px rgba(201,168,76,0.8), 0 0 100px rgba(201,168,76,0.3)"
                    : isConnected
                      ? "0 0 25px rgba(201,168,76,0.35)"
                      : "0 0 15px rgba(201,168,76,0.15)",
              }}
            >
              <img
                src={meta.image}
                alt={meta.fullName}
                className="w-full h-full object-cover object-top"
                style={{ filter: "sepia(10%) contrast(1.05)" }}
              />
              {/* Vignette overlay */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, transparent 50%, rgba(0,0,0,0.4) 100%)",
                }}
              />
            </div>
          </div>

          {/* Figure info */}
          <h2
            className="text-2xl md:text-3xl font-bold tracking-widest mb-0.5"
            style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
          >
            {meta.fullName.toUpperCase()}
          </h2>
          <p
            className="text-xs tracking-widest mb-1"
            style={{ color: "#8a6e2f", fontFamily: "'Cinzel', serif" }}
          >
            {meta.title}
          </p>
          <p
            className="text-sm tracking-widest mb-6"
            style={{ color: "#5a4a30" }}
          >
            {meta.era}
          </p>

          {/* Status text */}
          <p
            className="text-base md:text-lg italic mb-7 transition-all duration-500"
            style={{ color: isConnected ? "#c9a84c" : "#7a6850" }}
          >
            {statusText}
          </p>

          {/* Error */}
          {errorMsg && (
            <div
              className="mb-5 px-6 py-3 rounded border text-center max-w-sm"
              style={{
                borderColor: "#8b0000",
                background: "rgba(139, 0, 0, 0.15)",
                color: "#ff7070",
              }}
            >
              {errorMsg}
            </div>
          )}

          {/* Start button */}
          {isDisconnected && (
            <>
              <button
                onClick={startConversation}
                className="summon-btn px-12 py-4 text-sm font-bold tracking-widest rounded border transition-all duration-300 mb-3"
                style={{
                  background: "rgba(201, 168, 76, 0.1)",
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
                    "rgba(201, 168, 76, 0.1)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#c9a84c";
                }}
              >
                START CONVERSATION
              </button>
              <p
                className="text-sm italic"
                style={{ color: "#4a3a25" }}
              >
                Allow microphone access when prompted
              </p>
            </>
          )}

          {/* Active hint */}
          {isConnected && (
            <div
              className="mt-2 px-6 py-3 rounded border text-center"
              style={{
                borderColor: "#3a2a15",
                background: "rgba(201, 168, 76, 0.04)",
              }}
            >
              <p className="text-sm tracking-wider" style={{ color: "#8a6e2f" }}>
                Speak naturally — {meta.name} will respond
              </p>
            </div>
          )}
        </div>

        {/* Transcript panel */}
        <div
          className="lg:w-80 xl:w-96 flex flex-col border-t lg:border-t-0 lg:border-l"
          style={{
            borderColor: "#2a1f10",
            background: "rgba(6,4,1,0.82)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Panel header */}
          <div
            className="px-4 py-3 border-b flex items-center gap-2"
            style={{ borderColor: "#2a1f10" }}
          >
            <span
              className="text-xs tracking-widest font-bold"
              style={{ color: "#8a6e2f", fontFamily: "'Cinzel', serif" }}
            >
              SÉANCE TRANSCRIPT
            </span>
            {transcript.length > 0 && (
              <span className="text-xs" style={{ color: "#4a3a25" }}>
                · {transcript.length} exchanges
              </span>
            )}
          </div>

          <div
            className="flex-1 overflow-y-auto transcript-scroll p-4 space-y-4"
            style={{ maxHeight: "calc(100vh - 140px)" }}
          >
            {transcript.length === 0 ? (
              <div className="flex flex-col items-center mt-10 text-center gap-3">
                <img
                  src={meta.image}
                  alt={meta.fullName}
                  className="w-16 h-16 rounded-full object-cover object-top opacity-30"
                  style={{ border: "1px solid #5a4a30" }}
                />
                <p className="text-sm italic" style={{ color: "#3a2a15" }}>
                  The séance has not yet begun...
                </p>
              </div>
            ) : (
              transcript.map((entry) => (
                <div
                  key={entry.id}
                  className={`flex flex-col ${
                    entry.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {entry.role === "agent" && (
                      <img
                        src={meta.image}
                        alt={meta.name}
                        className="w-5 h-5 rounded-full object-cover object-top"
                        style={{ border: "1px solid #8a6e2f" }}
                      />
                    )}
                    <span
                      className="text-xs tracking-wider"
                      style={{
                        color:
                          entry.role === "user" ? "#7a8090" : "#8a6e2f",
                        fontFamily: "'Cinzel', serif",
                      }}
                    >
                      {entry.role === "user" ? "YOU" : meta.name.toUpperCase()}
                    </span>
                  </div>
                  <div
                    className="max-w-[88%] px-3 py-2 rounded text-sm leading-relaxed"
                    style={{
                      background:
                        entry.role === "user"
                          ? "rgba(70,75,100,0.22)"
                          : "rgba(201,168,76,0.07)",
                      border:
                        entry.role === "user"
                          ? "1px solid rgba(80,80,110,0.25)"
                          : "1px solid rgba(201,168,76,0.18)",
                      color:
                        entry.role === "user" ? "#b8c0d0" : "#d4aa5a",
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
