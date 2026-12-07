'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const FIGMA_URL =
  'https://www.figma.com/design/Z8axizLikyb6DsgqiCmLXl/Lumosity-Skill-Builder-Prototype?node-id=0-1&t=yqUVPPimatLgqglF-1';

const galleryItems = [
  {
    src: '/images/alex-morgan-persona.png',
    alt: 'Alex Morgan learner persona infographic',
    title: 'Alex Morgan — The Everyday Learner',
    category: 'Research',
    description: 'Persona snapshot: context, core needs, and behaviors that informed the feature.',
    width: 1698,
    height: 926,
  },
  {
    src: '/images/affinity-diagram.jpg',
    alt: 'High-resolution affinity diagram grouping contextual inquiry findings',
    title: 'Affinity diagram',
    category: 'Research',
    description: 'Shared team synthesis. Learning support, strategy development, feedback, and difficulty were especially relevant to Skill Builder.',
    width: 1920,
    height: 1080,
  },
  {
    src: '/images/early-sketch-home-roadmap.png',
    alt: 'Early sketches of the Lumosity home screen and Skill Builder lesson roadmap',
    title: 'Early screen concepts',
    category: 'Low fidelity',
    description: 'Initial ideas for introducing Skill Builder and explaining the learning sequence.',
    width: 1190,
    height: 1540,
  },
  {
    src: '/images/early-sketch-examples.png',
    alt: 'Early sketches for worked examples and guided practice',
    title: 'Worked examples and practice',
    category: 'Low fidelity',
    description: 'Early exploration of spatial grouping, visual examples, hints, and feedback.',
    width: 1190,
    height: 1540,
  },
  {
    src: '/images/lowfi-storyboard-screens.png',
    alt: 'Low-fidelity storyboard screens showing the lesson journey',
    title: 'Low-fidelity storyboard',
    category: 'Low fidelity',
    description: 'A quick story of the home entry point, learning plan, worked example, guided practice, and lesson completion.',
    width: 612,
    height: 678,
  },
  {
    src: '/images/hollywood-storyboard.png',
    alt: 'Six-panel Hollywood storyboard for the Skill Builder learner journey',
    title: 'Hollywood storyboard',
    category: 'Storyboarding',
    description: 'Alex struggles with remembering tiles, discovers Skill Builder, learns two strategies, and returns to Memory Matrix.',
    width: 1536,
    height: 1024,
  },
  {
    src: '/images/interface-storyboard.png',
    alt: 'Detailed interface storyboard for the Skill Builder interaction flow',
    title: 'Interface storyboard',
    category: 'Storyboarding',
    description: 'The screen-by-screen journey from Lumosity home through practice, feedback, reflection, and return to the game.',
    width: 2048,
    height: 1780,
  },
  {
    src: '/images/midfi-screens.png',
    alt: 'Mid-fidelity mobile prototype screens showing lesson plan, quick check and worked example',
    title: 'Mid-fidelity screens',
    category: 'Mid fidelity',
    description: 'Structure and learning flow before final visual polish.',
    width: 1330,
    height: 592,
  },
  {
    src: '/images/hifi-learning-flow.png',
    alt: 'High-fidelity screens showing Skill Builder overview, quick check, worked examples, guided recall and independent practice',
    title: 'High-fidelity learning flow',
    category: 'High fidelity',
    description: 'The core experience: introduce the lesson, check current skill, demonstrate strategies, practise, and recall independently.',
    width: 1758,
    height: 649,
  },
  {
    src: '/images/hifi-reflection-community.png',
    alt: 'High-fidelity results, reflection coach and community tips screens',
    title: 'Results, reflection and community',
    category: 'High fidelity',
    description: 'Post-lesson progress, learner reflection, and peer strategy sharing.',
    width: 1189,
    height: 543,
  },
];

const videos = [
  {
    title: 'Contextual inquiry · Participant 1',
    subtitle: 'Initial observation and discussion of Lumosity gameplay',
    id: 'FvKZkwmPySI',
    type: 'Research',
  },
  {
    title: 'Contextual inquiry · Participant 2',
    subtitle: 'Initial observation and component-skills discussion',
    id: 'mWBYjUIfevk',
    type: 'Research',
  },
  {
    title: 'Contextual inquiry · Participant 3',
    subtitle: 'Initial observation and concept feedback',
    id: 'icZjFDlqtdc',
    type: 'Research',
  },
  {
    title: 'Mid-fidelity prototype walkthrough',
    subtitle: 'Testing the screen flow and guided-practice sequence',
    id: 'PoQvnwRxt2M',
    type: 'Prototype',
  },
  {
    title: 'Subsequent prototype test · User 1',
    subtitle: 'Feedback on the later prototype iteration',
    id: 'Gs3bBn8_0CU',
    type: 'Usability testing',
  },
  {
    title: 'Subsequent prototype test · User 2',
    subtitle: 'Feedback on the later prototype iteration',
    id: '_Ejh-QgwHjQ',
    type: 'Usability testing',
  },
];

const sections = [
  ['overview', 'Overview'],
  ['research', 'Research'],
  ['inspiration', 'Design logic'],
  ['process', 'Prototypes'],
  ['testing', 'Testing'],
  ['reflection', 'Reflection'],
];

