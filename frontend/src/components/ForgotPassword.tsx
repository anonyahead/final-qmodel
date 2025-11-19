// import React, { useState } from 'react';
// import {
//   IonContent,
//   IonPage,
//   IonInput,
//   IonButton,
//   IonItem,
//   IonText
// } from "@ionic/react";
// import '../theme/tailwind.css'; // Import the Tailwind CSS file
// import loginbg from '../images/login.png'
// const ForgotPasswordComponent: React.FC = () => {
//   const [currentSegment, setCurrentSegment] = useState(1);
//   const [formData, setFormData] = useState({
//     abhaId: "",
//     otp: "",
//     password: "",
//     confirmPassword: ""
//   });

//   const handleNext = () => {
//     if (currentSegment < 3) {
//       setCurrentSegment(currentSegment + 1);
//     }
//   };

//   const handleResendOtp = () => {
//     console.log("Resend OTP clicked");
//   };

//   const handleChange = (e: any) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e: { preventDefault: () => void }) => {
//     e.preventDefault();
//     console.log(formData);
//   };

//   const handleOtpSubmit = (e: { preventDefault: () => void }) => {
//     e.preventDefault();
//     console.log(formData.otp);
//     handleNext();
//   };

//   return (
//     <IonPage>
//       <IonContent className="ion-padding" fullscreen>
//       <div className="form-wrapper flex justify-center items-center h-full fixed inset-0" style={{ backgroundImage: `url(${loginbg})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover', position: 'fixed' }}>
//       <div className="w-[28rem] w-11/12 max-w-lg shadow-lg p-6 bg-white rounded-lg">
//             <h2 className="text-center text-2xl font-bold mb-4"> Forgot Password</h2>

//             <form onSubmit={handleSubmit}>
//               {currentSegment === 1 && (
//                 <>
//                   <IonItem>
//                     <IonInput
//                       type="text"
//                       name="abhaId"
//                       placeholder="Enter ABHA ID/Phone Number"
//                       value={formData.abhaId}
//                       onIonChange={handleChange}
//                     />
//                   </IonItem>
//                   <IonButton expand="full" className="mt-4" onClick={handleNext}>
//                     Next
//                   </IonButton>
//                 </>
//               )}

//               {currentSegment === 2 && (
//                 <>
//                   <IonItem>
//                     <IonInput
//                       type="text"
//                       name="otp"
//                       placeholder="Enter OTP"
//                       value={formData.otp}
//                       onIonChange={handleChange}
//                     />
//                   </IonItem>
//                   <IonButton expand="full" className="mt-4" onClick={handleOtpSubmit}>
//                     Submit OTP
//                   </IonButton>

//                   {/* Resend OTP link */}
//                   <div className="text-center mt-6">
//                     <IonText color="medium">
//                       <p>
//                         Didn't receive OTP?{' '}
//                         <IonText
//                           color="primary"
//                           className="cursor-pointer"
//                           onClick={handleResendOtp}
//                         >
//                           Resend OTP
//                         </IonText>
//                       </p>
//                     </IonText>
//                   </div>
//                 </>
//               )}

//               {currentSegment === 3 && (
//                 <>
//                   <IonItem>
//                     <IonInput
//                       type="password"
//                       name="password"
//                       placeholder="Enter Password"
//                       value={formData.password}
//                       onIonChange={handleChange}
//                     />
//                   </IonItem>
//                   <IonItem>
//                     <IonInput
//                       type="password"
//                       name="confirmPassword"
//                       placeholder="Confirm Password"
//                       value={formData.confirmPassword}
//                       onIonChange={handleChange}
//                     />
//                   </IonItem>
//                   <IonButton expand="full" className="mt-4" type="submit">
//                     Submit
//                   </IonButton>
//                 </>
//               )}
//             </form>
//           </div>
//         </div>
//       </IonContent>
//     </IonPage>
//   );
// };

// export default ForgotPasswordComponent;



