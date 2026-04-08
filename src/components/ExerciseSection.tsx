
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { CheckCircle2, XCircle } from "lucide-react";

interface Exercise {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  language: 'en' | 'tr';
}

interface ExerciseSectionProps {
  exercises: Exercise[];
}

export function ExerciseSection({ exercises }: ExerciseSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  const currentExercise = exercises[currentIndex];

  const handleOptionClick = (option: string) => {
    if (isCorrect !== null) return;
    setSelectedOption(option);
    const correct = option === currentExercise.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setScore(s => s + 1);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    setIsCorrect(null);
    setCurrentIndex((prev) => (prev + 1) % exercises.length);
  };

  return (
    <div className="space-y-8 bg-teal-50/30 backdrop-blur-xl p-8 rounded-[2.5rem] border border-teal-100 shadow-xl">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-600 rounded-xl text-white shadow-lg shadow-teal-200">
            <CheckCircle2 size={24} />
          </div>
          <h3 className="text-2xl font-bold text-zinc-800">Mashqlar 🎯</h3>
        </div>
        <div className="text-sm font-bold bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-4 py-1.5 rounded-full shadow-md">
          Ball: {score}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-none shadow-none bg-transparent">
            <CardHeader className="px-0">
              <CardTitle className="text-2xl text-center font-black tracking-tight text-zinc-800">
                {currentExercise.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-0 space-y-4">
              {currentExercise.options.map((option) => (
                <Button
                  key={option}
                  variant="outline"
                  className={`w-full py-8 text-xl font-bold justify-between rounded-2xl border-2 transition-all duration-300 ${
                    selectedOption === option
                      ? isCorrect
                        ? "bg-green-500 border-green-500 text-white shadow-lg shadow-green-200"
                        : "bg-red-500 border-red-500 text-white shadow-lg shadow-red-200"
                      : "bg-white/80 hover:bg-white hover:border-primary/50 hover:scale-[1.02] shadow-sm"
                  }`}
                  onClick={() => handleOptionClick(option)}
                  disabled={isCorrect !== null}
                >
                  <span className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-sm text-zinc-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      {String.fromCharCode(65 + currentExercise.options.indexOf(option))}
                    </span>
                    {option}
                  </span>
                  {selectedOption === option && (
                    isCorrect ? <CheckCircle2 className="ml-2" /> : <XCircle className="ml-2" />
                  )}
                </Button>
              ))}

              {isCorrect !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-6 flex justify-center"
                >
                  <Button 
                    onClick={nextQuestion} 
                    className="rounded-full px-8 py-6 text-lg font-bold shadow-xl hover:scale-105 transition-transform"
                  >
                    Keyingi savol
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
