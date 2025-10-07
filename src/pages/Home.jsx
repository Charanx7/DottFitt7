

// import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
// import { debounce } from 'lodash';
// import {
//   motion, useScroll, useTransform, AnimatePresence, useInView,
//   useMotionValue, useSpring, useReducedMotion,
// } from 'framer-motion';
// import {
//   ChevronDown, Star, Users, Award, Clock, MapPin, Phone, Mail,
//   Plus, Minus, Zap, Target, Heart, Play,
// } from 'lucide-react';
// import { FaPlay } from "react-icons/fa";
// import Image1 from '../assets/3.jpg';
// import Image2 from '../assets/1.jpg';
// import Image3 from '../assets/2.jpg';
// import HeroImage from '../assets/b.png';
// import AboutVideo from '../assets/vid2.mp4';          
// import GymPromoVideo from '../assets/vid3.mp4';

// // Updated packages data with your fitness training packages
// const packagesData = [
//   {
//     title: "Self Training Using Our App",
//     description: "Complete fitness journey with our intelligent app",
//     features: [
//       "Body Assessment",
//       "Fitness Testing", 
//       "Program Designing & Activities",
//       "Tracking & Monitoring",
//       "Meal Planning & Tracking",
//       "Habit Tracking",
//       "Motivational Approach",
//       "24/7 Support Team"
//     ],
//     icon: Target,
//     gradient: "from-blue-600 to-teal-600",
//   },
//   {
//     title: "One on One Training",
//     description: "Personalized sessions with certified fitness experts",
//     features: [
//       "Body Assessment",
//       "Fitness Testing", 
//       "Program Designing & Activities",
//       "Tracking & Monitoring",
//       "Meal Planning & Tracking",
//       "Habit Tracking",
//       "Motivational Approach",
//       "24/7 Support Team"
//     ],
//     icon: Users,
//     gradient: "from-blue-600 to-teal-600",
//   },
//   {
//     title: "Virtual Training Using Our App",
//     description: "Live virtual sessions with expert guidance",
//     features: [
//       "Body Assessment",
//       "Fitness Testing", 
//       "Program Designing & Activities",
//       "Tracking & Monitoring",
//       "Meal Planning & Tracking",
//       "Habit Tracking",
//       "Motivational Approach",
//       "24/7 Support Team"
//     ],
//     icon: Zap,
//     gradient: "from-blue-600 to-teal-600",
//   },
//   {
//     title: "Couple Virtual Training",
//     description: "Transform together with partner fitness sessions",
//     features: [
//       "Body Assessment",
//       "Fitness Testing", 
//       "Program Designing & Activities",
//       "Tracking & Monitoring",
//       "Meal Planning & Tracking",
//       "Habit Tracking",
//       "Motivational Approach",
//       "24/7 Support Team"
//     ],
//     icon: Heart,
//     gradient: "from-blue-600 to-teal-600",
//   },
//   {
//     title: "Group Virtual Training & Monitoring",
//     description: "Community-driven fitness with expert monitoring",
//     features: [
//       "Body Assessment",
//       "Fitness Testing", 
//       "Program Designing & Activities",
//       "Tracking & Monitoring",
//       "Meal Planning & Tracking",
//       "Habit Tracking",
//       "Motivational Approach",
//       "24/7 Support Team"
//     ],
//     icon: Award,
//     gradient: "from-blue-600 to-teal-600",
//   },
// ];

// const faqsData = [
//   {
//     question: "What training methods do you use?",
//     answer: "We use scientifically-backed training methods including HIIT, strength training, functional fitness, and personalized programming based on your goals and fitness level.",
//   },
//   {
//     question: "Do you offer nutrition guidance?",
//     answer: "Yes! All our packages include comprehensive meal planning, tracking, and nutritional guidance tailored to your dietary preferences and fitness objectives.",
//   },
//   {
//     question: "How does the app tracking work?",
//     answer: "Our app provides real-time tracking of workouts, nutrition, habits, and progress with AI-powered insights and personalized recommendations.",
//   },
//   {
//     question: "Can I switch between packages?",
//     answer: "Absolutely! You can upgrade, downgrade, or switch between packages based on your evolving fitness needs and goals.",
//   },
//   {
//     question: "What makes your approach different?",
//     answer: "We combine expert training with comprehensive monitoring, habit building, and 24/7 support to ensure sustainable results and lifelong fitness habits.",
//   },
// ];

// // Utility: AlternatingSection
// const AlternatingSection = ({
//   imageSrc, title, highlightWord, description, imageLeft = true,
// }) => {
//   const imageVariants = {
//     hidden: { opacity: 0, x: imageLeft ? -80 : 80 },
//     visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
//   };

//   const textVariants = {
//     hidden: { opacity: 0, x: imageLeft ? 80 : -80 },
//     visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2, ease: "easeOut" } },
//   };

//   return (
//     <section className="max-w-6xl mx-auto px-6 py-20 bg-white">
//       <div className={`flex flex-col md:flex-row items-center gap-10 ${!imageLeft ? "md:flex-row-reverse" : ""}`}>
//         <motion.div
//           className="md:w-1/2 flex justify-center"
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           variants={imageVariants}
//         >
//           <div className="w-[350px] h-[260px] md:w-[400px] md:h-[300px] rounded-2xl shadow-2xl overflow-hidden border-2 border-blue-200">
//             <img
//               src={imageSrc}
//               alt={title}
//               className="w-full h-full object-cover object-top"
//             />
//           </div>
//         </motion.div>
//         <motion.div
//           className="md:w-1/2 flex flex-col md:pl-10 mt-8 md:mt-0 space-y-4"
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           variants={textVariants}
//         >
//           <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-snug">
//             {title.split(" ").map((word, i) =>
//               word.toLowerCase() === highlightWord.toLowerCase()
//                 ? (<span key={i} className="text-blue-600">{word} </span>)
//                 : (<span key={i}>{word} </span>)
//             )}
//           </h2>
//           <p className="text-base md:text-lg text-gray-600 leading-relaxed whitespace-pre-line">
//             {description}
//           </p>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// const FitnessHomePage = () => {
//   const [openFaq, setOpenFaq] = useState(null);
//   const { scrollYProgress } = useScroll();
//   const yBackground = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
//   const scaleBackground = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);
//   const heroRef = useRef(null);
//   const isHeroInView = useInView(heroRef, { once: true });
//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);
//   const springConfig = { damping: 25, stiffness: 700 };
//   const mouseXSpring = useSpring(mouseX, springConfig);
//   const mouseYSpring = useSpring(mouseY, springConfig);
//   const prefersReducedMotion = useReducedMotion();

//   // Fix: Scroll to top on page load/refresh
//   useEffect(() => {
//     window.scrollTo(0, 0);
//     if ('scrollRestoration' in window.history) {
//       window.history.scrollRestoration = 'manual';
//     }
//   }, []);

//   const fadeInUp = {
//     initial: { opacity: 0, y: 80 },
//     animate: { opacity: 1, y: 0 },
//     transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
//   };
//   const staggerContainer = {
//     animate: {
//       transition: {
//         staggerChildren: 0.15,
//         delayChildren: 0.1,
//       },
//     },
//   };

//   const handleMouseMove = useCallback(
//     debounce((e) => {
//       if (prefersReducedMotion) return;
//       const rect = e.currentTarget.getBoundingClientRect();
//       const x = e.clientX - rect.left;
//       const y = e.clientY - rect.top;
//       mouseX.set(x);
//       mouseY.set(y);
//     }, 30),
//     [mouseX, mouseY, prefersReducedMotion]
//   );

