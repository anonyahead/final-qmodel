// // // import React, { useState, useEffect, useRef } from "react";
// // // import { Link } from "react-router-dom";
// // // import {
// // //   IonContent,
// // //   IonPage,
// // //   IonSegment,
// // //   IonSegmentButton,
// // //   IonLabel,
// // //   IonInput,
// // //   IonButton,
// // //   IonItem,
// // //   IonText,
// // //   IonAlert,
// // //   IonInputPasswordToggle,
// // // } from "@ionic/react";
// // // import { PinInput } from "react-input-pin-code";
// // // import { useMaskito } from "@maskito/react";
// // // import options from "./mask";
// // // import "../theme/tailwind.css"; // Import the Tailwind CSS file
// // // import loginbg from '../images/login.png'
// // // import { useHistory } from "react-router-dom";

// // // const LoginForm: React.FC = () => {
// // //   const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
// // //   const [showPassword, setShowPassword] = useState<boolean>(false);
// // //   const [showOtp, setShowOtp] = useState<boolean>(false);
// // //   const [phoneMasked, setPhoneMasked] = useState<string>("");
// // //   const [phone, setCleanNumber] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
// // //   const [abhaId, setAbhaId] = useState(""); // State for ABHA ID
// // //   const [submit, setSubmit] = useState(false);
// // //   const [alertMessage, setAlertMessage] = useState<string | null>(null);

// // //   const History = useHistory();

// // //   const handleInputChange = (value: string) => {
// // //     const formatted = value;
// // //     const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
// // //     console.log(clean);
// // //     setPhoneMasked(formatted);
// // //     setCleanNumber(clean);
// // //   };

// // //   const handleSubmit = (e: { preventDefault: () => void }) => {
// // //     e.preventDefault();
// // //     if (showOtp) {
// // //       handleOtpSubmit();
// // //     } else {
// // //       setSubmit(true);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     if (submit && (phone || abhaId) && password) {
// // //       handleLogin(phone || abhaId, password);
// // //       setSubmit(false);
// // //     }
// // //   }, [submit, phone, abhaId, password]);

// // //   const handleSegmentChange = (e: CustomEvent) => {
// // //     setSegment(e.detail.value as "mobile" | "abha");
// // //     setShowPassword(false);
// // //     setShowOtp(false);
// // //   };

// // //   const handleLoginWithPasswordClick = () => {
// // //     setShowPassword(true);
// // //   };

// // //   const handleLoginWithOtpClick = async () => {

// // //     if (phone) {
// // //       setCleanNumber(phone);
// // //     } else {
// // //       setAbhaId(abhaId);
// // //     }
// // //     try {
// // //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/phone", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ phone }),
// // //       });

// // //       if (response.ok) {
// // //         setAlertMessage(
// // //           `OTP sent successfully to your mobile number XXXXXXX${phone.slice(
// // //             -3
// // //           )}`
// // //         );
// // //         setShowOtp(true);
// // //       } else {
// // //         setShowOtp(false);
// // //         setAlertMessage(
// // //           `Failed to send OTP to your mobile number XXXXXXX${phone.slice(-3)}`
// // //         );
// // //       }
// // //     } catch (error) {
// // //       setAlertMessage("An error occurred while sending OTP");
// // //     }
// // //   };

// // //   const handleLogin = async (
// // //     currentIdentifier: string,
// // //     currentPassword: string
// // //   ) => {

// // //     try {
// // //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/auth/signin", {
// // //         method: "POST",
// // //         headers: {
// // //           "Content-Type": "application/json",
// // //         },
// // //         body: JSON.stringify({
// // //           phone: currentIdentifier,
// // //           password: currentPassword,
// // //         }),
// // //       });
// // //       const data = await response.json();

// // //       if (response.ok) {
// // //         History.push("/landing");
// // //         localStorage.setItem("token", data.token);
// // //       } else {
// // //         if (data.message === "Invalid credentials") {
// // //           setAlertMessage("Invalid credentials");
// // //         } else if (data.message === "User not found") {
// // //           setAlertMessage("User not found, please sign in");
// // //         } else {
// // //           setAlertMessage("An error occurred. Please try again.");
// // //         }
// // //       }
// // //     } catch (error) {
// // //       setAlertMessage("An error occurred. Please try again.");
// // //     }
// // //   };

// // //   const handleOtpSubmit = async () => {

// // //     try {
// // //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/verify/phone", {
// // //         method: "POST",
// // //         headers: {
// // //           "Content-Type": "application/json",
// // //         },
// // //         body: JSON.stringify({
// // //           phone: phone || abhaId,
// // //           otp: otp.join(""),
// // //         }),
// // //       });

// // //       const data = await response.json();

// // //       if (data.message === "OTP verified successfully") {
// // //         localStorage.setItem("token", data.token);
// // //         History.push("/landing");
// // //       } else {
// // //         setAlertMessage("Invalid OTP. Please try again.");
// // //       }
// // //     } catch (error) {
// // //       setAlertMessage("An error occurred while verifying OTP");
// // //     }
// // //   };

// // //   const phoneMask = useMaskito({ options });

// // //   return (
// // //     <IonPage>
// // //       <IonContent className="ion-padding" fullscreen>
// // //         <div className="form-wrapper flex justify-center items-center h-full fixed inset-0" style={{ backgroundImage: `url(${loginbg})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover', position: 'fixed' }}>
// // //           <div className="w-11/12 max-w-lg shadow-lg p-6 bg-white rounded-lg">
// // //             <h2 className="text-center text-2xl font-bold mb-4">Login</h2>
// // //             <IonSegment
// // //               value={segment}
// // //               onIonChange={handleSegmentChange}
// // //               color="primary"
// // //             >
// // //               <IonSegmentButton value="mobile">
// // //                 <IonLabel className="text-sm">Login via Mobile</IonLabel>
// // //               </IonSegmentButton>
// // //               <IonSegmentButton value="abha">
// // //                 <IonLabel className="text-sm">Login by ABHA</IonLabel>
// // //               </IonSegmentButton>
// // //             </IonSegment>

// // //             <div className="mt-4">
// // //               <form onSubmit={handleSubmit}>
// // //                 {segment === "mobile" && (
// // //                   <IonItem>
// // //                     <IonInput
// // //                       ref={async (phoneRef) => {
// // //                         if (phoneRef) {
// // //                           const input = await phoneRef.getInputElement();
// // //                           phoneMask(input);
// // //                         }
// // //                       }}
// // //                       type="tel"
// // //                       value={phoneMasked}
// // //                       onIonInput={(e) =>
// // //                         handleInputChange(e.detail.value ?? "")
// // //                       }
// // //                       label="Mobile Number"
// // //                       labelPlacement="floating"
// // //                       inputmode="tel"
// // //                       maxlength={15}
// // //                     />
// // //                   </IonItem>
// // //                 )}

