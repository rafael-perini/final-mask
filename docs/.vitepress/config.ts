import { defineConfig } from "vitepress";
import { groupIconMdPlugin, groupIconVitePlugin } from "vitepress-plugin-group-icons";

const pkg = require("../../package.json");

export default defineConfig({
  lang: "en-US",
  title: "FinalMask",
  description: "Browser Friendly Masked Input",
  base: "/final-mask/",
  head: [["link", { rel: "icon", href: "/final-mask/favicon.ico" }]],
  lastUpdated: true,
  cleanUrls: true,
  sitemap: {
    hostname: "https://rafael-perini.github.io/final-mask/",
  },
  markdown: {
    config(md) {
      md.use(groupIconMdPlugin);
    },
  },
  vite: {
    plugins: [groupIconVitePlugin()],
    // TODO: check if needed
    ssr: {
      noExternal: [/\.css$/],
    },
  },
  themeConfig: {
    logo: "/logo.png",
    siteTitle: "final-mask",
    search: { provider: "local" },
    editLink: {
      pattern: "https://github.com/rafael-perini/final-mask/edit/main/docs/:path",
    },
    nav: [
      { text: "Home", link: "/" },
      { text: "Examples", link: "/examples/" },
      { text: "API", link: "/api/" },
      {
        text: `v${pkg.version}`,
        items: [
          {
            text: "Releases",
            link: "https://github.com/rafael-perini/final-mask/releases",
          },
          {
            text: "Contributing",
            link: "https://github.com/rafael-perini/final-mask/blob/main/CONTRIBUTING.md",
          },
        ],
      },
    ],
    sidebar: {
      "/examples/": [
        {
          text: "Examples",
          items: [{ text: "Running Examples", link: "/examples/" }],
        },
      ],
      "/api/": [
        {
          text: "API",
          items: [{ text: "Setup", link: "/api/" }],
        },
      ],
    },
    socialLinks: [{ icon: "github", link: "https://github.com/rafael-perini/final-mask" }],
    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2026-present Rafael Perini",
    },
  },
});
