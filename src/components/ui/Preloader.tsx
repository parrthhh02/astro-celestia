import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STARS = Array.from({ length: 90 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  r: Math.random() * 1.8 + 0.3,
  op: Math.random() * 0.6 + 0.1,
  dur: Math.random() * 3 + 2,
  delay: Math.random() * 3,
}));

const LINES = [
  [8, 15, 22, 32], [22, 32, 38, 18], [38, 18, 55, 30],
  [55, 30, 72, 20], [72, 20, 88, 38],
  [12, 70, 28, 58], [28, 58, 44, 72], [44, 72, 62, 60],
  [62, 60, 78, 75], [78, 75, 90, 62],
];

export default function Preloader() {
  const [show, setShow] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("ac_loaded")) return;
    sessionStorage.setItem("ac_loaded", "1");
    setShow(true);
  }, []);

  useEffect(() => {
    if (!show) return;
    const steps = [8, 20, 35, 50, 63, 74, 83, 91, 96, 100];
    let i = 0;
    const tick = () => {
      if (i >= steps.length) return;
      setPct(steps[i++]);
      setTimeout(tick, i < 8 ? 220 : 350);
    };
    const t1 = setTimeout(tick, 600);
    const t2 = setTimeout(() => setShow(false), 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{ background: "#03030A" }}
        >
          {/* Deep space gradient */}
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 50%, #0A0618 0%, #03030A 70%)"
          }} />

          {/* Constellation SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {LINES.map(([x1, y1, x2, y2], i) => (
              <motion.line
                key={i}
                x1={`${x1}%`} y1={`${y1}%`}
                x2={`${x2}%`} y2={`${y2}%`}
                stroke="rgba(201,168,124,0.12)"
                strokeWidth="0.6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, delay: 0.3 + i * 0.12, ease: "easeInOut" }}
              />
            ))}
            {STARS.map((s) => (
              <motion.circle
                key={s.id}
                cx={`${s.x}%`} cy={`${s.y}%`} r={s.r}
                fill="white"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, s.op, s.op * 0.2, s.op] }}
                transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </svg>

          {/* Center ambient glow */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: "600px", height: "300px",
              top: "50%", left: "50%",
              transform: "translate(-50%, -50%)",
              background: "radial-gradient(ellipse, rgba(180,120,40,0.07) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Main content */}
          <div className="relative flex flex-col items-center" style={{ gap: "48px" }}>

            {/* ASTRO CELESTIA — same line */}
            <div className="flex flex-col items-center" style={{ gap: "6px" }}>
              <div className="flex items-baseline" style={{ gap: "20px" }}>
                <motion.span
                  initial={{ opacity: 0, x: -60, filter: "blur(12px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "clamp(2.5rem, 8vw, 5rem)",
                    fontWeight: 700,
                    letterSpacing: "0.25em",
                    color: "#FFFFFF",
                    textShadow: "0 0 40px rgba(255,255,255,0.15), 0 0 80px rgba(255,255,255,0.05)",
                  }}
                >
                  ASTRO
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: 60, filter: "blur(12px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "clamp(2.5rem, 8vw, 5rem)",
                    fontWeight: 700,
                    letterSpacing: "0.25em",
                    color: "#C9A87C",
                    textShadow: "0 0 40px rgba(201,168,124,0.3), 0 0 80px rgba(201,168,124,0.1)",
                  }}
                >
                  CELESTIA
                </motion.span>
              </div>

              {/* Divider line */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 1.2, ease: "easeInOut" }}
                style={{
                  height: "1px",
                  width: "100%",
                  background: "linear-gradient(90deg, transparent, rgba(201,168,124,0.4), transparent)",
                  transformOrigin: "center",
                }}
              />
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 1 }}
              style={{
                color: "rgba(255,255,255,0.2)",
                fontSize: "10px",
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                marginTop: "-30px",
              }}
            >
              Sacred Energy Store
            </motion.p>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              style={{ width: "min(340px, 70vw)", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}
            >
              {/* Track */}
              <div style={{
                width: "100%",
                height: "5px",
                background: "rgba(255,255,255,0.05)",
                borderRadius: "99px",
                overflow: "hidden",
                boxShadow: "inset 0 0 8px rgba(0,0,0,0.4)",
              }}>
                <motion.div
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{
                    height: "100%",
                    borderRadius: "99px",
                    background: "linear-gradient(90deg, #7A4A1A, #C9A87C, #E8C88A, #C9A87C)",
                    boxShadow: "0 0 12px rgba(201,168,124,0.5), 0 0 24px rgba(201,168,124,0.2)",
                  }}
                />
              </div>

              {/* Percentage */}
              <motion.p
                animate={{ opacity: 1 }}
                style={{
                  color: "rgba(201,168,124,0.4)",
                  fontSize: "11px",
                  letterSpacing: "0.3em",
                  fontFamily: "'Cinzel', serif",
                }}
              >
                {pct}%
              </motion.p>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
