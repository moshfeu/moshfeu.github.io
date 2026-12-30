// Set only by the PR preview workflow, e.g. "/pr-preview/pr-12".
const previewPathPrefix = process.env.PREVIEW_PATH_PREFIX

// Previews must not count in Google Analytics.
const analyticsPlugins = previewPathPrefix
  ? []
  : [
      {
        resolve: `gatsby-plugin-google-gtag`,
        options: {
          trackingIds: ["UA-118358576-1"],
        },
      },
    ]

module.exports = {
  // Applied only when building with --prefix-paths.
  pathPrefix: previewPathPrefix,
  plugins: [
    {
      resolve: 'gatsby-plugin-react-svg',
      options: {
        rule: {
          include: /social/
        }
      }
    },
    ...analyticsPlugins,
    {
      resolve: "gatsby-theme-blog",
      options: {
        mdxOtherwiseConfigured: true,
      },
    },
    {
      resolve: `gatsby-plugin-mdx`,
      options: {
        gatsbyRemarkPlugins: [
          `gatsby-remark-copy-linked-files`,
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 1200,
            },
          },
        ],
      },
    },
    {
      resolve: "gatsby-plugin-sass",
      options: {
        implementation: require("sass"),
        cssLoaderOptions: {
          modules: {
            auto: /\.module\.scss$/,
            exportLocalsConvention: "camelCaseOnly",
          },
        },
      },
    },
    {
      resolve: `gatsby-plugin-google-fonts`,
      options: {
        fonts: ["Roboto:wght@300", "Open Sans"],
        display: "swap",
      },
    },
    "gatsby-plugin-sitemap",
  ],
  // Customize your site metadata:
  siteMetadata: {
    siteUrl: `https://moshfeu.github.io/`,
    title: `Moshe Feuchtwanger`,
    author: `Moshe Feuchtwanger`,
    description: ``,
    social: [
      {
        name: `twitter`,
        url: `https://twitter.com/moshfeu`,
      },
      {
        name: `github`,
        url: `https://github.com/moshfeu`,
      },
      {
        name: `linkedin`,
        url: `https://www.linkedin.com/in/moshfeu/`,
      },
      {
        name: `stackoverflow`,
        url: `https://stackoverflow.com/users/863110/mosh-feu`,
      },
      {
        name: `visualstudiocode`,
        url: `https://marketplace.visualstudio.com/publishers/moshfeu`,
      },
    ],
  },
}
