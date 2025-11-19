// import React, { useState } from 'react';
// import {
//   IonContent,
//   IonHeader,
//   IonPage,
//   IonTitle,
//   IonToolbar,
//   IonButton,
//   IonCard,
//   IonCardHeader,
//   IonCardSubtitle,
//   IonCardTitle,
//   IonCardContent,
//   IonIcon,
//   IonModal,
//   IonButtons,
//   IonItem,
//   IonLabel,
//   IonInput,
//   IonSelect,
//   IonSelectOption,
//   IonDatetime,
//   IonList,
//   IonDatetimeButton,
//   IonBackButton,
// } from '@ionic/react';
// import { heart, water, search, calendar, close, chevronDown } from 'ionicons/icons';
// import '../theme/tailwind.css'

// const BloodBankPage: React.FC = () => {
//   const [showDonateModal, setShowDonateModal] = useState(false);
//   const [showRequestModal, setShowRequestModal] = useState(false);
//   const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
//   const [showScheduleModal, setShowScheduleModal] = useState(false);
//   const [isBloodTypeDropdownOpen, setIsBloodTypeDropdownOpen] = useState(false);
//   const [selectedBloodType, setSelectedBloodType] = useState('');

//   const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

//   return (
//     <IonPage>
//       <IonHeader>
//         <IonToolbar>
//         <IonButtons slot="start">
//           <IonBackButton defaultHref="/landing"></IonBackButton>
//         </IonButtons>
//           <IonTitle>Blood Bank</IonTitle>
//         </IonToolbar>
//       </IonHeader>
//       <IonContent fullscreen className="ion-padding">
//         <div className="bg-red-600 text-white py-8 px-4 text-center rounded-lg mb-8">
//           <h1 className="text-3xl font-bold mb-4">Save Lives: Donate Blood</h1>
//           <p className="text-xl mb-6">Your donation can make a difference. Join our mission to save lives.</p>
//           <IonButton fill="solid" color="light" className="text-red-600">
//             Learn More
//           </IonButton>
//         </div>

//         <h2 className="text-2xl font-bold text-center mb-6">Our Services</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <IonCard>
//             <IonCardHeader>
//               <IonIcon icon={heart} color="danger" className="w-16 h-16 mx-auto mb-4" />
//               <IonCardTitle className="text-xl font-semibold text-center">Donate Blood</IonCardTitle>
//               <IonCardSubtitle className="text-center">Give the gift of life</IonCardSubtitle>
//             </IonCardHeader>
//             <IonCardContent className="text-center">
//               <p className="mb-4">Help those in need by donating blood.</p>
//               <IonButton expand="block" color="danger" onClick={() => setShowDonateModal(true)}>Donate Now</IonButton>
//             </IonCardContent>
//           </IonCard>

//           <IonCard>
//             <IonCardHeader>
//               <IonIcon icon={water} color="danger" className="w-16 h-16 mx-auto mb-4" />
//               <IonCardTitle className="text-xl font-semibold text-center">Request Blood</IonCardTitle>
//               <IonCardSubtitle className="text-center">Submit a blood request</IonCardSubtitle>
//             </IonCardHeader>
//             <IonCardContent className="text-center">
//               <p className="mb-4">Need blood? Submit a request here.</p>
//               <IonButton expand="block" color="danger" onClick={() => setShowRequestModal(true)}>Request Blood</IonButton>
//             </IonCardContent>
//           </IonCard>

//           <IonCard>
//             <IonCardHeader>
//               <IonIcon icon={search} color="success" className="w-16 h-16 mx-auto mb-4" />
//               <IonCardTitle className="text-xl font-semibold text-center">Check Availability</IonCardTitle>
//               <IonCardSubtitle className="text-center">View blood inventory</IonCardSubtitle>
//             </IonCardHeader>
//             <IonCardContent className="text-center">
//               <p className="mb-4">Check real-time blood availability.</p>
//               <IonButton expand="block" className="text-white" color="success" onClick={() => setShowAvailabilityModal(true)}>Check Now</IonButton>
//             </IonCardContent>
//           </IonCard>

