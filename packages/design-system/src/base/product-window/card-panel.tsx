import type { MapCardContent } from "./content";
import { KindLabel, StatusLine } from "./map-card";
import styles from "./panel.module.css";
import { ScreenIcon } from "./screen-icon";

interface CardPanelProps {
  readonly card: MapCardContent;
  readonly behind: string;
}

/** What is behind a card: its figure, what it means, and the work it leads to. */
export function CardPanel({ card, behind }: CardPanelProps) {
  const { name, figure, unit, text, links } = card;
  return (
    <div className={styles.root}>
      <KindLabel card={card} />
      <p className={styles.name}>{name}</p>
      <StatusLine card={card} />
      <div className={styles.group}>
        <p>
          <strong className={styles.number}>{figure}</strong> {unit}
        </p>
        <p>{text}</p>
      </div>
      <div className={styles.group}>
        <p className={styles.behind}>{behind}</p>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.name} className={styles.link}>
              <ScreenIcon name={link.icon} size="small" />
              <span>
                <strong className={styles.linkName}>{link.name}</strong>
                {link.note}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
