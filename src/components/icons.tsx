export type IconProps = React.SVGAttributes<SVGElement>;

/** Brand marks that lucide does not ship. */
export const Icons = {
  linkedin: (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5.2 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.6 0h3.3v1.6h.05c.46-.87 1.58-1.8 3.26-1.8 3.48 0 4.12 2.3 4.12 5.27v6.43h-3.4v-5.7c0-1.36-.03-3.1-1.9-3.1-1.9 0-2.18 1.48-2.18 3v5.8H9.1V9Z" />
    </svg>
  ),
  github: (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22l-.01 3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3" />
    </svg>
  ),
  loudpin: (props: IconProps) => (
    <svg viewBox="0 0 1024 1024" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="loudpin-violet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9669F0" />
          <stop offset="1" stopColor="#7A38DE" />
        </linearGradient>
      </defs>
      <rect width="1024" height="1024" fill="#0E0D1B" />
      <path
        fill="url(#loudpin-violet)"
        fillRule="evenodd"
        d="M505 792 C470 735 284.5 620 284.5 468 A227.5 227.5 0 0 1 739.5 468 C739.5 620 554 735 519 792 C516 797 508 797 505 792 Z M420 412 a58 58 0 1 0 0 116 a58 58 0 1 0 0-116 Z M512 372 a68 68 0 1 0 0 136 a68 68 0 1 0 0-136 Z M604 412 a58 58 0 1 0 0 116 a58 58 0 1 0 0-116 Z M366 566 h292 v44 h-292 Z"
      />
    </svg>
  ),
};
