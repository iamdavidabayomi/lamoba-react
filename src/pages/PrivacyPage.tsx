export const PrivacyPage = () => {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-16">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Privacybeleid
          </h1>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Introductie</h2>
              <p className="text-gray-700 mb-4">
                Lamoba Verhuisbedrijf (“wij”, “ons” of “onze”) hecht grote waarde aan jouw privacy
                en de bescherming van jouw persoonsgegevens. In dit Privacybeleid leggen wij uit hoe
                wij jouw gegevens verzamelen, gebruiken en beveiligen in overeenstemming met de
                Algemene Verordening Gegevensbescherming (AVG) en Nederlandse privacywetgeving.
              </p>
              <p className="text-gray-700">
                Door gebruik te maken van onze diensten of door jouw gegevens aan ons te verstrekken,
                ga je akkoord met de praktijken die in dit beleid worden beschreven.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Welke Gegevens Wij Verzamelen</h2>
              <p className="text-gray-700 mb-4">
                Wij verzamelen persoonsgegevens die je rechtstreeks aan ons verstrekt wanneer je:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li>Een offerte aanvraagt of een verhuisdienst boekt</li>
                <li>Contact met ons opneemt via telefoon, e-mail of onze website</li>
                <li>Je inschrijft voor onze nieuwsbrief of marketingcommunicatie</li>
                <li>Feedback of beoordelingen achterlaat</li>
              </ul>

              <p className="text-gray-700 mb-4">De soorten gegevens die wij kunnen verzamelen zijn:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Naam en contactgegevens (e-mail, telefoonnummer)</li>
                <li>Adresgegevens (ophaal- en afleverlocatie)</li>
                <li>Verhuisdatum en voorkeuren voor diensten</li>
                <li>Betalingsgegevens</li>
                <li>Communicatiegeschiedenis (e-mails, telefoongesprekken, berichten)</li>
              </ul>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Hoe Wij Jouw Gegevens Gebruiken</h2>
              <p className="text-gray-700 mb-4">Wij gebruiken jouw persoonsgegevens voor:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Het leveren van onze verhuisdiensten</li>
                <li>Het verwerken van offertes en boekingen</li>
                <li>Communicatie rondom jouw verhuizing</li>
                <li>Het versturen van bevestigingen, updates en herinneringen</li>
                <li>Betalingsafhandeling en fraudepreventie</li>
                <li>Verbetering van onze dienstverlening</li>
                <li>Marketingcommunicatie (alleen met jouw toestemming)</li>
                <li>Het voldoen aan wettelijke verplichtingen</li>
              </ul>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Wettelijke Grondslagen</h2>
              <p className="text-gray-700 mb-4">Wij verwerken persoonsgegevens op basis van:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li><strong>Overeenkomst:</strong> Gegevens die nodig zijn om onze diensten uit te voeren</li>
                <li><strong>Gerechtvaardigd belang:</strong> Voor het verbeteren van onze bedrijfsvoering</li>
                <li><strong>Toestemming:</strong> Voor marketing of optionele cookies</li>
                <li><strong>Wettelijke verplichting:</strong> Voor belasting-, administratie- en regelgevingsdoeleinden</li>
              </ul>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Delen van Gegevens</h2>
              <p className="text-gray-700 mb-4">Wij verkopen jouw gegevens niet. Wij kunnen gegevens delen met:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li><strong>Dienstverleners:</strong> Betaalproviders, IT-partners, verzekeraars</li>
                <li><strong>Autoriteiten:</strong> Indien wettelijk verplicht</li>
                <li><strong>Zakelijke overdrachten:</strong> Bij fusie of verkoop van het bedrijf</li>
              </ul>
              <p className="text-gray-700">
                Alle derde partijen zijn verplicht om vertrouwelijkheid en veiligheid te waarborgen.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Bewaartermijnen</h2>
              <p className="text-gray-700 mb-4">Wij bewaren persoonsgegevens zolang als nodig om:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li>Onze diensten te leveren</li>
                <li>Te voldoen aan wet- en regelgeving (meestal 7 jaar)</li>
                <li>Geschillen op te lossen</li>
              </ul>
              <p className="text-gray-700">
                Daarna verwijderen of anonimiseren wij jouw gegevens veilig.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Jouw Rechten (AVG)</h2>
              <p className="text-gray-700 mb-4">Je hebt recht op:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li><strong>Inzage:</strong> Een kopie van jouw gegevens</li>
                <li><strong>Rectificatie:</strong> Aanpassing van onjuiste gegevens</li>
                <li><strong>Verwijdering:</strong> “Recht om vergeten te worden”</li>
                <li><strong>Beperking:</strong> Verwerking beperken</li>
                <li><strong>Overdraagbaarheid:</strong> Jouw gegevens in een gestructureerd formaat</li>
                <li><strong>Bezwaar:</strong> Tegen verwerking op basis van gerechtvaardigd belang</li>
                <li><strong>Intrekken van toestemming:</strong> Voor marketing of cookies</li>
              </ul>
              <p className="text-gray-700">
                Om deze rechten uit te oefenen, neem contact op via{' '}
                <a href="mailto:info@lamobaverhuisbedrijf.nl" className="text-primary hover:underline">
                  info@lamobaverhuisbedrijf.nl
                </a>.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Gegevensbeveiliging</h2>
              <p className="text-gray-700 mb-4">Wij nemen passende maatregelen zoals:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Beveiligde opslag en encryptie</li>
                <li>Toegangsbeheer en authenticatie</li>
                <li>Regelmatige beveiligingscontroles</li>
                <li>Training van medewerkers</li>
              </ul>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Cookies & Tracking</h2>
              <p className="text-gray-700 mb-4">Onze website kan gebruikmaken van:</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                <li><strong>Noodzakelijke cookies</strong></li>
                <li><strong>Analytische cookies</strong></li>
                <li><strong>Marketingcookies</strong> (met toestemming)</li>
              </ul>
              <p className="text-gray-700">
                Je kunt cookie-instellingen beheren via je browser.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Internationale Gegevensoverdrachten</h2>
              <p className="text-gray-700">
                Indien gegevens buiten de EU worden verwerkt, zorgen wij voor passende
                waarborgen zoals de Standaard Contractuele Clausules van de EU.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Privacy van Kinderen</h2>
              <p className="text-gray-700">
                Onze diensten zijn niet gericht op personen jonger dan 16 jaar.
                Wij verzamelen niet bewust gegevens van kinderen.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Wijzigingen</h2>
              <p className="text-gray-700">
                Wij kunnen dit beleid periodiek wijzigen. Belangrijke wijzigingen worden via de
                website gecommuniceerd.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Contact</h2>
              <p className="text-gray-700 mb-4">
                Voor vragen over dit beleid of jouw rechten, neem contact op:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Lamoba Verhuisbedrijf</strong></p>
                <p className="text-gray-700 mb-2">Utrechtseweg 1A, Amersfoort, Nederland</p>
                <p className="text-gray-700 mb-2">
                  E-mail:{' '}
                  <a href="mailto:info@lamobaverhuisbedrijf.nl" className="text-primary hover:underline">
                    info@lamobaverhuisbedrijf.nl
                  </a>
                </p>
                <p className="text-gray-700">
                  Telefoon:{' '}
                  <a href="tel:+31657088522" className="text-primary hover:underline">
                    (06) 57 08 85 22
                  </a>
                </p>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Toezichthouder</h2>
              <p className="text-gray-700 mb-4">
                Je hebt het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Autoriteit Persoonsgegevens</strong></p>
                <p className="text-gray-700 mb-2">Postbus 93374, 2509 AJ Den Haag</p>
                <p className="text-gray-700">
                  Website:{' '}
                  <a href="https://autoriteitpersoonsgegevens.nl" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    autoriteitpersoonsgegevens.nl
                  </a>
                </p>
              </div>
            </div>

            <div>
              <p className="text-gray-700 italic">Laatst bijgewerkt: 1 juni 2023</p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};
