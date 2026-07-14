/* ============================================================
   AKTE UML — Die Klassenmodelle
   Detektiv-Lernspiel zu UML-Klassendiagrammen
   ============================================================ */

/* ---------- DATEN: FÄLLE (Module) ---------- */
/* unlockCode: Code, der nötig ist, um diese Akte zu öffnen (null = von Anfang an offen)
   rewardCode: Code, der nach erfolgreicher Lösung dieser Akte gezeigt wird
               und die jeweils nächste Akte freischaltet                       */

const cases = [
  {
    id:"c1",
    num:"Akte 001",
    title:"Die Grundlagen",
    teaser:"Was ist überhaupt ein Klassendiagramm – und was unterscheidet eine Klasse von einem Objekt?",
    unlockCode:null,
    rewardCode:"SPUR-014",
    content:`
      <h4>Tatbestand</h4>
      <p>Ein <b>Klassendiagramm</b> ist eine der wichtigsten Diagrammarten der UML (Unified Modeling Language). Es zeigt die <b>statische Struktur</b> eines Softwaresystems: welche Klassen es gibt, welche Eigenschaften (Attribute) und Fähigkeiten (Methoden) sie besitzen, und wie die Klassen miteinander in Beziehung stehen.</p>
      <div class="clue-box"><b>Hinweis 1:</b> "Statisch" bedeutet: Das Diagramm zeigt den Aufbau des Systems, nicht den zeitlichen Ablauf (dafür gäbe es z.B. Sequenzdiagramme).</div>

      <h4>Wozu braucht man das?</h4>
      <ul>
        <li>Als <b>Blaupause</b> für die spätere Programmierung – bevor der erste Code geschrieben wird</li>
        <li>Als <b>Kommunikationsmittel</b> im Team, damit alle dieselbe Vorstellung vom System haben</li>
        <li>Zur <b>Dokumentation</b> eines bestehenden Systems</li>
        <li>Häufiger Bestandteil von IHK-Prüfungsaufgaben in der Softwareentwicklung</li>
      </ul>

      <h4>Klasse vs. Objekt — der zentrale Unterschied</h4>
      <p>Eine <b>Klasse</b> ist ein Bauplan bzw. eine Schablone. Sie beschreibt, welche Attribute und Methoden alle Dinge dieser Art besitzen. Ein <b>Objekt</b> ist eine konkrete Ausprägung (Instanz) dieser Klasse – ein tatsächlich existierendes Exemplar mit konkreten Werten.</p>
      <div class="evidence-box">Klasse:   Fahrzeug
Objekte:  "mein roter Golf" (ein konkretes Auto)
          "Nachbars Fahrrad" (ein konkretes Fahrrad, andere Unterklasse)</div>
      <p>Merke: Eine Klasse existiert nur einmal im Modell, aber es können beliebig viele Objekte (Instanzen) von ihr erzeugt werden – so wie ein Bauplan für ein Haus und die vielen Häuser, die danach gebaut werden.</p>
      <div class="clue-box"><b>Hinweis 2:</b> In der Prüfung wird oft gefragt: "Ist X eine Klasse oder ein Objekt?" Frage dich: Ist es ein allgemeiner Typ (Klasse) oder ein konkretes, benennbares Einzelding (Objekt)?</div>
    `,
    questions:[
      {q:"Was zeigt ein UML-Klassendiagramm in erster Linie?",
       options:["Den zeitlichen Ablauf eines Programms","Die statische Struktur eines Systems (Klassen, Attribute, Methoden, Beziehungen)","Nur die Benutzeroberfläche einer Software","Die Netzwerkverkabelung eines Servers"],
       correct:1, expl:"Klassendiagramme sind Strukturdiagramme – sie zeigen den statischen Aufbau, nicht den Zeitverlauf."},
      {q:"Was ist der Unterschied zwischen einer Klasse und einem Objekt?",
       options:["Es gibt keinen Unterschied, die Begriffe sind austauschbar","Eine Klasse ist der Bauplan, ein Objekt eine konkrete Instanz davon","Ein Objekt ist immer größer als eine Klasse","Eine Klasse kann nur einmal, ein Objekt beliebig oft im Diagramm vorkommen"],
       correct:1, expl:"Die Klasse ist die Schablone, das Objekt die konkrete Ausprägung mit echten Werten."},
      {q:"Welches Beispiel beschreibt ein Objekt (keine Klasse)?",
       options:["Fahrzeug","Kunde","Mein roter Golf mit dem Kennzeichen BRB-XY 123","Bestellung"],
       correct:2, expl:"'Mein roter Golf...' ist ein konkretes, einzelnes Exemplar – also ein Objekt der Klasse 'Fahrzeug'."}
    ]
  },
  {
    id:"c2",
    num:"Akte 002",
    title:"Der Aufbau einer Klasse",
    teaser:"Drei Kästchen, ein Geheimnis: Wie ist eine Klasse im Diagramm aufgebaut?",
    unlockCode:"SPUR-014",
    rewardCode:"AKTE-227",
    content:`
      <h4>Tatbestand</h4>
      <p>Im Klassendiagramm wird jede Klasse als <b>Rechteck mit drei Bereichen (Kompartimenten)</b> dargestellt:</p>
      <div class="evidence-box">+-------------------------------+
|             Kunde              |   <- 1. Klassenname
+-------------------------------+
| - kundennummer : int           |
| - name : String                |   <- 2. Attribute
| # rabatt : double = 0.0        |
+-------------------------------+
| + bestellen(artikel: String)   |
| + rechnungAnzeigen() : void    |   <- 3. Methoden
+-------------------------------+</div>
      <h4>1. Der Kopf: Klassenname</h4>
      <p>Oben steht, fett und zentriert, der Name der Klasse. Namenskonvention: Großschreibung am Wortanfang (z.B. "Kunde", "Bestellung").</p>

      <h4>2. Die Mitte: Attribute</h4>
      <p>Attribute sind die Eigenschaften (Daten) einer Klasse. Die Schreibweise folgt einem festen Muster:</p>
      <div class="evidence-box">Sichtbarkeit  Name  :  Datentyp  [= Startwert]

Beispiel:     -     name  :  String
Beispiel:     #     rabatt : double = 0.0</div>
      <p>Typische Datentypen: <b>int</b> (Ganzzahl), <b>double</b> (Kommazahl), <b>String</b> (Text), <b>boolean</b> (wahr/falsch), <b>Date</b> (Datum).</p>

      <h4>3. Der Fuß: Methoden</h4>
      <p>Methoden beschreiben, was ein Objekt der Klasse tun kann. Schreibweise:</p>
      <div class="evidence-box">Sichtbarkeit  Name(Parameter: Typ)  :  Rückgabetyp

Beispiel:     +  bestellen(artikel: String) : void
Beispiel:     +  getRabatt() : double</div>
      <div class="clue-box"><b>Hinweis:</b> "void" bedeutet: die Methode gibt keinen Wert zurück, sie führt nur eine Aktion aus.</div>
    `,
    questions:[
      {q:"Aus wie vielen Kompartimenten besteht eine vollständige Klassendarstellung im UML-Diagramm?",
       options:["Zwei: Name und Attribute","Drei: Name, Attribute und Methoden","Vier: Name, Attribute, Methoden und Beziehungen","Nur eins: der Klassenname"],
       correct:1, expl:"Standardmäßig besteht die Darstellung aus drei Bereichen: Klassenname, Attribute, Methoden."},
      {q:"Welche Schreibweise für ein Attribut ist korrekt?",
       options:["String name -","name : String","- name : String","- String = name"],
       correct:2, expl:"Die korrekte Reihenfolge lautet: Sichtbarkeit, Name, Doppelpunkt, Datentyp – also '- name : String'."},
      {q:"Was steht im untersten Kompartiment einer Klasse?",
       options:["Die Attribute","Der Klassenname","Die Methoden (Operationen) der Klasse","Die Multiplizität"],
       correct:2, expl:"Der untere Bereich listet die Methoden/Operationen auf, die ein Objekt dieser Klasse ausführen kann."},
      {q:"Was bedeutet der Rückgabetyp 'void' bei einer Methode?",
       options:["Die Methode gibt eine Ganzzahl zurück","Die Methode gibt keinen Wert zurück","Die Methode ist privat","Die Methode hat keine Parameter"],
       correct:1, expl:"'void' zeigt an, dass die Methode lediglich eine Aktion ausführt, aber keinen Wert liefert."}
    ]
  },
  {
    id:"c3",
    num:"Akte 003",
    title:"Die Sichtbarkeiten",
    teaser:"Wer darf was sehen? Vier kleine Symbole entscheiden über Zugriffsrechte.",
    unlockCode:"AKTE-227",
    rewardCode:"CODE-356",
    content:`
      <h4>Tatbestand</h4>
      <p>Vor jedem Attribut und jeder Methode steht ein Symbol – die <b>Sichtbarkeit</b>. Sie regelt, von wo aus auf das Attribut bzw. die Methode zugegriffen werden darf. Dieses Prinzip nennt man <b>Kapselung (Encapsulation)</b>: interne Details werden versteckt, nur das Nötigste wird nach außen freigegeben.</p>

      <h4>Die vier Sichtbarkeiten</h4>
      <div class="evidence-box">+   public     -> von überall zugreifbar
-   private    -> nur innerhalb der eigenen Klasse
#   protected  -> innerhalb der Klasse UND ihrer Unterklassen (Vererbung)
~   package    -> nur innerhalb desselben Pakets (Namespace)</div>
      <ul>
        <li><b>+ public</b>: Jede andere Klasse im System darf darauf zugreifen. Wird meist für Methoden verwendet, die "nach außen" angeboten werden.</li>
        <li><b>- private</b>: Nur Methoden der eigenen Klasse dürfen darauf zugreifen. Attribute sind fast immer private – Zugriff erfolgt kontrolliert über öffentliche Methoden (Getter/Setter).</li>
        <li><b># protected</b>: Zugriff für die eigene Klasse und alle Unterklassen, die von ihr erben – aber nicht von außenstehenden Klassen.</li>
        <li><b>~ package</b>: Zugriff nur für Klassen im selben Paket (Ordner/Namespace), auch "Default-Sichtbarkeit" genannt.</li>
      </ul>
      <div class="clue-box"><b>Hinweis:</b> Merkregel für die Prüfung: <b>+</b> wie "für alle offen", <b>-</b> wie "verschlossen/minus Zugriff", <b>#</b> wie "Familienbande" (Vererbung), <b>~</b> wie "im selben Haus".</div>

      <h4>Warum ist das wichtig?</h4>
      <p>Kapselung schützt Daten vor unkontrolliertem Zugriff und macht Software wartbarer: Ändert sich die interne Umsetzung einer Klasse, muss der Rest des Systems nicht angepasst werden, solange die öffentliche Schnittstelle gleich bleibt.</p>
    `,
    questions:[
      {q:"Welches Symbol steht für 'private'?",
       options:["+","-","#","~"],
       correct:1, expl:"Ein Minus-Zeichen (-) markiert private Attribute oder Methoden."},
      {q:"Ein Attribut soll nur innerhalb der eigenen Klasse und in allen davon erbenden Unterklassen zugänglich sein. Welche Sichtbarkeit ist das?",
       options:["public (+)","private (-)","protected (#)","package (~)"],
       correct:2, expl:"protected (#) erlaubt Zugriff für die Klasse selbst und ihre Unterklassen bei Vererbung."},
      {q:"Was ist der Hauptzweck von Sichtbarkeiten (Kapselung)?",
       options:["Das Diagramm bunter zu machen","Daten und Methoden gezielt vor unkontrolliertem Zugriff zu schützen","Attribute schneller zu machen","Methoden komplett zu verstecken, sodass sie nie genutzt werden können"],
       correct:1, expl:"Kapselung schützt den internen Zustand einer Klasse und sorgt für kontrollierten, definierten Zugriff von außen."},
      {q:"Welche Sichtbarkeit erlaubt Zugriff nur innerhalb desselben Pakets?",
       options:["+","-","#","~"],
       correct:3, expl:"Die Tilde (~) steht für die Package-/Default-Sichtbarkeit."}
    ]
  },
  {
    id:"c4",
    num:"Akte 004",
    title:"Assoziation & Multiplizität",
    teaser:"Wie hängen zwei Klassen zusammen – und wie oft?",
    unlockCode:"CODE-356",
    rewardCode:"BEWEIS-481",
    content:`
      <h4>Tatbestand</h4>
      <p>Eine <b>Assoziation</b> ist eine strukturelle Beziehung zwischen zwei Klassen. Sie wird als einfache Linie zwischen den beiden Klassenrechtecken dargestellt und bedeutet: "Objekte dieser Klasse stehen mit Objekten der anderen Klasse in Verbindung."</p>
      <div class="evidence-box">+--------+                 +------------+
| Kunde  | 1 ---------- 0..* | Bestellung |
+--------+                 +------------+</div>
      <p>Assoziationen können <b>ungerichtet</b> (einfache Linie, beide Seiten kennen sich) oder <b>gerichtet</b> sein (Linie mit Pfeil, nur eine Seite "kennt" die andere).</p>

      <h4>Multiplizität — die Anzahl-Angabe</h4>
      <p>An jedem Ende der Verbindungslinie steht eine Zahl oder ein Zahlenbereich: die <b>Multiplizität</b>. Sie gibt an, mit wie vielen Objekten der anderen Klasse ein Objekt jeweils in Beziehung stehen kann.</p>
      <div class="evidence-box">1       -> genau eins
0..1    -> null oder eins (optional)
0..*  (oder *) -> beliebig viele, auch null
1..*    -> mindestens eins, beliebig viele
3       -> genau drei
2..5    -> zwischen zwei und fünf</div>
      <p>Im Beispiel oben bedeutet <b>Kunde 1 --- 0..* Bestellung</b>: Ein Kunde hat null oder beliebig viele Bestellungen. Eine Bestellung wiederum gehört zu genau einem Kunden.</p>
      <div class="clue-box"><b>Hinweis:</b> Die Multiplizität steht immer auf der Seite der Klasse, zu der sie sich zählen lässt – lies sie so: "Ein [Klasse links] hat [Multiplizität rechts] [Klasse rechts]."</div>

      <h4>Rollennamen</h4>
      <p>Zusätzlich können an den Enden der Linie <b>Rollennamen</b> stehen, die beschreiben, welche Rolle eine Klasse in dieser Beziehung einnimmt (z.B. "Auftraggeber", "Bearbeiter").</p>
    `,
    questions:[
      {q:"Was stellt eine Assoziation im Klassendiagramm dar?",
       options:["Eine Vererbungsbeziehung","Eine strukturelle Verbindung zwischen zwei Klassen","Einen Kommentar im Diagramm","Eine Methode innerhalb einer Klasse"],
       correct:1, expl:"Eine Assoziation zeigt, dass Objekte zweier Klassen strukturell miteinander in Beziehung stehen."},
      {q:"Was bedeutet die Multiplizität '0..*' an einem Assoziationsende?",
       options:["Genau null Objekte","Genau ein Objekt","Null oder beliebig viele Objekte","Mindestens zwei Objekte"],
       correct:2, expl:"'0..*' bedeutet: keine, eine oder beliebig viele Objekte – also optional und unbegrenzt."},
      {q:"Bei 'Kunde 1 --- 0..* Bestellung': Wie viele Kunden gehören zu genau einer Bestellung?",
       options:["Beliebig viele","Null oder einer","Genau einer","Mindestens zwei"],
       correct:2, expl:"Die '1' auf der Kunden-Seite bedeutet: Jede Bestellung gehört zu genau einem Kunden."},
      {q:"Welche Multiplizität passt zu 'mindestens ein, aber beliebig viele'?",
       options:["0..1","1","1..*","0..*"],
       correct:2, expl:"'1..*' verlangt mindestens ein Element, erlaubt aber beliebig viele weitere."}
    ]
  },
  {
    id:"c5",
    num:"Akte 005",
    title:"Aggregation vs. Komposition",
    teaser:"Zwei Rauten, zwei völlig unterschiedliche Abhängigkeiten.",
    unlockCode:"BEWEIS-481",
    rewardCode:"ZEUGE-509",
    content:`
      <h4>Tatbestand</h4>
      <p>Aggregation und Komposition sind Sonderformen der Assoziation. Beide beschreiben eine <b>"Ganzes-Teil"-Beziehung</b> ("hat-ein"), unterscheiden sich aber in der Stärke der Abhängigkeit. Beide werden mit einer <b>Raute (Diamant)</b> auf der Seite des "Ganzen" dargestellt.</p>

      <h4>Aggregation — die lose Beziehung</h4>
      <div class="evidence-box">+------------+   leere Raute   +-------------+
| Abteilung  |◇---------------| Mitarbeiter |
+------------+                +-------------+</div>
      <p>Eine <b>leere (weiße) Raute</b> am Ganzen steht für Aggregation. Die Teile können <b>unabhängig</b> vom Ganzen existieren und sogar mehreren "Ganzen" gleichzeitig zugeordnet sein.</p>
      <p><b>Beispiel:</b> Eine Abteilung besteht aus Mitarbeitern. Wird die Abteilung aufgelöst, existieren die Mitarbeiter trotzdem weiter (sie wechseln z.B. in eine andere Abteilung).</p>

      <h4>Komposition — die starke Beziehung</h4>
      <div class="evidence-box">+--------+   gefüllte Raute   +--------+
| Haus   |◆-------------------| Zimmer |
+--------+                    +--------+</div>
      <p>Eine <b>gefüllte (schwarze) Raute</b> steht für Komposition. Hier sind die Teile <b>existenzabhängig</b> vom Ganzen: Sie gehören exklusiv zu genau einem "Ganzen" und werden mit ihm zusammen erzeugt und zerstört.</p>
      <p><b>Beispiel:</b> Ein Haus besteht aus Zimmern. Wird das Haus abgerissen, verschwinden auch die Zimmer – sie können nicht eigenständig weiterexistieren.</p>

      <div class="clue-box"><b>Merksatz:</b> Leere Raute = "kann auch ohne das Ganze leben" (Aggregation). Gefüllte Raute = "stirbt mit dem Ganzen" (Komposition).</div>
    `,
    questions:[
      {q:"Wofür steht eine leere (weiße) Raute im Klassendiagramm?",
       options:["Für Vererbung","Für Aggregation","Für Komposition","Für ein Interface"],
       correct:1, expl:"Die leere Raute markiert die Aggregation – eine lose Ganzes-Teil-Beziehung."},
      {q:"Was ist der zentrale Unterschied zwischen Aggregation und Komposition?",
       options:["Es gibt keinen Unterschied","Bei der Komposition sind die Teile existenzabhängig vom Ganzen, bei der Aggregation nicht","Aggregation gibt es nur bei Vererbung","Komposition erlaubt mehr Multiplizitäten als Aggregation"],
       correct:1, expl:"Komposition bedeutet starke Abhängigkeit (Teile sterben mit dem Ganzen), Aggregation ist lose (Teile können unabhängig existieren)."},
      {q:"Welches Beispiel beschreibt am ehesten eine Komposition?",
       options:["Eine Abteilung und ihre Mitarbeiter","Ein Auto und seine Motor-Bauteile, die fest verbaut und ohne das Auto sinnlos sind","Ein Verein und seine Mitglieder","Ein Kunde und seine Bestellungen"],
       correct:1, expl:"Fest verbaute, nicht eigenständig existenzfähige Bauteile eines Autos sind ein klassisches Kompositionsbeispiel."},
      {q:"Was passiert bei einer Aggregation, wenn das 'Ganze' aufgelöst wird?",
       options:["Die Teile werden automatisch mit gelöscht","Die Teile können unabhängig weiter existieren","Das Diagramm wird ungültig","Es entsteht automatisch eine Vererbungsbeziehung"],
       correct:1, expl:"Bei der Aggregation ist die Bindung lose – die Teile bestehen auch ohne das Ganze weiter."}
    ]
  },
  {
    id:"c6",
    num:"Akte 006",
    title:"Vererbung, Abstrakte Klassen & Interfaces",
    teaser:"Der letzte Verdächtige: Wer erbt von wem – und was ist ein Interface?",
    unlockCode:"ZEUGE-509",
    rewardCode:"MOTIV-663",
    content:`
      <h4>Tatbestand</h4>
      <p><b>Vererbung (Generalisierung)</b> beschreibt eine "ist-ein"-Beziehung zwischen einer allgemeineren Oberklasse und einer spezielleren Unterklasse. Die Unterklasse erbt automatisch alle Attribute und Methoden der Oberklasse und kann eigene ergänzen oder überschreiben.</p>
      <div class="evidence-box">        +---------+
        |  Tier   |   (Oberklasse)
        +---------+
             △            <- hohler Dreieckspfeil
        ------+------
        |            |
   +--------+   +--------+
   |  Hund  |   | Katze  |   (Unterklassen)
   +--------+   +--------+</div>
      <p>Der <b>hohle (weiße) Dreieckspfeil</b> zeigt von der Unterklasse zur Oberklasse. Lies ihn als "ist ein(e)": Ein Hund <i>ist ein</i> Tier.</p>

      <h4>Abstrakte Klassen</h4>
      <p>Eine <b>abstrakte Klasse</b> kann nicht direkt instanziiert werden – es kann also kein Objekt direkt von ihr erzeugt werden. Sie dient nur als gemeinsame Basis für Unterklassen. Im Diagramm wird der Klassenname <b>kursiv</b> geschrieben. Abstrakte Klassen enthalten oft <b>abstrakte Methoden</b>: Diese haben nur eine Signatur (Namen, Parameter, Rückgabetyp), aber keine Implementierung – jede Unterklasse muss sie selbst implementieren.</p>
      <div class="clue-box"><b>Hinweis:</b> Beispiel: "Tier" könnte abstrakt sein mit der abstrakten Methode "lautGeben()". Was genau "lautGeben()" bedeutet, legt jede konkrete Unterklasse (Hund: "Wuff", Katze: "Miau") selbst fest.</div>

      <h4>Interfaces</h4>
      <p>Ein <b>Interface</b> (Schnittstelle) ist noch strikter als eine abstrakte Klasse: Es enthält <b>ausschließlich Methodensignaturen ohne Implementierung</b> und in der Regel keine Attribute. Es wird mit dem Stereotyp <b>&lt;&lt;interface&gt;&gt;</b> über dem Namen gekennzeichnet.</p>
      <div class="evidence-box">      +------------------+
      | <<interface>>    |
      |  Schwimmfaehig    |
      +------------------+
      | + schwimmen()     |
      +------------------+
              ┆△              <- gestrichelter Pfeil = "realisiert"
         +---------+
         |  Ente   |
         +---------+</div>
      <p>Eine Klasse, die ein Interface umsetzt, <b>realisiert</b> es – dargestellt durch einen <b>gestrichelten Pfeil mit hohlem Dreieck</b>. Die Klasse muss dann alle im Interface deklarierten Methoden konkret implementieren.</p>
      <div class="clue-box"><b>Merksatz:</b> Vererbung (durchgezogener Pfeil) = "ist ein". Realisierung eines Interfaces (gestrichelter Pfeil) = "verspricht, diese Fähigkeiten zu haben".</div>
    `,
    questions:[
      {q:"Welches Symbol zeigt eine Vererbungsbeziehung im Klassendiagramm an?",
       options:["Eine gefüllte Raute","Ein hohler (weißer) Dreieckspfeil an einer durchgezogenen Linie","Ein einfacher Pfeil ohne Spitze","Eine gestrichelte Linie ohne Pfeil"],
       correct:1, expl:"Der hohle Dreieckspfeil an einer durchgezogenen Linie zeigt von der Unterklasse zur Oberklasse."},
      {q:"Wie wird eine abstrakte Klasse im UML-Diagramm typischerweise dargestellt?",
       options:["Der Klassenname wird unterstrichen","Der Klassenname wird kursiv geschrieben","Der Klassenname wird in Klammern gesetzt","Es gibt keine besondere Kennzeichnung"],
       correct:1, expl:"Ein kursiv geschriebener Klassenname signalisiert: Diese Klasse ist abstrakt und kann nicht direkt instanziiert werden."},
      {q:"Was unterscheidet ein Interface von einer abstrakten Klasse am deutlichsten?",
       options:["Ein Interface kann instanziiert werden, eine abstrakte Klasse nicht","Ein Interface enthält ausschließlich Methodensignaturen ohne Implementierung und meist keine Attribute","Es gibt keinen Unterschied","Interfaces dürfen nicht vererbt werden"],
       correct:1, expl:"Interfaces sind reine Verträge über Methodensignaturen – ohne Implementierung und in der Regel ohne Attribute."},
      {q:"Wie wird die 'Realisierung' eines Interfaces dargestellt?",
       options:["Mit einer gefüllten Raute","Mit einem gestrichelten Pfeil mit hohlem Dreieck","Mit einer einfachen durchgezogenen Linie ohne Pfeil","Mit einem doppelten Pfeil"],
       correct:1, expl:"Die Realisierung eines Interfaces zeigt man durch einen gestrichelten Pfeil mit hohler Pfeilspitze."}
    ]
  },
  {
    id:"c7",
    num:"Akte 007",
    title:"Der ungelöste Fall",
    teaser:"Alle Spuren zusammenführen — der finale Abschlusstest.",
    unlockCode:"MOTIV-663",
    rewardCode:"FALL-GESCHLOSSEN",
    boss:true,
    content:`
      <h4>Letzte Zusammenfassung vor dem Abschlussverhör</h4>
      <p>Bevor die Akte geschlossen wird, hier noch einmal die komplette Symbol-Legende auf einen Blick:</p>
      <div class="evidence-box">Klasse (3 Kompartimente):   Name / Attribute / Methoden

Sichtbarkeiten:
  +  public      -  private     #  protected     ~  package

Beziehungen:
  ─────           Assoziation (einfache Verbindung)
  ─────▷          gerichtete Assoziation
  ◇─────          Aggregation (leere Raute = lose Bindung)
  ◆─────          Komposition (gefüllte Raute = starke Bindung)
  ───────△        Vererbung / Generalisierung (hohler Pfeil, durchgezogen)
  ┈┈┈┈┈┈┈△        Realisierung eines Interfaces (hohler Pfeil, gestrichelt)

Multiplizität:  1   0..1   0..*   1..*   n   n..m</div>
      <p>Im finalen Verhör wird alles kombiniert abgefragt: Grundlagen, Klassenaufbau, Sichtbarkeiten, Assoziation/Multiplizität, Aggregation/Komposition sowie Vererbung und Interfaces.</p>
      <div class="clue-box"><b>Letzter Hinweis:</b> Lies bei Diagramm-Fragen immer zuerst, welche Art von Linie/Symbol verwendet wird – das entscheidet meist schon über die richtige Antwort.</div>
    `,
    questions:[
      {q:"Ein Klassenname steht kursiv im Diagramm. Was bedeutet das?",
       options:["Es handelt sich um ein Interface","Es handelt sich um eine abstrakte Klasse","Die Klasse ist privat","Die Klasse hat keine Methoden"],
       correct:1, expl:"Kursive Schrift beim Klassennamen kennzeichnet eine abstrakte Klasse."},
      {q:"Zwischen 'Bibliothek' und 'Buch' besteht eine gefüllte Raute an der Bibliothek. Was folgt daraus?",
       options:["Es handelt sich um Aggregation, Bücher existieren auch ohne Bibliothek weiter","Es handelt sich um Komposition, die Bücher sind existenzabhängig von der Bibliothek","Es handelt sich um Vererbung","Es besteht gar keine Beziehung"],
       correct:1, expl:"Die gefüllte Raute steht für Komposition – eine starke, existenzabhängige Ganzes-Teil-Beziehung."},
      {q:"Ein Attribut ist mit '#' gekennzeichnet. Wer darf darauf zugreifen?",
       options:["Wirklich jede Klasse im System","Nur die eigene Klasse","Die eigene Klasse und ihre Unterklassen","Niemand, das Attribut ist komplett gesperrt"],
       correct:2, expl:"'#' steht für protected: Zugriff für die Klasse selbst und alle Unterklassen."},
      {q:"'Auto 1 --- 4 Reifen': Wie ist diese Multiplizität zu lesen?",
       options:["Ein Auto hat genau vier Reifen","Ein Reifen gehört zu vier Autos","Ein Auto hat beliebig viele Reifen","Vier Autos haben keinen Reifen"],
       correct:0, expl:"Die Zahl 4 auf der Reifen-Seite bedeutet: Ein Auto steht mit genau vier Reifen-Objekten in Beziehung."},
      {q:"Eine Klasse realisiert ein Interface. Welches Symbol zeigt das im Diagramm?",
       options:["Durchgezogene Linie mit hohlem Dreieck","Gestrichelte Linie mit hohlem Dreieck","Gefüllte Raute","Einfacher Pfeil ohne Spitze"],
       correct:1, expl:"Die Realisierung eines Interfaces wird stets als gestrichelte Linie mit hohler Pfeilspitze dargestellt."},
      {q:"Was ist der wichtigste Unterschied zwischen einer Assoziation allgemein und einer Aggregation/Komposition im Speziellen?",
       options:["Es gibt keinen Unterschied","Aggregation und Komposition sind spezielle Assoziationen, die eine Ganzes-Teil-Beziehung ausdrücken","Assoziationen dürfen keine Multiplizität haben","Nur Assoziationen können gerichtet sein"],
       correct:1, expl:"Aggregation und Komposition sind Sonderfälle der Assoziation mit der zusätzlichen Bedeutung 'Ganzes besteht aus Teilen'."}
    ]
  }
];

