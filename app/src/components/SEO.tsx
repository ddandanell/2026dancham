import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  canonical?: string
  ogImage?: string
  ogType?: 'website' | 'article' | 'organization'
  noindex?: boolean
  children?: React.ReactNode
}

const defaultDescription = 'DanCham connects Danish innovation with Indonesian opportunity. 40+ years of connecting business communities between Denmark and Indonesia.'
const defaultImage = 'https://dancham.id/og-image.jpg'
const siteUrl = 'https://dancham.id'

export default function SEO({
  title,
  description = defaultDescription,
  keywords,
  canonical,
  ogImage = defaultImage,
  ogType = 'website',
  noindex = false,
  children,
}: SEOProps) {
  const fullTitle = title ? `${title} | DanCham` : 'DanCham — Danish-Indonesian Business Chamber'
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullCanonical} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="DanCham" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullCanonical} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {children}
    </Helmet>
  )
}
