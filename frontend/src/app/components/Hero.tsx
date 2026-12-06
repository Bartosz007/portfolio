import { Flower2, Leaf, RotateCcw } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { useNavigate } from 'react-router';
// SunflowerGrow is a supplied JavaScript component with its own runtime.
// @ts-expect-error The local declaration targets the packaged component name.
import SunflowerGrow from '../animations/SunflowerGrow';
import { useLanguage } from '../i18n/LanguageProvider';

const Hero = () => {
  const [sunflowerKey, setSunflowerKey] = useState(0);
  const [sunflowerFinished, setSunflowerFinished] = useState(false);
  const { translate } = useLanguage();
  const navigate = useNavigate();

  const replaySunflower = () => {
    setSunflowerFinished(false);
    setSunflowerKey((key) => key + 1);
  };

  const handleSectionLink = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    navigate(event.currentTarget.hash);
  };

  return (
    <section className="hero-section relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-background via-muted to-secondary max-md:min-h-[calc(100svh-4rem)] max-md:items-start">
      {/* Decorative flowers */}
      <div className="absolute left-3 top-24 opacity-10 sm:left-10 sm:top-10 sm:opacity-20">
        <Flower2 className="h-16 w-16 text-primary sm:h-24 sm:w-24" />
      </div>
      <div className="absolute bottom-10 right-3 opacity-10 sm:right-10 sm:opacity-20">
        <Leaf className="h-20 w-20 text-green-light sm:h-32 sm:w-32" />
      </div>
      <div className="hero-flower-top-right absolute right-6 top-1/3 opacity-10 sm:right-20">
        <Flower2 className="h-14 w-14 text-destructive sm:h-20 sm:w-20" />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-24 sm:px-6 sm:py-20 max-md:pt-5 max-md:pb-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-12 max-md:gap-6">
          {/* Text Content */}
          <div className="hero-copy space-y-6 max-md:space-y-4 max-md:text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/60 px-3 py-1.5 text-sm backdrop-blur-sm max-md:mb-1">
              <Leaf className="h-4 w-4 text-primary" />
              <span className="text-foreground">{translate("portfolio_welcome")}</span>
            </div>

            <h1 className="text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl max-md:text-[2rem] max-md:leading-[1.15]">
              {translate("intro_greeting")} <br />
              <span className="text-primary">{translate("net_developer")}</span> <br />
              <span className="text-accent">{translate("plant_enthusiast")}</span><br />
            </h1>

            <p className="max-w-lg text-lg text-muted-foreground sm:text-xl max-md:mx-auto max-md:text-[0.95rem] max-md:leading-relaxed">
              {translate("hero_intro")}
            </p>

            <div className="hidden gap-4 pt-4 md:flex">
              {/* <a
                href="#projekty"
                className="px-6 py-3 bg-primary text-white rounded-full hover:bg-primary-hover transition-colors border-2 border-primary sm:px-8"
              >
                Zobacz projekty
              </a> */}
              <a
                href="#kontakt"
                className="px-8 py-3 bg-primary text-white rounded-full hover:bg-primary-hover transition-colors border-2 border-primary"
              >
                {translate("contact_cta")}
              </a>
            </div>

            <nav aria-label="Skróty do sekcji strony" className="flex flex-wrap justify-center gap-2 pt-1 md:hidden">
              <a href="#o-mnie" onClick={handleSectionLink} className="rounded-full border border-primary/25 bg-white/70 px-3.5 py-2 text-sm text-foreground shadow-sm">{translate("about")}</a>
              <a href="#jak-pracuje" onClick={handleSectionLink} className="rounded-full border border-primary/25 bg-white/70 px-3.5 py-2 text-sm text-foreground shadow-sm">{translate("work")}</a>
              <a href="#kontakt" onClick={handleSectionLink} className="rounded-full border border-primary/25 bg-white/70 px-3.5 py-2 text-sm text-foreground shadow-sm">{translate("contact")}</a>
            </nav>
          </div>

          {/* Animated sunflower */}
          <div className="relative max-md:mx-auto max-md:w-[min(100%,22rem)]">
            <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl"></div>
            <div className="relative flex min-h-[300px] items-center justify-center rounded-3xl border-4 border-white/70 bg-white/20 shadow-2xl backdrop-blur-sm sm:min-h-[400px] md:min-h-[500px]">
              <SunflowerGrow
                key={sunflowerKey}
                autoplay={true}
                playOnView={true}
                className="w-full max-w-[560px] scale-105 sm:scale-[1.35]"
                background="transparent"
                aria-label="Animowany słonecznik rosnący z doniczki"
                onComplete={() => setSunflowerFinished(true)}
              />
              {sunflowerFinished && (
                <button
                  type="button"
                  onClick={replaySunflower}
                  className="absolute bottom-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-primary/30 bg-white/90 text-foreground shadow-md transition-colors hover:bg-white"
                  aria-label="Odtwórz ponownie animację słonecznika"
                  title="Odtwórz ponownie"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Floating decorations */}
            <div className="absolute -top-6 -right-6 hidden rounded-full border-2 border-primary/30 bg-white p-4 shadow-lg md:block">
              <Flower2 className="w-8 h-8 text-destructive" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-full border-2 border-green-light/30 bg-white p-4 shadow-lg md:block">
              <Leaf className="w-8 h-8 text-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="var(--background)" />
        </svg>
      </div>
    </section>
  );
}

export default Hero;

