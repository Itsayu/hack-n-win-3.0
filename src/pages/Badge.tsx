import { Download, Share2, Award } from 'lucide-react';

export default function Badge() {
  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600 rounded-full mb-6">
            <Award className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-black via-red-600 to-black dark:from-white dark:via-red-500 dark:to-white bg-clip-text text-transparent">
              Your Badge
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Showcase your participation in Gotham's premier hackathon!
          </p>
        </div>

        <div className="bg-gradient-to-br from-black to-red-900 dark:from-white dark:to-red-100 rounded-2xl p-12 mb-8 shadow-2xl">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-8 text-center border-4 border-red-600">
            <div className="w-24 h-24 bg-gradient-to-br from-black to-red-900 dark:from-white dark:to-red-100 rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-red-600">
              <span className="text-4xl font-bold text-white dark:text-black">B</span>
            </div>

            <h2 className="text-3xl font-bold text-black dark:text-white mb-2">
              BATMAN HACKATHON
            </h2>
            <p className="text-red-600 font-semibold text-xl mb-6">2024 Participant</p>

            <div className="border-t-2 border-gray-300 dark:border-gray-700 pt-6 mb-6">
              <p className="text-lg text-gray-700 dark:text-gray-300 font-semibold mb-2">
                [Your Name]
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                March 15-17, 2024 • Wayne Tech Center
              </p>
            </div>

            <div className="flex justify-center gap-2">
              <div className="w-2 h-2 bg-red-600 rounded-full"></div>
              <div className="w-2 h-2 bg-black dark:bg-white rounded-full"></div>
              <div className="w-2 h-2 bg-red-600 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <button className="flex items-center justify-center gap-3 px-6 py-4 bg-black dark:bg-white text-white dark:text-black rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg">
            <Download className="w-5 h-5" />
            Download Badge
          </button>
          <button className="flex items-center justify-center gap-3 px-6 py-4 bg-red-600 text-white rounded-xl font-bold text-lg hover:bg-red-700 transition-colors shadow-lg">
            <Share2 className="w-5 h-5" />
            Share on Social Media
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8">
          <h3 className="text-2xl font-bold text-black dark:text-white mb-4">Badge Benefits</h3>
          <ul className="space-y-3 text-gray-600 dark:text-gray-400">
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold mt-1">✓</span>
              <span>Showcase your participation on LinkedIn and professional profiles</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold mt-1">✓</span>
              <span>Get recognized by potential employers and recruiters</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold mt-1">✓</span>
              <span>Join our exclusive alumni network for future opportunities</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold mt-1">✓</span>
              <span>Receive priority registration for next year's event</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold mt-1">✓</span>
              <span>Access to our community Discord and networking events</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 bg-gradient-to-r from-red-600 to-black dark:from-red-500 dark:to-white rounded-2xl p-8 text-white dark:text-black text-center">
          <h3 className="text-2xl font-bold mb-3">Customize Your Badge</h3>
          <p className="mb-6 opacity-90">
            Register for the hackathon to unlock badge customization options and add your achievements!
          </p>
          <button className="px-8 py-4 bg-white dark:bg-black text-black dark:text-white rounded-lg font-bold text-lg hover:scale-105 transition-transform">
            Register Now
          </button>
        </div>
      </div>
    </div>
  );
}
