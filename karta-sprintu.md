# Karta sprintu 1

Wypełnia zespół na zajęciach 2, krok po kroku. Można ją prowadzić w tym pliku albo od razu w GitHub Projects (patrz krok 5).

**Zespół:** … (wpiszcie nazwę zespołu) **Temat projektu:** Odhaczone – prosta lista zadań (To-Do)

---

## Krok 1. Role Scrum

| Rola               | Osoba                                | Za co odpowiada w naszym zespole                            |
| ------------------ | ------------------------------------ | ----------------------------------------------------------- |
| Product Owner (PO) | Mariusz Smajdor                      | kolejność w backlogu, akceptuje „zrobione”                  |
| Scrum Master (SM)  | Michał Nowak                         | pilnuje zasad, usuwa przeszkody, prowadzi spotkania zespołu |
| Developerzy        | Wiktor Skwarski, Stanisław Grupiński | wszyscy (PO i SM też programują)                            |

Role z karty zespołu (koordynator, opiekun repozytorium, opiekun jakości) zostają jako dodatkowe obowiązki.

## Krok 2. Wizja produktu

Dla osób, które chcą mieć porządek w codziennych obowiązkach i nie zapominać o ważnych sprawach, Odhaczone to prosta aplikacja internetowa typu lista zadań (To-Do), która pozwala szybko dodawać zadania i odhaczać je po wykonaniu. W odróżnieniu od kartek, notatek w telefonie i rozbudowanych programów do zarządzania projektami nasz produkt jest minimalistyczny: otwierasz, wpisujesz, odhaczasz, dzięki czemu oszczędza czas i nie rozprasza.

Użytkownicy:

1. Osoby z codziennymi obowiązkami (np. zakupy, sprawy do załatwienia) – chcą szybko zapisać zadanie i odhaczyć je, gdy jest zrobione, bez zakładania konta i konfiguracji.
2. Studenci planujący naukę i projekty – chcą widzieć, co jeszcze zostało do zrobienia, filtrować zadania zrobione i niezrobione oraz porządkować listę po zakończeniu pracy.

## Krok 3. Product backlog

Format: **Jako** [użytkownik] **chcę** [funkcja], **aby** [korzyść]. Do każdej historyjki min. 2 kryteria akceptacji.

Każda historyjka jest opisana tak, żeby po skopiowaniu samego wiersza (bez reszty karty) było jasne, co zbudować: teksty w interfejsie, zachowanie w przypadkach brzegowych i to, czego historyjka nie obejmuje. Struktura plików, model danych i konwencje kodu wynikają z konwencji projektu i istniejącego kodu.

