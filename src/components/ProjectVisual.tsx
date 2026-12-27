import { Activity, AppWindow, Braces, Cloud, CodeXml, Cpu, FileChartColumn, FileCode, FileJson, GitBranch, Globe2, Layers3, ListChecks, Radio, Server, ShieldCheck, Sparkles, Workflow } from 'lucide-react'
import type { Locale } from '../content/profile'
import type { Project } from '../content/projects'

const visualIcons = {
  privacy: [Globe2, Layers3, FileJson],
  compiler: [CodeXml, GitBranch, Braces, Cpu],
  tax: [FileCode, ListChecks, FileChartColumn],
  iot: [Activity, Radio, Cloud, AppWindow],
  cloud: [ShieldCheck, Server, Workflow],
  game: [],
}

export function ProjectVisual({ project, locale, detail = false }: { project: Project; locale: Locale; detail?: boolean }) {
  const { visual } = project
  const caption = visual.caption[locale]

  if (visual.image) {
    return (
      <figure className={`project-visual visual-${visual.style} ${detail ? 'visual-detail' : ''}`}>
        <img src={visual.image.src} alt={visual.image.alt[locale]} width={visual.image.width} height={visual.image.height} loading={detail ? 'eager' : 'lazy'} />
        {detail && <figcaption>{caption}</figcaption>}
      </figure>
    )
  }

  return (
    <figure className={`project-visual visual-${visual.style} ${detail ? 'visual-detail' : ''}`}>
      {visual.steps ? (
        <div className="diagram-content">
          <ol className="diagram" aria-label={caption}>
            {visual.steps[locale].map((step, index) => {
              const Icon = visualIcons[visual.style][index]
              return <li key={step}><span className="diagram-icon"><Icon size={23} strokeWidth={1.55} /></span><span>{step}</span></li>
            })}
          </ol>
          {visual.assistance && (
            <div className="diagram-assistance">
              <span><Sparkles size={14} /> {visual.assistance[locale]}</span>
            </div>
          )}
        </div>
      ) : <span className="game-type">{project.title[locale]}</span>}
      {detail && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
