import { notFound } from 'next/navigation';
import Link from 'next/link';
import { servicePages, servicePath } from '@/data/services';
import Image from 'next/image';
import { servicePackages, showreel, websiteCarePlan } from '@/data/proof';
import { websiteConceptPhone, websiteConcepts } from '@/data/website-concepts';
import { areaServedSchema, business } from '@/data/business';
import { areas } from '@/data/areas';
import VideoEmbed from '@/components/VideoEmbed';
import { caseStudiesForService } from '@/data/case-studies';
import CaseStudyGrid from '@/components/CaseStudyGrid';
import { pageMetadata, siteUrl, jsonLd, breadcrumbs, startingPrice } from '@/lib/seo';
import { NBSP, dotList, keepTogether } from '@/lib/text';
import { getGuide, guidePath } from '@/data/guides';
import ListingVideo from '@/components/ListingVideo';
import { videoWork } from '@/data/video-work';
import { videoTypePath, videoTypes } from '@/data/video-types';
import { photoTypePath, photoTypes } from '@/data/photo-types';
import { isoDuration } from '@/data/real-estate-portfolio';
import { blurProps } from '@/lib/blur';

export function generateStaticParams() {
  // Real estate has its own landing page at /real-estate (next.config.ts redirects the old path).
  return servicePages.filter((s) => s.slug !== 'real-estate').map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = servicePages.find((entry) => entry.slug === slug);
  if (!s) return {};
  return pageMetadata(s.seoTitle, s.seoDescription, `/services/${slug}`);
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = servicePages.find((entry) => entry.slug === slug);
  if (!s) notFound();
  const packages = servicePackages.filter((p) => p.service === slug);
  const offers = packages
    .map((p) => ({ p, price: startingPrice(p.startingAt) }))
    .filter((entry) => entry.price !== undefined)
    .map(({ p, price }) => ({
      '@type': 'Offer',
      name: p.name,
      description: p.description,
      priceCurrency: 'USD',
      price,
      priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'USD' },
      url: `${siteUrl}/services/${slug}`,
    }));
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.name,
      serviceType: slug === 'websites' ? 'Small business website design' : s.type,
      description: `${s.intro} ${s.copy}`,
      url: `${siteUrl}/services/${slug}`,
      provider: { '@id': `${siteUrl}/#business` },
      areaServed: areaServedSchema(),
      ...(offers.length ? { offers } : {}),
    },
    ...(s.faqs?.length ? [{
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
    }] : []),
    breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.name, path: `/services/${slug}` }]),
    // Update 9.13: the video page shows real video work; describe each film for video search.
    ...(slug === 'video-production' ? videoWork.map((work) => ({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: work.title,
      description: work.video.description,
      thumbnailUrl: siteUrl + work.video.poster,
      contentUrl: siteUrl + work.video.src,
      uploadDate: work.video.uploadDate,
      duration: isoDuration(work.video.duration),
      width: work.video.width,
      height: work.video.height,
      creator: { '@id': `${siteUrl}/#business` },
    })) : []),
  ];
  const contactHref = `/contact?service=${encodeURIComponent(s.type)}`;
  const guides = (s.guides ?? []).flatMap((g) => { const guide = getGuide(g); return guide ? [guide] : []; });
  const localAreas = areas.filter((area) => area.focus.some((entry) => entry.service === slug));

  return (
    <article className="detail-page content-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / <span>{s.name}</span></nav>
      <p className="eyebrow">{dotList([business.base, business.region])}</p>
      <h1>{s.h1}</h1>
      <p className="detail-lead">{s.intro}</p>
      {packages.length > 0 && (
        <p className="detail-from">{packages.map((p) => `${p.name}${NBSP}· ${keepTogether(p.startingAt || 'Custom quote')}`).join(`${NBSP}/ `)}</p>
      )}
      <p>{s.copy}</p>
      <div className="detail-actions">
        <Link className="button button--solid" href={contactHref}>Tell me about your project</Link>
        {slug === 'real-estate'
          ? <Link className="text-link" href="/real-estate">Realtor guide, prep checklist &amp; FAQ ↗</Link>
          : packages.length > 0 && <Link className="text-link" href="/services#packages">Compare packages ↗</Link>}
      </div>
      <div className="service-detail-grid">
        <section><h2>What we can create.</h2><ul>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul></section>
        <section><h2>How it comes together.</h2><ol>{s.steps.map((d) => <li key={d}>{d}</li>)}</ol></section>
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
      {slug === 'websites' && (
        <section className="website-care" aria-labelledby="website-care-heading">
          <div>
            <p className="eyebrow">After launch</p>
            <h2 id="website-care-heading">{websiteCarePlan.name}</h2>
            <strong>{websiteCarePlan.startingAt}</strong>
            <p>{websiteCarePlan.description} Domain and hosting stay in your name either way.</p>
          </div>
          <ul>{websiteCarePlan.includes.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      )}
      {slug === 'websites' && (
        <section className="website-concepts" aria-labelledby="website-concepts-heading">
          <p className="eyebrow">Concept designs</p>
          <h2 id="website-concepts-heading">See a homepage idea before you decide.</h2>
          <p className="website-concepts__intro">These homepages are for made-up businesses. They show the kind of free homepage idea Morse Media puts together for a real business before the first call. The shaded boxes are where photos of your own place and work go.</p>
          <div className="website-concepts__grid">
            {websiteConcepts.map((concept) => (
              <figure className="website-concepts__item" key={concept.src}>
                <span className="website-concepts__frame">
                  <Image src={concept.src} alt={concept.alt} width={concept.width} height={concept.height} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 380px" {...blurProps(concept.src)} />
                </span>
                <figcaption><small>{concept.kind} · concept</small><strong>{concept.name}</strong><span>{concept.notes}</span></figcaption>
              </figure>
            ))}
          </div>
          <div className="website-concepts__phone">
            <span className="website-concepts__phone-frame">
              <Image src={websiteConceptPhone.src} alt={websiteConceptPhone.alt} width={websiteConceptPhone.width} height={websiteConceptPhone.height} sizes="240px" {...blurProps(websiteConceptPhone.src)} />
            </span>
            <div>
              <h3>Built for the phone first.</h3>
              <p>Most people find a local business on their phone, so every layout is checked at phone size: the phone number and address at the top, buttons big enough to tap, and pages that load quickly on a cell signal.</p>
              <p>This website, morsemedia.co, is designed, written, photographed and built by Morse Media, too.</p>
            </div>
          </div>
        </section>
      )}
      {slug === 'photography' && (
        <nav className="video-types-nav" aria-labelledby="photo-types-heading">
          <h2 id="photo-types-heading">Kinds of photography.</h2>
          <ul>
            {photoTypes.map((type) => (
              <li key={type.slug}>
                <Link href={photoTypePath(type.slug)}><strong>{type.h1}</strong><span>{type.lead}</span></Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {slug === 'video-production' && (
        <nav className="video-types-nav" aria-labelledby="video-types-heading">
          <h2 id="video-types-heading">Kinds of video.</h2>
          <ul>
            {videoTypes.map((type) => (
              <li key={type.slug}>
                <Link href={videoTypePath(type.slug)}><strong>{type.h1}</strong><span>{type.lead}</span></Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {slug === 'video-production' && videoWork.length > 0 && (
        <section className="video-work" aria-labelledby="video-work-heading">
          <p className="eyebrow">Recent video work</p>
          <h2 id="video-work-heading">Watch the work.</h2>
          <div className="video-work__grid">
            {videoWork.map((work) => (
              <div className="video-work__item" key={work.title}>
                <ListingVideo video={work.video} listingTitle={work.title} sizes="(max-width: 900px) 100vw, 640px" placeholder={blurProps(work.video.poster).blurDataURL} />
                <p className="eyebrow">{work.eyebrow}</p>
                <h3>{work.title}</h3>
                <p>{work.summary}</p>
                {work.link && <Link className="text-link" href={work.link.href}>{work.link.label} ↗</Link>}
              </div>
            ))}
          </div>
          <p className="video-work__more">Client video for regional retailers, including promotions, product features and social edits for Love’s Bedding &amp; Furniture, is in the <Link href="/portfolio">portfolio</Link>.</p>
        </section>
      )}
      {slug === 'video-production' && showreel.url && (
        <section className="detail-reel" aria-label="Showreel"><VideoEmbed url={showreel.url} title={showreel.title} /></section>
      )}
      {s.localCopy && (
        <section className="service-local" aria-labelledby="service-local-heading">
          <h2 id="service-local-heading">{s.localCopy.heading}</h2>
          {s.localCopy.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </section>
      )}
      {guides.length > 0 && (
        <nav className="service-guides" aria-label="Guides">
          <p className="eyebrow">Guides</p>
          <ul>{guides.map((g) => <li key={g.slug}><Link href={guidePath(g.slug)}><small>{g.topic}</small>{g.h1}</Link></li>)}</ul>
        </nav>
      )}
      <CaseStudyGrid studies={caseStudiesForService(slug)} eyebrow="Recent projects" heading={`${s.type[0].toUpperCase()}${s.type.slice(1)} in practice.`} />
      {s.faqs && s.faqs.length > 0 && (
        <section className="service-faq" aria-labelledby="service-faq-heading">
          <h2 id="service-faq-heading">Questions about {s.name.toLowerCase()}.</h2>
          {s.faqs.map((faq) => (
            <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>
          ))}
        </section>
      )}
      {localAreas.length > 0 && (
        <section className="service-areas" aria-label={`${s.name} by area`}>
          <p className="eyebrow">Popular across {business.region}</p>
          <p>{s.name} for businesses in {localAreas.map((area) => area.name).join(', ')} — and anywhere else in the {business.city} area.</p>
          <nav className="service-links" aria-label="Areas served">
            {localAreas.map((area) => <Link key={area.slug} href={`/areas/${area.slug}`}>{area.name} ↗</Link>)}
          </nav>
        </section>
      )}
      <section className="editorial-note">
        <h2>Before we start.</h2>
        <p>{s.faq}</p>
        {slug === 'websites'
          ? <Link className="text-link" href={contactHref}>Ask for a free homepage idea ↗</Link>
          : <Link className="text-link" href={slug === 'real-estate' ? '/contact?service=Real%20estate%20photo%20%26%20video' : '/portfolio'}>{slug === 'real-estate' ? 'Ask about availability' : 'Explore selected client work'} ↗</Link>}
      </section>
      <nav className="service-links" aria-label="Other creative services">
        {servicePages.filter((p) => p.slug !== slug).map((p) => <Link key={p.slug} href={servicePath(p.slug)}>{p.name} ↗</Link>)}
        <Link href="/areas">Areas served ↗</Link>
      </nav>
    </article>
  );
}
