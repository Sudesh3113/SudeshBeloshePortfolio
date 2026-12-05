import { useMemo, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionTag, SectionHeading } from '../layout/SectionHeading'
import { projects } from '../../data/projects'
import { experiences } from '../../data/experience'

/* ─────────────────────────── data ────────────────────────────────── */

interface SkillPillItem {
  name: string
  featured?: boolean
  contextNote: string
  matchKeys: string[]
}

interface SkillColumn {
  index: string
  title: string
  subtitle: string
  offsetClass: string
  items: SkillPillItem[]
}

const SKILL_COLUMNS: SkillColumn[] = [
  {
    index: '01',
    title: 'Languages &\nFrameworks',
    subtitle: 'Full-stack web applications, type-safe interfaces, and RESTful API architecture.',
    offsetClass: 'lg:mt-0',
    items: [
      {
        name: 'TypeScript',
        featured: true,
        contextNote: 'Type-safe React interfaces, service contracts, and enterprise frontend state.',
        matchKeys: ['TypeScript', '.ts', '.tsx'],
      },
      {
        name: 'JavaScript',
        contextNote: 'Core language across full-stack web apps and legacy platform modernization.',
        matchKeys: ['JavaScript', 'Node.js', 'Express', 'React'],
      },
      {
        name: 'Python',
        contextNote: 'Scripting, automation pipelines, and intelligent document extraction concepts.',
        matchKeys: ['Python', '.py'],
      },
      {
        name: 'React',
        featured: true,
        contextNote: 'Production SPAs, reusable component systems, and Redux Toolkit state.',
        matchKeys: ['React', 'Redux'],
      },
      {
        name: 'Node.js',
        featured: true,
        contextNote: 'Backend services, authentication migration, and scalable API orchestration.',
        matchKeys: ['Node.js'],
      },
      {
        name: 'Express.js',
        contextNote: 'RESTful routing, auth middleware, and payment webhook handlers.',
        matchKeys: ['Express'],
      },
      {
        name: 'REST APIs',
        contextNote: 'Structured endpoint design, validation, and third-party gateway integrations.',
        matchKeys: ['REST APIs', 'Razorpay'],
      },
      {
        name: 'SQL',
        contextNote: 'Schema design, relational modeling, and query optimization for production DBs.',
        matchKeys: ['SQL', 'PostgreSQL'],
      },
    ],
  },
  {
    index: '02',
    title: 'Databases, Auth\n& Infrastructure',
    subtitle: 'Transactional schemas, document stores, identity management, and containers.',
    offsetClass: 'lg:mt-14',
    items: [
      {
        name: 'PostgreSQL',
        featured: true,
        contextNote: 'Transactional relational schemas for enterprise lending & onboarding systems.',
        matchKeys: ['PostgreSQL'],
      },
      {
        name: 'MongoDB',
        contextNote: 'Flexible document schemas for product catalogs and application data.',
        matchKeys: ['MongoDB'],
      },
      {
        name: 'Keycloak',
        featured: true,
        contextNote: 'Role-based access control (RBAC) and enterprise SSO authentication.',
        matchKeys: ['Keycloak'],
      },
      {
        name: 'Docker',
        featured: true,
        contextNote: 'Reproducible local development and containerized service environments.',
        matchKeys: ['Docker'],
      },
      {
        name: 'Git & GitHub',
        contextNote: 'Branching workflows, automated GitHub Actions builds, and Pages deployments.',
        matchKeys: ['Git'],
      },
      {
        name: 'Razorpay',
        contextNote: 'Server-side payment gateway orchestration and transaction verification.',
        matchKeys: ['Razorpay'],
      },
    ],
  },
  {
    index: '03',
    title: 'Embedded &\nIoT Systems',
    subtitle: 'Hardware prototyping, wireless telemetry nodes, and edge Linux builds.',
    offsetClass: 'lg:mt-28',
    items: [
      {
        name: 'ESP32',
        featured: true,
        contextNote: 'Connected wireless telemetry nodes and dual-core microcontroller builds.',
        matchKeys: ['ESP32'],
      },
      {
        name: 'Raspberry Pi',
        featured: true,
        contextNote: 'Edge computing nodes, local Linux services, and hardware-software bridges.',
        matchKeys: ['Raspberry Pi'],
      },
      {
        name: 'Arduino',
        contextNote: 'Hardware I/O experiments, sensor interfacing, and embedded C/C++ sketches.',
        matchKeys: ['Arduino'],
      },
      {
        name: 'NodeMCU',
        contextNote: 'Lightweight Wi-Fi sensor prototyping and HTTP/MQTT data relays.',
        matchKeys: ['NodeMCU'],
      },
      {
        name: 'Embedded C++',
        contextNote: 'Low-level firmware loops, timing control, and memory-conscious routines.',
        matchKeys: ['C++'],
      },
    ],
  },
]

/* ─────────────────────────── helpers ─────────────────────────────── */

function getSkillTelemetry(item: SkillPillItem) {
  const productionSkills = experiences[0]?.skills ?? []
  const inProduction = item.matchKeys.some(key =>
    productionSkills.some(skill => skill.toLowerCase() === key.toLowerCase())
  )

  const linkedProjects = projects.filter(project => {
    const haystack = [
      project.title,
      project.description,
      project.windowFilename,
      ...project.technologies,
      ...project.contributions,
    ]
      .join(' ')
      .toLowerCase()

    return item.matchKeys.some(key => haystack.includes(key.toLowerCase()))
  })

  return { inProduction, linkedProjects }
}

/* ─────────────────────────── subcomponents ───────────────────────── */

const pillVariants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
  },
}

