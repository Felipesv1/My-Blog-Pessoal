import React from "react";

export function BrandIcon({ id, size = 24 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true",
    focusable: "false",
  };

  switch (id) {
    case "react":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "typescript":
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
          <path d="M7.5 11.2h5.2v1.6h-1.8v6.2H9.3v-6.2H7.5v-1.6Zm6.8 6.4c.5.4 1.3.7 2.2.7 1.3 0 2.1-.6 2.1-1.6 0-.9-.6-1.3-1.8-1.6l-.8-.2c-1-.3-1.6-.8-1.6-1.9 0-1.3 1.1-2.2 2.7-2.2 1 0 1.8.3 2.4.7l-.7 1.3c-.4-.3-1-.5-1.6-.5-.8 0-1.2.3-1.2.8 0 .5.4.8 1.2 1l.9.2c1.4.4 2.2 1.1 2.2 2.4 0 1.7-1.4 2.8-3.6 2.8-1.3 0-2.4-.4-3-.9l.7-1.4Z" fill="#fff" />
        </svg>
      );
    case "javascript":
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path d="M12.2 16.9c0 1.6-.9 2.4-2.4 2.4-1.2 0-2-.5-2.5-1.3l1.3-.8c.2.4.5.7 1 .7.5 0 .8-.2.8-1v-5.7h1.8v5.7Zm2.2.2c.4.6 1 1 2 1 .8 0 1.3-.3 1.3-.8 0-.5-.4-.7-1.3-1l-.7-.3c-1.4-.5-2.2-1.2-2.2-2.5 0-1.4 1.1-2.4 2.8-2.4 1.2 0 2.1.4 2.7 1.3l-1.3.8c-.3-.5-.7-.7-1.3-.7-.6 0-1 .3-1 .7 0 .5.4.7 1.2 1l.7.3c1.6.6 2.4 1.3 2.4 2.6 0 1.6-1.3 2.6-3.2 2.6-1.6 0-2.7-.6-3.3-1.7l1.4-.9Z" fill="#111" />
        </svg>
      );
    case "html5":
      return (
        <svg {...props}>
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.5v15l5.1-1.4L18.3 4.5H12Z" fill="#EF652A" />
          <path d="M8 8.2h8l-.2 2H10.2l.2 2h5.2l-.5 4.8L12 18l-3.1-.9-.2-2.2h2l.1 1 1.2.3 1.2-.3.2-1.8H8.6L8 8.2Z" fill="#fff" />
        </svg>
      );
    case "css3":
      return (
        <svg {...props}>
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.5v15l5.1-1.4L18.3 4.5H12Z" fill="#33A9DC" />
          <path d="M8.2 8.2h7.6l-.2 2H11l.2 1.8h4.2l-.5 4.8L12 18l-2.9-.9-.2-2.1h1.9l.1.9 1.1.3 1.1-.3.2-1.9H9.2l-.2-1.8h4.4l.1-1.9H8.4l-.2-2.1Z" fill="#fff" />
        </svg>
      );
    case "c":
      return (
        <svg {...props}>
          <path d="M12 2 20.7 7v10L12 22 3.3 17V7L12 2Z" fill="#659AD2" />
          <path d="M12 2 20.7 7v10L12 22V2Z" fill="#00599C" opacity="0.55" />
          <path d="M15.8 9.8a4.5 4.5 0 1 0 0 4.4l-1.8-1a2.4 2.4 0 1 1 0-2.4l1.8-1Z" fill="#fff" />
        </svg>
      );
    case "github":
      return (
        <svg {...props} fill="currentColor">
          <path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...props} fill="currentColor">
          <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 17.34v-7.03H6v7.03h2.34ZM7.17 9.35a1.36 1.36 0 1 0 0-2.72 1.36 1.36 0 0 0 0 2.72Zm10.17 7.99v-3.86c0-2.07-1.1-3.03-2.58-3.03-1.19 0-1.72.65-2.02 1.11v-.95h-2.34c.03.63 0 6.73 0 6.73h2.34v-3.76c0-.2.01-.4.07-.55.16-.4.52-.82 1.13-.82.8 0 1.12.61 1.12 1.51v3.62h2.28Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "email":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case "ai":
      return (
        <svg {...props} stroke="#C084FC" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.7 4.7L18.5 9.5l-4.8 1.8L12 16l-1.7-4.7L5.5 9.5l4.8-1.8L12 3Z" fill="rgba(192,132,252,0.18)" />
          <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" fill="#F5B942" stroke="#F5B942" />
        </svg>
      );
    case "backend":
      return (
        <svg {...props} stroke="#34D399" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="6" rx="2" />
          <rect x="3" y="14" width="18" height="6" rx="2" />
          <circle cx="7" cy="7" r="0.8" fill="#34D399" />
          <circle cx="7" cy="17" r="0.8" fill="#34D399" />
        </svg>
      );
    case "power":
      return (
        <svg {...props} stroke="#F5B942" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="rgba(245,185,66,0.18)" />
        </svg>
      );
    case "devops":
      return (
        <svg {...props} stroke="#38BDF8" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8 7.5 11 15.5M16 7.5 13 15.5M8.5 6h7" />
        </svg>
      );
    default:
      return null;
  }
}

export function HobbyIcon({ id, size = 22 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
  };
  switch (id) {
    case "bass":
      return (
        <svg {...props}>
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      );
    case "chess":
      return (
        <svg {...props}>
          <path d="M8 16h8l1 5H7l1-5Z" />
          <path d="M9 16c0-3 1.5-5 1.5-7a3 3 0 1 1 3 0c0 2 1.5 4 1.5 7" />
          <path d="M9.5 6h5" />
        </svg>
      );
    case "football":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="12,7 16,10 14.5,15 9.5,15 8,10" />
          <path d="M12 3v4M20.5 9.2 16 10M17.3 19.3 14.5 15M6.7 19.3 9.5 15M3.5 9.2 8 10" />
        </svg>
      );
    case "basketball":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3v18M5.6 5.6c3.8 3.6 3.8 9.2 0 12.8M18.4 5.6c-3.8 3.6-3.8 9.2 0 12.8" />
        </svg>
      );
    case "volleyball":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a11 11 0 0 1 8.5 7.5M3.5 10.5A11 11 0 0 1 12 21M6 18.5a11 11 0 0 1 11-11" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}

export function UiIcon({ name, size = 18 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.9",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
  };
  switch (name) {
    case "sun":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      );
    case "moon":
      return (
        <svg {...props}>
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
        </svg>
      );
    case "arrow-up-right":
      return (
        <svg {...props}>
          <path d="M7 17 17 7M7 7h10v10" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg {...props}>
          <path d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      );
    case "code":
      return (
        <svg {...props}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      );
    case "close":
      return (
        <svg {...props}>
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      );
    case "menu":
      return (
        <svg {...props}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "spark":
      return (
        <svg {...props}>
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        </svg>
      );
    case "map-pin":
      return (
        <svg {...props}>
          <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      );
    default:
      return null;
  }
}
