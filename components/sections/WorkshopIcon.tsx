export default function WorkshopIcon({ name }: { name: string }) {
  switch (name) {
    case "calendar":
      return (
        <svg className="icon" viewBox="0 0 24 24">
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M3.5 9.5h17M8 3v4M16 3v4" />
        </svg>
      );
    case "group":
      return (
        <svg className="icon" viewBox="0 0 24 24">
          <circle cx="9" cy="8.5" r="3" />
          <path d="M3.5 19.5c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
          <circle cx="17" cy="9.5" r="2.2" />
          <path d="M20.5 18.5c0-2.3-1.5-4-3.7-4.4" />
        </svg>
      );
    case "gift":
      return (
        <svg className="icon" viewBox="0 0 24 24">
          <rect x="3.5" y="9" width="17" height="11" rx="1.5" />
          <path d="M3.5 13.5h17M12 9v11M12 9c-1.4-3.3-6-2.4-4.4 0M12 9c1.4-3.3 6-2.4 4.4 0" />
        </svg>
      );
    case "leaf":
      return (
        <svg className="icon" viewBox="0 0 44 44">
          <use href="#leafSingle" />
        </svg>
      );
    case "hands":
      return (
        <svg className="icon" viewBox="0 0 24 24">
          <path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V6a1.5 1.5 0 0 1 3 0v6c0 4-2.5 7-6 7s-6-2.5-7-6l-.5-2c-.4-1.6 1.6-2.4 2.3-1l1.2 2.5" />
        </svg>
      );
    case "wheel":
    default:
      return (
        <svg className="icon" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      );
  }
}
