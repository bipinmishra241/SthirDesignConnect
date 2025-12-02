import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { NeumorphicButton, NeumorphicCard } from "@/components/ui/neumorphic";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, ArrowRight, Home, PenTool } from "lucide-react";

export default function Auth() {
  const [, setLocation] = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<"homeowner" | "designer">("homeowner");

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "homeowner") {
      setLocation("/home");
    } else {
      setLocation("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
      
      <div className="w-full max-w-md z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-display text-foreground mb-2">
            {isLogin ? "Welcome Back" : "Join STHIR"}
          </h1>
          <p className="text-muted-foreground">
            {isLogin ? "Enter your details to sign in" : "Start your design journey today"}
          </p>
        </div>

        {!isLogin && (
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setRole("homeowner")}
              className={`p-4 rounded-2xl border transition-all duration-200 flex flex-col items-center gap-2 ${
                role === "homeowner" 
                  ? "border-primary bg-primary/5 text-primary ring-1 ring-primary" 
                  : "border-transparent bg-white shadow-sm text-muted-foreground"
              }`}
            >
              <Home className="w-6 h-6" />
              <span className="text-sm font-medium">Homeowner</span>
            </button>
            <button
              onClick={() => setRole("designer")}
              className={`p-4 rounded-2xl border transition-all duration-200 flex flex-col items-center gap-2 ${
                role === "designer" 
                  ? "border-primary bg-primary/5 text-primary ring-1 ring-primary" 
                  : "border-transparent bg-white shadow-sm text-muted-foreground"
              }`}
            >
              <PenTool className="w-6 h-6" />
              <span className="text-sm font-medium">Designer</span>
            </button>
          </div>
        )}

        <NeumorphicCard>
          <form onSubmit={handleAuth} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input className="bg-background/50 border-transparent shadow-inner" placeholder="John Doe" />
              </div>
            )}
            
            <div className="space-y-2">
              <Label>Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input className="pl-10 bg-background/50 border-transparent shadow-inner" placeholder="hello@example.com" type="email" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input className="pl-10 bg-background/50 border-transparent shadow-inner" placeholder="••••••••" type="password" />
              </div>
            </div>

            {isLogin && (
              <div className="text-right">
                <a href="#" className="text-sm text-primary hover:underline">Forgot Password?</a>
              </div>
            )}

            <NeumorphicButton className="w-full py-6 text-lg" type="submit">
              {isLogin ? "Sign In" : "Create Account"} <ArrowRight className="ml-2 w-5 h-5" />
            </NeumorphicButton>
          </form>
        </NeumorphicCard>

        <div className="mt-8 text-center">
          <p className="text-muted-foreground">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="text-primary font-medium hover:underline"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}