//           <IonCard>
//             <IonCardHeader>
//               <IonIcon icon={calendar} color="tertiary" className="w-16 h-16 mx-auto mb-4" />
//               <IonCardTitle className="text-xl font-semibold text-center">Schedule Appointment</IonCardTitle>
//               <IonCardSubtitle className="text-center">Book your donation</IonCardSubtitle>
//             </IonCardHeader>
//             <IonCardContent className="text-center">
//               <p className="mb-4">Schedule your blood donation appointment.</p>
//               <IonButton expand="block" color="tertiary" onClick={() => setShowScheduleModal(true)}>Schedule Now</IonButton>
//             </IonCardContent>
//           </IonCard>
//         </div>
//         <div className="mt-8 bg-gray-100 py-8 px-4 rounded-lg">
//           <h2 className="text-2xl font-bold text-center mb-6">Why Donate Blood?</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="text-center">
//               <IonIcon icon={heart} color="danger" className="w-12 h-12 mx-auto mb-4" />
//               <h3 className="text-lg font-semibold mb-2">Save Lives</h3>
//               <p className="text-gray-600">Your donation can save up to three lives in emergency situations.</p>
//             </div>
//             <div className="text-center">
//               <IonIcon icon={water} color="primary" className="w-12 h-12 mx-auto mb-4" />
//               <h3 className="text-lg font-semibold mb-2">Community Support</h3>
//               <p className="text-gray-600">Help your local community by ensuring a stable blood supply.</p>
//             </div>
//             <div className="text-center">
//               <IonIcon icon={calendar} color="tertiary" className="w-12 h-12 mx-auto mb-4" />
//               <h3 className="text-lg font-semibold mb-2">Quick Process</h3>
//               <p className="text-gray-600">The donation process is quick, usually taking less than an hour.</p>
//             </div>
//           </div>
//         </div>
          
//         <div className="mt-8 text-center">
//           <h2 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h2>
//           <p className="text-lg mb-6">Every drop counts. Donate blood and save lives.</p>
//           <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4">
//             <IonButton color="danger" onClick={() => setShowDonateModal(true)}>Donate Now</IonButton>
//             <IonButton fill="outline">Learn More</IonButton>
//           </div>
//         </div>
//         {/* ... (rest of the content remains the same) ... */}

//         {/* Donate Blood Modal */}
//         <IonModal isOpen={showDonateModal} onDidDismiss={() => setShowDonateModal(false)} className="rounded-t-lg">
//           <div className="bg-red-600 p-4">
//             <div className="flex justify-between items-center">
//               <h2 className="text-2xl font-bold text-white">Donate Blood</h2>
//               <IonButton fill="clear" onClick={() => setShowDonateModal(false)} className="text-white">
//                 <IonIcon icon={close} slot="icon-only" />
//               </IonButton>
//             </div>
//           </div>
//           <IonContent className="ion-padding bg-white">
//             <IonList className="bg-transparent ">
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//                 <input type="text" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Blood Type</label>
//                 <div className="relative w-full">
//                   <button
//                     onClick={() => setIsBloodTypeDropdownOpen(!isBloodTypeDropdownOpen)}
//                     className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm"
//                   >
//                     {selectedBloodType || "Choose a blood type"}
//                     <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
//                       <IonIcon icon={chevronDown} className="h-5 w-5 text-gray-400" aria-hidden="true" />
//                     </span>
//                   </button>
//                   {isBloodTypeDropdownOpen && (
//                     <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
//                       {bloodTypes.map((type, index) => (
//                         <div
//                           key={index}
//                           className="cursor-default select-none relative py-2 pl-3 pr-9 hover:bg-gray-100"
//                           onClick={() => {
//                             setSelectedBloodType(type);
//                             setIsBloodTypeDropdownOpen(false);
//                           }}
//                         >
//                           {type}
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
//                 <IonDatetimeButton datetime="birthdate" className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm"></IonDatetimeButton>
//                 <IonModal keepContentsMounted={true}>
//                   <IonDatetime id="birthdate" presentation="date" max={new Date().toISOString()}></IonDatetime>
//                 </IonModal>
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//                 <input type="tel" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
//               </div>
//             </IonList>
//             <IonButton expand="block" fill="clear" className="mx-4 bg-red-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-red-700">
//               Submit Donation Request
//             </IonButton>
//           </IonContent>
//         </IonModal>

//         {/* Request Blood Modal */}
//         <IonModal isOpen={showRequestModal} onDidDismiss={() => setShowRequestModal(false)} className="rounded-t-lg">
//           <div className="bg-red-600 p-4">
//             <div className="flex justify-between items-center">
//               <h2 className="text-2xl font-bold text-white">Request Blood</h2>
//               <IonButton fill="clear" onClick={() => setShowRequestModal(false)} className="text-white">
//                 <IonIcon icon={close} slot="icon-only" />
//               </IonButton>
//             </div>
//           </div>
//           <IonContent className="ion-padding bg-white">
//             <IonList className="bg-transparent">
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//                 <input type="text" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Blood Type</label>
//                 <select className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm">
//                   <option value="">Select Blood Type</option>
//                   {bloodTypes.map((type, index) => (
//                     <option key={index} value={type}>{type}</option>
//                   ))}
//                 </select>
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//                 <input type="tel" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
//               </div>
//             </IonList>
//             <IonButton expand="block" fill="clear" className="mx-4 bg-red-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-red-700">
//               Submit Blood Request
//             </IonButton>
//           </IonContent>
//         </IonModal>

