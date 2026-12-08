import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CalendarCheck, Clock, Home, Layers, MapPin } from 'lucide-react';
import ListingCards from '@/components/ListingCards';
import { ContactForm } from '@/components/Forms';
import { servicePackages } from '@/data/proof';
import { listings } from '@/data/real-estate-portfolio';
import { getRealEstateTown, realEstateTownPath, realEstateTowns } from '@/data/real-estate-towns';
import { getGuide, guidePath } from '@/data/guides';
import { listingPrepPage } from '@/data/listing-prep';
import { business } from '@/data/business';
import { breadcrumbs, jsonLd, pageMetadata, siteUrl, startingPrice } from '@/lib/seo';
import { dotList } from '@/lib/text';

export const dynamicParams = false;

export function generateStaticParams() {
  return realEstateTowns.map((town) => ({ town: town.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ town: string }> }) {
  const { town: slug } = await params;
  const town = getRealEstateTown(slug);
  if (!town) return {};
  return pageMetadata(town.title, town.description, realEstateTownPath(slug));
}

const packages = servicePackages.filter((p) => p.service === 'real-estate');

export default async function RealEstateTownPage({ params }: { params: Promise<{ town: string }> }) {
  const { town: slug } = await params;
  const town = getRealEstateTown(slug);
  if (!town) notFound();
  const url = siteUrl + realEstateTownPath(slug);
  const listing = packages[0];
  const guides = town.guides.flatMap((s) => { const g = getGuide(s); return g ? [g] : []; });
  const others = realEstateTowns.filter((t) => t.slug !== slug);
  const offers = packages
    .map((p) => ({ p, price: startingPrice(p.startingAt) }))
    .filter((entry) => entry.price !== undefined)
    .map(({ p, price }) => ({ '@type': 'Offer', name: p.name, description: p.description, price, priceCurrency: 'USD' }));
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Real estate photography & video in ${town.name}, ${business.stateCode}`,
      serviceType: 'Real estate photography',
      description: town.description,
      url,
      provider: { '@id': `${siteUrl}/#business` },
      areaServed: town.towns.map((name) => ({ '@type': 'Place', name: `${name}, ${business.stateCode}` })),
      audience: { '@type': 'BusinessAudience', name: 'Real estate agents, brokerages and builders' },
      ...(offers.length ? { offers } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: town.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
    },
    breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Real estate photo & video', path: '/real-estate' }, { name: town.name, path: realEstateTownPath(slug) }]),
  ];

  return (
    <div className="re-page re-town">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />

      <section className="content-section detail-page re-town__hero">
        <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/real-estate">Real estate</Link> / <span>{town.name}</span></nav>
        <p className="eyebrow"><MapPin aria-hidden="true" className="inline-icon" /> {dotList([town.name, town.county])}</p>
        <h1>{town.h1}</h1>
        <p className="detail-lead">{town.lead}</p>
        <div className="detail-actions">
          <Link className="button button--solid" href="#book">Book a listing shoot</Link>
          <Link className="text-link" href="/portfolio/real-estate">See a full listing shoot ↗</Link>
        </div>
        <ul className="re-stats" aria-label="At a glance">
          <li><Home aria-hidden="true" /><strong>{listing?.startingAt || 'Custom quote'}</strong><span>Homes up to 2,500 sq ft</span></li>
          <li><Clock aria-hidden="true" /><strong>48 hours</strong><span>Standard delivery</span></li>
          <li><Layers aria-hidden="true" /><strong>25–35 images</strong><span>Edited and color-corrected</span></li>
          <li><CalendarCheck aria-hidden="true" /><strong>MLS-ready</strong><span>Plus web and print sizes</span></li>
        </ul>
      </section>

      <section className="about-intro content-section">
        <div><p className="eyebrow">Listing photos in {town.name}</p><h2>Photos planned for the home in front of the camera.</h2></div>
        <div>
          {town.intro.map((p) => <p key={p}>{p}</p>)}
          <p className="area-towns"><strong>Covering</strong> {dotList(town.towns)}</p>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading"><div><p className="eyebrow">Homes in {town.name}</p><h2>What gets photographed here.</h2></div></div>
        <div className="re-addons re-town__types">
          {town.homeTypes.map((type) => (
            <article key={type.name}><h3>{type.name}</h3><p>{type.detail}</p></article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading"><div><p className="eyebrow">Before the shoot</p><h2>Tips for {town.name} listings.</h2></div><p>A few things that make the biggest difference for homes in this area. The <Link className="text-link" href={listingPrepPage.path}>full listing photo checklist ↗</Link> covers the rest, room by room.</p></div>
        <div className="workflow-grid">
          {town.tips.map((tip, index) => (
            <article key={tip.title}><span>0{index + 1}</span><h3>{tip.title}</h3><p>{tip.detail}</p></article>
          ))}
        </div>
      </section>

      {packages.length > 0 && (
        <section className="content-section re-package" id="package">
          <div className="section-heading"><div><p className="eyebrow">Listing packages</p><h2>Photos, or photos and video.</h2></div><p>The same packages across the metro, captured in a single visit. Larger homes, outbuildings and acreage are quoted to the property.</p></div>
          <div className="detail-packages">
            {packages.map((p) => (
              <div key={p.name}>
                <p className="eyebrow">{p.kicker}</p>
                <h2>{p.name}</h2>
                <strong>{p.startingAt || 'Custom quote'}</strong>
                <p>{p.description}</p>
                <ul>{p.includes.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link className="text-link" href="#book">Book this package ↗</Link>
              </div>
            ))}
          </div>
        </section>
      )}

      <ListingCards listings={listings} eyebrow="Real estate portfolio" heading="See real listing shoots." intro="Exteriors, outdoor living and every room, delivered in posting order. Open a listing to see all of the photos." />

      <section className="content-section re-faq">
        <div className="section-heading"><div><p className="eyebrow">Questions</p><h2>{town.name} listings, answered.</h2></div></div>
        <div className="re-faq__list">
          {town.faqs.map((faq) => (
            <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>
          ))}
        </div>
      </section>

      <section className="content-section contact-layout re-book" id="book">
        <div className="contact-layout__intro">
          <p className="eyebrow">Book a shoot</p>
          <h2>Tell me about the listing.</h2>
          <p>Include the address or town, square footage and the date you want the listing live. You will get availability and a confirmed quote within two business days — usually sooner.</p>
          <a className="contact-email" href={`mailto:hello@morsemedia.co?subject=${encodeURIComponent(`Listing shoot in ${town.name}`)}`}>hello@morsemedia.co</a>
        </div>
        <ContactForm defaultType="Real estate photo & video" />
      </section>

      <nav className="content-section re-town__more" aria-label="More real estate pages">
        <div>
          <p className="eyebrow">Other areas</p>
          <ul>{others.map((t) => <li key={t.slug}><Link href={realEstateTownPath(t.slug)}>Real estate photography in {t.name}</Link></li>)}</ul>
        </div>
        {guides.length > 0 && (
          <div>
            <p className="eyebrow">Guides</p>
            <ul>{guides.map((g) => <li key={g.slug}><Link href={guidePath(g.slug)}>{g.h1}</Link></li>)}</ul>
          </div>
        )}
        <div>
          <p className="eyebrow">Everything else</p>
          <ul>
            <li><Link href="/real-estate">Real estate photo & video</Link></li>
            {town.areaSlug && <li><Link href={`/areas/${town.areaSlug}`}>Photography & video in {town.areaSlug === 'east-nashville' ? 'East Nashville' : town.name}</Link></li>}
            <li><Link href={listingPrepPage.path}>Listing photo checklist</Link></li>
          </ul>
        </div>
      </nav>
    </div>
  );
}