// // //                 {segment === "abha" && (
// // //                   <IonItem>
// // //                     <IonInput
// // //                       type="text"
// // //                       placeholder="Enter your ABHA ID"
// // //                       value={abhaId}
// // //                       onIonChange={(e) => setAbhaId(e.detail.value ?? "")}
// // //                       label="ABHA ID"
// // //                       labelPlacement="floating"
// // //                     />
// // //                   </IonItem>
// // //                 )}

// // //                 {!showPassword && !showOtp && (
// // //                   <>
// // //                     <IonButton
// // //                       expand="full"
// // //                       className="mt-4"
// // //                       onClick={handleLoginWithPasswordClick}
// // //                     >
// // //                       Login with Password
// // //                     </IonButton>
// // //                     <IonButton
// // //                       expand="full"
// // //                       className="mt-2"
// // //                       color="medium"
// // //                       onClick={handleLoginWithOtpClick}
// // //                     >
// // //                       Login with OTP
// // //                     </IonButton>
// // //                     <div className="text-center mt-6">
// // //                       <IonText color="medium">
// // //                         <p>
// // //                           Don't have an Account?{" "}
// // //                           <Link to="/signup" className="text-blue-500">
// // //                             Create one
// // //                           </Link>
// // //                         </p>
// // //                       </IonText>
// // //                     </div>
// // //                   </>
// // //                 )}

// // //                 {showPassword && (
// // //                   <>
// // //                   <IonItem className="flex flex-col items-start">
// // //                     <IonInput
// // //                       type="password"
// // //                       placeholder="Enter your password"
// // //                       value={password}
// // //                       onIonChange={(e) => setPassword(e.detail.value ?? "")}
// // //                     >
// // //                       <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
// // //                     </IonInput>
// // //                   </IonItem>
                
// // //                   <div className="flex justify-between items-center w-full mt-2">
// // //                     <div></div> {/* Placeholder for possible future content or spacing */}
// // //                     <IonText color="medium" className="cursor-pointer hover:underline text-sm">
// // //                       <Link to="/forgotpassword">Forgot Password?</Link>
// // //                     </IonText>
// // //                   </div>
                
// // //                   <IonButton expand="full" className="mt-4" type="submit">
// // //                     Login
// // //                   </IonButton>
// // //                 </>
                
// // //                 )}

// // //                 {showOtp && (
// // //                   <>
// // //                     <PinInput
// // //                       values={otp}
// // //                       onChange={(
// // //                         value: string | string[],
// // //                         index: number,
// // //                         allValues: string[]
// // //                       ) => {
// // //                         const newOtp = [...allValues];
// // //                         newOtp[index] =
// // //                           typeof value === "string" ? value : value[0];
// // //                         setOtp(newOtp);
// // //                       }}
// // //                       size="lg"
// // //                       containerClassName="justify-center my-4"
// // //                       inputClassName="mx-2"
// // //                       placeholder=""
// // //                       validBorderColor="rgb(13,110,253)"
// // //                     />
// // //                     <IonButton expand="full" className="mt-4" type="submit">
// // //                       Verify OTP
// // //                     </IonButton>
// // //                   </>
// // //                 )}
// // //               </form>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Alert Popup */}
// // //         {alertMessage && (
// // //           <IonAlert
// // //             isOpen={!!alertMessage}
// // //             onDidDismiss={() => setAlertMessage(null)}
// // //             header="Alert"
// // //             message={alertMessage}
// // //             buttons={["OK"]}
// // //           />
// // //         )}
// // //       </IonContent>
// // //     </IonPage>
// // //   );
// // // };

// // // export default LoginForm;



// // // import React, { useState, useEffect } from "react";
// // // import { Link } from "react-router-dom";
// // // import {
// // //   IonContent,
// // //   IonPage,
// // //   IonSegment,
// // //   IonSegmentButton,
// // //   IonLabel,
// // //   IonInput,
// // //   IonButton,
// // //   IonItem,
// // //   IonText,
// // //   IonAlert,
// // //   IonInputPasswordToggle,
// // // } from "@ionic/react";
// // // import { PinInput } from "react-input-pin-code";
// // // import { useMaskito } from "@maskito/react";
// // // import options from "./mask";
// // // import loginbg from "../images/login.png";
// // // import { useHistory } from "react-router-dom";

// // // const LoginForm: React.FC = () => {
// // //   const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [showOtp, setShowOtp] = useState(false);
// // //   const [phoneMasked, setPhoneMasked] = useState("");
// // //   const [phone, setCleanNumber] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
// // //   const [abhaId, setAbhaId] = useState("");
// // //   const [submit, setSubmit] = useState(false);
// // //   const [alertMessage, setAlertMessage] = useState<string | null>(null);

// // //   const History = useHistory();
// // //   const phoneMask = useMaskito({ options });

// // //   const handleInputChange = (value: string) => {
// // //     const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
// // //     setPhoneMasked(value);
// // //     setCleanNumber(clean);
// // //   };

// // //   useEffect(() => {
// // //     if (submit && (phone || abhaId) && password) {
// // //       handleLogin(phone || abhaId, password);
// // //       setSubmit(false);
// // //     }
// // //   }, [submit, phone, abhaId, password]);

// // //   const handleLogin = async (identifier: string, pwd: string) => {
// // //     try {
// // //       const res = await fetch("https://bhismbackend.hsdev.workers.dev/auth/signin", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ phone: identifier, password: pwd }),
// // //       });
// // //       const data = await res.json();

// // //       if (res.ok) {
// // //         localStorage.setItem("token", data.token);
// // //         History.push("/landing");
// // //       } else {
// // //         setAlertMessage(data.message || "Login failed.");
// // //       }
// // //     } catch {
// // //       setAlertMessage("Network error. Try again.");
// // //     }
// // //   };

// // //   const handleOtpSubmit = async () => {
// // //     try {
// // //       const res = await fetch("https://bhismbackend.hsdev.workers.dev/otp/verify/phone", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ phone: phone || abhaId, otp: otp.join("") }),
// // //       });
// // //       const data = await res.json();

// // //       if (data.message === "OTP verified successfully") {
// // //         localStorage.setItem("token", data.token);
// // //         History.push("/landing");
// // //       } else setAlertMessage("Invalid OTP.");
// // //     } catch {
// // //       setAlertMessage("Error verifying OTP.");
// // //     }
// // //   };