//         {/* Check Availability Modal */}
//         <IonModal isOpen={showAvailabilityModal} onDidDismiss={() => setShowAvailabilityModal(false)} className="rounded-t-lg">
//           <div className="bg-green-600 p-4 ">
//             <div className="flex justify-between items-center">
//               <h2 className="text-2xl font-bold text-white">Blood Availability</h2>
//               <IonButton fill="clear" onClick={() => setShowAvailabilityModal(false)} className="text-white">
//                 <IonIcon icon={close} slot="icon-only" />
//               </IonButton>
//             </div>
//           </div>
//           <IonContent className="ion-padding bg-white mx-4">
//             <p className="text-center text-gray-700 text-lg">
//               <strong>Blood Available:</strong>
//             </p>
//             <ul className="list-disc mt-4 ml-8">
//               <li>A+ : 10 units</li>
//               <li>A- : 5 units</li>
//               <li>B+ : 8 units</li>
//               <li>B- : 3 units</li>
//               <li>AB+ : 2 units</li>
//               <li>O+ : 12 units</li>
//               <li>O- : 4 units</li>
//             </ul>
//             <IonButton expand="block" fill="clear" className="mx-4 bg-green-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-green-700 mt-6" onClick={() => setShowAvailabilityModal(false)}>
//               Done
//             </IonButton>
//           </IonContent>
//         </IonModal>

//         {/* Schedule Appointment Modal */}
//         <IonModal isOpen={showScheduleModal} onDidDismiss={() => setShowScheduleModal(false)} className="rounded-t-lg">
//           <div className="bg-blue-600 p-4">
//             <div className="flex justify-between items-center">
//               <h2 className="text-2xl font-bold text-white">Schedule Appointment</h2>
//               <IonButton fill="clear" onClick={() => setShowScheduleModal(false)} className="text-white">
//                 <IonIcon icon={close} slot="icon-only" />
//               </IonButton>
//             </div>
//           </div>
//           <IonContent className="ion-padding bg-white">
//             <IonList className="bg-transparent">
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//                 <input type="text" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//                 <input type="tel" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Select Appointment Date</label>
//                 <IonDatetimeButton style={{ backgroundColor: 'transparent' }} datetime="appointmentDate" className="w-full border border-gray-300 rounded-md py-2 px-3 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"></IonDatetimeButton>
//                 <IonModal keepContentsMounted={true}>
//                   <IonDatetime id="appointmentDate" presentation="date"></IonDatetime>
//                 </IonModal>
//               </div>
//             </IonList>
//             <IonButton expand="block" fill="clear" className="mx-4 bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-blue-700">
//               Schedule Appointment
//             </IonButton>
//           </IonContent>
//         </IonModal>
//       </IonContent>
//     </IonPage>
//   );
// };

// export default BloodBankPage;

// import React, { useState } from 'react';
// import {
//   IonContent,
//   IonHeader,
//   IonPage,
//   IonTitle,
//   IonToolbar,
//   IonButton,
//   IonCard,
//   IonCardHeader,
//   IonCardSubtitle,
//   IonCardTitle,
//   IonCardContent,
//   IonIcon,
//   IonModal,
//   IonButtons,
//   IonItem,
//   IonLabel,
//   IonInput,
//   IonSelect,
//   IonSelectOption,
//   IonDatetime,
//   IonList,
//   IonDatetimeButton,
//   IonBackButton,
//   IonBadge,
// } from '@ionic/react';
// import { heart, water, search, calendar, close, chevronDown, pulse, trophy, shieldCheckmark, location, time, alertCircle } from 'ionicons/icons';
// import '../theme/tailwind.css'

// const BloodBankPage: React.FC = () => {
//   const [showDonateModal, setShowDonateModal] = useState(false);
//   const [showRequestModal, setShowRequestModal] = useState(false);
//   const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
//   const [showScheduleModal, setShowScheduleModal] = useState(false);
//   const [isBloodTypeDropdownOpen, setIsBloodTypeDropdownOpen] = useState(false);
//   const [selectedBloodType, setSelectedBloodType] = useState('');

//   const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  
//   const bloodInventory = [
//     { type: 'A+', units: 10, status: 'Good', color: 'green' },
//     { type: 'A-', units: 5, status: 'Low', color: 'yellow' },
//     { type: 'B+', units: 8, status: 'Good', color: 'green' },
//     { type: 'B-', units: 3, status: 'Critical', color: 'red' },
//     { type: 'AB+', units: 2, status: 'Critical', color: 'red' },
//     { type: 'AB-', units: 1, status: 'Critical', color: 'red' },
//     { type: 'O+', units: 12, status: 'Good', color: 'green' },
//     { type: 'O-', units: 4, status: 'Low', color: 'yellow' },
//   ];

//   return (
//     <IonPage>
//       <IonHeader>
//         <IonToolbar className="bg-gradient-to-r from-red-600 to-pink-600">
//           <IonButtons slot="start">
//             <IonBackButton defaultHref="/landing" className="text-white" />
//           </IonButtons>
//           <IonTitle className="text-white">Blood Bank</IonTitle>
//           <IonButtons slot="end">
//             <IonBadge color="light" className="text-red-600">
//               Live
//             </IonBadge>
//           </IonButtons>
//         </IonToolbar>
//       </IonHeader>
      
