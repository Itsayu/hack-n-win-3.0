import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Who can participate in the hackathon?',
    answer: 'Anyone with a passion for technology and innovation! Whether you\'re a student, professional, or hobbyist, you\'re welcome to join. Teams can have up to 4 members.',
  },
  {
    question: 'How much does it cost to participate?',
    answer: 'Participation is completely FREE! We cover meals, snacks, and provide all the resources you need during the event.',
  },
  {
    question: 'What should I bring?',
    answer: 'Bring your laptop, chargers, and any other devices you need for development. Also bring a valid ID, sleeping bag (if you plan to stay overnight), and your enthusiasm!',
  },
  {
    question: 'Do I need a team to participate?',
    answer: 'You can participate solo or with a team. If you don\'t have a team, we have a team formation session where you can meet other hackers and form teams.',
  },
  {
    question: 'What can I build?',
    answer: 'Anything! Web apps, mobile apps, hardware projects, AI solutions, games - as long as it\'s created during the hackathon period. We encourage innovative solutions to real-world problems.',
  },
  {
    question: 'Will there be food and drinks?',
    answer: 'Yes! We provide meals, snacks, energy drinks, and beverages throughout the 48-hour event. We also accommodate dietary restrictions.',
  },
  {
    question: 'Can I start working on my project before the hackathon?',
    answer: 'No. All code must be written during the hackathon period. However, you can come with ideas and do research beforehand.',
  },
  {
    question: 'What are the judging criteria?',
    answer: 'Projects are judged on innovation, technical complexity, design, usefulness, and presentation. Our panel of expert judges will evaluate all submissions.',
  },
  {
    question: 'Will there be mentors available?',
    answer: 'Absolutely! We have experienced mentors from various tech domains who will be available throughout the event to help with technical challenges and provide guidance.',
  },
  {
    question: 'What prizes can we win?',
    answer: 'We have over $50,000 in prizes including cash awards, tech gadgets, internship opportunities, and more! Check our Events page for the complete prize breakdown.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600 rounded-full mb-6">
            <HelpCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-black via-red-600 to-black dark:from-white dark:via-red-500 dark:to-white bg-clip-text text-transparent">
              FAQ
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Got questions? We've got answers! Find everything you need to know about the hackathon.
          </p>
        </div>

        <div className="space-y-4 mb-16">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <span className="text-lg font-semibold text-black dark:text-white pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-red-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-black to-red-900 dark:from-white dark:to-red-100 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white dark:text-black mb-4">
            Still Have Questions?
          </h2>
          <p className="text-lg text-gray-300 dark:text-gray-700 mb-6">
            Our team is here to help! Reach out to us and we'll get back to you as soon as possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:info@gothanhack.com"
              className="px-8 py-4 bg-white dark:bg-black text-black dark:text-white rounded-lg font-bold text-lg hover:scale-105 transition-transform"
            >
              Email Us
            </a>
            <a
              href="#"
              className="px-8 py-4 bg-red-600 text-white rounded-lg font-bold text-lg hover:bg-red-700 transition-colors"
            >
              Join Discord
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
