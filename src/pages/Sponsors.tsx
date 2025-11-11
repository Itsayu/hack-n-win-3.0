import { Building2, Heart, Star } from 'lucide-react';

const platinumSponsors = [
  { name: 'Wayne Enterprises', tier: 'Platinum' },
  { name: 'Tech Innovations Inc', tier: 'Platinum' },
];

const goldSponsors = [
  { name: 'Gotham Tech', tier: 'Gold' },
  { name: 'Digital Solutions Co', tier: 'Gold' },
  { name: 'Cloud Systems Ltd', tier: 'Gold' },
];

const silverSponsors = [
  { name: 'Startup Hub', tier: 'Silver' },
  { name: 'Code Academy', tier: 'Silver' },
  { name: 'Developer Tools Inc', tier: 'Silver' },
  { name: 'AI Solutions', tier: 'Silver' },
];

export default function Sponsors() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-black via-red-600 to-black dark:from-white dark:via-red-500 dark:to-white bg-clip-text text-transparent">
              Our Sponsors
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            These amazing companies make our hackathon possible. We're grateful for their support!
          </p>
        </div>

        <div className="space-y-16">
          <div>
            <div className="flex items-center justify-center gap-3 mb-8">
              <Star className="w-8 h-8 text-yellow-500" />
              <h2 className="text-3xl font-bold text-black dark:text-white">Platinum Sponsors</h2>
              <Star className="w-8 h-8 text-yellow-500" />
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {platinumSponsors.map((sponsor) => (
                <div
                  key={sponsor.name}
                  className="bg-gradient-to-br from-gray-900 to-black dark:from-gray-100 dark:to-white rounded-2xl p-12 shadow-2xl border-4 border-yellow-500 hover:scale-105 transition-transform"
                >
                  <Building2 className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
                  <h3 className="text-2xl font-bold text-center text-white dark:text-black">
                    {sponsor.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-center gap-3 mb-8">
              <Star className="w-7 h-7 text-yellow-600" />
              <h2 className="text-3xl font-bold text-black dark:text-white">Gold Sponsors</h2>
              <Star className="w-7 h-7 text-yellow-600" />
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {goldSponsors.map((sponsor) => (
                <div
                  key={sponsor.name}
                  className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border-2 border-yellow-600 hover:shadow-2xl transition-all hover:scale-105"
                >
                  <Building2 className="w-12 h-12 mx-auto mb-3 text-yellow-600" />
                  <h3 className="text-xl font-bold text-center text-black dark:text-white">
                    {sponsor.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-center gap-3 mb-8">
              <Star className="w-6 h-6 text-gray-500" />
              <h2 className="text-3xl font-bold text-black dark:text-white">Silver Sponsors</h2>
              <Star className="w-6 h-6 text-gray-500" />
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {silverSponsors.map((sponsor) => (
                <div
                  key={sponsor.name}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all hover:scale-105"
                >
                  <Building2 className="w-10 h-10 mx-auto mb-2 text-gray-500" />
                  <h3 className="text-lg font-bold text-center text-black dark:text-white">
                    {sponsor.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 bg-black dark:bg-white rounded-2xl p-12 text-center">
          <Heart className="w-16 h-16 mx-auto mb-6 text-red-600" />
          <h2 className="text-3xl font-bold text-white dark:text-black mb-4">
            Become a Sponsor
          </h2>
          <p className="text-lg text-gray-300 dark:text-gray-700 mb-8 max-w-2xl mx-auto">
            Join us in empowering the next generation of innovators. Partner with Gotham's premier hackathon and showcase your brand to 500+ talented developers.
          </p>
          <button className="px-8 py-4 bg-red-600 text-white rounded-lg font-bold text-lg hover:bg-red-700 transition-colors">
            Sponsor Us
          </button>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="text-4xl font-bold text-red-600 mb-2">$50K+</div>
            <p className="text-gray-600 dark:text-gray-400">Prize Money Pool</p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl font-bold text-red-600 mb-2">500+</div>
            <p className="text-gray-600 dark:text-gray-400">Talented Hackers</p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl font-bold text-red-600 mb-2">10K+</div>
            <p className="text-gray-600 dark:text-gray-400">Social Reach</p>
          </div>
        </div>
      </div>
    </div>
  );
}
