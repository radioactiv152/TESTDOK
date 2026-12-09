/* =========================================================================
   INF.03 — TRENER NAUKI: treści (lekcje, fiszki, quiz, plan)
   Formatowanie w tekstach: `kod` oraz **pogrubienie**.
   W pytaniach quizu poprawna jest zawsze PIERWSZA odpowiedź (kolejność
   jest losowana przy wyświetlaniu).
========================================================================= */

const MODULES = [
  /* ------------------------------------------------------------------ HTML */
  {
    id: "html", name: "HTML5", icon: "🧱",
    lessons: [
      {
        id: "html-1", t: "Szkielet dokumentu",
        pts: [
          "Każda strona zaczyna się od `<!DOCTYPE html>`, potem `<html lang=\"pl\">`, w środku `<head>` i `<body>`.",
          "W `<head>` są rzeczy niewidoczne: `<meta charset=\"UTF-8\">` (polskie znaki), `<title>` (napis na karcie przeglądarki), `<link>` do pliku CSS.",
          "W `<body>` jest wszystko, co widać na stronie.",
          "**Na egzaminie:** tytuł strony jest prawie zawsze podany w arkuszu — przepisz go co do znaku. Brak `charset` lub `lang` to stracone punkty."
        ],
        play: true,
        code: `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Moja pierwsza strona</title>
  <link rel="stylesheet" href="styl.css">
</head>
<body>
  <h1>Witaj!</h1>
  <p>To jest pierwszy akapit.</p>
</body>
</html>`
      },
      {
        id: "html-2", t: "Tekst, listy, linki, obrazy",
        pts: [
          "Nagłówki `<h1>`–`<h6>` (h1 najważniejszy), akapit `<p>`, nowa linia `<br>`, linia pozioma `<hr>`.",
          "Wyróżnienia: `<strong>` / `<b>` pogrubienie, `<em>` / `<i>` kursywa, `<sub>` indeks dolny, `<sup>` górny.",
          "Listy: `<ul>` punktowana, `<ol>` numerowana, każdy element to `<li>`.",
          "Link: `<a href=\"adres\">tekst</a>`. Nowa karta: `target=\"_blank\"`. Link do e-maila: `href=\"mailto:adres\"`.",
          "Obraz: `<img src=\"plik.jpg\" alt=\"opis\">`. Atrybut `alt` (tekst alternatywny) jest na egzaminie **zawsze wymagany**.",
          "Ścieżka względna: `obraz.jpg` (ten sam folder), `img/obraz.jpg` (podfolder), `../obraz.jpg` (folder wyżej)."
        ],
        play: true,
        code: `<h2>Lista zakupów</h2>
<ol>
  <li>Chleb</li>
  <li><strong>Masło</strong> (ważne!)</li>
</ol>
<ul>
  <li>punkt bez numeru</li>
</ul>
<p>Więcej na <a href="https://www.cke.gov.pl" target="_blank">stronie CKE</a>.</p>
<img src="logo.png" alt="Logo sklepu">`
      },
      {
        id: "html-3", t: "Tabele",
        pts: [
          "`<table>` = tabela, `<tr>` = wiersz, `<th>` = komórka nagłówkowa, `<td>` = zwykła komórka.",
          "Łączenie komórek: `colspan=\"2\"` (w poziomie, przez 2 kolumny), `rowspan=\"2\"` (w pionie, przez 2 wiersze).",
          "Obramowanie robimy w CSS: `border: 1px solid black;` oraz `border-collapse: collapse;` na tabeli.",
          "**Na egzaminie:** wyniki z bazy danych bardzo często wypisuje się w PHP właśnie do tabeli — pętla dokleja kolejne `<tr>`."
        ],
        play: true,
        code: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid gray; padding: 6px; }
</style>
<table>
  <tr><th>Produkt</th><th>Cena</th></tr>
  <tr><td>Kawa</td><td>12 zł</td></tr>
  <tr><td colspan="2">Razem: 12 zł</td></tr>
</table>`
      },
      {
        id: "html-4", t: "Formularze",
        pts: [
          "`<form action=\"plik.php\" method=\"post\">` — `action` mówi dokąd wysłać dane, `method` jak (`post` albo `get`).",
          "Pola: `<input type=\"text\">`, `number`, `password`, `email`, `date`, `checkbox` (wiele opcji), `radio` (jedna z opcji — to samo `name`).",
          "Lista rozwijana: `<select name=\"x\"><option value=\"1\">A</option></select>`. Długi tekst: `<textarea>`.",
          "Przyciski: `<button type=\"submit\">` lub `<input type=\"submit\" value=\"Wyślij\">`, czyszczenie: `type=\"reset\"`.",
          "**Najważniejsze:** atrybut `name` — po nim PHP odczytuje wartość (`$_POST['name']`). `id` służy do CSS/JS i do `<label for=\"id\">`.",
          "Przydatne atrybuty: `placeholder`, `required`, `value`, `checked`, `min`, `max`."
        ],
        play: true,
        code: `<form action="dodaj.php" method="post">
  <label for="imie">Imię:</label>
  <input type="text" id="imie" name="imie" required><br>

  <label for="wiek">Wiek:</label>
  <input type="number" id="wiek" name="wiek" min="1"><br>

  <input type="radio" name="plec" value="k"> Kobieta
  <input type="radio" name="plec" value="m"> Mężczyzna<br>

  <select name="miasto">
    <option value="waw">Warszawa</option>
    <option value="krk">Kraków</option>
  </select><br>

  <button type="submit">Wyślij</button>
  <button type="reset">Wyczyść</button>
</form>`
      },
      {
        id: "html-5", t: "Semantyka i bloki strony",
        pts: [
          "Znaczniki semantyczne: `<header>` nagłówek/baner, `<nav>` menu, `<main>` treść główna, `<section>` sekcja, `<article>` artykuł, `<aside>` panel boczny, `<footer>` stopka.",
          "`<div>` — blok bez znaczenia (do układu), `<span>` — fragment w linii.",
          "Elementy **blokowe** zajmują całą szerokość (`div`, `p`, `h1`, `ul`, `table`). Elementy **liniowe** stoją w tekście (`a`, `span`, `img`, `strong`).",
          "`id` jest unikalne na stronie (jeden element), `class` można nadać wielu elementom.",
          "**Na egzaminie:** arkusz opisuje bloki, np. „baner, panel lewy, panel prawy, stopka”. Rób dokładnie tyle bloków, ile opisano, i nazwij je czytelnie."
        ],
        play: true,
        code: `<style>
  header, footer { background: #37474f; color: white; padding: 10px; }
  #lewy  { float: left; width: 30%; background: #cfd8dc; height: 120px; }
  #prawy { float: left; width: 70%; background: #eceff1; height: 120px; }
  footer { clear: both; }
</style>
<header><h1>Baner</h1></header>
<section id="lewy">Panel lewy</section>
<section id="prawy">Panel prawy</section>
<footer>Stopka</footer>`
      }
    ],
    cards: [
      ["Co robi `<meta charset=\"UTF-8\">`?", "Ustawia kodowanie znaków — dzięki temu poprawnie wyświetlają się polskie litery."],
      ["Do czego służy atrybut `alt` w `<img>`?", "Tekst alternatywny: pokazuje się, gdy obraz się nie wczyta, i czytają go czytniki ekranu."],
      ["Jak otworzyć link w nowej karcie?", "`<a href=\"...\" target=\"_blank\">`"],
      ["`<ul>` a `<ol>` — różnica?", "`<ul>` lista punktowana, `<ol>` lista numerowana. Elementy to `<li>`."],
      ["Znaczniki tabeli", "`<table>` tabela, `<tr>` wiersz, `<th>` komórka nagłówka, `<td>` komórka danych."],
      ["`colspan` a `rowspan`", "`colspan` łączy komórki w poziomie (kolumny), `rowspan` w pionie (wiersze)."],
      ["Po którym atrybucie pola PHP odczytuje dane formularza?", "Po `name`. Np. `name=\"imie\"` → `$_POST['imie']`."],
      ["`method=\"get\"` a `method=\"post\"`", "GET: dane widoczne w adresie URL. POST: dane w treści żądania (niewidoczne w adresie) — do haseł i zapisu danych."],
      ["`checkbox` a `radio`", "`checkbox` — można zaznaczyć wiele. `radio` — tylko jedną opcję z grupy o tym samym `name`."],
      ["`id` a `class`", "`id` — unikalne, jeden element (CSS: `#nazwa`). `class` — wiele elementów (CSS: `.nazwa`)."],
      ["Element blokowy a liniowy", "Blokowy zaczyna się od nowej linii i zajmuje całą szerokość (`div`, `p`). Liniowy stoi w tekście (`span`, `a`, `img`)."],
      ["Gdzie umieszcza się `<title>` i `<link>` do CSS?", "W sekcji `<head>`."],
      ["Znaczniki semantyczne HTML5 — wymień 5", "`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`."]
    ],
    quiz: [
      { q: "Który znacznik definiuje wiersz tabeli?", o: ["<tr>", "<td>", "<th>", "<row>"], e: "tr = table row (wiersz). td to komórka danych, th komórka nagłówkowa." },
      { q: "Do czego służy atrybut alt znacznika img?", o: ["Tekst alternatywny wyświetlany, gdy obraz się nie wczyta", "Ścieżka do pliku obrazu", "Wyrównanie obrazu do tekstu", "Tytuł strony"], e: "alt to tekst alternatywny — na egzaminie praktycznym zawsze wymagany." },
      { q: "Jak sprawić, by odnośnik otworzył się w nowej karcie?", o: ["target=\"_blank\"", "href=\"_blank\"", "rel=\"new\"", "open=\"tab\""], e: "Atrybut target z wartością _blank otwiera link w nowej karcie/oknie." },
      { q: "Który znacznik tworzy listę numerowaną?", o: ["<ol>", "<ul>", "<li>", "<dl>"], e: "ol = ordered list. ul to lista punktowana, li to element listy." },
      { q: "Który atrybut łączy komórki tabeli w poziomie?", o: ["colspan", "rowspan", "merge", "cellspacing"], e: "colspan rozciąga komórkę na kilka kolumn, rowspan na kilka wierszy." },
      { q: "Który atrybut pola formularza staje się kluczem w tablicy $_POST?", o: ["name", "id", "class", "type"], e: "PHP odczytuje pola po atrybucie name." },
      { q: "W której części dokumentu umieszcza się znacznik <title>?", o: ["W <head>", "W <body>", "W <header>", "Przed <!DOCTYPE>"], e: "title, meta i link należą do sekcji head." },
      { q: "Które pole pozwala wybrać dokładnie jedną opcję z kilku?", o: ["input type=\"radio\" z tym samym name", "input type=\"checkbox\"", "input type=\"text\"", "input type=\"range\""], e: "Przyciski radio o tym samym name tworzą grupę — zaznaczona może być tylko jedna." },
      { q: "Który znacznik semantyczny oznacza stopkę strony?", o: ["<footer>", "<bottom>", "<aside>", "<section>"], e: "footer = stopka, aside = panel boczny, section = sekcja." }
    ]
  },

  /* ------------------------------------------------------------------- CSS */
  {
    id: "css", name: "CSS3", icon: "🎨",
    lessons: [
      {
        id: "css-1", t: "Podłączanie stylu i selektory",
        pts: [
          "Trzy sposoby: plik zewnętrzny `<link rel=\"stylesheet\" href=\"styl.css\">` (**tak na egzaminie**), znacznik `<style>` w head, atrybut `style=\"...\"` w znaczniku.",
          "Składnia: `selektor { właściwość: wartość; }`.",
          "Selektory: `p` (znacznik), `.nazwa` (klasa), `#nazwa` (id), `h1, h2` (grupa), `div p` (p gdziekolwiek w div), `div > p` (bezpośrednie dziecko), `*` (wszystko).",
          "Pseudoklasy: `a:hover` (kursor nad elementem), `:first-child`, `:nth-child(2)`, `:visited`.",
          "Gdy reguły się kłócą, wygrywa bardziej szczegółowa: styl w atrybucie > `#id` > `.klasa` > znacznik. Przy remisie wygrywa późniejsza."
        ],
        play: true,
        code: `<style>
  p { color: gray; }
  .wazne { color: red; }
  #pierwszy { font-size: 24px; }
  a:hover { background: yellow; }
</style>
<p id="pierwszy">Akapit z id</p>
<p class="wazne">Akapit z klasą</p>
<p>Zwykły akapit i <a href="#">link — najedź na mnie</a></p>`
      },
      {
        id: "css-2", t: "Kolory, tekst, tło",
        pts: [
          "Kolory: nazwa (`red`), szesnastkowo (`#FF0000`), `rgb(255, 0, 0)`, z przezroczystością `rgba(255, 0, 0, 0.5)`.",
          "`color` — kolor **tekstu**. `background-color` — kolor **tła**.",
          "Czcionka: `font-family: Arial, sans-serif;`, `font-size: 16px;`, `font-weight: bold;`, `font-style: italic;`.",
          "Tekst: `text-align: center | left | right | justify`, `text-decoration: underline | none`, `line-height`, `text-transform: uppercase`.",
          "Tło z obrazu: `background-image: url(tlo.jpg);`, `background-repeat: no-repeat;`, `background-size: cover;`.",
          "Listy: `list-style-type: square | circle | none | upper-roman;`."
        ],
        play: true,
        code: `<style>
  body { font-family: Tahoma, sans-serif; background-color: #FFF3E0; }
  h1 { color: #E65100; text-align: center; }
  p  { font-size: 110%; font-style: italic; }
  ul { list-style-type: square; }
  a  { text-decoration: none; color: teal; }
</style>
<h1>Nagłówek</h1>
<p>Akapit kursywą.</p>
<ul><li>kwadrat</li><li><a href="#">link bez podkreślenia</a></li></ul>`
      },
      {
        id: "css-3", t: "Model pudełkowy",
        pts: [
          "Każdy element to pudełko: **treść** → `padding` (margines wewnętrzny) → `border` (obramowanie) → `margin` (margines zewnętrzny).",
          "Skróty: `margin: 10px;` (wszystkie strony), `margin: 10px 20px;` (góra/dół, lewo/prawo), `margin: 1px 2px 3px 4px;` (góra, prawo, dół, lewo — zgodnie z zegarem).",
          "Obramowanie: `border: 2px solid black;` (grubość, styl, kolor). Style: `solid`, `dashed`, `dotted`, `double`.",
          "Wyśrodkowanie bloku: nadaj `width` i `margin: 0 auto;`.",
          "`box-sizing: border-box;` — szerokość liczy się razem z paddingiem i ramką (bloki nie „rozjeżdżają się”).",
          "Zaokrąglenie: `border-radius: 10px;`. Cień: `box-shadow: 2px 2px 5px gray;`."
        ],
        play: true,
        code: `<style>
  .pudelko {
    width: 200px;
    padding: 20px;              /* wewnętrzny */
    border: 3px dashed navy;
    margin: 30px auto;          /* zewnętrzny + środek */
    border-radius: 12px;
    background: #E3F2FD;
  }
</style>
<div class="pudelko">Treść pudełka</div>`
      },
      {
        id: "css-4", t: "Układ strony: float, display, position",
        pts: [
          "Klasyczny układ egzaminacyjny: bloki obok siebie przez `float: left;` i szerokości w %, które sumują się do 100%.",
          "Element po blokach pływających (zwykle stopka) musi mieć `clear: both;`, inaczej wjedzie pod nie.",
          "`display: block | inline | inline-block | none | flex`. `none` całkowicie ukrywa element.",
          "Flexbox (nowocześniej): na rodzicu `display: flex;`, potem `justify-content` (poziom) i `align-items` (pion).",
          "`position: relative` (przesunięcie względem siebie), `absolute` (względem najbliższego rodzica z position), `fixed` (przyklejony do okna). Do tego `top`, `left`, `z-index`.",
          "Gdy padding psuje szerokości bloków — dodaj `box-sizing: border-box;`."
        ],
        play: true,
        code: `<style>
  * { box-sizing: border-box; }
  header { background: #283593; color: white; height: 60px; padding: 10px; }
  #lewy   { float: left; width: 25%; height: 150px; background: #9FA8DA; }
  #srodek { float: left; width: 50%; height: 150px; background: #C5CAE9; }
  #prawy  { float: left; width: 25%; height: 150px; background: #9FA8DA; }
  footer  { clear: both; background: #283593; color: white; padding: 10px; }
</style>
<header>Baner</header>
<div id="lewy">Lewy 25%</div>
<div id="srodek">Środek 50%</div>
<div id="prawy">Prawy 25%</div>
<footer>Stopka</footer>`
      },
      {
        id: "css-5", t: "Słownik arkusza: polecenie → CSS",
        pts: [
          "Arkusz praktyczny opisuje styl **słowami**. Musisz je przełożyć na właściwości — naucz się tego słownika na pamięć:",
          "„kolor tła” → `background-color` · „kolor czcionki” → `color` · „krój czcionki” → `font-family` · „rozmiar czcionki” → `font-size`.",
          "„marginesy wewnętrzne” → `padding` · „marginesy zewnętrzne” → `margin` · „obramowanie / krawędź” → `border`.",
          "„wyrównanie tekstu do środka” → `text-align: center` · „tekst pochylony” → `font-style: italic` · „pogrubiony” → `font-weight: bold`.",
          "„szerokość / wysokość” → `width` / `height` · „punktor kwadratowy” → `list-style-type: square`.",
          "„po najechaniu kursorem” → selektor `:hover` · „cień” → `box-shadow` / `text-shadow` · „zaokrąglenie rogów” → `border-radius`.",
          "**Zasada:** każda wartość z arkusza (kolor, piksele, procenty) musi być w CSS przepisana dokładnie. Egzaminator sprawdza je punkt po punkcie."
        ],
        code: `/* Arkusz: "Baner: kolor tła #5D4037, biały kolor czcionki,
   wysokość 80px, wyrównanie tekstu do środka" */
header {
  background-color: #5D4037;
  color: white;
  height: 80px;
  text-align: center;
}

/* Arkusz: "Obraz: marginesy zewnętrzne 10px,
   po najechaniu obramowanie 2px linią kropkowaną czerwoną" */
img { margin: 10px; }
img:hover { border: 2px dotted red; }`
      }
    ],
    cards: [
      ["Jak podłączyć zewnętrzny plik CSS?", "`<link rel=\"stylesheet\" href=\"styl.css\">` w sekcji `<head>`."],
      ["Selektor klasy i selektor id", "Klasa: `.nazwa`  ·  id: `#nazwa`"],
      ["`padding` a `margin`", "`padding` — margines **wewnętrzny** (między treścią a ramką). `margin` — **zewnętrzny** (poza ramką)."],
      ["`color` a `background-color`", "`color` to kolor tekstu, `background-color` to kolor tła."],
      ["Kolejność w `margin: 1px 2px 3px 4px;`", "Góra, prawo, dół, lewo (zgodnie z ruchem wskazówek zegara)."],
      ["Jak wyśrodkować tekst? A jak blok?", "Tekst: `text-align: center;`\nBlok: nadaj `width` i `margin: 0 auto;`"],
      ["Po co `clear: both;`?", "Kończy opływanie — element (np. stopka) ustawia się pod blokami z `float`."],
      ["Zapis `border: 2px solid red;` — co oznacza?", "Obramowanie: grubość 2px, linia ciągła, kolor czerwony."],
      ["Co robi `a:hover`?", "Styl stosowany, gdy kursor myszy znajduje się nad odnośnikiem."],
      ["„Krój czcionki” w CSS to…", "`font-family`, np. `font-family: Arial, sans-serif;`"],
      ["`display: none` a `visibility: hidden`", "`display: none` usuwa element z układu. `visibility: hidden` ukrywa, ale zostawia puste miejsce."],
      ["Która reguła wygrywa: `#id`, `.klasa` czy znacznik?", "Najmocniejszy jest `#id`, potem `.klasa`, najsłabszy selektor znacznika. Jeszcze mocniejszy jest atrybut `style`."],
      ["Co robi `box-sizing: border-box;`?", "Szerokość elementu obejmuje padding i ramkę — łatwiej ułożyć bloki obok siebie."]
    ],
    quiz: [
      { q: "Który selektor wskazuje element o id=\"menu\"?", o: ["#menu", ".menu", "menu", "*menu"], e: "# to selektor id, kropka to selektor klasy." },
      { q: "Która właściwość ustawia margines wewnętrzny?", o: ["padding", "margin", "border", "spacing"], e: "padding = wewnętrzny, margin = zewnętrzny." },
      { q: "Która deklaracja wyśrodkuje tekst w bloku?", o: ["text-align: center;", "align: center;", "font-align: middle;", "margin: center;"], e: "Za wyrównanie tekstu odpowiada text-align." },
      { q: "Co oznacza zapis margin: 10px 20px; ?", o: ["Góra i dół 10px, lewo i prawo 20px", "Góra 10px, reszta 20px", "Lewo 10px, prawo 20px", "Wszystkie strony 30px"], e: "Dwie wartości: pierwsza pion (góra/dół), druga poziom (lewo/prawo)." },
      { q: "Jak poprawnie podłączyć zewnętrzny arkusz stylów?", o: ["<link rel=\"stylesheet\" href=\"styl.css\">", "<style src=\"styl.css\">", "<css href=\"styl.css\">", "<script href=\"styl.css\">"], e: "Zewnętrzny CSS podłącza się znacznikiem link w sekcji head." },
      { q: "Która właściwość zmienia kolor tekstu?", o: ["color", "font-color", "text-color", "foreground"], e: "Kolor tekstu to po prostu color." },
      { q: "Bloki mają float: left. Co nadać stopce, żeby była pod nimi?", o: ["clear: both;", "float: none;", "position: bottom;", "display: under;"], e: "clear: both przerywa opływanie z obu stron." },
      { q: "Kiedy działa styl zapisany w selektorze a:hover?", o: ["Gdy kursor jest nad odnośnikiem", "Gdy odnośnik został odwiedzony", "Zawsze, dla każdego odnośnika", "Tylko w trakcie kliknięcia"], e: ":hover = najechanie kursorem, :visited = odwiedzony, :active = w trakcie kliknięcia." },
      { q: "Arkusz każe ustawić „krój czcionki Verdana”. Której właściwości użyjesz?", o: ["font-family", "font-style", "font-weight", "font-variant"], e: "Krój czcionki = font-family." }
    ]
  },

  /* -------------------------------------------------------------------- JS */
  {
    id: "js", name: "JavaScript", icon: "⚡",
    lessons: [
      {
        id: "js-1", t: "Podstawy: zmienne, typy, operatory",
        pts: [
          "Skrypt wstawiamy w `<script>...</script>` albo z pliku: `<script src=\"skrypt.js\"></script>` (najlepiej na końcu body).",
          "Zmienne: `let x = 5;` (można zmieniać), `const PI = 3.14;` (stała), starsze `var`.",
          "Typy: liczba `5`, tekst `\"abc\"`, logiczny `true/false`, tablica `[1, 2]`, obiekt `{a: 1}`, `null`, `undefined`.",
          "Operatory: `+ - * /`, `%` (reszta z dzielenia), `++`, `--`, `+=`.",
          "**Uwaga:** `+` łączy teksty: `\"5\" + 3` daje `\"53\"`. Zamień tekst na liczbę przez `parseInt()`, `parseFloat()` lub `Number()`.",
          "`==` porównuje wartość, `===` wartość **i typ**: `5 == \"5\"` → true, `5 === \"5\"` → false.",
          "Okna: `alert(\"tekst\")`, `prompt(\"pytanie\")`, `confirm(\"na pewno?\")`. Do testów: `console.log(x)`."
        ],
        play: true,
        code: `<p id="out"></p>
<script>
  let a = "5";
  let b = 3;
  let tekst = a + b;             // "53"
  let liczba = parseInt(a) + b;  // 8

  document.getElementById("out").innerHTML =
    "Tekst: " + tekst + "<br>Liczba: " + liczba +
    "<br>5 == '5': " + (5 == "5") +
    "<br>5 === '5': " + (5 === "5");
</script>`
      },
      {
        id: "js-2", t: "Instrukcje sterujące i funkcje",
        pts: [
          "Warunek: `if (x > 0) { ... } else if (x == 0) { ... } else { ... }`.",
          "Operatory logiczne: `&&` (i), `||` (lub), `!` (nie).",
          "Pętle: `for (let i = 0; i < 5; i++) { }`, `while (warunek) { }`, `do { } while (warunek);` (wykona się co najmniej raz).",
          "`switch (x) { case 1: ...; break; default: ... }` — pamiętaj o `break`.",
          "Funkcja: `function suma(a, b) { return a + b; }`, wywołanie: `suma(2, 3)`.",
          "Funkcja strzałkowa: `const suma = (a, b) => a + b;`."
        ],
        play: true,
        code: `<p id="out"></p>
<script>
  function ocena(punkty) {
    if (punkty >= 75) return "zdane";
    else return "niezdane";
  }

  let html = "";
  for (let i = 60; i <= 90; i += 10) {
    html += i + "% → " + ocena(i) + "<br>";
  }
  document.getElementById("out").innerHTML = html;
</script>`
      },
      {
        id: "js-3", t: "Tablice, teksty, liczby",
        pts: [
          "Tablica: `let t = [3, 6, 9];` — indeksy od 0, `t[0]` to 3, `t.length` to 3.",
          "Metody tablic: `push(x)` dodaje na koniec, `pop()` usuwa z końca, `shift()` usuwa z początku, `unshift(x)` dodaje na początek, `indexOf(x)`, `join(\", \")`, `sort()`, `reverse()`.",
          "Przejście po tablicy: `for (let i = 0; i < t.length; i++)` albo `t.forEach(el => ...)`, albo `for (let el of t)`.",
          "Teksty: `s.length`, `s.toUpperCase()`, `s.toLowerCase()`, `s.substring(0, 3)`, `s.indexOf(\"a\")`, `s.split(\" \")`, `s.charAt(0)`.",
          "Liczby: `Math.round()`, `Math.floor()` (w dół), `Math.ceil()` (w górę), `Math.random()` (0–1), `Math.max()`, `Math.pow(2, 3)`.",
          "`x.toFixed(2)` — zaokrąglenie do 2 miejsc (wynik jest tekstem). `isNaN(x)` — sprawdza, czy to „nie-liczba”."
        ],
        play: true,
        code: `<p id="out"></p>
<script>
  let oceny = [5, 3, 4];
  oceny.push(6);                 // [5, 3, 4, 6]

  let suma = 0;
  for (let i = 0; i < oceny.length; i++) {
    suma += oceny[i];
  }
  let srednia = suma / oceny.length;

  document.getElementById("out").innerHTML =
    "Oceny: " + oceny.join(", ") +
    "<br>Średnia: " + srednia.toFixed(2) +
    "<br>Losowa 1-6: " + (Math.floor(Math.random() * 6) + 1);
</script>`
      },
      {
        id: "js-4", t: "DOM i zdarzenia",
        pts: [
          "Znalezienie elementu: `document.getElementById(\"id\")`, `document.querySelector(\".klasa\")`, `document.querySelectorAll(\"p\")`.",
          "Zmiana treści: `el.innerHTML = \"<b>tekst</b>\"` (z HTML) albo `el.textContent = \"tekst\"`.",
          "Wartość pola formularza: `el.value` (**zawsze tekst** — zamień na liczbę!). Pole wyboru: `el.checked`.",
          "Zmiana stylu: `el.style.color = \"red\"`, `el.style.backgroundColor = \"#eee\"` (w JS nazwy bez myślnika, camelCase).",
          "Zmiana atrybutu: `obraz.src = \"inny.jpg\"`. Klasy: `el.classList.add(\"x\")`, `.remove()`, `.toggle()`.",
          "Zdarzenia: w HTML `onclick=\"funkcja()\"` albo w JS `el.addEventListener(\"click\", funkcja)`.",
          "Najczęstsze: `onclick`, `onchange`, `oninput`, `onmouseover`, `onmouseout`, `onsubmit`, `onload`, `onkeyup`."
        ],
        play: true,
        code: `<p id="napis">Kliknij przycisk</p>
<button onclick="zmien()">Zmień kolor</button>
<button id="licz">Licznik: 0</button>

<script>
  function zmien() {
    let p = document.getElementById("napis");
    p.style.color = "crimson";
    p.innerHTML = "Kolor <b>zmieniony</b>!";
  }

  let n = 0;
  document.getElementById("licz").addEventListener("click", function () {
    n++;
    this.textContent = "Licznik: " + n;
  });
</script>`
      },
      {
        id: "js-5", t: "Typowy skrypt egzaminacyjny",
        pts: [
          "Najczęstsze zadanie: **formularz + przycisk + obliczenie + wynik na stronie**. Schemat jest zawsze ten sam:",
          "1. Pobierz wartości pól przez `getElementById(...).value`.",
          "2. Zamień na liczby (`parseInt` / `parseFloat` / `Number`).",
          "3. Policz wynik, często z `if` (np. rabat, różne ceny).",
          "4. Wypisz do elementu przez `innerHTML`.",
          "Drugi typ: zmiana wyglądu po kliknięciu (podmiana obrazu przez `src`, zmiana koloru przez `style`).",
          "**Na egzaminie:** tekst komunikatu przepisz dokładnie z arkusza, a nazwy id nadaj sensowne."
        ],
        play: true,
        code: `<h3>Kalkulator malowania</h3>
Powierzchnia (m²): <input type="number" id="pow"><br>
<input type="checkbox" id="farba"> z farbą (+10 zł/m²)<br>
<button onclick="oblicz()">Oblicz</button>
<p id="wynik"></p>

<script>
  function oblicz() {
    let m2 = parseFloat(document.getElementById("pow").value);
    let zFarba = document.getElementById("farba").checked;

    if (isNaN(m2) || m2 <= 0) {
      document.getElementById("wynik").innerHTML = "Podaj poprawną powierzchnię";
      return;
    }
    let cena = 25;
    if (zFarba) cena += 10;

    let koszt = m2 * cena;
    document.getElementById("wynik").innerHTML =
      "Koszt malowania: " + koszt.toFixed(2) + " zł";
  }
</script>`
      }
    ],
    cards: [
      ["Ile to `\"5\" + 3` w JavaScript?", "`\"53\"` — plus łączy teksty. Żeby dodać: `parseInt(\"5\") + 3` → `8`."],
      ["`==` a `===`", "`==` porównuje tylko wartość (`5 == \"5\"` → true). `===` wartość i typ (`5 === \"5\"` → false)."],
      ["Jak pobrać element o id „wynik”?", "`document.getElementById(\"wynik\")`"],
      ["Jak odczytać to, co użytkownik wpisał w pole input?", "`document.getElementById(\"pole\").value` — wynik jest tekstem."],
      ["`innerHTML` a `textContent`", "`innerHTML` wstawia tekst razem ze znacznikami HTML. `textContent` wstawia sam tekst."],
      ["`let`, `const`, `var`", "`let` — zmienna, `const` — stała (nie można przypisać ponownie), `var` — stary sposób deklaracji."],
      ["Jak podpiąć funkcję pod kliknięcie?", "`<button onclick=\"funkcja()\">` albo `el.addEventListener(\"click\", funkcja)`."],
      ["`push`, `pop`, `shift`, `unshift`", "`push` dodaje na koniec, `pop` usuwa z końca, `shift` usuwa z początku, `unshift` dodaje na początek."],
      ["Jak zmienić kolor tła elementu w JS?", "`el.style.backgroundColor = \"red\";` (camelCase zamiast myślnika)."],
      ["Co zwraca `parseInt(\"12px\")`? A `parseInt(\"abc\")`?", "`12` oraz `NaN` (Not a Number)."],
      ["Jak wylosować liczbę całkowitą od 1 do 6?", "`Math.floor(Math.random() * 6) + 1`"],
      ["`while` a `do...while`", "`while` sprawdza warunek przed wykonaniem. `do...while` wykona się **co najmniej raz**."],
      ["Jak podmienić obrazek po kliknięciu?", "`document.getElementById(\"obraz\").src = \"nowy.jpg\";`"]
    ],
    quiz: [
      { q: "Jaki będzie wynik wyrażenia \"5\" + 3 ?", o: ["\"53\"", "8", "15", "NaN"], e: "Gdy jeden z argumentów + jest tekstem, następuje łączenie tekstów." },
      { q: "Co robi instrukcja?", code: "document.getElementById(\"wynik\").innerHTML = \"OK\";", o: ["Wstawia tekst OK do elementu o id wynik", "Tworzy nowy element o id wynik", "Wyświetla okno z napisem OK", "Zapisuje OK do zmiennej wynik"], e: "getElementById znajduje element, a innerHTML podmienia jego zawartość." },
      { q: "Czym różni się === od == ?", o: ["=== porównuje także typ danych", "=== to przypisanie wartości", "== porównuje typ, === nie", "Niczym, to synonimy"], e: "5 == \"5\" jest prawdą, 5 === \"5\" fałszem." },
      { q: "Jak odczytać wartość wpisaną w <input id=\"a\">?", o: ["document.getElementById(\"a\").value", "document.getElementById(\"a\").innerHTML", "document.getElementById(\"a\").text", "document.a.content"], e: "Pola formularza mają właściwość value." },
      { q: "Co zwróci parseInt(\"12px\") ?", o: ["12", "NaN", "\"12px\"", "0"], e: "parseInt czyta cyfry od początku tekstu i zatrzymuje się na pierwszym znaku, który nie jest cyfrą." },
      { q: "Ile razy wykona się pętla?", code: "for (let i = 0; i < 5; i++) { }", o: ["5", "4", "6", "Nieskończenie wiele"], e: "i przyjmuje wartości 0, 1, 2, 3, 4 — razem 5 obiegów." },
      { q: "Która metoda dodaje element na koniec tablicy?", o: ["push()", "pop()", "shift()", "unshift()"], e: "push — na koniec, unshift — na początek." },
      { q: "Które zdarzenie zachodzi po kliknięciu elementu?", o: ["onclick", "onchange", "onload", "onmouseover"], e: "onchange — zmiana wartości pola, onload — załadowanie, onmouseover — najechanie kursorem." },
      { q: "Jak w JavaScript zmienić kolor tekstu elementu el na czerwony?", o: ["el.style.color = \"red\";", "el.color = \"red\";", "el.css(\"color: red\");", "el.style.font-color = \"red\";"], e: "Style zmienia się przez właściwość style; kolor tekstu to color." }
    ]
  },

  /* ------------------------------------------------------------------- SQL */
  {
    id: "sql", name: "XAMPP / SQL", icon: "🗄️",
    lessons: [
      {
        id: "sql-1", t: "XAMPP i phpMyAdmin krok po kroku",
        pts: [
          "XAMPP = pakiet: **A**pache (serwer WWW), **M**ariaDB/MySQL (baza danych), **P**HP. Uruchom XAMPP Control Panel i kliknij **Start** przy Apache i MySQL.",
          "Pliki strony zapisuj w `C:\\xampp\\htdocs\\` (np. w podfolderze). Otwieraj je przez `http://localhost/folder/plik.php` — **nie** dwuklikiem (wtedy PHP nie działa).",
          "phpMyAdmin: `http://localhost/phpmyadmin`. Domyślny użytkownik to `root`, hasło puste.",
          "Nowa baza: zakładka **Bazy danych** → wpisz nazwę z arkusza → Utwórz.",
          "Import: kliknij bazę → zakładka **Import** → wybierz plik `.sql` → Wykonaj. Eksport: zakładka **Eksport**.",
          "Kwerendy wpisuj w zakładce **SQL**. Każdą działającą kwerendę od razu wklej do pliku `kwerendy.txt` i zrób zrzut ekranu z wynikiem.",
          "Gdy MySQL nie startuje — zwykle port 3306 jest zajęty przez inny serwer; na egzaminie zgłoś to od razu przewodniczącemu."
        ],
        code: `-- To samo, co klikanie w phpMyAdmin, można zrobić poleceniami:
CREATE DATABASE sklep;
USE sklep;

CREATE TABLE produkty (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nazwa VARCHAR(50) NOT NULL,
  cena DECIMAL(8, 2),
  kategoria VARCHAR(30)
);`
      },
      {
        id: "sql-2", t: "SELECT — wybieranie danych",
        pts: [
          "Podstawa: `SELECT kolumny FROM tabela WHERE warunek ORDER BY kolumna LIMIT n;` — **kolejność klauzul jest stała**.",
          "`SELECT *` — wszystkie kolumny. Na egzaminie wybieraj **tylko te kolumny, o które prosi arkusz**.",
          "Warunki: `=`, `<>` (różne), `>`, `<=`, `AND`, `OR`, `NOT`, `BETWEEN 10 AND 20`, `IN ('a', 'b')`, `IS NULL`.",
          "Wzorce: `LIKE 'A%'` (zaczyna się na A), `LIKE '%a'` (kończy się na a), `LIKE '%ab%'` (zawiera ab), `_` = dokładnie jeden znak.",
          "Sortowanie: `ORDER BY cena ASC` (rosnąco, domyślnie) / `DESC` (malejąco).",
          "`LIMIT 5` — pierwsze 5 wierszy. `DISTINCT` — bez powtórzeń. Alias: `SELECT cena AS koszt`.",
          "Teksty i daty w apostrofach: `'Kowalski'`, `'2026-01-15'`. Liczby bez."
        ],
        code: `-- Nazwy i ceny produktów z kategorii 'AGD' droższych niż 500 zł,
-- od najdroższego
SELECT nazwa, cena
FROM produkty
WHERE kategoria = 'AGD' AND cena > 500
ORDER BY cena DESC;

-- 3 najtańsze produkty, których nazwa zaczyna się na literę K
SELECT nazwa, cena FROM produkty
WHERE nazwa LIKE 'K%'
ORDER BY cena ASC
LIMIT 3;

-- Jakie kategorie w ogóle występują?
SELECT DISTINCT kategoria FROM produkty;`
      },
      {
        id: "sql-3", t: "Funkcje agregujące i grupowanie",
        pts: [
          "Funkcje: `COUNT(*)` (ile wierszy), `SUM(k)` (suma), `AVG(k)` (średnia), `MIN(k)`, `MAX(k)`.",
          "`GROUP BY kolumna` — liczy osobno dla każdej wartości tej kolumny (np. dla każdej kategorii).",
          "`WHERE` filtruje **wiersze przed** grupowaniem. `HAVING` filtruje **grupy po** grupowaniu (i może używać COUNT, SUM…).",
          "Pełna kolejność: `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT …`.",
          "Dobrą praktyką jest alias: `COUNT(*) AS liczba` — przyda się potem w PHP (`$wiersz['liczba']`)."
        ],
        code: `-- Ile jest wszystkich produktów?
SELECT COUNT(*) FROM produkty;

-- Średnia cena w każdej kategorii
SELECT kategoria, AVG(cena) AS srednia
FROM produkty
GROUP BY kategoria;

-- Kategorie, w których jest więcej niż 5 produktów
SELECT kategoria, COUNT(*) AS liczba
FROM produkty
GROUP BY kategoria
HAVING COUNT(*) > 5;`
      },
      {
        id: "sql-4", t: "Łączenie tabel (JOIN) i klucze",
        pts: [
          "**Klucz główny** (PRIMARY KEY) — unikalny identyfikator wiersza, zwykle `id`. **Klucz obcy** (FOREIGN KEY) — kolumna wskazująca na `id` w innej tabeli, np. `klient_id`.",
          "Łączenie: `FROM a JOIN b ON a.klucz_obcy = b.id`.",
          "`INNER JOIN` (= samo `JOIN`) — tylko pasujące wiersze z obu tabel. `LEFT JOIN` — wszystkie z lewej, a z prawej pasujące lub `NULL`.",
          "Gdy kolumna o tej samej nazwie jest w obu tabelach, pisz `tabela.kolumna`. Skróć nazwy aliasami: `FROM zamowienia z JOIN klienci k`.",
          "Starszy zapis (też poprawny): `FROM a, b WHERE a.b_id = b.id`.",
          "Relacje: **1:N** (jeden klient — wiele zamówień), **N:M** (wymaga tabeli pośredniej), **1:1**.",
          "Podzapytanie: `WHERE cena > (SELECT AVG(cena) FROM produkty)`."
        ],
        code: `-- Tabele: klienci(id, nazwisko)   zamowienia(id, klient_id, kwota, data)

-- Nazwisko klienta i kwota każdego zamówienia
SELECT klienci.nazwisko, zamowienia.kwota
FROM zamowienia
JOIN klienci ON zamowienia.klient_id = klienci.id;

-- To samo z aliasami + warunek + sortowanie
SELECT k.nazwisko, z.kwota, z.data
FROM zamowienia z
JOIN klienci k ON z.klient_id = k.id
WHERE z.kwota > 100
ORDER BY z.data DESC;

-- Suma zamówień każdego klienta
SELECT k.nazwisko, SUM(z.kwota) AS razem
FROM zamowienia z JOIN klienci k ON z.klient_id = k.id
GROUP BY k.nazwisko;`
      },
      {
        id: "sql-5", t: "Zmiana danych, struktury i uprawnień",
        pts: [
          "Dodanie: `INSERT INTO tabela (kol1, kol2) VALUES ('a', 5);`.",
          "Zmiana: `UPDATE tabela SET kol = wartość WHERE warunek;` — **bez WHERE zmienisz wszystkie wiersze!**",
          "Usunięcie wierszy: `DELETE FROM tabela WHERE warunek;`.",
          "Struktura: `CREATE TABLE`, `ALTER TABLE t ADD kolumna TYP;`, `ALTER TABLE t DROP COLUMN k;`, `ALTER TABLE t MODIFY k NOWY_TYP;`, `DROP TABLE t;`.",
          "Typy: `INT`, `DECIMAL(8,2)` (kwoty), `VARCHAR(50)` (tekst do 50 znaków), `TEXT`, `DATE`, `DATETIME`, `BOOLEAN`/`TINYINT(1)`.",
          "Użytkownicy: `CREATE USER 'jan'@'localhost' IDENTIFIED BY 'haslo';`, `GRANT SELECT, INSERT ON baza.* TO 'jan'@'localhost';`, `REVOKE … FROM …`, `DROP USER`.",
          "Podział SQL (pytania testowe!): **DDL** — CREATE, ALTER, DROP · **DML** — INSERT, UPDATE, DELETE · **DQL** — SELECT · **DCL** — GRANT, REVOKE."
        ],
        code: `INSERT INTO produkty (nazwa, cena, kategoria)
VALUES ('Czajnik', 89.99, 'AGD');

UPDATE produkty SET cena = cena * 0.9 WHERE kategoria = 'AGD';

DELETE FROM produkty WHERE id = 7;

ALTER TABLE produkty ADD opis TEXT;
ALTER TABLE produkty DROP COLUMN opis;

CREATE USER 'sprzedawca'@'localhost' IDENTIFIED BY 'Tajne123';
GRANT SELECT, UPDATE ON sklep.produkty TO 'sprzedawca'@'localhost';`
      }
    ],
    cards: [
      ["Kolejność klauzul w zapytaniu SELECT", "`SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT`"],
      ["`WHERE` a `HAVING`", "`WHERE` filtruje wiersze przed grupowaniem. `HAVING` filtruje grupy po `GROUP BY` i może używać funkcji agregujących."],
      ["Co znaczy `LIKE 'A%'`, `'%a'`, `'_a%'`?", "Zaczyna się na A · kończy się na a · druga litera to a.\n`%` = dowolny ciąg znaków, `_` = dokładnie jeden znak."],
      ["5 funkcji agregujących", "`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`"],
      ["`INNER JOIN` a `LEFT JOIN`", "`INNER` — tylko wiersze pasujące w obu tabelach. `LEFT` — wszystkie z lewej tabeli, braki z prawej uzupełnia `NULL`."],
      ["Klucz główny a klucz obcy", "Główny (PRIMARY KEY) jednoznacznie identyfikuje wiersz. Obcy (FOREIGN KEY) wskazuje klucz główny innej tabeli."],
      ["Składnia UPDATE", "`UPDATE tabela SET kolumna = wartość WHERE warunek;`"],
      ["Składnia INSERT", "`INSERT INTO tabela (kol1, kol2) VALUES (w1, w2);`"],
      ["`DELETE`, `DROP`, `TRUNCATE` — różnice", "`DELETE` usuwa wiersze (można z WHERE). `TRUNCATE` czyści całą tabelę. `DROP` usuwa tabelę razem ze strukturą."],
      ["DDL, DML, DCL, DQL — co do czego?", "DDL: CREATE, ALTER, DROP · DML: INSERT, UPDATE, DELETE · DCL: GRANT, REVOKE · DQL: SELECT"],
      ["Jak dodać kolumnę do istniejącej tabeli?", "`ALTER TABLE tabela ADD kolumna TYP;`"],
      ["Gdzie w XAMPP zapisuje się pliki strony i jak się je otwiera?", "W folderze `C:\\xampp\\htdocs`, w przeglądarce przez `http://localhost/...`"],
      ["Adres phpMyAdmin, domyślny login i hasło", "`http://localhost/phpmyadmin`, użytkownik `root`, hasło puste."],
      ["Sortowanie malejąco po cenie", "`ORDER BY cena DESC` (rosnąco: `ASC`, domyślne)."],
      ["Jak nadać użytkownikowi prawo odczytu tabel bazy `sklep`?", "`GRANT SELECT ON sklep.* TO 'user'@'localhost';`"]
    ],
    quiz: [
      { q: "Którą klauzulą filtruje się grupy utworzone przez GROUP BY?", o: ["HAVING", "WHERE", "ORDER BY", "LIMIT"], e: "WHERE działa na pojedynczych wierszach przed grupowaniem, HAVING na grupach." },
      { q: "Jakie wiersze zwróci warunek?", code: "WHERE nazwisko LIKE 'Kow%'", o: ["Nazwiska zaczynające się od Kow", "Nazwiska kończące się na Kow", "Tylko nazwisko równe Kow%", "Nazwiska niezawierające Kow"], e: "% zastępuje dowolny ciąg znaków (także pusty)." },
      { q: "Które polecenie zmieni cenę produktu o id 3?", o: ["UPDATE produkty SET cena = 10 WHERE id = 3;", "ALTER produkty SET cena = 10 WHERE id = 3;", "INSERT INTO produkty cena = 10 WHERE id = 3;", "MODIFY produkty cena = 10 WHERE id = 3;"], e: "Istniejące dane modyfikuje UPDATE … SET … WHERE." },
      { q: "Jak posortować wyniki od najwyższej ceny?", o: ["ORDER BY cena DESC", "ORDER BY cena ASC", "SORT BY cena DOWN", "GROUP BY cena DESC"], e: "DESC = malejąco, ASC = rosnąco." },
      { q: "Co zwraca funkcja COUNT(*) ?", o: ["Liczbę wierszy", "Sumę wartości", "Największą wartość", "Liczbę kolumn"], e: "COUNT zlicza wiersze; sumę liczy SUM." },
      { q: "Które polecenie usunie tabelę razem z jej strukturą?", o: ["DROP TABLE klienci;", "DELETE FROM klienci;", "REMOVE TABLE klienci;", "CLEAR klienci;"], e: "DELETE usuwa tylko wiersze, DROP TABLE całą tabelę." },
      { q: "Jak dodać kolumnę telefon do tabeli klienci?", o: ["ALTER TABLE klienci ADD telefon VARCHAR(15);", "UPDATE klienci ADD telefon VARCHAR(15);", "INSERT INTO klienci COLUMN telefon;", "CREATE COLUMN telefon IN klienci;"], e: "Strukturę istniejącej tabeli zmienia ALTER TABLE." },
      { q: "W którym folderze XAMPP umieszcza się pliki strony?", o: ["htdocs", "mysql", "www-data", "phpMyAdmin"], e: "Apache w XAMPP serwuje pliki z folderu htdocs." },
      { q: "Do której grupy poleceń SQL należy GRANT?", o: ["DCL", "DDL", "DML", "DQL"], e: "DCL (Data Control Language) to uprawnienia: GRANT i REVOKE." },
      { q: "Co zwróci LEFT JOIN dla wiersza lewej tabeli bez dopasowania w prawej?", o: ["Wiersz z wartościami NULL w kolumnach prawej tabeli", "Nic — wiersz zostanie pominięty", "Błąd zapytania", "Wiersz powtórzony dwa razy"], e: "LEFT JOIN zachowuje wszystkie wiersze lewej tabeli." }
    ]
  },

  /* ------------------------------------------------------------------- PHP */
  {
    id: "php", name: "PHP", icon: "🐘",
    lessons: [
      {
        id: "php-1", t: "Podstawy PHP",
        pts: [
          "PHP działa **na serwerze** — plik musi mieć rozszerzenie `.php`, leżeć w `htdocs` i być otwarty przez `http://localhost/...`.",
          "Kod piszemy między `<?php` a `?>`. Poza tymi znacznikami plik to zwykły HTML.",
          "Wypisywanie: `echo \"tekst\";`. Każda instrukcja kończy się średnikiem.",
          "Zmienne zaczynają się od `$`: `$imie = \"Ola\";`. Nie deklaruje się typu.",
          "Łączenie tekstów **kropką**: `echo \"Witaj \" . $imie;` (w JS był plus!).",
          "W cudzysłowie `\"...\"` zmienne są podstawiane: `\"Witaj $imie\"`. W apostrofach `'...'` nie — wypisze się dosłownie `$imie`.",
          "Komentarze: `// linia`, `# linia`, `/* blok */`."
        ],
        code: `<!DOCTYPE html>
<html lang="pl">
<head><meta charset="UTF-8"><title>Test PHP</title></head>
<body>
  <h1>Strona z PHP</h1>
  <?php
    $imie = "Ola";
    $wiek = 17;
    echo "<p>Witaj $imie!</p>";
    echo '<p>Za rok będziesz mieć ' . ($wiek + 1) . ' lat.</p>';
    echo "<p>Dzisiaj jest " . date("d.m.Y") . "</p>";
  ?>
</body>
</html>`
      },
      {
        id: "php-2", t: "Warunki, pętle, tablice, funkcje",
        pts: [
          "Składnia `if`, `else`, `for`, `while`, `switch` jest prawie taka sama jak w JavaScript.",
          "Tablica: `$t = [3, 6, 9];` lub `array(3, 6, 9)`. Liczba elementów: `count($t)`.",
          "Tablica asocjacyjna (klucz → wartość): `$osoba = [\"imie\" => \"Jan\", \"wiek\" => 20];`, odczyt `$osoba[\"imie\"]`.",
          "Pętla po tablicy: `foreach ($t as $element) { }` albo `foreach ($t as $klucz => $wartosc) { }`.",
          "Funkcja: `function suma($a, $b) { return $a + $b; }`.",
          "Przydatne: `strlen($s)` długość tekstu, `strtoupper()`, `str_replace()`, `substr()`, `round()`, `rand(1, 6)`, `date(\"Y-m-d\")`, `isset($x)`, `empty($x)`."
        ],
        code: `<?php
  $oceny = [5, 3, 4, 6];
  $suma = 0;

  echo "<ul>";
  foreach ($oceny as $o) {
    echo "<li>Ocena: $o</li>";
    $suma += $o;
  }
  echo "</ul>";

  $srednia = $suma / count($oceny);
  if ($srednia >= 4.75) {
    echo "Świadectwo z paskiem";
  } else {
    echo "Średnia: " . round($srednia, 2);
  }

  for ($i = 1; $i <= 3; $i++) {
    echo "<p>Wiersz nr $i</p>";
  }
?>`
      },
      {
        id: "php-3", t: "Formularze, sesje, ciasteczka",
        pts: [
          "Dane z formularza trafiają do tablic: `$_POST['nazwa']` (dla `method=\"post\"`) lub `$_GET['nazwa']` (dla `get` — dane widać w adresie).",
          "Klucz tablicy = atrybut `name` pola formularza.",
          "Zanim użyjesz danych, sprawdź czy formularz wysłano: `if (isset($_POST['imie']))` lub `if (!empty($_POST['imie']))`.",
          "Formularz i skrypt mogą być w jednym pliku — wtedy `action` wskazuje ten sam plik (lub jest puste).",
          "Sesja (dane po stronie serwera): `session_start();` na samym początku pliku, potem `$_SESSION['login'] = 'jan';`. Koniec: `session_destroy();`.",
          "Ciasteczko (dane w przeglądarce): `setcookie(\"nazwa\", \"wartość\", time() + 3600);`, odczyt `$_COOKIE['nazwa']`.",
          "Dane od użytkownika wypisuj przez `htmlspecialchars()` — chroni przed wstrzyknięciem kodu (XSS)."
        ],
        code: `<form method="post" action="">
  Imię: <input type="text" name="imie">
  Wiek: <input type="number" name="wiek">
  <button type="submit">Wyślij</button>
</form>

<?php
  if (!empty($_POST['imie']) && !empty($_POST['wiek'])) {
    $imie = htmlspecialchars($_POST['imie']);
    $wiek = $_POST['wiek'];

    if ($wiek >= 18) {
      echo "<p>$imie jest pełnoletni(a).</p>";
    } else {
      echo "<p>$imie nie ma jeszcze 18 lat.</p>";
    }
  }
?>`
      },
      {
        id: "php-4", t: "PHP + MySQL (mysqli)",
        pts: [
          "To **najważniejsza lekcja do egzaminu praktycznego**. Zawsze te same 4 kroki:",
          "1. Połącz: `$conn = mysqli_connect('localhost', 'root', '', 'nazwa_bazy');` — kolejność: serwer, użytkownik, hasło, baza.",
          "2. Wyślij zapytanie: `$wynik = mysqli_query($conn, \"SELECT ...\");`.",
          "3. Odczytaj wiersze w pętli: `while ($w = mysqli_fetch_assoc($wynik)) { echo $w['kolumna']; }`.",
          "4. Zamknij: `mysqli_close($conn);` — **za brak zamknięcia połączenia tracisz punkt**.",
          "`mysqli_fetch_assoc` → klucze to nazwy kolumn (`$w['nazwa']`). `mysqli_fetch_row` → indeksy liczbowe (`$w[0]`). `mysqli_fetch_array` → jedno i drugie.",
          "`mysqli_num_rows($wynik)` — liczba zwróconych wierszy. Dla INSERT/UPDATE/DELETE wystarczy samo `mysqli_query`."
        ],
        code: `<?php
  // 1. połączenie
  $conn = mysqli_connect('localhost', 'root', '', 'sklep');

  // 2. zapytanie
  $wynik = mysqli_query($conn,
    "SELECT nazwa, cena FROM produkty WHERE cena < 100 ORDER BY cena");

  // 3. wypisanie w tabeli HTML
  echo "<table>";
  echo "<tr><th>Nazwa</th><th>Cena</th></tr>";
  while ($w = mysqli_fetch_assoc($wynik)) {
    echo "<tr><td>" . $w['nazwa'] . "</td><td>" . $w['cena'] . " zł</td></tr>";
  }
  echo "</table>";

  echo "<p>Znaleziono: " . mysqli_num_rows($wynik) . "</p>";

  // 4. zamknięcie
  mysqli_close($conn);
?>`
      },
      {
        id: "php-5", t: "Typowy skrypt egzaminacyjny",
        pts: [
          "Dwa schematy pokrywają większość arkuszy:",
          "**A. Wypisz dane z bazy** — kwerendę przygotowaną wcześniej w phpMyAdmin (kw1–kw4) wklejasz do `mysqli_query` i wypisujesz wynik w liście, tabeli lub akapitach.",
          "**B. Formularz → zapis do bazy** — odczyt `$_POST`, zbudowanie `INSERT`/`UPDATE`/`DELETE`, wykonanie `mysqli_query`.",
          "W tekście zapytania wartości tekstowe muszą być w apostrofach: `VALUES ('$imie', $wiek)`.",
          "Kilka skryptów na jednej stronie? Możesz połączyć się raz na górze i zamknąć połączenie raz na dole.",
          "Biała strona lub błąd? Sprawdź: średniki, zamknięte nawiasy i cudzysłowy, nazwę bazy, nazwy kolumn (dokładnie jak w tabeli), czy plik otwierasz przez `localhost`."
        ],
        code: `<?php
  $conn = mysqli_connect('localhost', 'root', '', 'szkola');

  // B. zapis z formularza
  if (!empty($_POST['imie']) && !empty($_POST['klasa'])) {
    $imie  = $_POST['imie'];
    $klasa = $_POST['klasa'];
    mysqli_query($conn,
      "INSERT INTO uczniowie (imie, klasa) VALUES ('$imie', '$klasa')");
    echo "<p>Dodano ucznia $imie</p>";
  }
?>

<form method="post">
  <input type="text" name="imie" placeholder="Imię">
  <input type="text" name="klasa" placeholder="Klasa">
  <button type="submit">Dodaj</button>
</form>

<ol>
<?php
  // A. wypisanie listy
  $wynik = mysqli_query($conn, "SELECT imie, klasa FROM uczniowie ORDER BY imie");
  while ($w = mysqli_fetch_row($wynik)) {
    echo "<li>$w[0], klasa $w[1]</li>";
  }
  mysqli_close($conn);
?>
</ol>`
      }
    ],
    cards: [
      ["Jak łączy się teksty w PHP?", "Kropką: `\"Witaj \" . $imie`"],
      ["`\"Cena: $x\"` a `'Cena: $x'`", "W cudzysłowie zmienna zostanie podstawiona. W apostrofach wypisze się dosłownie `$x`."],
      ["Jak odczytać pole `<input name=\"email\">` wysłane metodą POST?", "`$_POST['email']`"],
      ["Parametry `mysqli_connect` w kolejności", "`mysqli_connect(serwer, użytkownik, hasło, baza)` — np. `('localhost', 'root', '', 'sklep')`"],
      ["4 kroki pracy z bazą w PHP", "1. `mysqli_connect`\n2. `mysqli_query`\n3. pętla `while` + `mysqli_fetch_assoc/row/array`\n4. `mysqli_close`"],
      ["`fetch_assoc`, `fetch_row`, `fetch_array`", "`assoc` — klucze = nazwy kolumn. `row` — indeksy 0, 1, 2… `array` — oba sposoby naraz."],
      ["Do czego służy `isset()`? A `empty()`?", "`isset($x)` — czy zmienna istnieje i nie jest null. `empty($x)` — czy jest pusta („”, 0, null, brak)."],
      ["Jak uruchomić sesję i zapisać w niej wartość?", "`session_start();` na początku pliku, potem `$_SESSION['klucz'] = wartość;`"],
      ["Jak ustawić ciasteczko na godzinę?", "`setcookie(\"nazwa\", \"wartość\", time() + 3600);`"],
      ["Dlaczego plik .php otwarty dwuklikiem nie działa?", "Bo PHP wykonuje serwer. Plik musi być w `htdocs` i otwarty przez `http://localhost/...`"],
      ["Pętla po tablicy w PHP", "`foreach ($tablica as $element) { ... }`\nlub `foreach ($t as $klucz => $wartosc)`"],
      ["Jak sprawdzić liczbę elementów tablicy i długość tekstu?", "`count($tablica)` oraz `strlen($tekst)`"],
      ["Co robi `mysqli_num_rows($wynik)`?", "Zwraca liczbę wierszy zwróconych przez zapytanie SELECT."],
      ["Sesja a ciasteczko — gdzie są dane?", "Sesja: na serwerze (`$_SESSION`). Ciasteczko: w przeglądarce użytkownika (`$_COOKIE`)."]
    ],
    quiz: [
      { q: "Który operator łączy teksty w PHP?", o: [". (kropka)", "+ (plus)", "& (ampersand)", ", (przecinek)"], e: "W PHP konkatenacja to kropka; plus służy tylko do dodawania liczb." },
      { q: "Jak odczytać wartość pola name=\"imie\" z formularza wysłanego metodą POST?", o: ["$_POST['imie']", "$_GET['imie']", "$POST->imie", "$_FORM['imie']"], e: "Tablica superglobalna $_POST zawiera pola formularza wysłanego metodą post." },
      { q: "Jaka jest poprawna kolejność argumentów mysqli_connect?", o: ["serwer, użytkownik, hasło, baza", "baza, użytkownik, hasło, serwer", "użytkownik, hasło, serwer, baza", "serwer, baza, użytkownik, hasło"], e: "mysqli_connect('localhost', 'root', '', 'baza')." },
      { q: "Co zwraca mysqli_fetch_assoc($wynik)?", o: ["Kolejny wiersz jako tablicę z kluczami będącymi nazwami kolumn", "Wszystkie wiersze naraz", "Liczbę wierszy wyniku", "Kolejny wiersz z indeksami liczbowymi"], e: "fetch_assoc — tablica asocjacyjna; indeksy liczbowe daje fetch_row." },
      { q: "Co wyświetli kod?", code: "$x = 5;\necho 'Wynik: $x';", o: ["Wynik: $x", "Wynik: 5", "Błąd składni", "Wynik:"], e: "W apostrofach zmienne nie są podstawiane." },
      { q: "Jak poprawnie otworzyć w przeglądarce plik C:\\xampp\\htdocs\\sklep\\index.php?", o: ["http://localhost/sklep/index.php", "file:///C:/xampp/htdocs/sklep/index.php", "http://xampp/htdocs/sklep/index.php", "http://localhost/htdocs/sklep/index.php"], e: "Folder htdocs jest katalogiem głównym serwera, więc w adresie się go nie wpisuje." },
      { q: "Którą funkcję trzeba wywołać, zanim użyje się $_SESSION?", o: ["session_start()", "session_open()", "start_session()", "session_create()"], e: "session_start() musi być wywołane przed wysłaniem jakiejkolwiek treści strony." },
      { q: "Która funkcja zamyka połączenie z bazą danych?", o: ["mysqli_close($conn)", "mysqli_end($conn)", "mysqli_exit($conn)", "mysqli_disconnect($conn)"], e: "mysqli_close — na egzaminie praktycznym osobno punktowane." },
      { q: "Jak sprawdzić, czy pole formularza zostało przesłane?", o: ["isset($_POST['pole'])", "exists($_POST['pole'])", "defined($_POST['pole'])", "is_sent('pole')"], e: "isset sprawdza, czy zmienna/klucz istnieje i nie jest null." }
    ]
  }
];

