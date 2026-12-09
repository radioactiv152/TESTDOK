/* =========================================================================
   INF.04 — TRENER NAUKI: treści (lekcje, fiszki, quiz, plan, konfiguracja)
   Formatowanie w tekstach: `kod` oraz **pogrubienie**.
   Kod aplikacji konsolowej jest w czterech językach: py, cs, java, cpp.
   W pytaniach quizu poprawna jest zawsze PIERWSZA odpowiedź.
========================================================================= */
const CONSOLE_NOTE = "Przepisz kod do swojego środowiska (Visual Studio, IntelliJ, PyCharm, VS Code…), uruchom go i zmień coś samodzielnie. Na egzaminie piszesz w jednym, wybranym przez siebie języku — wybierz go u góry strony.";

/* ------------------------------------------------- PODSTAWY KONSOLI */
const M_KON = {
  id: "kon", name: "Konsola: podstawy", icon: "⌨️", codeNote: CONSOLE_NOTE,
  lessons: [
    {
      id: "kon-1", t: "Wejście, wyjście, zmienne", stdin: "Ola\n17\n",
      pts: [
        "Aplikacja konsolowa to program, który czyta tekst z klawiatury i wypisuje tekst na ekran. To **część I każdego arkusza** INF.04.",
        "Wszystko, co wczytujesz z klawiatury, jest tekstem. Żeby liczyć, zamień tekst na liczbę (`int(...)`, `int.Parse(...)`, `nextInt()`, w C++ robi to `cin >>`).",
        "Typy podstawowe: liczba całkowita (`int`), zmiennoprzecinkowa (`double` / `float`), tekst (`string` / `String` / `str`), logiczny (`bool` / `boolean`), znak (`char`).",
        "Dzielenie dwóch liczb całkowitych w C#, Javie i C++ **obcina część ułamkową** (`17 / 5` daje `3`). W Pythonie `/` daje ułamek, a `//` część całkowitą.",
        "Reszta z dzielenia to `%` — najczęściej używany operator w zadaniach (parzystość, podzielność, cyfry liczby).",
        "**Na egzaminie:** komunikaty dla użytkownika przepisuj dokładnie z arkusza i nadawaj zmiennym znaczące nazwy — to osobno punktowane kryterium."
      ],
      code: {
        py: `imie = input("Podaj imię: ")
wiek = int(input("Podaj wiek: "))

print("Witaj, " + imie + "!")
print("Za rok będziesz mieć", wiek + 1, "lat.")

a = 17
b = 5
print("Iloraz całkowity:", a // b)
print("Reszta z dzielenia:", a % b)`,
        cs: `using System;

class Program
{
    static void Main()
    {
        Console.Write("Podaj imię: ");
        string imie = Console.ReadLine();
        Console.Write("Podaj wiek: ");
        int wiek = int.Parse(Console.ReadLine());

        Console.WriteLine("Witaj, " + imie + "!");
        Console.WriteLine($"Za rok będziesz mieć {wiek + 1} lat.");

        int a = 17;
        int b = 5;
        Console.WriteLine("Iloraz całkowity: " + a / b);
        Console.WriteLine("Reszta z dzielenia: " + a % b);
    }
}`,
        java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Podaj imię: ");
        String imie = sc.nextLine();
        System.out.print("Podaj wiek: ");
        int wiek = sc.nextInt();

        System.out.println("Witaj, " + imie + "!");
        System.out.println("Za rok będziesz mieć " + (wiek + 1) + " lat.");

        int a = 17;
        int b = 5;
        System.out.println("Iloraz całkowity: " + a / b);
        System.out.println("Reszta z dzielenia: " + a % b);
    }
}`,
        cpp: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string imie;
    int wiek;

    cout << "Podaj imię: ";
    getline(cin, imie);
    cout << "Podaj wiek: ";
    cin >> wiek;

    cout << "Witaj, " << imie << "!" << endl;
    cout << "Za rok będziesz mieć " << wiek + 1 << " lat." << endl;

    int a = 17;
    int b = 5;
    cout << "Iloraz całkowity: " << a / b << endl;
    cout << "Reszta z dzielenia: " << a % b << endl;
    return 0;
}`
      }
    },
    {
      id: "kon-2", t: "Warunki i pętle", stdin: "5\n",
      pts: [
        "Warunek: `if` … `else`. Porównania: `==`, `!=`, `<`, `<=`, `>`, `>=`. Łączenie: w C#, Javie, C++ `&&` (i), `||` (lub), `!` (nie); w Pythonie `and`, `or`, `not`.",
        "Pętla `for` — gdy wiadomo, ile razy powtarzać. Pętla `while` — gdy powtarzasz, dopóki warunek jest prawdziwy.",
        "W Pythonie `range(1, n + 1)` daje liczby od 1 do n — **górna granica nie wchodzi** do zakresu.",
        "W C#, Javie i C++ bloki wyznaczają klamry `{ }`. W Pythonie bloki wyznaczają **wcięcia** (4 spacje) i dwukropek.",
        "`break` przerywa pętlę, `continue` przechodzi do następnego obiegu.",
        "**Typowy błąd:** pomyłka o jeden — `<` zamiast `<=` albo start od 1 zamiast od 0. Zawsze sprawdź pierwszy i ostatni obieg pętli."
      ],
      code: {
        py: `n = int(input("Podaj liczbę: "))

if n % 2 == 0:
    print("Liczba", n, "jest parzysta")
else:
    print("Liczba", n, "jest nieparzysta")

suma = 0
for i in range(1, n + 1):
    suma += i
print("Suma liczb od 1 do", n, "wynosi", suma)

i = n
while i > 0:
    print("Odliczanie:", i)
    i -= 1`,
        cs: `using System;

class Program
{
    static void Main()
    {
        Console.Write("Podaj liczbę: ");
        int n = int.Parse(Console.ReadLine());

        if (n % 2 == 0)
        {
            Console.WriteLine("Liczba " + n + " jest parzysta");
        }
        else
        {
            Console.WriteLine("Liczba " + n + " jest nieparzysta");
        }

        int suma = 0;
        for (int i = 1; i <= n; i++)
        {
            suma += i;
        }
        Console.WriteLine("Suma liczb od 1 do " + n + " wynosi " + suma);

        int k = n;
        while (k > 0)
        {
            Console.WriteLine("Odliczanie: " + k);
            k--;
        }
    }
}`,
        java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Podaj liczbę: ");
        int n = sc.nextInt();

        if (n % 2 == 0) {
            System.out.println("Liczba " + n + " jest parzysta");
        } else {
            System.out.println("Liczba " + n + " jest nieparzysta");
        }

        int suma = 0;
        for (int i = 1; i <= n; i++) {
            suma += i;
        }
        System.out.println("Suma liczb od 1 do " + n + " wynosi " + suma);

        int k = n;
        while (k > 0) {
            System.out.println("Odliczanie: " + k);
            k--;
        }
    }
}`,
        cpp: `#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Podaj liczbę: ";
    cin >> n;

    if (n % 2 == 0) {
        cout << "Liczba " << n << " jest parzysta" << endl;
    } else {
        cout << "Liczba " << n << " jest nieparzysta" << endl;
    }

    int suma = 0;
    for (int i = 1; i <= n; i++) {
        suma += i;
    }
    cout << "Suma liczb od 1 do " << n << " wynosi " << suma << endl;

    int k = n;
    while (k > 0) {
        cout << "Odliczanie: " << k << endl;
        k--;
    }
    return 0;
}`
      }
    },
    {
      id: "kon-3", t: "Tablice i listy",
      pts: [
        "Tablica przechowuje wiele wartości tego samego typu. **Indeksy zaczynają się od 0**, więc ostatni element ma indeks `długość - 1`.",
        "Długość: Python `len(t)`, C# `t.Length`, Java `t.length`, C++ — trzeba ją pamiętać w zmiennej (albo użyć `vector` i `size()`).",
        "Tablica ma stały rozmiar. Gdy elementy trzeba dodawać, użyj listy: Python `list` + `append`, C# `List<T>` + `Add`, Java `ArrayList<T>` + `add`, C++ `vector<T>` + `push_back`.",
        "Schemat „przejdź po tablicy i coś policz” (suma, maksimum, licznik) pojawia się w prawie każdym arkuszu.",
        "Szukając maksimum, zacznij od **pierwszego elementu tablicy**, a nie od zera — inaczej program pomyli się dla samych liczb ujemnych.",
        "Wyjście poza zakres tablicy kończy program błędem (w C++ — nieprzewidywalnym zachowaniem). Pilnuj warunku pętli `i < długość`."
      ],
      code: {
        py: `liczby = [7, 2, 9, 4, 5]

print("Liczba elementów:", len(liczby))
print("Pierwszy:", liczby[0], "ostatni:", liczby[len(liczby) - 1])

suma = 0
maks = liczby[0]
for x in liczby:
    suma += x
    if x > maks:
        maks = x
print("Suma:", suma)
print("Największa:", maks)

imiona = []                 # lista, do której można dodawać
imiona.append("Ala")
imiona.append("Olek")
for imie in imiona:
    print("Imię:", imie)`,
        cs: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int[] liczby = { 7, 2, 9, 4, 5 };

        Console.WriteLine("Liczba elementów: " + liczby.Length);
        Console.WriteLine("Pierwszy: " + liczby[0] + " ostatni: " + liczby[liczby.Length - 1]);

        int suma = 0;
        int maks = liczby[0];
        foreach (int x in liczby)
        {
            suma += x;
            if (x > maks)
            {
                maks = x;
            }
        }
        Console.WriteLine("Suma: " + suma);
        Console.WriteLine("Największa: " + maks);

        List<string> imiona = new List<string>();   // lista, do której można dodawać
        imiona.Add("Ala");
        imiona.Add("Olek");
        foreach (string imie in imiona)
        {
            Console.WriteLine("Imię: " + imie);
        }
    }
}`,
        java: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        int[] liczby = { 7, 2, 9, 4, 5 };

        System.out.println("Liczba elementów: " + liczby.length);
        System.out.println("Pierwszy: " + liczby[0] + " ostatni: " + liczby[liczby.length - 1]);

        int suma = 0;
        int maks = liczby[0];
        for (int x : liczby) {
            suma += x;
            if (x > maks) {
                maks = x;
            }
        }
        System.out.println("Suma: " + suma);
        System.out.println("Największa: " + maks);

        ArrayList<String> imiona = new ArrayList<>();   // lista, do której można dodawać
        imiona.add("Ala");
        imiona.add("Olek");
        for (String imie : imiona) {
            System.out.println("Imię: " + imie);
        }
    }
}`,
        cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    const int ROZMIAR = 5;
    int liczby[ROZMIAR] = { 7, 2, 9, 4, 5 };

    cout << "Liczba elementów: " << ROZMIAR << endl;
    cout << "Pierwszy: " << liczby[0] << " ostatni: " << liczby[ROZMIAR - 1] << endl;

    int suma = 0;
    int maks = liczby[0];
    for (int i = 0; i < ROZMIAR; i++) {
        suma += liczby[i];
        if (liczby[i] > maks) {
            maks = liczby[i];
        }
    }
    cout << "Suma: " << suma << endl;
    cout << "Największa: " << maks << endl;

    vector<string> imiona;      // lista, do której można dodawać
    imiona.push_back("Ala");
    imiona.push_back("Olek");
    for (string imie : imiona) {
        cout << "Imię: " << imie << endl;
    }
    return 0;
}`
      }
    },
    {
      id: "kon-4", t: "Funkcje",
      pts: [
        "Funkcja to nazwany fragment kodu: przyjmuje **parametry** i może **zwrócić wynik** przez `return`.",
        "W C#, Javie i C++ przed nazwą podajesz typ wyniku (`int`, `bool`, `void` = nic nie zwraca) i typy parametrów. W Pythonie piszesz `def nazwa(parametry):`.",
        "W C# i Javie funkcje wywoływane z `Main` muszą być `static` (dopóki nie tworzysz obiektów).",
        "W C++ funkcja musi być zdefiniowana **nad** miejscem użycia (albo mieć wcześniej zapowiedź — prototyp).",
        "**Na egzaminie:** arkusz zwykle wymaga, żeby algorytm był w osobnej funkcji lub metodzie o znaczącej nazwie, a program główny tylko ją wywoływał. Cały kod w `main` = stracone punkty.",
        "Funkcja powinna robić jedną rzecz: liczyć **albo** wypisywać. Taką funkcję łatwo potem opisać w dokumentacji i przetestować."
      ],
      code: {
        py: `def czy_pierwsza(n):
    if n < 2:
        return False
    for dzielnik in range(2, n):
        if n % dzielnik == 0:
            return False
    return True


def silnia(n):
    wynik = 1
    for i in range(2, n + 1):
        wynik *= i
    return wynik


for liczba in range(1, 21):
    if czy_pierwsza(liczba):
        print("Liczba pierwsza:", liczba)

print("5! =", silnia(5))`,
        cs: `using System;

class Program
{
    static bool CzyPierwsza(int n)
    {
        if (n < 2)
        {
            return false;
        }
        for (int dzielnik = 2; dzielnik < n; dzielnik++)
        {
            if (n % dzielnik == 0)
            {
                return false;
            }
        }
        return true;
    }

    static int Silnia(int n)
    {
        int wynik = 1;
        for (int i = 2; i <= n; i++)
        {
            wynik *= i;
        }
        return wynik;
    }

    static void Main()
    {
        for (int liczba = 1; liczba <= 20; liczba++)
        {
            if (CzyPierwsza(liczba))
            {
                Console.WriteLine("Liczba pierwsza: " + liczba);
            }
        }
        Console.WriteLine("5! = " + Silnia(5));
    }
}`,
        java: `public class Main {
    static boolean czyPierwsza(int n) {
        if (n < 2) {
            return false;
        }
        for (int dzielnik = 2; dzielnik < n; dzielnik++) {
            if (n % dzielnik == 0) {
                return false;
            }
        }
        return true;
    }

    static int silnia(int n) {
        int wynik = 1;
        for (int i = 2; i <= n; i++) {
            wynik *= i;
        }
        return wynik;
    }

    public static void main(String[] args) {
        for (int liczba = 1; liczba <= 20; liczba++) {
            if (czyPierwsza(liczba)) {
                System.out.println("Liczba pierwsza: " + liczba);
            }
        }
        System.out.println("5! = " + silnia(5));
    }
}`,
        cpp: `#include <iostream>
using namespace std;

bool czyPierwsza(int n) {
    if (n < 2) {
        return false;
    }
    for (int dzielnik = 2; dzielnik < n; dzielnik++) {
        if (n % dzielnik == 0) {
            return false;
        }
    }
    return true;
}

int silnia(int n) {
    int wynik = 1;
    for (int i = 2; i <= n; i++) {
        wynik *= i;
    }
    return wynik;
}

int main() {
    for (int liczba = 1; liczba <= 20; liczba++) {
        if (czyPierwsza(liczba)) {
            cout << "Liczba pierwsza: " << liczba << endl;
        }
    }
    cout << "5! = " << silnia(5) << endl;
    return 0;
}`
      }
    },
    {
      id: "kon-5", t: "Napisy (łańcuchy znaków)", stdin: "Programowanie\n",
      pts: [
        "Napis to ciąg znaków ponumerowanych **od 0** — tak jak tablica. Pierwszy znak to `tekst[0]` (w Javie `tekst.charAt(0)`).",
        "Długość: Python `len(tekst)`, C# `tekst.Length`, Java `tekst.length()`, C++ `tekst.length()`.",
        "Po napisie przechodzi się pętlą znak po znaku — tak rozwiązuje się zadania typu „policz samogłoski”, „policz wystąpienia litery”, „odwróć napis”.",
        "Wielkie i małe litery: Python `upper()` / `lower()`, C# `ToUpper()` / `ToLower()`, Java `toUpperCase()` / `toLowerCase()`, C++ funkcje `toupper` / `tolower` dla pojedynczego znaku.",
        "Sprawdzenie, czy znak należy do zbioru: Python `znak in \"aeiouy\"`, C# i Java `\"aeiouy\".IndexOf(znak) >= 0` / `indexOf`, C++ `find(znak) != string::npos`.",
        "**Java:** napisy porównuj metodą `equals`, nie operatorem `==`.",
        "Zadania na napisach często łączą się z dokumentacją i testami — funkcja „policz samogłoski” ma jasne dane wejściowe i wynik, więc łatwo ją przetestować."
      ],
      code: {
        py: `tekst = input("Podaj słowo: ")

print("Długość:", len(tekst))
print("Pierwsza litera:", tekst[0])
print("Wielkimi literami:", tekst.upper())

samogloski = 0
for znak in tekst.lower():
    if znak in "aeiouy":
        samogloski += 1
print("Liczba samogłosek:", samogloski)

odwrocony = ""
for znak in tekst:
    odwrocony = znak + odwrocony
print("Od końca:", odwrocony)

if tekst == odwrocony:
    print("To jest palindrom")
else:
    print("To nie jest palindrom")`,
        cs: `using System;

class Program
{
    static void Main()
    {
        Console.Write("Podaj słowo: ");
        string tekst = Console.ReadLine();

        Console.WriteLine("Długość: " + tekst.Length);
        Console.WriteLine("Pierwsza litera: " + tekst[0]);
        Console.WriteLine("Wielkimi literami: " + tekst.ToUpper());

        int samogloski = 0;
        foreach (char znak in tekst.ToLower())
        {
            if ("aeiouy".IndexOf(znak) >= 0)
            {
                samogloski++;
            }
        }
        Console.WriteLine("Liczba samogłosek: " + samogloski);

        string odwrocony = "";
        foreach (char znak in tekst)
        {
            odwrocony = znak + odwrocony;
        }
        Console.WriteLine("Od końca: " + odwrocony);

        if (tekst == odwrocony)
        {
            Console.WriteLine("To jest palindrom");
        }
        else
        {
            Console.WriteLine("To nie jest palindrom");
        }
    }
}`,
        java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Podaj słowo: ");
        String tekst = sc.nextLine();

        System.out.println("Długość: " + tekst.length());
        System.out.println("Pierwsza litera: " + tekst.charAt(0));
        System.out.println("Wielkimi literami: " + tekst.toUpperCase());

        int samogloski = 0;
        String male = tekst.toLowerCase();
        for (int i = 0; i < male.length(); i++) {
            if ("aeiouy".indexOf(male.charAt(i)) >= 0) {
                samogloski++;
            }
        }
        System.out.println("Liczba samogłosek: " + samogloski);

        String odwrocony = "";
        for (int i = 0; i < tekst.length(); i++) {
            odwrocony = tekst.charAt(i) + odwrocony;
        }
        System.out.println("Od końca: " + odwrocony);

        if (tekst.equals(odwrocony)) {
            System.out.println("To jest palindrom");
        } else {
            System.out.println("To nie jest palindrom");
        }
    }
}`,
        cpp: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string tekst;
    cout << "Podaj słowo: ";
    cin >> tekst;

    cout << "Długość: " << tekst.length() << endl;
    cout << "Pierwsza litera: " << tekst[0] << endl;

    string wielkie = "";
    for (char znak : tekst) {
        wielkie += (char)toupper(znak);
    }
    cout << "Wielkimi literami: " << wielkie << endl;

    int samogloski = 0;
    string zbior = "aeiouy";
    for (char znak : tekst) {
        if (zbior.find((char)tolower(znak)) != string::npos) {
            samogloski++;
        }
    }
    cout << "Liczba samogłosek: " << samogloski << endl;

    string odwrocony = "";
    for (char znak : tekst) {
        odwrocony = znak + odwrocony;
    }
    cout << "Od końca: " << odwrocony << endl;

    if (tekst == odwrocony) {
        cout << "To jest palindrom" << endl;
    } else {
        cout << "To nie jest palindrom" << endl;
    }
    return 0;
}`
      }
    }
  ],
  cards: [
    ["Od jakiego indeksu zaczyna się tablica i jaki indeks ma ostatni element?", "Od 0. Ostatni element ma indeks `długość - 1`."],
    ["Co robi operator `%`?", "Zwraca resztę z dzielenia. `n % 2 == 0` oznacza liczbę parzystą."],
    ["Kiedy `for`, a kiedy `while`?", "`for` — gdy znasz liczbę powtórzeń. `while` — gdy powtarzasz, dopóki warunek jest spełniony."],
    ["Co oznacza `void`?", "Funkcja nic nie zwraca (C#, Java, C++)."],
    ["Parametr a wartość zwracana", "Parametr to dana wejściowa funkcji (w nawiasach). Wartość zwracana to wynik oddawany przez `return`."],
    ["Dlaczego maksimum zaczynamy szukać od pierwszego elementu, a nie od 0?", "Bo gdy wszystkie liczby są ujemne, zero byłoby błędnym wynikiem."],
    ["`break` a `continue`", "`break` kończy całą pętlę. `continue` pomija resztę bieżącego obiegu i przechodzi do następnego."],
    ["Jak wczytać liczbę całkowitą z klawiatury?", "`int(input())`", "py"],
    ["Jakie liczby daje `range(1, 6)`?", "1, 2, 3, 4, 5 — górna granica nie wchodzi do zakresu.", "py"],
    ["Jak dodać element na koniec listy i sprawdzić jej długość?", "`lista.append(x)` oraz `len(lista)`", "py"],
    ["`/` a `//` w Pythonie", "`/` dzielenie z ułamkiem (`7 / 2` → `3.5`), `//` dzielenie całkowite (`7 // 2` → `3`).", "py"],
    ["Jak wczytać liczbę całkowitą z klawiatury?", "`int.Parse(Console.ReadLine())`", "cs"],
    ["`Console.Write` a `Console.WriteLine`", "`WriteLine` po wypisaniu przechodzi do nowej linii, `Write` zostaje w tej samej.", "cs"],
    ["Długość tablicy i liczba elementów listy w C#", "Tablica: `t.Length`. Lista `List<T>`: `lista.Count`.", "cs"],
    ["Ile to `7 / 2` dla liczb typu `int`?", "`3` — dzielenie liczb całkowitych obcina ułamek. Żeby dostać 3,5, jedna z liczb musi być `double`.", "cs"],
    ["Jak wczytać liczbę całkowitą z klawiatury?", "`Scanner sc = new Scanner(System.in);` a potem `sc.nextInt()`", "java"],
    ["`print` a `println`", "`System.out.println` kończy linię, `System.out.print` nie.", "java"],
    ["Długość tablicy i rozmiar listy w Javie", "Tablica: `t.length` (bez nawiasów). `ArrayList`: `lista.size()`.", "java"],
    ["Jak porównać dwa napisy w Javie?", "`a.equals(b)` — operator `==` porównuje referencje, nie treść.", "java"],
    ["Jak wczytać liczbę i jak wczytać całą linię tekstu?", "`cin >> liczba;` oraz `getline(cin, tekst);`", "cpp"],
    ["Co trzeba dołączyć, żeby używać `cout` i `string`?", "`#include <iostream>` i `#include <string>` oraz `using namespace std;`", "cpp"],
    ["Jak dodać element do `vector` i sprawdzić jego rozmiar?", "`v.push_back(x);` oraz `v.size()`", "cpp"],
    ["Co musi zwracać funkcja `main` w C++?", "Liczbę całkowitą: `int main() { ... return 0; }`", "cpp"]
  ],
  quiz: [
    { q: "Jaki indeks ma ostatni element tablicy o 10 elementach?", o: ["9", "10", "11", "1"], e: "Indeksy liczy się od 0, więc ostatni to długość − 1." },
    { q: "Który warunek sprawdza, czy liczba n jest podzielna przez 3?", o: ["n % 3 == 0", "n / 3 == 0", "n % 3 == 3", "n * 3 == 0"], e: "Reszta z dzielenia równa 0 oznacza podzielność." },
    { q: "Ile razy wykona się pętla for z licznikiem i od 0, dopóki i < 5?", o: ["5", "4", "6", "Nieskończenie wiele"], e: "i przyjmuje wartości 0, 1, 2, 3, 4." },
    { q: "Co się stanie, gdy funkcja typu logicznego nie zwróci wartości w każdej ścieżce?", o: ["To błąd — każda ścieżka funkcji zwracającej wynik powinna kończyć się instrukcją return", "Zwróci zawsze prawdę", "Program ją pominie", "Zwróci 0, co jest poprawne"], e: "W C#, Javie to błąd kompilacji, w C++ niezdefiniowane zachowanie, w Pythonie funkcja zwróci None." },
    { q: "Szukasz największej liczby w tablicy. Od jakiej wartości początkowej zacząć?", o: ["Od pierwszego elementu tablicy", "Od 0", "Od 1", "Od rozmiaru tablicy"], e: "Zero dałoby zły wynik dla tablicy samych liczb ujemnych." },
    { q: "Dlaczego algorytm warto umieścić w osobnej funkcji?", o: ["Bo arkusz tego wymaga, a funkcję łatwo opisać i przetestować", "Bo program działa wtedy szybciej", "Bo inaczej kod się nie skompiluje", "Bo funkcje nie zajmują pamięci"], e: "Podział na funkcje/metody o znaczących nazwach to osobne kryteria oceniania." },
    { q: "Która instrukcja natychmiast kończy działanie pętli?", o: ["break", "continue", "return 0", "stop"], e: "continue tylko pomija resztę bieżącego obiegu." },
    { q: "Wczytana z klawiatury wartość „12” ma być dodana do liczby 3. Co trzeba zrobić najpierw?", o: ["Zamienić tekst na liczbę", "Nic — dodawanie zadziała samo", "Zamienić 3 na tekst", "Dopisać .0 do liczby"], e: "Dane z klawiatury są tekstem; bez konwersji dostaniesz błąd albo sklejenie napisów." }
  ]
};

