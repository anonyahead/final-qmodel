// // import React from "react";
// // import { IonContent, IonPage } from "@ionic/react";
// // import { useHistory } from "react-router-dom";

// // const UserChoiceComponent: React.FC = () => {
// //   const history = useHistory();

// //   const handleLoginClick = () => {
// //     history.push('/login');
// //   };

// //   const handleWithoutLoginClick = () => {
// //     history.push('/landing');
// //   };

// //   return (
// //     <IonPage>
// //         <div className="form-wrapper flex justify-center items-center h-full bg-gradient-to-r from-blue-50 via-blue-100 to-green-50"> {/* Background gradient */}
// //           <div className="w-11/12 max-w-lg shadow-lg p-6 bg-white rounded-lg">
// //             <div className="text-center mb-6">
// //               <h1 className="text-4xl md:text-4xl font-extrabold text-blue-600 tracking-wide">
// //                 Welcome <span className="text-green-500">USER</span>
// //               </h1>
// //               <p className="text-gray-600 mt-2 text-lg md:text-xl font-light italic">
// //                 How would you like to continue?
// //               </p>
// //             </div>
// //             <div className="w-full space-y-4">
// //               <button
// //                 onClick={handleLoginClick}
// //                 className="w-full py-3 text-lg bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition-transform transform hover:scale-105"
// //               >
// //                 Continue with Login
// //               </button>

// //               <button
// //                 onClick={handleWithoutLoginClick}
// //                 className="w-full py-3 text-lg bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg shadow-md transition-transform transform hover:scale-105"
// //               >
// //                 Continue without Login
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //     </IonPage>
// //   );
// // };

// // export default UserChoiceComponent;


// import React from "react";
// import { IonContent, IonPage } from "@ionic/react";
// import { useHistory } from "react-router-dom";

// const UserChoiceComponent: React.FC = () => {
//   const history = useHistory();

//   const handleLoginClick = () => {
//     history.push("/login");
//   };

//   const handleWithoutLoginClick = () => {
//     history.push("/landing");
//   };

//   return (
//     <IonPage>
//       <IonContent fullscreen>
//         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-emerald-50 p-6">
//           {/* Outer card */}
//           <div className="w-full max-w-3xl bg-white/90 backdrop-blur-sm border border-gray-200 rounded-3xl shadow-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            
//             {/* Left info panel */}
//             <div className="flex flex-col justify-center px-4">
//               <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-3">
//                 Hello, <span className="text-emerald-600">Patient</span>
//               </h1>
//               <p className="text-slate-500 mb-6">
//                 Choose how you want to proceed. You can sign in for full access
//                 (appointments, history, prescriptions) or continue as a guest for quick actions.
//               </p>

//               <ul className="text-sm text-slate-600 space-y-3">
//                 <li className="flex items-start gap-3">
//                   <span className="inline-block w-2 h-2 mt-2 rounded-full bg-emerald-500"></span>
//                   Secure & private access to your records
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <span className="inline-block w-2 h-2 mt-2 rounded-full bg-sky-500"></span>
//                   Fast queue and appointment management
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <span className="inline-block w-2 h-2 mt-2 rounded-full bg-amber-400"></span>
//                   Guest mode for quick visits (limited)
//                 </li>
//               </ul>
//             </div>

//             {/* Right action panel */}
//             <div className="flex flex-col justify-center px-4">
//               <div
//                 role="button"
//                 onClick={handleLoginClick}
//                 className="cursor-pointer mb-6 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transform hover:-translate-y-1 transition-all"
//               >
//                 <div className="flex items-center gap-4">
//                   {/* inline login SVG */}
//                   <div className="w-14 h-14 rounded-lg bg-sky-50 grid place-items-center">
//                     <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
//                       <path d="M15 3H21V9" stroke="#0ea5a4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//                       <path d="M10 14L21 3" stroke="#0ea5a4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//                       <path d="M21 21H3V3" stroke="#0ea5a4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="text-lg font-semibold text-slate-800">Sign in</h3>
//                     <p className="text-sm text-slate-500">Full access — appointments, history, prescriptions</p>
//                   </div>
//                 </div>
//               </div>

