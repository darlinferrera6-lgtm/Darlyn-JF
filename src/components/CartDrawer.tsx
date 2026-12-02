import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { formatRD } from '../data/orythaData';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

type NcfType = 'B02' | 'B01';

interface ConfirmedReceipt {
  orderNumber: string;
  ncfCode: string;
  ncfType: NcfType;
  customerName: string;
  customerRnc?: string;
  items: CartItem[];
  subtotal: number;
  itbis: number;
  total: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [ncfType, setNcfType] = useState<NcfType>('B02');
  const [customerName, setCustomerName] = useState('');
  const [customerRnc, setCustomerRnc] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ConfirmedReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length > 0 && receipt) {
      setReceipt(null);
    }
  }, [items.length, receipt]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itbis = subtotal * 0.18;
  const total = subtotal + itbis;

  const handleCheckout = () => {
    if (items.length === 0) return;

    if (ncfType === 'B01') {
      const cleanedRnc = customerRnc.replace(/\D/g, '');
      if (cleanedRnc.length < 9 || cleanedRnc.length > 11) {
        setValidationError(
          'Para Crédito Fiscal (B01), ingresa un RNC (9 dígitos) o Cédula (11 dígitos) válido.'
        );
        return;
      }
      if (!customerName.trim()) {
        setValidationError(
          'Para Crédito Fiscal (B01), indica el nombre o razón social.'
        );
        return;
      }
    }

    setValidationError(null);
    const sequence = Math.floor(100000 + Math.random() * 899999);
    const orderNumber = `ORY-${Math.floor(1000 + Math.random() * 8999)}`;

    setReceipt({
      orderNumber,
      ncfCode: `${ncfType}0000${sequence}`,
      ncfType,
      customerName: customerName.trim() || 'Consumidor Final',
      customerRnc: ncfType === 'B01' ? customerRnc.trim() : undefined,
      items: [...items],
      subtotal,
      itbis,
      total,
    });
    onClearCart();
  };

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 z-40 bg-light-on-surface/40 backdrop-blur-[1px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="fixed top-0 right-0 z-50 w-full max-w-md h-screen bg-light-surface-container-lowest border-l border-light-outline-variant p-6 flex flex-col justify-between overflow-y-auto"
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
            <div>
              <h2
                id="cart-drawer-title"
                className="font-headline text-[26px] leading-[32px] text-light-on-surface"
              >
                Tu Carrito ORYTHA
              </h2>
              <p className="font-mono text-[13px] font-medium text-light-secondary">
                RNC 7028416120 · Factura con NCF
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar carrito"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {receipt ? (
            <div className="bg-light-surface-container-low border border-success/40 rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-start gap-2.5 text-success">
                <CheckCircle2
                  className="w-5 h-5 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-title text-base font-bold text-light-on-surface">
                    ¡Pedido confirmado! ({receipt.orderNumber})
                  </span>
                  <span className="font-body text-xs text-light-on-surface-variant">
                    Comprobante Fiscal {receipt.ncfType} emitido bajo RNC
                    7028416120
                  </span>
                </div>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex flex-col gap-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-light-on-surface-variant">NCF</span>
                  <span className="font-mono font-medium text-light-primary tabular-nums">
                    {receipt.ncfCode}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-light-on-surface-variant">Cliente</span>
                  <span className="font-bold text-light-on-surface text-right">
                    {receipt.customerName}
                  </span>
                </div>
                {receipt.customerRnc && (
                  <div className="flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">
                      RNC / Cédula
                    </span>
                    <span className="font-mono tabular-nums text-light-on-surface">
                      {receipt.customerRnc}
                    </span>
                  </div>
                )}
                <div className="border-t border-light-outline-variant pt-2 mt-1 flex flex-col gap-1">
                  {receipt.items.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2">
                      <span className="text-light-on-surface-variant">
                        {item.qty}× {item.name}
                      </span>
                      <span className="font-mono tabular-nums text-light-on-surface">
                        {formatRD(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-light-outline-variant pt-2 flex justify-between font-bold text-light-primary">
                  <span>Total Pagado (ITBIS 18% incl.)</span>
                  <span className="font-mono tabular-nums">
                    {formatRD(receipt.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-xs font-bold transition-colors duration-150 cursor-pointer"
              >
                Seguir explorando ORYTHA
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="p-6 text-center bg-light-surface-container-low border border-light-outline-variant rounded-xl">
              <p className="font-body text-sm text-light-on-surface-variant">
                Tu carrito está vacío. Agrega un producto botánico ORYTHA desde
                la colección.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5 max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3 bg-light-surface-container-low border border-light-outline-variant rounded-xl"
                >
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-sm font-bold text-light-on-surface truncate">
                      {item.name}
                    </span>
                    <span className="font-mono text-[13px] font-medium text-light-primary tabular-nums">
                      {formatRD(item.price)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onDecrement(item.id)}
                      aria-label={`Disminuir cantidad de ${item.name}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-6 text-center font-mono text-[13px] font-medium tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrement(item.id)}
                      aria-label={`Aumentar cantidad de ${item.name}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Eliminar ${item.name}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container/40 transition-colors duration-150 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {!receipt && (
          <div className="border-t border-light-outline-variant pt-4 mt-4 flex flex-col gap-4">
            {/* NCF Type Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-bold text-light-on-surface-variant">
                TIPO DE COMPROBANTE FISCAL (DGII)
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setNcfType('B02');
                    setValidationError(null);
                  }}
                  className={`px-3 py-2 rounded-lg border text-left transition-colors duration-150 cursor-pointer ${
                    ncfType === 'B02'
                      ? 'border-light-primary bg-light-surface-container-low text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant'
                  }`}
                >
                  <span className="block font-mono text-xs font-bold">
                    B02
                  </span>
                  <span className="block font-body text-xs">
                    Consumidor Final
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNcfType('B01');
                    setValidationError(null);
                  }}
                  className={`px-3 py-2 rounded-lg border text-left transition-colors duration-150 cursor-pointer ${
                    ncfType === 'B01'
                      ? 'border-light-primary bg-light-surface-container-low text-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant'
                  }`}
                >
                  <span className="block font-mono text-xs font-bold">
                    B01
                  </span>
                  <span className="block font-body text-xs">
                    Crédito Fiscal
                  </span>
                </button>
              </div>

              {ncfType === 'B01' && (
                <div className="grid grid-cols-1 gap-2 pt-1">
                  <input
                    type="text"
                    value={customerRnc}
                    onChange={(e) => setCustomerRnc(e.target.value)}
                    placeholder="RNC o Cédula del contribuyente"
                    aria-label="RNC o Cédula"
                    className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-sm font-mono text-light-on-surface placeholder:text-light-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  />
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Razón Social o Nombre Completo"
                    aria-label="Razón Social o Nombre Completo"
                    className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-sm text-light-on-surface placeholder:text-light-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  />
                </div>
              )}

              {validationError && (
                <p
                  role="alert"
                  className="text-xs font-bold text-light-error bg-light-error-container/50 rounded px-3 py-2"
                >
                  {validationError}
                </p>
              )}
            </div>

            {/* Totals Breakdown */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-body text-sm text-light-on-surface-variant">
                  Subtotal
                </span>
                <span className="font-mono text-[13px] font-medium text-light-on-surface tabular-nums">
                  {formatRD(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-sm text-light-on-surface-variant">
                  ITBIS (18% DGII)
                </span>
                <span className="font-mono text-[13px] font-medium text-light-on-surface tabular-nums">
                  {formatRD(itbis)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                <span className="font-title text-base font-bold text-light-on-surface">
                  Total a Pagar
                </span>
                <span className="font-title text-xl font-bold text-light-primary tabular-nums">
                  {formatRD(total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={items.length === 0}
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 font-label text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Confirmar Pedido ORYTHA
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
