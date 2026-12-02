/**
 * Prov 2 study questions, besides the seven from "Bygg en modell av cellandningen" (in hub.ts).
 *
 * teacherQuestions: the teacher's document "Instuderingsfrågor, cellbiologi" (uploaded 2026-11-30),
 * in its order and with its own section headings (`group`) and numbers (`n`; the document restarts
 * the numbering in some sections, and Plugga keeps it so students can match the paper).
 * extraQuestions: Plugga's own questions for wider practice before the exam, under their own heading.
 *
 * Model answers are written from the lesson material (Del 7–8, and Prov 1 where a question needs
 * osmosis, cellulose or the meristem). Anything the material does not cover is in a `+>` box.
 * Ids continue after prov2-iq07 and are never renumbered or reused.
 */
import type { StudyQuestion } from "../../../src/types.ts";

const BYGG = "Cellens byggstenar";
const META = "Den eukaryota cellens arbetssätt, metabolism";
const ORG = "Cellmembranet och övriga organeller";
const SAM = "Cellers samverkan";
const TRA = "Transport";
const DIS = "Frågor att diskutera";
const EXTRA = "Fler frågor från Plugga";

export const teacherQuestions: StudyQuestion[] = [
  // ---- Cellens byggstenar ----
  {
    id: "prov2-iq08",
    group: BYGG,
    n: 1,
    level: "C",
    q: "Ge exempel på 2 olika enzym, uppbyggnad och användningsområden.",
    refs: ["d7-l1", "d7-l3", "d7-l5", "d3-l4", "d8-l3"],
    keyPoints: [
      "Enzymer är proteiner, byggda av aminosyror",
      "De är katalysatorer och sänker aktiveringsenergin",
      "Två enzymer och vad båda gör, till exempel sukras och ATP-syntas",
    ],
    modelAnswer: `**Uppbyggnad:** enzymer är **proteiner**. De är byggda av **aminosyror** som binds ihop med peptidbindningar, och vilka aminosyror enzymet har och i vilken ordning bestämmer dess egenskaper. Enzymer fungerar som **katalysatorer**: de sänker aktiveringsenergin så att reaktionen startar, och de förbrukas inte. De är ofta specifika, ett enzym för en reaktion.

**Två exempel:**

- **Sukras** påskyndar nedbrytningen av sukros (rörsocker). Sukros binder till en del av enzymet, det aktiva sätet, och med hjälp av vatten blir den till glukos och fruktos. Enzymet släpper produkterna och kan ta emot nästa sukros.
- **ATP-syntas** sitter i mitokondriens inre membran. Vätejoner som strömmar tillbaka in i matrix driver enzymet, och ATP bildas av ADP och fosfat.

Fler exempel från kursen: **rubisco**, som binder koldioxid i Calvincykeln, enzymerna i **lysosomerna**, som bryter ner makromolekyler, och enzymerna som golgiapparaten skickar ut från bukspottkörteln till tunntarmen vid matspjälkningen.`,
  },
  {
    id: "prov2-iq09",
    group: BYGG,
    n: 2,
    level: "E",
    q: "Ge exempel på 2 olika kolhydrater, uppbyggnad och användningsområden.",
    refs: ["d7-l1", "d7-l2", "d7-l3", "d7-l4"],
    keyPoints: [
      "Kolhydrater är byggda av kol, väte och syre",
      "Två kolhydrater och hur de är byggda, till exempel glukos och sackaros",
      "Vad båda används till, till exempel glukos som cellens bränsle",
    ],
    modelAnswer: `Kolhydrater är sockerarter. De är byggda av **kol, väte och syre**.

- **Glukos (druvsocker)** är en sockerart med 6 kol, byggd som en ring. Glukos är cellens **bränsle**: i cellandningen bryts den ner, och energin tas tillvara i ATP.
- **Sackaros (rörsocker, sukros)** är byggd av en glukos och en fruktos. Det är vanligt socker, och det var jästens bränsle i laborationen. Enzymet sukras bryter ner den till glukos och fruktos.

Fler exempel: **fruktos (fruktsocker)**, **galaktos** och **stärkelse**, som är långa kedjor av glukos.

+> Växter lagrar näring som stärkelse. Djur och människor lagrar glukos som glykogen. Även **cellulosa**, som växtcellens cellvägg är byggd av, är en kolhydrat: långa kedjor av glukos.`,
  },
  {
    id: "prov2-iq10",
    group: BYGG,
    n: 3,
    level: "C",
    q: "Ge exempel på 2 olika typer av lipider, uppbyggnad och användningsområden.",
    refs: ["d7-l1", "d7-l2", "d8-l1", "d1-l2", "d7-l5"],
    keyPoints: [
      "Lipider är olösliga i vatten",
      "Två lipider och hur de är byggda, till exempel fosfolipider och steroider",
      "Vad båda används till, till exempel bygga cellmembranet och vara hormoner",
    ],
    modelAnswer: `Lipider är **olösliga i vatten**. De har långa kolkedjor med få syreatomer.

- **Fosfolipider** har ett **vattenlösligt huvud** med en fosfatgrupp och **fettlösliga svansar** av fettsyror. De bygger upp **cellmembranet**, där de ligger i ett tätt dubbelt lager. Fosfolipiderna gör cellen böjlig.
- **Steroider** är byggda av sammanbundna ringar av kolatomer. **Kolesterol** ger cellmembranet stadga, och många **hormoner** är steroider, till exempel östrogen och testosteron.

Fler exempel: **fettsyror**, som kan vara mättade (inga dubbelbindningar) eller omättade (minst en). Fettsyror kan brytas ner till acetyl-CoA och ge energi i citronsyracykeln. Pigmenten **klorofyll** och **karotenoider** räknas också till lipiderna.`,
  },
  {
    id: "prov2-iq11",
    group: BYGG,
    n: 4,
    level: "C",
    q: "Ge exempel på 2 olika steroider, uppbyggnad och användningsområden.",
    refs: ["d7-l2", "d8-l1", "d8-l5"],
    keyPoints: [
      "Byggda av sammanbundna ringar av kolatomer",
      "Två steroider, till exempel kolesterol och östrogen",
      "Vad båda gör, till exempel ger membranet stadga och är hormon",
    ],
    modelAnswer: `Steroider är lipider och inte vattenlösliga. De är byggda av **sammanbundna ringar av kolatomer**.

- **Kolesterol** sitter insprängt mellan fosfolipiderna i cellmembranet och ger membranet **stadga**. Kolesterol kan också göra att fett fastnar i blodkärlen när det transporteras.
- **Östrogen** och **testosteron** är **hormoner**, alltså signalämnen. Steroidhormoner passerar cellmembranet och binder till en receptor inne i cellen. Där påverkar de vilka gener som är aktiva, så att nya proteiner bildas.

+> Östrogen och testosteron är könshormoner.`,
  },
  {
    id: "prov2-iq12",
    group: BYGG,
    n: 5,
    level: "E",
    q: "Vilka är de viktigaste nukleotiderna och vilken funktion har de i cellen?",
    refs: ["d7-l2", "d7-l3", "d7-l4", "d3-l2", "d8-l5"],
    keyPoints: [
      "ATP sköter energiomsättningen",
      "NADH och FADH~2~ bär väte och elektroner",
      "DNA och RNA är byggda av nukleotider, och DNA bär generna",
    ],
    modelAnswer: `En **nukleotid** består av en kvävebas, ett socker med fem kol (pentos) och en eller flera fosfatgrupper.

- **ATP** (adenosintrifosfat) sköter cellens **energiomsättning**. Energi frigörs när ATP blir ADP och fosfat.
- **Vätebärarna NADH och FADH~2~** är byggda av nukleotider. De bär väte och energirika elektroner till andningskedjan. I fotosyntesen gör **NADPH** samma sorts jobb.
- **DNA och RNA** är nukleinsyror, långa kedjor av nukleotider. Nukleotider med **deoxiribos** bygger upp DNA, och nukleotider med **ribos** bygger upp RNA. DNA finns i cellkärnan, och när ett hormon påverkar DNA:t kan nya proteiner bildas.

+> DNA bär cellens gener. RNA för genernas information från DNA:t till ribosomerna, där proteinerna byggs.`,
  },

  // ---- Den eukaryota cellens arbetssätt, metabolism ----
  {
    id: "prov2-iq13",
    group: META,
    n: 1,
    level: "E",
    q: "Vad är katabola och anabola processer?",
    refs: ["d7-l3"],
    keyPoints: [
      "Katabola processer bryter ner, och energi frigörs",
      "Anabola processer bygger upp och kräver energi",
    ],
    modelAnswer: `- **Katabola** processer **bryter ner**. Föda bryts ner till byggstenar, som sockerarter och aminosyror, och vidare till koldioxid och vatten. Då frigörs energi. Cellandningen är katabol.
- **Anabola** processer **bygger upp** nya, kroppsegna molekyler, till exempel av glukos och aminosyror. De kräver energi, i cellen oftast från ATP, eftersom produkterna har mer energi än utgångsämnena.

Tillsammans utgör de cellens **ämnesomsättning** (metabolism).`,
  },
  {
    id: "prov2-iq14",
    group: META,
    n: 2,
    level: "C",
    q: "Beskriv hur energin omsätts med hjälp av ATP och ADP.",
    refs: ["d7-l3", "d7-l5", "d8-l2", "d8-l4"],
    keyPoints: [
      "ADP och fosfat blir ATP, och energi tas upp",
      "Energin kommer från nedbrytningen av glukos i cellandningen",
      "ATP blir ADP och fosfat, och energi frigörs",
      "Energin används till arbete, till exempel aktiv transport eller motorproteiner",
    ],
    modelAnswer: `**ATP** (adenosintrifosfat) har tre fosfatgrupper, **ADP** (adenosindifosfat) två.

= ADP + fosfat + energi -> ATP (energi tas upp)

= ATP -> ADP + fosfat + energi (energi frigörs)

När cellen bryter ner glukos i cellandningen tas energin tillvara genom att ADP laddas till ATP, till exempel av ATP-syntas i mitokondrien. När cellen behöver energi blir ATP till ADP och fosfat igen, och energin frigörs. Den används till reaktioner där produkterna har mer energi än utgångsämnena, till aktiv transport och till motorproteiner som myosin och dynein.

ADP laddas sedan till ATP igen. ATP och ADP går alltså runt i ett kretslopp.`,
  },
  {
    id: "prov2-iq15",
    group: META,
    n: 3,
    level: "E",
    q: "Beskriv kort de tre olika processerna i cellandningen. Var sker de?",
    refs: ["d7-l4", "d7-l5"],
    keyPoints: [
      "Glykolysen i cytoplasman: glukos blir två pyrodruvsyra",
      "Citronsyracykeln i mitokondrien: koldioxid avges",
      "Andningskedjan i mitokondriens inre membran: ATP-syntas bildar ATP, och syret blir vatten",
    ],
    modelAnswer: `1. **Glykolysen** sker i **cytoplasman**. Glukos (6 kol) bryts ner till två pyrodruvsyra (3 kol). 2 ATP (netto) och 2 NADH bildas.
2. **Citronsyracykeln** sker i **mitokondrien**. Pyrodruvsyran har först avgett koldioxid och blivit acetyl-CoA. I cykeln avges koldioxid, och NADH, FADH~2~ och ATP bildas.
3. **Andningskedjan** (elektrontransportkedjan) sitter i mitokondriens **inre membran**. Energin från vätebärarnas elektroner används för att pumpa ut protoner, ATP-syntas bildar ATP, och syre tar emot elektronerna så att vatten bildas.`,
  },
  {
    id: "prov2-iq16",
    group: META,
    n: 4,
    level: "E",
    q: "Vad har vätebärarna för funktion?",
    refs: ["d7-l4", "d7-l5", "d7-l6"],
    keyPoints: [
      "De tar upp väte när glukosen bryts ner",
      "De för väte och energirika elektroner till andningskedjan",
      "Elektronernas energi används så att ATP kan bildas",
    ],
    modelAnswer: `Vätebärarna **NAD^+^** och **FAD** tar upp väte när glukosen bryts ner: i glykolysen, när pyrodruvsyran blir acetyl-CoA och i citronsyracykeln. De blir **NADH** och **FADH~2~**.

De för väte och **energirika elektroner** vidare till **andningskedjan** i mitokondriens inre membran. Där används elektronernas energi för att pumpa ut protoner, och protongradienten driver ATP-syntaset. Till sist tar syre emot elektronerna.

Sedan kan vätebärarna användas igen. Vid jäsning lämnar NADH sitt väte när etanol eller mjölksyra bildas, så att glykolysen kan fortsätta.`,
  },
  {
    id: "prov2-iq17",
    group: META,
    n: 5,
    level: "C",
    q: "Vad händer med de kolhydrater som inte förbränns?",
    refs: ["d7-l3", "d7-l5"],
    keyPoints: [
      "Glukos lagras som glykogen i levern och musklerna",
      "När glykogenlagren är fulla byggs överskottet om till fett",
    ],
    modelAnswer: `Det här tas inte upp direkt i lektionsmaterialet. Det närmaste är de **anabola** reaktionerna: cellen bygger upp nya, kroppsegna molekyler av glukos.

+> Glukos som inte behövs direkt lagras. Djur och människor bygger ihop glukos till **glykogen**, som lagras i levern och musklerna. När glykogenlagren är fulla byggs överskottet om till **fett**, som lagras i fettvävnaden. Växter lagrar i stället glukos som **stärkelse**.

+> När cellen behöver energi senare kan glykogenet brytas ner till glukos igen.

Fettsyrorna i fettet kan brytas ner till acetyl-CoA, som går in i citronsyracykeln.

Jämför med kursboken.`,
  },

  // ---- Cellmembranet och övriga organeller ----
  {
    id: "prov2-iq18",
    group: ORG,
    n: 6,
    level: "C",
    q: "Rita upp en eukaryot djurcell och skriv ut cellens olika delar och organeller. Förklara kortfattat organellernas funktioner.",
    refs: ["d8-l3", "d8-l1", "d8-l4", "d7-l5"],
    keyPoints: [
      "Cellmembranet styr in och ut, cytoplasman omger organellerna, cellkärnan har DNA",
      "Ribosomer bildar proteiner, strävt ER bearbetar och golgiapparaten sorterar dem",
      "Slätt ER tillverkar lipider, och peroxisomer tar hand om skadliga syreföreningar",
      "Lysosomer bryter ner, och mitokondrier bildar ATP",
      "Cellskelettet ger stadga, rörelse och transport",
    ],
    modelAnswer: `Rita en cell utan cellvägg, med cellmembranet runt om och cytoplasma inuti. Du kan öva på att namnge delarna med bilden under Öva i Del 8.

| Del | Funktion |
| --- | --- |
| **Cellmembran** | gräns mot omvärlden. Styr vad som kommer in och ut och tar emot signaler |
| **Cytoplasma** | vätskan där organellerna ligger |
| **Cellkärna** | innehåller cellens DNA |
| **Ribosomer** | här bildas proteiner |
| **Strävt ER** | har ribosomer på utsidan. Bearbetar och transporterar proteiner |
| **Slätt ER** | tillverkar lipider och gör om skadliga fettlösliga ämnen till vattenlösliga |
| **Golgiapparaten** | sorterar, lagrar och märker ämnen och skickar ut dem med exocytos |
| **Lysosomer** | bryter ner makromolekyler och skadade organeller i en sur lösning |
| **Peroxisomer** | gör om skadliga syreföreningar till syrgas och vatten |
| **Mitokondrier** | citronsyracykeln och andningskedjan. Här bildas ATP, bland annat med ATP-syntas |
| **Cellskelett** | proteintrådar som står för cellens rörelse, stadga och transport |
| **Flagell** (vissa celler) | rörelse |

En växtcell har dessutom cellvägg, kloroplaster och en stor vakuol, men de flesta växtceller saknar lysosomer och flagell.`,
  },
  {
    id: "prov2-iq19",
    group: ORG,
    n: 7,
    level: "E",
    q: "Beskriv kort de olika funktionerna hos cellmembranet och det endoplasmatiska nätverket.",
    refs: ["d8-l1", "d8-l2", "d8-l3"],
    keyPoints: [
      "Cellmembranet styr vad som kommer in och ut",
      "Cellmembranet tar emot signaler med receptorer",
      "Strävt ER: proteiner bildas, bearbetas och transporteras",
      "Slätt ER: tillverkar lipider och gör skadliga fettlösliga ämnen vattenlösliga",
    ],
    modelAnswer: `**Cellmembranet** är cellens gräns mot omvärlden. Det är ett dubbelt lager av fosfolipider med kolesterol och proteiner.

- Det styr vad som kommer in och ut. Små molekyler som syre och koldioxid passerar fritt, vatten går genom aquaporiner, och andra ämnen tas in med transportproteiner eller med endocytos.
- Med **receptorproteiner** tar det emot signaler.
- Andra membranproteiner förankrar cellen, har enzymaktivitet och ger cellen dess identitet.

**Endoplasmatiska nätverket (ER)** är ett förgrenat kanal- och transportsystem som strålar ut från cellkärnan.

- **Strävt ER** har ribosomer på utsidan. Proteinerna som bildas där bearbetas och transporteras vidare, i membranblåsor till golgiapparaten.
- **Slätt ER** tillverkar lipider till cellens membran och gör om skadliga fettlösliga ämnen till vattenlösliga, så att de kan lämna kroppen. Det är viktigt i levern.`,
  },
  {
    id: "prov2-iq20",
    group: ORG,
    n: 8,
    level: "E",
    q: "Vad har lysosomer och peroxisomer för uppgifter?",
    refs: ["d8-l3"],
    keyPoints: [
      "Lysosomer bryter ner makromolekyler och skadade organeller",
      "Peroxisomer avgiftar: de tar hand om skadliga syreföreningar",
    ],
    modelAnswer: `**Lysosomer** är membranblåsor fyllda med en mycket **sur** lösning. Protonpumpar i membranet pumpar aktivt in vätejoner, så att pH hålls lågt. Enzymerna i lysosomen bryter ner **makromolekyler**, till exempel det cellen har tagit in med endocytos, och **skadade organeller**. Lysosomer kan också bryta ner den egna cellen, som när grodyngelns svans försvinner.

**Peroxisomer** är organeller med oxiderande enzymer. De tar hand om **skadliga syreföreningar**, till exempel fria radikaler, som är mycket reaktiva. De omvandlas till väteperoxid och sedan till syrgas och vatten. Peroxisomerna står alltså för avgiftning.`,
  },

  // ---- Cellers samverkan ----
  {
    id: "prov2-iq21",
    group: SAM,
    n: 9,
    level: "C",
    q: "Vad har proteinerna i cellmembranet för funktion när det gäller kommunikation? Ge exempel.",
    refs: ["d8-l1", "d8-l5"],
    keyPoints: [
      "Receptorproteiner tar emot signaler",
      "Signalen leds vidare in i cellen via sekundära budbärare",
      "Proteiner på cellytan gör att celler känner igen varandra",
      "Minst ett exempel, som ett hormon och dess receptor, eller gap junctions",
    ],
    modelAnswer: `- **Receptorproteiner** tar emot signaler, till exempel hormoner, signaler mellan nervceller och signaler i immunförsvaret. Signalmolekylen binder till receptorn, som leder signalen vidare in i cellen via **sekundära budbärare**. De kan aktivera en enzymreaktion eller ett genuttryck.
- **Proteiner på cellytan** ger cellen dess identitet (antigena egenskaper), så att celler kan känna igen varandra.
- **Förankringsproteiner** kopplar ihop cellen med andra celler.
- **Gap junctions** är kanaler mellan grannceller, så att joner, näringsämnen och signalsubstanser kan gå direkt från cell till cell.

Steroidhormoner är ett undantag: de passerar membranet och binder till en receptor inne i cellen.

+> Kanalerna i gap junctions är byggda av proteiner.`,
  },
  {
    id: "prov2-iq22",
    group: SAM,
    n: 10,
    level: "C",
    q: "Hur sker kommunikationen mellan celler hos växter och djur?",
    refs: ["d8-l5", "d1-l1"],
    keyPoints: [
      "Receptorer tar emot kemiska signaler, som hormoner, och för dem vidare",
      "Växter: plasmodesmer, kanaler genom cellväggen mellan grannceller",
      "Djur: gap junctions, kanaler för till exempel joner och signalsubstanser",
    ],
    modelAnswer: `**Med signalämnen:** celler tar emot kemiska signaler, som hormoner, med **receptorer**. Receptorn i membranet för signalen vidare via sekundära budbärare, som kan aktivera enzymer eller gener. Celler reagerar också på ljus, temperatur, dagslängd och signaler från andra celler.

**Direkt mellan grannceller:**

- **Växter** har **plasmodesmer**, kanaler genom cellväggen som förbinder grannceller.
- **Djur** har **gap junctions**, kanaler genom vilka joner, näringsämnen och signalsubstanser går mellan cellerna. De finns i nästan alla celler.

Djurceller hålls också ihop av **tight junctions**, där membranen är tätt sammanfogade, och **desmosomer**, som förankrar cellerna.`,
  },
  {
    id: "prov2-iq23",
    group: SAM,
    n: 11,
    level: "C",
    q: "Ge exempel på hur celler kan differentieras.",
    refs: ["d8-l6", "d2-l2"],
    keyPoints: [
      "Olika gener aktiveras i olika celler",
      "Minst en sak som styr, till exempel polarisering, grannceller eller signaler utifrån",
      "Ett exempel, som hudceller och nervceller från ektodermen",
    ],
    modelAnswer: `Celler **differentieras** (specialiseras) när olika gener aktiveras i dem.

- En cell kan **polariseras**: olika ämnen får olika koncentration i olika delar av cellen. Vid celldelningen får de nya cellerna olika koncentrationer, och olika gener kan aktiveras.
- **Närliggande celler** och **signaler utifrån** påverkar vilka gener som styr.
- **Hox-gener** är grupper av gener som styr andra gener, som i sin tur påverkar reglerande proteiner.

**Exempel:** i embryot bildas tre cellager. Från ektodermen bildas till exempel hudceller och nervceller, från mesodermen muskelceller och röda blodkroppar och från endodermen lungceller. Hos växter differentieras cellerna bakom meristemet, till exempel i roten.`,
  },
  {
    id: "prov2-iq24",
    group: SAM,
    n: 12,
    level: "C",
    q: "Ge exempel på olika typer av stamceller. Varför behövs de hos en vuxen individ?",
    refs: ["d8-l6"],
    keyPoints: [
      "Minst två typer av stamceller och vad de kan bli",
      "Kroppen behöver nya celler hela livet, eftersom celler dör",
      "Stamceller delar sig och bildar nya, specialiserade celler",
    ],
    modelAnswer: `| Stamceller | Kan utvecklas till | Finns |
| --- | --- | --- |
| **Totipotenta** | alla typer av celler | i den befruktade äggcellen |
| **Pluripotenta** | nästan alla typer av celler | i embryot |
| **Multipotenta** | en viss typ av cell i en viss vävnad | i navelsträngen och hos vuxna |
| **Unipotenta** | se nedan | hos vuxna |

**Varför de behövs hos vuxna:** celler ska inte leva för evigt. De dör genom apoptos, och telomererna förkortas vid varje celldelning. Därför behöver kroppen nya celler hela livet. Stamcellerna delar sig både till nya, specialiserade celler och till nya, oförändrade stamceller, så att det alltid finns stamceller kvar.

+> En unipotent stamcell kan bara bli en enda celltyp. Hos vuxna ersätter stamcellerna celler som slits ut eller skadas, till exempel blodceller och hudceller.`,
  },
  {
    id: "prov2-iq25",
    group: SAM,
    n: 13,
    level: "E",
    q: "Beskriv kortfattat apoptos.",
    refs: ["d8-l6"],
    keyPoints: [
      "Programmerad celldöd",
      "Det är normalt: celler ska inte leva för evigt",
      "Något om varför, till exempel uteblivna signaler eller förkortade telomerer",
    ],
    modelAnswer: `**Apoptos** är **programmerad celldöd**. Celler ska inte leva för evigt.

- Celler behöver signaler för att fortsätta dela sig. När signalerna uteblir kan den programmerade celldöden starta.
- Telomererna, kromosomernas ändar, förkortas vid varje celldelning.
- Om telomererna inte förkortas som de ska kan det vara en tumör. I cancerceller förlänger telomeras telomererna.

**Exempel:** grodyngelns svans försvinner, och huden mellan fingrarna hos ett foster bryts ner.`,
  },

  // ---- Transport ----
  {
    id: "prov2-iq26",
    group: TRA,
    n: 1,
    level: "E",
    q: "Vad har de olika transportproteinerna för funktion?",
    refs: ["d8-l2", "d8-l3", "d1-l4"],
    keyPoints: [
      "Kanalproteiner: släpper igenom ämnen, framför allt joner, med gradienten",
      "Bärarproteiner: transporterar ämnen både med och mot gradienten",
      "Mot gradienten är det aktiv transport, som kostar ATP",
    ],
    modelAnswer: `- **Kanalproteiner** är som rör i membranet. De släpper in och ut ämnen, framför allt **joner**, **med** koncentrationsgradienten. Det är passiv transport. Rören kan öppnas och stängas.
- **Bärarproteiner** är som slussar som öppnas mot en sida av membranet i taget. De kan transportera **både med och mot** koncentrationsgradienten. Mot gradienten är det aktiv transport, och den kostar ATP.
- **Aquaporiner** är porer som släpper igenom vatten.
- **Protonpumpar**, till exempel i lysosomens membran, pumpar aktivt vätejoner med hjälp av ATP.`,
  },
  {
    id: "prov2-iq27",
    group: TRA,
    n: 2,
    level: "E",
    q: "Vad menas med aktiv och passiv transport? Vad är skillnaden?",
    refs: ["d8-l2", "d1-l3", "d1-l4", "d2-l3", "d8-l3"],
    keyPoints: [
      "Passiv: från hög till låg koncentration, utan energi",
      "Aktiv: från låg till hög koncentration, kostar ATP",
    ],
    modelAnswer: `- **Passiv transport** går **med** koncentrationsgradienten, från hög till låg koncentration. Den kräver ingen energi. Exempel: diffusion av syre och koldioxid, osmos, och joner genom kanalproteiner.
- **Aktiv transport** går **mot** koncentrationsgradienten, från låg till hög koncentration. Den kostar **ATP** och kräver bärarproteiner eller pumpar. Exempel: rötterna tar upp joner med aktiv transport, och lysosomens protonpumpar pumpar in vätejoner.

**Skillnaden** är alltså riktningen i förhållande till gradienten, och att aktiv transport kostar energi.`,
  },
  {
    id: "prov2-iq28",
    group: TRA,
    n: 3,
    level: "E",
    q: "Förklara begreppet koncentrationsgradient.",
    refs: ["d1-l3", "d8-l2", "d7-l5"],
    keyPoints: [
      "Skillnaden i ett ämnes koncentration mellan två områden",
      "Ämnen sprider sig av sig själva från hög till låg koncentration",
    ],
    modelAnswer: `En **koncentrationsgradient** är skillnaden i ett ämnes koncentration mellan två områden, till exempel mellan ett membrans två sidor.

Ämnen sprider sig av sig själva från hög till låg koncentration, längs gradienten, tills koncentrationen är lika på båda sidor. Det följer naturens jämviktslag, och rörelsen kallas diffusion. Transport med gradienten är passiv. Transport mot gradienten är aktiv och kostar ATP.

En gradient kan också användas: i mitokondrien pumpar andningskedjan ut vätejoner mellan membranen, och när de strömmar tillbaka längs sin gradient driver de ATP-syntaset.`,
  },
  {
    id: "prov2-iq29",
    group: TRA,
    n: 4,
    level: "E",
    q: "Beskriv hur cellen kan transportera stora biomolekyler över cellmembranet.",
    refs: ["d8-l2", "d8-l3"],
    keyPoints: [
      "Endocytos: membranet bildar en ficka som blir en membranblåsa i cellen",
      "Exocytos: en membranblåsa smälter samman med cellmembranet och töms utanför cellen",
    ],
    modelAnswer: `Stora molekyler, till exempel proteiner, kan inte passera membranet fritt. De transporteras i **membranblåsor**.

**Endocytos** (in i cellen):

1. Cellmembranet bildar en "ficka" runt det som ska tas in.
2. Fickan lämnar membranet och blir en membranblåsa inne i cellen.
3. Flera blåsor kan gå ihop, och lysosomer bryter ner molekylerna.

**Exocytos** (ut ur cellen): en membranblåsa inne i cellen smälter samman med cellmembranet och tömmer sitt innehåll utanför cellen. Golgiapparaten skickar till exempel ut enzymer och signalsubstanser på det sättet.`,
  },

  // ---- Frågor att diskutera ----
  {
    id: "prov2-iq30",
    group: DIS,
    n: 1,
    level: "A",
    q: "Varför är det olämpligt att ha en saltvattenfisk i ett sötvattensakvarium och tvärtom?",
    refs: ["d1-l4", "d1-l5"],
    keyPoints: [
      "Osmos: vatten går mot den sida som har mest lösta ämnen (salt)",
      "Saltvattenfisk i sötvatten: vatten strömmar in, och cellerna sväller",
      "Sötvattensfisk i saltvatten: vatten strömmar ut, och cellerna krymper",
      "Balansen mellan vatten och salter rubbas, och fisken kan dö",
    ],
    modelAnswer: `Svaret bygger på **osmos**: vatten diffunderar genom semipermeabla membran, och det som driver osmosen är skillnaden i koncentration av lösta ämnen, till exempel salter, mellan cellens insida och utsida.

- En **saltvattenfisk i sötvatten** hamnar i en **hypoton** miljö, med lägre saltkoncentration än i fiskens celler och kroppsvätskor. Vatten strömmar in i cellerna, som sväller. Djurceller har ingen cellvägg som håller emot, så de kan spricka.
- En **sötvattensfisk i saltvatten** hamnar i en **hyperton** miljö. Vatten strömmar ut ur cellerna, som krymper.

I båda fallen rubbas balansen mellan vatten och salter i fiskens kropp, och fisken kan dö.

+> Fiskar reglerar vatten och salter med gälarna och njurarna. De flesta arter är anpassade till antingen salt eller sött vatten och klarar inte att byta. Några, till exempel lax och ål, kan vandra mellan saltvatten och sötvatten.`,
  },
  {
    id: "prov2-iq31",
    group: DIS,
    n: 2,
    level: "C",
    q: "Beskriv hur en encellig organism kan röra sig över en plan yta.",
    refs: ["d8-l4"],
    keyPoints: [
      "Amöboid rörelse sköts av aktintrådarna",
      "Trådar förlängs och förkortas, utskott bildas, och cellen flyttar sig framåt",
    ],
    modelAnswer: `**Amöboid rörelse**, som hos en amöba, sköts av **aktintrådarna** i cellskelettet:

1. Aktintrådarna ligger i buntar intill cellmembranet.
2. Aktinmolekyler bygger på vissa trådar så att de förlängs, samtidigt som andra förkortas.
3. Då bildas tillfälliga utskott i cellytan, och cellen flyttar sig framåt.

Motorproteinet **myosin** samverkar med aktintrådarna och rör sig längs dem med hjälp av ATP.

Andra encelliga organismer rör sig med **flageller** eller **cilier**. De svänger när motorproteinet dynein förskjuter intilliggande mikrotubuli mot varandra, och det kostar ATP.`,
  },
  {
    id: "prov2-iq32",
    group: DIS,
    n: 3,
    level: "C",
    q: "Vad händer när det inte finns tillräckligt med kolhydrater för förbränningen?",
    refs: ["d7-l5", "d7-l1"],
    keyPoints: [
      "Fettsyror bryts ner till acetyl-CoA, som går in i citronsyracykeln",
      "Vid svält bryts även proteiner ner, och aminosyrorna ger energi",
      "Det är farligt, eftersom proteinerna behövs, till exempel som enzymer",
    ],
    modelAnswer: `Kroppens behov av energi kan inte stängas av, så cellen använder andra bränslen:

1. **Fettsyror** bryts ner och bildar acetyl-CoA, som går in i citronsyracykeln.
2. Vid **svält** kan aminogruppen plockas bort från proteinernas aminosyror, och kolkedjan förs in i citronsyracykeln.

När kroppen börjar bryta ner sina egna proteiner får det förödande konsekvenser, eftersom proteinerna behövs till cellernas uppbyggnad och arbete, till exempel som enzymer.

+> Innan dess används glykogenlagren i levern och musklerna.`,
  },
  {
    id: "prov2-iq33",
    group: DIS,
    n: 4,
    level: "A",
    q: "Varför kan det vara viktigt att känna till hur förbränningen i kroppen fungerar?",
    refs: ["d7-l5", "d7-l6", "d7-l4"],
    keyPoints: [
      "Minst två skäl, till exempel träning, svält eller cancer",
      "Varje skäl är förklarat med vad som händer i cellandningen eller jäsningen",
    ],
    modelAnswer: `Det finns flera skäl. Några exempel från kursen:

- **Träning:** i muskler som arbetar hårt hinner blodet inte syresätta cellerna, och de bildar ATP med mjölksyrajäsning, som ger mycket mindre ATP. Mjölksyran förs till levern och byggs om till glukos (Coricykeln), och det kostar ATP.
- **Andning:** syre behövs i slutet av andningskedjan. Utan syre används inte andningskedjan och citronsyracykeln, och cellen får bara lite ATP från glykolysen.
- **Kost och svält:** när kolhydraterna inte räcker bryts fett ner, och vid svält kroppens egna proteiner, med allvarliga följder.
- **Sjukdom:** cancerceller tar upp mycket glukos och bildar laktat även när syre finns (Warburg-effekten). Deras ämnesomsättning skiljer sig från friska cellers.

+> Kunskapen används också i livsmedel och i vården, till exempel när jäst får bröd att jäsa eller när man planerar kost och träning.`,
  },
  {
    id: "prov2-iq34",
    group: DIS,
    n: 5,
    level: "C",
    q: "Vad är skillnaden mellan jäsning och vanlig cellandning? Finns det några nackdelar?",
    refs: ["d7-l6", "d7-l4", "d7-l5"],
    keyPoints: [
      "Cellandning använder syre, jäsning gör det inte",
      "Cellandning ger koldioxid och vatten. Jäsning ger mjölksyra, eller etanol och koldioxid",
      "Nackdel med jäsning: mycket mindre ATP per glukos",
    ],
    modelAnswer: `| | Cellandning | Jäsning |
| --- | --- | --- |
| Syre | **aerob**, använder syre | **anaerob**, använder inte syre |
| Var | cytoplasman och mitokondrien | cytoplasman |
| Steg | glykolys, citronsyracykel, andningskedja | glykolys, sedan omvandlas pyruvatet |
| Produkter | koldioxid och vatten | jäst: etanol och koldioxid. Muskler: mjölksyra |
| ATP | mycket | mycket mindre |

**Nackdelar med jäsning:**

- Den ger **mycket mindre ATP** per glukos.
- Mjölksyran från musklerna måste föras till levern och byggas om till glukos i Coricykeln, och det kostar ATP.

**Fördelen** är att cellen kan överleva utan syre. Cellandningen ger mycket mer ATP, men den kräver syre.`,
  },
  {
    id: "prov2-iq35",
    group: DIS,
    n: 6,
    level: "C",
    q: "Redogör för cellandningen.",
    refs: ["d7-l4", "d7-l5", "d7-l6"],
    keyPoints: [
      "Glukos och syre blir koldioxid och vatten, och ATP bildas",
      "Glykolysen i cytoplasman: glukos blir två pyrodruvsyra",
      "Mitokondrien: acetyl-CoA går in i citronsyracykeln, koldioxid avges, NADH och FADH~2~ bildas",
      "Andningskedjan i inre membranet: elektronernas energi pumpar ut protoner, som driver ATP-syntas",
      "Syret tar emot elektronerna, och vatten bildas",
    ],
    modelAnswer: `**Syfte:** cellen bryter ner glukos med syre och tar vara på energin i **ATP**. Glukos och syre blir koldioxid och vatten.

1. **Glykolysen** (cytoplasman): glukos (6 kol) bryts ner till två **pyrodruvsyra** (3 kol). 2 ATP (netto) och 2 NADH bildas.
2. **På väg in i mitokondrien** avger varje pyrodruvsyra en **koldioxid**, lämnar väte till NAD^+^ och binds till coenzym A. **Acetyl-CoA** bildas.
3. **Citronsyracykeln** (mitokondrien): acetyl-CoA reagerar med oxalättiksyra till citronsyra. Under varvet avges två koldioxid, och NADH, FADH~2~ och ATP bildas. Cykeln slutar med oxalättiksyra igen.
4. **Andningskedjan** (mitokondriens inre membran): NADH och FADH~2~ lämnar energirika elektroner. Deras energi pumpar ut protoner mellan membranen, och protonerna strömmar tillbaka genom **ATP-syntas**, som bildar ATP. **Syre** tar emot elektronerna, och vatten bildas.

Glukosens 6 kol lämnar som 6 koldioxid. Utan syre stannar nedbrytningen efter glykolysen, och cellen jäser i stället.`,
  },
];

