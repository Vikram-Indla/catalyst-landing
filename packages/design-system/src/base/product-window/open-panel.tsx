import { type ReactNode, useEffect } from "react";

import { IconButton } from "../icon-button";
import styles from "./map.module.css";

interface OpenPanelProps {
  readonly close: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

/** The side panel that a card opens over the map; its button or the Escape key closes it. */
export function OpenPanel({ close, onClose, children }: OpenPanelProps) {
  useEffect(() => {
    const listen = ({ key }: KeyboardEvent) => {
      if (key === "Escape") onClose();
    };
    document.addEventListener("keydown", listen);
    return () => {
      document.removeEventListener("keydown", listen);
    };
  }, [onClose]);
  return (
    <div className={styles.panel}>
      {children}
      <span className={styles.close}>
        <IconButton icon="cross" label={close} onPress={onClose} />
      </span>
    </div>
  );
}
