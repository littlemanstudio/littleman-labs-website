import Landing from "./landing/Landing";
import Legal from "./landing/Legal";
import JsonLd from "./JsonLd";
import { SITE, type LangCode } from "@/lib/site";

type P = { lang: LangCode };

/* The main page is the white booking landing (see components/landing). */
export function HomeBody({ lang }: P) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${SITE.url}/#website`,
          name: SITE.name,
          url: SITE.url,
          inLanguage: ["es-PR", "en-US"],
          publisher: { "@id": `${SITE.url}/#organization` },
        }}
      />
      <Landing lang={lang} />
    </>
  );
}

export const PrivacyBody = ({ lang }: P) => <Legal kind="privacy" lang={lang} />;
export const TermsBody = ({ lang }: P) => <Legal kind="terms" lang={lang} />;
