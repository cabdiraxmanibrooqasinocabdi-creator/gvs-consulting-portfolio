"use client";

import { ArchitecturalRails } from "@/components/ArchitecturalFrame";
import { ArchitecturalPointer } from "@/components/ArchitecturalPointer";
import { ChapterHUD } from "@/components/ChapterHUD";
import { Footer } from "@/components/Footer";
import { IntroCurtain } from "@/components/IntroCurtain";
import { useLanguage } from "@/components/LanguageProvider";
import { MobileBottomDock } from "@/components/MobileBottomDock";
import { Navigation } from "@/components/Navigation";
import { ProgressiveBlurEdge } from "@/components/ProgressiveBlurEdge";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { useActiveChapter } from "@/hooks/useActiveChapter";
import { useIntroChoreography } from "@/hooks/useIntroChoreography";
import { useSurfaceTheme } from "@/hooks/useSurfaceTheme";
import { AboutSection } from "@/sections/AboutSection";
import { ApproachSection } from "@/sections/ApproachSection";
import { ContactSection } from "@/sections/ContactSection";
import { HeroSection } from "@/sections/HeroSection";
import { IndustriesSection } from "@/sections/IndustriesSection";
import { LeadershipSection } from "@/sections/LeadershipSection";
import { SolutionsSection } from "@/sections/SolutionsSection";
import type { GvsContent } from "@/types/gvs";

interface GvsHomePageProps {
  content: GvsContent;
  isDeliveryConfigured: boolean;
  hasDesktopVideo?: boolean;
  hasPortraitVideo?: boolean;
}

function GvsHomeContent({
  content: fallbackContent,
  isDeliveryConfigured,
  hasDesktopVideo = false,
  hasPortraitVideo = false,
}: GvsHomePageProps) {
  const { content: localizedContent, locale } = useLanguage();
  const content = locale === "en" ? fallbackContent : localizedContent;

  const activeChapter = useActiveChapter(content.chapters);
  const { isHeaderOverForest, isHudOverForest } = useSurfaceTheme();
  const intro = useIntroChoreography();

  return (
    <div className="gvs-paper-studio relative min-h-screen bg-canvas text-ink">
      <ArchitecturalRails />
      <ArchitecturalPointer />
      <ProgressiveBlurEdge />
      <IntroCurtain phase={intro.phase} onSkip={intro.skip} />
      <ScrollProgress />

      <Navigation
        brandName={content.brand.fullName}
        chapters={content.chapters}
        activeChapterId={activeChapter.id}
        isOverForest={isHeaderOverForest}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative focus:outline-none"
      >
        <HeroSection
          hero={content.hero}
          hasDesktopVideo={hasDesktopVideo}
          hasPortraitVideo={hasPortraitVideo}
        />

        {content.visibility.about && (
          <AboutSection about={content.aboutSection} />
        )}

        {content.visibility.solutions && (
          <SolutionsSection solutions={content.solutionsSection} />
        )}

        {content.visibility.approach && (
          <ApproachSection approach={content.approachSection} />
        )}

        {content.visibility.industries && (
          <IndustriesSection industries={content.industriesSection} />
        )}

        {content.visibility.leadership && (
          <LeadershipSection leadership={content.leadershipSection} />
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
        chapters={content.chapters}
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
  hasDesktopVideo = false,
  hasPortraitVideo = false,
}: GvsHomePageProps) {
  return (
    <SmoothScrollProvider>
      <GvsHomeContent
        content={content}
        isDeliveryConfigured={isDeliveryConfigured}
        hasDesktopVideo={hasDesktopVideo}
        hasPortraitVideo={hasPortraitVideo}
      />
    </SmoothScrollProvider>
  );
}
