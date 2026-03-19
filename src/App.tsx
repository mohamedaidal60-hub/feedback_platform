import { useState } from 'react';
import FeedbackModule from './components/FeedbackModule';
import { Activity, ShieldCheck, User, Users, Star, BarChart3, Plus, Search } from 'lucide-react';

function App() {
  const [view, setView] = useState<'guest' | 'admin' | 'intervenant'>('admin');

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-slate-200">
      {/* Top Header Navigation */}
      <header className="px-10 py-6 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#0b0b0f]/80 backdrop-blur-3xl z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-2xl shadow-blue-500/20">
             <Star className="text-white" fill="white" size={24} />
          </div>
          <span className="text-xl font-black tracking-tight uppercase">Feedback <span className="text-blue-500">DZ</span></span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
           <a href="#" onClick={() => setView('admin')} className={`text-sm font-bold uppercase tracking-widest ${view === 'admin' ? 'text-blue-500' : 'text-slate-500'}`}>Tableau de Bord</a>
           <a href="#" className="text-sm font-bold uppercase tracking-widest text-slate-500">Bracelet Connecté</a>
           <a href="#" className="text-sm font-bold uppercase tracking-widest text-slate-500">Service Réseau</a>
        </nav>

        <div className="flex items-center gap-4">
           <button onClick={() => setView('guest')} className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-bold">Laisser un avis</button>
           <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/10"><User size={20} /></div>
        </div>
      </header>

      {/* Main Container Dashboard */}
      <main className="max-w-7xl mx-auto px-10 py-12">
        {view === 'admin' ? (
           <div className="space-y-12">
              <div className="grid lg:grid-cols-4 gap-6">
                 {[
                   { label: 'Score Global', value: '4.8/5', icon: Star, color: 'text-yellow-500' },
                   { label: 'Intervenants Actifs', value: '24', icon: Users, color: 'text-blue-500' },
                   { label: 'Taux Satisfaction', value: '92%', icon: Activity, color: 'text-emerald-500' },
                   { label: 'Nouveaux Avis', value: '+12', icon: Plus, color: 'text-purple-500' },
                 ].map((stat, i) => (
                   <div key={i} className="glass-card p-8 group hover:scale-[1.02] transition-all cursor-default">
                      <stat.icon className={`${stat.color} mb-4`} size={28} />
                      <div className="text-[10px] font-black uppercase text-slate-600 tracking-widest">{stat.label}</div>
                      <div className="text-4xl font-black mt-2">{stat.value}</div>
                   </div>
                 ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-10">
                 <div className="lg:col-span-8 space-y-8">
                    <header className="flex items-center justify-between">
                       <h2 className="text-2xl font-black flex items-center gap-3"><ShieldCheck className="text-blue-500" /> Flux d'Interventions Récentes</h2>
                       <button className="flex items-center gap-2 text-sm text-blue-500 font-bold"><Search size={16} /> Rechercher Intervenant</button>
                    </header>
                    
                    <div className="space-y-4">
                       {[
                         { name: 'Moussa B. (Plombier)', score: '4.9', bracelet: '#B-190', comment: 'Excellente intervention sur la fuite à Alger Centre.' },
                         { name: 'Karim L. (Électricité)', score: '4.2', bracelet: '#B-205', comment: 'Professionnel, un peu de retard cependant.' },
                       ].map((item, i) => (
                          <div key={i} className="glass-card p-6 flex items-center justify-between border-white/5 hover:border-blue-500/20 transition-all">
                             <div className="flex items-center gap-5">
                                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center font-black text-blue-500">{item.score}</div>
                                <div>
                                   <div className="font-black text-lg">{item.name}</div>
                                   <div className="text-xs text-slate-600 font-bold uppercase">Bracelet ID: {item.bracelet}</div>
                                </div>
                             </div>
                             <div className="flex-1 max-w-md italic text-sm text-slate-500 text-right pr-6 line-clamp-1">{item.comment}</div>
                             <button className="text-[10px] font-black uppercase px-4 py-2 border border-white/10 rounded-xl">Détails</button>
                          </div>
                       ))}
                    </div>
                 </div>

                 <div className="lg:col-span-4 glass-card p-10 h-min space-y-6">
                    <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center mb-6"><BarChart3 text-white size={32} /></div>
                    <h3 className="text-2xl font-black">Trust Score Algorithmique</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium">Notre IA croise les retours clients et les données des bracelets connectés pour garantir la sécurité du réseau.</p>
                    <button className="w-full btn-demo">Configurer le Réseau Hub</button>
                 </div>
              </div>
           </div>
        ) : (
           <FeedbackModule serviceId="1" serviceName="Maintenance Réseau DZ" />
        )}
      </main>

      <footer className="text-center py-10 opacity-30 text-[10px] font-black uppercase tracking-[0.2em]">
        Solution Feedback Pro &copy; 2026 - Smart Local Platform for Service Providers
      </footer>
    </div>
  );
}

export default App;
