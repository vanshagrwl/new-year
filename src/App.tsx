import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Heart, Pause, Play, Sparkles, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { experienceConfig } from '@/config/experienceConfig';

gsap.registerPlugin(ScrollTrigger);

type Memory = (typeof experienceConfig.memories)[number];

function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function AtmosphereCanvas(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    const petals = Array.from({ length: 38 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      size: 3 + Math.random() * 7,
      speed: 0.0007 + Math.random() * 0.001,
      sway: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI,
      hue: index % 3 === 0 ? '#f5bfbd' : '#df6a9c',
    }));

    const resize = (): void => {
      const pixelRatio = Math.min(window.devicePixelRatio, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const draw = (time: number): void => {
      context.clearRect(0, 0, width, height);
      petals.forEach((petal) => {
        petal.y += petal.speed;
        petal.sway += 0.01;
        if (petal.y > 1.05) {
          petal.y = -0.04;
          petal.x = Math.random();
        }
        const x = petal.x * width + Math.sin(petal.sway + time * 0.0003) * 20;
        const y = petal.y * height;
        context.save();
        context.translate(x, y);
        context.rotate(petal.rotation + Math.sin(time * 0.0005 + petal.sway) * 0.5);
        context.fillStyle = petal.hue;
        context.globalAlpha = 0.55;
        context.beginPath();
        context.ellipse(0, 0, petal.size, petal.size * 0.45, 0, 0, Math.PI * 2);
        context.fill();
        context.restore();
      });
      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    animationFrame = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={canvasRef} className="atmosphere-canvas" aria-hidden="true" />;
}

function FriendsIllustration({ finale = false }: { finale?: boolean }): JSX.Element {
  return (
    <div className={`friends-illustration ${finale ? 'friends-illustration--finale' : ''}`} aria-label="Two illustrated best friends sitting together">
      <div className="friend friend--left">
        <span className="friend__hair" />
        <span className="friend__head" />
        <span className="friend__face" />
        <span className="friend__body" />
        <span className="friend__arm" />
        <span className="friend__leg" />
      </div>
      <div className="friend friend--right">
        <span className="friend__hair" />
        <span className="friend__head" />
        <span className="friend__face" />
        <span className="friend__body" />
        <span className="friend__arm" />
        <span className="friend__leg" />
      </div>
      <Heart className="friend-heart" size={18} fill="currentColor" />
    </div>
  );
}

function UnlockCelebrationCanvas({ onComplete }: { onComplete: () => void }): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    const startedAt = performance.now();
    const colors = ['#f6a4d0', '#f2b3db', '#ffcf9d', '#cc73b4'];
    const particles: Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }> = [];
    const hearts: Array<{ x: number; y: number; drift: number; life: number; size: number }> = [];

    const resize = (): void => {
      const pixelRatio = Math.min(window.devicePixelRatio, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const burst = (originX: number, originY: number, color: string): void => {
      for (let index = 0; index < 46; index += 1) {
        const angle = (Math.PI * 2 * index) / 46;
        const speed = 1.1 + Math.random() * 2.7;
        particles.push({ x: originX, y: originY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, color });
      }
    };

    resize();
    burst(width * 0.28, height * 0.28, colors[0]);
    burst(width * 0.72, height * 0.25, colors[2]);
    burst(width * 0.5, height * 0.18, colors[1]);
    for (let index = 0; index < 10; index += 1) {
      hearts.push({ x: Math.random() * width, y: height * (0.4 + Math.random() * 0.35), drift: Math.random() * Math.PI * 2, life: 1, size: 8 + Math.random() * 8 });
    }

    const drawHeart = (x: number, y: number, size: number): void => {
      context.save();
      context.translate(x, y);
      context.scale(size / 16, size / 16);
      context.beginPath();
      context.moveTo(0, 6);
      context.bezierCurveTo(-13, -2, -8, -11, 0, -5);
      context.bezierCurveTo(8, -11, 13, -2, 0, 6);
      context.fill();
      context.restore();
    };

    const draw = (time: number): void => {
      const elapsed = time - startedAt;
      if (elapsed < 16) {
        context.fillStyle = '#08040a';
        context.fillRect(0, 0, width, height);
      } else {
        context.fillStyle = 'rgba(8, 4, 10, 0.14)';
        context.fillRect(0, 0, width, height);
      }
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.018;
        particle.life -= 0.014;
        context.globalAlpha = Math.max(0, particle.life);
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(particle.x, particle.y, 1.8, 0, Math.PI * 2);
        context.fill();
      });
      hearts.forEach((heart) => {
        heart.y -= 0.35;
        heart.drift += 0.03;
        heart.life -= 0.003;
        context.globalAlpha = Math.max(0, heart.life);
        context.fillStyle = '#ef8eb8';
        drawHeart(heart.x + Math.sin(heart.drift) * 15, heart.y, heart.size);
      });
      context.globalAlpha = 1;
      if (elapsed >= 1900) {
        context.clearRect(0, 0, width, height);
        onComplete();
        return;
      }
      frame = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    frame = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
    };
  }, [onComplete]);

  return <canvas ref={canvasRef} className="unlock-canvas" aria-hidden="true" />;
}

