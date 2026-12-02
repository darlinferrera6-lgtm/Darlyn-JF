import { BRAND_IMAGES } from '../data/orythaData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-6 lg:p-8 flex flex-col gap-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wide">
              <span className="text-success">Constituida · Ley 479-08</span>
              <span aria-hidden="true" className="text-light-outline">
                ·
              </span>
              <span className="font-mono text-light-secondary tabular-nums">
                RNC 7028416120
              </span>
              <span aria-hidden="true" className="text-light-outline">
                ·
              </span>
              <span className="text-light-on-surface-variant">
                República Dominicana
              </span>
            </div>

            <h1 className="font-headline text-[32px] leading-[38px] lg:text-[48px] lg:leading-[56px] tracking-[-0.5px] text-light-on-surface text-balance">
              La tierra creó el color. Tú creas la belleza.
            </h1>

            <p className="font-body text-base leading-6 text-light-on-surface-variant text-pretty max-w-prose">
              Presentación ejecutiva, jurídica y comercial de{' '}
              <strong className="text-light-on-surface">
                ORYTHA BEAUTY, S.R.L.
              </strong>
              : cosmética mineral y botánica nacida en Azua de Compostela,
              República Dominicana, junto a la guía completa de constitución ante
              ONAPI, DGII y Cámara de Comercio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#tienda"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 font-label text-sm font-bold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Comprar Colección ORYTHA
            </a>
            <a
              href="#proceso-legal"
              className="inline-flex items-center justify-center px-6 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container transition-colors duration-150 font-label text-sm font-bold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Ver Proceso DGII y Cámara
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="rounded-2xl overflow-hidden border border-gold-accent bg-light-surface-container-lowest flex-1">
            <ResilientImage
              src={BRAND_IMAGES.hero.url}
              alt={BRAND_IMAGES.hero.alt}
              fallbackTitle="ORYTHA · Beauty Born From Earth"
              className="w-full h-full min-h-[260px] max-h-[380px] object-cover"
            />
          </div>
          <div className="flex items-center justify-between gap-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl px-4 py-2.5">
            <span className="font-body text-sm text-light-on-surface-variant">
              Universidad Tecnológica del Sur (UTSUR) · Dedicado a la Maestra{' '}
              <strong className="text-light-on-surface">
                Silenny Castillo
              </strong>
            </span>
            <span className="font-mono text-[13px] font-medium text-light-primary tabular-nums shrink-0">
              Año 2026
            </span>
          </div>
        </div>
      </div>

      {/* Full-width 4-Column Corporate Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-light-outline-variant">
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-xs font-bold text-light-on-surface-variant tracking-wider">
            CAPITAL SOCIAL
          </span>
          <span className="font-title text-base font-bold text-light-on-surface tabular-nums">
            RD$ 500,000
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-xs font-bold text-light-on-surface-variant tracking-wider">
            CUOTAS
          </span>
          <span className="font-title text-base font-bold text-light-on-surface tabular-nums">
            5,000 cuotas
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-xs font-bold text-light-on-surface-variant tracking-wider">
            SOCIOS
          </span>
          <span className="font-title text-base font-bold text-light-on-surface tabular-nums">
            5 socios (20%)
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-xs font-bold text-light-on-surface-variant tracking-wider">
            DOMICILIO
          </span>
          <span className="font-title text-base font-bold text-light-on-surface">
            Azua, R.D.
          </span>
        </div>
      </div>
    </section>
  );
}
