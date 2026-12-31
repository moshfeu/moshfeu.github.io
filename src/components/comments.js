import React, { useEffect, useRef } from "react"
import { useDarkMode } from "../hooks/useDarkMode"
import { isDarkMode } from "../utils/colorMode"
import { REPO } from "../utils/commentsThread"

// https://utteranc.es - each post's comments live in a GitHub issue.
// Needs the utterances app installed on the repo.
const ORIGIN = "https://utteranc.es"

const themeName = dark => (dark ? "github-dark" : "github-light")

const Comments = () => {
  const container = useRef(null)
  const dark = useDarkMode()

  useEffect(() => {
    const node = container.current
    const script = document.createElement("script")
    Object.entries({
      src: `${ORIGIN}/client.js`,
      repo: REPO,
      "issue-term": "pathname",
      theme: themeName(isDarkMode()),
      crossorigin: "anonymous",
      async: "",
    }).forEach(([name, value]) => script.setAttribute(name, value))
    node.appendChild(script)
    return () => {
      node.innerHTML = ""
    }
  }, [])

  useEffect(() => {
    const sendTheme = () =>
      container.current
        .querySelector("iframe")
        ?.contentWindow.postMessage(
          { type: "set-theme", theme: themeName(dark) },
          ORIGIN
        )
    // The widget posts a message once it is ready, so a theme change that
    // happened while it was loading is not lost.
    const onMessage = e => e.origin === ORIGIN && sendTheme()
    sendTheme()
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [dark])

  return <section aria-label="Comments" ref={container} />
}

export default Comments
