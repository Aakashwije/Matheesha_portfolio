import Container from "@/components/Container";
import PhotoGrid from "@/components/PhotoGrid";
import SectionHeading from "@/components/SectionHeading";
import { getPublicAssets } from "@/lib/content";
import { resolveLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  return pageMetadata({ lang, path: "/podium/international", title: dict.boards.intlPodiumTitle });
}

export default async function InternationalPodium({ params }) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  const foreignImages = await getPublicAssets("internationalPodium");

  return (
    <section className="bg-[#05060b] py-16">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow={dict.boards.localPodiumEyebrow}
          title={dict.boards.intlPodiumTitle}
          subtitle={dict.boards.intlPodiumSubtitle}
        />
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">
            {dict.boards.intlEvents}
          </h2>
         
        </div>
        <PhotoGrid images={foreignImages} />
      </Container>
    </section>
  );
}
