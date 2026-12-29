import { ThemePreview } from "./components/theme-preview";
import { pageMetadata } from "./metadata";
import { site } from "./site";

export const metadata = pageMetadata({
  path: "/",
  type: "website",
  title: site.title,
  description: site.description,
});

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url.href,
  inLanguage: site.language,
  description: site.description,
  author: {
    "@type": "Person",
    name: site.name,
    jobTitle: "Développeur full-stack",
    sameAs: ["https://github.com/Sygix", "https://gitlab.com/Sygix"],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(website).replace(/</g, "\\u003c")}</script>
      <ThemePreview />
    </>
  );
}
