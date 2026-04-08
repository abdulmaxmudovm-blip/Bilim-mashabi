import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface AlphabetItem {
  letter: string;
  example: string;
  translation: string;
  image: string;
  pronunciation: string;
}

const alphabetData: AlphabetItem[] = [
  { letter: 'A', example: 'Apple', translation: 'Olma (Ayiq)', image: 'https://picsum.photos/seed/bear/400/400', pronunciation: 'ey' },
  { letter: 'B', example: 'Bear', translation: 'Baliq (Ayiq emas, Baliq)', image: 'https://picsum.photos/seed/fish/400/400', pronunciation: 'bi' },
  { letter: 'C', example: 'Cat', translation: 'Mushuk', image: 'https://picsum.photos/seed/cat/400/400', pronunciation: 'si' },
  { letter: 'D', example: 'Dog', translation: 'Kuchuk', image: 'https://picsum.photos/seed/dog/400/400', pronunciation: 'di' },
  { letter: 'E', example: 'Elephant', translation: 'Fil', image: 'https://picsum.photos/seed/elephant/400/400', pronunciation: 'i' },
  { letter: 'F', example: 'Fish', translation: 'Baliq', image: 'https://picsum.photos/seed/fish2/400/400', pronunciation: 'ef' },
  { letter: 'G', example: 'Giraffe', translation: 'Jirafa', image: 'https://picsum.photos/seed/giraffe/400/400', pronunciation: 'ji' },
  { letter: 'H', example: 'Horse', translation: 'Ot', image: 'https://picsum.photos/seed/horse/400/400', pronunciation: 'eych' },
  { letter: 'I', example: 'Ice cream', translation: 'Muzqaymoq', image: 'https://picsum.photos/seed/icecream/400/400', pronunciation: 'ay' },
  { letter: 'J', example: 'Jellyfish', translation: 'Meduza', image: 'https://picsum.photos/seed/jellyfish/400/400', pronunciation: 'jey' },
  { letter: 'K', example: 'Kangaroo', translation: 'Kenguru', image: 'https://picsum.photos/seed/kangaroo/400/400', pronunciation: 'key' },
  { letter: 'L', example: 'Lion', translation: 'Sher', image: 'https://picsum.photos/seed/lion/400/400', pronunciation: 'el' },
  { letter: 'M', example: 'Monkey', translation: 'Maymun', image: 'https://picsum.photos/seed/monkey/400/400', pronunciation: 'em' },
  { letter: 'N', example: 'Night', translation: 'Tun', image: 'https://picsum.photos/seed/night/400/400', pronunciation: 'en' },
  { letter: 'O', example: 'Orange', translation: 'Apelsin', image: 'https://picsum.photos/seed/orange/400/400', pronunciation: 'ou' },
  { letter: 'P', example: 'Panda', translation: 'Panda', image: 'https://picsum.photos/seed/panda/400/400', pronunciation: 'pi' },
  { letter: 'Q', example: 'Queen', translation: 'Qirolicha', image: 'https://picsum.photos/seed/queen/400/400', pronunciation: 'kyu' },
  { letter: 'R', example: 'Rabbit', translation: 'Quyon', image: 'https://picsum.photos/seed/rabbit/400/400', pronunciation: 'ar' },
  { letter: 'S', example: 'Snake', translation: 'Ilon', image: 'https://picsum.photos/seed/snake/400/400', pronunciation: 'es' },
  { letter: 'T', example: 'Tiger', translation: 'Yo\'lbars', image: 'https://picsum.photos/seed/tiger/400/400', pronunciation: 'ti' },
  { letter: 'U', example: 'Umbrella', translation: 'Soyabon', image: 'https://picsum.photos/seed/umbrella/400/400', pronunciation: 'yu' },
  { letter: 'V', example: 'Van', translation: 'Furgon', image: 'https://picsum.photos/seed/van/400/400', pronunciation: 'vi' },
  { letter: 'W', example: 'Whale', translation: 'Kit', image: 'https://picsum.photos/seed/whale/400/400', pronunciation: 'dablyu' },
  { letter: 'X', example: 'Xylophone', translation: 'Ksilofon', image: 'https://picsum.photos/seed/xylophone/400/400', pronunciation: 'eks' },
  { letter: 'Y', example: 'Yo-yo', translation: 'Yo-yo', image: 'https://picsum.photos/seed/yoyo/400/400', pronunciation: 'way' },
  { letter: 'Z', example: 'Zebra', translation: 'Zebra', image: 'https://picsum.photos/seed/zebra/400/400', pronunciation: 'zed' },
];

export function AlphabetSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = alphabetData[currentIndex];

  const next = () => {
    const nextIdx = (currentIndex + 1) % alphabetData.length;
    setCurrentIndex(nextIdx);
  };

  const prev = () => {
    const prevIdx = (currentIndex - 1 + alphabetData.length) % alphabetData.length;
    setCurrentIndex(prevIdx);
  };

  return (
    <div className="bg-white/40 backdrop-blur-xl rounded-[3rem] p-8 md:p-12 border border-teal-100 shadow-2xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <Sparkles size={120} className="text-teal-600 animate-pulse" />
      </div>

      <div className="flex items-center gap-3 mb-12">
        <div className="p-3 bg-teal-600 rounded-2xl text-white shadow-xl shadow-teal-200">
          <span className="text-2xl font-black">ABC</span>
        </div>
        <h2 className="text-3xl font-black text-teal-900 tracking-tight">Ingliz Alifbosi</h2>
      </div>

      <div className="relative flex flex-col md:flex-row items-center gap-12">
        {/* Navigation Buttons */}
        <div className="absolute inset-y-0 left-0 md:-left-6 flex items-center z-20">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={prev}
            className="w-12 h-12 rounded-full bg-white/80 shadow-lg hover:bg-teal-50 text-teal-600"
          >
            <ChevronLeft size={32} />
          </Button>
        </div>
        <div className="absolute inset-y-0 right-0 md:-right-6 flex items-center z-20">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={next}
            className="w-12 h-12 rounded-full bg-white/80 shadow-lg hover:bg-teal-50 text-teal-600"
          >
            <ChevronRight size={32} />
          </Button>
        </div>

        {/* Main Content */}
        <div className="flex-1 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.letter}
              initial={{ opacity: 0, x: 50, rotateY: 90 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -50, rotateY: -90 }}
              transition={{ type: "spring", damping: 15 }}
              className="flex flex-col md:flex-row items-center gap-12"
            >
              {/* Image Side */}
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-br from-teal-400 to-indigo-400 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl">
                  <img 
                    src={current.image} 
                    alt={current.example} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80">Example</p>
                    <p className="text-2xl font-black">{current.example}</p>
                  </div>
                </div>
              </div>

              {/* Text Side */}
              <div className="flex-1 text-center md:text-left space-y-6">
                <div className="space-y-2">
                  <motion.h3 
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    className="text-9xl md:text-[12rem] font-black text-teal-600 leading-none drop-shadow-2xl"
                  >
                    {current.letter}
                  </motion.h3>
                  <p className="text-3xl font-bold text-teal-900/40 italic">Pronounced: "{current.pronunciation}"</p>
                </div>

                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <div className="bg-white/80 px-8 py-4 rounded-2xl border border-teal-100 shadow-sm">
                    <p className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-1">Tarjimasi</p>
                    <p className="text-xl font-black text-teal-900">{current.translation}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-12 flex gap-1 justify-center">
        {alphabetData.map((_, idx) => (
          <div 
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? "w-8 bg-teal-600" : "w-2 bg-teal-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
