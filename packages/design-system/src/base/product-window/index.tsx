import { CommandCentre } from "./command-centre";
import type { WindowContent } from "./content";
import styles from "./index.module.css";
import { SideMenu } from "./side-menu";
import { Tilt } from "./tilt.client";
import { WindowBar } from "./window-bar";

interface ProductWindowProps {
  readonly content: WindowContent;
}

/** The product as an object in space, drawn with its own tokens and menu and open on its strategy map, which can be used. */
export function ProductWindow({ content }: ProductWindowProps) {
  return (
    <Tilt>
      <div className={styles.root} role="group" aria-label={content.label}>
        <WindowBar search={content.search} create={content.create} person={content.person} />
        <div className={styles.body}>
          <SideMenu hub={content.hub} areas={content.areas} current={content.current} />
          <CommandCentre content={content} />
        </div>
      </div>
    </Tilt>
  );
}
