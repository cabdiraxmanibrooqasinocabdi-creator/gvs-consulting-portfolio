"use client";

import { AmbientGoldStage } from "@/components/AmbientGoldStage";
import { ChapterHUD } from "@/components/ChapterHUD";
import { ExecutiveReticle } from "@/components/ExecutiveReticle";
import { Footer } from "@/components/Footer";
import { GoldSparkCanvas } from "@/components/GoldSparkCanvas";
import { IntroCurtain } from "@/components/IntroCurtain";
import { Navigation } from "@/components/Navigation";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ViewportFrame } from "@/components/ViewportFrame";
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
}

function GvsHomeContent({
  content,
  isDeliveryConfigured,
}: GvsHomePageProps) {
  const activeChapter = useActiveChapter(content.chapters);
  const { isHeaderOverLight, isHudOverLight } = useSurfaceTheme();
  const intro = useIntroChoreography();

  return (
    <div className="relative min-h-screen bg-obsidian text-ivory">
      <AmbientGoldStage />
      <GoldSparkCanvas />
      <div aria-hidden="true" className="gvs-grain pointer-events-none fixed inset-0 z-[55]" />
      <IntroCurtain phase={intro.phase} onSkip={intro.skip} />
      <ExecutiveReticle />
      <ViewportFrame
        isTopLight={isHeaderOverLight}
        isBottomLight={isHudOverLight}
      />
      <ScrollProgress />

      <Navigation
        brandName={content.brand.fullName}
        chapters={content.chapters}
        activeChapterId={activeChapter.id}
        isOverLight={isHeaderOverLight}
      />

      <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
        <HeroSection
          hero={content.hero}
          monochromePortrait={content.principal.portrait}
          editorialPortrait={content.principal.heroPortrait}
          principalName={content.principal.fullName}
        />

        {content.visibility.engagements && (
          <EngagementSection
            title={content.engagementsSection.title}
            intro={content.engagementsSection.intro}
            illustrativeDisclosure={
              content.engagementsSection.illustrativeDisclosure
            }
            items={content.engagementsSection.items}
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
            deskPhoto={content.principal.deskPhoto}
            principalLocation={content.principal.location}
            isDeliveryConfigured={isDeliveryConfigured}
          />
        )}
      </main>

      <Footer
        wordmark={content.footer.wordmark}
        subtitle={content.footer.subtitle}
        copyrightHolder={content.brand.copyrightHolder}
        socialLinks={content.contact.socialLinks}
        calendarUrl={content.contact.calendarUrl}
        calendarLabel={content.contact.calendarLabel}
        legalLinks={content.footer.legalLinks}
      />

      <ChapterHUD
        activeChapter={activeChapter}
        totalChapters={content.chapters.length}
        isOverLight={isHudOverLight}
      />
    </div>
  );
}

export function GvsHomePage({
  content,
  isDeliveryConfigured,
}: GvsHomePageProps) {
  return (
    <SmoothScrollProvider>
      <GvsHomeContent
        content={content}
        isDeliveryConfigured={isDeliveryConfigured}
      />
    </SmoothScrollProvider>
  );
}
