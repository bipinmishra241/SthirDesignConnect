import MobileNav from "@/components/layout/MobileNav";
import { NeumorphicCard } from "@/components/ui/neumorphic";
import { REQUESTS } from "@/lib/mockData";
import { ArrowRight, DollarSign, FolderOpen, TrendingUp } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background pb-24 p-6">
      <header className="mb-8 pt-6">
        <h1 className="text-2xl font-bold font-display text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Elena</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <NeumorphicCard className="p-4 flex flex-col gap-2">
          <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 mb-2">
            <DollarSign className="w-5 h-5" />
          </div>
          <span className="text-2xl font-bold">$12.4k</span>
          <span className="text-xs text-muted-foreground">Earnings this month</span>
        </NeumorphicCard>
        <NeumorphicCard className="p-4 flex flex-col gap-2">
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-2">
            <FolderOpen className="w-5 h-5" />
          </div>
          <span className="text-2xl font-bold">8</span>
          <span className="text-xs text-muted-foreground">Active Projects</span>
        </NeumorphicCard>
      </div>

      {/* Recent Requests */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">New Requests</h2>
          <button className="text-sm text-primary font-medium">View All</button>
        </div>

        <div className="space-y-4">
          {REQUESTS.map((req) => (
            <NeumorphicCard key={req.id} className="p-4 flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold">{req.clientName}</h3>
                  <p className="text-xs text-muted-foreground">{req.projectType}</p>
                </div>
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                  req.status === 'Pending' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                }`}>
                  {req.status}
                </span>
              </div>
              
              <div className="flex justify-between items-center text-sm border-t border-dashed border-gray-200 pt-3">
                <span className="text-muted-foreground">{req.budget}</span>
                <span className="text-muted-foreground">{req.date}</span>
              </div>
              
              {req.status === 'Pending' && (
                <div className="flex gap-2 mt-1">
                  <button className="flex-1 py-2 bg-primary text-white rounded-lg text-xs font-bold">Accept</button>
                  <button className="flex-1 py-2 bg-gray-100 text-gray-600 rounded-lg text-xs font-bold">Decline</button>
                </div>
              )}
            </NeumorphicCard>
          ))}
        </div>
      </div>

      <MobileNav role="designer" />
    </div>
  );
}