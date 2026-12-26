import { useState } from 'react';
import { URBANINK_SERVICES } from '../data/portfolioData';
import { useTiltHandlers } from '../hooks/useTiltCard';

export default function UrbanInkStudios() {
  const [activeService, setActiveService] = useState('01');
  const tilt = useTiltHandlers();

  return (
    <section
      id="urbanink"
      className="py-section bg-surface-container-lowest border-t border-secondary/35 relative overflow-hidden"
    >
      <div className="absolute inset-0 exp-agency-glow pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl relative z-10 flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Studio Emblem, Editorial Heading, CTA & Client Showcase */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg lg:sticky lg:top-24">
            <div className="scene-3d flex items-center gap-gutter-md">
              <a
                href="https://www.instagram.com/urb.aninkstudio?evlk=c2djNnlmeXh2ejBt"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UrbanInk Studios on Instagram"
                {...tilt}
                className="tilt-card exp-emblem-prism w-16 h-16 rounded-full border border-secondary/50 hover:border-secondary flex items-center justify-center relative shrink-0 overflow-hidden transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
              >
                <img
                  src="/images/urbanink-logo.png"
                  alt="UrbanInk Studios logo"
                  className="w-full h-full object-cover scale-[1.35]"
                />
              </a>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-md text-secondary">URBANINK STUDIOS</span>
                <span className="font-label text-label-sm text-tertiary">CREATIVE DIGITAL VENTURE</span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                From Code to Business Growth.
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                UrbanInk Studios is my creative digital venture helping real businesses build their online presence,
                WhatsApp ordering flows, and custom web applications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-secondary-container text-on-secondary-container font-label font-medium transition-transform duration-state-change hover:scale-[1.02] hover:bg-secondary hover:text-on-secondary shadow-xl"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  rocket_launch
                </span>
                <span className="font-label text-label-lg">Let&apos;s Build Together</span>
              </a>
            </div>

            {/* Client Showcase & Fiverr Placeholder */}
            <div className="pt-gutter-md border-t border-outline-variant/40 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-tertiary">SELECTED CLIENT DELIVERIES</span>

              <div className="flex flex-col divide-y divide-outline-variant/30 border-y border-outline-variant/30">
                <div className="exp-client-row py-3 flex items-center justify-between gap-gutter-sm rounded-sm">
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">Naresh Book Depot</span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Local commerce storefront &amp; WhatsApp ordering
                    </span>
                  </div>
                  <a
                    href="https://naresh-book-depot.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-sm text-primary hover:text-tertiary transition-colors duration-state-change whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                  >
                    <span>LIVE</span>
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      arrow_outward
                    </span>
                  </a>
                </div>

                <div className="exp-client-row py-3 flex items-center justify-between gap-gutter-sm rounded-sm">
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">Avni Organics</span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Graphic Designer · Instagram posts, website banners &amp; pamphlets
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-secondary">CLIENT</span>
                </div>
              </div>

              <a
                href="https://www.fiverr.com/urban_ink07"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-gutter-sm px-3.5 py-2.5 rounded-lg bg-surface-container-low/75 backdrop-blur-md border border-outline-variant/40 hover:border-secondary transition-colors duration-state-change"
              >
                <span className="font-label text-label-sm text-on-surface-variant">Fiverr Studio Profile (@urban_ink07)</span>
                <span className="font-label text-label-sm text-secondary">HIRE ON FIVERR →</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Numbered Vertical Service List */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-secondary/35">
              <span className="font-label text-label-sm text-secondary">SERVICES</span>
            </div>

            <div className="divide-y divide-outline-variant/40 border-b border-outline-variant/40">
              {URBANINK_SERVICES.map((svc) => {
                const isActive = activeService === svc.num;
                const rowContent = (
                  <>
                    <span className={`exp-service-num font-label text-label-lg ${svc.numColor} pt-1 shrink-0 tabular-nums`}>
                      {svc.num}
                    </span>
                    <div className="flex-1 flex flex-col gap-1 transition-transform duration-state-change group-hover:translate-x-1.5">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <h3
                          className={`font-title text-title-lg text-on-surface ${svc.hoverTitle} transition-colors duration-state-change flex flex-wrap items-center gap-2`}
                        >
                          <span>{svc.title}</span>
                          {svc.href && (
                            <span className="font-label text-label-sm text-tertiary whitespace-nowrap shrink-0 inline-flex items-center gap-1">
                              <span>LIVE</span>
                              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                                arrow_outward
                              </span>
                            </span>
                          )}
                        </h3>
                        <span
                          className={`exp-service-icon material-symbols-outlined text-lg ${svc.iconColor}`}
                          aria-hidden="true"
                        >
                          {svc.icon}
                        </span>
                      </div>
                      <p className="exp-service-desc font-body text-body-md text-on-surface-variant">{svc.desc}</p>
                    </div>
                  </>
                );

                if (svc.href) {
                  return (
                    <a
                      key={svc.num}
                      href={svc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setActiveService(svc.num)}
                      onFocus={() => setActiveService(svc.num)}
                      className={`exp-service-row group py-gutter-lg px-gutter-md flex items-start gap-gutter-lg cursor-pointer ${
                        isActive ? 'is-active-service' : ''
                      }`}
                    >
                      {rowContent}
                    </a>
                  );
                }

                return (
                  <article
                    key={svc.num}
                    tabIndex={0}
                    onMouseEnter={() => setActiveService(svc.num)}
                    onFocus={() => setActiveService(svc.num)}
                    onClick={() => setActiveService(svc.num)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveService(svc.num);
                      }
                    }}
                    className={`exp-service-row group py-gutter-lg px-gutter-md flex items-start gap-gutter-lg cursor-pointer ${
                      isActive ? 'is-active-service' : ''
                    }`}
                  >
                    {rowContent}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
