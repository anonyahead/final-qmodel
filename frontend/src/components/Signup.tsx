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
// //   IonToast,
// // } from "@ionic/react";
// // import { PinInput } from "react-input-pin-code";
// // import { useMaskito } from "@maskito/react";
// // import options from "./mask";
// // import loginbg from "../images/login.png";
// // import { useHistory } from "react-router-dom";
// // import "../theme/tailwind.css"; // Import the Tailwind CSS file

// // const SignupForm: React.FC = () => {
// //   const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
// //   const [showOtp, setShowOtp] = useState<boolean>(false);
// //   const [phoneMasked, setPhoneMasked] = useState<string>("");
// //   const [phone, setCleanNumber] = useState("");
// //   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
// //   const [abhaId, setAbhaId] = useState(""); // State for ABHA ID
// //   const [password, setPassword] = useState("");
// //   const [confirmPassword, setConfirmPassword] = useState("");
// //   const [submit, setSubmit] = useState(false);
// //   const [alertMessage, setAlertMessage] = useState<string | null>(null);
// //   const [showPasswordFields, setShowPasswordFields] = useState<boolean>(false); // New state to control password fields visibility
// //   const [disableFeilds, setDisableFields] = useState<boolean>(false);
// //   const [showNameInput, setShowNameInput] = useState<boolean>(false);
// //   const [firstname, setFirstname] = useState("");
// //   const [lastname, setLastname] = useState("");
// //   const [email, setEmail] = useState("");

// //   const History = useHistory();

// //   const handleInputChange = (value: string) => {
// //     const formatted = value;
// //     const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
// //     setPhoneMasked(formatted);
// //     setCleanNumber(clean);
// //   };

// //   const handleSubmit = (e: { preventDefault: () => void }) => {
// //     e.preventDefault();
// //     if (showOtp && password && confirmPassword) {
// //       if (password === confirmPassword) {
// //         handleSignup();
// //       } else {
// //         setAlertMessage("Passwords do not match");
// //       }
// //     } else if (!showOtp) {
// //       setSubmit(true);
// //     }
// //   };

// //   useEffect(() => {
// //     if (submit && (phone || abhaId)) {
// //       handleSendOtp(phone || abhaId);
// //       setSubmit(false);
// //     }
// //   }, [submit, phone, abhaId]);

// //   const handleSegmentChange = (e: CustomEvent) => {
// //     setSegment(e.detail.value as "mobile" | "abha");
// //     setShowOtp(false);
// //     setShowPasswordFields(false);
// //     setShowNameInput(false);
// //   };

// //   const handlePassword = () => {
// //     if (password === confirmPassword) {
// //       setShowNameInput(true);
// //       setShowPasswordFields(false);
// //     } else {
// //       setAlertMessage("Passwords do not match");
// //     }
// //   };

// //   const handleSendOtp = async (phone: string) => {
// //     try {
// //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/phone", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ phone: phone }),
// //       });

// //       if (response.ok) {     
// //         setDisableFields(true);
// //         setShowOtp(true);
// //       } else {
// //         setShowOtp(false);
// //         setAlertMessage(
// //           `Failed to send OTP to your mobile number XXXXXXX${phone.slice(-3)}`
// //         );
// //       }
// //     } catch (error) {
// //       console.log("error: ", error);
// //       setAlertMessage("An error occurred while sending OTP");
// //     }
// //   };

// //   const handleOtpSubmit = async () => {
// //     try {
// //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/verify/phone", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({
// //           phone: phone || abhaId,
// //           otp: otp.join(""),
// //         }),
// //       });

// //       const data = await response.json();

// //       if (data.message === "OTP verified successfully") {
// //         setShowOtp(false); // Hide OTP fields after successful verification
// //         setShowPasswordFields(true); // Show password fields after successful OTP verification
// //       } else {
// //         setAlertMessage("Invalid OTP. Please try again.");
// //       }
// //     } catch (error) {
// //       setAlertMessage("An error occurred while verifying OTP");
// //     }
// //   };

// //   const handleSignup = async () => {
// //     try {
// //       console.log("body: ", { phone, password: confirmPassword, firstName: firstname, lastName: lastname, email, abhaid: abhaId });
// //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/auth/signup", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ phone, password: confirmPassword, firstName: firstname, lastName: lastname, email, abhaid: abhaId }),
// //       });

// //       if (response.ok) {
// //         History.push("/landing");
// //       } else {
// //         setAlertMessage("Signup failed. Please try again.");
// //       }
// //     } catch (error) {
// //       setAlertMessage("An error occurred during signup");
// //     }
// //   };

// //   const phoneMask = useMaskito({ options });

// //   return (
// //     <IonPage>
// //       <IonContent className="ion-padding" fullscreen>
// //         <div
// //           className="form-wrapper flex justify-center items-center h-full fixed inset-0"
// //           style={{
// //             backgroundImage: `url(${loginbg})`,
// //             backgroundRepeat: "no-repeat",
// //             backgroundPosition: "center",
// //             backgroundSize: "cover",
// //             position: "fixed",
// //           }}
// //         >
// //           <div className="w-11/12 max-w-lg shadow-lg p-6 bg-white rounded-lg">
// //             <h2 className="text-center text-2xl font-bold mb-4">Sign Up</h2>
// //             <IonSegment
// //               value={segment}
// //               onIonChange={handleSegmentChange}
// //               color="primary"
// //             >
// //               <IonSegmentButton value="mobile">
// //                 <IonLabel>Sign Up via Mobile</IonLabel>
// //               </IonSegmentButton>
// //               <IonSegmentButton
// //                 value="abha"
// //                 disabled={segment === "mobile" && disableFeilds ? true : false}
// //               >
// //                 <IonLabel>Sign Up by ABHA</IonLabel>
// //               </IonSegmentButton>
// //             </IonSegment>

