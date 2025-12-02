import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Star, MapPin, MessageSquare, Calendar, Share2, CheckCircle2 } from "lucide-react";
import { NeumorphicButton } from "@/components/ui/neumorphic";
import { DESIGNERS } from "@/lib/mockData";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function DesignerProfile() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const designer = DESIGNERS.find(d => d.id === Number(id));
  const [activeTab, setActiveTab] = useState<"portfolio" | "about">("portfolio");

  if (!designer) return <div>Designer not found</div>;

  const handleContact = () => {
    toast({
      title: "Request Sent",
      description: `Your interest has been shared with ${designer.name}.`,
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero / Header */}
      <div className="relative h-72">
        <img src={designer.portfolio[0]} alt="Cover" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60" />
        
        <button 
          onClick={() => setLocation("/home")}
          className="absolute top-6 left-6 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button 
          className="absolute top-6 right-6 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors"
        >
          <Share2 className="w-6 h-6" />
        </button>

        <div className="absolute -bottom-16 left-6 right-6 flex items-end justify-between">
          <div className="flex items-end gap-4">
            <div className="w-32 h-32 rounded-2xl border-4 border-background overflow-hidden shadow-xl bg-white">
              <img src={designer.avatar} alt={designer.name} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="pt-20 px-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold font-display text-foreground">{designer.name}</h1>
            <p className="text-muted-foreground font-medium">{designer.business}</p>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-100">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-yellow-700">{designer.rating}</span>
            </div>
            <span className="text-xs text-muted-foreground mt-1">{designer.experience} yrs exp</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <MapPin className="w-4 h-4" />
          {designer.location}
        </div>

        <div className="flex gap-3 mb-8">
          <NeumorphicButton className="flex-1 py-6 rounded-xl" onClick={handleContact}>
            <MessageSquare className="w-5 h-5 mr-2" /> Chat
          </NeumorphicButton>
          <NeumorphicButton variant="secondary" className="flex-1 py-6 rounded-xl">
            <Calendar className="w-5 h-5 mr-2" /> Book
          </NeumorphicButton>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 mb-6">
          <button 
            onClick={() => setActiveTab("portfolio")}
            className={`flex-1 pb-3 text-sm font-medium transition-colors relative ${
              activeTab === "portfolio" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Portfolio
            {activeTab === "portfolio" && (
              <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
          <button 
            onClick={() => setActiveTab("about")}
            className={`flex-1 pb-3 text-sm font-medium transition-colors relative ${
              activeTab === "about" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            About & Services
            {activeTab === "about" && (
              <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === "portfolio" ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 gap-4"
            >
              {designer.portfolio.map((img, i) => (
                <div key={i} className={`rounded-2xl overflow-hidden shadow-sm ${i % 3 === 0 ? 'col-span-2 h-64' : 'h-40'}`}>
                  <img src={img} alt="Portfolio" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <p className="text-muted-foreground leading-relaxed">
                {designer.about}
              </p>
              
              <div>
                <h3 className="font-bold mb-3">Styles</h3>
                <div className="flex flex-wrap gap-2">
                  {designer.styles.map(style => (
                    <span key={style} className="px-3 py-1 bg-secondary rounded-lg text-xs font-medium text-secondary-foreground">
                      {style}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-3">Services Included</h3>
                <ul className="space-y-2">
                  {["Space Planning", "3D Rendering", "Furniture Selection", "Project Management"].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-green-500" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}