import {ArrowUpRight, Check} from 'lucide-react'
import {Frame} from '../SubpageLayout.jsx'
import {conceptLabel, portfolioPath, projectPath, projects} from './projects.mjs'
import './portfolio.css'
import {useState} from 'react'


function DevicePreview({project, decorative = false}) {
  return (
    <div
      className={decorative ? 'portfolio-stage' : 'portfolio-stage portfolio-stage--detail'}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : project.screenshotDescription}
      aria-hidden={decorative || undefined}
    >
      {Object.entries(project.screenshots).map(([device, image]) => (
        <div className={`portfolio-device portfolio-device--${device}`} key={device}>
          <div className="portfolio-device-frame">
            <img
              {...image}
              alt=""
              loading={decorative ? 'lazy' : 'eager'}
              fetchPriority={!decorative && device === 'desktop' ? 'high' : undefined}
              decoding="async"
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function ProjectCards({items, heading: Heading, overview = false}) {
  return (
    <ul className={`grid gap-8 ${overview ? 'md:grid-cols-2' : ''}`}>
      {items.map((project, index) => {
        const wide = !overview || index === 0

        return (
          <li key={project.slug} className={wide && overview ? 'md:col-span-2' : undefined}>
            <article
              data-cursor="link"
              className={`portfolio-card group relative grid h-full content-start overflow-hidden border border-bone/15 bg-ink transition-colors hover:border-acid/60 ${wide ? 'md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]' : 'grid-rows-[auto_1fr]'}`}
            >
              <DevicePreview project={project} decorative />
              <div className="flex flex-col items-start justify-center gap-5 p-6 sm:p-9 lg:p-12">
                <p className="portfolio-label">{conceptLabel}</p>
                <Heading className="font-display text-4xl leading-none sm:text-5xl lg:text-6xl">{project.name}</Heading>
                <p className="max-w-sm text-base leading-relaxed text-bone/80">{project.description}</p>
                <a href={projectPath(project.slug)} className="portfolio-card-link mt-1 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-acid">
                  Detail projektu <span className="sr-only">{project.name}</span>
                  <ArrowUpRight size={16} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </a>
              </div>
            </article>
          </li>
        )
      })}
    </ul>
  )
}

export function FeaturedProjects() {
  const featured = projects.filter(project => project.featured)
  if (!featured.length) return null

  return (
    <section aria-labelledby="featured-projects" className="portfolio-surface border-y border-bone/10 bg-panel py-16 sm:py-24">
      <div className="portfolio-container">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5 sm:mb-12">
          <h2 id="featured-projects" className="font-display text-4xl leading-tight sm:text-6xl">Vybrané <em className="text-acid">projekty</em></h2>
          <a href={portfolioPath} data-cursor="link" className="portfolio-text-link">Všechny projekty <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <ProjectCards items={featured} heading="h3" />
      </div>
    </section>
  )
}

function Breadcrumbs({project}) {
  return (
    <nav aria-label="Drobečková navigace" className="font-mono text-xs uppercase tracking-widest text-bone/80">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <li><a href="/" className="hover:text-acid">Úvod</a></li>
        <li className="flex items-center gap-3">
          <span aria-hidden="true" className="text-acid">/</span>
          {project ? <a href={portfolioPath} className="hover:text-acid">Portfolio</a> : <span aria-current="page">Portfolio</span>}
        </li>
        {project && <li className="flex items-center gap-3"><span aria-hidden="true" className="text-acid">/</span><span aria-current="page">{project.name}</span></li>}
      </ol>
    </nav>
  )
}

export function PortfolioPage() {
  return (
    <Frame activeSection="portfolio">
      <div className="portfolio-surface portfolio-container pb-20 pt-24 sm:pb-28 sm:pt-32">
        <Breadcrumbs />
        <header className="mb-10 mt-10 border-b border-bone/15 pb-9 sm:mb-12 sm:mt-14">
          <h1 className="font-display text-5xl leading-none tracking-tight sm:text-7xl lg:text-8xl">Portfolio</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone/80">Autorské koncepty pro fiktivní značky. Prohlédněte si návrhy a vyzkoušejte, jak jednotlivé weby fungují.</p>
        </header>
        <section aria-label="Přehled projektů">
          <ProjectCards items={projects} heading="h2" overview />
        </section>
      </div>
    </Frame>
  )
}

function ProjectFacts({project}) {
  return (
    <aside aria-labelledby="project-facts" className="min-w-0 border border-bone/15 bg-panel p-6 sm:p-8 lg:sticky lg:top-24">
      <h2 id="project-facts" className="font-display text-2xl">Detaily projektu</h2>
      <dl className="mt-6 grid gap-6">
        <div>
          <dt className="portfolio-label">Role</dt>
          <dd className="mt-2 text-bone">{project.role}</dd>
        </div>
        <div>
          <dt className="portfolio-label">Technologie</dt>
          <dd className="mt-3">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map(tool => <li key={tool} className="rounded-full border border-bone/20 px-3 py-1 font-mono text-xs text-bone/90">{tool}</li>)}
            </ul>
          </dd>
        </div>
      </dl>
      <div className="mt-7 border-t border-bone/15 pt-6">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="link"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-acid px-4 py-3 text-center font-mono text-xs font-medium uppercase tracking-wide text-ink transition-colors hover:bg-bone"
          >
            Živá ukázka <span className="sr-only">(otevře se na nové záložce)</span>
            <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
          </a>
        ) : <p className="text-sm text-bone/80">Veřejné demo zatím není dostupné.</p>}
      </div>
    </aside>
  )
}

function ProjectAudit({audit}) {
  const [device, setDevice] = useState('mobile')

  if (!audit) return null

  const hasMultipleDevices = Boolean(audit.mobile && audit.desktop)
  const currentAudit = audit[device] ?? audit.mobile ?? audit.desktop ?? audit

  return (
      <section className="border-t border-bone/15 pt-7" aria-labelledby="project-audit">
        <h2 id="project-audit" className="font-display text-3xl">
          Technické metriky
        </h2>

        {hasMultipleDevices && (
            <div className="mt-5 flex gap-2">
              {[
                {id: 'mobile', label: 'Telefon'},
                {id: 'desktop', label: 'Počítač'}
              ].map(({id, label}) => (
                  <button
                      key={id}
                      type="button"
                      onClick={() => setDevice(id)}
                      aria-pressed={device === id}
                      className={`border px-4 py-2 text-sm transition-colors ${
                          device === id
                              ? 'border-acid bg-acid text-black'
                              : 'border-bone/15 text-bone/80 hover:border-acid'
                      }`}
                  >
                    {label}
                  </button>
              ))}
            </div>
        )}

        <p className="mt-3 text-sm leading-relaxed text-bone/80">
          {currentAudit.context}
        </p>

        {currentAudit.scores && <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Object.entries(currentAudit.scores).map(([category, score]) => (
              <div
                  key={category}
                  className="flex min-w-0 flex-col border border-bone/15 p-3 sm:p-4"
              >
                <dt className="mt-2 text-sm text-bone/80">
                  {category}
                </dt>

                <dd className="order-first font-display text-3xl tabular-nums text-acid">
                  {score}
                  <span className="ml-1 font-mono text-xs text-bone/80">
                /100
              </span>
                </dd>
              </div>
          ))}
        </dl>}
        {currentAudit.metrics && <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Object.entries(currentAudit.metrics).map(([label, value]) => (
            <div key={label} className="border border-bone/15 p-3 text-sm">
              <dt className="text-bone/80">{label}</dt>
              <dd className="mt-1 font-mono tabular-nums text-bone">{value}</dd>
            </div>
          ))}
        </dl>}
      </section>
  )
}