export const extraQuestions: StudyQuestion[] = [
  {
    id: "prov2-iq36",
    group: EXTRA,
    n: 1,
    level: "C",
    q: "Jämför fotosyntesen och cellandningen. Hur hänger de ihop?",
    refs: ["d3-l1", "d3-l2", "d3-l3", "d3-l4", "d7-l4", "d7-l5"],
    keyPoints: [
      "Fotosyntesen: koldioxid och vatten blir socker och syrgas med ljusets energi",
      "Cellandningen: socker och syre blir koldioxid och vatten, och ATP bildas",
      "Den enas produkter används av den andra",
    ],
    modelAnswer: `| | Fotosyntes | Cellandning |
| --- | --- | --- |
| Var | kloroplasten | cytoplasman och mitokondrien |
| In | koldioxid, vatten och ljus | glukos och syre |
| Ut | socker och syrgas | koldioxid, vatten och ATP |
| Energin | ljusets energi lagras i socker | sockrets energi tas tillvara i ATP |

**Så hänger de ihop:** det fotosyntesen bildar, socker och syre, är det cellandningen använder. Det cellandningen bildar, koldioxid och vatten, används i fotosyntesen.

**Likheter:** båda har en elektrontransportkedja i ett membran som bygger upp en skillnad i vätejoner, och båda bildar ATP med **ATP-syntas**. Calvincykeln och citronsyracykeln är båda cykler som slutar med samma molekyl som de börjar med. Växter gör både fotosyntes och cellandning.`,
  },
  {
    id: "prov2-iq37",
    group: EXTRA,
    n: 2,
    level: "A",
    q: "ATP-syntas finns både i kloroplasten och i mitokondrien. Jämför hur ATP bildas på de två ställena.",
    refs: ["d3-l2", "d3-l3", "d7-l5"],
    keyPoints: [
      "Samma princip: vätejoner strömmar tillbaka genom ATP-syntas, så att ATP bildas",
      "Kloroplasten: vätejonerna samlas i lumen, och energin kommer från ljuset",
      "Mitokondrien: vätejonerna samlas mellan membranen, energin kommer från glukosen (via NADH och FADH~2~)",
    ],
    modelAnswer: `**Samma princip:** på båda ställena samlas vätejoner på ena sidan av ett membran. När de strömmar tillbaka genom **ATP-syntas** driver de enzymet, och ATP bildas av ADP och fosfat.

**Kloroplasten:** vätejonerna samlas i tylakoidens **lumen**, både när vatten spjälkas i fotosystem II och när elektronerna passerar elektrontransportkedjan. De strömmar ut till stroma genom ATP-syntaset. Energin kommer från **ljuset**, och elektronerna hamnar till sist i **NADPH**.

**Mitokondrien:** andningskedjan i det inre membranet pumpar ut vätejoner till utrymmet mellan membranen med energi från elektronerna i NADH och FADH~2~. De strömmar tillbaka in i **matrix** genom ATP-syntaset. Energin kommer från **glukosen**, och elektronerna hamnar till sist hos **syret**, som bildar vatten.`,
  },
  {
    id: "prov2-iq38",
    group: EXTRA,
    n: 3,
    level: "C",
    q: "Förklara vad aktiveringsenergi är och hur enzymer påverkar den.",
    refs: ["d7-l3"],
    keyPoints: [
      "Energin som behövs för att en reaktion ska starta",
      "Alla reaktioner behöver den, även de som frigör energi",
      "Enzymer är katalysatorer och sänker aktiveringsenergin",
    ],
    modelAnswer: `**Aktiveringsenergi** är den energi som behövs för att en reaktion ska starta. Alla reaktioner behöver den, även de som frigör energi. Ved reagerar inte med syre av sig själv, trots att förbränningen frigör mycket energi. Först när en tändsticka tillför värme börjar veden brinna.

**Enzymer** är katalysatorer. De sänker aktiveringsenergin, så att reaktionen kan starta, och de förbrukas inte själva. De är ofta specifika: ett enzym för en reaktion, till exempel sukras, som bryter ner sukros.

ATP har en annan roll: ATP ger energin till reaktioner där produkterna har mer energi än utgångsämnena. Det är enzymerna, inte ATP, som sänker aktiveringsenergin.`,
  },
  {
    id: "prov2-iq39",
    group: EXTRA,
    n: 4,
    level: "E",
    q: "Beskriv mitokondriens uppbyggnad och vad som sker i de olika delarna.",
    refs: ["d7-l5", "d7-l4"],
    keyPoints: [
      "Yttre membran, veckat inre membran (cristae) och intermembranområde",
      "Vätejonerna pumpas ut till intermembranområdet",
      "Andningskedjan och ATP-syntaset sitter i det inre membranet",
      "Enzymerna för citronsyracykeln finns i matrix",
    ],
    modelAnswer: `- Det **yttre membranet** styr vilka ämnen som passerar.
- **Intermembranområdet** ligger mellan membranen. Hit pumpas vätejonerna, så att koncentrationen blir hög.
- Det **inre membranet** är veckat i **cristae**. Här sitter andningskedjan och ATP-syntaset.
- **Matrix** finns innanför det inre membranet. Här finns enzymerna för citronsyracykeln.
- Mitokondrien har eget **mitokondrie-DNA**.

Glykolysen sker inte i mitokondrien, utan i cytoplasman.`,
  },
  {
    id: "prov2-iq40",
    group: EXTRA,
    n: 5,
    level: "C",
    q: "Följ ett enzym som bukspottkörtelns celler skickar ut till tunntarmen. Vilka delar av cellen passerar det, och vad händer där?",
    refs: ["d8-l3", "d8-l4", "d8-l2"],
    keyPoints: [
      "Ribosomerna på det sträva ER bildar enzymet, och ER bearbetar det",
      "En membranblåsa för det till golgiapparaten, som sorterar och lagrar det",
      "Enzymet lämnar cellen med exocytos",
    ],
    modelAnswer: `1. **Ribosomerna** på det **sträva ER** bildar enzymet, som är ett protein.
2. Enzymet **bearbetas** i det endoplasmatiska nätverket.
3. Det förses med en **membranblåsa** och förs till **golgiapparaten**.
4. Golgiapparaten **sorterar och lagrar** blåsan och ger den en "etikett" som visar vart den ska.
5. Enzymet lämnar cellen med **exocytos**: blåsan smälter samman med cellmembranet och tömmer enzymet utanför cellen.

Membranblåsor kan bäras genom cellen av motorproteinet **myosin**, som går längs aktintrådarna.`,
  },
  {
    id: "prov2-iq41",
    group: EXTRA,
    n: 6,
    level: "A",
    q: "Vad skulle hända om protonpumparna i lysosomens membran slutade fungera?",
    refs: ["d8-l3", "d8-l2"],
    keyPoints: [
      "Protonpumparna pumpar in vätejoner och håller pH lågt",
      "Utan dem blir pH högre, och enzymerna verkar långsammare",
      "Nedbrytningen bromsas, och det som skulle brytas ner samlas i cellen",
    ],
    modelAnswer: `Protonpumparna pumpar **aktivt** in vätejoner från cytoplasman, med ATP. Det håller lysosomens pH konstant lågt, och lösningen blir mycket sur.

Om pumparna slutade fungera skulle pH i lysosomen inte längre hållas lågt. Lysosomens enzymer verkar långsamt vid högre pH, så nedbrytningen av makromolekyler och skadade organeller skulle gå mycket långsammare. Det cellen har tagit in med endocytos och sådant som ska brytas ner skulle då kunna samlas i cellen.

Exemplet visar att den sura miljön kostar energi: den upprätthålls med aktiv transport.`,
  },
  {
    id: "prov2-iq42",
    group: EXTRA,
    n: 7,
    level: "A",
    q: "Varför kan ett steroidhormon påverka cellens gener direkt, medan de flesta andra signalmolekyler behöver en receptor i cellmembranet?",
    refs: ["d8-l5", "d8-l1", "d7-l2"],
    keyPoints: [
      "Andra signalmolekyler stannar utanför, och receptorn för signalen vidare via sekundära budbärare",
      "Steroider är lipider och tar sig igenom membranet",
      "Hormonet och receptorn inne i cellen påverkar DNA direkt",
    ],
    modelAnswer: `Cellmembranet består av fosfolipider med ett vattenlösligt och ett fettlösligt skikt. Större molekyler kan inte passera fritt.

**De flesta signalmolekyler** stannar därför utanför cellen. De binder till en **receptor i membranet**, och receptorn leder signalen vidare in i cellen via **sekundära budbärare**, som kan aktivera en enzymreaktion eller ett genuttryck.

**Steroider** är lipider och inte vattenlösliga. Ett steroidhormon kan därför ta sig igenom membranets fettlösliga skikt och binda till en receptor **inne i cellen**. Hormonet och receptorn påverkar sedan DNA i cellkärnan direkt, så att nya proteiner bildas.`,
  },
  {
    id: "prov2-iq43",
    group: EXTRA,
    n: 8,
    level: "C",
    q: "Förklara hur telomererna hänger ihop med att celler inte delar sig i all oändlighet, och vad som är annorlunda i cancerceller.",
    refs: ["d8-l6"],
    keyPoints: [
      "Telomererna förkortas vid varje celldelning",
      "När telomererna har blivit för korta slutar cellen att dela sig",
      "I cancerceller förlänger telomeras telomererna, så att cellerna kan fortsätta dela sig",
    ],
    modelAnswer: `**Telomererna** är kromosomernas ändar. De förkortas vid varje celldelning. Celler ska inte leva för evigt, och den programmerade celldöden, **apoptos**, hänger ihop med att telomererna blir kortare. En cell kan alltså bara dela sig ett begränsat antal gånger. Celler behöver också signaler för att fortsätta dela sig, och när signalerna uteblir kan apoptosen starta.

+> När telomererna har blivit för korta slutar cellen att dela sig.

Om telomererna **inte** förkortas som de ska kan det vara en **tumör**. I cancerceller bildas **telomeras**, som förlänger telomererna. Då kan cellerna fortsätta dela sig, i stället för att stoppas.`,
  },
  {
    id: "prov2-iq44",
    group: EXTRA,
    n: 9,
    level: "C",
    q: "Jämför växternas meristem med djurens stamceller.",
    refs: ["d8-l6", "d2-l1", "d2-l2"],
    keyPoints: [
      "Likhet: cellerna delar sig, och nya celler differentieras",
      "Meristem är växternas tillväxtvävnad i bestämda zoner",
      "Växtens celler är totipotenta, men stamceller hos vuxna djur blir bara vissa celltyper",
    ],
    modelAnswer: `**Likheter:** båda är celler som kan dela sig och bilda nya, specialiserade celler. Cellerna **differentieras** efter delningen.

**Meristem** är växternas **tillväxtvävnad** (delningsvävnad). Där delar sig cellerna, så att växten kan växa på längden och på bredden, till exempel bakom rotspetsen och i kambiet mellan ved och bark. Bakom meristemet differentieras cellerna.

**Stamceller** hos djur finns i olika typer. Totipotenta kan bli alla celltyper, pluripotenta nästan alla och multipotenta en viss celltyp i en viss vävnad. Stamcellerna delar sig både till specialiserade celler och till nya, oförändrade stamceller.

**Skillnader:** meristem är en vävnad i bestämda tillväxtzoner, till exempel bakom rotspetsen och i kambiet, och växtens celler är totipotenta. Djurens stamceller är totipotenta bara i den befruktade äggcellen. Hos vuxna är de multipotenta eller unipotenta: de kan bara bli vissa celltyper.

+> Därför kan man till exempel odla en ny växt från en stickling.`,
  },
  {
    id: "prov2-iq45",
    group: EXTRA,
    n: 10,
    level: "E",
    q: "Vad är skillnaden mellan en mättad och en omättad fettsyra?",
    refs: ["d7-l2"],
    keyPoints: [
      "Mättad: inga dubbelbindningar",
      "Omättad: minst en dubbelbindning",
    ],
    modelAnswer: `Fettsyror är långa kolkedjor. De delas in efter hur många **dubbelbindningar** de har mellan kolatomerna:

- En **mättad** fettsyra har **inga** dubbelbindningar.
- En **omättad** fettsyra har **minst en** dubbelbindning.
- En **fleromättad** fettsyra har **flera** dubbelbindningar. Den är alltså också omättad.`,
  },
  {
    id: "prov2-iq46",
    group: EXTRA,
    n: 11,
    level: "C",
    q: "Vad händer med mjölksyran som bildas i en muskel som arbetar hårt?",
    refs: ["d7-l6"],
    keyPoints: [
      "Mjölksyran förs med blodet till levern",
      "I levern byggs den om till glukos",
      "Glukosen går med blodet tillbaka till musklerna",
    ],
    modelAnswer: `När blodet inte hinner syresätta muskelcellerna bildas ATP med **mjölksyrajäsning**. Pyrodruvsyran blir **mjölksyra** (laktat), och NADH lämnar sitt väte så att glykolysen kan fortsätta.

Mjölksyran förs med blodet till **levern**. Där byggs den om till pyruvat och sedan till **glukos**, och det kostar ATP. Glukosen går med blodet tillbaka till musklerna, som kan använda den igen.

Kretsloppet kallas **Coricykeln** eller mjölksyracykeln.`,
  },
  {
    id: "prov2-iq47",
    group: EXTRA,
    n: 12,
    level: "A",
    q: "Jäst och cancerceller kan båda jäsa fast det finns syre. Jämför Crabtree-effekten och Warburg-effekten.",
    refs: ["d7-l6"],
    keyPoints: [
      "Likhet: mycket glukos tas upp, och jäsningen ger mycket mindre ATP än cellandning",
      "Crabtree: jäst vid hög sockerhalt, etanol och koldioxid",
      "Warburg: snabbt växande djurceller, som cancerceller, bildar laktat",
      "Cellandningen hämmas vid Crabtree men är ofta fortfarande aktiv vid Warburg",
    ],
    modelAnswer: `**Likheter:** i båda fallen tar cellerna upp mycket glukos. Glukosen bryts ner i **glykolysen** i cytoplasman, och pyruvatet omvandlas i jäsning, **trots att syre finns**. Jäsningen ger mycket mindre ATP än cellandning.

**Crabtree-effekten** gäller **jäst**. Vid hög sockerhalt jäser jästen även när syre finns, och cellandningen hämmas. Produkterna är **etanol och koldioxid**.

**Warburg-effekten** gäller snabbt växande djurceller, till exempel **cancerceller**. De tar upp mycket glukos och bildar **laktat**, även när syre finns. Cellandningen nedregleras men är ofta fortfarande aktiv.`,
  },
];
