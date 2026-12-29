import { BrandMark } from "@/components/site/marks";
import type { Content } from "@/content";

import styles from "./screen.module.css";

/** Average days, month by month, against a straight plan from 30 to 10. An example, like every figure on this screen. */
const ACTUAL = [30, 29, 26, 21, 17];
const FROM = 30;
const TO = 10;
const STATES = ["done", "done", "done", "done", "doing", "todo"] as const;
const OWNERS = ["SA", "OK", "LM", "FN", "YH", "RB"];

const WIDE = 620;
const TALL = 290;
const EDGE = { start: 34, end: 34, top: 30, foot: 34 };

function Trend({ screen, rtl }: { readonly screen: Content["screen"]; readonly rtl: boolean }) {
  const last = screen.months.length - 1;
  const x = (month: number) => {
    const along = EDGE.start + (month / last) * (WIDE - EDGE.start - EDGE.end);
    return rtl ? WIDE - along : along;
  };
  const y = (days: number) => TALL - EDGE.foot - (days / 34) * (TALL - EDGE.foot - EDGE.top);
  const line = ACTUAL.map((days, i) => `${x(i)},${y(days)}`).join(" ");
  const now = ACTUAL.length - 1;
  return (
    <svg className={styles.trend} viewBox={`0 0 ${WIDE} ${TALL}`} aria-hidden>
      {[10, 20, 30].map((days) => (
        <line key={days} className={styles.rule} x1={EDGE.start} x2={WIDE - EDGE.end} y1={y(days)} y2={y(days)} />
      ))}
      <polygon className={styles.fill} points={`${x(0)},${y(0)} ${line} ${x(now)},${y(0)}`} />
      <line className={styles.plan} x1={x(0)} y1={y(FROM)} x2={x(last)} y2={y(TO)} />
      <polyline className={styles.actual} points={line} pathLength={1} />
      {ACTUAL.map((days, i) => (
        <circle key={i} className={styles.dot} cx={x(i)} cy={y(days)} r={i === now ? 5 : 3.5} />
      ))}
      <text className={styles.figure} x={x(0)} y={y(FROM) - 11}>
        {FROM}
      </text>
      <text className={styles.figure} x={x(now)} y={y(ACTUAL[now]!) + 22}>
        {ACTUAL[now]}
      </text>
      <circle className={styles.aim} cx={x(last)} cy={y(TO)} r={5} />
      <text className={styles.figure} x={x(last)} y={y(TO) - 11}>
        {TO}
      </text>
      {screen.months.map((month, i) => (
        <text key={month} className={styles.month} x={x(i)} y={TALL - 8}>
          {month}
        </text>
      ))}
    </svg>
  );
}

/** The product, drawn with its own tokens and menu names: the page of one goal. One picture to a screen reader. */
export function Screen({ content, rtl }: { readonly content: Content; readonly rtl: boolean }) {
  const { screen, goal } = content;
  const figures = [
    { name: screen.start, value: FROM },
    { name: screen.now, value: ACTUAL.at(-1)! },
    { name: screen.target, value: TO },
  ];
  return (
    <div className={styles.screen} role="img" aria-label={screen.label}>
      <div className={styles.bar} aria-hidden>
        <BrandMark size={22} />
        <span className={styles.search}>{screen.search}</span>
        <span className={styles.create}>{screen.create}</span>
        <span className={styles.person}>SA</span>
      </div>
      <div className={styles.body} aria-hidden>
        <div className={styles.menu}>
          <p className={styles.hub}>
            <span>{screen.hub.charAt(0)}</span>
            {screen.hub}
          </p>
          {screen.areas.map((area, i) => (
            <div key={area}>
              <p className={styles.area} data-open={i === 0 || undefined}>
                {area}
              </p>
              {i === 0
                ? screen.menu.map((name) => (
                    <p key={name} className={styles.item} data-current={name === screen.current || undefined}>
                      {name}
                    </p>
                  ))
                : null}
            </div>
          ))}
        </div>
        <div className={styles.page}>
          <div className={styles.head}>
            <p className={styles.trail}>
              {screen.hub} / {screen.current}
            </p>
            <p className={styles.title}>
              {goal.title}
              <span className={styles.lozenge} data-state="done">
                {screen.status}
              </span>
            </p>
            <p className={styles.facts}>
              <span>
                {screen.owner} <b>{screen.ownerName}</b>
              </span>
              <span>
                {screen.due} <b>{screen.dueDate}</b>
              </span>
            </p>
          </div>
          <div className={styles.panel}>
            <p className={styles.panelTitle}>{screen.measure}</p>
            <div className={styles.figures}>
              {figures.map((figure, i) => (
                <p key={figure.name} data-main={i === 1 || undefined}>
                  <span>{figure.name}</span>
                  <b>{figure.value}</b>
                </p>
              ))}
              <p className={styles.legend}>
                <span data-key="actual">{screen.actual}</span>
                <span data-key="plan">{screen.plan}</span>
              </p>
            </div>
            <Trend screen={screen} rtl={rtl} />
          </div>
          <div className={styles.panel}>
            <p className={styles.panelTitle}>
              {screen.work}
              <span>{screen.done}</span>
            </p>
            <div className={styles.progress}>
              <span />
            </div>
            {goal.work.map((name, i) => (
              <p key={name} className={styles.row}>
                <span className={styles.code}>PRM-{i + 1}</span>
                <span className={styles.name}>{name}</span>
                <span className={styles.lozenge} data-state={STATES[i]}>
                  {screen.states[STATES[i]!]}
                </span>
                <span className={styles.person}>{OWNERS[i]}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
