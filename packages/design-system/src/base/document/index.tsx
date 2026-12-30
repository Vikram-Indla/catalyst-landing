import type { ReactNode } from "react";

import { themeScript } from "./theme-script";

interface DocumentProps {
  readonly lang: string;
  readonly dir: "ltr" | "rtl";
  readonly fontClassName?: string | undefined;
  readonly children: ReactNode;
}

/** The html and body elements: language, direction, the fonts from the loader and the visitor's theme. Links inside a page glide; a new page opens at its top at once. */
export function Document({ lang, dir, fontClassName, children }: DocumentProps) {
  return (
    <html
      lang={lang}
      dir={dir}
      className={fontClassName}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <script>{themeScript}</script>
        {children}
      </body>
    </html>
  );
}