/* ---------- STATE ---------- */
let state = {
  unlocked: new Set([cases[0].id]),
  solved: new Set()
};

const PASS_THRESHOLD = 0.7; // 70% richtig nötig, um den Fall zu lösen und den Code zu erhalten

/* ---------- HILFSFUNKTIONEN ---------- */
function caseById(id){ return cases.find(c=>c.id===id); }

function rankFor(solvedCount, total){
  const pct = total ? solvedCount/total : 0;
  if(pct >= 1) return "Meisterdetektiv";
  if(pct >= 0.65) return "Chefinspektor";
  if(pct >= 0.35) return "Kommissar";
  if(pct > 0) return "Ermittler";
  return "Praktikant";
}

function updateHud(){
  document.getElementById('hudProgress').textContent = `${state.solved.size} / ${cases.length}`;
  document.getElementById('hudRank').textContent = rankFor(state.solved.size, cases.length);
}

/* ---------- INTRO / BRIEFING TEXT ---------- */
const introLines = [
"Fall-Nr. 8.1 — UML KLASSENMODELLE",
"",
"In der Ausbildungsabteilung sind mehrere Klassendiagramme",
"verschwunden. Zeugen berichten von seltsamen Symbolen:",
"Rauten, Dreiecken, gestrichelten Linien...",
"",
"Deine Aufgabe: Öffne Akte für Akte, sammle die Beweise,",
"bestehe jedes Verhör — und finde jeweils den Code, der",
"zur nächsten Akte führt.",
"",
"Bereit für den ersten Fall?_"
];