//   const packages = useMemo(() => packagesData, []);
//   const faqs = useMemo(() => faqsData, []);

//   const AnimatedSection = ({ children, className = "" }) => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: "-80px" });

//     return (
//       <motion.div
//         ref={ref}
//         initial={{ opacity: 0, y: 100 }}
//         animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
//         transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
//         className={className}
//         style={{ willChange: "transform, opacity" }}
//       >
//         {children}
//       </motion.div>
//     );
//   };

//   const FloatingCard = ({ children, className = "", delay = 0 }) => (
//     <motion.div
//       initial={{ opacity: 0, y: 50, scale: 0.9 }}
//       animate={{ opacity: 1, y: 0, scale: 1 }}
//       transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
//       whileHover={{ y: -15, scale: 1.02, transition: { duration: 0.4, ease: "easeOut" } }}
//       className={className}
//       style={{ willChange: "transform, opacity" }}
//     >
//       {children}
//     </motion.div>
//   );

//   return (
// <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-teal-50 text-gray-900 overflow-hidden">
// <section
//   ref={heroRef}
//   className="relative min-h-[100svh] min-h-screen w-full flex flex-col lg:flex-row items-center justify-center overflow-hidden bg-gradient-to-br from-white via-blue-50 to-teal-50"
//   style={{ marginTop: 0, paddingTop: 0 }}
// >
//   {/* Background Glow Layers */}
//   <div className="absolute inset-0">
//     {/* Light gradient overlay */}
//     <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-transparent to-teal-50/80"></div>

//     {/* Glow Orbs */}
//     <div className="absolute -bottom-40 -left-40 w-[400px] md:w-[700px] h-[400px] md:h-[700px] rounded-full bg-blue-200/60 blur-[120px] md:blur-[220px]"></div>
//     <div className="absolute top-0 right-0 w-[250px] md:w-[600px] h-[250px] md:h-[600px] rounded-full bg-teal-200/50 blur-[90px] md:blur-[200px]"></div>
//     <div className="absolute bottom-20 right-1/2 w-[120px] md:w-[300px] h-[120px] md:h-[300px] rounded-full bg-blue-100/40 blur-[70px] md:blur-[150px]"></div>
//   </div>

//   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center relative z-10 w-full">
//     {/* Left Content */}
//     <motion.div
//       initial={{ opacity: 0, x: -50 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.8 }}
//       className="space-y-6 md:space-y-8"
//     >
//       <motion.h1
//         className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-gray-900"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 0.2 }}
//       >
//         Transform Your{" "}
//         <span className="bg-gradient-to-r from-blue-600 via-teal-500 to-blue-700 bg-clip-text text-transparent">
//           Fitness
//         </span>{" "}
//         Journey
//       </motion.h1>

//       <motion.p
//         className="text-base sm:text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 0.4 }}
//       >
//         From personalized training to comprehensive monitoring, experience fitness programs designed to help you achieve sustainable results and build lifelong healthy habits.
//       </motion.p>

//       {/* Buttons */}
//       <motion.div
//         className="flex flex-col sm:flex-row gap-4 sm:gap-6"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 0.6 }}
//       >
//         <button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-lg shadow-blue-600/30 transition-all w-full sm:w-auto">
//           Start Training
//         </button>
//         <button className="backdrop-blur-md bg-white/80 hover:bg-white border border-blue-200 text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
//           <Play size={20} className="text-blue-600" fill="currentColor" />
//           Watch Demo
//         </button>
//       </motion.div>

//       {/* Floating tags */}
//       <motion.div
//         className="flex flex-wrap gap-2 sm:gap-3 pt-2 sm:pt-4"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 0.8 }}
//       >
//         {[
//           "Personal Training",
//           "Virtual Sessions",
//           "Meal Planning",
//           "Progress Tracking",
//           "Habit Building",
//           "24/7 Support",
//         ].map((tag, i) => (
//           <span
//             key={i}
//             className="px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-teal-500/10 text-xs sm:text-sm font-medium text-gray-700 border border-blue-200"
//           >
//             {tag}
//           </span>
//         ))}
//       </motion.div>
//     </motion.div>

//     {/* Right Image */}
//     <motion.div
//       initial={{ opacity: 0, x: 50 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.3 }}
//       className="relative flex justify-center -mt-6 md:-mt-10"
//     >
//       <img
//         src={HeroImage}
//         alt="Fitness professional demonstrating exercise"
//         className="w-3/4 sm:w-2/3 md:w-full h-auto max-w-xs sm:max-w-md md:max-w-xl object-cover drop-shadow-[0_0_60px_rgba(59,130,246,0.4)] hover:scale-105 transition-transform duration-700 ease-out"
//       />
//     </motion.div>
//   </div>

//   {/* Scroll Indicator */}
//   {!prefersReducedMotion && (
//     <motion.div
//       animate={{ y: [0, -15, 0] }}
//       transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
//       className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 z-10"
//       aria-hidden="true"
//     >
//       <ChevronDown size={28} sm={36} className="text-blue-600" />
//     </motion.div>
//   )}
// </section>

// {/* About Section */}
// <section className="relative bg-gradient-to-b from-white to-blue-50 text-gray-900 py-20 px-6 lg:px-20">
//   <div className="max-w-7xl mx-auto text-center space-y-6">
//     {/* Heading */}
//     <motion.h2
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.8, delay: 0.2 }}
//       className="text-4xl md:text-5xl font-extrabold"
//     >
//       YOUR <span className="text-blue-600">TRANSFORMATION</span> STARTS HERE
//     </motion.h2>

//     {/* Paragraph */}
//     <motion.p
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.8, delay: 0.4 }}
//       className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
//     >
//       We are dedicated to helping you achieve sustainable fitness results through personalized training, 
//       comprehensive monitoring, and expert guidance. Our holistic approach combines cutting-edge technology 
//       with proven fitness methodologies.
//     </motion.p>
//   </div>

//   <div className="max-w-5xl mx-auto mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
//     {[
//       { value: "5K+", label: "Transformations" },
//       { value: "98%", label: "Success Rate" },
//       { value: "24/7", label: "Expert Support" },
//       { value: "100%", label: "Personalized Plans" },
//     ].map((stat, i) => {
//       const number = stat.value.replace("+", "").replace("%", "");
//       const symbol = stat.value.includes("+") ? "+" : stat.value.includes("%") ? "%" : "";

//       return (
//         <motion.div
//           key={i}
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8, delay: i * 0.2 }}
//           className="space-y-2"
//         >
//           <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
//             {number}
//             {symbol && <span className="text-blue-600">{symbol}</span>}
//           </h3>
//           <p className="text-gray-600 text-sm md:text-base">{stat.label}</p>
//         </motion.div>
//       );
//     })}
//   </div>

//   {/* Background Video with Play Button */}
//   <motion.div
//     initial={{ opacity: 0, scale: 0.95 }}
//     whileInView={{ opacity: 1, scale: 1 }}
//     viewport={{ once: true }}
//     transition={{ duration: 0.8, delay: 0.5 }}
//     className="relative w-full max-w-[90%] mx-auto mt-16 rounded-2xl overflow-hidden shadow-2xl border border-blue-100"
//   >
//     <video
//       controls
//       autoPlay
//       muted
//       className="w-full h-[500px] object-cover rounded-2xl"
//     >
//       <source src={AboutVideo} type="video/mp4" />
//       Your browser does not support the video tag.
//     </video>
//   </motion.div>
// </section>

