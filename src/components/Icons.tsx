import React from "react";

type P = { className?: string; strokeWidth?: number };

function base(props: P) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: props.strokeWidth ?? 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: props.className,
    "aria-hidden": true,
  };
}

export const SearchIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="10.5" cy="10.5" r="6.2" />
    <path d="M15.3 15.3 20.5 20.5" />
  </svg>
);

export const BagIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5.5 8.5h13l-.9 11a1.8 1.8 0 0 1-1.8 1.6H8.2a1.8 1.8 0 0 1-1.8-1.6l-.9-11Z" />
    <path d="M8.8 8.2V7a3.2 3.2 0 0 1 6.4 0v1.2" />
  </svg>
);

export const PlusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5.5v13M5.5 12h13" />
  </svg>
);

export const MinusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5.5 12h13" />
  </svg>
);

export const XIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ArrowIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
  </svg>
);

export const CheckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 12.5 9.5 17.5 19.5 7" />
  </svg>
);

export const TrashIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 6.5h15M9.5 6.2V4.8a1.3 1.3 0 0 1 1.3-1.3h2.4a1.3 1.3 0 0 1 1.3 1.3v1.4M6.5 6.7l.8 12.3a1.6 1.6 0 0 0 1.6 1.5h6.2a1.6 1.6 0 0 0 1.6-1.5l.8-12.3M10 10.5v6M14 10.5v6" />
  </svg>
);

export const TruckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3v3.5h-7" />
    <circle cx="6.5" cy="17.5" r="1.8" />
    <circle cx="16.8" cy="17.5" r="1.8" />
  </svg>
);

export const FlameIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5c.6 2.8-1.4 4.4-2.8 6C7.7 11.2 7 12.7 7 14.4a5 5 0 0 0 10 0c0-2.6-1.5-4.4-2.6-6.4-.9 1-1.2 2-1 3.2-1.4-1.3-2-3.9-1.4-7.7Z" />
  </svg>
);

export const MountainIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 19 9.2 8l3.1 5.2L15 9l6 10H3Z" />
    <path d="m8 12.5 1.2 1.6 1.3-1.6" />
  </svg>
);

export const DropIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5c3.2 4 6 7 6 10.3a6 6 0 0 1-12 0C6 10.5 8.8 7.5 12 3.5Z" />
    <path d="M9.2 13.8a2.9 2.9 0 0 0 2.2 2.9" />
  </svg>
);

export const LeafIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 19c0-8 4-13 14-14 .5 10-4 14-11 14-1 0-2-.2-3 0Z" />
    <path d="M5 19c3-5 6-8 10-10" />
  </svg>
);

export const CupIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 10h12v4.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V10Z" />
    <path d="M16.5 11h1.6a2.4 2.4 0 0 1 0 4.8h-1.9" />
    <path d="M8 6.8c0-1 .8-1.2.8-2.2M11.5 6.8c0-1 .8-1.2.8-2.2" />
  </svg>
);

export const LockIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="5.5" y="10.5" width="13" height="9" rx="1.6" />
    <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    <path d="M12 14v2" />
  </svg>
);

export const CardIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="M3 10h18M6.5 14.5h4" />
  </svg>
);

export const PinIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21s-6.5-5.6-6.5-10.4a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Z" />
    <circle cx="12" cy="10.4" r="2.2" />
  </svg>
);

export const BeanIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M17.5 5.5c-4.4.8-8.6 3.8-9.8 8.2-1 3.8.8 7 3.8 7.6-1.2-2.2-1-4.6.4-7.3 1.5-2.9 3.4-5.6 5.6-8.5Z" />
    <path d="M8 19.5c4-.3 7.9-3.6 9.2-8.6.7-2.7.2-4.9-1-6" />
  </svg>
);

export const ClockIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.2" />
    <path d="M12 7.5V12l3 2.4" />
  </svg>
);

export const SpinnerIcon = (p: P) => (
  <svg {...base(p)} className={`animate-spin ${p.className ?? ""}`}>
    <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" />
  </svg>
);

/** Brand mark: bean + rising ember spark */
export const LogoMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden fill="none">
    <rect x="1" y="1" width="38" height="38" rx="10" fill="currentColor" />
    <path
      d="M26.5 8.5c-6 1.4-11.4 6-12.8 12-.9 4 .7 7.6 5 8.6-1.8-2.8-1.7-6 .3-9.5 2-3.6 4.6-7.2 7.5-11.1Z"
      fill="#c4762c"
    />
    <path
      d="M12.5 27.5c3.4-.4 6.6-3 7.8-7.2.6-2.3.3-4.2-.8-5.4"
      stroke="#f3ebdc"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);
