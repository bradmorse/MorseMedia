'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { nashvillePhotos } from '@/data/nashville';
import { useBodyScrollLock } from './useBodyScrollLock';
import { useSwipe } from './useSwipe';

type Props = {
  id?: string;
  eyebrow?: string;
  heading: string;
  copy: string;
  link?: { href: string; label: string };
  placeholders?: Record<string, string>;
  priority?: boolean;
};

/** Brad's Nashville photographs: the skyline as a wide banner, the Parthenon and the tower beside each other below,
    each opening a full-screen viewer (arrows, arrow keys or swipe). Used on the home page and the portfolio. */
export default function NashvilleBand({ id, eyebrow = 'Shot in Nashville', heading, copy, link, placeholders = {}, priority = false }: Props) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const openedFrom = useRef(0);
  useBodyScrollLock(open);
  const photo = nashvillePhotos[active];
  const headingId = `${id ?? 'nashville'}-heading`;
  function close() { dialog.current?.close(); }
  function move(step: number) { setActive((value) => (value + step + nashvillePhotos.length) % nashvillePhotos.length); }
  function show(index: number) { openedFrom.current = index; setActive(index); setOpen(true); dialog.current?.showModal(); }
  const swipe = useSwipe({ left: () => move(1), right: () => move(-1), down: close });
  const blur = (src: string) => (placeholders[src] ? { placeholder: 'blur' as const, blurDataURL: placeholders[src] } : {});

  return (
    <section className="content-section nashville-band" id={id} aria-labelledby={headingId}>
      <div className="section-heading">
        <div><p className="eyebrow">{eyebrow}</p><h2 id={headingId}>{heading}</h2></div>
        <div className="nashville-band__intro">
          <p>{copy}</p>
          {link && <Link className="text-link" href={link.href}>{link.label} <ArrowRight /></Link>}
        </div>
      </div>
      <div className="nashville-band__grid">
        {nashvillePhotos.map((item, index) => (
          <button
            type="button"
            className={`nashville-band__tile nashville-band__tile--${index === 0 ? 'wide' : item.height > item.width ? 'tall' : 'landscape'}`}
            key={item.slug}
            ref={(el) => { triggers.current[index] = el; }}
            onClick={() => show(index)}
          >
            <span className="nashville-band__image">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                priority={priority && index === 0}
                sizes={index === 0 ? '(max-width: 1600px) 100vw, 1600px' : item.height > item.width ? '(max-width: 760px) 100vw, 36vw' : '(max-width: 760px) 100vw, 64vw'}
                style={item.position ? { objectPosition: item.position } : undefined}
                {...blur(item.image)}
              />
              <span className="nashville-band__expand" aria-hidden="true"><ArrowUpRight /></span>
            </span>
            <span className="nashville-band__caption"><small>{item.place}</small><strong>{item.title}</strong></span>
          </button>
        ))}
      </div>
      <dialog className="recent-dialog nashville-dialog" ref={dialog} aria-labelledby={`${headingId}-photo`} onClose={() => { setOpen(false); triggers.current[openedFrom.current]?.focus(); }} onClick={(event) => { if (event.target === event.currentTarget) close(); }} onKeyDown={(event) => { if (event.key === 'ArrowRight') { event.preventDefault(); move(1); } if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); } }}>
        {open && (
          <div className="recent-dialog__content" {...swipe}>
            <button className="icon-button recent-dialog__close" onClick={close} aria-label="Close photograph" autoFocus><X /></button>
            <Image src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 600px) 92vw, 80vw" />
            <div className="recent-dialog__caption">
              <button className="icon-button" onClick={() => move(-1)} aria-label="Previous photograph"><ChevronLeft /></button>
              <div aria-live="polite"><small>{active + 1} / {nashvillePhotos.length} · {photo.place}</small><h2 id={`${headingId}-photo`}>{photo.title}</h2></div>
              <button className="icon-button" onClick={() => move(1)} aria-label="Next photograph"><ChevronRight /></button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
