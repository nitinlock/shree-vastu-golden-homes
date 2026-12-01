import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Shree Vastu Realty Pvt Ltd" },
      { name: "description", content: "Terms governing use of the Shree Vastu Realty website and advisory services, including MahaRERA disclaimers and jurisdiction." },
      { property: "og:title", content: "Terms & Conditions | Shree Vastu Realty" },
      { property: "og:description", content: "Website usage, MahaRERA disclaimer, advisory terms and jurisdiction." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/terms-and-conditions" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/terms-and-conditions" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Terms & Conditions" updated="1 December 2026">
      <section>
        <p>
          These Terms & Conditions govern your use of this website and the real estate advisory services offered by <strong>Shree Vastu Realty Pvt Ltd</strong> ("we", "us", "our"). By using this website, you agree to these terms. If you do not agree, please do not use the website.
        </p>
      </section>
      <section>
        <h2>1. Use of the website</h2>
        <ul>
          <li>The website is provided for general information about properties and our services.</li>
          <li>You agree to use it lawfully and not to misuse, copy, scrape or disrupt it.</li>
          <li>Information you submit through enquiry forms must be accurate and your own.</li>
        </ul>
      </section>
      <section>
        <h2>2. MahaRERA & informational disclaimer</h2>
        <p>
          Project details shown on this website — including floor plans, carpet areas, saleable areas, configurations, amenities, images, connectivity times and pricing — are <strong>indicative</strong> and based on material provided by developers. They are subject to change and to the final agreement for sale with the developer and the details registered with MahaRERA. Images may be artistic impressions.
        </p>
        <p>
          Nothing on this website is an offer, invitation to offer or contract. Buyers should independently verify all details, including MahaRERA registration at <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noreferrer" className="font-semibold text-gold-deep hover:underline">maharera.maharashtra.gov.in</a>, before making any booking or payment.
        </p>
      </section>
      <section>
        <h2>3. Advisory & brokerage terms</h2>
        <ul>
          <li>We act as a real estate advisor and intermediary between buyers, sellers, tenants, landlords and developers.</li>
          <li>Brokerage or service fees, where applicable, will be communicated and agreed with you in writing before a transaction.</li>
          <li>Our Vastu and legal checks are guidance to support your decision; the final decision to buy, sell or rent rests with you.</li>
          <li>Payments towards property bookings should be made only to the developer or owner through official banking channels, never in cash to any individual.</li>
        </ul>
      </section>
      <section>
        <h2>4. Intellectual property</h2>
        <p>
          The Shree Vastu Realty name, logo, text, design and original content of this website belong to Shree Vastu Realty Pvt Ltd. Project names, logos and images belong to their respective developers. You may not reproduce or use them without written permission.
        </p>
      </section>
      <section>
        <h2>5. Third-party links & services</h2>
        <p>
          The website may link to third-party services such as WhatsApp, Google Maps and the MahaRERA portal. We are not responsible for their content, availability or privacy practices.
        </p>
      </section>
      <section>
        <h2>6. Limitation of liability</h2>
        <p>
          While we take care to keep information accurate and current, we do not guarantee its completeness or accuracy. To the extent permitted by law, Shree Vastu Realty Pvt Ltd is not liable for any loss or damage arising from reliance on website information, from delays or defaults by developers, owners or third parties, or from your use of the website.
        </p>
      </section>
      <section>
        <h2>7. Governing law & jurisdiction</h2>
        <p>
          These terms are governed by the laws of India. Any dispute arising from them or from use of this website is subject to the exclusive jurisdiction of the courts at Navi Mumbai, Maharashtra, India.
        </p>
      </section>
      <section>
        <h2>8. Changes</h2>
        <p>We may update these terms at any time. Continued use of the website after changes means you accept the updated terms.</p>
      </section>
      <section>
        <h2>9. Contact</h2>
        <p>
          <strong>{SITE.name}</strong><br />
          {SITE.address}<br />
          Phone / WhatsApp: <a href={SITE.phoneHref} className="font-semibold text-gold-deep hover:underline">{SITE.phoneShort}</a>
        </p>
      </section>
    </LegalPage>
  );
}
