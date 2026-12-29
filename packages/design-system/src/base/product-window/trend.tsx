import type { TrendContent } from "./content";
import styles from "./index.module.css";
import { type Dot, plotOf, tall, wide } from "./plot";

interface TrendProps {
  readonly trend: TrendContent;
  readonly dir: "ltr" | "rtl";
}

interface FigureProps {
  readonly dot: Dot | undefined;
  readonly shift: number;
}

function Figure({ dot, shift }: FigureProps) {
  return dot === undefined ? null : (
    <text className={styles.figureText} x={dot.x} y={dot.y + shift}>
      {dot.value}
    </text>
  );
}

/** The measure month by month: what happened as a line, the plan as a dashed one, and the target at its end. */
export function Trend({ trend, dir }: TrendProps) {
  const { dots, line, area, aim, rules, months } = plotOf(trend, dir);
  const first = dots[0];
  const now = dots.at(-1);
  return (
    <svg className={styles.trend} viewBox={`0 0 ${wide} ${tall}`} aria-hidden="true">
      {rules.map(({ value, y, from, to }) => (
        <line key={value} className={styles.rule} x1={from} x2={to} y1={y} y2={y} />
      ))}
      <polygon className={styles.fill} points={area} />
      <line className={styles.plan} x1={first?.x} y1={first?.y} x2={aim.x} y2={aim.y} />
      <polyline className={styles.actual} points={line} pathLength={1} />
      {dots.map((dot) => (
        <circle
          key={dot.x}
          className={styles.dot}
          cx={dot.x}
          cy={dot.y}
          r={dot === now ? 5 : 3.5}
        />
      ))}
      <circle className={styles.aim} cx={aim.x} cy={aim.y} r={5} />
      <Figure dot={first} shift={-11} />
      <Figure dot={now} shift={22} />
      <Figure dot={aim} shift={-11} />
      {months.map(({ name, x, y }) => (
        <text key={name} className={styles.month} x={x} y={y}>
          {name}
        </text>
      ))}
    </svg>
  );
}