//       <IonContent fullscreen className="ion-padding bg-gray-50">
//         {/* Hero Section */}
//         <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-2xl p-8 text-center mb-8 shadow-lg relative overflow-hidden">
//           <div className="absolute top-4 right-4 bg-white/20 p-2 rounded-full">
//             <IonIcon icon={heart} className="text-2xl" />
//           </div>
//           <h1 className="text-3xl font-bold mb-4">Life Saving Network</h1>
//           <p className="text-lg mb-6 opacity-90">Your single drop can create waves of hope. Join our mission to save lives.</p>
//           <div className="flex flex-col sm:flex-row gap-3 justify-center">
//             <IonButton fill="solid" color="light" className="text-red-600 font-semibold">
//               Emergency Help
//             </IonButton>
//             <IonButton fill="outline" color="light" onClick={() => setShowDonateModal(true)}>
//               Become Donor
//             </IonButton>
//           </div>
//         </div>

//         {/* Quick Stats */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
//           <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
//             <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
//               <IonIcon icon={water} className="text-red-600 text-xl" />
//             </div>
//             <p className="text-2xl font-bold text-gray-800">142</p>
//             <p className="text-sm text-gray-600">Active Donors</p>
//           </div>
//           <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
//             <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
//               <IonIcon icon={pulse} className="text-green-600 text-xl" />
//             </div>
//             <p className="text-2xl font-bold text-gray-800">45</p>
//             <p className="text-sm text-gray-600">Lives Saved</p>
//           </div>
//           <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
//             <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
//               <IonIcon icon={calendar} className="text-blue-600 text-xl" />
//             </div>
//             <p className="text-2xl font-bold text-gray-800">28</p>
//             <p className="text-sm text-gray-600">Today's Appointments</p>
//           </div>
//           <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
//             <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
//               <IonIcon icon={trophy} className="text-purple-600 text-xl" />
//             </div>
//             <p className="text-2xl font-bold text-gray-800">96%</p>
//             <p className="text-sm text-gray-600">Success Rate</p>
//           </div>
//         </div>

//         {/* Services Grid */}
//         <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Blood Bank Services</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//           <div 
//             className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer group"
//             onClick={() => setShowDonateModal(true)}
//           >
//             <div className="flex items-start space-x-4">
//               <div className="bg-red-100 p-4 rounded-xl group-hover:scale-110 transition-transform">
//                 <IonIcon icon={heart} className="text-red-600 text-2xl" />
//               </div>
//               <div className="flex-1">
//                 <h3 className="text-xl font-semibold text-gray-800 mb-2">Blood Donation</h3>
//                 <p className="text-gray-600 mb-4">Become a life saver by donating blood. Quick, safe, and rewarding.</p>
//                 <div className="flex items-center text-red-600 font-medium">
//                   <span>Donate Now</span>
//                   <IonIcon icon={chevronDown} className="ml-1 rotate-270" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div 
//             className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer group"
//             onClick={() => setShowRequestModal(true)}
//           >
//             <div className="flex items-start space-x-4">
//               <div className="bg-blue-100 p-4 rounded-xl group-hover:scale-110 transition-transform">
//                 <IonIcon icon={water} className="text-blue-600 text-2xl" />
//               </div>
//               <div className="flex-1">
//                 <h3 className="text-xl font-semibold text-gray-800 mb-2">Blood Request</h3>
//                 <p className="text-gray-600 mb-4">Need blood urgently? Submit your request for immediate assistance.</p>
//                 <div className="flex items-center text-blue-600 font-medium">
//                   <span>Request Blood</span>
//                   <IonIcon icon={chevronDown} className="ml-1 rotate-270" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div 
//             className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer group"
//             onClick={() => setShowAvailabilityModal(true)}
//           >
//             <div className="flex items-start space-x-4">
//               <div className="bg-green-100 p-4 rounded-xl group-hover:scale-110 transition-transform">
//                 <IonIcon icon={search} className="text-green-600 text-2xl" />
//               </div>
//               <div className="flex-1">
//                 <h3 className="text-xl font-semibold text-gray-800 mb-2">Inventory Check</h3>
//                 <p className="text-gray-600 mb-4">Real-time blood stock availability across all blood types.</p>
//                 <div className="flex items-center text-green-600 font-medium">
//                   <span>Check Stock</span>
//                   <IonIcon icon={chevronDown} className="ml-1 rotate-270" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div 
//             className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer group"
//             onClick={() => setShowScheduleModal(true)}
//           >
//             <div className="flex items-start space-x-4">
//               <div className="bg-purple-100 p-4 rounded-xl group-hover:scale-110 transition-transform">
//                 <IonIcon icon={calendar} className="text-purple-600 text-2xl" />
//               </div>
//               <div className="flex-1">
//                 <h3 className="text-xl font-semibold text-gray-800 mb-2">Schedule Visit</h3>
//                 <p className="text-gray-600 mb-4">Book your donation appointment at your convenient time.</p>
//                 <div className="flex items-center text-purple-600 font-medium">
//                   <span>Book Slot</span>
//                   <IonIcon icon={chevronDown} className="ml-1 rotate-270" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Blood Inventory Preview */}
//         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-xl font-semibold text-gray-800">Current Blood Stock</h3>
//             <IonButton fill="clear" color="primary" onClick={() => setShowAvailabilityModal(true)}>
//               View All
//             </IonButton>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             {bloodInventory.slice(0, 4).map((blood, index) => (
//               <div key={index} className="text-center p-4 rounded-lg border border-gray-200">
//                 <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${
//                   blood.color === 'green' ? 'bg-green-500' : 
//                   blood.color === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
//                 }`}></div>
//                 <p className="text-2xl font-bold text-gray-800">{blood.units}</p>
//                 <p className="text-gray-600 font-medium">{blood.type}</p>
//                 <span className={`text-xs px-2 py-1 rounded-full ${
//                   blood.color === 'green' ? 'bg-green-100 text-green-700' : 
//                   blood.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
//                 }`}>
//                   {blood.status}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Benefits Section */}
//         <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-2xl p-8 mb-8">
//           <h2 className="text-2xl font-bold text-center mb-8">Why Your Donation Matters</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="text-center">
//               <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <IonIcon icon={shieldCheckmark} className="text-2xl" />
//               </div>
//               <h3 className="text-lg font-semibold mb-3">Safe & Secure</h3>
//               <p className="text-gray-300">Sterile equipment and professional staff ensure your safety throughout the process.</p>
//             </div>
//             <div className="text-center">
//               <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <IonIcon icon={time} className="text-2xl" />
//               </div>
//               <h3 className="text-lg font-semibold mb-3">Quick Process</h3>
//               <p className="text-gray-300">Complete the donation process in under 30 minutes including registration.</p>
//             </div>
//             <div className="text-center">
//               <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <IonIcon icon={location} className="text-2xl" />
//               </div>
//               <h3 className="text-lg font-semibold mb-3">Multiple Locations</h3>
//               <p className="text-gray-300">Access our blood banks across the city at your convenience.</p>
//             </div>
//           </div>
//         </div>