/* ------------------------------------------------- PROGRAMOWANIE OBIEKTOWE */
const M_OBI = {
  id: "obi", name: "Konsola: klasy i obiekty", icon: "🧩", codeNote: CONSOLE_NOTE,
  lessons: [
    {
      id: "obi-1", t: "Klasa, pola, konstruktor, metody",
      pts: [
        "**Klasa** to przepis (np. `Prostokat`), **obiekt** to konkretny egzemplarz zrobiony według przepisu (prostokąt 3×4).",
        "**Pola** przechowują dane obiektu, **metody** to funkcje działające na tych danych.",
        "**Konstruktor** to specjalna metoda wywoływana przy tworzeniu obiektu — ustawia wartości początkowe pól. W C#, Javie i C++ nazywa się tak jak klasa, w Pythonie `__init__`.",
        "Do własnych pól obiekt odwołuje się przez `this` (C#, Java), `this->` (C++) lub `self` (Python — zawsze pierwszy parametr metody).",
        "Obiekt tworzysz przez `new Klasa(...)` (C#, Java) albo `Klasa(...)` (Python, C++).",
        "**Na egzaminie:** arkusze bardzo często każą napisać klasę z polami, konstruktorem i metodami — program główny ma tylko utworzyć obiekt i wywołać metody."
      ],
      code: {
        py: `class Prostokat:
    def __init__(self, a, b):       # konstruktor
        self.a = a
        self.b = b

    def pole(self):
        return self.a * self.b

    def obwod(self):
        return 2 * (self.a + self.b)


p1 = Prostokat(3, 4)
p2 = Prostokat(5, 5)

print("Pole p1:", p1.pole())
print("Obwód p1:", p1.obwod())
print("Pole p2:", p2.pole())`,
        cs: `using System;

class Prostokat
{
    public int A;
    public int B;

    public Prostokat(int a, int b)      // konstruktor
    {
        A = a;
        B = b;
    }

    public int Pole()
    {
        return A * B;
    }

    public int Obwod()
    {
        return 2 * (A + B);
    }
}

class Program
{
    static void Main()
    {
        Prostokat p1 = new Prostokat(3, 4);
        Prostokat p2 = new Prostokat(5, 5);

        Console.WriteLine("Pole p1: " + p1.Pole());
        Console.WriteLine("Obwód p1: " + p1.Obwod());
        Console.WriteLine("Pole p2: " + p2.Pole());
    }
}`,
        java: `class Prostokat {
    int a;
    int b;

    Prostokat(int a, int b) {       // konstruktor
        this.a = a;
        this.b = b;
    }

    int pole() {
        return a * b;
    }

    int obwod() {
        return 2 * (a + b);
    }
}

public class Main {
    public static void main(String[] args) {
        Prostokat p1 = new Prostokat(3, 4);
        Prostokat p2 = new Prostokat(5, 5);

        System.out.println("Pole p1: " + p1.pole());
        System.out.println("Obwód p1: " + p1.obwod());
        System.out.println("Pole p2: " + p2.pole());
    }
}`,
        cpp: `#include <iostream>
using namespace std;

class Prostokat {
public:
    int a;
    int b;

    Prostokat(int a, int b) {       // konstruktor
        this->a = a;
        this->b = b;
    }

    int pole() {
        return a * b;
    }

    int obwod() {
        return 2 * (a + b);
    }
};

int main() {
    Prostokat p1(3, 4);
    Prostokat p2(5, 5);

    cout << "Pole p1: " << p1.pole() << endl;
    cout << "Obwód p1: " << p1.obwod() << endl;
    cout << "Pole p2: " << p2.pole() << endl;
    return 0;
}`
      }
    },
    {
      id: "obi-2", t: "Hermetyzacja i pola statyczne",
      pts: [
        "**Hermetyzacja:** pola ukrywamy (`private`), a dostęp dajemy przez publiczne metody, które pilnują poprawności danych (np. nie pozwalają wypłacić więcej, niż jest na koncie).",
        "Modyfikatory dostępu: `public` — dostęp zewsząd, `private` — tylko wewnątrz klasy, `protected` — w klasie i klasach pochodnych.",
        "W Pythonie nie ma słowa `private` — pole prywatne oznacza się dwoma podkreśleniami: `self.__saldo`.",
        "**Pole statyczne** (`static`) jest wspólne dla całej klasy, a nie osobne dla każdego obiektu. Typowe użycie: licznik utworzonych obiektów albo nadawanie kolejnych numerów id.",
        "Do pola statycznego odwołujesz się przez nazwę klasy: `Konto.liczbaKont` (w C++ `Konto::liczbaKont`).",
        "**Na egzaminie:** jeśli arkusz mówi „pole prywatne”, „metoda publiczna” albo „pole statyczne” — to są osobne kryteria. Użyj dokładnie takich modyfikatorów."
      ],
      code: {
        py: `class Konto:
    liczba_kont = 0                 # pole statyczne (wspólne dla klasy)

    def __init__(self, wlasciciel):
        self.wlasciciel = wlasciciel
        self.__saldo = 0            # pole prywatne
        Konto.liczba_kont += 1

    def wplac(self, kwota):
        if kwota > 0:
            self.__saldo += kwota

    def wyplac(self, kwota):
        if kwota > 0 and kwota <= self.__saldo:
            self.__saldo -= kwota
            return True
        return False

    def pobierz_saldo(self):
        return self.__saldo


k1 = Konto("Ala")
k2 = Konto("Olek")

k1.wplac(100)
if not k1.wyplac(250):
    print("Brak środków")
k1.wyplac(30)

print("Saldo:", k1.pobierz_saldo())
print("Liczba kont:", Konto.liczba_kont)`,
        cs: `using System;

class Konto
{
    public static int LiczbaKont = 0;   // pole statyczne (wspólne dla klasy)

    public string Wlasciciel;
    private int saldo = 0;              // pole prywatne

    public Konto(string wlasciciel)
    {
        Wlasciciel = wlasciciel;
        LiczbaKont++;
    }

    public void Wplac(int kwota)
    {
        if (kwota > 0)
        {
            saldo += kwota;
        }
    }

    public bool Wyplac(int kwota)
    {
        if (kwota > 0 && kwota <= saldo)
        {
            saldo -= kwota;
            return true;
        }
        return false;
    }

    public int PobierzSaldo()
    {
        return saldo;
    }
}

class Program
{
    static void Main()
    {
        Konto k1 = new Konto("Ala");
        Konto k2 = new Konto("Olek");

        k1.Wplac(100);
        if (!k1.Wyplac(250))
        {
            Console.WriteLine("Brak środków");
        }
        k1.Wyplac(30);

        Console.WriteLine("Saldo: " + k1.PobierzSaldo());
        Console.WriteLine("Liczba kont: " + Konto.LiczbaKont);
    }
}`,
        java: `class Konto {
    static int liczbaKont = 0;      // pole statyczne (wspólne dla klasy)

    public String wlasciciel;
    private int saldo = 0;          // pole prywatne

    public Konto(String wlasciciel) {
        this.wlasciciel = wlasciciel;
        liczbaKont++;
    }

    public void wplac(int kwota) {
        if (kwota > 0) {
            saldo += kwota;
        }
    }

    public boolean wyplac(int kwota) {
        if (kwota > 0 && kwota <= saldo) {
            saldo -= kwota;
            return true;
        }
        return false;
    }

    public int pobierzSaldo() {
        return saldo;
    }
}

public class Main {
    public static void main(String[] args) {
        Konto k1 = new Konto("Ala");
        Konto k2 = new Konto("Olek");

        k1.wplac(100);
        if (!k1.wyplac(250)) {
            System.out.println("Brak środków");
        }
        k1.wyplac(30);

        System.out.println("Saldo: " + k1.pobierzSaldo());
        System.out.println("Liczba kont: " + Konto.liczbaKont);
    }
}`,
        cpp: `#include <iostream>
#include <string>
using namespace std;

class Konto {
private:
    int saldo = 0;                  // pole prywatne

public:
    static int liczbaKont;          // pole statyczne (wspólne dla klasy)
    string wlasciciel;

    Konto(string wlasciciel) {
        this->wlasciciel = wlasciciel;
        liczbaKont++;
    }

    void wplac(int kwota) {
        if (kwota > 0) {
            saldo += kwota;
        }
    }

    bool wyplac(int kwota) {
        if (kwota > 0 && kwota <= saldo) {
            saldo -= kwota;
            return true;
        }
        return false;
    }

    int pobierzSaldo() {
        return saldo;
    }
};

int Konto::liczbaKont = 0;          // pole statyczne trzeba zdefiniować poza klasą

int main() {
    Konto k1("Ala");
    Konto k2("Olek");

    k1.wplac(100);
    if (!k1.wyplac(250)) {
        cout << "Brak środków" << endl;
    }
    k1.wyplac(30);

    cout << "Saldo: " << k1.pobierzSaldo() << endl;
    cout << "Liczba kont: " << Konto::liczbaKont << endl;
    return 0;
}`
      }
    },
    {
      id: "obi-3", t: "Dziedziczenie i polimorfizm",
      pts: [
        "**Dziedziczenie:** klasa pochodna (np. `Pies`) przejmuje pola i metody klasy bazowej (`Zwierze`) i może dodać własne.",
        "Składnia: Python `class Pies(Zwierze)`, C# i C++ `class Pies : Zwierze` (w C++ `: public Zwierze`), Java `class Pies extends Zwierze`.",
        "Konstruktor klasy bazowej wywołujesz przez `super().__init__(...)` (Python), `base(...)` (C#), `super(...)` (Java) albo listę inicjalizacyjną (C++).",
        "**Polimorfizm:** klasa pochodna nadpisuje metodę bazową, a program wywołuje właściwą wersję zależnie od rzeczywistego typu obiektu.",
        "Nadpisywanie: C# `virtual` w bazie + `override` w pochodnej; Java — adnotacja `@Override`; C++ `virtual` w bazie i praca przez wskaźnik lub referencję; Python — po prostu metoda o tej samej nazwie.",
        "W arkuszach dziedziczenie pojawia się rzadziej niż pojedyncza klasa, ale jest w wymaganiach i w teście pisemnym — warto umieć przeczytać i napisać prosty przykład."
      ],
      code: {
        py: `class Zwierze:
    def __init__(self, imie):
        self.imie = imie

    def daj_glos(self):
        return "..."

    def przedstaw(self):
        print(self.imie, "mówi:", self.daj_glos())


class Pies(Zwierze):
    def daj_glos(self):             # nadpisanie metody
        return "Hau!"


class Kot(Zwierze):
    def daj_glos(self):
        return "Miau!"


zwierzeta = [Pies("Reks"), Kot("Mruczek")]
for zwierze in zwierzeta:
    zwierze.przedstaw()`,
        cs: `using System;
using System.Collections.Generic;

class Zwierze
{
    public string Imie;

    public Zwierze(string imie)
    {
        Imie = imie;
    }

    public virtual string DajGlos()
    {
        return "...";
    }

    public void Przedstaw()
    {
        Console.WriteLine(Imie + " mówi: " + DajGlos());
    }
}

class Pies : Zwierze
{
    public Pies(string imie) : base(imie) { }

    public override string DajGlos()    // nadpisanie metody
    {
        return "Hau!";
    }
}

class Kot : Zwierze
{
    public Kot(string imie) : base(imie) { }

    public override string DajGlos()
    {
        return "Miau!";
    }
}

class Program
{
    static void Main()
    {
        List<Zwierze> zwierzeta = new List<Zwierze>();
        zwierzeta.Add(new Pies("Reks"));
        zwierzeta.Add(new Kot("Mruczek"));

        foreach (Zwierze zwierze in zwierzeta)
        {
            zwierze.Przedstaw();
        }
    }
}`,
        java: `class Zwierze {
    String imie;

    Zwierze(String imie) {
        this.imie = imie;
    }

    String dajGlos() {
        return "...";
    }

    void przedstaw() {
        System.out.println(imie + " mówi: " + dajGlos());
    }
}

class Pies extends Zwierze {
    Pies(String imie) {
        super(imie);
    }

    @Override
    String dajGlos() {              // nadpisanie metody
        return "Hau!";
    }
}

class Kot extends Zwierze {
    Kot(String imie) {
        super(imie);
    }

    @Override
    String dajGlos() {
        return "Miau!";
    }
}

public class Main {
    public static void main(String[] args) {
        Zwierze[] zwierzeta = { new Pies("Reks"), new Kot("Mruczek") };
        for (Zwierze zwierze : zwierzeta) {
            zwierze.przedstaw();
        }
    }
}`,
        cpp: `#include <iostream>
#include <string>
using namespace std;

class Zwierze {
public:
    string imie;

    Zwierze(string imie) {
        this->imie = imie;
    }

    virtual string dajGlos() {
        return "...";
    }

    void przedstaw() {
        cout << imie << " mówi: " << dajGlos() << endl;
    }

    virtual ~Zwierze() { }
};

class Pies : public Zwierze {
public:
    Pies(string imie) : Zwierze(imie) { }

    string dajGlos() override {     // nadpisanie metody
        return "Hau!";
    }
};

class Kot : public Zwierze {
public:
    Kot(string imie) : Zwierze(imie) { }

    string dajGlos() override {
        return "Miau!";
    }
};

int main() {
    Zwierze* zwierzeta[2] = { new Pies("Reks"), new Kot("Mruczek") };
    for (int i = 0; i < 2; i++) {
        zwierzeta[i]->przedstaw();
        delete zwierzeta[i];
    }
    return 0;
}`
      }
    },
    {
      id: "obi-4", t: "Liczby pseudolosowe — klasa Kość", random: true,
      pts: [
        "W arkuszach często trzeba coś **wylosować**: rzut kością, wypełnienie tablicy liczbami z zakresu, losowanie zestawu liczb.",
        "Python: `import random`, potem `random.randint(1, 6)` — **obie granice wchodzą** do zakresu.",
        "C#: `Random generator = new Random();`, potem `generator.Next(1, 7)` — **górna granica nie wchodzi**, więc dla kości podajesz 7.",
        "Java: `Random generator = new Random();` (import `java.util.Random`), potem `generator.nextInt(6) + 1` — `nextInt(6)` daje 0–5.",
        "C++: `rand() % 6 + 1` po jednorazowym `srand(time(0));` na początku programu (nagłówki `<cstdlib>` i `<ctime>`). Bez `srand` wyniki są przy każdym uruchomieniu takie same.",
        "Generator twórz **raz** (jako pole klasy), a nie przy każdym losowaniu.",
        "Wyniku losowania nie da się przewidzieć, więc w testach sprawdza się **zakres** (czy wynik jest od 1 do liczby ścian), a nie konkretną wartość."
      ],
      code: {
        py: `import random


class Kosc:
    def __init__(self, liczba_scian):
        self.liczba_scian = liczba_scian
        self.wynik = 0

    def rzuc(self):
        self.wynik = random.randint(1, self.liczba_scian)
        return self.wynik


kosc = Kosc(6)
suma = 0
for numer in range(1, 6):
    wynik = kosc.rzuc()
    print("Rzut", numer, "wynik:", wynik)
    suma += wynik

print("Suma oczek:", suma)`,
        cs: `using System;

class Kosc
{
    private Random generator = new Random();
    public int LiczbaScian;
    public int Wynik = 0;

    public Kosc(int liczbaScian)
    {
        LiczbaScian = liczbaScian;
    }

    public int Rzuc()
    {
        Wynik = generator.Next(1, LiczbaScian + 1);
        return Wynik;
    }
}

class Program
{
    static void Main()
    {
        Kosc kosc = new Kosc(6);
        int suma = 0;
        for (int numer = 1; numer <= 5; numer++)
        {
            int wynik = kosc.Rzuc();
            Console.WriteLine("Rzut " + numer + " wynik: " + wynik);
            suma += wynik;
        }

        Console.WriteLine("Suma oczek: " + suma);
    }
}`,
        java: `import java.util.Random;

class Kosc {
    private Random generator = new Random();
    int liczbaScian;
    int wynik = 0;

    Kosc(int liczbaScian) {
        this.liczbaScian = liczbaScian;
    }

    int rzuc() {
        wynik = generator.nextInt(liczbaScian) + 1;
        return wynik;
    }
}

public class Main {
    public static void main(String[] args) {
        Kosc kosc = new Kosc(6);
        int suma = 0;
        for (int numer = 1; numer <= 5; numer++) {
            int wynik = kosc.rzuc();
            System.out.println("Rzut " + numer + " wynik: " + wynik);
            suma += wynik;
        }

        System.out.println("Suma oczek: " + suma);
    }
}`,
        cpp: `#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

class Kosc {
public:
    int liczbaScian;
    int wynik = 0;

    Kosc(int liczbaScian) {
        this->liczbaScian = liczbaScian;
    }

    int rzuc() {
        wynik = rand() % liczbaScian + 1;
        return wynik;
    }
};

int main() {
    srand(time(0));             // uruchomienie generatora — tylko raz

    Kosc kosc(6);
    int suma = 0;
    for (int numer = 1; numer <= 5; numer++) {
        int wynik = kosc.rzuc();
        cout << "Rzut " << numer << " wynik: " << wynik << endl;
        suma += wynik;
    }

    cout << "Suma oczek: " << suma << endl;
    return 0;
}`
      }
    }
  ],
  cards: [
    ["Klasa a obiekt", "Klasa to szablon (opis pól i metod). Obiekt to konkretny egzemplarz utworzony na podstawie klasy."],
    ["Co to jest konstruktor?", "Specjalna metoda wywoływana automatycznie przy tworzeniu obiektu; ustawia początkowe wartości pól."],
    ["Na czym polega hermetyzacja?", "Na ukryciu pól (`private`) i udostępnieniu ich tylko przez publiczne metody, które pilnują poprawności danych."],
    ["`public`, `private`, `protected`", "`public` — dostęp zewsząd. `private` — tylko w klasie. `protected` — w klasie i klasach pochodnych."],
    ["Co to jest pole statyczne?", "Pole wspólne dla całej klasy, a nie osobne dla każdego obiektu — np. licznik utworzonych obiektów."],
    ["Co to jest dziedziczenie?", "Klasa pochodna przejmuje pola i metody klasy bazowej i może je rozszerzać lub nadpisywać."],
    ["Co to jest polimorfizm?", "Ta sama metoda działa inaczej w zależności od rzeczywistego typu obiektu (klasa pochodna nadpisuje metodę bazową)."],
    ["Metoda a funkcja", "Metoda to funkcja należąca do klasy; działa na polach obiektu."],
    ["Jak nazywa się konstruktor w Pythonie i co jest jego pierwszym parametrem?", "`__init__(self, ...)` — `self` to odwołanie do tworzonego obiektu.", "py"],
    ["Jak oznaczyć pole prywatne w Pythonie?", "Dwoma podkreśleniami przed nazwą: `self.__saldo`.", "py"],
    ["Jak zapisać dziedziczenie w Pythonie i wywołać konstruktor bazowy?", "`class Pies(Zwierze):` oraz `super().__init__(imie)`", "py"],
    ["Jak utworzyć obiekt klasy `Konto` w C#?", "`Konto k = new Konto(\"Ala\");`", "cs"],
    ["Jak nadpisać metodę w C#?", "W klasie bazowej `virtual`, w pochodnej `override`.", "cs"],
    ["Jak wywołać konstruktor klasy bazowej w C#?", "`public Pies(string imie) : base(imie) { }`", "cs"],
    ["Jak utworzyć obiekt klasy `Konto` w Javie?", "`Konto k = new Konto(\"Ala\");`", "java"],
    ["Jak zapisać dziedziczenie w Javie i wywołać konstruktor bazowy?", "`class Pies extends Zwierze` oraz `super(imie);` w pierwszej linii konstruktora.", "java"],
    ["Do czego służy `this` w konstruktorze?", "Odróżnia pole obiektu od parametru o tej samej nazwie: `this.imie = imie;`", "java"],
    ["Co musi być na końcu definicji klasy w C++?", "Średnik po klamrze zamykającej: `class Konto { ... };`", "cpp"],
    ["Jak zdefiniować pole statyczne w C++?", "W klasie: `static int licznik;`, a poza klasą: `int Konto::licznik = 0;`", "cpp"],
    ["Jaka jest domyślna widoczność składowych `class` w C++?", "`private` — dlatego przed publicznymi polami i metodami piszesz `public:`.", "cpp"]
  ],
  quiz: [
    { q: "Która metoda wykonuje się automatycznie podczas tworzenia obiektu?", o: ["Konstruktor", "Destruktor", "Metoda statyczna", "Metoda main"], e: "Konstruktor inicjalizuje pola nowego obiektu." },
    { q: "Pole ma być dostępne tylko wewnątrz własnej klasy. Jaki modyfikator?", o: ["private", "public", "protected", "static"], e: "protected daje dostęp także klasom pochodnym, public wszystkim." },
    { q: "Program tworzy 3 obiekty klasy z polem statycznym licznik zwiększanym w konstruktorze. Ile wynosi licznik?", o: ["3", "1", "0", "Każdy obiekt ma własny licznik równy 1"], e: "Pole statyczne jest jedno, wspólne dla wszystkich obiektów klasy." },
    { q: "Jak nazywa się ukrywanie pól i udostępnianie ich przez metody?", o: ["Hermetyzacja", "Polimorfizm", "Dziedziczenie", "Abstrakcja danych wejściowych"], e: "Hermetyzacja (enkapsulacja) chroni dane obiektu przed niepoprawną zmianą." },
    { q: "Klasa Pies dziedziczy po klasie Zwierze. Które zdanie jest prawdziwe?", o: ["Pies ma pola i metody klasy Zwierze", "Zwierze ma pola i metody klasy Pies", "Obie klasy nie mają ze sobą nic wspólnego", "Pies nie może mieć własnych metod"], e: "Klasa pochodna przejmuje składowe klasy bazowej." },
    { q: "Czym jest obiekt?", o: ["Egzemplarzem (instancją) klasy", "Plikiem z kodem źródłowym", "Typem danych wbudowanym w język", "Funkcją bez parametrów"], e: "Klasa to szablon, obiekt to konkretny egzemplarz." },
    { q: "Arkusz wymaga „metody publicznej zwracającej wartość pola prywatnego”. Co to jest?", o: ["Getter", "Konstruktor", "Destruktor", "Metoda statyczna"], e: "Getter (akcesor) zwraca wartość ukrytego pola." },
    { q: "Wywołanie tej samej metody daje różny efekt dla obiektów różnych klas pochodnych. To:", o: ["Polimorfizm", "Hermetyzacja", "Rekurencja", "Przeciążanie operatorów"], e: "Polimorfizm — wybór wersji metody zależy od rzeczywistego typu obiektu." }
  ]
};