// <AlternatingSection
//   imageSrc={Image1}
//   title="Personalized Training Programs"
//   highlightWord="Personalized"
//   description={`Experience fitness plans tailored specifically to your goals, body type, and lifestyle. 
// Our expert trainers design programs that adapt to your progress and keep you motivated. 
// From weight loss to muscle building, every aspect is customized for optimal results. 
// Track your journey with comprehensive monitoring and real-time adjustments.`}
//   imageLeft={true}
// />

// <AlternatingSection
//   imageSrc={Image2}
//   title="Smart App Integration"
//   highlightWord="Smart"
//   description={`Leverage our intelligent app for seamless workout tracking, meal planning, and progress monitoring. 
// Access your training programs anytime, anywhere with real-time updates. 
// Receive AI-powered insights and personalized recommendations based on your performance. 
// Stay connected with your trainer and community for continuous motivation.`}
//   imageLeft={false}
// />

// <AlternatingSection
//   imageSrc={Image3}
//   title="Comprehensive Wellness Approach"
//   highlightWord="Comprehensive"
//   description={`Go beyond workouts with our holistic approach to fitness and wellness. 
// Combine expert training with nutritional guidance, habit building, and lifestyle coaching. 
// Achieve sustainable results through balanced programming and continuous support. 
// Transform not just your body, but your entire approach to health and fitness.`}
//   imageLeft={true}
// />

// {/* Stats Section */}
// <AnimatedSection className="py-24 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
//   <div className="absolute inset-0 overflow-hidden">
//     <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl"></div>
//     <div className="absolute top-1/2 right-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl"></div>
//     <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-blue-300/25 rounded-full blur-3xl"></div>
//   </div>
  
//   <motion.div
//     className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-600 to-transparent"
//     initial={{ scaleX: 0 }}
//     whileInView={{ scaleX: 1 }}
//     transition={{ duration: 1.5, ease: "easeOut" }}
//     viewport={{ once: true }}
//     style={{ willChange: "transform" }}
//   />
  
//   <div className="max-w-7xl mx-auto px-4 relative z-10">
//     <motion.div
//       variants={staggerContainer}
//       animate="animate"
//       className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
//     >
//       {[
//         { number: "5,000+", label: "Successful Clients", icon: Users, color: "blue" },
//         { number: "50+", label: "Expert Trainers", icon: Award, color: "blue" },
//         { number: "24/7", label: "Support Available", icon: Clock, color: "blue" },
//         { number: "98%", label: "Success Rate", icon: Heart, color: "blue" }
//       ].map((stat, index) => {
//         const numberPart = stat.number.replace("+", "").replace("%", "");
//         const hasPlus = stat.number.includes("+");
//         const hasPercent = stat.number.includes("%");
        
//         return (
//           <FloatingCard
//             key={index}
//             delay={index * 0.2}
//             className="p-8 rounded-3xl bg-white shadow-2xl border border-blue-100 backdrop-blur-xl relative overflow-hidden group hover:shadow-3xl transition-all duration-300"
//           >
//             {/* Animated gradient border */}
//             <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/30 to-blue-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl -m-0.5"></div>
            
//             {/* Inner glow effect */}
//             <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-teal-600/10 rounded-3xl"></div>
            
//             {/* Corner accents */}
//             <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-blue-600/50"></div>
//             <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-blue-600/50"></div>
//             <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-blue-600/50"></div>
//             <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-blue-600/50"></div>
            
//             <motion.div
//               whileHover={{ rotate: 360, scale: 1.2 }}
//               transition={{ duration: 0.6, type: "spring" }}
//               className="mb-6 relative"
//             >
//               <div className="absolute inset-0 bg-blue-600/20 blur-md rounded-full transform scale-110 group-hover:scale-125 transition-transform duration-500"></div>
//               <stat.icon
//                 size={48}
//                 className="mx-auto text-blue-600 relative z-10 drop-shadow-lg"
//               />
//             </motion.div>
            
//             <motion.div
//               className="text-4xl font-bold mb-3 text-gray-900 relative"
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               transition={{ duration: 1, delay: index * 0.1 }}
//               viewport={{ once: true }}
//             >
//               <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent drop-shadow-md">
//                 {numberPart}
//                 {hasPlus && <span className="text-blue-600">+</span>}
//                 {hasPercent && <span className="text-blue-600">%</span>}
//               </span>
//             </motion.div>
            
//             <div className="text-lg font-medium text-gray-600 relative">
//               <span className="bg-gradient-to-r from-gray-600 to-gray-500 bg-clip-text text-transparent">
//                 {stat.label}
//               </span>
//             </div>
            
//             {/* Hover effect overlay */}
//             <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-blue-600/5 to-teal-700/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
            
//             {/* Floating particles effect */}
//             <div className="absolute inset-0 overflow-hidden rounded-3xl">
//               {[...Array(5)].map((_, i) => (
//                 <motion.div
//                   key={i}
//                   className="absolute w-1 h-1 bg-blue-500/40 rounded-full"
//                   initial={{ 
//                     opacity: 0,
//                     x: Math.random() * 100 - 50,
//                     y: Math.random() * 100 - 50
//                   }}
//                   whileInView={{ 
//                     opacity: [0, 0.8, 0],
//                     scale: [0, 1.5, 0]
//                   }}
//                   transition={{ 
//                     duration: 2 + Math.random() * 2,
//                     repeat: Infinity,
//                     delay: i * 0.5,
//                     ease: "easeInOut"
//                   }}
//                   viewport={{ once: true }}
//                 />
//               ))}
//             </div>
//           </FloatingCard>
//         );
//       })}
//     </motion.div>
//   </div>
// </AnimatedSection>

// {/* Packages Section */}
// <AnimatedSection className="py-24 bg-gradient-to-b from-white to-teal-50 relative">
//   <div className="max-w-7xl mx-auto px-4">
//     <motion.div variants={fadeInUp} className="text-center mb-20">
//       <motion.h2
//         className="text-5xl font-bold mb-8"
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.2 }}
//         viewport={{ once: true }}
//       >
//         <span className="text-gray-900">TRAINING </span>
//         <span className="text-blue-600">PACKAGES</span>
//       </motion.h2>
//       <motion.p
//         className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 0.3 }}
//         viewport={{ once: true }}
//       >
//         Choose from our comprehensive range of fitness packages designed to meet every goal and lifestyle
//       </motion.p>
//     </motion.div>
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//       {packages.map((pkg, index) => (
//         <motion.div
//           key={index}
//           variants={fadeInUp}
//           initial="initial"
//           whileInView="animate"
//           viewport={{ once: true }}
//           transition={{ delay: index * 0.2 }}
//           whileHover={{
//             y: -10,
//             scale: 1.05,
//             transition: { duration: 0.3 }
//           }}
//           className={`p-8 rounded-3xl transition-all duration-300 cursor-pointer backdrop-blur-sm relative overflow-hidden bg-white shadow-2xl hover:shadow-3xl border border-blue-100`}
//           style={{ willChange: "transform, opacity" }}
//         >
//           {/* Icon */}
//           <div className="mb-6">
//             <pkg.icon
//               size={48}
//               className="text-blue-600"
//             />
//           </div>

