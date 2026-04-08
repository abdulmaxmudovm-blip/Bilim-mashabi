
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Music, Video } from "lucide-react";
import ReactPlayer from "react-player";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

interface LessonCardProps {
  lesson: {
    id: string;
    title: string;
    description: string;
    type: 'video' | 'audio';
    url: string;
    thumbnail: string;
  };
}

export function LessonCard({ lesson }: LessonCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const Player = ReactPlayer as any;

  return (
    <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 border-none group bg-white/60 backdrop-blur-md rounded-[2.5rem] shadow-lg">
      <div className="aspect-video w-full overflow-hidden relative">
        <img 
          src={lesson.thumbnail} 
          alt={lesson.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        <Badge className="absolute top-4 right-4 flex gap-1 items-center backdrop-blur-md bg-white/90 text-teal-600 border-none shadow-sm font-bold">
          {lesson.type === 'video' ? <Video size={14} /> : <Music size={14} />}
          {lesson.type === 'video' ? 'Video' : 'Audio'}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold text-teal-900 group-hover:text-teal-600 transition-colors">{lesson.title}</CardTitle>
        <CardDescription className="text-teal-800/60 font-medium line-clamp-2">{lesson.description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger
            render={
              <Button className="w-full gap-2 group rounded-2xl bg-teal-600 hover:bg-teal-700 text-white shadow-lg shadow-teal-100 py-6 text-lg font-bold">
                <Play size={20} fill="currentColor" className="group-hover:scale-125 transition-transform" />
                Darsni boshlash
              </Button>
            }
          />
          <DialogContent className="sm:max-w-[800px] p-0 overflow-hidden bg-black border-none rounded-[2rem]">
            <DialogHeader className="p-6 bg-white border-b border-teal-50">
              <DialogTitle className="text-2xl font-bold text-teal-900">{lesson.title}</DialogTitle>
            </DialogHeader>
            <div className="aspect-video w-full relative bg-zinc-900 flex items-center justify-center overflow-hidden">
              {lesson.type === 'audio' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-indigo-500/20 animate-pulse" />
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 360]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-48 h-48 border-4 border-dashed border-teal-500/30 rounded-full"
                  />
                  <Music size={80} className="text-teal-500 animate-bounce" />
                </div>
              )}
              <Player
                url={lesson.url}
                width="100%"
                height={lesson.type === 'audio' ? '0px' : '100%'}
                controls
                playing={isOpen}
                style={{ position: lesson.type === 'audio' ? 'absolute' : 'relative', bottom: 0 }}
              />
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