// //             <div className="mt-4">
// //               <form onSubmit={handleSubmit}>
// //                 {segment === "mobile" &&
// //                   !showPasswordFields &&
// //                   !showNameInput && (
// //                     <>
// //                       <IonItem>
// //                         <IonInput
// //                           ref={async (phoneRef) => {
// //                             if (phoneRef) {
// //                               const input = await phoneRef.getInputElement();
// //                               phoneMask(input);
// //                             }
// //                           }}
// //                           type="tel"
// //                           value={phoneMasked}
// //                           onIonInput={(e) =>
// //                             handleInputChange(e.detail.value ?? "")
// //                           }
// //                           label="Mobile Number"
// //                           labelPlacement="floating"
// //                           inputmode="tel"
// //                           maxlength={15}
// //                           disabled={disableFeilds}
// //                         />
// //                       </IonItem>
// //                     </>
// //                   )}

// //                 {!showOtp && !showPasswordFields && !showNameInput && (
// //                   <>
// //                     <IonButton
// //                       expand="full"
// //                       className="mt-4"
// //                       onClick={handleSubmit}
// //                     >
// //                       Send OTP
// //                     </IonButton>
// //                     <div className="text-center mt-6">
// //                       <IonText color="medium">
// //                         <p>
// //                           Already have an Account?{" "}
// //                           <Link to="/login" className="text-blue-500">
// //                             Login
// //                           </Link>
// //                         </p>
// //                       </IonText>
// //                     </div>
// //                   </>
// //                 )}

// //                 {segment === "abha" && !showOtp && !showPasswordFields && (
// //                   <>
// //                     <IonItem>
// //                       <IonInput
// //                         type="text"
// //                         placeholder="Enter your ABHA ID"
// //                         value={abhaId}
// //                         onIonInput={(e) => setAbhaId(e.detail.value ?? "")}
// //                         label="ABHA ID"
// //                         labelPlacement="floating"
// //                       />
// //                     </IonItem>
// //                     <IonButton
// //                       expand="full"
// //                       className="mt-4"
// //                       onClick={handleSubmit}
// //                     >
// //                       Send OTP
// //                     </IonButton>
// //                     <div className="text-center mt-6">
// //                       <IonText color="medium">
// //                         <p>
// //                           Don't have an ABHA ID?{" "}
// //                           <a
// //                             href="https://abha.abdm.gov.in/abha/v3/register"
// //                             target="_blank"
// //                             rel="noopener noreferrer"
// //                             className="text-blue-500"
// //                           >
// //                             Create one
// //                           </a>
// //                         </p>
// //                       </IonText>
// //                     </div>
// //                   </>
// //                 )}

// //                 {showOtp && (
// //                   <>
// //                     <PinInput
// //                       values={otp}
// //                       onChange={(
// //                         value: string | string[],
// //                         index: number,
// //                         allValues: string[]
// //                       ) => {
// //                         const newOtp = [...allValues];
// //                         newOtp[index] =
// //                           typeof value === "string" ? value : value[0];
// //                         setOtp(newOtp);
// //                       }}
// //                       size="lg"
// //                       containerClassName="justify-center my-4"
// //                       inputClassName="mx-2"
// //                       placeholder=""
// //                       validBorderColor="rgb(13,110,253)"
// //                     />
// //                     <IonButton
// //                       expand="full"
// //                       className="mt-4"
// //                       onClick={handleOtpSubmit}
// //                     >
// //                       Verify OTP
// //                     </IonButton>
// //                   </>
// //                 )}

// //                 {showPasswordFields && (
// //                   <>
// //                     <IonItem>
// //                       <IonInput
// //                         type="password"
// //                         placeholder="Enter your password"
// //                         value={password}
// //                         onIonInput={(e) => setPassword(e.detail.value ?? "")}
// //                       >
// //                         <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
// //                       </IonInput>
// //                     </IonItem>
// //                     <IonItem>
// //                       <IonInput
// //                         type="password"
// //                         placeholder="Confirm your password"
// //                         value={confirmPassword}
// //                         onIonInput={(e) =>
// //                           setConfirmPassword(e.detail.value ?? "")
// //                         }
// //                       >
// //                         <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
// //                       </IonInput>
// //                     </IonItem>
// //                     <IonButton
// //                       expand="full"
// //                       className="mt-4"
// //                       onClick={handlePassword}
// //                     >
// //                       Next
// //                     </IonButton>
// //                   </>
// //                 )}

// //                 {showNameInput && (
// //                   <>
// //                     <IonItem>
// //                       <IonInput
// //                         type="text"
// //                         placeholder="Enter your First name"
// //                         value={firstname}
// //                         onIonInput={(e) => setFirstname(e.detail.value ?? "")}
// //                         label="First Name"
// //                         labelPlacement="floating"
// //                       />
// //                     </IonItem>
// //                     <IonItem>
// //                       <IonInput
// //                         type="text"
// //                         placeholder="Enter your last name"
// //                         value={lastname}
// //                         onIonInput={(e) => setLastname(e.detail.value ?? "")}
// //                         label="Last Name"
// //                         labelPlacement="floating"
// //                       />
// //                     </IonItem>
// //                     <IonButton
// //                       expand="full"
// //                       className="mt-4"
// //                       onClick={handleSignup}
// //                     >Sign up</IonButton>
// //                   </>
// //                 )}
// //               </form>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Alert Popup */}
// //         {alertMessage && (
// //           <IonAlert
// //             isOpen={!!alertMessage}
// //             onDidDismiss={() => setAlertMessage(null)}
// //             header="Alert"
// //             message={alertMessage}
// //             buttons={["OK"]}
// //           />
// //         )}
// //       </IonContent>
// //     </IonPage>
// //   );
// // };

// // export default SignupForm;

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
// // import "../theme/tailwind.css";

// // const SignupForm: React.FC = () => {
// //   const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
// //   const [showOtp, setShowOtp] = useState<boolean>(false);
// //   const [phoneMasked, setPhoneMasked] = useState<string>("");
// //   const [phone, setCleanNumber] = useState("");
// //   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
// //   const [abhaId, setAbhaId] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [confirmPassword, setConfirmPassword] = useState("");
// //   const [submit, setSubmit] = useState(false);
// //   const [alertMessage, setAlertMessage] = useState<string | null>(null);
// //   const [showPasswordFields, setShowPasswordFields] = useState<boolean>(false);
// //   const [disableFields, setDisableFields] = useState<boolean>(false);
// //   const [showNameInput, setShowNameInput] = useState<boolean>(false);
// //   const [firstname, setFirstname] = useState("");
// //   const [lastname, setLastname] = useState("");
// //   const [email, setEmail] = useState("");

