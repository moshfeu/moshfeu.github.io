// Thanks to https://mdawar.dev/blog/mdx-open-links-in-new-page
import React from "react"
import { Link as GatsbyLink, withPrefix } from "gatsby"
import { OutboundLink } from "gatsby-plugin-google-gtag"
import * as Styles from "./link.module.scss"

// Generated links (e.g. to full-size images) already include the path prefix,
// and GatsbyLink would add it a second time.
const isAlreadyPrefixed = href => {
  const root = withPrefix("/")
  return root !== "/" && href.startsWith(root)
}

export default function Link({ children, href }) {
  if (isAlreadyPrefixed(href)) {
    return (
      <a className={Styles.link} href={href}>
        {children}
      </a>
    )
  }

  if (href.startsWith("/")) {
    return (
      <GatsbyLink className={Styles.link} to={href}>
        {children}
      </GatsbyLink>
    )
  }

  const onPage = href.startsWith("#")

  return (
    <BlankLink onPage={onPage} className={Styles.link} href={href}>
      {children}
    </BlankLink>
  )
}

export function BlankLink({ className = undefined, href, onPage = false, children }) {
  return (
    <OutboundLink
      className={className}
      href={href}
      target={onPage ? null : "_blank"}
      rel={onPage ? null : "noopener noreferrer"}
    >
      {children || href}
    </OutboundLink>
  )
}
