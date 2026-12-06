import { useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import Lenis from 'lenis';
import { LanguageProvider } from './i18n/LanguageProvider';
import { registerLenis } from './scroll/scrollController';

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    registerLenis(lenis);

    let animationFrameId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  return <LanguageProvider><RouterProvider router={router} /></LanguageProvider>;
}

export default App;
