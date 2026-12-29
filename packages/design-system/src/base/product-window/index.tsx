import type { WindowContent } from "./content";
import { GoalPage } from "./goal-page";
import styles from "./index.module.css";
import { SideMenu } from "./side-menu";
import { WindowBar } from "./window-bar";

interface ProductWindowProps {
  readonly content: WindowContent;
  readonly dir: "ltr" | "rtl";
}

/** The product, drawn with its own tokens and menu names and open on one goal. It is one picture to a screen reader. */
export function ProductWindow({ content, dir }: ProductWindowProps) {
  return (
    <div className={styles.root} role="img" aria-label={content.label}>
      <WindowBar search={content.search} create={content.create} person={content.person} />
      <div className={styles.body} aria-hidden="true">
        <SideMenu
          hub={content.hub}
          areas={content.areas}
          menu={content.menu}
          current={content.current}
        />
        <GoalPage content={content} dir={dir} />
      </div>
    </div>
  );
}
