


// // import React, { useRef, useState, useEffect } from 'react';
// // import { motion, useInView, AnimatePresence } from 'framer-motion';
// // import { Award, Target, Heart, Plus, Minus } from 'lucide-react';
// // import Image from '../assets/ab.jpg';

// // const containerVariants = {
// //   hidden: { opacity: 0 },
// //   show: {
// //     opacity: 1,
// //     transition: {
// //       staggerChildren: 0.2,
// //       delayChildren: 0.3,
// //     },
// //   },
// // };

// // const itemVariants = {
// //   hidden: { opacity: 0, y: 50 },
// //   show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
// // };

// // const faqVariants = {
// //   open: { opacity: 1, height: "auto" },
// //   closed: { opacity: 0, height: 0 },
// // };

// // const faqsData = [
// //   {
// //     question: "What are your operating hours?",
// //     answer: "We're open Monday through Friday from 5:00 AM to 11:00 PM, and weekends from 6:00 AM to 10:00 PM."
// //   },
// //   {
// //     question: "Do you offer trial memberships?",
// //     answer: "Yes! We offer a 7-day free trial that includes access to all facilities and one complimentary personal training session."
// //   },
// //   {
// //     question: "What safety protocols do you follow?",
// //     answer: "We maintain the highest cleanliness standards, provide sanitizing stations throughout the facility, and ensure all equipment is regularly maintained and cleaned."
// //   },
// //   {
// //     question: "Can I freeze my membership?",
// //     answer: "Yes, you can freeze your membership for up to 3 months per year for medical reasons or extended travel."
// //   },
// //   {
// //     question: "Do you have parking available?",
// //     answer: "We provide free parking for all members with over 200 spaces available, including covered parking options."
// //   }
// // ];

// // const AboutPage = () => {
// //   const ref = useRef(null);
// //   const isInView = useInView(ref, { once: true, margin: "-100px" });
// //   const [openFaq, setOpenFaq] = useState(null);

// //   // Scroll to top when component mounts
// //   useEffect(() => {
// //     window.scrollTo(0, 0);
// //   }, []);

// //   const toggleFaq = (index) => {
// //     setOpenFaq(openFaq === index ? null : index);
// //   };

// //   const coreValues = [
// //     {
// //       icon: Target,
// //       title: "Commitment to Goals",
// //       description: "We are relentlessly focused on helping you achieve your fitness milestones, providing the tools, support, and motivation you need to succeed.",
// //     },
// //     {
// //       icon: Award,
// //       title: "Excellence in Training",
// //       description: "Our certified trainers are leaders in the industry, dedicated to delivering the highest quality coaching and personalized workout plans.",
// //     },
// //     {
// //       icon: Heart,
// //       title: "A Welcoming Community",
// //       description: "We've built a supportive environment where every member is family. We celebrate victories together and lift each other up on the journey.",
// //     },
// //   ];

// //   return (
// //     <div className="min-h-screen bg-black text-white overflow-hidden">
// //       {/* Hero Section */}
// //       <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
// //         <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${Image})`, backgroundAttachment: 'fixed' }}>
// //           {/* Dark vignette overlay */}
// //           <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80"></div>
// //         </div>
// //         <motion.div
// //           className="relative z-10 text-center px-6"
// //           initial={{ opacity: 0, y: 50 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 1.2, delay: 0.3 }}
// //         >
// //           <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-xl">
// //             Our <span className="text-red-500">Story</span>
// //           </h1>
// //           <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto drop-shadow-md">
// //             More than a gym, we're a community dedicated to transformation.
// //           </p>
// //         </motion.div>
// //       </section>

