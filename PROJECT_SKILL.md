# PROJECT_SKILL.md — Przewodnik w formie aplikacji mobilnej „Ciężkowice”

## 1. Kontekst projektu

Projekt: **Przewodnik w formie aplikacji mobilnej Ciężkowice**  
Autor: **Robert Wilk**  
Uczelnia: **Akademia Tarnowska**  
Kierunek: **Informatyka**  
Promotor: **dr inż. Adam Pieprzycki**

Aplikacja ma działać na telefonie, tablecie i komputerze jako responsywna aplikacja webowa typu **PWA**. Zakres merytoryczny obejmuje: atrakcje turystyczne, zabytki, szlaki, historię, mapę, ciekawostki, zdjęcia, opis wycieczki 1-dniowej i 2-dniowej, noclegi oraz restauracje.

## 2. Wybrany stos technologiczny

Na podstawie decyzji projektowych i wyszukiwania wzorców dla TypeScript/full-stack/PWA przyjęto prosty, mało problematyczny stos:

- **Frontend:** React + TypeScript + Vite.
- **Mapa:** Leaflet + OpenStreetMap.
- **Backend:** Node.js + Express + TypeScript.
- **Baza danych:** SQLite przez wbudowany moduł `node:sqlite` w Node.js 22, aby uniknąć problematycznych natywnych paczek.
- **Autoryzacja:** JWT + bcryptjs.
- **PWA:** manifest, service worker, responsywny layout.
- **Dokumentacja:** Markdown jako źródło oraz późniejszy eksport do Worda `.docx`.

## 3. Architektura

Projekt ma architekturę full-stack:

1. **Warstwa prezentacji** — React PWA, widoki: strona główna, mapa, miejsca w pobliżu, katalog miejsc, szczegóły miejsca, galeria, planer własnej wycieczki, trasy, historia, profil użytkownika, ustawienia, panel administratora.
2. **Warstwa API** — Express REST API udostępniające miejsca, trasy, wycieczki, logowanie, ulubione, historię wyszukiwań i endpointy administracyjne.
3. **Warstwa danych** — SQLite z tabelami dla miejsc, tras, planów wycieczek, użytkowników, ulubionych i historii wyszukiwań.

## 4. Zasady implementacyjne

- Kod pisać w TypeScript, z jasnymi typami dla danych domenowych.
- Dane turystyczne muszą zawierać pola źródłowe: `source_label` i `source_url`.
- Użytkownik niezalogowany może przeglądać aplikację. Po zalogowaniu może zapisywać ulubione i historię wyszukiwań.
- Panel administratora ma umożliwiać CRUD dla miejsc i później tras/wycieczek.
- Miejsca mogą mieć wiele zdjęć, a każde zdjęcie powinno posiadać podpis i źródło.
- Panel administratora powinien oferować przyjazne pola edycji zdjęć; tryb JSON może pozostać tylko jako opcja zaawansowana.
- Edycja tras i planów wycieczek w panelu administratora powinna być formularzowa; tryb JSON zostaje tylko dla zaawansowanych użytkowników.
- Widok szczegółowy miejsca powinien zawierać przycisk prowadzący do zewnętrznej nawigacji mapowej.
- Ustawienia aplikacji obejmują motyw, przygotowanie PL/EN oraz dane kontaktowe projektu.
- Planer własnej wycieczki działa lokalnie w przeglądarce i pozwala zbudować plan 1- lub 2-dniowy z zapisanych w bazie miejsc.
- Moduł „W pobliżu” wykorzystuje geolokalizację telefonu, sortuje miejsca po odległości i pozwala oznaczać obiekty jako odwiedzone.
- Backend powinien posiadać podstawowe nagłówki bezpieczeństwa, limit nieudanych prób logowania oraz testy kontrolujące ochronę endpointów administracyjnych.
- W pracy dyplomowej podkreślać, że aplikacja jest przygotowana z myślą o przyszłej adaptacji do innych miejscowości poprzez wymianę danych, zdjęć, tras i ustawień.
- Link do panelu administracyjnego powinien być widoczny tylko dla kont z rolą administrator lub moderator.
- Administrator zarządza kontami użytkowników i moderatorów, może resetować hasła oraz awaryjnie odzyskać konto skryptem lokalnym.
- Aplikacja posiada centrum testów w przeglądarce dostępne dla administratora i moderatora; testy terminalowe nadal pozostają główną metodą weryfikacji technicznej.
- Interfejs ma być nowoczesny, turystyczny, responsywny i czytelny na telefonie.
- Każdy widok powinien być możliwy do opisania w pracy dyplomowej.
- Nie używać komercyjnych map wymagających kluczy API. Domyślnie stosować OpenStreetMap.

## 5. Struktura dokumentacji pracy

Dokumentacja powinna zachować styl przesłanego wzoru:

- Wstęp
- Rozdział 1. Cel i założenia projektowe
- Rozdział 2. Analiza materiałów źródłowych
- Rozdział 3. Elementy budowy systemu i wykorzystane technologie
- Rozdział 4. Projekt bazy danych
- Rozdział 5. Implementacja backendu
- Rozdział 6. Implementacja aplikacji frontendowej
- Rozdział 7. Panel administracyjny i zarządzanie treścią
- Rozdział 8. Testowanie i zapewnienie jakości
- Rozdział 9. Podsumowanie
- Bibliografia

Stosować podpisy typu: `Rys. 3.1. Schemat architektury systemu`, `Tabela 3.1. Warstwy architektury systemu`.

## 6. Dane startowe i źródła

Na start można dodać dane przykładowe oparte na publicznych źródłach, m.in.:

- oficjalny portal Gminy Ciężkowice: https://www.ciezkowice.pl/
- Muzeum Przyrodnicze w Ciężkowicach: https://muzeum.ciezkowice.pl/
- Centrum Paderewskiego w Kąśnej Dolnej: https://centrumpaderewskiego.pl/
- hasła encyklopedyczne i turystyczne z Wikipedii/Wikivoyage, z obowiązkowym wskazaniem URL w rekordzie.

Docelowo treści i zdjęcia należy zastąpić lub uzupełnić materiałami Roberta Wilka.
