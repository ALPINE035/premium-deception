/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ChevronDown, 
  Check, 
  ArrowRight, 
  BookOpen, 
  User, 
  Heart,
  Instagram,
  ExternalLink
} from 'lucide-react';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.46-.76-.53-1.43-1.18-1.93-1.94V15.54c.01 1.9-.49 3.8-1.57 5.33-1.49 2.1-4.03 3.41-6.55 3.11-2.52-.31-4.68-2.21-5.49-4.6-.81-2.39-.27-5.11 1.43-7.01 1.5-1.68 3.72-2.56 5.96-2.4v4.02c-.9-.06-1.81.16-2.6.6-.8.44-1.39 1.19-1.61 2.09-.22.9-.03 1.87.5 2.6.54.73 1.37 1.21 2.26 1.31.89.1 1.8-.11 2.5-.6.7-.49 1.18-1.24 1.32-2.1.14-.86.01-1.75-.37-2.53V.02z"/>
  </svg>
);

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-5 bg-warm-cream/90 backdrop-blur-md border-b border-rose/30">
      <a href="#" title="Premium Deception Home" className="font-cursive text-2xl text-dusty-rose hover:text-rose transition-colors">
        Noelia Bloom
      </a>
      <ul className="hidden md:flex gap-10 list-none">
        <li>
          <a href="#about" title="Read about Premium Deception" className="font-serif text-[10px] tracking-[0.2em] uppercase text-taupe hover:text-dusty-rose transition-colors">
            The Book
          </a>
        </li>
        <li>
          <a href="#author" title="About Noelia Bloom" className="font-serif text-[10px] tracking-[0.2em] uppercase text-taupe hover:text-dusty-rose transition-colors">
            About
          </a>
        </li>
        <li>
          <a href="https://www.amazon.com/dp/B0..." target="_blank" rel="noopener noreferrer" title="Order on Amazon Kindle" className="font-serif text-[10px] tracking-[0.2em] uppercase text-dusty-rose font-bold hover:text-rose transition-colors">
            Order Now
          </a>
        </li>
      </ul>
      <a 
        href="https://www.amazon.com/dp/B0..." 
        target="_blank"
        rel="noopener noreferrer"
        className="md:hidden font-serif text-[10px] tracking-[0.2em] uppercase text-dusty-rose font-semibold"
      >
        Order
      </a>
    </nav>
  );
};

const BookCover = () => {
  return (
    <div className="relative w-64 md:w-80 aspect-[2/3] bg-white shadow-2xl shadow-dusty-rose/30 rounded-sm overflow-hidden transform transition-transform duration-700 group-hover:rotate-[-2deg] group-hover:scale-[1.02] flex flex-col">
      <img 
        src="/cover.png" 
        alt="Premium Deception Book Cover" 
        className="w-full h-full object-cover"
      />
      
      {/* Spine Shadow */}
      <div className="absolute top-0 left-0 w-4 h-full bg-gradient-to-r from-black/5 to-transparent pointer-events-none" />
    </div>
  );
};



