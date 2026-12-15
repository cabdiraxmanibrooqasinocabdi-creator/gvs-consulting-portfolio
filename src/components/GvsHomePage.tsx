"use client";

import { ChapterHUD } from "@/components/ChapterHUD";
import { Footer } from "@/components/Footer";
import { IntroCurtain } from "@/components/IntroCurtain";
import { useLanguage } from "@/components/LanguageProvider";
import { MobileBottomDock } from "@/components/MobileBottomDock";
import { Navigation } from "@/components/Navigation";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { useActiveChapter } from "@/hooks/useActiveChapter";
import { useIntroChoreography } from "@/hooks/useIntroChoreography";
import { useSurfaceTheme } from "@/hooks/useSurfaceTheme";
import { AdvisorySection } from "@/sections/AdvisorySection";
import { ContactSection } from "@/sections/ContactSection";
import { EngagementSection } from "@/sections/EngagementSection";
import { HeroSection } from "@/sections/HeroSection";
import { ManifestoSection } from "@/sections/ManifestoSection";
import { PrincipalSection } from "@/sections/PrincipalSection";
import type { GvsContent } from "@/types/gvs";

interface GvsHomePageProps {
  content: GvsContent;
  isDeliveryConfigured: boolean;
  hasPortraitVideo?: boolean;
  hasHotelVideo?: boolean;
  hasTransportVideo?: boolean;
}

function GvsHomeContent({
  content: fallbackContent,
  isDeliveryConfigured,
  hasPortraitVideo = false,
  hasHotelVideo = false,
  hasTransportVideo = false,
}: GvsHomePageProps) {
  const { content: localizedContent, locale } = useLanguage();
  const content = locale === "en" ? fallbackContent : localizedContent;

  const activeChapter = useActiveChapter(content.chapters);
  const { isHeaderOverForest, isHudOverForest } = useSurfaceTheme();
  const intro = useIntroChoreography();

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <IntroCurtain phase={intro.phase} onSkip={intro.skip} />
      <ScrollProgress />

      <Navigation
        brandName={content.brand.fullName}
        chapters={content.chapters}
        activeChapterId={activeChapter.id}
        isOverForest={isHeaderOverForest}
      />

      <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
        <HeroSection
          hero={content.hero}
          hasPortraitVideo={hasPortraitVideo}
        />

        {content.visibility.engagements && (
          <EngagementSection
            title={content.engagementsSection.title}
            intro={content.engagementsSection.intro}
            illustrativeDisclosure={
              content.engagementsSection.illustrativeDisclosure
            }
            items={content.engagementsSection.items}
            hasHotelVideo={hasHotelVideo}
            hasTransportVideo={hasTransportVideo}
          />
        )}

        {content.visibility.philosophy && (
          <ManifestoSection
            title={content.philosophySection.title}
            statements={content.philosophySection.statements}
            marqueeItems={content.philosophySection.marqueeItems}
            showMarquee={content.visibility.marquee}
          />
        )}

        {content.visibility.advisory && (
          <AdvisorySection
            title={content.advisorySection.title}
            intro={content.advisorySection.intro}
            services={content.advisorySection.services}
            processHeading={content.advisorySection.processHeading}
            processIntro={content.advisorySection.processIntro}
            processSteps={content.advisorySection.processSteps}
          />
        )}

        {content.visibility.principal && (
          <PrincipalSection principal={content.principal} />
        )}

        {content.visibility.contact && (
          <ContactSection
            contact={content.contact}
            isDeliveryConfigured={isDeliveryConfigured}
          />
        )}
      </main>

      <Footer content={content} chapters={content.chapters} />

      <MobileBottomDock
        activeChapter={activeChapter}
        totalChapters={content.chapters.length}
      />

      <ChapterHUD
        activeChapter={activeChapter}
        totalChapters={content.chapters.length}
        descriptor={content.brand.hudDescriptor}
        isOverForest={isHudOverForest}
      />
    </div>
  );
}

export function GvsHomePage({
  content,
  isDeliveryConfigured,
  hasPortraitVideo = false,
  hasHotelVideo = false,
  hasTransportVideo = false,
}: GvsHomePageProps) {
  return (
    <SmoothScrollProvider>
      <GvsHomeContent
        content={content}
        isDeliveryConfigured={isDeliveryConfigured}
        hasPortraitVideo={hasPortraitVideo}
        hasHotelVideo={hasHotelVideo}
        hasTransportVideo={hasTransportVideo}
      />
    </SmoothScrollProvider>
  );
}
