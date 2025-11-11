import { Calendar, Clock, MapPin, Users, Award } from 'lucide-react';

const events = [
  {
    id: 1,
    title: 'Opening Ceremony',
    time: 'Friday, 6:00 PM - 7:00 PM',
    location: 'Main Auditorium',
    description: 'Kick off the hackathon with inspiring keynotes and event overview.',
    icon: Users,
  },
  {
    id: 2,
    title: 'Team Formation',
    time: 'Friday, 7:00 PM - 8:00 PM',
    location: 'Networking Hall',
    description: 'Meet fellow hackers and form your dream team.',
    icon: Users,
  },
  {
    id: 3,
    title: 'Hacking Begins',
    time: 'Friday, 8:00 PM',
    location: 'Hacking Arena',
    description: 'Let the coding marathon begin! Build your amazing projects.',
    icon: Clock,
  },
  {
    id: 4,
    title: 'Midnight Snacks',
    time: 'Friday, 12:00 AM',
    location: 'Food Court',
    description: 'Refuel with delicious midnight snacks and energy drinks.',
    icon: MapPin,
  },
  {
    id: 5,
    title: 'Mentor Sessions',
    time: 'Saturday, 10:00 AM - 4:00 PM',
    location: 'Mentor Lounge',
    description: 'Get expert guidance from industry professionals.',
    icon: Users,
  },
  {
    id: 6,
    title: 'Tech Workshops',
    time: 'Saturday, 2:00 PM - 5:00 PM',
    location: 'Workshop Rooms',
    description: 'Learn new technologies and tools through hands-on workshops.',
    icon: Clock,
  },
  {
    id: 7,
    title: 'Submission Deadline',
    time: 'Sunday, 10:00 AM',
    location: 'Online Platform',
    description: 'Final call! Submit your projects before the deadline.',
    icon: Clock,
  },
  {
    id: 8,
    title: 'Project Demos',
    time: 'Sunday, 11:00 AM - 2:00 PM',
    location: 'Demo Hall',
    description: 'Showcase your projects to judges and fellow participants.',
    icon: Users,
  },
  {
    id: 9,
    title: 'Closing Ceremony & Awards',
    time: 'Sunday, 3:00 PM - 5:00 PM',
    location: 'Main Auditorium',
    description: 'Celebrate winners and wrap up an amazing hackathon!',
    icon: Award,
  },
];

export default function Events() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-black via-red-600 to-black dark:from-white dark:via-red-500 dark:to-white bg-clip-text text-transparent">
              Event Schedule
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            48 hours of non-stop innovation, learning, and collaboration. Here's what to expect!
          </p>
        </div>

        <div className="mb-12 bg-black dark:bg-white text-white dark:text-black rounded-2xl p-8 shadow-xl">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <Calendar className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <p className="text-sm opacity-80 mb-1">Event Dates</p>
              <p className="text-xl font-bold">March 15-17, 2024</p>
            </div>
            <div>
              <MapPin className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <p className="text-sm opacity-80 mb-1">Venue</p>
              <p className="text-xl font-bold">Wayne Tech Center</p>
            </div>
            <div>
              <Clock className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <p className="text-sm opacity-80 mb-1">Duration</p>
              <p className="text-xl font-bold">48 Hours</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <div
                key={event.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-2xl transition-all hover:scale-[1.02] transform"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {index + 1}
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-black dark:text-white mb-2">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-3">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Clock className="w-4 h-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <Icon className="w-8 h-8 text-red-600" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-red-600 to-black dark:from-red-500 dark:to-gray-800 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join?</h2>
          <p className="text-lg mb-6 opacity-90">
            Register now and be part of Gotham's biggest hackathon!
          </p>
          <button className="px-8 py-4 bg-white text-black dark:bg-black dark:text-white rounded-lg font-bold text-lg hover:scale-105 transition-transform">
            Register Now
          </button>
        </div>
      </div>
    </div>
  );
}
