function ClawCable() {
  return (
    <svg className="claw-cable" width="120" height="10" overflow="visible">
      <path
        data-claw="cableBase"
        fill="none"
        stroke="#e85b9d"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-claw="cableA"
        fill="none"
        stroke="#ffa6d0"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        data-claw="cableB"
        fill="none"
        stroke="#e85b9d"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ClawHub() {
  return (
    <svg
      className="claw-hub"
      data-claw="hub"
      width="60"
      height="56"
      viewBox="0 0 60 56"
    >
      <defs>
        <linearGradient id="chrome" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2f3237" />
          <stop offset=".25" stopColor="#f4f5f7" />
          <stop offset=".6" stopColor="#a3a7ae" />
          <stop offset="1" stopColor="#33363b" />
        </linearGradient>
      </defs>
      <rect
        x="10"
        y="2"
        width="40"
        height="40"
        rx="6"
        fill="url(#chrome)"
        stroke="#1b1d20"
        strokeWidth="1"
      />
      <rect x="10" y="15" width="40" height="11" fill="#1d1f23" />
      <rect
        x="15"
        y="5"
        width="3"
        height="34"
        rx="1.5"
        fill="#fff"
        opacity=".7"
      />
      <rect
        x="3"
        y="40"
        width="54"
        height="13"
        rx="6"
        fill="url(#chrome)"
        stroke="#1b1d20"
        strokeWidth="1"
      />
      <rect
        x="8"
        y="43"
        width="44"
        height="2"
        rx="1"
        fill="#fff"
        opacity=".7"
      />
    </svg>
  )
}

function ClawArm({ id }) {
  return (
    <g data-claw={id}>
      <path
        fill="none"
        stroke="rgba(27,24,19,.22)"
        strokeWidth="10"
        strokeLinecap="round"
        transform="translate(3 7)"
        filter="url(#prongBlur)"
      />
      <path
        fill="none"
        stroke="url(#prongGrad)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        fill="none"
        stroke="#fff"
        strokeOpacity=".85"
        strokeWidth="1.6"
        strokeLinecap="round"
        transform="translate(-.5 -2)"
      />
    </g>
  )
}

function ClawProngs() {
  return (
    <svg
      className="claw-prongs"
      data-claw="prongs"
      width="10"
      height="10"
      overflow="visible"
    >
      <defs>
        <linearGradient id="prongGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset=".45" stopColor="#a3a7ae" />
          <stop offset="1" stopColor="#33363b" />
        </linearGradient>
        <filter id="prongBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>
      <ClawArm id="armL" />
      <ClawArm id="armR" />
    </svg>
  )
}

/**
 * Mechanical chrome claw, vertical striped rod, and procedural pink coiled cable.
 */
export function ClawAssembly() {
  return (
    <div className="claw" data-claw="root" aria-hidden="true">
      <div className="claw-rod" data-claw="rod" />
      <ClawCable />
      <ClawHub />
      <ClawProngs />
    </div>
  )
}
