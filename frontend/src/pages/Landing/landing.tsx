// import React from "react";
// import {
//   IonContent,
//   IonHeader,
//   IonPage,
//   IonTitle,
//   IonToolbar,
//   IonButtons,
//   IonMenuButton,
//   IonCard,
//   IonCardHeader,
//   IonCardTitle,
//   IonCardContent,
//   IonIcon,
//   IonGrid,
//   IonRow,
//   IonCol,
//   IonMenu,
//   IonList,
//   IonItem,
//   IonLabel,
//   IonMenuToggle,
// } from "@ionic/react";
// import {
//   calendar,
//   bed,
//   water,
//   fitness,
//   flask,
//   cube,
//   people,
//   person,
//   notifications,
//   logOut,
// } from "ionicons/icons";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, Navigation } from "swiper/modules";
// import ChatbotComponent from "../../components/chatbot";

// // Import Swiper styles
// import "swiper/css";
// import "swiper/css/autoplay";
// import "swiper/css/pagination";
// import "swiper/css/navigation";

// import "../../theme/tailwind.css";

// const services = [
//   { name: "OPD Booking", icon: calendar, color: "primary", route: "/book-opd" },
//   {
//     name: "Bed Availability",
//     icon: bed,
//     color: "success",
//     route: "/bedavailability",
//   },
//   { name: "Blood Bank", icon: water, color: "danger", route: "/bloodbank" },
//   {
//     name: "Vaccination Tracking",
//     icon: fitness, // Same fitness icon
//     color: "warning", // Yellow (warning)
//     route: "/vaccination",
//   },
//   {
//     name: "Lab Management",
//     icon: flask, // Lab Management icon
//     color: "purple", // Changed to purple
//     route: "/labmanagement",
//   },
//   {
//     name: "Inventory Management",
//     icon: cube, // New icon for Inventory Management
//     color: "tertiary", // Changed to tertiary (blue/teal)
//     route: "/inventory",
//   },
//   {
//     name: "Staff Availability",
//     icon: people, // Staff Availability icon
//     color: "secondary", // Changed to secondary (blue)
//     route: "/staff",
//   },
// ];

// const carouselItems = [
//   {
//     title: "Welcome to City Hospital",
//     description: "Your health is our priority",
//     imageUrl: "/assets/slider1.png", // Add your custom image URL here
//   },
//   {
//     title: "COVID-19 Updates",
//     description: "Stay informed about our latest protocols",
//     imageUrl: "/assets/slider2.avif", // Add your custom image URL here
//   },
//   {
//     title: "New Pediatric Wing",
//     description: "Now open for appointments",
//     imageUrl: "/assets/slider3.jpg", // Add your custom image URL here
//   },
// ];

// const UserDashboard: React.FC = () => {
//   return (
//     <>
//       <IonMenu contentId="main-content">
//         <IonHeader>
//           <IonToolbar>
//             <IonTitle>Menu</IonTitle>
//           </IonToolbar>
//         </IonHeader>
//         <IonContent>
//           <IonList>
//             <IonItem button routerLink="/dashboard">
//               <IonIcon icon={person} slot="start" />
//               <IonMenuToggle>
//                 <IonLabel>Profile</IonLabel>
//               </IonMenuToggle>
//             </IonItem>
//             <IonItem button routerLink="notifications">
//               <IonIcon icon={notifications} slot="start" />
//               <IonMenuToggle>
//                 <IonLabel>Notifications</IonLabel>
//               </IonMenuToggle>
//             </IonItem>
//             <IonItem button>
//               <IonIcon icon={logOut} slot="start" />
//               <IonLabel>Logout</IonLabel>
//             </IonItem>
//           </IonList>
//         </IonContent>
//       </IonMenu>

