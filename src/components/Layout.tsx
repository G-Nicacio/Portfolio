import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUp, ArrowUpRight, BriefcaseBusiness, CodeXml, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { copy, locales, profile, type Locale } from '../content/profile'
import { homePath, routePath, sectionId, type Route, type Section } from '../routes'

const sections: Section[] = ['projetos', 'sobre', 'trajetoria', 'curriculos', 'contato']

function persist(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // The active page remains usable when preference storage is blocked.
  }
}

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export function SocialLinks({ locale, includeEmail = true }: { locale: Locale; includeEmail?: boolean }) {
  return (
    <ul className="social-links">
      <li><ExternalLink href={profile.github}><CodeXml size={17} /> GitHub</ExternalLink></li>
      <li><ExternalLink href={profile.linkedin}><BriefcaseBusiness size={17} /> LinkedIn</ExternalLink></li>
      {includeEmail && <li><a href={`mailto:${profile.email}`}><Mail size={17} /> {copy[locale].email}</a></li>}
    </ul>
  )
}

function Header({ route }: { route: Route }) {
  const { locale } = route
  const t = copy[locale]
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const primaryNav = useRef<HTMLElement>(null)

  useEffect(() => {
    if (menuOpen) primaryNav.current?.querySelector('a')?.focus()
  }, [menuOpen])

  function toggleTheme(button: HTMLButtonElement) {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    button.setAttribute('aria-pressed', String(next === 'dark'))
    persist('portfolio-theme', next)
  }

  return (
    <header className="header" id="top" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="shell header-inner">
        <a href={homePath(locale)} className="brand">
          <span className="brand-mark">GN</span>{' '}
          <span className="brand-name">Gustavo Nicacio</span>
          <span className="sr-only"> · {t.home}</span>
        </a>
        <nav className="primary-nav" id="primary-nav" aria-label={t.navigation} data-open={menuOpen} ref={primaryNav}>
          {sections.map((section) => (
            <a key={section} href={`${route.kind === 'home' ? '' : homePath(locale)}#${sectionId(locale, section)}`} onClick={() => setMenuOpen(false)}>
              {t.nav[section]}
            </a>
          ))}
        </nav>
        <div className="header-controls">
          <div className="language-switch" role="group" aria-label={t.language}>
            {locales.map((item) => (
              <a key={item} href={routePath(route, item)} lang={item} hrefLang={item}
                aria-label={item === 'en' ? 'EN · English' : 'PT · Português (Brasil)'}
                aria-current={item === locale && route.kind !== 'not-found' ? 'page' : undefined}
                onClick={() => persist('portfolio-language', item)}>
                {item === 'en' ? 'EN' : 'PT'}
              </a>
            ))}
          </div>
          <button type="button" className="icon-button theme-button" aria-label={t.theme} title={t.theme}
            ref={(button) => {
              button?.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'))
            }}
            onClick={(event) => toggleTheme(event.currentTarget)}>
            <Moon className="moon" size={18} /><Sun className="sun" size={18} />
          </button>
          <button type="button" className="icon-button menu-button" aria-label={t.menu}
            aria-controls="primary-nav" aria-expanded={menuOpen} ref={menuButton} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export function Layout({ route, children }: { route: Route; children: ReactNode }) {
  const t = copy[route.locale]
  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <Header route={route} />
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="footer">
        <div className="shell footer-inner">
          <span><span className="footer-mark" aria-hidden="true">GN</span> {profile.name}</span>
          <a href="#top">{t.backToTop} <ArrowUp size={15} /></a>
        </div>
      </footer>
    </>
  )
}

export function Availability({ locale }: { locale: Locale }) {
  return <span className="availability"><span aria-hidden="true" />{copy[locale].available}</span>
}

export function ContactLinks({ locale }: { locale: Locale }) {
  return (
    <div className="contact-links">
      <a href={`mailto:${profile.email}`} className="button light-button"
        aria-label={`${profile.email} · ${copy[locale].sendEmail}`}>
        {profile.email} <ArrowUpRight size={17} />
      </a>
      <SocialLinks locale={locale} includeEmail={false} />
    </div>
  )
}