| ID  | Historyjka                                                                                                                                                                 | Kryteria akceptacji                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | MoSCoW | Punkty |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------ |
| H1  | **Jako** osoba z codziennymi obowiązkami **chcę** dodawać nowe zadania do listy, **aby** zapisać rzeczy, o których nie chcę zapomnieć.                                     | 1. Strona ma nagłówek „Odhaczone”, pole tekstowe z placeholderem „Co masz do zrobienia?” i przycisk „Dodaj”. 2. Po wpisaniu tekstu i kliknięciu „Dodaj” (lub naciśnięciu Enter w polu) zadanie pojawia się na liście pod spodem, pole tekstowe jest czyszczone i ma fokus. 3. Białe znaki z początku i końca tekstu są obcinane; puste zadanie (lub same spacje) nie jest dodawane i nie powoduje błędu. 4. Nowe zadanie ma stan „niezrobione”, a kolejne zadania pojawiają się na końcu listy. 5. Jeśli projekt nie ma jeszcze szkieletu, ta historyjka go tworzy zgodnie z konwencjami projektu. 6. Nie obejmuje: odhaczania, usuwania, edycji ani zapisu po odświeżeniu strony. | Must   | 3      |
| H2  | **Jako** osoba z codziennymi obowiązkami **chcę** oznaczać zadanie jako zrobione i z powrotem jako niezrobione, **aby** widzieć, co już wykonałem.                         | 1. Przy każdym zadaniu jest checkbox; kliknięcie go oznacza zadanie jako zrobione, a jego tekst staje się przekreślony i szary. 2. Ponowne kliknięcie przywraca stan niezrobione i usuwa przekreślenie. 3. Zmiana dotyczy wyłącznie klikniętego zadania, a kolejność zadań na liście się nie zmienia. 4. Nie obejmuje: zapisu po odświeżeniu strony ani filtrowania.                                                                                                                                                                                                                                                                                                               | Must   | 2      |
| H3  | **Jako** osoba z codziennymi obowiązkami **chcę** usuwać zadania z listy, **aby** pozbyć się zadań nieaktualnych lub dodanych przez pomyłkę.                               | 1. Przy każdym zadaniu jest przycisk „Usuń”; jego kliknięcie od razu (bez okna potwierdzenia) usuwa to zadanie z listy. 2. Pozostałe zadania zachowują treść, stan zrobione/niezrobione i kolejność. 3. Usunięcie ostatniego zadania daje pustą listę bez błędów. 4. Nie obejmuje: usuwania wielu zadań naraz.                                                                                                                                                                                                                                                                                                                                                                     | Must   | 2      |
| H4  | **Jako** osoba z codziennymi obowiązkami **chcę**, żeby moja lista zadań zostawała zapamiętana po odświeżeniu strony, **aby** nie tracić zadań po zamknięciu przeglądarki. | 1. Po każdej zmianie listy (dodanie, zmiana stanu, usunięcie, a także każda późniejsza zmiana) lista jest zapisywana w przeglądarce (localStorage), bez backendu i kont użytkowników. 2. Po odświeżeniu strony wyświetla się ta sama lista, z zachowaną treścią, kolejnością i stanami zrobione/niezrobione. 3. Przy pierwszym uruchomieniu (brak zapisanych danych) lub przy uszkodzonych danych aplikacja pokazuje pustą listę i nie zgłasza błędu w konsoli. 4. Nie obejmuje: synchronizacji między urządzeniami.                                                                                                                                                               | Must   | 3      |
| H5  | **Jako** student planujący naukę **chcę** edytować treść istniejącego zadania, **aby** poprawić literówkę lub doprecyzować zadanie bez usuwania go i dodawania od nowa.    | 1. Przy każdym zadaniu jest przycisk „Edytuj”; po kliknięciu tekst zadania zamienia się w pole edycji z aktualną treścią, a przycisk zmienia się na „Zapisz”. 2. „Zapisz” lub Enter zapisuje nową treść (po obcięciu białych znaków) i wraca do zwykłego widoku, a stan zrobione/niezrobione się nie zmienia. 3. Pusta treść nie jest zapisywana: zadanie zachowuje poprzedni tekst. 4. Jednocześnie edytowane jest co najwyżej jedno zadanie. 5. Zmiana jest zachowana po odświeżeniu strony (jeśli działa już zapis z H4). 6. Nie obejmuje: anulowania edycji klawiszem Esc.                                                                                                     | Should | 3      |
| H6  | **Jako** student planujący naukę **chcę** widzieć licznik zadań, które zostały do zrobienia, **aby** szybko ocenić, ile pracy mi zostało.                                  | 1. Pod listą widać tekst „Do zrobienia: X”, gdzie X to liczba zadań niezrobionych (także „Do zrobienia: 0” przy pustej liście). 2. Licznik aktualizuje się od razu po dodaniu, odhaczeniu, usunięciu i wczytaniu zadań. 3. Nie obejmuje: odmiany słów przez liczby ani osobnego licznika zadań zrobionych.                                                                                                                                                                                                                                                                                                                                                                         | Should | 1      |
| H7  | **Jako** student planujący naukę **chcę** filtrować listę (wszystkie / do zrobienia / zrobione), **aby** skupić się tylko na tym, co mnie teraz interesuje.                | 1. Nad listą są trzy przyciski: „Wszystkie”, „Do zrobienia”, „Zrobione”; domyślnie aktywny jest „Wszystkie”, a aktywny filtr jest wyraźnie wyróżniony. 2. Kliknięcie filtra pokazuje tylko pasujące zadania, bez zmiany ani usuwania pozostałych. 3. Po dodaniu, odhaczeniu lub usunięciu zadania lista nadal respektuje aktywny filtr. 4. Licznik z H6 (jeśli istnieje) nadal liczy wszystkie niezrobione zadania, niezależnie od filtra. 5. Aktywny filtr nie jest zapisywany po odświeżeniu strony (wraca „Wszystkie”).                                                                                                                                                         | Could  | 3      |
| H8  | **Jako** student planujący naukę **chcę** jednym kliknięciem usunąć wszystkie zrobione zadania, **aby** szybko uporządkować listę po zakończonej pracy.                    | 1. Pod listą jest przycisk „Usuń zrobione”; jego kliknięcie usuwa wszystkie zadania zrobione, a niezrobione zostają bez zmian (bez okna potwierdzenia). 2. Gdy na liście nie ma żadnego zadania zrobionego, przycisk jest nieaktywny (disabled). 3. Po usunięciu zmiana jest zachowana po odświeżeniu strony (jeśli działa już zapis z H4).                                                                                                                                                                                                                                                                                                                                        | Could  | 2      |