// // //   return (
// // //     <IonPage>
// // //       <IonContent fullscreen>
// // //         {/* Background */}
// // //         <div
// // //           className="fixed inset-0 w-full h-full bg-gradient-to-br from-blue-100/60 to-green-100/60 backdrop-blur-xl flex items-center justify-center"
// // //           style={{
// // //             backgroundImage: `url(${loginbg})`,
// // //             backgroundSize: "cover",
// // //             backgroundPosition: "center",
// // //             backdropFilter: "blur(5px)",
// // //           }}
// // //         >
// // //           {/* Glass Card */}
// // //           <div className="w-11/12 max-w-md bg-white/80 backdrop-blur-xl border border-gray-200 shadow-2xl rounded-2xl p-8">

// // //             {/* Header */}
// // //             <h1 className="text-3xl font-bold text-gray-800 text-center mb-6 tracking-tight">
// // //               Welcome Back
// // //             </h1>
// // //             <p className="text-center text-gray-500 mb-4 text-sm">
// // //               Sign in to continue to the HMS Portal
// // //             </p>

// // //             {/* Segment Tabs */}
// // //             <IonSegment
// // //               value={segment}
// // //               onIonChange={(e) => {
// // //                 setSegment(e.detail.value as any);
// // //                 setShowPassword(false);
// // //                 setShowOtp(false);
// // //               }}
// // //               className="rounded-lg overflow-hidden border border-gray-300"
// // //             >
// // //               <IonSegmentButton value="mobile">
// // //                 <IonLabel className="text-xs">Mobile</IonLabel>
// // //               </IonSegmentButton>

// // //               <IonSegmentButton value="abha">
// // //                 <IonLabel className="text-xs">ABHA ID</IonLabel>
// // //               </IonSegmentButton>
// // //             </IonSegment>

// // //             {/* Form */}
// // //             <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-4">

// // //               {/* MOBILE INPUT */}
// // //               {segment === "mobile" && (
// // //                 <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// // //                   <IonInput
// // //                     ref={async (phoneRef) => {
// // //                       if (phoneRef) {
// // //                         const input = await phoneRef.getInputElement();
// // //                         phoneMask(input);
// // //                       }
// // //                     }}
// // //                     type="tel"
// // //                     value={phoneMasked}
// // //                     onIonInput={(e) => handleInputChange(e.detail.value ?? "")}
// // //                     label="Mobile Number"
// // //                     labelPlacement="floating"
// // //                   />
// // //                 </IonItem>
// // //               )}

// // //               {/* ABHA INPUT */}
// // //               {segment === "abha" && (
// // //                 <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// // //                   <IonInput
// // //                     placeholder="Enter ABHA ID"
// // //                     value={abhaId}
// // //                     onIonChange={(e) => setAbhaId(e.detail.value ?? "")}
// // //                     label="ABHA ID"
// // //                     labelPlacement="floating"
// // //                   />
// // //                 </IonItem>
// // //               )}

// // //               {/* BEFORE PASSWORD/OTP */}
// // //               {!showPassword && !showOtp && (
// // //                 <>
// // //                   <IonButton
// // //                     expand="block"
// // //                     className="font-medium rounded-lg"
// // //                     onClick={() => setShowPassword(true)}
// // //                   >
// // //                     Login with Password
// // //                   </IonButton>

// // //                   <IonButton
// // //                     expand="block"
// // //                     color="secondary"
// // //                     className="rounded-lg"
// // //                     onClick={() => setShowOtp(true)}
// // //                   >
// // //                     Login with OTP
// // //                   </IonButton>

// // //                   <p className="text-center text-sm text-gray-500 mt-3">
// // //                     Don't have an account?{" "}
// // //                     <Link className="text-blue-600 font-medium hover:underline" to="/signup">
// // //                       Create one
// // //                     </Link>
// // //                   </p>
// // //                 </>
// // //               )}

// // //               {/* PASSWORD LOGIN */}
// // //               {showPassword && (
// // //                 <>
// // //                   <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// // //                     <IonInput
// // //                       type="password"
// // //                       placeholder="Enter password"
// // //                       value={password}
// // //                       onIonChange={(e) => setPassword(e.detail.value ?? "")}
// // //                     >
// // //                       <IonInputPasswordToggle slot="end" />
// // //                     </IonInput>
// // //                   </IonItem>

// // //                   <div className="flex justify-end">
// // //                     <Link
// // //                       to="/forgotpassword"
// // //                       className="text-sm text-blue-600 hover:underline"
// // //                     >
// // //                       Forgot Password?
// // //                     </Link>
// // //                   </div>

// // //                   <IonButton
// // //                     expand="block"
// // //                     className="rounded-lg"
// // //                     onClick={() => setSubmit(true)}
// // //                   >
// // //                     Login
// // //                   </IonButton>
// // //                 </>
// // //               )}

// // //               {/* OTP INPUT */}
// // //               {showOtp && (
// // //                 <>
// // //                   <PinInput
// // //                     values={otp}
// // //                     onChange={(v, index, all) => {
// // //                       const arr = [...all];
// // //                       arr[index] = typeof v === "string" ? v : v[0];
// // //                       setOtp(arr);
// // //                     }}
// // //                     size="lg"
// // //                     containerClassName="justify-center mt-4"
// // //                   />

// // //                   <IonButton expand="block" className="rounded-lg" onClick={handleOtpSubmit}>
// // //                     Verify OTP
// // //                   </IonButton>
// // //                 </>
// // //               )}
// // //             </form>
// // //           </div>
// // //         </div>

// // //         {/* Alerts */}
// // //         <IonAlert
// // //           isOpen={!!alertMessage}
// // //           onDidDismiss={() => setAlertMessage(null)}
// // //           header="Alert"
// // //           message={alertMessage || ""}
// // //           buttons={["OK"]}
// // //         />
// // //       </IonContent>
// // //     </IonPage>
// // //   );
// // // };

// // // export default LoginForm;

// // // import React, { useState, useEffect } from "react";
// // // import { Link } from "react-router-dom";
// // // import {
// // //   IonContent,
// // //   IonPage,
// // //   IonSegment,
// // //   IonSegmentButton,
// // //   IonLabel,
// // //   IonInput,
// // //   IonButton,
// // //   IonItem,
// // //   IonText,
// // //   IonAlert,
// // //   IonInputPasswordToggle,
// // // } from "@ionic/react";
// // // import { PinInput } from "react-input-pin-code";
// // // import { useMaskito } from "@maskito/react";
// // // import options from "./mask";
// // // import loginbg from "../images/login.png";
// // // import { useHistory } from "react-router-dom";

// // // const LoginForm: React.FC = () => {
// // //   const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [showOtp, setShowOtp] = useState(false);
// // //   const [phoneMasked, setPhoneMasked] = useState("");
// // //   const [phone, setCleanNumber] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
// // //   const [abhaId, setAbhaId] = useState("");
// // //   const [submit, setSubmit] = useState(false);
// // //   const [alertMessage, setAlertMessage] = useState<string | null>(null);