//           <h3 className="text-2xl font-bold mb-4 text-gray-900">{pkg.title}</h3>
//           <p className="mb-6 leading-relaxed text-gray-600">
//             {pkg.description}
//           </p>
//           <ul className="space-y-4">
//             {pkg.features.map((feature, idx) => (
//               <motion.li
//                 key={idx}
//                 initial={{ opacity: 0, x: -20 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ delay: idx * 0.1 + 0.3 }}
//                 viewport={{ once: true }}
//                 className="flex items-center"
//               >
//                 <Star
//                   size={18}
//                   className="mr-4 text-blue-600"
//                 />
//                 <span className="leading-relaxed text-gray-600 text-sm">{feature}</span>
//               </motion.li>
//             ))}
//           </ul>
//         </motion.div>
//       ))}
//     </div>
//   </div>
// </AnimatedSection>

// {/* Testimonials Section */}
// <AnimatedSection className="py-24 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
//   <div className="max-w-7xl mx-auto px-4">
//     <motion.div variants={fadeInUp} className="text-center mb-20">
//       <motion.h2
//         className="text-5xl font-bold mb-8"
//         initial={{ opacity: 0, scale: 0.8 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 1.2 }}
//         viewport={{ once: true }}
//       >
//         <span className="text-blue-600">SUCCESS </span>
//         <span className="text-gray-900">STORIES</span>
//       </motion.h2>
//       <motion.p
//         className="text-xl text-gray-600 leading-relaxed"
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 0.3 }}
//         viewport={{ once: true }}
//       >
//         Real transformations from our amazing fitness community
//       </motion.p>
//     </motion.div>

//     <motion.div
//       variants={staggerContainer}
//       animate="animate"
//       className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//     >
//       {[
//         {
//           name: "Sarah Johnson",
//           result: "Lost 40lbs in 4 months",
//           text: "The personalized training and comprehensive tracking helped me achieve my weight loss goals sustainably. The 24/7 support made all the difference!",
//           image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3",
//           rating: 5
//         },
//         {
//           name: "Mike Thompson",
//           result: "Gained 20lbs muscle",
//           text: "The one-on-one training and meal planning transformed my physique. The habit tracking feature helped me build consistent routines.",
//           image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3",
//           rating: 5
//         },
//         {
//           name: "Emily Chen",
//           result: "Complete lifestyle change",
//           text: "The virtual training sessions and app monitoring kept me accountable. I've not just transformed my body, but my entire approach to health.",
//           image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3",
//           rating: 5
//         }
//       ].map((testimonial, index) => (
//         <FloatingCard
//           key={index}
//           delay={index * 0.3}
//           className="bg-white p-8 rounded-3xl shadow-2xl border border-blue-100 backdrop-blur-sm relative overflow-hidden hover:shadow-3xl transition-all duration-300"
//         >
//           <motion.div
//             className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-teal-600"
//             initial={{ scaleX: 0 }}
//             whileInView={{ scaleX: 1 }}
//             transition={{ duration: 1, delay: index * 0.2 }}
//             viewport={{ once: true }}
//             style={{ willChange: "transform" }}
//           />
//           <div className="flex items-center mb-6">
//             <motion.img
//               src={testimonial.image}
//               alt={testimonial.name}
//               className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-blue-600"
//               whileHover={{ scale: 1.1, rotate: 5 }}
//               transition={{ duration: 0.3 }}
//               loading="lazy"
//               decoding="async"
//             />
//             <div>
//               <h3 className="text-xl font-bold text-gray-900">{testimonial.name}</h3>
//               <p className="text-blue-600 font-semibold">{testimonial.result}</p>
//             </div>
//           </div>
//           <motion.div
//             className="flex mb-4"
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ duration: 0.5, delay: 0.5 }}
//             viewport={{ once: true }}
//           >
//             {[...Array(testimonial.rating)].map((_, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ scale: 0, rotate: -180 }}
//                 whileInView={{ scale: 1, rotate: 0 }}
//                 transition={{ duration: 0.5, delay: i * 0.1 + 0.7 }}
//                 viewport={{ once: true }}
//                 style={{ willChange: "transform" }}
//               >
//                 <Star size={18} className="text-blue-600 fill-current" />
//               </motion.div>
//             ))}
//           </motion.div>
//           <p className="text-gray-600 italic leading-relaxed">"{testimonial.text}"</p>
//         </FloatingCard>
//       ))}
//     </motion.div>
//   </div>
// </AnimatedSection>

// {/* Contact Section */}
// <AnimatedSection className="py-24 bg-gradient-to-b from-white to-teal-50 relative overflow-hidden">
//   <div className="max-w-7xl mx-auto px-4">
//     <motion.div variants={fadeInUp} className="text-center mb-20">
//         <motion.h2
//         className="text-5xl font-bold mb-8 text-gray-900"
//         initial={{ opacity: 0, scale: 0.8 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 1.2 }}
//         viewport={{ once: true }}
//         >
//         GET IN <span className="text-blue-600">TOUCH</span>
//         </motion.h2>
//       <motion.p
//         className="text-xl text-gray-600 leading-relaxed"
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 0.3 }}
//         viewport={{ once: true }}
//       >
//         Ready to transform your fitness journey? We're here to help!
//       </motion.p>
//     </motion.div>
//     <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
//       <motion.div variants={fadeInUp} className="space-y-10">
//         {[
//           { icon: MapPin, title: "Location", detail: "Ovation Kokapet", color: "blue" },
//           { icon: Phone, title: "Call Us", detail: "99851 41235", color: "blue" },
//           { icon: Mail, title: "Email Us", detail: "Dottfit@gmail.com", color: "blue" }
//         ].map((contact, index) => (
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, x: -50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: index * 0.2 }}
//             viewport={{ once: true }}
//             whileHover={{ x: 10, transition: { duration: 0.3 } }}
//             className="flex items-center space-x-6"
//           >
//             <motion.div
//               className="p-6 rounded-full bg-blue-100"
//               whileHover={{
//                 scale: 1.1,
//                 rotate: 360,
//                 transition: { duration: 0.5 }
//               }}
//             >
//               <contact.icon
//                 size={28}
//                 className="text-blue-600"
//               />
//             </motion.div>
//             <div>
//               <h3 className="text-xl font-bold text-gray-900 mb-1">{contact.title}</h3>
//               <p className="text-gray-600 text-lg">{contact.detail}</p>
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>
//      <motion.div
//   variants={fadeInUp}
//   className="relative rounded-3xl overflow-hidden shadow-2xl border border-blue-100"
// >
//   <motion.video
//     autoPlay
//     loop
//     muted
//     playsInline
//     className="w-full h-full object-cover"
//     initial={{ opacity: 0 }}
//     whileInView={{ opacity: 1 }}
//     transition={{ duration: 1.2 }}
//     viewport={{ once: true }}
//   >
//     <source src={GymPromoVideo} type="video/mp4" />
//     Your browser does not support the video tag.
//   </motion.video>

//   {/* Optional Overlay */}
//   <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
//     <h3 className="text-white text-3xl lg:text-4xl font-bold text-center px-4">
//       Transform Your Fitness Journey
//     </h3>
//   </div>
// </motion.div>

//     </div>
//   </div>
// </AnimatedSection>

