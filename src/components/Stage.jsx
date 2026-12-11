import { useEffect, useRef, useState } from 'react'
import { BOXES } from '../data/boxes'
import { ClawEngine } from '../engine/clawEngine'
import { BoxCuboid } from './BoxCuboid'
import { BoxSectionContent } from './BoxSectionContent'
import { ClawAssembly } from './ClawAssembly'

/**
 * Interactive stage hosting the editorial backdrop, 7 cardboard boxes,
 * mechanical claw, and live accessibility announcements.
 */
export function Stage({ onActive, registerSelect, onSelect }) {
  const stageRef = useRef(null)
  const engineRef = useRef(null)
  const [activeId, setActiveId] = useState(null)
  const [openId, setOpenId] = useState(null)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    let initialTimer = null

    const engine = new ClawEngine(stageRef.current, {
      onActive: (id) => {
        setActiveId(id)
        onActive(id)
      },
      onOpen: (id) => {
        setOpenId(id)
        if (id !== null) {
          setAnnouncement(`Box ${BOXES[id].num} open: ${BOXES[id].title}`)
        }
      },
      onClose: () => {
        setAnnouncement('Returned to all 7 boxes')
      },
    })
    engineRef.current = engine

    registerSelect((id) => {
      if (initialTimer !== null) {
        window.clearTimeout(initialTimer)
        initialTimer = null
      }
      engine.request(id)
    })

    initialTimer = window.setTimeout(() => {
      initialTimer = null
      engine.request(0)
    }, 500)

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        if (initialTimer !== null) {
          window.clearTimeout(initialTimer)
          initialTimer = null
        }
        engine.request(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      if (initialTimer !== null) {
        window.clearTimeout(initialTimer)
      }
      window.removeEventListener('keydown', onKeyDown)
      engine.destroy()
    }
  }, [onActive, registerSelect])

  return (
    <main
      className="stage"
      ref={stageRef}
      id="top"
      onClick={() => {
        if (activeId !== null) {
          onSelect(null)
        }
      }}
    >
      <p className="meta">
        SIDDHI&apos;S BOXES · <b>7 BOXES OF BOLD IDEAS</b> · 2026
      </p>

      <div className="backdrop" aria-hidden="true">
        PORTFOLIO
      </div>

      {BOXES.map((box) => (
        <BoxCuboid
          key={box.id}
          def={box}
          active={activeId === box.id}
          open={openId === box.id}
          onSelect={onSelect}
        >
          <BoxSectionContent
            def={box}
            open={openId === box.id}
            onClose={() => onSelect(null)}
          />
        </BoxCuboid>
      ))}

      <ClawAssembly />

      <div className="pick-pill" aria-hidden="true">
        PICK A BOX ↓
      </div>

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </main>
  )
}