// //       {/* Intro Section */}
// //       <motion.section
// //         className="py-24 bg-black relative"
// //         ref={ref}
// //         variants={containerVariants}
// //         initial="hidden"
// //         animate={isInView ? "show" : "hidden"}
// //       >
// //         <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
// //           <motion.h2
// //             className="text-4xl md:text-5xl font-extrabold leading-snug text-white mb-8"
// //             variants={itemVariants}
// //           >
// //             A Vision Built on <span className="text-red-500">Passion</span>
// //           </motion.h2>
// //           <motion.p
// //             className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
// //             variants={itemVariants}
// //           >
// //             FFL Gym was founded on a simple belief: that fitness is a journey of self-improvement, not just a destination. We started with a mission to create a space that inspires, supports, and empowers individuals of all fitness levels to become the best versions of themselves. From our state-of-the-art facilities to our team of dedicated professionals, every aspect of our gym is designed to elevate your experience.
// //           </motion.p>
// //         </div>
// //       </motion.section>

// //       {/* Core Values Section */}
// //       <section className="py-24 bg-gray-900 relative">
// //         <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
// //           <motion.h2
// //             className="text-4xl md:text-5xl font-extrabold leading-snug text-white mb-16"
// //             initial={{ opacity: 0, y: 50 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //           >
// //             Our <span className="text-red-500">Core Values</span>
// //           </motion.h2>
// //           <motion.div
// //             className="grid grid-cols-1 md:grid-cols-3 gap-12"
// //             variants={containerVariants}
// //             initial="hidden"
// //             whileInView="show"
// //             viewport={{ once: true }}
// //           >
// //             {coreValues.map((value, index) => (
// //               <motion.div
// //                 key={index}
// //                 className="bg-gray-800 p-10 rounded-3xl shadow-xl border border-gray-700 backdrop-blur-sm"
// //                 variants={itemVariants}
// //                 whileHover={{ y: -10, scale: 1.05, transition: { duration: 0.3 } }}
// //               >
// //                 <div className="mb-6">
// //                   <value.icon size={48} className="text-red-500 mx-auto" />
// //                 </div>
// //                 <h3 className="text-2xl font-bold mb-4 text-white">{value.title}</h3>
// //                 <p className="text-gray-300 leading-relaxed">{value.description}</p>
// //               </motion.div>
// //             ))}
// //           </motion.div>
// //         </div>
// //       </section>

// //       {/* Philosophy Section */}
// //       <motion.section
// //         className="py-24 bg-black relative"
// //         initial="hidden"
// //         whileInView="show"
// //         viewport={{ once: true, margin: "-100px" }}
// //         variants={containerVariants}
// //       >
// //         <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
// //           <motion.h2
// //             className="text-4xl md:text-5xl font-extrabold leading-snug text-white mb-8"
// //             variants={itemVariants}
// //           >
// //             Our <span className="text-red-500">Philosophy</span>
// //           </motion.h2>
// //           <motion.p
// //             className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
// //             variants={itemVariants}
// //           >
// //             We believe that true fitness extends beyond the physical. It is a harmonious balance of mind, body, and community. Our approach integrates cutting-edge training methodologies with a supportive, inclusive environment, ensuring every member feels inspired to push their boundaries. We are committed to fostering a culture of positive change, one workout at a time.
// //           </motion.p>
// //         </div>
// //       </motion.section>

