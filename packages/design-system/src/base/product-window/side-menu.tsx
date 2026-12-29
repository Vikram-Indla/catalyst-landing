import type { WindowContent } from "./content";
import styles from "./index.module.css";

/** The hub's areas, the first one open. */
export function SideMenu({
  hub,
  areas,
  menu,
  current,
}: Pick<WindowContent, "hub" | "areas" | "menu" | "current">) {
  return (
    <div className={styles.menu}>
      <p className={styles.hub}>
        <span className={styles.tile}>{hub.charAt(0)}</span>
        {hub}
      </p>
      {areas.map((area, index) => (
        <div key={area}>
          <p className={styles.area} data-open={index === 0}>
            {area}
          </p>
          {(index === 0 ? menu : []).map((name) => (
            <p key={name} className={styles.item} data-current={name === current}>
              {name}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
