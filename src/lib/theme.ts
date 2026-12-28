export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme-override";

// Light from 07:00 to 18:59 local time, dark for the rest of the day.
export const LIGHT_START_HOUR = 7;
export const DARK_START_HOUR = 19;

export function getTimeBasedTheme(date: Date = new Date()): Theme {
  const hour = date.getHours();
  return hour >= LIGHT_START_HOUR && hour < DARK_START_HOUR
    ? "light"
    : "dark";
}

// Injected before first paint so the page never flashes the wrong theme.
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});var t=s==="light"||s==="dark"?s:(function(){var h=new Date().getHours();return h>=${LIGHT_START_HOUR}&&h<${DARK_START_HOUR}?"light":"dark"})();document.documentElement.dataset.theme=t;requestAnimationFrame(function(){requestAnimationFrame(function(){document.documentElement.classList.add("theme-ready");});});}catch(e){document.documentElement.dataset.theme="dark";}})();`;
