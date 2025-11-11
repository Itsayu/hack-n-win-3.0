import { Users, Globe, Handshake } from 'lucide-react';

const partners = [
  {
    id: 1,
    name: 'Developer Community Gotham',
    type: 'Tech Community',
    description: 'Largest developer community in Gotham with 10,000+ members.',
  },
  {
    id: 2,
    name: 'Women in Tech Initiative',
    type: 'Diversity Organization',
    description: 'Empowering women to pursue careers in technology.',
  },
  {
    id: 3,
    name: 'Code Academy Gotham',
    type: 'Education Partner',
    description: 'Providing coding education to aspiring developers.',
  },
  {
    id: 4,
    name: 'Startup Hub',
    type: 'Startup Ecosystem',
    description: 'Supporting early-stage startups and entrepreneurs.',
  },
  {
    id: 5,
    name: 'Tech for Good',
    type: 'Social Impact',
    description: 'Using technology to solve social and environmental problems.',
  },
  {
    id: 6,
    name: 'AI Research Lab',
    type: 'Research Institution',
    description: 'Advancing artificial intelligence research and applications.',
  },
  {
    id: 7,
    name: 'Open Source Alliance',
    type: 'Open Source Community',
    description: 'Promoting and supporting open source software development.',
  },
  {
    id: 8,
    name: 'Youth Coders Club',
    type: 'Youth Organization',
    description: 'Introducing young students to programming and technology.',
  },
];

export default function CommunityPartners() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600 rounded-full mb-6">
            <Handshake className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-black via-red-600 to-black dark:from-white dark:via-red-500 dark:to-white bg-clip-text text-transparent">
              Community Partners
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We're proud to collaborate with these amazing organizations that share our vision of fostering innovation and technology education.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 hover:shadow-2xl transition-all hover:scale-105 transform"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-black dark:from-red-500 dark:to-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <Globe className="w-7 h-7 text-white dark:text-black" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-black dark:text-white mb-1">
                    {partner.name}
                  </h3>
                  <span className="inline-block px-3 py-1 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 rounded-full text-xs font-semibold">
                    {partner.type}
                  </span>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {partner.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 text-center">
            <Users className="w-12 h-12 mx-auto mb-4 text-red-600" />
            <div className="text-4xl font-bold text-black dark:text-white mb-2">50K+</div>
            <p className="text-gray-600 dark:text-gray-400">Combined Community Members</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 text-center">
            <Globe className="w-12 h-12 mx-auto mb-4 text-red-600" />
            <div className="text-4xl font-bold text-black dark:text-white mb-2">15+</div>
            <p className="text-gray-600 dark:text-gray-400">Countries Represented</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 text-center">
            <Handshake className="w-12 h-12 mx-auto mb-4 text-red-600" />
            <div className="text-4xl font-bold text-black dark:text-white mb-2">100+</div>
            <p className="text-gray-600 dark:text-gray-400">Joint Events Organized</p>
          </div>
        </div>

        <div className="bg-black dark:bg-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white dark:text-black mb-4">
            Become a Community Partner
          </h2>
          <p className="text-lg text-gray-300 dark:text-gray-700 mb-6 max-w-2xl mx-auto">
            Join our network of partners working together to create opportunities for developers and innovators.
          </p>
          <button className="px-8 py-4 bg-red-600 text-white rounded-lg font-bold text-lg hover:bg-red-700 transition-colors">
            Partner With Us
          </button>
        </div>
      </div>
    </div>
  );
}
