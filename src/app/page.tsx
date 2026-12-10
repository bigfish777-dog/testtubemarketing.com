import type { Metadata, Viewport } from "next";
import Terminal from "./_terminal/terminal";

/*
 * The homepage is the terminal (Fish's call, 2026-12-08: "Terminal becomes
 * home"). It was built at /next so the old homepage stayed browsable side by
 * side; /next now redirects here (next.config.ts).
 *
 * The old homepage is retired, not deleted. Restore it with:
 *   git checkout archive/old-homepage-2026-12-08 -- src/app/page.tsx \
 *     src/app/award-viewer.tsx src/app/beaker-scrub.tsx \
 *     src/app/capture-form.tsx src/app/coffee-ticker.tsx \
 *     src/app/hero-gradient.tsx src/app/motion-v2.tsx
 * Its endorsement wall lives on in src/content/proof.ts. Only the 3D trophy
 * (award-viewer + public/assets/award) has no home on the new site.
 *
 * Title, description and share image are inherited from the root layout.
 * ROUTER-BRIEF section 4: a zero-scroll chooser is a thin homepage, so "/"
 * carries organisation structured data, and the three path pages carry the
 * indexable content.
 */

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// The tube is pure black; match the phone's browser chrome to it.
export const viewport: Viewport = {
  themeColor: "#000000",
};

const ORGANISATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Test Tube Marketing",
  legalName: "Test Tube Marketing Ltd",
  url: "https://www.testtubemarketing.com",
  logo: "https://www.testtubemarketing.com/assets/ttm-logo.png",
  email: "hello@testtubemarketing.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Holly Grange, Holly Lane",
    addressLocality: "Balsall Common",
    postalCode: "CV7 7EB",
    addressCountry: "GB",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANISATION) }}
      />
      <Terminal />
    </>
  );
}
