import { useEffect, useState } from "react"

const isDark = () => document.body.classList.contains("dark-mode")

// Follows body.dark-mode, the class that owns the site's color mode.
export function useDarkMode() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const update = () => setDark(isDark())
    update()
    const observer = new MutationObserver(update)
    observer.observe(document.body, { attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  return dark
}
