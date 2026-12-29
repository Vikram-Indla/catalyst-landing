import type { SVGProps } from "react";

/** The Catalyst mark: the product's own logo, on a rounded tile. Decorative; the name sits beside it. */
export function BrandMark({ size = 28 }: { readonly size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false">
      <rect width="24" height="24" rx="6" fill="#1868db" />
      <path
        fill="#fff"
        d="M19.7719 9.38919V4.40527H12.1536L10.9433 5.97165L9.87528 4.40527H7.24093C1.82981 10.4999 4.9863 17.0549 7.24093 19.5706H19.7719V14.5155H13.0792L11.0857 17.5771C8.00987 12.7355 9.80409 8.15508 11.0857 6.47004L13.0792 9.38919H19.7719Z"
      />
    </svg>
  );
}

/* The icons below are Catalyst-One's own, copied from packages/design-system/src/icons. */
type IconProps = SVGProps<SVGSVGElement>;
const frame = (props: IconProps) => ({ viewBox: "0 0 16 16", width: 16, height: 16, fill: "currentColor", "aria-hidden": true, focusable: false, ...props });

/** Catalyst-One icon "arrow-right". */
export const ArrowIcon = (props: IconProps) => (
  <svg {...frame(props)}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12.4393 7.24908L8.71967 3.52941L9.78033 2.46875L14.7803 7.46875C15.0732 7.76164 15.0732 8.23652 14.7803 8.52941L9.78033 13.5294L8.71967 12.4688L12.4393 8.74908L1 8.74908V7.24908L12.4393 7.24908Z" />
  </svg>
);
/** Catalyst-One icon "check-mark". */
export const CheckIcon = (props: IconProps) => (
  <svg {...frame(props)}>
    <path d="M13.959 3.97266L6.70898 12.9727C6.5675 13.1482 6.35436 13.2507 6.12891 13.252C5.90343 13.2531 5.68924 13.1526 5.5459 12.9785L2.0459 8.72852L3.2041 7.77539L6.11816 11.3135L12.791 3.03125L13.959 3.97266Z" />
  </svg>
);
/** Catalyst-One icon "theme". */
export const SunIcon = (props: IconProps) => (
  <svg {...frame(props)}>
    <path fillRule="evenodd" clipRule="evenodd" d="M8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5ZM0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8ZM7.25 3H8C10.7614 3 13 5.23858 13 8C13 10.7614 10.7614 13 8 13H7.25V3Z" />
  </svg>
);
/** Catalyst-One icon "theme". */
export const MoonIcon = (props: IconProps) => (
  <svg {...frame(props)}>
    <path fillRule="evenodd" clipRule="evenodd" d="M8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5ZM0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8ZM7.25 3H8C10.7614 3 13 5.23858 13 8C13 10.7614 10.7614 13 8 13H7.25V3Z" />
  </svg>
);
/** Catalyst-One icon "menu". */
export const MenuIcon = (props: IconProps) => (
  <svg {...frame(props)}>
    <path fillRule="evenodd" clipRule="evenodd" d="M15 3.5H1V2H15V3.5ZM15 8.75H1V7.25H15V8.75ZM15 14H1V12.5H15V14Z" />
  </svg>
);
/** Catalyst-One icon "cross". */
export const CloseIcon = (props: IconProps) => (
  <svg {...frame(props)}>
    <path d="M14.0303 3.0293L9.06055 7.99902L14.0303 12.9688L12.9697 14.0293L8 9.05957L3.03027 14.0293L1.96973 12.9688L6.93945 7.99902L1.96973 3.0293L3.03027 1.96875L8 6.93848L12.9697 1.96875L14.0303 3.0293Z" />
  </svg>
);
/** Catalyst-One icon "globe". */
export const GlobeIcon = (props: IconProps) => (
  <svg {...frame(props)}>
    <path fillRule="evenodd" clipRule="evenodd" d="M1.5428 7.25H4.26521C4.33797 5.46565 4.6684 3.83677 5.18567 2.58671C5.26662 2.39107 5.35328 2.20197 5.44572 2.02109C3.34499 2.91972 1.81358 4.89312 1.5428 7.25ZM8 0C3.58172 0 0 3.58172 0 8C0 12.4183 3.58172 16 8 16C12.4183 16 16 12.4183 16 8C16 3.58172 12.4183 0 8 0ZM8 1.5C7.84896 1.5 7.63587 1.57081 7.36838 1.84423C7.09845 2.12013 6.82083 2.55816 6.57169 3.16024C6.14028 4.20281 5.83856 5.62985 5.76656 7.25H10.2334C10.1614 5.62985 9.85972 4.20281 9.42831 3.16024C9.17917 2.55816 8.90155 2.12013 8.63162 1.84423C8.36413 1.57081 8.15104 1.5 8 1.5ZM11.7348 7.25C11.662 5.46565 11.3316 3.83677 10.8143 2.58671C10.7334 2.39107 10.6467 2.20197 10.5543 2.02109C12.655 2.91971 14.1864 4.89312 14.4572 7.25H11.7348ZM10.2334 8.75H5.76656C5.83856 10.3701 6.14028 11.7972 6.57169 12.8398C6.82083 13.4418 7.09845 13.8799 7.36838 14.1558C7.63587 14.4292 7.84896 14.5 8 14.5C8.15104 14.5 8.36413 14.4292 8.63162 14.1558C8.90155 13.8799 9.17917 13.4418 9.42831 12.8398C9.85972 11.7972 10.1614 10.3701 10.2334 8.75ZM10.5543 13.9789C10.6467 13.798 10.7334 13.6089 10.8143 13.4133C11.3316 12.1632 11.662 10.5344 11.7348 8.75H14.4572C14.1864 11.1069 12.655 13.0803 10.5543 13.9789ZM5.44572 13.9789C5.35328 13.798 5.26662 13.6089 5.18567 13.4133C4.6684 12.1632 4.33797 10.5344 4.26521 8.75H1.5428C1.81358 11.1069 3.34499 13.0803 5.44572 13.9789Z" />
  </svg>
);
/** Catalyst-One icon "status-warning". */
export const AlertIcon = (props: IconProps) => (
  <svg {...frame(props)}>
    <path fillRule="evenodd" clipRule="evenodd" d="M6.24185 1.16757C6.99862 -0.227731 9.00168 -0.22773 9.75845 1.16757L15.6579 12.0455C16.3806 13.3781 15.4161 14.9986 13.9001 14.9986H2.10025C0.58423 14.9986 -0.380346 13.3781 0.342437 12.0455L6.24185 1.16757ZM7.99966 10.7486C7.44768 10.7489 6.9998 11.1966 6.99966 11.7486C6.99966 12.3007 7.4476 12.7484 7.99966 12.7486C8.55195 12.7486 8.99966 12.3009 8.99966 11.7486C8.99953 11.1964 8.55187 10.7486 7.99966 10.7486ZM7.24966 4.49862V9.49862H8.74966V4.49862H7.24966Z" />
  </svg>
);
/** Catalyst-One icon "office-building". */
export const BuildingIcon = (props: IconProps) => (
  <svg {...frame(props)}>
    <path fillRule="evenodd" clipRule="evenodd" d="M2 2C2 0.895431 2.89543 0 4 0H12C13.1046 0 14 0.89543 14 2V14.5H15V16H1V14.5H2V2ZM3.5 14.5H5.5V10.75C5.5 10.3358 5.83579 10 6.25 10H9.75C10.1642 10 10.5 10.3358 10.5 10.75V14.5H12.5V2C12.5 1.72386 12.2761 1.5 12 1.5H4C3.72386 1.5 3.5 1.72386 3.5 2V14.5ZM9 14.5V11.5H7V14.5H9ZM7 4.5H5V3H7V4.5ZM11 4.5H9V3H11V4.5ZM5 6H7V7.5H5V6ZM9 6H11V7.5H9V6Z" />
  </svg>
);
/** Catalyst-One icon "person". */
export const PersonIcon = (props: IconProps) => (
  <svg {...frame(props)}>
    <path fillRule="evenodd" clipRule="evenodd" d="M8 1.5C6.61929 1.5 5.5 2.61929 5.5 4C5.5 5.38071 6.61929 6.5 8 6.5C9.38071 6.5 10.5 5.38071 10.5 4C10.5 2.61929 9.38071 1.5 8 1.5ZM4 4C4 1.79086 5.79086 0 8 0C10.2091 0 12 1.79086 12 4C12 6.20914 10.2091 8 8 8C5.79086 8 4 6.20914 4 4ZM2 13C2 10.9289 3.67893 9.25 5.75 9.25H10.25C12.3211 9.25 14 10.9289 14 13V15H12.5V13C12.5 11.7574 11.4926 10.75 10.25 10.75H5.75C4.50736 10.75 3.5 11.7574 3.5 13V15H2V13Z" />
  </svg>
);
