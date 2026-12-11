import { ArrowUpRight } from 'lucide-react'
import { NAV_ITEMS } from '../data/boxes'

/**
 * Top navigation header matching the editorial portfolio chrome.
 * Clicking an active nav button closes the open box back to the 7-box pile.
 */
export function Navbar({ active, onSelect }) {
  const toggleBox = (boxId) => {
    onSelect(active === boxId ? null : boxId)
  }

  return (
    <header className="nav">
      <a
        className="logo"
        href="#top"
        onClick={(e) => {
          e.preventDefault()
          toggleBox(0)
        }}
        aria-label="Siddhi — home"
      >
        Siddhi.
      </a>

      <nav aria-label="Primary" className="nav-links">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            type="button"
            className={active === item.box ? 'on' : ''}
            onClick={() => toggleBox(item.box)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button
        type="button"
        className={`talk${active === 6 ? ' on' : ''}`}
        onClick={() => toggleBox(6)}
      >
        Let&apos;s Talk <ArrowUpRight size={15} aria-hidden="true" />
      </button>
    </header>
  )
}
