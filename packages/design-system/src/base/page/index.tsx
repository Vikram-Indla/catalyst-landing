import type { ReactNode } from "react";

interface PageProps {
  readonly children: ReactNode;
}

/**
 * The whole page as one box. Next.js brings every top-level element of a new page into view, the last one first, so
 * without this box a page with a fixed bar would open at its foot.
 */
export function Page({ children }: PageProps) {
  return <div>{children}</div>;
}
