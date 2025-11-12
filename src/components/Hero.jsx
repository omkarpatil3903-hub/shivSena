import React from 'react';
import { motion } from "framer-motion";
import { FiAward, FiUsers, FiTrendingUp, FiHeart } from 'react-icons/fi';
import NarakeFlag from "../assets/images/narake-flag.gif";
import Card from './ui/Card.jsx';
import Button from './ui/Button.jsx';

export default function Hero() {
  const stats = [
    { num: "500+", label: "विकास कामे", icon: FiTrendingUp, color: "text-blue-600", bg: "bg-blue-50" },
    { num: "50+", label: "आंदोलने", icon: FiAward, color: "text-purple-600", bg: "bg-purple-50" },
    { num: "100+", label: "सामाजिक उपक्रम", icon: FiUsers, color: "text-green-600", bg: "bg-green-50" },
    { num: "25+", label: "वर्षांचा अनुभव", icon: FiHeart, color: "text-orange-600", bg: "bg-orange-50" },
  ];

  const achievements = [
    { text: "कुंभी-कासारी साखर कारखाना अध्यक्ष" },
    { text: "शिवसेना पदाधिकारी" },
    { text: "B.E. Civil Engineer" },
  ];

  const fadeInStyle = (delay = 0) => ({
    opacity: 1,
    transform: "translateY(0px)",
    transition: "all 0.6s ease-out",
    transitionDelay: `${delay}s`,
  });

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50/50 py-8 sm:py-12 md:py-16 lg:py-20"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 left-10 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center px-3 sm:px-4 md:px-6">
        {/* Left Profile Card */}
        <motion.div 
          className="flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Card 
            variant="elevated" 
            className="w-full max-w-sm bg-gradient-to-br from-white to-orange-50/50 border border-orange-300/70 shadow-md sm:shadow-orange"
          >
            <Card.Body padding="lg" className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
              {/* Circular Image with Ring */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full border-4 border-orange-500 shadow-md sm:shadow-orange-lg overflow-hidden bg-gradient-to-br from-orange-400 to-orange-500 p-1">
                  <img
                    src={NarakeFlag}
                    alt="चंद्रदीप नरके यांचा फोटो"
                    loading="eager"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mb-1">
                  चंद्रदीप नरके
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium mb-2 sm:mb-3">
                  समाजसेवक • राजकारणी
                </p>
                
                {/* Achievement Badges */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {achievements.map((achievement, i) => (
                    <span 
                      key={i}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-[10px] sm:text-xs font-medium"
                    >
                      <FiAward className="w-3 h-3 text-orange-500" />
                      {achievement.text}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 rounded-full text-xs sm:text-sm font-semibold shadow-sm">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                जनसेवेसाठी समर्पित
              </div>
            </Card.Body>
          </Card>
        </motion.div>

        {/* Right Content */}
        <motion.div 
          className="flex flex-col justify-center space-y-4 sm:space-y-5 md:space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white rounded-full shadow-sm sm:shadow-md w-fit"
          >
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white"></div>
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white"></div>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-700">
              हजारो लोकांचा विश्वास
            </span>
          </motion.div>

          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-3 sm:mb-4">
              <span className="bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 bg-clip-text text-transparent drop-shadow-sm">
                चंद्रदीप नरके
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-700 leading-relaxed max-w-2xl">
              समाजसेवा, विकास कामे, शैक्षणिक, सामाजिक आणि सहकारी क्षेत्रातील योगदान. 
              जनतेच्या समस्यांचे निराकरण करण्यासाठी सतत प्रयत्नशील.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => document.getElementById('development')?.scrollIntoView({ behavior: 'smooth' })}
              className="shadow-md sm:shadow-orange min-h-[44px]"
            >
              विकास कामे पहा →
            </Button>

            <Button 
              variant="outline" 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="min-h-[44px]"
            >
              संपर्क करा
            </Button>
          </div>
        </motion.div>
      </div>
{/* Stats */}
<div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 pb-1 mt-6 sm:mt-8 md:mt-12 lg:mt-16">
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
    {stats.map((stat, i) => (
      <Card
        key={i}
        variant="elevated"
        hoverable
        className="text-center group"
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{
            duration: 0.4,
            delay: i * 0.08,
            type: "spring",
            stiffness: 120,
          }}
        >
          <Card.Body padding="md" className={`${stat.bg} border border-transparent group-hover:border-current transition-colors`}>
            <div className={`w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-3 rounded-lg sm:rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
              <stat.icon className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-1">
              {stat.num}
            </div>
            <div className="text-xs sm:text-sm md:text-base text-slate-600 font-medium">
              {stat.label}
            </div>
          </Card.Body>
        </motion.div>
      </Card>
    ))}
  </div>
</div>
    </section>
  );
}