// // //   const History = useHistory();
// // //   const phoneMask = useMaskito({ options });

// // //   const handleInputChange = (value: string) => {
// // //     const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
// // //     setPhoneMasked(value);
// // //     setCleanNumber(clean);
// // //   };

// // //   useEffect(() => {
// // //     if (submit && (phone || abhaId) && password) {
// // //       handleLogin(phone || abhaId, password);
// // //       setSubmit(false);
// // //     }
// // //   }, [submit, phone, abhaId, password]);

// // //   const handleLogin = async (identifier: string, pwd: string) => {
// // //     try {
// // //       const res = await fetch("https://bhismbackend.hsdev.workers.dev/auth/signin", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ phone: identifier, password: pwd }),
// // //       });
// // //       const data = await res.json();

// // //       if (res.ok) {
// // //         localStorage.setItem("token", data.token);
// // //         History.push("/landing");
// // //       } else {
// // //         setAlertMessage(data.message || "Login failed.");
// // //       }
// // //     } catch {
// // //       setAlertMessage("Network error. Try again.");
// // //     }
// // //   };

// // //   const handleOtpSubmit = async () => {
// // //     try {
// // //       const res = await fetch("https://bhismbackend.hsdev.workers.dev/otp/verify/phone", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ phone: phone || abhaId, otp: otp.join("") }),
// // //       });
// // //       const data = await res.json();

// // //       if (data.message === "OTP verified successfully") {
// // //         localStorage.setItem("token", data.token);
// // //         History.push("/landing");
// // //       } else setAlertMessage("Invalid OTP.");
// // //     } catch {
// // //       setAlertMessage("Error verifying OTP.");
// // //     }
// // //   };

// // //   return (
// // //     <IonPage>
// // //       <IonContent fullscreen>

// // //         {/* MATCHED USER CHOICE STYLE */}
// // //         <div
// // //           className="flex justify-center items-center h-full bg-gradient-to-r from-blue-50 via-blue-100 to-green-50"
// // //           style={{
// // //             backgroundImage: `url(${loginbg})`,
// // //             backgroundSize: "cover",
// // //             backgroundPosition: "center",
// // //           }}
// // //         >
// // //           <div className="w-11/12 max-w-lg shadow-lg p-6 bg-white rounded-lg">
            
// // //             <div className="text-center mb-6">
// // //               <h1 className="text-4xl font-extrabold text-blue-600 tracking-wide">
// // //                 Login <span className="text-green-500">USER</span>
// // //               </h1>
// // //               <p className="text-gray-600 mt-2 text-lg font-light italic">
// // //                 Continue to your dashboard
// // //               </p>
// // //             </div>

// // //             {/* SEGMENTS */}
// // //             <IonSegment
// // //               value={segment}
// // //               onIonChange={(e) => {
// // //                 setSegment(e.detail.value as any);
// // //                 setShowPassword(false);
// // //                 setShowOtp(false);
// // //               }}
// // //               className="rounded-lg overflow-hidden shadow-sm"
// // //             >
// // //               <IonSegmentButton value="mobile">
// // //                 <IonLabel className="text-sm">Mobile</IonLabel>
// // //               </IonSegmentButton>

// // //               <IonSegmentButton value="abha">
// // //                 <IonLabel className="text-sm">ABHA ID</IonLabel>
// // //               </IonSegmentButton>
// // //             </IonSegment>

// // //             <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-4">

// // //               {/* MOBILE INPUT */}
// // //               {segment === "mobile" && (
// // //                 <IonItem className="rounded-lg border border-gray-300">
// // //                   <IonInput
// // //                     ref={async (phoneRef) => {
// // //                       if (phoneRef) {
// // //                         const input = await phoneRef.getInputElement();
// // //                         phoneMask(input);
// // //                       }
// // //                     }}
// // //                     type="tel"
// // //                     value={phoneMasked}
// // //                     onIonInput={(e) => handleInputChange(e.detail.value ?? "")}
// // //                     label="Mobile Number"
// // //                     labelPlacement="floating"
// // //                   />
// // //                 </IonItem>
// // //               )}

// // //               {/* ABHA INPUT */}
// // //               {segment === "abha" && (
// // //                 <IonItem className="rounded-lg border border-gray-300">
// // //                   <IonInput
// // //                     placeholder="Enter ABHA ID"
// // //                     value={abhaId}
// // //                     onIonChange={(e) => setAbhaId(e.detail.value ?? "")}
// // //                     label="ABHA ID"
// // //                     labelPlacement="floating"
// // //                   />
// // //                 </IonItem>
// // //               )}

// // //               {/* BEFORE PASSWORD/OTP */}
// // //               {!showPassword && !showOtp && (
// // //                 <>
// // //                   <button
// // //                     onClick={() => setShowPassword(true)}
// // //                     className="w-full py-3 text-lg bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition-transform hover:scale-105"
// // //                   >
// // //                     Login with Password
// // //                   </button>

// // //                   <button
// // //                     onClick={() => setShowOtp(true)}
// // //                     className="w-full py-3 text-lg bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg shadow-md transition-transform hover:scale-105"
// // //                   >
// // //                     Login with OTP
// // //                   </button>

// // //                   <div className="text-center mt-6">
// // //                     <IonText color="medium">
// // //                       <p>
// // //                         Don't have an Account?{" "}
// // //                         <Link className="text-blue-500" to="/signup">
// // //                           Create one
// // //                         </Link>
// // //                       </p>
// // //                     </IonText>
// // //                   </div>
// // //                 </>
// // //               )}

// // //               {/* PASSWORD LOGIN */}
// // //               {showPassword && (
// // //                 <>
// // //                   <IonItem className="rounded-lg border border-gray-300">
// // //                     <IonInput
// // //                       type="password"
// // //                       placeholder="Enter password"
// // //                       value={password}
// // //                       onIonChange={(e) => setPassword(e.detail.value ?? "")}
// // //                     >
// // //                       <IonInputPasswordToggle slot="end" />
// // //                     </IonInput>
// // //                   </IonItem>

// // //                   <div className="flex justify-end mt-1">
// // //                     <Link
// // //                       to="/forgotpassword"
// // //                       className="text-sm text-blue-600 hover:underline"
// // //                     >
// // //                       Forgot Password?
// // //                     </Link>
// // //                   </div>

// // //                   <button
// // //                     onClick={() => setSubmit(true)}
// // //                     className="w-full py-3 text-lg bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition-transform hover:scale-105"
// // //                   >
// // //                     Login
// // //                   </button>
// // //                 </>
// // //               )}

