import { conference, contact, ctaLinks } from "../data/site";
import InfoPage from "./InfoPage";

export default function SponsorshipPackagePage() {
  return (
    <InfoPage
      backLink={{ href: "/#sponsors", label: "Back to sponsors" }}
      eyebrow="Sponsorship"
      title="Sponsorship package"
      actions={[
        { href: ctaLinks.prospectusUrl, label: "Request sponsorship package", variant: "solid" },
        { href: `mailto:${contact.email}`, label: "Email sponsorship team", variant: "outline" }
      ]}
    >
      Email us to request our sponsorship package for partnership tiers, visibility options, and details on{" "}
      {conference.name} {conference.year} on {conference.date}. Questions are welcome any time.
    </InfoPage>
  );
}
