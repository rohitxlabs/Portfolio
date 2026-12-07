/* Standalone 3D desk hero: lamp, pull-cord menu, readable books, draggable props,
   the "Debug Run" game on the monitor, the résumé-on-screen view and scroll-into-the-screen camera. */
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { copy, profile, resumes, type ResumeKind } from "./data";
import { resumeFileFor } from "./derived";
import { sig } from "./signature";
import PullCord from "./components/PullCord";
import ResumeBook from "./components/ResumeBook";
import DeskScene, { LoadingVeil, setScreenResume } from "./scene/DeskScene";

gsap.registerPlugin(ScrollTrigger);

function useClock(tz: string) {
  const fmt = () => new Date().toLocaleTimeString("en-IN", { timeZone: tz, hour: "numeric", minute: "2-digit" });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20000);
    return () => clearInterval(id);
  });
  return t;
}

function useMedia(q: string) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}

export default function App() {
  const progress = useRef(0);
  const lockAt = useRef<number | null>(null); // scroll lock point while the computer is off
  const heroRef = useRef<HTMLElement>(null);
  const [sceneOn, setSceneOn] = useState(true);
  const [lampOn, setLampOn] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [bookId, setBookId] = useState("resume");
  const [pulled, setPulled] = useState<string | null>(null);
  const [gameActive, setGameActive] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [nearScreen, setNearScreen] = useState(false);
  const tipRef = useRef<HTMLDivElement>(null);
  const compact = useMedia("(max-width: 820px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const time = useClock(profile.timezone);
  const lenisRef = useRef<Lenis | null>(null);

  // "Open my résumé": zoom into the monitor and show the real PDF on its screen
  const [resumeScreen, setResumeScreen] = useState(false);
  const [resumeKind, setResumeKind] = useState<ResumeKind>("sde");
  const openResumeScreen = useCallback((kind: ResumeKind = "sde") => {
    setResumeKind(kind);
    setScreenResume(kind);
    setMenuOpen(false);
    setGameActive(false);
    setLampOn(true);
    if (window.scrollY > 10) {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }
    setTimeout(() => setResumeScreen(true), 60);
  }, []);
  const closeResumeScreen = useCallback(() => setResumeScreen(false), []);

  const openBook = useCallback(() => {
    setMenuOpen(false);
    setBookId("resume");
    setBookOpen(true);
  }, []);
  const closeBook = useCallback(() => {
    setBookOpen(false);
    setPulled(null); // the 3D book slides back to where it was
  }, []);
  // a 3D book: pull it out toward the camera first, then open it
  const pullBook = useCallback((section: string) => {
    setGameActive(false);
    setHoverLabel(null);
    setPulled(section);
    setBookId(section);
    setTimeout(() => setBookOpen(true), 980);
  }, []);
  const powerOn = useCallback(() => {
    setLampOn(true);
    setMenuOpen(false);
  }, []);
  const toggleLamp = useCallback(() => {
    setLampOn((v) => !v);
    setGameActive(false);
    setHoverLabel(null);
  }, []);
  useEffect(() => {
    lockAt.current = lampOn ? null : Math.max(0.3, progress.current);
  }, [lampOn]);

  const pullCord = () => {
    setMenuOpen((m) => !m);
    setLampOn(menuOpen); // opening the menu switches the lamp off, closing switches it back on
    if (!menuOpen) setGameActive(false);
  };

  useEffect(() => setHoverLabel(null), [gameActive, bookOpen]);

  useEffect(() => {
    if (bookOpen || menuOpen || gameActive || resumeScreen) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [bookOpen, menuOpen, gameActive, resumeScreen]);

  // hover label follows the pointer over the 3D scene
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (tipRef.current) tipRef.current.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 18}px)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  // smooth scroll + the scroll-driven camera
  useEffect(() => {
    const lenis = reduced ? null : new Lenis({ lerp: 0.085 });
    lenisRef.current = lenis;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          document.documentElement.style.setProperty("--hero-p", self.progress.toFixed(3));
          const lock = lockAt.current;
          if (lock !== null && self.progress > lock + 0.002) {
            const y = self.start + lock * (self.end - self.start);
            if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true, force: true });
            else window.scrollTo(0, y);
          }
          const near = (self.progress > 0.3 && self.progress < 0.97) || (lock !== null && self.progress >= lock - 0.01);
          setNearScreen((v) => (v === near ? v : near));
        },
        onToggle: (self) => setSceneOn(self.isActive || self.progress < 1),
      });
    });
    ScrollTrigger.refresh();
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      ctx.revert();
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [reduced, compact]);

  const toTop = () => {
    setMenuOpen(false);
    setLampOn(true);
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className={`${lampOn ? "" : "lights-off"} ${gameActive || resumeScreen ? "is-gaming" : ""}`}>
      <LoadingVeil />
      <div ref={tipRef} className={`scene-tip ${hoverLabel && !bookOpen ? "scene-tip--on" : ""}`} aria-hidden="true">
        {hoverLabel}
      </div>
      <header className="topbar">
        <button className="brand" onClick={toTop} aria-label="Back to top">
          <img src={sig.white} alt={profile.name} className="sig-write" height={28} style={{ height: "var(--brand-h, 28px)", width: "auto" }} />
        </button>
        <div className="topbar__cv">
          {(Object.keys(resumes) as ResumeKind[]).map((k) => (
            <button key={k} className="btn btn--ghost btn--sm" onClick={() => openResumeScreen(k)}>
              <span className="hide-sm">Résumé · </span>{resumes[k].label}
            </button>
          ))}
        </div>
      </header>

      <PullCord on={lampOn && !menuOpen} onPull={pullCord} />

      <div className={`menu ${menuOpen ? "menu--open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu__board">
          <span className="eyebrow">Lights off · menu</span>
          <ol>
            <li>
              <button tabIndex={menuOpen ? 0 : -1} onClick={toTop}><em>01</em>Back to the desk</button>
            </li>
            <li>
              <button tabIndex={menuOpen ? 0 : -1} onClick={openBook}><em>02</em>Read the book</button>
            </li>
            {(Object.keys(resumes) as ResumeKind[]).map((k, i) => (
              <li key={k}>
                <button tabIndex={menuOpen ? 0 : -1} onClick={() => openResumeScreen(k)}>
                  <em>{String(i + 3).padStart(2, "0")}</em>Résumé · {resumes[k].label}
                </button>
              </li>
            ))}
          </ol>
          <p className="menu__foot">Pull the cord again to switch the lamp back on.</p>
        </div>
      </div>

      <main>
        <section id="home" className="hero" ref={heroRef}>
          <div className="hero__sticky">
            <Suspense fallback={null}>
              <DeskScene
                progress={progress}
                running={sceneOn && !bookOpen}
                compact={compact}
                lampOn={lampOn}
                onLampClick={toggleLamp}
                onPowerOn={powerOn}
                pulledSection={pulled}
                onBookClick={pullBook}
                gameActive={gameActive}
                onGameChange={setGameActive}
                resumeActive={resumeScreen && !compact}
                onResumeClose={closeResumeScreen}
                onHover={setHoverLabel}
              />
            </Suspense>
            {!lampOn && nearScreen && !gameActive && (
              <div className="power-prompt" role="status">
                <span className="power-prompt__icon" aria-hidden="true">⏻</span>
                <p>The computer is switched off.</p>
                <span>Turn it on to keep scrolling.</span>
                <button className="btn" onClick={powerOn}>Turn on the computer</button>
              </div>
            )}
            {resumeScreen && !compact && (
              <div className="game-bar resume-bar">
                <span>{resumeFileFor(resumeKind)} · scroll to read</span>
                <button className="btn btn--ghost btn--sm" onClick={() => openResumeScreen(resumeKind === "sde" ? "ml" : "sde")}>
                  Show {resumes[resumeKind === "sde" ? "ml" : "sde"].label} résumé
                </button>
                <a className="btn btn--sm" href={resumes[resumeKind].pdf} download={resumeFileFor(resumeKind)}>
                  Download PDF ↓
                </a>
                <button className="btn btn--ghost btn--sm" onClick={closeResumeScreen}>Close ✕</button>
              </div>
            )}
            {gameActive && (
              <div className="game-bar">
                <span>Debug Run · ← → run · Space jump</span>
                <div className="pad" aria-label="Game controls">
                  {[
                    ["ArrowLeft", "◀", "Run left"],
                    ["ArrowRight", "▶", "Run right"],
                    ["Space", "⤒", "Jump"],
                  ].map(([code, glyph, label]) => {
                    const send = (type: "keydown" | "keyup") => window.dispatchEvent(new KeyboardEvent(type, { code, key: code === "Space" ? " " : code }));
                    return (
                      <button
                        key={code}
                        className="pad__btn"
                        aria-label={label}
                        onPointerDown={(e) => {
                          e.preventDefault();
                          send("keydown");
                        }}
                        onPointerUp={() => send("keyup")}
                        onPointerLeave={() => send("keyup")}
                        onPointerCancel={() => send("keyup")}
                      >
                        {glyph}
                      </button>
                    );
                  })}
                </div>
                <button className="btn btn--sm" onClick={() => setGameActive(false)}>Exit ✕</button>
              </div>
            )}
            <div className="hero__copy">
              <p className="status">
                <span className="pulse" /> {copy.status}<span className="hide-xs"> · {profile.location}</span> · {time} {profile.timezoneLabel}
              </p>
              <h1>
                Hi, I'm {profile.first}.
                <span>{copy.headline}</span>
              </h1>
              <p className="hero__intro">{profile.intro}</p>
              <div className="hero__cta">
                <button className="btn" onClick={openBook}>Read the book</button>
                <button className="btn btn--ghost" onClick={() => openResumeScreen("sde")}>Résumé · SDE</button>
                <button className="btn btn--ghost" onClick={() => openResumeScreen("ml")}>Résumé · ML</button>
              </div>
              <ul className="stackline" aria-label="Main stack">
                {profile.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <p className="lamp-tip" aria-hidden="true">
              Click the lamp · click a book to read · drag the mug, plant or mouse · click the screen to play
            </p>
            <p className="scroll-hint" aria-hidden="true">Scroll to step into the screen</p>
            <div className="hero__fade" aria-hidden="true" />
          </div>
        </section>
        <section className="section" style={{ minHeight: "60vh", display: "grid", placeItems: "center", textAlign: "center" }}>
          <div>
            <span className="eyebrow">End of the desk scene</span>
            <p style={{ marginTop: 16 }}>
              <button className="btn" onClick={toTop}>Back to the desk ↑</button>
            </p>
          </div>
        </section>
      </main>

      <ResumeBook open={bookOpen} onClose={closeBook} bookId={bookId} />
    </div>
  );
}
