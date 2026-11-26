import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_METADATA } from '../utils/constants';

const Seo = ({
  title,
  description,
  canonical,
  ogType = 'website',
  ogImage,
}) => {
  const pageTitle = title ? `${title} | Subham Kundu` : SITE_METADATA.title;
  const pageDescription = description || SITE_METADATA.description;
  const pageUrl = canonical ? `${SITE_METADATA.siteUrl}${canonical}` : SITE_METADATA.siteUrl;
  const pageImage = ogImage || `${SITE_METADATA.siteUrl}${SITE_METADATA.ogImage}`;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={pageUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:image" content={pageImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageImage} />
    </Helmet>
  );
};

export default Seo;
