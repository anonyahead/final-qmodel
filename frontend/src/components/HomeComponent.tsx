// import React from "react";
// import { IonIcon } from "@ionic/react"; // For Ionic icons
// import { personCircleOutline, shieldOutline } from "ionicons/icons"; // Admin/User Icons
// import { useHistory } from "react-router-dom"; // For navigation
// const HomeComponent = () => {
//   const history = useHistory();

//   const handleAdminClick = () => {
//     history.push("/admindash");
//   };

//   const handleUserClick = () => {
//     history.push("/userchoice");
//   };
//   return (
//     <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-blue-100 via-white to-green-100">
//       {/* Header Section */}
//       <div className="text-center mb-12">
//         <h1 className="text-5xl md:text-7xl font-extrabold text-blue-600 tracking-wide drop-shadow-md">
//           Welcome to{" "}
//           <span className="text-green-500">Q.Model in OPD !</span>
//         </h1>
//         <p className="text-gray-600 mt-4 text-lg md:text-xl font-light italic">
//           Choose Your role to continue
//         </p>
//       </div>

//       {/* Options Section */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl px-6">
//         {/* Admin Option */}
//         <div className="flex justify-center">
//           <button
//             onClick={handleAdminClick}
//             className="w-full md:w-80 py-12 bg-blue-500 text-white rounded-lg shadow-lg hover:bg-blue-600 focus:outline-none transition-all duration-300 transform hover:scale-105"
//           >
//             <div className="flex items-center justify-center space-x-2">
//               <IonIcon icon={shieldOutline} className="text-3xl" />
//               <span className="text-2xl">Admin</span>
//             </div>
//           </button>
//         </div>
//         {/* User Option */}
//         <div className="flex justify-center">
//           <button
//             onClick={handleUserClick}
//             className="w-full md:w-80 py-12 bg-green-500 text-white rounded-lg shadow-lg hover:bg-green-600 focus:outline-none transition-all duration-300 transform hover:scale-105"
//           >
//             <div className="flex items-center justify-center space-x-2">
//               <IonIcon icon={personCircleOutline} className="text-3xl" />
//               <span className="text-2xl">User</span>
//             </div>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomeComponent;



//try 2
// import React from "react";
// import { IonIcon } from "@ionic/react";
// import { personCircleOutline, shieldOutline } from "ionicons/icons";
// import { useHistory } from "react-router-dom";

// const HomeComponent = () => {
//   const history = useHistory();

//   const handleAdminClick = () => {
//     history.push("/admindash");
//   };

//   const handleUserClick = () => {
//     history.push("/userchoice");
//   };

//   return (
//     <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 px-4">
//       {/* Center Card */}
//       <div className="w-full max-w-3xl bg-white/70 backdrop-blur-lg shadow-xl border border-gray-200 rounded-2xl p-10 text-center">
        
//         {/* Header */}
//         <h1 className="text-4xl md:text-6xl font-bold text-gray-800 tracking-tight">
//           Welcome to{" "}
//           <span className="text-blue-600">Q.Model in OPD</span>
//         </h1>
//         <p className="text-gray-500 mt-3 text-lg md:text-xl">
//           Select your role to proceed
//         </p>

//         {/* Buttons */}
//         <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">

//           {/* Admin */}
//           <button
//             onClick={handleAdminClick}
//             className="group bg-white border border-gray-300 rounded-xl p-8 shadow-sm hover:shadow-lg transition-all flex flex-col items-center"
//           >
//             <div className="bg-blue-100 group-hover:bg-blue-200 transition p-4 rounded-full">
//               <IonIcon icon={shieldOutline} className="text-4xl text-blue-600" />
//             </div>
//             <span className="mt-4 text-xl font-semibold text-gray-700 group-hover:text-blue-700">
//               Admin
//             </span>
//           </button>

//           {/* User */}
//           <button
//             onClick={handleUserClick}
//             className="group bg-white border border-gray-300 rounded-xl p-8 shadow-sm hover:shadow-lg transition-all flex flex-col items-center"
//           >
//             <div className="bg-green-100 group-hover:bg-green-200 transition p-4 rounded-full">
//               <IonIcon icon={personCircleOutline} className="text-4xl text-green-600" />
//             </div>
//             <span className="mt-4 text-xl font-semibold text-gray-700 group-hover:text-green-700">
//               User
//             </span>
//           </button>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomeComponent;

// import React from "react";
// import { IonIcon } from "@ionic/react";
// import { personCircleOutline, shieldOutline } from "ionicons/icons";
// import { useHistory } from "react-router-dom";

// const HomeComponent = () => {
//   const history = useHistory();

//   const handleAdminClick = () => {
//     history.push("/admindash");
//   };

//   const handleUserClick = () => {
//     history.push("/userchoice");
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center p-6">
      
