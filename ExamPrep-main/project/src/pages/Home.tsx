import React, { useState } from 'react';
import { Upload, Brain, Download, FileUp, CheckCircle, Star, ChevronDown, ChevronRight, Calendar, FileText, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ACCENT = '#FF7A00';
const BG_LEFT = '#F8F9FA';
const TEXT_DARK = '#333333';

const testimonials = [
  {
    quote: "AI Exam Prep is a lifesaver for last-minute revisions. It pulled out the most important 16-mark questions from 5 years of papers in seconds!",
    name: "Priya S., Engineering Student"
  },
  {
    quote: "I used to spend a whole day creating a question bank. This tool does it in the time it takes to make a cup of chai. Absolutely essential.",
    name: "Rahul M., B.Com Student"
  },
  {
    quote: "The review mode is perfect for cramming before exams. I never miss the important topics now!",
    name: "Aisha K., Medical Aspirant"
  }
];

const faqs = [
  {
    q: "What file formats do you support?",
    a: "We currently support only TexT files (.txt) for the best results. Support for .docx and .pdf is coming soon!"
  },
  {
    q: "Is my data safe and private?",
    a: "Absolutely. Your uploaded files are used only to generate your questions and are deleted from our servers after 24 hours. We never share your data."
  },
  {
    q: "Is this service free?",
    a: "Yes, generating questions is completely free. We may introduce premium features in the future."
  },
  {
    q: "What subjects does it work for?",
    a: "Our AI is designed to work with any text-based subject, from engineering and literature to history and biology."
  }
];

export function Home() {
  const navigate = useNavigate();
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  return (
    <div className="min-h-screen w-full font-[Nunito,sans-serif]">
      {/* Hero Section (split-screen) */}
      <div className="flex flex-col md:flex-row w-full">
        <div className="flex-1 flex flex-col justify-center px-8 py-16 bg-gray-50 dark:bg-gray-950 min-h-[60vh]">
          <div className="max-w-lg mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white">
              Your Personal AI Study Partner
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-700 dark:text-gray-300">
              Instantly turn your messy notes and past papers into organized, exam-ready questions. Study smarter, not harder!
            </p>
            <button
              className="w-full py-4 mb-8 rounded-xl text-xl font-bold shadow-lg transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_32px_#FF7A00]"
              style={{ background: ACCENT, color: '#fff', boxShadow: `0 4px 24px 0 ${ACCENT}44` }}
              onClick={() => navigate('/generate')}
            >
              <span className="flex items-center justify-center gap-3">
                <Upload className="w-7 h-7" /> Start Generating
              </span>
            </button>
            {/* Checklist */}
            <ul className="space-y-4 mt-4">
              <li className="flex items-center gap-3 text-lg text-gray-700 dark:text-gray-300">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 shadow" style={{ color: ACCENT }}>
                  <FileUp className="w-5 h-5" />
                </span>
                Upload Materials
              </li>
              <li className="flex items-center gap-3 text-lg text-gray-700 dark:text-gray-300">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 shadow" style={{ color: ACCENT }}>
                  <Brain className="w-5 h-5" />
                </span>
                AI Analysis
              </li>
              <li className="flex items-center gap-3 text-lg text-gray-700 dark:text-gray-300">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 shadow" style={{ color: ACCENT }}>
                  <Download className="w-5 h-5" />
                </span>
                Export Notes
              </li>
            </ul>
                    </div>
                  </div>
        {/* Right Side: Illustration Placeholder, now more polished */}
        <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-[#FFF6E9] via-[#F8F9FA] to-[#E0F7F4] dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 relative min-h-[60vh]">
          <div className="w-[340px] h-[340px] md:w-[420px] md:h-[420px] rounded-3xl shadow-2xl flex flex-col items-center justify-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #FF7A00 0%, #00C49A 100%)', boxShadow: '0 8px 48px #FF7A0033, 0 2px 8px #00C49A22' }}>
            {/* Soft highlight overlay */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 60% 30%, #fff7 0%, #fff0 70%)', zIndex: 1 }} />
            <div className="flex flex-col items-center justify-center h-full w-full relative z-10">
              <div className="mb-6 drop-shadow-[0_2px_16px_#fff7]">
                <FileUp className="w-16 h-16 text-white opacity-90" />
                    </div>
              <div className="relative flex items-center justify-center w-full">
                <div className="absolute left-1/2 -translate-x-1/2 w-24 h-1 bg-white/50 rounded-full blur-md" style={{ top: '50%' }} />
                <span className="inline-block z-10">
                  <Brain className="w-24 h-24 text-white drop-shadow-[0_0_32px_#fff] animate-pulse" />
                </span>
              </div>
              <div className="mt-6 drop-shadow-[0_2px_16px_#fff7]">
                <Download className="w-16 h-16 text-white opacity-90" />
              </div>
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-lg font-bold opacity-80 z-10">
              From Chaos to Clarity
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof Section */}
      <div className="w-full py-16 px-4 bg-[#FFF6E9] dark:bg-gray-950 flex flex-col items-center">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
          Don't Just Study Harder, Study Smarter.
        </h2>
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-7xl justify-center">
          {testimonials.map((t, i) => (
            <div key={i} className="flex-1 bg-white dark:bg-gray-900 rounded-3xl shadow-lg p-6 flex flex-col items-center border border-[#FF7A0011] dark:border-gray-600" style={{ minWidth: 260 }}>
              <div className="mb-3 text-3xl text-[#FF7A00]">
                <span className="inline-block align-middle mr-1">“</span>
                      </div>
              <div className="text-lg text-gray-700 dark:text-gray-300 text-center mb-4">{t.quote}</div>
              <div className="flex items-center gap-2 mb-2">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 text-[#FF7A00] fill-[#FF7A00] drop-shadow-[0_1px_2px_#FF7A0033]" style={{ filter: 'drop-shadow(0 0 2px #FF7A00)' }} />
                    ))}
                  </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 font-semibold">{t.name}</div>
                    </div>
                  ))}
                </div>
              </div>

      {/* How It Works Section */}
      <div className="w-full py-16 px-4 bg-white dark:bg-gray-950 flex flex-col items-center">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-900 dark:text-white">
          Get Your Personalized Study Plan in 3 Simple Steps
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-x-12 w-full max-w-7xl relative">
          {/* Dotted line connector */}
          <div className="hidden md:block absolute left-0 right-0 top-1/2 z-0 h-0.5">
            <div className="w-full h-full border-t-2 border-dotted border-[#FF7A00] opacity-40 animate-pulse-slow" />
          </div>
          {/* Step 1 */}
          <div className="flex flex-col items-center flex-1 z-10 group bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700">
            <Upload className="w-14 h-14 text-[#FF7A00] mb-4 group-hover:scale-110 transition-transform duration-200" />
            <div className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Upload Your Materials</div>
            <div className="text-gray-500 dark:text-gray-400 text-center">Drag and drop your syllabus, previous years' question papers, or any text file study material.</div>
          </div>
          <ChevronRight className="hidden md:block w-10 h-10 text-[#FF7A00] z-10" />
          {/* Step 2 */}
          <div className="flex flex-col items-center flex-1 z-10 group bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700">
            <Brain className="w-14 h-14 text-[#FF7A00] mb-4 group-hover:scale-110 transition-transform duration-200" />
            <div className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Let Our AI Analyze</div>
            <div className="text-gray-500 dark:text-gray-400 text-center">Our AI reads and understands the content, identifying key topics and question patterns.</div>
          </div>
          <ChevronRight className="hidden md:block w-10 h-10 text-[#FF7A00] z-10" />
          {/* Step 3 */}
          <div className="flex flex-col items-center flex-1 z-10 group bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700">
            <Download className="w-14 h-14 text-[#FF7A00] mb-4 group-hover:scale-110 transition-transform duration-200" />
            <div className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Generate & Revise</div>
            <div className="text-gray-500 dark:text-gray-400 text-center">Instantly get 15 two-mark and 15 sixteen-mark questions with answers, plus a compact review sheet.</div>
          </div>
        </div>
      </div>

      {/* Feature Showcase Section (zig-zag) */}
      <div className="w-full py-32 px-4 bg-[#F8F9FA] dark:bg-gray-950 flex flex-col items-center">
        <h2 className="text-4xl font-extrabold mb-20 text-center text-gray-900 dark:text-white">
          Everything You Need to Ace Your Exams
        </h2>
        {/* Feature 1 */}
        <div className="flex flex-col md:flex-row items-center max-w-7xl w-full mb-24">
          <div className="flex-1 flex justify-center items-center md:w-2/5 w-full mb-8 md:mb-0">
            <HelpCircle className="w-28 h-28 text-[#FF7A00] drop-shadow-[0_2px_8px_#FF7A0033]" />
          </div>
          <div className="flex-1 flex flex-col justify-center md:w-3/5 w-full md:pl-16">
            <div className="font-extrabold text-2xl md:text-3xl mb-4 text-gray-900 dark:text-white">
              Targeted Question Generation
            </div>
            <div className="text-gray-600 dark:text-gray-300 text-lg md:text-xl leading-relaxed">
              Stop guessing what's important. Our AI generates the most relevant 2-mark and 16-mark questions based on your specific materials, complete with detailed answers.
            </div>
          </div>
        </div>
        {/* Feature 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center max-w-7xl w-full mb-24">
          <div className="flex-1 flex justify-center items-center md:w-2/5 w-full mb-8 md:mb-0">
            <FileText className="w-28 h-28 text-[#FF7A00] drop-shadow-[0_2px_8px_#FF7A0033]" />
          </div>
          <div className="flex-1 flex flex-col justify-center md:w-3/5 w-full md:pr-16">
            <div className="font-extrabold text-2xl md:text-3xl mb-4 text-gray-900 dark:text-white">
              Compact Revision Notes
            </div>
            <div className="text-gray-600 dark:text-gray-300 text-lg md:text-xl leading-relaxed">
              Ready to revise? The 'Review' button condenses all the generated answers into a compact, easy-to-scan format, perfect for last-minute cramming.
            </div>
          </div>
        </div>
        {/* Feature 3 */}
        <div className="flex flex-col md:flex-row items-center max-w-7xl w-full">
          <div className="flex-1 flex justify-center items-center md:w-2/5 w-full mb-8 md:mb-0">
            <Calendar className="w-28 h-28 text-[#FF7A00] drop-shadow-[0_2px_8px_#FF7A0033]" />
          </div>
          <div className="flex-1 flex flex-col justify-center md:w-3/5 w-full md:pl-16">
            <div className="font-extrabold text-2xl md:text-3xl mb-4 text-gray-900 dark:text-white">
              Personalized Study Plan
            </div>
            <div className="text-gray-600 dark:text-gray-300 text-lg md:text-xl leading-relaxed">
              Go beyond questions. Get a personalized study plan that highlights which topics appear most frequently, helping you prioritize your study time effectively.
            </div>
          </div>
        </div>
      </div>

      {/* See It In Action Section */}
      <div className="w-full py-20 px-4 bg-white dark:bg-gray-950 flex flex-col items-center">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
          From question papers to a Perfect Important Questions with having answers
        </h2>
        <div className="w-full max-w-3xl flex flex-col items-center">
          {/* Visual demo placeholder: browser window frame with before/after */}
          <div className="w-full bg-[#F8F9FA] dark:bg-gray-900 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col md:flex-row">
            <div className="flex-1 flex flex-col items-center justify-center p-8 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700 transition-all duration-200 hover:scale-105 hover:shadow-[0_0_24px_#FF7A00]">
              <div className="text-gray-400 text-lg mb-2">Before</div>
              <div className="w-40 h-40 bg-gray-200 dark:bg-gray-800 rounded-lg flex items-center justify-center text-4xl font-bold text-gray-400 border-2 border-dashed border-[#FF7A00]">TXT</div>
              </div>
            <div className="flex-1 flex flex-col items-center justify-center p-8 transition-all duration-200 hover:scale-105 hover:shadow-[0_0_24px_#FF7A00]">
              <div className="text-[#FF7A00] text-lg mb-2">After</div>
              <div className="w-40 h-40 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center text-4xl font-bold text-[#FF7A00] border-2 border-[#FF7A00] shadow-md">Q&A</div>
            </div>
          </div>
          <div className="mt-4 text-gray-500 dark:text-gray-400 text-center max-w-xl">
            Drag and drop your Text file (.txt), let AI do the work, and get a clean, organized question bank in seconds.
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="w-full py-20 px-4 bg-[#F8F9FA] dark:bg-gray-950 flex flex-col items-center">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
          Have Questions? We Have Answers.
        </h2>
        <div className="w-full max-w-3xl mx-auto">
          {faqs.map((faq, i) => (
            <div key={i} className="mb-4 rounded-3xl bg-white dark:bg-gray-900 shadow border border-[#FF7A00] dark:border-gray-600">
              <button
                className={`w-full flex items-center justify-between px-6 py-4 text-lg font-semibold text-left focus:outline-none transition-all duration-200 ${faqOpen === i ? 'bg-[#FFF6E9] dark:bg-gray-800 border-b-2 border-[#FF7A00]' : ''} dark:text-white`}
                onClick={() => setFaqOpen(faqOpen === i ? null : i)}
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-6 h-6 ml-2 transition-transform ${faqOpen === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`px-6 pb-4 text-gray-600 dark:text-gray-300 text-base transition-all duration-300 ease-in-out ${faqOpen === i ? 'block opacity-100 max-h-40' : 'opacity-0 max-h-0 overflow-hidden'}`}>{faq.a}</div>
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
            onClick={() => navigate('/generate')}
          >
            Start Generating for Free
          </button>
        </div>
      </div>
    </div>
  );
}