//       <IonPage id="main-content">
//         <IonHeader>
//           <IonToolbar>
//             <IonButtons slot="start">
//               <IonMenuButton />
//             </IonButtons>
//             <IonTitle>Dashboard</IonTitle>
//           </IonToolbar>
//         </IonHeader>
//         <IonContent className="ion-padding">
//           <Swiper
//             modules={[Autoplay, Pagination, Navigation]}
//             spaceBetween={30}
//             centeredSlides={true}
//             autoplay={{
//               delay: 2500,
//               disableOnInteraction: false,
//             }}
//             pagination={{
//               clickable: true,
//             }}
//             navigation={true}
//             className="mySwiper"
//           >
//             {carouselItems.map((item, index) => (
//               <SwiperSlide key={index}>
//                 <div
//                   className="swiper-slide-content ion-padding"
//                   style={{
//                     height: "200px",
//                     display: "flex",
//                     flexDirection: "column",
//                     justifyContent: "center",
//                     alignItems: "center",
//                     textAlign: "center",
//                     backgroundImage: `url(${item.imageUrl})`, // Use dynamic image URL here
//                     backgroundRepeat: "no-repeat",
//                     backgroundSize: "cover",
//                     borderRadius: "8px",
//                   }}
//                 >
//                   <h2 className="text-lg md:text-2xl lg:text-3xl text-white">{item.title}</h2>
//                   <p className="text-sm md:text-base lg:text-lg text-white">
//                     {item.description}
//                   </p>
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>

//           <h2 className="ion-padding-top text-base md:text-xl lg:text-2xl">Our Services</h2>
//           <IonGrid>
//             <IonRow>
//               {services.map((service) => (
//                 <IonCol size="6" sizeMd="3" key={service.name}>
//                   <IonCard
//                     button={true}
//                     routerLink={service.route}
//                     className="h-40"
//                   >
//                     <IonCardHeader>
//                       <IonIcon
//                         icon={service.icon}
//                         color={service.color}
//                         style={{ fontSize: "48px" }}
//                       />
//                     </IonCardHeader>
//                     <IonCardContent>
//                       <IonCardTitle className="text-sm md:text-base lg:text-lg">
//                         {service.name}
//                       </IonCardTitle>
//                     </IonCardContent>
//                   </IonCard>
//                 </IonCol>
//               ))}
//             </IonRow>
//           </IonGrid>
//           <ChatbotComponent />
//         </IonContent>
//       </IonPage>
//     </>
//   );
// };

// export default UserDashboard;

import React from "react";
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonMenu,
  IonList,
  IonItem,
  IonLabel,
  IonMenuToggle,
  IonBadge,
} from "@ionic/react";
import {
  calendar,
  bed,
  water,
  fitness,
  flask,
  cube,
  people,
  person,
  notifications,
  logOut,
  speedometer,
  medical,
  heart,
  shieldCheckmark,
} from "ionicons/icons";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import ChatbotComponent from "../../components/chatbot";

// Import Swiper styles
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "../../theme/tailwind.css";

const services = [
  { name: "OPD Booking", icon: calendar, color: "primary", route: "/book-opd", badge: "Popular" },
  { name: "Bed Availability", icon: bed, color: "success", route: "/bedavailability", badge: "Live" },
  { name: "Blood Bank", icon: water, color: "danger", route: "/bloodbank", badge: "Critical" },
  { name: "Vaccination Tracking", icon: fitness, color: "warning", route: "/vaccination", badge: "Track" },
  { name: "Lab Management", icon: flask, color: "purple", route: "/labmanagement", badge: "Reports" },
  { name: "Inventory Management", icon: cube, color: "tertiary", route: "/inventory", badge: "Stock" },
  { name: "Staff Availability", icon: people, color: "secondary", route: "/staff", badge: "Team" },
];

const carouselItems = [
  {
    title: "Welcome to City Hospital",
    description: "Your health is our priority",
    imageUrl: "/assets/slider1.png",
  },
  {
    title: "COVID-19 Updates",
    description: "Stay informed about our latest protocols",
    imageUrl: "/assets/slider2.avif",
  },
  {
    title: "New Pediatric Wing",
    description: "Now open for appointments",
    imageUrl: "/assets/slider3.jpg",
  },
];

const quickStats = [
  { label: "Active Patients", value: "1.2K", icon: person, trend: "+12%" },
  { label: "Available Beds", value: "47", icon: bed, trend: "8 Free" },
  { label: "Today's Appointments", value: "89", icon: calendar, trend: "On Track" },
];

