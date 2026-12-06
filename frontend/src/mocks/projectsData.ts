import type { TranslationKey } from '../app/i18n/LanguageProvider';

export interface Project {
  id: number;
  title: string;
  titleKey: TranslationKey;
  description: string;
  descriptionKey: TranslationKey;
  image: string;
  tags: string[];
  color: string;
  category: string;
  date: string;
  client?: string;
  github?: string;
  demo?: string;
  fullDescription?: string;
  challenges?: string[];
  solutions?: string[];
  features?: string[];
  technologies?: { name: string; purpose: string; }[];
  screenshots?: string[];
  metrics?: { label: string; value: string; }[];
  timeline?: { phase: string; description: string; duration: string; }[];
  testimonial?: { quote: string; author: string; role: string; };
  impact?: string[];
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: "E-commerce dla kwiaciarni",

    titleKey: "flower_shop",
    description: "Sklep internetowy z systemem zamówień i kalendarza dostaw. Zbudowany z React, Node.js i MongoDB.",

    descriptionKey: "online_shop",
    image: "https://images.unsplash.com/photo-1751294381368-148fdb5c0c20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0YWdlJTIwZ2FyZGVuJTIwZmxvd2VycyUyMHN1bm55fGVufDF8fHx8MTc3MjYwNzIwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    color: "#6b8e6f",
    category: "E-commerce",
    date: "Luty 2026",
    client: "Flora & Bloom",
    github: "https://github.com/username/flower-shop",
    demo: "https://flower-shop-demo.vercel.app",
    fullDescription: `
Kompleksowa platforma e-commerce stworzona dla lokalnej kwiaciarni Flora & Bloom, która chciała rozszerzyć swoją działalność o sprzedaż online. Projekt łączy w sobie piękny, przyjazny interfejs z zaawansowaną funkcjonalnością zarządzania zamówieniami, dostawami i płatnościami.

Sklep został zaprojektowany z myślą o łatwości użytkowania zarówno dla klientów, jak i właścicieli kwiaciarni. System automatycznie zarządza dostępnością produktów, generuje faktury i integruje się z lokalnymi firmami kurierskimi.
    `,
    challenges: [
      "Synchronizacja dostępności kwiatów sezonowych w czasie rzeczywistym",
      "Zarządzanie skomplikowanym systemem dostaw z wyborem konkretnych przedziałów czasowych",
      "Integracja z systemem płatności Stripe dla bezpiecznych transakcji",
      "Optymalizacja obrazów produktów przy zachowaniu wysokiej jakości"
    ],
    solutions: [
      "Implementacja WebSocket do aktualizacji stanów magazynowych w czasie rzeczywistym",
      "Stworzenie niestandardowego kalendarza dostaw z blokowaniem zajętych terminów",
      "Wykorzystanie Stripe Checkout i webhooków do bezpiecznej obsługi płatności",
      "Użycie Next.js Image Optimization i CDN Cloudinary do szybkiego ładowania zdjęć"
    ],
    features: [
      "Przeglądanie produktów z filtrowaniem według typu, koloru i okazji",
      "System koszyka z możliwością zapisania zamówienia na później",
      "Wybór daty i godziny dostawy z interaktywnego kalendarza",
      "Personalizowane kartki z życzeniami do bukietów",
      "Panel administracyjny do zarządzania produktami i zamówieniami",
      "System powiadomień email o statusie zamówienia",
      "Program lojalnościowy z punktami za zakupy",
      "Responsywny design - działa świetnie na urządzeniach mobilnych"
    ],
    technologies: [
      {
        name: "React 18",
        purpose: "Frontend framework z wykorzystaniem hooks i context API do zarządzania stanem"
      },
      {
        name: "Node.js & Express",
        purpose: "Backend API do obsługi zamówień, użytkowników i integracji zewnętrznych"
      },
      {
        name: "MongoDB & Mongoose",
        purpose: "Baza danych do przechowywania produktów, zamówień i danych klientów"
      },
      {
        name: "Stripe",
        purpose: "Przetwarzanie płatności online z obsługą kart kredytowych"
      },
      {
        name: "Socket.io",
        purpose: "Komunikacja w czasie rzeczywistym dla aktualizacji dostępności produktów"
      },
      {
        name: "Cloudinary",
        purpose: "Hosting i optymalizacja obrazów produktów"
      },
      {
        name: "Tailwind CSS",
        purpose: "Stylowanie z wykorzystaniem utility-first CSS"
      },
      {
        name: "JWT",
        purpose: "Autentykacja i autoryzacja użytkowników"
      }
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=80",
      "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=1200&q=80",
      "https://images.unsplash.com/photo-1487070183336-b863922373d4?w=1200&q=80"
    ],
    metrics: [
      { label: "Czas realizacji", value: "3 miesiące" },
      { label: "Liczba funkcji", value: "45+" },
      { label: "Wydajność", value: "98/100" },
      { label: "Wzrost sprzedaży", value: "+215%" }
    ],
    timeline: [
      {
        phase: "Badania & Planowanie",
        description: "Analiza wymagań klienta, badanie konkurencji i projektowanie architektury systemu",
        duration: "2 tygodnie"
      },
      {
        phase: "Design & Prototypowanie",
        description: "Tworzenie wireframes, projektowanie UI/UX i przygotowanie prototypów interaktywnych",
        duration: "3 tygodnie"
      },
      {
        phase: "Development Backend",
        description: "Budowa API, integracja z bazą danych i systemami płatności",
        duration: "4 tygodnie"
      },
      {
        phase: "Development Frontend",
        description: "Implementacja interfejsu użytkownika i integracja z backendem",
        duration: "4 tygodnie"
      },
      {
        phase: "Testowanie & QA",
        description: "Testy funkcjonalne, bezpieczeństwa i wydajnościowe",
        duration: "2 tygodnie"
      },
      {
        phase: "Wdrożenie & Launch",
        description: "Migracja danych, deployment na produkcję i szkolenie klienta",
        duration: "1 tydzień"
      }
    ],
    testimonial: {
      quote: "Współpraca była fantastyczna! Sklep przekroczył nasze oczekiwania. Sprzedaż online wzrosła o ponad 200% w ciągu pierwszych trzech miesięcy. Klienci uwielbiają intuicyjny interfejs i możliwość wyboru dokładnej godziny dostawy.",
      author: "Anna Kowalska",
      role: "Właścicielka, Flora & Bloom"
    },
    impact: [
      "Wzrost sprzedaży online o 215% w pierwszym kwartale",
      "Redukcja czasu obsługi zamówienia z 15 do 3 minut",
      "Zwiększenie średniej wartości koszyka o 35%",
      "Poprawa satysfakcji klientów - 4.8/5 gwiazdek w opiniach"
    ]
  },
  {
    id: 2,
    title: "Aplikacja do pielęgnacji roślin",

    titleKey: "plant_care",
    description: "Mobile app przypominający o podlewaniu roślin z bazą wiedzy botanicznej i community forum.",

    descriptionKey: "mobile_app",
    image: "https://images.unsplash.com/photo-1614866798638-c3b6ba237478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBwbGFudHMlMjBzdW5saWdodCUyMHdpbmRvd3xlbnwxfHx8fDE3NzI2MDcyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["React Native", "Firebase", "TypeScript"],
    color: "#8fa888",
    category: "Mobile App",
    date: "Styczeń 2026",
    github: "https://github.com/username/plant-care",
    fullDescription: "Aplikacja mobilna pomagająca w pielęgnacji roślin domowych."
  },
  {
    id: 3,
    title: "Dashboard analityczny",

    titleKey: "analytics_dashboard",
    description: "Platforma do analizy danych dla firm z interaktywnymi wykresami i raportami w czasie rzeczywistym.",

    descriptionKey: "business_analytics",
    image: "https://images.unsplash.com/photo-1714556142699-e2c62d743d9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjB3b29kZW4lMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MjYwNzIxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Vue.js", "D3.js", "PostgreSQL", "Express"],
    color: "#d4a574",
    category: "Dashboard",
    date: "Grudzień 2025",
    demo: "https://analytics-dashboard-demo.vercel.app",
    fullDescription: "Zaawansowany dashboard do wizualizacji danych biznesowych."
  },
  {
    id: 4,
    title: "Blog o ogrodnictwie",

    titleKey: "gardening_blog",
    description: "Platforma blogowa z CMS, galeriami zdjęć i systemem komentarzy dla społeczności ogrodników.",
    descriptionKey: "blogging_platform",
    image: "https://images.unsplash.com/photo-1663701425107-a77195bf5a34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkZmxvd2VycyUyMGZpZWxkJTIwbWVhZG93fGVufDF8fHx8MTc3MjYwNzIxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Next.js", "Sanity CMS", "Tailwind CSS"],
    color: "#c17767",
    category: "Blog Platform",
    date: "Listopad 2025",
    github: "https://github.com/username/garden-blog",
    demo: "https://garden-blog-demo.vercel.app",
    fullDescription: "Platforma blogowa dla pasjonatów ogrodnictwa."
  }
];
