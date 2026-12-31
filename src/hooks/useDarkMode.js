import { useEffect, useState } from "react"
import { isDarkMode } from "../utils/colorMode"


// Follows body.dark-mode, the class that owns the site's color mode.
export function useDarkMode() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const update = () => setDark(isDarkMode())
    update()
    const observer = new MutationObserver(update)
    observer.observe(document.body, { attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  return dark
}
