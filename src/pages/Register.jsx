// import React, { useState, useEffect } from 'react';
// import emailjs from '@emailjs/browser';
// import { 
//   User, Heart, Activity, Target, Clock, Dumbbell,
//   ChevronRight, ChevronLeft, CheckCircle, AlertCircle,
//   Bed, Wine, Flame, Award, Phone, Mail, Sparkles, Scale,
//   Calculator, TrendingUp, Edit3
// } from 'lucide-react';

// const InputField = ({ label, type = "text", value, onChange, placeholder, icon: Icon, required = true, name }) => (
//   <div className="space-y-2">
//     <label className="flex items-center text-sm font-semibold text-gray-700">
//       {Icon && <Icon className="w-4 h-4 mr-2 text-blue-600" />}
//       {label} {required && <span className="text-rose-500">*</span>}
//     </label>
//     <div className="relative group">
//       <input
//         type={type}
//         value={value}
//         name={name}
//         onChange={onChange}
//         placeholder={placeholder}
//         className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-white to-blue-50/50 border-2 border-blue-200 rounded-xl 
//                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500
//                   transition-all duration-300 group-hover:border-blue-400 group-hover:from-blue-50/30 group-hover:to-cyan-50/30
//                   shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 text-sm sm:text-base"
//         required={required}
//       />
//     </div>
//   </div>
// );

// const TextAreaField = ({ label, value, onChange, placeholder, rows = 4, required = true, name, disabled = false }) => (
//   <div className="space-y-2">
//     <label className="flex items-center text-sm font-semibold text-gray-700">
//       {label} {required && <span className="text-rose-500">*</span>}
//     </label>
//     <textarea
//       value={value}
//       name={name}
//       onChange={onChange}
//       placeholder={placeholder}
//       rows={rows}
//       disabled={disabled}
//       className={`w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-white to-purple-50/50 border-2 rounded-xl 
//                 focus:ring-2 focus:ring-purple-500 focus:border-purple-500
//                 transition-all duration-300 hover:border-purple-400 hover:from-purple-50/30 hover:to-pink-50/30
//                 shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 resize-none text-sm sm:text-base
//                 ${disabled ? 'opacity-50 cursor-not-allowed border-gray-200' : 'border-purple-200'}`}
//       required={required && !disabled}
//     />
//   </div>
// );

// const SelectField = ({ label, value, onChange, options, placeholder, icon: Icon, required = true, name }) => (
//   <div className="space-y-2">
//     <label className="flex items-center text-sm font-semibold text-gray-700">
//       {Icon && <Icon className="w-4 h-4 mr-2 text-blue-600" />}
//       {label} {required && <span className="text-rose-500">*</span>}
//     </label>
//     <select
//       value={value}
//       name={name}
//       onChange={onChange}
//       className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-white to-emerald-50/50 border-2 border-emerald-200 rounded-xl 
//                 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
//                 transition-all duration-300 hover:border-emerald-400 hover:from-emerald-50/30 hover:to-teal-50/30
//                 shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 text-sm sm:text-base"
//       required={required}
//     >
//       <option value="">{placeholder}</option>
//       {options.map((option, index) => (
//         <option key={index} value={option}>
//           {option}
//         </option>
//       ))}
//     </select>
//   </div>
// );

// const YesNoField = ({ label, value, onChange, placeholder, icon: Icon, required = true, name }) => (
//   <div className="space-y-2">
//     <label className="flex items-center text-sm font-semibold text-gray-700">
//       {Icon && <Icon className="w-4 h-4 mr-2 text-blue-600" />}
//       {label} {required && <span className="text-rose-500">*</span>}
//     </label>
//     <select
//       value={value}
//       name={name}
//       onChange={onChange}
//       className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-white to-emerald-50/50 border-2 border-emerald-200 rounded-xl 
//                 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
//                 transition-all duration-300 hover:border-emerald-400 hover:from-emerald-50/30 hover:to-teal-50/30
//                 shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 text-sm sm:text-base"
//       required={required}
//     >
//       <option value="">{placeholder}</option>
//       <option value="No">No</option>
//       <option value="Yes">Yes</option>
//     </select>
//   </div>
// );

// const GoalCheckbox = ({ goal, selected, onChange }) => (
//   <label className="flex items-center space-x-3 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl hover:from-amber-100 hover:to-orange-100 cursor-pointer transition-all duration-200 border-2 border-amber-200 hover:border-amber-300 shadow-sm hover:shadow-md">
//     <input
//       type="checkbox"
//       checked={selected}
//       onChange={() => onChange(goal)}
//       className="w-5 h-5 text-amber-600 bg-white border-2 border-amber-300 rounded focus:ring-amber-500 focus:ring-2"
//     />
//     <span className="text-gray-700 font-medium text-sm sm:text-base">{goal}</span>
//   </label>
// );

// const ProgressDot = ({ index, completed, current, title }) => (
//   <div className="flex flex-col items-center">
//     <div className={`flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all duration-500 shadow-lg ${
//       completed ? 'bg-gradient-to-br from-green-400 to-emerald-500 scale-110 shadow-green-200' :
//       current ? 'bg-gradient-to-br from-blue-500 to-cyan-500 scale-110 shadow-blue-200' :
//       'bg-white border-2 border-gray-300'
//     }`}>
//       {completed ? (
//         <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
//       ) : (
//         <span className={`font-bold text-base sm:text-lg ${current ? 'text-white' : 'text-gray-500'}`}>
//           {index + 1}
//         </span>
//       )}
//     </div>
//     <span className="text-xs mt-2 text-gray-600 font-medium text-center max-w-16 sm:max-w-20 hidden xs:block">
//       {title.split(' ')[0]}
//     </span>
//   </div>
// );

// const ProgressConnector = ({ completed }) => (
//   <div className={`w-12 sm:w-16 md:w-20 h-1.5 mx-2 mt-5 sm:mt-6 transition-all duration-500 rounded-full ${
//     completed ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gray-200'
//   }`} />
// );

// const activityLevels = [
//   "Sedentary (desk job, minimal physical activity)",
//   "Lightly active (light exercise 1-3 days/week)",
//   "Moderately active (regular walking/standing, some exercise)",
//   "Very active (hard exercise 4-5 days/week)",
//   "Extremely active (hard exercise daily)"
// ];

// const fitnessGoals = [
//   "Weight loss",
//   "Muscle gain",
//   "Improve stamina/endurance",
//   "Increase strength",
//   "Improve flexibility/mobility",
//   "General health & wellness",
//   "Sports-specific performance"
// ];

// const timelines = [
//   "1-3 months",
//   "3-6 months",
//   "6-12 months",
//   "More than 1 year"
// ];

// const sections = [
//   { title: "Personal Information", subtitle: "Basic details about yourself", icon: User, color: "from-blue-500 to-cyan-500" },
//   { title: "Medical History", subtitle: "Your health background", icon: Heart, color: "from-red-500 to-pink-500" },
//   { title: "Lifestyle", subtitle: "Daily habits and routine", icon: Activity, color: "from-green-500 to-emerald-500" },
//   { title: "Current Activity", subtitle: "Your exercise routine", icon: Clock, color: "from-purple-500 to-indigo-500" },
//   { title: "Fitness Goals", subtitle: "What you want to achieve", icon: Target, color: "from-orange-500 to-amber-500" }
// ];

// // ... (all the component definitions remain exactly the same)

// const FitnessAssessmentForm = () => {
//   const [currentSection, setCurrentSection] = useState(0);
//   const [manualBMIMode, setManualBMIMode] = useState(false);
//   const [manualBMRMode, setManualBMRMode] = useState(false);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     age: '',
//     gender: '',
//     height: '',
//     weight: '',
//     fatPercentage: '',
//     bmi: '',
//     bmr: '',
//     occupation: '',
//     email: '',
//     contactNumber: '',
    
//     // Medical History Section - Yes/No fields
//     hasMedicalConditions: '',
//     medicalConditions: '',
//     hasMedications: '',
//     medications: '',
//     hasInjuries: '',
//     injuries: '',
//     hasJointPain: '',
//     jointPain: '',
//     hasDoctorAdvice: '',
//     doctorAdvice: '',
    
//     sleepHours: '',
//     smoking: '',
//     alcohol: '',
//     alcoholFrequency: '',
//     activityLevel: '',
//     currentlyExercising: '',
//     goals: [],
//     timeline: ''
//   });

//   // Calculate BMI whenever height or weight changes (if not in manual mode)
//   useEffect(() => {
//     if (!manualBMIMode && formData.height && formData.weight) {
//       const calculatedBMI = calculateBMI(formData.height, formData.weight);
//       if (calculatedBMI !== null && calculatedBMI !== formData.bmi) {
//         setFormData(prev => ({ ...prev, bmi: calculatedBMI }));
//       }
//     }
//   }, [formData.height, formData.weight, manualBMIMode]);

//   // Calculate BMR whenever age, gender, height, or weight changes (if not in manual mode)
//   useEffect(() => {
//     if (!manualBMRMode && formData.age && formData.gender && formData.height && formData.weight) {
//       const calculatedBMR = calculateBMR(formData.age, formData.gender, formData.height, formData.weight);
//       if (calculatedBMR !== null && calculatedBMR !== formData.bmr) {
//         setFormData(prev => ({ ...prev, bmr: calculatedBMR }));
//       }
//     }
//   }, [formData.age, formData.gender, formData.height, formData.weight, manualBMRMode]);

//   // SIMPLIFIED BMI CALCULATION - WORKS WITH ANY INPUT FORMAT
//   const calculateBMI = (height, weight) => {
//     console.log('Calculating BMI with:', { height, weight });
    
//     if (!height || !weight) return null;

//     let heightInMeters = 0;
//     let weightInKg = 0;

