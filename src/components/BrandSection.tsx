import { BRAND_IMAGES } from '../data/orythaData';
import { ResilientImage } from './ResilientImage';

export function BrandSection() {
  return (
    <section id="marca" className="flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-8 flex flex-col gap-2">
          <span className="font-label text-xs font-bold text-light-primary tracking-wider">
            Identidad de Marca · ONAPI
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] tracking-[-0.25px] text-light-on-surface text-balance">
            ORYTHA: “ORO” (luz) + “TYRA” (tierra)
          </h2>
          <p className="font-body text-base leading-6 text-light-on-surface-variant max-w-prose text-pretty">
            Cada fórmula combina resinas de Ámbar Dominicano, minerales de
            Larimar y extractos botánicos sostenibles. Nombre comercial protegido
            ante la Oficina Nacional de la Propiedad Industrial (ONAPI) bajo el
            Artículo 2 de nuestros estatutos.
          </p>
        </div>

        <div className="lg:col-span-4">
          <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
            <ResilientImage
              src={BRAND_IMAGES.logoShowcase.url}
              alt={BRAND_IMAGES.logoShowcase.alt}
              fallbackTitle="Logotipo ORYTHA"
              className="w-full h-40 object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col h-full">
          <ResilientImage
            src={BRAND_IMAGES.galleryElixir.url}
            alt={BRAND_IMAGES.galleryElixir.alt}
            fallbackTitle="Elixir de Luz y Colección Botánica"
            className="w-full h-64 object-cover"
          />
          <div className="p-6 flex flex-col gap-2">
            <h3 className="font-title text-xl font-bold text-light-on-surface text-balance">
              Elixir de Luz y Colección Botánica
            </h3>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
              Envases de vidrio esmerilado con tapas de bambú natural que
              reflejan pureza, potencia y sostenibilidad desde Azua de
              Compostela hacia todo el país.
            </p>
          </div>
        </article>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col h-full">
          <ResilientImage
            src={BRAND_IMAGES.galleryFuente.url}
            alt={BRAND_IMAGES.galleryFuente.alt}
            fallbackTitle="La Fuente Natural y Promesa Botánica"
            className="w-full h-64 object-cover"
          />
          <div className="p-6 flex flex-col gap-2">
            <h3 className="font-title text-xl font-bold text-light-on-surface text-balance">
              La Fuente Natural y Promesa Botánica
            </h3>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
              Minerales y resinas preciosas de la tierra dominicana
              transformadas en rituales de cuidado personal e iluminación natural
              para todo tipo de piel.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