function typeIntro(){
  const el = document.getElementById('introText');
  let out = "";
  let li = 0, ci = 0;
  function step(){
    if(li >= introLines.length){ return; }
    const line = introLines[li];
    if(ci < line.length){
      out += line[ci]; ci++;
      el.innerHTML = out + '<span class="blink">_</span>';
      setTimeout(step, 12);
    } else {
      out += "\n"; li++; ci=0;
      setTimeout(step, 60);
    }
  }
  step();
}
typeIntro();

document.getElementById('openCaseBtn').addEventListener('click', ()=>{
  document.getElementById('intro').style.display = 'none';
  document.getElementById('app').classList.remove('app-hidden');
  updateHud();
  renderBoard();
});

/* ---------- AKTENÜBERSICHT (Board) ---------- */
const view = document.getElementById('view');

function renderBoard(){
  let html = `<p class="board-intro">Öffne eine Akte, um die Beweise zu sichten und das zugehörige Verhör zu bestehen. Gesperrte Akten benötigen den Code aus der vorherigen Akte.</p>`;
  html += `<div class="case-grid">`;
  cases.forEach(c=>{
    const unlocked = state.unlocked.has(c.id);
    const solved = state.solved.has(c.id);
    if(unlocked){
      html += `
        <div class="case-card" data-case="${c.id}">
          ${solved?'<div class="stamp-solved">GELÖST</div>':''}
          <div class="case-num">${c.num}${c.boss?' — Abschluss':''}</div>
          <h3>${c.title}</h3>
          <p>${c.teaser}</p>
          <button class="btn open-case-btn" data-case="${c.id}">Akte öffnen</button>
        </div>`;
    } else {
      html += `
        <div class="case-card locked" data-case="${c.id}">
          <div class="case-num">${c.num} — GESPERRT</div>
          <h3>???</h3>
          <p>Diese Akte ist verschlossen. Gib den Code aus der vorherigen Akte ein, um sie freizuschalten.</p>
          <div class="lock-row">
            <input type="text" class="code-input" placeholder="CODE EINGEBEN" id="input-${c.id}">
            <button class="btn btn-secondary unlock-btn" data-case="${c.id}">Entschlüsseln</button>
          </div>
          <div class="code-hint" id="hint-${c.id}"></div>
        </div>`;
    }
  });
  html += `</div>`;
  view.innerHTML = html;

  document.querySelectorAll('.open-case-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>renderCase(caseById(btn.dataset.case)));
  });
  document.querySelectorAll('.unlock-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>attemptUnlock(btn.dataset.case));
  });
  document.querySelectorAll('.code-input').forEach(inp=>{
    inp.addEventListener('keydown', e=>{
      if(e.key==='Enter') attemptUnlock(inp.id.replace('input-',''));
    });
  });
}

