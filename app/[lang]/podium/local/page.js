import Container from "@/components/Container";
import LatestUpdate from "@/components/LatestUpdate";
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
  return pageMetadata({ lang, path: "/podium/local", title: dict.boards.localPodiumTitle });
}

export default async function LocalPodium({ params }) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  const [localImages, { latestUpdate }] = await Promise.all([
    getPublicAssets("localPodium"),
    getEditableContent(lang),
  ]);

  return (
    <section className="bg-[#05060b] py-16">
      <Container className="space-y-16">
        <SectionHeading
          eyebrow={dict.boards.localPodiumEyebrow}
          title={dict.boards.localPodiumTitle}
          subtitle={dict.boards.localPodiumSubtitle}
        />

        <LatestUpdate content={latestUpdate} contained={false} />

        {/* ── Existing gallery ── */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">
            {dict.boards.localEvents}
          </h2>
        </div>
        <PhotoGrid images={localImages} />
      </Container>
    </section>
  );
}