//     // Parse height - handle multiple formats
//     if (height.includes('cm')) {
//       // Height in cm
//       const cmMatch = height.match(/(\d+(?:\.\d+)?)\s*cm/i);
//       if (cmMatch) heightInMeters = parseFloat(cmMatch[1]) / 100;
//     } else if (height.includes("'") || height.includes('ft') || height.includes('"')) {
//       // Height in feet/inches
//       const feetMatch = height.match(/(\d+)(?:\s*ft|\s*'|\s*feet)?\s*(\d+)?\s*(?:in|"|inches)?/i);
//       if (feetMatch) {
//         const feet = parseFloat(feetMatch[1]) || 0;
//         const inches = parseFloat(feetMatch[2]) || 0;
//         heightInMeters = (feet * 12 + inches) * 0.0254;
//       }
//     } else {
//       // Try to parse as pure number (assume cm if > 100, meters if < 3)
//       const numMatch = height.match(/(\d+(?:\.\d+)?)/);
//       if (numMatch) {
//         const num = parseFloat(numMatch[1]);
//         heightInMeters = num > 100 ? num / 100 : num; // If > 100 assume cm, else meters
//       }
//     }

//     // Parse weight - handle multiple formats
//     if (weight.includes('kg')) {
//       // Weight in kg
//       const kgMatch = weight.match(/(\d+(?:\.\d+)?)\s*kg/i);
//       if (kgMatch) weightInKg = parseFloat(kgMatch[1]);
//     } else if (weight.includes('lb') || weight.includes('lbs')) {
//       // Weight in lbs
//       const lbMatch = weight.match(/(\d+(?:\.\d+)?)\s*(?:lb|lbs|pounds?)/i);
//       if (lbMatch) weightInKg = parseFloat(lbMatch[1]) * 0.453592;
//     } else {
//       // Try to parse as pure number (assume kg if > 50, lbs if < 500)
//       const numMatch = weight.match(/(\d+(?:\.\d+)?)/);
//       if (numMatch) {
//         const num = parseFloat(numMatch[1]);
//         weightInKg = num > 500 ? num : (num > 50 ? num : num * 0.453592); // Smart guess
//       }
//     }

//     console.log('Parsed values:', { heightInMeters, weightInKg });

//     if (heightInMeters > 0 && weightInKg > 0) {
//       const bmi = (weightInKg / (heightInMeters * heightInMeters)).toFixed(1);
//       console.log('Calculated BMI:', bmi);
//       return bmi;
//     }
    
//     return null;
//   };

//   // SIMPLIFIED BMR CALCULATION
//   const calculateBMR = (age, gender, height, weight) => {
//     console.log('Calculating BMR with:', { age, gender, height, weight });
    
//     if (!age || !gender || !height || !weight) return null;

//     const ageNum = parseInt(age);
//     let heightInCm = 0;
//     let weightInKg = 0;

//     // Parse height to cm
//     if (height.includes('cm')) {
//       const cmMatch = height.match(/(\d+(?:\.\d+)?)\s*cm/i);
//       if (cmMatch) heightInCm = parseFloat(cmMatch[1]);
//     } else if (height.includes("'") || height.includes('ft') || height.includes('"')) {
//       const feetMatch = height.match(/(\d+)(?:\s*ft|\s*'|\s*feet)?\s*(\d+)?\s*(?:in|"|inches)?/i);
//       if (feetMatch) {
//         const feet = parseFloat(feetMatch[1]) || 0;
//         const inches = parseFloat(feetMatch[2]) || 0;
//         heightInCm = (feet * 12 + inches) * 2.54;
//       }
//     } else {
//       const numMatch = height.match(/(\d+(?:\.\d+)?)/);
//       if (numMatch) {
//         const num = parseFloat(numMatch[1]);
//         heightInCm = num > 100 ? num : num * 100; // If > 100 assume cm, else meters
//       }
//     }

//     // Parse weight to kg
//     if (weight.includes('kg')) {
//       const kgMatch = weight.match(/(\d+(?:\.\d+)?)\s*kg/i);
//       if (kgMatch) weightInKg = parseFloat(kgMatch[1]);
//     } else if (weight.includes('lb') || weight.includes('lbs')) {
//       const lbMatch = weight.match(/(\d+(?:\.\d+)?)\s*(?:lb|lbs|pounds?)/i);
//       if (lbMatch) weightInKg = parseFloat(lbMatch[1]) * 0.453592;
//     } else {
//       const numMatch = weight.match(/(\d+(?:\.\d+)?)/);
//       if (numMatch) {
//         const num = parseFloat(numMatch[1]);
//         weightInKg = num > 500 ? num : (num > 50 ? num : num * 0.453592);
//       }
//     }

//     console.log('BMR Parsed values:', { heightInCm, weightInKg, ageNum, gender });

//     if (heightInCm > 0 && weightInKg > 0 && ageNum > 0) {
//       let bmr;
//       if (gender.toLowerCase() === 'male') {
//         bmr = 88.362 + (13.397 * weightInKg) + (4.799 * heightInCm) - (5.677 * ageNum);
//       } else {
//         bmr = 447.593 + (9.247 * weightInKg) + (3.098 * heightInCm) - (4.330 * ageNum);
//       }
//       const roundedBMR = Math.round(bmr);
//       console.log('Calculated BMR:', roundedBMR);
//       return roundedBMR;
//     }
    
//     return null;
//   };

//   const getBMICategory = (bmi) => {
//     if (!bmi) return '';
//     const bmiValue = parseFloat(bmi);
//     if (bmiValue < 18.5) return 'Underweight';
//     if (bmiValue < 25) return 'Normal weight';
//     if (bmiValue < 30) return 'Overweight';
//     return 'Obese';
//   };

//   const handleInputChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
    
//     // Reset text area when "No" is selected
//     if (field === 'hasMedicalConditions' && value === 'No') {
//       setFormData(prev => ({ ...prev, medicalConditions: '' }));
//     }
//     if (field === 'hasMedications' && value === 'No') {
//       setFormData(prev => ({ ...prev, medications: '' }));
//     }
//     if (field === 'hasInjuries' && value === 'No') {
//       setFormData(prev => ({ ...prev, injuries: '' }));
//     }
//     if (field === 'hasJointPain' && value === 'No') {
//       setFormData(prev => ({ ...prev, jointPain: '' }));
//     }
//     if (field === 'hasDoctorAdvice' && value === 'No') {
//       setFormData(prev => ({ ...prev, doctorAdvice: '' }));
//     }

//     // Force recalculation for BMI/BMR when relevant fields change
//     if ((field === 'height' || field === 'weight') && !manualBMIMode) {
//       setTimeout(() => {
//         const calculatedBMI = calculateBMI(
//           field === 'height' ? value : formData.height,
//           field === 'weight' ? value : formData.weight
//         );
//         if (calculatedBMI !== null) {
//           setFormData(prev => ({ ...prev, bmi: calculatedBMI }));
//         }
//       }, 100);
//     }

//     if ((field === 'age' || field === 'gender' || field === 'height' || field === 'weight') && !manualBMRMode) {
//       setTimeout(() => {
//         const calculatedBMR = calculateBMR(
//           field === 'age' ? value : formData.age,
//           field === 'gender' ? value : formData.gender,
//           field === 'height' ? value : formData.height,
//           field === 'weight' ? value : formData.weight
//         );
//         if (calculatedBMR !== null) {
//           setFormData(prev => ({ ...prev, bmr: calculatedBMR }));
//         }
//       }, 100);
//     }
//   };

//   const handleGoalToggle = (goal) => {
//     setFormData(prev => ({
//       ...prev,
//       goals: prev.goals.includes(goal)
//         ? prev.goals.filter(g => g !== goal)
//         : [...prev.goals, goal]
//     }));
//   };

//   const toggleManualBMIMode = () => {
//     const newManualMode = !manualBMIMode;
//     setManualBMIMode(newManualMode);
    
//     if (newManualMode) {
//       // Switching to manual mode
//       console.log('Switching to manual BMI mode');
//     } else {
//       // Switching back to auto mode, recalculate
//       console.log('Switching to auto BMI mode, recalculating...');
//       const calculatedBMI = calculateBMI(formData.height, formData.weight);
//       if (calculatedBMI !== null) {
//         setFormData(prev => ({ ...prev, bmi: calculatedBMI }));
//       } else {
//         setFormData(prev => ({ ...prev, bmi: '' }));
//       }
//     }
//   };

//   const toggleManualBMRMode = () => {
//     const newManualMode = !manualBMRMode;
//     setManualBMRMode(newManualMode);
    
//     if (newManualMode) {
//       // Switching to manual mode
//       console.log('Switching to manual BMR mode');
//     } else {
//       // Switching back to auto mode, recalculate
//       console.log('Switching to auto BMR mode, recalculating...');
//       const calculatedBMR = calculateBMR(formData.age, formData.gender, formData.height, formData.weight);
//       if (calculatedBMR !== null) {
//         setFormData(prev => ({ ...prev, bmr: calculatedBMR }));
//       } else {
//         setFormData(prev => ({ ...prev, bmr: '' }));
//       }
//     }
//   };

//   // Add a manual calculation button for testing
//   const manuallyCalculate = () => {
//     console.log('Manual calculation triggered');
    
//     if (!manualBMIMode && formData.height && formData.weight) {
//       const calculatedBMI = calculateBMI(formData.height, formData.weight);
//       console.log('Manual BMI calculation:', calculatedBMI);
//       if (calculatedBMI !== null) {
//         setFormData(prev => ({ ...prev, bmi: calculatedBMI }));
//       }
//     }
    
//     if (!manualBMRMode && formData.age && formData.gender && formData.height && formData.weight) {
//       const calculatedBMR = calculateBMR(formData.age, formData.gender, formData.height, formData.weight);
//       console.log('Manual BMR calculation:', calculatedBMR);
//       if (calculatedBMR !== null) {
//         setFormData(prev => ({ ...prev, bmr: calculatedBMR }));
//       }
//     }
//   };

//   const isCurrentSectionComplete = () => {
//     const currentSectionFields = {
//       0: ['fullName', 'age', 'gender', 'height', 'weight', 'fatPercentage', 'occupation', 'email', 'contactNumber'],
//       1: ['hasMedicalConditions', 'hasMedications', 'hasInjuries', 'hasJointPain', 'hasDoctorAdvice'],
//       2: ['sleepHours', 'smoking', 'alcohol', 'activityLevel'],
//       3: ['currentlyExercising'],
//       4: ['goals', 'timeline']
//     };
    
//     const fields = currentSectionFields[currentSection];
//     return fields.every(field => {
//       if (field === 'goals') return formData.goals.length > 0;
//       if (field === 'alcoholFrequency' && formData.alcohol === 'No') return true;
//       if (field === 'fatPercentage') return true;
//       if (field === 'bmi') return true;
//       if (field === 'bmr') return true;
      
