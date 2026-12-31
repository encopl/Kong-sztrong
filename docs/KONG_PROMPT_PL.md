# Prompt do dalszej pracy nad KONG SZTRONG

Pracuj w repozytorium encopl/Kong-sztrong. Najpierw pobierz aktualny main, przeczytaj KONG_ROADMAP.md, docs/KONG_NETLIFY_API_SETUP.md, .env.example i sprawdź stan frontendu oraz API. Zachowaj istniejące treningi, plany, historię, pomiary, multimedia ćwiczeń, eksport oraz działanie offline. Nie usuwaj danych przy aktualizacji ani wylogowaniu.

## Wygląd i instalacja

Wzorcem jest frontend/public/kong-original.jpeg. Zachowaj koronę, okulary, czerwoną bandanę i słuchawki. Używaj tego samego portretu na ekranie startowym, przy logowaniu, na karcie postępu i dla ostatniej rangi. Wcześniejsze rangi mają pokazywać rozwój od małego Konga. Używaj czerni, czerwieni i złota z czytelnym tekstem w obu motywach. Nie zasłaniaj sterowania treningiem. Sprawdź PNG 180 dla iOS i 192 oraz 512 dla manifestu, ścieżki względne, aktualizację service workera i ponowne wejście bez sieci.

## Prywatna grupa około 10 osób

Wykorzystaj istniejące API Node z trwałym DATA_DIR i kopiami zapasowymi. Preferuj wspólną domenę HTTPS z proxy /api i ścieżkami mediów. Ustaw ORIGIN i RP_ID odpowiednio do docelowej domeny. Nie umieszczaj sekretów w repozytorium ani w VITE_*. Zachowaj aktualną domenę, jeśli działają na niej klucze dostępu.

1. Na istniejącej instancji wskaż właściciela przez ADMIN_UIDS. Na nowej, przed udostępnieniem publicznym, zarejestruj właściciela w odizolowanym środowisku docelowym z FIRST_USER_ADMIN=1. Potem wyłącz tę opcję.
2. Ustaw INVITE_ONLY=1 przed otwarciem dostępu. Przygotuj dziewięć jednorazowych zaproszeń dla pozostałych osób, jeśli właściciel wchodzi do dziesiątki. Nie wysyłaj ich bez zgody. To kontrola przez zaproszenia, bez sztywnego limitu kont.
3. Preferuj klucze dostępu. Przetestuj odzyskiwanie konta i drugie urządzenie. Przed ALLOW_GUEST=0 zapewnij eksport i sprawdzoną migrację lokalnych danych gościa do wybranego profilu. Poinformuj grupę, że administrator może przeglądać historię treningów.
4. Sprawdź odrzucenie rejestracji bez kodu, ponownego użycia zaproszenia i dostępu do danych innego użytkownika. Zweryfikuj synchronizację po powrocie sieci, wylogowanie i zmianę konta na jednym telefonie. Nie aktywuj produkcyjnych kont ani płatnego hostingu bez uzgodnienia z właścicielem.

## Odbiór

W frontend uruchom npm ci, npm test i npm run build. W api uruchom npm ci oraz testy kont i zaproszeń. Sprawdź układ 430 × 932 i mniejszy ekran. Na fizycznym iPhonie sprawdź instalację z Safari, ikonę, start offline i zapis treningu. Podaj SHA, wyniki, znane błędy i oddziel stan GitHub od wdrożenia na serwer. Nie zgłaszaj testu na urządzeniu na podstawie emulacji.