//         {/* Emergency CTA */}
//         <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
//           <div className="flex items-center justify-center space-x-2 mb-3">
//             <IonIcon icon={alertCircle} className="text-red-600 text-xl" />
//             <h3 className="text-lg font-semibold text-red-800">Emergency Blood Need?</h3>
//           </div>
//           <p className="text-red-700 mb-4">Immediate assistance available 24/7 for critical cases</p>
//           <div className="flex flex-col sm:flex-row gap-3 justify-center">
//             <IonButton color="danger" onClick={() => setShowRequestModal(true)}>
//               Emergency Request
//             </IonButton>
//             <IonButton fill="outline" color="danger">
//               Call Helpline
//             </IonButton>
//           </div>
//         </div>

//         {/* Donate Blood Modal */}
//         <IonModal isOpen={showDonateModal} onDidDismiss={() => setShowDonateModal(false)} className="rounded-t-lg">
//           <div className="bg-red-600 p-4">
//             <div className="flex justify-between items-center">
//               <h2 className="text-2xl font-bold text-white">Donate Blood</h2>
//               <IonButton fill="clear" onClick={() => setShowDonateModal(false)} className="text-white">
//                 <IonIcon icon={close} slot="icon-only" />
//               </IonButton>
//             </div>
//           </div>
//           <IonContent className="ion-padding bg-white">
//             <IonList className="bg-transparent ">
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//                 <input type="text" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Blood Type</label>
//                 <div className="relative w-full">
//                   <button
//                     onClick={() => setIsBloodTypeDropdownOpen(!isBloodTypeDropdownOpen)}
//                     className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm"
//                   >
//                     {selectedBloodType || "Choose a blood type"}
//                     <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
//                       <IonIcon icon={chevronDown} className="h-5 w-5 text-gray-400" aria-hidden="true" />
//                     </span>
//                   </button>
//                   {isBloodTypeDropdownOpen && (
//                     <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
//                       {bloodTypes.map((type, index) => (
//                         <div
//                           key={index}
//                           className="cursor-default select-none relative py-2 pl-3 pr-9 hover:bg-gray-100"
//                           onClick={() => {
//                             setSelectedBloodType(type);
//                             setIsBloodTypeDropdownOpen(false);
//                           }}
//                         >
//                           {type}
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
//                 <IonDatetimeButton datetime="birthdate" className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm"></IonDatetimeButton>
//                 <IonModal keepContentsMounted={true}>
//                   <IonDatetime id="birthdate" presentation="date" max={new Date().toISOString()}></IonDatetime>
//                 </IonModal>
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//                 <input type="tel" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
//               </div>
//             </IonList>
//             <IonButton expand="block" fill="clear" className="mx-4 bg-red-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-red-700">
//               Submit Donation Request
//             </IonButton>
//           </IonContent>
//         </IonModal>