// // //               {/* OTP LOGIN */}
// // //               {showOtp && (
// // //                 <>
// // //                   <PinInput
// // //                     values={otp}
// // //                     onChange={(v, index, all) => {
// // //                       const arr = [...all];
// // //                       arr[index] = typeof v === "string" ? v : v[0];
// // //                       setOtp(arr);
// // //                     }}
// // //                     size="lg"
// // //                     containerClassName="justify-center mt-4"
// // //                   />

// // //                   <button
// // //                     onClick={handleOtpSubmit}
// // //                     className="w-full py-3 text-lg bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition-transform hover:scale-105"
// // //                   >
// // //                     Verify OTP
// // //                   </button>
// // //                 </>
// // //               )}

// // //             </form>
// // //           </div>
// // //         </div>

// // //         <IonAlert
// // //           isOpen={!!alertMessage}
// // //           onDidDismiss={() => setAlertMessage(null)}
// // //           header="Alert"
// // //           message={alertMessage || ""}
// // //           buttons={["OK"]}
// // //         />
// // //       </IonContent>
// // //     </IonPage>
// // //   );
// // // };

// // // export default LoginForm;

// // import React, { useState, useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import {
// //   IonContent,
// //   IonPage,
// //   IonSegment,
// //   IonSegmentButton,
// //   IonLabel,
// //   IonInput,
// //   IonButton,
// //   IonItem,
// //   IonText,
// //   IonAlert,
// //   IonInputPasswordToggle,
// // } from "@ionic/react";
// // import { PinInput } from "react-input-pin-code";
// // import { useMaskito } from "@maskito/react";
// // import options from "./mask";
// // import loginbg from "../images/login.png";
// // import { useHistory } from "react-router-dom";

// // const LoginForm: React.FC = () => {
// //   const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
// //   const [showPassword, setShowPassword] = useState<boolean>(false);
// //   const [showOtp, setShowOtp] = useState<boolean>(false);
// //   const [phoneMasked, setPhoneMasked] = useState<string>("");
// //   const [phone, setCleanNumber] = useState<string>("");
// //   const [password, setPassword] = useState<string>("");
// //   const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
// //   const [abhaId, setAbhaId] = useState<string>("");
// //   const [submit, setSubmit] = useState<boolean>(false);
// //   const [alertMessage, setAlertMessage] = useState<string | null>(null);

// //   const History = useHistory();
// //   const phoneMask = useMaskito({ options });

// //   // format phone input and keep clean number
// //   const handleInputChange = (value: string) => {
// //     const formatted = value;
// //     const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
// //     setPhoneMasked(formatted);
// //     setCleanNumber(clean);
// //   };

// //   // When submit toggles and password exists, call login (same behaviour as original)
// //   useEffect(() => {
// //     if (submit && (phone || abhaId) && password) {
// //       handleLogin(phone || abhaId, password);
// //       setSubmit(false);
// //     }
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [submit, phone, abhaId, password]);

// //   // Send OTP to phone (same endpoint)
// //   const handleLoginWithOtpClick = async () => {
// //     // ensure phone is set from masked value
// //     if (phoneMasked && !phone) {
// //       const clean = phoneMasked.replace(/\s+/g, "").replace(/^\+91/, "");
// //       setCleanNumber(clean);
// //     }

// //     try {
// //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/phone", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ phone: phone || abhaId }),
// //       });

// //       if (response.ok) {
// //         setAlertMessage(
// //           `OTP sent successfully to your mobile number XXXXXXX${(phone || phoneMasked || "").slice(-3)}`
// //         );
// //         setShowOtp(true);
// //       } else {
// //         setShowOtp(false);
// //         setAlertMessage(
// //           `Failed to send OTP to your mobile number.`
// //         );
// //       }
// //     } catch (error) {
// //       setAlertMessage("An error occurred while sending OTP");
// //     }
// //   };

// //   // Normal login with password (same endpoint)
// //   const handleLogin = async (currentIdentifier: string, currentPassword: string) => {
// //     try {
// //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/auth/signin", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify({
// //           phone: currentIdentifier,
// //           password: currentPassword,
// //         }),
// //       });
// //       const data = await response.json();

// //       if (response.ok) {
// //         localStorage.setItem("token", data.token);
// //         History.push("/landing");
// //       } else {
// //         if (data.message === "Invalid credentials") {
// //           setAlertMessage("Invalid credentials");
// //         } else if (data.message === "User not found") {
// //           setAlertMessage("User not found, please sign in");
// //         } else {
// //           setAlertMessage("An error occurred. Please try again.");
// //         }
// //       }
// //     } catch (error) {
// //       setAlertMessage("An error occurred. Please try again.");
// //     }
// //   };

// //   // Verify OTP (same endpoint)
// //   const handleOtpSubmit = async () => {
// //     try {
// //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/verify/phone", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify({
// //           phone: phone || abhaId,
// //           otp: otp.join(""),
// //         }),
// //       });

// //       const data = await response.json();

// //       if (data.message === "OTP verified successfully") {
// //         localStorage.setItem("token", data.token);
// //         History.push("/landing");
// //       } else {
// //         setAlertMessage("Invalid OTP. Please try again.");
// //       }
// //     } catch (error) {
// //       setAlertMessage("An error occurred while verifying OTP");
// //     }
// //   };

// //   return (
// //     <IonPage>
// //       <IonContent fullscreen>

// //         {/* MAIN CENTERED LAYOUT — green themed, clean, no blur */}
// //         <div
// //           className="min-h-screen flex items-center justify-center bg-green-50 px-4"
// //           /* If you want the image background back, uncomment and tweak below:
// //              style={{
// //                backgroundImage: `url(${loginbg})`,
// //                backgroundSize: "cover",
// //                backgroundPosition: "center",
// //              }}
// //           */
// //         >
// //           {/* Card */}
// //           <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-green-100 p-6">

// //             {/* Header */}
// //             <div className="text-center mb-6">
// //               <h1 className="text-3xl font-extrabold text-green-700">
// //                 Welcome Back
// //               </h1>
// //               <p className="text-sm text-gray-500 mt-1">
// //                 Sign in to access your dashboard
// //               </p>
// //             </div>

// //             {/* Segment tabs */}
// //             <IonSegment
// //               value={segment}
// //               onIonChange={(e) => {
// //                 setSegment(e.detail.value as any);
// //                 setShowPassword(false);
// //                 setShowOtp(false);
// //               }}
// //               className="rounded-full overflow-hidden bg-green-50 border border-green-100"
// //             >
// //               <IonSegmentButton value="mobile">
// //                 <IonLabel className="text-sm">Mobile</IonLabel>
// //               </IonSegmentButton>
// //               <IonSegmentButton value="abha">
// //                 <IonLabel className="text-sm">ABHA ID</IonLabel>
// //               </IonSegmentButton>
// //             </IonSegment>

