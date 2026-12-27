import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink as LinkIcon, FileText, GraduationCap, MapPin } from 'lucide-react'
import { copy, education, experience, languageNames, profile, resumes, skills, type Locale } from './content/profile'
import { additionalProjects, projects, type Project } from './content/projects'
import { Availability, ContactLinks, ExternalLink, Layout, SocialLinks } from './components/Layout'
import { ProjectVisual } from './components/ProjectVisual'
import { homePath, projectPath, sectionId, sectionPath, type Route } from './routes'

function Tags({ items }: { items: string[] }) {
  return <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const { portrait } = profile
  return (
    <section className="shell hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <Availability locale={locale} />
        <p className="hero-greeting">{t.greeting}</p>
        <h1 id="hero-title"><span>Gustavo Nicacio</span> <span>Aydelkop</span></h1>
        <p className="hero-intro">{t.intro}</p>
        <div className="hero-actions">
          <a href={`#${sectionId(locale, 'projetos')}`} className="button primary-button">{t.viewProjects} <ArrowDown size={17} /></a>
          <a href={`#${sectionId(locale, 'curriculos')}`} className="button secondary-button">{t.viewResumes} <FileText size={16} /></a>
        </div>
        <SocialLinks locale={locale} />
      </div>
      <div className="hero-art">
        <div className="hero-portrait">
          <img src={portrait.src} alt={portrait.alt[locale]} width={portrait.width} height={portrait.height} fetchPriority="high" />
        </div>
        <p className="hero-location"><MapPin size={15} /> {t.location}</p>
      </div>
    </section>
  )
}

function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const href = projectPath(locale, project)
  return (
    <article className="project-card" data-featured={project.featured || undefined}>
      <ProjectVisual project={project} locale={locale} />
      <div className="project-card-body">
        <p className="eyebrow">{project.category[locale]}</p>
        <h3><a href={href}>{project.title[locale]} <ArrowUpRight size={21} /></a></h3>
        <p className="card-description">{project.summary[locale]}</p>
        <Tags items={project.technologies.slice(0, 4)} />
      </div>
    </article>
  )
}

