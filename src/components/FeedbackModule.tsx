import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Timer, Zap, DollarSign, Send, CheckCircle, User, ShieldCheck } from 'lucide-react';

interface Props {
  serviceId: string;
  serviceName: string;
}

const FeedbackModule: React.FC<Props> = ({ serviceId, serviceName }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [ratings, setRatings] = useState({ quality: 0, speed: 0, price: 0, communication: 0 });
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setStep('success');
      setLoading(false);
    }, 1500);
  };

  const StarRating = ({ value, onChange, label, icon: Icon }: any) => (
    <div className="flex items-center justify-between p-4 bg-slate-900 border border-white/5 rounded-2xl">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
          <Icon size={18} />
        </div>
        <span className="text-sm font-bold text-slate-300">{label}</span>
      </div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((s) => (
          <button
            key={s}
            onClick={() => onChange(s)}
            className={`transition-all hover:scale-125 ${s <= value ? 'text-yellow-400' : 'text-slate-700'}`}
          >
            <Star size={20} fill={s <= value ? 'currentColor' : 'none'} />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-xl mx-auto p-4">
      <AnimatePresence mode="wait">
        {step === 'form' ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
            <header className="text-center space-y-2">
              <h2 className="text-3xl font-black tracking-tight">Votre Avis sur <span className="text-blue-500">{serviceName}</span></h2>
              <p className="text-slate-500 text-sm">Garantissez la fiabilité du réseau par votre expérience.</p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-1 gap-4">
                <StarRating label="Qualité du Service" icon={ShieldCheck} value={ratings.quality} onChange={(v: any) => setRatings({...ratings, quality: v})} />
                <StarRating label="Rapidité d'Intervention" icon={Timer} value={ratings.speed} onChange={(v: any) => setRatings({...ratings, speed: v})} />
                <StarRating label="Rapport Qualité/Prix" icon={DollarSign} value={ratings.price} onChange={(v: any) => setRatings({...ratings, price: v})} />
                <StarRating label="Communication & Courtoisie" icon={MessageSquare} value={ratings.communication} onChange={(v: any) => setRatings({...ratings, communication: v})} />
              </div>

              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase text-slate-500 ml-2 tracking-widest">Votre Témoignage (Optionnel)</label>
                 <textarea 
                   value={comment}
                   onChange={(e) => setComment(e.target.value)}
                   className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 min-h-[120px]"
                   placeholder="Décrivez votre expérience avec l'intervenant..."
                 />
              </div>

              <button 
                disabled={loading || ratings.quality === 0}
                className="w-full bg-blue-600 hover:bg-blue-500 py-5 rounded-2xl font-black flex items-center justify-center gap-3 transition-all disabled:opacity-30 disabled:grayscale"
              >
                {loading ? <span className="animate-pulse">Enregistrement...</span> : <>Publier mon Avis d'Expert <Send size={20} /></>}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-12 text-center space-y-6">
             <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-500 border border-green-500/20">
                <CheckCircle size={40} />
             </div>
             <h2 className="text-3xl font-black">Merci pour votre retour !</h2>
             <p className="text-slate-400">Votre score de confiance a été mise à jour. Nous validons les feedbacks pour maintenir la qualité du réseau DZ.</p>
             <button onClick={() => setStep('form')} className="btn-demo w-full">Soumettre un autre avis</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FeedbackModule;