// //       {/* FAQ Section */}
// //       <section className="py-24 bg-gray-900 relative">
// //         <div className="max-w-5xl mx-auto px-6 lg:px-12">
// //           <motion.h2
// //             className="text-4xl md:text-5xl font-extrabold text-center leading-snug text-white mb-16"
// //             initial={{ opacity: 0, y: 50 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             viewport={{ once: true }}
// //           >
// //             Common <span className="text-red-500">Questions</span>
// //           </motion.h2>
// //           <div className="space-y-6">
// //             {faqsData.map((faq, index) => (
// //               <motion.div
// //                 key={index}
// //                 className="bg-gray-800 p-6 md:p-8 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm"
// //                 initial={{ opacity: 0, y: 20 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 transition={{ duration: 0.6, delay: index * 0.1 }}
// //                 viewport={{ once: true }}
// //               >
// //                 <button
// //                   onClick={() => toggleFaq(index)}
// //                   className="w-full flex justify-between items-center text-left focus:outline-none"
// //                 >
// //                   <span className="text-lg md:text-xl font-semibold text-white">
// //                     {faq.question}
// //                   </span>
// //                   <motion.div
// //                     animate={{ rotate: openFaq === index ? 180 : 0 }}
// //                     transition={{ duration: 0.3 }}
// //                   >
// //                     {openFaq === index ? (
// //                       <Minus size={24} className="text-red-500" />
// //                     ) : (
// //                       <Plus size={24} className="text-red-500" />
// //                     )}
// //                   </motion.div>
// //                 </button>
// //                 <AnimatePresence initial={false}>
// //                   {openFaq === index && (
// //                     <motion.div
// //                       variants={faqVariants}
// //                       initial="closed"
// //                       animate="open"
// //                       exit="closed"
// //                       className="overflow-hidden"
// //                     >
// //                       <p className="mt-4 text-gray-300 leading-relaxed pl-6 md:pl-8">
// //                         {faq.answer}
// //                       </p>
// //                     </motion.div>
// //                   )}
// //                 </AnimatePresence>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // };

// // export default AboutPage;

// import React, { useRef, useState, useEffect } from 'react';
// import { motion, useInView, AnimatePresence } from 'framer-motion';
// import { Award, Target, Heart, Plus, Minus, Users, Zap, Clock } from 'lucide-react';
// import Image from '../assets/fit.jpg';

// const containerVariants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.2,
//       delayChildren: 0.3,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 50 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
// };

// const faqVariants = {
//   open: { opacity: 1, height: "auto" },
//   closed: { opacity: 0, height: 0 },
// };

// const faqsData = [
//   {
//     question: "What makes your fitness approach different?",
//     answer: "We combine personalized training with comprehensive lifestyle coaching, focusing on sustainable habits, nutrition guidance, and mental wellness alongside physical fitness."
//   },
//   {
//     question: "Do you offer nutrition guidance?",
//     answer: "Yes! All our programs include personalized meal planning, nutritional education, and ongoing support to help you develop healthy eating habits that complement your fitness journey."
//   },
//   {
//     question: "How does the progress tracking work?",
//     answer: "We use advanced tracking through our app that monitors workouts, nutrition, habits, and biometrics, providing real-time insights and personalized recommendations."
//   },
//   {
//     question: "Can I switch between training programs?",
//     answer: "Absolutely! You can seamlessly transition between different programs as your goals evolve, with our trainers ensuring a smooth adaptation process."
//   },
//   {
//     question: "What kind of support do you provide?",
//     answer: "We offer 24/7 support through our app, regular check-ins with dedicated trainers, community forums, and access to fitness experts for any questions or guidance."
//   }
// ];

// const AboutPage = () => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-100px" });
//   const [openFaq, setOpenFaq] = useState(null);