/* ------------------------------------------------- ALGORYTMY */
const M_ALG = {
  id: "alg", name: "Konsola: algorytmy", icon: "🧮", codeNote: CONSOLE_NOTE,
  lessons: [
    {
      id: "alg-1", t: "Sortowanie bąbelkowe",
      pts: [
        "Idea: porównuj **sąsiednie** elementy i zamieniaj je miejscami, gdy stoją w złej kolejności. Po każdym przejściu największy element „wypływa” na koniec.",
        "Dwie pętle: zewnętrzna liczy przejścia (`n - 1` razy), wewnętrzna porównuje pary `t[j]` i `t[j + 1]`.",
        "Wewnętrzna pętla może być coraz krótsza (`n - 1 - i`), bo koniec tablicy jest już posortowany.",
        "Zamiana dwóch elementów wymaga zmiennej pomocniczej (w Pythonie wystarczy `a, b = b, a`).",
        "Sortowanie malejące różni się **jednym znakiem**: `<` zamiast `>`.",
        "**Na egzaminie:** nie wolno użyć gotowej funkcji sortującej (`sort`, `Array.Sort`, `Arrays.sort`), jeśli arkusz każe zaimplementować algorytm."
      ],
      code: {
        py: `def sortuj_babelkowo(t):
    n = len(t)
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if t[j] > t[j + 1]:
                t[j], t[j + 1] = t[j + 1], t[j]


def wypisz(etykieta, t):
    print(etykieta, end=" ")
    for x in t:
        print(x, end=" ")
    print()


liczby = [64, 25, 12, 22, 11, 90, 5, 37]
wypisz("Przed:", liczby)
sortuj_babelkowo(liczby)
wypisz("Po:", liczby)`,
        cs: `using System;

class Program
{
    static void SortujBabelkowo(int[] t)
    {
        int n = t.Length;
        for (int i = 0; i < n - 1; i++)
        {
            for (int j = 0; j < n - 1 - i; j++)
            {
                if (t[j] > t[j + 1])
                {
                    int pomocnicza = t[j];
                    t[j] = t[j + 1];
                    t[j + 1] = pomocnicza;
                }
            }
        }
    }

    static void Wypisz(string etykieta, int[] t)
    {
        Console.Write(etykieta + " ");
        foreach (int x in t)
        {
            Console.Write(x + " ");
        }
        Console.WriteLine();
    }

    static void Main()
    {
        int[] liczby = { 64, 25, 12, 22, 11, 90, 5, 37 };
        Wypisz("Przed:", liczby);
        SortujBabelkowo(liczby);
        Wypisz("Po:", liczby);
    }
}`,
        java: `public class Main {
    static void sortujBabelkowo(int[] t) {
        int n = t.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (t[j] > t[j + 1]) {
                    int pomocnicza = t[j];
                    t[j] = t[j + 1];
                    t[j + 1] = pomocnicza;
                }
            }
        }
    }

    static void wypisz(String etykieta, int[] t) {
        System.out.print(etykieta + " ");
        for (int x : t) {
            System.out.print(x + " ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        int[] liczby = { 64, 25, 12, 22, 11, 90, 5, 37 };
        wypisz("Przed:", liczby);
        sortujBabelkowo(liczby);
        wypisz("Po:", liczby);
    }
}`,
        cpp: `#include <iostream>
#include <string>
using namespace std;

void sortujBabelkowo(int t[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (t[j] > t[j + 1]) {
                int pomocnicza = t[j];
                t[j] = t[j + 1];
                t[j + 1] = pomocnicza;
            }
        }
    }
}

void wypisz(string etykieta, int t[], int n) {
    cout << etykieta << " ";
    for (int i = 0; i < n; i++) {
        cout << t[i] << " ";
    }
    cout << endl;
}

int main() {
    const int N = 8;
    int liczby[N] = { 64, 25, 12, 22, 11, 90, 5, 37 };
    wypisz("Przed:", liczby, N);
    sortujBabelkowo(liczby, N);
    wypisz("Po:", liczby, N);
    return 0;
}`
      }
    },
    {
      id: "alg-2", t: "Sortowanie przez wybieranie",
      pts: [
        "Idea: znajdź największy (lub najmniejszy) element w nieposortowanej części i zamień go z pierwszym elementem tej części. Powtarzaj dla coraz krótszej części.",
        "Arkusze lubią wymagać **osobnej funkcji szukającej indeksu** elementu największego od podanej pozycji — a sortowanie ma z niej korzystać.",
        "Funkcja pomocnicza zwraca **indeks**, a nie wartość — bo do zamiany potrzebujesz wiedzieć, gdzie element leży.",
        "Poniżej sortowanie **malejące** (szukamy maksimum). Dla rosnącego szukaj minimum: zmień `>` na `<`.",
        "Liczba zamian jest mała (najwyżej `n - 1`), za to porównań zawsze tyle samo — niezależnie od danych."
      ],
      code: {
        py: `def szukaj_indeksu_max(t, start):
    indeks = start
    for i in range(start + 1, len(t)):
        if t[i] > t[indeks]:
            indeks = i
    return indeks


def sortuj_przez_wybieranie(t):
    for i in range(len(t) - 1):
        indeks_max = szukaj_indeksu_max(t, i)
        t[i], t[indeks_max] = t[indeks_max], t[i]


liczby = [64, 25, 12, 22, 11, 90, 5, 37]
sortuj_przez_wybieranie(liczby)

print("Posortowane malejąco:", end=" ")
for x in liczby:
    print(x, end=" ")
print()`,
        cs: `using System;

class Program
{
    static int SzukajIndeksuMax(int[] t, int start)
    {
        int indeks = start;
        for (int i = start + 1; i < t.Length; i++)
        {
            if (t[i] > t[indeks])
            {
                indeks = i;
            }
        }
        return indeks;
    }

    static void SortujPrzezWybieranie(int[] t)
    {
        for (int i = 0; i < t.Length - 1; i++)
        {
            int indeksMax = SzukajIndeksuMax(t, i);
            int pomocnicza = t[i];
            t[i] = t[indeksMax];
            t[indeksMax] = pomocnicza;
        }
    }

    static void Main()
    {
        int[] liczby = { 64, 25, 12, 22, 11, 90, 5, 37 };
        SortujPrzezWybieranie(liczby);

        Console.Write("Posortowane malejąco: ");
        foreach (int x in liczby)
        {
            Console.Write(x + " ");
        }
        Console.WriteLine();
    }
}`,
        java: `public class Main {
    static int szukajIndeksuMax(int[] t, int start) {
        int indeks = start;
        for (int i = start + 1; i < t.length; i++) {
            if (t[i] > t[indeks]) {
                indeks = i;
            }
        }
        return indeks;
    }

    static void sortujPrzezWybieranie(int[] t) {
        for (int i = 0; i < t.length - 1; i++) {
            int indeksMax = szukajIndeksuMax(t, i);
            int pomocnicza = t[i];
            t[i] = t[indeksMax];
            t[indeksMax] = pomocnicza;
        }
    }

    public static void main(String[] args) {
        int[] liczby = { 64, 25, 12, 22, 11, 90, 5, 37 };
        sortujPrzezWybieranie(liczby);

        System.out.print("Posortowane malejąco: ");
        for (int x : liczby) {
            System.out.print(x + " ");
        }
        System.out.println();
    }
}`,
        cpp: `#include <iostream>
using namespace std;

int szukajIndeksuMax(int t[], int n, int start) {
    int indeks = start;
    for (int i = start + 1; i < n; i++) {
        if (t[i] > t[indeks]) {
            indeks = i;
        }
    }
    return indeks;
}

void sortujPrzezWybieranie(int t[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int indeksMax = szukajIndeksuMax(t, n, i);
        int pomocnicza = t[i];
        t[i] = t[indeksMax];
        t[indeksMax] = pomocnicza;
    }
}

int main() {
    const int N = 8;
    int liczby[N] = { 64, 25, 12, 22, 11, 90, 5, 37 };
    sortujPrzezWybieranie(liczby, N);

    cout << "Posortowane malejąco: ";
    for (int i = 0; i < N; i++) {
        cout << liczby[i] << " ";
    }
    cout << endl;
    return 0;
}`
      }
    },
    {
      id: "alg-3", t: "Sito Eratostenesa",
      pts: [
        "Cel: znaleźć **wszystkie liczby pierwsze** od 2 do n.",
        "Tablica logiczna o rozmiarze `n + 1`: indeks to liczba, wartość `true` oznacza „nadal może być pierwsza”. Na start wszystko `true`.",
        "Dla każdej liczby `i` od 2: jeśli jest nadal zaznaczona jako pierwsza, **wykreśl jej wielokrotności** (`2i`, `3i`, …) — ustaw im `false`.",
        "Wystarczy sprawdzać `i`, dopóki `i * i <= n`, a wykreślanie zacząć od `i * i` (mniejsze wielokrotności wykreśliły już wcześniejsze liczby).",
        "Na końcu wypisz indeksy, które zostały `true`.",
        "**Na egzaminie:** jeśli arkusz mówi „sito Eratostenesa”, nie wolno sprawdzać pierwszości każdej liczby osobno dzieleniem — to inny algorytm."
      ],
      code: {
        py: `def sito(n):
    pierwsza = [True] * (n + 1)
    pierwsza[0] = False
    pierwsza[1] = False

    i = 2
    while i * i <= n:
        if pierwsza[i]:
            for wielokrotnosc in range(i * i, n + 1, i):
                pierwsza[wielokrotnosc] = False
        i += 1
    return pierwsza


n = 50
pierwsza = sito(n)

print("Liczby pierwsze do", n, end=": ")
for liczba in range(2, n + 1):
    if pierwsza[liczba]:
        print(liczba, end=" ")
print()`,
        cs: `using System;

class Program
{
    static bool[] Sito(int n)
    {
        bool[] pierwsza = new bool[n + 1];
        for (int i = 2; i <= n; i++)
        {
            pierwsza[i] = true;
        }

        for (int i = 2; i * i <= n; i++)
        {
            if (pierwsza[i])
            {
                for (int wielokrotnosc = i * i; wielokrotnosc <= n; wielokrotnosc += i)
                {
                    pierwsza[wielokrotnosc] = false;
                }
            }
        }
        return pierwsza;
    }

    static void Main()
    {
        int n = 50;
        bool[] pierwsza = Sito(n);

        Console.Write("Liczby pierwsze do " + n + ": ");
        for (int liczba = 2; liczba <= n; liczba++)
        {
            if (pierwsza[liczba])
            {
                Console.Write(liczba + " ");
            }
        }
        Console.WriteLine();
    }
}`,
        java: `public class Main {
    static boolean[] sito(int n) {
        boolean[] pierwsza = new boolean[n + 1];
        for (int i = 2; i <= n; i++) {
            pierwsza[i] = true;
        }

        for (int i = 2; i * i <= n; i++) {
            if (pierwsza[i]) {
                for (int wielokrotnosc = i * i; wielokrotnosc <= n; wielokrotnosc += i) {
                    pierwsza[wielokrotnosc] = false;
                }
            }
        }
        return pierwsza;
    }

    public static void main(String[] args) {
        int n = 50;
        boolean[] pierwsza = sito(n);

        System.out.print("Liczby pierwsze do " + n + ": ");
        for (int liczba = 2; liczba <= n; liczba++) {
            if (pierwsza[liczba]) {
                System.out.print(liczba + " ");
            }
        }
        System.out.println();
    }
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<bool> sito(int n) {
    vector<bool> pierwsza(n + 1, true);
    pierwsza[0] = false;
    pierwsza[1] = false;

    for (int i = 2; i * i <= n; i++) {
        if (pierwsza[i]) {
            for (int wielokrotnosc = i * i; wielokrotnosc <= n; wielokrotnosc += i) {
                pierwsza[wielokrotnosc] = false;
            }
        }
    }
    return pierwsza;
}

int main() {
    int n = 50;
    vector<bool> pierwsza = sito(n);

    cout << "Liczby pierwsze do " << n << ": ";
    for (int liczba = 2; liczba <= n; liczba++) {
        if (pierwsza[liczba]) {
            cout << liczba << " ";
        }
    }
    cout << endl;
    return 0;
}`
      }
    },
    {
      id: "alg-4", t: "NWD — algorytm Euklidesa", stdin: "48\n18\n",
      pts: [
        "NWD to **największy wspólny dzielnik** dwóch liczb, np. NWD(48, 18) = 6.",
        "Wersja z resztą z dzielenia: dopóki `b` jest różne od 0, zastępuj parę `(a, b)` parą `(b, a % b)`. Gdy `b` dojdzie do 0, wynikiem jest `a`.",
        "Wersja z odejmowaniem: dopóki `a != b`, od większej liczby odejmuj mniejszą. Wynikiem jest wspólna wartość. Działa tylko dla liczb dodatnich.",
        "Arkusz zwykle wskazuje, którą wersję zaimplementować — przeczytaj uważnie, bo liczy się zgodność z opisem algorytmu.",
        "Pokrewne: NWW (najmniejsza wspólna wielokrotność) = `a * b / NWD(a, b)`."
      ],
      code: {
        py: `def nwd(a, b):
    while b != 0:
        reszta = a % b
        a = b
        b = reszta
    return a


a = int(input("Podaj a: "))
b = int(input("Podaj b: "))

print("NWD(" + str(a) + ", " + str(b) + ") =", nwd(a, b))
print("NWW =", a * b // nwd(a, b))`,
        cs: `using System;

class Program
{
    static int Nwd(int a, int b)
    {
        while (b != 0)
        {
            int reszta = a % b;
            a = b;
            b = reszta;
        }
        return a;
    }

    static void Main()
    {
        Console.Write("Podaj a: ");
        int a = int.Parse(Console.ReadLine());
        Console.Write("Podaj b: ");
        int b = int.Parse(Console.ReadLine());

        Console.WriteLine("NWD(" + a + ", " + b + ") = " + Nwd(a, b));
        Console.WriteLine("NWW = " + a * b / Nwd(a, b));
    }
}`,
        java: `import java.util.Scanner;

public class Main {
    static int nwd(int a, int b) {
        while (b != 0) {
            int reszta = a % b;
            a = b;
            b = reszta;
        }
        return a;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Podaj a: ");
        int a = sc.nextInt();
        System.out.print("Podaj b: ");
        int b = sc.nextInt();

        System.out.println("NWD(" + a + ", " + b + ") = " + nwd(a, b));
        System.out.println("NWW = " + a * b / nwd(a, b));
    }
}`,
        cpp: `#include <iostream>
using namespace std;

int nwd(int a, int b) {
    while (b != 0) {
        int reszta = a % b;
        a = b;
        b = reszta;
    }
    return a;
}

int main() {
    int a, b;
    cout << "Podaj a: ";
    cin >> a;
    cout << "Podaj b: ";
    cin >> b;

    cout << "NWD(" << a << ", " << b << ") = " << nwd(a, b) << endl;
    cout << "NWW = " << a * b / nwd(a, b) << endl;
    return 0;
}`
      }
    },
    {
      id: "alg-5", t: "Szyfr Cezara", stdin: "ala ma kota\n3\n",
      pts: [
        "Każdą literę zastępujemy literą leżącą **o `klucz` pozycji dalej** w alfabecie. Po „z” wracamy do „a”.",
        "Wzór dla małej litery: `(pozycja_litery + klucz) % 26`, gdzie pozycja to odległość od litery „a” (a = 0, b = 1, …, z = 25).",
        "Litera to w pamięci liczba (kod znaku). Odległość od „a”: C#, Java, C++ `znak - 'a'`; Python `ord(znak) - ord(\"a\")`. Powrót do znaku: rzutowanie `(char)` albo `chr()`.",
        "Znaki, które nie są literami (spacja, cyfry), zostawiamy bez zmian.",
        "Odszyfrowanie to szyfrowanie kluczem `26 - klucz`.",
        "Uwaga na klucz ujemny lub większy niż 26: znormalizuj go przez `((klucz % 26) + 26) % 26`, bo w C#, Javie i C++ reszta z liczby ujemnej jest ujemna."
      ],
      code: {
        py: `def szyfruj(tekst, klucz):
    wynik = ""
    for znak in tekst:
        if "a" <= znak <= "z":
            pozycja = (ord(znak) - ord("a") + klucz) % 26
            wynik += chr(pozycja + ord("a"))
        else:
            wynik += znak
    return wynik


tekst = input("Podaj tekst: ")
klucz = int(input("Podaj klucz: "))

zaszyfrowany = szyfruj(tekst, klucz)
print("Zaszyfrowane:", zaszyfrowany)
print("Odszyfrowane:", szyfruj(zaszyfrowany, 26 - klucz))`,
        cs: `using System;

class Program
{
    static string Szyfruj(string tekst, int klucz)
    {
        string wynik = "";
        foreach (char znak in tekst)
        {
            if (znak >= 'a' && znak <= 'z')
            {
                int pozycja = (znak - 'a' + klucz) % 26;
                wynik += (char)(pozycja + 'a');
            }
            else
            {
                wynik += znak;
            }
        }
        return wynik;
    }

    static void Main()
    {
        Console.Write("Podaj tekst: ");
        string tekst = Console.ReadLine();
        Console.Write("Podaj klucz: ");
        int klucz = int.Parse(Console.ReadLine());

        string zaszyfrowany = Szyfruj(tekst, klucz);
        Console.WriteLine("Zaszyfrowane: " + zaszyfrowany);
        Console.WriteLine("Odszyfrowane: " + Szyfruj(zaszyfrowany, 26 - klucz));
    }
}`,
        java: `import java.util.Scanner;

public class Main {
    static String szyfruj(String tekst, int klucz) {
        String wynik = "";
        for (int i = 0; i < tekst.length(); i++) {
            char znak = tekst.charAt(i);
            if (znak >= 'a' && znak <= 'z') {
                int pozycja = (znak - 'a' + klucz) % 26;
                wynik += (char) (pozycja + 'a');
            } else {
                wynik += znak;
            }
        }
        return wynik;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Podaj tekst: ");
        String tekst = sc.nextLine();
        System.out.print("Podaj klucz: ");
        int klucz = sc.nextInt();

        String zaszyfrowany = szyfruj(tekst, klucz);
        System.out.println("Zaszyfrowane: " + zaszyfrowany);
        System.out.println("Odszyfrowane: " + szyfruj(zaszyfrowany, 26 - klucz));
    }
}`,
        cpp: `#include <iostream>
#include <string>
using namespace std;

string szyfruj(string tekst, int klucz) {
    string wynik = "";
    for (char znak : tekst) {
        if (znak >= 'a' && znak <= 'z') {
            int pozycja = (znak - 'a' + klucz) % 26;
            wynik += (char)(pozycja + 'a');
        } else {
            wynik += znak;
        }
    }
    return wynik;
}

int main() {
    string tekst;
    int klucz;
    cout << "Podaj tekst: ";
    getline(cin, tekst);
    cout << "Podaj klucz: ";
    cin >> klucz;

    string zaszyfrowany = szyfruj(tekst, klucz);
    cout << "Zaszyfrowane: " << zaszyfrowany << endl;
    cout << "Odszyfrowane: " << szyfruj(zaszyfrowany, 26 - klucz) << endl;
    return 0;
}`
      }
    },
    {
      id: "alg-6", t: "Wyszukiwanie z wartownikiem", stdin: "23\n",
      pts: [
        "Zwykłe wyszukiwanie liniowe sprawdza w każdym obiegu **dwa warunki**: czy to szukana wartość i czy nie skończyła się tablica.",
        "**Wartownik:** na końcu tablicy (w dodatkowej komórce) dopisujemy szukaną wartość. Pętla na pewno ją znajdzie, więc sprawdza już tylko **jeden warunek**.",
        "Po wyjściu z pętli: jeśli indeks jest mniejszy od liczby prawdziwych elementów — znaleziono. Jeśli równy — trafiliśmy na wartownika, czyli elementu nie było.",
        "Tablica musi mieć **o jedno miejsce więcej** niż danych.",
        "W arkuszach tablicę zwykle wypełnia się liczbami pseudolosowymi: Python `random.randint(1, 100)`, C# `new Random().Next(1, 101)`, Java `new Random().nextInt(100) + 1`, C++ `rand() % 100 + 1` (po `srand(time(0))`).",
        "W przykładzie dane są stałe, żeby wynik był przewidywalny — tak też najłatwiej testować własny kod."
      ],
      code: {
        py: `def szukaj_z_wartownikiem(t, liczba_elementow, szukana):
    t[liczba_elementow] = szukana       # wartownik na końcu
    i = 0
    while t[i] != szukana:
        i += 1
    return i


N = 6
liczby = [4, 8, 15, 16, 23, 42, 0]      # ostatnie miejsce jest dla wartownika

szukana = int(input("Podaj szukaną liczbę: "))
indeks = szukaj_z_wartownikiem(liczby, N, szukana)

if indeks < N:
    print("Znaleziono na pozycji o indeksie", indeks)
else:
    print("Nie znaleziono")`,
        cs: `using System;

class Program
{
    static int SzukajZWartownikiem(int[] t, int liczbaElementow, int szukana)
    {
        t[liczbaElementow] = szukana;       // wartownik na końcu
        int i = 0;
        while (t[i] != szukana)
        {
            i++;
        }
        return i;
    }

    static void Main()
    {
        const int N = 6;
        int[] liczby = { 4, 8, 15, 16, 23, 42, 0 };     // ostatnie miejsce jest dla wartownika

        Console.Write("Podaj szukaną liczbę: ");
        int szukana = int.Parse(Console.ReadLine());
        int indeks = SzukajZWartownikiem(liczby, N, szukana);

        if (indeks < N)
        {
            Console.WriteLine("Znaleziono na pozycji o indeksie " + indeks);
        }
        else
        {
            Console.WriteLine("Nie znaleziono");
        }
    }
}`,
        java: `import java.util.Scanner;

public class Main {
    static int szukajZWartownikiem(int[] t, int liczbaElementow, int szukana) {
        t[liczbaElementow] = szukana;       // wartownik na końcu
        int i = 0;
        while (t[i] != szukana) {
            i++;
        }
        return i;
    }

    public static void main(String[] args) {
        final int N = 6;
        int[] liczby = { 4, 8, 15, 16, 23, 42, 0 };     // ostatnie miejsce jest dla wartownika

        Scanner sc = new Scanner(System.in);
        System.out.print("Podaj szukaną liczbę: ");
        int szukana = sc.nextInt();
        int indeks = szukajZWartownikiem(liczby, N, szukana);

        if (indeks < N) {
            System.out.println("Znaleziono na pozycji o indeksie " + indeks);
        } else {
            System.out.println("Nie znaleziono");
        }
    }
}`,
        cpp: `#include <iostream>
using namespace std;

int szukajZWartownikiem(int t[], int liczbaElementow, int szukana) {
    t[liczbaElementow] = szukana;       // wartownik na końcu
    int i = 0;
    while (t[i] != szukana) {
        i++;
    }
    return i;
}

int main() {
    const int N = 6;
    int liczby[N + 1] = { 4, 8, 15, 16, 23, 42, 0 };    // ostatnie miejsce jest dla wartownika

    int szukana;
    cout << "Podaj szukaną liczbę: ";
    cin >> szukana;
    int indeks = szukajZWartownikiem(liczby, N, szukana);

    if (indeks < N) {
        cout << "Znaleziono na pozycji o indeksie " << indeks << endl;
    } else {
        cout << "Nie znaleziono" << endl;
    }
    return 0;
}`
      }
    }
  ],
  cards: [
    ["Idea sortowania bąbelkowego", "Porównuj sąsiednie elementy i zamieniaj je, gdy są w złej kolejności. Po każdym przejściu największy element trafia na koniec."],
    ["Idea sortowania przez wybieranie", "Znajdź największy (lub najmniejszy) element w nieposortowanej części i zamień go z pierwszym elementem tej części."],
    ["Jak zamienić miejscami dwa elementy tablicy?", "Przez zmienną pomocniczą: `p = t[i]; t[i] = t[j]; t[j] = p;` (w Pythonie: `t[i], t[j] = t[j], t[i]`)."],
    ["Co zmienić, by sortowanie było malejące zamiast rosnącego?", "Odwrócić znak porównania (`>` ↔ `<`)."],
    ["Na czym polega sito Eratostenesa?", "Na wykreślaniu wielokrotności kolejnych liczb pierwszych z tablicy logicznej. Liczby niewykreślone są pierwsze."],
    ["Algorytm Euklidesa z resztą z dzielenia", "Dopóki `b != 0`: `reszta = a % b; a = b; b = reszta`. Wynikiem jest `a`."],
    ["Algorytm Euklidesa z odejmowaniem", "Dopóki `a != b`: od większej liczby odejmij mniejszą. Wynikiem jest `a` (równe `b`)."],
    ["Wzór szyfru Cezara dla małej litery", "`(znak - 'a' + klucz) % 26 + 'a'` — pozycja w alfabecie przesunięta o klucz, z zawinięciem po „z”."],
    ["Po co jest wartownik w wyszukiwaniu?", "Dopisana na końcu szukana wartość gwarantuje zakończenie pętli, więc w pętli sprawdza się tylko jeden warunek."],
    ["Jak rozpoznać wynik wyszukiwania z wartownikiem?", "Indeks mniejszy od liczby elementów — znaleziono. Indeks równy liczbie elementów — to wartownik, czyli brak."],
    ["Czy na egzaminie można użyć gotowej funkcji `sort`?", "Nie, jeśli arkusz każe zaimplementować konkretny algorytm sortowania."],
    ["Jak obliczyć NWW, mając NWD?", "`NWW = a * b / NWD(a, b)`"]
  ],
  quiz: [
    { q: "Co porównuje sortowanie bąbelkowe w jednym kroku?", o: ["Dwa sąsiednie elementy", "Pierwszy i ostatni element", "Element z medianą", "Każdy element z każdym naraz"], e: "Zamieniane są sąsiednie elementy stojące w złej kolejności." },
    { q: "Ile przejść zewnętrznej pętli potrzebuje sortowanie bąbelkowe tablicy n-elementowej?", o: ["n − 1", "n + 1", "n · n", "1"], e: "Po każdym przejściu jeden element jest na miejscu; ostatni ustawia się sam." },
    { q: "Co zwraca funkcja pomocnicza w sortowaniu przez wybieranie?", o: ["Indeks elementu największego (lub najmniejszego) w nieposortowanej części", "Posortowaną tablicę", "Liczbę zamian", "Średnią elementów"], e: "Do zamiany potrzebna jest pozycja elementu, nie sama wartość." },
    { q: "Do czego służy sito Eratostenesa?", o: ["Do wyznaczania liczb pierwszych z zadanego zakresu", "Do sortowania liczb", "Do szyfrowania tekstu", "Do obliczania NWD"], e: "Sito wykreśla wielokrotności, zostawiając liczby pierwsze." },
    { q: "Ile wynosi NWD(48, 18)?", o: ["6", "3", "9", "18"], e: "48 % 18 = 12, 18 % 12 = 6, 12 % 6 = 0 → wynik 6." },
    { q: "Szyfr Cezara z kluczem 3. Jaką literą stanie się „y”?", o: ["b", "a", "c", "v"], e: "y → z → a → b: po „z” alfabet zaczyna się od początku." },
    { q: "Gdzie w tablicy umieszcza się wartownika?", o: ["W dodatkowej komórce za ostatnim elementem", "Na początku tablicy", "W środku tablicy", "W osobnej zmiennej poza tablicą"], e: "Tablica musi mieć o jedno miejsce więcej niż danych." },
    { q: "Arkusz każe zaimplementować sortowanie przez wybieranie. Użycie wbudowanej funkcji sort:", o: ["Nie spełnia wymagań — algorytm trzeba napisać samodzielnie", "Jest lepsze, bo szybsze", "Jest dozwolone, jeśli wynik jest poprawny", "Jest wymagane"], e: "Ocenia się zgodność implementacji z opisanym algorytmem." }
  ]
};

