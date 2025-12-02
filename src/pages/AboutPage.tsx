import { Building2, MapPin } from 'lucide-react';
import { CTASection } from '../components/CTASection';
import { MapSection } from '../components/MapSection';

export const AboutPage = () => {
  return (
    <main className="w-full">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Professionele verhuizers die u kunt vertrouwen.
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Bij Lamoba Verhuisbedrijf vinden we dat verhuizen eenvoudig en comfortabel moet aanvoelen niet overweldigend.
            Ons team levert premium verhuisdiensten die zijn afgestemd op uw behoeften, uw planning en uw gemoedsrust.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-title">Onze Missie</h2>
            <p className="text-xl">
              Het bieden van veilige, stressvrije en goed georganiseerde verhuisdiensten in heel Nederland, uitgevoerd met integriteit, zorg en professionaliteit.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="section-title text-center mb-12">Onze Kernwaarden</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white p-6 rounded-lg shadow-custom">
              <h3 className="font-bold text-xl mb-4">Zorg & Respect</h3>
              <p className="text-gray-700">
                Uw bezittingen worden behandeld alsof ze van onszelf zijn.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-custom">
              <h3 className="font-bold text-xl mb-4">Transparantie</h3>
              <p className="text-gray-700">
                Duidelijke prijzen, eerlijke communicatie en voorspelbare tijdschema's.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-custom">
              <h3 className="font-bold text-xl mb-4">Professionaliteit</h3>
              <p className="text-gray-700">
                Getrainde verhuizers, het juiste materiaal en hoogwaardige verpakkingsmiddelen.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-custom">
              <h3 className="font-bold text-xl mb-4">Betrouwbaarheid</h3>
              <p className="text-gray-700">
                We komen op tijd, blijven georganiseerd en voltooien het werk zoals beloofd.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="section-title text-center mb-12">Hoe Wij Werken</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

            <div className="flex">
              <div className="mr-4 bg-[#F5F9F2] h-12 w-12 rounded-full flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Wij Plannen</h3>
                <p className="text-gray-700">
                  We analyseren uw verhuizing, begrijpen uw wensen en stellen een duidelijk plan op.
                </p>
              </div>
            </div>

            <div className="flex">
              <div className="mr-4 bg-[#F5F9F2] h-12 w-12 rounded-full flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Wij Pakkken In</h3>
                <p className="text-gray-700">
                  Optionele inpakservice met premium materialen voor maximale bescherming.
                </p>
              </div>
            </div>

            <div className="flex">
              <div className="mr-4 bg-[#F5F9F2] h-12 w-12 rounded-full flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Wij Verhuizen</h3>
                <p className="text-gray-700">
                  Veilig tillen, zorgvuldig laden, beveiligd transport en schadevrije levering.
                </p>
              </div>
            </div>

            <div className="flex">
              <div className="mr-4 bg-[#F5F9F2] h-12 w-12 rounded-full flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Wij Leveren Af</h3>
                <p className="text-gray-700">
                  We plaatsen uw bezittingen precies waar ze moeten staan — klaar om te settelen.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Team Image */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="/homepage/section-3.1.avif"
              alt="Lamoba Verhuisteam"
              className="w-full h-64 md:h-80 lg:h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto bg-[#F5F9F2] rounded-xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-center mb-8">Bedrijfsgegevens</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-primary">
                  <Building2 size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">KVK Nummer</h3>
                <p className="text-gray-700 font-medium">98006231</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-primary">
                  <MapPin size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Adres</h3>
                <p className="text-gray-700">
                  Utrechtseweg 1 A<br />
                  3811NA Amersfoort
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <MapSection />

      {/* CTA Section */}
      <CTASection
        title="Uw comfort is onze prioriteit."
        description="Ervaar verhuizen op de Lamoba manier."
        primaryButtonText="Vraag een gratis offerte aan"
        primaryButtonLink="/quote"
      />

    </main>
  );
};
