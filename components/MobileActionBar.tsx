'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { business } from '@/data/business';

const quoteHref = '/contact?service=Photo%20%2B%20video%20project';
/** Pages where the bar would only repeat what is already on screen. */
const hiddenOn = ['/contact', '/checkout'];

/**
 * Update 9.13: a slim "Get a quote / Call" bar along the bottom of phone screens. It appears once the visitor
 * has scrolled past the first screen (the hero already has these actions) and steps aside when the footer,
 * which repeats them, comes into view. Clicks are tracked by AnalyticsEvents like any other quote or tel: link.
 */
export default function MobileActionBar() {
  const pathname = usePathname();
  const [pastFirstScreen, setPastFirstScreen] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const hidden = hiddenOn.some((path) => pathname === path || pathname.startsWith(`${path}/`));

  useEffect(() => {
    if (hidden) return;
    const onScroll = () => setPastFirstScreen(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const footer = document.querySelector('.site-footer');
    const observer = footer && 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting), { rootMargin: '0px 0px -40px 0px' })
      : null;
    if (footer && observer) observer.observe(footer);
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, [hidden, pathname]);

  if (hidden) return null;
  const visible = pastFirstScreen && !footerInView;

  return (
    <div className={`mobile-action-bar${visible ? ' mobile-action-bar--visible' : ''}`} aria-hidden={!visible} inert={!visible}>
      <a className="mobile-action-bar__call" href={business.phoneHref} aria-label={`Call ${business.phone}`}>
        <Phone aria-hidden="true" /> Call
      </a>
      <Link className="button button--solid mobile-action-bar__quote" href={quoteHref}>Get a quote</Link>
    </div>
  );
}
