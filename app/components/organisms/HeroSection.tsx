import React from "react";
import { Badge } from "../atoms";

export interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  imageSrc?: string;
  imageAlt?: string;
  floatingBadgeText?: string;
  floatingBadgeSubtext?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title = "UM NOVO COMEÇO, PARA VOCÊS DOIS",
  subtitle = "Conectamos cães e gatos que buscam um lar cheio de carinho a famílias prontas para transformar vidas com adoção responsável.",
  primaryCtaLabel = "Quero encontrar meu pet",
  secondaryCtaLabel = "Quero divulgar um animal",
  onPrimaryClick,
  onSecondaryClick,
  imageSrc = "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80",
  imageAlt = "Cão e gato juntos em um momento de carinho",
  floatingBadgeText = "+500 pets esperando um lar",
  floatingBadgeSubtext = "Adoção responsável",
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/70 via-stone-50 to-white py-12 md:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Coluna de texto e CTAs */}
        <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
          <Badge variant="warning" label="PataNova • Adoção Responsável" />

          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            {title}
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg lg:mx-0">
            {subtitle}
          </p>

          <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:items-center lg:justify-start">
            <button
              type="button"
              onClick={onPrimaryClick}
              className="inline-flex items-center justify-center rounded-xl bg-emerald-900 px-6 py-3.5 text-sm font-semibold text-emerald-50 shadow-sm transition hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
            >
              {primaryCtaLabel}
            </button>

            <button
              type="button"
              onClick={onSecondaryClick}
              className="inline-flex items-center justify-center rounded-xl border border-amber-400 bg-amber-100/80 px-6 py-3.5 text-sm font-semibold text-amber-950 shadow-sm transition hover:border-amber-500 hover:bg-amber-200/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
            >
              {secondaryCtaLabel}
            </button>
          </div>
        </div>

        {/* Coluna da imagem arredondada + selo flutuante */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white shadow-xl">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="h-full w-full object-cover"
            />
          </div>

        {/* Selo flutuante */}
          <div className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-stone-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:-left-6">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-lg"
              aria-hidden="true"
            >
              🐾
            </span>
            <div>
              <p className="text-xs font-medium text-stone-600">
                {floatingBadgeSubtext}
              </p>
              <p className="text-sm font-bold text-stone-900">
                {floatingBadgeText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;