import styles from "./film.module.css";

const BARS = [34, 28, 50, 42, 66, 58, 80, 90];
const LEAVES = [40, 124, 208, 292, 376, 460];
const TREE_LINKS = [
  "M250 62 C250 96 82 96 82 130",
  "M250 62 V130",
  "M250 62 C250 96 418 96 418 130",
  ...LEAVES.map((x, i) => `M${[82, 250, 418][Math.floor(i / 2)]} 164 C${[82, 250, 418][Math.floor(i / 2)]} 190 ${x} 190 ${x} 214`),
  ...LEAVES.map((x) => `M${x} 244 V292`),
];

function Dashboard() {
  return (
    <g>
      <rect className={styles.panel} x="20" y="40" width="460" height="290" rx="14" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className={styles.tile} x={40 + i * 142} y="58" width="130" height="58" rx="8" />
          <rect className={styles.soft} x={52 + i * 142} y="70" width="42" height="5" rx="2" />
          <rect className={styles.paper} x={52 + i * 142} y="82" width="60" height="10" rx="2" />
          <rect className={i === 2 ? styles.green : styles.blue} x={52 + i * 142} y="102" width={[78, 62, 96][i]} height="4" rx="2" />
        </g>
      ))}
      <rect className={styles.tile} x="40" y="130" width="272" height="182" rx="8" />
      {BARS.map((h, i) => (
        <rect key={i} className={styles.blue} x={58 + i * 30} y={296 - h * 1.5} width="17" height={h * 1.5} rx="2" />
      ))}
      <polyline className={styles.line} points={BARS.map((h, i) => `${66 + i * 30},${272 - h * 1.5 - (i % 2) * 6}`).join(" ")} />
      <rect className={styles.tile} x="326" y="130" width="134" height="182" rx="8" />
      <path className={styles.track} d="M357 248 A46 46 0 1 1 429 248" />
      <path className={styles.gauge} d="M357 248 A46 46 0 1 1 437 206" />
    </g>
  );
}

function Board() {
  return (
    <g>
      <rect className={styles.panel} x="20" y="50" width="460" height="270" rx="14" />
      {[0, 1, 2, 3].map((c) => (
        <g key={c}>
          <rect className={styles.tile} x={36 + c * 111} y="66" width="98" height="238" rx="8" />
          {[0, 1, 2].slice(0, c === 3 ? 3 : 2).map((r) => (
            <g key={r}>
              <rect className={styles.card} x={44 + c * 111} y={92 + r * 64} width="82" height="52" rx="6" />
              <rect className={c === 3 ? styles.green : styles.blue} x={50 + c * 111} y={100 + r * 64} width="4" height="36" rx="2" />
              <rect className={styles.paper} x={62 + c * 111} y={104 + r * 64} width="46" height="5" rx="2" />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

function Tree({ dial }: { readonly dial: boolean }) {
  return (
    <g>
      {TREE_LINKS.map((d) => (
        <path key={d} className={styles.line} d={d} />
      ))}
      <rect className={styles.violet} x="200" y="28" width="100" height="34" rx="8" />
      {[82, 250, 418].map((x) => (
        <rect key={x} className={styles.panel} x={x - 44} y="130" width="88" height="34" rx="8" />
      ))}
      {LEAVES.map((x) => (
        <g key={x}>
          <rect className={styles.tile} x={x - 32} y="214" width="64" height="30" rx="6" />
          <circle className={styles.gauge} cx={x} cy="310" r="15" />
        </g>
      ))}
      {dial ? <ellipse className={styles.dial} cx="250" cy="330" rx="240" ry="26" /> : null}
    </g>
  );
}

function Approval() {
  return (
    <g>
      <path className={styles.line} d="M20 300 H480" />
      {[130, 250, 370].map((x, i) => (
        <path key={x} className={i < 2 ? styles.gateDone : styles.gate} d={`M${x} 300 V90 h40 V300`} />
      ))}
      <rect className={styles.paper} x="286" y="140" width="76" height="104" rx="5" />
      <rect className={styles.blue} x="296" y="152" width="30" height="5" rx="2" />
    </g>
  );
}

function Pack() {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className={styles.paper} x={150 - i * 5} y={90 - i * 7} width="200" height="250" rx="6" opacity={0.55 + i * 0.15} />
      ))}
      <rect className={styles.panel} x="120" y="96" width="200" height="250" rx="8" />
      <rect className={styles.paper} x="142" y="124" width="90" height="8" rx="3" />
      <circle className={styles.gauge} cx="282" cy="306" r="16" />
    </g>
  );
}

function Roadmap() {
  return (
    <g>
      <rect className={styles.panel} x="20" y="60" width="460" height="250" rx="14" />
      {[
        [40, 84, 150],
        [200, 84, 180],
        [80, 140, 110],
        [200, 140, 240],
        [50, 196, 210],
        [130, 252, 160],
      ].map(([x, y, w]) => (
        <rect key={`${x}-${y}`} className={styles.blue} x={x} y={y} width={w} height="30" rx="6" />
      ))}
    </g>
  );
}

function Grid() {
  return (
    <g>
      <rect className={styles.panel} x="60" y="40" width="380" height="290" rx="14" />
      {Array.from({ length: 24 }, (_, i) => (
        <rect
          key={i}
          className={i === 9 ? styles.red : styles.green}
          x={84 + (i % 6) * 58}
          y={64 + Math.floor(i / 6) * 64}
          width="44"
          height="44"
          rx="6"
        />
      ))}
    </g>
  );
}

function List({ ticks }: { readonly ticks: boolean }) {
  return (
    <g>
      <rect className={styles.panel} x="90" y="30" width="320" height="310" rx="14" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect className={styles.tile} x="110" y={54 + i * 56} width="280" height="44" rx="8" />
          <rect className={i < 3 ? styles.green : styles.blue} x="122" y={66 + i * 56} width={ticks ? 20 : 6} height="20" rx="4" />
          <rect className={styles.paper} x="158" y={72 + i * 56} width={150 - i * 14} height="6" rx="3" />
        </g>
      ))}
    </g>
  );
}

const DRAWINGS = [
  <Dashboard key="0" />,
  <Tree key="1" dial={false} />,
  <Tree key="2" dial />,
  <Board key="3" />,
  <Roadmap key="4" />,
  <Approval key="5" />,
  <Grid key="6" />,
  <List key="7" ticks={false} />,
  <List key="8" ticks />,
  <Pack key="9" />,
];
const SIDES = [1, -1, -1, 1, -1, 1, -1, 1, -1, 1];

/**
 * Still drawings of each beat's scene. They are what the stage shows before the 3D scene loads, and all it shows
 * where WebGL is not available.
 */
export function Stills() {
  return (
    <div className={styles.stills} aria-hidden>
      {DRAWINGS.map((drawing, i) => (
        <svg key={i} className={styles.still} data-still={i} data-side={SIDES[i]} viewBox="0 0 500 370" focusable="false">
          {drawing}
        </svg>
      ))}
    </div>
  );
}
