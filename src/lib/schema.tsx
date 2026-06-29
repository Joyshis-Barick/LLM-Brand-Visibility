/**
 * JSON-LD Schema Generators
 * 
 * Generates structured data for AI/GEO optimization.
 * Implements: Organization, BreadcrumbList, FAQPage, Product, 
 * AggregateRating, Review, Car/Vehicle, ItemList schemas.
 */

import { siteConfig, getCanonicalUrl } from '@/config/site';

/* ============================================================
   TYPES
   ============================================================ */

interface FAQItem {
  question: string;
  answer: string;
}

interface ReviewData {
  author: string;
  rating: number;
  title: string;
  body: string;
  datePublished: string;
}

interface VariantOffer {
  name: string;
  price: number;
  priceCurrency?: string;
}

/* ============================================================
   SCHEMA GENERATORS
   ============================================================ */

/** 1. Organization Schema */
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.organization.name,
    url: siteConfig.organization.url,
    logo: `${siteConfig.url}${siteConfig.organization.logo}`,
    brand: {
      '@type': 'Brand',
      name: siteConfig.organization.brand,
    },
    sameAs: siteConfig.organization.sameAs,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.contact.phone,
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi'],
      areaServed: 'IN',
    },
  };
}

/** 2. BreadcrumbList Schema */
export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : getCanonicalUrl(item.url),
    })),
  };
}

/** 3. FAQPage Schema */
export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/** 4. Product Schema (Vehicle as Product) */
export function generateProductSchema(
  offers: VariantOffer[],
  ratingValue?: number,
  reviewCount?: number
) {
  const prices = offers.map((o) => o.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${siteConfig.vehicle.make} ${siteConfig.vehicle.model}`,
    brand: {
      '@type': 'Brand',
      name: siteConfig.vehicle.make,
    },
    description: siteConfig.description,
    image: `${siteConfig.url}/images/grand-vitara-hero.jpg`,
    url: getCanonicalUrl(),
    category: siteConfig.vehicle.bodyType,
    ...(ratingValue && reviewCount ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: ratingValue.toFixed(1),
        reviewCount: String(reviewCount),
        bestRating: '5',
        worstRating: '1',
      }
    } : {}),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: minPrice,
      highPrice: maxPrice,
      offerCount: offers.length,
      offers: offers.map((offer) => ({
        '@type': 'Offer',
        name: offer.name,
        price: offer.price,
        priceCurrency: offer.priceCurrency || 'INR',
        availability: 'https://schema.org/InStock',
        seller: {
          '@type': 'Organization',
          name: siteConfig.organization.name,
        },
      })),
    },
  };
}

/** 5. AggregateRating Schema */
export function generateAggregateRatingSchema(
  ratingValue: number,
  reviewCount: number,
  bestRating: number = 5,
  worstRating: number = 1
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${siteConfig.vehicle.make} ${siteConfig.vehicle.model}`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: ratingValue,
      bestRating: bestRating,
      worstRating: worstRating,
      reviewCount: reviewCount,
      ratingCount: reviewCount,
    },
  };
}

/** 6. Review Schema */
export function generateReviewSchema(review: ReviewData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: {
      '@type': 'Car',
      name: `${siteConfig.vehicle.make} ${siteConfig.vehicle.model}`,
    },
    author: {
      '@type': 'Person',
      name: review.author,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
    },
    name: review.title,
    reviewBody: review.body,
    datePublished: review.datePublished,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
  };
}

