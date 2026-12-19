const icons = {
  flower: 'M6 1h4v2h3v3h2v4h-2v3h-3v2H6v-2H3v-3H1V6h2V3h3z M6 6v4h4V6z',
  sword: 'M11 1h4v4h-2v2h-2v2H9v2h2v2H9v-2H7v2H5v2H1v-4h2V9h2V7H3V5h2v2h2V5h2V3h2z',
  star: 'M7 0h2v5h2v2h5v2h-5v2H9v5H7v-5H5V9H0V7h5V5h2z',
  book: 'M2 1h12v2H4v10h10v2H2z M6 5h8v2H6z M6 9h6v2H6z',
  heart: 'M1 3h5v2h4V3h5v2h1v5h-2v2h-2v2h-2v2H6v-2H4v-2H2v-2H0V5h1z',
  cube: 'M2 2h12v2h2v10h-2v2H2v-2H0V4h2z M2 5v2h5v7h2V7h5V5H9V3H7v2z',
  code: 'M4 4h2v2H4v2H2v1h2v2h2v2H4v-2H2V9H0V8h2V6h2z M10 4h2v2h2v2h2v1h-2v2h-2v2h-2v-2h2V9h2V8h-2V6h-2z',
  game: 'M3 3h10v2h2v2h1v6h-4v-2H4v2H0V7h1V5h2z M4 5v2H2v2h2v2h2V9h2V7H6V5z M10 6v2h2V6z M12 8v2h2V8z',
  bowl: 'M5 1h1v4H5z M9 0h1v5H9z M0 6h16v2h-1v2h-1v2h-2v2H4v-2H2v-2H1V8H0z',
  arrow: 'M5 2h2v2h2v2h2v2h2v1h-2v2H9v2H7v2H5z',
}

export type IconName = keyof typeof icons

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" className="shrink-0" fill="currentColor" fillRule="evenodd" shapeRendering="crispEdges"><path d={icons[name]} /></svg>
}