function Projects({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <section id={sectionId(locale, 'projetos')} className="project-section section-space" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="projects-title">{t.projectTitle}</h2>
          <p>{t.projectIntro}</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} />)}
        </div>
        <div className="additional-projects">
          <h3>{t.moreProjects}</h3>
          <ul className="additional-grid">
            {additionalProjects.map(({ title, description, link }) => (
              <li key={title}>
                <h4>{link ? <ExternalLink href={link.href}>{title} <ArrowUpRight size={15} /></ExternalLink> : title}</h4>
                <p>{description[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function About({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <section id={sectionId(locale, 'sobre')} className="shell section-space about-section" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">{t.aboutTitle}</h2>
        <div className="prose">{t.about.map((text) => <p key={text}>{text}</p>)}</div>
      </div>
      <div className="about-facts">
        <div>
          <h3>{t.areas}</h3>
          <ul>{t.focus.map((area) => <li key={area}>{area}</li>)}</ul>
        </div>
        <div>
          <h3>{t.languages}</h3>
          <ul>{t.languageLevels.map((language) => <li key={language}>{language}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

function Journey({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <section id={sectionId(locale, 'trajetoria')} className="section-space journey-section" aria-labelledby="journey-title">
      <div className="shell">
        <div className="section-heading"><h2 id="journey-title">{t.journeyTitle}</h2></div>
        <div className="journey-grid">
          <div>
            <h3 className="eyebrow journey-label">{t.experience}</h3>
            <ol className="experience-list">
              {experience.map((job) => (
                <li key={job.title.en}>
                  <p className="period">{job.period[locale]}</p>
                  <h4>{job.title[locale]}</h4>
                  <p className="organization">{job.organization}</p>
                  {job.details[locale].map((detail) => <p key={detail}>{detail}</p>)}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="eyebrow journey-label">{t.education}</h3>
            <div className="education-card">
              <GraduationCap size={27} strokeWidth={1.65} />
              <p className="period">{education.period[locale]}</p>
              <h4>{education.title[locale]}</h4>
              <p className="organization">{education.organization}</p>
              {education.details[locale].map((detail) => <p key={detail}>{detail}</p>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <section className="shell section-space skills-section" aria-labelledby="skills-title">
      <div className="section-heading">
        <h2 id="skills-title">{t.skillsTitle}</h2>
        <p>{t.skillsIntro}</p>
      </div>
      <div className="skills-grid">
        {skills.map(({ title, technologies }) => (
          <div key={title.en}>
            <h3>{title[locale]}</h3>
            <Tags items={technologies[locale]} />
          </div>
        ))}
      </div>
    </section>
  )
}

function Resumes({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <section id={sectionId(locale, 'curriculos')} className="resume-section section-space" aria-labelledby="resumes-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="resumes-title">{t.resumeTitle}</h2>
          <p>{t.resumeIntro}</p>
        </div>
        <ul className="resume-grid">
          {resumes.map(({ id, track, language, pdf }) => (
            <li key={id}>
              <FileText className="resume-icon" size={22} strokeWidth={1.65} />
              <div>
                <h3>{track[locale]}</h3>
                <p>{languageNames[locale][language]}</p>
              </div>
              {pdf ? (
                <div className="resume-actions">
                  <ExternalLink href={pdf}>{t.openPdf} <LinkIcon size={14} /></ExternalLink>
                  <a href={pdf} download>{t.downloadPdf} <ArrowDown size={14} /></a>
                </div>
              ) : <span className="resume-pending">{t.pending}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return (
    <section className="shell section-space" id={sectionId(locale, 'contato')} aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <Availability locale={locale} />
          <h2 id="contact-title">{t.contactTitle}</h2>
          <p>{t.contactIntro}</p>
        </div>
        <div>
          <ContactLinks locale={locale} />
          <p className="contact-location"><MapPin size={15} /> {t.location}</p>
        </div>
      </div>
    </section>
  )
}

function ProjectPage({ project, locale }: { project: Project; locale: Locale }) {
  const t = copy[locale]
  const study = project.study[locale]
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const headings = ['context', 'contribution', 'solution', 'challenge', 'results'] as const
  return (
    <article className="shell detail-page">
      <a className="back-link" href={sectionPath(locale, 'projetos')}><ArrowLeft size={17} /> {t.backToProjects}</a>
      <div className="detail-heading">
        <p className="eyebrow">{project.category[locale]}</p>
        <h1>{project.title[locale]}</h1>
        <p className="detail-summary">{project.summary[locale]}</p>
        <p className="detail-meta">{project.participation[locale]}{project.period && ` · ${project.period[locale]}`}</p>
      </div>
      <ProjectVisual project={project} locale={locale} detail />
      <div className="detail-grid">
        <div className="detail-content prose">
          {headings.map((heading) => <section key={heading}><h2>{t[heading]}</h2><p>{study[heading]}</p></section>)}
        </div>
        <aside className="detail-sidebar">
          <h2>{t.technologies}</h2>
          <Tags items={project.technologies} />
          {project.links && (
            <div className="detail-links">
              <h2>{t.references}</h2>
              <ul>
                {project.links.map(({ href, label }) => <li key={href}><ExternalLink href={href}>{label[locale]} <ArrowUpRight size={16} /></ExternalLink></li>)}
              </ul>
            </div>
          )}
        </aside>
      </div>
      <a className="next-project" href={projectPath(locale, next)}>
        <span><span className="eyebrow">{t.nextProject}</span><strong>{next.title[locale]}</strong></span><ArrowRight size={24} />
      </a>
    </article>
  )
}

export function App({ route }: { route: Route }) {
  const { locale } = route
  const t = copy[locale]
  return (
    <Layout route={route}>
      {route.kind === 'home' && (
        <>
          <Hero locale={locale} /><Projects locale={locale} /><About locale={locale} />
          <Journey locale={locale} /><Skills locale={locale} /><Resumes locale={locale} /><Contact locale={locale} />
        </>
      )}
      {route.kind === 'project' && <ProjectPage project={route.project} locale={locale} />}
      {route.kind === 'not-found' && (
        <section className="shell not-found">
          <h1>{t.notFound}</h1>
          <p>{t.notFoundDetail}</p>
          <a href={homePath(locale)} className="button primary-button"><ArrowLeft size={17} /> {t.home}</a>
        </section>
      )}
    </Layout>
  )
}