// //             {/* Form */}
// //             <form onSubmit={(e) => e.preventDefault()} className="mt-5 space-y-4">

// //               {segment === "mobile" && (
// //                 <IonItem className="rounded-lg border border-gray-200">
// //                   <IonInput
// //                     ref={async (phoneRef) => {
// //                       if (phoneRef) {
// //                         const input = await phoneRef.getInputElement();
// //                         phoneMask(input);
// //                       }
// //                     }}
// //                     type="tel"
// //                     value={phoneMasked}
// //                     onIonInput={(e) => handleInputChange(e.detail.value ?? "")}
// //                     label="Mobile Number"
// //                     labelPlacement="floating"
// //                   />
// //                 </IonItem>
// //               )}

// //               {segment === "abha" && (
// //                 <IonItem className="rounded-lg border border-gray-200">
// //                   <IonInput
// //                     type="text"
// //                     placeholder="Enter your ABHA ID"
// //                     value={abhaId}
// //                     onIonChange={(e) => setAbhaId(e.detail.value ?? "")}
// //                     label="ABHA ID"
// //                     labelPlacement="floating"
// //                   />
// //                 </IonItem>
// //               )}

// //               {/* If neither password nor OTP is active show primary actions */}
// //               {!showPassword && !showOtp && (
// //                 <>
// //                   <button
// //                     type="button"
// //                     onClick={() => setShowPassword(true)}
// //                     className="w-full py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
// //                   >
// //                     Login with Password
// //                   </button>

// //                   <button
// //                     type="button"
// //                     onClick={handleLoginWithOtpClick}
// //                     className="w-full py-3 rounded-lg bg-white text-green-700 border border-green-100 font-medium hover:bg-green-50 transition"
// //                   >
// //                     Login with OTP
// //                   </button>

// //                   <div className="text-center mt-4">
// //                     <IonText className="text-sm text-gray-500">
// //                       Don't have an account?{" "}
// //                       <Link to="/signup" className="text-green-600 font-medium hover:underline">
// //                         Create one
// //                       </Link>
// //                     </IonText>
// //                   </div>
// //                 </>
// //               )}

// //               {/* Password flow */}
// //               {showPassword && (
// //                 <>
// //                   <IonItem className="rounded-lg border border-gray-200">
// //                     <IonInput
// //                       type="password"
// //                       placeholder="Enter your password"
// //                       value={password}
// //                       onIonChange={(e) => setPassword(e.detail.value ?? "")}
// //                     >
// //                       <IonInputPasswordToggle slot="end" />
// //                     </IonInput>
// //                   </IonItem>

// //                   <div className="flex justify-between items-center">
// //                     <div></div>
// //                     <Link to="/forgotpassword" className="text-sm text-green-600 hover:underline">
// //                       Forgot Password?
// //                     </Link>
// //                   </div>

// //                   <button
// //                     type="button"
// //                     onClick={() => setSubmit(true)}
// //                     className="w-full py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
// //                   >
// //                     Login
// //                   </button>
// //                 </>
// //               )}

// //               {/* OTP flow */}
// //               {showOtp && (
// //                 <>
// //                   <div className="flex justify-center mt-2">
// //                     <PinInput
// //                       values={otp}
// //                       onChange={(value: string | string[], index: number, allValues: string[]) => {
// //                         const newOtp = [...allValues];
// //                         newOtp[index] = typeof value === "string" ? value : value[0];
// //                         setOtp(newOtp);
// //                       }}
// //                       size="lg"
// //                       containerClassName="justify-center"
// //                       inputClassName="mx-2"
// //                     />
// //                   </div>

// //                   <button
// //                     type="button"
// //                     onClick={handleOtpSubmit}
// //                     className="w-full py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
// //                   >
// //                     Verify OTP
// //                   </button>
// //                 </>
// //               )}

// //             </form>
// //           </div>
// //         </div>

// //         {/* Alerts */}
// //         <IonAlert
// //           isOpen={!!alertMessage}
// //           onDidDismiss={() => setAlertMessage(null)}
// //           header="Alert"
// //           message={alertMessage || ""}
// //           buttons={["OK"]}
// //         />
// //       </IonContent>
// //     </IonPage>
// //   );
// // };

