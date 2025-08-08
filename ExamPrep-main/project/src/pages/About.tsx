import React from 'react';

export function About() {
  const team = [
    {
      name: 'Rajesh',
      role: 'Full-stack Developer',
      description: 'Full-stack web developer, hacking & cybersecurity expert.',
      image: '/rajesh.jpg'
    },
    {
      name: 'Thirumoorthy',
      role: 'Marketing & Game Developer',
      description: 'Marketing, sales, game developer & basic web developer.',
      image: '/thiru.jpg'
    },
    {
      name: 'Saur Basha',
      role: 'Full-stack Developer',
      description: 'Full-stack web developer, graphic designer & app developer.',
      image: '/saur basha.jpg'
    }
  ];

  return (
    <div className="min-h-screen w-full font-[Nunito,sans-serif]">
      {/* Hero Section - Our Mission */}
      <div className="w-full py-4 px-4 bg-gray-50 dark:bg-gray-950 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white">
          A Team Built by Students, for Students.
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl text-gray-700 dark:text-gray-300">
          A dedicated team of college students passionate about technology and education.
        </p>
      </div>

      {/* Meet Our Team Section */}
      <div className="w-full py-16 px-4 bg-white dark:bg-gray-950 flex flex-col items-center">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-900 dark:text-white">
          Meet Our Team
        </h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 max-w-7xl">
          {team.map((member) => (
            <div key={member.name} className="bg-white dark:bg-gray-900 rounded-3xl shadow-lg p-6 flex flex-col items-center border border-gray-200 dark:border-gray-700">
              <img
                className="h-32 w-32 rounded-full object-cover mb-4 border-4 border-[#FF7A00]"
                src={member.image}
                alt={member.name}
              />
              <h3 className="text-2xl font-bold mb-1 text-gray-900 dark:text-white">
                {member.name}
              </h3>
              <p className="text-lg font-semibold mb-3" style={{ color: '#FF7A00' }}>
                {member.role}
              </p>
              <p className="text-base text-gray-600 dark:text-gray-300 text-center">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="w-full py-20 px-4" style={{ background: 'linear-gradient(120deg, #FF7A00 60%, #FFB347 100%)' }}>
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl font-bold mb-4 text-white text-center">Ready to Transform Your Study Sessions?</h2>
          <div className="text-lg text-white mb-8 text-center">Stop wasting time and start studying smarter today.</div>
          <button
            className="px-10 py-4 text-xl font-bold rounded-full bg-white text-[#FF7A00] shadow-lg hover:bg-[#FFF6E9] hover:shadow-[0_0_32px_#FF7A00] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FF7A00]"
            onClick={() => { /* navigate('/generate') */ }}
          >
            Start Generating for Free
          </button>
        </div>
      </div>
    </div>
  );
}