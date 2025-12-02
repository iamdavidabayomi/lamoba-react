
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const BlogPage = () => {

  const blogPosts = [
    {
      id: 1,
      title: 'Hoe Bereid je je voor op een Soepele Verhuizing in Nederland',
      excerpt: 'Verhuizen naar een nieuwe woning in Nederland vraagt om een goede planning en voorbereiding. Hier zijn onze beste tips voor een vlotte overgang.',
      image: '/homepage/blog-1.avif',
      date: '15 juni 2023',
      author: 'Lamoba Team'
    },
    {
      id: 2,
      title: '5 Inpakfouten die je Moet Vermijden',
      excerpt: 'Inpakken is een van de belangrijkste onderdelen van verhuizen. Leer de meest voorkomende fouten en hoe je ze kunt vermijden voor een stressvrije verhuizing.',
      image: '/homepage/section-3.1.avif',
      date: '28 mei 2023',
      author: 'Lamoba Team'
    },
    {
      id: 3,
      title: 'Waarom Professionals Inhuren Tijd & Stress Bespaart',
      excerpt: 'Zelf verhuizen lijkt misschien goedkoper, maar professionele verhuizers bieden veel meer dan alleen transport. Ontdek de voordelen van experts inschakelen.',
      image: '/homepage/section-1.avif',
      date: '10 april 2023',
      author: 'Lamoba Team'
    },
    {
      id: 4,
      title: 'Kleine Appartement Verhuizing: Een Complete Checklist',
      excerpt: 'Verhuizen naar of vanuit een klein appartement brengt unieke uitdagingen met zich mee. Volg deze checklist voor een efficiënte en georganiseerde verhuizing.',
      image: '/blog/section-1.avif',
      date: '22 maart 2023',
      author: 'Lamoba Team'
    },
    {
      id: 5,
      title: 'Waarom Lamoba het Goedkoopste Verhuisbedrijf van Nederland is',
      excerpt: 'Ontdek hoe wij premium verhuisservice bieden tegen de scherpste tarieven van Nederland, zonder in te leveren op kwaliteit.',
      image: '/homepage/section-2.avif',
      date: '23 november 2025',
      author: 'Lamoba Team'
    }
  ];

  return (
    <main className="w-full">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#64963C] to-[#649060] text-white py-20">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Verhuistips & Inzichten
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Deskundig advies, praktische tips en waardevolle inzichten om uw verhuizing makkelijker te maken.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {blogPosts.map(post => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-custom overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <img src={post.image} alt={post.title} className="w-full h-60 object-cover" />
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <span>{post.author}</span>
                  </div>

                  <h2 className="text-2xl font-bold mb-3">{post.title}</h2>
                  <p className="text-gray-700 mb-4">{post.excerpt}</p>

                  <Link
                    to={`/blog/${post.id}`}
                    className="flex items-center text-primary font-medium hover:underline"
                  >
                    Lees meer <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
};
