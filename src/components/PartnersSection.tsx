import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PARTNERS } from '../data/orythaData';

export function PartnersSection() {
  const [activeTurn, setActiveTurn] = useState<number>(1);
  const activePartner =
    PARTNERS.find((p) => p.turn === activeTurn) ?? PARTNERS[0];

  const handlePrev = () => {
    setActiveTurn((prev) => (prev === 1 ? PARTNERS.length : prev - 1));
  };

  const handleNext = () => {
    setActiveTurn((prev) => (prev === PARTNERS.length ? 1 : prev + 1));
  };

  return (
    <section
      id="socios"
      className="flex flex-col gap-6 bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-6 lg:p-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-bold text-light-secondary tracking-wider">
            Orden Oficial de Exposición · Estatutos Sociales
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] text-light-on-surface text-balance">
            Los 5 Socios Fundadores y sus Turnos de Presentación
          </h2>
          <p className="font-body text-base leading-6 text-light-on-surface-variant max-w-prose text-pretty">
            Selecciona cada socio en el orden estricto en que figuran en los
            Estatutos Sociales y la Nómina de Presencia para visualizar su
            participación societaria y el bloque que expone hoy.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Socio anterior"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 font-label text-xs font-bold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Anterior</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Siguiente socio"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 font-label text-xs font-bold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span>Siguiente</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 5 Partner Selector Cards */}
      <div
        role="listbox"
        aria-label="Turnos de los socios fundadores"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch"
      >
        {PARTNERS.map((partner) => {
          const isSelected = partner.turn === activeTurn;
          return (
            <button
              key={partner.turn}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => setActiveTurn(partner.turn)}
              className={`text-left rounded-xl p-4 flex flex-col justify-between gap-3 transition-colors duration-150 h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isSelected
                  ? 'bg-light-surface-container-lowest border-2 border-light-primary text-light-on-surface'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant hover:border-gold-accent text-light-on-surface'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span
                  className={`font-mono text-[13px] tabular-nums ${
                    isSelected
                      ? 'text-light-primary font-bold'
                      : 'text-light-on-surface-variant font-medium'
                  }`}
                >
                  Turno {partner.turn}
                </span>
                <span className="font-mono text-[13px] font-medium tabular-nums text-light-on-surface-variant">
                  20%
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-title text-base font-bold leading-snug text-light-on-surface">
                  {partner.name}
                </span>
                <span className="font-body text-sm text-light-on-surface-variant">
                  {partner.role}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Partner Spotlight Panel */}
      <div
        aria-live="polite"
        className="bg-light-surface-container-lowest border border-gold-accent rounded-xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
      >
        <div className="lg:col-span-7 flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="text-light-primary">
              Turno {activePartner.turn} de {PARTNERS.length}
            </span>
            <span aria-hidden="true" className="text-light-outline">
              ·
            </span>
            <span className="text-light-secondary">{activePartner.role}</span>
          </div>

          <h3 className="font-headline text-[26px] leading-[32px] text-light-on-surface">
            {activePartner.name}
          </h3>
          <p className="font-title text-base font-bold text-light-primary">
            {activePartner.topic}
          </p>
          <p className="font-body text-base leading-6 text-light-on-surface-variant text-pretty">
            {activePartner.script}
          </p>
        </div>

        <div className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-2">
            <span className="font-label text-xs font-bold text-light-on-surface-variant">
              CÉDULA
            </span>
            <span className="font-mono text-[13px] font-medium text-light-on-surface tabular-nums">
              {activePartner.cedula}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-2">
            <span className="font-label text-xs font-bold text-light-on-surface-variant">
              CUOTAS
            </span>
            <span className="font-mono text-[13px] font-medium text-light-on-surface tabular-nums">
              {activePartner.quotas}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-2">
            <span className="font-label text-xs font-bold text-light-on-surface-variant">
              APORTE
            </span>
            <span className="font-mono text-[13px] font-medium text-light-primary tabular-nums">
              {activePartner.capital}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-xs font-bold text-light-on-surface-variant">
              DOMICILIO
            </span>
            <span className="font-body text-sm text-light-on-surface text-right">
              {activePartner.address}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