const UserDashboard: React.FC = () => {
  return (
    <>
      <IonMenu contentId="main-content">
        <IonHeader>
          <IonToolbar className="bg-gradient-to-r from-blue-600 to-purple-600">
            <IonTitle className="text-white">Navigation</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="bg-gray-50">
          <div className="p-4 border-b border-gray-200 bg-white">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <IonIcon icon={person} className="text-white text-xl" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Welcome Back</p>
                <p className="text-sm text-gray-600">Hospital Staff</p>
              </div>
            </div>
          </div>
          <IonList lines="none" className="py-2">
            <IonItem button routerLink="/dashboard" className="rounded-lg mx-2 my-1">
              <IonIcon icon={speedometer} slot="start" className="text-blue-500" />
              <IonLabel>Dashboard</IonLabel>
            </IonItem>
            <IonItem button routerLink="/profile" className="rounded-lg mx-2 my-1">
              <IonIcon icon={person} slot="start" className="text-green-500" />
              <IonLabel>My Profile</IonLabel>
            </IonItem>
            <IonItem button routerLink="notifications" className="rounded-lg mx-2 my-1">
              <IonIcon icon={notifications} slot="start" className="text-yellow-500" />
              <IonLabel>Notifications</IonLabel>
              <IonBadge color="danger">3</IonBadge>
            </IonItem>
            <IonItem button className="rounded-lg mx-2 my-1">
              <IonIcon icon={logOut} slot="start" className="text-red-500" />
              <IonLabel>Logout</IonLabel>
            </IonItem>
          </IonList>
        </IonContent>
      </IonMenu>

      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar className="bg-white shadow-sm">
            <IonButtons slot="start">
              <IonMenuButton className="text-blue-600" />
            </IonButtons>
            <IonTitle className="text-gray-800">Hospital Dashboard</IonTitle>
            <IonButtons slot="end">
              <IonBadge color="primary" className="mr-4">
                <IonIcon icon={shieldCheckmark} className="mr-1" />
                Secure
              </IonBadge>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        
        <IonContent className="ion-padding bg-gray-50">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white mb-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-2">Welcome to Q.M System</h1>
                <p className="text-blue-100">Efficient healthcare management at your fingertips</p>
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <IonIcon icon={medical} className="text-3xl" />
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {quickStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                    <span className="text-xs text-green-500 font-medium">{stat.trend}</span>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-full">
                    <IonIcon icon={stat.icon} className="text-blue-500 text-xl" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel - Redesigned */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">Hospital Updates</h2>
              <span className="text-sm text-blue-600 font-medium">Swipe to explore</span>
            </div>
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={20}
              centeredSlides={true}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              navigation={true}
              className="rounded-2xl shadow-md"
            >
              {carouselItems.map((item, index) => (
                <SwiperSlide key={index}>
                  <div
                    className="h-48 rounded-2xl relative overflow-hidden"
                    style={{
                      backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.3)), url(${item.imageUrl})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-blue-100">{item.description}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Services - Completely Redesigned Layout */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Healthcare Services</h2>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <IonIcon icon={heart} className="text-red-400" />
                <span>All services available 24/7</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service, index) => (
                <div
                  key={service.name}
                  className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:border-blue-200 cursor-pointer group"
                  onClick={() => window.location.href = service.route}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-3 rounded-xl bg-${service.color}-50 group-hover:scale-110 transition-transform duration-300`}>
                      <IonIcon 
                        icon={service.icon} 
                        className={`text-${service.color}-500 text-2xl`} 
                      />
                    </div>
                    <IonBadge color={service.color} mode="ios" className="text-xs">
                      {service.badge}
                    </IonBadge>
                  </div>
                  
                  <h3 className="font-semibold text-gray-800 mb-2 text-lg">{service.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Access and manage {service.name.toLowerCase()} services efficiently
                  </p>
                  
                  <div className="mt-4 flex items-center text-sm text-blue-600 font-medium">
                    <span>Explore</span>
                    <IonIcon icon={calendar} className="ml-2 text-xs" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chatbot Section - Enhanced */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Virtual Health Assistant</h3>
              <IonBadge color="success" className="text-xs">
                Online
              </IonBadge>
            </div>
            <ChatbotComponent />
          </div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default UserDashboard;