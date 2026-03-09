"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type React from "react";

const ROASTS = [
  "bro really said 'let me click this' 💀",
  "you fell for it AGAIN?? 😭",
  "your IQ is loading... still loading...",
  "even my grandma doesn't fall for this",
  "skill issue tbh",
  "touch grass. immediately.",
  "congratulations! you played yourself 🤡",
  "this is why you're failing math",
  "404: brain not found",
  "my disappointment is immeasurable",
  "i am calling your professor rn",
  "average button clicker behavior",
  "you just lost 10 braincells",
  "no thoughts. head empty.",
  "your mom would be so ashamed",
  "certified dumbass moment",
  "the audacity... the NERVE...",
  "buddy... sweetie... no.",
];

const FAKE_WARNINGS = [
  "⚠️ WARNING: Clicking will delete System32",
  "🚨 ALERT: FBI is watching",
  "💀 DO NOT CLICK OR YOU WILL EXPLODE",
  "🔥 This button is cursed (fr fr)",
  "👁️ The button sees you",
  "☠️ Last person who clicked is still missing",
  "🤖 Skynet activates on click",
  "🍕 Clicking cancels your pizza order",
  "📱 Will reset your WiFi password",
  "💸 Clicking donates your savings",
];

const EMOJIS = ["💀", "🤡", "😭", "🔥", "☠️", "🗿", "👀", "😂", "🤣", "💩"];

const getRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

function FloatingEmoji({ emoji, style }: { emoji: string; style: React.CSSProperties }) {
  return (
    <div
      style={{
        position: "fixed",
        fontSize: "2rem",
        pointerEvents: "none",
        animation: "floatUp 1.5s ease-out forwards",
        zIndex: 9999,
        ...style,
      }}
    >
      {emoji}
    </div>
  );
}

