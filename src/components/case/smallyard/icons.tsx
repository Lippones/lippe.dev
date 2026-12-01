import type { ReactNode } from "react";

/**
 * Os ícones do próprio painel do Smallyard (traço de 1,75, sem preenchimento),
 * para as ilustrações usarem o mesmo desenho do produto.
 */
const PATHS = {
  apps: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="2" />
      <rect x="13" y="4" width="7" height="7" rx="2" />
      <rect x="4" y="13" width="7" height="7" rx="2" />
      <rect x="13" y="13" width="7" height="7" rx="2" />
    </>
  ),
  account: (
    <>
      <circle cx="12" cy="8.5" r="3.75" />
      <path d="M4.5 20c.9-3.6 3.8-5.75 7.5-5.75s6.6 2.15 7.5 5.75" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18M7 14.5h4" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  alert: (
    <>
      <path d="M12 4l9 16H3z" />
      <path d="M12 10v4.5M12 17.4v.2" />
    </>
  ),
  back: (
    <>
      <path d="M4 9h10a6 6 0 0 1 0 12H9" />
      <path d="M8 5L4 9l4 4" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type SyIconName = keyof typeof PATHS;

export function SyIcon({
  name,
  size = 16,
}: {
  name: SyIconName;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "none", display: "block" }}
    >
      {PATHS[name]}
    </svg>
  );
}
