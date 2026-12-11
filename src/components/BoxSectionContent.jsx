import {
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  CodeXml,
  GitBranch,
  Handshake,
  Mail,
  Megaphone,
  Rocket,
  Users,
  X,
} from 'lucide-react'
import { CONTACT_DETAILS } from '../data/contact'
import {
  ACHIEVEMENTS,
  EXPERIENCE,
  PROJECTS,
  TOOLKIT,
} from '../data/portfolioContent'
import { IntroDoodle } from './Stickers'

const ACHIEVEMENT_ICONS = {
  users: Users,
  calendar: CalendarCheck,
  megaphone: Megaphone,
  rocket: Rocket,
  code: CodeXml,
  handshake: Handshake,
}

const TILE_TILTS = [-2, 1.5, -1, 2, -1.5, 1]

const SECTION_HEADERS = {
  intro: {
    kicker: '01 / WELCOME',
    heading: (
      <>
        Hi, I&apos;m&nbsp;<em>Siddhi.</em>
      </>
    ),
  },
  work: {
    kicker: '02 / SELECTED WORK',
    heading: (
      <>
        Things I&apos;ve <em>built.</em>
      </>
    ),
  },
  about: {
    kicker: '03 / THE PERSON BEHIND THE CODE',
    heading: (
      <>
        A little about <em>me.</em>
      </>
    ),
  },
  experience: {
    kicker: '04 / PROFESSIONAL JOURNEY',
    heading: (
      <>
        Learning by <em>building.</em>
      </>
    ),
  },
  toolkit: {
    kicker: '05 / MY TECH STACK',
    heading: (
      <>
        Tools of my <em>trade.</em>
      </>
    ),
  },
  achievements: {
    kicker: '06 / BEYOND THE CLASSROOM',
    heading: (
      <>
        More than just <em>code.</em>
      </>
    ),
  },
  contact: {
    kicker: "07 / LET'S CONNECT",
    heading: (
      <>
        Got an <em>idea?</em>
      </>
    ),
  },
}

function ProjectLink({ href, label }) {
  if (href) {
    return (
      <a className="plink" href={href} target="_blank" rel="noreferrer">
        {label} <ArrowUpRight size={13} />
      </a>
    )
  }

  return (
    <span className="plink is-placeholder" title="Link coming soon">
      {label} · soon
    </span>
  )
}

function ProjectCard({ project, index }) {
  return (
    <article className="project" data-reveal="true">
      <span className="project-num">{String(index + 1).padStart(2, '0')}</span>
      <h3>{project.name}</h3>
      <p>{project.desc}</p>
      <ul className="tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="plinks">
        <ProjectLink href={project.github} label="GitHub" />
        <ProjectLink href={project.demo} label="Live demo" />
      </div>
    </article>
  )
}

const TOOLKIT_WITH_OFFSETS = TOOLKIT.reduce((acc, group) => {
  const start =
    acc.length === 0
      ? 0
      : acc[acc.length - 1].start + acc[acc.length - 1].items.length
  acc.push({ ...group, start })
  return acc
}, [])

