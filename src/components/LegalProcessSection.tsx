import {
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  Gavel,
  Landmark,
  ReceiptText,
} from 'lucide-react';
import {
  CHAMBER_PILLARS,
  DGII_TAXES,
  ROADMAP_STEPS,
  type RoadmapStep,
} from '../data/orythaData';

function StepIcon({
  iconName,
  accent,
}: {
  iconName: RoadmapStep['iconName'];
  accent: RoadmapStep['accent'];
}) {
  const colorClass =
    accent === 'primary'
      ? 'text-light-primary'
      : accent === 'tertiary'
        ? 'text-light-tertiary'
        : accent === 'success'
          ? 'text-success'
          : 'text-light-secondary';

  if (iconName === 'verified') {
    return <BadgeCheck className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
  }
  if (iconName === 'receipt') {
    return <ReceiptText className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
  }
  if (iconName === 'gavel') {
    return <Gavel className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
  }
  return <Landmark className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
}

export function LegalProcessSection() {
  return (
    <section
      id="proceso-legal"
      className="flex flex-col gap-6 bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-6 lg:p-8"
    >
      <div className="flex flex-col gap-1.5">
        <span className="font-label text-xs font-bold text-light-tertiary tracking-wider">
          Guía Práctica para Emprendedores · República Dominicana
        </span>
        <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] text-light-on-surface text-balance">
          Proceso ante ONAPI, DGII y Cámara de Comercio sin Objeciones
        </h2>
        <p className="font-body text-base leading-6 text-light-on-surface-variant max-w-prose text-pretty">
          Así logramos constituir ORYTHA BEAUTY, S.R.L. cumpliendo con los
          impuestos de constitución, las tasas de Registro Mercantil y las
          obligaciones fiscales adquiridas, para que tú también puedas
          formalizar tu empresa sin rechazos.
        </p>
      </div>

      {/* 4-Step Institutional Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {ROADMAP_STEPS.map((step) => {
          const stepTextClass =
            step.accent === 'primary'
              ? 'text-light-primary'
              : step.accent === 'tertiary'
                ? 'text-light-tertiary'
                : 'text-light-secondary';

          return (
            <article
              key={step.stepCode}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4 h-full"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <StepIcon iconName={step.iconName} accent={step.accent} />
                  <span className={`font-mono text-[13px] font-medium ${stepTextClass}`}>
                    {step.stepCode}
                  </span>
                </div>
                <h3 className="font-title text-base font-bold text-light-on-surface">
                  {step.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                  {step.description}
                </p>
              </div>

              <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                <span className="font-label text-xs font-bold text-light-on-surface-variant">
                  {step.footerLabel}
                </span>
                {step.accent === 'success' ? (
                  <span className="inline-flex items-center gap-1 font-label text-xs font-bold text-success">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{step.footerValue}</span>
                  </span>
                ) : (
                  <span
                    className={`font-mono text-[13px] font-medium tabular-nums ${
                      step.accent === 'tertiary'
                        ? 'text-light-tertiary'
                        : step.accent === 'secondary'
                          ? 'text-light-secondary'
                          : 'text-light-on-surface'
                    }`}
                  >
                    {step.footerValue}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Two-column deep dive: Taxes Acquired vs. How to Avoid Objections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Impuestos Adquiridos ante la DGII */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4 h-full">
          <div className="flex items-center gap-2.5">
            <CreditCard className="w-5 h-5 text-light-tertiary shrink-0" aria-hidden="true" />
            <h3 className="font-title text-xl font-bold text-light-on-surface">
              Impuestos Pagados y Obligaciones (DGII)
            </h3>
          </div>

          <ul className="flex flex-col gap-3">
            {DGII_TAXES.map((tax, idx) => (
              <li
                key={tax.name}
                className={`flex items-start justify-between gap-4 ${
                  idx < DGII_TAXES.length - 1
                    ? 'border-b border-light-outline-variant pb-3'
                    : ''
                }`}
              >
                <div>
                  <span className="font-title text-base font-bold text-light-on-surface">
                    {tax.name}
                  </span>
                  <p className="font-body text-sm text-light-on-surface-variant text-pretty">
                    {tax.detail}
                  </p>
                </div>
                <span
                  className={`font-mono text-[13px] font-medium tabular-nums shrink-0 ${
                    tax.highlight
                      ? 'text-light-tertiary'
                      : 'text-light-on-surface'
                  }`}
                >
                  {tax.rate}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Claves para que NO objeten en Cámara de Comercio */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4 h-full">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
            <h3 className="font-title text-xl font-bold text-light-on-surface">
              ¿Cómo logramos 0 objeciones en Cámara?
            </h3>
          </div>

          <ul className="flex flex-col gap-3">
            {CHAMBER_PILLARS.map((pillar) => (
              <li key={pillar.title} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 text-success shrink-0 mt-1"
                  aria-hidden="true"
                />
                <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                  <strong className="text-light-on-surface">
                    {pillar.title}
                  </strong>{' '}
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
