import { useMemo, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  CircuitBoard,
  Code2,
  Container as BoxContainer,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Radio,
  Server,
  Terminal,
  Webhook,
  Wifi,
  Workflow,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionTag, SectionHeading } from '../layout/SectionHeading'
import { projects } from '../../data/projects'
import { experiences } from '../../data/experience'

/* ─────────────────────────── data & icon map ─────────────────────── */

interface StackItem {
  name: string
  subtitle: string
  icon: LucideIcon
  contextNote: string
  matchKeys: string[]
}

interface StackCategory {
  index: string
  label: string
  shortLabel: string
  items: StackItem[]
}

const STACK_CATEGORIES: StackCategory[] = [
  {
    index: '01',
    label: 'LANGUAGES',
    shortLabel: 'Languages',
    items: [
      {
        name: 'JavaScript',
        subtitle: 'ESNext',
        icon: Braces,
        contextNote: 'Core language across full-stack web apps and legacy platform modernization.',
        matchKeys: ['JavaScript', 'Node.js', 'Express', 'React'],
      },
      {
        name: 'TypeScript',
        subtitle: 'Strict Types',
        icon: FileCode2,
        contextNote: 'Type-safe React interfaces, service contracts, and enterprise frontend state.',
        matchKeys: ['TypeScript', '.ts', '.tsx'],
      },
      {
        name: 'Java',
        subtitle: 'Core OOP',
        icon: Code2,
        contextNote: 'Object-oriented design, data structures, and academic systems foundations.',
        matchKeys: ['Java'],
      },
      {
        name: 'C++',
        subtitle: 'Algorithms',
        icon: Terminal,
        contextNote: 'Algorithmic problem solving, memory concepts, and competitive foundations.',
        matchKeys: ['C++'],
      },
      {
        name: 'Python',
        subtitle: 'Automation',
        icon: Terminal,
        contextNote: 'Scripting, automation pipelines, and intelligent document extraction concepts.',
        matchKeys: ['Python', '.py'],
      },
      {
        name: 'PHP',
        subtitle: 'Backend Scripts',
        icon: Server,
        contextNote: 'Maintained and modernized legacy e-commerce backend workflows.',
        matchKeys: ['PHP'],
      },
      {
        name: 'SQL',
        subtitle: 'Relational Queries',
        icon: Database,
        contextNote: 'Schema design, relational modeling, and query optimization for production DBs.',
        matchKeys: ['SQL', 'PostgreSQL', 'MySQL'],
      },
    ],
  },
  {
    index: '02',
    label: 'FRAMEWORKS & DEVELOPMENT',
    shortLabel: 'Frameworks',
    items: [
      {
        name: 'React',
        subtitle: 'UI Components',
        icon: Layers,
        contextNote: 'Production SPAs, reusable component systems, and Redux Toolkit state.',
        matchKeys: ['React', 'Redux'],
      },
      {
        name: 'Node.js',
        subtitle: 'V8 Runtime',
        icon: Server,
        contextNote: 'Backend services, authentication migration, and scalable API orchestration.',
        matchKeys: ['Node.js'],
      },
      {
        name: 'Express.js',
        subtitle: 'Middleware & Routing',
        icon: Workflow,
        contextNote: 'RESTful routing, auth middleware, and payment webhook handlers.',
        matchKeys: ['Express'],
      },
      {
        name: 'HTML',
        subtitle: 'Semantic DOM',
        icon: Globe,
        contextNote: 'Accessible semantic markup and SEO-structured web interfaces.',
        matchKeys: ['HTML'],
      },
      {
        name: 'CSS',
        subtitle: 'Modern Styling',
        icon: Layers,
        contextNote: 'Responsive grid/flex layouts, Tailwind systems, and GPU-friendly motion.',
        matchKeys: ['CSS'],
      },
      {
        name: 'REST APIs',
        subtitle: 'API Contracts',
        icon: Webhook,
        contextNote: 'Structured endpoint design, validation, and third-party gateway integrations.',
        matchKeys: ['REST APIs', 'Razorpay'],
      },
    ],
  },
  {
    index: '03',
    label: 'DATABASES & TOOLS',
    shortLabel: 'Databases & Tools',
    items: [
      {
        name: 'MongoDB',
        subtitle: 'Document Store',
        icon: Database,
        contextNote: 'Flexible document schemas for product catalogs and application data.',
        matchKeys: ['MongoDB'],
      },
      {
        name: 'PostgreSQL',
        subtitle: 'Relational ACID',
        icon: Database,
        contextNote: 'Transactional relational schemas for enterprise lending & onboarding systems.',
        matchKeys: ['PostgreSQL'],
      },
      {
        name: 'MySQL',
        subtitle: 'Relational DB',
        icon: Database,
        contextNote: 'Relational database administration and legacy e-commerce data migrations.',
        matchKeys: ['MySQL'],
      },
      {
        name: 'Docker',
        subtitle: 'Containerization',
        icon: BoxContainer,
        contextNote: 'Reproducible local development and containerized service environments.',
        matchKeys: ['Docker'],
      },
      {
        name: 'Git',
        subtitle: 'Version Control',
        icon: GitBranch,
        contextNote: 'Branching workflows, clean commit history, and collaborative code reviews.',
        matchKeys: ['Git'],
      },
      {
        name: 'GitHub',
        subtitle: 'CI/CD & Workflows',
        icon: Workflow,
        contextNote: 'Repository hosting, automated GitHub Actions builds, and Pages deployments.',
        matchKeys: ['GitHub'],
      },
      {
        name: 'Keycloak',
        subtitle: 'Auth & IAM',
        icon: Lock,
        contextNote: 'Role-based access control (RBAC) and enterprise SSO authentication.',
        matchKeys: ['Keycloak'],
      },
      {
        name: 'Postman',
        subtitle: 'API Testing',
        icon: Webhook,
        contextNote: 'Endpoint verification, auth token debugging, and API contract collections.',
        matchKeys: ['Postman'],
      },
    ],
  },
  {
    index: '04',
    label: 'EMBEDDED & IOT INTERESTS',
    shortLabel: 'Embedded & IoT',
    items: [
      {
        name: 'Arduino',
        subtitle: 'Microcontroller Prototyping',
        icon: CircuitBoard,
        contextNote: 'Hardware I/O experiments, sensor interfacing, and embedded C/C++ sketches.',
        matchKeys: ['Arduino'],
      },
      {
        name: 'ESP32',
        subtitle: 'Wi-Fi / Bluetooth IoT',
        icon: Wifi,
        contextNote: 'Connected wireless telemetry nodes and dual-core microcontroller builds.',
        matchKeys: ['ESP32'],
      },
      {
        name: 'Raspberry Pi',
        subtitle: 'Embedded Linux & Edge',
        icon: Cpu,
        contextNote: 'Edge computing nodes, local Linux services, and hardware-software bridges.',
        matchKeys: ['Raspberry Pi'],
      },
      {
        name: 'NodeMCU',
        subtitle: 'ESP8266 Sensor Nodes',
        icon: Radio,
        contextNote: 'Lightweight Wi-Fi sensor prototyping and HTTP/MQTT data relays.',
        matchKeys: ['NodeMCU'],
      },
    ],
  },
]

