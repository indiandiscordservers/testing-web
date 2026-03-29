import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { AuthoritySection } from '@/components/sections/AuthoritySection';
import { WhyeCafeSection } from '@/components/sections/WhyeCafeSection';
import { GamingSection } from '@/components/sections/GamingSection';
import { BeyondGamingSection } from '@/components/sections/BeyondGamingSection';
import { WhyChooseSection } from '@/components/sections/WhyChooseSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { FinalCTASection } from '@/components/sections/FinalCTASection';
import { FooterSection } from '@/components/sections/FooterSection';

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "eCafe",
  url: "https://ecafe.gg",
  logo: "https://ecafe.gg/favicon.ico",
  description:
    "India's most active Discord server for gaming, anime, and casual hangouts. 130K+ members strong.",
  sameAs: ["https://discord.com/invite/ecafe"],
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "eCafe",
  url: "https://ecafe.gg",
  description:
    "Join eCafe — the best Indian Discord server for gaming, chilling, and hangouts.",
};

const Index = () => {
  return (
    <main className="min-h-screen bg-background transition-theme">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AuthoritySection />
      <WhyeCafeSection />
      <section id="gaming">
        <GamingSection />
      </section>
      <section id="community">
        <BeyondGamingSection />
      </section>
      <WhyChooseSection />
      <section id="faq">
        <FAQSection />
      </section>
      <FinalCTASection />
      <FooterSection />

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
    </main>
  );
};

export default Index;
