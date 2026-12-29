import type { Ref } from "react";

import { Icon } from "../icon";
import styles from "./index.module.css";

interface NoticeProps {
  readonly ref?: Ref<HTMLDivElement> | undefined;
  readonly tone: "danger" | "warning";
  readonly title?: string | undefined;
  readonly children: string;
}

/** What became of the whole form, said once and read out: an alert for a failure, a status for a remark. */
export function Notice({ ref, tone, title, children }: NoticeProps) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role={tone === "danger" ? "alert" : "status"}
      className={styles.root}
      data-tone={tone}
    >
      <Icon name="status-warning" />
      <span>
        {title === undefined ? null : <span className={styles.title}>{title}</span>}
        {children}
      </span>
    </div>
  );
}
