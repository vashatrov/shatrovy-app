export const DESKTOP_LAYOUT = '(min-width: 900px) and (hover: hover) and (pointer: fine)'
export const desktopLayout = () => window.matchMedia(DESKTOP_LAYOUT).matches
