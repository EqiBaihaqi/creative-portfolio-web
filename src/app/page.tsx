import { Navbar } from "@/components/layout/Navbar";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { VideoGallery } from "@/components/video";
import {
  commercialCampaigns,
  danceProjects,
  danceVideos,
  performanceVideos,
} from "@/data/portfolioVideos";
import { profileData } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 sm:gap-12 sm:px-6 sm:py-16 lg:px-8">
        <section id="highlights" className="scroll-mt-24">
          <VideoGallery
            eyebrow="01 / Featured"
            title="Highlights"
            description="Selected stage performances, dance content, and brand collaborations."
            layoutVariant="split-header"
            accentPhoto={{
              src: "/images/me_selected.jpg",
              alt: `${profileData.name} — Highlights`,
            }}
            videos={performanceVideos}
            columns={3}
          />
        </section>

        <SectionDivider />

        <section id="work" className="scroll-mt-24">
          <VideoGallery
            eyebrow="02 / Stage & Showcase"
            title="Performances"
            description="Live stage performances, competition showcases, and featured Instagram posts."
            layoutVariant="banner-top"
            accentPhoto={{
              src: "/images/me_performance.jpg",
              alt: `${profileData.name} — Performances`,
            }}
            videos={danceProjects}
            showPlatformFilter
            columns={3}
          />
        </section>

        <SectionDivider />

        <section id="dance-on-camera" className="scroll-mt-24">
          <VideoGallery
            eyebrow="03 / Social & Reels"
            title="Dance Content"
            description="Dance covers, social reels, and performance clips across Instagram and TikTok."
            layoutVariant="left-rail"
            accentPhoto={{
              src: "/images/me_blond2.png",
              alt: `${profileData.name} — Dance Content`,
            }}
            videos={danceVideos}
            showPlatformFilter
            columns={2}
          />
        </section>

        <SectionDivider />

        <section id="commercial-campaigns" className="scroll-mt-24">
          <VideoGallery
            eyebrow="04 / Brand Work"
            title="Commercial & Paid Contents"
            description="Paid brand collaborations, sponsored content, and commercial campaigns."
            layoutVariant="right-spotlight"
            accentPhoto={{
              src: "/images/me_comercial.jpeg",
              alt: `${profileData.name} — Commercial & Paid Contents`,
            }}
            videos={commercialCampaigns}
            showPlatformFilter
            columns={2}
          />
        </section>

        <SectionDivider />

        <ContactSection />
      </main>
    </>
  );
}