export default function App() {
  const [clicks, setClicks] = useState(0);
  const [roast, setRoast] = useState("Don't. Even. Think about it.");
  const [warning, setWarning] = useState(getRandom(FAKE_WARNINGS));
  const [shake, setShake] = useState(false);
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });
  const [isRunning, setIsRunning] = useState(false);
  const [floaters, setFloaters] = useState<{ id: number; emoji: string; left: string; top: string }[]>([]);
  const [btnScale, setBtnScale] = useState(1);
  const [titleWiggle, setTitleWiggle] = useState(false);
  const [bgColor, setBgColor] = useState("#0a0a0a");
  const [screenFlash, setScreenFlash] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const floaterIdRef = useRef(0);

  const BG_COLORS = ["#0a0a0a", "#0d0005", "#00050d", "#0a0500", "#050a00"];

  const handleClick = () => {
    const newClicks = clicks + 1;
    setClicks(newClicks);
    setRoast(getRandom(ROASTS));
    setWarning(getRandom(FAKE_WARNINGS));
    setShake(true);
    setScreenFlash(true);
    setBgColor(getRandom(BG_COLORS));

    // Spawn floating emojis
    const count = Math.min(newClicks, 8);
    const newFloaters = Array.from({ length: count }, () => {
      const id = floaterIdRef.current++;
      return {
        id,
        emoji: getRandom(EMOJIS),
        left: `${10 + Math.random() * 80}%`,
        top: `${20 + Math.random() * 60}%`,
      };
    });
    setFloaters((prev) => [...prev, ...newFloaters]);
    setTimeout(() => {
      setFloaters((prev) =>
        prev.filter((f) => !newFloaters.find((n) => n.id === f.id))
      );
    }, 1600);

    setTimeout(() => setShake(false), 500);
    setTimeout(() => setScreenFlash(false), 200);
    setTitleWiggle(true);
    setTimeout(() => setTitleWiggle(false), 600);

    // Button scale bounce
    setBtnScale(1.3);
    setTimeout(() => setBtnScale(0.9), 150);
    setTimeout(() => setBtnScale(1), 300);
  };

  const handleMouseEnter = () => {
    if (!containerRef.current || !btnRef.current) return;
    if (clicks > 3) {
      // Button runs away!
      setIsRunning(true);
      const container = containerRef.current.getBoundingClientRect();
      const btn = btnRef.current.getBoundingClientRect();
      const maxX = container.width - btn.width - 20;
      const maxY = container.height - btn.height - 20;
      setBtnPos({
        x: Math.random() * maxX - maxX / 2,
        y: Math.random() * maxY - maxY / 2,
      });
    }
  };

  const handleMouseLeave = () => {
    if (clicks > 3) {
      setIsRunning(false);
      setBtnPos({ x: 0, y: 0 });
    }
  };

  const getMilestoneMsg = () => {
    if (clicks === 0) return null;
    if (clicks === 1) return "🏆 First Click Achievement: Unlocked (Sadge)";
    if (clicks === 5) return "🤦 5 clicks?? Seek help.";
    if (clicks === 10) return "🧠 10 clicks. Genuine skill issue.";
    if (clicks === 20) return "😳 20 clicks. Are you ok???";
    if (clicks === 50) return "👑 50 CLICKS. You are the chosen one (idiot)";
    if (clicks === 100) return "💀 100 clicks. Legend. Absolute buffoon. Legend.";
    return null;
  };

  const milestone = getMilestoneMsg();

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: "100vh",
        backgroundColor: bgColor,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Comic Sans MS', 'Chalkboard SE', cursive",
        position: "relative",
        overflow: "hidden",
        transition: "background-color 0.3s",
        userSelect: "none",
      }}
    >
      <style>{`
        @keyframes floatUp {
          0% { opacity: 1; transform: translateY(0) rotate(0deg) scale(1); }
          100% { opacity: 0; transform: translateY(-120px) rotate(${Math.random() > 0.5 ? "" : "-"}${20 + Math.random() * 40}deg) scale(1.5); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-12px) rotate(-3deg); }
          40% { transform: translateX(12px) rotate(3deg); }
          60% { transform: translateX(-8px) rotate(-2deg); }
          80% { transform: translateX(8px) rotate(2deg); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg) scale(1); }
          25% { transform: rotate(-5deg) scale(1.05); }
          75% { transform: rotate(5deg) scale(1.05); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px #ff000066, 0 0 40px #ff000033; }
          50% { box-shadow: 0 0 40px #ff0000aa, 0 0 80px #ff000055, 0 0 120px #ff000022; }
        }
        @keyframes counter-pop {
          0% { transform: scale(1); }
          50% { transform: scale(1.4) rotate(-5deg); }
          100% { transform: scale(1); }
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes textGlitch {
          0%, 100% { text-shadow: 2px 0 #ff0000, -2px 0 #00ffff; }
          25% { text-shadow: -3px 0 #ff0000, 3px 0 #00ffff; }
          50% { text-shadow: 3px 3px #ff0000, -3px -3px #00ffff; }
          75% { text-shadow: 0 -3px #ff0000, 0 3px #00ffff; }
        }
        @keyframes rainbow {
          0% { color: #ff0000; }
          16% { color: #ff8800; }
          33% { color: #ffff00; }
          50% { color: #00ff00; }
          66% { color: #0088ff; }
          83% { color: #8800ff; }
          100% { color: #ff0000; }
        }
        @keyframes btnFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .btn-idle {
          animation: pulse-glow 2s ease-in-out infinite, btnFloat 3s ease-in-out infinite;
        }
        .flash-overlay {
          position: fixed; inset: 0; background: white; opacity: 0.6;
          pointer-events: none; z-index: 10000;
          animation: flashFade 0.2s ease-out forwards;
        }
        @keyframes flashFade {
          0% { opacity: 0.6; }
          100% { opacity: 0; }
        }
      `}</style>

      {/* Screen flash */}
      {screenFlash && <div className="flash-overlay" />}

      {/* Scanline effect */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, height: "3px",
        background: "rgba(255,255,255,0.07)", pointerEvents: "none",
        animation: "scanline 4s linear infinite", zIndex: 1,
      }} />

      {/* Floating emojis */}
      {floaters.map((f) => (
        <FloatingEmoji
          key={f.id}
          emoji={f.emoji}
          style={{ left: f.left, top: f.top }}
        />
      ))}

      {/* Grid background dots */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "radial-gradient(circle, #ffffff08 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }} />

      {/* TITLE */}
      <div style={{
        textAlign: "center", marginBottom: "2.5rem", position: "relative", zIndex: 2,
        animation: titleWiggle ? "wiggle 0.6s ease-in-out" : "none",
      }}>
        <div style={{
          fontSize: "clamp(2rem, 6vw, 4rem)",
          fontWeight: 900,
          color: "#ff3333",
          animation: "textGlitch 3s ease-in-out infinite",
          letterSpacing: "-1px",
          lineHeight: 1,
          textTransform: "uppercase",
        }}>
          🚫 DON'T CLICK
        </div>
        <div style={{
          fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
          fontWeight: 900,
          color: "#ff3333",
          animation: "textGlitch 3s ease-in-out infinite 0.5s",
          letterSpacing: "-1px",
        }}>
          THE BUTTON
        </div>
        <div style={{
          fontSize: "0.85rem",
          color: "#666",
          marginTop: "0.4rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          fontFamily: "monospace",
        }}>
          a game for people with no self control
        </div>
      </div>

      {/* Warning text */}
      <div style={{
        color: "#ff8800",
        fontSize: "0.9rem",
        marginBottom: "2rem",
        padding: "0.5rem 1.2rem",
        border: "1px solid #ff880055",
        borderRadius: "4px",
        backgroundColor: "#ff880011",
        animation: "shake 0.5s ease-in-out infinite",
        fontFamily: "monospace",
        textAlign: "center",
        maxWidth: "320px",
      }}>
        {warning}
      </div>

      {/* THE BUTTON */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          transform: `translate(${btnPos.x}px, ${btnPos.y}px) scale(${btnScale})`,
          transition: isRunning
            ? "transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
            : "transform 0.2s ease",
        }}
      >
        <button
          ref={btnRef}
          onClick={handleClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={!isRunning ? "btn-idle" : ""}
          style={{
            width: "180px",
            height: "180px",
            borderRadius: "50%",
            border: "4px solid #ff3333",
            background: "radial-gradient(circle at 35% 35%, #ff5555, #cc0000, #880000)",
            color: "white",
            fontSize: "1.2rem",
            fontWeight: 900,
            fontFamily: "'Comic Sans MS', cursive",
            cursor: clicks > 3 ? "not-allowed" : "pointer",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            outline: "none",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <span style={{ position: "relative", zIndex: 1, lineHeight: 1.2 }}>
            {clicks === 0 ? "DO NOT\nCLICK" : clicks > 20 ? "WHY\nTHO 💀" : clicks > 10 ? "STOP\nIT 😭" : "CLICK ME\nAGAIN 🤡"}
          </span>
          {/* Button shine */}
          <div style={{
            position: "absolute", top: "10%", left: "15%",
            width: "35%", height: "30%",
            background: "rgba(255,255,255,0.2)",
            borderRadius: "50%",
            transform: "rotate(-30deg)",
            pointerEvents: "none",
          }} />
        </button>
      </div>

      {/* Running away text */}
      {clicks > 3 && (
        <div style={{
          color: "#ff3333",
          fontSize: "0.75rem",
          marginTop: "1rem",
          opacity: 0.7,
          fontFamily: "monospace",
        }}>
          (the button is scared of you now)
        </div>
      )}

      {/* Click counter */}
      {clicks > 0 && (
        <div style={{
          marginTop: "2.5rem",
          textAlign: "center",
          animation: "counter-pop 0.3s ease-out",
          zIndex: 2,
          position: "relative",
        }}>
          <div style={{
            fontSize: "clamp(2.5rem, 8vw, 5rem)",
            fontWeight: 900,
            animation: "rainbow 1s linear infinite",
            lineHeight: 1,
          }}>
            {clicks}
          </div>
          <div style={{
            color: "#555",
            fontSize: "0.8rem",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            fontFamily: "monospace",
          }}>
            times clicked (L ratio)
          </div>
        </div>
      )}

      {/* Roast message */}
      {clicks > 0 && (
        <div style={{
          marginTop: "1.5rem",
          padding: "1rem 2rem",
          background: "#111",
          border: "1px solid #333",
          borderRadius: "8px",
          color: "#ff6666",
          fontSize: "1rem",
          fontWeight: 700,
          textAlign: "center",
          maxWidth: "320px",
          animation: shake ? "shake 0.5s ease-in-out" : "none",
          position: "relative",
          zIndex: 2,
        }}>
          "{roast}"
        </div>
      )}

      {/* Milestone message */}
      {milestone && (
        <div style={{
          marginTop: "1rem",
          padding: "0.6rem 1.5rem",
          background: "linear-gradient(90deg, #ff880033, #ff330033)",
          border: "1px solid #ff8800",
          borderRadius: "6px",
          color: "#ff8800",
          fontSize: "0.85rem",
          fontWeight: 700,
          textAlign: "center",
          maxWidth: "320px",
          animation: "wiggle 0.5s ease-in-out",
          zIndex: 2,
          position: "relative",
        }}>
          {milestone}
        </div>
      )}

      {/* Leaderboard-style footer */}
      <div style={{
        position: "fixed",
        bottom: "1rem",
        left: 0, right: 0,
        display: "flex",
        justifyContent: "center",
        gap: "2rem",
        color: "#333",
        fontSize: "0.7rem",
        fontFamily: "monospace",
        zIndex: 2,
      }}>
        <span>🏆 5 = SEEK HELP</span>
        <span>🏆 10 = SKILL ISSUE</span>
        <span>🏆 50 = GOAT</span>
        <span>🏆 100 = LEGEND</span>
      </div>
    </div>
  );
}