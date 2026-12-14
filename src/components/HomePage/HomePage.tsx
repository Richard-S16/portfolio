import type { Locale } from "@/lib/site";
import { site } from "@/lib/site";
import { getDictionary } from "@/lib/dictionary";
import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { FeaturedWork } from "@/components/FeaturedWork/FeaturedWork";
import { Experience } from "@/components/Experience/Experience";
import { Skills } from "@/components/Skills/Skills";
import { About } from "@/components/About/About";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import shared from "@/styles/shared.module.css";

export function HomePage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: "Software Engineer",
    sameAs: [site.github, site.linkedin],
    knowsLanguage: ["en", "pt-BR"],
    worksFor: { "@type": "Organization", name: "Lenovo" },
  };
  return (
    <>
      <a className={shared.skipLink} href="#main">
        {d.nav.skip}
      </a>
      <Header locale={locale} />
      <main id="main">
        <Hero locale={locale} />
        <FeaturedWork locale={locale} />
        <Experience locale={locale} />
        <Skills locale={locale} />
        <About locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
