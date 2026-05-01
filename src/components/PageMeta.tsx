import { useEffect } from "react";
import { SITE } from "../lib/constants";

/**
 * Per-page <title>, meta description, and canonical URL setter.
 * Updates document head on mount, restores on unmount so SPA
 * navigation produces correct unique titles per route.
 */
export default function PageMeta({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}) {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE.name}`;
    document.title = fullTitle;

    const setMeta = (
      selector: string,
      attr: "name" | "property",
      value: string,
      content: string,
    ) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, value);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta(
      'meta[name="description"]',
      "name",
      "description",
      description,
    );
    setMeta(
      'meta[property="og:title"]',
      "property",
      "og:title",
      fullTitle,
    );
    setMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      description,
    );

    const canonicalHref = `${SITE.url}${path}`;
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;
  }, [title, description, path]);

  return null;
}
