type CircuitArtwork = {
  viewBox: string
  frameLines: string[]
  circuitLines: string[]
  nodes: { x: number; y: number; radius: number }[]
  squares: { x: number; y: number; size: number }[]
}

type CircuitMotifProps = {
  artwork: CircuitArtwork
  className: string
}

const topCorner: CircuitArtwork = {
  viewBox: '0 0 680 210',
  frameLines: [
    'M0 4H300L356 60H660',
    'M0 24H290L344 78H565',
  ],
  circuitLines: [
    'M0 108H150L194 152H352L398 108H545',
    'M0 136H112L160 184H278',
  ],
  nodes: [
    { x: 150, y: 108, radius: 5 },
    { x: 352, y: 152, radius: 5 },
  ],
  squares: [
    { x: 34, y: 164, size: 12 },
    { x: 61, y: 178, size: 7 },
    { x: 102, y: 154, size: 10 },
  ],
}

const sideRail: CircuitArtwork = {
  viewBox: '0 0 180 780',
  frameLines: [
    'M6 0V72L78 144V290L22 346V500L88 566V778',
    'M24 0V64L96 136V282L40 338V492L106 558V754',
  ],
  circuitLines: [
    'M0 200H62L100 238H170',
    'M0 436H78L116 398H176',
  ],
  nodes: [
    { x: 100, y: 238, radius: 5 },
    { x: 116, y: 398, radius: 4 },
  ],
  squares: [
    { x: 34, y: 286, size: 16 },
    { x: 61, y: 318, size: 9 },
    { x: 102, y: 368, size: 12 },
    { x: 24, y: 572, size: 10 },
    { x: 76, y: 612, size: 17 },
  ],
}

function CircuitMotif({ artwork, className }: CircuitMotifProps) {
  return (
    <svg className={`tech-motif ${className}`} viewBox={artwork.viewBox} preserveAspectRatio="xMidYMid meet">
      <g className="tech-frame-lines">
        {artwork.frameLines.map((path) => <path key={path} d={path} />)}
      </g>
      <g className="tech-circuit-lines">
        {artwork.circuitLines.map((path) => <path key={path} d={path} />)}
      </g>
      <g className="tech-nodes">
        {artwork.nodes.map(({ x, y, radius }) => <circle key={`${x}-${y}`} cx={x} cy={y} r={radius} />)}
      </g>
      <g className="tech-squares">
        {artwork.squares.map(({ x, y, size }) => <rect key={`${x}-${y}`} x={x} y={y} width={size} height={size} />)}
      </g>
    </svg>
  )
}

const railPositions = ['upper', 'middle', 'lower']

export function MangaTechBackground() {
  return (
    <div className="manga-tech-background" aria-hidden="true">
      <div className="tech-halftone">
        <div className="halftone-field halftone-field--fine" />
        <div className="halftone-field halftone-field--medium" />
        <div className="halftone-field halftone-field--diagonal" />
        <div className="halftone-field halftone-field--corner halftone-field--corner-top-left" />
        <div className="halftone-field halftone-field--corner halftone-field--corner-top-right" />
        <div className="halftone-field halftone-field--corner halftone-field--corner-bottom-left" />
        <div className="halftone-field halftone-field--corner halftone-field--corner-bottom-right" />
      </div>
      <div className="tech-diagonal-textures">
        <span className="tech-diagonal-corner tech-diagonal-corner--top-left" />
        <span className="tech-diagonal-corner tech-diagonal-corner--top-right" />
        <span className="tech-diagonal-corner tech-diagonal-corner--bottom-left" />
        <span className="tech-diagonal-corner tech-diagonal-corner--bottom-right" />
      </div>
      <div className="tech-circuits">
        <CircuitMotif artwork={topCorner} className="tech-motif--top-left" />
        <CircuitMotif artwork={topCorner} className="tech-motif--top-right" />
        {railPositions.map((position) => (
          <CircuitMotif
            key={`left-${position}`}
            artwork={sideRail}
            className={`tech-motif--side tech-motif--left tech-motif--${position}`}
          />
        ))}
        {railPositions.map((position) => (
          <CircuitMotif
            key={`right-${position}`}
            artwork={sideRail}
            className={`tech-motif--side tech-motif--right tech-motif--${position}`}
          />
        ))}
      </div>
    </div>
  )
}
