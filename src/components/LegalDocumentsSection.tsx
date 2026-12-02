import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  ACTA_POINTS,
  ESTATUTOS_TITLES,
  PARTNERS,
} from '../data/orythaData';

type LegalTab = 'estatutos' | 'acta' | 'nomina';

const TABS: { id: LegalTab; label: string }[] = [
  { id: 'estatutos', label: 'Los 7 Títulos Estatutarios' },
  { id: 'acta', label: 'Acta de Asamblea Constitutiva' },
  { id: 'nomina', label: 'Nómina de Presencia y Capital' },
];

export function LegalDocumentsSection() {
  const [activeTab, setActiveTab] = useState<LegalTab>('estatutos');

  return (
    <section id="estatutos" className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <span className="font-label text-xs font-bold text-light-primary tracking-wider">
          Estructura Jurídica · Ley No. 479-08 y Ley No. 31-11
        </span>
        <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] text-light-on-surface text-balance">
          Estatutos Sociales, Acta de Asamblea y Nómina de Presencia
        </h2>
        <p className="font-body text-base leading-6 text-light-on-surface-variant max-w-prose text-pretty">
          Reglas claras que sostienen la empresa desde su origen: siete títulos
          estatutarios, asamblea constitutiva del 17 de octubre de 2026 y
          distribución equitativa del capital social.
        </p>
      </div>

      <div className="w-full">
        <div
          role="tablist"
          aria-label="Documentos legales de ORYTHA"
          className="flex flex-wrap gap-2 border-b border-light-outline-variant pb-3 mb-6"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded font-label text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Panel 1: 7 Títulos */}
        {activeTab === 'estatutos' && (
          <div
            role="tabpanel"
            id="panel-estatutos"
            aria-labelledby="tab-estatutos"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch"
          >
            {ESTATUTOS_TITLES.map((item) => (
              <article
                key={item.code}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-1.5 h-full"
              >
                <span className="font-mono text-[13px] font-medium text-light-primary">
                  {item.code}
                </span>
                <h3 className="font-title text-base font-bold text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        )}

        {/* Panel 2: Acta Constitutiva */}
        {activeTab === 'acta' && (
          <div
            role="tabpanel"
            id="panel-acta"
            aria-labelledby="tab-acta"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
              <div>
                <h3 className="font-title text-xl font-bold text-light-on-surface">
                  Anexo A · Acta de Asamblea General Constitutiva
                </h3>
                <p className="font-body text-sm text-light-on-surface-variant mt-0.5">
                  Azua de Compostela · 17 de octubre de 2026 · 9:00 horas ·
                  Quórum 100% del capital social
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-xs font-bold text-success">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Aprobada por Unanimidad</span>
              </span>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ACTA_POINTS.map((point) => (
                <li
                  key={point.label}
                  className="bg-light-surface-container-low rounded-lg p-4 flex flex-col gap-1"
                >
                  <span className="font-label text-xs font-bold text-light-primary">
                    {point.label}
                  </span>
                  <p className="font-body text-sm leading-relaxed text-light-on-surface">
                    {point.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Panel 3: Nómina de Presencia */}
        {activeTab === 'nomina' && (
          <div
            role="tabpanel"
            id="panel-nomina"
            aria-labelledby="tab-nomina"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-x-auto"
          >
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-light-surface-container border-b border-light-outline-variant">
                  <th className="p-4 font-label text-xs font-bold text-light-on-surface-variant uppercase">
                    Orden
                  </th>
                  <th className="p-4 font-label text-xs font-bold text-light-on-surface-variant uppercase">
                    Socio Fundador
                  </th>
                  <th className="p-4 font-label text-xs font-bold text-light-on-surface-variant uppercase">
                    Cédula
                  </th>
                  <th className="p-4 font-label text-xs font-bold text-light-on-surface-variant uppercase text-right">
                    Cuotas
                  </th>
                  <th className="p-4 font-label text-xs font-bold text-light-on-surface-variant uppercase text-right">
                    Capital (RD$)
                  </th>
                  <th className="p-4 font-label text-xs font-bold text-light-on-surface-variant uppercase text-right">
                    %
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {PARTNERS.map((partner) => (
                  <tr
                    key={partner.turn}
                    className="hover:bg-light-surface-container-low/60 transition-colors duration-150"
                  >
                    <td className="p-4 font-mono text-[13px] font-medium text-light-primary tabular-nums">
                      {partner.turn}
                    </td>
                    <td className="p-4 font-title text-base font-bold text-light-on-surface">
                      {partner.name}
                    </td>
                    <td className="p-4 font-mono text-[13px] font-medium text-light-on-surface-variant tabular-nums">
                      {partner.cedula}
                    </td>
                    <td className="p-4 font-mono text-[13px] font-medium text-light-on-surface text-right tabular-nums">
                      1,000
                    </td>
                    <td className="p-4 font-mono text-[13px] font-medium text-light-on-surface text-right tabular-nums">
                      RD$ 100,000.00
                    </td>
                    <td className="p-4 font-mono text-[13px] font-medium text-light-primary text-right tabular-nums">
                      20%
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-light-surface-container-low border-t border-light-outline-variant">
                  <td
                    colSpan={3}
                    className="p-4 font-title text-base font-bold text-light-on-surface"
                  >
                    TOTAL CAPITAL SOCIAL SUSCRITO Y PAGADO
                  </td>
                  <td className="p-4 font-mono text-[13px] font-medium text-light-primary text-right tabular-nums">
                    5,000
                  </td>
                  <td className="p-4 font-mono text-[13px] font-medium text-light-primary text-right tabular-nums">
                    RD$ 500,000.00
                  </td>
                  <td className="p-4 font-mono text-[13px] font-medium text-light-primary text-right tabular-nums">
                    100%
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