//       // For medical history yes/no fields
//       if (field === 'hasMedicalConditions' && formData.hasMedicalConditions === 'Yes') {
//         return formData.medicalConditions && formData.medicalConditions.trim() !== '';
//       }
//       if (field === 'hasMedications' && formData.hasMedications === 'Yes') {
//         return formData.medications && formData.medications.trim() !== '';
//       }
//       if (field === 'hasInjuries' && formData.hasInjuries === 'Yes') {
//         return formData.injuries && formData.injuries.trim() !== '';
//       }
//       if (field === 'hasJointPain' && formData.hasJointPain === 'Yes') {
//         return formData.jointPain && formData.jointPain.trim() !== '';
//       }
//       if (field === 'hasDoctorAdvice' && formData.hasDoctorAdvice === 'Yes') {
//         return formData.doctorAdvice && formData.doctorAdvice.trim() !== '';
//       }
      
//       return formData[field] && formData[field].toString().trim() !== '';
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Force final calculation before submit
//     manuallyCalculate();
    
//     setTimeout(() => {
//       const emailPayload = {
//         fullName: formData.fullName,
//         age: formData.age,
//         gender: formData.gender,
//         height: formData.height,
//         weight: formData.weight,
//         fatPercentage: formData.fatPercentage || 'Not provided',
//         bmi: formData.bmi || 'Not calculated',
//         bmr: formData.bmr ? `${formData.bmr} calories/day` : 'Not calculated',
//         bmiCategory: formData.bmi ? getBMICategory(formData.bmi) : 'Not calculated',
//         occupation: formData.occupation,
//         contact: formData.email,
//         contactNumber: formData.contactNumber,
        
//         // Medical History
//         hasMedicalConditions: formData.hasMedicalConditions,
//         medicalConditions: formData.medicalConditions || 'None',
//         hasMedications: formData.hasMedications,
//         medications: formData.medications || 'None',
//         hasInjuries: formData.hasInjuries,
//         injuries: formData.injuries || 'None',
//         hasJointPain: formData.hasJointPain,
//         jointPain: formData.jointPain || 'None',
//         hasDoctorAdvice: formData.hasDoctorAdvice,
//         doctorAdvice: formData.doctorAdvice || 'None',
        
//         // Lifestyle
//         sleepHours: formData.sleepHours,
//         smoking: formData.smoking,
//         alcohol: formData.alcohol,
//         alcoholFrequency: formData.alcoholFrequency || 'Not applicable',
//         activityLevel: formData.activityLevel,
//         currentlyExercising: formData.currentlyExercising,
        
//         // Goals
//         goals: formData.goals.join(', '),
//         timeline: formData.timeline,
        
//         // Additional info
//         bmiMode: manualBMIMode ? 'Manually entered' : 'Auto-calculated',
//         bmrMode: manualBMRMode ? 'Manually entered' : 'Auto-calculated',
//         submissionDate: new Date().toLocaleDateString('en-US', {
//           weekday: 'long',
//           year: 'numeric',
//           month: 'long',
//           day: 'numeric',
//           hour: '2-digit',
//           minute: '2-digit'
//         })
//       };
      
//       console.log('Final form data before sending:', formData);
//       console.log('Email payload:', emailPayload);
      
//       emailjs.send(
//         "service_jj0yb24",
//         "template_zjyj4ug",
//         emailPayload,
//         "TOg3FSHAZlLd7OE21"
//       )
//         .then(() => {
//           alert('Fitness Assessment Submitted Successfully!');
//           setFormData({
//             fullName: '', age: '', gender: '', height: '', weight: '', fatPercentage: '', bmi: '', bmr: '', occupation: '', email: '', contactNumber: '',
//             hasMedicalConditions: '', medicalConditions: '', hasMedications: '', medications: '', 
//             hasInjuries: '', injuries: '', hasJointPain: '', jointPain: '', hasDoctorAdvice: '', doctorAdvice: '',
//             sleepHours: '', smoking: '', alcohol: '', alcoholFrequency: '', activityLevel: '',
//             currentlyExercising: '', goals: [], timeline: ''
//           });
//           setManualBMIMode(false);
//           setManualBMRMode(false);
//           setCurrentSection(0);
//         }, (error) => {
//           alert('Error sending form, please try again.');
//           console.error('EmailJS Error:', error);
//         });
//     }, 200);
//   };

//   // ... (rest of the JSX remains exactly the same, but add a debug button)



//   // ... (rest of the JSX remains exactly the same)
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 pt-24">
//       {/* Decorative Background Elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-300/40 to-cyan-300/40 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}} />
//         <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-300/40 to-pink-300/40 rounded-full blur-3xl animate-pulse" style={{animationDuration: '5s'}} />
//         <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-emerald-300/30 to-teal-300/30 rounded-full blur-3xl animate-pulse" style={{animationDuration: '6s'}} />
//       </div>

//       {/* Header */}
//       <div className="relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-r from-blue-100/50 via-transparent to-cyan-100/50" />
//         <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
//           <div className="text-center">
//             <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-cyan-500 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full mb-4 sm:mb-6 shadow-lg shadow-blue-200/50">
//               <Dumbbell className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
//               <span className="text-xs sm:text-sm font-bold text-white tracking-wide">FITNESS ASSESSMENT</span>
//               <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
//             </div>
//             <h1 className="text-3xl sm:text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-900 via-blue-800 to-cyan-700 bg-clip-text text-transparent mb-4 sm:mb-6 leading-tight">
//               Complete Your Fitness Profile
//             </h1>
//             <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4 font-medium">
//               Help us create your personalized fitness plan by completing this detailed assessment
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Progress Navigation */}
//       <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12">
//         <div className="flex justify-center items-start mb-6 sm:mb-8 overflow-x-auto pb-2">
//           <div className="flex items-center min-w-max">
//             {sections.map((section, index) => (
//               <div key={index} className="flex items-center">
//                 <ProgressDot
//                   index={index}
//                   completed={index < currentSection}
//                   current={index === currentSection}
//                   title={section.title}
//                 />
//                 {index < sections.length - 1 && (
//                   <ProgressConnector completed={index < currentSection} />
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//         <div className="text-center">
//           <div className="inline-flex items-center space-x-3 bg-white px-6 py-3 rounded-2xl shadow-lg border border-gray-200">
//             <span className="text-blue-600 font-bold text-lg sm:text-xl">{sections[currentSection].title}</span>
//           </div>
//           <div className="flex items-center justify-center space-x-2 text-gray-500 text-sm sm:text-base mt-3 font-medium">
//             <span>Step {currentSection + 1} of {sections.length}</span>
//             <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
//             <span>{sections[currentSection].subtitle}</span>
//           </div>
//         </div>
//       </div>

//       {/* Form Content */}
//       <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-12 sm:pb-20">
//         <form onSubmit={handleSubmit}>
//           <div className="bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/40 rounded-3xl sm:rounded-[2rem] border-2 border-blue-200/50 p-6 sm:p-10 md:p-12 shadow-[0_20px_80px_-15px_rgba(59,130,246,0.5),0_30px_100px_-20px_rgba(14,165,233,0.4),0_0_60px_-10px_rgba(59,130,246,0.3)] backdrop-blur-sm">
//             {/* Section 1 - Updated with manual BMI/BMR input */}
//             {currentSection === 0 && (
//               <div className="space-y-6 sm:space-y-8">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
//                   <InputField label="Full Name" value={formData.fullName} name="fullName" onChange={e => handleInputChange('fullName', e.target.value)} placeholder="Enter your full name" icon={User} />
//                   <InputField label="Age" type="number" value={formData.age} name="age" onChange={e => handleInputChange('age', e.target.value)} placeholder="Your age" />
//                   <SelectField label="Gender" value={formData.gender} name="gender" onChange={e => handleInputChange('gender', e.target.value)} options={['Male', 'Female', 'Other', 'Prefer not to say']} placeholder="Select gender" />
//                   <InputField label="Height" value={formData.height} name="height" onChange={e => handleInputChange('height', e.target.value)} placeholder="e.g., 5'8 or 172cm" />
//                   <InputField label="Weight" value={formData.weight} name="weight" onChange={e => handleInputChange('weight', e.target.value)} placeholder="e.g., 150 lbs or 68 kg" />
//                   <InputField 
//                     label="Body Fat Percentage (Optional)" 
//                     type="number" 
//                     value={formData.fatPercentage} 
//                     name="fatPercentage"
//                     onChange={e => handleInputChange('fatPercentage', e.target.value)} 
//                     placeholder="e.g., 18%" 
//                     icon={Scale}
//                     required={false}
//                   />
                  
//                   {/* BMI Input with Toggle */}
//                   <div className="space-y-3">
//                     <div className="flex items-center justify-between">
//                       <label className="flex items-center text-sm font-semibold text-gray-700">
//                         <Calculator className="w-4 h-4 mr-2 text-blue-600" />
//                         BMI {!manualBMIMode && '(Auto-calculated)'}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={toggleManualBMIMode}
//                         className="flex items-center space-x-1 px-3 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors duration-200 font-medium"
//                       >
//                         <Edit3 className="w-3 h-3" />
//                         <span>{manualBMIMode ? 'Auto' : 'Manual'}</span>
//                       </button>
//                     </div>
                    
//                     {manualBMIMode ? (
//                       <input
//                         type="number"
//                         step="0.1"
//                         value={formData.bmi}
//                         onChange={e => handleInputChange('bmi', e.target.value)}
//                         placeholder="Enter BMI manually"
//                         className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50/50 border-2 border-amber-200 rounded-xl 
//                                   focus:ring-2 focus:ring-amber-500 focus:border-amber-500
//                                   transition-all duration-300 hover:border-amber-400
//                                   shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 text-sm sm:text-base"
//                       />
//                     ) : (
//                       <div className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-green-50 to-emerald-50/50 border-2 border-green-200 rounded-xl text-gray-900 text-sm sm:text-base">
//                         {formData.bmi ? (
//                           <div className="flex justify-between items-center">
//                             <span className="font-bold text-lg">{formData.bmi}</span>
//                             <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                               getBMICategory(formData.bmi) === 'Underweight' ? 'bg-yellow-100 text-yellow-800' :
//                               getBMICategory(formData.bmi) === 'Normal weight' ? 'bg-green-100 text-green-800' :
//                               getBMICategory(formData.bmi) === 'Overweight' ? 'bg-orange-100 text-orange-800' :
//                               'bg-red-100 text-red-800'
//                             }`}>
//                               {getBMICategory(formData.bmi)}
//                             </span>
//                           </div>
//                         ) : (
//                           <span className="text-gray-400">Enter height and weight to calculate</span>
//                         )}
//                       </div>
//                     )}
//                   </div>

