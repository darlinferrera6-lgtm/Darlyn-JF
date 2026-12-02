export function Footer() {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-xl text-light-primary">
            ORYTHA BEAUTY, S.R.L.
          </span>
          <p className="font-body text-sm text-light-on-surface-variant">
            Azua de Compostela, República Dominicana · RNC 7028416120 · Capital
            Social RD$ 500,000.00
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-1">
          <span className="font-label text-xs font-bold text-light-on-surface">
            Universidad Tecnológica del Sur (UTSUR)
          </span>
          <span className="font-body text-sm text-light-on-surface-variant">
            Presentación Académica y Empresarial · Maestra Silenny Castillo
          </span>
        </div>
      </div>
    </footer>
  );
}