/* =========================================================================
   PLAN NAUKI — etapy (waga = względna długość etapu)
   Typy zadań: lesson (lekcja), cards (fiszki modułu), quiz (quiz modułu ≥75%),
   manual (zadanie do samodzielnego odhaczenia)
========================================================================= */
const STAGES = [
  {
    id: "s1", w: 1, title: "HTML — szkielet każdej strony", mod: "html",
    goal: "Umiem z pamięci napisać kompletną stronę: szkielet, listy, tabelę, formularz i bloki.",
    manual: [
      ["s1a", "Napisz z pamięci (bez podglądania) stronę z banerem, dwiema sekcjami i stopką"],
      ["s1b", "Zrób stronę z tabelą 3×3 i formularzem z 4 różnymi polami"]
    ]
  },
  {
    id: "s2", w: 1.5, title: "CSS — wygląd i układ", mod: "css",
    goal: "Umiem przełożyć opis słowny z arkusza na reguły CSS i ułożyć bloki obok siebie.",
    manual: [
      ["s2a", "Ostyluj stronę z etapu 1 w osobnym pliku styl.css (kolory, czcionki, marginesy)"],
      ["s2b", "Zbuduj układ: baner, 3 kolumny (float), stopka — bez podglądania lekcji"]
    ]
  },
  {
    id: "s3", w: 1.5, title: "JavaScript — interakcja", mod: "js",
    goal: "Umiem pobrać dane z formularza, policzyć wynik i wypisać go na stronie.",
    manual: [
      ["s3a", "Napisz kalkulator (np. BMI lub koszt paliwa) z walidacją pustych pól"],
      ["s3b", "Zrób galerię: kliknięcie miniatury podmienia duży obraz"]
    ]
  },
  {
    id: "s4", w: 1.5, title: "XAMPP i SQL — bazy danych", mod: "sql",
    goal: "Umiem zaimportować bazę i napisać kwerendy: SELECT z warunkiem, grupowanie, JOIN, UPDATE.",
    manual: [
      ["s4a", "Zainstaluj XAMPP, uruchom Apache i MySQL, utwórz bazę i zaimportuj plik .sql"],
      ["s4b", "Na bazie z zadania treningowego (zakładka Egzamin praktyczny) napisz 10 własnych kwerend"]
    ]
  },
  {
    id: "s5", w: 1.5, title: "PHP — strona połączona z bazą", mod: "php",
    goal: "Umiem połączyć stronę z bazą, wypisać dane w tabeli i zapisać dane z formularza.",
    manual: [
      ["s5a", "Napisz stronę PHP wypisującą wynik kwerendy w tabeli HTML"],
      ["s5b", "Dodaj formularz, który zapisuje nowy rekord do bazy (INSERT)"]
    ]
  },
  {
    id: "s6", w: 1.5, title: "Egzamin praktyczny — arkusze na czas",
    goal: "Robię cały arkusz w 150 minut i zdobywam co najmniej 75% punktów.",
    manual: [
      ["s6a", "Zrób zadanie treningowe z zakładki „Egzamin praktyczny” (bez limitu czasu)"],
      ["s6b", "Arkusz praktyczny CKE nr 1 — spokojnie, z notatkami"],
      ["s6c", "Arkusz praktyczny CKE nr 2 — na czas (150 min)"],
      ["s6d", "Arkusz praktyczny CKE nr 3 — na czas, potem sprawdź się z kluczem oceniania"],
      ["s6e", "Arkusz praktyczny CKE nr 4 — na czas, bez żadnych pomocy"]
    ]
  },
  {
    id: "s7", w: 1, title: "Powtórka i testy pisemne",
    goal: "W testach pisemnych regularnie mam ponad 70% (próg zdawalności to 50%).",
    manual: [
      ["s7a", "Symulator testu INF.03 — podejście 1 (tryb nauki)"],
      ["s7b", "Symulator testu INF.03 — podejście 2 (tryb egzaminu, 60 min)"],
      ["s7c", "Rozwiąż 3 testy z prawdziwych arkuszy pisemnych z poprzednich lat"],
      ["s7d", "Powtórz fiszki ze wszystkich działów — aż nic nie zostanie „na dziś”"],
      ["s7e", "Dzień przed egzaminem: tylko lekka powtórka słownika CSS i 4 kroków mysqli, potem sen"]
    ]
  }
];

