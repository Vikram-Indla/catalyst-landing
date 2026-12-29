import { CommandCentre } from "./command-centre";
import type { WindowContent } from "./content";
import styles from "./index.module.css";
import { SideMenu } from "./side-menu";
import { WindowBar } from "./window-bar";

interface ProductWindowProps {
  readonly content: WindowContent;
}

/** The product, drawn with its own tokens and menu names and open on its Command Centre. It is one picture to a screen reader. */
export function ProductWindow({ content }: ProductWindowProps) {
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
        <CommandCentre content={content} />
      </div>
    </div>
  );
}