const TOTAL_COUNT = STACK_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0)

/* ─────────────────────────── helpers ─────────────────────────────── */

function getItemTelemetry(item: StackItem) {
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

const tileVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
  },
}

function StackTile({
  item,
  isSelected,
  inProduction,
  onSelect,
}: {
  item: StackItem
  isSelected: boolean
  inProduction: boolean
  onSelect: () => void
}) {
  const Icon = item.icon

  return (
    <m.button
      type="button"
      variants={tileVariants}
      animate={{ scale: isSelected ? 1.025 : 1 }}
      whileHover={{ scale: 1.025, y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as const }}
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`group relative h-full w-full text-left flex flex-col justify-between p-4 rounded-lg border transition-colors duration-300 ${
        isSelected
          ? 'border-text-muted/70 bg-surface-card shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_16px_40px_rgba(0,0,0,0.6),0_0_28px_rgba(245,245,245,0.06)]'
          : 'border-border-rest bg-surface-low hover:border-border-hover hover:bg-surface-card'
      }`}
    >
      {/* Top row: Icon + Production/Selection indicator */}
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div
          className={`w-8 h-8 rounded-md border flex items-center justify-center transition-colors duration-300 ${
            isSelected
              ? 'border-text-secondary/60 bg-surface-high text-text-primary'
              : 'border-border-rest bg-surface-card text-text-muted group-hover:border-border-hover group-hover:text-text-secondary'
          }`}
        >
          <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
        </div>

        <span
          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
            isSelected
              ? 'bg-text-primary scale-125 shadow-[0_0_10px_rgba(245,245,245,0.6)]'
              : inProduction
                ? 'bg-text-secondary/70 group-hover:bg-text-primary'
                : 'bg-border-hover group-hover:bg-text-muted'
          }`}
          title={inProduction ? 'Used in production' : 'Stack item'}
          aria-hidden="true"
        />
      </div>

      {/* Bottom: Name & Subtitle */}
      <div>
        <p
          className={`font-sans text-[14px] font-medium transition-colors duration-fast ${
            isSelected ? 'text-white' : 'text-text-primary'
          }`}
        >
          {item.name}
        </p>
        <p
          className={`font-mono text-[11px] mt-0.5 transition-colors duration-fast ${
            isSelected ? 'text-text-secondary' : 'text-text-muted group-hover:text-text-secondary'
          }`}
        >
          {item.subtitle}
        </p>
      </div>
    </m.button>
  )
}

function StackCategoryGroup({
  category,
  selectedName,
  onSelectItem,
}: {
  category: StackCategory
  selectedName: string | null
  onSelectItem: (item: StackItem, categoryLabel: string) => void
}) {
  return (
    <m.div
      layout
      initial="hidden"
      whileInView="show"
      exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="relative flex items-center justify-between gap-3 mb-4 pb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-text-faint">{category.index}</span>
          <span className="label-caps">{category.label}</span>
        </div>
        <span className="font-mono text-[10px] text-text-faint">
          {String(category.items.length).padStart(2, '0')} ITEMS
        </span>
        <m.span
          variants={{
            hidden: { scaleX: 0 },
            show: { scaleX: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
          }}
          className="absolute bottom-0 inset-x-0 h-px bg-border-rest origin-left"
          aria-hidden="true"
        />
      </div>

      <m.div
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.025 } },
        }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
      >
        {category.items.map(item => {
          const { inProduction } = getItemTelemetry(item)
          return (
            <StackTile
              key={item.name}
              item={item}
              isSelected={selectedName === item.name}
              inProduction={inProduction}
              onSelect={() => onSelectItem(item, category.label)}
            />
          )
        })}
      </m.div>
    </m.div>
  )
}

/* ─────────────────────────── main section ────────────────────────── */

export function TechStack() {
  const [activeFilter, setActiveFilter] = useState<string>('ALL')
  const [selected, setSelected] = useState<{ item: StackItem; categoryLabel: string } | null>(null)

  const visibleCategories = useMemo(
    () =>
      activeFilter === 'ALL'
        ? STACK_CATEGORIES
        : STACK_CATEGORIES.filter(cat => cat.index === activeFilter),
    [activeFilter]
  )

  const selectedTelemetry = useMemo(
    () => (selected ? getItemTelemetry(selected.item) : null),
    [selected]
  )

  const handleSelectItem = (item: StackItem, categoryLabel: string) => {
    setSelected(prev => (prev?.item.name === item.name ? null : { item, categoryLabel }))
  }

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
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10"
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

        {/* Interactive Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border border-border-rest bg-surface-low mb-6 w-fit max-w-full"
          role="tablist"
          aria-label="Filter technologies by category"
        >
          {[
            { id: 'ALL', label: `All (${TOTAL_COUNT})` },
            ...STACK_CATEGORIES.map(c => ({ id: c.index, label: `${c.index} ${c.shortLabel}` })),
          ].map(tab => {
            const isActive = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative px-3.5 py-1.5 rounded-lg font-mono text-[11px] uppercase tracking-wider transition-colors duration-fast ${
                  isActive ? 'text-text-primary' : 'text-text-muted hover:text-text-secondary'
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="stack-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-surface-card border border-border-hover shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Live Production Context Inspector Bar */}
        <div className="mb-10">
          <AnimatePresence mode="wait">
            {selected && selectedTelemetry ? (
              <m.div
                key={selected.item.name}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] as const }}
                className="p-4 sm:p-5 rounded-lg border border-text-muted/50 bg-surface-card shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_32px_rgba(0,0,0,0.45)]"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-text-faint">
                        {selected.categoryLabel}
                      </span>
                      <span className="text-border-hover">·</span>
                      <span className="font-sans text-[15px] font-semibold text-text-primary">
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
                        className="group/link inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border-hover bg-surface-low hover:border-text-secondary text-[11px] font-mono text-text-secondary hover:text-text-primary transition-colors duration-fast"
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
                      aria-label="Clear selected technology"
                      className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-border-rest text-text-muted hover:text-text-primary hover:border-border-hover transition-colors duration-fast"
                    >
                      <X size={13} />
                    </button>
                  </div>
                </div>
              </m.div>
            ) : (
              <m.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="px-4 py-3 rounded-lg border border-border-rest bg-surface-low flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-text-muted" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-text-muted">
                    INSPECTOR // Select any technology tile to trace its production context and linked projects.
                  </span>
                </div>
                <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-widest text-text-faint">
                  {TOTAL_COUNT} MODULES
                </span>
              </m.div>
            )}
          </AnimatePresence>
        </div>

        {/* Categories */}
        <div className="space-y-10">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map(cat => (
              <StackCategoryGroup
                key={cat.index}
                category={cat}
                selectedName={selected?.item.name ?? null}
                onSelectItem={handleSelectItem}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Manifesto footer */}
        <div className="mt-14 pt-8 border-t border-border-rest flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[12px] text-text-muted leading-relaxed max-w-lg">
            I pick tools that solve real problems—not for résumé decoration. Every item on this list has shipped to production or powered a working prototype.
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