// //   const History = useHistory();
// //   const phoneMask = useMaskito({ options });

// //   // format phone input and keep clean number
// //   const handleInputChange = (value: string) => {
// //     const formatted = value;
// //     const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
// //     setPhoneMasked(formatted);
// //     setCleanNumber(clean);
// //   };

// //   // primary submit for sending OTP / proceeding
// //   const handleSubmit = (e?: { preventDefault: () => void }) => {
// //     if (e) e.preventDefault();

// //     // if OTP already shown and password fields are visible, attempt signup
// //     if (showOtp) {
// //       // when OTP is verified, flow continues with showPasswordFields
// //       // here we only trigger OTP send or verify through separate handlers
// //       return;
// //     }

// //     // else trigger OTP send flow
// //     setSubmit(true);
// //   };

// //   useEffect(() => {
// //     if (submit && (phone || abhaId)) {
// //       handleSendOtp(phone || abhaId);
// //       setSubmit(false);
// //     }
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [submit, phone, abhaId]);

// //   const handleSegmentChange = (e: CustomEvent) => {
// //     setSegment(e.detail.value as "mobile" | "abha");
// //     setShowOtp(false);
// //     setShowPasswordFields(false);
// //     setShowNameInput(false);
// //     setDisableFields(false);
// //   };

// //   // Send OTP (same endpoint)
// //   const handleSendOtp = async (phoneValue: string) => {
// //     try {
// //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/phone", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ phone: phoneValue }),
// //       });

// //       if (response.ok) {
// //         setDisableFields(true);
// //         setShowOtp(true);
// //       } else {
// //         setShowOtp(false);
// //         setAlertMessage(`Failed to send OTP to ${phoneValue.slice(-4)}`);
// //       }
// //     } catch (error) {
// //       setAlertMessage("An error occurred while sending OTP");
// //     }
// //   };

// //   // Verify OTP
// //   const handleOtpSubmit = async () => {
// //     try {
// //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/otp/verify/phone", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({
// //           phone: phone || abhaId,
// //           otp: otp.join(""),
// //         }),
// //       });

// //       const data = await response.json();

// //       if (data.message === "OTP verified successfully") {
// //         setShowOtp(false);
// //         setShowPasswordFields(true);
// //       } else {
// //         setAlertMessage("Invalid OTP. Please try again.");
// //       }
// //     } catch (error) {
// //       setAlertMessage("An error occurred while verifying OTP");
// //     }
// //   };

// //   // After OTP verified, check password match then show name inputs
// //   const handlePasswordNext = () => {
// //     if (!password || !confirmPassword) {
// //       setAlertMessage("Enter both password fields");
// //       return;
// //     }
// //     if (password !== confirmPassword) {
// //       setAlertMessage("Passwords do not match");
// //       return;
// //     }
// //     setShowPasswordFields(false);
// //     setShowNameInput(true);
// //   };

// //   // Final signup call (same endpoint)
// //   const handleSignup = async () => {
// //     try {
// //       const response = await fetch("https://bhismbackend.hsdev.workers.dev/auth/signup", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({
// //           phone,
// //           password: confirmPassword,
// //           firstName: firstname,
// //           lastName: lastname,
// //           email,
// //           abhaid: abhaId,
// //         }),
// //       });

// //       if (response.ok) {
// //         History.push("/landing");
// //       } else {
// //         setAlertMessage("Signup failed. Please try again.");
// //       }
// //     } catch (error) {
// //       setAlertMessage("An error occurred during signup");
// //     }
// //   };

// //   return (
// //     <IonPage>
// //       <IonContent fullscreen>
// //         {/* Background */}
// //         <div
// //           className="fixed inset-0 w-full h-full bg-gradient-to-br from-blue-100/60 to-green-100/60 flex items-center justify-center"
// //           style={{
// //             backgroundImage: `url(${loginbg})`,
// //             backgroundSize: "cover",
// //             backgroundPosition: "center",
// //             backdropFilter: "blur(4px)",
// //           }}
// //         >
// //           {/* Glass Card */}
// //           <div className="w-11/12 max-w-md bg-white/85 backdrop-blur-lg border border-gray-200 shadow-2xl rounded-2xl p-8">
// //             <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">Create account</h1>
// //             <p className="text-center text-gray-500 text-sm mb-4">
// //               Sign up to access the HMS portal — secure and quick.
// //             </p>

// //             <IonSegment
// //               value={segment}
// //               onIonChange={handleSegmentChange}
// //               className="rounded-lg overflow-hidden border border-gray-300"
// //             >
// //               <IonSegmentButton value="mobile">
// //                 <IonLabel className="text-xs">Mobile</IonLabel>
// //               </IonSegmentButton>
// //               <IonSegmentButton value="abha" disabled={segment === "mobile" && disableFields}>
// //                 <IonLabel className="text-xs">ABHA ID</IonLabel>
// //               </IonSegmentButton>
// //             </IonSegment>

// //             <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-4">
// //               {/* Mobile input */}
// //               {segment === "mobile" && !showPasswordFields && !showNameInput && (
// //                 <IonItem className="rounded-lg border border-gray-200 shadow-sm">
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
// //                     inputmode="tel"
// //                     maxlength={15}
// //                     disabled={disableFields}
// //                   />
// //                 </IonItem>
// //               )}

// //               {/* ABHA input */}
// //               {segment === "abha" && !showPasswordFields && !showNameInput && (
// //                 <>
// //                   <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                     <IonInput
// //                       type="text"
// //                       placeholder="Enter your ABHA ID"
// //                       value={abhaId}
// //                       onIonInput={(e) => setAbhaId(e.detail.value ?? "")}
// //                       label="ABHA ID"
// //                       labelPlacement="floating"
// //                       disabled={disableFields}
// //                     />
// //                   </IonItem>
// //                 </>
// //               )}

