import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from "framer-motion";

/* ─── GLOBAL STYLES ─────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --neon-cyan: #00f5ff;
      --neon-magenta: #ff00ff;
      --neon-green: #39ff14;
      --neon-orange: #ff6600;
      --dark-0: #000000;
      --dark-1: #030308;
      --dark-2: #07070f;
      --dark-3: #0d0d1a;
      --glass: rgba(255,255,255,0.04);
      --glass-border: rgba(0,245,255,0.15);
    }

    html { scroll-behavior: auto; }

    body {
      background: var(--dark-0);
      color: #e0e0f0;
      font-family: 'Rajdhani', sans-serif;
      overflow-x: hidden;
      cursor: none;
    }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: #000; }
    ::-webkit-scrollbar-thumb { background: linear-gradient(var(--neon-cyan), var(--neon-magenta)); border-radius: 2px; }

    .orbitron { font-family: 'Orbitron', monospace; }
    .mono { font-family: 'Share Tech Mono', monospace; }

    @keyframes rgb-shift {
      0%   { color: var(--neon-cyan); text-shadow: 0 0 20px var(--neon-cyan), 0 0 40px var(--neon-cyan); }
      33%  { color: var(--neon-magenta); text-shadow: 0 0 20px var(--neon-magenta), 0 0 40px var(--neon-magenta); }
      66%  { color: var(--neon-green); text-shadow: 0 0 20px var(--neon-green), 0 0 40px var(--neon-green); }
      100% { color: var(--neon-cyan); text-shadow: 0 0 20px var(--neon-cyan), 0 0 40px var(--neon-cyan); }
    }

    @keyframes pulse-glow {
      0%, 100% { box-shadow: 0 0 10px var(--neon-cyan), 0 0 20px var(--neon-cyan), inset 0 0 10px rgba(0,245,255,0.1); }
      50% { box-shadow: 0 0 20px var(--neon-cyan), 0 0 40px var(--neon-cyan), 0 0 60px var(--neon-cyan), inset 0 0 20px rgba(0,245,255,0.2); }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px) rotateX(0deg); }
      50% { transform: translateY(-20px) rotateX(5deg); }
    }

    @keyframes scan-line {
      0% { top: -2px; }
      100% { top: 100%; }
    }

    @keyframes rgb-border {
      0%   { border-color: var(--neon-cyan); }
      33%  { border-color: var(--neon-magenta); }
      66%  { border-color: var(--neon-green); }
      100% { border-color: var(--neon-cyan); }
    }

    @keyframes particle-float {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.7; }
      25%  { transform: translateY(-30px) translateX(15px) scale(1.2); opacity: 1; }
      50%  { transform: translateY(-60px) translateX(-10px) scale(0.8); opacity: 0.5; }
      75%  { transform: translateY(-90px) translateX(20px) scale(1.1); opacity: 0.8; }
      100% { transform: translateY(-120px) translateX(0) scale(1); opacity: 0; }
    }

    @keyframes neon-flicker {
      0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% { opacity: 1; }
      20%, 24%, 55% { opacity: 0.4; }
    }

    @keyframes grid-move {
      0% { transform: perspective(500px) rotateX(45deg) translateY(0); }
      100% { transform: perspective(500px) rotateX(45deg) translateY(80px); }
    }

    @keyframes wave-rgb {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .rgb-text { animation: rgb-shift 3s linear infinite; }
    .pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
    .float-anim { animation: float 4s ease-in-out infinite; }
    .neon-flicker { animation: neon-flicker 4s infinite; }

    .glass-card {
      background: rgba(0, 245, 255, 0.03);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(0, 245, 255, 0.12);
      position: relative;
      overflow: hidden;
    }

    .glass-card::before {
      content: '';
      position: absolute;
      top: 0; left: -100%;
      width: 60%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(0,245,255,0.05), transparent);
      animation: shimmer 3s infinite;
    }

    @keyframes shimmer {
      0% { left: -100%; }
      100% { left: 200%; }
    }

    .key-cap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, rgba(0,245,255,0.1), rgba(0,0,0,0.8));
      border: 1px solid rgba(0,245,255,0.3);
      border-bottom: 3px solid rgba(0,245,255,0.5);
      border-radius: 4px;
      font-family: 'Share Tech Mono', monospace;
      font-size: 11px;
      color: var(--neon-cyan);
      text-shadow: 0 0 8px var(--neon-cyan);
      box-shadow: 0 4px 8px rgba(0,0,0,0.8), 0 0 10px rgba(0,245,255,0.1), inset 0 1px 0 rgba(255,255,255,0.05);
      transition: all 0.1s ease;
      cursor: pointer;
      user-select: none;
    }

    .key-cap:hover {
      background: linear-gradient(135deg, rgba(0,245,255,0.25), rgba(0,0,0,0.6));
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(0,0,0,0.8), 0 0 20px rgba(0,245,255,0.4);
    }

    .key-cap:active { transform: translateY(1px); border-bottom-width: 1px; }

    .scan-overlay {
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--neon-cyan), transparent);
      animation: scan-line 3s linear infinite;
      pointer-events: none;
      z-index: 10;
    }

    .grid-bg {
      background-image:
        linear-gradient(rgba(0,245,255,0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,245,255,0.05) 1px, transparent 1px);
      background-size: 60px 60px;
    }

    .moving-grid {
      background-image:
        linear-gradient(rgba(0,245,255,0.08) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,245,255,0.08) 1px, transparent 1px);
      background-size: 80px 80px;
      animation: grid-move 4s linear infinite;
    }

    .neon-hr {
      border: none;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--neon-cyan), var(--neon-magenta), transparent);
    }

    .text-glow-cyan { text-shadow: 0 0 10px var(--neon-cyan), 0 0 20px var(--neon-cyan); }
    .text-glow-magenta { text-shadow: 0 0 10px var(--neon-magenta), 0 0 20px var(--neon-magenta); }

    .product-card-hover:hover .product-glow {
      opacity: 1;
    }

    .hexagon {
      clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    }

    .cta-btn {
      position: relative;
      overflow: hidden;
      border: 1px solid var(--neon-cyan);
      color: var(--neon-cyan);
      background: transparent;
      font-family: 'Orbitron', monospace;
      letter-spacing: 3px;
      text-transform: uppercase;
      cursor: none;
      transition: all 0.3s ease;
    }

    .cta-btn::before {
      content: '';
      position: absolute;
      top: 0; left: -100%;
      width: 100%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(0,245,255,0.2), transparent);
      transition: left 0.4s ease;
    }

    .cta-btn:hover::before { left: 100%; }
    .cta-btn:hover {
      background: rgba(0,245,255,0.1);
      box-shadow: 0 0 20px var(--neon-cyan), 0 0 40px rgba(0,245,255,0.3);
      color: #fff;
    }

    .rgb-wave-bg {
      background: linear-gradient(270deg, var(--neon-cyan), var(--neon-magenta), var(--neon-green), var(--neon-cyan));
      background-size: 400% 400%;
      animation: wave-rgb 6s ease infinite;
    }
  `}</style>
);

/* ─── CUSTOM CURSOR ─────────────────────────────────────── */
const CustomCursor = () => {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const trail = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", move);

    let raf;
    const animate = () => {
      trail.current.x += (pos.current.x - trail.current.x) * 0.12;
      trail.current.y += (pos.current.y - trail.current.y) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.current.x - 6}px, ${pos.current.y - 6}px)`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${trail.current.x - 16}px, ${trail.current.y - 16}px)`;
      }
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={cursorRef} style={{
        position: "fixed", width: 12, height: 12, borderRadius: "50%",
        background: "var(--neon-cyan)", zIndex: 99999, pointerEvents: "none",
        boxShadow: "0 0 10px var(--neon-cyan), 0 0 20px var(--neon-cyan)",
        mixBlendMode: "screen", transition: "width 0.2s, height 0.2s",
      }} />
      <div ref={trailRef} style={{
        position: "fixed", width: 32, height: 32, borderRadius: "50%",
        border: "1px solid rgba(0,245,255,0.5)", zIndex: 99998, pointerEvents: "none",
        mixBlendMode: "screen",
      }} />
    </>
  );
};

