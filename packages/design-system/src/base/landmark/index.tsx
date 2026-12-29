import type { ReactNode } from "react";

interface LandmarkProps {
  readonly id: string;
  readonly children: ReactNode;
}

/** The page's main part, where the skip link lands. */
export function Landmark({ id, children }: LandmarkProps) {
  return (
    <main id={id} tabIndex={-1}>
      {children}
    </main>
  );
}
