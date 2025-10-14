


import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Award, Target, Heart, Plus, Minus, Users, Zap, Clock } from 'lucide-react';
import Image from '../assets/fitt.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const faqVariants = {
  open: { opacity: 1, height: "auto" },
  closed: { opacity: 0, height: 0 },
};

const faqsData = [
  {
    question: "What makes DottFit's fitness approach different?",
    answer: "DottFit combines personalized training with lifestyle coaching, focusing on sustainable habits, nutrition guidance, and mental wellness alongside physical fitness."
  },
  {
    question: "Does DottFit offer nutrition guidance?",
    answer: "Yes! All DottFit programs include personalized meal planning, nutritional education, and continuous support to help you maintain healthy eating habits."
  },
  {
    question: "How does DottFit track my progress?",
    answer: "Our advanced tracking app monitors workouts, nutrition, and biometrics, offering real-time insights and personalized recommendations tailored to your progress."
  },
  {
    question: "Can I switch between DottFit training programs?",
    answer: "Absolutely! You can switch between programs anytime as your goals evolve. Our expert trainers ensure a smooth and effective transition."
  },
  {
    question: "What kind of support does DottFit provide?",
    answer: "We provide 24/7 support through the DottFit app, regular check-ins with trainers, community access, and expert consultations for guidance and motivation."
  }
];

const AboutPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

  const coreValues = [
    {
      icon: Target,
      title: "Personalized Transformation",
      description: "At DottFit, every fitness journey is unique. Our programs are tailored to your goals, lifestyle, and preferences for the most effective results.",
    },
    {
      icon: Award,
      title: "Expert-Led Excellence",
      description: "Our certified DottFit trainers bring years of expertise and scientific precision to guide you toward sustainable, long-term success.",
    },
    {
      icon: Heart,
      title: "Holistic Wellness",
      description: "DottFit believes in total well-being—combining fitness, nutrition, mindset, and lifestyle balance to transform your health inside and out.",
    },
    {
      icon: Users,
      title: "Supportive Community",
      description: "Join DottFit’s growing family of passionate fitness enthusiasts who motivate and inspire each other every step of the way.",
    },
    {
      icon: Zap,
      title: "Innovative Technology",
      description: "Our DottFit app delivers AI-driven insights, progress tracking, and personalized recommendations to optimize your fitness journey.",
    },
    {
      icon: Clock,
      title: "Sustainable Results",
      description: "We focus on long-lasting transformations, not quick fixes. DottFit helps you build habits that sustain success for years.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 text-gray-900 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${Image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* Glass Card */}
        <motion.div
          className="relative z-10 text-center max-w-4xl backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl py-16 px-12 mx-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-white"
          >
            The <span className="bg-gradient-to-r from-blue-200 to-teal-200 bg-clip-text text-transparent">DottFit Mission</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Empowering your fitness journey through personalized training, cutting-edge technology, and unwavering support — that’s the DottFit promise.
          </motion.p>
        </motion.div>
      </section>

      {/* Intro Section */}
      <motion.section
        className="py-24 bg-gradient-to-br from-white to-blue-50 relative"
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold leading-snug mb-8"
            variants={itemVariants}
          >
            Redefining <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Fitness with DottFit</span>
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12"
            variants={itemVariants}
          >
            DottFit was founded with a vision to transform fitness through technology and human connection. We blend expertise with innovation to make your health goals achievable, enjoyable, and sustainable.
          </motion.p>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
            variants={containerVariants}
          >
            <motion.div
              className="bg-white/80 p-8 rounded-2xl shadow-xl border border-white/20"
              variants={itemVariants}
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                DottFit envisions a world where everyone enjoys access to personalized, data-driven, and enjoyable fitness programs that fit seamlessly into their lives.
              </p>
            </motion.div>

            <motion.div
              className="bg-white/80 p-8 rounded-2xl shadow-xl border border-white/20"
              variants={itemVariants}
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Approach</h3>
              <p className="text-gray-600 leading-relaxed">
                The DottFit method combines advanced tech with human coaching to create holistic plans covering workouts, nutrition, mindset, and lifestyle improvement.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Core Values */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-white relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold leading-snug mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            DottFit’s <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">Core Values</span>
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
          >
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white/80 p-8 rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300"
                variants={itemVariants}
              >
                <div className="mb-6 flex justify-center">
                  <div className="p-4 rounded-full bg-gradient-to-r from-blue-100 to-teal-100">
                    <value.icon size={32} className="text-blue-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Ready to Begin Your DottFit Journey?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join thousands of members who’ve redefined their health and happiness with DottFit. Your personalized transformation starts now.
          </motion.p>
          <motion.button
            className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:scale-105 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start with DottFit Today
          </motion.button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
