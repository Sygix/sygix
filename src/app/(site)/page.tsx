import { Cover, ThemeSamples } from "@components";
import { site } from "@config/site";
import { worldContents } from "@config/world-contents";
import { pageMetadata } from "@lib/metadata";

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
      <main id="top">
        <Cover contents={worldContents} />
        <ThemeSamples />
      </main>
    </>
  );
}
