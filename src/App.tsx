import React, { useState } from 'react';
import { Search, TrendingUp, Tv, Sparkles, Menu, X, Github, Twitter, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AnimeCard from './components/AnimeCard';
import AIArtist from './components/AIArtist';
import AIChat from './components/AIChat';
import Pricing from './components/Pricing';

const LATEST_ANIME = [
  {
    title: "Solo Leveling",
    image: "https://picsum.photos/seed/sololeveling/600/800",
    rating: "8.9",
    year: "2024",
    genre: ["Action", "Fantasy"],
    dubbed: true
  },
  {
    title: "Demon Slayer: Hashira Training",
    image: "https://picsum.photos/seed/demonslayer/600/800",
    rating: "9.1",
    year: "2024",
    genre: ["Action", "Supernatural"],
    dubbed: true
  },
  {
    title: "Kaiju No. 8",
    image: "https://picsum.photos/seed/kaiju/600/800",
    rating: "8.5",
    year: "2024",
    genre: ["Action", "Sci-Fi"],
    dubbed: true
  },
  {
    title: "Wind Breaker",
    image: "https://picsum.photos/seed/windbreaker/600/800",
    rating: "8.2",
    year: "2024",
    genre: ["Action", "School"],
    dubbed: true
  }
];

const TRENDING_ANIME = [
  {
    title: "Naruto Shippuden",
    image: "https://picsum.photos/seed/naruto/600/800",
    rating: "8.7",
    year: "2007",
    genre: ["Action", "Adventure"],
    dubbed: true
  },
  {
    title: "Jujutsu Kaisen",
    image: "https://picsum.photos/seed/jjk/600/800",
    rating: "8.8",
    year: "2020",
    genre: ["Action", "Supernatural"],
    dubbed: true
  },
  {
    title: "One Piece",
    image: "https://picsum.photos/seed/onepiece/600/800",
    rating: "8.9",
    year: "1999",
    genre: ["Action", "Adventure"],
    dubbed: true
  },
  {
    title: "My Hero Academia",
    image: "https://picsum.photos/seed/mha/600/800",
    rating: "8.4",
    year: "2016",
    genre: ["Action", "Superpower"],
    dubbed: true
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-anime-secondary text-white selection:bg-anime-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-anime-secondary/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-anime-primary rounded-xl flex items-center justify-center shadow-lg shadow-anime-primary/20">
                <Tv className="w-6 h-6" />
              </div>
              <span className="font-display font-black text-2xl tracking-tighter uppercase italic">
                Anime<span className="text-anime-primary">Hindi</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium hover:text-anime-primary transition-colors">Home</a>
              <a href="#latest" className="text-sm font-medium hover:text-anime-primary transition-colors">Latest Dubs</a>
              <a href="#artist" className="text-sm font-medium hover:text-anime-primary transition-colors">AI Artist</a>
              <a href="#pricing" className="text-sm font-medium hover:text-anime-primary transition-colors">Pricing</a>
              <button className="px-6 py-2.5 bg-anime-primary text-white rounded-full font-bold text-sm hover:bg-anime-primary/80 transition-all shadow-lg shadow-anime-primary/20">
                Go Pro
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-white/70 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-anime-secondary pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-display font-bold">
              <a href="#" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#latest" onClick={() => setIsMenuOpen(false)}>Latest Dubs</a>
              <a href="#artist" onClick={() => setIsMenuOpen(false)}>AI Artist</a>
              <a href="#guide" onClick={() => setIsMenuOpen(false)}>AI Guide</a>
              <button className="w-full py-4 bg-anime-primary rounded-2xl">Join Community</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">
        {/* Hero Section */}
        <section className="relative">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-anime-primary/10 rounded-full blur-[120px]" />
          <div className="absolute top-0 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
          
          <div className="relative text-center max-w-3xl mx-auto space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-anime-primary"
            >
              <Sparkles className="w-4 h-4" />
              The Ultimate Hindi Dub Hub
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.9]"
            >
              WATCH ANIME IN <span className="text-anime-primary italic">HINDI</span> FOR FREE.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-medium"
            >
              Discover the latest releases, generate custom anime art, and chat with our AI guide to find your next favorite show.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative max-w-xl mx-auto"
            >
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for anime dubbed in Hindi..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-lg focus:outline-none focus:ring-2 focus:ring-anime-primary/50 transition-all backdrop-blur-md"
              />
            </motion.div>
          </div>
        </section>

        {/* Latest Releases */}
        <section id="latest" className="space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 text-anime-primary font-bold uppercase tracking-widest text-xs mb-2">
                <TrendingUp className="w-4 h-4" />
                Freshly Dubbed
              </div>
              <h2 className="text-4xl font-display font-black tracking-tight">LATEST RELEASES</h2>
            </div>
            <button className="hidden sm:block text-sm font-bold text-white/50 hover:text-white transition-colors">
              View All Releases →
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {LATEST_ANIME.map((anime, i) => (
              <AnimeCard key={i} {...anime} />
            ))}
          </div>
        </section>

        {/* AI Artist Section */}
        <section id="artist" className="relative">
          <div className="absolute inset-0 bg-anime-primary/5 rounded-[40px] -rotate-1 scale-105 blur-3xl" />
          <AIArtist />
        </section>

        {/* Trending Section */}
        <section className="space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 text-anime-primary font-bold uppercase tracking-widest text-xs mb-2">
                <Sparkles className="w-4 h-4" />
                Fan Favorites
              </div>
              <h2 className="text-4xl font-display font-black tracking-tight">TRENDING NOW</h2>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {TRENDING_ANIME.map((anime, i) => (
              <AnimeCard key={i} {...anime} />
            ))}
          </div>
        </section>

        {/* AI Guide Section */}
        <section id="guide" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-display font-black tracking-tight leading-none">
              STUCK? ASK OUR <span className="text-anime-primary">AI GUIDE.</span>
            </h2>
            <p className="text-white/60 text-lg">
              Not sure where to start? Our AI understands the Hindi anime landscape perfectly. 
              Ask about specific dubs, release dates, or get personalized recommendations based on your mood.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Naruto Hindi Dub", "Latest Action Anime", "Best Romance Dubs", "Where to watch?"].map((tag) => (
                <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-white/70">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <AIChat />
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-12">
          <Pricing />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-anime-primary rounded-lg flex items-center justify-center">
              <Tv className="w-5 h-5" />
            </div>
            <span className="font-display font-black text-xl tracking-tighter uppercase italic">
              Anime<span className="text-anime-primary">Hindi</span>
            </span>
          </div>
          
          <div className="flex gap-8 text-sm text-white/40 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Us</a>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-4">
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="p-2 bg-white/5 rounded-full hover:bg-anime-primary transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#FFDD00] text-black rounded-xl font-bold text-xs hover:scale-105 transition-transform shadow-lg shadow-yellow-500/10">
              <span className="text-lg">☕</span>
              Buy me a coffee
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/5 text-center text-xs text-white/20">
          © 2024 AnimeHindi. All rights reserved. Made with ❤️ for the Indian Anime Community.
        </div>
      </footer>
    </div>
  );
}
