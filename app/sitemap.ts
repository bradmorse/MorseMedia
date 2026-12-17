import { recentWork } from '@/data/recent-work';
import { servicePages } from '@/data/services';
import { websiteConceptPhone, websiteConcepts } from '@/data/website-concepts';
import { areas } from '@/data/areas';
import { caseStudies } from '@/data/case-studies';
import { listings } from '@/data/real-estate-portfolio';
import type { MetadataRoute } from 'next';
import { collections, products } from '@/data/site';
import { PRINT_SHOP_ENABLED, printShopPaths } from '@/data/features';
import { nashvillePhotos } from '@/data/nashville';
import { guides } from '@/data/guides';
import { realEstateTowns } from '@/data/real-estate-towns';
import { videoTypes, videoTypePath } from '@/data/video-types';
import { photoTypes, photoTypePath } from '@/data/photo-types';
import { loveTakesMiles, videoSitemapEntry, videoWork } from '@/data/video-work';

const siteUrl = 'https://www.morsemedia.co';
const lastModified = new Date('2026-10-29');
/** Pages whose content changed in Update 9.13 (December 11, 2026). */
const update913 = new Date('2026-12-11T12:00:00Z');
// Update 9.14: the new websites page, plus pages that now link to it or list its packages.
const update914 = new Date('2026-12-14T12:00:00Z');
const changedInUpdate914 = new Set(['', '/', '/services', '/services/websites']);
// Update 9.15: kinds of photography and event video, plus the pages that now link to them.
const update915 = new Date('2026-12-14T21:00:00Z');
// Update 9.16: Franklin & Brentwood area page retitled for commercial photography.
const update916 = new Date('2026-12-16T12:00:00Z');
// Update 9.17: the short film "Love Takes Miles" on the portfolio and the video page.
const update917 = new Date('2026-12-17T12:00:00Z');
const changedInUpdate917 = new Set(['/portfolio', '/services/video-production']);
const changedInUpdate915 = new Set(['/services', '/services/photography', '/services/video-production']);
const changedInUpdate913 = new Set(['', '/services', '/services/photography', '/services/video-production']);

/** True for URLs that belong to the paused print shop (see data/features.ts). */
const isPrintShopUrl = (path: string) => printShopPaths.some((base) => path === base || path.startsWith(`${base}/`));

/** Listing video tours, for video search. */
const listingVideos = listings.flatMap((listing) => (listing.video ? [{
  title: `${listing.title} — ${listing.video.title}`,
  thumbnail_loc: siteUrl + listing.video.poster,
  description: listing.video.description,
  content_loc: siteUrl + listing.video.src,
  duration: Math.round(listing.video.duration),
  publication_date: listing.video.uploadDate,
}] : []));

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: '', priority: 1, changeFrequency: 'monthly' as const },
    { path: '/services', priority: 0.95, changeFrequency: 'monthly' as const },
    { path: '/real-estate', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/real-estate/listing-photo-checklist', priority: 0.6, changeFrequency: 'yearly' as const },
    { path: '/shop', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/areas', priority: 0.7, changeFrequency: 'monthly' as const },
    ...(caseStudies.length ? [{ path: '/work', priority: 0.75, changeFrequency: 'monthly' as const }] : []),
    { path: '/collections', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/photography', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/portfolio', priority: 0.8, changeFrequency: 'monthly' as const },
    ...(listings.length ? [{ path: '/portfolio/real-estate', priority: 0.8, changeFrequency: 'monthly' as const }] : []),
    { path: '/print-guide', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/about', priority: 0.6, changeFrequency: 'yearly' as const },
    { path: '/contact', priority: 0.6, changeFrequency: 'yearly' as const },
    { path: '/shipping-returns', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.2, changeFrequency: 'yearly' as const },
  ];

  const entries: MetadataRoute.Sitemap = [
    ...staticPages.map((page) => ({ url: `${siteUrl}${page.path || '/'}`, lastModified: changedInUpdate917.has(page.path) ? update917 : changedInUpdate915.has(page.path) ? update915 : changedInUpdate914.has(page.path) ? update914 : changedInUpdate913.has(page.path) ? update913 : lastModified, changeFrequency: page.changeFrequency, priority: page.priority, ...(page.path === '/portfolio/real-estate' ? { images: listings.flatMap((listing) => listing.photos.map((photo) => siteUrl + photo.src)), videos: listingVideos } : {}), ...(page.path === '' || page.path === '/' || page.path === '/portfolio' ? { images: nashvillePhotos.map((photo) => siteUrl + photo.image) } : {}), ...(page.path === '/portfolio' ? { videos: [videoSitemapEntry(loveTakesMiles)] } : {}) })),
    ...servicePages.filter((s) => s.slug !== 'real-estate').map((s) => ({
      url: `${siteUrl}/services/${s.slug}`,
      lastModified: changedInUpdate917.has(`/services/${s.slug}`) ? update917 : changedInUpdate915.has(`/services/${s.slug}`) ? update915 : changedInUpdate914.has(`/services/${s.slug}`) ? update914 : changedInUpdate913.has(`/services/${s.slug}`) ? update913 : lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
      // The video page shows real video work (Update 9.13), listed here for video search.
      ...(s.slug === 'websites' ? { images: [...websiteConcepts.map((concept) => siteUrl + concept.src), siteUrl + websiteConceptPhone.src] } : {}),
      ...(s.slug === 'video-production' ? { videos: videoWork.map(videoSitemapEntry) } : {}),
    })),
    ...videoTypes.map((type) => ({ url: siteUrl + videoTypePath(type.slug), lastModified: type.slug === 'event-video' ? update915 : update913, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...photoTypes.map((type) => ({ url: siteUrl + photoTypePath(type.slug), lastModified: update915, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...areas.map((area) => ({ url: `${siteUrl}/areas/${area.slug}`, lastModified: area.slug === 'franklin-brentwood' ? update916 : lastModified, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...realEstateTowns.map((town) => ({ url: `${siteUrl}/real-estate/${town.slug}`, lastModified: new Date('2026-12-08T12:00:00Z'), changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${siteUrl}/guides`, lastModified, changeFrequency: 'monthly' as const, priority: 0.6 },
    ...guides.map((guide) => ({ url: `${siteUrl}/guides/${guide.slug}`, lastModified: new Date(`${guide.updated}T12:00:00Z`), changeFrequency: 'yearly' as const, priority: 0.6, ...(guide.image ? { images: [siteUrl + guide.image.src] } : {}) })),
    ...caseStudies.map((study) => ({ url: `${siteUrl}/work/${study.slug}`, lastModified, images: [siteUrl + study.cover.src], changeFrequency: 'yearly' as const, priority: 0.7 })),
    ...collections.map((collection) => ({ url: `${siteUrl}/collections/${collection.slug}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...recentWork.map((p) => ({ url: `${siteUrl}/photography/${p.slug}`, lastModified, images: [siteUrl + p.image], priority: 0.7 })),
    ...products.map((product) => ({ url: `${siteUrl}/shop/${product.slug}`, lastModified, images: [siteUrl + product.image], changeFrequency: 'monthly' as const, priority: 0.75 })),
  ];
  return PRINT_SHOP_ENABLED ? entries : entries.filter((entry) => !isPrintShopUrl(entry.url.replace(siteUrl, '')));
}
