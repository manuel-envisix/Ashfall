// Die achte Marke · Kapitel II bis VI. Kennungen und Wahlwerte bleiben beim Speichern stabil.
// Ortsangaben sind begehbare Stellen vor den Objekten, keine Zielpunkte in Innenwänden.
const steg = [-12, -19];
const bogen = [0, -29];
const archiv = [0, -43];
const wehr = [-14, -27];
const zisterne = [-14, -31];
const stollen = [14, -34];
const kapelle = [-11, -36];
const kran = [6.5, 2];
const uebung = [1, -6];

const ort = (at, label, text, extras = {}) => ({ at, label, text, ...extras });
const kiste = (at, label, text, extras) =>
  ort(at, label, text, { kind: "chest", ...extras });
const kraut = (at, label, text, extras) =>
  ort(at, label, text, { kind: "herb", ...extras });
const wahl = (value, label, text) => ({ label, value, text });
const wenn = (id, value) => (c) => c[id] === value;

export const stories = {
  H04: {
    title: "Der verschwundene Sold",
    owner: "Elric",
    intro:
      "„Die Acht? Ausschuss vom Gießer. Wenn du unbedingt zählen willst, such den Soldkasten. Sieben Mann warten seit Sonnenaufgang auf ihr Geld.“",
    steps: [
      kiste(
        [3, -2],
        "Zahlstand durchsuchen",
        "Die Bretter unter dem Tisch sind hell aufgeschürft. Die Kerbe endet genau unter dem Haken des Lastenkrans. Am Haken klebt rotes Wachs.",
      ),
      ort(
        kran,
        "Die Last am Kran sichern",
        "Die Last hängt schief. Unterleg zuerst den Kasten, lass dann das Seil nach. Erst wenn die Kette durchhängt, lässt sich der Haken lösen.",
        {
          sequence: ["Kasten unterlegen", "Seil nachlassen", "Haken lösen"],
        },
      ),
      kiste(
        [5, 7],
        "Der Schleifspur ins Lager folgen",
        "Der Lagerknecht will dich an der Tür abfangen. Hinter ihm knarrt eine lose Diele. Über die Speichertreppe kannst du hinter den Verschlag sehen.",
        {
          choices: [
            wahl(
              "witness",
              "Den Knecht mit dem Siegel konfrontieren",
              "„Ich sollte das Essen abrechnen. Der Hauptmann sagte, ich hätte einen Mund zu viel gezählt.“ Er zieht die Diele hoch.",
            ),
            wahl(
              "balcony",
              "Unbemerkt über die Treppe gehen",
              "Der Knecht hört die Schritte auf der Treppe und hält dich für den Zahlmeister. „Ich hab die achte schon rausgenommen!“",
            ),
          ],
        },
      ),
      ort(
        [5.8, 10],
        "Vom Absatz in den Verschlag schauen",
        "Ein loser Boden. An der Kante steckt eine zusammengefaltete Quittung. Vom Hof aus wäre sie unsichtbar geblieben.",
        { when: wenn("H04", "balcony") },
      ),
      kiste(
        [3.2, 8.5],
        "Sold und Marken zählen",
        "Sieben Lohntüten, alle quittiert. Acht Essensmarken. Die letzte trägst du neben deiner Acht ins Buch ein. Auf beiden klebt das Wachs von Elrics Siegel.",
      ),
    ],
    end: (c) =>
      c.H04 === "witness"
        ? "„Lass den Jungen da raus.“ Elric teilt den Sold auf, ohne eine einzige der sieben Tüten zu prüfen. Du behältst den Abdruck der achten Essensmarke."
        : "„Und wer hat dich da oben gesehen?“ Elric bemerkt seinen Fehler und zählt dir schweigend den Finderlohn aus. Sieben Löhne, acht Mahlzeiten.",
    xp: 45,
    coins: 6,
  },
  H05: {
    title: "Die erste Schicht",
    owner: "Bram",
    intro:
      "„Acht Leute? Dann such die Stelle, an der der achte stand. Nimm dir Werkzeug. Du bringst es hinterher zurück. Die Schlaufe kannst du behalten.“",
    steps: [
      kiste(
        [-4, 1.5],
        "Leihwerkzeug auswählen",
        "Auf Brams Bank liegen eine Zange, ein Fährtenbrett und zwei Gläser. Eine Probe genügt. Die spätere Waffenwahl steht dir bei jeder Lehre frei.",
        {
          choices: [
            wahl(
              "Bram",
              "Schmiede · Feuer und Eisen",
              "Die Bruchkanten am Keil stehen gegeneinander. Bram schiebt dir die Zange zu.",
            ),
            wahl(
              "Falk",
              "Jagd · Die Spur am Wasser",
              "Falk hat am unteren Pfad eine Kerbe in den Zaun geschnitten. Sie zeigt zum Steg.",
            ),
            wahl(
              "Mara",
              "Alchemie · Der Atem des Sees",
              "Die Gläser tragen je eine Kerbe am Boden. Mara wartet im Südviertel.",
            ),
          ],
        },
      ),
      ort(
        [-3.2, -2.5],
        "Den abgebrochenen Keil prüfen",
        "Erst kalt die Bruchflächen anpassen. Dann an der Esse bis zur Kirschglut wärmen. Zum Schluss ins Wasser, sagt Bram.",
        {
          when: wenn("H05", "Bram"),
          sequence: ["Kanten anpassen", "Kirschglut abwarten", "Abschrecken"],
        },
      ),
      ort(
        "Falk",
        "Falk nach dem Fährtenbrett fragen",
        "„Schau unter die unterste Bohle. Vier Zehen gehören dem Wolf. Die breite Rille kommt vom Nachziehen einer eisernen Stange.“",
        { when: wenn("H05", "Falk") },
      ),
      ort(
        steg,
        "Am Ufer die Spuren trennen",
        "Das Brett zeigt dir erst die Tiefe der Pfote. Daneben läuft eine Schleifspur aus dem Wasser direkt auf den trockenen Kies.",
        {
          when: wenn("H05", "Falk"),
          sequence: [
            "Pfote abmessen",
            "Schleifspur freilegen",
            "Kies absuchen",
          ],
        },
      ),
      ort(
        "Mara",
        "Mara die Gläser zeigen",
        "„Nimm das klare Wasser zuerst. Sonst bleibt der Grubenschlamm an deinen Händen. Ein Tropfen vom Stängel reicht.“",
        { when: wenn("H05", "Mara") },
      ),
      kraut(
        [-3.5, -4.7],
        "Oberhalb des Rads eine Probe ziehen",
        "Der Saft der Wassersterne bleibt im klaren Wasser blass. Das erste Glas bekommt einen weißen Faden.",
        { when: wenn("H05", "Mara") },
      ),
      ort(
        [-2, 13.8],
        "Am Ablauf die Proben vergleichen",
        "Leg die Gläser nebeneinander, brich den Stängel und gib den Saft ins zweite Glas. Das Wasser am Ablauf färbt sich rostrot.",
        {
          when: wenn("H05", "Mara"),
          sequence: ["Gläser anstellen", "Stängel brechen", "Saft eintropfen"],
        },
      ),
    ],
    end: (c) =>
      ({
        Bram: "Bram legt die beiden Hälften in deine Hand. „Siehst du das helle Korn? Der Keil hätte einen einzigen Probelauf halten sollen. Ich habe ihn selbst geschmiedet.“",
        Falk: "Im Kies lag der Abdruck einer Arbeitssohle. Der Wartungssteg wurde letzte Nacht benutzt. Bram zieht dir die Trageschlaufe fest.",
        Mara: "„Nur das Wasser aus der Grube schlägt so um.“ Bram betrachtet die Gläser. „Dann hat jemand einen zweiten Zulauf geöffnet.“",
      })[c.H05] + " Die Lehrprobe ist bestanden. Der Riemen gehört dir.",
    xp: 55,
    coins: 0,
  },
  H06: {
    title: "Wölfe vor dem Tor",
    owner: "Elric",
    intro:
      "„Einer der sieben fehlt bei der Auszahlung. Er sitzt am Waldzaun fest. Nimm am Übungsplatz eine Waffe und hol ihn da raus.“",
    steps: [
      kiste(
        uebung,
        "Am Übungsplatz eine Waffe nehmen",
        "Ein Ruf vom Zaun. Der Mann kann kaum auftreten. Wähle deinen ersten Kampfweg. Dein Lehrberuf bleibt davon unberührt.",
        {
          choices: [
            wahl(
              "club",
              "Vorhut · Knüppel mit Handschutz",
              "Die Lederschlaufe gehört über das Handgelenk. Am Zaun kannst du einen Wolf nach dem anderen abfangen.",
            ),
            wahl(
              "bow",
              "Waldläufer · Einfacher Bogen",
              "Vom freien Weg hast du Sicht bis zum Zaun. Halte die Wölfe auf Abstand.",
            ),
            wahl(
              "staff",
              "Zirkel · Haselstab",
              "Die Rinde ist vom Üben glatt. Richte das obere Ende auf den ersten Wolf und halte die Straße frei.",
            ),
          ],
        },
      ),
      ort(
        [-5, -8],
        "Den Bergmann hinter den Zaun lotsen",
        "„Hier drüben!“ Du legst einen blutigen Lappen an die Weggabelung. Der Bergmann kriecht unter der Strebe hindurch und wartet in Deckung.",
      ),
      { label: "Zwei Waldwölfe zurückschlagen", kill: "wolf", count: 2 },
      kiste(
        [-5, -8],
        "Den Bergmann aus der Deckung holen",
        "„Ich heiße Eno. Ilva hat die Notbremse gezogen. Sie blieb zurück, damit wir rauskonnten.“ Eno gibt dir einen blauen Faden. „Frag Falk nach dem unteren Pfad.“",
      ),
    ],
    end: "Elric streicht Enos Namen von der Vermisstenliste. „Ilva war nie auf meiner Schicht.“ Sein Daumen liegt genau dort, wo die nächste Zeile beginnen müsste.",
    xp: 65,
    coins: 10,
  },
  H07: {
    title: "Schwarzfangs Revier",
    owner: "Falk",
    intro:
      "„Der Leitwolf schläft neben einem warmen Luftschacht. Seit dem Sturm liegt da ein Stück Eisen. Ich brauch das Eisen. Was du mit dem Wolf machst, überlasse ich dir.“",
    steps: [
      ort(
        [-11, -30],
        "Am Nordufer die Fährte lesen",
        (c) =>
          (c.N03 === "sign"
            ? "Falks Warnzeichen weist dich an der Falle vorbei. "
            : c.N03 === "feed"
              ? "Jemand hat die Raufe frisch gefüllt. "
              : "") +
          "Ein breiter Abdruck führt hangaufwärts. Ein zweiter, kleiner als ein Daumen, verschwindet im Gras. Schwarzfang bewacht Junge.",
        {
          choices: [
            wahl(
              "bypass",
              "Über den Grat ablenken",
              "Vom oberen Pfad erreichst du einen morschen Ast. Wenn er ins Geröll fällt, hast du Zeit für den Bau.",
            ),
            wahl(
              "hunt",
              "Schwarzfang auf dem Nordweg stellen",
              "Die großen Pfotenabdrücke führen zur Feste. Der Bau liegt abseits davon am Westhang.",
            ),
          ],
        },
      ),
      ort(
        [-13, -38],
        "Am Grat den Ast lösen",
        "Das Gewicht hängt an einem Rindenstreifen. Drücke den Ast hoch, löse die Rinde und lass ihn ins Geröll rollen.",
        {
          when: wenn("H07", "bypass"),
          sequence: ["Ast anheben", "Rinde trennen", "Ins Geröll stoßen"],
        },
      ),
      {
        label: "Schwarzfang unterhalb der Feste stellen",
        kill: "boss",
        count: 1,
        when: wenn("H07", "hunt"),
      },
      kiste(
        [-6, -41],
        "Die Strebe am Bau bergen",
        "Warmes Wasser sickert aus einem Spalt. In der verbogenen Strebe findest du drei schräg eingeschlagene Kerben. Bram markiert so jedes Stück aus seiner Werkstatt.",
      ),
    ],
    end: (c) =>
      (c.H07 === "bypass"
        ? "„Die Jungen werden den Schlag noch eine Weile fürchten.“"
        : "Falk wickelt das Eisen in ein Stück Fell.") +
      " Er hält die Strebe gegen das Licht. „Die gehört zum kleinen Wehr. Warum fehlt das auf Neros Karte?“",
    xp: 65,
    coins: 8,
  },
  H08: {
    title: "Ein Weg für zwei Herren",
    owner: "Nero",
    intro:
      "„Ein Pfad verschwindet schnell unter Schnee. Auf Pergament braucht man ein Messer. Siehst du den Schornstein der Schmiede? Wir nehmen ihn als Peilpunkt.“",
    steps: [
      ort(
        wehr,
        "Vom roten Tuch am Wehr peilen",
        "Du spannst Neros rote Schnur vom Tuch zur Esse. Der Strich auf dem Pergament endet am Rand einer aufgerauten Stelle.",
      ),
      ort(
        [-12, -34],
        "Die zweite Linie vom Grat ziehen",
        "Die zweite Schnur kreuzt die erste genau dort, wo das Pergament fast durchsichtig ist. Unter dem dünnen Leder zeichnet sich ein Treppenlauf ab.",
      ),
      ort(
        "Nero",
        "Nero die ausradierte Treppe zeigen",
        "„Elric ließ mich den Wartungsweg abschaben. Solange ihn keiner fand, fragte auch keiner, wer da unten arbeitet. Ein gutes Blatt habe ich noch. Für wen soll ich es siegeln?“",
        {
          choices: [
            wahl(
              "watch",
              "An die Wache · Leitern am Nordbogen",
              "Die Wache schafft Leitern an den Bogen. Eno bekommt Geleit über das Ausfalltor.",
            ),
            wahl(
              "guild",
              "An die Händler · Zugang zum Lagerkeller",
              "Ein Fuhrmann lässt den Vorratswagen versetzen. Die Winde im Keller kann Eno unter dem Tor hindurchbringen.",
            ),
          ],
        },
      ),
      kiste([1.5, 5.5], "Die Abschrift am Botenstand abgeben", (c) =>
        c.H08 === "watch"
          ? "Die Stellvertreterin bindet das Blatt mit einer Lederschnur an ihre Leiter. „Ich warte am Bogen.“"
          : "Der Fuhrmann verbirgt das Siegel unter seinem Verband. „Klopf an der Kellerluke. Dreimal.“",
      ),
    ],
    end: "Nero schabt den letzten Fleck frei. „Der erste Absatz liegt direkt hinter dem kleinen Fall. Öffne die seitliche Rinne, ehe du den Ablauf ziehst.“",
    xp: 75,
    coins: 9,
  },
  H09: {
    title: "Hinter dem Donner",
    owner: "Lysa",
    intro:
      "„Als Kinder haben Ilva und ich durch die Wand geklopft. Die Kleine musste immer das letzte Wort haben. Ich konnte klopfen, wie ich wollte. Sie hat jedes Mal einen draufgesetzt.“",
    steps: [
      ort(
        steg,
        "Die kleine Schleuse öffnen",
        "Das verbogene Eisen passt unter den Hebel. Die seitliche Rinne nimmt den Druck auf. Erst dann darf der Ablauf aufgehen.",
        {
          sequence: ["Strebe einsetzen", "Seitenrinne öffnen", "Ablauf ziehen"],
        },
      ),
      ort(
        [-13, -19],
        "Die schwarzen Stufen am Steg prüfen",
        "Der Nebenfall weicht zurück. Auf den Stufen liegt Ruß. Durch ein Rohr hörst du den letzten Hammerschlag immer wieder. Probiere einen neuen Takt.",
        {
          choices: [
            wahl(
              "short",
              "Kurz · kurz · lang",
              "Zwei kleine Zacken und ein langer. Der Zeiger malt dieselben drei Zacken ein zweites Mal.",
            ),
            wahl(
              "long",
              "Lang · kurz · lang",
              "Ein langer Strich, ein kurzer, ein langer. Der Zeiger wiederholt alle drei.",
            ),
          ],
        },
      ),
      ort(
        [-10, -19],
        "Den Druckzeiger am Rohr ablesen",
        (c) =>
          (c.H09 === "short" ? "· · —" : "— · —") +
          "   Dann noch ein Ausschlag. Vier statt drei! Das Echo im Fels kennt nur die Wiederholung. Jemand sitzt noch am Rad.",
      ),
      kiste(
        [-9, -16],
        "Die Klinke am Wartungsgitter einhängen",
        (c) =>
          (c.N04 === "customs"
            ? "Am Zolltisch leuchtet eine der sechs Lampen. "
            : c.N04 === "hatch"
              ? "Unter der letzten Diele findest du den versprochenen Riegel. "
              : "") +
          "Knietief steht das Wasser hinter der Tür. Der Schacht fällt steil ab. Auf der Messlatte steht „Ablass nur von der Feste“. Du arretierst das Gitter für den Rückweg.",
      ),
    ],
    end: "Lysa hält einen Finger hoch. „Einen mehr. Ilva lebt.“ Während du erzählst, näht sie ein gestepptes Futter in deine Jacke. Die kleine Tasche im linken Saum passt genau um den Keil.",
    xp: 90,
    coins: 8,
  },
  H10: {
    title: "Der letzte Bote",
    owner: "Falk",
    intro: (c) =>
      "„Eno will aussagen. Sein Bein trägt ihn bis zur nächsten Deckung, weiter nicht. Geh vor und gib ihm jedes Mal ein Zeichen.“ " +
      (c.H08 === "watch"
        ? "Die Leitern der Wache stehen am Nordbogen."
        : "Der Fuhrmann hat die Kellerluke freigeräumt."),
    steps: [
      kiste(
        [-5, -8],
        "Eno am Waldzaun abholen",
        "Eno reißt einen Streifen vom Verband. „Wenn ich ihn hochhalte, bin ich in Deckung. Zweimal pfeifen heißt weiter. Und wenn es eng wird, warte ich hier.“",
      ),
      ort(
        bogen,
        "Den Wachen die Leiter sichern",
        "Zwei Wachen halten die Leiter aufrecht. Häng oben den Gurt ein, heb den Riegel an und winke erst dann Eno herüber.",
        {
          when: wenn("H08", "watch"),
          sequence: ["Gurt einhängen", "Riegel heben", "Eno heranwinken"],
        },
      ),
      kiste(
        [5, -6],
        "Durch die Luke zum Lastengang",
        "Auf drei kurze Schläge hin öffnet ein Fuhrmann die Luke. Der Verbandskorb hält sie für Eno offen. Die Handwinde am anderen Ende klemmt.",
        { when: wenn("H08", "guild") },
      ),
      ort(
        [4, -29],
        "Das Gegengewicht versetzen",
        "Spanne die Winde, bevor du den Bolzen ziehst. Wenn das Gewicht unten ist, gib Eno das Zeichen.",
        {
          when: wenn("H08", "guild"),
          sequence: ["Winde spannen", "Bolzen ziehen", "Zweimal pfeifen"],
        },
      ),
      ort(
        zisterne,
        "Enos Aussage an der Zisterne aufnehmen",
        (c) =>
          (c.H08 === "watch"
            ? "Die Wache reicht Eno eine Hand. "
            : "Der Fuhrmann zieht den leeren Korb herein. ") +
          "„Ich hab Ilva abgelöst, als das Rad noch lief. Sie sollte nur einen einzigen Hub prüfen. Danach hat der Hauptmann ihr das Geld für die Nacht aus eigener Tasche gegeben.“",
      ),
    ],
    end: "Falk schiebt die Aussage unter sein Wams. „Die Schicht ist im Archiv eingetragen. Brams Schlüssel passt an die Lieferantentür der Feste. Zeig ihm den Verband, er kennt den Stich.“",
    xp: 75,
    coins: 10,
  },
  H11: {
    title: "Die Unterschrift",
    owner: "Bram",
    intro:
      "„Ich habe nie eine Reparatur abgerechnet, nur den Keil. Nimm den Werkhofschlüssel. Im Archiv steht mein Name auf der ersten Seite. Sieh nach, wessen Name darunter steht.“",
    steps: [
      ort(
        [-5, -42],
        "Den Lieferanteneingang öffnen",
        "Der schwere Schlüssel greift. Im Türsturz stehen zwei eiserne Wächter. Ihre Gelenke führen mit Ketten zu einer Falltür im Boden.",
      ),
      kiste(
        archiv,
        "Die Reparaturrechnung prüfen",
        "Unter Brams Beleg für einen Probelauf sitzt ein zweites Blatt. „Gegengewicht erneuert, voll belastbar.“ Darunter Elrics Unterschrift. Die Tinte hat aufs Lohnbuch abgefärbt.",
      ),
      kiste(
        [3, -43],
        "Die achte Lohnzeile sichern",
        "Im schrägen Licht lässt sich der gestrichene Eintrag lesen. „Ilva, Handwache.“ Zwei Belege genügen. Hinter dem Band steckt noch der Nachtbefehl. Die Ketten spannen sich.",
        {
          choices: [
            wahl(
              "ledger",
              "Mit zwei Belegen zur Falltür",
              "Du schiebst das Lohnbuch unter den Arm. Die rechte Wache holt aus.",
            ),
            wahl(
              "order",
              "Noch den Nachtbefehl bergen",
              "Die Klappe am Schreibpult springt auf. Ein Stiefel setzt sich in Bewegung.",
            ),
          ],
        },
      ),
      kiste(
        [5, -40],
        "Den Nachtbefehl abschreiben",
        "„Beim nächsten Frost meiden die Fuhrleute den Pass. Er darf nicht schließen. Die Handwache bleibt unter uns.“ Das gestrichene Datum ist die Sturmnacht.",
        { when: wenn("H11", "order") },
      ),
      ort(
        [2, -40],
        "Die Eidwachen voneinander trennen",
        "Die Bodenkette hebt die Falltür. Zieh sie straff, drück die Klinke ein und schlüpfe an den getrennten Wächtern vorbei.",
        { sequence: ["Kette spannen", "Klinke eindrücken", "Durchschlüpfen"] },
      ),
      ort(
        "Elric",
        "Marke und Rechnung auf den Tisch legen",
        (c) =>
          "„Ich habe die Reparatur bestätigt. Die Handwache hätte bei jeder Prüfung verraten, dass das Gewicht noch gebrochen ist.“ " +
          (c.H11 === "order"
            ? "Elric sieht die Abschrift. „Bei einer Sperre wären die Fuhrleute fort gewesen. Dann hätte im Winter das ganze Tal gehungert.“"
            : "Auf die Frage nach dem Grund sieht er zum Südtor und schweigt."),
      ),
    ],
    end: (c) =>
      "„Ich hätte den Keil wieder mitnehmen müssen.“ Bram gibt dir einen sauberen Bogen für Elrics Unterschrift. " +
      (c.H11 === "order"
        ? "„Schreib auch auf, was er über die Fuhrleute gesagt hat.“"
        : "„Was du nicht belegen kannst, lässt du aus.“"),
    xp: 85,
    coins: 8,
  },
  H12: {
    title: "Aussage gegen Aussage",
    owner: "Lysa",
    intro:
      "„Sieben Menschen haben meine Schwester gesehen. Und trotzdem brauchte es ein Blatt Papier. Du hast Elric gehört. Wer soll die Aussage zuerst bekommen?“",
    steps: [
      ort(
        "Elric",
        "Elric die Aussage vorlegen",
        "Elric legt die Hand auf das Abzeichen. „Wenn du mich jetzt vor die Leute stellst, übernimmt die Stellvertreterin. Wenn Lysa das Blatt versiegelt, bleibe ich bis zum Morgen.“",
        {
          choices: [
            wahl(
              "public",
              "Vor den sieben Arbeitern aussagen lassen",
              "Elric geht zu den sieben am Markttisch. Noch bevor er spricht, nimmt er das Zeichen der Wache vom Kragen.",
            ),
            wahl(
              "sealed",
              "Lysa das Geständnis anvertrauen",
              "Elric setzt seinen Namen unter die Aussage und wickelt den Ablassschlüssel in das Papier.",
            ),
          ],
        },
      ),
      kiste(
        [1, 4],
        "Das Kommando am Markttisch übergeben",
        "Sieben Unterschriften stehen unter Elrics Namen. Die Stellvertreterin nimmt das Abzeichen und legt dir den Schlüssel zum Ablass auf die Hand.",
        { when: wenn("H12", "public") },
      ),
      ort(
        "Lysa",
        "Den Umschlag mit blauem Garn versiegeln",
        "Lysa zieht den Faden zweimal durchs Siegel. „Morgen liest er das hier selbst vor. Jetzt nimm den Schlüssel.“",
        { when: wenn("H12", "sealed") },
      ),
      ort(
        wehr,
        "Den Pegel im Wehrhaus senken",
        "Die rote Kerbe markiert die Kapellenschwelle. Schließe erst das Schloss auf, zieh das Rad bis zur Kerbe, steck den Sicherungsstift ein.",
        {
          sequence: [
            "Schloss öffnen",
            "Rad bis Rot drehen",
            "Stift einstecken",
          ],
        },
      ),
    ],
    end: (c) =>
      (c.H12 === "public"
        ? "Die Stellvertreterin lässt den Weg zur Kapelle ausrufen. "
        : "Elric schickt die Wache zur Kapelle. ") +
      "„Die Stufen sind frei.“ Lysa gibt dir den Keil mit. „Übe im Hof, bevor du runtergehst. Du wirst beide Hände brauchen.“",
    xp: 85,
    coins: 12,
  },
  H13: {
    title: "Wachtfeuer",
    owner: "Mara",
    intro:
      "„Noch eine rote Linie auf dem Pegel, dann steht das Wasser in meinem Lazarett. Bring das Feuer vom Bogen zum Südtor. Erst wenn die Leute es sehen, räumen sie die unteren Höfe.“",
    steps: [
      ort(
        bogen,
        "Die Warnfackel am Nordbogen entzünden",
        "Der Rauch zieht nach Süden. Über die Dächer kannst du die Leiter ausrollen. Unten im Lastengang warten die verriegelten Werkhöfe.",
        {
          choices: [
            wahl(
              "roofs",
              "Auf den Dachweg steigen",
              "Du klemmst die glimmende Lunte in eine Laterne. So hast du beim Klettern die Hände frei.",
            ),
            wahl(
              "passage",
              "Den geschützten Lastengang nehmen",
              "Du hebst die Laterne dicht über den Boden. Zugluft verrät die nächste Tür.",
            ),
          ],
        },
      ),
      ort(
        kran,
        "Die Leiter an der Speichertreppe ausrollen",
        "Eine Schlinge trägt die ganze Last. Sicher das obere Ende, trenne das Halteseil und lass die Sprossen bis zur Treppe fallen.",
        {
          when: wenn("H13", "roofs"),
          sequence: [
            "Schlinge sichern",
            "Halteseil trennen",
            "Leiter ausrollen",
          ],
        },
      ),
      ort(
        [-3.2, 0],
        "Die Werkhöfe von innen entriegeln",
        "Hebe den Balken aus beiden Lagern. Lege ihn quer vor die Tür und sichere ihn mit dem Keil. Jetzt kann niemand mehr eingeschlossen werden.",
        {
          when: wenn("H13", "passage"),
          sequence: ["Balken heben", "Quer unterlegen", "Tür verkeilen"],
        },
      ),
      ort(
        [0, 13],
        "Das Signal am Südtor geben",
        (c) =>
          (c.N08
            ? "Über dem neuen Segeltuchdach ist das Feuer weithin zu sehen. "
            : "Das Feuer fängt. ") +
          (c.N01 === "porter"
            ? "Der Träger mit Maras Verband schleppt die Arzneikisten nach oben."
            : c.N01 === "driver"
              ? "Der geheilte Treiber führt die Maultiere von der Rampe."
              : "Mara schickt die Helfer zur Rampe.") +
          " Falk führt die Tiere fort. Hinter der letzten Fuhre fällt der Schlagbaum.",
      ),
    ],
    end: "„Jetzt sind alle oben. Alle außer einer.“ Mara reicht dir eine rußgeschwärzte Tafel mit der Handschrift des Küsters. „Veyr hat vor dem Versiegeln ein Modell des Wehrs in der Kapelle gelassen.“",
    xp: 75,
    coins: 8,
  },
  H14: {
    title: "Das gebrochene Siegel",
    owner: "Bram",
    intro:
      "„Unter der Kapelle gibt es ein kleines Modell. Da kannst du ausprobieren, was uns der Morgen kostet. Am großen Hebel geht das nur einmal.“",
    steps: [
      ort(
        kapelle,
        "Die Schichttafel in der Kapelle prüfen",
        "Acht Löcher. Sieben sind für die Leute im Fels. Am achten hängt im Normalbetrieb der Schlüssel der Sicherung. Bei einem Defekt trägt die Person am Handrad die Marke. Ohne Abmeldung hält Malrecs Eid die Schicht im Berg.",
      ),
      ort(
        stollen,
        "Am Erzstollen die Flutlinie verfolgen",
        "Das untere Wehr führt direkt hierher. Enos Kreidestriche enden unter der Flutlinie. Der Hammer liefe weiter, doch das Erz und der Winterlohn der Bergleute wären verloren.",
      ),
      ort(
        [-3.2, -2.5],
        "Das Lager des Hammerbaums prüfen",
        "Löst du den Balken, blockiert er die Druckklappe. Der Stollen bleibt trocken. Bis zum Frühjahr blieben Bram und seinen Lehrlingen nur die kleinen Ambosse.",
      ),
      ort(
        kapelle,
        "Beide Stellungen am Modell prüfen",
        "Ein Versuch ohne Folgen. Zieh den unteren Hebel, setze das Modell zurück und löse dann den Hammerbaum. Das Wasser bleibt in beiden Fällen unter den Häusern.",
        {
          sequence: [
            "Unteres Wehr öffnen",
            "Modell zurücksetzen",
            "Hammerbaum lösen",
          ],
        },
      ),
      ort(
        wehr,
        "Ilva am Sprechrohr antworten",
        "Drei Schläge. Ein vierter. Dann zum ersten Mal eine Stimme. „Keiner bleibt hier unten, um euch das Rechnen zu ersparen.“ Die letzte Entscheidung kann warten, bis Ilva draußen ist.",
      ),
    ],
    end: "„Wenn du den Stollen flutest, verlieren sieben Leute ihre Arbeit. Wenn du den Hammer opferst, verlieren meine Lehrlinge ihre.“ Bram legt den Keil in deine Tasche. „Bring sie erst mal heim.“",
    xp: 90,
    coins: 10,
  },
  H15: {
    title: "Die achte Stelle",
    owner: "Lysa",
    intro:
      "„Ich habe ihren Namen an die achte Stelle geschrieben. Bevor du zu ihr hinabsteigst, lass dir den Schutz bei der Person anpassen, die dir dein erstes Werkzeug geliehen hat.“",
    steps: [
      ort(
        "Bram",
        "Bei Bram die Schutzlagen anpassen",
        "Bram klopft den letzten Niet flach. „So bleibt die Schulter frei. Und jetzt zeig mir, dass du bremsen kannst.“",
        { when: wenn("H05", "Bram") },
      ),
      ort(
        "Falk",
        "Bei Falk die Schutzlagen anpassen",
        "Falk verkürzt den Riemen. „Deine Waffe darf beim Ausweichen nicht hängen bleiben.“",
        { when: wenn("H05", "Falk") },
      ),
      ort(
        "Mara",
        "Bei Mara die Schutzlagen anpassen",
        "Mara versiegelt die Nähte mit Wachs. „Halt den linken Saum trocken. Der Keil sitzt darin.“",
        { when: wenn("H05", "Mara") },
      ),
      ort(
        uebung,
        "Am Übungsplatz den Schwall abfangen",
        "Unterbrich den Ruf der ersten Puppe. Wechsel dann zur zweiten. Wenn sich der rote Kreis ausbreitet, tritt zurück.",
        {
          sequence: ["Ruf unterbrechen", "Ziel wechseln", "Zurücktreten"],
        },
      ),
      ort(
        steg,
        "Die Handwinde am Steg entriegeln",
        "Das Gitter hebt sich. Ein alter Befehl dringt aus der Tiefe. „Keine Schicht endet ohne die Acht.“ Aus deiner Jacke kommt ein leises Klirren.",
      ),
    ],
    end: "Lysa zieht die letzten Fäden fest. „Fünf Plätze sind am Rad. Wenn du niemanden mitbringst, schicke ich dir Hilfe.“ Nimm zuerst den Auftrag für den Chor an.",
    xp: 90,
    coins: 0,
  },
  H16: {
    title: "Der versunkene Chor",
    owner: "Lysa",
    intro: (c) =>
      "„Die Eidwachen bewachen den Einlass. Veyr glaubt, Ilva sei ein Echo. Achte auf den zusätzlichen Schlag. Hinter den Zwillingen hält Malrec die letzte Schicht fest.“ " +
      (c.N09
        ? "Der Lehrling schlägt Veyrs alten Takt. Der Hüter zögert. "
        : "") +
      "Mit J bildest du eine Gruppe für fünf Plätze. Freie Plätze können Gefährten übernehmen.",
    steps: [
      {
        label: "Den Chor bis zum Sieg über Malrec durchqueren · J",
        kill: "dungeon",
        count: 1,
      },
    ],
    end: "Die Stimme im Zahnkranz verstummt. Ilva kann endlich die Hand vom Rad nehmen. Sieben Namen sind abgemeldet, die achte Marke sitzt im Brett. Veyr zieht Ilva über die Schwelle. Ein Riegel hält das Wehr bis zur letzten Umleitung.",
    xp: 100,
    coins: 15,
  },
  H17: {
    title: "Wer morgen Arbeit hat",
    owner: "Lysa",
    intro:
      "Ilva sitzt neben ihrer Schwester. Ihre Finger schließen sich immer wieder um ein unsichtbares Rad. „Alle sind draußen. Jetzt kannst du entscheiden. Ich komme mit bis zum Steg.“",
    steps: [
      ort(
        steg,
        "Ilva am Steg treffen",
        (c) =>
          (c.H08 === "watch"
            ? "Eine Wache rollt die Strickleiter auf."
            : "Der Fuhrmann leert den letzten Verbandskorb.") +
          " Ilva zeigt auf zwei Gestänge. „Das untere führt ins Erz. Das obere löst den Balken. Beide halten die Flut vom Tal fern.“",
      ),
      ort(
        wehr,
        "Die letzte Umleitung festlegen",
        "Deine Wahl bleibt bestehen. Beide Wege retten Ilva und das Tal. Welchen Verlust nimmst du in Kauf?",
        {
          choices: [
            wahl(
              "flood",
              "Erzstollen fluten · der große Hammer bleibt",
              "Du ziehst den unteren Hebel. Das Wasser verschluckt einen Kreidestrich nach dem anderen. Aus dem Tal antwortet ein einzelner tiefer Hammerschlag.",
            ),
            wahl(
              "beam",
              "Hammerbaum opfern · der Stollen bleibt trocken",
              "Du schlägst die Sicherung aus dem Lager. Der Balken rutscht vor die Klappe. Ein letztes Mal dreht das Rad leer.",
            ),
          ],
        },
      ),
      ort(
        "Falk",
        "Mit den sieben Bergleuten sprechen",
        "Sie sitzen auf ihren Werkzeugkisten. Falk breitet eine Karte der alten Köhlerei aus. „Weißt du, ob sie noch Leute brauchen?“ Du trägst die Frage als erstes Vorhaben für den Winter ein.",
        { when: wenn("H17", "flood") },
      ),
      ort(
        "Bram",
        "Die Lehrlinge am Handamboss besuchen",
        "Die kleinen Hämmer klingen heller. Bram teilt die Arbeit in kurze Schichten. Am Südtor knarrt der erste Wagen unter der Last der Erzsäcke.",
        { when: wenn("H17", "beam") },
      ),
      kiste(
        [1, 4],
        "Das Schichtbuch am Markt schließen",
        (c) =>
          (c.H12 === "public"
            ? "Die Stellvertreterin nimmt das Protokoll an."
            : "Elric legt vor Lysa sein Abzeichen ab. Der Umschlag wird vor den sieben geöffnet.") +
          " " +
          {
            Bram: "Bram drückt die Kerbe in der Acht flach.",
            Falk: "Falk zieht den Riemen der Spange nach.",
            Mara: "Mara reibt das Messing blank.",
          }[c.H05] +
          (c.N10 ? " Am Ofen wartet ein achter Hocker." : ""),
      ),
    ],
    end: (c) =>
      (c.H17 === "flood"
        ? "Morgen wird Bram sein Erz von jenseits des Passes holen."
        : "Über der stillen Halle spannt Lysa eine Plane auf. Du erkennst den Stoff deines ersten Dachs.") +
      " Ilva steckt dir die gekerbte Acht an die Naht. „Wer hat dir das denn so schief genäht?“ – „Deine Schwester.“ – „Dann hält’s.“",
    xp: 0,
    coins: 0,
  },
  N01: {
    title: "Bittere Medizin",
    owner: "Mara",
    after: "H03",
    intro:
      "„Zwei Männer liegen im Fieber. Für eine volle Dosis reicht es noch. Nimm das Kraut mit den glatten Rändern. Wenn es nach Harz riecht, wasch dir sofort die Hände.“",
    steps: [
      kraut(
        [3, 15],
        "Am Südtor Mondkraut von Pechblatt trennen",
        "Beide Pflanzen sind silbern. Prüfe erst den Blattrand, reib das glatte Blatt zwischen den Fingern und pflücke das mit dem bitteren Duft.",
        {
          sequence: [
            "Blattrand prüfen",
            "Glattes Blatt reiben",
            "Bitteres Kraut pflücken",
          ],
        },
      ),
      kiste(
        [3, 9],
        "Den Trunk am Krankenlager verteilen",
        "Der Träger kennt den Weg zu den trockenen Speichern. Der Maultiertreiber weiß, wie er die scheuen Tiere an den Wagen vorbeibringt. Für den anderen bleiben kalte Umschläge.",
        {
          choices: [
            wahl(
              "porter",
              "Dem Träger die Schale reichen",
              "Seine Hand zittert, aber er leert die Schale. „Die Verbände gehören nach oben. Ich zeige ihnen den Weg.“",
            ),
            wahl(
              "driver",
              "Dem Maultiertreiber helfen",
              "„Die Graue zuerst“, flüstert er. „Dann folgen alle anderen von selbst.“",
            ),
          ],
        },
      ),
    ],
    end: (c) =>
      (c.N01 === "porter"
        ? "Der Träger probiert die Schulterriemen."
        : "Der Treiber legt die Hand auf die Stirn der Grauen.") +
      " Mara wechselt dem anderen den Umschlag. „Die nächste Portion koche ich selbst. Hier hast du etwas für unterwegs.“",
    xp: 30,
    coins: 3,
  },
  N02: {
    title: "Kein Maß für Kinder",
    owner: "Lysa",
    after: "H03",
    intro:
      "„Schon wieder heißt es, ich soll den Mantel wegwerfen, weil er keinem Erwachsenen passt. Halt mal die Ärmel nebeneinander. Was, wenn jemand den Stoff selbst kürzer gemacht hat?“",
    steps: [
      kiste(
        [6.2, 6.8],
        "Am Speicher die alten Nähte öffnen",
        "Unter der Naht steckt eine Handbreit Stoff. Der Rücken ist genau dort blank gerieben, wo sich ein breiter Tragriemen kreuzt. Das Futter darf in keine Winde geraten.",
      ),
      ort(
        [1, 4],
        "Im Hof die Trageweisen vergleichen",
        "Am Schichttisch hängt eine Kraxe. Daneben steht ein schmaler Junge mit einem viel zu langen Schurz. Wem zeigst du den Mantel zuerst?",
        {
          choices: [
            wahl(
              "worker",
              "Eno die blanken Stellen zeigen",
              "„Meine Kraxe!“ Eno legt die Gurte über den Rücken. Sie decken die hellen Stellen genau ab.",
            ),
            wahl(
              "helper",
              "Jost die Ärmel anhalten",
              "„Ich binde die hinten zu. Eno dagegen hängt ständig über dem Seilzug.“ Jost sucht dir Enos Kraxe heraus.",
            ),
          ],
        },
      ),
      kiste(
        [3, 6.5],
        "Den Mantel für Eno abstecken",
        "Erst die Falte im Rücken öffnen, dann die Kraxe auflegen. Zuletzt die Ärmel oberhalb der Hände säumen, damit sie am Seilzug frei bleiben.",
        {
          sequence: ["Rückenfalte öffnen", "Kraxe auflegen", "Ärmel säumen"],
        },
      ),
    ],
    end: "Auf dem Rücken von Enos Mantel sitzt jetzt ein blauer Flicken. Lysa näht ein kleines Stück vom alten Saum hinein. „Wenn er sich bückt, hat er endlich wieder Luft.“",
    xp: 30,
    coins: 4,
  },
  N03: {
    title: "Ein leerer Käfig",
    owner: "Falk",
    after: "H03",
    intro:
      "„An der Falle sitzt ein Wolf, sagt der Wilderer. Ich geh mit dir jede Wette ein, dass dieser Wolf Stiefel trägt.“",
    steps: [
      kiste(
        [-7, -16],
        "Den Käfig am Seeweg untersuchen",
        "Die Gitterstäbe sind nach außen gebogen. In der Schlinge hängt grauer Faden. Die vier Pfotenabdrücke vor dem Käfig sind genau gleich tief.",
      ),
      ort(
        [-9, -20],
        "Die rückwärts gesetzten Spuren verfolgen",
        "Die Abdrücke enden an einem Stück geschnitztem Holz. Dahinter führen schmale Stiefelspuren weg. Ein Kind hat sich befreit. Der Wilderer sieht die Fäden in deiner Hand und schluckt.",
        {
          choices: [
            wahl(
              "sign",
              "Die Schlinge auslösen und den Pfad markieren",
              "Ein langer Ast fängt den Schlag. Du bindest das verbogene Eisen an den Pfosten, gut sichtbar für die Kinder.",
            ),
            wahl(
              "feed",
              "Den Wilderer die Falle abbauen lassen",
              "Er öffnet die Schlinge mit beiden Händen. „Ich stell ihnen am Grat eine Raufe hin. Dann bleiben sie vom Ufer weg.“",
            ),
          ],
        },
      ),
    ],
    end: (c) =>
      c.N03 === "sign"
        ? "Falk schneidet ein Warnzeichen ins Holz. „Ein Wolf hätte sich wenigstens geschämt.“"
        : "Falk schultert einen Sack Heu für den Futterplatz. Den falschen Pfotenstempel wirft er ins Feuer.",
    xp: 30,
    coins: 4,
  },
  N04: {
    title: "Auf den Spuren der Schmuggler",
    owner: "Nero",
    after: "H06",
    intro:
      "„Beim Zoll fehlen sechs Lampen. Der Keller hat kein Fenster. Nimm diesen Spiegel. Für das, was du darin siehst, brauch ich deine Unterschrift.“",
    steps: [
      kiste(
        [5, -5],
        "Am Kellerfenster einen Spiegel ausrichten",
        "Der Hof wirft Licht auf den Türsturz. Fange es dort ein, kippe das Glas zum Boden und richte den Lichtfleck auf das Siegel.",
        {
          sequence: [
            "Licht einfangen",
            "Glas abwärts neigen",
            "Siegel beleuchten",
          ],
        },
      ),
      kiste(
        [-8, -17],
        "Den Lieferschein am zweiten Ausgang prüfen",
        "Sechs Lampen aus dem Zollbestand. Jede trägt den Namen eines Bergmanns. Ein Lieferschein erklärt sie zur Nothilfe, doch die Unterschrift fehlt.",
        {
          choices: [
            wahl(
              "customs",
              "Den Fehlbestand beim Zoll melden",
              "Der Zöllner stellt am Durchgang eine Bank auf. Bis er alle Namen geprüft hat, soll jede Lampe dort abgezeichnet werden.",
            ),
            wahl(
              "hatch",
              "Für die Hilfslieferung bürgen",
              "Du unterschreibst. Ein Träger zeigt dir den Riegel unter der letzten Diele am Steg.",
            ),
          ],
        },
      ),
    ],
    end: (c) =>
      c.N04 === "customs"
        ? "Nero setzt eine kleine Zollbank auf seinen Plan. „Jetzt haben sie endlich ein Buch für die Lampen.“"
        : "Nero markiert die geheime Klappe mit einem winzigen Punkt. Die sechs Lampen gehen in die Nachtschicht.",
    xp: 35,
    coins: 5,
  },
  N05: {
    title: "Ein Trunk für den Winter",
    owner: "Mara",
    after: "H06",
    intro:
      "„Eine Nacht lang hält mein Sud. Für den Winter muss er den Wechsel von Frost und Feuer aushalten. Und wenn es klappt, braucht er einen Namen.“",
    steps: [
      kraut(
        [-3.5, -4.7],
        "Am Zulauf den Wurzelsaft gewinnen",
        "Kalte Wurzeln geben einen klaren Saft. Beim ersten Tropfen auf dem warmen Eisen bildet sich ein feiner roter Rand.",
      ),
      ort(
        [-4, 1.5],
        "Die Mischung an der Esse prüfen",
        "Zwei Gläser stehen bereit. Im ersten bleibt der Bodensatz nach raschem Abkühlen zurück. Im zweiten löst er sich beim langsamen Erwärmen.",
        {
          choices: [
            wahl(
              "winter",
              "Heiß ansetzen, kalt abschließen · Winterklar",
              "Durch die Abkühlung bleibt der Sud hell. „Winterklar“ ritzt du in den Stopfen.",
            ),
            wahl(
              "ember",
              "Kalt ansetzen, langsam wärmen · Herdglut",
              "Der Saft bekommt die Farbe von Bernstein. „Herdglut“ ritzt du in den Stopfen.",
            ),
          ],
        },
      ),
      kiste(
        [4, 8],
        "Das Glas im Lazarett einlagern",
        (c) =>
          "Du stellst „" +
          (c.N05 === "winter" ? "Winterklar" : "Herdglut") +
          "“ auf das obere Brett. Die Flasche bleibt selbst beim Umdrehen dicht.",
      ),
    ],
    end: (c) =>
      "„" +
      (c.N05 === "winter" ? "Winterklar" : "Herdglut") +
      " also. In drei Monaten sag ich dir, ob der Name hält.“ Mara füllt dir eine Probe ab.",
    xp: 35,
    coins: 4,
  },
  N06: {
    title: "Die leere Esse",
    owner: "Bram",
    after: "H06",
    intro:
      "„Jost hat ein Scharnier aus drei Nägeln gebaut. Einer klingt falsch. Wie soll der Junge mit dem Lärm der Esse im Ohr jemals hören, welcher?“",
    steps: [
      ort(
        [-3, 2],
        "Mit Jost die Nägel nach Tonhöhe ordnen",
        "Der längste Nagel brummt tief. Der kürzeste klingt hell. Beim mittleren zittert ein Riss im Eisen. Klopfe vom tiefsten zum höchsten Ton.",
        {
          sequence: ["Langer Nagel", "Mittlerer Nagel", "Kurzer Nagel"],
        },
      ),
      kiste(
        [-4, 6],
        "Die Seitentür an der Rinne richten",
        "Der mittlere Nagel hat einen Haarriss. Entlaste zuerst den Türflügel, dann tausche den Stift. Wenn du das Holz loslässt, sollte es frei schwingen.",
        {
          sequence: ["Tür anheben", "Stift ersetzen", "Flügel freigeben"],
        },
      ),
    ],
    end: "Jost stößt die Tür mit einem Finger auf. Vom Hof aus ist die Rinne jetzt zum Greifen nah. Bram hebt den gerissenen Nagel für den nächsten Lehrling auf.",
    xp: 35,
    coins: 6,
  },
  N07: {
    title: "Kopfgeld der Wache",
    owner: "Elric",
    after: "H09",
    intro:
      "„Ein Fuhrmann fordert Ersatz für einen Wolfsriss. Der Wagen ist noch da. Schau unter die Achse, bevor die Wache wieder fürs falsche Tier bezahlt.“",
    steps: [
      kiste(
        [2, 14],
        "Unter dem Wagen die Achse abtasten",
        "Drei parallele Schnitte, alle gleich tief. In einer Rille klemmt ein Span mit einem kleinen Grat. Ein Zahn hätte ihn herausgerissen.",
      ),
      ort(
        [-6, -12],
        "Die Schnitte mit einer Wolfsspur vergleichen",
        "Ein Kratzer am Zaun wird zum Ende hin immer flacher. Der Fuhrmann sieht den Span. „Ich habe gesägt. Der Zeuge unter dem Wagen hat nichts davon gewusst.“",
        {
          choices: [
            wahl(
              "pay",
              "Die Kaution an den Verletzten auszahlen lassen",
              "Die Kaution reicht für Verbände und die ausgefallene Woche.",
            ),
            wahl(
              "work",
              "Den Schaden im Hof abarbeiten lassen",
              "Der Fuhrmann legt seine Säge ab. Morgen wird er die Arbeit des Verletzten übernehmen.",
            ),
          ],
        },
      ),
    ],
    end: (c) =>
      (c.H12 === "public"
        ? "Elric reicht den Fall an seine Stellvertreterin weiter. "
        : "Elric streicht das Kopfgeld aus dem Buch. ") +
      (c.N07 === "pay"
        ? "Der Zeuge bekommt seine Entschädigung."
        : "Der Fuhrmann bekommt die Frühschicht, bis das Bein des Zeugen geheilt ist."),
    xp: 40,
    coins: 7,
  },
  N08: {
    title: "Aus dem Rahmen",
    owner: "Lysa",
    after: "H09",
    intro:
      "„Oben klemmt der Webrahmen zwischen den Balken. Ich will das gute Tuch über den Hof spannen, bevor noch ein Regen kommt.“",
    steps: [
      ort(
        kran,
        "Den Lastenkran am oberen Lager sichern",
        "Der Rahmen hängt an einer mürben Schlaufe. Unten steht Jost. Am Mast liegt die Sperrklinke in Reichweite.",
        {
          choices: [
            wahl(
              "rope",
              "Jost das Führungsseil halten lassen",
              "Jost legt das Seil mit zwei Schlägen um den Pfosten. „Ich hab ihn!“",
            ),
            wahl(
              "catch",
              "Die Sperrklinke selbst einlegen",
              "Mit einem trockenen Klicken rastet die Klinke ein. Die Winde hält auch allein.",
            ),
          ],
        },
      ),
      kiste(
        [5.8, 8],
        "Den Webrahmen durch die Luke holen",
        "Löse die alte Schlaufe. Dreh den Rahmen hochkant, ehe du die Winde nachlässt. Die beiden längsten Balken passen so durch die Öffnung.",
        {
          sequence: ["Schlaufe lösen", "Rahmen kippen", "Winde nachlassen"],
        },
      ),
      ort(
        [1, 3],
        "Das Segeltuch am Markttisch festbinden",
        (c) =>
          (c.N08 === "rope"
            ? "Jost wickelt das Seil vom Pfosten. "
            : "Die Klinke fällt mit einem Knacken zurück. ") +
          "Die erste Ecke sitzt. Lysa wirft die Leine über den Hof. Ein Rest vom Muster bleibt für die nächste ausgebesserte Jacke.",
      ),
    ],
    end: "Die Händler rücken ihre Tische unters Tuch. Lysa hält den Stoffrest hoch. „Dieses Muster findet man auch im dichtesten Gedränge.“",
    xp: 40,
    coins: 6,
  },
  N09: {
    title: "Der stumme Küster",
    owner: "Lysa",
    after: "H12",
    intro:
      "„Veyr schickte den Lehrlingen früher kleine Tafeln mit dem Schichttakt. An meiner fehlen die letzten Kerben. Vielleicht tragen die Glocken noch die richtigen Zeichen.“",
    steps: [
      ort(
        kapelle,
        "Veyrs stumme Glocken prüfen",
        "Die Klöppel fehlen. Ein Zeiger am Rand hebt sich zuerst am kurzen Seil, dann am langen. Der Rücklauf bewegt den kleinen Ring in der Mitte.",
        {
          sequence: ["Kurzes Seil", "Langes Seil", "Mittlerer Ring"],
        },
      ),
      ort(
        uebung,
        "Jost den Antwortschlag zeigen",
        "Die Glocken schweigen. Jost versteht den Ausschlag trotzdem. Womit soll er dem Hüter ein Zeichen geben?",
        {
          choices: [
            wahl(
              "ring",
              "Den Messingring an die Leitung halten",
              "Jost schlägt den Ring gegen das Rohr. Einen Schlag mehr, als das Echo kennt.",
            ),
            wahl(
              "knock",
              "Mit dem Griff des Hammers klopfen",
              "Jost wartet auf den Rücklauf. Erst dann klopft er mit dem Holzgriff eine zusätzliche Kerbe.",
            ),
          ],
        },
      ),
    ],
    end: "Durch das Rohr spricht eine heisere Männerstimme. „Den Takt hab ich einem Kind beigebracht.“ Lysa presst die Hand gegen die Leitung. Veyr hört noch zu.",
    xp: 40,
    coins: 5,
  },
  N10: {
    title: "Ein Platz am Feuer",
    owner: "Bram",
    after: "H12",
    intro:
      "„Jost will am Ofen sieben Schlafstellen herrichten. Als ich ihn gefragt habe, wie viele Menschen in einer Schicht sind, ist er kreidebleich geworden. Schau mal nach ihm.“",
    steps: [
      kiste(
        [-4, 6],
        "Jost eine trockene Stelle zeigen",
        "Am Boden steht das Wasser noch. Oberhalb der Backsteinkante ist das Holz trocken. Jost zählt sieben Decken und einen leeren Sack.",
        {
          choices: [
            wahl(
              "stool",
              "Aus der leeren Kiste einen Hocker bauen",
              "Du löst die Seitenbretter und nagelst zwei Querstreben unter den Deckel. Jost schreibt eine Acht an das kürzere Bein.",
            ),
            wahl(
              "table",
              "Den Tisch verkürzen und einen Sitz freimachen",
              "Das Brett reicht für eine Sitzfläche. Jost findet vier Beine unter der Werkbank und setzt sie darunter.",
            ),
          ],
        },
      ),
      ort(
        [1, 4],
        "Die sieben Rückkehrer nach ihren Plätzen ordnen",
        "Vorne saßen die beiden am Bohrer. Dahinter standen drei mit Schaufeln. Ganz hinten warteten zwei am Wagen. Häng ihre Arbeitszeichen in dieser Reihenfolge auf.",
        {
          sequence: ["Zwei Bohrer", "Drei Schaufeln", "Zwei Wagenführer"],
        },
      ),
      ort(
        [-3, 2],
        "Den achten Hocker an den Ofen stellen",
        (c) =>
          (c.N02
            ? "Eno hängt den Mantel mit dem blauen Flicken über die Lehne seiner Bank. "
            : "Eno rückt seine Bank zur Seite. ") +
          "Jost dreht den freien Hocker so, dass man von dort die Tür im Blick hat.",
      ),
    ],
    end: "„Jetzt stimmt die Zahl.“ Bram legt das letzte Scheit nach. Für Ilva bleibt ein Platz am Feuer frei.",
    xp: 40,
    coins: 5,
  },
};