//         {/* Request Blood Modal */}
//         <IonModal isOpen={showRequestModal} onDidDismiss={() => setShowRequestModal(false)} className="rounded-t-lg">
//           <div className="bg-red-600 p-4">
//             <div className="flex justify-between items-center">
//               <h2 className="text-2xl font-bold text-white">Request Blood</h2>
//               <IonButton fill="clear" onClick={() => setShowRequestModal(false)} className="text-white">
//                 <IonIcon icon={close} slot="icon-only" />
//               </IonButton>
//             </div>
//           </div>
//           <IonContent className="ion-padding bg-white">
//             <IonList className="bg-transparent">
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//                 <input type="text" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Blood Type</label>
//                 <select className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm">
//                   <option value="">Select Blood Type</option>
//                   {bloodTypes.map((type, index) => (
//                     <option key={index} value={type}>{type}</option>
//                   ))}
//                 </select>
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//                 <input type="tel" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
//               </div>
//             </IonList>
//             <IonButton expand="block" fill="clear" className="mx-4 bg-red-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-red-700">
//               Submit Blood Request
//             </IonButton>
//           </IonContent>
//         </IonModal>

//         {/* Check Availability Modal */}
//         <IonModal isOpen={showAvailabilityModal} onDidDismiss={() => setShowAvailabilityModal(false)} className="rounded-t-lg">
//           <div className="bg-green-600 p-4 ">
//             <div className="flex justify-between items-center">
//               <h2 className="text-2xl font-bold text-white">Blood Availability</h2>
//               <IonButton fill="clear" onClick={() => setShowAvailabilityModal(false)} className="text-white">
//                 <IonIcon icon={close} slot="icon-only" />
//               </IonButton>
//             </div>
//           </div>
//           <IonContent className="ion-padding bg-white mx-4">
//             <p className="text-center text-gray-700 text-lg">
//               <strong>Blood Available:</strong>
//             </p>
//             <ul className="list-disc mt-4 ml-8">
//               <li>A+ : 10 units</li>
//               <li>A- : 5 units</li>
//               <li>B+ : 8 units</li>
//               <li>B- : 3 units</li>
//               <li>AB+ : 2 units</li>
//               <li>O+ : 12 units</li>
//               <li>O- : 4 units</li>
//             </ul>
//             <IonButton expand="block" fill="clear" className="mx-4 bg-green-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-green-700 mt-6" onClick={() => setShowAvailabilityModal(false)}>
//               Done
//             </IonButton>
//           </IonContent>
//         </IonModal>

//         {/* Schedule Appointment Modal */}
//         <IonModal isOpen={showScheduleModal} onDidDismiss={() => setShowScheduleModal(false)} className="rounded-t-lg">
//           <div className="bg-blue-600 p-4">
//             <div className="flex justify-between items-center">
//               <h2 className="text-2xl font-bold text-white">Schedule Appointment</h2>
//               <IonButton fill="clear" onClick={() => setShowScheduleModal(false)} className="text-white">
//                 <IonIcon icon={close} slot="icon-only" />
//               </IonButton>
//             </div>
//           </div>
//           <IonContent className="ion-padding bg-white">
//             <IonList className="bg-transparent">
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//                 <input type="text" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//                 <input type="tel" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
//               </div>
//               <div className="mb-6 mx-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Select Appointment Date</label>
//                 <IonDatetimeButton style={{ backgroundColor: 'transparent' }} datetime="appointmentDate" className="w-full border border-gray-300 rounded-md py-2 px-3 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"></IonDatetimeButton>
//                 <IonModal keepContentsMounted={true}>
//                   <IonDatetime id="appointmentDate" presentation="date"></IonDatetime>
//                 </IonModal>
//               </div>
//             </IonList>
//             <IonButton expand="block" fill="clear" className="mx-4 bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-blue-700">
//               Schedule Appointment
//             </IonButton>
//           </IonContent>
//         </IonModal>
//       </IonContent>
//     </IonPage>
//   );
// };

// export default BloodBankPage;


import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonModal,
  IonButtons,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonDatetime,
  IonList,
  IonDatetimeButton,
  IonBackButton,
} from '@ionic/react';
import { heart, water, search, calendar, close, chevronDown } from 'ionicons/icons';
import '../theme/tailwind.css'