/* ─── RGB PARTICLES ─────────────────────────────────────── */
const RGBParticles = () => {
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    color: ["#00f5ff", "#ff00ff", "#39ff14", "#ff6600", "#7b00ff"][Math.floor(Math.random() * 5)],
    duration: Math.random() * 8 + 4,
    delay: Math.random() * 6,
  }));

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1 }}>
      {particles.map(p => (
        <motion.div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
          }}
          animate={{
            y: [0, -80, -160, -80, 0],
            x: [0, 20, -10, 30, 0],
            opacity: [0, 0.8, 0.4, 0.9, 0],
            scale: [1, 1.5, 0.8, 1.2, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

/* ─── ANIMATED KEYBOARD SVG ─────────────────────────────── */
const AnimatedKeyboard = ({ scale = 1 }) => {
  const [activeKeys, setActiveKeys] = useState(new Set());
  const colors = ["#00f5ff", "#ff00ff", "#39ff14", "#ff6600", "#7b00ff"];

  const rows = [
    ["ESC","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","DEL"],
    ["`","1","2","3","4","5","6","7","8","9","0","-","=","BKSP"],
    ["TAB","Q","W","E","R","T","Y","U","I","O","P","[","]","\\"],
    ["CAPS","A","S","D","F","G","H","J","K","L",";","'","ENTER"],
    ["SHIFT","Z","X","C","V","B","N","M",",",".","/","SHIFT"],
    ["CTRL","WIN","ALT","SPACE","ALT","FN","MENU","CTRL"],
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const allKeys = rows.flat();
      const randomKeys = new Set();
      for (let i = 0; i < Math.floor(Math.random() * 6) + 2; i++) {
        randomKeys.add(allKeys[Math.floor(Math.random() * allKeys.length)]);
      }
      setActiveKeys(randomKeys);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const getKeyColor = (key) => {
    if (activeKeys.has(key)) return colors[Math.floor(Math.random() * colors.length)];
    return "rgba(0,245,255,0.6)";
  };

  const getKeyWidth = (key) => {
    const wide = { "BKSP": 80, "TAB": 65, "CAPS": 75, "ENTER": 90, "SHIFT": 110, "SPACE": 260, "CTRL": 60, "WIN": 55, "ALT": 55, "FN": 45, "MENU": 55 };
    return wide[key] || 42;
  };

  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}>
      <div style={{
        background: "linear-gradient(145deg, rgba(7,7,15,0.95), rgba(0,0,0,0.98))",
        border: "1px solid rgba(0,245,255,0.3)",
        borderRadius: 12,
        padding: "20px 24px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.8), 0 0 40px rgba(0,245,255,0.1), inset 0 1px 0 rgba(255,255,255,0.05)",
        display: "inline-block",
      }}>
        {rows.map((row, ri) => (
          <div key={ri} style={{ display: "flex", gap: 4, marginBottom: ri < rows.length - 1 ? 4 : 0 }}>
            {row.map((key, ki) => (
              <motion.div
                key={`${ri}-${ki}`}
                className="key-cap"
                style={{
                  width: getKeyWidth(key),
                  height: 38,
                  fontSize: key.length > 3 ? 8 : key.length > 2 ? 9 : 10,
                  color: getKeyColor(key),
                  textShadow: activeKeys.has(key) ? `0 0 10px ${getKeyColor(key)}` : undefined,
                  background: activeKeys.has(key)
                    ? `linear-gradient(135deg, rgba(0,245,255,0.3), rgba(0,0,0,0.7))`
                    : undefined,
                  boxShadow: activeKeys.has(key)
                    ? `0 4px 8px rgba(0,0,0,0.8), 0 0 15px ${getKeyColor(key)}`
                    : undefined,
                }}
                animate={activeKeys.has(key) ? { y: 1, scaleY: 0.96 } : { y: 0, scaleY: 1 }}
                transition={{ duration: 0.1 }}
              >
                {key}
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── NAVBAR ─────────────────────────────────────────────── */
const Navbar = ({ scrollY }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const bg = useTransform(scrollY, [0, 100], ["rgba(0,0,0,0)", "rgba(3,3,8,0.95)"]);

  return (
    <motion.nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: bg, backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(0,245,255,0.08)",
    }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
        <motion.div className="orbitron" style={{ fontSize: 22, fontWeight: 900, letterSpacing: 4 }}
          whileHover={{ scale: 1.05 }}>
          <span style={{ color: "var(--neon-cyan)", textShadow: "0 0 20px var(--neon-cyan)" }}>KEY</span>
          <span style={{ color: "#fff" }}>FORGE</span>
          <span style={{ color: "var(--neon-magenta)", marginLeft: 4, fontSize: 10, verticalAlign: "super", fontWeight: 400 }}>™</span>
        </motion.div>

        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          {["Arsenal", "Lab", "Culture", "Specs", "About"].map((item) => (
            <motion.a key={item} href="#" className="mono"
              style={{ color: "rgba(200,220,255,0.6)", textDecoration: "none", fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}
              whileHover={{ color: "var(--neon-cyan)", textShadow: "0 0 10px var(--neon-cyan)" }}
              transition={{ duration: 0.2 }}>
              {item}
            </motion.a>
          ))}
          <motion.button className="cta-btn" style={{ padding: "10px 24px", fontSize: 11, letterSpacing: 3, border: "1px solid var(--neon-cyan)", background: "transparent", color: "var(--neon-cyan)", fontFamily: "Orbitron, monospace" }}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            ENTER STORE
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

/* ─── HERO SECTION ───────────────────────────────────────── */
const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const words = ["ENGINEERED", "FOR", "LEGENDS"];

  return (
    <section ref={ref} style={{ position: "relative", height: "100vh", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {/* Animated Grid Background */}
      <motion.div className="moving-grid" style={{
        position: "absolute", inset: "-50%",
        scale,
      }} />

      {/* Radial Glow */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,245,255,0.06) 0%, rgba(255,0,255,0.03) 40%, transparent 70%)",
      }} />

      {/* Scan Line */}
      <div className="scan-overlay" />

      <motion.div style={{ opacity, y, position: "relative", zIndex: 10, textAlign: "center", padding: "0 20px" }}>
        {/* Eyebrow */}
        <motion.div className="mono"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          style={{ color: "var(--neon-cyan)", fontSize: 13, letterSpacing: 8, marginBottom: 20, textTransform: "uppercase" }}>
          ⬡ NEXT-GEN MECHANICAL KEYBOARDS ⬡
        </motion.div>

        {/* Main Title */}
        <div style={{ overflow: "hidden" }}>
          {words.map((word, i) => (
            <motion.div key={word}
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: "inline-block", marginRight: i < words.length - 1 ? "0.3em" : 0 }}>
              <span className="orbitron" style={{
                fontSize: "clamp(52px, 9vw, 130px)",
                fontWeight: 900,
                letterSpacing: 6,
                color: i === 1 ? "rgba(255,255,255,0.15)" : "#fff",
                textShadow: i !== 1 ? "0 0 40px rgba(0,245,255,0.3)" : "none",
              }}>
                {word}
              </span>
            </motion.div>
          ))}
        </div>

        {/* RGB Accent Line */}
        <motion.div
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
          style={{ height: 2, background: "linear-gradient(90deg, transparent, var(--neon-cyan), var(--neon-magenta), var(--neon-green), transparent)", margin: "20px auto", maxWidth: 600 }} />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2 }}
          className="rajdhani" style={{ fontSize: 18, color: "rgba(180,200,255,0.65)", letterSpacing: 3, maxWidth: 560, margin: "0 auto 40px", fontWeight: 300 }}>
          WHERE PRECISION MEETS POWER. CRAFTED FOR THOSE WHO DEMAND MORE.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4 }}
          style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
          <motion.button className="cta-btn" style={{ padding: "16px 40px", fontSize: 13, letterSpacing: 4 }}
            whileHover={{ scale: 1.06, boxShadow: "0 0 40px var(--neon-cyan)" }} whileTap={{ scale: 0.95 }}>
            EXPLORE ARSENAL
          </motion.button>
          <motion.button style={{
            padding: "16px 40px", fontSize: 13, letterSpacing: 4,
            background: "rgba(255,0,255,0.08)", border: "1px solid var(--neon-magenta)",
            color: "var(--neon-magenta)", fontFamily: "Orbitron, monospace", cursor: "none",
            transition: "all 0.3s ease",
          }}
            whileHover={{ scale: 1.06, background: "rgba(255,0,255,0.15)", boxShadow: "0 0 40px var(--neon-magenta)" }}
            whileTap={{ scale: 0.95 }}>
            WATCH REVEAL
          </motion.button>
        </motion.div>

        {/* Keyboard Hero */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="float-anim"
          style={{ marginTop: 60, display: "inline-block" }}>
          <AnimatedKeyboard scale={0.85} />
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 2 }}
          style={{ display: "flex", gap: 60, justifyContent: "center", marginTop: 40, flexWrap: "wrap" }}>
          {[["< 0.1ms", "ACTUATION"], ["8000Hz", "POLLING"], ["100M+", "KEYSTROKES"], ["RGB", "256 COLORS"]].map(([val, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div className="orbitron" style={{ fontSize: 22, fontWeight: 700, color: "var(--neon-cyan)", textShadow: "0 0 15px var(--neon-cyan)" }}>{val}</div>
              <div className="mono" style={{ fontSize: 10, color: "rgba(150,170,200,0.6)", letterSpacing: 3, marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom Gradient */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: "linear-gradient(to bottom, transparent, var(--dark-0))" }} />
    </section>
  );
};

/* ─── PRODUCT CARD ────────────────────────────────────────── */
const ProductCard = ({ product, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const rotateX = hovered ? (mousePos.y - 0.5) * -20 : 0;
  const rotateY = hovered ? (mousePos.x - 0.5) * 20 : 0;

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      style={{
        perspective: 1000,
        cursor: "none",
      }}>
      <motion.div className="glass-card product-card-hover"
        animate={{ rotateX, rotateY }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        style={{
          borderRadius: 12,
          overflow: "hidden",
          border: hovered ? `1px solid ${product.accent}40` : "1px solid rgba(0,245,255,0.1)",
          transition: "border 0.3s ease",
          boxShadow: hovered ? `0 20px 60px rgba(0,0,0,0.6), 0 0 40px ${product.accent}20` : "0 10px 40px rgba(0,0,0,0.4)",
        }}>

        {/* Product Visual */}
        <div style={{ position: "relative", height: 220, background: `linear-gradient(135deg, rgba(0,0,0,0.8), ${product.accent}10)`, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: 80 }}>{product.emoji}</div>
          {/* Glow */}
          <motion.div className="product-glow" animate={{ opacity: hovered ? 1 : 0 }}
            style={{
              position: "absolute", inset: 0,
              background: `radial-gradient(ellipse at ${mousePos.x * 100}% ${mousePos.y * 100}%, ${product.accent}25 0%, transparent 60%)`,
              transition: "opacity 0.3s",
            }} />
          {/* Badge */}
          {product.badge && (
            <div style={{
              position: "absolute", top: 16, right: 16,
              background: `${product.accent}20`, border: `1px solid ${product.accent}60`,
              color: product.accent, fontSize: 9, fontFamily: "Share Tech Mono", letterSpacing: 2,
              padding: "4px 10px", borderRadius: 2,
            }}>{product.badge}</div>
          )}
        </div>

        <div style={{ padding: "24px" }}>
          <div className="mono" style={{ fontSize: 10, color: product.accent, letterSpacing: 3, marginBottom: 8 }}>{product.category}</div>
          <h3 className="orbitron" style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 8, letterSpacing: 1 }}>{product.name}</h3>
          <p style={{ fontSize: 14, color: "rgba(160,180,220,0.65)", lineHeight: 1.6, marginBottom: 16, fontWeight: 300 }}>{product.desc}</p>

          {/* Specs */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
            {product.specs.map(s => (
              <span key={s} className="mono" style={{ fontSize: 9, color: "rgba(150,170,200,0.6)", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", padding: "3px 8px", letterSpacing: 1, borderRadius: 2 }}>{s}</span>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span className="orbitron" style={{ fontSize: 22, fontWeight: 800, color: product.accent, textShadow: `0 0 15px ${product.accent}80` }}>{product.price}</span>
              {product.oldPrice && <span style={{ fontSize: 13, color: "rgba(150,150,150,0.6)", textDecoration: "line-through", marginLeft: 8 }}>{product.oldPrice}</span>}
            </div>
            <motion.button style={{
              background: `${product.accent}15`, border: `1px solid ${product.accent}60`,
              color: product.accent, fontSize: 10, fontFamily: "Orbitron, monospace",
              letterSpacing: 2, padding: "10px 18px", cursor: "none",
            }}
              whileHover={{ background: `${product.accent}25`, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}>
              ADD TO RIG
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ─── PRODUCTS SECTION ────────────────────────────────────── */
const ProductsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const products = [
    { id: 1, name: "PHANTOM-X PRO", category: "FLAGSHIP SERIES", price: "$289", oldPrice: "$349", badge: "NEW DROP", accent: "#00f5ff", emoji: "⌨️", desc: "Full aluminum chassis, hot-swap PCB, per-key RGB with 16M colors. Built for elite performance.", specs: ["LINEAR RED", "HOT-SWAP", "WIRELESS", "8000Hz"] },
    { id: 2, name: "VORTEX TENKEYLESS", category: "COMPACT WARRIOR", price: "$179", badge: "BESTSELLER", accent: "#ff00ff", emoji: "🎮", desc: "75% layout optimized for battlestation setups. Lubed & filmed factory switches.", specs: ["TACTILE BROWN", "PBT CAPS", "USB-C", "SOUTH-FACING"] },
    { id: 3, name: "NEXUS 65 WIRELESS", category: "STEALTH OPS", price: "$249", badge: "SOLD OUT", accent: "#39ff14", emoji: "💻", desc: "Tri-mode wireless with 40 hour battery. Gasket mounted for that premium typing feel.", specs: ["CLICKY BLUE", "GASKET", "BT 5.1", "3-MODE"] },
    { id: 4, name: "APEX SWITCHES KIT", category: "SWITCH UPGRADE", price: "$49", accent: "#ff6600", emoji: "🔧", desc: "Factory lubed tactile switches. 45-67g actuation. 100M keystroke lifespan certified.", specs: ["TACTILE", "PRE-LUBED", "45g", "100M LIFE"] },
    { id: 5, name: "HOLO KEYCAPS SET", category: "AESTHETIC MOD", price: "$89", badge: "LIMITED", accent: "#7b00ff", emoji: "✨", desc: "Holographic PBT double-shot keycaps. Dye-sub legends that never fade. RGB-transparent legends.", specs: ["PBT DS", "HOLO RGB", "ALL LAYOUT", "OEM PROFILE"] },
    { id: 6, name: "GHOST DESK PAD XXL", category: "SETUP ESSENTIALS", price: "$69", accent: "#00f5ff", emoji: "🖱️", desc: "900×400mm extended desk pad with stitched edges. Micro-textured surface for precise mouse control.", specs: ["900×400mm", "3mm THICK", "STITCHED", "ANTI-SLIP"] },
  ];

  return (
    <section style={{ padding: "120px 32px", position: "relative", background: "var(--dark-1)" }}>
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.4 }} />

      <div style={{ maxWidth: 1300, margin: "0 auto", position: "relative" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: 80 }}>
          <motion.div className="mono"
            initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
            style={{ color: "var(--neon-cyan)", fontSize: 11, letterSpacing: 8, marginBottom: 16 }}>
            ⬡ THE ARSENAL ⬡
          </motion.div>
          <motion.h2 className="orbitron"
            initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
            style={{ fontSize: "clamp(36px, 5vw, 72px)", fontWeight: 900, color: "#fff", letterSpacing: 4, lineHeight: 1 }}>
            CHOOSE YOUR<br />
            <span style={{ color: "var(--neon-cyan)", textShadow: "0 0 30px var(--neon-cyan)" }}>WEAPON</span>
          </motion.h2>
          <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}} transition={{ duration: 1, delay: 0.4 }}
            style={{ height: 2, background: "linear-gradient(90deg, transparent, var(--neon-magenta), transparent)", margin: "20px auto", maxWidth: 400 }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 24 }}>
          {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </section>
  );
};

/* ─── HORIZONTAL SCROLL SECTION ─────────────────────────── */
const HorizontalShowcase = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  const slides = [
    { title: "GHOST SWITCH V4", sub: "45g TACTILE · PRE-LUBED", color: "#00f5ff", desc: "Engineered in collaboration with Switch Labs™. Factory lubed, filmed, and tuned.", stat: "45g" },
    { title: "CUSTOM ANODIZED", sub: "CNC ALUMINUM CASE", color: "#ff00ff", desc: "6063 aircraft-grade aluminum. 8° typing angle. Weight: 2.1kg of pure dominance.", stat: "2.1kg" },
    { title: "GASKET MOUNT", sub: "PREMIUM TYPING FEEL", color: "#39ff14", desc: "Silicone gaskets absorb impact. Every keystroke lands like whiskey on ice.", stat: "±0.1mm" },
    { title: "WIRELESS FREEDOM", sub: "TRI-MODE CONNECTIVITY", color: "#ff6600", desc: "USB-C · Bluetooth 5.2 · 2.4GHz Pro wireless. 40 hours. Charge in 45 minutes.", stat: "40hr" },
  ];

  return (
    <div ref={containerRef} style={{ height: "400vh", position: "relative" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div style={{ padding: "0 32px", marginBottom: 40, position: "absolute", top: "12%", left: 32, zIndex: 10 }}>
          <div className="mono" style={{ color: "var(--neon-cyan)", fontSize: 11, letterSpacing: 6, marginBottom: 8 }}>⬡ CRAFTSMANSHIP ⬡</div>
          <h2 className="orbitron" style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900, color: "#fff", letterSpacing: 3 }}>
            EVERY DETAIL<br /><span style={{ color: "var(--neon-magenta)", textShadow: "0 0 20px var(--neon-magenta)" }}>OBSESSED OVER</span>
          </h2>
        </div>

        <motion.div style={{ display: "flex", x, gap: 32, paddingLeft: "30vw", paddingRight: "30vw", alignItems: "center" }}>
          {slides.map((slide, i) => (
            <motion.div key={i} className="glass-card"
              style={{
                minWidth: "clamp(320px, 35vw, 500px)",
                borderRadius: 16,
                border: `1px solid ${slide.color}25`,
                padding: 48,
                position: "relative",
                overflow: "hidden",
              }}
              whileHover={{ scale: 1.03, border: `1px solid ${slide.color}60` }}>
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, transparent, ${slide.color}, transparent)`,
              }} />
              <div className="mono" style={{ fontSize: 64, fontWeight: 900, color: slide.color, opacity: 0.15, position: "absolute", top: 16, right: 24, lineHeight: 1 }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="orbitron" style={{ fontSize: 80, fontWeight: 900, color: slide.color, textShadow: `0 0 30px ${slide.color}`, marginBottom: 16, lineHeight: 1 }}>
                {slide.stat}
              </div>
              <h3 className="orbitron" style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: 3, marginBottom: 8 }}>{slide.title}</h3>
              <div className="mono" style={{ fontSize: 11, color: slide.color, letterSpacing: 3, marginBottom: 20 }}>{slide.sub}</div>
              <p style={{ fontSize: 15, color: "rgba(160,180,220,0.65)", lineHeight: 1.7, fontWeight: 300 }}>{slide.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Progress */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8 }}>
          {slides.map((s, i) => (
            <div key={i} style={{ width: 60, height: 2, background: "rgba(0,245,255,0.2)", borderRadius: 1 }}>
              <motion.div style={{
                height: "100%", background: s.color, borderRadius: 1,
                scaleX: useTransform(scrollYProgress, [i / (slides.length), (i + 1) / (slides.length)], [0, 1]),
                transformOrigin: "left",
              }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── RGB WAVE SECTION ────────────────────────────────────── */
const RGBWaveSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width, h = canvas.height;

      for (let y = 0; y < 8; y++) {
        for (let x = 0; x <= w; x++) {
          const wave = Math.sin(x * 0.02 + frame * 0.05 + y * 0.5) * 20;
          const hue = (x / w * 360 + frame * 2) % 360;
          ctx.fillStyle = `hsla(${hue}, 100%, 55%, 0.06)`;
          ctx.fillRect(x, h * 0.1 + y * (h * 0.1) + wave, 2, h * 0.08);
        }
      }
      frame++;
      requestAnimationFrame(draw);
    };
    const raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={ref} style={{ padding: "120px 32px", position: "relative", overflow: "hidden", background: "var(--dark-2)" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.7 }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <motion.div className="mono"
              initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
              style={{ color: "var(--neon-green)", fontSize: 11, letterSpacing: 6, marginBottom: 16 }}>
              ⬡ RGB ECOSYSTEM ⬡
            </motion.div>
            <motion.h2 className="orbitron"
              initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
              style={{ fontSize: "clamp(32px, 4vw, 60px)", fontWeight: 900, color: "#fff", letterSpacing: 3, lineHeight: 1.1 }}>
              16.8 MILLION<br />
              <span style={{ color: "var(--neon-green)", textShadow: "0 0 20px var(--neon-green)" }}>COLORS.</span><br />
              ZERO LIMITS.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
              style={{ fontSize: 16, color: "rgba(160,180,220,0.6)", lineHeight: 1.8, marginTop: 24, maxWidth: 440, fontWeight: 300 }}>
              Per-key addressable RGB with 300+ effects. Sync across all your peripherals. Create custom lighting zones that react to in-game events, audio, and CPU load.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }}
              style={{ display: "flex", gap: 16, marginTop: 40, flexWrap: "wrap" }}>
              {["RAINBOW WAVE", "REACTIVE TYPING", "AUDIO SYNC", "GAME EVENTS"].map((effect, i) => (
                <div key={effect} style={{
                  padding: "8px 16px",
                  background: `hsla(${i * 90}, 100%, 55%, 0.08)`,
                  border: `1px solid hsla(${i * 90}, 100%, 55%, 0.3)`,
                  color: `hsl(${i * 90}, 100%, 70%)`,
                  fontFamily: "Share Tech Mono", fontSize: 10, letterSpacing: 2,
                }}>{effect}</div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1, delay: 0.3 }}
            style={{ display: "flex", justifyContent: "center" }}>
            <AnimatedKeyboard scale={0.75} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ─── TESTIMONIALS ────────────────────────────────────────── */
const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const testimonials = [
    { name: "XENTHOS_GG", role: "Pro Esports · Valorant", text: "The Phantom-X Pro changed everything for me. Sub-1ms actuation and the acoustics are unreal. My aim improved, no joke.", rating: 5, accent: "#00f5ff" },
    { name: "NULLVOID", role: "Streamer · 2.1M Followers", text: "I've used every keyboard on the market. KeyForge is the only brand that delivers on EVERY promise. Build quality is insane.", rating: 5, accent: "#ff00ff" },
    { name: "RECOIL_DEV", role: "Software Architect", text: "Bought it for gaming, now I code on it exclusively. The tactile feedback is therapeutic. My WPM went from 120 to 148.", rating: 5, accent: "#39ff14" },
  ];

  return (
    <section ref={ref} style={{ padding: "120px 32px", background: "var(--dark-1)", position: "relative" }}>
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: 70 }}>
          <motion.div className="mono" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
            style={{ color: "var(--neon-magenta)", fontSize: 11, letterSpacing: 6, marginBottom: 12 }}>⬡ FIELD REPORTS ⬡</motion.div>
          <motion.h2 className="orbitron" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }}
            style={{ fontSize: "clamp(32px, 4vw, 60px)", fontWeight: 900, color: "#fff", letterSpacing: 3 }}>
            WARRIORS<br /><span style={{ color: "var(--neon-magenta)", textShadow: "0 0 20px var(--neon-magenta)" }}>SPEAK</span>
          </motion.h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 24 }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} className="glass-card"
              initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: i * 0.15 }}
              style={{ borderRadius: 12, padding: 32, border: `1px solid ${t.accent}20` }}
              whileHover={{ border: `1px solid ${t.accent}50`, scale: 1.02 }}>
              <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
                {[...Array(t.rating)].map((_, si) => (
                  <span key={si} style={{ color: t.accent, textShadow: `0 0 8px ${t.accent}`, fontSize: 14 }}>★</span>
                ))}
              </div>
              <p style={{ fontSize: 15, color: "rgba(200,210,240,0.8)", lineHeight: 1.7, fontWeight: 300, marginBottom: 24, fontStyle: "italic" }}>
                "{t.text}"
              </p>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 40, height: 40, background: `${t.accent}20`, border: `1px solid ${t.accent}50`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 18 }}>👾</span>
                </div>
                <div>
                  <div className="orbitron" style={{ fontSize: 13, fontWeight: 700, color: t.accent, letterSpacing: 2 }}>{t.name}</div>
                  <div className="mono" style={{ fontSize: 10, color: "rgba(150,160,180,0.6)", letterSpacing: 1, marginTop: 2 }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── SPECS SECTION ───────────────────────────────────────── */
const SpecsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const specs = [
    { label: "SWITCH LIFE", value: 100, unit: "M Keystrokes", color: "#00f5ff" },
    { label: "POLLING RATE", value: 90, unit: "8000Hz", color: "#ff00ff" },
    { label: "ACTUATION", value: 99, unit: "0.1mm Travel", color: "#39ff14" },
    { label: "WIRELESS RANGE", value: 80, unit: "10m Range", color: "#ff6600" },
  ];

  return (
    <section ref={ref} style={{ padding: "120px 32px", background: "var(--dark-2)", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <motion.div className="mono" initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }}
              style={{ color: "var(--neon-orange)", fontSize: 11, letterSpacing: 6, marginBottom: 16 }}>⬡ PERFORMANCE SPECS ⬡</motion.div>
            <motion.h2 className="orbitron" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
              style={{ fontSize: "clamp(32px, 4vw, 58px)", fontWeight: 900, letterSpacing: 3, color: "#fff", marginBottom: 50 }}>
              BUILT TO<br /><span style={{ color: "var(--neon-orange)", textShadow: "0 0 20px var(--neon-orange)" }}>OUTLAST</span>
            </motion.h2>

            {specs.map((spec, i) => (
              <motion.div key={spec.label}
                initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 + i * 0.1 }}
                style={{ marginBottom: 28 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span className="mono" style={{ fontSize: 11, color: "rgba(160,180,200,0.7)", letterSpacing: 2 }}>{spec.label}</span>
                  <span className="mono" style={{ fontSize: 11, color: spec.color, letterSpacing: 1 }}>{spec.unit}</span>
                </div>
                <div style={{ height: 4, background: "rgba(255,255,255,0.05)", borderRadius: 2, overflow: "hidden" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${spec.value}%` } : { width: 0 }}
                    transition={{ duration: 1.5, delay: 0.4 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    style={{ height: "100%", background: `linear-gradient(90deg, ${spec.color}80, ${spec.color})`, borderRadius: 2, boxShadow: `0 0 10px ${spec.color}` }} />
                </div>
              </motion.div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { icon: "⚡", label: "LATENCY", val: "< 0.1ms", color: "#00f5ff" },
              { icon: "🔋", label: "BATTERY", val: "40 HOURS", color: "#39ff14" },
              { icon: "📡", label: "WIRELESS", val: "2.4 GHz", color: "#ff00ff" },
              { icon: "🌡️", label: "TEMP", val: "0-50°C", color: "#ff6600" },
              { icon: "🏋️", label: "WEIGHT", val: "2.1 KG", color: "#7b00ff" },
              { icon: "🎨", label: "COLORS", val: "16.8M", color: "#00f5ff" },
            ].map((item, i) => (
              <motion.div key={item.label} className="glass-card"
                initial={{ opacity: 0, scale: 0.85 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                style={{ borderRadius: 10, padding: "24px 20px", textAlign: "center", border: `1px solid ${item.color}15` }}
                whileHover={{ border: `1px solid ${item.color}40`, scale: 1.05 }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{item.icon}</div>
                <div className="orbitron" style={{ fontSize: 18, fontWeight: 800, color: item.color, textShadow: `0 0 12px ${item.color}80` }}>{item.val}</div>
                <div className="mono" style={{ fontSize: 9, color: "rgba(140,160,180,0.6)", letterSpacing: 2, marginTop: 4 }}>{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── CTA SECTION ─────────────────────────────────────────── */
const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section ref={ref} style={{ padding: "140px 32px", background: "var(--dark-0)", position: "relative", overflow: "hidden", textAlign: "center" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(0,245,255,0.06) 0%, rgba(255,0,255,0.03) 40%, transparent 70%)",
      }} />
      <div className="scan-overlay" />

      <div style={{ position: "relative", zIndex: 2, maxWidth: 800, margin: "0 auto" }}>
        <motion.div className="mono" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          style={{ color: "var(--neon-cyan)", fontSize: 11, letterSpacing: 8, marginBottom: 20 }}>
          ⬡ JOIN THE ELITE ⬡
        </motion.div>

        <motion.h2 className="orbitron" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}
          style={{ fontSize: "clamp(42px, 7vw, 96px)", fontWeight: 900, letterSpacing: 4, lineHeight: 0.95, marginBottom: 24 }}>
          <span style={{ color: "#fff" }}>FORGE</span><br />
          <span className="rgb-text">YOUR LEGEND</span>
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
          style={{ fontSize: 17, color: "rgba(160,180,220,0.6)", lineHeight: 1.8, fontWeight: 300, maxWidth: 520, margin: "0 auto 50px" }}>
          Get early access to limited drops, exclusive colorways, and 15% off your first order when you join the KeyForge inner circle.
        </motion.p>

        <AnimatePresence>
          {!submitted ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.8, delay: 0.3 }}
              style={{ display: "flex", gap: 0, maxWidth: 480, margin: "0 auto", justifyContent: "center" }}>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="ENTER YOUR EMAIL"
                style={{
                  flex: 1, background: "rgba(0,245,255,0.04)", border: "1px solid rgba(0,245,255,0.25)",
                  borderRight: "none", color: "var(--neon-cyan)", fontFamily: "Share Tech Mono",
                  fontSize: 12, letterSpacing: 2, padding: "16px 20px", outline: "none",
                }}
              />
              <motion.button onClick={() => setSubmitted(true)} className="cta-btn"
                style={{ padding: "16px 28px", fontSize: 11, letterSpacing: 3, whiteSpace: "nowrap" }}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                GAIN ACCESS
              </motion.button>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, type: "spring" }}
              style={{ padding: "20px 40px", background: "rgba(57,255,20,0.08)", border: "1px solid rgba(57,255,20,0.4)", display: "inline-block" }}>
              <span className="orbitron" style={{ color: "var(--neon-green)", fontSize: 16, letterSpacing: 3, textShadow: "0 0 20px var(--neon-green)" }}>
                ⬡ ACCESS GRANTED. WELCOME, FORGE ELITE ⬡
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

/* ─── FOOTER ─────────────────────────────────────────────── */
const Footer = () => (
  <footer style={{ background: "var(--dark-0)", borderTop: "1px solid rgba(0,245,255,0.08)", padding: "60px 32px 40px", position: "relative" }}>
    <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.2 }} />
    <div style={{ maxWidth: 1300, margin: "0 auto", position: "relative" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 60, marginBottom: 60 }}>
        <div>
          <div className="orbitron" style={{ fontSize: 28, fontWeight: 900, letterSpacing: 4, marginBottom: 16 }}>
            <span style={{ color: "var(--neon-cyan)", textShadow: "0 0 20px var(--neon-cyan)" }}>KEY</span>
            <span style={{ color: "#fff" }}>FORGE</span>
          </div>
          <p style={{ fontSize: 14, color: "rgba(140,160,180,0.6)", lineHeight: 1.8, maxWidth: 280, fontWeight: 300, marginBottom: 24 }}>
            Crafting the world's most advanced mechanical keyboards. Precision engineering meets cyberpunk aesthetics.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            {["𝕏", "⬡", "▶", "📷"].map((icon, i) => (
              <motion.div key={i} style={{
                width: 38, height: 38, background: "rgba(0,245,255,0.05)", border: "1px solid rgba(0,245,255,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, cursor: "none", color: "var(--neon-cyan)",
              }} whileHover={{ background: "rgba(0,245,255,0.15)", scale: 1.1 }}>{icon}</motion.div>
            ))}
          </div>
        </div>

        {[
          { title: "ARSENAL", items: ["Flagship Series", "Compact Warriors", "Switch Kits", "Keycap Sets", "Accessories"] },
          { title: "SUPPORT", items: ["Build Guide", "Switch Lubing", "Warranty", "Returns", "Contact"] },
          { title: "COMPANY", items: ["Our Story", "Sustainability", "Careers", "Press Kit", "Affiliates"] },
        ].map(col => (
          <div key={col.title}>
            <div className="mono" style={{ fontSize: 11, color: "var(--neon-cyan)", letterSpacing: 4, marginBottom: 20 }}>{col.title}</div>
            {col.items.map(item => (
              <motion.a key={item} href="#" style={{ display: "block", color: "rgba(140,160,180,0.55)", fontSize: 14, textDecoration: "none", marginBottom: 10, fontWeight: 300 }}
                whileHover={{ color: "var(--neon-cyan)", x: 4 }}>{item}</motion.a>
            ))}
          </div>
        ))}
      </div>

      <hr className="neon-hr" style={{ marginBottom: 30 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="mono" style={{ fontSize: 11, color: "rgba(100,120,140,0.5)", letterSpacing: 2 }}>
          © 2024 KEYFORGE™ · ALL RIGHTS RESERVED
        </span>
        <span className="mono" style={{ fontSize: 11, color: "rgba(100,120,140,0.5)", letterSpacing: 2 }}>
          FORGED WITH 🔥 FOR THE ELITE
        </span>
      </div>
    </div>
  </footer>
);

/* ─── MOUSE GLOW EFFECT ────────────────────────────────────── */
const MouseGlow = () => {
  const glowRef = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + "px";
        glowRef.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div ref={glowRef} style={{
      position: "fixed", pointerEvents: "none", zIndex: 0,
      width: 400, height: 400, borderRadius: "50%",
      background: "radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 60%)",
      transform: "translate(-50%, -50%)",
      transition: "left 0.08s ease, top 0.08s ease",
    }} />
  );
};

/* ─── MAIN APP ──────────────────────────────────────────────── */
export default function App() {
  const { scrollY } = useScroll();

  return (
    <div style={{ background: "var(--dark-0)", minHeight: "100vh", position: "relative" }}>
      <GlobalStyles />
      <CustomCursor />
      <MouseGlow />
      <RGBParticles />
      <Navbar scrollY={scrollY} />

      <main>
        <Hero />
        <ProductsSection />
        <HorizontalShowcase />
        <RGBWaveSection />
        <SpecsSection />
        <Testimonials />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