// //               {/* initial send OTP button */}
// //               {!showOtp && !showPasswordFields && !showNameInput && (
// //                 <>
// //                   <IonButton expand="block" className="rounded-lg" onClick={() => setSubmit(true)}>
// //                     Send OTP
// //                   </IonButton>

// //                   <p className="text-center text-sm text-gray-500 mt-3">
// //                     Already registered?{" "}
// //                     <Link to="/login" className="text-blue-600 font-medium hover:underline">
// //                       Login
// //                     </Link>
// //                   </p>
// //                 </>
// //               )}

// //               {/* OTP input when sent */}
// //               {showOtp && (
// //                 <>
// //                   <div className="flex justify-center">
// //                     <PinInput
// //                       values={otp}
// //                       onChange={(value: string | string[], index: number, allValues: string[]) => {
// //                         const newOtp = [...allValues];
// //                         newOtp[index] = typeof value === "string" ? value : value[0];
// //                         setOtp(newOtp);
// //                       }}
// //                       size="lg"
// //                       containerClassName="justify-center my-4"
// //                       inputClassName="mx-2"
// //                     />
// //                   </div>

// //                   <IonButton expand="block" className="rounded-lg" onClick={handleOtpSubmit}>
// //                     Verify OTP
// //                   </IonButton>
// //                 </>
// //               )}

// //               {/* Password fields after OTP verification */}
// //               {showPasswordFields && (
// //                 <>
// //                   <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                     <IonInput
// //                       type="password"
// //                       placeholder="Create password"
// //                       value={password}
// //                       onIonInput={(e) => setPassword(e.detail.value ?? "")}
// //                     >
// //                       <IonInputPasswordToggle slot="end" />
// //                     </IonInput>
// //                   </IonItem>

// //                   <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                     <IonInput
// //                       type="password"
// //                       placeholder="Confirm password"
// //                       value={confirmPassword}
// //                       onIonInput={(e) => setConfirmPassword(e.detail.value ?? "")}
// //                     >
// //                       <IonInputPasswordToggle slot="end" />
// //                     </IonInput>
// //                   </IonItem>

// //                   <IonButton expand="block" className="rounded-lg" onClick={handlePasswordNext}>
// //                     Continue
// //                   </IonButton>
// //                 </>
// //               )}

// //               {/* Name & email after passwords */}
// //               {showNameInput && (
// //                 <>
// //                   <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                     <IonInput
// //                       type="text"
// //                       placeholder="First name"
// //                       value={firstname}
// //                       onIonInput={(e) => setFirstname(e.detail.value ?? "")}
// //                       label="First Name"
// //                       labelPlacement="floating"
// //                     />
// //                   </IonItem>

// //                   <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                     <IonInput
// //                       type="text"
// //                       placeholder="Last name"
// //                       value={lastname}
// //                       onIonInput={(e) => setLastname(e.detail.value ?? "")}
// //                       label="Last Name"
// //                       labelPlacement="floating"
// //                     />
// //                   </IonItem>

// //                   <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                     <IonInput
// //                       type="email"
// //                       placeholder="Email (optional)"
// //                       value={email}
// //                       onIonInput={(e) => setEmail(e.detail.value ?? "")}
// //                       label="Email"
// //                       labelPlacement="floating"
// //                     />
// //                   </IonItem>

// //                   <IonButton expand="block" className="rounded-lg" onClick={handleSignup}>
// //                     Sign up
// //                   </IonButton>
// //                 </>
// //               )}
// //             </form>
// //           </div>
// //         </div>

// //         {/* Alert */}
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

// // export default SignupForm;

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
// //   IonAlert,
// //   IonInputPasswordToggle,
// // } from "@ionic/react";
// // import { PinInput } from "react-input-pin-code";
// // import { useMaskito } from "@maskito/react";
// // import options from "./mask";
// // import loginbg from "../images/login.png";
// // import { useHistory } from "react-router-dom";
// // import "../theme/tailwind.css";

// // const SignupForm: React.FC = () => {
// //   const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
// //   const [showOtp, setShowOtp] = useState(false);
// //   const [phoneMasked, setPhoneMasked] = useState("");
// //   const [phone, setCleanNumber] = useState("");
// //   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
// //   const [abhaId, setAbhaId] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [confirmPassword, setConfirmPassword] = useState("");
// //   const [submit, setSubmit] = useState(false);
// //   const [alertMessage, setAlertMessage] = useState<string | null>(null);
// //   const [showPasswordFields, setShowPasswordFields] = useState(false);
// //   const [disableFields, setDisableFields] = useState(false);
// //   const [showNameInput, setShowNameInput] = useState(false);
// //   const [firstname, setFirstname] = useState("");
// //   const [lastname, setLastname] = useState("");
// //   const [email, setEmail] = useState("");

// //   const History = useHistory();
// //   const phoneMask = useMaskito({ options });

// //   const handleInputChange = (value: string) => {
// //     const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
// //     setPhoneMasked(value);
// //     setCleanNumber(clean);
// //   };

// //   const handleSubmit = () => {
// //     if (showOtp) return;
// //     setSubmit(true);
// //   };

// //   useEffect(() => {
// //     if (submit && (phone || abhaId)) {
// //       handleSendOtp(phone || abhaId);
// //       setSubmit(false);
// //     }
// //   }, [submit, phone, abhaId]);

// //   const handleSegmentChange = (e: CustomEvent) => {
// //     setSegment(e.detail.value);
// //     setShowOtp(false);
// //     setShowPasswordFields(false);
// //     setShowNameInput(false);
// //     setDisableFields(false);
// //   };

// //   const handleSendOtp = async (phoneValue: string) => {
// //     try {
// //       const response = await fetch(
// //         "https://bhismbackend.hsdev.workers.dev/otp/phone",
// //         {
// //           method: "POST",
// //           headers: { "Content-Type": "application/json" },
// //           body: JSON.stringify({ phone: phoneValue }),
// //         }
// //       );

// //       if (response.ok) {
// //         setDisableFields(true);
// //         setShowOtp(true);
// //       } else {
// //         setAlertMessage("Failed to send OTP");
// //       }
// //     } catch {
// //       setAlertMessage("Error sending OTP");
// //     }
// //   };