//                   {/* BMR Input with Toggle */}
//                   <div className="space-y-3">
//                     <div className="flex items-center justify-between">
//                       <label className="flex items-center text-sm font-semibold text-gray-700">
//                         <TrendingUp className="w-4 h-4 mr-2 text-blue-600" />
//                         BMR {!manualBMRMode && '(Auto-calculated)'}
//                       </label>
//                       <button
//                         type="button"
//                         onClick={toggleManualBMRMode}
//                         className="flex items-center space-x-1 px-3 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors duration-200 font-medium"
//                       >
//                         <Edit3 className="w-3 h-3" />
//                         <span>{manualBMRMode ? 'Auto' : 'Manual'}</span>
//                       </button>
//                     </div>
                    
//                     {manualBMRMode ? (
//                       <input
//                         type="number"
//                         value={formData.bmr}
//                         onChange={e => handleInputChange('bmr', e.target.value)}
//                         placeholder="Enter BMR manually"
//                         className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50/50 border-2 border-amber-200 rounded-xl 
//                                   focus:ring-2 focus:ring-amber-500 focus:border-amber-500
//                                   transition-all duration-300 hover:border-amber-400
//                                   shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 text-sm sm:text-base"
//                       />
//                     ) : (
//                       <div className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-purple-50 to-indigo-50/50 border-2 border-purple-200 rounded-xl text-gray-900 text-sm sm:text-base">
//                         {formData.bmr ? (
//                           <div className="flex justify-between items-center">
//                             <span className="font-bold text-lg">{formData.bmr} calories/day</span>
//                             <span className="text-xs text-gray-500">Basal Metabolic Rate</span>
//                           </div>
//                         ) : (
//                           <span className="text-gray-400">Enter details to calculate</span>
//                         )}
//                       </div>
//                     )}
//                   </div>

//                   <InputField label="Occupation" value={formData.occupation} name="occupation" onChange={e => handleInputChange('occupation', e.target.value)} placeholder="Your profession" />
//                   <InputField label="Email Address" type="email" value={formData.email} name="email" onChange={e => handleInputChange('email', e.target.value)} placeholder="your@email.com" icon={Mail} />
//                   <InputField label="Contact Number" type="tel" value={formData.contactNumber} name="contactNumber" onChange={e => handleInputChange('contactNumber', e.target.value)} placeholder="+1 (555) 000-0000" icon={Phone} />
//                 </div>
                
//                 {/* Mode Indicators */}
//                 {(manualBMIMode || manualBMRMode) && (
//                   <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4">
//                     <div className="flex items-center space-x-2 text-amber-800">
//                       <AlertCircle className="w-4 h-4" />
//                       <span className="text-sm font-medium">
//                         Manual mode active for: 
//                         {manualBMIMode && ' BMI'}
//                         {manualBMIMode && manualBMRMode && ' and '}
//                         {manualBMRMode && ' BMR'}
//                       </span>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}

//             {/* Rest of the sections remain the same */}
//             {/* Section 2 */}
//             {currentSection === 1 && (
//               <div className="space-y-6 sm:space-y-8">
//                 {/* Medical Conditions */}
//                 <div className="space-y-4">
//                   <YesNoField 
//                     label="Do you have any existing medical conditions? (e.g., diabetes, hypertension, asthma)" 
//                     value={formData.hasMedicalConditions} 
//                     name="hasMedicalConditions"
//                     onChange={e => handleInputChange('hasMedicalConditions', e.target.value)} 
//                     placeholder="Select Yes or No" 
//                   />
//                   {formData.hasMedicalConditions === 'Yes' && (
//                     <TextAreaField 
//                       label="Please describe your medical conditions" 
//                       value={formData.medicalConditions} 
//                       name="medicalConditions"
//                       onChange={e => handleInputChange('medicalConditions', e.target.value)} 
//                       placeholder="List any medical conditions in detail" 
//                       rows={3}
//                       required={true}
//                     />
//                   )}
//                 </div>

//                 {/* Medications */}
//                 <div className="space-y-4">
//                   <YesNoField 
//                     label="Are you currently taking any medications or supplements?" 
//                     value={formData.hasMedications} 
//                     name="hasMedications"
//                     onChange={e => handleInputChange('hasMedications', e.target.value)} 
//                     placeholder="Select Yes or No" 
//                   />
//                   {formData.hasMedications === 'Yes' && (
//                     <TextAreaField 
//                       label="Please list your medications and supplements" 
//                       value={formData.medications} 
//                       name="medications"
//                       onChange={e => handleInputChange('medications', e.target.value)} 
//                       placeholder="List medications/supplements with dosages if known" 
//                       rows={3}
//                       required={true}
//                     />
//                   )}
//                 </div>

//                 {/* Injuries */}
//                 <div className="space-y-4">
//                   <YesNoField 
//                     label="Have you had any injuries or surgeries in the past year?" 
//                     value={formData.hasInjuries} 
//                     name="hasInjuries"
//                     onChange={e => handleInputChange('hasInjuries', e.target.value)} 
//                     placeholder="Select Yes or No" 
//                   />
//                   {formData.hasInjuries === 'Yes' && (
//                     <TextAreaField 
//                       label="Please describe your injuries or surgeries" 
//                       value={formData.injuries} 
//                       name="injuries"
//                       onChange={e => handleInputChange('injuries', e.target.value)} 
//                       placeholder="Describe any injuries or surgeries, including recovery status" 
//                       rows={3}
//                       required={true}
//                     />
//                   )}
//                 </div>

//                 {/* Joint Pain */}
//                 <div className="space-y-4">
//                   <YesNoField 
//                     label="Do you have any joint pain or mobility issues?" 
//                     value={formData.hasJointPain} 
//                     name="hasJointPain"
//                     onChange={e => handleInputChange('hasJointPain', e.target.value)} 
//                     placeholder="Select Yes or No" 
//                   />
//                   {formData.hasJointPain === 'Yes' && (
//                     <TextAreaField 
//                       label="Please describe your joint pain or mobility issues" 
//                       value={formData.jointPain} 
//                       name="jointPain"
//                       onChange={e => handleInputChange('jointPain', e.target.value)} 
//                       placeholder="Describe any joint pain, mobility issues, and affected areas" 
//                       rows={3}
//                       required={true}
//                     />
//                   )}
//                 </div>

//                 {/* Doctor Advice */}
//                 <div className="space-y-4">
//                   <YesNoField 
//                     label="Has a doctor ever advised you not to exercise?" 
//                     value={formData.hasDoctorAdvice} 
//                     name="hasDoctorAdvice"
//                     onChange={e => handleInputChange('hasDoctorAdvice', e.target.value)} 
//                     placeholder="Select Yes or No" 
//                   />
//                   {formData.hasDoctorAdvice === 'Yes' && (
//                     <TextAreaField 
//                       label="Please describe the doctor's advice" 
//                       value={formData.doctorAdvice} 
//                       name="doctorAdvice"
//                       onChange={e => handleInputChange('doctorAdvice', e.target.value)} 
//                       placeholder="Describe any doctor's advice regarding exercise restrictions" 
//                       rows={3}
//                       required={true}
//                     />
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* Section 3 */}
//             {currentSection === 2 && (
//               <div className="space-y-6 sm:space-y-8">
//                 <SelectField label="How many hours do you sleep per night?" value={formData.sleepHours} name="sleepHours" onChange={e => handleInputChange('sleepHours', e.target.value)} options={['Less than 5 hours', '5-6 hours', '7-8 hours', 'More than 8 hours']} placeholder="Select sleep duration" icon={Bed} />
//                 <SelectField label="Do you smoke?" value={formData.smoking} name="smoking" onChange={e => handleInputChange('smoking', e.target.value)} options={['No', 'Yes - occasionally', 'Yes - regularly', 'Former smoker']} placeholder="Select smoking status" />
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
//                   <SelectField label="Do you consume alcohol?" value={formData.alcohol} name="alcohol" onChange={e => handleInputChange('alcohol', e.target.value)} options={['No', 'Yes']} placeholder="Select option" icon={Wine} />
//                   {formData.alcohol === 'Yes' && (<SelectField label="How often?" value={formData.alcoholFrequency} name="alcoholFrequency" onChange={e => handleInputChange('alcoholFrequency', e.target.value)} options={['Rarely', '1-2 times per week', '3-4 times per week', 'Daily']} placeholder="Select frequency" />)}
//                 </div>
//                 <SelectField label="Activity Level" value={formData.activityLevel} name="activityLevel" onChange={e => handleInputChange('activityLevel', e.target.value)} options={activityLevels} placeholder="Select your activity level" icon={Flame} />
//               </div>
//             )}

//             {/* Section 4 */}
//             {currentSection === 3 && (
//               <div className="space-y-6 sm:space-y-8">
//                 <TextAreaField label="Are you currently exercising?" value={formData.currentlyExercising} name="currentlyExercising" onChange={e => handleInputChange('currentlyExercising', e.target.value)} placeholder="Describe your current exercise routine, frequency, and types of activities. If not exercising, please write 'No' or 'None'." rows={5} />
//               </div>
//             )}

//             {/* Section 5 */}
//             {currentSection === 4 && (
//               <div className="space-y-6 sm:space-y-8">
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-4 sm:mb-5">
//                     What are your primary goals? (Choose all that apply) <span className="text-rose-500">*</span>
//                   </label>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
//                     {fitnessGoals.map((goal, index) => (
//                       <GoalCheckbox key={index} goal={goal} selected={formData.goals.includes(goal)} onChange={handleGoalToggle} />
//                     ))}
//                   </div>
//                 </div>
                
//                 <SelectField label="Desired timeline to reach your goals" value={formData.timeline} name="timeline" onChange={e => handleInputChange('timeline', e.target.value)} options={timelines} placeholder="Select your timeline" icon={Award} />
//               </div>
//             )}