//               <div
//                 role="button"
//                 onClick={handleWithoutLoginClick}
//                 className="cursor-pointer bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transform hover:-translate-y-1 transition-all"
//               >
//                 <div className="flex items-center gap-4">
//                   {/* inline guest SVG */}
//                   <div className="w-14 h-14 rounded-lg bg-emerald-50 grid place-items-center">
//                     <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
//                       <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//                       <path d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="text-lg font-semibold text-slate-800">Guest</h3>
//                     <p className="text-sm text-slate-500">Quick access — view queue and basic services</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-6 text-center text-xs text-slate-400">
//                 By continuing you agree to the terms of service and privacy policy.
//               </div>
//             </div>
//           </div>
//         </div>
//       </IonContent>
//     </IonPage>
//   );
// };

// export default UserChoiceComponent;

import React from "react";
import { IonContent, IonPage } from "@ionic/react";
import { useHistory } from "react-router-dom";

const UserChoiceComponent: React.FC = () => {
  const history = useHistory();

  const handleLoginClick = () => {
    history.push("/login");
  };

  const handleWithoutLoginClick = () => {
    history.push("/landing");
  };

  return (
    <IonPage>
      <IonContent fullscreen>
        {/* DARK GRADIENT BACKGROUND WITH ANIMATED ELEMENTS */}
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
          
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-green-500 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
          </div>

          {/* GLASS MORPHISM CARD */}
          <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            
            {/* Left info panel */}
            <div className="flex flex-col justify-center px-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 mb-6">
                <span className="text-xl font-bold text-white">👤</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Patient</span>
              </h1>
              <p className="text-gray-300 mb-6 text-lg">
                Choose your access level. Sign in for complete features or continue as guest for quick access.
              </p>

              <ul className="text-gray-300 space-y-4">
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 mt-2 rounded-full bg-blue-400"></span>
                  <span>Secure access to medical records & history</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 mt-2 rounded-full bg-green-400"></span>
                  <span>Appointment scheduling & prescription management</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 mt-2 rounded-full bg-purple-400"></span>
                  <span>Guest mode for quick queue checks & basic services</span>
                </li>
              </ul>
            </div>

            {/* Right action panel */}
            <div className="flex flex-col justify-center space-y-6 px-4">
              {/* Sign In Card */}
              <div
                role="button"
                onClick={handleLoginClick}
                className="cursor-pointer group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  {/* Sign In Icon */}
                  <div className="w-14 h-14 rounded-xl bg-blue-500/20 border border-blue-400/30 grid place-items-center group-hover:bg-blue-500/30 transition-all">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15 3H21V9" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M10 14L21 3" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M21 21H3V3" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                      Sign In
                    </h3>
                    <p className="text-gray-300 text-sm mt-1">
                      Full access to appointments, medical history, and prescriptions
                    </p>
                  </div>
                  <div className="text-2xl text-gray-400 group-hover:text-blue-400 transform group-hover:translate-x-1 transition-all">
                    →
                  </div>
                </div>
              </div>

              {/* Guest Card */}
              <div
                role="button"
                onClick={handleWithoutLoginClick}
                className="cursor-pointer group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  {/* Guest Icon */}
                  <div className="w-14 h-14 rounded-xl bg-green-500/20 border border-green-400/30 grid place-items-center group-hover:bg-green-500/30 transition-all">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white group-hover:text-green-400 transition-colors">
                      Continue as Guest
                    </h3>
                    <p className="text-gray-300 text-sm mt-1">
                      Quick access to queue status and basic services
                    </p>
                  </div>
                  <div className="text-2xl text-gray-400 group-hover:text-green-400 transform group-hover:translate-x-1 transition-all">
                    →
                  </div>
                </div>
              </div>

              {/* Footer Note */}
              <div className="text-center pt-4">
                <p className="text-xs text-gray-400">
                  By continuing, you agree to our{" "}
                  <span className="text-blue-400 cursor-pointer hover:text-blue-300">Terms of Service</span>{" "}
                  and{" "}
                  <span className="text-blue-400 cursor-pointer hover:text-blue-300">Privacy Policy</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default UserChoiceComponent;