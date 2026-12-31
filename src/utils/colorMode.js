// The one owner of the site's color mode: the visitor's saved choice,
// otherwise the device preference.
// Not theme-ui's storage key: that one holds modes the visitor never chose.
const STORAGE_KEY = "color-mode"
const DARK_CLASS = "dark-mode"

const systemPrefersDark = () =>
  window.matchMedia("(prefers-color-scheme: dark)")

// localStorage throws when the browser blocks site data.
const readChoice = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch (e) {
    return null
  }
}

const saveChoice = choice => {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice)
  } catch (e) {
    // The choice then lasts until the next page load.
  }
}

const apply = dark => document.body.classList.toggle(DARK_CLASS, dark)

export const isDarkMode = () => document.body.classList.contains(DARK_CLASS)

export function toggleColorMode() {
  const dark = !isDarkMode()
  apply(dark)
  saveChoice(dark ? "dark" : "light")
}

export function initColorMode() {
  const system = systemPrefersDark()
  const choice = readChoice()
  apply(choice ? choice === "dark" : system.matches)
  system.addEventListener("change", e => {
    if (!readChoice()) apply(e.matches)
  })
}
