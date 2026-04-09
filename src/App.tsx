/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


import { useState } from "react";
import { motion } from "motion/react";
import { LanguageToggle } from "./components/LanguageToggle";
import { LessonCard } from "./components/LessonCard";
import { ExerciseSection } from "./components/ExerciseSection";
import { FunFactSection } from "./components/FunFactSection";
import { AlphabetSection } from "./components/AlphabetSection";
import { lessons, funFacts, exercises } from "./data";
import { BookOpen, Globe2, GraduationCap, Languages } from "lucide-react";

export default function App() {
  const [language, setLanguage] = useState<'en' | 'tr' | 'it'>('en');

  const filteredLessons = lessons.filter(l => l.language === language);
  const filteredFacts = funFacts.filter(f => f.language === language);
  const filteredExercises = exercises.filter(e => e.language === language);

  return (
    <div className="min-h-screen text-zinc-900 font-sans selection:bg-primary/20 relative overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div 
          animate={{ 
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-cyan-300/20 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ 
            y: [0, 40, 0],
            x: [0, -30, 0],
            rotate: [0, -10, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -right-20 w-[400px] h-[400px] bg-violet-300/20 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/3 w-[600px] h-[600px] bg-emerald-300/20 rounded-full blur-[120px]" 
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/40 backdrop-blur-xl border-b border-teal-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-cyan-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-200">
              <Languages size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-teal-900 to-teal-600">LingoJoy</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-teal-700">
            <a href="#alphabet" className="hover:text-teal-900 transition-colors">Alifbo</a>
            <a href="#exercises" className="hover:text-teal-900 transition-colors">Mashqlar</a>
            <a href="#facts" className="hover:text-teal-900 transition-colors">Faktlar</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 space-y-20 relative z-10">
        {/* Hero Section */}
        <section className="text-center space-y-8 max-w-4xl mx-auto relative py-20">
          <div className="absolute -top-10 left-0 w-24 h-24 opacity-20 hidden lg:block">
            <img src="https://picsum.photos/seed/abc/200/200" className="rounded-2xl rotate-12 shadow-2xl" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-10 right-0 w-32 h-32 opacity-20 hidden lg:block">
            <img src="https://picsum.photos/seed/globe/200/200" className="rounded-full -rotate-12 shadow-2xl" referrerPolicy="no-referrer" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/50 backdrop-blur-md border border-teal-200 text-teal-700 rounded-full text-sm font-semibold shadow-sm"
          >
            <GraduationCap size={16} />
            <span>Til o'rganish endi oson va qiziqarli!</span>
          </motion.div>
          
            <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tight leading-[1.1] bg-clip-text text-transparent bg-gradient-to-b from-teal-900 to-teal-600"
          >
            {language === 'en' ? 'Ingliz tilini' : language === 'tr' ? 'Turk tilini' : 'IT sohasini'} <br />
            <span className="text-teal-600">noldan o'rganing</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-teal-800/70 leading-relaxed max-w-2xl mx-auto font-medium"
          >
            Bizning platformamiz orqali siz zerikmasdan, o'yin va qiziqarli faktlar yordamida yangi tillarni zabt etasiz.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="pt-4"
          >
            <LanguageToggle language={language} setLanguage={setLanguage} />
          </motion.div>
        </section>

        {/* Alphabet Section */}
        {language === 'en' && (
          <section id="alphabet" className="scroll-mt-24">
            <AlphabetSection />
          </section>
        )}

        {/* Interactive Section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <div id="exercises" className="lg:col-span-3">
            <ExerciseSection exercises={filteredExercises} />
          </div>
          <div id="facts" className="lg:col-span-2">
            <FunFactSection facts={filteredFacts} />
          </div>
        </div>

        {/* Featured Image Section */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="aspect-square rounded-3xl overflow-hidden shadow-xl"
            >
              <img 
                src={`https://picsum.photos/seed/learn${i}/400/400`} 
                alt="Learning" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </section>

        {/* Footer Info */}
        <section className="bg-gradient-to-br from-teal-900 via-teal-800 to-indigo-900 text-white rounded-[3rem] p-12 md:p-20 overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600 rounded-full blur-[120px]" />
          </div>
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-black leading-tight">
                Har kuni 15 daqiqa ajrating va natijani ko'ring!
              </h2>
              <p className="text-teal-100/80 text-lg font-medium">
                Til o'rganish bu marafon, sprint emas. Biz bilan har bir qadamingiz quvonchli bo'ladi.
              </p>
              <div className="flex gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      className="w-10 h-10 rounded-full border-2 border-teal-900"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <p className="text-sm text-teal-200">
                  <span className="text-white font-bold">10,000+</span> o'quvchilar bizga ishonadi
                </p>
              </div>
            </div>
            <div className="flex justify-center relative">
              <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-[100px] animate-pulse" />
              <div className="relative grid grid-cols-2 gap-4">
                <motion.img 
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  src="https://picsum.photos/seed/learn5/300/300" 
                  className="w-32 h-32 rounded-3xl shadow-2xl rotate-6 border-4 border-white/10"
                  referrerPolicy="no-referrer"
                />
                <motion.img 
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  src="https://picsum.photos/seed/learn6/300/300" 
                  className="w-32 h-32 rounded-3xl shadow-2xl -rotate-6 mt-8 border-4 border-white/10"
                  referrerPolicy="no-referrer"
                />
              </div>
              <Globe2 size={120} className="absolute -bottom-10 -right-10 text-cyan-400/40 animate-spin-slow" />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-zinc-100 text-center text-zinc-400 text-sm">
        <p>© 2026 LingoJoy. Barcha huquqlar himoyalangan.</p>
      </footer>
    </div>
  );
}

