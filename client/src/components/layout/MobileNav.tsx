import { Link, useLocation } from "wouter";
import { Home, Search, MessageSquare, User, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MobileNav({ role = "homeowner" }: { role?: "homeowner" | "designer" }) {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  const NavItem = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => (
    <Link href={href}>
      <div className={cn(
        "flex flex-col items-center justify-center w-full h-full space-y-1 cursor-pointer transition-all duration-300",
        isActive(href) ? "text-primary translate-y-[-2px]" : "text-muted-foreground hover:text-foreground"
      )}>
        <Icon className={cn("w-6 h-6", isActive(href) && "fill-current opacity-20")} strokeWidth={isActive(href) ? 2.5 : 2} />
        <span className="text-[10px] font-medium tracking-wide">{label}</span>
        {isActive(href) && (
          <span className="absolute -bottom-3 w-1 h-1 bg-primary rounded-full" />
        )}
      </div>
    </Link>
  );

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-background/80 backdrop-blur-lg border-t border-white/20 z-50 pb-4 pt-2 px-6 shadow-[0_-5px_20px_rgba(0,0,0,0.02)]">
      <div className="flex justify-between items-center h-full max-w-md mx-auto">
        {role === "homeowner" ? (
          <>
            <NavItem href="/home" icon={Home} label="Home" />
            <NavItem href="/search" icon={Search} label="Discover" />
            <NavItem href="/messages" icon={MessageSquare} label="Chat" />
            <NavItem href="/profile" icon={User} label="Profile" />
          </>
        ) : (
          <>
            <NavItem href="/dashboard" icon={Home} label="Dashboard" />
            <NavItem href="/requests" icon={Briefcase} label="Requests" />
            <NavItem href="/messages" icon={MessageSquare} label="Chat" />
            <NavItem href="/profile" icon={User} label="Profile" />
          </>
        )}
      </div>
    </nav>
  );
}