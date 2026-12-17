import Container from "@/components/Container";
import PhotoGrid from "@/components/PhotoGrid";
import SectionHeading from "@/components/SectionHeading";
import { getEditableContent, getPublicAssets } from "@/lib/content";
import { resolveLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  return pageMetadata({ lang, path: "/gallery/international", title: dict.nav.gallery + " · " + dict.nav.international });
}

export default async function InternationalGallery({ params }) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  const [foreignImages, { sectionCopy }] = await Promise.all([
    getPublicAssets("internationalGallery"),
    getEditableContent(lang),
  ]);
  const copy = sectionCopy.internationalGallery;

  return (
    <section className="bg-[#05060b] py-16">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">
            {dict.boards.internationalGallery}
          </h2>
        </div>
        <PhotoGrid images={foreignImages} />
      </Container>
    </section>
  );
}