/* =========================================================================
   EGZAMIN PRAKTYCZNY — procedura, typowe błędy, zadanie treningowe
========================================================================= */
const PRACTICAL_STEPS = [
  ["p1", "0–10 min", "Przeczytaj CAŁY arkusz", "Podkreśl nazwy plików, nazwę bazy, tytuł strony, kolory i wymiary. Większość punktów to zgodność z tymi szczegółami."],
  ["p2", "10–15 min", "Przygotuj folder i pliki", "Utwórz folder o nazwie wskazanej w arkuszu (zwykle numer zdającego / PESEL) i rozpakuj do niego archiwum. Wszystkie wyniki pracy muszą się w nim znaleźć."],
  ["p3", "15–25 min", "XAMPP: baza i import", "Start Apache + MySQL → phpMyAdmin → utwórz bazę o nazwie z arkusza → Import pliku .sql → zrzut ekranu po imporcie (jeśli arkusz tego wymaga)."],
  ["p4", "25–50 min", "4 kwerendy", "Każdą działającą kwerendę wklej do pliku kwerendy.txt i zrób zrzut ekranu z widocznym wynikiem (nazwy kw1, kw2, kw3, kw4 — format podany w arkuszu)."],
  ["p5", "50–60 min", "Grafika", "Jeśli arkusz każe przeskalować lub przyciąć obraz (GIMP / Paint) — zrób to teraz, pilnując proporcji, wymiarów i nazwy pliku."],
  ["p6", "60–85 min", "Struktura HTML", "Plik o nazwie z arkusza, tytuł strony, język, kodowanie, wszystkie bloki, teksty przepisane dokładnie, obrazy z atrybutem alt."],
  ["p7", "85–110 min", "Styl CSS", "Osobny plik CSS, podłączony przez link. Przepisz punkt po punkcie każdy wymóg: kolory, czcionki, szerokości, marginesy."],
  ["p8", "110–135 min", "Skrypt PHP / JavaScript", "Połączenie → zapytanie (skopiuj gotową kwerendę) → pętla z wypisaniem → zamknięcie połączenia. Testuj przez http://localhost."],
  ["p9", "135–150 min", "Kontrola końcowa", "Stopka z numerem zdającego, komplet plików w folderze, poprawne nazwy i rozszerzenia, strona działa w przeglądarce, pliki zapisane."]
];

