# Frontend portfolio

Publiczna strona portfolio Bartosza Krawczyka. Aplikacja jest jednostronicowym frontendem React + TypeScript zbudowanym przy użyciu Vite.

## Wymagania

- Node.js 20 lub nowszy
- npm

## Uruchomienie lokalne

W katalogu `frontend` wykonaj:

    npm ci
    npm run dev

Vite uruchomi stronę pod adresem `http://localhost:5173`. Podczas developmentu żądania `/api` są przekazywane do backendu pod `http://localhost:5278`; szczegóły uruchomienia znajdują się w [README backendu](../backend/README.md).

## Budowanie i wdrożenie

    npm run build
    npm run preview

`npm run build` tworzy statyczną stronę w katalogu `dist`. Wgraj zawartość `dist` do katalogu publicznego hostingu strony. Produkcyjny adres API jest ustawiony w `.env.production` przez `VITE_API_URL`; przy budowaniu zmienna może zostać nadpisana środowiskowo.

Wszystkie zmienne `VITE_*` są wbudowywane do plików publicznej strony. Nie umieszczaj w nich haseł, tokenów ani innych sekretów.

Zdjęcie profilowe jest ładowane osobno z `https://bartoszkrawczyk.dev/images/profile_photo.jpg`. Plik należy wgrać na hosting strony do katalogu `images`; nie dodawaj go do repozytorium. Ikony marki znajdują się w `public/images/icons`.

## Polecenia

- `npm run dev` — serwer developerski Vite.
- `npm run build` — sprawdzenie typów i produkcyjny build.
- `npm run preview` — lokalny podgląd builda.
- `npm run lint` — ESLint.
- `npm run format:check` — sprawdzenie formatowania.

## Strony i dane

Frontend zawiera stronę główną, blog, projekty, polityki oraz widoki logowania i panelu. Obecne wpisy blogowe i projekty są dostarczane z lokalnych danych przykładowych.

Widoki logowania i panelu administracyjnego są obecne w frontendzie, ale odpowiadające im trasy backendu nie są obecnie montowane. Nie traktuj ich jako działającego, zabezpieczonego panelu produkcyjnego.

## Bezpieczeństwo

- Backend kontaktowy waliduje pola i ma ograniczenie liczby wysyłek; konfigurację opisuje README backendu.
- Ograniczenia CORS dotyczą przeglądarek i nie zastępują autoryzacji API.
- Treści HTML nie powinny być wstawiane przez `dangerouslySetInnerHTML`; treści bloga należy renderować jako tekst albo sanitować sprawdzonym parserem przed dopuszczeniem zewnętrznych danych.
- Tokeny panelu, jeśli panel zostanie uruchomiony w przyszłości, są przechowywane w `localStorage`; przed aktywacją API należy ponownie przejrzeć model sesji i ochronę przed XSS.

Przed publikacją zależności sprawdź poleceniem `npm audit` z katalogu `frontend`.