const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col md:grid md:grid-cols-2 items-center px-6 md:px-20 pt-32 pb-20 bg-gradient-to-br from-warm-cream via-warm-cream to-blush overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_70%_40%,rgba(201,139,139,0.1)_0%,transparent_70%)] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pr-0 md:pr-16 text-center md:text-left"
      >
        <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
          <div className="w-8 h-[1px] bg-dusty-rose" />
          <span className="text-[10px] tracking-[0.3em] uppercase text-dusty-rose font-bold">Out Now</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl mb-4 leading-[0.95]">
          <span className="italic text-dusty-rose">Premium</span><br />
          Deception
        </h1>
        
        
        <div className="border-l-2 border-rose pl-6 mb-10 max-w-md mx-auto md:mx-0">
          <blockquote className="text-lg text-taupe leading-relaxed italic text-left">
            "A true dating story where terms and conditions apply."
          </blockquote>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a 
            href="https://www.amazon.com/dp/B0..." 
            target="_blank"
            rel="noopener noreferrer"
            title="Order Kindle edition on Amazon"
            className="px-8 py-4 bg-dusty-rose text-white font-serif text-xs tracking-widest uppercase hover:bg-[#b07070] transition-all transform hover:-translate-y-0.5 shadow-lg shadow-dusty-rose/20 flex items-center justify-center gap-2"
          >
            Order on Kindle <ExternalLink className="w-3 h-3" />
          </a>
          <a 
            href="#about" 
            title="Learn more about the book"
            className="px-8 py-4 border border-rose text-dusty-rose font-serif text-xs tracking-widest uppercase hover:bg-blush transition-all"
          >
            Read more
          </a>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="mt-16 md:mt-0 flex justify-center items-center"
      >
        <div className="relative group">
          <div className="absolute -inset-4 bg-dusty-rose/5 rounded-full blur-3xl group-hover:bg-dusty-rose/10 transition-colors duration-500" />
          <BookCover />
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-taupe">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-taupe to-transparent" />
      </motion.div>
    </section>
  );
};


