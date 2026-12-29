import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/remix/Navbar';
import { HeroSection } from './components/remix/HeroSection';
import { ProblemSection } from './components/remix/ProblemSection';
import { SolutionSection } from './components/remix/SolutionSection';
import { BeforeAfterSection } from './components/remix/BeforeAfterSection';
import { TimeSavingsSection } from './components/remix/TimeSavingsSection';
import { BenefitsSection } from './components/remix/BenefitsSection';
import { FeaturesSection } from './components/remix/FeaturesSection';
import { ContinuousDevSection } from './components/remix/ContinuousDevSection';
import { TestimonialsSection } from './components/remix/TestimonialsSection';
import { PricingSection } from './components/remix/PricingSection';
import { FaqSection } from './components/remix/FaqSection';
import { SocialCommunitySection } from './components/remix/SocialCommunitySection';
import { FinalCtaSection } from './components/remix/FinalCtaSection';
import { Footer } from './components/remix/Footer';
import { SITE_CONTENT } from './data/remixLandingContent';
import { landingLinks } from './data/landingContent';
import { useLandingLanguage } from './hooks/useLandingLanguage';
import { useRegionalPricing } from './hooks/useRegionalPricing';
import './landing.css';

const LEGACY_HASH_ALIASES: Record<string, string> = {
  beranda: 'home',
  'galeri-format': 'features',
  fitur: 'features',
  'cara-beli': 'pricing',
  'pilihan-paket': 'pricing',
};

export default function LandingPage() {
  const { language, preferredLanguage, setLanguage, copy } = useLandingLanguage();
  const pricing = useRegionalPricing();
  const quote = pricing.status === 'ready' ? pricing.quote : null;
  const country = quote?.country;

  const content = SITE_CONTENT[language];

  // Auto-select Indonesian or English based on detected country unless user explicitly chose a language.
  useEffect(() => {
    if (country && preferredLanguage === null) {
      setLanguage(country === 'ID' ? 'id' : 'en', { persist: false });
    }
  }, [country, preferredLanguage, setLanguage]);

  useEffect(() => {
    const previousLang = document.documentElement.lang;
    const previousTitle = document.title;
    document.documentElement.lang = language;
    document.title = copy(
      'AU Toolkit | Editor Visual Cerita Alternate Universe',
      'AU Toolkit | Create More. Edit Less.'
    );
    return () => {
      document.documentElement.lang = previousLang;
      document.title = previousTitle;
    };
  }, [language, copy]);

  useEffect(() => {
    document.documentElement.classList.add('au-landing-document');
    let scrollFrame = 0;
    const scrollToHash = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        try {
          const rawId = decodeURIComponent(window.location.hash.slice(1));
          const resolvedId = LEGACY_HASH_ALIASES[rawId] || rawId;
          if (resolvedId) {
            document.getElementById(resolvedId)?.scrollIntoView({ block: 'start', behavior: 'instant' });
          }
        } catch {
          // Ignore malformed hash fragments.
        }
      });
    };
    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => {
      cancelAnimationFrame(scrollFrame);
      window.removeEventListener('hashchange', scrollToHash);
      document.documentElement.classList.remove('au-landing-document');
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleStartCreating = () => {
    window.location.assign(landingLinks.editor);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="au-landing min-h-screen bg-white text-[#252033]">
        <a className="landing-skip-link" href="#landing-content">
          {copy('Lewati ke konten', 'Skip to content')}
        </a>

        <Navbar
          content={content.nav}
          language={language}
          onChangeLanguage={(lang) => setLanguage(lang)}
          onNavigatePricing={() => scrollToSection('pricing')}
        />

        <main id="landing-content">
          <HeroSection
            content={content.hero}
            onStartCreating={handleStartCreating}
            onExplorePremium={() => scrollToSection('pricing')}
          />

          <ProblemSection content={content.problem} />

          <SolutionSection content={content.solution} />

          <BeforeAfterSection content={content.beforeAfter} />

          <TimeSavingsSection
            content={content.timeSavings}
            language={language}
            quote={quote}
            onExplorePricing={() => scrollToSection('pricing')}
          />

          <BenefitsSection content={content.benefits} />

          <FeaturesSection content={content.features} />

          <ContinuousDevSection content={content.continuousDev} />

          <TestimonialsSection
            content={content.testimonials}
            onJoinNow={() => scrollToSection('pricing')}
          />

          <PricingSection
            content={content.pricing}
            language={language}
            pricingStatus={pricing.status}
            quote={quote}
            onRetryPricing={pricing.retry}
          />

          <FaqSection content={content.faq} />

          <SocialCommunitySection content={content.socialCommunity} />

          <FinalCtaSection
            content={content.finalCta}
            onGetStarted={() => scrollToSection('pricing')}
          />
        </main>

        <Footer
          content={content.footer}
          navLinks={content.nav.links}
          socialChannels={content.socialCommunity.channels}
          whatsappChannel={content.socialCommunity.whatsappChannel}
        />
      </div>
    </MotionConfig>
  );
}
