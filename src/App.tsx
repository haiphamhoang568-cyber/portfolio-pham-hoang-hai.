import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { About, Education, Notes, Projects, Skills } from './components/Sections';
import Contact from './components/Contact';
import Telemetry from './components/Telemetry';
import { navigation, profile, ui } from './data';
import type { Lang } from './data';
import heroImage from './assets/robot-arm.webp';

type Theme = 'light' | 'dark';

function readPreference(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The controls keep working with storage disabled.
  }
}

function App() {
  const [lang, setLang] = useState<Lang>(() => readPreference('hai-portfolio-lang') === 'en' ? 'en' : 'vi');
  const [theme, setTheme] = useState<Theme | null>(() => {
    const value = readPreference('hai-portfolio-theme');
    return value === 'light' || value === 'dark' ? value : null;
  });
  const [systemDark, setSystemDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const activeTheme = theme ?? (systemDark ? 'dark' : 'light');

  useEffect(() => {
    const preference = matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    preference.addEventListener('change', onChange);
    return () => preference.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = activeTheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', activeTheme === 'dark' ? '#0e1423' : '#f5f7ff');
    if (theme) storePreference('hai-portfolio-theme', theme);
  }, [activeTheme, theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = profile.name + (lang === 'vi' ? ' | Portfolio kỹ thuật' : ' | Engineering Portfolio');
    storePreference('hai-portfolio-lang', lang);
  }, [lang]);

  useEffect(() => {
    if (menuOpen) navigationRef.current?.querySelector('a')?.focus();
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  return (
    <>
      <a href="#main" className="skip-link">{ui.skip[lang]}</a>
      <header className="site-header" onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) closeMenu();
      }}>
        <div className="wrap header-inner">
          <a href="#home" className="wordmark" aria-label={profile.name + ' · ' + ui.home[lang]} onClick={() => setMenuOpen(false)}>
            HẢI<span>.</span>
          </a>
          <nav id="primary-nav" ref={navigationRef} className="navigation" data-open={menuOpen} aria-label={ui.menu[lang]}>
            {navigation.map(item => (
              <a href={'#' + item.id} key={item.id} onClick={() => setMenuOpen(false)}>{item.label[lang]}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="language-button"
              type="button"
              onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
              aria-label={lang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt'}
              lang={lang === 'vi' ? 'en' : 'vi'}
            >
              {lang === 'vi' ? 'EN' : 'VI'}
            </button>
            <button
              className="icon-button"
              type="button"
              onClick={() => setTheme(activeTheme === 'dark' ? 'light' : 'dark')}
              aria-label={(activeTheme === 'dark' ? ui.light : ui.dark)[lang]}
            >
              {activeTheme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
            </button>
            <button
              className="icon-button menu-button"
              type="button"
              ref={menuButton}
              onClick={() => setMenuOpen(open => !open)}
              aria-label={ui.menu[lang]}
              aria-controls="primary-nav"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section id="home" className="hero" aria-labelledby="page-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{profile.school[lang]}</p>
              <h1 id="page-title">{profile.name}</h1>
              <p className="hero-role">{profile.field[lang]}</p>
              <p className="hero-bio">{profile.bio[lang]}</p>
              <div className="hero-actions">
                <a className="button primary" href="#projects">{ui.viewProjects[lang]}</a>
                <a className="button secondary" href="#contact">{ui.contact[lang]}</a>
              </div>
            </div>
            <figure className="hero-figure">
              <img src={heroImage} alt={ui.robotAlt[lang]} width={1920} height={640} fetchPriority="high" />
              <figcaption>{ui.robotCaption[lang]}</figcaption>
            </figure>
          </div>
        </section>
        <Telemetry lang={lang} />
        <About lang={lang} />
        <Skills lang={lang} />
        <Projects lang={lang} />
        <Education lang={lang} />
        <Notes lang={lang} />
        <Contact lang={lang} />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>{profile.name} · HCMUS</span>
          <a href="#home">{ui.home[lang]}</a>
        </div>
      </footer>
    </>
  );
}

export default App;
