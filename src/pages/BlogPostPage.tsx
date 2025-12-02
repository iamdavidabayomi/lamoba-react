
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
export const BlogPostPage = () => {
  const {
    id
  } = useParams();
  const blogPosts: {
    [key: string]: any;
  } = {
    '1': {
      title: "Hoe Bereid Je Je Voor op een Soepele Verhuizing in Nederland",
      image: "/homepage/blog-1.avif",
      date: "15 juni 2023",
      author: "Lamoba Team",
      content: `
        <p class="text-lg mb-6">Verhuizen naar een nieuwe woning in Nederland kan zowel spannend als uitdagend zijn. Of je nu binnen Amsterdam verhuist, van Utrecht naar Rotterdam gaat of je in een geheel nieuwe stad vestigt – een goede voorbereiding is essentieel voor een soepele overgang. Hier is onze complete gids om je verhuisproces soepel en efficiënt te maken.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Begin Vroeg met Plannen</h2>
        <p class="mb-4">Hoe eerder je begint met plannen, hoe minder stressvol de verhuizing zal zijn. Idealiter begin je 8 tot 12 weken voor de verhuisdatum. Zo heb je genoeg tijd om spullen uit te zoeken, diensten te regelen en administratieve taken af te handelen.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Maak een Verhuischecklist</h2>
        <p class="mb-4">Een gedetailleerde checklist voorkomt chaos. Voeg onder andere deze taken toe:</p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Je verhuurder of makelaar informeren</li>
          <li>Overstappen of afsluiten van nutsvoorzieningen</li>
          <li>Je adreswijziging doorgeven bij de gemeente</li>
          <li>Banken, verzekeraars en werkgevers informeren</li>
          <li>Verhuisdiensten inplannen</li>
          <li>Parkeervergunning voor de verhuiswagen regelen</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">Ontspullen en Organiseren</h2>
        <p class="mb-4">Een verhuizing is hét moment om te ontspullen. Ga kamer voor kamer door en bepaal wat je houdt, doneert, verkoopt of weggooit. In Nederland kun je spullen doneren bij kringloopwinkels of verkopen via Marktplaats.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Ken de Nederlandse Verhuisregels</h2>
        <p class="mb-4">In Nederland gelden specifieke regels rondom verhuizen:</p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>In veel steden is een parkeervergunning nodig voor verhuiswagens</li>
          <li>Appartementen hebben vaak vaste verhuisuren (meestal door de week)</li>
          <li>Liftreserveringen zijn soms verplicht</li>
          <li>Je moet je oude woning netjes achterlaten</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">Pak Strategisch In</h2>
        <p class="mb-4">Begin vroeg met het inpakken van niet-essentiële spullen. Label dozen duidelijk met inhoud en bestemming. Maak daarnaast een aparte doos met essentiële spullen die je direct nodig hebt in je nieuwe woning, zoals:</p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Belangrijke documenten en sleutels</li>
          <li>Toiletspullen en medicatie</li>
          <li>Kleding voor een paar dagen</li>
          <li>Telefoonladers en basis elektronica</li>
          <li>Basis keukenspullen en snacks</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">Schakel Professionele Verhuizers In</h2>
        <p class="mb-4">Hoewel zelf verhuizen goedkoper lijkt, besparen professionele verhuizers zoals Lamoba je tijd, stress en mogelijk schade. Wij zorgen voor veilig inpakken, tillen, transport en levering.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Laatste Tips</h2>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Maak foto's van je oude woning voor oplevering</li>
          <li>Doe een laatste ronde zodat je niets vergeet</li>
          <li>Bewaar belangrijke documenten bij je – niet in de verhuiswagen</li>
          <li>Bevestig alle verhuisdetails een paar dagen vooraf</li>
        </ul>

        <p class="mt-8 text-lg">Klaar voor een stressvrije verhuizing? Neem vandaag nog contact op met Lamoba voor een gratis vrijblijvende offerte. Ons ervaren team staat voor je klaar!</p>
      `
    },
    '2': {
      title: "5 Inpakfouten die je Moet Vermijden",
      image: "/homepage/section-3.1.avif",
      date: "28 mei 2023",
      author: "Lamoba Team",
      content: `
        <p class="text-lg mb-6">Inpakken is een van de belangrijkste onderdelen van verhuizen, maar tegelijk ook waar veel mensen dure fouten maken. Of je nu binnen dezelfde stad verhuist of naar een andere provincie, het vermijden van deze veelvoorkomende fouten kan je tijd, geld en stress besparen.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">1. Te Laat Beginnen</h2>
        <p class="mb-4">Een van de grootste fouten is onderschatten hoeveel tijd inpakken kost. Veel mensen beginnen pas op het laatste moment, wat leidt tot haastig, chaotisch inpakken en een grotere kans op schade of vergeten spullen.</p>
        <p class="mb-4"><strong>Oplossing:</strong> Begin minstens 3–4 weken voor je verhuizing. Start met spullen die je niet vaak gebruikt, zoals seizoensdecoratie, boeken en kleding die je niet direct nodig hebt. Maak een inpakschema met dagelijkse of wekelijkse doelen.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">2. Verkeerde of Slechte Kwaliteit Dozen Gebruiken</h2>
        <p class="mb-4">Het gebruik van oude, beschadigde of ongeschikte dozen vergroot het risico op ongelukken. Zwakke dozen kunnen scheuren tijdens het tillen, en te grote dozen worden snel veel te zwaar.</p>
        <p class="mb-4"><strong>Oplossing:</strong> Gebruik stevige verhuisdozen van goede kwaliteit. Gebruik kleine dozen voor zware items zoals boeken, middelgrote dozen voor keukenspullen en grote dozen voor lichte, volumineuze items zoals beddengoed. Lamoba biedt hoogwaardige verpakkingsmaterialen indien gewenst.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">3. Dozen Niet Goed Labelen</h2>
        <p class="mb-4">Onvoldoende gelabelde dozen zorgen voor chaos bij het uitpakken. Je raakt tijd kwijt met zoeken naar belangrijke spullen en moet mogelijk elke doos openen.</p>
        <p class="mb-4"><strong>Oplossing:</strong> Label dozen duidelijk met:</p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Beschrijving van de inhoud</li>
          <li>Kamer van bestemming</li>
          <li>Waarschuwingen zoals "breekbaar" indien nodig</li>
          <li>Prioriteitsniveau (essentieel, kan wachten, etc.)</li>
        </ul>

        <p class="mb-4">Gebruik eventueel een kleurcodesysteem voor snelle herkenning.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">4. Dozen Overvol Stoppen</h2>
        <p class="mb-4">Dozen te vol stoppen lijkt efficiënt, maar het maakt ze moeilijk te tillen en verhoogt de kans op scheuren. Overvolle dozen stapelen ook niet goed, wat ruimteverlies in de verhuiswagen veroorzaakt.</p>
        <p class="mb-4"><strong>Oplossing:</strong> Doe de “tiltest”: als je de doos niet makkelijk kunt tillen, is hij te zwaar. Laat ruimte bovenin voor bescherming en vul lege ruimtes op met papier of noppenfolie.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">5. Breekbare Spullen Niet Goed Beschermen</h2>
        <p class="mb-4">Alleen een krant om een glas wikkelen is meestal onvoldoende. Onvoldoende bescherming leidt tot kapotte borden, beschadigde elektronica en gebroken decoratie.</p>
        <p class="mb-4"><strong>Oplossing:</strong> Gebruik de juiste materialen:</p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Noppenfolie voor kwetsbare items</li>
          <li>Inpakpapier voor servies en glaswerk</li>
          <li>Opvulmateriaal zoals papier of schuim</li>
          <li>Originele dozen voor elektronica indien beschikbaar</li>
          <li>Vakkenverdelers voor glaswerk</li>
        </ul>

        <p class="mb-4">Wikkel elk item individueel in en creëer zachte lagen onderin en bovenin de doos.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Bonus: Extra Tips voor Succesvol Inpakken</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Houd een aparte "essentials" doos bij de hand</li>
          <li>Maak foto's van elektronische aansluitingen</li>
          <li>Gebruik handdoeken en lakens als extra bescherming</li>
          <li>Bewaar belangrijke documenten en waardevolle spullen bij jezelf</li>
          <li>Pak nooit gevaarlijke materialen in – deze mogen niet in verhuiswagens</li>
        </ul>

        <p class="mt-8 text-lg">Wil je inpakstress helemaal vermijden? Lamoba biedt professionele inpakservices met premium materialen en ervaren verpakkers. Wij nemen het inpakken over, zodat jij je kunt richten op andere zaken. Neem vandaag nog contact op voor een offerte!</p>
      `
    },
    '3': {
      title: "Waarom Professionele Verhuizers Tijd & Stress Besparen",
      image: "/homepage/section-1.avif",
      date: "10 april 2023",
      author: "Lamoba Team",
      content: `
        <p class="text-lg mb-6">
          Veel mensen overwegen om zelf te verhuizen om kosten te besparen. Hoewel een doe-het-zelf verhuizing op het eerste gezicht 
          goedkoper lijkt, biedt een professionele verhuisservice veel meer waarde dan alleen transport. 
          Hier lees je waarom het inhuren van professionals zoals Lamoba vaak de beste keuze is.
        </p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Tijd is Geld</h2>
        <p class="mb-4">
          Een doe-het-zelf verhuizing duurt meestal 2 tot 3 keer zo lang als een professionele verhuizing. Denk aan de tijd die je kwijt bent aan:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Het huren en ophalen van een verhuiswagen</li>
          <li>Meerdere ritten rijden als het voertuig te klein is</li>
          <li>Zelf tillen, laden en lossen</li>
          <li>Het terugbrengen van de huurwagen</li>
          <li>Schoonmaken en mogelijke schade herstellen</li>
        </ul>

        <p class="mb-4">
          Professionele verhuizers doen dit alles in een fractie van de tijd, zodat jij je kunt richten op andere belangrijke zaken 
          zoals administratie, adreswijzigingen, en het inrichten van je nieuwe woning.
        </p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Expertise en Ervaring</h2>
        <p class="mb-4">
          Professionele verhuizers hebben jarenlange ervaring met het verplaatsen van allerlei soorten spullen — van kwetsbare antieke 
          objecten tot grote meubels. Ze weten precies:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Hoe je breekbare items veilig inpakt</li>
          <li>De juiste til- en draagtechnieken</li>
          <li>Hoe je door smalle gangen en trappen manoeuvreert</li>
          <li>Efficiënt laden om ruimte in de verhuiswagen te maximaliseren</li>
          <li>Hoe je speciale items zoals piano’s en kunstwerken behandelt</li>
        </ul>

        <p class="mb-4">Dit vermindert de kans op schade aanzienlijk.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Professioneel Materiaal en Apparatuur</h2>
        <p class="mb-4">
          Verhuisbedrijven investeren in gespecialiseerde tools en materialen die een verhuizing sneller en veiliger maken:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Steekwagens en trolleys</li>
          <li>Verhuisdekens en beschermhoezen</li>
          <li>Spanbanden voor veilige bevestiging</li>
          <li>Professioneel verpakkingsmateriaal</li>
          <li>Gereedschap voor (de)montage van meubels</li>
        </ul>

        <p class="mb-4">
          Deze materialen huren of kopen voor een eenmalige verhuizing kost geld — en professionals gebruiken ze veel efficiënter.
        </p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Verzekering en Aansprakelijkheid</h2>
        <p class="mb-4">
          Bij doe-het-zelf verhuizen ben je zelf verantwoordelijk voor schade aan spullen of aan het huis. 
          Professionele verhuizers zijn verzekerd tegen:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Schade aan je spullen tijdens transport</li>
          <li>Letsel dat ontstaat tijdens het verhuizen</li>
          <li>Schade aan muren, vloeren, deurposten</li>
          <li>Schade aan het voertuig</li>
        </ul>

        <p class="mb-4">Dat geeft rust en zekerheid.</p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Fysieke Veiligheid</h2>
        <p class="mb-4">
          Verhuizen is zwaar werk. Veelvoorkomende doe-het-zelf blessures zijn:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Rug- en schouderblessures</li>
          <li>Spierverrekkingen</li>
          <li>Snijwonden en blauwe plekken</li>
          <li>Valpartijen op trappen</li>
        </ul>

        <p class="mb-4">
          Professionals werken als team, kennen veilige technieken en hebben beschermende uitrusting.
        </p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Stressvermindering</h2>
        <p class="mb-4">
          Verhuizen staat in de top 3 van meest stressvolle levensgebeurtenissen. Professionele verhuizers nemen veel stress weg door:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Het zware fysieke werk over te nemen</li>
          <li>Een duidelijke planning en structuur te bieden</li>
          <li>Verantwoordelijkheid te nemen voor je spullen</li>
          <li>Eventuele inpakservice aan te bieden</li>
          <li>De volledige logistiek te managen</li>
        </ul>

        <p class="mb-4">
          Zo kun jij je richten op het regelen en wennen aan je nieuwe omgeving.
        </p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Verborgen Kosten van Zelf Verhuizen</h2>
        <p class="mb-4">Bij doe-het-zelf verhuizen vergeten mensen vaak kosten zoals:</p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Huur en brandstof van een verhuiswagen</li>
          <li>Verpakkingsmaterialen</li>
          <li>Huur van verhuisgereedschap</li>
          <li>Eten/drinken voor helpers</li>
          <li>Vrij nemen van werk</li>
          <li>Mogelijke schade of medische kosten</li>
        </ul>

        <p class="mb-4">
          Als je alles meerekent, is een professionele verhuizing vaak vergelijkbaar in prijs — soms zelfs goedkoper.
        </p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Het Lamoba Voordeel</h2>
        <p class="mb-4">Bij Lamoba bieden wij:</p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Transparante prijzen zonder verborgen kosten</li>
          <li>Ervaren, vriendelijke en professionele verhuizers</li>
          <li>Flexibele planning afgestemd op jouw agenda</li>
          <li>Volledige verzekering en schade-afhandeling</li>
          <li>Moderne, goed onderhouden verhuisvoertuigen</li>
          <li>Optionele inpak- en uitpakservice</li>
        </ul>

        <p class="mt-8 text-lg">
          Klaar voor een zorgeloze verhuizing? Vraag vandaag nog een gratis offerte aan bij Lamoba en ervaar het verschil 
          tussen doe-het-zelf en professionele kwaliteit.
        </p>
      `
    },
    '4': {
      title: "Verhuizen naar een Klein Appartement: De Ultieme Checklist",
      image: "/blog/section-1.avif",
      date: "22 maart 2023",
      author: "Lamoba Team",
      content: `
        <p class="text-lg mb-6">
          Verhuizen naar of vanuit een klein appartement brengt unieke uitdagingen met zich mee. 
          Beperkte ruimte, smalle trappenhuizen en het ontbreken van een lift vereisen extra planning en aandacht. 
          Met deze complete checklist zorg je voor een soepele en efficiënte verhuizing.
        </p>

        <h2 class="text-2xl font-bold mt-8 mb-4">8 Weken Voor de Verhuizing</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Geef op tijd je huurcontract op (check je opzegtermijn)</li>
          <li>Begin met het zoeken en boeken van een verhuisbedrijf</li>
          <li>Maak een verhuisbudget en tijdplanning</li>
          <li>Begin met opruimen – minder spullen betekent sneller verhuizen</li>
          <li>Verzamel verhuisdozen en materialen of regel een inpakservice</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">6 Weken Voor de Verhuizing</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Meet deurposten, gangen en trappen op in beide woningen</li>
          <li>Meet grote meubels op om te controleren of ze passen</li>
          <li>Reserveer indien mogelijk de lift</li>
          <li>Vraag een parkeervergunning aan voor de verhuiswagen</li>
          <li>Informeer nutsbedrijven over je verhuisdatum</li>
          <li>Werk adreswijzigingen bij voor belangrijke diensten</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">4 Weken Voor de Verhuizing</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Begin met het inpakken van niet-essentiële spullen</li>
          <li>Doneer of verkoop spullen die je niet meer nodig hebt</li>
          <li>Bevestig de verhuisdatum bij het verhuisbedrijf</li>
          <li>Regel postdoorsturing via PostNL</li>
          <li>Maak foto’s van de huidige staat van je woning voor de oplevering</li>
          <li>Controleer de regels van het gebouw voor verhuisdagen</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">2 Weken Voor de Verhuizing</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Bevestig alle reserveringen (lift, parkeren, verhuizers)</li>
          <li>Pak het grootste deel van je spullen in</li>
          <li>Ontdooi en reinig de koelkast</li>
          <li>Breng geleende spullen terug en verzamel wat je hebt uitgeleend</li>
          <li>Regel een schoonmaakservice indien nodig</li>
          <li>Bereid een doos met essentiële spullen voor</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">1 Week Voor de Verhuizing</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Rond het inpakken af</li>
          <li>Bevestig alle details met de verhuizers</li>
          <li>Pak een koffer met kleding en toiletartikelen voor de eerste dagen</li>
          <li>Gooi spullen weg die niet mee kunnen (verf, schoonmaakmiddelen, planten, etc.)</li>
          <li>Bereid snacks en water voor de verhuisdag</li>
          <li>Zet documenten en waardevolle spullen apart</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">Op de Verhuisdag</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Doe een laatste controle van je appartement</li>
          <li>Check kasten, lades en opbergruimtes</li>
          <li>Noteer meterstanden</li>
          <li>Blijf bereikbaar om vragen van verhuizers te beantwoorden</li>
          <li>Bewaar documenten en waardevolle spullen bij jezelf</li>
          <li>Loop de woning door voordat je de sleutels inlevert</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">Speciale Aandachtspunten voor Kleine Appartementen</h2>

        <h3 class="text-xl font-bold mt-6 mb-3">Smalle Trappen en Gangen</h3>
        <p class="mb-4">
          Kleine appartementen hebben vaak lastige toegang. Professionele verhuizers kunnen:
        </p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Meubels demonteren indien nodig</li>
          <li>Speciale apparatuur gebruiken voor zware of grote items</li>
          <li>Muren en hoeken beschermen tijdens het verplaatsen</li>
          <li>Efficiënt manoeuvreren door smalle ruimtes</li>
        </ul>

        <h3 class="text-xl font-bold mt-6 mb-3">Beperkte Parkeerplek</h3>
        <p class="mb-4">
          In steden is parkeren vaak een uitdaging. Zorg voor:
        </p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Tijdige aanvraag van een parkeervergunning</li>
          <li>Reserveren van een parkeerplek indien mogelijk</li>
          <li>Verhuizen tijdens rustige uren</li>
          <li>Communicatie met buren over de verhuiswagen</li>
        </ul>

        <h3 class="text-xl font-bold mt-6 mb-3">Slim Inpakken voor Kleine Ruimtes</h3>
        <p class="mb-4">
          Gebruik de beperkte ruimte optimaal:
        </p>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Gebruik vacuümzakken voor kleding en beddengoed</li>
          <li>Pak spullen in binnen lades en apparaten</li>
          <li>Gebruik koffers voor zware items zoals boeken</li>
          <li>Label dozen duidelijk</li>
          <li>Houd vergelijkbare items bij elkaar</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">Na de Verhuizing</h2>
        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Controleer je spullen op schade</li>
          <li>Begin met het uitpakken van de belangrijkste items</li>
          <li>Test alle apparaten en nutsvoorzieningen</li>
          <li>Werk resterende adreswijzigingen bij</li>
          <li>Maak kennis met je nieuwe buren</li>
          <li>Leer de regels en voorzieningen van het gebouw kennen</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">Waarom Kiezen voor Lamoba bij Appartementverhuizingen</h2>
        <p class="mb-4">
          Lamoba is gespecialiseerd in verhuizingen van kleine appartementen in heel Nederland. 
          We begrijpen de specifieke uitdagingen en hebben de ervaring om deze efficiënt aan te pakken:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Ervaring met smalle trappen en krappe ruimtes</li>
          <li>Verhuizingen zonder lift</li>
          <li>Oplossingen voor beperkte parkeergelegenheid</li>
          <li>Snelle, efficiënte service om tijd te besparen</li>
          <li>Zorgvuldige behandeling van meubels en dozen</li>
        </ul>

        <p class="mt-8 text-lg">
          Klaar om je kleine appartement zorgeloos te verhuizen? Vraag vandaag nog een gratis offerte aan. 
          Ons ervaren team helpt je met zorg, efficiëntie en professionaliteit.
        </p>
      `
    },
    '5': {
      title: "Waarom Lamoba het Goedkoopste Verhuisbedrijf van Nederland is",
      image: "/homepage/section-2.avif",
      date: "23 november 2025",
      author: "Lamoba Team",
      content: `
        <p class="text-lg mb-6">
          Verhuizen is vaak een dure aangelegenheid. Van verhuiswagens en verpakkingsmateriaal tot de kosten van een professioneel team — het telt allemaal snel op. 
          Bij Lamoba geloven we dat kwaliteit niet duur hoeft te zijn. Wij zijn er trots op dat we bekend staan als het goedkoopste verhuisbedrijf van Nederland, 
          zonder in te leveren op de service die je verdient.
        </p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Hoe Wij Onze Prijzen Laag Houden</h2>
        <p class="mb-4">
          Onze lage tarieven zijn geen toeval. Door slimme keuzes en efficiënte processen kunnen wij kosten besparen en dit voordeel direct aan jou doorgeven:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Slimme Logistiek:</strong> Wij plannen onze routes en verhuizingen uiterst efficiënt, waardoor we minder brandstof en tijd verspillen.</li>
          <li><strong>Geen Dure Kantoren:</strong> Wij investeren in onze mensen en bussen, niet in onnodig luxe kantoorpanden.</li>
          <li><strong>Eigen Materiaal:</strong> Wij bezitten al ons eigen materiaal, van verhuiswagens tot verhuisliften, waardoor we geen dure huurkosten hoeven door te berekenen.</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">Transparante Tarieven, Geen Verrassingen</h2>
        <p class="mb-4">
          Bij veel 'goedkope' verhuisbedrijven krijg je achteraf te maken met verborgen kosten. Bij Lamoba doen we dat anders. 
          Onze starttarieven zijn glashelder:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Bus + Chauffeur:</strong> Slechts €65 per uur.</li>
          <li><strong>Bus + Chauffeur + Tilhulp:</strong> Slechts €85 per uur.</li>
          <li><strong>Bus + Chauffeur + 2 Verhuizers:</strong> Slechts €130 per uur.</li>
        </ul>

        <p class="mb-4">
          Je betaalt alleen voor wat je nodig hebt. Geen onverwachte toeslagen, geen kleine lettertjes.
        </p>

        <h2 class="text-2xl font-bold mt-8 mb-4">Kwaliteit Staat Voorop</h2>
        <p class="mb-4">
          Goedkoop betekent bij ons absoluut geen duurkoop. Onze verhuizers zijn:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li>Volledig getraind en ervaren</li>
          <li>Nederlands sprekend en communicatief vaardig</li>
          <li>Uitgerust met professionele materialen (dekens, spanbanden, trolleys)</li>
          <li>Verzekerd tegen schade</li>
        </ul>

        <h2 class="text-2xl font-bold mt-8 mb-4">Bespaar Nog Meer met Onze Tips</h2>
        <p class="mb-4">
          Wil je je verhuizing nog voordeliger maken? Hier zijn een paar tips:
        </p>

        <ul class="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Zelf Inpakken:</strong> Pak je eigen dozen in om arbeidskosten te besparen.</li>
          <li><strong>Demonteer Meubels Vooraf:</strong> Zorg dat grote meubels al uit elkaar zijn gehaald.</li>
          <li><strong>Help Een Handje Mee:</strong> Bij onze tarieven mag je zelf meehelpen tillen om de tijd te verkorten.</li>
        </ul>

        <p class="mt-8 text-lg">
          Kies voor de slimste en voordeligste optie van Nederland. Vraag vandaag nog een offerte aan bij Lamoba en ontdek hoeveel je kunt besparen!
        </p>
      `
    }
  };
  const post = id ? blogPosts[id] : null;
  if (!post) {
    return <main className="w-full min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Blogbericht Niet Gevonden</h1>
        <Link to="/blog" className="text-primary hover:underline">
          Terug naar Blog
        </Link>
      </div>
    </main>;
  }
  return <main className="w-full bg-white">
    {/* Back to Blog */}
    <div className="container mx-auto px-4 md:px-8 py-6">
      <Link to="/blog" className="inline-flex items-center text-primary hover:underline">
        <ArrowLeft size={20} className="mr-2" />
        Terug naar Blog
      </Link>
    </div>
    {/* Hero Image */}
    <div className="w-full h-64 md:h-96 overflow-hidden">
      <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
    </div>
    {/* Article Content */}
    <article className="container mx-auto px-4 md:px-8 py-12 max-w-4xl">
      {/* Meta Information */}
      <div className="flex items-center gap-6 text-gray-600 mb-6">
        <div className="flex items-center gap-2">
          <Calendar size={18} />
          <span>{post.date}</span>
        </div>
        <div className="flex items-center gap-2">
          <User size={18} />
          <span>{post.author}</span>
        </div>
      </div>
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold mb-8">{post.title}</h1>
      {/* Content */}
      <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{
        __html: post.content
      }} />
      {/* CTA Section */}
      <div className="mt-12 p-8 bg-[#F5F9F2] rounded-xl">
        <h3 className="text-2xl font-bold mb-4">Klaar om te Verhuizen?</h3>
        <p className="text-lg mb-6">
          Vraag een gratis offerte aan bij Lamoba en ervaar professionele verhuisservices in heel Nederland.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/quote"
            className="bg-primary text-white hover:bg-[#567d2f] font-medium py-3 px-6 rounded-lg transition-colors text-center"
          >
            Gratis Offerte Aanvragen
          </Link>
          <Link
            to="/contact"
            className="bg-white text-primary border-2 border-primary hover:bg-gray-50 font-medium py-3 px-6 rounded-lg transition-colors text-center"
          >
            Neem Contact Op
          </Link>
        </div>
      </div>
    </article>
  </main>;
};