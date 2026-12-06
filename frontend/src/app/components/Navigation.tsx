import { ArrowUp, Menu, X } from 'lucide-react';
import { useState, useEffect, useRef, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useLanguage } from '../i18n/LanguageProvider';
import { scrollToElement, scrollToPosition } from '../scroll/scrollController';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { language, setLanguage, translate } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const navigationRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateScrollTopVisibility = () => setShowScrollTop(window.scrollY > 240);
    updateScrollTopVisibility();
    window.addEventListener('scroll', updateScrollTopVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollTopVisibility);
  }, []);

  const scrollToHash = (hash: string, behavior: ScrollBehavior = 'smooth') => {
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;

    const navigationHeight = navigationRef.current?.offsetHeight ?? 0;
    scrollToElement(target, -navigationHeight - 12, behavior);
  };

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      event.preventDefault();
      const hash = href.slice(1);
      if (location.pathname === '/' && location.hash === hash) {
        scrollToHash(hash);
      } else {
        navigate(href);
      }
      setIsOpen(false);
      return;
    }

    if (!href.startsWith('#')) {
      setIsOpen(false);
      return;
    }

    event.preventDefault();
    const hash = href === '#' ? '' : href;
    if (hash && location.hash === hash) {
      // A second click on the active section must still undo any manual scrolling.
      scrollToHash(hash);
    } else if (!hash && location.pathname === '/' && !location.hash) {
      scrollToPosition(0);
    } else {
      navigate(hash || '/');
    }
    setIsOpen(false);
  };

  useEffect(() => {
    if (!location.hash) {
      scrollToPosition(0, 'auto');
      return;
    }

    // Route transitions and entrance animations can mount the target a few frames later.
    let frame = 0;
    let animationFrame = 0;
    const findTarget = () => {
      const target = document.querySelector(location.hash);
      if (target) {
        scrollToHash(location.hash, 'smooth');
      } else if (frame++ < 12) {
        animationFrame = requestAnimationFrame(findTarget);
      }
    };
    animationFrame = requestAnimationFrame(findTarget);
    return () => cancelAnimationFrame(animationFrame);
  }, [location.pathname, location.hash, navigate]);

  const navItems: Array<{ label: string; href: string; isRoute?: boolean }> = [
    { label: translate("home"), href: isHome ? '#' : '/#' },
    { label: translate("about"), href: isHome ? '#o-mnie' : '/#o-mnie' },
    { label: translate("work"), href: isHome ? '#jak-pracuje' : '/#jak-pracuje' },
    // { label: 'Projekty', href: '/projects', isRoute: true },
    // { label: 'Blog', href: '/blog', isRoute: true },
    { label: translate("contact"), href: isHome ? '#kontakt' : '/#kontakt' }
  ];

  return (
    <>
    <nav ref={navigationRef} className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b-2 border-primary/20">
      <div className="container mx-auto max-w-6xl px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex min-w-0 items-center gap-2 group">
            <img
              src={`${import.meta.env.BASE_URL}images/icons/full.svg`}
              alt=""
              aria-hidden="true"
              className="h-10 w-9 shrink-0 object-contain transition-transform group-hover:rotate-3 sm:h-11 sm:w-10"
            />
            <span className="truncate text-base text-foreground sm:text-xl">Bartosz Krawczyk</span>
          </Link>

          <button type="button" onClick={() => setLanguage(language === 'pl-PL' ? 'en-GB' : 'pl-PL')} className="ml-auto mr-2 cursor-pointer rounded-full border border-primary/30 px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary md:ml-4 md:mr-0" aria-label={language === 'pl-PL' ? 'Switch language to English' : 'Zmień język na polski'}>
            {language === 'pl-PL' ? 'EN' : 'PL'}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            {navItems.map((item, index) => (
              item.isRoute ? (
                <Link
                  key={index}
                  to={item.href}
                  className="text-foreground hover:text-primary transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </Link>
              ) : (
                <a
                  key={index}
                  href={item.href}
                  onClick={(event) => handleAnchorClick(event, item.href)}
                  className="text-foreground hover:text-primary transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </a>
              )
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden shrink-0 p-2 rounded-lg hover:bg-secondary transition-colors"
            aria-label={isOpen ? translate("close_menu") : translate("open_menu")}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-2">
            {navItems.map((item, index) => (
              item.isRoute ? (
                <Link
                  key={index}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={index}
                  href={item.href}
                  onClick={(event) => handleAnchorClick(event, item.href)}
                  className="block px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              )
            ))}
            <a
              href={isHome ? '#kontakt' : '/#kontakt'}
              onClick={(event) => handleAnchorClick(event, isHome ? '#kontakt' : '/#kontakt')}
              className="block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors text-center"
            >
              {translate("message_cta")}
            </a>
          </div>
        )}
      </div>
    </nav>
    {showScrollTop && (
      <button
        type="button"
        onClick={() => scrollToPosition(0)}
        className="fixed bottom-5 right-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/25 bg-white/90 text-primary shadow-lg backdrop-blur transition-colors hover:bg-white md:hidden"
        aria-label={translate("back_to_top")}
        title={translate("top_label")}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    )}
    </>
  );
}

export default Navigation;
