import { conference, contact, ctaLinks } from "../data/site";
import InfoPage from "./InfoPage";

export default function SponsorshipPackagePage() {
  return (
    <InfoPage
      backLink={{ href: "/#sponsors", label: "Back to Sponsors" }}
      eyebrow="Sponsorship"
      title="Sponsorship Package"
      actions={[
        { href: ctaLinks.prospectusUrl, label: "Request Sponsorship Package", variant: "solid" },
        { href: `mailto:${contact.email}`, label: "Email Sponsorship Team", variant: "outline" }
      ]}
    >
      Email us to request our sponsorship package for partnership tiers, visibility options, and details on{" "}
      {conference.name} {conference.year} on {conference.date}. Questions are welcome any time.
    </InfoPage>
  );
}
