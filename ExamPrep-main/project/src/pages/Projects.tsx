import React from 'react';
import { CodeBracketIcon, LightBulbIcon, DevicePhoneMobileIcon, PaintBrushIcon, ShieldCheckIcon, PuzzlePieceIcon, RocketLaunchIcon, UserGroupIcon, BoltIcon, DocumentTextIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';
import { Settings } from 'lucide-react'; // Using Settings as a placeholder for a 3D toolbox/gears icon

export function Projects() {
  return (
    <div className="min-h-screen font-sans">
      {/* Header */}
      <header className="py-16 text-center bg-gray-50 dark:bg-gray-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold flex items-center justify-center gap-4 text-gray-900 dark:text-white">
            Our Projects
            <Settings className="h-10 w-10 text-vibrant-orange" /> {/* Placeholder icon */}
          </h1>
          <p className="mt-4 text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            We've built over 10+ diverse projects, from full-blown applications, custom tools, and design systems. Each project is crafted with a focus on innovation, functionality, and creating real value.
          </p>
        </div>
      </header>

      {/* Statistics Section */}
      <section className="py-12 bg-white dark:bg-gray-900 shadow-sm rounded-lg mx-4 sm:mx-6 lg:mx-8 -mt-8 relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="p-4">
            <p className="text-4xl font-bold text-vibrant-orange">10+</p>
            <p className="mt-2 text-gray-700 dark:text-gray-300">Years of Experience</p>
          </div>
          <div className="p-4">
            <p className="text-4xl font-bold text-vibrant-orange">100%</p>
            <p className="mt-2 text-gray-700 dark:text-gray-300">Client Satisfaction</p>
          </div>
          <div className="p-4">
            <p className="text-4xl font-bold text-vibrant-orange">24/7</p>
            <p className="mt-2 text-gray-700 dark:text-gray-300">Support</p>
          </div>
          <div className="p-4">
            <p className="text-4xl font-bold text-vibrant-orange">3+</p>
            <p className="mt-2 text-gray-700 dark:text-gray-300">Years in business</p>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Web Development */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-vibrant-orange mb-4">
                {/* Placeholder for 3D browser icon */}
                <CodeBracketIcon className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Web Development</h3>
              <p className="text-gray-700 dark:text-gray-300">We provide responsive, high-performance websites built with the latest technologies.</p>
            </div>
            {/* Card 2: AI Solutions */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-vibrant-orange mb-4">
                {/* Placeholder for 3D brain icon */}
                <LightBulbIcon className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">AI Solutions</h3>
              <p className="text-gray-700 dark:text-gray-300">Leveraging AI to build smart, data-driven applications including NLP/ML models.</p>
            </div>
            {/* Card 3: Mobile Apps */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-vibrant-orange mb-4">
                {/* Placeholder for 3D mobile icon */}
                <DevicePhoneMobileIcon className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Mobile Apps</h3>
              <p className="text-gray-700 dark:text-gray-300">Native or cross-platform mobile apps for both Android and iOS.</p>
            </div>
            {/* Card 4: UI/UX Design */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-vibrant-orange mb-4">
                {/* Placeholder for 3D design icon */}
                <PaintBrushIcon className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">UI/UX Design</h3>
              <p className="text-gray-700 dark:text-gray-300">Creating intuitive and engaging user interfaces and experiences.</p>
            </div>
            {/* Card 5: Security */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-vibrant-orange mb-4">
                {/* Placeholder for 3D shield icon */}
                <ShieldCheckIcon className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Security</h3>
              <p className="text-gray-700 dark:text-gray-300">Ensuring application security and protecting user data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Achievements Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">Highlights & Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Tailored Solutions */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
              <div className="bg-light-orange rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                {/* Placeholder for 3D icon */}
                <PuzzlePieceIcon className="h-16 w-16" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Tailored Solutions</h3>
              <p className="text-gray-700 dark:text-gray-300">Custom-built solutions that meet your specific needs.</p>
            </div>
            {/* Card 2: Cutting-edge Tech */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
              <div className="bg-light-orange rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                {/* Placeholder for 3D icon */}
                <RocketLaunchIcon className="h-16 w-16" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Cutting-edge Tech</h3>
              <p className="text-gray-700 dark:text-gray-300">Working with modern technologies like React, Python, and serverless.</p>
            </div>
            {/* Card 3: User-focused */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
              <div className="bg-light-orange rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                {/* Placeholder for 3D icon */}
                <UserGroupIcon className="h-16 w-16" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">User-focused</h3>
              <p className="text-gray-700 dark:text-gray-300">Prioritizing user feedback and usability throughout the development process.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Primary CTA Section */}
      <section className="py-16 bg-vibrant-orange text-white text-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Want to explore our projects and try them out?</h2>
          <a href="https://starkcloudie.netlify.app/#portfolio" target="_blank" rel="noopener noreferrer" className="bg-white text-vibrant-orange font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-300">
            View all projects
          </a>
        </div>
      </section>

      {/* "Why people choose us" Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">Why people choose us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Fast Delivery */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-vibrant-orange mb-4">
                {/* Placeholder for 3D icon */}
                <BoltIcon className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Fast Delivery</h3>
              <p className="text-gray-700 dark:text-gray-300">Agile development methodology ensures timely project delivery.</p>
            </div>
            {/* Card 2: Content Solutions */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-vibrant-orange mb-4">
                {/* Placeholder for 3D icon */}
                <DocumentTextIcon className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Content Solutions</h3>
              <p className="text-gray-700 dark:text-gray-300">Comprehensive content strategy and creation in addition to development.</p>
            </div>
            {/* Card 3: Transparent Pricing */}
            <div className="bg-white dark:bg-gray-700 p-8 rounded-[16px] shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-vibrant-orange mb-4">
                {/* Placeholder for 3D icon */}
                <CurrencyDollarIcon className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Transparent Pricing</h3>
              <p className="text-gray-700 dark:text-gray-300">Clear and upfront pricing with no hidden costs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary CTA Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 text-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto border border-vibrant-orange p-12 rounded-[16px] shadow-md">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Have an idea in mind?</h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">Let's build something amazing together. Contact us to get started.</p>
          <button className="bg-transparent border border-vibrant-orange text-vibrant-orange font-bold py-3 px-8 rounded-lg hover:bg-vibrant-orange hover:text-white transition-colors duration-300">
            Get in touch &rarr;
          </button>
        </div>
      </section>
    </div>
  );
}