//   // Scroll to top when component mounts
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const toggleFaq = (index) => {
//     setOpenFaq(openFaq === index ? null : index);
//   };

//   const coreValues = [
//     {
//       icon: Target,
//       title: "Personalized Transformation",
//       description: "We believe every fitness journey is unique. Our programs are tailored to your specific goals, lifestyle, and preferences for maximum effectiveness.",
//     },
//     {
//       icon: Award,
//       title: "Expert-Led Excellence",
//       description: "Our certified fitness professionals bring years of experience and cutting-edge knowledge to guide you toward sustainable results and optimal health.",
//     },
//     {
//       icon: Heart,
//       title: "Holistic Wellness",
//       description: "We focus on complete well-being—combining physical training, nutrition, mental health, and lifestyle habits for comprehensive transformation.",
//     },
//     {
//       icon: Users,
//       title: "Supportive Community",
//       description: "Join a vibrant community of like-minded individuals who motivate, inspire, and support each other through every step of the fitness journey.",
//     },
//     {
//       icon: Zap,
//       title: "Innovative Technology",
//       description: "Leverage our advanced app and tracking systems that provide real-time insights, personalized recommendations, and seamless progress monitoring.",
//     },
//     {
//       icon: Clock,
//       title: "Sustainable Results",
//       description: "We focus on building lasting habits and lifestyles rather than quick fixes, ensuring your transformation is maintainable for years to come.",
//     },
//   ];

//   const stats = [
//     { number: "5,000+", label: "Transformations Completed" },
//     { number: "98%", label: "Client Success Rate" },
//     { number: "50+", label: "Expert Trainers" },
//     { number: "24/7", label: "Support Available" },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 text-gray-900 overflow-hidden">
//       {/* Hero Section - Fixed Image Visibility */}
//       <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
// <div 
//   className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
//   style={{ 
//     backgroundImage: `url(${Image})`,
//     height: '100vh' // Increased height
//   }}
// >
//   {/* Very light overlay */}
//   <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-blue-50/30 to-teal-50/40"></div>
// </div>
//         {/* Background decorative elements */}
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
//           <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-teal-200/20 rounded-full blur-3xl"></div>
//           <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-100/10 rounded-full blur-3xl"></div>
//         </div>

//         <motion.div
//           className="relative z-10 text-center px-6 max-w-4xl"
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1.2, delay: 0.3 }}
//         >
//           <motion.h1
//             className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 1, delay: 0.5 }}
//           >
//             Our <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Mission</span>
//           </motion.h1>
//           <motion.p
//             className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 1, delay: 0.8 }}
//           >
//             Empowering your fitness journey through personalized training, innovative technology, and unwavering support.
//           </motion.p>
//         </motion.div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-16 bg-white/80 backdrop-blur-sm border-y border-gray-200">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
//             {stats.map((stat, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 className="space-y-2"
//               >
//                 <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
//                   {stat.number.replace('+', '')}
//                   {stat.number.includes('+') && <span className="text-blue-600">+</span>}
//                   {stat.number.includes('%') && <span className="text-blue-600">%</span>}
//                 </h3>
//                 <p className="text-gray-600 text-sm md:text-base font-medium">{stat.label}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Intro Section */}
//       <motion.section
//         className="py-24 bg-gradient-to-br from-white to-blue-50 relative"
//         ref={ref}
//         variants={containerVariants}
//         initial="hidden"
//         animate={isInView ? "show" : "hidden"}
//       >
//         {/* Background decoration */}
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute top-10 right-10 w-32 h-32 bg-blue-200/20 rounded-full blur-2xl"></div>
//           <div className="absolute bottom-10 left-10 w-32 h-32 bg-teal-200/20 rounded-full blur-2xl"></div>
//         </div>

//         <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
//           <motion.h2
//             className="text-4xl md:text-5xl font-extrabold leading-snug mb-8"
//             variants={itemVariants}
//           >
//             Redefining <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Fitness Excellence</span>
//           </motion.h2>
//           <motion.p
//             className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12"
//             variants={itemVariants}
//           >
//             We started with a vision to transform the fitness industry by creating personalized, technology-driven solutions that make achieving health goals accessible and sustainable for everyone. Our approach combines expert guidance with innovative tools to deliver remarkable results.
//           </motion.p>
          
//           <motion.div
//             className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
//             variants={containerVariants}
//           >
//             <motion.div
//               className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100"
//               variants={itemVariants}
//             >
//               <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Vision</h3>
//               <p className="text-gray-600 leading-relaxed">
//                 To create a world where everyone has access to personalized fitness solutions that fit their lifestyle, goals, and preferences, making sustainable health achievable for all.
//               </p>
//             </motion.div>
            
//             <motion.div
//               className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100"
//               variants={itemVariants}
//             >
//               <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Approach</h3>
//               <p className="text-gray-600 leading-relaxed">
//                 We blend cutting-edge technology with human expertise to deliver comprehensive fitness programs that address physical training, nutrition, mental wellness, and lifestyle habits.
//               </p>
//             </motion.div>
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* Core Values Section */}
//       <section className="py-24 bg-gradient-to-br from-teal-50 to-white relative">
//         {/* Background pattern */}
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute inset-0 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:20px_20px]"></div>
//         </div>

