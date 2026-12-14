import { notFound } from 'next/navigation';
import Link from 'next/link';
import { servicePackages } from '@/data/proof';
import { areaServedSchema, business } from '@/data/business';
import { getGuide, guidePath } from '@/data/guides';
import { getVideoType, videoTypePath, videoTypes } from '@/data/video-types';
import { breadcrumbs, jsonLd, pageMetadata, siteUrl, startingPrice } from '@/lib/seo';
import { dotList } from '@/lib/text';

// Update 9.13: one page per kind of video (corporate, commercial, social media; event video since Update 9.15), under the video production page.
export const dynamicParams = false;

export function generateStaticParams() {
  return videoTypes.map((type) => ({ type: type.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const page = getVideoType(type);
  if (!page) return {};
  return pageMetadata(page.seoTitle, page.seoDescription, videoTypePath(page.slug));
}

export default async function VideoTypePage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const page = getVideoType(type);
  if (!page) notFound();
  const url = siteUrl + videoTypePath(page.slug);
  const packages = page.packages.flatMap((name) => servicePackages.filter((p) => p.name === name));
  const guides = page.guides.flatMap((slug) => { const guide = getGuide(slug); return guide ? [guide] : []; });
  const others = videoTypes.filter((other) => other.slug !== page.slug);
  const contactHref = `/contact?service=${encodeURIComponent(page.inquiry)}`;

  const offers = packages.flatMap((p) => {
    const price = startingPrice(p.startingAt);
    return price === undefined ? [] : [{
      '@type': 'Offer',
      name: p.name,
      description: p.description,
      priceCurrency: 'USD',
      price,
      priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'USD' },
      url,
    }];
  });
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.h1,
      serviceType: page.name,
      description: page.lead,
      url,
      provider: { '@id': `${siteUrl}/#business` },
      areaServed: areaServedSchema(),
      ...(offers.length ? { offers } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Video Production', path: '/services/video-production' },
      { name: page.name, path: videoTypePath(page.slug) },
    ]),
  ];

  return (
    <article className="detail-page content-section video-type">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/services">Services</Link> / <Link href="/services/video-production">Video production</Link> / <span>{page.name}</span>
      </nav>
      <p className="eyebrow">{dotList([business.base, 'Video production'])}</p>
      <h1>{page.h1}</h1>
      <p className="detail-lead">{page.lead}</p>
      {page.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <div className="detail-actions">
        <Link className="button button--solid" href={contactHref}>Tell me about your video</Link>
        <a className="text-link" href={business.phoneHref}>Call {business.phone}</a>
      </div>

      <section className="video-uses" aria-labelledby="video-uses-heading">
        <h2 id="video-uses-heading">{page.uses.heading}</h2>
        <ul>
          {page.uses.items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}
        </ul>
      </section>

      <section className="service-local" aria-labelledby="video-approach-heading">
        <h2 id="video-approach-heading">{page.approach.heading}</h2>
        {page.approach.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>

      <div className="service-detail-grid">
        <section><h2>What’s included.</h2><ul>{page.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section>
          <h2>Other kinds of video.</h2>
          <ul className="video-type-links">
            {others.map((other) => <li key={other.slug}><Link href={videoTypePath(other.slug)}>{other.h1}</Link></li>)}
            <li><Link href="/services/video-production">All video production services</Link></li>
          </ul>
        </section>
      </div>

      {packages.length > 0 && (
        <section className="detail-packages" aria-label="Starting packages">
          {packages.map((p) => (
            <div key={p.name}>
              <p className="eyebrow">{p.kicker}</p>
              <h2>{p.name}</h2>
              <strong>{p.startingAt || 'Custom quote'}</strong>
              <p>{p.description}</p>
              <ul>{p.includes.map((item) => <li key={item}>{item}</li>)}</ul>
              <Link className="text-link" href={`/contact?service=${encodeURIComponent(p.inquiry)}`}>Ask about this package ↗</Link>
            </div>
          ))}
        </section>
      )}

      {guides.length > 0 && (
        <nav className="service-guides" aria-label="Guides">
          <p className="eyebrow">Guides</p>
          <ul>{guides.map((g) => <li key={g.slug}><Link href={guidePath(g.slug)}><small>{g.topic}</small>{g.h1}</Link></li>)}</ul>
        </nav>
      )}

      <section className="service-faq" aria-labelledby="video-faq-heading">
        <h2 id="video-faq-heading">Questions about {page.name.toLowerCase()}.</h2>
        {page.faqs.map((faq) => (
          <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>
        ))}
      </section>

      <section className="editorial-note">
        <h2>Tell me what the video needs to do.</h2>
        <p>Share the goal, the audience, where it will be shown and your deadline. A reference video you like is the fastest way to agree on tone. You will hear back within two business days with availability and a written quote.</p>
        <div className="detail-actions">
          <Link className="button button--solid" href={contactHref}>Get a quote</Link>
          <Link className="text-link" href="/portfolio">See the portfolio ↗</Link>
        </div>
      </section>
    </article>
  );
}
