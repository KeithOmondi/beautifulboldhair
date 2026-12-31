/** True only in the demo build (VITE_DEMO=true). The real site never shows any of the demo's extras. */
export const DEMO = import.meta.env.VITE_DEMO === "true";