function attemptUnlock(caseId){
  const c = caseById(caseId);
  const inp = document.getElementById(`input-${caseId}`);
  const hint = document.getElementById(`hint-${caseId}`);
  const val = inp.value.trim().toUpperCase();
  if(val === c.unlockCode){
    state.unlocked.add(caseId);
    renderBoard();
  } else {
    inp.classList.add('error');
    hint.textContent = "Falscher Code. Löse die vorherige Akte, um den korrekten Code zu erhalten.";
    hint.classList.add('error-text');
    setTimeout(()=>inp.classList.remove('error'), 300);
  }
}

/* ---------- AKTENDETAIL (Lektion) ---------- */
function renderCase(c){
  const html = `
    <div class="crumbs" id="backToBoard">&larr; <span>Zurück zur Aktenübersicht</span></div>
    <div class="dossier">
      <div class="dossier-header">
        <div>
          <div class="case-num">${c.num}</div>
          <h2>${c.title}</h2>
        </div>
        <div class="dossier-stamp">IN BEARBEITUNG</div>
      </div>
      <div class="dossier-body">${c.content}</div>
      <div class="dossier-footer">
        <button class="btn btn-secondary" id="backBtn">&larr; Zurück</button>
        <button class="btn" id="toQuizBtn">Zum Verhör &rarr;</button>
      </div>
    </div>`;
  view.innerHTML = html;
  document.getElementById('backToBoard').addEventListener('click', renderBoard);
  document.getElementById('backBtn').addEventListener('click', renderBoard);
  document.getElementById('toQuizBtn').addEventListener('click', ()=>renderQuiz(c));
}

