import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import AboutCTA from "@/components/about/AboutCTA";
import AboutHero from "@/components/about/AboutHero";
import AdditionalInformation from "@/components/about/AdditionalInformation";
import OurTeam from "@/components/about/OurTeam";
import OurValues from "@/components/about/OurValues";
import OurVision from "@/components/about/OurVision";
import WhoWeAre from "@/components/about/WhoWeAre";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { getPublicInformationList } from "@/lib/api/information";
import { getPageImages } from "@/lib/api/page-images";
import { getPublicTeamMembers } from "@/lib/api/team";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Prana Pictures, our vision, values and team.",
};

const NON_ABOUT_SLUGS = new Set(["privacy-policy", "disclaimer"]);

export default async function AboutPage() {
  const pageImagesPromise = getPageImages();
  const [informationResult, teamResult] = await Promise.allSettled([
    getPublicInformationList(),
    getPublicTeamMembers(),
  ]);

  const informationPages =
    informationResult.status === "fulfilled"
      ? informationResult.value.filter((page) => !NON_ABOUT_SLUGS.has(page.slug))
      : null;
  const teamMembers = teamResult.status === "fulfilled" ? teamResult.value : [];
  const pageImages = await pageImagesPromise;

  if (informationResult.status === "rejected") {
    unstable_rethrow(informationResult.reason);
    console.error("Unable to load About information:", informationResult.reason);
  }
  if (teamResult.status === "rejected") {
    unstable_rethrow(teamResult.reason);
    console.error("Unable to load team members:", teamResult.reason);
  }

  return (
    <>
      <Header />

      <main>
        <AboutHero images={pageImages.about} />

        {informationPages === null ? (
          <>
            <WhoWeAre />
            <OurVision />
          </>
        ) : (
          informationPages.map((page) => {
            if (page.slug === "about-us-who-we-are") {
              return <WhoWeAre key={page._id} information={page} />;
            }
            if (page.slug === "vision") {
              return <OurVision key={page._id} information={page} />;
            }
            return <AdditionalInformation key={page._id} pages={[page]} />;
          })
        )}

        <OurValues />
        <OurTeam members={teamMembers} />
        <AboutCTA image={pageImages.about.cta} />
      </main>

      <Footer />
    </>
  );
}