// {/* CTA Section */}
// <section className="py-24 bg-gradient-to-br from-blue-600 to-teal-600 text-white relative overflow-hidden">
//   {!prefersReducedMotion && (
//     <>
//       <motion.div
//         animate={{
//           rotate: 360,
//           scale: [1, 1.1, 1],
//         }}
//         transition={{
//           rotate: { duration: 30, repeat: Infinity, ease: "linear" },
//           scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
//         }}
//         className="absolute top-10 right-10 w-40 h-40 bg-white/20 rounded-full will-change-transform"
//         aria-hidden="true"
//       />
//       <motion.div
//         animate={{
//           rotate: -360,
//           y: [0, -30, 0],
//         }}
//         transition={{
//           rotate: { duration: 35, repeat: Infinity, ease: "linear" },
//           y: { duration: 10, repeat: Infinity, ease: "easeInOut" }
//         }}
//         className="absolute bottom-20 left-20 w-32 h-32 bg-white/10 rounded-lg will-change-transform"
//         aria-hidden="true"
//       />
//     </>
//   )}
//   <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
//     <motion.div
//       initial={{ opacity: 0, y: 80 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
//       viewport={{ once: true }}
//     >
//       <motion.h2
//       className="text-5xl md:text-6xl font-bold mb-8 leading-tight"
//       initial={{ opacity: 0, scale: 0.8 }}
//       whileInView={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 1.5, delay: 0.2 }}
//       viewport={{ once: true }}
//       >
//       <span className="text-white">READY TO START YOUR </span>
//       <span className="text-blue-100">TRANSFORMATION?</span>
//       </motion.h2>

//       <motion.p
//         className="text-xl mb-12 max-w-2xl mx-auto text-blue-100 leading-relaxed"
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 1.2, delay: 0.5 }}
//         viewport={{ once: true }}
//       >
//         Join thousands of clients who have transformed their lives with our proven fitness programs and comprehensive support system
//       </motion.p>
//       <motion.div
//         className="flex flex-col sm:flex-row justify-center gap-6"
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1, delay: 0.8 }}
//         viewport={{ once: true }}
//       >
//         <motion.button
//           whileHover={{
//             scale: 1.08,
//             backgroundColor: "white",
//             color: "#2563eb",
//             boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.4)"
//           }}
//           whileTap={{ scale: 0.95 }}
//           className="px-12 py-5 bg-white text-blue-700 rounded-full font-bold text-lg shadow-2xl transition-all duration-300 relative overflow-hidden"
//         >
//           <motion.div
//             className="absolute inset-0 bg-blue-50"
//             initial={{ scale: 0 }}
//             whileHover={{ scale: 1 }}
//             transition={{ duration: 0.3 }}
//             style={{ originX: 0.5, originY: 0.5 }}
//           />
//           <span className="relative z-10">Start Free Trial</span>
//         </motion.button>
//         <motion.button
//           whileHover={{
//             scale: 1.08,
//             backgroundColor: "transparent",
//             borderColor: "white",
//             boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.3)"
//           }}
//           whileTap={{ scale: 0.95 }}
//           className="px-12 py-5 border-2 border-white text-white rounded-full font-bold text-lg transition-all duration-300 relative overflow-hidden"
//         >
//           <motion.div
//             className="absolute inset-0 bg-white/20"
//             initial={{ x: "-100%" }}
//             whileHover={{ x: "100%" }}
//             transition={{ duration: 0.6 }}
//           />
//           <span className="relative z-10">Book Consultation</span>
//         </motion.button>
//       </motion.div>
//     </motion.div>
//   </div>
// </section>
// </div>
//   );
// };

// export default FitnessHomePage;



import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { debounce } from 'lodash';
import {
  motion, useScroll, useTransform, AnimatePresence, useInView,
  useMotionValue, useSpring, useReducedMotion,
} from 'framer-motion';
import {
  ChevronDown, Star, Users, Award, Clock, MapPin, Phone, Mail,
  Plus, Minus, Zap, Target, Heart, Play,
} from 'lucide-react';
import { FaPlay } from "react-icons/fa";
import Image1 from '../assets/3.jpg';
import Image2 from '../assets/1.jpg';
import Image3 from '../assets/2.jpg';
import HeroImage from '../assets/b.png';
import AboutVideo from '../assets/vid2.mp4';          
import GymPromoVideo from '../assets/vid3.mp4';

// Updated packages data with your fitness training packages
const packagesData = [
  {
    title: "Self Training Using Our App",
    description: "Complete fitness journey with our intelligent app",
    features: [
      "Body Assessment",
      "Fitness Testing", 
      "Program Designing & Activities",
      "Tracking & Monitoring",
      "Meal Planning & Tracking",
      "Habit Tracking",
      "Motivational Approach",
      "24/7 Support Team"
    ],
    icon: Target,
    gradient: "from-blue-600 to-teal-600",
  },
  {
    title: "One on One Training",
    description: "Personalized sessions with certified fitness experts",
    features: [
      "Body Assessment",
      "Fitness Testing", 
      "Program Designing & Activities",
      "Tracking & Monitoring",
      "Meal Planning & Tracking",
      "Habit Tracking",
      "Motivational Approach",
      "24/7 Support Team"
    ],
    icon: Users,
    gradient: "from-blue-600 to-teal-600",
  },
  {
    title: "Virtual Training Using Our App",
    description: "Live virtual sessions with expert guidance",
    features: [
      "Body Assessment",
      "Fitness Testing", 
      "Program Designing & Activities",
      "Tracking & Monitoring",
      "Meal Planning & Tracking",
      "Habit Tracking",
      "Motivational Approach",
      "24/7 Support Team"
    ],
    icon: Zap,
    gradient: "from-blue-600 to-teal-600",
  },
  {
    title: "Couple Virtual Training",
    description: "Transform together with partner fitness sessions",
    features: [
      "Body Assessment",
      "Fitness Testing", 
      "Program Designing & Activities",
      "Tracking & Monitoring",
      "Meal Planning & Tracking",
      "Habit Tracking",
      "Motivational Approach",
      "24/7 Support Team"
    ],
    icon: Heart,
    gradient: "from-blue-600 to-teal-600",
  },
  {
    title: "Group Virtual Training & Monitoring",
    description: "Community-driven fitness with expert monitoring",
    features: [
      "Body Assessment",
      "Fitness Testing", 
      "Program Designing & Activities",
      "Tracking & Monitoring",
      "Meal Planning & Tracking",
      "Habit Tracking",
      "Motivational Approach",
      "24/7 Support Team"
    ],
    icon: Award,
    gradient: "from-blue-600 to-teal-600",
  },
];

const faqsData = [
  {
    question: "What training methods do you use?",
    answer: "We use scientifically-backed training methods including HIIT, strength training, functional fitness, and personalized programming based on your goals and fitness level.",
  },
  {
    question: "Do you offer nutrition guidance?",
    answer: "Yes! All our packages include comprehensive meal planning, tracking, and nutritional guidance tailored to your dietary preferences and fitness objectives.",
  },
  {
    question: "How does the app tracking work?",
    answer: "Our app provides real-time tracking of workouts, nutrition, habits, and progress with AI-powered insights and personalized recommendations.",
  },
  {
    question: "Can I switch between packages?",
    answer: "Absolutely! You can upgrade, downgrade, or switch between packages based on your evolving fitness needs and goals.",
  },
  {
    question: "What makes your approach different?",
    answer: "We combine expert training with comprehensive monitoring, habit building, and 24/7 support to ensure sustainable results and lifelong fitness habits.",
  },
];

