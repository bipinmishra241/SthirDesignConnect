import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export default function Splash() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation("/auth");
    }, 2500);
    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background relative overflow-hidden">
      {/* Abstract background shapes */}
      <div className="absolute top-[-20%] right-[-20%] w-[80vw] h-[80vw] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[-20%] left-[-20%] w-[80vw] h-[80vw] bg-blue-200/10 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 flex flex-col items-center"
      >
        <div className="w-20 h-20 bg-primary rounded-2xl rotate-45 flex items-center justify-center mb-8 shadow-2xl shadow-primary/30">
          <div className="w-10 h-10 bg-white -rotate-45 rounded-lg" />
        </div>
        
        <h1 className="text-4xl font-bold tracking-wider text-foreground mb-2 font-display">STHIR</h1>
        <p className="text-muted-foreground tracking-widest text-sm uppercase">Design Your Sanctuary</p>
      </motion.div>
    </div>
  );
}