### Przegląd INVEST (robi zespół sąsiedni)

Recenzent wpisuje numer historyjki przy literze, której ona **nie spełnia**, i jedno zdanie, jak ją poprawić.

| Litera | Znaczenie                                            | Uwagi recenzenta |
| ------ | ---------------------------------------------------- | ---------------- |
| I      | Independent: niezależna od innych                    |                  |
| N      | Negotiable: opisuje potrzebę, nie gotowe rozwiązanie |                  |
| V      | Valuable: daje wartość użytkownikowi                 |                  |
| E      | Estimable: da się ją oszacować                       |                  |
| S      | Small: mieści się w jednym sprincie                  |                  |
| T      | Testable: wiadomo, jak sprawdzić, że działa          |                  |

## Krok 4. Estymacja (Planning Poker)

- Karty: 0, 1, 2, 3, 5, 8, 13, 20, ?, ☕
- Historyjka wzorcowa (2 punkty): H3 – usuwanie zadania (jeden przycisk i jedna prosta operacja na liście).
- Historyjki z największym rozrzutem głosów i co ustaliliście:
  - H4 (zapis w localStorage): głosy od 2 do 5, bo część osób nie znała localStorage. Ustaliliśmy 3 punkty, ponieważ potrzebny jest tylko zapis i odczyt listy oraz podpięcie ich pod zmiany.
  - H5 (edycja zadania): głosy od 3 do 8, bo trzeba obsłużyć tryb edycji w widoku listy. Ustaliliśmy 3 punkty po ograniczeniu zakresu (bez klawisza Esc, edytowane jedno zadanie naraz).

## Krok 5. Plan sprintu 1

**Cel sprintu** (jedno zdanie, co użytkownik będzie mógł zrobić po sprincie): Użytkownik może dodawać zadania do listy, odhaczać je i usuwać, a jego lista zostaje zapamiętana po odświeżeniu strony.

**Ile punktów bierzemy:** 10 (H1 + H2 + H3 + H4)

| Historyjka | Zadania techniczne                                                                                                      | Kto                 |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------- |
| H1         | Założyć szkielet projektu wg konwencji; zrobić formularz dodawania; wyświetlanie listy; przetestować puste zadanie      | Mariusz Smajdor     |
| H2         | Dodać checkbox przy zadaniu; obsłużyć zmianę stanu zrobione/niezrobione; dodać styl przekreślenia                       | Stanisław Grupiński |
| H3         | Dodać przycisk „Usuń” przy zadaniu; obsłużyć usuwanie wybranego zadania                                                 | Michał Nowak        |
| H4         | Zapisywać listę po każdej zmianie; wczytywać ją przy starcie; przetestować odświeżenie strony i brak/uszkodzenie danych | Wiktor Skwarski     |

H1 robimy jako pierwsze (tworzy szkielet), pozostałe historyjki zaczynamy, gdy H1 jest w gałęzi głównej.

**Tablica:** link do GitHub Projects (albo zdjęcie tablicy papierowej): … (wklejcie link po założeniu tablicy)

Kolumny: `Backlog` → `Do zrobienia` → `W toku` → `Przegląd` → `Zrobione`

**Definition of Done** (z karty zespołu, poprawiona):

- Kod jest zgodny z konwencjami projektu i jest w gałęzi głównej repozytorium po przeglądzie (pull request zaakceptowany przez co najmniej jedną inną osobę z zespołu).
- Wszystkie kryteria akceptacji historyjki są sprawdzone ręcznie w przeglądarce.
- Aplikacja uruchamia się bez błędów w konsoli przeglądarki.
- Product Owner zaakceptował historyjkę, a karta na tablicy jest w kolumnie `Zrobione`.