function SkillPill({
  item,
  isSelected,
  onSelect,
}: {
  item: SkillPillItem
  isSelected: boolean
  onSelect: () => void
}) {
  const isLight = Boolean(item.featured)

  return (
    <m.button
      type="button"
      variants={pillVariants}
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`px-3.5 py-2 rounded-[4px] border font-sans text-[12px] leading-none tracking-tight transition-all duration-fast ${
        isLight
          ? `bg-text-primary text-bg border-text-primary font-medium hover:bg-white ${
              isSelected ? 'ring-2 ring-text-primary/50 ring-offset-2 ring-offset-bg' : ''
            }`
          : `bg-surface-card text-text-secondary border-border-rest hover:border-border-hover hover:text-text-primary ${
              isSelected ? 'border-text-primary/70 text-text-primary bg-surface-high shadow-[0_0_20px_rgba(245,245,245,0.08)]' : ''
            }`
      }`}
    >
      {item.name}
    </m.button>
  )
}

/* ─────────────────────────── main section ────────────────────────── */

export function TechStack() {
  const [selected, setSelected] = useState<{ item: SkillPillItem; columnTitle: string } | null>(null)

  const selectedTelemetry = useMemo(
    () => (selected ? getSkillTelemetry(selected.item) : null),
    [selected]
  )

  return (
    <section
      id="stack"
      className="py-24 section-divider"
      aria-label="Technology stack"
    >
      <Container>
        {/* Section header */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14"
        >
          <div className="lg:col-span-6">
            <SectionTag index="02" label="TECHNICAL ARSENAL" pulse className="mb-5" />
            <SectionHeading
              heading="Tech Stack."
              headingClassName="text-text-primary"
            />
          </div>
          <div className="lg:col-span-6 flex items-end">
            <p className="text-text-secondary" style={{ fontSize: 'var(--text-body-lg)', lineHeight: '1.65' }}>
              A practical toolset built through real production work—from enterprise web platforms to embedded IoT prototypes.
            </p>
          </div>
        </m.div>

        {/* 3-Column Staggered Editorial Pill Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10 items-start">
          {SKILL_COLUMNS.map((col, colIdx) => (
            <m.div
              key={col.index}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delayChildren: colIdx * 0.08 }}
              className={col.offsetClass}
            >
              {/* Top horizontal accent rule */}
              <m.div
                variants={{
                  hidden: { scaleX: 0 },
                  show: {
                    scaleX: 1,
                    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
                  },
                }}
                className="h-px w-full bg-text-primary/80 origin-left mb-7"
                aria-hidden="true"
              />

              {/* Column heading & description */}
              <m.h3
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
                  },
                }}
                className="font-sans font-semibold text-text-primary tracking-tight whitespace-pre-line mb-3"
                style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.7rem)', lineHeight: '1.15', letterSpacing: '-0.025em' }}
              >
                {col.title}
              </m.h3>

              <m.p
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] as const },
                  },
                }}
                className="font-sans text-[12px] text-text-muted leading-relaxed mb-6 max-w-xs"
              >
                {col.subtitle}
              </m.p>

              {/* Pill cluster */}
              <m.div
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.03 } },
                }}
                className="flex flex-wrap gap-2"
              >
                {col.items.map(item => (
                  <SkillPill
                    key={item.name}
                    item={item}
                    isSelected={selected?.item.name === item.name}
                    onSelect={() =>
                      setSelected(prev =>
                        prev?.item.name === item.name
                          ? null
                          : { item, columnTitle: col.title.replace('\n', ' ') }
                      )
                    }
                  />
                ))}
              </m.div>
            </m.div>
          ))}
        </div>

        {/* Minimal Interactive Context Drawer (appears when a pill is clicked) */}
        <AnimatePresence>
          {selected && selectedTelemetry && (
            <m.div
              key={selected.item.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] as const }}
              className="mt-10 p-4 sm:p-5 rounded-lg border border-border-hover bg-surface-low shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-text-faint">
                      {selected.columnTitle}
                    </span>
                    <span className="text-border-hover">·</span>
                    <span className="font-sans text-[14px] font-semibold text-text-primary">
                      {selected.item.name}
                    </span>
                    {selectedTelemetry.inProduction && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-border-hover bg-surface-high font-mono text-[10px] text-text-primary uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-text-primary animate-pulse-dot" aria-hidden="true" />
                        PRODUCTION
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-[13px] text-text-secondary leading-relaxed">
                    {selected.item.contextNote}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {selectedTelemetry.linkedProjects.map(project => (
                    <a
                      key={project.id}
                      href="#projects"
                      onClick={e => {
                        e.preventDefault()
                        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="group/link inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border-hover bg-surface-card hover:border-text-secondary text-[11px] font-mono text-text-secondary hover:text-text-primary transition-colors duration-fast"
                    >
                      {project.title}
                      <ArrowUpRight
                        size={12}
                        className="transition-transform duration-fast group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  ))}

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close skill context"
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-border-rest text-text-muted hover:text-text-primary hover:border-border-hover transition-colors duration-fast"
                  >
                    <X size={13} />
                  </button>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>

        {/* Manifesto footer */}
        <div className="mt-14 pt-8 border-t border-border-rest flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[12px] text-text-muted leading-relaxed max-w-lg">
            Click any skill pill to inspect production usage—every item on this list has shipped to production or powered a working prototype.
          </p>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-rest text-[13px] font-medium text-text-secondary hover:text-text-primary hover:border-border-hover active:scale-[0.98] transition-all duration-fast font-sans"
          >
            See Projects
            <ArrowRight size={13} className="transition-transform duration-fast group-hover:translate-x-0.5" />
          </a>
        </div>
      </Container>
    </section>
  )
}
