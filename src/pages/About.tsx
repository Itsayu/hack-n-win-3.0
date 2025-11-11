import { Target, Shield, Lightbulb, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-black via-red-600 to-black dark:from-white dark:via-red-500 dark:to-white bg-clip-text text-transparent">
              About Us
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We are Gotham's premier hackathon, bringing together the brightest minds to innovate and create technology that makes a difference.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-black dark:text-white">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Founded in the heart of Gotham City, our hackathon has become a beacon for innovation and collaboration. Just as Batman protects our city from darkness, we empower developers to create solutions that protect and improve our digital world.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Over the years, we've grown from a small gathering of passionate coders to one of the most anticipated tech events in the region. Our community has built products that have gone on to help thousands of people and solve real-world problems.
            </p>
          </div>

          <div className="bg-gradient-to-br from-black to-gray-800 dark:from-white dark:to-gray-200 rounded-2xl p-8 text-white dark:text-black shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">By The Numbers</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-700 dark:border-gray-400 pb-4">
                <span className="text-lg">Years Running</span>
                <span className="text-3xl font-bold text-red-500">5</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-700 dark:border-gray-400 pb-4">
                <span className="text-lg">Total Participants</span>
                <span className="text-3xl font-bold text-red-500">2,500+</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-700 dark:border-gray-400 pb-4">
                <span className="text-lg">Projects Built</span>
                <span className="text-3xl font-bold text-red-500">800+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg">Prize Money Awarded</span>
                <span className="text-3xl font-bold text-red-500">$200K+</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12 text-black dark:text-white">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-black dark:text-white">Innovation</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We champion bold ideas and cutting-edge solutions that push the boundaries of what's possible.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-black dark:text-white">Integrity</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We maintain the highest standards of ethics and fairness in all our endeavors.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-black dark:text-white">Learning</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We foster an environment where continuous learning and skill development thrive.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-black dark:text-white">Community</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We build a supportive, inclusive community where everyone can contribute and grow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
