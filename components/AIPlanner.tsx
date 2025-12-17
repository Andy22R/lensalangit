import React, { useState } from 'react';
import { generateShootPlan } from '../services/geminiService';
import { ShootPlan } from '../types';
import { Sparkles, Loader2, MapPin, Calendar, Aperture, Plane } from 'lucide-react';

const AIPlanner: React.FC = () => {
  const [eventType, setEventType] = useState('');
  const [location, setLocation] = useState('');
  const [style, setStyle] = useState('Cinematic & Moody');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<ShootPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventType || !location) return;

    setLoading(true);
    setError(null);
    setPlan(null);

    try {
      const result = await generateShootPlan(eventType, location, style);
      setPlan(result);
    } catch (err) {
      setError("Maaf, AI sedang sibuk. Coba lagi nanti atau periksa koneksi internet.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-planner" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Input Form */}
          <div>
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 text-brand-accent font-medium mb-2">
                <Sparkles className="h-5 w-5" />
                <span>AI Shoot Planner</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Rencanakan Konsep Visual Anda dalam Detik
              </h2>
              <p className="text-gray-400">
                Beritahu asisten AI kami tentang acara Anda, dan dapatkan rekomendasi shot list, manuver drone, dan peralatan secara instan.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 glass-panel p-6 rounded-2xl">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Jenis Acara / Proyek</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Wedding Outdoor, Iklan Coffee Shop, Prewedding"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Lokasi & Waktu</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Pantai Bali saat Sunset, Hutan Pinus Pagi"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Gaya Visual (Vibe)</label>
                <select
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-primary outline-none"
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                >
                  <option>Cinematic & Moody</option>
                  <option>Bright & Airy (Pastel)</option>
                  <option>Documentary (Natural)</option>
                  <option>High Fashion / Edgy</option>
                  <option>Corporate & Clean</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-brand-primary to-cyan-600 text-black font-bold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Sedang Meracik Konsep...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Generate Plan
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Output Display */}
          <div className="min-h-[400px]">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg">
                {error}
              </div>
            )}
            
            {!plan && !loading && !error && (
              <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-2xl p-8 text-center opacity-50">
                <Aperture className="h-16 w-16 text-slate-600 mb-4" />
                <p className="text-gray-400 text-lg">Hasil konsep AI akan muncul di sini</p>
              </div>
            )}

            {plan && (
              <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl animate-fade-in-up">
                <div className="bg-gradient-to-r from-brand-accent to-purple-900 p-6">
                  <h3 className="text-2xl font-display font-bold text-white">{plan.conceptTitle}</h3>
                  <p className="text-white/80 mt-2 text-sm">{plan.moodDescription}</p>
                </div>
                
                <div className="p-6 space-y-6">
                  <div>
                    <h4 className="flex items-center gap-2 text-brand-primary font-bold mb-3 uppercase text-xs tracking-wider">
                      <Aperture className="h-4 w-4" /> Shot List Utama
                    </h4>
                    <ul className="space-y-2">
                      {plan.shotList.map((shot, idx) => (
                        <li key={idx} className="flex gap-3 text-gray-300 text-sm">
                          <span className="text-brand-primary/50 font-mono">0{idx + 1}</span>
                          {shot}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="h-px bg-slate-700"></div>

                  <div>
                    <h4 className="flex items-center gap-2 text-brand-primary font-bold mb-3 uppercase text-xs tracking-wider">
                      <Plane className="h-4 w-4" /> Drone Strategy
                    </h4>
                    <ul className="space-y-2">
                      {plan.droneManeuvers.map((move, idx) => (
                        <li key={idx} className="flex gap-3 text-gray-300 text-sm">
                          <span className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-1.5 flex-shrink-0"></span>
                          {move}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Rekomendasi Alat</h4>
                    <div className="flex flex-wrap gap-2">
                      {plan.equipmentRecommendation.map((gear, idx) => (
                        <span key={idx} className="px-2 py-1 bg-slate-800 text-gray-300 text-xs rounded border border-slate-600">
                          {gear}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIPlanner;