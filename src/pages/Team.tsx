import { Mail, Briefcase } from 'lucide-react';

const teamMembers = [
  {
    id: 1,
    name: 'Alfred Pennyworth',
    role: 'Event Director',
    department: 'Management',
    email: 'alfred@gothanhack.com',
  },
  {
    id: 2,
    name: 'Lucius Fox',
    role: 'Technical Lead',
    department: 'Technology',
    email: 'lucius@gothanhack.com',
  },
  {
    id: 3,
    name: 'Commissioner Gordon',
    role: 'Operations Manager',
    department: 'Operations',
    email: 'gordon@gothanhack.com',
  },
  {
    id: 4,
    name: 'Rachel Dawes',
    role: 'Legal & Compliance',
    department: 'Legal',
    email: 'rachel@gothanhack.com',
  },
  {
    id: 5,
    name: 'Harvey Dent',
    role: 'Sponsorship Lead',
    department: 'Partnerships',
    email: 'harvey@gothanhack.com',
  },
  {
    id: 6,
    name: 'Renee Montoya',
    role: 'Community Manager',
    department: 'Community',
    email: 'renee@gothanhack.com',
  },
  {
    id: 7,
    name: 'Dick Grayson',
    role: 'Marketing Lead',
    department: 'Marketing',
    email: 'dick@gothanhack.com',
  },
  {
    id: 8,
    name: 'Tim Drake',
    role: 'Volunteer Coordinator',
    department: 'Operations',
    email: 'tim@gothanhack.com',
  },
];

export default function Team() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-black via-red-600 to-black dark:from-white dark:via-red-500 dark:to-white bg-clip-text text-transparent">
              Meet Our Team
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            The dedicated individuals working behind the scenes to make this hackathon an unforgettable experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all hover:scale-105 transform"
            >
              <div className="bg-gradient-to-br from-red-600 to-black dark:from-red-500 dark:to-white h-24"></div>

              <div className="p-6 -mt-12 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-black to-red-900 dark:from-white dark:to-red-100 rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-xl">
                  <span className="text-2xl font-bold text-white dark:text-black">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-black dark:text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-red-600 font-semibold mb-2">
                  {member.role}
                </p>

                <div className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <Briefcase className="w-4 h-4" />
                  <span>{member.department}</span>
                </div>

                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-red-600 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-black dark:bg-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white dark:text-black mb-4">
            Join Our Team
          </h2>
          <p className="text-lg text-gray-300 dark:text-gray-700 mb-6 max-w-2xl mx-auto">
            Interested in helping organize future hackathons? We're always looking for passionate volunteers!
          </p>
          <button className="px-8 py-4 bg-red-600 text-white rounded-lg font-bold text-lg hover:bg-red-700 transition-colors">
            Become a Volunteer
          </button>
        </div>
      </div>
    </div>
  );
}
