const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
const arabicSigns: Readonly<Record<string, string>> = { ".": "٫", ",": "٬", "%": "٪" };
const figure = /(\d+[A-Za-z]\w*|[A-Za-z][\w.+-]*(?: \d+)?)|\d+(?:[.,]\d+)*%?|%/g;

/**
 * A text with its figures in the digits and signs of its language: in Arabic 1,250.5% reads ١٬٢٥٠٫٥٪. Every number the
 * page shows passes through here. A name in Latin letters, such as a file's, keeps its own figures.
 */
export function figuresIn(locale: string, text: string): string {
  if (locale !== "ar") return text;
  return text.replace(figure, (found: string, name: string | undefined) =>
    name === undefined
      ? found.replace(/[\d.,%]/g, (sign) => arabicSigns[sign] ?? arabicDigits.charAt(Number(sign)))
      : found,
  );
}
