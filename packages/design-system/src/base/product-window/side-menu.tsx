import { useId } from "react";

import type { WindowContent } from "./content";
import styles from "./menu.module.css";
import { ScreenIcon } from "./screen-icon";

type SideMenuProps = Pick<WindowContent, "hub" | "areas" | "current">;

/** The hub's menu as the product has it: one area open at a time, and a line that leads to the page it is on. */
export function SideMenu({ hub, areas, current }: SideMenuProps) {
  const group = useId();
  return (
    <div className={styles.root}>
      <p className={styles.hub}>
        <span className={styles.tile} />
        {hub}
      </p>
      {areas.map(({ name, pages }) => {
        const isHere = pages.some((page) => page.name === current);
        return (
          <details key={name} name={group} open={isHere}>
            <summary className={styles.area} data-here={isHere}>
              {name}
              <ScreenIcon name="chevron-down" size="small" />
            </summary>
            <ul className={styles.pages}>
              {pages.map((page) => (
                <li key={page.name} className={styles.page} data-current={page.name === current}>
                  <ScreenIcon name={page.icon} />
                  {page.name}
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}
