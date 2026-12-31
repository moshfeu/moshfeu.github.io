/*
 * Want to change your theme colors?
 * Try uncommenting the color overrides below
 * to go from default purple to a blue theme
 */

// The values live in styles/global.scss and follow body.dark-mode.
// theme-ui keeps its own (persisted) color mode, so every mode must use the
// same variables, otherwise text and background can disagree.
const colors = {
  text: `var(--color-text)`,
  background: `var(--color-background)`,
  primary: `var(--color-primary)`,
  secondary: `var(--color-secondary)`,
  muted: `var(--color-muted)`,
  heading: `var(--color-heading)`,
  highlight: `var(--color-highlight)`,
}

export default {
  colors: {
    ...colors,
    modes: {
      dark: colors,
    },
  },
  fonts: {
    body: "Open Sans, Roboto, system-ui, sans-serif",
  },
}
