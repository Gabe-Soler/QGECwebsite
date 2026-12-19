import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import HomePage from "../pages/HomePage";
import SponsorshipPackagePage from "../pages/SponsorshipPackagePage";
import { contact, conference, ctaLinks, ogImage, siteUrl } from "../data/site";

/*
 * Build-time renderer used by scripts/prerender.mjs. It turns each page into
 * static HTML so search engines and link previews see the real content (headings,
 * date, venue, team, ticket link) without running JavaScript.
 */
const pages = {
  "index.html": HomePage,
  "sponsorship-package.html": SponsorshipPackagePage
};

const venueName = `${conference.venue}, Queen’s University`;

/** schema.org Event, so Google can show the conference as a rich result. */
export function eventJsonLd() {
  const sameDay = `${conference.isoDate}`;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${conference.name} ${conference.year}`,
    description: conference.description,
    startDate: sameDay,
    endDate: sameDay,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: `${siteUrl}/`,
    image: [`${siteUrl}${ogImage.path}`, `${siteUrl}${conference.heroImage}`],
    location: {
      "@type": "Place",
      name: venueName,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kingston",
        addressRegion: "ON",
        addressCountry: "CA"
      }
    },
    offers: [
      {
        "@type": "Offer",
        name: "Early Bird",
        url: ctaLinks.ticketsUrl,
        price: "20",
        priceCurrency: "CAD",
        availability: "https://schema.org/InStock",
        validFrom: "2026-12-01",
        validThrough: "2026-12-31"
      },
      {
        "@type": "Offer",
        name: "General Admission",
        url: ctaLinks.ticketsUrl,
        price: "25",
        priceCurrency: "CAD",
        availability: "https://schema.org/InStock",
        validFrom: "2027-01-01",
        validThrough: "2027-01-28"
      }
    ],
    organizer: {
      "@type": "Organization",
      name: conference.name,
      url: `${siteUrl}/`,
      email: contact.email,
      sameAs: contact.social.map(({ url }) => url)
    }
  };
}

export function render(file) {
  const Page = pages[file];
  if (!Page) throw new Error(`No page registered for ${file}`);
  const html = renderToString(
    <StrictMode>
      <Page />
    </StrictMode>
  );
  // Escape "<" so the JSON can never close the <script> tag early.
  const head =
    file === "index.html"
      ? `<script type="application/ld+json">${JSON.stringify(eventJsonLd()).replace(/</g, "\\u003c")}</script>`
      : "";
  return { html, head };
}

export const files = Object.keys(pages);
