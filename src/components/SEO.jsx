import React from "react";
import { Helmet } from "react-helmet-async";

const SEO = ({ title, description, path = "", schemaJson }) => {
  const siteUrl = "https://meditechpharma.com";
  const fullUrl = `${siteUrl}${path}`;
  const defaultTitle = "MediTech Pharma Machinery | Advanced Manufacturing Solutions";
  const defaultDesc = "Premium manufacturer of cGMP-compliant pharmaceutical machinery for tablet compression, liquid filling, capsule filling, packaging, and inspection.";
  const displayTitle = title ? `${title} | MediTech` : defaultTitle;
  const displayDesc = description || defaultDesc;

  // Standard organization/local business schema
  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "MediTech Pharma Machinery",
    "image": `${siteUrl}/assets/images/hero_pharma_line.png`,
    "description": defaultDesc,
    "telephone": "+917600583156",
    "email": "info@tarasaka.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Changodar GIDC Area",
      "addressLocality": "Ahmedabad",
      "addressRegion": "Gujarat",
      "postalCode": "382213",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 22.9123,
      "longitude": 72.4567
    },
    "url": siteUrl,
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  return (
    <Helmet>
      {/* Title */}
      <title>{displayTitle}</title>
      
      {/* Meta tags */}
      <meta name="description" content={displayDesc} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={displayTitle} />
      <meta property="og:description" content={displayDesc} />
      <meta property="og:image" content={`${siteUrl}/assets/images/hero_pharma_line.png`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={displayTitle} />
      <meta name="twitter:description" content={displayDesc} />
      <meta name="twitter:image" content={`${siteUrl}/assets/images/hero_pharma_line.png`} />

      {/* Schema.org Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schemaJson || defaultSchema)}
      </script>
    </Helmet>
  );
};

export default SEO;