/* ---------- VERHÖR (Quiz) ---------- */
function renderQuiz(c){
  let qi = 0;
  let correctCount = 0;

  function renderQuestion(){
    const q = c.questions[qi];
    const html = `
      <div class="dossier">
        <div class="dossier-header">
          <div>
            <div class="case-num">${c.num} — Verhör</div>
            <h2>${c.boss ? 'Abschlussverhör' : 'Frage ' + (qi+1) + ' / ' + c.questions.length}</h2>
          </div>
          <div class="dossier-stamp">${c.boss ? 'FINALE' : (qi+1)+'/'+c.questions.length}</div>
        </div>
        <div class="dossier-body">
          <div class="interrogation-header">Zeugenbefragung</div>
          <div class="quiz-q">${q.q}</div>
          <div id="opts">
            ${q.options.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')}
          </div>
          <div class="feedback" id="fb"></div>
        </div>
        <div class="dossier-footer">
          <button class="btn btn-secondary" id="cancelBtn">&larr; Verhör abbrechen</button>
          <button class="btn" id="nextBtn" disabled>${qi < c.questions.length-1 ? 'Nächste Frage &rarr;' : 'Auswertung &rarr;'}</button>
        </div>
      </div>`;
    view.innerHTML = html;
    document.getElementById('cancelBtn').addEventListener('click', ()=>renderCase(c));

    let answered = false;
    document.querySelectorAll('.opt').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        if(answered) return;
        answered = true;
        const chosen = parseInt(btn.dataset.i);
        document.querySelectorAll('.opt').forEach((b,i)=>{
          b.disabled = true;
          if(i===q.correct) b.classList.add('correct');
          else if(i===chosen) b.classList.add('wrong');
        });
        const fb = document.getElementById('fb');
        fb.classList.add('show');
        if(chosen===q.correct){
          correctCount++;
          fb.classList.add('ok');
          fb.innerHTML = `<b>Zeuge bestätigt:</b> ${q.expl}`;
        } else {
          fb.classList.add('no');
          fb.innerHTML = `<b>Widerspruch im Protokoll:</b> ${q.expl}`;
        }
        document.getElementById('nextBtn').disabled = false;
      });
    });

    document.getElementById('nextBtn').addEventListener('click', ()=>{
      if(qi < c.questions.length-1){ qi++; renderQuestion(); }
      else { finishQuiz(); }
    });
  }

  function finishQuiz(){
    const pct = correctCount / c.questions.length;
    const passed = pct >= PASS_THRESHOLD;

    let bodyHtml = `
      <div class="result-screen">
        <div class="result-score">${correctCount} / ${c.questions.length}</div>
        <div class="result-msg">${Math.round(pct*100)}% richtig beantwortet — benötigt: ${Math.round(PASS_THRESHOLD*100)}%</div>`;

    if(passed){
      if(!state.solved.has(c.id)){
        state.solved.add(c.id);
      }
      bodyHtml += `
        <div class="code-reveal">
          <div class="label">Fall gelöst — Zugangscode gesichert</div>
          <div class="code">${c.rewardCode}</div>
        </div>
        <p class="result-msg">Notiere dir diesen Code — er schaltet die nächste Akte frei.</p>
        ${c.boss ? `<div class="badge-final">ALLE AKTEN GELÖST // FALL GESCHLOSSEN</div>` : ''}`;
    } else {
      bodyHtml += `<p class="result-msg" style="margin-top:14px;">Nicht genug Beweise gesichert. Sieh dir die Akte noch einmal an und versuche das Verhör erneut.</p>`;
    }
    bodyHtml += `</div>`;

    const html = `
      <div class="dossier">
        <div class="dossier-header">
          <div><div class="case-num">${c.num}</div><h2>Ermittlungsergebnis</h2></div>
          <div class="dossier-stamp">${passed?'GELÖST':'OFFEN'}</div>
        </div>
        <div class="dossier-body">${bodyHtml}</div>
        <div class="dossier-footer">
          <button class="btn btn-secondary" id="retryBtn">${passed ? 'Akte erneut lesen' : 'Verhör wiederholen'}</button>
          <button class="btn" id="boardBtn">Zur Aktenübersicht &rarr;</button>
        </div>
      </div>`;
    view.innerHTML = html;
    updateHud();

    document.getElementById('boardBtn').addEventListener('click', renderBoard);
    document.getElementById('retryBtn').addEventListener('click', ()=>{
      if(passed) renderCase(c); else renderQuiz(c);
    });
  }

  renderQuestion();
}
