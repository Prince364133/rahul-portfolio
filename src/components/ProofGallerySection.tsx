import React, { useState } from 'react';
import { X } from 'lucide-react';
import { ProofItem, rahulProfile } from '../data/rahulData';

export const ProofGallerySection: React.FC = () => {
  const [zoomed, setZoomed] = useState<ProofItem | null>(null);

  return (
    <section
      className="relative z-10 -mt-10 overflow-hidden rounded-t-[40px] pb-12 pt-24 sm:-mt-12 sm:rounded-t-[50px] sm:pb-14 sm:pt-28 md:-mt-14 md:rounded-t-[60px] md:pb-16 md:pt-32"
      id="ai-experiments"
      style={{
        background: 'linear-gradient(180deg, #070B15 0%, #050810 100%)',
        boxShadow: 'inset 0 1px 0 rgba(186, 230, 255, 0.16)',
      }}
    >
      <div className="mx-auto flex max-w-[1100px] flex-col items-center px-5 text-center sm:px-8 md:px-10">
        <p
          className="handwriting text-[#BAE6FF]"
          style={{ fontSize: 'clamp(1.35rem, 3vw, 2rem)' }}
        >
          live ads manager snapshots
        </p>
        <h2
          className="hero-heading hero-heading--descenders mt-1 font-black tracking-tight sm:mt-2"
          style={{ fontSize: 'clamp(1.9rem, 5.5vw, 4.25rem)' }}
        >
          Proof Archive
          <span style={{ color: 'var(--accent)', WebkitTextFillColor: 'var(--accent)' }}>
            .
          </span>
        </h2>
        <p
          className="mt-4 max-w-[780px] text-[color:var(--text-body)] sm:mt-5"
          style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.15rem)', lineHeight: 1.6 }}
        >
          Verified Meta Ads Manager screenshots across US, European, and international campaigns—tracking conversions, ROAS, CPL, and impression scale. Click any snapshot to inspect.
        </p>
      </div>

      {/* Divider Label */}
      <div className="row-label mx-auto mt-12 flex max-w-[860px] items-center px-5 sm:mt-14 sm:px-8 md:mt-16">
        <span aria-hidden="true" className="row-label-rule row-label-rule--left" />
        <svg
          aria-hidden="true"
          className="row-label-star"
          style={{ filter: 'drop-shadow(rgba(56, 189, 248, 0.55) 0px 0px 6px)' }}
          viewBox="0 0 24 24"
        >
          <path
            d="M12 0c.55 6.6 4.85 10.9 11.45 11.45C16.85 12 12.55 16.3 12 22.9c-.55-6.6-4.85-10.9-11.45-11.45C7.15 10.9 11.45 6.6 12 0Z"
            fill="currentColor"
          />
        </svg>
        <p className="row-label-text">Dashboard Results</p>
        <svg
          aria-hidden="true"
          className="row-label-star"
          style={{ filter: 'drop-shadow(rgba(56, 189, 248, 0.55) 0px 0px 6px)' }}
          viewBox="0 0 24 24"
        >
          <path
            d="M12 0c.55 6.6 4.85 10.9 11.45 11.45C16.85 12 12.55 16.3 12 22.9c-.55-6.6-4.85-10.9-11.45-11.45C7.15 10.9 11.45 6.6 12 0Z"
            fill="currentColor"
          />
        </svg>
        <span aria-hidden="true" className="row-label-rule row-label-rule--right" />
      </div>

      <div className="rm-proof-belt mt-6">
        {[0, 1].map((dup) => (
          <div aria-hidden={dup === 1 ? 'true' : undefined} className="rm-proof-track" key={dup}>
            {rahulProfile.proofGallery.map((item) => (
              <article
                className="ai-card w-[275px] sm:w-[340px]"
                key={`${dup}-${item.id}`}
                onClick={() => setZoomed(item)}
              >
                <div className="h-[168px] sm:h-[200px] w-full overflow-hidden bg-[#060B16]">
                  <img
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                    draggable={false}
                    loading="lazy"
                    src={item.image}
                  />
                </div>
                <div className="ai-card-meta">
                  <p className="ai-card-title">{item.title}</p>
                  <p className="ai-card-tool">
                    {item.market} · {item.metric}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {zoomed && (
        <div
          className="rm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(null)}
        >
          <div className="rm-modal-card p-5 sm:p-7" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="label-ui text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
                  {zoomed.market}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">{zoomed.title}</h3>
              </div>
              <button
                aria-label="Close snapshot"
                className="glass-chip flex h-9 w-9 shrink-0 items-center justify-center text-white hover:text-[#38BDF8] cursor-pointer"
                type="button"
                onClick={() => setZoomed(null)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              alt={zoomed.title}
              className="max-h-[70vh] w-full rounded-xl object-contain bg-white"
              src={zoomed.image}
            />
          </div>
        </div>
      )}
    </section>
  );
};
