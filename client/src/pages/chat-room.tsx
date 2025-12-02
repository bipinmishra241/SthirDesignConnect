import { useParams, useLocation } from "wouter";
import { CHATS } from "@/lib/mockData";
import { ArrowLeft, Phone, Video, Send, Image as ImageIcon } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

export default function ChatRoom() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const chat = CHATS.find(c => c.id === Number(id));
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I love your portfolio.", sender: "me", time: "10:00 AM" },
    { id: 2, text: "Thank you! How can I help you today?", sender: "them", time: "10:05 AM" },
    { id: 3, text: chat?.lastMessage || "Let me know what you think!", sender: "them", time: "10:30 AM" },
  ]);
  const [input, setInput] = useState("");

  if (!chat) return <div>Chat not found</div>;

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), text: input, sender: "me", time: "Now" }]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation("/messages")} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full object-cover" />
            <div>
              <h3 className="font-bold text-sm leading-tight">{chat.name}</h3>
              <span className="text-xs text-green-500 font-medium">Online</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-full text-muted-foreground">
            <Phone className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full text-muted-foreground">
            <Video className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-6 space-y-6 overflow-y-auto">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
              msg.sender === 'me' 
                ? 'bg-primary text-white rounded-br-none' 
                : 'bg-white text-foreground rounded-bl-none'
            }`}>
              <p className="text-sm">{msg.text}</p>
              <span className={`text-[10px] block mt-1 opacity-70 ${msg.sender === 'me' ? 'text-right' : 'text-left'}`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-gray-100 pb-8">
        <div className="flex gap-2 items-center">
          <button className="p-3 bg-gray-50 rounded-xl text-muted-foreground hover:text-primary transition-colors">
            <ImageIcon className="w-5 h-5" />
          </button>
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..." 
            className="bg-gray-50 border-transparent rounded-xl"
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            className="p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}