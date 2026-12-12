import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import GuideText from '@/components/GuideText';
import { business } from '@/data/business';
import { getGuide, guidePath, guides, readingMinutes, type GuideImage } from '@/data/guides';
import { blurProps } from '@/lib/blur';
import { brandShareImage, breadcrumbs, jsonLd, pageMetadata, siteUrl } from '@/lib/seo';

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const metadata = guide.image
    ? pageMetadata(guide.title, guide.description, guidePath(slug), guide.image.src, guide.image.alt)
    : pageMetadata(guide.title, guide.description, guidePath(slug));
  // Update 9.13: search results cut titles at about 60 characters. Long guide titles drop the " | Morse Media"
  // suffix so the words people searched for stay visible (the site name still shows above the result).
  return guideTitleFits(guide.title) ? metadata : { ...metadata, title: { absolute: guide.title } };
}

const BRAND_SUFFIX = ' | Morse Media';
/** True when the guide's title still fits in a search result with the brand suffix added. */
function guideTitleFits(title: string) {
  return (title + BRAND_SUFFIX).length <= 60;
}

function Figure({ image, priority = false }: { image: GuideImage; priority?: boolean }) {
  return (
    <figure className="guide-figure">
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} priority={priority} sizes="(max-width: 900px) 100vw, 860px" {...blurProps(image.src)} />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

const longDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const anchor = (text: string) => text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const url = siteUrl + guidePath(slug);
  const related = guide.related.flatMap((s) => { const g = getGuide(s); return g ? [g] : []; });
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.description,
      url,
      mainEntityOfPage: url,
      image: siteUrl + (guide.image?.src ?? brandShareImage),
      datePublished: guide.published,
      dateModified: guide.updated,
      author: { '@type': 'Person', '@id': `${siteUrl}/#bradley-morse`, name: business.owner, url: `${siteUrl}/about` },
      publisher: { '@id': `${siteUrl}/#business` },
    },
    ...(guide.faqs?.length ? [{
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: plain(faq.answer) } })),
    }] : []),
    breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }, { name: guide.title, path: guidePath(slug) }]),
  ];

  return (
    <article className="detail-page content-section guide-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/guides">Guides</Link> / <span>{guide.topic}</span></nav>
      <p className="eyebrow">{guide.eyebrow}</p>
      <h1>{guide.h1}</h1>
      <p className="detail-lead">{guide.lead}</p>
      <p className="guide-byline">By <Link href="/about">{business.owner}</Link> · Updated <time dateTime={guide.updated}>{longDate(guide.updated)}</time> · {readingMinutes(guide)} min read</p>
      {guide.image && guide.sections[0]?.image?.src !== guide.image.src && <Figure image={guide.image} priority />}

      <nav className="guide-contents" aria-label="In this guide">
        <h2>In this guide</h2>
        <ol>{guide.sections.map((section) => <li key={section.heading}><a href={`#${anchor(section.heading)}`}>{section.heading}</a></li>)}</ol>
      </nav>

      <div className="guide-body">
        {guide.sections.map((section, index) => (
          <section key={section.heading} aria-labelledby={anchor(section.heading)}>
            <h2 id={anchor(section.heading)}>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}><GuideText text={paragraph} /></p>)}
            {section.list && <ul>{section.list.map((item) => <li key={item}><GuideText text={item} /></li>)}</ul>}
            {section.image && <Figure image={section.image} priority={index === 0 && !guide.image} />}
          </section>
        ))}

        {guide.faqs?.length ? (
          <section className="guide-faqs" aria-labelledby="guide-faqs">
            <h2 id="guide-faqs">Quick answers</h2>
            {guide.faqs.map((faq) => (
              <details key={faq.question}><summary>{faq.question}</summary><p><GuideText text={faq.answer} /></p></details>
            ))}
          </section>
        ) : null}

        {guide.sources?.length ? (
          <section className="guide-sources" aria-labelledby="guide-sources">
            <h2 id="guide-sources">Sources</h2>
            <ul>{guide.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener">{source.label}</a></li>)}</ul>
          </section>
        ) : null}
      </div>

      <section className="editorial-note guide-cta">
        <h2>{guide.cta.heading}</h2>
        <p>{guide.cta.text}</p>
        <div className="detail-actions">
          <Link className="button button--solid" href={guide.cta.href}>{guide.cta.label}</Link>
          {guide.cta.secondary && <Link className="text-link" href={guide.cta.secondary.href}>{guide.cta.secondary.label} ↗</Link>}
        </div>
      </section>

      {related.length > 0 && (
        <nav className="guide-related" aria-label="More guides">
          <h2>More guides</h2>
          <ul>{related.map((g) => <li key={g.slug}><Link href={guidePath(g.slug)}><small>{g.topic}</small>{g.h1}</Link></li>)}</ul>
          <Link className="text-link" href="/guides">All guides ↗</Link>
        </nav>
      )}
    </article>
  );
}