function FireworksCanvas(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastBurst = 0;
    const particles: Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }> = [];
    const colors = ['#f6a4d0', '#ffcf9d', '#f9e3ec', '#cc73b4'];

    const resize = (): void => {
      const pixelRatio = Math.min(window.devicePixelRatio, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const burst = (): void => {
      const x = width * (0.15 + Math.random() * 0.7);
      const y = height * (0.15 + Math.random() * 0.35);
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let index = 0; index < 34; index += 1) {
        const angle = (Math.PI * 2 * index) / 34;
        const speed = 1.1 + Math.random() * 2.3;
        particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, color });
      }
    };

    const draw = (time: number): void => {
      if (time - lastBurst > 1100) {
        burst();
        lastBurst = time;
      }
      context.fillStyle = 'rgba(18, 6, 20, 0.22)';
      context.fillRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.018;
        particle.life -= 0.012;
        context.globalAlpha = Math.max(0, particle.life);
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(particle.x, particle.y, 1.8, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        if (particles[index].life <= 0) particles.splice(index, 1);
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    frame = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />;
}

function App(): JSX.Element {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [curtainClosing, setCurtainClosing] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [letterText, setLetterText] = useState(experienceConfig.letterText);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const revealTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const preloadPromises = experienceConfig.memories
      .filter((memory) => 'preload' in memory && memory.preload)
      .map((memory) => {
        const image = new Image();
        image.decoding = 'async';
        image.fetchPriority = 'high';
        image.src = memory.image;
        return image.decode().catch((error: unknown) => {
          console.error(`Unable to preload memory image: ${memory.image}`, error);
        });
      });
    void Promise.all(preloadPromises);
  }, []);

  const handleUnlockComplete = useCallback((): void => {
    setIsCelebrating(false);
    setIsUnlocked(true);
  }, []);

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    document.body.style.overflow = isUnlocked ? '' : 'hidden';
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    if (!isUnlocked) {
      return () => {
        document.body.style.overflow = '';
        window.history.scrollRestoration = previousScrollRestoration;
      };
    }
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true, touchMultiplier: 1.2 });
    let animationFrame = 0;
    const raf = (time: number): void => {
      lenis.raf(time);
      ScrollTrigger.update();
      animationFrame = requestAnimationFrame(raf);
    };
    animationFrame = requestAnimationFrame(raf);

    const cards = document.querySelectorAll<HTMLElement>('.memory-card');
    cards.forEach((card, index) => {
      gsap.fromTo(card, { autoAlpha: 0, x: index % 2 === 0 ? -48 : 48, y: 20 }, {
        autoAlpha: 1,
        x: 0,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%', once: true },
      });
    });
    ScrollTrigger.refresh();

    return () => {
      cancelAnimationFrame(animationFrame);
      lenis.destroy();
      document.body.style.overflow = '';
      window.history.scrollRestoration = previousScrollRestoration;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isUnlocked]);

  useEffect(() => {
    if (!selectedMemory) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedMemory]);

  useEffect(() => () => {
    if (revealTimerRef.current !== null) window.clearTimeout(revealTimerRef.current);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setSelectedMemory(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const syncMusicState = useCallback((): void => {
    const audio = audioRef.current;
    setMusicOn(Boolean(audio && !audio.paused && !audio.muted));
  }, []);

  const handleMusicToggle = async (): Promise<void> => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused && !audio.muted) {
      audio.pause();
      syncMusicState();
      return;
    }
    audio.muted = false;
    audio.volume = 0.5;
    try {
      await audio.play();
      syncMusicState();
    } catch {
      audio.pause();
      setMusicOn(false);
    }
  };

  const openCurtain = async (): Promise<void> => {
    if (curtainClosing) return;
    setCurtainClosing(true);
    if (revealTimerRef.current !== null) window.clearTimeout(revealTimerRef.current);
    revealTimerRef.current = window.setTimeout(() => {
      revealTimerRef.current = null;
      setIsCelebrating(true);
    }, 1650);
    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.volume = 0.5;
      try {
        await audio.play();
        syncMusicState();
      } catch {
        audio.pause();
        setMusicOn(false);
      }
    }
  };

  const replayExperience = (): void => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    setCurtainClosing(false);
    setIsCelebrating(false);
    setIsUnlocked(false);
    setEnvelopeOpen(false);
    setSelectedMemory(null);
    audioRef.current?.pause();
    setMusicOn(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className={`experience-shell ${isUnlocked ? 'is-unlocked' : 'is-locked'}`}>
      <AtmosphereCanvas />
      {!isUnlocked && (
        <div className={`curtain-overlay ${curtainClosing ? 'is-opening' : ''}`} aria-label="New Year surprise curtain">
          <div className="curtain-half curtain-half--left" />
          <div className="curtain-half curtain-half--right" />
          <div className="curtain-center">
            <p className="curtain-kicker">A little surprise is waiting</p>
            <h2>Here&apos;s a surprise for you <span>✨</span></h2>
            <button className="curtain-button" onClick={openCurtain} disabled={curtainClosing}>Click to Open <Heart size={15} fill="currentColor" /></button>
          </div>
        </div>
      )}
      {isCelebrating && <UnlockCelebrationCanvas onComplete={handleUnlockComplete} />}
      {experienceConfig.musicUrl && (
        <audio
          ref={audioRef}
          src={experienceConfig.musicUrl}
          loop
          preload="auto"
          muted
          onPlay={syncMusicState}
          onPause={syncMusicState}
          onEnded={syncMusicState}
          onError={() => setMusicOn(false)}
        />
      )}
      <header className="site-header">
        <button className="brand-mark" onClick={() => scrollToSection('opening')} aria-label="Back to the beginning">
          <span>For you</span>
          <Heart size={13} fill="currentColor" />
        </button>
        <button className={`music-toggle ${musicOn ? 'is-on' : ''}`} onClick={handleMusicToggle} aria-pressed={musicOn}>
          {musicOn ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}
          <span>Music {musicOn ? 'On' : 'Off'}</span>
          <span className="toggle-track"><span /></span>
        </button>
      </header>

      <section id="opening" className="experience-section hero-section">
        <div className="hero-moon" aria-hidden="true"><span /></div>
        <div className="blossom-branch blossom-branch--top" aria-hidden="true"><span /><span /><span /><span /></div>
        <div className="hero-copy">
          <p className="eyebrow">A special New Year wish for</p>
          <h1>Thandi <Heart className="title-heart" size={48} fill="currentColor" /></h1>
          <p className="hero-subtitle">{experienceConfig.subtitle}</p>
          {isUnlocked && (
            <button className="pill-button unlock-button" onClick={() => scrollToSection('surprise')}>Scroll down / open your surprise <ArrowDown size={15} /></button>
          )}
        </div>
        <FriendsIllustration />
        <div className="hero-scroll-cue">
          {isUnlocked ? <><span>Scroll to open</span><ArrowDown size={16} /></> : <span>Surprise locked</span>}
        </div>
      </section>

      {isUnlocked && (
        <>
      <section id="surprise" className="experience-section envelope-section">
        <div className="section-heading section-heading--center">
          <p className="eyebrow">This new year, with all my love</p>
          <h2>Something special, <em>for you.</em></h2>
        </div>
        <div className={`envelope-wrap ${envelopeOpen ? 'is-open' : ''}`}>
          <button className="envelope" onClick={() => setEnvelopeOpen(true)} aria-label={envelopeOpen ? 'Envelope opened' : 'Open your surprise'}>
            <span className="envelope__body" />
            <span className="envelope__flap" />
            <span className="envelope__seal"><Heart size={20} fill="currentColor" /></span>
          </button>
          {envelopeOpen && (
            <div className="note-card">
              <span className="note-card__ornament">For {experienceConfig.recipientName} <Heart size={15} fill="currentColor" /></span>
              <p>Before the memories, a little note: may 2027 begin with your smile and bring you every happiness you wish for.</p>
              <button className="pill-button" onClick={() => scrollToSection('memories')}>Click to open your surprise <ArrowRight size={16} /></button>
            </div>
          )}
        </div>
        <p className="section-footnote">A new year, a new chapter — together.</p>
      </section>

      <section id="memories" className="experience-section memories-section">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">A little time capsule</p>
            <h2>Captured <em>moments.</em></h2>
          </div>
          <p className="heading-note">Every picture holds a<br className="desktop-break" /> thousand words.</p>
        </div>
        <div className="memory-grid">
          {experienceConfig.memories.map((memory, index) => (
            <button className="memory-card" key={`${memory.alt}-${index}`} onClick={() => setSelectedMemory(memory)} aria-label={`Open memory ${index + 1}`}>
              <span className="memory-card__image-wrap"><img src={memory.image} alt={memory.alt} loading="eager" decoding="async" fetchPriority={'preload' in memory && memory.preload ? 'high' : 'auto'} style={{ objectPosition: memory.objectPosition ?? '50% 50%' }} onError={(event) => { event.currentTarget.style.display = 'none'; }} /></span>
            </button>
          ))}
        </div>
        <p className="gallery-hint"><Sparkles size={14} /> Tap any memory to hold it a little longer</p>
      </section>

      <section id="letter" className="experience-section letter-section">
        <div className="letter-glow" aria-hidden="true" />
        <div className="section-heading section-heading--center letter-heading">
          <p className="eyebrow">A few words from my heart</p>
          <h2>For you, <em>always.</em></h2>
        </div>
        <article className="letter-card">
          <div className="letter-card__top"><span>01 / 01 / 2027</span><Heart size={16} fill="currentColor" /></div>
          <div className="letter-card__content">
            <p className="letter-greeting">Dear {experienceConfig.recipientName},</p>
            <textarea value={letterText.replace(/^Dear .*?,\n\n/, '')} onChange={(event) => setLetterText(`Dear ${experienceConfig.recipientName},\n\n${event.target.value}`)} aria-label="Edit your New Year letter" />
            <p className="letter-signoff">With all my love,<br /><em>{experienceConfig.senderName}</em></p>
          </div>
          <div className="letter-card__seal"><Heart size={18} fill="currentColor" /></div>
        </article>
        <button className="pill-button pill-button--light" onClick={() => scrollToSection('finale')}>Check last surprise <ArrowRight size={16} /></button>
      </section>

      <section id="finale" className="experience-section finale-section">
        <FireworksCanvas />
        <div className="finale-stars" aria-hidden="true"><span /><span /><span /><span /><span /></div>
        <div className="finale-copy">
          <p className="eyebrow">The first page of our next chapter</p>
          <h2>Happy New Year<br /><em>2027</em></h2>
          <p className="finale-dedication">To more midnight talks, unexpected adventures,<br className="desktop-break" /> and a lifetime of choosing each other.</p>
          <div className="finale-name">For {experienceConfig.recipientName} <Heart size={17} fill="currentColor" /></div>
          <button className="pill-button" onClick={replayExperience}>Replay experience <ArrowRight size={16} /></button>
        </div>
        <FriendsIllustration finale />
      </section>

      {selectedMemory && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Expanded memory" onClick={() => setSelectedMemory(null)}>
          <div className="lightbox__panel" onClick={(event) => event.stopPropagation()}>
            <button className="lightbox__close" onClick={() => setSelectedMemory(null)} aria-label="Close memory"><X size={20} /></button>
            <img src={selectedMemory.image} alt={selectedMemory.alt} style={{ objectPosition: selectedMemory.objectPosition ?? '50% 50%' }} onError={(event) => { event.currentTarget.style.display = 'none'; }} />
          </div>
          <div className="lightbox__hint"><ChevronLeft size={14} /> Click outside to close <ChevronRight size={14} /></div>
        </div>
      )}
        </>
      )}
    </main>
  );
}

export default App;