export function ProjectPage({project}) {
  return (
    <Frame activeSection="portfolio" portfolioCurrent="location">
      <div className="portfolio-surface portfolio-container pb-20 pt-24 sm:pb-28 sm:pt-28">
        <Breadcrumbs project={project} />
        <div className="mt-6 sm:mt-8"><DevicePreview project={project} /></div>

        <div className="mt-9 grid items-start gap-x-12 gap-y-8 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-x-16">
          <header className="min-w-0">
            <p className="portfolio-label">{conceptLabel}</p>
            <h1 className="mt-3 font-display text-5xl leading-none tracking-tight sm:text-7xl xl:text-8xl">{project.name}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-bone/80">{project.description}</p>
          </header>

          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-stretch">
            <ProjectFacts project={project} />
          </div>

          <div className="min-w-0 space-y-8 border-t border-bone/15 pt-7 lg:col-start-1 lg:row-start-2">
            <section aria-labelledby="project-challenge">
              <h2 id="project-challenge" className="font-display text-3xl">Zadání a výzva</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-bone/80">{project.challenge}</p>
            </section>
            <section aria-labelledby="project-solution">
              <h2 id="project-solution" className="font-display text-3xl">Řešení</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-bone/80">{project.solution}</p>
            </section>
            <section aria-labelledby="project-techniques">
              <h2 id="project-techniques" className="font-display text-3xl">Použité techniky</h2>
              <ul className="mt-5 grid gap-3 xl:grid-cols-3">
                {project.techniques.map(technique => (
                  <li key={technique} className="flex items-start gap-3 border border-bone/15 bg-panel p-4 text-sm leading-relaxed text-bone/90">
                    <Check size={16} className="mt-0.5 shrink-0 text-acid" aria-hidden="true" /> {technique}
                  </li>
                ))}
              </ul>
            </section>
            {project.interactionImages && (
              <section aria-labelledby="project-interactions">
                <h2 id="project-interactions" className="font-display text-3xl">Ukázky interakcí</h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {project.interactionImages.map(([image, caption]) => {
                    const src = projectPath(project.slug) + image + '.webp'
                    return (
                      <figure key={image}>
                        <a href={src} aria-label={caption + ' ve větší velikosti'}>
                          <img src={src} alt={caption} width="1440" height="900" loading="lazy"
                            className="w-full border border-bone/15" />
                        </a>
                        <figcaption className="mt-2 text-sm text-bone/80">{caption}</figcaption>
                      </figure>
                    )
                  })}
                </div>
              </section>
            )}
            <ProjectAudit audit={project.audit} />
          </div>
        </div>
      </div>
    </Frame>
  )
}
