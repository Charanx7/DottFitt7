

// import React, { useRef } from 'react';
// import { motion, useInView, useScroll, useTransform } from 'framer-motion';
// import { Target, Users, Zap, Heart, Star, Footprints, Dumbbell, Shield, Sun } from 'lucide-react';

// // Make sure these images exist in your assets folder
// import HeroServiceImage from '../assets/1.jpg';
// import ServicePT from '../assets/1.jpg';
// import ServiceGroup from '../assets/1.jpg';
// import ServiceMembership from '../assets/1.jpg';
// import ServiceYoga from '../assets/1.jpg';
// import ServiceNutrition from '../assets/1.jpg';
// import ServiceSpa from '../assets/1.jpg';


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

// const servicesData = [
//   {
//     title: "Personal Training",
//     description: "One-on-one sessions tailored to your unique goals with certified expert trainers.",
//     features: ["Custom plans", "Nutrition guidance", "Progress tracking", "24/7 support"],
//     icon: Target,
//     image: ServicePT,
//     gradient: "from-red-500 to-red-700",
//   },
//   {
//     title: "Group Classes",
//     description: "High-energy, motivating group fitness classes for all levels and interests.",
//     features: ["Variety of classes", "Experienced instructors", "Community atmosphere", "Flexible scheduling"],
//     icon: Users,
//     image: ServiceGroup,
//     gradient: "from-orange-500 to-orange-700",
//   },
//   {
//     title: "Premium Membership",
//     description: "Full access to all facilities, unlimited classes, and exclusive member perks.",
//     features: ["Unlimited gym access", "All group classes", "Personal trainer sessions", "Nutrition consultation"],
//     icon: Zap,
//     image: ServiceMembership,
//     gradient: "from-yellow-500 to-yellow-700",
//   },
//   {
//     title: "Yoga & Mindfulness",
//     description: "Find your balance and inner peace with our diverse range of yoga and meditation classes.",
//     features: ["Vinyasa, Hatha, Restorative", "Experienced Zen masters", "Stress reduction", "Flexibility & strength"],
//     icon: Sun,
//     image: ServiceYoga,
//     gradient: "from-green-500 to-green-700",
//   },
//   {
//     title: "Nutritional Coaching",
//     description: "Personalized diet plans and expert advice to fuel your body for optimal performance and health.",
//     features: ["Custom meal plans", "Dietary assessments", "Supplement guidance", "Behavioral change support"],
//     icon: Heart,
//     image: ServiceNutrition,
//     gradient: "from-purple-500 to-purple-700",
//   },
//   {
//     title: "Wellness & Spa",
//     description: "Rejuvenate your body and mind with our luxury spa services, including massage and recovery.",
//     features: ["Sports massage", "Infrared sauna", "Cold plunge therapy", "Recovery zones"],
//     icon: Shield,
//     image: ServiceSpa,
//     gradient: "from-blue-500 to-blue-700",
//   },
// ];

// const ServicesPage = () => {
//   const heroRef = useRef(null);
//   const { scrollYProgress } = useScroll();
//   const yParallax = useTransform(scrollYProgress, [0, 0.5], ['0%', '20%']);

//   const sectionRef = useRef(null);
//   const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

//   const FloatingCard = ({ children, className = "", delay = 0 }) => (
//     <motion.div
//       initial={{ opacity: 0, y: 50, scale: 0.95 }}
//       animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
//       transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
//       whileHover={{ y: -15, scale: 1.02, transition: { duration: 0.4, ease: "easeOut" } }}
//       className={className}
//       style={{ willChange: "transform, opacity" }}
//     >
//       {children}
//     </motion.div>
//   );

//   return (
//     <div className="min-h-screen bg-black text-white overflow-hidden">
//       {/* Hero Section */}
//       <section ref={heroRef} className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
//         <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${HeroServiceImage})`, backgroundAttachment: 'fixed' }}>
//           {/* Subtle glowing overlay */}
//           <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-black/40 to-orange-600/10 "></div>
//           {/* Dark vignette overlay */}
//           <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/80"></div>
//         </div>
//         <motion.div
//           className="relative z-10 text-center px-6"
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1.2, delay: 0.3 }}
//           style={{ y: yParallax }}
//         >
//           <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-xl">
//             Our <span className="text-red-500">Services</span>
//           </h1>
//           <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto drop-shadow-md">
//             Unlock your full potential with our comprehensive fitness and wellness programs.
//           </p>
//         </motion.div>
//       </section>

