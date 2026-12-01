import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck } from "lucide-react";

import heroImg from "@/assets/img/hero.jpg";
import interiorImg from "@/assets/img/interior.jpg";
import { Button } from "@/components/ui/button";
import { EnquiryDialog } from "@/components/site/EnquiryDialog";
import { Eyebrow, PageHero } from "@/components/site/Section";
import { HEADLINE, PUNCH_LINES } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Divesh Hindalekar & Shree Vastu Realty" },
      { name: "description", content: "Founded by Divesh Hindalekar with 10+ years in real estate, Shree Vastu Realty has helped 300+ customers find the right property across Navi Mumbai & Mumbai." },
      { property: "og:title", content: "About Shree Vastu Realty" },
      { property: "og:description", content: "More than property deals. We build trust, one home at a time." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero image={heroImg} eyebrow="About Shree Vastu Realty" title={HEADLINE} intro={PUNCH_LINES.trust} />

      <article className="py-20 sm:py-28">
        <div className="container-site grid gap-20">
          <section className="mx-auto max-w-3xl">
            <p className="font-serif text-3xl leading-snug text-primary sm:text-4xl">
              Finding a property is easy. Finding the <span className="text-gold-deep">RIGHT</span> property is what matters.
            </p>
            <div className="mt-8 grid gap-5 text-lg leading-relaxed text-foreground/80">
              <p>
                At Shree Vastu Realty Pvt Ltd, we believe buying a home or investing in real estate is much more than a financial transaction. It's an emotional decision, a lifetime investment and, for many families, the result of years of hard work and savings.
              </p>
              <p>That's why we approach every property search with one simple principle:</p>
            </div>
            <blockquote className="mt-8 border-l-2 border-gold pl-6 font-serif text-2xl italic text-primary">
              Your money deserves the right decision, not just another deal.
            </blockquote>
          </section>

          <section className="grid items-center gap-12 lg:grid-cols-2">
            <img src={interiorImg} alt="A calm, sunlit home interior" loading="lazy" width={1200} height={900} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card" />
            <div>
              <Eyebrow>Founder & track record</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold text-primary sm:text-4xl">Divesh Hindalekar</h2>
              <p className="mt-1 text-sm font-medium text-gold-deep">Founder · 10+ years in real estate · 300+ customers</p>
              <div className="mt-6 grid gap-4 leading-relaxed text-foreground/80">
                <p>
                  Founded by <strong className="text-primary">Divesh Hindalekar</strong>, with over 10 years of experience in the real estate industry, we have helped more than 300 customers find their ideal homes and properties across Navi Mumbai and Mumbai.
                </p>
                <p>
                  Our approach is simple yet different. We don't believe in pushing properties just to close a transaction. We first understand your requirements, budget, lifestyle, future plans and expectations. Based on that, we guide you towards properties that genuinely make sense for you.
                </p>
                <p>
                  Because at the end of the day, it's your hard-earned money, your future and your home. And we take that responsibility seriously.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-primary px-6 py-14 text-primary-foreground sm:px-14">
            <div className="mx-auto max-w-3xl">
              <Eyebrow light>Our standard</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">No Shortcuts. No Compromises. <span className="text-gold">Only the Right Properties.</span></h2>
              <div className="mt-6 grid gap-4 text-lg leading-relaxed text-primary-foreground/80">
                <p>
                  One thing we never compromise on is trust. We deal exclusively in Vastu-compliant and legally approved properties. We believe that a beautiful home should also offer peace of mind, legal clarity and confidence in your investment.
                </p>
                <p>
                  We would rather help you wait for the right property than push you into the wrong one. Because a property deal might last a few weeks, but the decision stays with you for years.
                </p>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-3xl text-center">
            <Eyebrow>Our mission</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-primary sm:text-5xl">
              <span className="text-gold-gradient">10,000 Dreams.</span> One Commitment.
            </h2>
            <div className="mt-6 grid gap-4 text-lg leading-relaxed text-foreground/80">
              <p>
                Our mission is ambitious, but deeply personal. We aim to help 10,000 people buy the right homes and offices across Navi Mumbai and Mumbai—not by selling more properties, but by helping more people make informed, safe and meaningful real estate decisions.
              </p>
              <p>
                Every customer we guide, every family that gets its dream home and every business that finds its right workspace brings us one step closer to that mission.
              </p>
            </div>
          </section>

          <section className="rounded-3xl border border-gold/40 bg-secondary px-6 py-14 sm:px-14">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold text-primary sm:text-4xl">Let's Find Your Right Address.</h2>
              <p className="mt-5 text-lg leading-relaxed text-foreground/80">
                Whether you are buying your first home, upgrading to a bigger one, looking for a commercial office or exploring real estate opportunities in Navi Mumbai and Mumbai, we are here to make the journey simpler, safer and more transparent.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-foreground/80">
                Because we don't just want to be remembered for the property we helped you buy. We want to be remembered for the advice that helped you buy it right.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <EnquiryDialog><Button size="xl"><CalendarCheck /> Book a Site Visit</Button></EnquiryDialog>
                <Button asChild variant="outline" size="xl"><Link to="/projects">See running projects</Link></Button>
              </div>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
