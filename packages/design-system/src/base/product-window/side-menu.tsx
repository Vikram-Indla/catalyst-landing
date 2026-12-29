import { Icon } from "../icon";
import type { IconName } from "../icon/glyphs";
import type { WindowContent } from "./content";
import styles from "./index.module.css";

const icons: readonly IconName[] = ["dashboard", "timeline", "shapes", "objective", "feedback"];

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
        <span className={styles.tile} />
        {hub}
      </p>
      {areas.map((area, place) => (
        <div key={area}>
          <p className={styles.area} data-open={place === 0}>
            {area}
          </p>
          {(place === 0 ? menu : []).map((name, index) => (
            <p key={name} className={styles.item} data-current={name === current}>
              <Icon name={icons[index] ?? "dashboard"} />
              {name}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
