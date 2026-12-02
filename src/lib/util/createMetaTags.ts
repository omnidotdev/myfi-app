import ogImageAsset from "@/assets/og/og.png?url";
import app from "@/lib/config/app.config";

/**
 * Absolute URL of the default share image. It is imported so Vite fingerprints
 * it (`/assets/og-<hash>.png`): link previews cache an image by URL for days,
 * so a changed image must get a new URL, and the hash does that automatically.
 * The unversioned `public/og.png` keeps serving links already shared
 */
const defaultOgImage = () => new URL(ogImageAsset, app.url).toString();

interface Params {
  /** Page-specific title. Suffixed with the app name. */
  title?: string;
  /** Page-specific description. Falls back to the app description. */
  description?: string;
  /** Absolute OpenGraph/Twitter image URL. Falls back to the default OG image. */
  image?: string;
  /** Comma-separated keywords. */
  keywords?: string;
  /** Canonical URL for the page. Falls back to the production URL. */
  url?: string;
}

/**
 * Create social/SEO meta tags (title, description, OpenGraph, Twitter card)
 * so MyFi link previews render consistently wherever the app is shared
 */
const createMetaTags = ({
  title: _title,
  description: _description,
  url: _url,
  image,
  keywords,
}: Params = {}) => {
  const title = _title ? `${_title} | ${app.name}` : app.name,
    description = _description ?? app.description,
    url = _url ?? app.url,
    ogImage = image ?? defaultOgImage();

  return [
    { title },
    { name: "description", content: description },
    ...(keywords ? [{ name: "keywords", content: keywords }] : []),
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    // publishing org account (MyFi has no dedicated handle); `site`, not `creator`
    { name: "twitter:site", content: "@omnidotdev" },
    { name: "twitter:url", content: url },
    { name: "twitter:image", content: ogImage },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: ogImage },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
  ];
};

export default createMetaTags;
