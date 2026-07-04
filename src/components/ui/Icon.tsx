import React from 'react';

/**
 * Via Roma — inline-SVG icon set.
 * No external assets; all icons are hand-drawn paths, themeable via currentColor.
 * Icons are intentionally stylized/archaic to match the Roman aesthetic.
 */

export type IconName =
  | 'coin'
  | 'wreath'
  | 'sword'
  | 'column'
  | 'eagle'
  | 'spqr'
  | 'laurel-left'
  | 'laurel-right'
  | 'soldier'
  | 'senator'
  | 'merchant'
  | 'scholar'
  | 'scroll'
  | 'map-pin'
  | 'arrow-right'
  | 'skull'
  | 'sun';

interface IconProps {
  name: IconName;
  className?: string;
  size?: number;
  title?: string;
}

export function Icon({ name, className = '', size = 24, title }: IconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    className,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': title ? undefined : true,
    role: title ? 'img' : undefined,
  };

  switch (name) {
    // ---- Resource icons ----
    case 'coin':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 3.5v1.5M12 19v1.5M3.5 12H5M19 12h1.5" />
        </svg>
      );
    case 'wreath':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M12 21c-4.5 0-8-3-8-7 0-2 1-4 2.5-5.5" />
          <path d="M12 21c4.5 0 8-3 8-7 0-2-1-4-2.5-5.5" />
          <path d="M6.5 13.5c1 .8 2.2 1 3.3.6M5.5 9.5c1.2.5 2.4.4 3.4-.3M8.8 16c.9.6 2 .8 3.2.5" />
          <path d="M17.5 13.5c-1 .8-2.2 1-3.3.6M18.5 9.5c-1.2.5-2.4.4-3.4-.3M15.2 16c-.9.6-2 .8-3.2.5" />
        </svg>
      );
    case 'sword':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M14.5 2.5 5 16l1 1 13.5-9.5z" />
          <path d="M6 17l-2.5 4 4-2.5" />
          <path d="M14.5 2.5 19 7" />
        </svg>
      );
    case 'column':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M5 4h14" />
          <path d="M6.5 7v10M17.5 7v10M9.5 7v10M14.5 7v10" />
          <path d="M5 20h14" />
          <path d="M6.5 7h11M6.5 17h11" />
        </svg>
      );

    // ---- Roman motifs ----
    case 'eagle':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M3 12c2-1 4-1 6 0 1-2 3-3 5-3 3 0 5 2 5 5 0 2-2 4-5 4-2 0-3-1-4-2" />
          <path d="M3 12c0 2 2 4 5 4 1 0 2 0 3-1" />
          <path d="M9 12l-2 1M12 11l-1 2M15 10l-1 2" />
          <circle cx="17" cy="9" r="0.6" fill="currentColor" />
        </svg>
      );
    case 'spqr':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M5 4v16M5 4h4a2.5 2.5 0 0 1 0 5H5M9 9l4 3M5 13h4a2.5 2.5 0 0 1 0 5H5" />
          <path d="M16 4v16M16 4c3 0 4 2 4 4s-1 4-4 4" />
        </svg>
      );
    case 'laurel-left':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M20 4c0 8-5 13-13 15" />
          <path d="M16 6c-1 4-4 7-8 8M18 9c-1 3-3 5-6 6M14 11c-.5 2-2 3.5-4 4" />
        </svg>
      );
    case 'laurel-right':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M4 4c0 8 5 13 13 15" />
          <path d="M8 6c1 4 4 7 8 8M6 9c1 3 3 5 6 6M10 11c.5 2 2 3.5 4 4" />
        </svg>
      );

    // ---- Persona icons ----
    case 'soldier':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M4 8a8 3 0 0 1 16 0v3a8 3 0 0 1-16 0z" />
          <path d="M4 8v9a8 3 0 0 0 16 0V8" />
          <path d="M12 5V2M9.5 3.5 12 5l2.5-1.5" />
          <circle cx="12" cy="11" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'senator':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M12 3 4 7l8 4 8-4z" />
          <path d="M6 9v6c0 1.5 2.7 3 6 3s6-1.5 6-3V9" />
          <path d="M20 7v5" />
        </svg>
      );
    case 'merchant':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M4 9h16l-1 11H5z" />
          <path d="M9 9a3 3 0 0 1 6 0" />
          <path d="M8 13l2 2 4-4" />
        </svg>
      );
    case 'scholar':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M4 6c3-1 6-1 8 1 2-2 5-2 8-1v11c-3-1-6-1-8 1-2-2-5-2-8-1z" />
          <path d="M12 7v12" />
        </svg>
      );

    // ---- UI icons ----
    case 'scroll':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M6 4h10a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2z" />
          <path d="M6 4a2 2 0 0 0-2 2v2h2" />
          <path d="M9 9h6M9 12h6M9 15h4" />
        </svg>
      );
    case 'map-pin':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case 'skull':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <path d="M12 3a8 8 0 0 0-8 8c0 3 2 4.5 2 6.5V20a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-2.5c0-2 2-3.5 2-6.5a8 8 0 0 0-8-8z" />
          <circle cx="9" cy="11" r="1.4" fill="currentColor" />
          <circle cx="15" cy="11" r="1.4" fill="currentColor" />
          <path d="M10 17h4M11 17v3M13 17v3" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...common}>
          {title && <title>{title}</title>}
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5 4 4M20 20l-1-1M5 19l-1 1M20 4l-1 1" />
        </svg>
      );

    default:
      return null;
  }
}

/** Convenience mapping from a resource key to its icon name. */
export const RESOURCE_ICONS = {
  wealth: 'coin' as IconName,
  influence: 'wreath' as IconName,
  might: 'sword' as IconName,
  stability: 'column' as IconName,
};