// //   const handleOtpSubmit = async () => {
// //     try {
// //       const response = await fetch(
// //         "https://bhismbackend.hsdev.workers.dev/otp/verify/phone",
// //         {
// //           method: "POST",
// //           headers: { "Content-Type": "application/json" },
// //           body: JSON.stringify({
// //             phone: phone || abhaId,
// //             otp: otp.join(""),
// //           }),
// //         }
// //       );

// //       const data = await response.json();

// //       if (data.message === "OTP verified successfully") {
// //         setShowOtp(false);
// //         setShowPasswordFields(true);
// //       } else {
// //         setAlertMessage("Invalid OTP");
// //       }
// //     } catch {
// //       setAlertMessage("Error verifying OTP");
// //     }
// //   };

// //   const handlePasswordNext = () => {
// //     if (!password || !confirmPassword)
// //       return setAlertMessage("Enter both passwords");

// //     if (password !== confirmPassword)
// //       return setAlertMessage("Passwords do not match");

// //     setShowPasswordFields(false);
// //     setShowNameInput(true);
// //   };

// //   const handleSignup = async () => {
// //     try {
// //       const response = await fetch(
// //         "https://bhismbackend.hsdev.workers.dev/auth/signup",
// //         {
// //           method: "POST",
// //           headers: { "Content-Type": "application/json" },
// //           body: JSON.stringify({
// //             phone,
// //             password: confirmPassword,
// //             firstName: firstname,
// //             lastName: lastname,
// //             email,
// //             abhaid: abhaId,
// //           }),
// //         }
// //       );

// //       if (response.ok) {
// //         History.push("/landing");
// //       } else {
// //         setAlertMessage("Signup failed");
// //       }
// //     } catch {
// //       setAlertMessage("Signup error");
// //     }
// //   };

// //   return (
// // <IonPage>
// //   <IonContent fullscreen>

// //     {/* SAME CLEAN BACKGROUND AS LOGIN – NO BLUR */}
// //     <div
// //       className="min-h-screen w-full flex justify-center items-center"
// //       style={{
// //         backgroundImage: `url(${loginbg})`,
// //         backgroundSize: "cover",
// //         backgroundPosition: "center",
// //         backgroundRepeat: "no-repeat",
// //       }}
// //     >
// //       {/* CLEAN WHITE CARD – SAME AS LOGIN */}
// //       <div className="
// //         w-11/12 max-w-md 
// //         bg-white 
// //         border border-gray-200 
// //         shadow-2xl rounded-2xl 
// //         p-8
// //       ">
        
// //         {/* Heading */}
// //         <h1 className="text-3xl font-extrabold text-green-700 text-center mb-1">
// //           Create Account
// //         </h1>

// //         <p className="text-center text-gray-600 text-sm mb-6">
// //           Register to continue using HMS portal
// //         </p>

// //         {/* Segment */}
// //         <IonSegment
// //           value={segment}
// //           onIonChange={handleSegmentChange}
// //           className="rounded-lg overflow-hidden border shadow-sm bg-white"
// //         >
// //           <IonSegmentButton value="mobile">
// //             <IonLabel>Mobile</IonLabel>
// //           </IonSegmentButton>

// //           <IonSegmentButton value="abha" disabled={disableFields}>
// //             <IonLabel>ABHA ID</IonLabel>
// //           </IonSegmentButton>
// //         </IonSegment>

// //         {/* Form */}
// //         <form className="mt-5 space-y-4">

// //           {/* Mobile */}
// //           {segment === "mobile" && !showOtp && !showPasswordFields && !showNameInput && (
// //             <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //               <IonInput
// //                 ref={async (ref) => {
// //                   if (ref) phoneMask(await ref.getInputElement());
// //                 }}
// //                 type="tel"
// //                 value={phoneMasked}
// //                 label="Mobile Number"
// //                 labelPlacement="floating"
// //                 disabled={disableFields}
// //                 onIonInput={(e) => handleInputChange(e.detail.value ?? "")}
// //               />
// //             </IonItem>
// //           )}

// //           {/* ABHA */}
// //           {segment === "abha" && !showOtp && !showPasswordFields && !showNameInput && (
// //             <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //               <IonInput
// //                 type="text"
// //                 label="ABHA ID"
// //                 labelPlacement="floating"
// //                 disabled={disableFields}
// //                 value={abhaId}
// //                 onIonInput={(e) => setAbhaId(e.detail.value ?? "")}
// //               />
// //             </IonItem>
// //           )}

// //           {/* SEND OTP */}
// //           {!showOtp && !showPasswordFields && !showNameInput && (
// //             <>
// //               <IonButton expand="block" className="rounded-lg bg-green-600" onClick={handleSubmit}>
// //                 Send OTP
// //               </IonButton>

// //               <p className="text-center text-gray-600 text-sm">
// //                 Already registered?{" "}
// //                 <Link to="/login" className="text-green-700 font-semibold hover:underline">
// //                   Login
// //                 </Link>
// //               </p>
// //             </>
// //           )}

// //           {/* OTP */}
// //           {showOtp && (
// //             <>
// //               <div className="flex justify-center my-4">
// //                 <PinInput
// //                   values={otp}
// //                   onChange={(v, i, all) => {
// //                     const copy = [...all];
// //                     copy[i] = v;
// //                     setOtp(copy);
// //                   }}
// //                 />
// //               </div>

// //               <IonButton expand="block" className="rounded-lg bg-green-600" onClick={handleOtpSubmit}>
// //                 Verify OTP
// //               </IonButton>
// //             </>
// //           )}

// //           {/* Password Fields */}
// //           {showPasswordFields && (
// //             <>
// //               <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                 <IonInput
// //                   type="password"
// //                   placeholder="Create Password"
// //                   value={password}
// //                   onIonInput={(e) => setPassword(e.detail.value ?? "")}
// //                 >
// //                   <IonInputPasswordToggle slot="end" />
// //                 </IonInput>
// //               </IonItem>

// //               <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                 <IonInput
// //                   type="password"
// //                   placeholder="Confirm Password"
// //                   value={confirmPassword}
// //                   onIonInput={(e) => setConfirmPassword(e.detail.value ?? "")}
// //                 >
// //                   <IonInputPasswordToggle slot="end" />
// //                 </IonInput>
// //               </IonItem>

