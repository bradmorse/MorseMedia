import Link from 'next/link';
import Image from 'next/image';
import { guides, guidesIndex, guidePath, readingMinutes } from '@/data/guides';
import { blurProps } from '@/lib/blur';
import { breadcrumbs, jsonLd, pageMetadata, siteUrl } from '@/lib/seo';

export const metadata = pageMetadata(guidesIndex.title, guidesIndex.description, guidesIndex.path);

export default function GuidesPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: guidesIndex.title,
      description: guidesIndex.description,
      url: siteUrl + guidesIndex.path,
      publisher: { '@id': `${siteUrl}/#business` },
      hasPart: guides.map((guide) => ({ '@type': 'Article', headline: guide.title, url: siteUrl + guidePath(guide.slug) })),
    },
    breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Guides', path: guidesIndex.path }]),
  ];
  return (
    <div className="detail-page content-section guides-index">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <span>Guides</span></nav>
      <p className="eyebrow">Guides</p>
      <h1>Notes from behind the camera.</h1>
      <p className="detail-lead">Straight answers to the questions agents, sellers and Nashville businesses ask before a shoot: what it costs, how to prepare and where to go.</p>
      <ul className="guide-cards">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link className="guide-card" href={guidePath(guide.slug)}>
              {guide.image && (
                <span className="guide-card__image"><Image src={guide.image.src} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" {...blurProps(guide.image.src)} /></span>
              )}
              <small>{guide.topic} · {readingMinutes(guide)} min read</small>
              <strong>{guide.h1}</strong>
              <span>{guide.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
