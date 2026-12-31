// Where a post's comments live. The widget and the invitation must agree.
const REPO = "moshfeu/moshfeu.github.io"

// Same rule utterances uses for issue-term "pathname".
const issueTitle = pathname =>
  pathname.length < 2 ? "index" : pathname.slice(1).replace(/\.\w+$/, "")

module.exports = { REPO, issueTitle }