// Utility: AlternatingSection
const AlternatingSection = ({
  imageSrc, title, highlightWord, description, imageLeft = true, bgColor = "bg-white"
}) => {
  const imageVariants = {
    hidden: { opacity: 0, x: imageLeft ? -80 : 80 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const textVariants = {
    hidden: { opacity: 0, x: imageLeft ? 80 : -80 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2, ease: "easeOut" } },
  };

  return (
    <section className={`${bgColor} relative overflow-hidden`}>
      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className={`flex flex-col md:flex-row items-center gap-10 ${!imageLeft ? "md:flex-row-reverse" : ""}`}>
          <motion.div
            className="md:w-1/2 flex justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageVariants}
          >
            <div className="w-[350px] h-[260px] md:w-[400px] md:h-[300px] rounded-2xl shadow-2xl overflow-hidden border-2 border-blue-200">
              <img
                src={imageSrc}
                alt={title}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>
          <motion.div
            className="md:w-1/2 flex flex-col md:pl-10 mt-8 md:mt-0 space-y-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={textVariants}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-snug">
              {title.split(" ").map((word, i) =>
                word.toLowerCase() === highlightWord.toLowerCase()
                  ? (<span key={i} className="text-blue-600">{word} </span>)
                  : (<span key={i}>{word} </span>)
              )}
            </h2>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed whitespace-pre-line">
              {description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FitnessHomePage = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const { scrollYProgress } = useScroll();
  const yBackground = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scaleBackground = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 700 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);
  const prefersReducedMotion = useReducedMotion();

  // Fix: Scroll to top on page load/refresh
  useEffect(() => {
    window.scrollTo(0, 0);
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 80 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
  };
  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const handleMouseMove = useCallback(
    debounce((e) => {
      if (prefersReducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseX.set(x);
      mouseY.set(y);
    }, 30),
    [mouseX, mouseY, prefersReducedMotion]
  );

  const packages = useMemo(() => packagesData, []);
  const faqs = useMemo(() => faqsData, []);

  const AnimatedSection = ({ children, className = "", bgColor = "" }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 100 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`${className} ${bgColor} relative overflow-hidden`}
        style={{ willChange: "transform, opacity" }}
      >
        {children}
      </motion.div>
    );
  };

  const FloatingCard = ({ children, className = "", delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -15, scale: 1.02, transition: { duration: 0.4, ease: "easeOut" } }}
      className={className}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );

  return (
<div className="min-h-screen text-gray-900 overflow-hidden">
{/* Hero Section with Gradient Background */}
<section
  ref={heroRef}
  className="relative min-h-[100svh] min-h-screen w-full flex flex-col lg:flex-row items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-teal-50"
  style={{ marginTop: 0, paddingTop: 0 }}
>
  {/* Background Glow Layers */}
  <div className="absolute inset-0">
    {/* Light gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-teal-100/40"></div>

    {/* Glow Orbs */}
    <div className="absolute -bottom-40 -left-40 w-[400px] md:w-[700px] h-[400px] md:h-[700px] rounded-full bg-blue-200/40 blur-[120px] md:blur-[220px]"></div>
    <div className="absolute top-0 right-0 w-[250px] md:w-[600px] h-[250px] md:h-[600px] rounded-full bg-teal-200/30 blur-[90px] md:blur-[200px]"></div>
    <div className="absolute bottom-20 right-1/2 w-[120px] md:w-[300px] h-[120px] md:h-[300px] rounded-full bg-indigo-100/30 blur-[70px] md:blur-[150px]"></div>
  </div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center relative z-10 w-full">
    {/* Left Content */}
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-6 md:space-y-8"
    >
      <motion.h1
        className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-gray-900"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Transform Your{" "}
        <span className="bg-gradient-to-r from-blue-600 via-teal-500 to-blue-700 bg-clip-text text-transparent">
          Fitness
        </span>{" "}
        Journey
      </motion.h1>

      <motion.p
        className="text-base sm:text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        From personalized training to comprehensive monitoring, experience fitness programs designed to help you achieve sustainable results and build lifelong healthy habits.
      </motion.p>

      {/* Buttons */}
      <motion.div
        className="flex flex-col sm:flex-row gap-4 sm:gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-lg shadow-blue-600/30 transition-all w-full sm:w-auto">
          Start Training
        </button>
        <button className="backdrop-blur-md bg-white/80 hover:bg-white border border-blue-200 text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
          <Play size={20} className="text-blue-600" fill="currentColor" />
          Watch Demo
        </button>
      </motion.div>

      {/* Floating tags */}
      <motion.div
        className="flex flex-wrap gap-2 sm:gap-3 pt-2 sm:pt-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        {[
          "Personal Training",
          "Virtual Sessions",
          "Meal Planning",
          "Progress Tracking",
          "Habit Building",
          "24/7 Support",
        ].map((tag, i) => (
          <span
            key={i}
            className="px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-teal-500/10 text-xs sm:text-sm font-medium text-gray-700 border border-blue-200"
          >
            {tag}
          </span>
        ))}
      </motion.div>
    </motion.div>

    {/* Right Image - Increased Brightness */}
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.3 }}
      className="relative flex justify-center -mt-6 md:-mt-10"
    >
      <div className="relative">
        <img
          src={HeroImage}
          alt="Fitness professional demonstrating exercise"
          className="w-3/4 sm:w-2/3 md:w-full h-auto max-w-xs sm:max-w-md md:max-w-xl object-cover drop-shadow-[0_0_60px_rgba(59,130,246,0.4)] hover:scale-105 transition-transform duration-700 ease-out brightness-125 contrast-110"
          style={{
            filter: 'brightness(1.25) contrast(1.1) saturate(1.1)',
          }}
        />
        {/* Additional brightness overlay */}
        <div className="absolute inset-0 bg-white/10 rounded-lg"></div>
      </div>
    </motion.div>
  </div>

  {/* Scroll Indicator */}
  {!prefersReducedMotion && (
    <motion.div
      animate={{ y: [0, -15, 0] }}
      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      aria-hidden="true"
    >
      <ChevronDown size={28} sm={36} className="text-blue-600" />
    </motion.div>
  )}
</section>

{/* About Section with Soft Blue Background */}
<section className="relative bg-gradient-to-b from-blue-50 to-indigo-50 text-gray-900 py-20 px-6 lg:px-20">
  {/* Background Pattern */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
  </div>
  
  <div className="max-w-7xl mx-auto text-center space-y-6 relative z-10">
    {/* Heading */}
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="text-4xl md:text-5xl font-extrabold"
    >
      YOUR <span className="text-blue-600">TRANSFORMATION</span> STARTS HERE
    </motion.h2>

    {/* Paragraph */}
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
    >
      We are dedicated to helping you achieve sustainable fitness results through personalized training, 
      comprehensive monitoring, and expert guidance. Our holistic approach combines cutting-edge technology 
      with proven fitness methodologies.
    </motion.p>
  </div>

  <div className="max-w-5xl mx-auto mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
    {[
      { value: "5K+", label: "Transformations" },
      { value: "98%", label: "Success Rate" },
      { value: "24/7", label: "Expert Support" },
      { value: "100%", label: "Personalized Plans" },
    ].map((stat, i) => {
      const number = stat.value.replace("+", "").replace("%", "");
      const symbol = stat.value.includes("+") ? "+" : stat.value.includes("%") ? "%" : "";

      return (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.2 }}
          className="space-y-2"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
            {number}
            {symbol && <span className="text-blue-600">{symbol}</span>}
          </h3>
          <p className="text-gray-600 text-sm md:text-base">{stat.label}</p>
        </motion.div>
      );
    })}
  </div>

  {/* Background Video with Play Button */}
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: 0.5 }}
    className="relative w-full max-w-[90%] mx-auto mt-16 rounded-2xl overflow-hidden shadow-2xl border border-blue-100 relative z-10"
  >
    <video
      controls
      autoPlay
      muted
      className="w-full h-[500px] object-cover rounded-2xl"
    >
      <source src={AboutVideo} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  </motion.div>