function ArrowIcon({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow-icon">{diagonal ? '↗' : '→'}</span>;
}

function Pill({ children, tone = 'cream' }) {
  return <span className={`pill pill-${tone}`}>{children}</span>;
}

const LUMOSITY_LOGO_URL = 'https://www.lumosity.com/assets/press/logos/lumosity-gradient-transparent.svg';

function LumosityBrand({ footer = false }) {
  const [logoUnavailable, setLogoUnavailable] = useState(false);

  return (
    <a className={`wordmark${footer ? ' footer-wordmark' : ''}`} href="#top" aria-label="Lumosity Skill Builder home">
      <span className="lumosity-logo-frame">
        {logoUnavailable ? (
          <span className="lumosity-wordmark-fallback">Lumosity</span>
        ) : (
          <img
            className="lumosity-official-logo"
            src={LUMOSITY_LOGO_URL}
            alt="Lumosity"
            loading="eager"
            onError={() => setLogoUnavailable(true)}
          />
        )}
      </span>
      <span className="brand-slash" aria-hidden="true">/</span>
      <span className="wordmark-light">Skill Builder</span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <div className="section-heading reveal">
      <div className="section-index">{number}</div>
      <div>
        <div className="eyebrow eyebrow-orange">{eyebrow}</div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

function ImageGallery({ items, onOpen }) {
  return (
    <div className="gallery-grid">
      {items.map((item, index) => (
        <button
          className={`gallery-card gallery-card-${index % 3}`}
          key={item.src}
          type="button"
          onClick={() => onOpen(item)}
          aria-label={`Open full-size image: ${item.title}`}
        >
          <span className="gallery-image-wrap">
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
              className="gallery-image"
            />
            <span className="image-zoom">Expand <span>↗</span></span>
          </span>
          <span className="gallery-copy">
            <span className="gallery-meta">{item.category}</span>
            <span className="gallery-title">{item.title}</span>
            <span className="gallery-description">{item.description}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

function Lightbox({ item, items, onClose, onChange }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange(1);
      if (event.key === 'ArrowLeft') onChange(-1);
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose, onChange]);

  if (!item) return null;
  const index = items.findIndex((image) => image.src === item.src);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="lightbox-panel" role="dialog" aria-modal="true" aria-label={`Image viewer: ${item.title}`}>
        <div className="lightbox-top">
          <div><Pill tone="orange">{item.category}</Pill><strong>{item.title}</strong></div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close image viewer">×</button>
        </div>
        <div className="lightbox-image-area">
          <button className="lightbox-arrow lightbox-prev" type="button" onClick={() => onChange(-1)} aria-label="Previous image">‹</button>
          <Image src={item.src} alt={item.alt} width={item.width} height={item.height} className="lightbox-image" priority />
          <button className="lightbox-arrow lightbox-next" type="button" onClick={() => onChange(1)} aria-label="Next image">›</button>
        </div>
        <div className="lightbox-bottom">
          <p>{item.description}</p>
          <a href={item.src} target="_blank" rel="noreferrer" className="text-link">Open original file <ArrowIcon diagonal /></a>
          <span className="lightbox-count">{index + 1} / {items.length}</span>
        </div>
      </div>
    </div>
  );
}

function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return undefined;
    const handleKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [video, onClose]);

  if (!video) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="video-modal" role="dialog" aria-modal="true" aria-label={video.title}>
        <div className="video-modal-head"><div><Pill tone="orange">{video.type}</Pill><strong>{video.title}</strong></div><button className="icon-button" type="button" onClick={onClose} aria-label="Close video">×</button></div>
        <div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
        <p className="video-modal-caption">{video.subtitle} · <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">Open on YouTube <ArrowIcon diagonal /></a></p>
      </div>
    </div>
  );
}

function MemoryMatrixDemo() {
  const targetTiles = useMemo(() => [1, 4, 6, 10, 13], []);
  const [phase, setPhase] = useState('ready');
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [previewSeconds, setPreviewSeconds] = useState(3);
  const previewTimer = useRef(null);
  const countdownTimer = useRef(null);

  const beginPreview = useCallback(() => {
    window.clearInterval(previewTimer.current);
    window.clearInterval(countdownTimer.current);
    setSelected([]);
    setResult(null);
    setShowHint(false);
    setPreviewSeconds(3);
    setPhase('preview');
    let remaining = 3;
    countdownTimer.current = window.setInterval(() => {
      remaining -= 1;
      setPreviewSeconds(Math.max(remaining, 0));
      if (remaining <= 0) window.clearInterval(countdownTimer.current);
    }, 1000);
    previewTimer.current = window.setTimeout(() => {
      setPhase('recall');
    }, 3000);
  }, []);

  useEffect(() => () => {
    window.clearTimeout(previewTimer.current);
    window.clearInterval(countdownTimer.current);
  }, []);

  const toggleTile = (index) => {
    if (phase !== 'recall') return;
    setResult(null);
    setSelected((current) => current.includes(index) ? current.filter((tile) => tile !== index) : [...current, index]);
  };

  const checkAnswer = () => {
    const correct = selected.filter((tile) => targetTiles.includes(tile)).length;
    const missed = targetTiles.filter((tile) => !selected.includes(tile)).length;
    const extras = selected.filter((tile) => !targetTiles.includes(tile)).length;
    setResult({ correct, missed, extras, perfect: correct === targetTiles.length && missed === 0 && extras === 0 });
    setPhase('result');
  };

  return (
    <div className="demo-card" id="memory-demo">
      <div className="demo-intro">
        <div><Pill tone="dark">Try a mini interaction</Pill><h3>Can you remember the pattern?</h3><p>Watch the highlighted tiles, then rebuild the same pattern. This mini-demo illustrates the observe-and-recall sequence associated with Memory Matrix; it is not the complete Lumosity game.</p></div>
        <div className="demo-score"><span>GRID</span><b>4 × 4</b><span>5 tiles</span></div>
      </div>
      <div className="demo-workspace">
        <div className="demo-board" role="group" aria-label="Memory Matrix tile board">
          {Array.from({ length: 16 }, (_, index) => {
            const isTarget = targetTiles.includes(index);
            const active = phase === 'preview' && isTarget;
            const chosen = selected.includes(index);
            return (
              <button
                key={index}
                type="button"
                className={`memory-tile${active ? ' is-target' : ''}${chosen ? ' is-selected' : ''}${phase === 'result' && isTarget ? ' result-target' : ''}`}
                onClick={() => toggleTile(index)}
                disabled={phase !== 'recall'}
                aria-label={`Row ${Math.floor(index / 4) + 1}, column ${(index % 4) + 1}${chosen ? ', selected' : ''}`}
              >
                {phase === 'preview' && isTarget ? <span>✦</span> : chosen ? <span>✓</span> : null}
              </button>
            );
          })}
        </div>
        <div className="demo-controls">
          <span className="demo-step-label">{phase === 'ready' ? 'READY WHEN YOU ARE' : phase === 'preview' ? `MEMORIZE · ${previewSeconds}s` : phase === 'recall' ? `${selected.length} / 5 SELECTED` : 'ROUND COMPLETE'}</span>
          <h4>{phase === 'ready' ? 'Get ready to observe.' : phase === 'preview' ? 'Remember the highlighted tiles.' : phase === 'recall' ? 'Rebuild the pattern.' : result?.perfect ? 'Perfect recall!' : 'Good attempt. Review and retry.'}</h4>
          <p>{phase === 'ready' ? 'Press start to reveal a five-tile pattern for three seconds.' : phase === 'preview' ? 'Try grouping nearby tiles into a shape instead of memorizing each location separately.' : phase === 'recall' ? 'Tap the positions you remember. The original pattern is hidden now.' : result?.perfect ? 'You found the exact pattern without adding extra tiles.' : `You found ${result?.correct ?? 0} of 5 tiles, missed ${result?.missed ?? 0}, and selected ${result?.extras ?? 0} extra.`}</p>
          {showHint && <div className="demo-hint"><b>Strategy hint</b><span>Look for the compact group first, then map the remaining tile using its row and column.</span></div>}
          {phase === 'ready' && <button className="button button-primary demo-action" type="button" onClick={beginPreview}>Start pattern <ArrowIcon /></button>}
          {phase === 'preview' && <div className="demo-wait"><span className="spinner" /> Pattern is visible for {previewSeconds} seconds</div>}
          {phase === 'recall' && <div className="demo-button-stack"><button className="button button-primary" type="button" onClick={checkAnswer}>Check my answer <ArrowIcon /></button><button className="button button-quiet" type="button" onClick={() => setShowHint((value) => !value)}>{showHint ? 'Hide hint' : 'Show a strategy hint'}</button><button className="button button-quiet" type="button" onClick={() => setSelected([])}>Clear selections</button></div>}
          {phase === 'result' && <div className="demo-button-stack"><button className="button button-primary" type="button" onClick={beginPreview}>Try again <ArrowIcon /></button><button className="button button-quiet" type="button" onClick={() => { setPhase('ready'); setSelected([]); setResult(null); }}>Reset demo</button></div>}
          <div className="demo-footer-note"><span className="legend-dot legend-target" /> Pattern preview <span className="legend-dot legend-selected" /> Your selection</div>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioExperience() {
  const [activeSection, setActiveSection] = useState('overview');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [learningStage, setLearningStage] = useState(0);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!targets.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-22% 0px -62% 0px', threshold: [0, 0.15, 0.35, 0.6] });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, []);

  const filteredItems = useMemo(() => galleryFilter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === galleryFilter), [galleryFilter]);
  const openLightbox = useCallback((item) => setLightboxItem(item), []);
  const closeLightbox = useCallback(() => setLightboxItem(null), []);
  const changeLightbox = useCallback((direction) => {
    setLightboxItem((current) => {
      if (!current) return current;
      const index = galleryItems.findIndex((item) => item.src === current.src);
      return galleryItems[(index + direction + galleryItems.length) % galleryItems.length];
    });
  }, []);

  const shareProject = async () => {
    const shareData = { title: 'Lumosity Skill Builder', text: 'Explore my UX / EdTech case study.', url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch (error) {
      if (error?.name !== 'AbortError') setCopied(false);
    }
  };

  const stages = [
    { name: 'Observe', label: 'Notice the pattern', text: 'The learner first sees the highlighted tile positions and gets a moment to inspect the layout before it disappears.' },
    { name: 'Organize', label: 'Find meaningful groups', text: 'Nearby tiles become chunks: pairs, compact squares, or L-shapes. Rows and columns provide reference anchors.' },
    { name: 'Practice with hints', label: 'Try with support', text: 'A new grid lets the learner practise. Hints point toward a useful strategy without revealing the answer.' },
    { name: 'Try independently', label: 'Recall without prompts', text: 'Support fades away. The learner applies the strategies to a fresh pattern and reflects on which approach helped.' },
  ];

  return (
    <main className="site-shell">
      <div className="reading-progress" aria-hidden="true"><span style={{ width: `${(sections.findIndex(([id]) => id === activeSection) + 1) / sections.length * 100}%` }} /></div>
      <header className="site-header">
        <LumosityBrand />
        <button className="mobile-menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label="Toggle navigation">{menuOpen ? '×' : '☰'}</button>
        <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Portfolio sections">
          {sections.map(([id, label]) => <a key={id} className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href={FIGMA_URL} target="_blank" rel="noreferrer">View Figma <ArrowIcon diagonal /></a>
        </nav>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
        <div className="hero-content">
          <div className="hero-kicker"><span className="kicker-dot" /> UX / EDUCATIONAL TECHNOLOGY CASE STUDY <span className="kicker-line" /></div>
          <h1>Make the strategy<br /><em>visible.</em></h1>
          <p className="hero-lede">From remembering tiles to learning how to remember. A five-minute Skill Builder experience that teaches the component skills behind Memory Matrix.</p>
          <div className="hero-author"><span className="author-avatar">AS</span><div><strong>Aishwaryaa Shree Muralitharan</strong><span>Individual feature contribution · Group 10</span></div></div>
          <div className="hero-actions"><a className="button button-dark" href="#overview">Explore the case study <ArrowIcon /></a><a className="button button-outline" href={FIGMA_URL} target="_blank" rel="noreferrer">Open final prototype <ArrowIcon diagonal /></a></div>
          <div className="hero-scroll-note"><span className="scroll-line" /> SCROLL TO EXPLORE</div>
        </div>
        <div className="hero-visual">
          <div className="hero-visual-top"><span>MEMORY MATRIX / SKILL BUILDER</span><span className="live-dot">● INTERACTIVE CONCEPT</span></div>
          <div className="hero-phone-card">
            <div className="hero-phone-head"><span className="tiny-icon">✦</span><span>Spatial memory</span><span className="tiny-time">05:00</span></div>
            <div className="hero-phone-title">Build the skills<br />behind the game.</div>
            <div className="hero-mini-grid">
              {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map((value) => <span key={value} className={[1,4,5,10,13].includes(value) ? 'mini-active' : ''} />)}
            </div>
            <div className="hero-phone-footer"><span>01 / 04</span><div><i /></div><b>OBSERVE</b></div>
          </div>
          <div className="floating-note note-top"><span className="note-icon note-orange">✦</span><div><b>5-minute lesson</b><small>Small steps. Visible progress.</small></div></div>
          <div className="floating-note note-bottom"><span className="note-icon note-mint">↗</span><div><b>2 component skills</b><small>Grouping + mapping</small></div></div>
          <div className="hero-scribble">remember<br />in patterns<span>✳</span></div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Project details">
        <div><span>PROJECT TYPE</span><strong>UX / EdTech case study</strong></div>
        <div><span>CORE ACTIVITY</span><strong>Memory Matrix</strong></div>
        <div><span>LESSON LENGTH</span><strong>5 minutes</strong></div>
        <div><span>COMPONENT SKILLS</span><strong>Grouping + mapping</strong></div>
      </section>

      <section className="intro-band" id="overview">
        <div className="intro-title reveal"><div className="eyebrow eyebrow-orange">THE BIG IDEA</div><h2>From remembering tiles to learning <em>how to remember.</em></h2></div>
        <div className="intro-copy reveal"><p>Memory Matrix can look like one memory task, but successful play depends on smaller abilities working together: noticing positions, recognizing spatial relationships, organizing nearby tiles, and accurately recalling each location.</p><p>Skill Builder makes those component skills explicit. Instead of asking players to repeat the game until they improve, it introduces a short sequence of explanation, demonstration, guided practice, and independent recall.</p><a href="#research" className="inline-link">See how research shaped the idea <ArrowIcon /></a></div>
      </section>

      <section className="problem-section section-pad">
        <SectionHeading number="01" eyebrow="BACKGROUND & PAIN POINTS" title="A game can test a skill without teaching the strategy." description="The design opportunity was to turn trial-and-error gameplay into a short learning experience that helps players understand how to approach spatial memory." />
        <div className="problem-grid content-width">
          <div className="problem-card reveal"><div className="problem-card-number">01</div><div><h3>Strategy discovery is left to the player.</h3><p>The activity asks players to remember tile locations, but does not explicitly teach them how to group or map those locations.</p></div></div>
          <div className="problem-card reveal"><div className="problem-card-number">02</div><div><h3>Repeated attempts can feel unproductive.</h3><p>Players may improve through repetition but still be unsure what changed or why a particular attempt worked.</p></div></div>
          <div className="problem-card reveal"><div className="problem-card-number">03</div><div><h3>Scores do not always explain what to do next.</h3><p>Feedback should help learners identify a useful strategy, not simply report whether the answer was right.</p></div></div>
          <div className="problem-card reveal"><div className="problem-card-number">04</div><div><h3>Challenge needs a thoughtful progression.</h3><p>Moving from simpler patterns to more complex grids can build confidence while keeping practice meaningful.</p></div></div>
        </div>
        <div className="persona-feature content-width reveal">
          <div className="persona-copy"><Pill tone="orange">TARGET LEARNER</Pill><h3>Meet Alex Morgan.<br /><em>The everyday learner.</em></h3><p>Alex is a college student who enjoys puzzles and casual games. She opens Lumosity during breaks, values short activities, and wants useful guidance without losing the freedom to learn at her own pace.</p><div className="persona-quote">“I like challenging myself and learning new things, but I want an app that is easy to use, keeps me interested, and helps me understand whether I’m making progress.”</div><div className="persona-facts"><span><b>20</b> years old</span><span><b>College</b> student</span><span><b>Mobile</b> first</span><span><b>Puzzles</b> + casual games</span></div></div>
          <button className="persona-image-button" type="button" onClick={() => openLightbox(galleryItems[0])} aria-label="Enlarge Alex Morgan persona"><Image src="/images/alex-morgan-persona.png" alt="Alex Morgan learner persona infographic with bio, core needs, and behaviors" width={1698} height={926} sizes="(max-width: 900px) 100vw, 50vw" /><span>View persona full size ↗</span></button>
        </div>
      </section>

      <section className="research-section section-pad" id="research">
        <SectionHeading number="02" eyebrow="UX RESEARCH" title="Listen first. Find the patterns behind the patterns." description="Contextual inquiry with three college students helped surface where Lumosity’s existing experience left learners to discover strategies on their own." />
        <div className="content-width">
          <div className="research-method-grid reveal">
            <div className="method-card method-card-dark"><span className="method-icon">◎</span><span className="method-label">METHOD</span><h3>Contextual inquiry</h3><p>Three college students played existing Lumosity games while I observed their approach and asked them to describe moments of difficulty.</p><strong>n = 3 participants</strong></div>
            <div className="method-card"><span className="method-icon method-icon-orange">⌕</span><span className="method-label">FOLLOW-UP</span><h3>Concept feedback</h3><p>I introduced the Component Skills challenge and early Skill Builder sketches, then asked participants to react to the lesson flow and support model.</p><strong>Same three participants</strong></div>
            <div className="method-card"><span className="method-icon method-icon-mint">✳</span><span className="method-label">SYNTHESIS</span><h3>Affinity diagramming</h3><p>The team grouped observations into themes. I focused on learning support, strategy development, progressive difficulty, and actionable feedback.</p><strong>Shared team artifact</strong></div>
          </div>
          <div className="participant-grid">
            <div className="participant-card reveal"><span className="participant-tag">PARTICIPANT 01</span><h3>Teach the strategy, then raise the challenge.</h3><p>Liked the overview, grouping activity, and hints. Suggested harder practice grids, demonstrations, positive reinforcement, and more meaningful results.</p></div>
            <div className="participant-card reveal"><span className="participant-tag">PARTICIPANT 02</span><h3>Guide without taking away learner choice.</h3><p>Supported learning strategies before the full game, but emphasized that learners should still be able to develop their own approaches.</p></div>
            <div className="participant-card reveal"><span className="participant-tag">PARTICIPANT 03</span><h3>Make patterns and progress visible.</h3><p>Liked grouped-tile examples and suggested diagonal or corner patterns, congratulations after a lesson, and reflection on which strategy helped most.</p></div>
          </div>
          <div className="affinity-feature reveal"><div className="affinity-copy"><div className="eyebrow eyebrow-orange">RESEARCH SYNTHESIS</div><h3>From individual comments to shared themes.</h3><p>The affinity diagram captures broader team research. For Skill Builder, the strongest signals were learning support and strategy development, feedback and self-reflection, and progressive difficulty.</p><div className="theme-tags"><Pill tone="orange">Strategy development</Pill><Pill>Actionable feedback</Pill><Pill>Progressive difficulty</Pill></div><button className="text-link button-link" type="button" onClick={() => openLightbox(galleryItems[1])}>Inspect affinity diagram <ArrowIcon diagonal /></button></div><button type="button" className="affinity-image" onClick={() => openLightbox(galleryItems[1])} aria-label="Enlarge affinity diagram"><Image src="/images/affinity-diagram.jpg" alt="High-resolution affinity diagram with themed clusters of problems and solutions" width={1920} height={1080} sizes="(max-width: 900px) 100vw, 58vw" /><span className="image-expand-chip">⤢ Expand image</span></button></div>
          <div className="video-section-head"><div><div className="eyebrow eyebrow-orange">RESEARCH RECORDINGS</div><h3>Hear the original conversations.</h3></div><span className="muted-small">Open any recording below</span></div>
          <VideoGrid videos={videos.filter((video) => video.type === 'Research')} onPlay={setActiveVideo} />
        </div>
      </section>

      <section className="inspiration-section section-pad" id="inspiration">
        <SectionHeading number="03" eyebrow="DESIGN INSPIRATIONS" title="Build the bridge between what learners can do and what they can do with support." description="Vygotsky’s Zone of Proximal Development and scaffolding shaped the instructional sequence. Cognitive task analysis helped identify the specific strategies to teach." />
        <div className="content-width">
          <div className="theory-feature reveal"><div className="theory-main"><span className="theory-symbol">ZPD</span><div className="eyebrow eyebrow-yellow">PRIMARY LEARNING THEORY</div><h3>Vygotsky’s Sociocultural Theory</h3><p>The Zone of Proximal Development describes the space between what a learner can do independently and what they can achieve with guidance. Skill Builder starts with an initial check, provides worked examples and hints, then gradually reduces support so the learner can recall a new pattern independently.</p></div><div className="theory-steps"><div><span>01</span><b>Diagnose</b><small>See the learner’s starting point.</small></div><div><span>02</span><b>Scaffold</b><small>Demonstrate strategies and guide practice.</small></div><div><span>03</span><b>Fade support</b><small>Move toward independent recall.</small></div></div></div>
          <div className="component-skills"><div className="component-skill-card reveal"><div className="skill-num">SKILL 01</div><div className="skill-icon skill-icon-orange">▦</div><h3>Spatial grouping</h3><p>Recognize nearby locations as meaningful shapes — pairs, squares, and L-shapes — instead of remembering every tile in isolation.</p><div className="skill-mini-shapes"><span className="shape-pair" /><span className="shape-square" /><span className="shape-l" /></div></div><div className="component-skill-card reveal"><div className="skill-num">SKILL 02</div><div className="skill-icon skill-icon-blue">⌗</div><h3>Spatial mapping</h3><p>Use rows, columns, and familiar reference points to anchor tile positions and reconstruct a pattern accurately.</p><div className="mapping-mini"><span>ROW</span><div className="mapping-grid">{Array.from({ length: 16 }, (_, i) => <i key={i} className={[1,5,9,13].includes(i) ? 'mapped' : ''} />)}</div><span>COLUMN</span></div></div></div>
          <div className="principles-grid">
            <div className="principle-card reveal"><span>01</span><h4>Cognitive load</h4><p>Break a complex task into manageable components before combining them.</p></div>
            <div className="principle-card reveal"><span>02</span><h4>Worked examples</h4><p>Show a strategy in context before asking learners to apply it.</p></div>
            <div className="principle-card reveal"><span>03</span><h4>Retrieval practice</h4><p>Ask learners to reconstruct a pattern after it disappears.</p></div>
            <div className="principle-card reveal"><span>04</span><h4>Progressive challenge</h4><p>Increase complexity as learners gain confidence and competence.</p></div>
            <div className="principle-card reveal"><span>05</span><h4>Multimedia learning</h4><p>Keep explanations close to visual examples and remove distracting detail.</p></div>
            <div className="principle-card reveal"><span>06</span><h4>Actionable feedback</h4><p>Explain what helped and what to try next — not only a score.</p></div>
          </div>
          <div className="learning-path-feature reveal"><div className="learning-path-heading"><div><div className="eyebrow eyebrow-orange">THE FIVE-MINUTE LESSON</div><h3>Support fades as confidence grows.</h3></div><span className="path-duration">~ 5 MIN</span></div><div className="learning-path-tabs" role="tablist" aria-label="Learning stages">{stages.map((stage, index) => <button key={stage.name} type="button" role="tab" aria-selected={learningStage === index} className={learningStage === index ? 'selected' : ''} onClick={() => setLearningStage(index)}><span>0{index + 1}</span>{stage.name}</button>)}</div><div className="learning-path-detail" role="tabpanel"><div className="path-step-number">0{learningStage + 1}</div><div><span className="eyebrow eyebrow-orange">{stages[learningStage].label}</span><p>{stages[learningStage].text}</p></div><div className="path-arrows"><button type="button" onClick={() => setLearningStage((value) => (value + 3) % 4)} aria-label="Previous learning stage">←</button><button type="button" onClick={() => setLearningStage((value) => (value + 1) % 4)} aria-label="Next learning stage">→</button></div></div></div>
        </div>
      </section>

      <section className="process-section section-pad" id="process">
        <SectionHeading number="04" eyebrow="LOW & MID-FIDELITY PROTOTYPING" title="Start with the story. Then make the flow testable." description="The design moved from simple screen sketches to storyboards, a clickable mid-fidelity flow, and a polished high-fidelity experience." />
        <div className="content-width">
          <div className="process-timeline reveal"><div className="timeline-track"><span /><span /><span /><span /><span /></div><div><b>Sketch</b><small>Explore the idea</small></div><div><b>Learner story</b><small>Show the before / after</small></div><div><b>Wireframe map</b><small>Define screen structure</small></div><div><b>Mid-fi</b><small>Test the flow</small></div><div><b>High-fi</b><small>Refine visual + interaction</small></div></div>
          <div className="early-sketch-grid reveal">
            <article className="early-sketch-card">
              <button type="button" onClick={() => openLightbox(galleryItems[2])} aria-label="Enlarge early home and lesson roadmap sketches"><Image src="/images/early-sketch-home-roadmap.png" alt="Early low-fidelity sketches for the Lumosity home screen and Skill Builder lesson roadmap" width={1190} height={1540} sizes="(max-width: 760px) 100vw, 50vw" /><span>Open sketch ↗</span></button>
              <div><Pill tone="orange">EARLY SKETCHES</Pill><h3>Introduce the feature and learning path.</h3><p>The first screen ideas explored where Skill Builder could sit alongside Memory Matrix and how the learner would understand the lesson sequence before starting.</p></div>
            </article>
            <article className="early-sketch-card">
              <button type="button" onClick={() => openLightbox(galleryItems[3])} aria-label="Enlarge worked example and guided practice sketches"><Image src="/images/early-sketch-examples.png" alt="Early sketches for worked examples, spatial grouping, and guided practice" width={1190} height={1540} sizes="(max-width: 760px) 100vw, 50vw" /><span>Open sketch ↗</span></button>
              <div><Pill tone="orange">EARLY SKETCHES</Pill><h3>Make the strategies teachable.</h3><p>These sketches explored visual examples, spatial grouping, hints, and a practice step before learners attempted recall independently.</p></div>
            </article>
          </div>
          <div className="process-story reveal"><div className="process-story-copy"><Pill tone="orange">LOW FIDELITY</Pill><h3>Start with a learner story.</h3><p>The first concepts placed Skill Builder alongside Memory Matrix and gave the lesson a visible path: observe, identify patterns, practise with hints, and recall independently. The Hollywood storyboard connected Alex’s frustration with the experience the feature was designed to provide.</p><button className="text-link button-link" type="button" onClick={() => openLightbox(galleryItems[5])}>Open Hollywood storyboard <ArrowIcon diagonal /></button></div><button className="process-image-button" type="button" onClick={() => openLightbox(galleryItems[5])}><Image src="/images/hollywood-storyboard.png" alt="Hollywood storyboard showing Alex discovering Skill Builder and learning the strategies" width={1536} height={1024} sizes="(max-width: 900px) 100vw, 56vw" /><span>Expand ↗</span></button></div>
          <div className="process-story process-story-reverse reveal"><button className="process-image-button" type="button" onClick={() => openLightbox(galleryItems[6])}><Image src="/images/interface-storyboard.png" alt="Wireframe-level interface storyboard mapping the Skill Builder screens, tap targets, and main and optional paths" width={2048} height={1780} sizes="(max-width: 900px) 100vw, 56vw" /><span>Expand ↗</span></button><div className="process-story-copy"><Pill>WIREFRAME-LEVEL SCREEN MAP</Pill><h3>Translate the story into screen structure.</h3><p>The annotated interface storyboard served as the wireframe-level map for the feature. It lays out the 17 screens, labels the primary tap targets, and connects the main path with optional strategy paths before the clickable prototype was built.</p><p className="process-secondary-copy">It helped check what each screen needed to communicate, where the learner would go next, and how examples, hints, feedback, reflection, and the return to Memory Matrix fit together. This was the project's wireframe-level screen map rather than a separate polished wireframe deck.</p><button className="text-link button-link" type="button" onClick={() => openLightbox(galleryItems[6])}>Open wireframe-level screen map <ArrowIcon diagonal /></button></div></div>
          <div className="midfi-feature reveal"><div className="midfi-copy"><Pill tone="dark">MID FIDELITY</Pill><h3>Test the learning flow before visual polish.</h3><p>A grayscale clickable prototype helped test whether learners could follow the sequence, understand the two strategies, use hints, and reach independent practice without getting lost.</p><div className="midfi-checks"><span>✓ Learning goals</span><span>✓ Strategy examples</span><span>✓ Guided practice</span><span>✓ Independent recall</span></div><a className="inline-link" href="https://wrong-orange-owe6v7lo.edgeone.dev/" target="_blank" rel="noreferrer">Open early HTML prototype <ArrowIcon diagonal /></a></div><button type="button" className="midfi-image" onClick={() => openLightbox(galleryItems[7])}><Image src="/images/midfi-screens.png" alt="Mid-fidelity mobile screens showing lesson plan, quick-check feedback, and worked example" width={1330} height={592} sizes="(max-width: 900px) 100vw, 58vw" /><span>View full-size ↗</span></button></div>
          <div className="hifi-preview reveal"><div className="hifi-preview-heading"><div><div className="eyebrow eyebrow-orange">HIGH-FIDELITY PROTOTYPE</div><h3>The complete learning experience.</h3></div><a href={FIGMA_URL} target="_blank" rel="noreferrer" className="button button-dark">Open in Figma <ArrowIcon diagonal /></a></div><div className="hifi-preview-grid"><button type="button" onClick={() => openLightbox(galleryItems[8])}><Image src="/images/hifi-learning-flow.png" alt="High fidelity learning flow with overview, quick skill check, worked examples, guided recall, and independent challenge" width={1758} height={649} sizes="100vw" /><span>01 · Learning flow <i>↗</i></span></button><button type="button" onClick={() => openLightbox(galleryItems[9])}><Image src="/images/hifi-reflection-community.png" alt="High fidelity results, reflection coach, and community tips screens" width={1189} height={543} sizes="100vw" /><span>02 · Results and reflection <i>↗</i></span></button></div></div>
          <div className="full-gallery reveal"><div className="gallery-heading"><div><div className="eyebrow eyebrow-orange">THE DESIGN ARCHIVE</div><h3>Explore every artifact.</h3><p>Open any image to inspect the full-resolution export. Use the filters to move through the process.</p></div></div><div className="gallery-filters" role="group" aria-label="Filter project images">{['All', 'Research', 'Low fidelity', 'Storyboarding', 'Mid fidelity', 'High fidelity'].map((filter) => <button key={filter} type="button" className={galleryFilter === filter ? 'active' : ''} onClick={() => setGalleryFilter(filter)}>{filter}</button>)}</div><ImageGallery items={filteredItems} onOpen={openLightbox} /></div>
        </div>
      </section>

      <section className="demo-section section-pad">
        <SectionHeading number="↗" eyebrow="INTERACTIVE CONCEPT" title="Try a Memory Matrix recall round." description="This browser mini-demo illustrates the observe → recall sequence associated with Memory Matrix. It is an educational interaction, not the complete Lumosity game or a replacement for the Figma prototype." />
        <div className="content-width"><MemoryMatrixDemo /></div>
      </section>

      <section className="testing-section section-pad" id="testing">
        <SectionHeading number="05" eyebrow="USER TESTING & FINAL PROTOTYPE" title="Testing revealed where the interface needed to be more precise." description="Two rounds of prototype testing checked the instructional sequence, navigation, feedback, and interaction details." />
        <div className="content-width">
          <div className="testing-method reveal">
            <div className="testing-method-intro"><div className="eyebrow eyebrow-orange">HOW THE PROTOTYPES WERE EVALUATED</div><h3>Two exploratory walkthrough rounds.</h3><p>The assignment notes describe participant walkthroughs and feedback on specific flows and interactions. They do not record a standardized questionnaire or numeric usability score, so the findings below are presented as qualitative observations rather than measured performance results.</p></div>
            <div className="testing-method-grid">
              <article className="testing-method-card"><span className="method-label">ROUND 01 · MID-FI HTML</span><strong>2 friends</strong><p>Asked to try the clickable grayscale prototype and comment on instruction clarity, navigation, and the overall learning experience.</p><small>Walkthrough path: learning goals and organizer → examples → guided practice → Community Tips → independent practice.</small></article>
              <article className="testing-method-card"><span className="method-label">ROUND 02 · HIGH-FI FIGMA</span><strong>2 users</strong><p>Evaluated the later prototype's visual design, navigation, and interactive functionality, with recorded feedback on the screen transitions and controls.</p><small>Focus: visual familiarity, tile-pattern continuity, study-duration slider, buttons, and navigation paths.</small></article>
            </div>
          </div>
          <div className="testing-rounds">
            <div className="test-round reveal"><div className="round-count">ROUND 01</div><Pill tone="orange">MID-FIDELITY</Pill><h3>Could learners follow the flow?</h3><p>I asked two friends to try the grayscale HTML prototype and comment on instructions, navigation, and the overall experience. Both followed the main path through the learning goals, graphic organizer, guided practice, Community Tips, and independent practice. They also understood the distinction between spatial grouping and spatial mapping.</p><div className="round-takeaway"><b>What the walkthrough exposed</b><span>One friend identified a scoring bug: selecting five tiles when four were required could still produce “4 of 4” positive feedback. The notes also recorded an inconsistent hint counter, hints that did not meaningfully adapt after the initial assessment, and placeholder buttons that appeared functional but were not fully implemented.</span></div><button className="text-link button-link" type="button" onClick={() => setActiveVideo(videos.find((video) => video.type === 'Prototype'))}>Watch mid-fi user-test recording <ArrowIcon diagonal /></button></div>
            <div className="test-round reveal"><div className="round-count">ROUND 02</div><Pill tone="mint">HIGH-FIDELITY</Pill><h3>Did the interaction behave as expected?</h3><p>Two users evaluated the later Figma prototype. Both responded positively to its familiar Lumosity-inspired visual style, typography, and organization. Their feedback also surfaced interaction issues that were not apparent from the static screens alone.</p><div className="round-takeaway"><b>What the walkthrough exposed</b><span>User 1 noticed a different tile pattern briefly flashing when moving from recall back to tile selection. User 2 found the study-duration slider less smooth than expected and reported buttons that appeared unresponsive.</span></div><div className="round-video-actions"><button className="text-link button-link" type="button" onClick={() => setActiveVideo(videos[4])}>Watch user 1 <ArrowIcon diagonal /></button><button className="text-link button-link" type="button" onClick={() => setActiveVideo(videos[5])}>Watch user 2 <ArrowIcon diagonal /></button></div></div>
          </div>
          <div className="documented-refinements reveal"><div className="eyebrow eyebrow-orange">REFINEMENTS CARRIED INTO THE LATER PROTOTYPE</div><h3>What changed between the early and high-fidelity versions.</h3><div className="refinement-grid"><div><b>Progressive practice</b><p>The progression was refined from a seven-tile initial assessment to eight-, nine-, and ten-tile practice stages.</p></div><div><b>Less answer-revealing support</b><p>Reliance on colour-coded answer cues was reduced so learners still had to recall the pattern.</p></div><div><b>More useful feedback</b><p>Corrective messages were revised to point learners back to spatial grouping and spatial mapping strategies.</p></div><div><b>Flexible study time</b><p>Study durations of three, five, and seven seconds were introduced as learner choices.</p></div><div><b>Clearer recall controls</b><p>Assessment and results, selection counters, and Clear Selections behavior were refined.</p></div><div><b>Hints that preserve the challenge</b><p>The later guided-practice hint suggested a strategy without revealing target tile locations.</p></div></div></div>
          <div className="iteration-board reveal"><div className="iteration-heading"><div className="eyebrow eyebrow-orange">ROUND 01 · ISSUES → RESPONSE</div><h3>Early interaction problems and their planned fixes.</h3></div><div className="iteration-table"><div className="iteration-row iteration-labels"><span>TESTING OBSERVATION</span><span>WHY IT MATTERED</span><span>REFINEMENT DIRECTION</span></div><div className="iteration-row"><strong>Extra tiles could still receive a correct score.</strong><span>Scoring must match exactly what the learner selected.</span><span>Use exact-match validation and treat extra selections as incorrect.</span></div><div className="iteration-row"><strong>Hint counter could show an incorrect number remaining.</strong><span>Unclear support states weaken confidence in the interface.</span><span>Keep hint counters and disabled states synchronized.</span></div><div className="iteration-row"><strong>Hints did not meaningfully adapt after the initial check.</strong><span>Personalized support should follow through on the learner's starting point.</span><span>Make later guidance more responsive to the learner's demonstrated needs.</span></div><div className="iteration-row"><strong>Some placeholder buttons looked active but did not respond.</strong><span>Unresponsive controls interrupt the task and create uncertainty.</span><span>Connect all actions or clearly mark unfinished controls.</span></div></div></div>
          <div className="iteration-board iteration-board-followup reveal"><div className="iteration-heading"><div className="eyebrow eyebrow-orange">ROUND 02 · FURTHER FOLLOW-UP</div><h3>Issues identified in the later Figma walkthrough.</h3><p className="followup-note">These were recorded as next-iteration actions in the prototype write-up; this portfolio does not claim that every one was already fixed.</p></div><div className="iteration-table"><div className="iteration-row iteration-labels"><span>TESTING OBSERVATION</span><span>WHY IT MATTERED</span><span>FOLLOW-UP DIRECTION</span></div><div className="iteration-row"><strong>A different tile pattern briefly flashed during a screen transition.</strong><span>It could interrupt concentration and make the studied pattern feel inconsistent.</span><span>Review transition and state-reset logic so the correct pattern and selection state persist.</span></div><div className="iteration-row"><strong>The study-duration slider did not respond smoothly.</strong><span>The selected study time should be predictable and reflected in the next activity.</span><span>Refine the slider interaction and confirm the selected duration carries through.</span></div><div className="iteration-row"><strong>Some buttons appeared unresponsive.</strong><span>Visitors need to trust that visible controls lead to the intended action.</span><span>Audit button connections, click triggers, and navigation paths; disable unfinished actions clearly.</span></div></div></div>
        </div>
      </section>

      <section className="semester-reflection-section section-pad" id="reflection">
        <SectionHeading number="06" eyebrow="SEMESTER REFLECTION & LEARNING" title="I learned to design for how people learn, not only what they see." description="This project connected the semester's work in learner research, component skills, learning theory, instructional design, and iterative prototyping." />
        <div className="content-width">
          <div className="semester-reflection-lede reveal"><span className="reflection-star">✳</span><div><div className="eyebrow eyebrow-orange">MY LEARNING JOURNEY</div><h3>From a memory game to a teachable learning process.</h3><p>At the beginning, Memory Matrix looked like a single task: remember where the tiles appeared. Over the semester, I learned to examine the smaller abilities behind that task and design an experience that helps learners practise them deliberately.</p></div></div>
          <div className="reflection-grid">
            <article className="reflection-card reveal"><span>01 · RESEARCH</span><h4>Question assumptions before designing solutions.</h4><p>Contextual inquiry made me pay attention to how people actually approach an activity. The three initial participants helped me see the value of strategy demonstrations, optional help, progressive practice, and feedback that explains what to try next. I learned to use research findings to narrow a design problem rather than jumping straight to interface ideas.</p></article>
            <article className="reflection-card reveal"><span>02 · LEARNING THEORY</span><h4>Turn theory into concrete design decisions.</h4><p>Vygotsky's Zone of Proximal Development and scaffolding became more than concepts from class. They shaped the initial skill check, worked examples, guided practice, hints, Community Tips, and the gradual move toward independent recall. Component Task Analysis helped me define spatial grouping and spatial mapping as the two skills the lesson should teach.</p></article>
            <article className="reflection-card reveal"><span>03 · PROTOTYPING</span><h4>Use fidelity to answer the right question.</h4><p>Sketches and storyboards helped me explain the learner journey before committing to detailed visuals. The wireframe-level screen map made navigation and screen purpose visible. The grayscale HTML prototype then let me test flow and behavior, while the high-fidelity Figma prototype helped refine the visual language and interactions.</p></article>
            <article className="reflection-card reveal"><span>04 · EVALUATION</span><h4>Visual polish does not guarantee a reliable experience.</h4><p>User testing showed that small issues - such as extra tiles receiving a correct score, inconsistent hint counts, a pattern flashing during a transition, a sluggish slider, or buttons that do not respond - can weaken trust. I learned to treat validation, state changes, feedback, and navigation as part of the learning experience itself.</p></article>
          </div>
          <div className="reflection-next reveal"><div className="eyebrow eyebrow-orange">WHAT I WOULD DO NEXT</div><p>In a future iteration, I would define a short task script and success criteria before each test, observe each participant completing the same key tasks, and keep a clearer issue log linking every observation to a design change. I would also re-test the high-fidelity interaction issues after implementation, rather than treating a proposed fix as complete until it has been checked.</p></div>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-shape closing-shape-one" /><div className="closing-shape closing-shape-two" />
        <div className="closing-content"><div className="eyebrow eyebrow-yellow">EXPLORE THE PROTOTYPE</div><h2>Ready to see<br /><em>Skill Builder</em> in action?</h2><p>Open the Figma prototype to explore the complete flow, screens, and interactions.</p><div className="closing-actions"><a className="button button-light" href={FIGMA_URL} target="_blank" rel="noreferrer">Open final Figma prototype <ArrowIcon diagonal /></a><button type="button" className="button button-outline-light" onClick={shareProject}>{copied ? 'Link copied ✓' : 'Share this case study ↗'}</button></div></div>
      </section>

      <footer className="site-footer">
        <div className="footer-main"><LumosityBrand footer /><p>A UX / Educational Technology case study<br />Aishwaryaa Shree Muralitharan</p><div className="footer-links"><a href="#overview">Back to top ↑</a><a href={FIGMA_URL} target="_blank" rel="noreferrer">Figma ↗</a><a href="/api/project" target="_blank" rel="noreferrer">Project data ↗</a></div></div>
        <div className="footer-bottom"><span>Independent academic redesign. Lumosity and its logo are shown for identification only; this project is not affiliated with or endorsed by Lumos Labs.</span><span>Built with Next.js · Deployed on Vercel</span></div>
      </footer>

      <Lightbox item={lightboxItem} items={galleryItems} onClose={closeLightbox} onChange={changeLightbox} />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </main>
  );
}

function VideoGrid({ videos: list, onPlay }) {
  return (
    <div className="video-grid">
      {list.map((video, index) => (
        <button className="video-card" key={video.id} type="button" onClick={() => onPlay(video)}>
          <span className={`video-thumb video-thumb-${index % 3}`}><span className="play-button">▶</span><span className="video-thumb-label">{video.type}</span></span>
          <span className="video-card-copy"><strong>{video.title}</strong><small>{video.subtitle}</small><span className="video-open">Play recording <ArrowIcon /></span></span>
        </button>
      ))}
    </div>
  );
}
