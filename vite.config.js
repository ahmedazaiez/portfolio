import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Public URL of the deployed site. Social previews (LinkedIn, X) need an absolute image URL,
// so it is worked out at build time: from SITE_URL if set, otherwise from the GitHub repo that
// runs the Pages workflow. Local builds skip the absolute tags.
function siteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/?$/, "/");
  const repo = process.env.GITHUB_REPOSITORY; // "owner/name"
  if (!repo) return "";
  const [owner, name] = repo.split("/");
  const userSite = `${owner}.github.io`.toLowerCase();
  return name.toLowerCase() === userSite
    ? `https://${owner}.github.io/`
    : `https://${owner}.github.io/${name}/`;
}

const socialTags = {
  name: "social-tags",
  transformIndexHtml(html) {
    const url = siteUrl();
    if (!url) return html;
    const tags = [
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${url}og-image.png" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:image" content="${url}og-image.png" />`,
    ].join("\n    ");
    return html.replace("</head>", `    ${tags}\n  </head>`);
  },
};

// base "./" keeps asset paths relative, so the build works on GitHub Pages
// whether the site lives at <user>.github.io or <user>.github.io/<repo>.
export default defineConfig({
  base: "./",
  plugins: [react(), socialTags],
});
