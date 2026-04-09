
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

interface LanguageToggleProps {
  language: 'en' | 'tr' | 'it';
  setLanguage: (lang: 'en' | 'tr' | 'it') => void;
}

export function LanguageToggle({ language, setLanguage }: LanguageToggleProps) {
  return (
    <div className="flex flex-wrap gap-2 p-1 bg-teal-100/50 backdrop-blur-md rounded-full w-fit mx-auto mb-8 border border-teal-200 shadow-inner">
      <Button
        variant={language === 'en' ? 'default' : 'ghost'}
        onClick={() => setLanguage('en')}
        className={`rounded-full px-8 py-6 text-lg font-bold transition-all duration-300 ${
          language === 'en' 
            ? "bg-teal-600 text-white shadow-lg shadow-teal-200 scale-105" 
            : "text-teal-700 hover:bg-teal-200/50"
        }`}
      >
        Ingliz tili
      </Button>
      <Button
        variant={language === 'tr' ? 'default' : 'ghost'}
        onClick={() => setLanguage('tr')}
        className={`rounded-full px-8 py-6 text-lg font-bold transition-all duration-300 ${
          language === 'tr' 
            ? "bg-teal-600 text-white shadow-lg shadow-teal-200 scale-105" 
            : "text-teal-700 hover:bg-teal-200/50"
        }`}
      >
        Turk tili
      </Button>
      <Button
        variant={language === 'it' ? 'default' : 'ghost'}
        onClick={() => setLanguage('it')}
        className={`rounded-full px-8 py-6 text-lg font-bold transition-all duration-300 ${
          language === 'it' 
            ? "bg-teal-600 text-white shadow-lg shadow-teal-200 scale-105" 
            : "text-teal-700 hover:bg-teal-200/50"
        }`}
      >
        IT Sohasi
      </Button>
    </div>
  );
}
