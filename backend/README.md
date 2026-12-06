# Backend portfolio

API napisane w Express i TypeScript. W aktualnej konfiguracji obsługuje formularz kontaktowy i wysyła wiadomości przez SMTP.

## Wymagania

- Node.js 20 lub nowszy
- npm
- Konto SMTP z dostępem przez TLS

## Konfiguracja

Skopiuj `.env.example` do `.env` i uzupełnij ustawienia poczty:

- `SMTP_HOST` — serwer SMTP.
- `SMTP_PORT` — port SMTP; domyślnie 465.
- `SMTP_USER` i `SMTP_PASSWORD` — dane konta wysyłającego.
- `CONTACT_RECIPIENT` — odbiorca wiadomości; domyślnie `SMTP_USER`.
- `CORS_ORIGINS` — dozwolone originy frontendu, oddzielone przecinkami, bez ścieżek i końcowego ukośnika.
- `PORT` — port aplikacji; domyślnie 5278.

Przykład originów dla lokalnego developmentu i produkcyjnej strony:

    CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,https://bartoszkrawczyk.dev,https://www.bartoszkrawczyk.dev

Nie commituj `.env` ani sekretów. Na hostingu ustaw je jako zmienne środowiskowe lub sekrety aplikacji. Nie umieszczaj haseł w frontendowych zmiennych `VITE_*`.

## Uruchomienie lokalne

W katalogu `backend` wykonaj:

    npm ci
    npm run dev

API będzie nasłuchiwać na porcie 5278. W drugim terminalu uruchom frontend; jego proxy Vite przekazuje żądania `/api` do backendu.

## Budowanie i uruchomienie produkcyjne

    npm ci
    npm run build
    npm start

Build TypeScript trafia do `dist`, a `npm start` uruchamia `dist/server.js`. Hosting musi uruchamiać aplikację z tym punktem startowym lub równoważnym wpisem Passenger. Wdrożenie powinno korzystać z HTTPS.

Jeśli aplikacja stoi za reverse proxy, `trust proxy` w `src/app.ts` jest ustawione na jeden przeskok. Ustawienie musi odpowiadać rzeczywistej topologii hostingu; wpływa na rozpoznawanie IP przez limit formularza.

## Aktywne endpointy

- `GET /health` — prosty status usługi.
- `POST /api/contact` — przyjmuje `name`, `email`, `message` i opcjonalne ukryte pole antyspamowe `website`.

Pozostałe moduły (`auth`, `blog`, `projects`, baza danych i dokumentacja OpenAPI) znajdują się w kodzie, ale nie są podłączone w `src/app.ts`. Nie udostępniaj ich jako produkcyjnych endpointów bez osobnego przeglądu i konfiguracji.

## Zabezpieczenia i ograniczenia

- Helmet ustawia nagłówki odpowiedzi, CORS ogranicza originy przeglądarek, a parser JSON przyjmuje maksymalnie 1 MB.
- Formularz waliduje długość i format pól oraz ogranicza wysyłkę do jednej wiadomości z adresu IP na 3 minuty. Limit jest przechowywany w pamięci procesu, więc nie współdzieli się między wieloma instancjami ani po restarcie.
- Ukryte pole antyspamowe i limit IP ograniczają prosty spam, ale nie zastępują CAPTCHA ani weryfikacji nadawcy.
- Backend wysyła automatyczne potwierdzenie na adres email podany w formularzu. To może zostać nadużyte do niechcianych wiadomości; przy większym spamie ogranicz lub usuń autoresponder i dodaj dodatkową ochronę.
- CORS nie jest uwierzytelnianiem i nie blokuje wywołań z curl ani serwerów.
- Skan `npm audit` uruchamiaj przed wdrożeniem; commituj `package-lock.json`, aby odtwarzać sprawdzone wersje zależności.