// // export default LoginForm;

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import {
//   IonContent,
//   IonPage,
//   IonSegment,
//   IonSegmentButton,
//   IonLabel,
//   IonInput,
//   IonButton,
//   IonItem,
//   IonText,
//   IonAlert,
//   IonInputPasswordToggle,
// } from "@ionic/react";
// import { PinInput } from "react-input-pin-code";
// import { useMaskito } from "@maskito/react";
// import options from "./mask";
// import { useHistory } from "react-router-dom";

// const LoginForm: React.FC = () => {
//   const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
//   const [showPassword, setShowPassword] = useState<boolean>(false);
//   const [showOtp, setShowOtp] = useState<boolean>(false);
//   const [phoneMasked, setPhoneMasked] = useState<string>("");
//   const [phone, setCleanNumber] = useState<string>("");
//   const [password, setPassword] = useState<string>("");
//   const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
//   const [abhaId, setAbhaId] = useState<string>("");
//   const [submit, setSubmit] = useState<boolean>(false);
//   const [alertMessage, setAlertMessage] = useState<string | null>(null);

//   const History = useHistory();
//   const phoneMask = useMaskito({ options });

//   // format phone input and keep clean number
//   const handleInputChange = (value: string) => {
//     const formatted = value;
//     const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
//     setPhoneMasked(formatted);
//     setCleanNumber(clean);
//   };

//   // When submit toggles and password exists, call login (same behaviour as original)
//   useEffect(() => {
//     if (submit && (phone || abhaId) && password) {
//       handleLogin(phone || abhaId, password);
//       setSubmit(false);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [submit, phone, abhaId, password]);

//   // Send OTP to phone (same endpoint)
//   const handleLoginWithOtpClick = async () => {
//     // ensure phone is set from masked value
//     if (phoneMasked && !phone) {
//       const clean = phoneMasked.replace(/\s+/g, "").replace(/^\+91/, "");
//       setCleanNumber(clean);
//     }

//     try {
//       const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/phone", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ phone: phone || abhaId }),
//       });

//       if (response.ok) {
//         setAlertMessage(
//           `OTP sent successfully to your mobile number XXXXXXX${(phone || phoneMasked || "").slice(-3)}`
//         );
//         setShowOtp(true);
//       } else {
//         setShowOtp(false);
//         setAlertMessage(
//           `Failed to send OTP to your mobile number.`
//         );
//       }
//     } catch (error) {
//       setAlertMessage("An error occurred while sending OTP");
//     }
//   };

//   // Normal login with password (same endpoint)
//   const handleLogin = async (currentIdentifier: string, currentPassword: string) => {
//     try {
//       const response = await fetch("https://bhismbackend.hsdev.workers.dev/auth/signin", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           phone: currentIdentifier,
//           password: currentPassword,
//         }),
//       });
//       const data = await response.json();

//       if (response.ok) {
//         localStorage.setItem("token", data.token);
//         History.push("/landing");
//       } else {
//         if (data.message === "Invalid credentials") {
//           setAlertMessage("Invalid credentials");
//         } else if (data.message === "User not found") {
//           setAlertMessage("User not found, please sign in");
//         } else {
//           setAlertMessage("An error occurred. Please try again.");
//         }
//       }
//     } catch (error) {
//       setAlertMessage("An error occurred. Please try again.");
//     }
//   };

//   // Verify OTP (same endpoint)
//   const handleOtpSubmit = async () => {
//     try {
//       const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/verify/phone", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           phone: phone || abhaId,
//           otp: otp.join(""),
//         }),
//       });

//       const data = await response.json();

//       if (data.message === "OTP verified successfully") {
//         localStorage.setItem("token", data.token);
//         History.push("/landing");
//       } else {
//         setAlertMessage("Invalid OTP. Please try again.");
//       }
//     } catch (error) {
//       setAlertMessage("An error occurred while verifying OTP");
//     }
//   };

//   return (
//     <IonPage>
//       <IonContent fullscreen>
//         {/* DARK GRADIENT BACKGROUND WITH ANIMATED ELEMENTS */}
//         <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
          
//           {/* Background Elements */}
//           <div className="absolute inset-0 opacity-10">
//             <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
//             <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-green-500 rounded-full blur-3xl"></div>
//             <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
//           </div>

//           {/* GLASS MORPHISM CARD */}
//           <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8 relative z-10">
            
//             {/* Header */}
//             <div className="text-center mb-8">
//               <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 mb-4">
//                 <span className="text-xl font-bold text-white">QM</span>
//               </div>
//               <h1 className="text-3xl font-bold text-white mb-2">
//                 Welcome Back
//               </h1>
//               <p className="text-gray-300 text-sm">
//                 Sign in to access your dashboard
//               </p>
//             </div>

//             {/* Segment tabs - Glass style */}
//             <IonSegment
//               value={segment}
//               onIonChange={(e) => {
//                 setSegment(e.detail.value as any);
//                 setShowPassword(false);
//                 setShowOtp(false);
//               }}
//               className="rounded-full overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 mb-6"
//             >
//               <IonSegmentButton value="mobile" className="rounded-l-full">
//                 <IonLabel className="text-sm text-white">Mobile</IonLabel>
//               </IonSegmentButton>
//               <IonSegmentButton value="abha" className="rounded-r-full">
//                 <IonLabel className="text-sm text-white">ABHA ID</IonLabel>
//               </IonSegmentButton>
//             </IonSegment>

//             {/* Form */}
//             <form onSubmit={(e) => e.preventDefault()} className="space-y-4">

//               {segment === "mobile" && (
//                 <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
//                   <IonInput
//                     ref={async (phoneRef) => {
//                       if (phoneRef) {
//                         const input = await phoneRef.getInputElement();
//                         phoneMask(input);
//                       }
//                     }}
//                     type="tel"
//                     value={phoneMasked}
//                     onIonInput={(e) => handleInputChange(e.detail.value ?? "")}
//                     label="Mobile Number"
//                     labelPlacement="floating"
//                     className="text-white"
//                     color="light"
//                   />
//                 </IonItem>
//               )}

//               {segment === "abha" && (
//                 <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
//                   <IonInput
//                     type="text"
//                     placeholder="Enter your ABHA ID"
//                     value={abhaId}
//                     onIonChange={(e) => setAbhaId(e.detail.value ?? "")}
//                     label="ABHA ID"
//                     labelPlacement="floating"
//                     className="text-white"
//                     color="light"
//                   />
//                 </IonItem>
//               )}

//               {/* If neither password nor OTP is active show primary actions */}
//               {!showPassword && !showOtp && (
//                 <>
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(true)}
//                     className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
//                   >
//                     Login with Password
//                   </button>

//                   <button
//                     type="button"
//                     onClick={handleLoginWithOtpClick}
//                     className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
//                   >
//                     Login with OTP
//                   </button>

//                   <div className="text-center pt-4">
//                     <IonText className="text-sm text-gray-300">
//                       Don't have an account?{" "}
//                       <Link to="/signup" className="text-blue-400 font-medium hover:text-blue-300 transition-colors">
//                         Create one
//                       </Link>
//                     </IonText>
//                   </div>
//                 </>
//               )}

//               {/* Password flow */}
//               {showPassword && (
//                 <>
//                   <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
//                     <IonInput
//                       type="password"
//                       placeholder="Enter your password"
//                       value={password}
//                       onIonChange={(e) => setPassword(e.detail.value ?? "")}
//                       className="text-white"
//                       color="light"
//                     >
//                       <IonInputPasswordToggle slot="end" color="light" />
//                     </IonInput>
//                   </IonItem>

//                   <div className="flex justify-between items-center">
//                     <div></div>
//                     <Link to="/forgotpassword" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
//                       Forgot Password?
//                     </Link>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => setSubmit(true)}
//                     className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
//                   >
//                     Login
//                   </button>
//                 </>
//               )}

//               {/* OTP flow */}
//               {showOtp && (
//                 <>
//                   <div className="flex justify-center my-4">
//                     <PinInput
//                       values={otp}
//                       onChange={(value: string | string[], index: number, allValues: string[]) => {
//                         const newOtp = [...allValues];
//                         newOtp[index] = typeof value === "string" ? value : value[0];
//                         setOtp(newOtp);
//                       }}
//                       size="lg"
//                       containerClassName="justify-center"
//                       inputClassName="mx-2 bg-white/5 border border-white/10 text-white rounded-lg"
//                     />
//                   </div>

//                   <button
//                     type="button"
//                     onClick={handleOtpSubmit}
//                     className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
//                   >
//                     Verify OTP
//                   </button>
//                 </>
//               )}

//             </form>
//           </div>
//         </div>

//         {/* Alerts */}
//         <IonAlert
//           isOpen={!!alertMessage}
//           onDidDismiss={() => setAlertMessage(null)}
//           header="Alert"
//           message={alertMessage || ""}
//           buttons={["OK"]}
//         />
//       </IonContent>
//     </IonPage>
//   );
// };

// export default LoginForm;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  IonContent,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonInput,
  IonButton,
  IonItem,
  IonText,
  IonAlert,
  IonInputPasswordToggle,
} from "@ionic/react";
import { PinInput } from "react-input-pin-code";
import { useMaskito } from "@maskito/react";
import options from "./mask";
import { useHistory } from "react-router-dom";

