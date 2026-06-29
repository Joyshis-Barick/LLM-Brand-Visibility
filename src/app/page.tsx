import { faqItems } from '@/data/faqs';
import { variants } from '@/data/variants';
import { reviewData } from '@/data/reviews';
import { generateAllSchemas, SchemaScripts } from '@/lib/schema';

// Sections
import HeroSection from '@/components/sections/HeroSection';
import ExecutiveSummary from '@/components/sections/ExecutiveSummary';
import QuickFacts from '@/components/sections/QuickFacts';
import PowertrainStory from '@/components/sections/PowertrainStory';
import SpecificationsSection from '@/components/sections/SpecificationsSection';
import QuestionAnswerSection from '@/components/sections/QuestionAnswerSection';
import VariantExplorer from '@/components/sections/VariantExplorer';
import FeaturesSection from '@/components/sections/FeaturesSection';
import ProsConsSection from '@/components/sections/ProsConsSection';
import ExpertVerdict from '@/components/sections/ExpertVerdict';
import UserReviewIntelligence from '@/components/sections/UserReviewIntelligence';
import OwnershipSection from '@/components/sections/OwnershipSection';
import ComparisonHub from '@/components/sections/ComparisonHub';
import FAQSection from '@/components/sections/FAQSection';
import PeopleAlsoAsk from '@/components/sections/PeopleAlsoAsk';
import InternalLinkHub from '@/components/sections/InternalLinkHub';
import BookingDealerSection from '@/components/sections/BookingDealerSection';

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
    rating: reviewData.expertRating,
    title: 'Maruti Suzuki Grand Vitara Review: The Practical Hybrid King',
    body: reviewData.expertVerdict.overallVerdict + ' ' + reviewData.expertVerdict.valueAssessment,
    datePublished: '2026-06-28',
  };

  const schemas = generateAllSchemas({
    faqs: faqList,
    variants: variantOffers,
    ratingValue: reviewData.overallRating,
    reviewCount: reviewData.totalReviews,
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

        {/* Tabbed Tech Specifications */}
        <SpecificationsSection />

        {/* GEO query-optimized Q&A article blocks */}
        <QuestionAnswerSection />

        {/* Variant explorer, filter & sort engine */}
        <VariantExplorer />

        {/* Tabbed category features list */}
        <FeaturesSection />

        {/* Pros & Cons card grid */}
        <ProsConsSection />

        {/* Expert scorecards & buying profiles */}
        <ExpertVerdict />

        {/* Owner rating dashboards & sentiment metrics */}
        <UserReviewIntelligence />

        {/* Warranty cover & service cost maintenance sheets */}
        <OwnershipSection />

        {/* Comparison hub matrices vs 5 rivals */}
        <ComparisonHub />

        {/* Inline Booking test drives & dealership inquiries */}
        <BookingDealerSection />

        {/* FAQ HTML accordion panels */}
        <FAQSection />

        {/* Google PAA panels */}
        <PeopleAlsoAsk />

        {/* Anchor link navigation directories */}
        <InternalLinkHub />
      </main>
    </>
  );
}
export const revalidate = 604800; // Server-side cache for 1 week since specifications are static
