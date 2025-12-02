import React from 'react';
import { CTASection } from '../components/CTASection';
import { PackageCheck, Clock, Trash2, Ruler, Briefcase } from 'lucide-react';

export const MovingTipsPage = () => {
  return (
    <main className="w-full">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Verhuistips voor een Stressvrije Ervaring
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Deskundig advies om uw verhuizing soepel en efficiënt te laten verlopen.
          </p>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 gap-12">

            {/* Tip 1 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <PackageCheck size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Slim Inpakken</h2>
                <p className="text-gray-700 mb-4">
                  Gebruik stevige dozen, label alles en wikkel breekbare items goed in.
                </p>

                <ul className="space-y-2">
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Investeer in kwaliteitsvolle inpakmaterialen – het is de moeite waard</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Label dozen aan meerdere kanten met kamer en inhoud</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Gebruik kleding, handdoeken en lakens als bescherming voor breekbare spullen</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Plaats zware items in kleine dozen en lichte items in grotere dozen</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Maak foto's van elektronische opstellingen voordat u kabels losmaakt</span></li>
                </ul>
              </div>

              <div className="md:w-1/2">
                <img src="/homepage/section-3.1.avif" alt="Pakken van verhuisdozen" className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover" />
              </div>
            </div>

            {/* Tip 2 */}
            <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Clock size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Begin op Tijd</h2>
                <p className="text-gray-700 mb-4">
                  Boek uw verhuizing vroeg en maak een checklist voor de verhuisweek.
                </p>

                <ul className="space-y-2">
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Boek verhuizers minstens 4–6 weken van tevoren, vooral in het hoogseizoen</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Maak een gedetailleerde planning voor de weken vóór uw verhuizing</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Informeer instanties en bedrijven over uw adreswijziging</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Regel de aansluiting en afsluiting van nutsvoorzieningen</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Plan een schoonmaakservice voor uw oude én nieuwe woning</span></li>
                </ul>
              </div>

              <div className="md:w-1/2">
                <img src="/tips/section-1.avif" alt="Verhuisplanning met kalender" className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover" />
              </div>
            </div>

            {/* Tip 3 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Trash2 size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Ontspul vóór de Verhuizing</h2>
                <p className="text-gray-700 mb-4">
                  Bespaar tijd en ruimte door items weg te doen die u niet meer nodig heeft.
                </p>

                <ul className="space-y-2">
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Sorteer items in: bewaren, doneren, verkopen of weggooien</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Organiseer een garage sale of verkoop online vóór de verhuisdag</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Doneer bruikbare spullen aan organisaties</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Gooi gevaarlijke materialen op de juiste manier weg</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Gebruik de “één-jaar-regel”: als u het een jaar niet hebt gebruikt, laat het los</span></li>
                </ul>
              </div>

              <div className="md:w-1/2">
                <img src="/tips/section-2.avif" alt="Ontspullen voor de verhuizing" className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover" />
              </div>
            </div>

            {/* Tip 4 */}
            <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Ruler size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Eerst Meten</h2>
                <p className="text-gray-700 mb-4">
                  Controleer of meubels door trappenhuizen, deuropeningen en liften passen.
                </p>

                <ul className="space-y-2">
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Meet alle deuropeningen, gangen en trappen in beide woningen</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Ken de afmetingen van grote meubelstukken</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Maak een plattegrond voor uw nieuwe woning om meubels in te plannen</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Bepaal welke meubels gedemonteerd moeten worden</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Controleer de afmetingen en beschikbaarheid van liften (indien van toepassing)</span></li>
                </ul>
              </div>

              <div className="md:w-1/2">
                <img src="/tips/section-3.avif" alt="Meubels opmeten" className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover" />
              </div>
            </div>

            {/* Tip 5 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <div className="bg-[#F5F9F2] p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-primary">
                  <Briefcase size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Houd Essentiële Spullen Apart</h2>
                <p className="text-gray-700 mb-4">
                  Bereid een tas voor met belangrijke documenten, laders, toiletartikelen en kleding.
                </p>

                <ul className="space-y-2">
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Pak een koffer in met kleding en persoonlijke spullen voor 2–3 dagen</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Bewaar belangrijke documenten in een map of dossier</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Houd medicatie binnen handbereik</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Bereid een ‘eerste-nacht-doos’ met beddengoed, handdoeken en basisartikelen</span></li>
                  <li className="flex items-start"><span className="text-primary mr-2">•</span><span>Neem elektronica, opladers en waardevolle spullen zelf mee</span></li>
                </ul>
              </div>

              <div className="md:w-1/2">
                <img src="/tips/section-4.avif" alt="Essentiële spullen tijdens verhuizing" className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Professionele hulp nodig bij uw verhuizing?"
        description="Laat onze experts de logistiek regelen terwijl u zich richt op uw nieuwe woning."
        primaryButtonText="Vraag een Gratis Offerte Aan"
        primaryButtonLink="/quote"
      />

    </main>
  );
};
