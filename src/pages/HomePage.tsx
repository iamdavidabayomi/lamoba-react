import { Link } from 'react-router-dom';
import { Home, Building2, Briefcase, Truck, Package, Archive, ArrowRight } from 'lucide-react';
import { TrustBadge } from '../components/TrustBadge';
import { ServiceCard } from '../components/ServiceCard';
import { CTASection } from '../components/CTASection';
import { MapSection } from '../components/MapSection';

export const HomePage = () => {
  const featuredBlogPosts = [{
    id: 1,
    title: 'Hoe bereid je je voor op een soepele verhuizing in Nederland?',
    excerpt: 'Verhuizen binnen Nederland vraagt om een goede planning en voorbereiding. Hier zijn onze beste tips om een soepele overgang te garanderen.',
    image: '/homepage/blog-1.avif',
    date: '15 juni 2023'
  }, {
    id: 2,
    title: '5 Inpakfouten die je moet vermijden',
    excerpt: 'Inpakken is één van de belangrijkste onderdelen van verhuizen. Leer over veelgemaakte fouten en hoe je ze kunt voorkomen voor een stressvrije verhuizing.',
    image: '/homepage/section-3.1.avif',
    date: '28 mei 2023'
  }, {
    id: 3,
    title: 'Waarom professionals inhuren tijd en stress bespaart',
    excerpt: 'Zelf verhuizen lijkt misschien goedkoper, maar professionele verhuizers bieden waarde die verder gaat dan alleen transport. Ontdek de voordelen.',
    image: '/homepage/section-1.avif',
    date: '10 april 2023'
  }];

  return <main className="w-full">


    {/* Hero Section with Background Image */}
    <section className="relative bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-16 md:py-24 lg:py-20 overflow-hidden min-h-[500px] md:min-h-[550px] lg:min-h-[600px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full bg-cover bg-center" style={{
        backgroundImage: "url('/homepage/lamoba-hero.png')"
      }}></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>

      <div className="absolute top-8 right-8 z-10"></div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-2xl md:max-w-3xl lg:max-w-3xl">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 drop-shadow-lg">
            Verhuis met vertrouwen. Verhuis met Lamoba.
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 drop-shadow-lg">
            Premium verhuisdiensten door heel Nederland ontworpen voor comfort, veiligheid en gemoedsrust.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Link to="/quote" className="bg-white text-primary hover:bg-gray-100 font-medium py-3 md:py-4 px-6 md:px-8 rounded-lg transition-all duration-300 shadow-lg text-center text-base md:text-lg">
              Gratis offerte aanvragen
            </Link>

            <a href="https://wa.me/+31643573904" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-medium py-3 md:py-4 px-6 md:px-8 rounded-lg transition-all duration-300 text-center text-base md:text-lg shadow-lg">
              WhatsApp snelle offerte
            </a>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-12 md:mt-16">
          <TrustBadge text="Betrouwbaar Nederlands sprekende verhuizers" />
          <TrustBadge text="Veilige & zorgvuldige behandeling" />
          <TrustBadge text="Transparante prijzen" />
          <TrustBadge text="Service door heel Nederland" />
        </div>
      </div>
    </section>

    {/* Cheapest Moving Company Banner */}
    <section className="bg-[#64963C] text-white py-3">
      <div className="container mx-auto px-4 text-center">
        <p className="font-medium flex flex-col md:flex-row items-center justify-center gap-2">
          <span className="bg-white text-[#64963C] px-2 py-1 rounded text-sm font-extrabold uppercase">Nieuw</span>
          <span>Het Goedkoopste Verhuisbedrijf van Nederland!</span>
          <Link to="/blog/5" className="underline hover:text-gray-200 ml-1 text-base font-normal">
            Lees waarom &rarr;
          </Link>
        </p>
      </div>
    </section>

    {/* About Section */}
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <img src="/homepage/section-1.avif" alt="Professioneel verhuisteam" className="rounded-lg shadow-lg w-full" />
          </div>

          <div className="lg:w-1/2 text-center md:text-left">
            <h2 className="section-title">Jouw verhuizing, onze verantwoordelijkheid</h2>
            <p className="section-subtitle">
              Lamoba Verhuisbedrijf zorgt voor een soepele, stressvrije verhuizing van woningen, appartementen, kantoren en kleine transporten door heel Nederland. Wij combineren professionele expertise met echte zorg, zodat elk item met aandacht en respect wordt behandeld.
            </p>
            <Link to="/about" className="inline-flex items-center text-primary font-medium hover:underline">
              Meer over ons <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="section-title text-center">Onze diensten</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
          <ServiceCard title="Woningverhuizing" description="Zorgvuldig geplande en professioneel uitgevoerde verhuizingen voor huizen en gezinswoningen." icon={<Home size={24} />} />
          <ServiceCard title="Appartement & Studentenverhuizing" description="Efficiënt, snel en geoptimaliseerd voor kleinere ruimtes en smalle trappen." icon={<Building2 size={24} />} />
          <ServiceCard title="Kantoor- & Bedrijfsverhuizing" description="Minimale onderbreking met nauwkeurige behandeling van meubels, elektronica en documenten." icon={<Briefcase size={24} />} />
          <ServiceCard title="Man & Van Service" description="Perfect voor kleine verhuizingen, meubelophaal of snelle leveringen." icon={<Truck size={24} />} />
          <ServiceCard title="Inpak- & Uitpakservice" description="Premium verpakkingsmaterialen en ervaren inpakprofessionals." icon={<Package size={24} />} />
          <ServiceCard title="Opslagoplossingen" description="Beveiligde opslag op korte en lange termijn voor jouw bezittingen." icon={<Archive size={24} />} />
        </div>
      </div>
    </section>

    {/* Pricing */}
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12 mb-12">
          <div className="lg:w-1/2">
            <h2 className="section-title">Starttarieven</h2>
            <p className="text-lg md:text-xl mb-6">
              Duidelijke, eerlijke prijzen — geen verborgen kosten.
            </p>
            <img src="/homepage/section-2.avif" alt="Verhuistarieven" className="rounded-lg shadow-lg w-full" />
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-[#F5F9F2] rounded-xl shadow-custom p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

                <div className="bg-white rounded-lg p-5 md:p-6 shadow-sm">
                  <h3 className="font-bold text-lg md:text-xl mb-2">Bus + Chauffeur (zonder tilhulp)</h3>
                  <p className="text-2xl md:text-3xl font-bold text-primary mb-2">
                    €65{' '}
                    <span className="text-base md:text-lg text-gray-600 font-normal">per uur</span>
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 md:p-6 shadow-sm">
                  <h3 className="font-bold text-lg md:text-xl mb-2">Bus + Chauffeur + Tilhulp</h3>
                  <p className="text-2xl md:text-3xl font-bold text-primary mb-2">
                    €85{' '}
                    <span className="text-base md:text-lg text-gray-600 font-normal">per uur</span>
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 md:p-6 shadow-sm">
                  <h3 className="font-bold text-lg md:text-xl mb-2">Bus + Chauffeur + 2 Verhuizers</h3>
                  <p className="text-2xl md:text-3xl font-bold text-primary mb-2">
                    €130{' '}
                    <span className="text-base md:text-lg text-gray-600 font-normal">per uur</span>
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 md:p-6 shadow-sm">
                  <h3 className="font-bold text-lg md:text-xl mb-2">Complete woningverhuizing (incl. inpakken)</h3>
                  <p className="text-2xl md:text-3xl font-bold text-primary mb-2">
                    Vanaf €900
                  </p>
                </div>

              </div>

              <p className="mt-6 text-gray-700 text-center text-sm md:text-base">
                De uiteindelijke prijs is afhankelijk van afstand, volume, etages en datum.
              </p>

              <div className="mt-6 text-center">
                <Link to="/rates" className="text-primary font-medium hover:underline inline-flex items-center">
                  Bekijk gedetailleerde tarieven <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Why Choose */}
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="section-title text-center mb-4">Waarom kiezen voor Lamoba?</h2>
        <p className="text-center text-lg md:text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
          Ervaar het verschil van samenwerken met professionele verhuizers die zorg dragen voor jouw spullen én jouw gemoedsrust.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          <img src="/homepage/section-3.1.avif" alt="Professionele verhuizers aan het werk" className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover" />
          <img src="/homepage/section-3.2.avif" alt="Verhuiswagen en apparatuur" className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-bold text-xl mb-2">Professionele Nederlandse Verhuizers</h3>
            <p className="text-gray-700">Ons team bestaat uit gecertificeerde, getrainde verhuisspecialisten.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-bold text-xl mb-2">Vriendelijke Service</h3>
            <p className="text-gray-700">Respectvolle behandeling en duidelijke communicatie.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-bold text-xl mb-2">Materialen van Hoge Kwaliteit</h3>
            <p className="text-gray-700">Topkwaliteit verpakkingsmateriaal voor maximale bescherming.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-bold text-xl mb-2">Schone Verhuiswagens</h3>
            <p className="text-gray-700">Goed onderhouden voertuigen voor veilig transport.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-bold text-xl mb-2">Altijd op Tijd</h3>
            <p className="text-gray-700">Betrouwbaarheid en punctualiteit waarop je kunt rekenen.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-bold text-xl mb-2">Uitstekende Beoordelingen</h3>
            <p className="text-gray-700">Consistent hoge klanttevredenheid.</p>
          </div>

        </div>
      </div>
    </section>

    {/* Blog Section */}
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Verhuistips & Inzichten</h2>
          <p className="text-xl text-gray-700">Deskundig advies om jouw verhuizing makkelijker te maken</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredBlogPosts.map(post => (
            <article key={post.id} className="bg-white rounded-xl shadow-custom overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                <h3 className="text-xl font-bold mb-3">{post.title}</h3>
                <p className="text-gray-700 mb-4 line-clamp-2">{post.excerpt}</p>
                <Link to={`/blog/${post.id}`} className="flex items-center text-primary font-medium hover:underline">
                  Lees meer <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/blog" className="inline-flex items-center text-primary font-medium text-lg hover:underline">
            Bekijk alle blogartikelen <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>

    {/* Map Section */}
    <MapSection />

    {/* Final CTA */}
    <CTASection
      title="Klaar voor een zorgeloze verhuizing?"
      description="Laat ons team alles voor je regelen."
      primaryButtonText="Vraag een gratis offerte aan"
      primaryButtonLink="/quote"
      bgColor="bg-[#F5F9F2]"
    />
  </main>;
};
