import { Github, Linkedin, Twitter } from 'lucide-react';

const mentors = [
  {
    id: 1,
    name: 'Bruce Wayne',
    role: 'CEO, Wayne Enterprises',
    expertise: 'Business Strategy & Leadership',
    bio: 'Serial entrepreneur and tech investor with 20+ years of experience.',
  },
  {
    id: 2,
    name: 'Diana Prince',
    role: 'CTO, Tech Innovations',
    expertise: 'AI & Machine Learning',
    bio: 'Leading AI research and development in cutting-edge applications.',
  },
  {
    id: 3,
    name: 'Clark Kent',
    role: 'Lead Engineer, Cloud Systems',
    expertise: 'Cloud Architecture',
    bio: 'Expert in scalable cloud infrastructure and distributed systems.',
  },
  {
    id: 4,
    name: 'Barbara Gordon',
    role: 'Security Architect',
    expertise: 'Cybersecurity',
    bio: 'Cybersecurity specialist protecting digital infrastructure worldwide.',
  },
  {
    id: 5,
    name: 'Barry Allen',
    role: 'Senior Developer',
    expertise: 'Full-Stack Development',
    bio: 'Fast-paced developer specializing in rapid application development.',
  },
  {
    id: 6,
    name: 'Selina Kyle',
    role: 'UX Director',
    expertise: 'Design & User Experience',
    bio: 'Creating elegant and intuitive user experiences that delight users.',
  },
];

export default function Mentors() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-black via-red-600 to-black dark:from-white dark:via-red-500 dark:to-white bg-clip-text text-transparent">
              Our Mentors
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Learn from industry experts who are here to guide you throughout your hackathon journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {mentors.map((mentor) => (
            <div
              key={mentor.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all hover:scale-105 transform"
            >
              <div className="bg-gradient-to-br from-black to-red-900 dark:from-white dark:to-red-100 h-32"></div>

              <div className="p-6 -mt-12">
                <div className="w-24 h-24 bg-gradient-to-br from-red-600 to-black dark:from-red-500 dark:to-white rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-xl">
                  <span className="text-3xl font-bold text-white dark:text-black">
                    {mentor.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-center text-black dark:text-white mb-1">
                  {mentor.name}
                </h3>
                <p className="text-sm text-red-600 text-center font-semibold mb-2">
                  {mentor.role}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-4 font-medium">
                  {mentor.expertise}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-6">
                  {mentor.bio}
                </p>

                <div className="flex justify-center space-x-4">
                  <a
                    href="#"
                    className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-black dark:bg-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white dark:text-black mb-4">
            Need Guidance?
          </h2>
          <p className="text-lg text-gray-300 dark:text-gray-700 mb-6 max-w-2xl mx-auto">
            Our mentors are available throughout the hackathon to help with technical challenges, project planning, and career advice.
          </p>
          <button className="px-8 py-4 bg-red-600 text-white rounded-lg font-bold text-lg hover:bg-red-700 transition-colors">
            Schedule a Session
          </button>
        </div>
      </div>
    </div>
  );
}
