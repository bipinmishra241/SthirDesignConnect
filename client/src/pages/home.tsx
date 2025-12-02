import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import MobileNav from "@/components/layout/MobileNav";
import { NeumorphicButton, NeumorphicCard } from "@/components/ui/neumorphic";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, Star, MapPin } from "lucide-react";
import { DESIGNERS, STYLES } from "@/lib/mockData";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);

  const filteredDesigners = DESIGNERS.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          d.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStyle = selectedStyle ? d.styles.includes(selectedStyle) : true;
    return matchesSearch && matchesStyle;
  });

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="px-6 pt-12 pb-6 bg-background sticky top-0 z-40 bg-opacity-90 backdrop-blur-md">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold font-display text-foreground">Find Designers</h1>
            <p className="text-sm text-muted-foreground">Discover talent for your dream home</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="font-bold text-primary">JD</span>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input 
              className="pl-10 rounded-xl bg-white shadow-sm border-transparent" 
              placeholder="Search by name or location..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <NeumorphicButton variant="secondary" className="w-12 px-0 rounded-xl">
            <SlidersHorizontal className="w-5 h-5" />
          </NeumorphicButton>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-3 overflow-x-auto mt-6 pb-2 -mx-6 px-6 scrollbar-hide">
          <button
            onClick={() => setSelectedStyle(null)}
            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              selectedStyle === null 
                ? "bg-foreground text-background shadow-md" 
                : "bg-white text-muted-foreground shadow-sm"
            }`}
          >
            All
          </button>
          {STYLES.map((style) => (
            <button
              key={style}
              onClick={() => setSelectedStyle(style)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedStyle === style
                  ? "bg-foreground text-background shadow-md" 
                  : "bg-white text-muted-foreground shadow-sm"
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="px-6 space-y-6">
        {filteredDesigners.map((designer, i) => (
          <motion.div
            key={designer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link href={`/designer/${designer.id}`}>
              <div className="bg-white rounded-3xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 border border-gray-100 cursor-pointer group">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={designer.portfolio[0]} 
                    alt={designer.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-bold">{designer.rating}</span>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold font-display text-foreground">{designer.name}</h3>
                      <p className="text-sm text-muted-foreground font-medium">{designer.business}</p>
                    </div>
                    <div className="text-right">
                      <span className="block text-sm font-bold text-primary">{designer.price}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
                    <MapPin className="w-3 h-3" />
                    {designer.location} • {designer.experience} years exp.
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {designer.styles.slice(0, 3).map(style => (
                      <span key={style} className="px-2 py-1 bg-secondary rounded-md text-[10px] font-medium text-secondary-foreground uppercase tracking-wide">
                        {style}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </main>

      <MobileNav />
    </div>
  );
}