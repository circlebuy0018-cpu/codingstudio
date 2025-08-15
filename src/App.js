import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function App() {
  const [pets, setPets] = useState([]);
  const [filteredPets, setFilteredPets] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);


  useEffect(() => {
    const fetchPets = async () => {
      try {
        const dogRes = await fetch("https://dog.ceo/api/breeds/image/random/4");
        const catRes = await fetch("https://api.thecatapi.com/v1/images/search?limit=4");
        const petNames = ['Buddy', 'Luna', 'Max', 'Bella', 'Charlie', 'Mia', 'Cooper', 'Daisy'];
        const dogBreeds = ['Mixed Breed', 'Labrador Mix', 'Golden Retriever', 'German Shepherd Mix'];
        const catBreeds = ['Domestic Shorthair', 'Tabby', 'Calico', 'Tuxedo'];
        
        const dogs = (await dogRes.json()).message.map((url, idx) => ({ 
          type: "dog", image: url, id: `dog-${idx}`, 
          name: petNames[idx], 
          vaccinated: true,
          spayed: Math.random() > 0.5,
          location: 'Local Shelter'
        }));
        const cats = (await catRes.json()).map((c, idx) => ({ 
          type: "cat", image: c.url, id: `cat-${idx}`, 
          name: petNames[idx + 4], 
          vaccinated: true,
          spayed: Math.random() > 0.5,
          location: 'Local Shelter'
        }));
        const allPets = [...dogs, ...cats];
        setPets(allPets);
        setFilteredPets(allPets);
        setLoading(false);
      } catch (e) {
        console.error(e);
        setLoading(false);
      }
    };
    fetchPets();
  }, []);

  const handleFilter = (type) => {
    setFilter(type);
    if (type === "all") setFilteredPets(pets);
    else setFilteredPets(pets.filter((p) => p.type === type));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return alert("All fields required!");
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen text-gray-800 relative overflow-hidden">
      
      {/* Pet Eyes */}
      <div className="fixed top-8 right-8 z-50 pointer-events-none select-none">
        <div className="relative">
          {/* Eyebrows */}
          <div className="absolute -top-3 left-2 w-10 h-1.5 bg-gradient-to-r from-amber-700 to-amber-800 rounded-full" />
          <div className="absolute -top-3 right-2 w-10 h-1.5 bg-gradient-to-r from-amber-700 to-amber-800 rounded-full" />
          
          <div className="flex gap-3">
            {/* Left Eye */}
            <motion.div 
              className="relative w-14 h-14 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full shadow-xl border border-gray-300"
              animate={{
                scaleY: [1, 1, 0.1, 1, 1],
              }}
              transition={{
                duration: 0.3,
                repeat: Infinity,
                repeatDelay: 2.7,
                ease: "easeInOut"
              }}
            >
              <div className="absolute inset-1 bg-gradient-to-br from-white to-gray-50 rounded-full shadow-inner" />
              <motion.div
                className="absolute top-2 left-2 w-10 h-10 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-full shadow-lg"
                animate={{
                  x: Math.max(-2, Math.min(2, (mousePosition.x - (typeof window !== 'undefined' ? window.innerWidth : 1920) / 2) / 60)),
                  y: Math.max(-2, Math.min(2, (mousePosition.y - (typeof window !== 'undefined' ? window.innerHeight : 1080) / 2) / 60)),
                }}
                transition={{ type: "spring", damping: 25, stiffness: 400 }}
              >
                <div className="absolute inset-1 bg-gradient-to-br from-blue-500 to-blue-900 rounded-full" />
                <div className="absolute top-2 left-2 w-6 h-6 bg-black rounded-full">
                  <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-90" />
                  <div className="absolute bottom-1 right-1 w-1 h-1 bg-white rounded-full opacity-60" />
                </div>
              </motion.div>
              <div className="absolute top-1 right-2 w-1 h-1 bg-white rounded-full opacity-80" />
            </motion.div>
            
            {/* Right Eye */}
            <motion.div 
              className="relative w-14 h-14 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full shadow-xl border border-gray-300"
              animate={{
                scaleY: [1, 1, 0.1, 1, 1],
              }}
              transition={{
                duration: 0.3,
                repeat: Infinity,
                repeatDelay: 2.7,
                ease: "easeInOut"
              }}
            >
              <div className="absolute inset-1 bg-gradient-to-br from-white to-gray-50 rounded-full shadow-inner" />
              <motion.div
                className="absolute top-2 left-2 w-10 h-10 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-full shadow-lg"
                animate={{
                  x: Math.max(-2, Math.min(2, (mousePosition.x - (typeof window !== 'undefined' ? window.innerWidth : 1920) / 2) / 60)),
                  y: Math.max(-2, Math.min(2, (mousePosition.y - (typeof window !== 'undefined' ? window.innerHeight : 1080) / 2) / 60)),
                }}
                transition={{ type: "spring", damping: 25, stiffness: 400 }}
              >
                <div className="absolute inset-1 bg-gradient-to-br from-blue-500 to-blue-900 rounded-full" />
                <div className="absolute top-2 left-2 w-6 h-6 bg-black rounded-full">
                  <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-90" />
                  <div className="absolute bottom-1 right-1 w-1 h-1 bg-white rounded-full opacity-60" />
                </div>
              </motion.div>
              <div className="absolute top-1 right-2 w-1 h-1 bg-white rounded-full opacity-80" />
            </motion.div>
          </div>
          

        </div>
      </div>
      


      {/* Premium Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/30 via-indigo-100/20 to-purple-100/30" />
        
        {/* Floating Elements */}
        {Array(3).fill(0).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-lg opacity-10 will-change-transform text-indigo-400"
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 180, 360],
              opacity: [0.05, 0.15, 0.05]
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 3,
              ease: "easeInOut"
            }}
            style={{
              top: `${30 + (i * 25)}%`,
              left: `${20 + (i * 30)}%`,
            }}
          >
            🐾
          </motion.div>
        ))}
        
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-indigo-200/20 to-purple-200/20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 z-50"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div className="text-center">
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                  scale: { duration: 1.5, repeat: Infinity }
                }}
                className="text-8xl mb-6 text-indigo-500"
              >
                🐾
              </motion.div>
              <motion.p 
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-xl font-medium text-indigo-700"
              >
                Finding your perfect companion...
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-6xl mx-auto"
        >
          <motion.h1
            className="text-5xl sm:text-7xl lg:text-8xl font-black mb-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight"
          >
            Find Your
            <br />
            <span className="relative">
              Pawfect
              <motion.div
                className="absolute -top-4 -right-4 text-3xl"
                animate={{ 
                  rotate: [0, 15, -15, 0],
                  scale: [1, 1.3, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✨
              </motion.div>
            </span>
            <br />
            Friend
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-xl sm:text-2xl mb-8 text-gray-600 font-light max-w-3xl mx-auto"
          >
            Discover loving companions waiting for their forever homes
          </motion.p>
          

          
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(99, 102, 241, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection("gallery")}
            className="px-12 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-full shadow-xl text-xl transition-all duration-300 cursor-pointer hover:from-indigo-600 hover:to-purple-600"
          >
            <span className="flex items-center gap-3">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🐕
              </motion.span>
              Adopt Now
              <motion.span
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                🐱
              </motion.span>
            </span>
          </motion.button>
        </motion.div>
      </section>

      {/* Pet Gallery */}
      <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl sm:text-6xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
          >
            Meet Our Friends
          </motion.h2>
          <p className="text-lg text-gray-600 mb-8">All pets are health-checked, vaccinated, and ready for adoption</p>
          

        </motion.div>
        
        <div className="flex justify-center gap-4 mb-12">
          {[
            { type: "all", icon: "🌟", label: "All", color: "from-yellow-400 to-orange-400" },
            { type: "dog", icon: "🐕", label: "Dogs", color: "from-blue-400 to-indigo-400" },
            { type: "cat", icon: "🐱", label: "Cats", color: "from-pink-400 to-purple-400" }
          ].map((item) => (
            <motion.button
              key={item.type}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleFilter(item.type)}
              className={`px-6 py-3 rounded-full font-semibold text-lg transition-all duration-300 cursor-pointer ${
                filter === item.type 
                  ? `bg-gradient-to-r ${item.color} text-white shadow-lg` 
                  : "bg-white/80 backdrop-blur-sm border border-gray-200 hover:bg-white text-gray-700 shadow-md"
              }`}
            >
              <span className="flex items-center gap-2">
                <motion.span
                  animate={filter === item.type ? { rotate: [0, 15, -15, 0] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {item.icon}
                </motion.span>
                {item.label}
              </span>
            </motion.button>
          ))}
        </div>
        
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPets.map((pet, i) => (
              <motion.div
                key={pet.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -30 }}
                transition={{ 
                  duration: 0.5, 
                  delay: i * 0.1,
                  layout: { duration: 0.3 }
                }}
                whileHover={{ 
                  scale: 1.03, 
                  y: -10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                }}
                className="group relative rounded-3xl overflow-hidden bg-white/90 backdrop-blur-lg border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative overflow-hidden">
                  <motion.img 
                    src={pet.image} 
                    alt={pet.name} 
                    className="w-full h-64 object-cover will-change-transform"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                  >
                    <div className="text-white space-y-1">
                      <h3 className="text-lg font-bold">{pet.name}</h3>

                      <p className="text-xs opacity-80">📍 {pet.location}</p>
                      <div className="flex gap-2 text-xs mb-2">
                        {pet.vaccinated && <span className="bg-green-500 px-2 py-1 rounded-full">Vaccinated</span>}
                        {pet.spayed && <span className="bg-blue-500 px-2 py-1 rounded-full">Spayed</span>}
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full mt-2 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg transition-all duration-300 cursor-pointer text-sm"
                      >
                        💕 Adopt {pet.name}
                      </motion.button>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    className="absolute top-4 right-4 text-xl opacity-0 group-hover:opacity-100"
                    animate={{ 
                      y: [0, -5, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      delay: Math.random() * 2
                    }}
                  >
                    ❤️
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
          >
            Why Choose Pawfect Friends?
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🏥",
                title: "Health Care",
                desc: "All pets receive proper veterinary care and health screening"
              },
              {
                icon: "🎓",
                title: "Support",
                desc: "We provide guidance and resources for successful pet adoption"
              },
              {
                icon: "🏠",
                title: "Good Homes",
                desc: "We help match pets with loving families and suitable homes"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/80 backdrop-blur-lg p-6 rounded-3xl shadow-lg border border-white/50 text-center"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.h2 
            className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
          >
            Start Your Adoption Journey
          </motion.h2>
          <p className="text-lg text-gray-600 mb-4">Ready to meet your new best friend?</p>

        </motion.div>
        
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-10 bg-white/80 backdrop-blur-lg rounded-3xl border border-green-200 shadow-xl"
          >
            <motion.div 
              className="text-6xl mb-4"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎉
            </motion.div>
            <h3 className="text-2xl font-bold text-green-600 mb-2">Thank You!</h3>
            <p className="text-lg text-gray-600">We'll contact you soon about your new companion!</p>
          </motion.div>
        ) : (
          <motion.form 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit} 
            className="space-y-6 bg-white/80 backdrop-blur-lg p-8 rounded-3xl border border-white/50 shadow-xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { type: "text", placeholder: "Your Name", value: form.name, key: "name" },
                { type: "email", placeholder: "Your Email", value: form.email, key: "email" }
              ].map((field) => (
                <motion.input
                  key={field.key}
                  whileFocus={{ 
                    scale: 1.02, 
                    boxShadow: "0 0 20px rgba(99, 102, 241, 0.2)"
                  }}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={field.value}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full p-4 rounded-2xl bg-gray-50/80 border border-gray-200 focus:border-indigo-400 focus:outline-none text-gray-800 placeholder-gray-500 transition-all duration-300 text-lg cursor-text"
                />
              ))}
            </div>
            
            <motion.textarea
              whileFocus={{ 
                scale: 1.02, 
                boxShadow: "0 0 20px rgba(99, 102, 241, 0.2)"
              }}
              placeholder="Tell us about your living situation, experience with pets, and what you're looking for in a companion..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={4}
              className="w-full p-4 rounded-2xl bg-gray-50/80 border border-gray-200 focus:border-indigo-400 focus:outline-none text-gray-800 placeholder-gray-500 transition-all duration-300 resize-none text-lg cursor-text"
            />
            
            <motion.button
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 15px 30px rgba(99, 102, 241, 0.3)"
              }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full p-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-2xl shadow-lg text-lg transition-all duration-300 cursor-pointer hover:from-indigo-600 hover:to-purple-600"
            >
              <span className="flex items-center justify-center gap-3">
                <motion.span
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  💌
                </motion.span>
                Send Application
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  ✨
                </motion.span>
              </span>
            </motion.button>
          </motion.form>
        )}
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white/60 backdrop-blur-lg border-t border-gray-200">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 text-center"
        >
          <motion.div 
            className="text-4xl mb-6"
            animate={{ 
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🐾✨❤️✨🐾
          </motion.div>
          
          <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Pawfect Friends
          </h3>
          <p className="text-gray-600 mb-6">
            Where every tail wag tells a story of love.
          </p>
          
          <div className="flex justify-center space-x-6 mb-6">
            {['🐕', '🐱', '🦮', '🐈'].map((emoji, i) => (
              <motion.div
                key={i}
                className="text-3xl cursor-pointer"
                whileHover={{ 
                  scale: 1.3, 
                  rotate: 360,
                  y: -5
                }}
                transition={{ duration: 0.4 }}
              >
                {emoji}
              </motion.div>
            ))}
          </div>
          
          <p className="text-gray-500 text-sm">
            © 2025 Pawfect Friends. Made with 💕 for our furry friends.
          </p>
        </motion.div>
      </footer>
    </div>
  );
}