const PRACTICAL_MISTAKES = [
  "Inna nazwa pliku, bazy lub folderu niż w arkuszu (wielkość liter i rozszerzenie też mają znaczenie).",
  "Brak zrzutów ekranu kwerend albo zrzut bez widocznego wyniku.",
  "Kwerenda zwraca więcej kolumn, niż chce arkusz (np. `SELECT *` zamiast dwóch pól).",
  "Brak `mysqli_close()` na końcu skryptu.",
  "Brak atrybutu `alt` w obrazach albo `lang` / `charset` / `title` w nagłówku strony.",
  "Styl wpisany w HTML zamiast w osobnym pliku CSS.",
  "Tekst na stronie „mniej więcej” taki jak w arkuszu — powinien być identyczny.",
  "Otwieranie strony przez dwuklik zamiast przez `http://localhost/` — PHP się nie wykonuje.",
  "Brak numeru zdającego w stopce lub pliki zapisane poza folderem z wynikami.",
  "Zbyt długie walczenie z jednym punktem — każdy podpunkt jest wart tyle samo, idź dalej i wróć na końcu."
];

const TRAINING_SQL = `CREATE TABLE autorzy (
  id INT PRIMARY KEY AUTO_INCREMENT,
  imie VARCHAR(30),
  nazwisko VARCHAR(40)
);

CREATE TABLE ksiazki (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tytul VARCHAR(80),
  autor_id INT,
  rok INT,
  gatunek VARCHAR(30),
  dostepna TINYINT(1)
);

INSERT INTO autorzy (id, imie, nazwisko) VALUES
(1, 'Henryk', 'Sienkiewicz'),
(2, 'Stanisław', 'Lem'),
(3, 'Bolesław', 'Prus'),
(4, 'Olga', 'Tokarczuk');

INSERT INTO ksiazki (tytul, autor_id, rok, gatunek, dostepna) VALUES
('Quo vadis', 1, 1896, 'historyczna', 1),
('Potop', 1, 1886, 'historyczna', 0),
('Solaris', 2, 1961, 'fantastyka', 1),
('Cyberiada', 2, 1965, 'fantastyka', 1),
('Niezwyciężony', 2, 1964, 'fantastyka', 0),
('Lalka', 3, 1890, 'obyczajowa', 1),
('Faraon', 3, 1897, 'historyczna', 1),
('Bieguni', 4, 2007, 'obyczajowa', 0);`;

