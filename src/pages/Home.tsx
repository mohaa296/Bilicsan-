import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Briefcase, ShoppingBag, TrendingUp, ShieldCheck, Users, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-white pt-24 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-emerald-600"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-tight mb-6"
            >
              Work Freely & Earn with <span className="text-emerald-600">BILICSAN</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 mb-10 leading-relaxed"
            >
              Xor Ushaqayso – Work Freely & Earn Online. Join the most professional marketplace for jobs and affiliate marketing.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <Link
                to="/find-job"
                className="w-full sm:w-auto bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center space-x-2"
              >
                <Briefcase className="w-5 h-5" />
                <span>Find Job</span>
              </Link>
              <Link
                to="/signup"
                className="w-full sm:w-auto bg-white text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-2xl font-bold text-lg hover:border-emerald-600 transition-all flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Start Selling</span>
              </Link>
              <Link
                to="/affiliate"
                className="w-full sm:w-auto bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all flex items-center justify-center space-x-2"
              >
                <TrendingUp className="w-5 h-5" />
                <span>Join Affiliate</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partners Marquee */}
      <div className="bg-gray-900 py-10 overflow-hidden border-y border-white/5">
        <div className="flex whitespace-nowrap animate-marquee">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center space-x-12 px-6">
              <span className="text-2xl font-bold text-white/20 uppercase tracking-widest">Maame Production</span>
              <span className="text-2xl font-bold text-emerald-500/40 uppercase tracking-widest">Bilicsan Academy</span>
              <span className="text-2xl font-bold text-white/20 uppercase tracking-widest">Xor Ushaqayso</span>
              <span className="text-2xl font-bold text-emerald-500/40 uppercase tracking-widest">Digital Future</span>
            </div>
          ))}
        </div>
      </div>

      {/* Media Showcase Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-video bg-gray-900 group">
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                >
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-girl-walking-in-the-sun-with-books-4284-large.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-2">Maame Photographer</h3>
                    <p className="text-gray-300">Professional photography and production services that capture your best moments.</p>
                  </motion.div>
                </div>
                
                {/* Play button overlay decoration */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, 0]
                }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-100 rounded-full -z-10 opacity-50"
              ></motion.div>
              <motion.div 
                animate={{ 
                  y: [0, -20, 0]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-100 rounded-full -z-10 opacity-50"
              ></motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-sm font-bold tracking-wide uppercase">
                Featured Partners
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Empowering the Next Generation of <span className="text-emerald-600">Creatives</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                We partner with leading academies and production houses to bring you the best opportunities in the digital space. From professional photography to advanced digital skills, we've got you covered.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 bg-white group"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src="https://picsum.photos/seed/maame/800/800" 
                      alt="Maame Production" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-bold text-gray-900 text-lg">Maame Production</p>
                    <p className="text-gray-500 text-sm">Creative Media & Visuals</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 bg-white group"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src="https://picsum.photos/seed/bilicsan/800/1200" 
                      alt="Bilicsan Academy" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-bold text-gray-900 text-lg">Bilicsan Academy</p>
                    <p className="text-gray-500 text-sm">Digital Skills & Training</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose BILICSAN JOBS?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We provide a secure and professional environment for both freelancers and business owners.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Secure Payments",
                desc: "Your earnings are protected and paid out on time, every time.",
                icon: ShieldCheck,
                color: "bg-blue-50 text-blue-600"
              },
              {
                title: "Global Reach",
                desc: "Connect with clients and sellers from all around the world.",
                icon: Globe,
                color: "bg-emerald-50 text-emerald-600"
              },
              {
                title: "Active Community",
                desc: "Join thousands of professionals already earning on our platform.",
                icon: Users,
                color: "bg-purple-50 text-purple-600"
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Gallery Section */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Bulshada BILICSAN</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">Ku biir kumanaan dhalinyaro Soomaaliyeed ah oo hadda ka shaqaysta internet-ka.</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="relative group rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px]"
            >
              <img 
                src="https://picsum.photos/seed/photographer/800/1200" 
                alt="Community Member" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-transparent to-transparent flex flex-col justify-end p-8">
                <p className="text-emerald-400 font-bold text-sm mb-2 uppercase tracking-widest">Photographer</p>
                <h4 className="text-2xl font-bold text-white">Maame Production</h4>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px] md:mt-12"
            >
              <img 
                src="https://picsum.photos/seed/academy-post/800/1200" 
                alt="Academy Poster" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-transparent to-transparent flex flex-col justify-end p-8">
                <p className="text-blue-400 font-bold text-sm mb-2 uppercase tracking-widest">Education</p>
                <h4 className="text-2xl font-bold text-white">Bilicsan Academy</h4>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -10 }}
              className="relative group rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px]"
            >
              <img 
                src="https://picsum.photos/seed/workspace/800/1200" 
                alt="Workspace" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 via-transparent to-transparent flex flex-col justify-end p-8">
                <p className="text-purple-400 font-bold text-sm mb-2 uppercase tracking-widest">Freelancing</p>
                <h4 className="text-2xl font-bold text-white">Xor Ushaqayso</h4>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Somali Section (Secondary Language) */}
      <section className="py-24 bg-emerald-600 text-white overflow-hidden relative">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
          <Globe className="w-96 h-96 -mr-24 -mb-24" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Xor Ushaqayso – Work Freely</h2>
              <p className="text-xl text-emerald-50 mb-8 leading-relaxed">
                BILICSAN waa madal casri ah oo kuu sahlaysa inaad ka shaqaysato internet-ka, adigoo xor u ah wakhtigaaga iyo goobtaada.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/signup" className="bg-white text-emerald-600 px-8 py-4 rounded-2xl font-bold hover:bg-emerald-50 transition-colors">
                  Hadda Bilow
                </Link>
                <Link to="/contact" className="border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-colors">
                  Nala Soo Xiriir
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/20">
                <h4 className="text-3xl font-bold mb-1">10k+</h4>
                <p className="text-emerald-100 text-sm">Shaqooyin</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/20 mt-8">
                <h4 className="text-3xl font-bold mb-1">5k+</h4>
                <p className="text-emerald-100 text-sm">Dallacsiin</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/20">
                <h4 className="text-3xl font-bold mb-1">$2M+</h4>
                <p className="text-emerald-100 text-sm">Earnings</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/20 mt-8">
                <h4 className="text-3xl font-bold mb-1">24/7</h4>
                <p className="text-emerald-100 text-sm">Taageero</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
