import React from "react"

// Keeps PR previews out of search engines.
export const onRenderBody = ({ setHeadComponents }) => {
  if (process.env.PREVIEW_PATH_PREFIX) {
    setHeadComponents([
      <meta key="preview-noindex" name="robots" content="noindex" />,
    ])
  }
}