//         <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
//           <motion.h2
//             className="text-4xl md:text-5xl font-extrabold leading-snug mb-16"
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//           >
//             Our <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">Core Values</span>
//           </motion.h2>
//           <motion.div
//             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="show"
//             viewport={{ once: true }}
//           >
//             {coreValues.map((value, index) => (
//               <motion.div
//                 key={index}
//                 className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-blue-100 hover:shadow-2xl transition-all duration-300"
//                 variants={itemVariants}
//                 whileHover={{ 
//                   y: -8, 
//                   scale: 1.02,
//                   transition: { duration: 0.3 }
//                 }}
//               >
//                 <div className="mb-6 flex justify-center">
//                   <div className="p-4 rounded-full bg-gradient-to-r from-blue-100 to-teal-100">
//                     <value.icon size={32} className="text-blue-600" />
//                   </div>
//                 </div>
//                 <h3 className="text-xl font-bold mb-4 text-gray-900">{value.title}</h3>
//                 <p className="text-gray-600 leading-relaxed text-sm">{value.description}</p>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       {/* Philosophy Section */}
//       <motion.section
//         className="py-24 bg-gradient-to-br from-white to-blue-50 relative"
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, margin: "-100px" }}
//         variants={containerVariants}
//       >
//         {/* Background elements */}
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute top-20 right-20 w-48 h-48 bg-blue-200/20 rounded-full blur-3xl"></div>
//           <div className="absolute bottom-20 left-20 w-48 h-48 bg-teal-200/20 rounded-full blur-3xl"></div>
//         </div>

//         <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center relative z-10">
//           <motion.h2
//             className="text-4xl md:text-5xl font-extrabold leading-snug mb-8"
//             variants={itemVariants}
//           >
//             Our <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Philosophy</span>
//           </motion.h2>
//           <motion.p
//             className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12"
//             variants={itemVariants}
//           >
//             We believe that true fitness is a harmonious integration of physical strength, mental resilience, and emotional well-being. Our methodology goes beyond traditional workouts to create holistic transformations.
//           </motion.p>
          
//           <motion.div
//             className="bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-xl border border-blue-100 max-w-4xl mx-auto"
//             variants={itemVariants}
//           >
//             <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">The Complete Fitness Experience</h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Zap size={24} className="text-blue-600" />
//                 </div>
//                 <h4 className="font-bold text-gray-900 mb-2">Smart Training</h4>
//                 <p className="text-gray-600 text-sm">AI-powered workouts that adapt to your progress and preferences</p>
//               </div>
              
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Heart size={24} className="text-teal-600" />
//                 </div>
//                 <h4 className="font-bold text-gray-900 mb-2">Holistic Health</h4>
//                 <p className="text-gray-600 text-sm">Comprehensive approach covering fitness, nutrition, and mental wellness</p>
//               </div>
              
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Users size={24} className="text-blue-600" />
//                 </div>
//                 <h4 className="font-bold text-gray-900 mb-2">Community Support</h4>
//                 <p className="text-gray-600 text-sm">Connect with like-minded individuals and expert trainers</p>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* FAQ Section */}
//       <section className="py-24 bg-gradient-to-br from-teal-50 to-white relative">
//         <div className="max-w-4xl mx-auto px-6 lg:px-12">
//           <motion.h2
//             className="text-4xl md:text-5xl font-extrabold text-center leading-snug mb-16"
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//           >
//             Frequently Asked <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">Questions</span>
//           </motion.h2>
//           <div className="space-y-6">
//             {faqsData.map((faq, index) => (
//               <motion.div
//                 key={index}
//                 className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300"
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//               >
//                 <button
//                   onClick={() => toggleFaq(index)}
//                   className="w-full flex justify-between items-center text-left focus:outline-none group"
//                 >
//                   <span className="text-lg md:text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
//                     {faq.question}
//                   </span>
//                   <motion.div
//                     animate={{ rotate: openFaq === index ? 180 : 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="flex-shrink-0 ml-4"
//                   >
//                     {openFaq === index ? (
//                       <Minus size={24} className="text-blue-600" />
//                     ) : (
//                       <Plus size={24} className="text-blue-600" />
//                     )}
//                   </motion.div>
//                 </button>
//                 <AnimatePresence initial={false}>
//                   {openFaq === index && (
//                     <motion.div
//                       variants={faqVariants}
//                       initial="closed"
//                       animate="open"
//                       exit="closed"
//                       className="overflow-hidden"
//                     >
//                       <p className="mt-4 text-gray-600 leading-relaxed pl-0 md:pl-0 border-t border-gray-100 pt-4">
//                         {faq.answer}
//                       </p>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
//         <div className="max-w-4xl mx-auto text-center px-6">
//           <motion.h2
//             className="text-4xl md:text-5xl font-extrabold mb-6"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//           >
//             Ready to Start Your Transformation?
//           </motion.h2>
//           <motion.p
//             className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto"
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             viewport={{ once: true }}
//           >
//             Join thousands of clients who have transformed their lives with our personalized fitness programs.
//           </motion.p>
//           <motion.button
//             className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             Begin Your Journey Today
//           </motion.button>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default AboutPage;

