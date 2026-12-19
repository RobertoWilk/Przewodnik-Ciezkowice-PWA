# Przewodnik turystyczny po miejscowości Ciężkowice w formie aplikacji internetowej

*Autor: Robert Wilk*



## Cel i założenia projektu

Celem projektu jest implementacja responsywnej aplikacji internetowej typu PWA, pełniącej funkcję przewodnika turystycznego po miejscowości Ciężkowice.

Założenia projektowe:
- opracowanie katalogu atrakcji turystycznych, zabytków, restauracji i obiektów noclegowych,
- przygotowanie interaktywnej mapy z lokalizacjami obiektów,
- implementację funkcji określania aktualnej lokalizacji użytkownika,
- wyświetlanie obiektów w określonej odległości od użytkownika,
- przygotowanie propozycji wycieczek jedno- i dwudniowych,
- wdrożenie narzędzia do samodzielnego planowania wycieczek,
- implementację profilu użytkownika z możliwością zapisywania ulubionych miejsc i historii wyszukiwań,
- zaprojektowanie panelu administracyjnego zarządzania treścią,
- przygotowanie dokumentacji technicznej i użytkowej.


## Technologie

- **Frontend:** React + TypeScript + Vite.
- **Backend:** Node.js + Express + TypeScript.
- **Baza danych:** SQLite.
- **Wdrożenie:** Render + Layerbase.
- **Autoryzacja:** JWT + bcryptjs.
- **Mapa:** Leaflet + OpenStreetMap.
- **PWA:** manifest, service worker, responsywny layout.
- **Dokumentacja:** Markdown.


## Opis działania

Aplikacja została przygotowana jako responsywna aplikacja internetowa typu PWA. Oznacza to, że może być uruchamiana w przeglądarce internetowej na komputerze, tablecie i telefonie.

Aplikacja umożliwia niezalogowanemu użytkownikowi:
- wyszukiwanie informacji o miejscach turystycznych tj. atrakcje, zabytki, parki, restauracje i obiekty noclegowe,
- wyświetlenie lokalizacji miejsc turystycznych na mapie (opcjonalnie z lokalizacją użytkownika),
- wyświetlenie listy miejsc w pobliżu użytkownika (za zgodą na udostępnienie lokalizacji GPS),
- wyświetlenie galerii zdjęć miejsc turystycznych,
- planowanie własnych wycieczek z możliwością lokalnego zapisu,
- wyświetlenie inforamcji o historii, ciekawostek i listy źródeł danych,
- Zmianę języka strony: Polski i Angielski,
- Zmianę motywu aplikacji: jasny, ciemny.

Aplikacja umożliwia zalogowanemu użykownikowi:
- wyświetlenie i zarządzanie profilem użytkownika,
- zapisywanie odwiedzonych i ulubionych miejsc turystycznych,
- zapisywanie historii wyszukiwań.

Aplikacja umożliwia zalogowanemu użykownikowi z rolą administratora:
- zarządzanie treścią aplikacji - miejsca, trasy i wycieczki,
- zarządzanie kontami użytkowników,
- edycja ustawień aplikacji - tytuł aplikacji oraz e-mail i telefon kontaktowy,
- testowanie aplikacji w przeglądarce.


## Kluczowe elementy aplikacji

- stronę główną prezentującą informacje o projekcie,
- interaktywną mapę wykorzystującą dane OpenStreetMap,
- moduł „W pobliżu” oparty na geolokalizacji,
- katalog miejsc z filtrowaniem i wyszukiwaniem,
- galeria wszystkich zdjęć w bazie danych,
- planer własnych wycieczek i gotowe plany jedno- i dwudniowe;
- sekcję historii i ciekawostek,
- lista źródeł, z których pochodzą dane wykorzystane w aplikacji,
- profil użytkownika z ulubionymi miejscami i historią aktywności,
- ustawienia aplikacji preferencji, w tym języka i motywu apliakcji,
- panel administracyjny do dodawania, edytowania i usuwania obiektów.


## Uruchomienie

Wymagania: **Node.js 22+**, **Klucz API do bazy danych w Layerbase**.

Jeśli Node.js nie jest zainstalowany:

1. Wejdź na https://nodejs.org/
2. Pobierz instalator dla Windows.
3. Zainstaluj z domyślnymi opcjami, zostawiając zaznaczone dodanie do PATH.
4. Otwórz terminal i sprawdź:

```bash
node --version
npm --version
```

Przed uruchomieniem projektu należy utworzyć klucz API do bazy danych SQLite:
1. Zaloguj się lub utwórz konto w serwisie Layerbase ([link](http://cloud.layerbase.com))
2. Utwórz nową bazę danych klikając biały przycisk "New database".
3. Wybierz SQLite i wprowadź dowolną nazwę bazy danych.
4. Kliknij na nową bazę danych.
5. Skopiuj "API Key".
6. Utwórz w katalogu projektu "apps/server" plik ".env".
7. W pliku wpisz `DATABASE_URL=api_key`. Zamiast "api_key" wklej swój wcześnie skopiowany klucz API.


Najprościej uruchomić projekt dwuklikiem w `uruchom.bat`.

Ręczne uruchomienie:

```bash
npm install
npm run seed
npm run dev
```

## Wariant uniwersalny

Dla zwykłego turysty najlepszym wariantem docelowym jest publiczne wdrożenie jako PWA na hostingu. Wtedy użytkownik otwiera link w telefonie i dodaje aplikację do ekranu głównego — bez instalowania Node.js. Wariant lokalny z Node.js jest przeznaczony do prezentacji projektu, testów i pracy dyplomowej.

Adresy lokalne:

- frontend: http://localhost:5173
- backend API: http://localhost:4000/api/health

Domyślne konto administratora:

- e-mail: `admin@ciezkowice.local`
- hasło: `admin123`

Awaryjny reset hasła administratora:

```bash
npm run admin:reset-password -- admin@ciezkowice.local nowehaslo123
```

Na Windows można też użyć pliku:

`reset_hasla_admina.bat`

## Struktura

```text
apps/client/      aplikacja React PWA
apps/server/      API Express + SQLite
```

## Źródła danych startowych

Dane początkowe są przykładami edukacyjnymi opartymi na publicznych źródłach wskazanych przy rekordach w bazie. Przed oddaniem pracy należy zweryfikować treści i uzupełnić zdjęcia materiałami własnymi lub legalnie pozyskanymi.
