import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NeumorphicButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "flat" | "icon";
  children: ReactNode;
}

export function NeumorphicButton({ 
  className, 
  variant = "primary", 
  children, 
  ...props 
}: NeumorphicButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center rounded-xl transition-all duration-200 active:scale-95 font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-primary text-primary-foreground shadow-lg hover:shadow-xl shadow-primary/20 hover:-translate-y-0.5",
    secondary: "bg-background text-foreground neu-flat hover:-translate-y-0.5 hover:shadow-lg",
    flat: "bg-transparent hover:bg-black/5 text-foreground",
    icon: "p-3 rounded-full neu-flat hover:text-primary active:neu-pressed aspect-square"
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], className)} 
      {...props}
    >
      {children}
    </button>
  );
}

export function NeumorphicCard({ 
  className, 
  children,
  ...props
}: { className?: string, children: ReactNode }) {
  return (
    <div className={cn("bg-background rounded-2xl neu-flat p-6", className)} {...props}>
      {children}
    </div>
  );
}