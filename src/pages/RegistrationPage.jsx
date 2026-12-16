import { contact } from "../data/site";
import InfoPage from "./InfoPage";

export default function RegistrationPage() {
  return (
    <InfoPage
      backLink={{ href: "/#home", label: "Back to home" }}
      eyebrow="Registration"
      title="Registration is not open yet"
      actions={[
        { href: "/#home", label: "Return to QGEC website", variant: "solid" },
        { href: `mailto:${contact.email}`, label: "Contact QGEC", variant: "outline" }
      ]}
    >
      Registration for QGEC is currently closed. Please check back soon for updates and release timing.
    </InfoPage>
  );
}