//       {/* Services Grid Section */}
//       <motion.section
//         ref={sectionRef}
//         className="py-24 bg-black relative"
//         initial="hidden"
//         animate={isInView ? "show" : "hidden"}
//         variants={containerVariants}
//       >
//         <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
//           <motion.h2
//             className="text-4xl md:text-5xl font-extrabold leading-snug text-white mb-8"
//             variants={itemVariants}
//           >
//             Explore Our Diverse <span className="text-red-500">Offerings</span>
//           </motion.h2>
//           <motion.p
//             className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-16"
//             variants={itemVariants}
//           >
//             We provide a wide range of services designed to cater to every fitness level and personal goal.
//           </motion.p>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
//             {servicesData.map((service, index) => (
//               <FloatingCard
//                 key={index}
//                 delay={index * 0.15}
//                 className="bg-gray-800 rounded-3xl shadow-xl border border-gray-700 backdrop-blur-sm relative overflow-hidden group"
//               >
//                 {/* Image for the service */}
//                 <div className="h-56 overflow-hidden rounded-t-3xl">
//                   <img
//                     src={service.image}
//                     alt={service.title}
//                     className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out"
//                     loading="lazy"
//                   />
//                 </div>

//                 <div className="p-8">
//                   <div className="flex items-center justify-center mb-6 relative">
//                     {/* Icon with glowing background */}
//                     <motion.div
//                       className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-transparent to-orange-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full scale-75 group-hover:scale-100"
//                       initial={{ scale: 0.8 }}
//                       whileHover={{ scale: 1.1 }}
//                       transition={{ duration: 0.3 }}
//                     />
//                     <service.icon size={48} className="text-red-500 relative z-10 drop-shadow-lg" />
//                   </div>

//                   <h3 className="text-3xl font-bold mb-4 text-white">{service.title}</h3>
//                   <p className="mb-6 leading-relaxed text-gray-300 text-center">
//                     {service.description}
//                   </p>

//                   <ul className="space-y-3 text-left">
//                     {service.features.map((feature, idx) => (
//                       <li key={idx} className="flex items-center text-gray-300">
//                         <Star size={18} className="mr-3 text-red-500 flex-shrink-0" />
//                         <span>{feature}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </FloatingCard>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* Why Choose Us Section */}
//       <motion.section
//         className="py-24 bg-gray-900 relative overflow-hidden"
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, margin: "-100px" }}
//         variants={containerVariants}
//       >
//         {/* Animated background glows */}
//         <motion.div
//           className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-orange-600/15 blur-[200px]"
//           initial={{ rotate: 0 }}
//           animate={{ rotate: 360 }}
//           transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
//         />
//         <motion.div
//           className="absolute bottom-0 -left-40 w-[700px] h-[700px] rounded-full bg-red-600/10 blur-[250px]"
//           initial={{ rotate: 360 }}
//           animate={{ rotate: 0 }}
//           transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
//         />