/* ------------------------------------------------- APLIKACJA DESKTOPOWA (WPF) */
const M_WPF = {
  id: "wpf", name: "Desktop: C# WPF", icon: "🖥️", codeLang: "XAML + C#",
  codeNote: "Ten kod wymaga Visual Studio na Windows (projekt „Aplikacja WPF”). Przepisz go, uruchom klawiszem F5 i zmień coś samodzielnie. Jeśli Twoja szkoła używa innej technologii okienkowej (WinForms, JavaFX, Qt), zasada jest ta sama: kontrolki + zdarzenia + odczyt i zapis właściwości.",
  lessons: [
    {
      id: "wpf-1", t: "Projekt, okno i układ (XAML)",
      pts: [
        "Część II arkusza to druga aplikacja: **desktopowa, webowa albo mobilna** — typ wskazuje arkusz, nie Ty. Tu ćwiczymy desktopową w najczęściej używanej technologii: C# WPF.",
        "Nowy projekt w Visual Studio: **Aplikacja WPF** (C#). Powstają dwa pliki okna: `MainWindow.xaml` (wygląd) i `MainWindow.xaml.cs` (kod — „code-behind”).",
        "XAML to znaczniki podobne do HTML. Okno to `<Window>`, a w nim **jeden** kontener układu.",
        "`StackPanel` układa elementy jeden pod drugim (lub obok siebie przy `Orientation=\"Horizontal\"`). `Grid` dzieli okno na wiersze i kolumny.",
        "W `Grid` element trafia do komórki przez `Grid.Row` i `Grid.Column` (liczone od 0). `Grid.ColumnSpan` rozciąga go na kilka kolumn.",
        "Rozmiary wierszy/kolumn: liczba (piksele), `Auto` (tyle, ile potrzebuje zawartość), `*` (reszta miejsca), `2*` (dwa razy więcej niż `*`).",
        "**Na egzaminie:** tytuł okna (`Title`) zwykle ma zawierać Twój numer — to osobne kryterium. Kolory, czcionki i marginesy przepisuj dokładnie z arkusza."
      ],
      code: `<Window x:Class="Formularz.MainWindow"
        xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="Formularz. Wykonał: 00000000000" Height="250" Width="400">
    <Grid Background="LightSteelBlue">
        <Grid.RowDefinitions>
            <RowDefinition Height="Auto"/>
            <RowDefinition Height="Auto"/>
            <RowDefinition Height="*"/>
        </Grid.RowDefinitions>
        <Grid.ColumnDefinitions>
            <ColumnDefinition Width="*"/>
            <ColumnDefinition Width="2*"/>
        </Grid.ColumnDefinitions>

        <Label Grid.Row="0" Grid.Column="0" Content="Imię:" Margin="5"/>
        <TextBox Grid.Row="0" Grid.Column="1" Margin="5"/>

        <Label Grid.Row="1" Grid.Column="0" Content="Nazwisko:" Margin="5"/>
        <TextBox Grid.Row="1" Grid.Column="1" Margin="5"/>

        <StackPanel Grid.Row="2" Grid.ColumnSpan="2" Orientation="Horizontal"
                    HorizontalAlignment="Center" VerticalAlignment="Top">
            <Button Content="Zapisz" Width="90" Margin="5"/>
            <Button Content="Anuluj" Width="90" Margin="5"/>
        </StackPanel>
    </Grid>
</Window>`
    },
    {
      id: "wpf-2", t: "Kontrolki i ich właściwości",
      pts: [
        "Żeby odwołać się do kontrolki w kodzie C#, nadaj jej nazwę: `x:Name=\"txtImie\"`. Dobry zwyczaj: przedrostek typu (`txt`, `lbl`, `btn`, `chk`, `rb`, `cmb`).",
        "**Tekst** siedzi w różnych właściwościach: `Label` i `Button` → `Content`, `TextBox` i `TextBlock` → `Text`, `PasswordBox` → `Password`.",
        "`CheckBox` (wiele opcji) i `RadioButton` (jedna z grupy — wspólne `GroupName`) → `IsChecked`.",
        "`ComboBox` (lista rozwijana) i `ListBox` (lista) → `SelectedIndex` (numer wybranej pozycji od 0, −1 = nic) oraz `SelectedItem`.",
        "`Image` → `Source=\"plik.png\"`. Obraz musi być dodany do projektu (przeciągnij do Eksploratora rozwiązań).",
        "Wygląd: `Background`, `Foreground` (kolor tekstu), `FontSize`, `FontWeight=\"Bold\"`, `Width`, `Height`, `Margin`, `Padding`, `HorizontalAlignment`.",
        "Kolory podaje się nazwą (`Tomato`) lub szesnastkowo (`#FF6347`) — dokładnie tak, jak chce arkusz."
      ],
      code: `<StackPanel Margin="15">
    <Label Content="Login:"/>
    <TextBox x:Name="txtLogin"/>

    <Label Content="Hasło:"/>
    <PasswordBox x:Name="pwdHaslo"/>

    <CheckBox x:Name="chkRegulamin" Content="Akceptuję regulamin" Margin="0,10,0,0"/>

    <RadioButton x:Name="rbUczen" GroupName="rola" Content="Uczeń" IsChecked="True"/>
    <RadioButton x:Name="rbNauczyciel" GroupName="rola" Content="Nauczyciel"/>

    <ComboBox x:Name="cmbKlasa" SelectedIndex="0" Margin="0,10,0,0">
        <ComboBoxItem Content="Klasa 3A"/>
        <ComboBoxItem Content="Klasa 3B"/>
    </ComboBox>

    <Image Source="logo.png" Height="60"/>

    <Button x:Name="btnZaloguj" Content="Zaloguj" Background="#2459C4"
            Foreground="White" FontWeight="Bold" Padding="10,5" Margin="0,10,0,0"/>

    <Label x:Name="lblKomunikat" Content="" Foreground="Red"/>
</StackPanel>`
    },
    {
      id: "wpf-3", t: "Zdarzenia i code-behind",
      pts: [
        "Zdarzenie podpinasz w XAML: `Click=\"btnDodaj_Click\"`. Najszybciej: dwuklik na przycisku w projektancie — Visual Studio samo utworzy metodę w pliku `.xaml.cs`.",
        "Metoda obsługi ma zawsze postać `private void Nazwa(object sender, RoutedEventArgs e)`.",
        "Odczyt danych: `txtA.Text` (zawsze tekst!). Zamiana na liczbę z kontrolą błędu: `int.TryParse(tekst, out int liczba)` zwraca `false`, gdy użytkownik wpisał coś, co nie jest liczbą.",
        "Wynik pokazujesz, ustawiając właściwość: `lblWynik.Content = \"...\"` albo `txtWynik.Text = \"...\"`.",
        "Okno komunikatu: `MessageBox.Show(\"treść\", \"tytuł\");` — arkusze często wymagają komunikatu o określonej treści.",
        "Inne przydatne zdarzenia: `TextChanged` (zmiana tekstu), `Checked` / `Unchecked` (pole wyboru), `SelectionChanged` (lista).",
        "`int.Parse` na pustym polu **wywali program** — na egzaminie aplikacja ma się nie zawieszać, więc używaj `TryParse`."
      ],
      code: `<!-- MainWindow.xaml (fragment) -->
<StackPanel Margin="15">
    <TextBox x:Name="txtA"/>
    <TextBox x:Name="txtB"/>
    <Button x:Name="btnDodaj" Content="Dodaj" Click="btnDodaj_Click"/>
    <Label x:Name="lblWynik" Content="Wynik:"/>
</StackPanel>

// MainWindow.xaml.cs
using System.Windows;

namespace Kalkulator
{
    public partial class MainWindow : Window
    {
        public MainWindow()
        {
            InitializeComponent();
        }

        private void btnDodaj_Click(object sender, RoutedEventArgs e)
        {
            bool poprawneA = int.TryParse(txtA.Text, out int a);
            bool poprawneB = int.TryParse(txtB.Text, out int b);

            if (!poprawneA || !poprawneB)
            {
                MessageBox.Show("Podaj dwie liczby całkowite", "Błąd");
                return;
            }

            lblWynik.Content = "Wynik: " + (a + b);
        }
    }
}`
    },
    {
      id: "wpf-4", t: "Typowa aplikacja egzaminacyjna",
      pts: [
        "Większość zadań okienkowych to **formularz**: kilka pól, wybór opcji, przycisk, wynik w etykiecie lub w oknie komunikatu.",
        "Schemat obsługi przycisku jest zawsze ten sam: (1) odczytaj i sprawdź dane, (2) policz, (3) pokaż wynik.",
        "Stan pól wyboru sprawdzaj przez `== true`, bo `IsChecked` ma typ `bool?` (może być też pusty).",
        "Układ okna ma być **taki jak na ilustracji w arkuszu**: kolejność kontrolek, teksty, kolory. Egzaminator porównuje zrzut ekranu z wzorem.",
        "Po skończeniu zrób zrzut ekranu działającej aplikacji (z widocznym wynikiem) — dokumentacja wymaga go osobno.",
        "Zanim zamkniesz Visual Studio: **Zapisz wszystko** i sprawdź, czy folder projektu jest w miejscu wskazanym przez arkusz."
      ],
      code: `<!-- MainWindow.xaml -->
<Window x:Class="Kino.MainWindow"
        xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="Bilety do kina. Wykonał: 00000000000" Height="330" Width="320">
    <StackPanel Margin="15">
        <Label Content="Liczba biletów:"/>
        <TextBox x:Name="txtLiczba"/>

        <RadioButton x:Name="rbNormalny" GroupName="rodzaj" Content="Normalny (25 zł)"
                     IsChecked="True" Margin="0,10,0,0"/>
        <RadioButton x:Name="rbUlgowy" GroupName="rodzaj" Content="Ulgowy (18 zł)"/>

        <CheckBox x:Name="chk3D" Content="Seans 3D (+5 zł za bilet)" Margin="0,10,0,0"/>

        <Button x:Name="btnOblicz" Content="Oblicz cenę" Click="btnOblicz_Click" Margin="0,10,0,0"/>
        <Label x:Name="lblWynik" Content="Do zapłaty: 0 zł" FontWeight="Bold"/>

        <Button x:Name="btnZamow" Content="Zamów" Click="btnZamow_Click"/>
    </StackPanel>
</Window>

// MainWindow.xaml.cs (wnętrze klasy MainWindow)
private int doZaplaty = 0;

private void btnOblicz_Click(object sender, RoutedEventArgs e)
{
    // 1. odczyt i sprawdzenie danych
    if (!int.TryParse(txtLiczba.Text, out int liczba) || liczba <= 0)
    {
        MessageBox.Show("Podaj poprawną liczbę biletów", "Błąd");
        return;
    }

    // 2. obliczenia
    int cena = 25;
    if (rbUlgowy.IsChecked == true)
    {
        cena = 18;
    }
    if (chk3D.IsChecked == true)
    {
        cena += 5;
    }
    doZaplaty = liczba * cena;

    // 3. wynik
    lblWynik.Content = "Do zapłaty: " + doZaplaty + " zł";
}

private void btnZamow_Click(object sender, RoutedEventArgs e)
{
    MessageBox.Show("Zamówienie przyjęte. Kwota: " + doZaplaty + " zł", "Kino");
}`
    }
  ],
  cards: [
    ["Z jakich dwóch plików składa się okno WPF?", "`MainWindow.xaml` (wygląd w znacznikach XAML) i `MainWindow.xaml.cs` (kod C#, tzw. code-behind)."],
    ["Jak nadać kontrolce nazwę, żeby użyć jej w kodzie?", "`x:Name=\"txtImie\"`"],
    ["W jakiej właściwości jest tekst: Label, Button, TextBox?", "`Label` i `Button` → `Content`. `TextBox` → `Text`."],
    ["`StackPanel` a `Grid`", "`StackPanel` układa elementy jeden za drugim. `Grid` dzieli okno na wiersze i kolumny."],
    ["Jak umieścić kontrolkę w drugim wierszu i pierwszej kolumnie siatki?", "`Grid.Row=\"1\" Grid.Column=\"0\"` — numeracja od 0."],
    ["Jak podpiąć kliknięcie przycisku?", "W XAML `Click=\"btn_Click\"`, w kodzie `private void btn_Click(object sender, RoutedEventArgs e) { }`"],
    ["Jak bezpiecznie zamienić tekst z pola na liczbę?", "`int.TryParse(txt.Text, out int liczba)` — zwraca `false` zamiast wywalać program."],
    ["Jak wyświetlić okno z komunikatem?", "`MessageBox.Show(\"treść\", \"tytuł\");`"],
    ["Jak sprawdzić, czy pole wyboru jest zaznaczone?", "`if (chk.IsChecked == true)`"],
    ["Co wyróżnia grupę przycisków RadioButton?", "Wspólne `GroupName` (lub wspólny kontener) — zaznaczony może być tylko jeden."],
    ["Co oznacza szerokość kolumny `*`, `2*`, `Auto`?", "`*` — reszta miejsca, `2*` — dwa razy więcej niż `*`, `Auto` — tyle, ile potrzebuje zawartość."],
    ["Jak ustawić tytuł okna?", "Atrybut `Title` znacznika `<Window>`."]
  ],
  quiz: [
    { q: "W której właściwości kontrolki TextBox znajduje się wpisany tekst?", o: ["Text", "Content", "Value", "Caption"], e: "TextBox i TextBlock mają Text; Label i Button mają Content." },
    { q: "Który atrybut XAML pozwala odwołać się do kontrolki z kodu C#?", o: ["x:Name", "Id", "Class", "Tag"], e: "x:Name tworzy pole o tej nazwie w klasie okna." },
    { q: "Który kontener dzieli okno na wiersze i kolumny?", o: ["Grid", "StackPanel", "Canvas", "Border"], e: "Grid ma RowDefinitions i ColumnDefinitions." },
    { q: "Użytkownik zostawił puste pole, a kod wykonuje int.Parse(txt.Text). Co się stanie?", o: ["Program zgłosi wyjątek i się zakończy", "Wynikiem będzie 0", "Wynikiem będzie −1", "Nic, pole zostanie pominięte"], e: "Dlatego używa się int.TryParse, które zwraca false." },
    { q: "Jak wyświetlić okno dialogowe z komunikatem?", o: ["MessageBox.Show(\"tekst\");", "Console.WriteLine(\"tekst\");", "Alert.Show(\"tekst\");", "Window.Print(\"tekst\");"], e: "MessageBox.Show wyświetla modalne okno komunikatu." },
    { q: "Kontrolka w siatce ma Grid.Row=\"0\" Grid.Column=\"1\". Gdzie się znajduje?", o: ["Pierwszy wiersz, druga kolumna", "Drugi wiersz, pierwsza kolumna", "Pierwszy wiersz, pierwsza kolumna", "Poza siatką"], e: "Wiersze i kolumny numeruje się od 0." },
    { q: "Które zdarzenie obsługuje naciśnięcie przycisku?", o: ["Click", "Press", "TextChanged", "Loaded"], e: "Click — podpinane atrybutem Click w XAML." },
    { q: "Jak sprawdzić, czy RadioButton rbUlgowy jest wybrany?", o: ["rbUlgowy.IsChecked == true", "rbUlgowy.Selected", "rbUlgowy.Value == 1", "rbUlgowy.Text == \"true\""], e: "IsChecked ma typ bool?, więc porównuje się z true." }
  ]
};