function ToolkitSection() {
  return (
    <div className="stack">
      {TOOLKIT_WITH_OFFSETS.map((group) => (
        <div key={group.group} className="stack-group" data-reveal="true">
          <h3>{group.group}</h3>
          <ul>
            {group.items.map((item, idx) => (
              <li
                key={item}
                className="chip"
                style={{ animationDelay: `${((group.start + idx) % 7) * 0.25}s` }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function ExperienceSection() {
  return (
    <ol className="timeline">
      {EXPERIENCE.map((item) => (
        <li key={item.org} data-reveal="true">
          <span className="dot" />
          <h3>{item.org}</h3>
          <p className="role">
            {item.role}
            {item.when && <span className="when"> · {item.when}</span>}
          </p>
          {item.note && <p className="note">{item.note}</p>}
        </li>
      ))}
    </ol>
  )
}

function AchievementsSection() {
  return (
    <div className="wall-grid">
      {ACHIEVEMENTS.map((item, idx) => {
        const Icon = ACHIEVEMENT_ICONS[item.icon]
        return (
          <div
            key={item.title}
            className={`note-tile c${idx % 3}`}
            data-reveal="true"
            style={{
              '--tilt': `${TILE_TILTS[idx]}deg`,
              animationDelay: `${idx * 0.4}s`,
            }}
          >
            <Icon size={20} aria-hidden="true" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        )
      })}
    </div>
  )
}

function ContactButton({ href, icon: Icon, children, primary }) {
  const isMail = href.startsWith('mailto:')
  return (
    <a
      className={`pill-btn${primary ? ' primary' : ''}`}
      href={href}
      target={isMail ? undefined : '_blank'}
      rel={isMail ? undefined : 'noopener noreferrer'}
      onClick={(e) => e.stopPropagation()}
    >
      <Icon size={16} aria-hidden="true" />
      <span>{children}</span>
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}

function ContactSection() {
  return (
    <>
      <p data-reveal="true">
        Have an interesting opportunity, project idea or collaboration in mind?
      </p>
      <p data-reveal="true">
        I&apos;d love to connect, exchange ideas and build something meaningful
        together.
      </p>
      <div className="contact-links" data-reveal="true">
        <ContactButton
          href={`mailto:${CONTACT_DETAILS.email}`}
          icon={Mail}
          primary
        >
          Email Me
        </ContactButton>
        <ContactButton href={CONTACT_DETAILS.linkedin} icon={Briefcase}>
          LinkedIn
        </ContactButton>
        <ContactButton href={CONTACT_DETAILS.github} icon={GitBranch}>
          GitHub
        </ContactButton>
      </div>
    </>
  )
}

function SectionBody({ sectionKey }) {
  switch (sectionKey) {
    case 'intro':
      return (
        <div className="intro-grid">
          <div>
            <p data-reveal="true">
              I&apos;m an Information Technology engineering student, software
              developer and AI/ML enthusiast who loves turning ideas into
              meaningful digital experiences.
            </p>
            <p data-reveal="true">
              I enjoy building, experimenting, solving problems and learning
              emerging technologies.
            </p>
            <p data-reveal="true">
              Every project is an opportunity to explore something new.
            </p>
            <p className="accent-line" data-reveal="true">
              Curious mind. Creative thinking. Constant building.
            </p>
          </div>
          <div data-reveal="true">
            <IntroDoodle />
          </div>
        </div>
      )

    case 'work':
      return (
        <div className="projects">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      )

    case 'about':
      return (
        <div className="about-cols">
          <p className="lead" data-reveal="true">
            I&apos;m currently pursuing Information Technology engineering at
            MKSSS&apos;s Cummins College of Engineering for Women, Pune.
          </p>
          <div>
            <p data-reveal="true">
              I enjoy exploring software development, artificial intelligence,
              machine learning and emerging technologies.
            </p>
            <p data-reveal="true">
              I love participating in hackathons, collaborating with teams and
              transforming creative ideas into working solutions.
            </p>
            <p data-reveal="true">
              Beyond technology, I enjoy reading English books and continuously
              learning new things.
            </p>
          </div>
        </div>
      )

    case 'experience':
      return <ExperienceSection />

    case 'toolkit':
      return <ToolkitSection />

    case 'achievements':
      return <AchievementsSection />

    case 'contact':
      return <ContactSection />

    default:
      return null
  }
}

/**
 * Interior section container rendered on the back wall inside each box.
 */
export function BoxSectionContent({ def, open, onClose }) {
  const header = SECTION_HEADERS[def.key]

  return (
    <div
      role="region"
      className="content"
      aria-label={def.title}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="content-head">
        <div>
          <p className="kicker" data-reveal="true">
            {header.kicker}
          </p>
          <h2 tabIndex={-1} data-heading="true" data-reveal="true">
            {header.heading}
          </h2>
        </div>
        <button
          type="button"
          className="box-close"
          aria-label={`Close ${def.title} and return to boxes`}
          title="Close box (Esc)"
          onClick={(e) => {
            e.stopPropagation()
            onClose()
          }}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      <SectionBody sectionKey={def.key} />
    </div>
  )
}
