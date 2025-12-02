import MobileNav from "@/components/layout/MobileNav";
import { CHATS } from "@/lib/mockData";
import { Link } from "wouter";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Messages() {
  return (
    <div className="min-h-screen bg-background pb-24 p-6">
      <header className="mb-6 pt-6">
        <h1 className="text-2xl font-bold font-display text-foreground mb-4">Messages</h1>
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <Input 
            className="pl-10 rounded-xl bg-white shadow-sm border-transparent" 
            placeholder="Search conversations..." 
          />
        </div>
      </header>

      <div className="space-y-2">
        {CHATS.map((chat) => (
          <Link key={chat.id} href={`/messages/${chat.id}`}>
            <div className="flex gap-4 p-4 rounded-2xl hover:bg-white transition-colors cursor-pointer active:scale-[0.99] duration-200">
              <div className="relative">
                <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                {chat.unread > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-[10px] flex items-center justify-center rounded-full border-2 border-background font-bold">
                    {chat.unread}
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-foreground">{chat.name}</h3>
                  <span className="text-xs text-muted-foreground">{chat.time}</span>
                </div>
                <p className={`text-sm truncate ${chat.unread > 0 ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                  {chat.lastMessage}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <MobileNav />
    </div>
  );
}