import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonInput,
  IonButton,
  IonItem,
  IonText,
  IonInputPasswordToggle
} from "@ionic/react";
import '../theme/tailwind.css';

const ForgotPasswordComponent: React.FC = () => {
  const [currentSegment, setCurrentSegment] = useState(1);
  const [formData, setFormData] = useState({
    abhaId: "",
    otp: "",
    password: "",
    confirmPassword: ""
  });

  const handleNext = () => {
    if (currentSegment < 3) {
      setCurrentSegment(currentSegment + 1);
    }
  };

  const handleResendOtp = () => {
    console.log("Resend OTP clicked");
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleOtpSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    console.log(formData.otp);
    handleNext();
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
          <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8 relative z-10">
            
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 mb-4">
                <span className="text-xl font-bold text-white">🔒</span>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Reset Password
              </h1>
              <p className="text-gray-300 text-sm">
                {currentSegment === 1 && "Enter your ABHA ID or Phone Number"}
                {currentSegment === 2 && "Enter the OTP sent to your device"}
                {currentSegment === 3 && "Create your new password"}
              </p>
            </div>

            {/* Progress Steps */}
            <div className="flex justify-between items-center mb-8">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    step === currentSegment 
                      ? 'bg-blue-500 text-white shadow-lg' 
                      : step < currentSegment 
                      ? 'bg-green-500 text-white' 
                      : 'bg-white/10 text-gray-300 border border-white/20'
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`w-12 h-1 mt-4 transition-all duration-300 ${
                      step < currentSegment ? 'bg-green-500' : 'bg-white/10'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Step 1: ABHA ID */}
              {currentSegment === 1 && (
                <>
                  <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                    <IonInput
                      type="text"
                      name="abhaId"
                      placeholder="Enter ABHA ID or Phone Number"
                      value={formData.abhaId}
                      onIonChange={handleChange}
                      className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                      style={{ color: 'white' }}
                    />
                  </IonItem>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg mt-4"
                  >
                    Continue
                  </button>
                </>
              )}

              {/* Step 2: OTP Verification */}
              {currentSegment === 2 && (
                <>
                  <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                    <IonInput
                      type="text"
                      name="otp"
                      placeholder="Enter 6-digit OTP"
                      value={formData.otp}
                      onIonChange={handleChange}
                      className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                      style={{ color: 'white' }}
                    />
                  </IonItem>
                  <button
                    type="button"
                    onClick={handleOtpSubmit}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg mt-4"
                  >
                    Verify OTP
                  </button>

                  {/* Resend OTP link */}
                  <div className="text-center pt-4">
                    <IonText className="text-sm text-gray-300">
                      Didn't receive OTP?{' '}
                      <span 
                        className="text-blue-400 font-medium hover:text-blue-300 transition-colors cursor-pointer"
                        onClick={handleResendOtp}
                      >
                        Resend OTP
                      </span>
                    </IonText>
                  </div>
                </>
              )}

              {/* Step 3: New Password */}
              {currentSegment === 3 && (
                <>
                  <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                    <IonInput
                      type="password"
                      name="password"
                      placeholder="Enter new password"
                      value={formData.password}
                      onIonChange={handleChange}
                      className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                      style={{ color: 'white' }}
                    >
                      <IonInputPasswordToggle slot="end" color="light" />
                    </IonInput>
                  </IonItem>
                  <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                    <IonInput
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirm new password"
                      value={formData.confirmPassword}
                      onIonChange={handleChange}
                      className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                      style={{ color: 'white' }}
                    >
                      <IonInputPasswordToggle slot="end" color="light" />
                    </IonInput>
                  </IonItem>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg mt-4"
                  >
                    Reset Password
                  </button>
                </>
              )}
            </form>

            {/* Back Button */}
            {currentSegment > 1 && (
              <div className="text-center mt-6">
                <button
                  onClick={() => setCurrentSegment(currentSegment - 1)}
                  className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
                >
                  ← Go Back
                </button>
              </div>
            )}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ForgotPasswordComponent;