const TRAINING_QUERIES = [
  ["Kwerenda 1", "Wybierz tytuły i lata wydania książek wydanych po roku 1950, posortowane rosnąco według roku.",
    "SELECT tytul, rok FROM ksiazki WHERE rok > 1950 ORDER BY rok ASC;"],
  ["Kwerenda 2", "Policz, ile książek jest w każdym gatunku. Wyświetl gatunek i liczbę książek.",
    "SELECT gatunek, COUNT(*) AS liczba FROM ksiazki GROUP BY gatunek;"],
  ["Kwerenda 3", "Wybierz tytuł książki oraz nazwisko jej autora — tylko dla książek dostępnych (dostepna = 1).",
    "SELECT ksiazki.tytul, autorzy.nazwisko\nFROM ksiazki JOIN autorzy ON ksiazki.autor_id = autorzy.id\nWHERE ksiazki.dostepna = 1;"],
  ["Kwerenda 4", "Zmień status książki o tytule „Solaris” na niedostępną.",
    "UPDATE ksiazki SET dostepna = 0 WHERE tytul = 'Solaris';"]
];

const TRAINING_SITE = [
  "Plik `biblioteka.php`, tytuł strony: „Biblioteka szkolna”, język polski, kodowanie UTF-8, styl w pliku `styl.css`.",
  "**Baner:** nagłówek pierwszego stopnia „Biblioteka szkolna — katalog”.",
  "**Panel lewy (40%):** nagłówek drugiego stopnia „Dostępne książki” i lista punktowana wypełniana skryptem PHP wynikiem kwerendy 3 — każdy punkt w formacie „tytuł, nazwisko autora”.",
  "**Panel prawy (60%):** nagłówek drugiego stopnia „Dodaj autora”, formularz (metoda POST) z polami tekstowymi „imie” i „nazwisko” oraz przyciskiem „Dodaj”. Po wysłaniu skrypt dopisuje autora do tabeli `autorzy`. Pod formularzem przycisk „Tryb nocny” — po kliknięciu skrypt JavaScript zmienia tło panelu prawego na #263238 i kolor tekstu na biały.",
  "**Stopka:** tekst „Stronę wykonał: ” i Twój numer.",
  "**CSS:** baner i stopka — kolor tła #00695C, biały tekst, wyrównanie do środka, marginesy wewnętrzne 10px. Panele obok siebie, wysokość 400px, tło #E0F2F1 (lewy) i #B2DFDB (prawy). Cała strona: krój czcionki Verdana. Lista: punktor kwadratowy. Stopka pod panelami.",
  "Skrypt PHP łączy się z bazą `biblioteka` na `localhost` jako `root` bez hasła i na końcu zamyka połączenie."
];

