import { Logo } from "../logo";
import { HomeLink } from "./home-link.client";

interface BrandProps {
  readonly name: string;
  readonly href: string;
  readonly label: string;
}

/** The mark and the product's name, which lead to the page's first screen. */
export function Brand({ name, href, label }: BrandProps) {
  return (
    <HomeLink href={href} label={label}>
      <Logo />
      <span>{name}</span>
    </HomeLink>
  );
}
