import React from 'react';
import { rahulProfile } from '../data/rahulData';

export const TestimonialsSection: React.FC = () => {
  const row1 = rahulProfile.testimonials;
  const row2 = [...rahulProfile.testimonials].reverse();

  const renderCard = (
    item: (typeof rahulProfile.testimonials)[number],
    key: string
  ) => (
    <div
      className="rounded-card border relative h-full w-72 shrink-0 cursor-default overflow-hidden border-[rgba(5,8,16,0.08)] bg-white p-5 shadow-none sm:w-80"
      key={key}
    >
      <div className="flex flex-col gap-3 p-0">
        <div className="flex flex-row items-center gap-3">
          <span
            aria-hidden="true"
            className="label-ui flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px]"
            style={{ background: item.bg, color: item.color }}
          >
            {item.initials}
          </span>
          <div className="flex flex-col">
            <p className="label-ui text-sm text-[#050810]">{item.name}</p>
            <p className="text-xs font-medium text-[rgba(5,8,16,0.5)]">{item.role}</p>
          </div>
        </div>
        <p className="line-clamp-3 text-sm font-light leading-relaxed text-[rgba(5,8,16,0.65)]">
          {item.quote}
        </p>
      </div>
    </div>
  );

  return (
    <section
      className="relative z-0 overflow-hidden px-5 pb-24 pt-8 sm:px-8 sm:pb-28 md:px-10 md:pb-32"
      id="testimonials"
      style={{ background: 'var(--surface)' }}
    >
      <div className="mx-auto mb-12 flex max-w-[900px] flex-col items-center text-center sm:mb-14 md:mb-16">
        <p
          className="handwriting text-[rgba(5,8,16,0.55)]"
          style={{ fontSize: 'clamp(1.35rem, 3vw, 2rem)' }}
        >
          Testimonials
        </p>
        <h2
          className="hero-heading--on-surface hero-heading--descenders mt-1 font-sans font-bold tracking-tight sm:whitespace-nowrap"
          style={{ fontSize: 'clamp(1.6rem, 4.2vw, 3.1rem)' }}
        >
          “From the Brands &amp; Teams I&apos;ve Scaled”
        </h2>
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
          <div className="rm-marquee-wrap rm-marquee-wrap--always-slide w-full p-2">
            <div className="rm-marquee-track">
              {row1.map((t, i) => renderCard(t, `r1a-${i}`))}
            </div>
            <div aria-hidden="true" className="rm-marquee-track">
              {row1.map((t, i) => renderCard(t, `r1b-${i}`))}
            </div>
          </div>

          <div className="rm-marquee-wrap rm-marquee-wrap--always-slide w-full p-2">
            <div className="rm-marquee-track is-reverse">
              {row2.map((t, i) => renderCard(t, `r2a-${i}`))}
            </div>
            <div aria-hidden="true" className="rm-marquee-track is-reverse">
              {row2.map((t, i) => renderCard(t, `r2b-${i}`))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
