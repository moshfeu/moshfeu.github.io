const kebabCase = require("lodash/kebabCase")

// The one place that defines a tag page's URL, for both creating and linking.
module.exports = tag => `/tag/${kebabCase(tag)}/`