/* ------------------------------------------------- APLIKACJA WEBOWA (REACT) */
const M_REACT = {
  id: "react", name: "Web: React", icon: "⚛️", codeLang: "React (JSX)",
  codeNote: "Ten kod wymaga Node.js i projektu React. Wklej go do pliku `src/App.js` (lub `App.jsx`), uruchom projekt i sprawdź w przeglądarce. Arkusze dopuszczają też Angular — jeśli uczysz się Angulara, potraktuj te lekcje jako opis tego, co aplikacja ma robić.",
  lessons: [
    {
      id: "react-1", t: "Projekt i pierwszy komponent",
      pts: [
        "W wersji webowej część II arkusza to aplikacja **front-end** w React lub Angular, zwykle z użyciem **Bootstrapa**.",
        "Nowy projekt: `npx create-react-app nazwa` albo `npm create vite@latest nazwa -- --template react`. Potem `cd nazwa`, `npm install bootstrap`, start: `npm start` (Vite: `npm run dev`).",
        "Komponent to **funkcja zwracająca JSX** — znaczniki podobne do HTML zapisane w JavaScripcie. Nazwa komponentu zaczyna się wielką literą.",
        "Zasady JSX: zwracasz **jeden element główny**; zamiast `class` piszesz `className`; każdy znacznik musi być zamknięty (`<br />`, `<input />`).",
        "W klamrach `{ }` wstawiasz wartości JavaScript: zmienne, obliczenia, wywołania funkcji.",
        "Bootstrap importujesz raz, na górze pliku. Potem używasz klas: `container`, `row`, `col`, `btn btn-primary`, `form-control`.",
        "**Na egzaminie:** folder `node_modules` jest ogromny — arkusz zwykle każe go pominąć przy pakowaniu projektu. Przeczytaj dokładnie, co ma trafić do archiwum."
      ],
      code: `import 'bootstrap/dist/css/bootstrap.min.css';

function Naglowek() {
  return <h1 className="text-primary">Moja aplikacja</h1>;
}

function App() {
  const autor = "00000000000";
  const rok = new Date().getFullYear();

  return (
    <div className="container">
      <Naglowek />
      <p>Wykonał: {autor}</p>
      <p>Za rok będzie {rok + 1}.</p>
      <button className="btn btn-primary">Przycisk Bootstrapa</button>
    </div>
  );
}

export default App;`
    },
    {
      id: "react-2", t: "Stan (useState) i zdarzenia",
      pts: [
        "Zwykła zmienna nie odświeża strony. Dane, które zmieniają się na ekranie, trzymaj w **stanie**: `const [wartosc, setWartosc] = useState(początkowa);`.",
        "Stan zmieniasz **wyłącznie** funkcją `setWartosc(nowa)` — wtedy React przerysowuje komponent.",
        "Zdarzenia zapisuje się camelCase: `onClick`, `onChange`, `onSubmit`. Podajesz **funkcję**, nie jej wywołanie: `onClick={dodaj}`, a nie `onClick={dodaj()}`.",
        "Gdy funkcja potrzebuje argumentu, użyj funkcji strzałkowej: `onClick={() => zmien(5)}`.",
        "`useState` trzeba zaimportować: `import { useState } from 'react';`.",
        "Renderowanie warunkowe: `{warunek && <p>tekst</p>}` albo `{warunek ? <A /> : <B />}`."
      ],
      code: `import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [licznik, setLicznik] = useState(0);
  const [polubione, setPolubione] = useState(false);

  function dodaj() {
    setLicznik(licznik + 1);
  }

  return (
    <div className="container">
      <h2>Kliknięcia: {licznik}</h2>
      <button className="btn btn-success" onClick={dodaj}>Dodaj 1</button>
      <button className="btn btn-secondary" onClick={() => setLicznik(0)}>Zeruj</button>

      <hr />

      <button className="btn btn-outline-danger" onClick={() => setPolubione(!polubione)}>
        {polubione ? "Cofnij polubienie" : "Polub"}
      </button>
      {polubione && <p>Dziękujemy za polubienie!</p>}
    </div>
  );
}

export default App;`
    },
    {
      id: "react-3", t: "Formularz kontrolowany",
      pts: [
        "To **najczęstsze zadanie webowe**: formularz, którego dane po zatwierdzeniu trafiają na stronę albo do konsoli przeglądarki (`console.log`).",
        "Pole kontrolowane: wartość pola pochodzi ze stanu (`value={imie}`), a każda zmiana aktualizuje stan (`onChange={e => setImie(e.target.value)}`).",
        "Pole wyboru (`checkbox`) używa `checked` i `e.target.checked` zamiast `value`.",
        "Lista rozwijana `<select>` też ma `value` i `onChange`. Opcje najwygodniej wygenerować z tablicy przez `map`.",
        "Formularz obsługujesz przez `onSubmit`. Pierwsza linia funkcji: `e.preventDefault();` — inaczej strona się przeładuje i stan zniknie.",
        "Atrybut `for` z HTML nazywa się w JSX `htmlFor`.",
        "Konsolę przeglądarki otwierasz klawiszem **F12** — jeśli arkusz każe wypisać dane w konsoli, zrzut ekranu musi ją pokazywać."
      ],
      code: `import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const kursy = ["Programowanie w C#", "Angular dla początkujących", "Kurs Django"];

  const [imie, setImie] = useState("");
  const [numerKursu, setNumerKursu] = useState(0);
  const [regulamin, setRegulamin] = useState(false);
  const [komunikat, setKomunikat] = useState("");

  function zapisz(e) {
    e.preventDefault();

    if (imie.trim() === "" || !regulamin) {
      setKomunikat("Podaj imię i zaakceptuj regulamin");
      return;
    }

    console.log(imie);
    console.log(kursy[numerKursu]);
    setKomunikat(imie + " — zapisano na kurs: " + kursy[numerKursu]);
  }

  return (
    <form className="container" onSubmit={zapisz}>
      <div className="mb-3">
        <label htmlFor="imie" className="form-label">Imię i nazwisko:</label>
        <input id="imie" type="text" className="form-control"
               value={imie} onChange={e => setImie(e.target.value)} />
      </div>

      <div className="mb-3">
        <label htmlFor="kurs" className="form-label">Kurs:</label>
        <select id="kurs" className="form-select"
                value={numerKursu} onChange={e => setNumerKursu(Number(e.target.value))}>
          {kursy.map((nazwa, indeks) => (
            <option key={indeks} value={indeks}>{nazwa}</option>
          ))}
        </select>
      </div>

      <div className="form-check mb-3">
        <input id="regulamin" type="checkbox" className="form-check-input"
               checked={regulamin} onChange={e => setRegulamin(e.target.checked)} />
        <label htmlFor="regulamin" className="form-check-label">Akceptuję regulamin</label>
      </div>

      <button type="submit" className="btn btn-primary">Zapisz do kursu</button>

      {komunikat !== "" && <p className="alert alert-info mt-3">{komunikat}</p>}
    </form>
  );
}

export default App;`
    },
    {
      id: "react-4", t: "Listy, filtrowanie, Bootstrap",
      pts: [
        "Listę elementów wyświetlasz przez `tablica.map(...)`. Każdy element listy musi mieć unikalny atrybut `key`.",
        "Tablicy w stanie **nie zmieniaj w miejscu** (`push`). Twórz nową: dodawanie `[...lista, nowy]`, usuwanie `lista.filter(...)`, zmiana `lista.map(...)`.",
        "Filtrowanie do wyświetlenia: `lista.filter(warunek).map(...)`.",
        "Dane startowe (np. tablica obiektów z arkusza) wpisz jako wartość początkową `useState`.",
        "Obrazy trzymaj w folderze `public` i odwołuj się przez `src=\"/plik.jpg\"` (albo importuj z `src`). Każdy obraz ma mieć `alt`.",
        "Siatka Bootstrapa: `row` + kolumny `col-4`, `col-md-6` (12 kolumn w wierszu). Karty: `card`, `card-body`, `card-title`."
      ],
      code: `import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [zadania, setZadania] = useState([
    { id: 1, tekst: "Powtórzyć algorytmy", zrobione: true },
    { id: 2, tekst: "Zrobić arkusz na czas", zrobione: false }
  ]);
  const [nowe, setNowe] = useState("");
  const [tylkoNiezrobione, setTylkoNiezrobione] = useState(false);

  function dodaj() {
    if (nowe.trim() === "") return;
    setZadania([...zadania, { id: Date.now(), tekst: nowe, zrobione: false }]);
    setNowe("");
  }

  function przelacz(id) {
    setZadania(zadania.map(z => z.id === id ? { ...z, zrobione: !z.zrobione } : z));
  }

  function usun(id) {
    setZadania(zadania.filter(z => z.id !== id));
  }

  const widoczne = tylkoNiezrobione ? zadania.filter(z => !z.zrobione) : zadania;

  return (
    <div className="container">
      <h2>Lista zadań ({zadania.length})</h2>

      <div className="input-group mb-3">
        <input className="form-control" value={nowe} onChange={e => setNowe(e.target.value)} />
        <button className="btn btn-primary" onClick={dodaj}>Dodaj</button>
      </div>

      <button className="btn btn-outline-secondary mb-3"
              onClick={() => setTylkoNiezrobione(!tylkoNiezrobione)}>
        {tylkoNiezrobione ? "Pokaż wszystkie" : "Pokaż tylko niezrobione"}
      </button>

      <ul className="list-group">
        {widoczne.map(z => (
          <li key={z.id} className="list-group-item d-flex justify-content-between">
            <span onClick={() => przelacz(z.id)}>
              {z.zrobione ? "✔ " : "○ "}{z.tekst}
            </span>
            <button className="btn btn-sm btn-danger" onClick={() => usun(z.id)}>Usuń</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;`
    }
  ],
  cards: [
    ["Co to jest komponent w React?", "Funkcja zwracająca JSX. Jej nazwa zaczyna się wielką literą."],
    ["Trzy zasady JSX", "Jeden element główny · `className` zamiast `class` · każdy znacznik zamknięty (`<input />`)."],
    ["Jak utworzyć stan?", "`const [wartosc, setWartosc] = useState(początkowa);` — po imporcie `useState` z `'react'`."],
    ["Jak zmienić stan?", "Tylko funkcją ustawiającą: `setWartosc(nowa)`. Zwykłe przypisanie nie odświeży strony."],
    ["`onClick={dodaj}` a `onClick={dodaj()}`", "Pierwsze przekazuje funkcję (wykona się po kliknięciu). Drugie wywołuje ją od razu przy rysowaniu — to błąd."],
    ["Jak zrobić pole tekstowe kontrolowane?", "`<input value={imie} onChange={e => setImie(e.target.value)} />`"],
    ["Czym różni się obsługa checkboxa od pola tekstowego?", "Używa `checked` i `e.target.checked` zamiast `value`."],
    ["Co robi `e.preventDefault()` w `onSubmit`?", "Blokuje przeładowanie strony po wysłaniu formularza."],
    ["Jak wyświetlić tablicę jako listę?", "`{tablica.map(el => <li key={el.id}>{el.nazwa}</li>)}` — każdy element potrzebuje `key`."],
    ["Jak dodać element do tablicy w stanie?", "`setLista([...lista, nowy])` — tworzysz nową tablicę zamiast `push`."],
    ["Jak usunąć element z tablicy w stanie?", "`setLista(lista.filter(el => el.id !== id))`"],
    ["Jak wyświetlić coś tylko pod warunkiem?", "`{warunek && <p>tekst</p>}` albo `{warunek ? <A /> : <B />}`"],
    ["Jak dodać Bootstrapa do projektu React?", "`npm install bootstrap`, a w kodzie `import 'bootstrap/dist/css/bootstrap.min.css';`"]
  ],
  quiz: [
    { q: "Którego atrybutu używa się w JSX zamiast class?", o: ["className", "cssClass", "styleClass", "class-name"], e: "class jest słowem zastrzeżonym JavaScriptu, stąd className." },
    { q: "Który zapis poprawnie tworzy stan licznika?", o: ["const [licznik, setLicznik] = useState(0);", "let licznik = useState(0);", "const licznik = new State(0);", "useState(licznik = 0);"], e: "useState zwraca parę: wartość i funkcję ustawiającą." },
    { q: "Jak poprawnie zwiększyć licznik będący stanem?", o: ["setLicznik(licznik + 1)", "licznik++", "licznik = licznik + 1", "useState(licznik + 1)"], e: "Stan zmienia się tylko funkcją ustawiającą — wtedy komponent się odświeża." },
    { q: "Po co w funkcji obsługującej onSubmit wywołuje się e.preventDefault()?", o: ["Żeby strona się nie przeładowała", "Żeby wyczyścić formularz", "Żeby wysłać dane na serwer", "Żeby zablokować przycisk"], e: "Domyślne wysłanie formularza przeładowuje stronę i kasuje stan." },
    { q: "Czego wymaga React dla każdego elementu listy tworzonej przez map?", o: ["Unikalnego atrybutu key", "Atrybutu id", "Atrybutu index", "Własnego komponentu"], e: "key pozwala Reactowi rozpoznawać elementy listy." },
    { q: "Który zapis poprawnie podpina kliknięcie?", o: ["onClick={zapisz}", "onClick={zapisz()}", "onclick=\"zapisz()\"", "click={zapisz}"], e: "Przekazuje się funkcję, a nazwy zdarzeń pisze camelCase." },
    { q: "Jak odczytać stan zaznaczenia pola checkbox w onChange?", o: ["e.target.checked", "e.target.value", "e.checked", "e.target.selected"], e: "Dla checkboxa liczy się właściwość checked." },
    { q: "Jak poprawnie dodać element do tablicy przechowywanej w stanie?", o: ["setLista([...lista, nowy])", "lista.push(nowy)", "lista = lista + nowy", "setLista(lista.push(nowy))"], e: "Trzeba utworzyć nową tablicę; push zmienia starą i nie odświeża widoku." }
  ]
};