// //               <IonButton expand="block" className="rounded-lg bg-green-600" onClick={handlePasswordNext}>
// //                 Continue
// //               </IonButton>
// //             </>
// //           )}

// //           {/* Name + Email */}
// //           {showNameInput && (
// //             <>
// //               <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                 <IonInput
// //                   label="First Name"
// //                   labelPlacement="floating"
// //                   value={firstname}
// //                   onIonInput={(e) => setFirstname(e.detail.value ?? "")}
// //                 />
// //               </IonItem>

// //               <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                 <IonInput
// //                   label="Last Name"
// //                   labelPlacement="floating"
// //                   value={lastname}
// //                   onIonInput={(e) => setLastname(e.detail.value ?? "")}
// //                 />
// //               </IonItem>

// //               <IonItem className="rounded-lg border border-gray-200 shadow-sm">
// //                 <IonInput
// //                   label="Email (optional)"
// //                   labelPlacement="floating"
// //                   value={email}
// //                   onIonInput={(e) => setEmail(e.detail.value ?? "")}
// //                 />
// //               </IonItem>

// //               <IonButton expand="block" className="rounded-lg bg-green-600" onClick={handleSignup}>
// //                 Sign Up
// //               </IonButton>
// //             </>
// //           )}
// //         </form>

// //       </div>
// //     </div>

// //     <IonAlert
// //       isOpen={!!alertMessage}
// //       onDidDismiss={() => setAlertMessage(null)}
// //       header="Alert"
// //       message={alertMessage || ""}
// //       buttons={["OK"]}
// //     />
// //   </IonContent>
// // </IonPage>


// //   );
// // };

// // export default SignupForm;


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
//   IonAlert,
//   IonInputPasswordToggle,
//   IonText,
// } from "@ionic/react";
// import { PinInput } from "react-input-pin-code";
// import { useMaskito } from "@maskito/react";
// import options from "./mask";
// import loginbg from "../images/login.png";
// import { useHistory } from "react-router-dom";
// import "../theme/tailwind.css";

// const SignupForm: React.FC = () => {
//   const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
//   const [showOtp, setShowOtp] = useState(false);
//   const [phoneMasked, setPhoneMasked] = useState("");
//   const [phone, setCleanNumber] = useState("");
//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const [abhaId, setAbhaId] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [submit, setSubmit] = useState(false);
//   const [alertMessage, setAlertMessage] = useState<string | null>(null);
//   const [showPasswordFields, setShowPasswordFields] = useState(false);
//   const [disableFields, setDisableFields] = useState(false);
//   const [showNameInput, setShowNameInput] = useState(false);
//   const [firstname, setFirstname] = useState("");
//   const [lastname, setLastname] = useState("");
//   const [email, setEmail] = useState("");

//   const History = useHistory();
//   const phoneMask = useMaskito({ options });

//   const handleInputChange = (value: string) => {
//     const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
//     setPhoneMasked(value);
//     setCleanNumber(clean);
//   };

//   const handleSubmit = () => {
//     if (showOtp) return;
//     setSubmit(true);
//   };

//   useEffect(() => {
//     if (submit && (phone || abhaId)) {
//       handleSendOtp(phone || abhaId);
//       setSubmit(false);
//     }
//   }, [submit, phone, abhaId]);

//   const handleSegmentChange = (e: CustomEvent) => {
//     setSegment(e.detail.value);
//     setShowOtp(false);
//     setShowPasswordFields(false);
//     setShowNameInput(false);
//     setDisableFields(false);
//   };

//   const handleSendOtp = async (phoneValue: string) => {
//     try {
//       const response = await fetch(
//         "https://bhismbackend.hsdev.workers.dev/otp/phone",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ phone: phoneValue }),
//         }
//       );

//       if (response.ok) {
//         setDisableFields(true);
//         setShowOtp(true);
//       } else {
//         setAlertMessage("Failed to send OTP");
//       }
//     } catch {
//       setAlertMessage("Error sending OTP");
//     }
//   };

//   const handleOtpSubmit = async () => {
//     try {
//       const response = await fetch(
//         "https://bhismbackend.hsdev.workers.dev/otp/verify/phone",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             phone: phone || abhaId,
//             otp: otp.join(""),
//           }),
//         }
//       );

//       const data = await response.json();

//       if (data.message === "OTP verified successfully") {
//         setShowOtp(false);
//         setShowPasswordFields(true);
//       } else {
//         setAlertMessage("Invalid OTP");
//       }
//     } catch {
//       setAlertMessage("Error verifying OTP");
//     }
//   };

//   const handlePasswordNext = () => {
//     if (!password || !confirmPassword)
//       return setAlertMessage("Enter both passwords");

//     if (password !== confirmPassword)
//       return setAlertMessage("Passwords do not match");

//     setShowPasswordFields(false);
//     setShowNameInput(true);
//   };

//   const handleSignup = async () => {
//     try {
//       const response = await fetch(
//         "https://bhismbackend.hsdev.workers.dev/auth/signup",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             phone,
//             password: confirmPassword,
//             firstName: firstname,
//             lastName: lastname,
//             email,
//             abhaid: abhaId,
//           }),
//         }
//       );

//       if (response.ok) {
//         History.push("/landing");
//       } else {
//         setAlertMessage("Signup failed");
//       }
//     } catch {
//       setAlertMessage("Signup error");
//     }
//   };

//   return (
//     <IonPage>
//       <IonContent fullscreen>
//         {/* MAIN CENTERED LAYOUT — Consistent with login page */}
//         <div
//           className="min-h-screen flex items-center justify-center bg-green-50 px-4"
//         >
//           {/* Card - Same styling as login */}
//           <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-green-100 p-6">

//             {/* Header */}
//             <div className="text-center mb-6">
//               <h1 className="text-3xl font-extrabold text-green-700">
//                 Create Account
//               </h1>
//               <p className="text-sm text-gray-500 mt-1">
//                 Register to continue using HMS portal
//               </p>
//             </div>

