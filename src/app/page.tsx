import { faqItems } from '@/data/faqs';
import { variants } from '@/data/variants';
import { generateAllSchemas, SchemaScripts } from '@/lib/schema';

// Sections
import HeroSection from '@/components/sections/HeroSection';
import ExecutiveSummary from '@/components/sections/ExecutiveSummary';
import QuickFacts from '@/components/sections/QuickFacts';
import PowertrainStory from '@/components/sections/PowertrainStory';
import YourVitara from '@/components/sections/YourVitara';
import SpecificationsSection from '@/components/sections/SpecificationsSection';
import VariantExplorer from '@/components/sections/VariantExplorer';
import FeaturesSection from '@/components/sections/FeaturesSection';
import OwnershipSection from '@/components/sections/OwnershipSection';
import ComparisonHub from '@/components/sections/ComparisonHub';
import FAQSection from '@/components/sections/FAQSection';

export default function Home() {
  // Prep JSON-LD schema parameters
  const faqList = faqItems.map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  const variantOffers = variants.map((v) => ({
    name: v.name,
    price: v.price,
  }));

  // Define a featured expert review for the review schema
  const featuredReview = {
    author: 'GV Specs Editorial Team',
    rating: 4.0,
    title: 'Maruti Suzuki Grand Vitara Review: The Practical Hybrid King',
    body: 'The Maruti Suzuki Grand Vitara offers excellent value for money in the mid-size SUV segment. The strong hybrid variant is the standout choice, delivering unmatched fuel efficiency with Toyota-derived reliability.',
    datePublished: '2026-06-28',
  };

  const schemas = generateAllSchemas({
    faqs: faqList,
    variants: variantOffers,
    ratingValue: 4.0,
    reviewCount: 2847,
    review: featuredReview,
  });

  return (
    <>
      {/* Schema Injection */}
      <SchemaScripts schemas={schemas} />

      <main className="min-h-screen">
        {/* H1 is in HeroSection to comply with SEO best practices */}
        <HeroSection />
        
        {/* Horizontal Spec Strip */}
        <ExecutiveSummary />

        {/* Facts Summary */}
        <QuickFacts />

        {/* Powertrain Storytelling Section */}
        <PowertrainStory />

        {/* Your Vitara Color Configurator Section */}
        <YourVitara />

        {/* Tabbed Tech Specifications */}
        <SpecificationsSection />

        {/* Variant explorer, filter & sort engine */}
        <VariantExplorer />

        {/* Tabbed category features list */}
        <FeaturesSection />

        {/* Warranty cover & service cost maintenance sheets */}
        <OwnershipSection />

        {/* Comparison hub matrices vs 5 rivals */}
        <ComparisonHub />

        {/* FAQ HTML accordion panels */}
        <FAQSection />
      </main>
    </>
  );
}
export const revalidate = 604800; // Server-side cache for 1 week since specifications are static