const TRAINING_SOLUTION_PHP = `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Biblioteka szkolna</title>
  <link rel="stylesheet" href="styl.css">
</head>
<body>
<?php $conn = mysqli_connect('localhost', 'root', '', 'biblioteka'); ?>

  <header>
    <h1>Biblioteka szkolna — katalog</h1>
  </header>

  <section id="lewy">
    <h2>Dostępne książki</h2>
    <ul>
    <?php
      $wynik = mysqli_query($conn, "SELECT ksiazki.tytul, autorzy.nazwisko
        FROM ksiazki JOIN autorzy ON ksiazki.autor_id = autorzy.id
        WHERE ksiazki.dostepna = 1");
      while ($w = mysqli_fetch_row($wynik)) {
        echo "<li>$w[0], $w[1]</li>";
      }
    ?>
    </ul>
  </section>

  <section id="prawy">
    <h2>Dodaj autora</h2>
    <form method="post" action="biblioteka.php">
      <input type="text" name="imie">
      <input type="text" name="nazwisko">
      <button type="submit">Dodaj</button>
    </form>
    <?php
      if (!empty($_POST['imie']) && !empty($_POST['nazwisko'])) {
        $imie = $_POST['imie'];
        $nazwisko = $_POST['nazwisko'];
        mysqli_query($conn,
          "INSERT INTO autorzy (imie, nazwisko) VALUES ('$imie', '$nazwisko')");
      }
    ?>
    <button onclick="nocny()">Tryb nocny</button>
  </section>

  <footer>
    <p>Stronę wykonał: 00000000000</p>
  </footer>

  <script>
    function nocny() {
      let p = document.getElementById("prawy");
      p.style.backgroundColor = "#263238";
      p.style.color = "white";
    }
  </script>
<?php mysqli_close($conn); ?>
</body>
</html>`;