const BloodBankPage: React.FC = () => {
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [isBloodTypeDropdownOpen, setIsBloodTypeDropdownOpen] = useState(false);
  const [selectedBloodType, setSelectedBloodType] = useState('');

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
        <IonButtons slot="start">
          <IonBackButton defaultHref="/landing"></IonBackButton>
        </IonButtons>
          <IonTitle>Blood Bank</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div className="bg-red-600 text-white py-8 px-4 text-center rounded-lg mb-8">
          <h1 className="text-3xl font-bold mb-4">Save Lives: Donate Blood</h1>
          <p className="text-xl mb-6">Your donation can make a difference. Join our mission to save lives.</p>
          <IonButton fill="solid" color="light" className="text-red-600">
            Learn More
          </IonButton>
        </div>

        <h2 className="text-2xl font-bold text-center mb-6">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <IonCard>
            <IonCardHeader>
              <IonIcon icon={heart} color="danger" className="w-16 h-16 mx-auto mb-4" />
              <IonCardTitle className="text-xl font-semibold text-center">Donate Blood</IonCardTitle>
              <IonCardSubtitle className="text-center">Give the gift of life</IonCardSubtitle>
            </IonCardHeader>
            <IonCardContent className="text-center">
              <p className="mb-4">Help those in need by donating blood.</p>
              <IonButton expand="block" color="danger" onClick={() => setShowDonateModal(true)}>Donate Now</IonButton>
            </IonCardContent>
          </IonCard>

          <IonCard>
            <IonCardHeader>
              <IonIcon icon={water} color="danger" className="w-16 h-16 mx-auto mb-4" />
              <IonCardTitle className="text-xl font-semibold text-center">Request Blood</IonCardTitle>
              <IonCardSubtitle className="text-center">Submit a blood request</IonCardSubtitle>
            </IonCardHeader>
            <IonCardContent className="text-center">
              <p className="mb-4">Need blood? Submit a request here.</p>
              <IonButton expand="block" color="danger" onClick={() => setShowRequestModal(true)}>Request Blood</IonButton>
            </IonCardContent>
          </IonCard>

          <IonCard>
            <IonCardHeader>
              <IonIcon icon={search} color="success" className="w-16 h-16 mx-auto mb-4" />
              <IonCardTitle className="text-xl font-semibold text-center">Check Availability</IonCardTitle>
              <IonCardSubtitle className="text-center">View blood inventory</IonCardSubtitle>
            </IonCardHeader>
            <IonCardContent className="text-center">
              <p className="mb-4">Check real-time blood availability.</p>
              <IonButton expand="block" className="text-white" color="success" onClick={() => setShowAvailabilityModal(true)}>Check Now</IonButton>
            </IonCardContent>
          </IonCard>

          <IonCard>
            <IonCardHeader>
              <IonIcon icon={calendar} color="tertiary" className="w-16 h-16 mx-auto mb-4" />
              <IonCardTitle className="text-xl font-semibold text-center">Schedule Appointment</IonCardTitle>
              <IonCardSubtitle className="text-center">Book your donation</IonCardSubtitle>
            </IonCardHeader>
            <IonCardContent className="text-center">
              <p className="mb-4">Schedule your blood donation appointment.</p>
              <IonButton expand="block" color="tertiary" onClick={() => setShowScheduleModal(true)}>Schedule Now</IonButton>
            </IonCardContent>
          </IonCard>
        </div>
        <div className="mt-8 bg-gray-100 py-8 px-4 rounded-lg">
          <h2 className="text-2xl font-bold text-center mb-6">Why Donate Blood?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <IonIcon icon={heart} color="danger" className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Save Lives</h3>
              <p className="text-gray-600">Your donation can save up to three lives in emergency situations.</p>
            </div>
            <div className="text-center">
              <IonIcon icon={water} color="primary" className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Community Support</h3>
              <p className="text-gray-600">Help your local community by ensuring a stable blood supply.</p>
            </div>
            <div className="text-center">
              <IonIcon icon={calendar} color="tertiary" className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Quick Process</h3>
              <p className="text-gray-600">The donation process is quick, usually taking less than an hour.</p>
            </div>
          </div>
        </div>
          
        <div className="mt-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-lg mb-6">Every drop counts. Donate blood and save lives.</p>
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4">
            <IonButton color="danger" onClick={() => setShowDonateModal(true)}>Donate Now</IonButton>
            <IonButton fill="outline">Learn More</IonButton>
          </div>
        </div>
        {/* ... (rest of the content remains the same) ... */}

        {/* Donate Blood Modal */}
        <IonModal isOpen={showDonateModal} onDidDismiss={() => setShowDonateModal(false)} className="rounded-t-lg">
          <div className="bg-red-600 p-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Donate Blood</h2>
              <IonButton fill="clear" onClick={() => setShowDonateModal(false)} className="text-white">
                <IonIcon icon={close} slot="icon-only" />
              </IonButton>
            </div>
          </div>
          <IonContent className="ion-padding bg-white">
            <IonList className="bg-transparent ">
              <div className="mb-6 mx-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
              </div>
              <div className="mb-6 mx-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Blood Type</label>
                <div className="relative w-full">
                  <button
                    onClick={() => setIsBloodTypeDropdownOpen(!isBloodTypeDropdownOpen)}
                    className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm"
                  >
                    {selectedBloodType || "Choose a blood type"}
                    <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                      <IonIcon icon={chevronDown} className="h-5 w-5 text-gray-400" aria-hidden="true" />
                    </span>
                  </button>
                  {isBloodTypeDropdownOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
                      {bloodTypes.map((type, index) => (
                        <div
                          key={index}
                          className="cursor-default select-none relative py-2 pl-3 pr-9 hover:bg-gray-100"
                          onClick={() => {
                            setSelectedBloodType(type);
                            setIsBloodTypeDropdownOpen(false);
                          }}
                        >
                          {type}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="mb-6 mx-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                <IonDatetimeButton datetime="birthdate" className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm"></IonDatetimeButton>
                <IonModal keepContentsMounted={true}>
                  <IonDatetime id="birthdate" presentation="date" max={new Date().toISOString()}></IonDatetime>
                </IonModal>
              </div>
              <div className="mb-6 mx-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
              </div>
            </IonList>
            <IonButton expand="block" fill="clear" className="mx-4 bg-red-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-red-700">
              Submit Donation Request
            </IonButton>
          </IonContent>
        </IonModal>

        {/* Request Blood Modal */}
        <IonModal isOpen={showRequestModal} onDidDismiss={() => setShowRequestModal(false)} className="rounded-t-lg">
          <div className="bg-red-600 p-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Request Blood</h2>
              <IonButton fill="clear" onClick={() => setShowRequestModal(false)} className="text-white">
                <IonIcon icon={close} slot="icon-only" />
              </IonButton>
            </div>
          </div>
          <IonContent className="ion-padding bg-white">
            <IonList className="bg-transparent">
              <div className="mb-6 mx-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
              </div>
              <div className="mb-6 mx-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Blood Type</label>
                <select className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm">
                  <option value="">Select Blood Type</option>
                  {bloodTypes.map((type, index) => (
                    <option key={index} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="mb-6 mx-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm" />
              </div>
            </IonList>
            <IonButton expand="block" fill="clear" className="mx-4 bg-red-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-red-700">
              Submit Blood Request
            </IonButton>
          </IonContent>
        </IonModal>

        {/* Check Availability Modal */}
        <IonModal isOpen={showAvailabilityModal} onDidDismiss={() => setShowAvailabilityModal(false)} className="rounded-t-lg">
          <div className="bg-green-600 p-4 ">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Blood Availability</h2>
              <IonButton fill="clear" onClick={() => setShowAvailabilityModal(false)} className="text-white">
                <IonIcon icon={close} slot="icon-only" />
              </IonButton>
            </div>
          </div>
          <IonContent className="ion-padding bg-white mx-4">
            <p className="text-center text-gray-700 text-lg">
              <strong>Blood Available:</strong>
            </p>
            <ul className="list-disc mt-4 ml-8">
              <li>A+ : 10 units</li>
              <li>A- : 5 units</li>
              <li>B+ : 8 units</li>
              <li>B- : 3 units</li>
              <li>AB+ : 2 units</li>
              <li>O+ : 12 units</li>
              <li>O- : 4 units</li>
            </ul>
            <IonButton expand="block" fill="clear" className="mx-4 bg-green-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-green-700 mt-6" onClick={() => setShowAvailabilityModal(false)}>
              Done
            </IonButton>
          </IonContent>
        </IonModal>

        {/* Schedule Appointment Modal */}
        <IonModal isOpen={showScheduleModal} onDidDismiss={() => setShowScheduleModal(false)} className="rounded-t-lg">
          <div className="bg-blue-600 p-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Schedule Appointment</h2>
              <IonButton fill="clear" onClick={() => setShowScheduleModal(false)} className="text-white">
                <IonIcon icon={close} slot="icon-only" />
              </IonButton>
            </div>
          </div>
          <IonContent className="ion-padding bg-white">
            <IonList className="bg-transparent">
              <div className="mb-6 mx-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
              <div className="mb-6 mx-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" required className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-left focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
              <div className="mb-6 mx-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Appointment Date</label>
                <IonDatetimeButton style={{ backgroundColor: 'transparent' }} datetime="appointmentDate" className="w-full border border-gray-300 rounded-md py-2 px-3 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"></IonDatetimeButton>
                <IonModal keepContentsMounted={true}>
                  <IonDatetime id="appointmentDate" presentation="date"></IonDatetime>
                </IonModal>
              </div>
            </IonList>
            <IonButton expand="block" fill="clear" className="mx-4 bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300 hover:bg-blue-700">
              Schedule Appointment
            </IonButton>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default BloodBankPage;