</section>

{/* Alternating Sections with Different Backgrounds */}
<AlternatingSection
  imageSrc={Image1}
  title="Personalized Training Programs"
  highlightWord="Personalized"
  description={`Experience fitness plans tailored specifically to your goals, body type, and lifestyle. 
Our expert trainers design programs that adapt to your progress and keep you motivated. 
From weight loss to muscle building, every aspect is customized for optimal results. 
Track your journey with comprehensive monitoring and real-time adjustments.`}
  imageLeft={true}
  bgColor="bg-gradient-to-br from-white to-blue-50"
/>

<AlternatingSection
  imageSrc={Image2}
  title="Smart App Integration"
  highlightWord="Smart"
  description={`Leverage our intelligent app for seamless workout tracking, meal planning, and progress monitoring. 
Access your training programs anytime, anywhere with real-time updates. 
Receive AI-powered insights and personalized recommendations based on your performance. 
Stay connected with your trainer and community for continuous motivation.`}
  imageLeft={false}
  bgColor="bg-gradient-to-br from-teal-50 to-white"
/>

<AlternatingSection
  imageSrc={Image3}
  title="Comprehensive Wellness Approach"
  highlightWord="Comprehensive"
  description={`Go beyond workouts with our holistic approach to fitness and wellness. 
Combine expert training with nutritional guidance, habit building, and lifestyle coaching. 
Achieve sustainable results through balanced programming and continuous support. 
Transform not just your body, but your entire approach to health and fitness.`}
  imageLeft={true}
  bgColor="bg-gradient-to-br from-indigo-50 to-blue-50"
/>

{/* Stats Section with Gradient Background */}
<AnimatedSection className="py-24 relative" bgColor="bg-gradient-to-br from-blue-100 to-teal-100">
  {/* Background Elements */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl"></div>
    <div className="absolute top-1/2 right-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl"></div>
    <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-blue-300/25 rounded-full blur-3xl"></div>
  </div>
  
  <motion.div
    className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-600 to-transparent"
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    transition={{ duration: 1.5, ease: "easeOut" }}
    viewport={{ once: true }}
    style={{ willChange: "transform" }}
  />
  
  <div className="max-w-7xl mx-auto px-4 relative z-10">
    <motion.div
      variants={staggerContainer}
      animate="animate"
      className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
    >
      {[
        { number: "5,000+", label: "Successful Clients", icon: Users, color: "blue" },
        { number: "50+", label: "Expert Trainers", icon: Award, color: "blue" },
        { number: "24/7", label: "Support Available", icon: Clock, color: "blue" },
        { number: "98%", label: "Success Rate", icon: Heart, color: "blue" }
      ].map((stat, index) => {
        const numberPart = stat.number.replace("+", "").replace("%", "");
        const hasPlus = stat.number.includes("+");
        const hasPercent = stat.number.includes("%");
        
        return (
          <FloatingCard
            key={index}
            delay={index * 0.2}
            className="p-8 rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl border border-blue-100 relative overflow-hidden group hover:shadow-3xl transition-all duration-300"
          >
            {/* Animated gradient border */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/30 to-blue-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl -m-0.5"></div>
            
            {/* Inner glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-teal-600/10 rounded-3xl"></div>
            
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-blue-600/50"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-blue-600/50"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-blue-600/50"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-blue-600/50"></div>
            
            <motion.div
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="mb-6 relative"
            >
              <div className="absolute inset-0 bg-blue-600/20 blur-md rounded-full transform scale-110 group-hover:scale-125 transition-transform duration-500"></div>
              <stat.icon
                size={48}
                className="mx-auto text-blue-600 relative z-10 drop-shadow-lg"
              />
            </motion.div>
            
            <motion.div
              className="text-4xl font-bold mb-3 text-gray-900 relative"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent drop-shadow-md">
                {numberPart}
                {hasPlus && <span className="text-blue-600">+</span>}
                {hasPercent && <span className="text-blue-600">%</span>}
              </span>
            </motion.div>
            
            <div className="text-lg font-medium text-gray-600 relative">
              <span className="bg-gradient-to-r from-gray-600 to-gray-500 bg-clip-text text-transparent">
                {stat.label}
              </span>
            </div>
            
            {/* Hover effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-blue-600/5 to-teal-700/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
            
            {/* Floating particles effect */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-blue-500/40 rounded-full"
                  initial={{ 
                    opacity: 0,
                    x: Math.random() * 100 - 50,
                    y: Math.random() * 100 - 50
                  }}
                  whileInView={{ 
                    opacity: [0, 0.8, 0],
                    scale: [0, 1.5, 0]
                  }}
                  transition={{ 
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: "easeInOut"
                  }}
                  viewport={{ once: true }}
                />
              ))}
            </div>
          </FloatingCard>
        );
      })}
    </motion.div>
  </div>
</AnimatedSection>

