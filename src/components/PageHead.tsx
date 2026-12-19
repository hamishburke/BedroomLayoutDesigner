import { SITE, absoluteUrl, type PageMeta } from '../content/site';

/** JSON inside a script element must not be able to close it. */
const toJsonLd = (graph: readonly object[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

interface PageHeadProps {
  meta: PageMeta;
  type?: 'website' | 'article';
  graph: readonly object[];
}

export default function PageHead({ meta, type = 'website', graph }: PageHeadProps) {
  const url = absoluteUrl(meta.path);
  const image = absoluteUrl(SITE.image);
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={SITE.imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(graph) }} />
    </>
  );
}
