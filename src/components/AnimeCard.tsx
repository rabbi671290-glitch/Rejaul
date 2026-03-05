import React from 'react';
import { Play, Star, Calendar, Languages } from 'lucide-react';
import { motion } from 'motion/react';

interface AnimeCardProps {
  title: string;
  image: string;
  rating: string;
  year: string;
  genre: string[];
  dubbed: boolean;
}

export default function AnimeCard({ title, image, rating, year, genre, dubbed }: AnimeCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative bg-white/5 rounded-2xl border border-white/10 overflow-hidden transition-all hover:border-anime-primary/50 hover:shadow-2xl hover:shadow-anime-primary/10"
    >
      <div className="aspect-[3/4] overflow-hidden relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
        
        {dubbed && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-anime-primary text-[10px] font-bold uppercase rounded-md flex items-center gap-1 shadow-lg">
            <Languages className="w-3 h-3" />
            Hindi Dub
          </div>
        )}

        <div className="absolute top-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-md text-[10px] font-bold rounded-md flex items-center gap-1 border border-white/10">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          {rating}
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-anime-primary rounded-full flex items-center justify-center shadow-xl shadow-anime-primary/40"
          >
            <Play className="w-6 h-6 fill-white ml-1" />
          </motion.button>
        </div>
      </div>

      <div className="p-4">
        <h4 className="font-display font-bold text-lg mb-1 line-clamp-1 group-hover:text-anime-primary transition-colors">
          {title}
        </h4>
        <div className="flex items-center gap-3 text-xs text-white/50 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {year}
          </span>
          <span className="w-1 h-1 bg-white/20 rounded-full" />
          <span className="line-clamp-1">{genre.join(', ')}</span>
        </div>
        
        <button className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold transition-all">
          View Details
        </button>
      </div>
    </motion.div>
  );
}