const AboutBook = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-blush/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-dusty-rose font-medium block mb-6">The Book</span>
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
              Carefully vetted.<br />
              Thoroughly <span className="italic text-dusty-rose">ruined.</span>
            </h2>
            <div className="space-y-6 text-soft-ink leading-relaxed text-lg font-serif">
              <p>
                She never paid a fee. She understood the terms. Not what the terms meant. 
                The service was premium. The introduction was seamless. The man was the problem.
              </p>
              <p>
                <span className="italic">Premium Deception</span> is a memoir about what happened inside one relationship 
                that started with a matchmaker's introduction — and what kind of man pays handsomely 
                to meet women on his own terms.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-10">
              {['True story', 'For fans of real talk about love', 'Industry exposé', 'Dating memoir', 'Sardonic & sharp'].map((pill) => (
                <span key={pill} className="px-4 py-1.5 bg-white border border-rose/50 text-taupe text-[11px] italic rounded-full">
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 text-9xl text-rose/20 font-display">"</div>
            <blockquote className="text-2xl md:text-3xl font-display italic text-ink leading-snug border-y border-rose/30 py-12 relative z-10">
              "She wasn't the client. She was the product — and nobody had bothered to mention that in the brochure."
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const AuthorSection = () => {
  return (
    <section id="author" className="py-24 md:py-32 bg-warm-cream">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-64 h-80 bg-gradient-to-br from-blush to-lavender border border-rose/30 flex flex-col items-center justify-center shrink-0 shadow-inner"
          >
            <span className="text-8xl font-display italic text-dusty-rose/80">N</span>
            <span className="font-cursive text-taupe mt-2">Noelia Bloom</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-dusty-rose font-medium block mb-6">The Author</span>
            <h2 className="text-4xl md:text-5xl mb-8">Meet <span className="italic text-dusty-rose">Noelia Bloom</span></h2>
            <div className="space-y-6 text-soft-ink leading-relaxed text-lg font-serif">
              <p>
                Noelia Bloom is a pen name. The woman behind it is real, the story is real, 
                and the matchmaker is very much still in business - and so is he.
              </p>
              <p>
                She writes about love, deception, and the curious economics of modern romance — 
                with the kind of clarity that only comes from having lived through something 
                you couldn't quite believe while it was happening.
              </p>
              <p>
                <span className="italic">Premium Deception</span> is her first book. It will probably not be her last.
              </p>
            </div>
            <p className="mt-10 font-cursive text-2xl text-dusty-rose">
              "When therapy fails, you write books."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Waitlist = () => {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !firstName) return;
    
    setStatus('loading');
    
    try {
      // Hardcoded Google Sheets Apps Script submission via GET
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbzqp7sAO_CX_Qu3epHbPKEtxU_RHrbi2BKg0CJ7RmygLPCY_umZ43ufSEq0im1cSoU1/exec';
      
      const params = new URLSearchParams();
      params.append('firstName', firstName);
      params.append('email', email);
      params.append('timestamp', new Date().toISOString());

      // GET requests are the most reliable for Google Apps Script to avoid CORS issues
      await fetch(`${scriptUrl}?${params.toString()}`, {
        method: 'GET',
        mode: 'no-cors'
      });

      // With 'no-cors', we assume success if no network error
      setStatus('success');
      setEmail('');
    } catch (error) {
      console.error('Waitlist submission failed:', error);
      setStatus('idle');
      alert('Something went wrong. Please try again later.');
    }
  };

  return (
    <section id="waitlist" className="relative py-24 md:py-40 bg-ink overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-dusty-rose/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-rose/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-rose font-medium block mb-8">Stay Connected</span>
          <h2 className="text-4xl md:text-6xl text-blush mb-6 leading-tight">
            The story <span className="italic text-rose">continues</span>
          </h2>
          <p className="text-rose/60 text-lg mb-12 max-w-lg mx-auto font-serif">
            Join the inner circle for exclusive updates, behind-the-scenes dispatches, 
            and to be the first to hear about upcoming projects.
          </p>

          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-sage/20 border border-sage/30 p-8 rounded-sm inline-flex flex-col items-center"
            >
              <div className="w-12 h-12 bg-sage rounded-full flex items-center justify-center mb-4">
                <Check className="text-ink w-6 h-6" />
              </div>
              <p className="text-blush font-serif text-lg italic">You're on the list, {firstName}. Talk soon.</p>
            </motion.div>
          ) : (
            <form 
              onSubmit={handleSubmit} 
              className="flex flex-col gap-4 max-w-md mx-auto"
              name="waitlist"
              data-netlify="true"
            >
              <input type="hidden" name="form-name" value="waitlist" />
              <div className="flex flex-col gap-2">
                <input 
                  type="text" 
                  name="firstName" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First Name"
                  required
                  disabled={status === 'loading'}
                  className="w-full bg-white/5 border border-rose/20 px-6 py-4 text-white placeholder:text-rose/30 focus:outline-none focus:border-rose/50 transition-colors font-serif shadow-xl shadow-black/20"
                />
                <input 
                  type="email" 
                  name="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  disabled={status === 'loading'}
                  className="w-full bg-white/5 border border-rose/20 px-6 py-4 text-white placeholder:text-rose/30 focus:outline-none focus:border-rose/50 transition-colors font-serif shadow-xl shadow-black/20"
                />
              </div>
              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-dusty-rose text-white px-8 py-4 font-serif text-xs tracking-widest uppercase hover:bg-[#b07070] transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-xl shadow-black/20"
              >
                {status === 'loading' ? 'Sending...' : (
                  <>
                    Notify me <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
          
          <p className="mt-8 text-[11px] text-rose/30 italic">
            Your details stay with me. Terms and conditions are very transparent.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#1e1010] py-16 px-6 border-t border-rose/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-center md:text-left">
          <p className="font-cursive text-2xl text-dusty-rose mb-2">Noelia Bloom</p>
          <p className="text-[10px] tracking-widest uppercase text-rose/30">
            © 2025 Noelia Bloom · Premium Deception · All rights reserved
          </p>
        </div>
        
        <div className="flex gap-6">
          <a href="https://www.tiktok.com/@n0eliabl00m" target="_blank" rel="noopener noreferrer" className="text-rose/40 hover:text-rose transition-colors">
            <TikTokIcon className="w-5 h-5" />
          </a>
          <a href="https://www.instagram.com/n0eliabl00m?igsh=MWpmaWI3ejJrbDMxYg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-rose/40 hover:text-rose transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-rose/30 selection:text-ink">
      <Navbar />
      <main>
        <Hero />
        <AboutBook />
        <AuthorSection />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}
