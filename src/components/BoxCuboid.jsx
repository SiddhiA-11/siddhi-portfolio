import { SmileySticker, TopSticker } from './Stickers'

function DoorFrontArt({ def, half }) {
  const maxChars = Math.max(def.label[0].length, def.label[1].length)
  const fontScale = Math.min(0.3, 0.9 / (maxChars * 0.64))

  return (
    <div className={`front-art ${half}`} style={{ '--fs': fontScale }}>
      {half === 'left' && (
        <p className="tagline">
          A BOX OF IDEAS
          <br />
          &amp; SOME SERIOUS FUN
        </p>
      )}
      <div className="label" aria-hidden="true">
        <span>{def.label[0]}</span>
        <span>{def.label[1]}</span>
      </div>
      {half === 'right' && (
        <>
          <SmileySticker
            className="sticker-face"
            fill={def.tone === 'orange' ? '#ffa6d0' : '#9fe8c4'}
          />
          <span className="serial">No.{def.num}</span>
        </>
      )}
    </div>
  )
}

function BoxDoors({ def }) {
  return (
    <>
      {['left', 'right'].map((half) => (
        <div key={half} className={`door door-${half}`}>
          <div className="door-out face-mat">
            <DoorFrontArt def={def} half={half} />
          </div>
          <div className="door-in kraft" />
        </div>
      ))}
    </>
  )
}

function BoxInterior({ children }) {
  return (
    <>
      <div className="face wall wall-left kraft" />
      <div className="face wall wall-right kraft" />
      <div className="face wall wall-top kraft" />
      <div className="face wall wall-bottom kraft" />
      <div
        className="face wall wall-back kraft"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="interior-scroll" data-content="true">
          {children}
        </div>
      </div>
    </>
  )
}

/**
 * CSS 3D cardboard box cuboid with hinged doors, stamped sides, taped top,
 * interior kraft walls, and accessible trigger button.
 */
export function BoxCuboid({ def, active, open, onSelect, children }) {
  return (
    <div
      className={`box-pos tone-${def.tone}${active ? ' is-active' : ''}${
        open ? ' is-open' : ''
      }`}
      data-box={def.id}
      onClick={(e) => {
        if (!active) {
          e.stopPropagation()
          onSelect(def.id)
        }
      }}
    >
      <div className="box-shadow" />
      <div className="lift">
        <div className="cuboid">
          <div className="face face-back face-mat side-mat" />
          <div className="face face-left face-mat side-mat">
            <span className="stamp">Siddhi.</span>
          </div>
          <div className="face face-right face-mat side-mat">
            <span className="stamp">Siddhi.</span>
          </div>
          <div className="face face-top face-mat">
            <div className="tape" />
            {[0, 1, 2, 3, 4].map((slot) => (
              <span key={slot} className={`top-sticker ts${slot}`}>
                <TopSticker kind={slot + def.id} />
              </span>
            ))}
          </div>
          <div className="face face-bottom kraft" />

          <BoxInterior>{children}</BoxInterior>
          <BoxDoors def={def} />
        </div>
      </div>

      <button
        type="button"
        className="box-hit"
        tabIndex={active ? -1 : 0}
        aria-label={`Box ${def.num}: ${def.label[0]}${def.label[1]}. ${def.title}. Press to pick up with the claw.`}
        aria-expanded={open}
        aria-current={active ? 'true' : undefined}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(def.id)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            e.stopPropagation()
            onSelect(def.id)
          }
        }}
      />
    </div>
  )
}