//             {/* Navigation Buttons */}
//             <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-10 sm:mt-14 pt-8 sm:pt-10 border-t-2 border-gray-200">
//               <button 
//                 type="button" 
//                 onClick={() => setCurrentSection(prev => prev - 1)} 
//                 disabled={currentSection === 0} 
//                 className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 sm:px-8 py-3.5 rounded-xl bg-white hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 border-2 border-gray-300 hover:border-gray-400 font-semibold text-gray-700 shadow-md hover:shadow-lg order-2 sm:order-1"
//               >
//                 <ChevronLeft className="w-5 h-5" />
//                 <span>Back</span>
//               </button>

//               <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto order-1 sm:order-2">
//                 {!isCurrentSectionComplete() && (
//                   <div className="flex items-center space-x-2 text-amber-600 bg-amber-50 px-4 py-2 rounded-lg border border-amber-200">
//                     <AlertCircle className="w-4 h-4" />
//                     <span className="text-sm font-medium">Please complete all required fields</span>
//                   </div>
//                 )}
                
//                 <span className="text-sm text-gray-500 font-medium hidden sm:inline">{currentSection + 1} of {sections.length}</span>
                
//                 {currentSection === sections.length - 1 ? (
//                   <button 
//                     type="submit" 
//                     disabled={!isCurrentSectionComplete()} 
//                     className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 sm:px-10 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-xl shadow-blue-300/50 hover:shadow-2xl hover:shadow-blue-400/50 font-bold text-white"
//                   >
//                     <span>Complete Assessment</span>
//                     <CheckCircle className="w-5 h-5" />
//                   </button>
//                 ) : (
//                   <button 
//                     type="button" 
//                     onClick={() => setCurrentSection(prev => prev + 1)} 
//                     disabled={!isCurrentSectionComplete()} 
//                     className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 sm:px-10 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-xl shadow-blue-300/50 hover:shadow-2xl hover:shadow-blue-400/50 font-bold text-white"
//                   >
//                     <span>Continue</span>
//                     <ChevronRight className="w-5 h-5" />
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </form>
//       </div>

//       {/* Footer Decoration */}
//       <div className="text-center pb-8 text-gray-400 text-sm">
//         <p className="font-medium">Your journey to better health starts here 💪</p>
//       </div>
//     </div>
//   );
// };

// export default FitnessAssessmentForm;


import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { 
  User, Heart, Activity, Target, Clock, Dumbbell,
  ChevronRight, ChevronLeft, CheckCircle, AlertCircle,
  Bed, Wine, Flame, Award, Phone, Mail, Sparkles, Scale,
  Calculator, TrendingUp, Edit3
} from 'lucide-react';

const InputField = ({ label, type = "text", value, onChange, placeholder, icon: Icon, required = true, name }) => (
  <div className="space-y-2">
    <label className="flex items-center text-sm font-semibold text-gray-700">
      {Icon && <Icon className="w-4 h-4 mr-2 text-blue-600" />}
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    <div className="relative group">
      <input
        type={type}
        value={value}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-white to-blue-50/50 border-2 border-blue-200 rounded-xl 
                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  transition-all duration-300 group-hover:border-blue-400 group-hover:from-blue-50/30 group-hover:to-cyan-50/30
                  shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 text-sm sm:text-base"
        required={required}
      />
    </div>
  </div>
);

const TextAreaField = ({ label, value, onChange, placeholder, rows = 4, required = true, name, disabled = false }) => (
  <div className="space-y-2">
    <label className="flex items-center text-sm font-semibold text-gray-700">
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    <textarea
      value={value}
      name={name}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      disabled={disabled}
      className={`w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-white to-purple-50/50 border-2 rounded-xl 
                focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                transition-all duration-300 hover:border-purple-400 hover:from-purple-50/30 hover:to-pink-50/30
                shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 resize-none text-sm sm:text-base
                ${disabled ? 'opacity-50 cursor-not-allowed border-gray-200' : 'border-purple-200'}`}
      required={required && !disabled}
    />
  </div>
);

const SelectField = ({ label, value, onChange, options, placeholder, icon: Icon, required = true, name }) => (
  <div className="space-y-2">
    <label className="flex items-center text-sm font-semibold text-gray-700">
      {Icon && <Icon className="w-4 h-4 mr-2 text-blue-600" />}
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    <select
      value={value}
      name={name}
      onChange={onChange}
      className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-white to-emerald-50/50 border-2 border-emerald-200 rounded-xl 
                focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
                transition-all duration-300 hover:border-emerald-400 hover:from-emerald-50/30 hover:to-teal-50/30
                shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 text-sm sm:text-base"
      required={required}
    >
      <option value="">{placeholder}</option>
      {options.map((option, index) => (
        <option key={index} value={option}>
          {option}
        </option>
      ))}
    </select>
  </div>
);

const YesNoField = ({ label, value, onChange, placeholder, icon: Icon, required = true, name }) => (
  <div className="space-y-2">
    <label className="flex items-center text-sm font-semibold text-gray-700">
      {Icon && <Icon className="w-4 h-4 mr-2 text-blue-600" />}
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    <select
      value={value}
      name={name}
      onChange={onChange}
      className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-white to-emerald-50/50 border-2 border-emerald-200 rounded-xl 
                focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
                transition-all duration-300 hover:border-emerald-400 hover:from-emerald-50/30 hover:to-teal-50/30
                shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 text-sm sm:text-base"
      required={required}
    >
      <option value="">{placeholder}</option>
      <option value="No">No</option>
      <option value="Yes">Yes</option>
    </select>
  </div>
);

const GoalCheckbox = ({ goal, selected, onChange }) => (
  <label className="flex items-center space-x-3 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl hover:from-amber-100 hover:to-orange-100 cursor-pointer transition-all duration-200 border-2 border-amber-200 hover:border-amber-300 shadow-sm hover:shadow-md">
    <input
      type="checkbox"
      checked={selected}
      onChange={() => onChange(goal)}
      className="w-5 h-5 text-amber-600 bg-white border-2 border-amber-300 rounded focus:ring-amber-500 focus:ring-2"
    />
    <span className="text-gray-700 font-medium text-sm sm:text-base">{goal}</span>
  </label>
);

