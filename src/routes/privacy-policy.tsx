import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Shree Vastu Realty Pvt Ltd" },
      { name: "description", content: "How Shree Vastu Realty Pvt Ltd collects, uses and protects the information you share when enquiring about properties." },
      { property: "og:title", content: "Privacy Policy | Shree Vastu Realty" },
      { property: "og:description", content: "Your enquiry data is used only for real estate advisory and site visit coordination." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy-policy" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" updated="1 December 2026">
      <section>
        <p>
          This Privacy Policy explains how <strong>Shree Vastu Realty Pvt Ltd</strong> ("we", "us", "our") collects, uses, stores and protects personal information when you visit this website, contact us, or use our real estate advisory services. It is framed in line with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023, as applicable.
        </p>
      </section>
      <section>
        <h2>1. Information we collect</h2>
        <p>We collect only what is needed to help you with your property search:</p>
        <ul>
          <li><strong>Contact details</strong> — your name, mobile number and, if you share it, your email address.</li>
          <li><strong>Property preferences</strong> — category (land, new project, resale, rental), residential or commercial, preferred locations, budget, configuration and timelines.</li>
          <li><strong>Visit details</strong> — preferred site visit dates and any message you send us.</li>
          <li><strong>Technical data</strong> — basic, non-identifying information such as browser type and pages visited, collected through standard website logs and cookies.</li>
        </ul>
      </section>
      <section>
        <h2>2. How you share information with us</h2>
        <p>
          Our enquiry forms open WhatsApp on your device with your details pre-filled. Your information reaches us only when you choose to send that message. Messages sent over WhatsApp are also subject to WhatsApp's own privacy policy. You may also share details with us by phone or in person at our office.
        </p>
      </section>
      <section>
        <h2>3. How we use your information</h2>
        <p>Your information is used solely for real estate advisory purposes, including:</p>
        <ul>
          <li>Understanding your requirements and recommending suitable properties.</li>
          <li>Coordinating and confirming site visits with you and the relevant developer or owner.</li>
          <li>Sharing brochures, price sheets and project updates you have requested.</li>
          <li>Assisting with home loan, legal verification and possession formalities when you ask us to.</li>
          <li>Meeting legal, regulatory and record-keeping obligations.</li>
        </ul>
      </section>
      <section>
        <h2>4. Sharing of information</h2>
        <p>
          <strong>We do not sell, rent or trade your personal data to any third party.</strong> We share relevant details only where necessary to serve you — for example, with a developer or property owner to arrange a site visit, or with a bank or legal professional when you request loan or legal assistance — and only to the extent required. We may disclose information where required by law or by a competent authority.
        </p>
      </section>
      <section>
        <h2>5. Cookies</h2>
        <p>
          This website may use essential cookies to function properly and basic analytics cookies to understand how visitors use it. These cookies do not identify you personally. You can block or delete cookies through your browser settings; some parts of the site may not work as intended if you do.
        </p>
      </section>
      <section>
        <h2>6. Data security & retention</h2>
        <p>
          We follow reasonable security practices to protect your information against unauthorised access, misuse or disclosure. We retain your details only for as long as needed to serve you or as required by law, after which they are deleted or anonymised.
        </p>
      </section>
      <section>
        <h2>7. Your rights</h2>
        <p>You may at any time ask us to:</p>
        <ul>
          <li>Confirm what personal information we hold about you and provide a copy.</li>
          <li>Correct or update inaccurate information.</li>
          <li>Delete your information or stop contacting you.</li>
          <li>Withdraw consent you previously gave.</li>
        </ul>
      </section>
      <section>
        <h2>8. Contact for data requests</h2>
        <p>For any privacy question or data request, contact us:</p>
        <p>
          <strong>{SITE.name}</strong><br />
          {SITE.address}<br />
          Phone / WhatsApp: <a href={SITE.phoneHref} className="font-semibold text-gold-deep hover:underline">{SITE.phoneShort}</a>
        </p>
      </section>
      <section>
        <h2>9. Changes to this policy</h2>
        <p>We may update this policy from time to time. The latest version will always be available on this page with the "last updated" date.</p>
      </section>
    </LegalPage>
  );
}
