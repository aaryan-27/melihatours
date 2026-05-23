import { Helmet } from 'react-helmet-async';
import { BRAND } from '../utils/whatsapp';

const SEO = ({
  title,
  description,
  image,
  path = '',
  schema = null,
  keywords,
}) => {
  const fullTitle = title ? `${title} — ${BRAND.name}` : `${BRAND.name} — Luxury Kashmir Tours & Houseboats`;
  const desc = description || 'Premium Kashmir tour packages, luxury houseboats, honeymoon trips and adventure experiences crafted by local Kashmir experts.';
  const url = `https://melihatours.com${path}`;
  const ogImage = image || '/logo.png';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
};

export default SEO;