// Five linked pairs. Each second errand remembers the first decision.
const wege=[
 ["N11","Nero","H02","Ein Wagen ohne Rad","Das linke Rad steckt noch an der Treppe. Der Bolzen ist fort.",[5.8,7.8],"Die Achse untersuchen","Eine Schnur hängt am Splint. Jemand hat damit einen Fischhaken befestigt.","Bram","Den Bolzen ersetzen","Einen Nagel opfern","Einen Holzstift schnitzen","Das Eisen hält bis zum Pass.","Holz quillt im Regen auf. Du musst es vor der Abfahrt ölen."],
 ["N12","Bram","N11","Das Gewicht der Straße","Neros Fracht kippt zur Seite. Finde heraus, warum.",kran,"Die Ladeleine lösen","Unter den Decken liegt ein Sack voller Flusskiesel.","Nero","Über das Zusatzgewicht entscheiden","Kiesel am Tor abladen","Kiesel als Gegengewicht versetzen","Am Tor pflastert Jost die erste Pfütze zu.","Der Wagen steht gerade. Nero zieht die Bremse nach."],
 ["N13","Lysa","H03","Der blaue Saum","In den Wäschekörben liegt ein Kinderhemd. Am Steg fehlt seit gestern eine Fahne.",steg,"Den Stoff vom Pfahl lösen","Die Fahne ist ein Ärmel. Der Saum trägt das Zeichen der Fährleute.","Falk","Eine Botschaft hinterlassen","Den Ärmel hissen","Das Zeichen in den Pfahl ritzen","Vom anderen Ufer hebt sich eine Laterne.","Eine frische Kerbe leuchtet im dunklen Holz."],
 ["N14","Falk","N13","Licht im Schilf","Eine Fähre sucht nachts die alte Anlegestelle. Zeig ihr die Untiefe.",wehr,"Den alten Pegel lesen","Die gefährlichen Steine liegen jetzt dicht unter der Oberfläche.",steg,"Die Fahrrinne markieren","Schilfbündel auslegen","Eine Leine spannen","Der Fährmann winkt zwischen den Halmen.","Zwei Hände greifen nach dem Seil. Die Fähre läuft sicher ein."],
 ["N15","Mara","H04","Salz auf der Zunge","Die Brunnen schmecken bitter. Bring eine Probe vom oberen Becken.",zisterne,"Die Flasche füllen","Auf dem Grund glänzt ein Streifen weißes Salz.","Bram","Den Rückstand prüfen","Über der Esse trocknen","Mit Kohle verreiben","Die Kruste knistert. Hier wurde Leder gegerbt.","Die Kohle färbt sich grün. Kupfer im Wasser."],
 ["N16","Elric","N15","Der gesperrte Brunnen","Die Leute trinken weiter aus dem Becken. Am Markt fehlt ein Hinweis.",[1,4],"Die Tafel ausbessern","Der Regen hat die Schrift fortgewaschen. Nicht jeder kann lesen.","Lysa","Ein Warnzeichen wählen","Einen schwarzen Krug nähen","Ein rotes Kreuz sticken","Ein Kind erkennt den Krug noch vom Tor aus.","Die Wasserträger nehmen den Umweg."],
 ["N17","Falk","H07","Der leere Köcher","Am Bogen steckt ein Pfeil im Türholz. Meine Leute haben dort nie geschossen.",bogen,"Die Befiederung lösen","Zwischen den Federn steckt ein zusammengerollter Schuldschein.","Nero","Den Schuldschein prüfen","Nero das Original geben","Eine Abschrift anfertigen","Nero faltet das Papier in vier Teile und steckt es ein.","Eine zweite Handschrift kommt zum Vorschein."],
 ["N18","Nero","N17","Zins und Zunder","Die Quittung liegt zwischen alten Wachbüchern. Finde das Siegel.",archiv,"Im Wachbuch nachsehen","Auf dem Wachs prangt ein zerbrochener Kreis.","Elric","Die Schuld begleichen","Den Bürgen aufrufen","Die doppelte Buchung streichen","Ein alter Fuhrmann steht für seinen Sohn ein.","Elric streicht beide Einträge. Die Feder bricht."],
 ["N19","Bram","H10","Die namenlose Glocke","Seit der Sturm das Dach hob, fehlt der Kapelle die Stimme.",kapelle,"Das Seil prüfen","Das Seil ist heil. Der Klöppel liegt zerbrochen auf der Schwelle.",stollen,"Ersatz für den Klöppel suchen","Einen Bohrkopf nehmen","Einen Eisenring bergen","Der Bohrkopf hat eine helle Schneide.","Der Ring klingt tief wie ein ferner Donner."],
 ["N20","Lysa","N19","Die Stunde der Heimkehr","Die Glocke hängt wieder. Wer soll sie zuerst hören?",kapelle,"Das Seil einhängen","Ein leichter Zug genügt. Staub fällt aus den Fugen.",[1,4],"Den ersten Ruf festlegen","Zum Schichtwechsel läuten","Zum Abendessen läuten","Die Arbeiter legen gemeinsam die Werkzeuge ab.","Türen öffnen sich. Brot und Schüsseln wandern über die Straße."]
];
for(const [id,owner,after,title,intro,at,label,text,to,decision,a,b,left,right] of wege){
 const previous=stories[after];
 stories[id]={owner,after,title,xp:35,coins:7,
  intro:c=>after.startsWith("N")?previous.end(c)+" "+intro:intro,
  steps:[ort(at,label,text),ort(to,decision,"Wie gehst du vor?",{choices:[wahl("a",a,left),wahl("b",b,right)]})],
  end:c=>c[id]==="a"?left:right};
}