//             {/* Segment tabs - Same rounded style as login */}
//             <IonSegment
//               value={segment}
//               onIonChange={handleSegmentChange}
//               className="rounded-full overflow-hidden bg-green-50 border border-green-100"
//             >
//               <IonSegmentButton value="mobile">
//                 <IonLabel className="text-sm">Mobile</IonLabel>
//               </IonSegmentButton>
//               <IonSegmentButton value="abha" disabled={disableFields}>
//                 <IonLabel className="text-sm">ABHA ID</IonLabel>
//               </IonSegmentButton>
//             </IonSegment>

//             {/* Form */}
//             <form onSubmit={(e) => e.preventDefault()} className="mt-5 space-y-4">

//               {/* Mobile Input */}
//               {segment === "mobile" && !showOtp && !showPasswordFields && !showNameInput && (
//                 <IonItem className="rounded-lg border border-gray-200">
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
//                     disabled={disableFields}
//                   />
//                 </IonItem>
//               )}

//               {/* ABHA Input */}
//               {segment === "abha" && !showOtp && !showPasswordFields && !showNameInput && (
//                 <IonItem className="rounded-lg border border-gray-200">
//                   <IonInput
//                     type="text"
//                     placeholder="Enter your ABHA ID"
//                     value={abhaId}
//                     onIonInput={(e) => setAbhaId(e.detail.value ?? "")}
//                     label="ABHA ID"
//                     labelPlacement="floating"
//                     disabled={disableFields}
//                   />
//                 </IonItem>
//               )}

//               {/* Send OTP Button */}
//               {!showOtp && !showPasswordFields && !showNameInput && (
//                 <>
//                   <button
//                     type="button"
//                     onClick={handleSubmit}
//                     className="w-full py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
//                   >
//                     Send OTP
//                   </button>

//                   <div className="text-center mt-4">
//                     <IonText className="text-sm text-gray-500">
//                       Already registered?{" "}
//                       <Link to="/login" className="text-green-600 font-medium hover:underline">
//                         Login
//                       </Link>
//                     </IonText>
//                   </div>
//                 </>
//               )}

//               {/* OTP Verification */}
//               {showOtp && (
//                 <>
//                   <div className="flex justify-center mt-2">
//                     <PinInput
//                       values={otp}
//                       onChange={(value: string | string[], index: number, allValues: string[]) => {
//                         const newOtp = [...allValues];
//                         newOtp[index] = typeof value === "string" ? value : value[0];
//                         setOtp(newOtp);
//                       }}
//                       size="lg"
//                       containerClassName="justify-center"
//                       inputClassName="mx-2"
//                     />
//                   </div>

//                   <button
//                     type="button"
//                     onClick={handleOtpSubmit}
//                     className="w-full py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
//                   >
//                     Verify OTP
//                   </button>
//                 </>
//               )}

//               {/* Password Fields */}
//               {showPasswordFields && (
//                 <>
//                   <IonItem className="rounded-lg border border-gray-200">
//                     <IonInput
//                       type="password"
//                       placeholder="Create Password"
//                       value={password}
//                       onIonInput={(e) => setPassword(e.detail.value ?? "")}
//                       label="Password"
//                       labelPlacement="floating"
//                     >
//                       <IonInputPasswordToggle slot="end" />
//                     </IonInput>
//                   </IonItem>

//                   <IonItem className="rounded-lg border border-gray-200">
//                     <IonInput
//                       type="password"
//                       placeholder="Confirm Password"
//                       value={confirmPassword}
//                       onIonInput={(e) => setConfirmPassword(e.detail.value ?? "")}
//                       label="Confirm Password"
//                       labelPlacement="floating"
//                     >
//                       <IonInputPasswordToggle slot="end" />
//                     </IonInput>
//                   </IonItem>

//                   <button
//                     type="button"
//                     onClick={handlePasswordNext}
//                     className="w-full py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
//                   >
//                     Continue
//                   </button>
//                 </>
//               )}

//               {/* Name and Email Fields */}
//               {showNameInput && (
//                 <>
//                   <IonItem className="rounded-lg border border-gray-200">
//                     <IonInput
//                       label="First Name"
//                       labelPlacement="floating"
//                       value={firstname}
//                       onIonInput={(e) => setFirstname(e.detail.value ?? "")}
//                     />
//                   </IonItem>

//                   <IonItem className="rounded-lg border border-gray-200">
//                     <IonInput
//                       label="Last Name"
//                       labelPlacement="floating"
//                       value={lastname}
//                       onIonInput={(e) => setLastname(e.detail.value ?? "")}
//                     />
//                   </IonItem>

//                   <IonItem className="rounded-lg border border-gray-200">
//                     <IonInput
//                       label="Email (optional)"
//                       labelPlacement="floating"
//                       value={email}
//                       onIonInput={(e) => setEmail(e.detail.value ?? "")}
//                     />
//                   </IonItem>

//                   <button
//                     type="button"
//                     onClick={handleSignup}
//                     className="w-full py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
//                   >
//                     Sign Up
//                   </button>
//                 </>
//               )}
//             </form>
//           </div>
//         </div>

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

// export default SignupForm;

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
  IonAlert,
  IonInputPasswordToggle,
  IonText,
} from "@ionic/react";
import { PinInput } from "react-input-pin-code";
import { useMaskito } from "@maskito/react";
import options from "./mask";
import { useHistory } from "react-router-dom";
import "../theme/tailwind.css";