//         <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
//           <motion.h2
//             className="text-4xl md:text-5xl font-extrabold leading-snug text-white mb-8"
//             variants={itemVariants}
//           >
//             Why Choose <span className="text-red-500">FFL Gym</span>?
//           </motion.h2>
//           <motion.p
//             className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-16"
//             variants={itemVariants}
//           >
//             We're more than just a gym; we're a partner in your wellness journey.
//           </motion.p>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//             {[
//               {
//                 icon: Dumbbell,
//                 title: "Expert Trainers",
//                 description: "Learn from the best. Our certified professionals are dedicated to your success.",
//               },
//               {
//                 icon: Footprints, // Corrected icon name
//                 title: "State-of-the-Art Equipment",
//                 description: "Access the latest and most effective fitness technology for superior workouts.",
//               },
//               {
//                 icon: Users,
//                 title: "Supportive Community",
//                 description: "Join a thriving environment where members inspire and uplift each other.",
//               },
//             ].map((reason, index) => (
//               <motion.div
//                 key={index}
//                 className="bg-gray-800 p-10 rounded-3xl shadow-xl border border-gray-700 backdrop-blur-sm relative group"
//                 variants={itemVariants}
//                 initial="hidden"
//                 whileInView="show"
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
//                 whileHover={{ y: -10, scale: 1.05, transition: { duration: 0.3 } }}
//               >
//                 <div className="mb-6 relative z-10">
//                   <reason.icon size={48} className="text-red-500 mx-auto" />
//                 </div>
//                 <h3 className="text-2xl font-bold mb-4 text-white relative z-10">{reason.title}</h3>
//                 <p className="text-gray-300 leading-relaxed relative z-10">{reason.description}</p>
//                 {/* Subtle gradient overlay on hover */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 via-red-600/5 to-red-700/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>
//     </div>
//   );
// };

// export default ServicesPage;

import React, { useRef, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Target, Users, Zap, Heart, Star, Footprints, Dumbbell, Shield, Sun, Award, Clock } from 'lucide-react';

// Make sure these images exist in your assets folder
import HeroServiceImage from '../assets/1.jpg';
import ServicePT from '../assets/fit1.jpg';
import ServiceGroup from '../assets/fit2.jpg';
import ServiceMembership from '../assets/fit3.jpg';
import ServiceYoga from '../assets/fit4.jpg';
import ServiceNutrition from '../assets/fit.jpg';
import ServiceSpa from '../assets/101.jpg';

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

const servicesData = [
  {
    title: "Personal Training",
    description: "One-on-one sessions tailored to your unique goals with certified expert trainers.",
    features: ["Custom plans", "Nutrition guidance", "Progress tracking", "24/7 support"],
    icon: Target,
    image: ServicePT,
    gradient: "from-blue-500 to-teal-500",
  },
  {
    title: "Group Classes",
    description: "High-energy, motivating group fitness classes for all levels and interests.",
    features: ["Variety of classes", "Experienced instructors", "Community atmosphere", "Flexible scheduling"],
    icon: Users,
    image: ServiceGroup,
    gradient: "from-teal-500 to-blue-500",
  },
  {
    title: "Virtual Training",
    description: "Live virtual sessions with expert guidance from the comfort of your home.",
    features: ["Live sessions", "App integration", "Real-time feedback", "Flexible timing"],
    icon: Zap,
    image: ServiceMembership,
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    title: "Couple Training",
    description: "Transform together with partner fitness sessions designed for two.",
    features: ["Partner workouts", "Shared goals", "Motivational support", "Progress sync"],
    icon: Heart,
    image: ServiceYoga,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Nutritional Coaching",
    description: "Personalized diet plans and expert advice to fuel your body for optimal performance.",
    features: ["Custom meal plans", "Dietary assessments", "Supplement guidance", "Weekly check-ins"],
    icon: Sun,
    image: ServiceNutrition,
    gradient: "from-green-500 to-teal-500",
  },
  {
    title: "Progress Monitoring",
    description: "Comprehensive tracking and analytics to monitor your fitness journey.",
    features: ["Real-time analytics", "Habit tracking", "Goal setting", "Performance insights"],
    icon: Shield,
    image: ServiceSpa,
    gradient: "from-orange-500 to-red-500",
  },
];

