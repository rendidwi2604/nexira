import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import Logo from './components/Logo';
import Services from './components/Services';
import ProjectRing from './components/ProjectRing';
import Journey from './components/Journey';
import BriefForm from './components/BriefForm';
import { STATS, TECH_STACK } from './data/nexira';
import {
  BlurText,
  ClickSpark,
  CountUp,
  FadeContent,
  Magnet,
  VariableProximity,
} from './components/reactbits';

const HeroScene = lazy(() => import('./components/HeroScene'));

const NAV_ITEMS = [
  { id: 'layanan', label: 'Layanan' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'proses', label: 'Proses' },
];

export default function App() {
  const heroRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('');
  const [show3D, setShow3D] = useState(false);
  const [theme, setTheme] = useState(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    const saved = window.localStorage.getItem('nexira-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('nexira-theme', theme);
  }, [theme]);

  // Defer WebGL Three.js initialization until after First Contentful Paint / browser idle
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setShow3D(true), { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => setShow3D(true), 60);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const sections = [...NAV_ITEMS.map((n) => n.id), 'kontak']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    let ticking = false;
    const updateActive = () => {
      ticking = false;
      if (window.scrollY < 260) {
        setActiveNav((prev) => (prev === '' ? prev : ''));
        return;
      }
      const mid = window.innerHeight * 0.4;
      let current = '';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom >= 120) {
          current = sec.id;
          break;
        }
      }
      setActiveNav((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const onHeroMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const scenePlaceholder = (
    <div className="hero-scene-wrap" aria-hidden="true">
      <div className="hero-scene-glow" />
      <div id="gl" />
    </div>
  );

  return (
    <ClickSpark sparkColor={theme === 'dark' ? '#58a9ff' : '#0072ff'}>
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <nav aria-label="Navigasi utama">
        <div className="in">
          <Logo theme={theme} height={26} priority />
          <div className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isAct = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  className={`l${isAct ? ' on' : ''}`}
                  href={`#${item.id}`}
                  aria-current={isAct ? 'true' : undefined}
                >
                  {isAct && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="nav-link-txt">{item.label}</span>
                </a>
              );
            })}
          </div>
          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <a
              className="btn nav-cta-desktop"
              style={{ padding: '9px 18px', fontSize: 14 }}
              href="#kontak"
            >
              Hubungi kami
            </a>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              className="btn"
              style={{ marginTop: 6 }}
              onClick={() => setMenuOpen(false)}
            >
              Hubungi kami
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <header id="top" className="hero" ref={heroRef} onMouseMove={onHeroMove}>
        <div className="grid base" aria-hidden="true" />
        <div className="grid" aria-hidden="true" />

        <div className="wrap">
          <div className="tx">
            <VariableProximity
              lines={[
                'Untuk UMKM & startup',
                'yang ingin dipercaya',
                'dan dipilih pelanggan.',
              ]}
              radius={150}
            />

            <BlurText
              text="Website dan aplikasi buatan Nexira cepat dibuka, mudah dipakai, dan dirancang agar pengunjung berubah menjadi pesanan."
              className="sub"
              delay={0.025}
              duration={0.55}
            />

            <motion.div
              className="cta"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.5 }}
            >
              <Magnet strength={0.18}>
                <a className="btn" href="#kontak">
                  Mulai proyek
                </a>
              </Magnet>
              <a className="lk" href="#proyek">
                Lihat proyek
              </a>
            </motion.div>
          </div>

          {show3D ? (
            <Suspense fallback={scenePlaceholder}>
              <HeroScene theme={theme} />
            </Suspense>
          ) : (
            scenePlaceholder
          )}
        </div>
      </header>

      <main id="main-content">
        <div className="mq" aria-label="Teknologi yang kami gunakan">
          <div>
            {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
              <span key={`${tech}-${i}`} aria-hidden={i >= TECH_STACK.length ? 'true' : undefined}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <section id="layanan" aria-labelledby="layanan-heading">
          <div className="wrap">
            <FadeContent>
              <h2 id="layanan-heading">Layanan kami</h2>
              <p className="lead">Dari ide awal sampai produk yang dipakai pelanggan.</p>
            </FadeContent>
            <Services />
          </div>
        </section>

        <section style={{ paddingTop: 0 }} aria-label="Statistik pencapaian Nexira">
          <div className="wrap">
            <div className="stats">
              {STATS.map((s, i) => (
                <FadeContent key={s.label} delay={i * 0.06} className="stat">
                  <CountUp to={s.to} suffix={s.suffix} />
                  <span>{s.label}</span>
                </FadeContent>
              ))}
            </div>
          </div>
        </section>

        <section id="proyek" style={{ paddingTop: 0 }} aria-labelledby="proyek-heading">
          <div className="wrap">
            <ProjectRing />
          </div>
        </section>

        <section
          id="proses"
          className="cv-section"
          style={{ paddingTop: 0 }}
          aria-labelledby="proses-heading"
        >
          <div className="wrap">
            <FadeContent>
              <h2 id="proses-heading">Empat langkah dari ide ke peluncuran</h2>
              <p className="lead">Gulir ke bawah untuk mengikuti alurnya.</p>
            </FadeContent>
            <Journey />
          </div>
        </section>

        <section id="kontak" className="ct2 cv-section" aria-labelledby="kontak-heading">
          <div className="wrap">
            <BriefForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <Logo theme={theme} height={23} />
          <span>© 2026 Nexira. Semua hak dilindungi.</span>
        </div>
      </footer>
    </ClickSpark>
  );
}
