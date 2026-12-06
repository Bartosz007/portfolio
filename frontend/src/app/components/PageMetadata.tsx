import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { useLanguage } from '../i18n/LanguageProvider';

const siteName = 'Bartosz Krawczyk — Portfolio';
const defaultDescription = 'Bartosz Krawczyk — programista backendowy specjalizujący się w C# i .NET. Projektuję API, integracje i systemy do migracji danych. Interfejsy tworzę w React.';

const pageMetadata = (pathname: string) => {
  if (pathname === '/projects') return { title: `Projekty .NET i React | ${siteName}`, description: 'Zobacz projekty Bartosza Krawczyka: rozwiązania backendowe w C# i .NET oraz aplikacje z interfejsem React.' };
  if (pathname.startsWith('/projects/')) return { title: `Projekt | ${siteName}`, description: 'Szczegóły projektu programistycznego Bartosza Krawczyka.' };
  if (pathname === '/blog') return { title: `Blog o programowaniu i roślinach | ${siteName}`, description: 'Artykuły Bartosza Krawczyka o programowaniu, C#, .NET, React i roślinach.' };
  if (pathname.startsWith('/blog/')) return { title: `Artykuł | ${siteName}`, description: 'Artykuł z bloga Bartosza Krawczyka o programowaniu i roślinach.' };
  if (pathname === '/privacy') return { title: `Polityka prywatności | ${siteName}`, description: 'Polityka prywatności strony Bartosza Krawczyka.' };
  if (pathname === '/cookies') return { title: `Polityka cookies | ${siteName}`, description: 'Informacje o plikach cookies na stronie Bartosza Krawczyka.' };
  if (pathname === '/legal') return { title: `Informacje prawne | ${siteName}`, description: 'Informacje prawne dotyczące strony Bartosza Krawczyka.' };
  return { title: `Bartosz Krawczyk — Programista .NET i C# | React`, description: defaultDescription };
};

const setMeta = (selector: string, attribute: string, value: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }
  element.content = content;
};

const PageMetadata = () => {
  const { pathname } = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const { title: polishTitle, description: polishDescription } = pageMetadata(pathname);
    const title = language === 'pl-PL' ? polishTitle : polishTitle.replace('Projekty .NET i React', '.NET and React projects').replace('Blog o programowaniu i roślinach', 'Programming and plants blog').replace('Polityka prywatności', 'Privacy policy').replace('Polityka cookies', 'Cookie policy').replace('Informacje prawne', 'Legal notice').replace('Projekt |', 'Project |').replace('Artykuł |', 'Article |').replace('Bartosz Krawczyk — Programista .NET i C# | React', 'Bartosz Krawczyk — .NET and C# Developer | React').replace('Portfolio', 'Portfolio');
    const description = language === 'pl-PL' ? polishDescription : polishDescription.replace('Zobacz projekty Bartosza Krawczyka: rozwiązania backendowe w C# i .NET oraz aplikacje z interfejsem React.', 'Explore Bartosz Krawczyk’s projects: C# and .NET backend solutions and applications with React interfaces.').replace('Artykuły Bartosza Krawczyka o programowaniu, C#, .NET, React i roślinach.', 'Articles by Bartosz Krawczyk about software development, C#, .NET, React and plants.').replace('Polityka prywatności strony Bartosza Krawczyka.', 'Privacy policy for Bartosz Krawczyk’s website.').replace('Informacje o plikach cookies na stronie Bartosza Krawczyka.', 'Information about cookies on Bartosz Krawczyk’s website.').replace('Informacje prawne dotyczące strony Bartosza Krawczyka.', 'Legal information about Bartosz Krawczyk’s website.').replace('Bartosz Krawczyk — programista backendowy specjalizujący się w C# i .NET. Projektuję API, integracje i systemy do migracji danych. Interfejsy tworzę w React.', 'Bartosz Krawczyk is a backend developer specialising in C# and .NET. I build APIs, integrations and data migration systems, with React interfaces.');
    document.title = title;
    setMeta('meta[name="description"]', "name", 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[name="twitter:title"]', "name", 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', "name", 'twitter:description', description);
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', language === 'pl-PL' ? 'pl_PL' : 'en_GB');
    const isPrivatePage = pathname === '/admin' || pathname === '/login';
    setMeta('meta[name="robots"]', "name", 'robots', isPrivatePage ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
  }, [pathname, language]);

  return null;
};

export default PageMetadata;
