import { useEffect } from "react";

const SEO = ({ title, description, canonicalPath = "/" }) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Bricksha Interiors and Landscapers`
      : "Bricksha Interiors and Landscapers | Soulful Space Design Solutions, Kolkata";

    document.title = fullTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute("content", description);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `${window.location.origin}${canonicalPath}`);
  }, [title, description, canonicalPath]);

  return null;
};

export default SEO;