/* ------------------------------------------------- DOKUMENTACJA I TESTY */
const M_DOK = {
  id: "dok", name: "Dokumentacja i testy", icon: "📋", codeLang: "wzór",
  codeNote: "Układ nagłówka, nazwy plików i folderów są zawsze podane w arkuszu — powyższy przykład pokazuje typową postać. Na egzaminie przepisz układ z arkusza co do znaku.",
  lessons: [
    {
      id: "dok-1", t: "Komentarz dokumentujący funkcję",
      pts: [
        "Część III arkusza to **dokumentacja** — łatwe punkty, które wielu zdających traci z pośpiechu. Zarezerwuj na nią ostatnie 20 minut.",
        "Arkusz wskazuje jedną funkcję lub metodę (czasem klasę) i każe poprzedzić ją **komentarzem nagłówkowym według podanego wzoru**.",
        "Typowe pola wzoru: nazwa funkcji · opis · parametry (nazwa i znaczenie każdego) · zwracany typ i opis · autor (Twój numer, nie nazwisko).",
        "Komentarz ma opisywać funkcję **taką, jaka jest w Twoim kodzie**: te same nazwy parametrów, ten sam typ wyniku. Jeśli funkcja nic nie zwraca, wpisz „brak”.",
        "Poza nagłówkiem kod ma być czytelny: **znaczące nazwy** zmiennych i funkcji (nie `a1`, `x2`, `fun`), wcięcia, podział na funkcje. To osobne kryteria oceniania.",
        "Znak komentarza zależy od języka: `#` w Pythonie, `//` lub `/* */` w C#, Javie i C++."
      ],
      code: {
        py: `# ******************************************************
# nazwa funkcji: nwd
# opis funkcji: oblicza największy wspólny dzielnik
#               dwóch liczb algorytmem Euklidesa
# parametry: a - pierwsza liczba całkowita
#            b - druga liczba całkowita
# zwracany typ i opis: int - największy wspólny dzielnik a i b
# autor: 00000000000
# ******************************************************
def nwd(a, b):
    while b != 0:
        reszta = a % b
        a = b
        b = reszta
    return a`,
        cs: `/******************************************************
 * nazwa funkcji: Nwd
 * opis funkcji: oblicza największy wspólny dzielnik
 *               dwóch liczb algorytmem Euklidesa
 * parametry: a - pierwsza liczba całkowita
 *            b - druga liczba całkowita
 * zwracany typ i opis: int - największy wspólny dzielnik a i b
 * autor: 00000000000
 ******************************************************/
static int Nwd(int a, int b)
{
    while (b != 0)
    {
        int reszta = a % b;
        a = b;
        b = reszta;
    }
    return a;
}`,
        java: `/******************************************************
 * nazwa funkcji: nwd
 * opis funkcji: oblicza największy wspólny dzielnik
 *               dwóch liczb algorytmem Euklidesa
 * parametry: a - pierwsza liczba całkowita
 *            b - druga liczba całkowita
 * zwracany typ i opis: int - największy wspólny dzielnik a i b
 * autor: 00000000000
 ******************************************************/
static int nwd(int a, int b) {
    while (b != 0) {
        int reszta = a % b;
        a = b;
        b = reszta;
    }
    return a;
}`,
        cpp: `/******************************************************
 * nazwa funkcji: nwd
 * opis funkcji: oblicza największy wspólny dzielnik
 *               dwóch liczb algorytmem Euklidesa
 * parametry: a - pierwsza liczba całkowita
 *            b - druga liczba całkowita
 * zwracany typ i opis: int - największy wspólny dzielnik a i b
 * autor: 00000000000
 ******************************************************/
int nwd(int a, int b) {
    while (b != 0) {
        int reszta = a % b;
        a = b;
        b = reszta;
    }
    return a;
}`
      }
    },
    {
      id: "dok-2", t: "Zrzuty ekranu, egzamin.txt, pliki",
      pts: [
        "**Zrzuty ekranu** dokumentują, że aplikacje działają. Mają obejmować **cały ekran z widocznym paskiem zadań** — wycięty fragment okna nie jest zaliczany.",
        "Nazwy i format zrzutów podaje arkusz (np. `konsola.jpg`, `desktop.jpg`, a przy kilku — `konsola1`, `konsola2`…). Rozszerzenie i wielkość liter mają znaczenie.",
        "Na zrzucie ma być widać **wynik działania** (uruchomiony program z danymi), nie sam kod.",
        "Plik `egzamin.txt` (nazwa z arkusza) to krótka informacja: **system operacyjny**, **środowiska programistyczne** i **języki programowania** użyte na egzaminie — z wersjami, jeśli arkusz o nie prosi.",
        "Wpisuj to, czego **naprawdę użyłeś** — osobno dla każdej aplikacji, jeśli pisałeś je w różnych narzędziach.",
        "Struktura folderów różni się między sesjami (np. `konsolowa/`, `desktopowa/` lub `webowa/`, `dokumentacja/`, czasem `testy/`). Zawsze twórz ją dokładnie według arkusza.",
        "Do folderów trafiają pliki źródłowe lub spakowane projekty, a jeśli powstały — także pliki wykonywalne. Na końcu sprawdź listę plików punkt po punkcie."
      ],
      code: `Przykładowa zawartość pliku egzamin.txt
(układ i wymagane informacje podaje arkusz)

Aplikacja konsolowa
  System operacyjny: Windows 11
  Środowisko programistyczne: Visual Studio 2022
  Język programowania: C#

Aplikacja desktopowa
  System operacyjny: Windows 11
  Środowisko programistyczne: Visual Studio 2022
  Język programowania: C# (WPF)


Przykładowa struktura folderu z wynikami (wariant z dokumentacją)

00000000000/
├── konsolowa/        kod źródłowy lub spakowany projekt, plik wykonywalny
├── desktopowa/       (albo webowa/ lub mobilna/ — zależnie od arkusza)
└── dokumentacja/
    ├── egzamin.txt
    ├── konsola.jpg   zrzut całego ekranu z paskiem zadań
    └── desktop.jpg`
    },
    {
      id: "dok-3", t: "Testy jednostkowe",
      pts: [
        "W części arkuszy zamiast (lub obok) dokumentacji pojawiają się **testy jednostkowe** funkcji z aplikacji konsolowej.",
        "Test jednostkowy to mała funkcja, która wywołuje testowany kod dla znanych danych i **porównuje wynik z oczekiwanym** za pomocą asercji.",
        "Schemat każdego testu: **Arrange** (przygotuj dane) → **Act** (wywołaj funkcję) → **Assert** (sprawdź wynik).",
        "Dobre przypadki testowe: typowa wartość, **wartości graniczne** (0, 1, pusta tablica, pierwsza i ostatnia dopuszczalna wartość) oraz dane niepoprawne.",
        "Każdy test sprawdza jedną rzecz i ma nazwę mówiącą, co sprawdza. Testy są od siebie niezależne.",
        "Narzędzia: Python `unittest`, C# MSTest lub NUnit, Java JUnit. W C++ najprościej użyć `assert` z `<cassert>` albo frameworka dostępnego na stanowisku.",
        "Wynik uruchomienia testów dokumentuje się **zrzutem ekranu** z listą zaliczonych testów. Więcej ćwiczeń z testowania znajdziesz w Laboratorium INF.04 (link u góry strony)."
      ],
      code: {
        py: `# plik test_main.py — uruchom:  python -m unittest
import unittest
from main import nwd, czy_pierwsza


class TestyFunkcji(unittest.TestCase):
    def test_nwd_typowe_liczby(self):
        wynik = nwd(48, 18)             # Act
        self.assertEqual(wynik, 6)      # Assert

    def test_nwd_z_zerem(self):
        self.assertEqual(nwd(7, 0), 7)

    def test_jeden_nie_jest_pierwsza(self):
        self.assertFalse(czy_pierwsza(1))

    def test_dwa_jest_pierwsza(self):
        self.assertTrue(czy_pierwsza(2))


if __name__ == "__main__":
    unittest.main()`,
        cs: `// projekt testów MSTest dodany do rozwiązania (z odwołaniem do projektu konsolowego)
using Microsoft.VisualStudio.TestTools.UnitTesting;

[TestClass]
public class TestyFunkcji
{
    [TestMethod]
    public void Nwd_TypoweLiczby()
    {
        int wynik = Matematyka.Nwd(48, 18);     // Act
        Assert.AreEqual(6, wynik);              // Assert (oczekiwana, rzeczywista)
    }

    [TestMethod]
    public void Nwd_ZZerem()
    {
        Assert.AreEqual(7, Matematyka.Nwd(7, 0));
    }

    [TestMethod]
    public void Jeden_NieJestPierwsza()
    {
        Assert.IsFalse(Matematyka.CzyPierwsza(1));
    }

    [TestMethod]
    public void Dwa_JestPierwsza()
    {
        Assert.IsTrue(Matematyka.CzyPierwsza(2));
    }
}`,
        java: `// JUnit 5 — plik TestyFunkcji.java w folderze testów
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class TestyFunkcji {
    @Test
    void nwdTypoweLiczby() {
        int wynik = Matematyka.nwd(48, 18);     // Act
        assertEquals(6, wynik);                 // Assert (oczekiwana, rzeczywista)
    }

    @Test
    void nwdZZerem() {
        assertEquals(7, Matematyka.nwd(7, 0));
    }

    @Test
    void jedenNieJestPierwsza() {
        assertFalse(Matematyka.czyPierwsza(1));
    }

    @Test
    void dwaJestPierwsza() {
        assertTrue(Matematyka.czyPierwsza(2));
    }
}`,
        cpp: `// najprostsza wersja: asercje z biblioteki standardowej
#include <cassert>
#include <iostream>
using namespace std;

int nwd(int a, int b);          // testowane funkcje (zdefiniowane w innym pliku)
bool czyPierwsza(int n);

void testNwdTypoweLiczby() {
    int wynik = nwd(48, 18);    // Act
    assert(wynik == 6);         // Assert
}

void testNwdZZerem() {
    assert(nwd(7, 0) == 7);
}

void testPierwszosc() {
    assert(czyPierwsza(1) == false);
    assert(czyPierwsza(2) == true);
}

int main() {
    testNwdTypoweLiczby();
    testNwdZZerem();
    testPierwszosc();
    cout << "Wszystkie testy zaliczone" << endl;
    return 0;
}`
      }
    }
  ],
  cards: [
    ["Jakie pola ma typowy nagłówek dokumentujący funkcję?", "Nazwa funkcji · opis · parametry · zwracany typ i opis · autor (numer zdającego)."],
    ["Co musi być widać na zrzucie ekranu z egzaminu?", "Cały ekran z paskiem zadań oraz działającą aplikację z wynikiem — nie sam kod i nie wycięty fragment."],
    ["Co wpisuje się do pliku egzamin.txt?", "System operacyjny, środowiska programistyczne i języki programowania faktycznie użyte na egzaminie."],
    ["Co oznacza „znaczące nazewnictwo”?", "Nazwy zmiennych i funkcji mówią, co przechowują lub robią (`sumaOcen`, `szukajMax`), a nie `a`, `x1`, `fun`."],
    ["Trzy kroki testu jednostkowego", "Arrange (przygotuj dane) → Act (wywołaj funkcję) → Assert (porównaj wynik z oczekiwanym)."],
    ["Co to są wartości graniczne w testach?", "Dane na krawędzi zakresu: 0, 1, wartość minimalna i maksymalna, pusta tablica — tam najczęściej kryją się błędy."],
    ["Co wpisać w nagłówku, gdy funkcja nic nie zwraca?", "W polu „zwracany typ i opis” wpisz „brak” (albo `void` — zgodnie ze wzorem z arkusza)."],
    ["Co wpisać w polu „autor”?", "Swój numer zdającego (PESEL / numer z naklejki) — nie imię i nazwisko."],
    ["FAIL a ERROR w wynikach testów", "FAIL — asercja się nie zgadza (zły wynik). ERROR — test przerwał wyjątek."],
    ["Jaka jest kolejność argumentów asercji równości w MSTest i JUnit?", "Najpierw wartość **oczekiwana**, potem rzeczywista: `Assert.AreEqual(6, wynik)` / `assertEquals(6, wynik)`."],
    ["Jak nazywa się metoda asercji równości w `unittest`?", "`self.assertEqual(wynik, oczekiwana)`", "py"],
    ["Jak uruchomić testy `unittest` z terminala?", "`python -m unittest`", "py"],
    ["Jakimi atrybutami oznacza się klasę i metodę testową w MSTest?", "`[TestClass]` i `[TestMethod]`", "cs"],
    ["Jaką adnotacją oznacza się metodę testową w JUnit?", "`@Test`", "java"],
    ["Jak zapisać asercję w C++ z biblioteki standardowej?", "`#include <cassert>` i `assert(warunek);`", "cpp"]
  ],
  quiz: [
    { q: "Co powinien obejmować zrzut ekranu dokumentujący działanie aplikacji?", o: ["Cały ekran z widocznym paskiem zadań", "Tylko okno aplikacji", "Tylko kod źródłowy", "Dowolny fragment z wynikiem"], e: "Zasady oceniania wymagają całego obszaru ekranu z paskiem zadań." },
    { q: "Co wpisuje się w polu „autor” komentarza dokumentującego?", o: ["Numer zdającego", "Imię i nazwisko", "Nazwę szkoły", "Nazwę środowiska programistycznego"], e: "Praca egzaminacyjna jest anonimowa — identyfikuje ją numer." },
    { q: "Które informacje zawiera plik egzamin.txt?", o: ["System operacyjny, środowiska programistyczne, języki programowania", "Kod źródłowy aplikacji", "Wyniki testów", "Hasło do archiwum"], e: "To krótka informacja o narzędziach użytych podczas egzaminu." },
    { q: "Funkcja w kodzie ma parametry (tablica, rozmiar), a w komentarzu opisano tylko „tablica”. Co z punktem?", o: ["Stracony — dokumentacja musi zgadzać się z kodem", "Zaliczony, bo komentarz istnieje", "Zaliczony, jeśli program działa", "Nie ma to znaczenia"], e: "Nagłówek ma opisywać wszystkie parametry rzeczywistej funkcji." },
    { q: "Która nazwa zmiennej spełnia wymóg znaczącego nazewnictwa?", o: ["liczbaUczniow", "x1", "zm", "aaa"], e: "Nazwa ma mówić, co zmienna przechowuje." },
    { q: "W jakiej kolejności przebiega test jednostkowy?", o: ["Przygotowanie danych → wywołanie → asercja", "Asercja → wywołanie → przygotowanie", "Wywołanie → przygotowanie → asercja", "Kolejność nie ma znaczenia"], e: "Arrange → Act → Assert." },
    { q: "Funkcja sprawdza, czy wiek ≥ 18. Który zestaw danych testowych jest najlepszy?", o: ["17, 18, 19", "30, 40, 50", "18, 18, 18", "100, 200, 300"], e: "Błędy najczęściej kryją się na granicy: tuż przed, na niej i tuż za nią." },
    { q: "Wynik testu to FAIL. Co to oznacza?", o: ["Asercja nie została spełniona — wynik różni się od oczekiwanego", "Test nie został uruchomiony", "Kod się nie skompilował", "Test trwał zbyt długo"], e: "ERROR oznaczałby wyjątek w trakcie testu; FAIL to niezgodność wyniku." }
  ]
};

const MODULES = [M_KON, M_OBI, M_ALG, M_WPF, M_REACT, M_DOK];

