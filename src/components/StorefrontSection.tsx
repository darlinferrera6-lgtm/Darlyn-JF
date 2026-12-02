import { useState } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import {
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '../data/orythaData';
import { ResilientImage } from './ResilientImage';

interface StorefrontSectionProps {
  onAddToCart: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  'Todos',
  'Cuidado Facial',
  'Maquillaje Mineral',
];

export function StorefrontSection({ onAddToCart }: StorefrontSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>('Todos');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleProducts =
    selectedCategory === 'Todos'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section id="tienda" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-bold text-light-primary tracking-wider">
            Tienda Oficial ORYTHA · Facturación con NCF
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] text-light-on-surface text-balance">
            Colección Botánica Esencial
          </h2>
          <p className="font-body text-base leading-6 text-light-on-surface-variant max-w-prose text-pretty">
            Convierte tu rutina en un ritual dominicano. Agrega productos a tu
            carrito para ver el desglose automático con ITBIS (18%) y
            comprobante fiscal ORYTHA.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filtrar productos por categoría"
          className="flex items-center gap-1 p-1 bg-light-surface-container rounded-lg border border-light-outline-variant"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-md font-label text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  active
                    ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {visibleProducts.map((product) => {
          const kickerColor =
            product.kickerTone === 'tertiary'
              ? 'text-light-tertiary'
              : product.kickerTone === 'secondary'
                ? 'text-light-secondary'
                : 'text-light-primary';
          const isJustAdded = justAddedId === product.id;

          return (
            <article
              key={product.id}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col justify-between h-full transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <div className="overflow-hidden bg-light-surface-container-low">
                  <ResilientImage
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    fallbackTitle={product.name}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-4 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-label text-xs font-bold tracking-wide ${kickerColor}`}
                    >
                      {product.kicker}
                    </span>
                    <span className="font-mono text-[11px] text-light-on-surface-variant">
                      {product.volume}
                    </span>
                  </div>
                  <h3 className="font-title text-xl font-bold text-light-on-surface">
                    {product.name}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                    {product.description}
                  </p>
                  <p className="font-body text-xs text-light-outline pt-1">
                    {product.ingredients}
                  </p>
                </div>
              </div>

              <footer className="p-4 pt-3 border-t border-light-outline-variant flex items-center justify-between gap-3">
                <span className="font-title text-base font-bold text-light-primary tabular-nums whitespace-nowrap">
                  RD$ {product.price.toLocaleString('en-US')}
                </span>
                <button
                  type="button"
                  onClick={() => handleAdd(product)}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded font-label text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isJustAdded
                      ? 'bg-success text-on-success'
                      : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                  }`}
                >
                  {isJustAdded ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Agregado</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Agregar</span>
                    </>
                  )}
                </button>
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
