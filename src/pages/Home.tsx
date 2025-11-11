import { Calendar, Users, Trophy, Zap } from 'lucide-react';
import { useRouter } from '../hooks/useRouter';

export default function Home() {
  const { navigate } = useRouter();

  return (
    <div>
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-50 dark:from-gray-900 dark:via-black dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,0,0,0.05),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.03),transparent_50%)]"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-red-600 text-white rounded-full text-sm font-semibold animate-pulse">
            Registration Opening Soon
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-black via-red-600 to-black dark:from-white dark:via-red-500 dark:to-white bg-clip-text text-transparent">
              GOTHAM'S
            </span>
            <br />
            <span className="text-black dark:text-white">HACKATHON</span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
            Where the brightest minds gather to build, innovate, and protect the future of technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => navigate('/events')}
              className="px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-lg font-bold text-lg hover:scale-105 transition-transform shadow-xl"
            >
              Register Now
            </button>
            <button
              onClick={() => navigate('/about')}
              className="px-8 py-4 bg-white dark:bg-black text-black dark:text-white border-2 border-black dark:border-white rounded-lg font-bold text-lg hover:scale-105 transition-transform"
            >
              Learn More
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <Calendar className="w-8 h-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-black dark:text-white">48</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Hours</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <Users className="w-8 h-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-black dark:text-white">500+</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Hackers</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <Trophy className="w-8 h-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-black dark:text-white">$50K</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Prizes</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <Zap className="w-8 h-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-black dark:text-white">24/7</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Support</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-black dark:bg-white text-white dark:text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Why Join Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Amazing Prizes</h3>
              <p className="text-gray-300 dark:text-gray-700">
                Compete for cash prizes, tech gadgets, and exclusive internship opportunities from top companies.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Network & Learn</h3>
              <p className="text-gray-300 dark:text-gray-700">
                Connect with industry leaders, mentors, and fellow innovators. Attend workshops and tech talks.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Build Something Epic</h3>
              <p className="text-gray-300 dark:text-gray-700">
                Turn your ideas into reality. Get mentorship, resources, and support throughout the event.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