//       {/* Main Container */}
//       <div className="w-full max-w-4xl bg-white shadow-xl border border-gray-200 rounded-3xl p-10 md:p-16">

//         {/* Header Section */}
//         <div className="text-center mb-12">
//           <h1 className="text-4xl md:text-6xl font-semibold text-gray-800 tracking-tight">
//             Welcome to{" "}
//             <span className="text-blue-600 font-bold">Q.Model OPD</span>
//           </h1>
//           <p className="text-gray-500 mt-3 text-lg md:text-xl">
//             Select your access profile to continue
//           </p>
//         </div>

//         {/* Role Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

//           {/* Admin Card */}
//           <button
//             onClick={handleAdminClick}
//             className="group bg-gray-50 hover:bg-white border border-gray-300 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 text-left"
//           >
//             <div className="flex flex-col items-start space-y-4">
//               <div className="p-4 rounded-xl bg-blue-100 text-blue-700 group-hover:bg-blue-200 transition">
//                 <IonIcon icon={shieldOutline} className="text-4xl" />
//               </div>
//               <div>
//                 <h2 className="text-2xl font-semibold text-gray-800 group-hover:text-blue-700">
//                   Admin Panel
//                 </h2>
//                 <p className="text-gray-500 mt-1">
//                   Access system controls, patient queues, and reports.
//                 </p>
//               </div>
//             </div>
//           </button>

//           {/* User Card */}
//           <button
//             onClick={handleUserClick}
//             className="group bg-gray-50 hover:bg-white border border-gray-300 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 text-left"
//           >
//             <div className="flex flex-col items-start space-y-4">
//               <div className="p-4 rounded-xl bg-green-100 text-green-700 group-hover:bg-green-200 transition">
//                 <IonIcon icon={personCircleOutline} className="text-4xl" />
//               </div>
//               <div>
//                 <h2 className="text-2xl font-semibold text-gray-800 group-hover:text-green-700">
//                   User Portal
//                 </h2>
//                 <p className="text-gray-500 mt-1">
//                   Register, check queue status, and manage appointments.
//                 </p>
//               </div>
//             </div>
//           </button>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomeComponent;

import React from "react";
import { IonIcon } from "@ionic/react";
import { personCircleOutline, shieldOutline, arrowForward } from "ionicons/icons";
import { useHistory } from "react-router-dom";

const HomeComponent = () => {
  const history = useHistory();

  const handleAdminClick = () => {
    history.push("/admindash");
  };

  const handleUserClick = () => {
    history.push("/userchoice");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-green-500 rounded-full blur-3xl"></div>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-6xl relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 mb-6">
            <span className="text-2xl font-bold text-white">QM</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            Queue Model{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
              OPD
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Streamlined patient management system for modern healthcare facilities
          </p>
        </div>

        {/* Role Selection Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Admin Card */}
          <div 
            onClick={handleAdminClick}
            className="group cursor-pointer transform hover:scale-105 transition-all duration-500"
          >
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300 h-full">
              <div className="flex flex-col h-full">
                {/* Icon and Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-4 bg-blue-500/20 rounded-2xl border border-blue-400/30">
                    <IonIcon icon={shieldOutline} className="text-4xl text-blue-400" />
                  </div>
                  <IonIcon 
                    icon={arrowForward} 
                    className="text-2xl text-gray-400 group-hover:text-blue-400 transform group-hover:translate-x-1 transition-all duration-300" 
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Administrator Access
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    Full system control with advanced monitoring, queue management, and comprehensive analytics for healthcare administration.
                  </p>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    {['Queue Management', 'System Analytics', 'Staff Controls', 'Reports & Insights'].map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-400">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <span className="text-blue-400 font-semibold text-lg">
                    Access Admin Panel →
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* User Card */}
          <div 
            onClick={handleUserClick}
            className="group cursor-pointer transform hover:scale-105 transition-all duration-500"
          >
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300 h-full">
              <div className="flex flex-col h-full">
                {/* Icon and Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-4 bg-green-500/20 rounded-2xl border border-green-400/30">
                    <IonIcon icon={personCircleOutline} className="text-4xl text-green-400" />
                  </div>
                  <IonIcon 
                    icon={arrowForward} 
                    className="text-2xl text-gray-400 group-hover:text-green-400 transform group-hover:translate-x-1 transition-all duration-300" 
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Patient Portal
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    User-friendly interface for patients to register, track queue status, and manage healthcare appointments efficiently.
                  </p>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    {['Quick Registration', 'Queue Tracking', 'Appointment Booking', 'Status Updates'].map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-400">
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <span className="text-green-400 font-semibold text-lg">
                    Enter Patient Portal →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-sm">
            Secure • Reliable • Efficient Healthcare Management
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomeComponent;