"use client";

import { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  Users, 
  Film, 
  Settings, 
  LogOut,
  TrendingUp,
  MessageSquare
} from "lucide-react";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("leads");
  const [leads, setLeads] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "admin@reelmatic.in" && password === "admin123") {
      setIsAuthenticated(true);
      fetchLeads();
    } else {
      alert("Invalid credentials");
    }
  };

  const fetchLeads = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/leads");
      if (res.ok) {
        const data = await res.json();
        setLeads(data);
      }
    } catch (err) {
      console.error("Failed to fetch leads");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505]">
        <div className="glass-card p-8 rounded-2xl w-full max-w-md">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Admin Login</h2>
            <p className="text-sm text-[#B8B8B8]">Sign in to Reelmatic Dashboard</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs text-[#B8B8B8] uppercase tracking-wider mb-2 block">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold/40 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="text-xs text-[#B8B8B8] uppercase tracking-wider mb-2 block">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold/40 focus:outline-none"
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full mt-4">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0a0a0a] border-r border-gold/10 p-6 flex flex-col h-screen sticky top-0">
        <div className="mb-10">
          <h1 className="text-xl font-bold text-gold tracking-widest">REELMATIC</h1>
          <p className="text-xs text-[#B8B8B8] mt-1 uppercase tracking-wider">Admin Panel</p>
        </div>

        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${activeTab === 'dashboard' ? 'bg-gold/10 text-gold' : 'text-[#B8B8B8] hover:bg-white/5'}`}
          >
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab("leads")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${activeTab === 'leads' ? 'bg-gold/10 text-gold' : 'text-[#B8B8B8] hover:bg-white/5'}`}
          >
            <Users size={18} /> Client Leads
          </button>
          <button 
            onClick={() => setActiveTab("portfolio")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${activeTab === 'portfolio' ? 'bg-gold/10 text-gold' : 'text-[#B8B8B8] hover:bg-white/5'}`}
          >
            <Film size={18} /> Portfolio
          </button>
        </nav>

        <button 
          onClick={() => setIsAuthenticated(false)}
          className="flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-400/10 rounded-lg mt-auto transition-all"
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-white capitalize">{activeTab}</h2>
        </header>

        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 rounded-xl border border-gold/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <Users className="text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-[#B8B8B8]">Total Leads</p>
                  <p className="text-2xl font-bold text-white">{leads.length}</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-6 rounded-xl border border-gold/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <TrendingUp className="text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-[#B8B8B8]">Conversion Rate</p>
                  <p className="text-2xl font-bold text-white">24%</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-6 rounded-xl border border-gold/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <Film className="text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-[#B8B8B8]">Portfolio Items</p>
                  <p className="text-2xl font-bold text-white">9</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "leads" && (
          <div className="glass-card rounded-xl border border-white/5 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/5">
                  <th className="p-4 text-xs tracking-wider uppercase text-[#B8B8B8] font-medium">Name</th>
                  <th className="p-4 text-xs tracking-wider uppercase text-[#B8B8B8] font-medium">Contact</th>
                  <th className="p-4 text-xs tracking-wider uppercase text-[#B8B8B8] font-medium">Service</th>
                  <th className="p-4 text-xs tracking-wider uppercase text-[#B8B8B8] font-medium">Status</th>
                  <th className="p-4 text-xs tracking-wider uppercase text-[#B8B8B8] font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {leads.length > 0 ? leads.map((lead: any) => (
                  <tr key={lead._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-4 text-sm text-white">{lead.name}</td>
                    <td className="p-4 text-sm text-[#B8B8B8]">
                      <div>{lead.email}</div>
                      <div className="text-xs">{lead.phone}</div>
                    </td>
                    <td className="p-4 text-sm text-gold/80">{lead.service}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        lead.status === 'New' ? 'bg-blue-500/20 text-blue-400' : 
                        lead.status === 'Contacted' ? 'bg-yellow-500/20 text-yellow-400' : 
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-[#B8B8B8]">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-[#B8B8B8]">No leads found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "portfolio" && (
          <div className="glass-card rounded-xl p-8 border border-white/5 text-center">
            <Film className="w-12 h-12 text-gold/50 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Portfolio Management</h3>
            <p className="text-[#B8B8B8] mb-6">Upload and manage your showcase videos here.</p>
            <button className="btn-primary">Add New Project</button>
          </div>
        )}
      </main>
    </div>
  );
}