const SignupForm: React.FC = () => {
  const [segment, setSegment] = useState<"mobile" | "abha">("mobile");
  const [showOtp, setShowOtp] = useState(false);
  const [phoneMasked, setPhoneMasked] = useState("");
  const [phone, setCleanNumber] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [abhaId, setAbhaId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submit, setSubmit] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [disableFields, setDisableFields] = useState(false);
  const [showNameInput, setShowNameInput] = useState(false);
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");

  const History = useHistory();
  const phoneMask = useMaskito({ options });

  const handleInputChange = (value: string) => {
    const clean = value.replace(/\s+/g, "").replace(/^\+91/, "");
    setPhoneMasked(value);
    setCleanNumber(clean);
  };

  const handleSubmit = () => {
    if (showOtp) return;
    setSubmit(true);
  };

  useEffect(() => {
    if (submit && (phone || abhaId)) {
      handleSendOtp(phone || abhaId);
      setSubmit(false);
    }
  }, [submit, phone, abhaId]);

  const handleSegmentChange = (e: CustomEvent) => {
    setSegment(e.detail.value);
    setShowOtp(false);
    setShowPasswordFields(false);
    setShowNameInput(false);
    setDisableFields(false);
  };

  const handleSendOtp = async (phoneValue: string) => {
    try {
      const response = await fetch(
        "https://bhismbackend.hsdev.workers.dev/otp/phone",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: phoneValue }),
        }
      );

      if (response.ok) {
        setDisableFields(true);
        setShowOtp(true);
      } else {
        setAlertMessage("Failed to send OTP");
      }
    } catch {
      setAlertMessage("Error sending OTP");
    }
  };

  const handleOtpSubmit = async () => {
    try {
      const response = await fetch(
        "https://bhismbackend.hsdev.workers.dev/otp/verify/phone",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone: phone || abhaId,
            otp: otp.join(""),
          }),
        }
      );

      const data = await response.json();

      if (data.message === "OTP verified successfully") {
        setShowOtp(false);
        setShowPasswordFields(true);
      } else {
        setAlertMessage("Invalid OTP");
      }
    } catch {
      setAlertMessage("Error verifying OTP");
    }
  };

  const handlePasswordNext = () => {
    if (!password || !confirmPassword)
      return setAlertMessage("Enter both passwords");

    if (password !== confirmPassword)
      return setAlertMessage("Passwords do not match");

    setShowPasswordFields(false);
    setShowNameInput(true);
  };

  const handleSignup = async () => {
    try {
      const response = await fetch(
        "https://bhismbackend.hsdev.workers.dev/auth/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone,
            password: confirmPassword,
            firstName: firstname,
            lastName: lastname,
            email,
            abhaid: abhaId,
          }),
        }
      );

      if (response.ok) {
        History.push("/landing");
      } else {
        setAlertMessage("Signup failed");
      }
    } catch {
      setAlertMessage("Signup error");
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
                <span className="text-xl font-bold text-white">👤</span>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Create Account
              </h1>
              <p className="text-gray-300 text-sm">
                Register to continue using HMS portal
              </p>
            </div>

            {/* Segment tabs - Glass style */}
            <IonSegment
              value={segment}
              onIonChange={handleSegmentChange}
              className="rounded-full overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 mb-6"
            >
              <IonSegmentButton value="mobile" className="rounded-l-full">
                <IonLabel className="text-sm text-white">Mobile</IonLabel>
              </IonSegmentButton>
              <IonSegmentButton value="abha" disabled={disableFields} className="rounded-r-full">
                <IonLabel className="text-sm text-white">ABHA ID</IonLabel>
              </IonSegmentButton>
            </IonSegment>

            {/* Form */}
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">

              {/* Mobile Input */}
              {segment === "mobile" && !showOtp && !showPasswordFields && !showNameInput && (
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
                    disabled={disableFields}
                    className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                    style={{ color: 'white' }}
                  />
                </IonItem>
              )}

              {/* ABHA Input */}
              {segment === "abha" && !showOtp && !showPasswordFields && !showNameInput && (
                <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                  <IonInput
                    type="text"
                    placeholder="Enter your ABHA ID"
                    value={abhaId}
                    onIonInput={(e) => setAbhaId(e.detail.value ?? "")}
                    label="ABHA ID"
                    labelPlacement="floating"
                    disabled={disableFields}
                    className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                    style={{ color: 'white' }}
                  />
                </IonItem>
              )}

              {/* Send OTP Button */}
              {!showOtp && !showPasswordFields && !showNameInput && (
                <>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Send OTP
                  </button>

                  <div className="text-center pt-4">
                    <IonText className="text-sm text-gray-300">
                      Already registered?{" "}
                      <Link to="/login" className="text-blue-400 font-medium hover:text-blue-300 transition-colors">
                        Login
                      </Link>
                    </IonText>
                  </div>
                </>
              )}

              {/* OTP Verification */}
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

              {/* Password Fields */}
              {showPasswordFields && (
                <>
                  <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                    <IonInput
                      type="password"
                      placeholder="Create Password"
                      value={password}
                      onIonInput={(e) => setPassword(e.detail.value ?? "")}
                      label="Password"
                      labelPlacement="floating"
                      className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                      style={{ color: 'white' }}
                    >
                      <IonInputPasswordToggle slot="end" color="light" />
                    </IonInput>
                  </IonItem>

                  <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                    <IonInput
                      type="password"
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onIonInput={(e) => setConfirmPassword(e.detail.value ?? "")}
                      label="Confirm Password"
                      labelPlacement="floating"
                      className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                      style={{ color: 'white' }}
                    >
                      <IonInputPasswordToggle slot="end" color="light" />
                    </IonInput>
                  </IonItem>

                  <button
                    type="button"
                    onClick={handlePasswordNext}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Continue
                  </button>
                </>
              )}

              {/* Name and Email Fields */}
              {showNameInput && (
                <>
                  <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                    <IonInput
                      label="First Name"
                      labelPlacement="floating"
                      value={firstname}
                      onIonInput={(e) => setFirstname(e.detail.value ?? "")}
                      className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                      style={{ color: 'white' }}
                    />
                  </IonItem>

                  <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                    <IonInput
                      label="Last Name"
                      labelPlacement="floating"
                      value={lastname}
                      onIonInput={(e) => setLastname(e.detail.value ?? "")}
                      className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                      style={{ color: 'white' }}
                    />
                  </IonItem>

                  <IonItem className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl [--background:transparent]">
                    <IonInput
                      label="Email (optional)"
                      labelPlacement="floating"
                      value={email}
                      onIonInput={(e) => setEmail(e.detail.value ?? "")}
                      className="[--color:white] [--placeholder-color:rgba(255,255,255,0.6)]"
                      style={{ color: 'white' }}
                    />
                  </IonItem>

                  <button
                    type="button"
                    onClick={handleSignup}
                    className="w-full py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Create Account
                  </button>
                </>
              )}
            </form>
          </div>
        </div>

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

export default SignupForm;