const ServicesPage = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 0.5], ['0%', '20%']);

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  

  const FloatingCard = ({ children, className = "", delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
      transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -15, scale: 1.02, transition: { duration: 0.4, ease: "easeOut" } }}
      className={className}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );

    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

  

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 text-gray-900 overflow-hidden">
      {/* Hero Section with Glassmorphism */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${HeroServiceImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Very subtle overlay */}
          <div className="absolute inset-0 bg-black/5"></div>
        </div>
        
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-teal-200/30 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
        </div>

        {/* Glassmorphism Card */}
        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl backdrop-blur-3xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl py-16 px-12 mx-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.25)',
            backdropFilter: 'blur(25px)',
            WebkitBackdropFilter: 'blur(25px)',
          }}
        >
          {/* Subtle card border gradient */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/5 to-teal-500/5 -m-0.5"></div>
          
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 text-white drop-shadow-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Our <span className="bg-gradient-to-r from-blue-200 to-teal-200 bg-clip-text text-transparent">Services</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-white/95 max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Unlock your full potential with our comprehensive fitness and wellness programs.
          </motion.p>
          
          {/* Subtle corner decorations */}
          <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-white/20 rounded-tr-xl"></div>
          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-white/20 rounded-tl-xl"></div>
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-white/20 rounded-br-xl"></div>
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-white/20 rounded-bl-xl"></div>
        </motion.div>
      </section>

      {/* Services Grid Section */}
      <motion.section
        ref={sectionRef}
        className="py-24 bg-gradient-to-br from-white to-blue-50 relative"
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        variants={containerVariants}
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
            Explore Our <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Training Programs</span>
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-16"
            variants={itemVariants}
          >
            We provide a wide range of services designed to cater to every fitness level and personal goal.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <FloatingCard
                key={index}
                delay={index * 0.15}
                className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl shadow-xl relative overflow-hidden group hover:shadow-2xl transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)',
                  backdropFilter: 'blur(15px)',
                }}
              >
                {/* Image for the service */}
                <div className="h-48 overflow-hidden rounded-t-3xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out"
                    loading="lazy"
                  />
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-center mb-6 relative">
                    {/* Icon with glowing background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-teal-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full scale-75 group-hover:scale-100"
                      initial={{ scale: 0.8 }}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <service.icon size={48} className="text-blue-600 relative z-10 drop-shadow-lg" />
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{service.title}</h3>
                  <p className="mb-6 leading-relaxed text-gray-700 text-center">
                    {service.description}
                  </p>

                  <ul className="space-y-3 text-left">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <Star size={18} className="mr-3 text-blue-600 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Why Choose Us Section */}
      <motion.section
        className="py-24 bg-gradient-to-br from-teal-50 to-white relative overflow-hidden"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:20px_20px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold leading-snug mb-8"
            variants={itemVariants}
          >
            Why Choose <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">Our Programs</span>?
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-16"
            variants={itemVariants}
          >
            We're more than just fitness training; we're your partner in achieving sustainable wellness.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Expert Trainers",
                description: "Learn from certified professionals dedicated to your success and progress.",
              },
              {
                icon: Clock,
                title: "Flexible Scheduling",
                description: "Access training programs that fit your lifestyle and availability.",
              },
              {
                icon: Users,
                title: "Supportive Community",
                description: "Join a thriving environment where members inspire and uplift each other.",
              },
            ].map((reason, index) => (
              <motion.div
                key={index}
                className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 group"
                variants={itemVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                whileHover={{ y: -10, scale: 1.05, transition: { duration: 0.3 } }}
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)',
                  backdropFilter: 'blur(15px)',
                }}
              >
                <div className="mb-6 flex justify-center">
                  <div className="p-4 rounded-full bg-gradient-to-r from-blue-100 to-teal-100">
                    <reason.icon size={32} className="text-blue-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">{reason.title}</h3>
                <p className="text-gray-700 leading-relaxed text-sm">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

     {/* Stats Section */}
<section className="py-16 bg-gradient-to-br from-blue-50 to-teal-50 relative">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {[
        { number: "5,000+", label: "Happy Clients" },
        { number: "98%", label: "Success Rate" },
        { number: "24/7", label: "Support" },
        { number: "50+", label: "Expert Trainers" },
      ].map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="backdrop-blur-lg bg-white/60 border border-white/40 rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-300"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.5) 100%)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
            {stat.number.replace('+', '')}
            {stat.number.includes('+') && <span className="text-blue-600">+</span>}
          </h3>
          <p className="text-gray-700 text-sm md:text-base font-medium mt-3">{stat.label}</p>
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
            Ready to Transform Your Fitness?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Join thousands of clients who have achieved their fitness goals with our personalized programs.
          </motion.p>
          <motion.button
            className="backdrop-blur-lg bg-white/25 border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)',
              backdropFilter: 'blur(15px)',
            }}
          >
            Start Your Journey Today
          </motion.button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;