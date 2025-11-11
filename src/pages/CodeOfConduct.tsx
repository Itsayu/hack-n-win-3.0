import { Shield, Heart, Users, AlertCircle } from 'lucide-react';

export default function CodeOfConduct() {
  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600 rounded-full mb-6">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-black via-red-600 to-black dark:from-white dark:via-red-500 dark:to-white bg-clip-text text-transparent">
              Code of Conduct
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Creating a safe, inclusive, and welcoming environment for everyone.
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-3">Our Pledge</h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  We are committed to providing a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-3">Expected Behavior</h2>
                <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Be respectful and considerate in your communication and actions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Collaborate openly and share knowledge with fellow participants</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Accept constructive criticism gracefully</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Focus on what's best for the community</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Show empathy towards other community members</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Respect the venue, equipment, and materials provided</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-3">Unacceptable Behavior</h2>
                <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Harassment, intimidation, or discrimination in any form</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Offensive comments related to gender, sexual orientation, disability, physical appearance, body size, race, or religion</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Inappropriate physical contact or unwelcome sexual attention</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Deliberate intimidation, stalking, or following</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Sustained disruption of talks or other events</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Advocating for or encouraging any of the above behavior</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-3">Enforcement</h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  Participants asked to stop any harassing behavior are expected to comply immediately. If a participant engages in harassing behavior, the event organizers may take any action they deem appropriate, including warning the offender or expulsion from the event with no refund.
                </p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  If you are being harassed, notice that someone else is being harassed, or have any other concerns, please contact a member of the event staff immediately. Event staff will be wearing branded t-shirts and badges.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-600 to-black dark:from-red-500 dark:to-white rounded-2xl p-8 text-white dark:text-black text-center">
            <h3 className="text-2xl font-bold mb-4">Report an Incident</h3>
            <p className="mb-6 opacity-90">
              If you need to report a violation of our Code of Conduct, please contact us immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:conduct@gothanhack.com"
                className="px-6 py-3 bg-white dark:bg-black text-black dark:text-white rounded-lg font-semibold hover:scale-105 transition-transform"
              >
                Email: conduct@gothanhack.com
              </a>
              <a
                href="tel:+1234567890"
                className="px-6 py-3 bg-white dark:bg-black text-black dark:text-white rounded-lg font-semibold hover:scale-105 transition-transform"
              >
                Call: +1 (234) 567-890
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