{/* Packages Section with Soft Background */}
<AnimatedSection className="py-24 relative" bgColor="bg-gradient-to-br from-teal-50 to-blue-50">
  {/* Background Pattern */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute inset-0 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:20px_20px]"></div>
  </div>
  
  <div className="max-w-7xl mx-auto px-4 relative z-10">
    <motion.div variants={fadeInUp} className="text-center mb-20">
      <motion.h2
        className="text-5xl font-bold mb-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
      >
        <span className="text-gray-900">TRAINING </span>
        <span className="text-blue-600">PACKAGES</span>
      </motion.h2>
      <motion.p
        className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        viewport={{ once: true }}
      >
        Choose from our comprehensive range of fitness packages designed to meet every goal and lifestyle
      </motion.p>
    </motion.div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {packages.map((pkg, index) => (
        <motion.div
          key={index}
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 }}
          whileHover={{
            y: -10,
            scale: 1.05,
            transition: { duration: 0.3 }
          }}
          className={`p-8 rounded-3xl transition-all duration-300 cursor-pointer backdrop-blur-sm relative overflow-hidden bg-white/90 shadow-2xl hover:shadow-3xl border border-blue-100`}
          style={{ willChange: "transform, opacity" }}
        >
          {/* Icon */}
          <div className="mb-6">
            <pkg.icon
              size={48}
              className="text-blue-600"
            />
          </div>

          <h3 className="text-2xl font-bold mb-4 text-gray-900">{pkg.title}</h3>
          <p className="mb-6 leading-relaxed text-gray-600">
            {pkg.description}
          </p>
          <ul className="space-y-4">
            {pkg.features.map((feature, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 + 0.3 }}
                viewport={{ once: true }}
                className="flex items-center"
              >
                <Star
                  size={18}
                  className="mr-4 text-blue-600"
                />
                <span className="leading-relaxed text-gray-600 text-sm">{feature}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </div>
</AnimatedSection>

{/* Testimonials Section with Light Background */}
<AnimatedSection className="py-24 relative" bgColor="bg-gradient-to-br from-indigo-50 to-white">
  {/* Background Elements */}
  <div className="absolute inset-0">
    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent"></div>
    <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
  </div>
  
  <div className="max-w-7xl mx-auto px-4 relative z-10">
    <motion.div variants={fadeInUp} className="text-center mb-20">
      <motion.h2
        className="text-5xl font-bold mb-8"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
      >
        <span className="text-blue-600">SUCCESS </span>
        <span className="text-gray-900">STORIES</span>
      </motion.h2>
      <motion.p
        className="text-xl text-gray-600 leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        viewport={{ once: true }}
      >
        Real transformations from our amazing fitness community
      </motion.p>
    </motion.div>

    <motion.div
      variants={staggerContainer}
      animate="animate"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {[
        {
          name: "Sarah Johnson",
          result: "Lost 40lbs in 4 months",
          text: "The personalized training and comprehensive tracking helped me achieve my weight loss goals sustainably. The 24/7 support made all the difference!",
          image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3",
          rating: 5
        },
        {
          name: "Mike Thompson",
          result: "Gained 20lbs muscle",
          text: "The one-on-one training and meal planning transformed my physique. The habit tracking feature helped me build consistent routines.",
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3",
          rating: 5
        },
        {
          name: "Emily Chen",
          result: "Complete lifestyle change",
          text: "The virtual training sessions and app monitoring kept me accountable. I've not just transformed my body, but my entire approach to health.",
          image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3",
          rating: 5
        }
      ].map((testimonial, index) => (
        <FloatingCard
          key={index}
          delay={index * 0.3}
          className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-blue-100 relative overflow-hidden hover:shadow-3xl transition-all duration-300"
        >
          <motion.div
            className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-teal-600"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: index * 0.2 }}
            viewport={{ once: true }}
            style={{ willChange: "transform" }}
          />
          <div className="flex items-center mb-6">
            <motion.img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-blue-600"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3 className="text-xl font-bold text-gray-900">{testimonial.name}</h3>
              <p className="text-blue-600 font-semibold">{testimonial.result}</p>
            </div>
          </div>
          <motion.div
            className="flex mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {[...Array(testimonial.rating)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.7 }}
                viewport={{ once: true }}
                style={{ willChange: "transform" }}
              >
                <Star size={18} className="text-blue-600 fill-current" />
              </motion.div>
            ))}
          </motion.div>
          <p className="text-gray-600 italic leading-relaxed">"{testimonial.text}"</p>
        </FloatingCard>
      ))}
    </motion.div>
  </div>
</AnimatedSection>

{/* Contact Section with Soft Gradient */}
<AnimatedSection className="py-24 relative" bgColor="bg-gradient-to-br from-blue-50 to-teal-50">
  {/* Background Pattern */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px]"></div>
  </div>
  
  <div className="max-w-7xl mx-auto px-4 relative z-10">
    <motion.div variants={fadeInUp} className="text-center mb-20">
        <motion.h2
        className="text-5xl font-bold mb-8 text-gray-900"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        >
        GET IN <span className="text-blue-600">TOUCH</span>
        </motion.h2>
      <motion.p
        className="text-xl text-gray-600 leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        viewport={{ once: true }}
      >
        Ready to transform your fitness journey? We're here to help!
      </motion.p>
    </motion.div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      <motion.div variants={fadeInUp} className="space-y-10">
        {[
          { icon: MapPin, title: "Location", detail: "Ovation Kokapet", color: "blue" },
          { icon: Phone, title: "Call Us", detail: "99851 41235", color: "blue" },
          { icon: Mail, title: "Email Us", detail: "Dottfit@gmail.com", color: "blue" }
        ].map((contact, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ x: 10, transition: { duration: 0.3 } }}
            className="flex items-center space-x-6"
          >
            <motion.div
              className="p-6 rounded-full bg-white/80 backdrop-blur-sm shadow-lg"
              whileHover={{
                scale: 1.1,
                rotate: 360,
                transition: { duration: 0.5 }
              }}
            >
              <contact.icon
                size={28}
                className="text-blue-600"
              />
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{contact.title}</h3>
              <p className="text-gray-600 text-lg">{contact.detail}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
     <motion.div
  variants={fadeInUp}
  className="relative rounded-3xl overflow-hidden shadow-2xl border border-blue-100"
>
  <motion.video
    autoPlay
    loop
    muted
    playsInline
    className="w-full h-full object-cover"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 1.2 }}
    viewport={{ once: true }}
  >
    <source src={GymPromoVideo} type="video/mp4" />
    Your browser does not support the video tag.
  </motion.video>

  {/* Optional Overlay */}
  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
    <h3 className="text-white text-3xl lg:text-4xl font-bold text-center px-4">
      Transform Your Fitness Journey
    </h3>
  </div>
</motion.div>

    </div>
  </div>
</AnimatedSection>

{/* CTA Section with Vibrant Gradient */}
<section className="py-24 bg-gradient-to-br from-blue-600 via-teal-600 to-indigo-700 text-white relative overflow-hidden">
  {!prefersReducedMotion && (
    <>
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute top-10 right-10 w-40 h-40 bg-white/20 rounded-full will-change-transform"
        aria-hidden="true"
      />
      <motion.div
        animate={{
          rotate: -360,
          y: [0, -30, 0],
        }}
        transition={{
          rotate: { duration: 35, repeat: Infinity, ease: "linear" },
          y: { duration: 10, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute bottom-20 left-20 w-32 h-32 bg-white/10 rounded-lg will-change-transform"
        aria-hidden="true"
      />
    </>
  )}
  <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      viewport={{ once: true }}
    >
      <motion.h2
      className="text-5xl md:text-6xl font-bold mb-8 leading-tight"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5, delay: 0.2 }}
      viewport={{ once: true }}
      >
      <span className="text-white">READY TO START YOUR </span>
      <span className="text-blue-100">TRANSFORMATION?</span>
      </motion.h2>

      <motion.p
        className="text-xl mb-12 max-w-2xl mx-auto text-blue-100 leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        viewport={{ once: true }}
      >
        Join thousands of clients who have transformed their lives with our proven fitness programs and comprehensive support system
      </motion.p>
      <motion.div
        className="flex flex-col sm:flex-row justify-center gap-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.button
          whileHover={{
            scale: 1.08,
            backgroundColor: "white",
            color: "#2563eb",
            boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.4)"
          }}
          whileTap={{ scale: 0.95 }}
          className="px-12 py-5 bg-white text-blue-700 rounded-full font-bold text-lg shadow-2xl transition-all duration-300 relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-blue-50"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            style={{ originX: 0.5, originY: 0.5 }}
          />
          <span className="relative z-10">Start Free Trial</span>
        </motion.button>
        <motion.button
          whileHover={{
            scale: 1.08,
            backgroundColor: "transparent",
            borderColor: "white",
            boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.3)"
          }}
          whileTap={{ scale: 0.95 }}
          className="px-12 py-5 border-2 border-white text-white rounded-full font-bold text-lg transition-all duration-300 relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
          />
          <span className="relative z-10">Book Consultation</span>
        </motion.button>
      </motion.div>
    </motion.div>
  </div>
</section>
</div>
  );
};

export default FitnessHomePage;