/* =========================================================================
   ZADANIA „ZRÓB SAM”
========================================================================= */
const LESSON_TASKS = {
  "kon-1": "Napisz program, który wczytuje długości dwóch boków prostokąta i wypisuje jego pole oraz obwód. Sprawdź, co się stanie, gdy zamiast liczby wpiszesz literę.",
  "kon-2": "Wczytaj liczbę n i wypisz wszystkie liczby od 1 do n podzielne przez 3. Potem wypisz tabliczkę mnożenia n × n (pętla w pętli).",
  "kon-3": "Wczytaj z klawiatury 5 liczb do tablicy. Wypisz je w odwrotnej kolejności, a potem najmniejszą z nich i jej indeks.",
  "kon-4": "Napisz funkcję zwracającą sumę cyfr liczby oraz funkcję sprawdzającą, czy napis jest palindromem. Program główny ma je tylko wywołać i wypisać wyniki.",
  "kon-5": "Wczytaj zdanie i policz, ile razy występuje w nim litera podana przez użytkownika. Potem wypisz zdanie bez spacji.",
  "obi-1": "Napisz klasę `Uczen` z polami imię i tablica ocen, konstruktorem oraz metodą zwracającą średnią ocen. Utwórz dwóch uczniów i wypisz ich średnie.",
  "obi-2": "Dodaj do klasy `Uczen` prywatne pole `id` nadawane automatycznie z pola statycznego (pierwszy uczeń 1, drugi 2…) i publiczną metodę, która je zwraca.",
  "obi-3": "Napisz klasę bazową `Figura` z metodą `pole()` oraz klasy pochodne `Kolo` i `Kwadrat`, które ją nadpisują. Wypisz pola figur zapisanych w jednej tablicy.",
  "obi-4": "Dodaj do klasy `Kosc` metodę zwracającą sumę wszystkich dotychczasowych rzutów. Rzuć kością 100 razy i policz, ile razy wypadła szóstka.",
  "alg-1": "Zmień sortowanie bąbelkowe na malejące i dodaj licznik zamian. Sprawdź, ile zamian jest potrzebnych dla tablicy już posortowanej, a ile dla odwróconej.",
  "alg-2": "Przerób sortowanie przez wybieranie na rosnące — z funkcją szukającą indeksu elementu **najmniejszego**. Tablicę 10 liczb wczytaj z klawiatury.",
  "alg-3": "Wczytaj n z klawiatury i wypisz, ile jest liczb pierwszych nie większych od n. Sprawdź wynik: do 100 jest ich 25.",
  "alg-4": "Napisz drugą wersję funkcji NWD — z odejmowaniem — i sprawdź, czy dla kilku par liczb obie wersje dają ten sam wynik.",
  "alg-5": "Rozszerz szyfr o wielkie litery (osobny zakres A–Z) i dodaj normalizację klucza, żeby działał także dla −3 i dla 30.",
  "alg-6": "Wypełnij tablicę 50 liczbami pseudolosowymi z zakresu 1–100, wypisz ją, a potem wyszukaj z wartownikiem liczbę podaną z klawiatury.",
  "wpf-1": "Zbuduj okno „Logowanie”: siatka 3 × 2 z etykietami „Login” i „Hasło”, dwoma polami oraz przyciskiem rozciągniętym na obie kolumny. W tytule okna wpisz swój numer.",
  "wpf-2": "Dodaj do okna listę rozwijaną z trzema pozycjami, dwa przyciski radiowe w jednej grupie i pole wyboru. Ustaw kolor tła okna i pogrubioną czcionkę przycisku.",
  "wpf-3": "Zrób kalkulator z czterema przyciskami (+ − × ÷). Puste pole lub dzielenie przez zero ma wyświetlić komunikat w oknie `MessageBox`, a nie zawiesić program.",
  "wpf-4": "Napisz od zera (bez podglądania) aplikację „Zamówienie pizzy”: rozmiar (3 przyciski radiowe z cenami), dodatki (2 pola wyboru), liczba sztuk, przycisk „Policz” i etykieta z ceną.",
  "react-1": "Utwórz projekt React, dodaj Bootstrapa i zrób stronę z nagłówkiem, akapitem ze swoim numerem i dwoma przyciskami w różnych kolorach Bootstrapa.",
  "react-2": "Zrób licznik z przyciskami +1, −1 i „Zeruj”. Licznik nie może spaść poniżej zera, a gdy przekroczy 10, pod spodem ma się pojawić napis „Dużo!”.",
  "react-3": "Napisz od zera formularz zamówienia: pole tekstowe, lista rozwijana z tablicy, pole wyboru i przycisk. Po zatwierdzeniu dane mają pojawić się pod formularzem i w konsoli przeglądarki.",
  "react-4": "Zrób galerię: tablica obiektów (nazwa, kategoria) w stanie, wyświetlana jako karty Bootstrapa. Dodaj przyciski filtrujące po kategorii i przycisk „Usuń” na każdej karcie.",
  "dok-1": "Weź funkcję sortującą z lekcji o sortowaniu przez wybieranie i napisz do niej pełny komentarz nagłówkowy. Sprawdź, czy nazwy parametrów w komentarzu zgadzają się z kodem.",
  "dok-2": "Uruchom dowolny swój program konsolowy, zrób zrzut **całego ekranu** z paskiem zadań, zapisz jako `konsola.jpg`, utwórz strukturę folderów jak w przykładzie i napisz własny plik `egzamin.txt`.",
  "dok-3": "Napisz trzy testy jednostkowe funkcji szyfrującej szyfrem Cezara: typowy tekst, zawinięcie alfabetu (litera „z”) i tekst ze spacją. Uruchom je i zrób zrzut z wynikiem."
};

/* =========================================================================
   UZUPEŁNIJ KOD (zadania z polem lang widać tylko dla wybranego języka)
========================================================================= */
const C_LIKE = ["cs", "java", "cpp"];
const DRILLS = {
  kon: [
    { lang: "py", q: "Zamień wczytany tekst na liczbę całkowitą.", code: "n = ___(input(\"Podaj n: \"))", a: ["int"] },
    { lang: "py", q: "Pętla ma przejść po liczbach od 1 do 10.", code: "for i in ___(1, 11):", a: ["range"] },
    { lang: "py", q: "Dodaj element na koniec listy.", code: "oceny.___(5)", a: ["append"] },
    { lang: "py", q: "Pobierz liczbę elementów listy.", code: "ile = ___(oceny)", a: ["len"] },
    { lang: "py", q: "Słowo kluczowe rozpoczynające definicję funkcji.", code: "___ suma(a, b):\n    return a + b", a: ["def"] },
    { lang: "cs", q: "Zamień wczytany tekst na liczbę całkowitą.", code: "int n = int.___(Console.ReadLine());", a: ["Parse"] },
    { lang: "cs", q: "Wypisz tekst i przejdź do nowej linii.", code: "Console.___(\"Wynik: \" + n);", a: ["WriteLine"] },
    { lang: "cs", q: "Pętla po wszystkich elementach tablicy.", code: "for (int i = 0; i < t.___; i++)", a: ["Length"] },
    { lang: "cs", q: "Dodaj element do listy List<int>.", code: "oceny.___(5);", a: ["Add"] },
    { lang: "cs", q: "Funkcja nic nie zwraca — jaki typ?", code: "static ___ Wypisz(int[] t)", a: ["void"] },
    { lang: "java", q: "Skaner ma czytać z klawiatury.", code: "Scanner sc = new Scanner(System.___);", a: ["in"] },
    { lang: "java", q: "Wczytaj liczbę całkowitą.", code: "int n = sc.___();", a: ["nextInt"] },
    { lang: "java", q: "Pętla po wszystkich elementach tablicy.", code: "for (int i = 0; i < t.___; i++)", a: ["length"] },
    { lang: "java", q: "Wypisz tekst i przejdź do nowej linii.", code: "System.out.___(\"Wynik: \" + n);", a: ["println"] },
    { lang: "java", q: "Dodaj element do listy ArrayList.", code: "oceny.___(5);", a: ["add"] },
    { lang: "cpp", q: "Wczytaj liczbę z klawiatury.", code: "___ >> n;", a: ["cin"] },
    { lang: "cpp", q: "Zakończ wypisywaną linię.", code: "cout << \"Wynik: \" << n << ___;", a: ["endl"] },
    { lang: "cpp", q: "Dołącz bibliotekę wejścia/wyjścia.", code: "#___ <iostream>", a: ["include"] },
    { lang: "cpp", q: "Dodaj element na koniec wektora.", code: "oceny.___(5);", a: ["push_back"] },
    { lang: "cpp", q: "Funkcja nic nie zwraca — jaki typ?", code: "___ wypisz(int t[], int n)", a: ["void"] }
  ],
  obi: [
    { lang: "py", q: "Nazwa konstruktora.", code: "class Prostokat:\n    def ___(self, a, b):", a: ["__init__"] },
    { lang: "py", q: "Klasa Pies ma dziedziczyć po klasie Zwierze.", code: "class Pies(___):", a: ["Zwierze"] },
    { lang: "py", q: "Pierwszy parametr każdej metody.", code: "def pole(___):\n    return self.a * self.b", a: ["self"] },
    { lang: "py", q: "Pole saldo ma być prywatne (podaj nazwę pola).", code: "self.___ = 0", a: ["__saldo"] },
    { lang: "cs", q: "Utwórz obiekt.", code: "Prostokat p = ___ Prostokat(3, 4);", a: ["new"] },
    { lang: "cs", q: "Pole dostępne tylko wewnątrz klasy.", code: "___ int saldo;", a: ["private"] },
    { lang: "cs", q: "Pole wspólne dla wszystkich obiektów klasy.", code: "public ___ int LiczbaKont = 0;", a: ["static"] },
    { lang: "cs", q: "Metoda pochodna nadpisuje metodę wirtualną.", code: "public ___ string DajGlos()", a: ["override"] },
    { lang: "java", q: "Utwórz obiekt.", code: "Prostokat p = ___ Prostokat(3, 4);", a: ["new"] },
    { lang: "java", q: "Pole dostępne tylko wewnątrz klasy.", code: "___ int saldo;", a: ["private"] },
    { lang: "java", q: "Pole wspólne dla wszystkich obiektów klasy.", code: "___ int liczbaKont = 0;", a: ["static"] },
    { lang: "java", q: "Klasa Pies dziedziczy po klasie Zwierze.", code: "class Pies ___ Zwierze {", a: ["extends"] },
    { lang: "cpp", q: "Dziedziczenie publiczne.", code: "class Pies : ___ Zwierze {", a: ["public"] },
    { lang: "cpp", q: "Sekcja składowych dostępnych tylko w klasie.", code: "class Konto {\n___:\n    int saldo;", a: ["private"] },
    { lang: "cpp", q: "Pole wspólne dla wszystkich obiektów klasy.", code: "___ int liczbaKont;", a: ["static"] },
    { lang: "cpp", q: "Metoda, którą klasy pochodne mogą nadpisać.", code: "___ string dajGlos() { return \"...\"; }", a: ["virtual"] }
  ],
  alg: [
    { lang: "py", q: "Sortowanie bąbelkowe rosnąco — kiedy zamienić sąsiadów?", code: "if t[j] ___ t[j + 1]:", a: [">"] },
    { lang: "py", q: "Algorytm Euklidesa — jakie działanie?", code: "reszta = a ___ b", a: ["%"] },
    { lang: "py", q: "Szyfr Cezara — ile liter ma alfabet łaciński?", code: "pozycja = (ord(znak) - ord(\"a\") + klucz) % ___", a: ["26"] },
    { lang: "py", q: "Sito Eratostenesa — warunek pętli zewnętrznej.", code: "while i * i ___ n:", a: ["<="] },
    ...C_LIKE.flatMap(lang => [
      { lang, q: "Sortowanie bąbelkowe rosnąco — kiedy zamienić sąsiadów?", code: "if (t[j] ___ t[j + 1])", a: [">"] },
      { lang, q: "Algorytm Euklidesa — jakie działanie?", code: "int reszta = a ___ b;", a: ["%"] },
      { lang, q: "Szyfr Cezara — ile liter ma alfabet łaciński?", code: "int pozycja = (znak - 'a' + klucz) % ___;", a: ["26"] },
      { lang, q: "Sito Eratostenesa — warunek pętli zewnętrznej.", code: "for (int i = 2; i * i ___ n; i++)", a: ["<="] }
    ])
  ],
  wpf: [
    { q: "Nadaj kontrolce nazwę dostępną w kodzie.", code: "<TextBox ___=\"txtImie\"/>", a: ["x:Name"] },
    { q: "Podepnij obsługę kliknięcia.", code: "<Button Content=\"OK\" ___=\"btnOk_Click\"/>", a: ["Click"] },
    { q: "Odczytaj tekst wpisany w pole.", code: "string imie = txtImie.___;", a: ["Text"] },
    { q: "Ustaw napis etykiety.", code: "lblWynik.___ = \"Gotowe\";", a: ["Content"] },
    { q: "Wyświetl okno komunikatu.", code: "MessageBox.___(\"Zapisano\");", a: ["Show"] },
    { q: "Bezpieczna zamiana tekstu na liczbę.", code: "if (int.___(txtWiek.Text, out int wiek))", a: ["TryParse"] },
    { q: "Sprawdź, czy pole wyboru jest zaznaczone.", code: "if (chkZgoda.___ == true)", a: ["IsChecked"] },
    { q: "Umieść etykietę w drugim wierszu siatki.", code: "<Label Grid.___=\"1\" Content=\"Wiek:\"/>", a: ["Row"] }
  ],
  react: [
    { q: "Utwórz stan.", code: "const [imie, setImie] = ___(\"\");", a: ["useState"] },
    { q: "Nadaj klasę CSS w JSX.", code: "<div ___=\"container\">", a: ["className"] },
    { q: "Podepnij kliknięcie.", code: "<button ___={zapisz}>Zapisz</button>", a: ["onClick"] },
    { q: "Odczytaj tekst wpisany w pole.", code: "<input value={imie} onChange={e => setImie(e.target.___)} />", a: ["value"] },
    { q: "Zablokuj przeładowanie strony po wysłaniu formularza.", code: "function zapisz(e) {\n  e.___();\n}", a: ["preventDefault"] },
    { q: "Wyświetl tablicę jako listę.", code: "{kursy.___(k => <li key={k}>{k}</li>)}", a: ["map"] },
    { q: "Z jakiego pakietu importuje się useState?", code: "import { useState } from '___';", a: ["react"] },
    { q: "Atrybut wymagany w elementach listy.", code: "<li ___={z.id}>{z.tekst}</li>", a: ["key"] }
  ],
  dok: [
    { q: "Jak nazywa się plik z informacją o systemie, środowisku i języku (typowa nazwa z arkuszy)?", code: "___", a: ["egzamin.txt"] },
    { q: "Pole nagłówka, w którym wpisujesz swój numer.", code: "nazwa funkcji: nwd\nopis funkcji: ...\nparametry: ...\nzwracany typ i opis: ...\n___: 00000000000", a: ["autor"] },
    { q: "Co musi być widoczne na dole zrzutu ekranu? (dwa słowa)", code: "___", a: ["pasek zadań", "pasek zadan"] },
    { q: "Trzeci krok testu jednostkowego.", code: "Arrange → Act → ___", a: ["Assert"] },
    { lang: "py", q: "Asercja równości w unittest.", code: "self.___(nwd(48, 18), 6)", a: ["assertEqual"] },
    { lang: "py", q: "Klasa bazowa testów.", code: "class TestyFunkcji(unittest.___):", a: ["TestCase"] },
    { lang: "cs", q: "Asercja równości w MSTest.", code: "Assert.___(6, wynik);", a: ["AreEqual"] },
    { lang: "cs", q: "Atrybut metody testowej w MSTest.", code: "[___]\npublic void Nwd_TypoweLiczby()", a: ["TestMethod"] },
    { lang: "java", q: "Asercja równości w JUnit.", code: "___(6, wynik);", a: ["assertEquals"] },
    { lang: "java", q: "Adnotacja metody testowej w JUnit (bez znaku @).", code: "@___\nvoid nwdTypoweLiczby()", a: ["Test"] },
    { lang: "cpp", q: "Asercja z biblioteki standardowej.", code: "___(nwd(48, 18) == 6);", a: ["assert"] },
    { lang: "cpp", q: "Nagłówek potrzebny do asercji.", code: "#include <___>", a: ["cassert"] }
  ]
};

/* =========================================================================
   PLAN NAUKI
========================================================================= */
const STAGES = [
  {
    id: "s1", w: 1, title: "Aplikacja konsolowa — podstawy języka", mod: "kon",
    goal: "W swoim języku piszę z pamięci program z wczytywaniem danych, pętlą, tablicą i funkcją.",
    manual: [
      ["s1a", "Wybierz jeden język na egzamin i zainstaluj środowisko takie jak w szkolnej pracowni"],
      ["s1b", "Napisz bez podglądania program: wczytaj 10 liczb, wypisz średnią i największą"]
    ]
  },
  {
    id: "s2", w: 1, title: "Klasy i obiekty", mod: "obi",
    goal: "Umiem napisać klasę z polami prywatnymi, konstruktorem, metodami i polem statycznym.",
    manual: [
      ["s2a", "Napisz klasę z dwoma konstruktorami (bez parametrów i z parametrami) i sprawdź oba"],
      ["s2b", "Przerób dowolny swój program z etapu 1 tak, żeby cała logika była w klasie"]
    ]
  },
  {
    id: "s3", w: 1.5, title: "Algorytmy egzaminacyjne", mod: "alg",
    goal: "Każdy z sześciu algorytmów umiem napisać z pamięci w osobnej funkcji lub metodzie.",
    manual: [
      ["s3a", "Napisz z pamięci oba sortowania — bez zaglądania do lekcji"],
      ["s3b", "Napisz z pamięci sito Eratostenesa i NWD, sprawdź wyniki na kartce"],
      ["s3c", "Poćwicz dodatkowo: silnia i ciąg Fibonacciego (pętlą i rekurencyjnie), wyszukiwanie binarne"]
    ]
  },
  {
    id: "s4", w: 1.5, title: "Aplikacja desktopowa", mod: "wpf",
    goal: "Buduję okno według ilustracji i obsługuję formularz z walidacją danych.",
    manual: [
      ["s4a", "Odtwórz okno z ilustracji dowolnego arkusza INF.04 z aplikacją desktopową (sam wygląd)"],
      ["s4b", "Dodaj do niego całą logikę i zrób zrzut działającej aplikacji"]
    ]
  },
  {
    id: "s5", w: 1.5, title: "Aplikacja webowa", mod: "react",
    goal: "Tworzę projekt, formularz kontrolowany i listę z tablicy — z pamięci, bez szukania składni.",
    manual: [
      ["s5a", "Utwórz projekt od zera i zmierz czas — na egzaminie ma to zająć kilka minut"],
      ["s5b", "Zrób część webową dowolnego arkusza INF.04 z aplikacją webową"]
    ]
  },
  {
    id: "s6", w: 1, title: "Dokumentacja i testy", mod: "dok",
    goal: "Nagłówek, zrzuty, egzamin.txt i testy jednostkowe robię bezbłędnie w 20 minut.",
    manual: [
      ["s6a", "Przerób 5 zadań w Laboratorium INF.04 (przypadki testowe + testy jednostkowe)"],
      ["s6b", "Zrób w Laboratorium „Próbę egzaminacyjną” i quiz o pliku egzamin.txt"]
    ]
  },
  {
    id: "s7", w: 1.5, title: "Całe arkusze na czas",
    goal: "Robię cały arkusz w 180 minut i zdobywam co najmniej 75% punktów.",
    manual: [
      ["s7a", "Zrób zadanie treningowe z zakładki „Egzamin praktyczny” (bez limitu czasu)"],
      ["s7b", "Arkusz praktyczny CKE z aplikacją desktopową — na czas (180 min)"],
      ["s7c", "Arkusz praktyczny CKE z aplikacją webową — na czas (180 min)"],
      ["s7d", "Arkusz praktyczny CKE z testami jednostkowymi — na czas, potem sprawdź się z zasadami oceniania"],
      ["s7e", "Rozwiąż 3 testy pisemne INF.04 z poprzednich lat (próg 50%)"]
    ]
  }
];

