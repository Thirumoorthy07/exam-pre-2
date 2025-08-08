import React from 'react';
import { Mail, Twitter, Linkedin } from 'lucide-react'; // Using Linkedin instead of Github/Instagram for social media examples
import communicationIllustration from '../../public/3dmodel.png'; // Placeholder for 3D illustration

export function Contact() {
  return (
    <div className="min-h-screen font-sans py-12">
      {/* Section 1: Page Header */}
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 mb-12">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Get in Touch
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-300">
          We're here to help. Whether you have a question, a suggestion, or just want to say hello, we'd love to hear from you.
        </p>
      </div>

      {/* Section 2: Main Contact Area (Two-Column Layout) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Information & Visuals */}
        <div className="lg:pr-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message Directly</h2>
          <img
            src={communicationIllustration}
            alt="3D Communication Illustration"
            className="w-full max-w-md mx-auto lg:mx-0 mb-8"
          />
          <div className="space-y-6">
            <div className="flex items-center">
              {/* Placeholder for 3D Email Icon */}
              <Mail className="h-8 w-8 text-vibrant-orange" />
              <a href="mailto:hello@aiexamprep.com" className="ml-4 text-lg text-gray-700 dark:text-gray-300 hover:text-vibrant-orange transition-colors duration-200">
                hello@aiexamprep.com
              </a>
            </div>
            <div className="flex items-center">
              {/* Placeholder for 3D Twitter Icon */}
              <Twitter className="h-8 w-8 text-vibrant-orange" />
              <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer" className="ml-4 text-lg text-gray-700 dark:text-gray-300 hover:text-vibrant-orange transition-colors duration-200">
                @YourStudyCompanion
              </a>
            </div>
            <div className="flex items-center">
              {/* Placeholder for 3D LinkedIn Icon */}
              <Linkedin className="h-8 w-8 text-vibrant-orange" />
              <a href="https://linkedin.com/yourprofile" target="_blank" rel="noopener noreferrer" className="ml-4 text-lg text-gray-700 dark:text-gray-300 hover:text-vibrant-orange transition-colors duration-200">
                /company/yourstudycompanion
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: The Contact Form */}
        <div className="bg-white dark:bg-gray-800 rounded-[16px] shadow-lg p-8 lg:p-10" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-900 dark:text-white text-sm font-bold mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-vibrant-orange focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-900 dark:text-white text-sm font-bold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-vibrant-orange focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-gray-900 dark:text-white text-sm font-bold mb-2">
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-vibrant-orange focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="">Select a Subject</option>
                <option value="general">General Inquiry</option>
                <option value="support">Technical Support</option>
                <option value="feedback">Feedback</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-900 dark:text-white text-sm font-bold mb-2">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-vibrant-orange focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Type your message here..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-vibrant-orange text-white font-bold py-3 px-6 rounded-lg hover:scale-105 hover:brightness-110 transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}