const ProgressDot = ({ index, completed, current, title }) => (
  <div className="flex flex-col items-center">
    <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full transition-all duration-500 shadow-lg ${
      completed ? 'bg-gradient-to-br from-green-400 to-emerald-500 scale-110 shadow-green-200' :
      current ? 'bg-gradient-to-br from-blue-500 to-cyan-500 scale-110 shadow-blue-200' :
      'bg-white border-2 border-gray-300'
    }`}>
      {completed ? (
        <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
      ) : (
        <span className={`font-bold text-sm sm:text-base md:text-lg ${current ? 'text-white' : 'text-gray-500'}`}>
          {index + 1}
        </span>
      )}
    </div>
    <span className="text-xs mt-1 sm:mt-2 text-gray-600 font-medium text-center max-w-12 sm:max-w-16 md:max-w-20 leading-tight hidden xs:inline">
      {title.split(' ')[0]}
    </span>
  </div>
);

const ProgressConnector = ({ completed }) => (
  <div className={`w-6 sm:w-10 md:w-14 lg:w-20 h-1.5 mx-1 sm:mx-2 mt-4 sm:mt-5 md:mt-6 transition-all duration-500 rounded-full ${
    completed ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gray-200'
  }`} />
);

const activityLevels = [
  "Sedentary (desk job, minimal physical activity)",
  "Lightly active (light exercise 1-3 days/week)",
  "Moderately active (regular walking/standing, some exercise)",
  "Very active (hard exercise 4-5 days/week)",
  "Extremely active (hard exercise daily)"
];

const fitnessGoals = [
  "Weight loss",
  "Muscle gain",
  "Improve stamina/endurance",
  "Increase strength",
  "Improve flexibility/mobility",
  "General health & wellness",
  "Sports-specific performance"
];

const timelines = [
  "1-3 months",
  "3-6 months",
  "6-12 months",
  "More than 1 year"
];

const sections = [
  { title: "Personal Information", subtitle: "Basic details about yourself", icon: User, color: "from-blue-500 to-cyan-500" },
  { title: "Medical History", subtitle: "Your health background", icon: Heart, color: "from-red-500 to-pink-500" },
  { title: "Lifestyle", subtitle: "Daily habits and routine", icon: Activity, color: "from-green-500 to-emerald-500" },
  { title: "Current Activity", subtitle: "Your exercise routine", icon: Clock, color: "from-purple-500 to-indigo-500" },
  { title: "Fitness Goals", subtitle: "What you want to achieve", icon: Target, color: "from-orange-500 to-amber-500" }
];

const FitnessAssessmentForm = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [manualBMIMode, setManualBMIMode] = useState(false);
  const [manualBMRMode, setManualBMRMode] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    fatPercentage: '',
    bmi: '',
    bmr: '',
    occupation: '',
    email: '',
    contactNumber: '',
    
    // Medical History Section - Yes/No fields
    hasMedicalConditions: '',
    medicalConditions: '',
    hasMedications: '',
    medications: '',
    hasInjuries: '',
    injuries: '',
    hasJointPain: '',
    jointPain: '',
    hasDoctorAdvice: '',
    doctorAdvice: '',
    
    sleepHours: '',
    smoking: '',
    alcohol: '',
    alcoholFrequency: '',
    activityLevel: '',
    currentlyExercising: '',
    goals: [],
    timeline: ''
  });

  // Calculate BMI whenever height or weight changes (if not in manual mode)
  useEffect(() => {
    if (!manualBMIMode && formData.height && formData.weight) {
      const calculatedBMI = calculateBMI(formData.height, formData.weight);
      if (calculatedBMI !== null && calculatedBMI !== formData.bmi) {
        setFormData(prev => ({ ...prev, bmi: calculatedBMI }));
      }
    }
  }, [formData.height, formData.weight, manualBMIMode]);

  // Calculate BMR whenever age, gender, height, or weight changes (if not in manual mode)
  useEffect(() => {
    if (!manualBMRMode && formData.age && formData.gender && formData.height && formData.weight) {
      const calculatedBMR = calculateBMR(formData.age, formData.gender, formData.height, formData.weight);
      if (calculatedBMR !== null && calculatedBMR !== formData.bmr) {
        setFormData(prev => ({ ...prev, bmr: calculatedBMR }));
      }
    }
  }, [formData.age, formData.gender, formData.height, formData.weight, manualBMRMode]);

  // SIMPLIFIED BMI CALCULATION - WORKS WITH ANY INPUT FORMAT
  const calculateBMI = (height, weight) => {
    console.log('Calculating BMI with:', { height, weight });
    
    if (!height || !weight) return null;

    let heightInMeters = 0;
    let weightInKg = 0;

    // Parse height - handle multiple formats
    if (height.includes('cm')) {
      // Height in cm
      const cmMatch = height.match(/(\d+(?:\.\d+)?)\s*cm/i);
      if (cmMatch) heightInMeters = parseFloat(cmMatch[1]) / 100;
    } else if (height.includes("'") || height.includes('ft') || height.includes('"')) {
      // Height in feet/inches
      const feetMatch = height.match(/(\d+)(?:\s*ft|\s*'|\s*feet)?\s*(\d+)?\s*(?:in|"|inches)?/i);
      if (feetMatch) {
        const feet = parseFloat(feetMatch[1]) || 0;
        const inches = parseFloat(feetMatch[2]) || 0;
        heightInMeters = (feet * 12 + inches) * 0.0254;
      }
    } else {
      // Try to parse as pure number (assume cm if > 100, meters if < 3)
      const numMatch = height.match(/(\d+(?:\.\d+)?)/);
      if (numMatch) {
        const num = parseFloat(numMatch[1]);
        heightInMeters = num > 100 ? num / 100 : num; // If > 100 assume cm, else meters
      }
    }

    // Parse weight - handle multiple formats
    if (weight.includes('kg')) {
      // Weight in kg
      const kgMatch = weight.match(/(\d+(?:\.\d+)?)\s*kg/i);
      if (kgMatch) weightInKg = parseFloat(kgMatch[1]);
    } else if (weight.includes('lb') || weight.includes('lbs')) {
      // Weight in lbs
      const lbMatch = weight.match(/(\d+(?:\.\d+)?)\s*(?:lb|lbs|pounds?)/i);
      if (lbMatch) weightInKg = parseFloat(lbMatch[1]) * 0.453592;
    } else {
      // Try to parse as pure number (assume kg if > 50, lbs if < 500)
      const numMatch = weight.match(/(\d+(?:\.\d+)?)/);
      if (numMatch) {
        const num = parseFloat(numMatch[1]);
        weightInKg = num > 500 ? num : (num > 50 ? num : num * 0.453592); // Smart guess
      }
    }

    console.log('Parsed values:', { heightInMeters, weightInKg });

    if (heightInMeters > 0 && weightInKg > 0) {
      const bmi = (weightInKg / (heightInMeters * heightInMeters)).toFixed(1);
      console.log('Calculated BMI:', bmi);
      return bmi;
    }
    
    return null;
  };

  // SIMPLIFIED BMR CALCULATION
  const calculateBMR = (age, gender, height, weight) => {
    console.log('Calculating BMR with:', { age, gender, height, weight });
    
    if (!age || !gender || !height || !weight) return null;

    const ageNum = parseInt(age);
    let heightInCm = 0;
    let weightInKg = 0;

    // Parse height to cm
    if (height.includes('cm')) {
      const cmMatch = height.match(/(\d+(?:\.\d+)?)\s*cm/i);
      if (cmMatch) heightInCm = parseFloat(cmMatch[1]);
    } else if (height.includes("'") || height.includes('ft') || height.includes('"')) {
      const feetMatch = height.match(/(\d+)(?:\s*ft|\s*'|\s*feet)?\s*(\d+)?\s*(?:in|"|inches)?/i);
      if (feetMatch) {
        const feet = parseFloat(feetMatch[1]) || 0;
        const inches = parseFloat(feetMatch[2]) || 0;
        heightInCm = (feet * 12 + inches) * 2.54;
      }
    } else {
      const numMatch = height.match(/(\d+(?:\.\d+)?)/);
      if (numMatch) {
        const num = parseFloat(numMatch[1]);
        heightInCm = num > 100 ? num : num * 100; // If > 100 assume cm, else meters
      }
    }

    // Parse weight to kg
    if (weight.includes('kg')) {
      const kgMatch = weight.match(/(\d+(?:\.\d+)?)\s*kg/i);
      if (kgMatch) weightInKg = parseFloat(kgMatch[1]);
    } else if (weight.includes('lb') || weight.includes('lbs')) {
      const lbMatch = weight.match(/(\d+(?:\.\d+)?)\s*(?:lb|lbs|pounds?)/i);
      if (lbMatch) weightInKg = parseFloat(lbMatch[1]) * 0.453592;
    } else {
      const numMatch = weight.match(/(\d+(?:\.\d+)?)/);
      if (numMatch) {
        const num = parseFloat(numMatch[1]);
        weightInKg = num > 500 ? num : (num > 50 ? num : num * 0.453592);
      }
    }

    console.log('BMR Parsed values:', { heightInCm, weightInKg, ageNum, gender });

    if (heightInCm > 0 && weightInKg > 0 && ageNum > 0) {
      let bmr;
      if (gender.toLowerCase() === 'male') {
        bmr = 88.362 + (13.397 * weightInKg) + (4.799 * heightInCm) - (5.677 * ageNum);
      } else {
        bmr = 447.593 + (9.247 * weightInKg) + (3.098 * heightInCm) - (4.330 * ageNum);
      }
      const roundedBMR = Math.round(bmr);
      console.log('Calculated BMR:', roundedBMR);
      return roundedBMR;
    }
    
    return null;
  };

  const getBMICategory = (bmi) => {
    if (!bmi) return '';
    const bmiValue = parseFloat(bmi);
    if (bmiValue < 18.5) return 'Underweight';
    if (bmiValue < 25) return 'Normal weight';
    if (bmiValue < 30) return 'Overweight';
    return 'Obese';
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Reset text area when "No" is selected
    if (field === 'hasMedicalConditions' && value === 'No') {
      setFormData(prev => ({ ...prev, medicalConditions: '' }));
    }
    if (field === 'hasMedications' && value === 'No') {
      setFormData(prev => ({ ...prev, medications: '' }));
    }
    if (field === 'hasInjuries' && value === 'No') {
      setFormData(prev => ({ ...prev, injuries: '' }));
    }
    if (field === 'hasJointPain' && value === 'No') {
      setFormData(prev => ({ ...prev, jointPain: '' }));
    }
    if (field === 'hasDoctorAdvice' && value === 'No') {
      setFormData(prev => ({ ...prev, doctorAdvice: '' }));
    }

    // Force recalculation for BMI/BMR when relevant fields change
    if ((field === 'height' || field === 'weight') && !manualBMIMode) {
      setTimeout(() => {
        const calculatedBMI = calculateBMI(
          field === 'height' ? value : formData.height,
          field === 'weight' ? value : formData.weight
        );
        if (calculatedBMI !== null) {
          setFormData(prev => ({ ...prev, bmi: calculatedBMI }));
        }
      }, 100);
    }

    if ((field === 'age' || field === 'gender' || field === 'height' || field === 'weight') && !manualBMRMode) {
      setTimeout(() => {
        const calculatedBMR = calculateBMR(
          field === 'age' ? value : formData.age,
          field === 'gender' ? value : formData.gender,
          field === 'height' ? value : formData.height,
          field === 'weight' ? value : formData.weight
        );
        if (calculatedBMR !== null) {
          setFormData(prev => ({ ...prev, bmr: calculatedBMR }));
        }
      }, 100);
    }
  };

  const handleGoalToggle = (goal) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };

  const toggleManualBMIMode = () => {
    const newManualMode = !manualBMIMode;
    setManualBMIMode(newManualMode);
    
    if (newManualMode) {
      // Switching to manual mode
      console.log('Switching to manual BMI mode');
    } else {
      // Switching back to auto mode, recalculate
      console.log('Switching to auto BMI mode, recalculating...');
      const calculatedBMI = calculateBMI(formData.height, formData.weight);
      if (calculatedBMI !== null) {
        setFormData(prev => ({ ...prev, bmi: calculatedBMI }));
      } else {
        setFormData(prev => ({ ...prev, bmi: '' }));
      }
    }
  };

  const toggleManualBMRMode = () => {
    const newManualMode = !manualBMRMode;
    setManualBMRMode(newManualMode);
    
    if (newManualMode) {
      // Switching to manual mode
      console.log('Switching to manual BMR mode');
    } else {
      // Switching back to auto mode, recalculate
      console.log('Switching to auto BMR mode, recalculating...');
      const calculatedBMR = calculateBMR(formData.age, formData.gender, formData.height, formData.weight);
      if (calculatedBMR !== null) {
        setFormData(prev => ({ ...prev, bmr: calculatedBMR }));
      } else {
        setFormData(prev => ({ ...prev, bmr: '' }));
      }
    }
  };

  // Add a manual calculation button for testing
  const manuallyCalculate = () => {
    console.log('Manual calculation triggered');
    
    if (!manualBMIMode && formData.height && formData.weight) {
      const calculatedBMI = calculateBMI(formData.height, formData.weight);
      console.log('Manual BMI calculation:', calculatedBMI);
      if (calculatedBMI !== null) {
        setFormData(prev => ({ ...prev, bmi: calculatedBMI }));
      }
    }
    
    if (!manualBMRMode && formData.age && formData.gender && formData.height && formData.weight) {
      const calculatedBMR = calculateBMR(formData.age, formData.gender, formData.height, formData.weight);
      console.log('Manual BMR calculation:', calculatedBMR);
      if (calculatedBMR !== null) {
        setFormData(prev => ({ ...prev, bmr: calculatedBMR }));
      }
    }
  };

  const isCurrentSectionComplete = () => {
    const currentSectionFields = {
      0: ['fullName', 'age', 'gender', 'height', 'weight', 'fatPercentage', 'occupation', 'email', 'contactNumber'],
      1: ['hasMedicalConditions', 'hasMedications', 'hasInjuries', 'hasJointPain', 'hasDoctorAdvice'],
      2: ['sleepHours', 'smoking', 'alcohol', 'activityLevel'],
      3: ['currentlyExercising'],
      4: ['goals', 'timeline']
    };
    
    const fields = currentSectionFields[currentSection];
    return fields.every(field => {
      if (field === 'goals') return formData.goals.length > 0;
      if (field === 'alcoholFrequency' && formData.alcohol === 'No') return true;
      if (field === 'fatPercentage') return true;
      if (field === 'bmi') return true;
      if (field === 'bmr') return true;
      
      // For medical history yes/no fields
      if (field === 'hasMedicalConditions' && formData.hasMedicalConditions === 'Yes') {
        return formData.medicalConditions && formData.medicalConditions.trim() !== '';
      }
      if (field === 'hasMedications' && formData.hasMedications === 'Yes') {
        return formData.medications && formData.medications.trim() !== '';
      }
      if (field === 'hasInjuries' && formData.hasInjuries === 'Yes') {
        return formData.injuries && formData.injuries.trim() !== '';
      }
      if (field === 'hasJointPain' && formData.hasJointPain === 'Yes') {
        return formData.jointPain && formData.jointPain.trim() !== '';
      }
      if (field === 'hasDoctorAdvice' && formData.hasDoctorAdvice === 'Yes') {
        return formData.doctorAdvice && formData.doctorAdvice.trim() !== '';
      }
      
      return formData[field] && formData[field].toString().trim() !== '';
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Force final calculation before submit
    manuallyCalculate();
    
    setTimeout(() => {
      const emailPayload = {
        fullName: formData.fullName,
        age: formData.age,
        gender: formData.gender,
        height: formData.height,
        weight: formData.weight,
        fatPercentage: formData.fatPercentage || 'Not provided',
        bmi: formData.bmi || 'Not calculated',
        bmr: formData.bmr ? `${formData.bmr} calories/day` : 'Not calculated',
        bmiCategory: formData.bmi ? getBMICategory(formData.bmi) : 'Not calculated',
        occupation: formData.occupation,
        contact: formData.email,
        contactNumber: formData.contactNumber,
        
        // Medical History
        hasMedicalConditions: formData.hasMedicalConditions,
        medicalConditions: formData.medicalConditions || 'None',
        hasMedications: formData.hasMedications,
        medications: formData.medications || 'None',
        hasInjuries: formData.hasInjuries,
        injuries: formData.injuries || 'None',
        hasJointPain: formData.hasJointPain,
        jointPain: formData.jointPain || 'None',
        hasDoctorAdvice: formData.hasDoctorAdvice,
        doctorAdvice: formData.doctorAdvice || 'None',
        
        // Lifestyle
        sleepHours: formData.sleepHours,
        smoking: formData.smoking,
        alcohol: formData.alcohol,
        alcoholFrequency: formData.alcoholFrequency || 'Not applicable',
        activityLevel: formData.activityLevel,
        currentlyExercising: formData.currentlyExercising,
        
        // Goals
        goals: formData.goals.join(', '),
        timeline: formData.timeline,
        
        // Additional info
        bmiMode: manualBMIMode ? 'Manually entered' : 'Auto-calculated',
        bmrMode: manualBMRMode ? 'Manually entered' : 'Auto-calculated',
        submissionDate: new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };
      
      console.log('Final form data before sending:', formData);
      console.log('Email payload:', emailPayload);
      
      emailjs.send(
        "service_jj0yb24",
        "template_zjyj4ug",
        emailPayload,
        "TOg3FSHAZlLd7OE21"
      )
        .then(() => {
          alert('Fitness Assessment Submitted Successfully!');
          setFormData({
            fullName: '', age: '', gender: '', height: '', weight: '', fatPercentage: '', bmi: '', bmr: '', occupation: '', email: '', contactNumber: '',
            hasMedicalConditions: '', medicalConditions: '', hasMedications: '', medications: '', 
            hasInjuries: '', injuries: '', hasJointPain: '', jointPain: '', hasDoctorAdvice: '', doctorAdvice: '',
            sleepHours: '', smoking: '', alcohol: '', alcoholFrequency: '', activityLevel: '',
            currentlyExercising: '', goals: [], timeline: ''
          });
          setManualBMIMode(false);
          setManualBMRMode(false);
          setCurrentSection(0);
        }, (error) => {
          alert('Error sending form, please try again.');
          console.error('EmailJS Error:', error);
        });
    }, 200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 pt-20 sm:pt-24">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-300/40 to-cyan-300/40 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}} />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-300/40 to-pink-300/40 rounded-full blur-3xl animate-pulse" style={{animationDuration: '5s'}} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-emerald-300/30 to-teal-300/30 rounded-full blur-3xl animate-pulse" style={{animationDuration: '6s'}} />
      </div>

      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-100/50 via-transparent to-cyan-100/50" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-cyan-500 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4 md:mb-6 shadow-lg shadow-blue-200/50">
              <Dumbbell className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" />
              <span className="text-xs sm:text-sm font-bold text-white tracking-wide">FITNESS ASSESSMENT</span>
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" />
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 via-blue-800 to-cyan-700 bg-clip-text text-transparent mb-3 sm:mb-4 md:mb-6 leading-tight">
              Complete Your Fitness Profile
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4 font-medium">
              Help us create your personalized fitness plan by completing this detailed assessment
            </p>
          </div>
        </div>
      </div>

      {/* Progress Navigation */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-6 sm:mb-10 md:mb-12">
        <div className="flex justify-center items-start mb-4 sm:mb-6 md:mb-8 overflow-x-auto pb-2 -mx-2">
          <div className="flex items-center min-w-max px-2">
            {sections.map((section, index) => (
              <div key={index} className="flex items-center">
                <ProgressDot
                  index={index}
                  completed={index < currentSection}
                  current={index === currentSection}
                  title={section.title}
                />
                {index < sections.length - 1 && (
                  <ProgressConnector completed={index < currentSection} />
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="text-center">
          <div className="inline-flex items-center space-x-3 bg-white px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl shadow-lg border border-gray-200">
            <span className="text-blue-600 font-bold text-base sm:text-lg md:text-xl">{sections[currentSection].title}</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 text-gray-500 text-xs sm:text-sm md:text-base mt-2 sm:mt-3 font-medium">
            <span>Step {currentSection + 1} of {sections.length}</span>
            <div className="hidden sm:block w-1.5 h-1.5 bg-gray-400 rounded-full" />
            <span className="text-xs sm:text-sm md:text-base">{sections[currentSection].subtitle}</span>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-8 sm:pb-12 md:pb-20">
        <form onSubmit={handleSubmit}>
          <div className="bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/40 rounded-2xl sm:rounded-3xl lg:rounded-[2rem] border-2 border-blue-200/50 p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 shadow-[0_20px_80px_-15px_rgba(59,130,246,0.5),0_30px_100px_-20px_rgba(14,165,233,0.4),0_0_60px_-10px_rgba(59,130,246,0.3)] backdrop-blur-sm">
            {/* Section 1 - Updated with manual BMI/BMR input */}
            {currentSection === 0 && (
              <div className="space-y-4 sm:space-y-6 md:space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                  <InputField label="Full Name" value={formData.fullName} name="fullName" onChange={e => handleInputChange('fullName', e.target.value)} placeholder="Enter your full name" icon={User} />
                  <InputField label="Age" type="number" value={formData.age} name="age" onChange={e => handleInputChange('age', e.target.value)} placeholder="Your age" />
                  <SelectField label="Gender" value={formData.gender} name="gender" onChange={e => handleInputChange('gender', e.target.value)} options={['Male', 'Female', 'Other', 'Prefer not to say']} placeholder="Select gender" />
                  <InputField label="Height" value={formData.height} name="height" onChange={e => handleInputChange('height', e.target.value)} placeholder="e.g., 5'8 or 172cm" />
                  <InputField label="Weight" value={formData.weight} name="weight" onChange={e => handleInputChange('weight', e.target.value)} placeholder="e.g., 150 lbs or 68 kg" />
                  <InputField 
                    label="Body Fat Percentage (Optional)" 
                    type="number" 
                    value={formData.fatPercentage} 
                    name="fatPercentage"
                    onChange={e => handleInputChange('fatPercentage', e.target.value)} 
                    placeholder="e.g., 18%" 
                    icon={Scale}
                    required={false}
                  />
                  
                  {/* BMI Input with Toggle */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center text-sm font-semibold text-gray-700">
                        <Calculator className="w-4 h-4 mr-2 text-blue-600" />
                        BMI {!manualBMIMode && '(Auto-calculated)'}
                      </label>
                      <button
                        type="button"
                        onClick={toggleManualBMIMode}
                        className="flex items-center space-x-1 px-2 sm:px-3 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors duration-200 font-medium"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>{manualBMIMode ? 'Auto' : 'Manual'}</span>
                      </button>
                    </div>
                    
                    {manualBMIMode ? (
                      <input
                        type="number"
                        step="0.1"
                        value={formData.bmi}
                        onChange={e => handleInputChange('bmi', e.target.value)}
                        placeholder="Enter BMI manually"
                        className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50/50 border-2 border-amber-200 rounded-xl 
                                  focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                                  transition-all duration-300 hover:border-amber-400
                                  shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 text-sm sm:text-base"
                      />
                    ) : (
                      <div className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-green-50 to-emerald-50/50 border-2 border-green-200 rounded-xl text-gray-900 text-sm sm:text-base">
                        {formData.bmi ? (
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-base sm:text-lg">{formData.bmi}</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              getBMICategory(formData.bmi) === 'Underweight' ? 'bg-yellow-100 text-yellow-800' :
                              getBMICategory(formData.bmi) === 'Normal weight' ? 'bg-green-100 text-green-800' :
                              getBMICategory(formData.bmi) === 'Overweight' ? 'bg-orange-100 text-orange-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {getBMICategory(formData.bmi)}
                            </span>
                          </div>
                        ) : (
                          <span className="text-gray-400">Enter height and weight to calculate</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* BMR Input with Toggle */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center text-sm font-semibold text-gray-700">
                        <TrendingUp className="w-4 h-4 mr-2 text-blue-600" />
                        BMR {!manualBMRMode && '(Auto-calculated)'}
                      </label>
                      <button
                        type="button"
                        onClick={toggleManualBMRMode}
                        className="flex items-center space-x-1 px-2 sm:px-3 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors duration-200 font-medium"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>{manualBMRMode ? 'Auto' : 'Manual'}</span>
                      </button>
                    </div>
                    
                    {manualBMRMode ? (
                      <input
                        type="number"
                        value={formData.bmr}
                        onChange={e => handleInputChange('bmr', e.target.value)}
                        placeholder="Enter BMR manually"
                        className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50/50 border-2 border-amber-200 rounded-xl 
                                  focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                                  transition-all duration-300 hover:border-amber-400
                                  shadow-sm hover:shadow-md text-gray-900 placeholder-gray-400 text-sm sm:text-base"
                      />
                    ) : (
                      <div className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-purple-50 to-indigo-50/50 border-2 border-purple-200 rounded-xl text-gray-900 text-sm sm:text-base">
                        {formData.bmr ? (
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-base sm:text-lg">{formData.bmr} calories/day</span>
                            <span className="text-xs text-gray-500">Basal Metabolic Rate</span>
                          </div>
                        ) : (
                          <span className="text-gray-400">Enter details to calculate</span>
                        )}
                      </div>
                    )}
                  </div>

                  <InputField label="Occupation" value={formData.occupation} name="occupation" onChange={e => handleInputChange('occupation', e.target.value)} placeholder="Your profession" />
                  <InputField label="Email Address" type="email" value={formData.email} name="email" onChange={e => handleInputChange('email', e.target.value)} placeholder="your@email.com" icon={Mail} />
                  <InputField label="Contact Number" type="tel" value={formData.contactNumber} name="contactNumber" onChange={e => handleInputChange('contactNumber', e.target.value)} placeholder="+1 (555) 000-0000" icon={Phone} />
                </div>
                
                {/* Mode Indicators */}
                {(manualBMIMode || manualBMRMode) && (
                  <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-3 sm:p-4">
                    <div className="flex items-center space-x-2 text-amber-800">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        Manual mode active for: 
                        {manualBMIMode && ' BMI'}
                        {manualBMIMode && manualBMRMode && ' and '}
                        {manualBMRMode && ' BMR'}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Rest of the sections remain the same */}
            {/* Section 2 */}
            {currentSection === 1 && (
              <div className="space-y-4 sm:space-y-6 md:space-y-8">
                {/* Medical Conditions */}
                <div className="space-y-4">
                  <YesNoField 
                    label="Do you have any existing medical conditions? (e.g., diabetes, hypertension, asthma)" 
                    value={formData.hasMedicalConditions} 
                    name="hasMedicalConditions"
                    onChange={e => handleInputChange('hasMedicalConditions', e.target.value)} 
                    placeholder="Select Yes or No" 
                  />
                  {formData.hasMedicalConditions === 'Yes' && (
                    <TextAreaField 
                      label="Please describe your medical conditions" 
                      value={formData.medicalConditions} 
                      name="medicalConditions"
                      onChange={e => handleInputChange('medicalConditions', e.target.value)} 
                      placeholder="List any medical conditions in detail" 
                      rows={3}
                      required={true}
                    />
                  )}
                </div>

                {/* Medications */}
                <div className="space-y-4">
                  <YesNoField 
                    label="Are you currently taking any medications or supplements?" 
                    value={formData.hasMedications} 
                    name="hasMedications"
                    onChange={e => handleInputChange('hasMedications', e.target.value)} 
                    placeholder="Select Yes or No" 
                  />
                  {formData.hasMedications === 'Yes' && (
                    <TextAreaField 
                      label="Please list your medications and supplements" 
                      value={formData.medications} 
                      name="medications"
                      onChange={e => handleInputChange('medications', e.target.value)} 
                      placeholder="List medications/supplements with dosages if known" 
                      rows={3}
                      required={true}
                    />
                  )}
                </div>

                {/* Injuries */}
                <div className="space-y-4">
                  <YesNoField 
                    label="Have you had any injuries or surgeries in the past year?" 
                    value={formData.hasInjuries} 
                    name="hasInjuries"
                    onChange={e => handleInputChange('hasInjuries', e.target.value)} 
                    placeholder="Select Yes or No" 
                  />
                  {formData.hasInjuries === 'Yes' && (
                    <TextAreaField 
                      label="Please describe your injuries or surgeries" 
                      value={formData.injuries} 
                      name="injuries"
                      onChange={e => handleInputChange('injuries', e.target.value)} 
                      placeholder="Describe any injuries or surgeries, including recovery status" 
                      rows={3}
                      required={true}
                    />
                  )}
                </div>

                {/* Joint Pain */}
                <div className="space-y-4">
                  <YesNoField 
                    label="Do you have any joint pain or mobility issues?" 
                    value={formData.hasJointPain} 
                    name="hasJointPain"
                    onChange={e => handleInputChange('hasJointPain', e.target.value)} 
                    placeholder="Select Yes or No" 
                  />
                  {formData.hasJointPain === 'Yes' && (
                    <TextAreaField 
                      label="Please describe your joint pain or mobility issues" 
                      value={formData.jointPain} 
                      name="jointPain"
                      onChange={e => handleInputChange('jointPain', e.target.value)} 
                      placeholder="Describe any joint pain, mobility issues, and affected areas" 
                      rows={3}
                      required={true}
                    />
                  )}
                </div>

                {/* Doctor Advice */}
                <div className="space-y-4">
                  <YesNoField 
                    label="Has a doctor ever advised you not to exercise?" 
                    value={formData.hasDoctorAdvice} 
                    name="hasDoctorAdvice"
                    onChange={e => handleInputChange('hasDoctorAdvice', e.target.value)} 
                    placeholder="Select Yes or No" 
                  />
                  {formData.hasDoctorAdvice === 'Yes' && (
                    <TextAreaField 
                      label="Please describe the doctor's advice" 
                      value={formData.doctorAdvice} 
                      name="doctorAdvice"
                      onChange={e => handleInputChange('doctorAdvice', e.target.value)} 
                      placeholder="Describe any doctor's advice regarding exercise restrictions" 
                      rows={3}
                      required={true}
                    />
                  )}
                </div>
              </div>
            )}

            {/* Section 3 */}
            {currentSection === 2 && (
              <div className="space-y-4 sm:space-y-6 md:space-y-8">
                <SelectField label="How many hours do you sleep per night?" value={formData.sleepHours} name="sleepHours" onChange={e => handleInputChange('sleepHours', e.target.value)} options={['Less than 5 hours', '5-6 hours', '7-8 hours', 'More than 8 hours']} placeholder="Select sleep duration" icon={Bed} />
                <SelectField label="Do you smoke?" value={formData.smoking} name="smoking" onChange={e => handleInputChange('smoking', e.target.value)} options={['No', 'Yes - occasionally', 'Yes - regularly', 'Former smoker']} placeholder="Select smoking status" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                  <SelectField label="Do you consume alcohol?" value={formData.alcohol} name="alcohol" onChange={e => handleInputChange('alcohol', e.target.value)} options={['No', 'Yes']} placeholder="Select option" icon={Wine} />
                  {formData.alcohol === 'Yes' && (<SelectField label="How often?" value={formData.alcoholFrequency} name="alcoholFrequency" onChange={e => handleInputChange('alcoholFrequency', e.target.value)} options={['Rarely', '1-2 times per week', '3-4 times per week', 'Daily']} placeholder="Select frequency" />)}
                </div>
                <SelectField label="Activity Level" value={formData.activityLevel} name="activityLevel" onChange={e => handleInputChange('activityLevel', e.target.value)} options={activityLevels} placeholder="Select your activity level" icon={Flame} />
              </div>
            )}

            {/* Section 4 */}
            {currentSection === 3 && (
              <div className="space-y-4 sm:space-y-6 md:space-y-8">
                <TextAreaField label="Are you currently exercising?" value={formData.currentlyExercising} name="currentlyExercising" onChange={e => handleInputChange('currentlyExercising', e.target.value)} placeholder="Describe your current exercise routine, frequency, and types of activities. If not exercising, please write 'No' or 'None'." rows={5} />
              </div>
            )}

            {/* Section 5 */}
            {currentSection === 4 && (
              <div className="space-y-4 sm:space-y-6 md:space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 sm:mb-4 md:mb-5">
                    What are your primary goals? (Choose all that apply) <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                    {fitnessGoals.map((goal, index) => (
                      <GoalCheckbox key={index} goal={goal} selected={formData.goals.includes(goal)} onChange={handleGoalToggle} />
                    ))}
                  </div>
                </div>
                
                <SelectField label="Desired timeline to reach your goals" value={formData.timeline} name="timeline" onChange={e => handleInputChange('timeline', e.target.value)} options={timelines} placeholder="Select your timeline" icon={Award} />
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 mt-8 sm:mt-10 md:mt-14 pt-6 sm:pt-8 md:pt-10 border-t-2 border-gray-200">
              <button 
                type="button" 
                onClick={() => setCurrentSection(prev => prev - 1)} 
                disabled={currentSection === 0} 
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 rounded-lg sm:rounded-xl bg-white hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 border-2 border-gray-300 hover:border-gray-400 font-semibold text-gray-700 shadow-md hover:shadow-lg order-2 sm:order-1 text-sm sm:text-base"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Back</span>
              </button>

              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3 md:space-x-4 w-full sm:w-auto order-1 sm:order-2 mb-3 sm:mb-0">
                {!isCurrentSectionComplete() && (
                  <div className="flex items-center space-x-2 text-amber-600 bg-amber-50 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border border-amber-200">
                    <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm font-medium">Please complete all required fields</span>
                  </div>
                )}
                
                <span className="text-xs sm:text-sm text-gray-500 font-medium hidden sm:inline">{currentSection + 1} of {sections.length}</span>
                
                {currentSection === sections.length - 1 ? (
                  <button 
                    type="submit" 
                    disabled={!isCurrentSectionComplete()} 
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-3.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-xl shadow-blue-300/50 hover:shadow-2xl hover:shadow-blue-400/50 font-bold text-white text-sm sm:text-base"
                  >
                    <span>Complete Assessment</span>
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                ) : (
                  <button 
                    type="button" 
                    onClick={() => setCurrentSection(prev => prev + 1)} 
                    disabled={!isCurrentSectionComplete()} 
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-3.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-xl shadow-blue-300/50 hover:shadow-2xl hover:shadow-blue-400/50 font-bold text-white text-sm sm:text-base"
                  >
                    <span>Continue</span>
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Footer Decoration */}
      <div className="text-center pb-6 sm:pb-8 text-gray-400 text-xs sm:text-sm">
        <p className="font-medium">Your journey to better health starts here 💪</p>
      </div>
    </div>
  );
};

export default FitnessAssessmentForm;