const TRAINING_SOLUTION_CSS = `body { font-family: Verdana; }

header, footer {
  background-color: #00695C;
  color: white;
  text-align: center;
  padding: 10px;
}

#lewy {
  float: left;
  width: 40%;
  height: 400px;
  background-color: #E0F2F1;
}

#prawy {
  float: left;
  width: 60%;
  height: 400px;
  background-color: #B2DFDB;
}

footer { clear: both; }

ul { list-style-type: square; }`;

/* =========================================================================
   ZADANIA „ZRÓB SAM” — jedno krótkie ćwiczenie praktyczne do każdej lekcji
========================================================================= */
const LESSON_TASKS = {
  "html-1": "Utwórz plik `index.html` ze szkieletem strony o tytule „Portfolio” i jednym nagłówkiem. Otwórz go w przeglądarce i sprawdź napis na karcie.",
  "html-2": "Dodaj do strony listę numerowaną trzech ulubionych filmów, odnośnik otwierany w nowej karcie i obraz z tekstem alternatywnym.",
  "html-3": "Zbuduj plan lekcji na 3 dni i 4 godziny lekcyjne. Jedną lekcję rozciągnij na dwie godziny za pomocą `rowspan`.",
  "html-4": "Zrób formularz rejestracji: login, hasło, e-mail, data urodzenia, wybór klasy z listy rozwijanej i zgoda (checkbox). Każde pole z `name` i etykietą `label`.",
  "html-5": "Podziel stronę na baner, menu, treść główną, panel boczny i stopkę, używając znaczników semantycznych zamiast samych `div`.",
  "css-1": "Przenieś wszystkie style do pliku `styl.css`. Nadaj jednemu akapitowi klasę, drugiemu id i ostyluj je inaczej. Sprawdź, która reguła wygrywa, gdy element ma jedno i drugie.",
  "css-2": "Ustaw dla całej strony krój Verdana, tło #ECEFF1, nagłówki w kolorze #1A237E wyśrodkowane, a linki bez podkreślenia.",
  "css-3": "Zrób „wizytówkę”: blok szerokości 300px wyśrodkowany na stronie, z marginesem wewnętrznym 20px, ramką 2px i zaokrąglonymi rogami.",
  "css-4": "Ułóż stronę: baner 100%, panel lewy 30%, panel prawy 70%, stopka pod spodem. Zmniejsz okno przeglądarki i sprawdź, czy układ się nie rozpada.",
  "css-5": "Zapisz jako CSS: „Stopka: kolor tła #263238, biały kolor czcionki, marginesy wewnętrzne 15px, tekst wyrównany do prawej, rozmiar czcionki 80%”.",
  "js-1": "Zadeklaruj dwie zmienne z liczbami i wypisz na stronie ich sumę, różnicę, iloczyn i resztę z dzielenia.",
  "js-2": "Napisz funkcję `silnia(n)` z pętlą `for` i wypisz wyniki dla liczb od 1 do 6.",
  "js-3": "Utwórz tablicę 5 imion. Wypisz je jako listę `<ul>`, a pod spodem podaj najdłuższe imię i liczbę wszystkich liter.",
  "js-4": "Zrób przycisk „Ukryj / pokaż”, który po kliknięciu chowa i przywraca akapit, oraz pole tekstowe, którego treść pojawia się na żywo w nagłówku.",
  "js-5": "Napisz kalkulator kosztu przejazdu: dystans w km, spalanie na 100 km i cena paliwa. Wynik zaokrąglij do 2 miejsc. Puste pola mają dać komunikat zamiast `NaN`.",
  "sql-1": "Utwórz w phpMyAdmin bazę `biblioteka` i zaimportuj do niej plik z zakładki „Egzamin praktyczny”. Zrób zrzut ekranu z widocznymi tabelami.",
  "sql-2": "Na bazie `biblioteka`: (1) tytuły książek z gatunku „fantastyka”, (2) książki wydane w XIX wieku od najstarszej, (3) tytuły zaczynające się na literę P.",
  "sql-3": "Na bazie `biblioteka`: (1) liczba wszystkich książek, (2) najstarszy i najnowszy rok wydania, (3) liczba dostępnych książek w każdym gatunku.",
  "sql-4": "Na bazie `biblioteka`: (1) imię i nazwisko autora przy każdym tytule, (2) liczba książek każdego autora (nazwisko, liczba), (3) tytuły książek Lema.",
  "sql-5": "Na bazie `biblioteka`: dodaj własnego autora i jego książkę, zmień jej rok wydania, dodaj do tabeli `ksiazki` kolumnę `strony` typu INT, na koniec usuń dodaną książkę.",
  "php-1": "Zapisz przykład jako `htdocs/test/index.php` i otwórz przez `http://localhost/test/`. Dopisz zmienną z nazwą szkoły i wypisz ją w nagłówku `<h2>`.",
  "php-2": "Utwórz tablicę asocjacyjną produkt → cena (4 pozycje). Wypisz ją pętlą `foreach` jako tabelę HTML i policz sumę cen.",
  "php-3": "Zrób formularz z dwiema liczbami i listą rozwijaną działań (+, −, ×, ÷). Po wysłaniu PHP wypisuje wynik; dzielenie przez zero daje komunikat.",
  "php-4": "Wypisz w PHP wszystkie książki z bazy `biblioteka` jako tabelę: tytuł, rok, gatunek. Pod tabelą podaj liczbę wierszy. Zamknij połączenie.",
  "php-5": "Dodaj do strony z poprzedniej lekcji formularz dopisujący nową książkę (tytuł, rok, gatunek). Po wysłaniu nowa książka ma od razu być widoczna w tabeli."
};