/* =========================================================================
   EGZAMIN PRAKTYCZNY
========================================================================= */
const PRACTICAL_STEPS = [
  ["p1", "0–10 min", "Przeczytaj CAŁY arkusz", "Wszystkie trzy części. Podkreśl nazwy klas, metod, plików i folderów, teksty komunikatów oraz to, co ma być na zrzutach."],
  ["p2", "10–15 min", "Przygotuj foldery", "Utwórz folder o nazwie z arkusza (numer zdającego) i podfoldery dokładnie według opisu. Projekty zakładaj od razu we właściwych miejscach."],
  ["p3", "15–70 min", "Aplikacja konsolowa", "Najpierw szkielet: klasa, pola, puste metody o nazwach z arkusza. Potem algorytm. Na koniec program główny i test na danych, dla których znasz wynik."],
  ["p4", "70–75 min", "Zrzut konsoli", "Uruchom program z przykładowymi danymi i zrób zrzut całego ekranu z paskiem zadań. Zapisz pod nazwą z arkusza."],
  ["p5", "75–100 min", "Druga aplikacja — wygląd", "Odtwórz układ z ilustracji: kontrolki, teksty, kolory, tytuł okna lub strony z Twoim numerem."],
  ["p6", "100–140 min", "Druga aplikacja — działanie", "Zdarzenia, odczyt pól, walidacja, wynik. Sprawdź puste pola i błędne dane — aplikacja nie może się zawiesić."],
  ["p7", "140–145 min", "Zrzut drugiej aplikacji", "Zrzut całego ekranu z widocznym wynikiem działania (i konsolą przeglądarki, jeśli arkusz tego wymaga)."],
  ["p8", "145–165 min", "Dokumentacja lub testy", "Komentarz nagłówkowy według wzoru, plik egzamin.txt, ewentualnie testy jednostkowe i zrzut z ich wynikiem."],
  ["p9", "165–180 min", "Kontrola końcowa", "Zapisz wszystko, spakuj projekty według arkusza (bez zbędnych folderów typu node_modules, jeśli tak napisano), sprawdź listę plików punkt po punkcie."]
];

const PRACTICAL_MISTAKES = [
  "Cały kod w funkcji `main` zamiast w klasie, metodach lub funkcjach wymaganych przez arkusz.",
  "Użycie gotowej funkcji (`sort`, `max`, `gcd`) zamiast własnej implementacji algorytmu wskazanego w arkuszu.",
  "Inne nazwy klas, metod, plików lub folderów niż w arkuszu.",
  "Nieznaczące nazwy zmiennych (`a`, `x1`, `tab2`) — czytelność kodu to osobne kryteria.",
  "Zrzut ekranu samego okna albo bez paska zadań; zrzut kodu zamiast działającego programu.",
  "Komentarz nagłówkowy niezgodny ze wzorem albo z rzeczywistą funkcją (inne parametry, zły typ wyniku).",
  "Brak pliku `egzamin.txt` albo wpisane narzędzia inne niż faktycznie użyte.",
  "Aplikacja okienkowa lub webowa zawiesza się po zostawieniu pustego pola (brak sprawdzania danych).",
  "Tytuł okna lub strony bez numeru zdającego, teksty i kolory „podobne” zamiast identycznych z arkuszem.",
  "Zbyt dużo czasu na pierwszą aplikację — druga i dokumentacja to duża część punktów. Trzymaj się podziału czasu."
];

const TRAINING_CONSOLE = {
  py: `class Wyniki:
    def __init__(self, liczba_wynikow):
        self.__tablica = [0] * liczba_wynikow

    def wczytaj(self):
        for i in range(len(self.__tablica)):
            self.__tablica[i] = int(input("Podaj wynik " + str(i + 1) + ": "))

    def __szukaj_indeksu_max(self, start):
        indeks = start
        for i in range(start + 1, len(self.__tablica)):
            if self.__tablica[i] > self.__tablica[indeks]:
                indeks = i
        return indeks

    # ******************************************************
    # nazwa funkcji: sortuj
    # opis funkcji: sortuje tablicę wyników malejąco
    #               metodą przez wybieranie
    # parametry: brak
    # zwracany typ i opis: brak
    # autor: 00000000000
    # ******************************************************
    def sortuj(self):
        for i in range(len(self.__tablica) - 1):
            indeks_max = self.__szukaj_indeksu_max(i)
            pomocnicza = self.__tablica[i]
            self.__tablica[i] = self.__tablica[indeks_max]
            self.__tablica[indeks_max] = pomocnicza

    def wypisz(self):
        print("Posortowane wyniki:", end=" ")
        for wynik in self.__tablica:
            print(wynik, end=" ")
        print()

    def ile_zaliczonych(self, prog):
        licznik = 0
        for wynik in self.__tablica:
            if wynik >= prog:
                licznik += 1
        return licznik


wyniki = Wyniki(6)
wyniki.wczytaj()
wyniki.sortuj()
wyniki.wypisz()
print("Liczba wyników zaliczonych:", wyniki.ile_zaliczonych(50))`,
  cs: `using System;

class Wyniki
{
    private int[] tablica;

    public Wyniki(int liczbaWynikow)
    {
        tablica = new int[liczbaWynikow];
    }

    public void Wczytaj()
    {
        for (int i = 0; i < tablica.Length; i++)
        {
            Console.Write("Podaj wynik " + (i + 1) + ": ");
            tablica[i] = int.Parse(Console.ReadLine());
        }
    }

    private int SzukajIndeksuMax(int start)
    {
        int indeks = start;
        for (int i = start + 1; i < tablica.Length; i++)
        {
            if (tablica[i] > tablica[indeks])
            {
                indeks = i;
            }
        }
        return indeks;
    }

    /******************************************************
     * nazwa funkcji: Sortuj
     * opis funkcji: sortuje tablicę wyników malejąco
     *               metodą przez wybieranie
     * parametry: brak
     * zwracany typ i opis: brak
     * autor: 00000000000
     ******************************************************/
    public void Sortuj()
    {
        for (int i = 0; i < tablica.Length - 1; i++)
        {
            int indeksMax = SzukajIndeksuMax(i);
            int pomocnicza = tablica[i];
            tablica[i] = tablica[indeksMax];
            tablica[indeksMax] = pomocnicza;
        }
    }

    public void Wypisz()
    {
        Console.Write("Posortowane wyniki: ");
        foreach (int wynik in tablica)
        {
            Console.Write(wynik + " ");
        }
        Console.WriteLine();
    }

    public int IleZaliczonych(int prog)
    {
        int licznik = 0;
        foreach (int wynik in tablica)
        {
            if (wynik >= prog)
            {
                licznik++;
            }
        }
        return licznik;
    }
}

class Program
{
    static void Main()
    {
        Wyniki wyniki = new Wyniki(6);
        wyniki.Wczytaj();
        wyniki.Sortuj();
        wyniki.Wypisz();
        Console.WriteLine("Liczba wyników zaliczonych: " + wyniki.IleZaliczonych(50));
    }
}`,
  java: `import java.util.Scanner;

class Wyniki {
    private int[] tablica;

    public Wyniki(int liczbaWynikow) {
        tablica = new int[liczbaWynikow];
    }

    public void wczytaj() {
        Scanner sc = new Scanner(System.in);
        for (int i = 0; i < tablica.length; i++) {
            System.out.print("Podaj wynik " + (i + 1) + ": ");
            tablica[i] = sc.nextInt();
        }
    }

    private int szukajIndeksuMax(int start) {
        int indeks = start;
        for (int i = start + 1; i < tablica.length; i++) {
            if (tablica[i] > tablica[indeks]) {
                indeks = i;
            }
        }
        return indeks;
    }

    /******************************************************
     * nazwa funkcji: sortuj
     * opis funkcji: sortuje tablicę wyników malejąco
     *               metodą przez wybieranie
     * parametry: brak
     * zwracany typ i opis: brak
     * autor: 00000000000
     ******************************************************/
    public void sortuj() {
        for (int i = 0; i < tablica.length - 1; i++) {
            int indeksMax = szukajIndeksuMax(i);
            int pomocnicza = tablica[i];
            tablica[i] = tablica[indeksMax];
            tablica[indeksMax] = pomocnicza;
        }
    }

    public void wypisz() {
        System.out.print("Posortowane wyniki: ");
        for (int wynik : tablica) {
            System.out.print(wynik + " ");
        }
        System.out.println();
    }

    public int ileZaliczonych(int prog) {
        int licznik = 0;
        for (int wynik : tablica) {
            if (wynik >= prog) {
                licznik++;
            }
        }
        return licznik;
    }
}

public class Main {
    public static void main(String[] args) {
        Wyniki wyniki = new Wyniki(6);
        wyniki.wczytaj();
        wyniki.sortuj();
        wyniki.wypisz();
        System.out.println("Liczba wyników zaliczonych: " + wyniki.ileZaliczonych(50));
    }
}`,
  cpp: `#include <iostream>
using namespace std;

class Wyniki {
private:
    static const int LICZBA_WYNIKOW = 6;
    int tablica[LICZBA_WYNIKOW];

    int szukajIndeksuMax(int start) {
        int indeks = start;
        for (int i = start + 1; i < LICZBA_WYNIKOW; i++) {
            if (tablica[i] > tablica[indeks]) {
                indeks = i;
            }
        }
        return indeks;
    }

public:
    void wczytaj() {
        for (int i = 0; i < LICZBA_WYNIKOW; i++) {
            cout << "Podaj wynik " << i + 1 << ": ";
            cin >> tablica[i];
        }
    }

    /******************************************************
     * nazwa funkcji: sortuj
     * opis funkcji: sortuje tablicę wyników malejąco
     *               metodą przez wybieranie
     * parametry: brak
     * zwracany typ i opis: brak
     * autor: 00000000000
     ******************************************************/
    void sortuj() {
        for (int i = 0; i < LICZBA_WYNIKOW - 1; i++) {
            int indeksMax = szukajIndeksuMax(i);
            int pomocnicza = tablica[i];
            tablica[i] = tablica[indeksMax];
            tablica[indeksMax] = pomocnicza;
        }
    }

    void wypisz() {
        cout << "Posortowane wyniki: ";
        for (int i = 0; i < LICZBA_WYNIKOW; i++) {
            cout << tablica[i] << " ";
        }
        cout << endl;
    }

    int ileZaliczonych(int prog) {
        int licznik = 0;
        for (int i = 0; i < LICZBA_WYNIKOW; i++) {
            if (tablica[i] >= prog) {
                licznik++;
            }
        }
        return licznik;
    }
};

int main() {
    Wyniki wyniki;
    wyniki.wczytaj();
    wyniki.sortuj();
    wyniki.wypisz();
    cout << "Liczba wyników zaliczonych: " << wyniki.ileZaliczonych(50) << endl;
    return 0;
}`
};

/* =========================================================================
   KONFIGURACJA TRENERA INF.04 (czytana przez trener.js)
========================================================================= */
const CONFIG = {
  key: "inf04_nauka_v1",
  badge: "INF.04",
  langs: [
    { id: "py", name: "Python" },
    { id: "cs", name: "C#" },
    { id: "java", name: "Java" },
    { id: "cpp", name: "C++" }
  ],
  links: [
    { href: "index.html", text: "🧪 Laboratorium testów" },
    { href: "nauka.html", text: "INF.03 · Trener" },
    { href: "warsztat-pc.html", text: "🖥️ Warsztat PC" }
  ],
  drillStrict: ["kon", "obi", "alg", "wpf", "react"],
  timerMin: 180,
  planHint: "Plan rozłoży 7 etapów na dni, które Ci zostały. Bez daty: ok. 10 tygodni po 4–5 godzin tygodniowo.",
  tightHint: "Zostało mniej niż 4 tygodnie — ucz się codziennie: algorytmy w swoim języku, jeden typ drugiej aplikacji dziennie i co kilka dni cały arkusz na czas.",
  rules: [
    ["Jeden język do konsoli", "Wybierz u góry Python, C#, Javę albo C++ i trzymaj się go do egzaminu. Lekcje, fiszki i ćwiczenia pokażą kod tylko w tym języku."],
    ["Typ drugiej aplikacji wybiera arkusz", "Może to być aplikacja desktopowa, webowa albo mobilna. Tu ćwiczysz desktopową (WPF) i webową (React); mobilnej ten trener nie obejmuje."],
    ["Pisz z pamięci", "Na egzaminie liczy się to, co umiesz napisać samodzielnie. Przykłady przepisuj ręcznie, a zadania „Zrób sam” rób z zamkniętą lekcją."],
    ["Dokumentacja to pewne punkty", "Nagłówek, zrzuty i egzamin.txt nie wymagają programowania — wystarczy dokładność. Zawsze zostaw na nie ostatnie 20 minut."]
  ],
  quizFooter: { h: "Laboratorium testowania i dokumentacji", p: "20 zadań z przypadkami testowymi, testami jednostkowymi w Pythonie i dokumentacją — uzupełnienie etapu 6.", href: "index.html", btn: "Otwórz laboratorium →" },
  facts: [
    ["Część pisemna (test przy komputerze)", "40 pytań · 60 min", "Jedna poprawna odpowiedź z czterech. Zdajesz od **50%** (20 punktów)."],
    ["Część praktyczna (przy komputerze)", "1 zadanie · 180 min", "Aplikacja konsolowa + druga aplikacja (desktopowa, webowa lub mobilna) + dokumentacja albo testy. Zdajesz od **75%** punktów."]
  ],
  factsNote: "Skład zadania zmienia się między sesjami (np. dokumentacja albo testy jednostkowe, różne nazwy folderów). Zasady swojej sesji sprawdź w komunikacie CKE i w szkole — a na egzaminie rób dokładnie to, co mówi arkusz.",
  training: {
    title: "Zadanie treningowe: „Wyniki egzaminu”",
    intro: "Ćwiczenie przygotowane w formacie arkusza praktycznego (to nie jest oficjalny arkusz CKE). Rozwiązania odsłaniaj dopiero po własnej próbie.",
    sections: [
      { h: "Część I. Aplikacja konsolowa",
        points: [
          "Napisz klasę `Wyniki` przechowującą w **prywatnej** tablicy 6 liczb całkowitych (wyniki egzaminu w procentach).",
          "Metoda publiczna wczytująca dane z klawiatury, z komunikatem „Podaj wynik N: ” dla kolejnych liczb.",
          "Metoda publiczna sortująca tablicę **malejąco** algorytmem **przez wybieranie**. Ma korzystać z osobnej, **prywatnej** metody zwracającej indeks największego elementu od podanej pozycji.",
          "Metoda publiczna wypisująca tablicę w jednej linii, poprzedzoną napisem „Posortowane wyniki: ”.",
          "Metoda publiczna zwracająca liczbę wyników nie mniejszych niż próg podany jako parametr.",
          "Program główny tworzy obiekt, wczytuje dane, sortuje, wypisuje tablicę oraz napis „Liczba wyników zaliczonych: ” z wynikiem dla progu 50.",
          "Dane testowe: `45 80 62 30 95 50` → `95 80 62 50 45 30`, zaliczonych: `4`."
        ],
        items: [{ label: "Pokaż przykładowe rozwiązanie (wybrany język)", code: TRAINING_CONSOLE, copy: true }] },
      { h: "Część II. Aplikacja desktopowa lub webowa",
        p: "Zrób jeden wariant, a następnego dnia drugi. Wzoruj się na lekcjach „Typowa aplikacja egzaminacyjna” (WPF) i „Formularz kontrolowany” (React).",
        points: [
          "Tytuł okna (lub nagłówek strony): „Rejestracja na egzamin. Wykonał: ” i Twój numer.",
          "Pola tekstowe „Imię” i „Nazwisko”, lista rozwijana „Kwalifikacja” z pozycjami INF.03 i INF.04, pole wyboru „Potwierdzam poprawność danych”, przycisk „Zapisz”.",
          "Po kliknięciu: puste imię lub nazwisko → komunikat „Uzupełnij dane”; niezaznaczone pole wyboru → komunikat „Potwierdź poprawność danych”.",
          "Dane poprawne → pod formularzem pojawia się tekst „Zapisano: Imię Nazwisko, INF.04” (z wpisanymi wartościami). W wersji webowej dane mają też trafić do konsoli przeglądarki.",
          "Wersja desktopowa: przycisk z białym tekstem na tle #2459C4. Wersja webowa: kontrolki ze stylami Bootstrapa."
        ],
        items: [] },
      { h: "Część III. Dokumentacja",
        points: [
          "Metodę sortującą poprzedź komentarzem według wzoru: nazwa funkcji, opis funkcji, parametry, zwracany typ i opis, autor.",
          "Zrób zrzuty całego ekranu z paskiem zadań: `konsola.jpg` (program po wypisaniu wyników) i `desktop.jpg` lub `web.jpg` (aplikacja po zapisaniu danych).",
          "Utwórz plik `egzamin.txt` z nazwą systemu operacyjnego, środowisk programistycznych i języków programowania użytych w obu aplikacjach.",
          "Ułóż wszystko w folderach: `konsolowa/`, `desktopowa/` lub `webowa/`, `dokumentacja/`."
        ],
        items: [] }
    ]
  },
  outro: { h: "Co dalej: prawdziwe arkusze", html: "<p>Najlepszym materiałem są arkusze praktyczne INF.04 z poprzednich sesji razem z zasadami oceniania — publikuje je Centralna Komisja Egzaminacyjna (<a href=\"https://cke.gov.pl\" target=\"_blank\" rel=\"noopener\">cke.gov.pl</a>, dział egzaminów zawodowych). Zrób co najmniej po jednym z aplikacją desktopową, webową i z testami jednostkowymi — na czas, a potem policz punkty według zasad oceniania.</p>" }
};

/* =========================================================================
   OCZEKIWANY WYNIK W KONSOLI — wygenerowany przez uruchomienie przykładów
   (identyczny we wszystkich czterech językach; dane wpisane z klawiatury
   pochodzą z pola stdin lekcji)
========================================================================= */
const LESSON_OUTPUT = {
  "kon-1": "Podaj imię: Ola\nPodaj wiek: 17\nWitaj, Ola!\nZa rok będziesz mieć 18 lat.\nIloraz całkowity: 3\nReszta z dzielenia: 2",
  "kon-2": "Podaj liczbę: 5\nLiczba 5 jest nieparzysta\nSuma liczb od 1 do 5 wynosi 15\nOdliczanie: 5\nOdliczanie: 4\nOdliczanie: 3\nOdliczanie: 2\nOdliczanie: 1",
  "kon-3": "Liczba elementów: 5\nPierwszy: 7 ostatni: 5\nSuma: 27\nNajwiększa: 9\nImię: Ala\nImię: Olek",
  "kon-4": "Liczba pierwsza: 2\nLiczba pierwsza: 3\nLiczba pierwsza: 5\nLiczba pierwsza: 7\nLiczba pierwsza: 11\nLiczba pierwsza: 13\nLiczba pierwsza: 17\nLiczba pierwsza: 19\n5! = 120",
  "kon-5": "Podaj słowo: Programowanie\nDługość: 13\nPierwsza litera: P\nWielkimi literami: PROGRAMOWANIE\nLiczba samogłosek: 6\nOd końca: einawomargorP\nTo nie jest palindrom",
  "obi-1": "Pole p1: 12\nObwód p1: 14\nPole p2: 25",
  "obi-2": "Brak środków\nSaldo: 70\nLiczba kont: 2",
  "obi-3": "Reks mówi: Hau!\nMruczek mówi: Miau!",
  "obi-4": "Rzut 1 wynik: 5\nRzut 2 wynik: 1\nRzut 3 wynik: 2\nRzut 4 wynik: 1\nRzut 5 wynik: 1\nSuma oczek: 10",
  "alg-1": "Przed: 64 25 12 22 11 90 5 37\nPo: 5 11 12 22 25 37 64 90",
  "alg-2": "Posortowane malejąco: 90 64 37 25 22 12 11 5",
  "alg-3": "Liczby pierwsze do 50: 2 3 5 7 11 13 17 19 23 29 31 37 41 43 47",
  "alg-4": "Podaj a: 48\nPodaj b: 18\nNWD(48, 18) = 6\nNWW = 144",
  "alg-5": "Podaj tekst: ala ma kota\nPodaj klucz: 3\nZaszyfrowane: dod pd nrwd\nOdszyfrowane: ala ma kota",
  "alg-6": "Podaj szukaną liczbę: 23\nZnaleziono na pozycji o indeksie 4"
};
