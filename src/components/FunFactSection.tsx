
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

interface FunFact {
  id: string;
  content: string;
  language: 'en' | 'tr';
}

interface FunFactSectionProps {
  facts: FunFact[];
}

export function FunFactSection({ facts }: FunFactSectionProps) {
  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-[2.5rem] p-8 border border-teal-200 shadow-xl relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-teal-200/30 rounded-full blur-2xl" />
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="p-2 bg-teal-500 rounded-xl text-white shadow-lg shadow-teal-200">
          <Sparkles size={24} className="animate-pulse" />
        </div>
        <h3 className="text-xl font-black uppercase tracking-wider text-teal-800">Qiziqarli faktlar</h3>
      </div>
      
      <div className="grid gap-4 relative z-10">
        {facts.map((fact, index) => (
          <motion.div
            key={fact.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="bg-white/80 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-teal-100 flex gap-4 items-start group transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-black text-lg group-hover:bg-teal-500 group-hover:text-white transition-colors shrink-0">
              {index + 1}
            </div>
            <div className="flex-1">
              <p className="text-zinc-700 leading-relaxed font-medium">{fact.content}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