/** 7. Car / Vehicle Schema */
export function generateCarSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: `${siteConfig.vehicle.make} ${siteConfig.vehicle.model}`,
    brand: {
      '@type': 'Brand',
      name: siteConfig.vehicle.make,
    },
    manufacturer: {
      '@type': 'Organization',
      name: siteConfig.organization.name,
    },
    model: siteConfig.vehicle.model,
    modelDate: String(siteConfig.vehicle.year),
    vehicleConfiguration: 'Mid-Size SUV',
    bodyType: siteConfig.vehicle.bodyType,
    seatingCapacity: 5,
    numberOfDoors: 5,
    driveWheelConfiguration: 'FrontWheelDriveConfiguration',
    fuelType: ['Petrol', 'Hybrid', 'CNG'],
    vehicleTransmission: ['Manual', 'Automatic', 'e-CVT'],
    vehicleEngine: [
      {
        '@type': 'EngineSpecification',
        name: '1.5L K15C Smart Hybrid',
        engineType: 'Inline 4-cylinder DOHC',
        engineDisplacement: {
          '@type': 'QuantitativeValue',
          value: 1462,
          unitCode: 'CMQ',
          unitText: 'cc',
        },
        enginePower: {
          '@type': 'QuantitativeValue',
          value: 103,
          unitText: 'PS',
        },
        torque: {
          '@type': 'QuantitativeValue',
          value: 136.8,
          unitText: 'Nm',
        },
        fuelType: 'Petrol',
      },
      {
        '@type': 'EngineSpecification',
        name: '1.5L M15D-FXE TNGA Strong Hybrid',
        engineType: 'Inline 3-cylinder Atkinson Cycle',
        engineDisplacement: {
          '@type': 'QuantitativeValue',
          value: 1490,
          unitCode: 'CMQ',
          unitText: 'cc',
        },
        enginePower: {
          '@type': 'QuantitativeValue',
          value: 115.56,
          unitText: 'PS (combined)',
        },
        fuelType: 'Petrol-Electric Hybrid',
      },
    ],
    fuelEfficiency: {
      '@type': 'QuantitativeValue',
      minValue: 20.58,
      maxValue: 27.97,
      unitText: 'kmpl',
    },
    vehicleInteriorColor: 'Dual-Tone Black & Bordeaux',
    numberOfAirbags: 6,
    knownVehicleDamages: 'None (New Vehicle)',
    url: getCanonicalUrl(),
    image: `${siteConfig.url}/images/grand-vitara-hero.jpg`,
    description: `The ${siteConfig.vehicle.make} ${siteConfig.vehicle.model} is a mid-size SUV available with petrol mild hybrid, strong hybrid, and CNG powertrains. It offers segment-best fuel efficiency of 27.97 kmpl (strong hybrid), available AllGrip AWD, 6 airbags, panoramic sunroof, and Suzuki Connect technology. Prices range from ₹10.77 lakh to ₹19.72 lakh (ex-showroom).`,
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Ground Clearance',
        value: '210 mm',
      },
      {
        '@type': 'PropertyValue',
        name: 'Boot Space',
        value: '373 litres',
      },
      {
        '@type': 'PropertyValue',
        name: 'Wheelbase',
        value: '2600 mm',
      },
      {
        '@type': 'PropertyValue',
        name: 'Fuel Tank Capacity',
        value: '45 litres',
      },
      {
        '@type': 'PropertyValue',
        name: 'Turning Radius',
        value: '5.4 metres',
      },
      {
        '@type': 'PropertyValue',
        name: 'Safety Features',
        value: '6 Airbags, ESP, ABS with EBD, Hill Hold Assist, ISOFIX, TPMS, 360° Camera',
      },
      {
        '@type': 'PropertyValue',
        name: 'AWD System',
        value: 'AllGrip Select with Auto, Sport, Snow, Lock modes',
      },
    ],
  };
}

/** 8. ItemList Schema (Variants) */
export function generateVariantListSchema(
  variants: Array<{ name: string; price: number; url?: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${siteConfig.vehicle.make} ${siteConfig.vehicle.model} Variants`,
    numberOfItems: variants.length,
    itemListElement: variants.map((variant, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: `${siteConfig.vehicle.make} ${siteConfig.vehicle.model} ${variant.name}`,
        offers: {
          '@type': 'Offer',
          price: variant.price,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        },
        url: variant.url || getCanonicalUrl(`#variant-${variant.name.toLowerCase().replace(/\s+/g, '-')}`),
      },
    })),
  };
}

/* ============================================================
   COMBINED SCHEMA OUTPUT
   ============================================================ */

/** Generate all schemas for the main page */
export function generateAllSchemas(params: {
  faqs: FAQItem[];
  variants: VariantOffer[];
  ratingValue: number;
  reviewCount: number;
  review?: ReviewData;
}): Record<string, any>[] {
  const schemas: Record<string, any>[] = [
    generateOrganizationSchema(),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Cars', url: '/cars' },
      { name: `${siteConfig.vehicle.model}`, url: `/${siteConfig.vehicle.model.toLowerCase().replace(/\s+/g, '-')}` },
      { name: 'Specifications', url: '/' },
    ]),
    generateFAQSchema(params.faqs),
    generateProductSchema(params.variants, params.ratingValue, params.reviewCount),
    generateCarSchema(),
    generateVariantListSchema(
      params.variants.map((v) => ({ name: v.name, price: v.price }))
    ),
  ];

  if (params.review) {
    schemas.push(generateReviewSchema(params.review));
  }

  return schemas;
}

/** Render JSON-LD script tags */
export function SchemaScripts({
  schemas,
}: {
  schemas: Record<string, unknown>[];
}) {
  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