/* =========================================================================
   UZUPEŁNIJ KOD — wpisywanie brakującego fragmentu z pamięci
   q: polecenie, code: kod z luką ___, a: akceptowane odpowiedzi (pierwsza wzorcowa)
========================================================================= */
const DRILLS = {
  html: [
    { q: "Odnośnik ma się otwierać w nowej karcie.", code: "<a href=\"strona.html\" ___=\"_blank\">Link</a>", a: ["target"] },
    { q: "Dodaj tekst alternatywny obrazu.", code: "<img src=\"kot.jpg\" ___=\"Kot na kanapie\">", a: ["alt"] },
    { q: "Komórka ma zajmować dwie kolumny.", code: "<td ___=\"2\">Razem</td>", a: ["colspan"] },
    { q: "Formularz ma wysyłać dane metodą POST.", code: "<form action=\"zapisz.php\" ___=\"post\">", a: ["method"] },
    { q: "Ustaw kodowanie znaków strony.", code: "<meta ___=\"UTF-8\">", a: ["charset"] },
    { q: "Pole wyboru jednej opcji z kilku.", code: "<input type=\"___\" name=\"plec\" value=\"k\">", a: ["radio"] },
    { q: "Znacznik listy numerowanej (sama nazwa).", code: "<___>\n  <li>Pierwszy</li>\n</___>", a: ["ol"] },
    { q: "Podłącz zewnętrzny arkusz stylów.", code: "<link ___=\"stylesheet\" href=\"styl.css\">", a: ["rel"] }
  ],
  css: [
    { q: "Margines wewnętrzny 10px.", code: "div { ___: 10px; }", a: ["padding"] },
    { q: "Wyśrodkuj tekst nagłówka.", code: "h1 { ___: center; }", a: ["text-align"] },
    { q: "Ustaw kolor tła strony.", code: "body { ___: #EEEEEE; }", a: ["background-color", "background"] },
    { q: "Stopka ma się znaleźć pod blokami z float (cała deklaracja).", code: "footer { ___; }", a: ["clear: both"] },
    { q: "Ustaw krój czcionki.", code: "p { ___: Arial; }", a: ["font-family"] },
    { q: "Selektor elementu o id „baner”.", code: "___ { height: 80px; }", a: ["#baner"] },
    { q: "Obramowanie: 1px, linia ciągła, czarna.", code: "table { border: ___; }", a: ["1px solid black", "1px solid #000", "1px solid #000000"] },
    { q: "Selektor odnośnika, nad którym jest kursor.", code: "___ { color: red; }", a: ["a:hover"] }
  ],
  js: [
    { q: "Pobierz element o id „wynik”.", code: "let el = document.___(\"wynik\");", a: ["getElementById"] },
    { q: "Odczytaj tekst wpisany w pole formularza.", code: "let x = document.getElementById(\"pole\").___;", a: ["value"] },
    { q: "Wstaw do elementu tekst ze znacznikami HTML.", code: "el.___ = \"<b>Gotowe</b>\";", a: ["innerHTML"] },
    { q: "Zamień tekst na liczbę całkowitą.", code: "let n = ___(\"42\");", a: ["parseInt", "Number", "parseFloat"] },
    { q: "Wywołaj funkcję po kliknięciu przycisku.", code: "<button ___=\"licz()\">Oblicz</button>", a: ["onclick"] },
    { q: "Zmień kolor tła elementu.", code: "el.style.___ = \"red\";", a: ["backgroundColor", "background"] },
    { q: "Dodaj liczbę na koniec tablicy.", code: "tab.___(5);", a: ["push"] },
    { q: "Pętla ma przejść po wszystkich elementach tablicy (operator).", code: "for (let i = 0; i ___ tab.length; i++) { }", a: ["<"] }
  ],
  sql: [
    { q: "Tylko produkty droższe niż 100.", code: "SELECT nazwa FROM produkty ___ cena > 100;", a: ["WHERE"] },
    { q: "Posortuj od najdroższego.", code: "SELECT * FROM produkty ___ cena DESC;", a: ["ORDER BY"] },
    { q: "Policz produkty osobno w każdej kategorii.", code: "SELECT kategoria, COUNT(*) FROM produkty ___ kategoria;", a: ["GROUP BY"] },
    { q: "Zostaw tylko kategorie mające ponad 5 produktów.", code: "SELECT kategoria, COUNT(*) FROM produkty\nGROUP BY kategoria ___ COUNT(*) > 5;", a: ["HAVING"] },
    { q: "Nazwiska zaczynające się na K.", code: "SELECT * FROM klienci WHERE nazwisko ___ 'K%';", a: ["LIKE"] },
    { q: "Zmień cenę produktu o id 3.", code: "___ produkty SET cena = 10 WHERE id = 3;", a: ["UPDATE"] },
    { q: "Połącz zamówienia z klientami.", code: "SELECT * FROM zamowienia JOIN klienci\n___ zamowienia.klient_id = klienci.id;", a: ["ON"] },
    { q: "Dodaj kolumnę do istniejącej tabeli.", code: "___ klienci ADD telefon VARCHAR(15);", a: ["ALTER TABLE"] },
    { q: "Dodaj nowy rekord.", code: "INSERT INTO autorzy (imie) ___ ('Jan');", a: ["VALUES"] },
    { q: "Napisz CAŁĄ kwerendę: wszystkie kolumny z tabeli ksiazki, dla których rok jest większy niż 1950.", code: "___", a: ["SELECT * FROM ksiazki WHERE rok > 1950"] }
  ],
  php: [
    { q: "Połącz się z bazą danych.", code: "$conn = ___('localhost', 'root', '', 'sklep');", a: ["mysqli_connect"] },
    { q: "Wyślij zapytanie do bazy.", code: "$wynik = ___($conn, \"SELECT * FROM produkty\");", a: ["mysqli_query"] },
    { q: "Pobieraj wiersze z kluczami będącymi nazwami kolumn.", code: "while ($w = ___($wynik)) {\n  echo $w['nazwa'];\n}", a: ["mysqli_fetch_assoc", "mysqli_fetch_array"] },
    { q: "Zamknij połączenie z bazą.", code: "___($conn);", a: ["mysqli_close"] },
    { q: "Odczytaj pole „imie” z formularza wysłanego metodą POST.", code: "$imie = ___['imie'];", a: ["$_POST"] },
    { q: "Połącz dwa teksty (operator).", code: "echo \"Witaj \" ___ $imie;", a: ["."] },
    { q: "Sprawdź, czy pole formularza zostało przesłane.", code: "if (___($_POST['imie'])) { }", a: ["isset", "!empty"] },
    { q: "Pętla po wszystkich elementach tablicy.", code: "___ ($oceny as $o) {\n  echo $o;\n}", a: ["foreach"] }
  ]
};

/* =========================================================================
   KONFIGURACJA TRENERA INF.03 (czytana przez trener.js)
========================================================================= */
MODULES.forEach(m => { m.codeLang = { html: "HTML", css: "CSS", js: "HTML + JavaScript", sql: "SQL", php: "PHP" }[m.id]; });
const MOD_NOTES = {
  css: "Przepisz te reguły do własnego pliku styl.css i sprawdź efekt w przeglądarce.",
  sql: "Ten kod działa tylko na serwerze — wpisz go w XAMPP (phpMyAdmin → zakładka SQL).",
  php: "Ten kod działa tylko na serwerze — zapisz go jako plik .php w folderze htdocs i otwórz przez http://localhost/."
};
MODULES.forEach(m => { m.codeNote = MOD_NOTES[m.id] || ""; });

const CONFIG = {
  key: "inf03_nauka_v1",
  badge: "INF.03",
  langs: null,
  links: [
    { href: "INF03.html", text: "📝 Symulator testu" },
    { href: "nauka-inf04.html", text: "INF.04 · Trener" },
    { href: "index.html", text: "INF.04 · Laboratorium" },
    { href: "warsztat-pc.html", text: "🖥️ Warsztat PC" }
  ],
  drillStrict: ["js", "php"],
  timerMin: 150,
  planHint: "Plan rozłoży 7 etapów na dni, które Ci zostały. Bez daty: ok. 10 tygodni po 4–5 godzin tygodniowo.",
  tightHint: "Zostało mniej niż 4 tygodnie — ucz się codziennie i zacznij od SQL + PHP oraz arkuszy praktycznych (tam najłatwiej stracić punkty).",
  rules: [
    ["Kolejność ma znaczenie", "HTML → CSS → JavaScript → SQL → PHP. PHP jest na końcu, bo korzysta z HTML, formularzy i SQL."],
    ["Krótko, ale często", "30–45 minut dziennie przez 5 dni daje więcej niż 4 godziny raz w tygodniu."],
    ["Schemat jednej sesji", "5–10 min fiszki → jedna lekcja → przepisz i zmień przykład własnymi rękami → quiz."],
    ["Pisz kod, nie czytaj", "Egzamin praktyczny (75% do zdania) sprawdza, czy umiesz to zrobić na komputerze, a nie czy pamiętasz teorię."]
  ],
  quizFooter: { h: "Pełny test egzaminacyjny", p: "40 pytań, 60 minut, próg 50% — tak jak na prawdziwej części pisemnej.", href: "INF03.html", btn: "Otwórz symulator testu →" },
  facts: [
    ["Część pisemna (test przy komputerze)", "40 pytań · 60 min", "Jedna poprawna odpowiedź z czterech. Zdajesz od **50%** (20 punktów)."],
    ["Część praktyczna (przy komputerze)", "1 zadanie · 150 min", "Baza danych + strona WWW ze skryptem. Zdajesz od **75%** punktów — to trudniejsza część."]
  ],
  factsNote: "Aby otrzymać certyfikat kwalifikacji, trzeba zdać obie części. Dokładne terminy i zasady swojej sesji sprawdź w komunikacie CKE i w szkole.",
  training: {
    title: "Zadanie treningowe: „Biblioteka szkolna”",
    intro: "Ćwiczenie przygotowane w formacie arkusza praktycznego (to nie jest oficjalny arkusz CKE). Zrób je w XAMPP, a rozwiązania odsłaniaj dopiero po własnej próbie.",
    sections: [
      { h: "1. Baza danych", p: "Utwórz bazę o nazwie `biblioteka`. Poniższy kod zapisz jako plik `biblioteka.sql` i zaimportuj go w phpMyAdmin.",
        items: [{ label: "Pokaż zawartość pliku biblioteka.sql", code: TRAINING_SQL, copy: true }] },
      { h: "2. Kwerendy", p: "Zapisz je w pliku `kwerendy.txt`, a wyniki udokumentuj zrzutami `kw1`–`kw4`.",
        items: TRAINING_QUERIES.map(q => ({ p: "**" + q[0] + ".** " + q[1], label: "Pokaż rozwiązanie", code: q[2] })) },
      { h: "3. Witryna", points: TRAINING_SITE,
        items: [
          { label: "Pokaż przykładowe rozwiązanie: biblioteka.php", code: TRAINING_SOLUTION_PHP, copy: true },
          { label: "Pokaż przykładowe rozwiązanie: styl.css", code: TRAINING_SOLUTION_CSS, copy: true }
        ] }
    ]
  },
  outro: { h: "Co dalej: prawdziwe arkusze", html: "<p>Najlepszym materiałem są arkusze praktyczne INF.03 z poprzednich sesji razem z zasadami oceniania — publikuje je Centralna Komisja Egzaminacyjna (<a href=\"https://cke.gov.pl\" target=\"_blank\" rel=\"noopener\">cke.gov.pl</a>, dział egzaminów zawodowych). Zrób co najmniej 4 na czas i po każdym policz punkty według klucza: to pokaże, czy przekraczasz 75%.</p>" }
};