const LoginForm: React.FC = () => {
  const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showOtp, setShowOtp] = useState<boolean>(false);
  const [phoneMasked, setPhoneMasked] = useState<string>("");
  const [phone, setCleanNumber] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [abhaId, setAbhaId] = useState<string>("");
  const [submit, setSubmit] = useState<boolean>(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const History = useHistory();
  const phoneMask = useMaskito({ options });

  // format phone input and keep clean number
  const handleInputChange = (value: string) => {
    const formatted = value;
    const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
    setPhoneMasked(formatted);
    setCleanNumber(clean);
  };

  // When submit toggles and password exists, call login (same behaviour as original)
  useEffect(() => {
    if (submit && (phone || abhaId) && password) {
      handleLogin(phone || abhaId, password);
      setSubmit(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submit, phone, abhaId, password]);

  // Send OTP to phone (same endpoint)
  const handleLoginWithOtpClick = async () => {
    // ensure phone is set from masked value
    if (phoneMasked && !phone) {
      const clean = phoneMasked.replace(/\s+/g, "").replace(/^\+91/, "");
      setCleanNumber(clean);
    }

    try {
      const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/phone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone || abhaId }),
      });

      if (response.ok) {
        setAlertMessage(
          `OTP sent successfully to your mobile number XXXXXXX${(phone || phoneMasked || "").slice(-3)}`
        );
        setShowOtp(true);
      } else {
        setShowOtp(false);
        setAlertMessage(
          `Failed to send OTP to your mobile number.`
        );
      }
    } catch (error) {
      setAlertMessage("An error occurred while sending OTP");
    }
  };

  // Normal login with password (same endpoint)
  const handleLogin = async (currentIdentifier: string, currentPassword: string) => {
    try {
      const response = await fetch("https://bhismbackend.hsdev.workers.dev/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: currentIdentifier,
          password: currentPassword,
        }),
      });
      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        History.push("/landing");
      } else {
        if (data.message === "Invalid credentials") {
          setAlertMessage("Invalid credentials");
        } else if (data.message === "User not found") {
          setAlertMessage("User not found, please sign in");
        } else {
          setAlertMessage("An error occurred. Please try again.");
        }
      }
    } catch (error) {
      setAlertMessage("An error occurred. Please try again.");
    }
  };

  // Verify OTP (same endpoint)
  const handleOtpSubmit = async () => {
    try {
      const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/verify/phone", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: phone || abhaId,
          otp: otp.join(""),
        }),
      });

      const data = await response.json();

      if (data.message === "OTP verified successfully") {
        localStorage.setItem("token", data.token);
        History.push("/landing");
      } else {
        setAlertMessage("Invalid OTP. Please try again.");
      }
    } catch (error) {
      setAlertMessage("An error occurred while verifying OTP");
    }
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
                <span className="text-xl font-bold text-white">QM</span>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Welcome Back
              </h1>
              <p className="text-gray-300 text-sm">
                Sign in to access your dashboard
              </p>
            </div>

            {/* Segment tabs - Glass style */}
            <IonSegment
              value={segment}
              onIonChange={(e) => {
                setSegment(e.detail.value as any);
                setShowPassword(false);
                setShowOtp(false);
              }}
              className="rounded-full overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 mb-6"
            >
              <IonSegmentButton value="mobile" className="rounded-l-full">
                <IonLabel className="text-sm text-white">Mobile</IonLabel>
              </IonSegmentButton>
              <IonSegmentButton value="abha" className="rounded-r-full">
                <IonLabel className="text-sm text-white">ABHA ID</IonLabel>
              </IonSegmentButton>
            </IonSegment>

            {/* Form */}
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">

              {segment === "mobile" && (
                <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                  <IonInput
                    ref={async (phoneRef) => {
                      if (phoneRef) {
                        const input = await phoneRef.getInputElement();
                        phoneMask(input);
                      }
                    }}
                    type="tel"
                    value={phoneMasked}
                    onIonInput={(e) => handleInputChange(e.detail.value ?? "")}
                    label="Mobile Number"
                    labelPlacement="floating"
                    className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                    style={{ color: 'white' }}
                  />
                </IonItem>
              )}

              {segment === "abha" && (
                <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                  <IonInput
                    type="text"
                    placeholder="Enter your ABHA ID"
                    value={abhaId}
                    onIonChange={(e) => setAbhaId(e.detail.value ?? "")}
                    label="ABHA ID"
                    labelPlacement="floating"
                    className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                    style={{ color: 'white' }}
                  />
                </IonItem>
              )}

              {/* If neither password nor OTP is active show primary actions */}
              {!showPassword && !showOtp && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowPassword(true)}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Login with Password
                  </button>

                  <button
                    type="button"
                    onClick={handleLoginWithOtpClick}
                    className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                  >
                    Login with OTP
                  </button>

                  <div className="text-center pt-4">
                    <IonText className="text-sm text-gray-300">
                      Don't have an account?{" "}
                      <Link to="/signup" className="text-blue-400 font-medium hover:text-blue-300 transition-colors">
                        Create one
                      </Link>
                    </IonText>
                  </div>
                </>
              )}

              {/* Password flow */}
              {showPassword && (
                <>
                  <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                    <IonInput
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onIonChange={(e) => setPassword(e.detail.value ?? "")}
                      className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                      style={{ color: 'white' }}
                    >
                      <IonInputPasswordToggle slot="end" color="light" />
                    </IonInput>
                  </IonItem>

                  <div className="flex justify-between items-center">
                    <div></div>
                    <Link to="/forgotpassword" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                      Forgot Password?
                    </Link>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmit(true)}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Login
                  </button>
                </>
              )}

              {/* OTP flow */}
              {showOtp && (
                <>
                  <div className="flex justify-center my-4">
                    <PinInput
                      values={otp}
                      onChange={(value: string | string[], index: number, allValues: string[]) => {
                        const newOtp = [...allValues];
                        newOtp[index] = typeof value === "string" ? value : value[0];
                        setOtp(newOtp);
                      }}
                      size="lg"
                      containerClassName="justify-center"
                      inputClassName="mx-2 bg-white/5 border border-white/10 text-white rounded-lg"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleOtpSubmit}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Verify OTP
                  </button>
                </>
              )}

            </form>
          </div>
        </div>

        {/* Alerts */}
        <IonAlert
          isOpen={!!alertMessage}
          onDidDismiss={() => setAlertMessage(null)}
          header="Alert"
          message={alertMessage || ""}
          buttons={["OK"]}
        />
      </IonContent>
    </IonPage>
  );
};

export default LoginForm;