import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, CheckCircle, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    // Simulate API call
    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
      // Reset after 3 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-slate-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-6">Mulai Project Anda</h2>
              <p className="text-gray-400 mb-8">
                Diskusikan kebutuhan visual Anda bersama kami. Tim kami siap membantu merealisasikan visi Anda dengan teknologi terbaik.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">WhatsApp</div>
                    <div className="font-medium">+62 812 3456 7890</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="font-medium">hello@lensalangit.id</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-primary">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Instagram</div>
                    <div className="font-medium">@lensalangit.ai</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-slate-800/50 rounded-xl border border-brand-primary/30 animate-fade-in">
                  <CheckCircle className="h-16 w-16 text-brand-primary mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Pesan Terkirim!</h3>
                  <p className="text-gray-400">Terima kasih telah menghubungi kami. Tim kami akan segera membalas pesan Anda.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="text" placeholder="Nama" className="bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-brand-primary outline-none focus:ring-1 focus:ring-brand-primary transition-all" />
                    <input required type="email" placeholder="Email" className="bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-brand-primary outline-none focus:ring-1 focus:ring-brand-primary transition-all" />
                  </div>
                  <input required type="text" placeholder="Subjek / Tanggal Event" className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-brand-primary outline-none focus:ring-1 focus:ring-brand-primary transition-all" />
                  <textarea required rows={4} placeholder="Ceritakan detail kebutuhan Anda..." className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-brand-primary outline-none focus:ring-1 focus:ring-brand-primary transition-all"></textarea>
                  <button 
                    type="submit" 
                    disabled={isSending}
                    className="w-full py-3 bg-white text-slate-900 font-bold rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSending ? 'Mengirim...' : (
                      <>
                        Kirim Pesan <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;