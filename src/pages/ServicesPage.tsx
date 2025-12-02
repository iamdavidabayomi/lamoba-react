import { Home, Building2, Briefcase, Truck, Package, Archive } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CTASection } from '../components/CTASection';

export const ServicesPage = () => {
  return (
    <main className="w-full">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Onze Diensten</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Professionele verhuisdiensten op maat van uw specifieke behoeften.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 gap-12 md:gap-16">

            {/* Home Moving */}
            <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Home size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Woningverhuizing</h2>
                <p className="text-gray-700 mb-4">
                  Veilige, gestructureerde en perfect gecoördineerde verhuizingen voor gezinswoningen en huizen met meerdere verdiepingen.
                </p>

                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Voorzichtig omgaan met waardevolle en kwetsbare items</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Bescherming voor vloeren en deuropeningen</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Demonteren en monteren van meubels</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Strategisch laden voor maximale ruimte-efficiëntie</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Vraag een Offerte Aan
                  </Link>
                  <a
                    href="https://wa.me/31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:w-1/2">
                <img
                  src="/service/section-1.avif"
                  alt="Woningverhuizing"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>

            {/* Apartment & Student Moves */}
            <div className="flex flex-col lg:flex-row-reverse gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Building2 size={32} />
                </div>

                <h2 className="text-3xl font-bold mb-4">Appartement- & Studentenverhuizing</h2>
                <p className="text-gray-700 mb-4">
                  Snel, flexibel en ideaal voor kleine ruimtes, hogere verdiepingen en stedelijke verhuizingen.
                </p>

                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Ervaring met smalle trappen en liften</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Efficiënt inpakken voor compacte ruimtes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Korte omlooptijden</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Studentvriendelijke tarieven en planning</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Vraag een Offerte Aan
                  </Link>
                  <a
                    href="https://wa.me/+31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:w-1/2">
                <img
                  src="/homepage/section-3.2.avif"
                  alt="Appartementverhuizing"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>

            {/* Office Moving */}
            <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Briefcase size={32} />
                </div>

                <h2 className="text-3xl font-bold mb-4">Kantoorverhuizing</h2>
                <p className="text-gray-700 mb-4">
                  Veilige behandeling van kantoormeubilair, IT-apparatuur en vertrouwelijke documenten.
                </p>

                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>
                      Weekend- en avondverhuizingen om bedrijfsverstoring te minimaliseren
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Professionele omgang met IT-apparatuur</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Georganiseerd labelingssysteem voor snelle opstelling</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Behandeling van vertrouwelijke documenten</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Vraag een Offerte Aan
                  </Link>
                  <a
                    href="https://wa.me/+31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:w-1/2">
                <img
                  src="/homepage/section-1.avif"
                  alt="Kantoorverhuizing"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>

            {/* Man & Van */}
            <div className="flex flex-col lg:flex-row-reverse gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Truck size={32} />
                </div>

                <h2 className="text-3xl font-bold mb-4">Man & Van Service</h2>
                <p className="text-gray-700 mb-4">
                  Budgetvriendelijke optie voor kleine verhuizingen, meubeltransport of eenmalige leveringen.
                </p>

                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Flexibele planning, zelfs op korte termijn</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Ideaal voor transport van losse items</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Uurtarieven zonder minimale tijdsduur</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Professionele bestuurder met laadondersteuning</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Vraag een Offerte Aan
                  </Link>
                  <a
                    href="https://wa.me/+31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:w-1/2">
                <img
                  src="/service/section-2.avif"
                  alt="Man & Van Service"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>

            {/* Packing Service */}
            <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Package size={32} />
                </div>

                <h2 className="text-3xl font-bold mb-4">Inpakservice</h2>
                <p className="text-gray-700 mb-4">
                  Wij pakken, wikkelen, labelen en beschermen elk item met professionele materialen.
                </p>

                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Karton van hoge kwaliteit, noppenfolie en inpakpapier</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Speciale bescherming voor kwetsbare items</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Georganiseerd labelingssysteem</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Uitpakservice beschikbaar</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/quote" className="btn-primary text-center">
                    Vraag een Offerte Aan
                  </Link>
                  <a
                    href="https://wa.me/+31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:w-1/2">
                <img
                  src="/homepage/section-3.1.avif"
                  alt="Inpakservice"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>

            {/* Storage Service */}
            <div className="flex flex-col lg:flex-row-reverse gap-6 md:gap-8 items-center">
              <div className="lg:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Archive size={32} />
                </div>

                <h2 className="text-3xl font-bold mb-4">
                  Opslagservice <span className="text-red-500 text-lg align-middle ml-2">(Nog niet beschikbaar)</span>
                </h2>
                <p className="text-gray-700 mb-4">
                  Schone, veilige opslagruimtes beschikbaar voor zowel korte als lange termijn.
                </p>

                <ul className="space-y-2 mb-6 opacity-50">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Geconditioneerde opslagfaciliteiten</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>24/7 beveiligingssystemen</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Flexibele huurperiodes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Makkelijke toegang wanneer u dat nodig heeft</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button disabled className="btn-primary text-center opacity-50 cursor-not-allowed">
                    Vraag een Offerte Aan
                  </button>
                  <a
                    href="https://wa.me/+31643573904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 text-center opacity-50 pointer-events-none"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:w-1/2">
                <img
                  src="/service/section-3.avif"
                  alt="Opslagservice"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Hulp nodig bij uw verhuizing?"
        description="Neem vandaag contact met ons op voor een persoonlijke offerte."
        primaryButtonText="Vraag een gratis offerte aan"
        primaryButtonLink="/quote"
      />

    </main>
  );
};
