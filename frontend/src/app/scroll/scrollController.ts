import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export const registerLenis = (instance: Lenis | null) => {
  lenisInstance = instance;
};

export const scrollToPosition = (top: number, behavior: ScrollBehavior = 'smooth') => {
  if (lenisInstance) {
    lenisInstance.scrollTo(top, { immediate: behavior !== 'smooth', force: true });
    return;
  }

  window.scrollTo({ top, behavior });
};

export const scrollToElement = (
  target: HTMLElement,
  offset: number,
  behavior: ScrollBehavior = 'smooth',
) => {
  if (lenisInstance) {
    const top = target.getBoundingClientRect().top + lenisInstance.scroll + offset;
    lenisInstance.scrollTo(Math.max(0, top), {
      immediate: behavior !== 'smooth',
      force: true,
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: Math.max(0, top), behavior });
};
