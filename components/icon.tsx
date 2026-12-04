import type { CSSProperties } from "react";

const paths: Record<string, React.ReactNode> = {
  crown: (
    <>
      <path d="m3 7 4 4 5-7 5 7 4-4-2 12H5Z" />
      <path d="M6 22h12" />
    </>
  ),
  queen: (
    <>
      <path d="m5 7 3 6 4-8 4 8 3-6-2 12H7Z" />
      <path d="M7 22h10" />
      <circle cx="5" cy="5" r="1" />
      <circle cx="19" cy="5" r="1" />
    </>
  ),
  king: (
    <>
      <path d="M9 3h6m-3-3v6m-7 3 4 4 3-6 3 6 4-4-2 11H7Z" />
      <path d="M7 23h10" />
    </>
  ),
  book: (
    <>
      <path d="M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v15" />
    </>
  ),
  today: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5" />
    </>
  ),
  sources: (
    <>
      <path d="M6 3h9l4 4v14H6Z" />
      <path d="M14 3v5h5M9 12h7m-7 4h7" />
    </>
  ),
  settings: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
      <circle cx="8" cy="6" r="2" />
      <circle cx="16" cy="12" r="2" />
      <circle cx="10" cy="18" r="2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chat: <path d="M21 11a9 9 0 0 1-9 9H4l-3 2 2-7a9 9 0 1 1 18-4Z" />,
  chart: (
    <>
      <path d="M4 3v17h17M8 16v-5m5 5V7m5 9V4" />
    </>
  ),
  systems: (
    <>
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="15" width="6" height="6" rx="1" />
      <path d="M9 6h8v9M6 9v9h9" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m16 8-2 6-6 2 2-6Z" />
    </>
  ),
  castle: <path d="M4 21V6h3v3h3V6h4v3h3V6h3v15H4Zm6 0v-6h4v6" />,
  shield: (
    <>
      <path d="m12 2 8 3v6c0 5-8 10-8 10S4 16 4 11V5Z" />
      <path d="m8 11 3 3 5-6" />
    </>
  ),
};

export function Icon({
  name,
  size = 22,
  style,
}: {
  name: string;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
    >
      {paths[name] ?? paths.book}
    </svg>
  );
}
