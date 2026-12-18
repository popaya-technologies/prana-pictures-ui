import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PolicyPage, { type PolicySection } from "@/components/policy/PolicyPage";
import { getPublicInformationBySlug } from "@/lib/api/information";
import { createMetadata } from "@/lib/seo";

const sections: PolicySection[] = [
  {
    title: "Personal use",
    body: "Visitors may view, print and store copies of publicly available website information for personal, non-commercial use.",
  },
  {
    title: "No redistribution",
    body: "Text, images, film materials and graphics may not be redistributed, republished, modified or hosted elsewhere without prior written permission from Prana Pictures.",
  },
  {
    title: "Commercial use",
    body: "No part of this website may be sold, used for commercial gain or incorporated into another product or publication without written authorization.",
  },
  {
    title: "Information accuracy",
    body: "Website information is provided for general purposes and may change. Please contact Prana Pictures to confirm details before relying on them.",
  },
  {
    title: "Copyright ownership",
    body: "Prana Pictures, LLP and Prana Pictures USA LLC retain rights to their original text, images, video and marks unless otherwise identified. Third-party materials remain the property of their respective owners.",
  },
  {
    title: "Recruitment and casting",
    body: "Prana Pictures does not conduct recruitment or casting through unsolicited requests for money or sensitive financial information. Verify any opportunity through the official contact details on this website.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const fallbackDescription =
    "Review the terms and limitations that apply when using the Prana Pictures website.";

  try {
    const information = await getPublicInformationBySlug("disclaimer");
    return createMetadata(
      information?.title || "Disclaimer",
      fallbackDescription,
      information?.seo,
    );
  } catch (error) {
    unstable_rethrow(error);
    return createMetadata("Disclaimer", fallbackDescription);
  }
}

export default async function DisclaimerPage() {
  let information = null;

  try {
    information = await getPublicInformationBySlug("disclaimer");
  } catch (error) {
    unstable_rethrow(error);
    console.error("Unable to load Disclaimer:", error);
  }

  return (
    <>
      <Header />
      <main>
        <PolicyPage
          title={information?.title || "Disclaimer"}
          intro="Please review the limitations and restrictions that apply when using this website and related Prana Pictures sites."
          sections={sections}
          page="disclaimer"
          relatedPage="legal"
          relatedTitle="Legal & Privacy"
          descriptionHtml={information?.descriptionHtml}
        />
      </main>
      <Footer />
    </>
  );
}