import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Award, Target, Heart, Plus, Minus, Users, Zap, Clock } from 'lucide-react';
import Image from '../assets/fitt.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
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
    question: "What makes your fitness approach different?",
    answer: "We combine personalized training with comprehensive lifestyle coaching, focusing on sustainable habits, nutrition guidance, and mental wellness alongside physical fitness."
  },
  {
    question: "Do you offer nutrition guidance?",
    answer: "Yes! All our programs include personalized meal planning, nutritional education, and ongoing support to help you develop healthy eating habits that complement your fitness journey."
  },
  {
    question: "How does the progress tracking work?",
    answer: "We use advanced tracking through our app that monitors workouts, nutrition, habits, and biometrics, providing real-time insights and personalized recommendations."
  },
  {
    question: "Can I switch between training programs?",
    answer: "Absolutely! You can seamlessly transition between different programs as your goals evolve, with our trainers ensuring a smooth adaptation process."
  },
  {
    question: "What kind of support do you provide?",
    answer: "We offer 24/7 support through our app, regular check-ins with dedicated trainers, community forums, and access to fitness experts for any questions or guidance."
  }
];

const AboutPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openFaq, setOpenFaq] = useState(null);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const coreValues = [
    {
      icon: Target,
      title: "Personalized Transformation",
      description: "We believe every fitness journey is unique. Our programs are tailored to your specific goals, lifestyle, and preferences for maximum effectiveness.",
    },
    {
      icon: Award,
      title: "Expert-Led Excellence",
      description: "Our certified fitness professionals bring years of experience and cutting-edge knowledge to guide you toward sustainable results and optimal health.",
    },
    {
      icon: Heart,
      title: "Holistic Wellness",
      description: "We focus on complete well-being—combining physical training, nutrition, mental health, and lifestyle habits for comprehensive transformation.",
    },
    {
      icon: Users,
      title: "Supportive Community",
      description: "Join a vibrant community of like-minded individuals who motivate, inspire, and support each other through every step of the fitness journey.",
    },
    {
      icon: Zap,
      title: "Innovative Technology",
      description: "Leverage our advanced app and tracking systems that provide real-time insights, personalized recommendations, and seamless progress monitoring.",
    },
    {
      icon: Clock,
      title: "Sustainable Results",
      description: "We focus on building lasting habits and lifestyles rather than quick fixes, ensuring your transformation is maintainable for years to come.",
    },
  ];

  const stats = [
    { number: "5,000+", label: "Transformations Completed" },
    { number: "98%", label: "Client Success Rate" },
    { number: "50+", label: "Expert Trainers" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 text-gray-900 overflow-hidden">
      {/* Hero Section with Glassmorphism Card */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${Image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Very subtle overlay */}
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
        
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-teal-200/30 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
        </div>

        {/* Glassmorphism Card */}
        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl py-16 px-12 mx-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}
        >
          {/* Card border gradient */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/10 to-teal-500/10 -m-0.5"></div>
          
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 text-white drop-shadow-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Our <span className="bg-gradient-to-r from-blue-200 to-teal-200 bg-clip-text text-transparent">Mission</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Empowering your fitness journey through personalized training, innovative technology, and unwavering support.
          </motion.p>
          
          {/* Additional decorative elements inside card */}
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-2xl"></div>
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-white/30 rounded-tl-2xl"></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-white/30 rounded-br-2xl"></div>
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-white/30 rounded-bl-2xl"></div>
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
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 right-10 w-32 h-32 bg-blue-200/20 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-teal-200/20 rounded-full blur-2xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold leading-snug mb-8"
            variants={itemVariants}
          >
            Redefining <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Fitness Excellence</span>
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12"
            variants={itemVariants}
          >
            We started with a vision to transform the fitness industry by creating personalized, technology-driven solutions that make achieving health goals accessible and sustainable for everyone. Our approach combines expert guidance with innovative tools to deliver remarkable results.
          </motion.p>
          
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
            variants={containerVariants}
          >
            <motion.div
              className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20"
              variants={itemVariants}
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To create a world where everyone has access to personalized fitness solutions that fit their lifestyle, goals, and preferences, making sustainable health achievable for all.
              </p>
            </motion.div>
            
            <motion.div
              className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20"
              variants={itemVariants}
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Approach</h3>
              <p className="text-gray-600 leading-relaxed">
                We blend cutting-edge technology with human expertise to deliver comprehensive fitness programs that address physical training, nutrition, mental wellness, and lifestyle habits.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Core Values Section */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-white relative">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:20px_20px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold leading-snug mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Our <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">Core Values</span>
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300"
                variants={itemVariants}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
                  backdropFilter: 'blur(10px)',
                }}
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

      {/* Philosophy Section */}
      <motion.section
        className="py-24 bg-gradient-to-br from-white to-blue-50 relative"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-48 h-48 bg-blue-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-teal-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center relative z-10">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold leading-snug mb-8"
            variants={itemVariants}
          >
            Our <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Philosophy</span>
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12"
            variants={itemVariants}
          >
            We believe that true fitness is a harmonious integration of physical strength, mental resilience, and emotional well-being. Our methodology goes beyond traditional workouts to create holistic transformations.
          </motion.p>
          
          <motion.div
            className="bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-xl border border-white/20 max-w-4xl mx-auto"
            variants={itemVariants}
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">The Complete Fitness Experience</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap size={24} className="text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Smart Training</h4>
                <p className="text-gray-600 text-sm">AI-powered workouts that adapt to your progress and preferences</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart size={24} className="text-teal-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Holistic Health</h4>
                <p className="text-gray-600 text-sm">Comprehensive approach covering fitness, nutrition, and mental wellness</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users size={24} className="text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Community Support</h4>
                <p className="text-gray-600 text-sm">Connect with like-minded individuals and expert trainers</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-white relative">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold text-center leading-snug mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Frequently Asked <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">Questions</span>
          </motion.h2>
          <div className="space-y-6">
            {faqsData.map((faq, index) => (
              <motion.div
                key={index}
                className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center text-left focus:outline-none group"
                >
                  <span className="text-lg md:text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 ml-4"
                  >
                    {openFaq === index ? (
                      <Minus size={24} className="text-blue-600" />
                    ) : (
                      <Plus size={24} className="text-blue-600" />
                    )}
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === index && (
                    <motion.div
                      variants={faqVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-gray-600 leading-relaxed pl-0 md:pl-0 border-t border-gray-100 pt-4">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Ready to Start Your Transformation?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Join thousands of clients who have transformed their lives with our personalized fitness programs.
          </motion.p>
          <motion.button
            className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
              backdropFilter: 'blur(10px)',
            }}
          >
            Begin Your Journey Today
          </motion.button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;