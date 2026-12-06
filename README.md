# Portfolio

Portfolio Bartosza Krawczyka składa się z publicznej strony internetowej oraz małego API do formularza kontaktowego.

## Struktura repozytorium

- `frontend/` — React, TypeScript i Vite; buduje statyczne pliki strony.
- `backend/` — Express i TypeScript; obsługuje formularz kontaktowy i wysyłkę SMTP.
- `resources/` — dodatkowe zasoby, w tym animacja słonecznika.

Frontend i backend mają osobne zależności i pliki README. Zainstaluj je osobno z odpowiednich katalogów.

## Uruchomienie lokalne

1. Zainstaluj Node.js 20 lub nowszy.
2. Skonfiguruj backend według [README backendu](backend/README.md), w tym lokalny plik `backend/.env`.
3. W osobnym terminalu uruchom frontend według [README frontendu](frontend/README.md).
4. Lokalny Vite przekazuje żądania `/api` do backendu na porcie 5278.

## Wdrożenie

- Frontend zbuduj poleceniem `npm run build` w `frontend`; na hosting strony wgraj zawartość `frontend/dist`.
- Backend zbuduj i uruchom jako osobną aplikację Node na subdomenie API; ustaw sekrety SMTP oraz `CORS_ORIGINS` w konfiguracji hostingu.
- Produkcyjny adres API frontendu znajduje się w `frontend/.env.production`. To publiczna konfiguracja, nie sekret.
- Zdjęcie profilowe jest hostowane osobno pod `https://bartoszkrawczyk.dev/images/profile_photo.jpg`; wgraj je bezpośrednio na hosting strony, poza repozytorium.

## Bezpieczeństwo

Aktywne API udostępnia tylko zdrowie usługi i formularz kontaktowy. Kod tras logowania, bloga i projektów pozostaje niepodłączony w bieżącym `backend/src/app.ts`; nie jest publicznym API.

Backend ma walidację danych, nagłówki Helmet, ograniczenie wielkości JSON, CORS i limit wysyłek. CORS nie blokuje klientów innych niż przeglądarki. Limit wysyłek jest przechowywany lokalnie w procesie, a `trust proxy` musi odpowiadać rzeczywistej liczbie zaufanych proxy.

Nie commituj plików `.env` ani sekretów. Pliki `.env.example` zawierają wyłącznie przykładowe ustawienia. Przed wdrożeniem sprawdź zależności poleceniem `npm audit` osobno w `frontend` i `backend`.
