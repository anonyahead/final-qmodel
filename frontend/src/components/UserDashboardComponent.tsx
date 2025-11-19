import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonAvatar,
  IonModal,
  IonButtons,
  IonBackButton,
  IonBadge,
} from '@ionic/react';
import { 
  calendarOutline, documentTextOutline, callOutline, medkitOutline, 
  peopleOutline, nutritionOutline, closeCircleOutline, personCircleOutline,
  chevronForward, time, checkmarkCircle, alertCircle, close
} from 'ionicons/icons';
import '../theme/tailwind.css'

export default function UserDashboardComponent() {
  const [showModal, setShowModal] = useState<string | null>(null);

  const patientName = "John Doe";
  const appointments = [
    { date: "2023-06-15", time: "10:00 AM", doctor: "Dr. Smith", department: "Cardiology", status: "confirmed" },
    { date: "2023-06-22", time: "2:30 PM", doctor: "Dr. Johnson", department: "Orthopedics", status: "pending" },
    { date: "2023-07-01", time: "11:00 AM", doctor: "Dr. Wilson", department: "Neurology", status: "confirmed" },
  ];
  const recentTests = [
    { name: "Blood Test", date: "2023-06-01", status: "Completed", critical: false },
    { name: "X-Ray", date: "2023-06-03", status: "Pending", critical: false },
    { name: "MRI", date: "2023-06-10", status: "Completed", critical: true },
  ];
  const familyMembers = [
    { name: "Jane Doe", relation: "Spouse", age: "40" },
    { name: "Jimmy Doe", relation: "Son", age: "12" },
  ];
  const dietaryPlan = [
    { day: "Monday", meals: "Breakfast: Oatmeal, Lunch: Salad, Dinner: Grilled Chicken", calories: "1800" },
    { day: "Tuesday", meals: "Breakfast: Smoothie, Lunch: Sandwich, Dinner: Fish", calories: "1750" },
  ];

  const openModal = (section: string) => {
    setShowModal(section);
  };

  const closeModal = () => {
    setShowModal(null);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'confirmed': return 'success';
      case 'pending': return 'warning';
      case 'completed': return 'primary';
      default: return 'medium';
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="bg-gradient-to-r from-blue-600 to-purple-600">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/landing" className="text-white" />
          </IonButtons>
          <IonTitle className="text-white font-bold">My Profile</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding bg-gray-50">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-6 mb-6 text-center">
          <IonAvatar className="w-20 h-20 mx-auto mb-4 border-4 border-white/30">
            <IonIcon icon={personCircleOutline} className="text-6xl" />
          </IonAvatar>
          <h1 className="text-2xl font-bold mb-2">Welcome, {patientName}</h1>
          <p className="text-blue-100">Manage your health profile and records</p>
        </div>

        {/* Upcoming Appointments */}
        <IonCard className="rounded-2xl shadow-sm mb-4">
          <IonCardHeader className="bg-white border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <IonIcon icon={calendarOutline} className="text-blue-600 text-xl" />
              </div>
              <div>
                <IonCardTitle className="text-lg font-semibold">Upcoming Appointments</IonCardTitle>
                <p className="text-sm text-gray-500">Your scheduled visits</p>
              </div>
            </div>
          </IonCardHeader>
          <IonCardContent className="p-0">
            <IonList lines="none">
              {appointments.slice(0, 2).map((appointment, index) => (
                <IonItem key={index} className="px-4 py-3">
                  <div className="flex items-start space-x-3 w-full">
                    <div className={`w-2 h-12 rounded-full ${
                      appointment.status === 'confirmed' ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{appointment.doctor}</h3>
                      <p className="text-sm text-gray-600">{appointment.department}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <IonIcon icon={time} className="text-gray-400 text-sm" />
                        <span className="text-xs text-gray-500">{appointment.date} at {appointment.time}</span>
                      </div>
                    </div>
                    <IonBadge color={getStatusColor(appointment.status)} className="text-xs capitalize">
                      {appointment.status}
                    </IonBadge>
                  </div>
                </IonItem>
              ))}
            </IonList>
            <div className="p-4 border-t border-gray-100">
              <IonButton expand="block" fill="clear" color="primary" onClick={() => openModal('appointments')}>
                View All Appointments
                <IonIcon icon={chevronForward} slot="end" />
              </IonButton>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Family Members */}
        <IonCard className="rounded-2xl shadow-sm mb-4">
          <IonCardHeader className="bg-white border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <IonIcon icon={peopleOutline} className="text-purple-600 text-xl" />
              </div>
              <div>
                <IonCardTitle className="text-lg font-semibold">Family Members</IonCardTitle>
                <p className="text-sm text-gray-500">Your family circle</p>
              </div>
            </div>
          </IonCardHeader>
          <IonCardContent className="p-0">
            <IonList lines="none">
              {familyMembers.slice(0, 2).map((member, index) => (
                <IonItem key={index} className="px-4 py-3">
                  <div className="flex items-center space-x-3 w-full">
                    <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center">
                      <IonIcon icon={personCircleOutline} className="text-gray-600 text-xl" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{member.name}</h3>
                      <p className="text-sm text-gray-600">{member.relation}</p>
                    </div>
                  </div>
                </IonItem>
              ))}
            </IonList>
            <div className="p-4 border-t border-gray-100">
              <IonButton expand="block" fill="clear" color="primary" onClick={() => openModal('familyMembers')}>
                View All Family Members
                <IonIcon icon={chevronForward} slot="end" />
              </IonButton>
            </div>
          </IonCardContent>
        </IonCard>

        {/* My Dietary Plan */}
        <IonCard className="rounded-2xl shadow-sm mb-4">
          <IonCardHeader className="bg-white border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <IonIcon icon={nutritionOutline} className="text-green-600 text-xl" />
              </div>
              <div>
                <IonCardTitle className="text-lg font-semibold">My Dietary Plan</IonCardTitle>
                <p className="text-sm text-gray-500">Weekly meal schedule</p>
              </div>
            </div>
          </IonCardHeader>
          <IonCardContent className="p-0">
            <IonList lines="none">
              {dietaryPlan.slice(0, 2).map((plan, index) => (
                <IonItem key={index} className="px-4 py-3">
                  <div className="w-full">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-800">{plan.day}</h3>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                        {plan.calories} cal
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">{plan.meals}</p>
                  </div>
                </IonItem>
              ))}
            </IonList>
            <div className="p-4 border-t border-gray-100">
              <IonButton expand="block" fill="clear" color="primary" onClick={() => openModal('dietaryPlan')}>
                View Full Plan
                <IonIcon icon={chevronForward} slot="end" />
              </IonButton>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Recent Test Results */}
        <IonCard className="rounded-2xl shadow-sm mb-4">
          <IonCardHeader className="bg-white border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <IonIcon icon={documentTextOutline} className="text-orange-600 text-xl" />
              </div>
              <div>
                <IonCardTitle className="text-lg font-semibold">Recent Test Results</IonCardTitle>
                <p className="text-sm text-gray-500">Latest medical reports</p>
              </div>
            </div>
          </IonCardHeader>
          <IonCardContent className="p-0">
            <IonList lines="none">
              {recentTests.slice(0, 2).map((test, index) => (
                <IonItem key={index} className="px-4 py-3">
                  <div className="flex items-start justify-between w-full">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-gray-800">{test.name}</h3>
                        {test.critical && (
                          <IonBadge color="danger" className="text-xs">
                            Critical
                          </IonBadge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{test.date}</p>
                    </div>
                    <IonBadge color={test.status === 'Completed' ? 'success' : 'warning'} className="text-xs capitalize">
                      {test.status}
                    </IonBadge>
                  </div>
                </IonItem>
              ))}
            </IonList>
            <div className="p-4 border-t border-gray-100">
              <IonButton expand="block" fill="clear" color="primary" onClick={() => openModal('recentTests')}>
                View All Tests
                <IonIcon icon={chevronForward} slot="end" />
              </IonButton>
            </div>
          </IonCardContent>
        </IonCard>

        {/* MODALS - ALL INCLUDED AND WORKING */}
        
        {/* Appointments Modal */}
        <IonModal isOpen={showModal === 'appointments'} onDidDismiss={closeModal}>
          <IonHeader>
            <IonToolbar className="bg-gradient-to-r from-blue-600 to-purple-600">
              <IonTitle className="text-white">All Appointments</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={closeModal} className="text-white">
                  <IonIcon icon={close} slot="icon-only" />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <div className="space-y-4">
              {appointments.map((appointment, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-800 text-lg">{appointment.doctor}</h3>
                    <IonBadge color={getStatusColor(appointment.status)} className="capitalize">
                      {appointment.status}
                    </IonBadge>
                  </div>
                  <p className="text-gray-600 mb-2">{appointment.department}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center space-x-1">
                      <IonIcon icon={calendarOutline} />
                      <span>{appointment.date}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <IonIcon icon={time} />
                      <span>{appointment.time}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </IonContent>
        </IonModal>

        {/* Family Members Modal */}
        <IonModal isOpen={showModal === 'familyMembers'} onDidDismiss={closeModal}>
          <IonHeader>
            <IonToolbar className="bg-gradient-to-r from-purple-600 to-pink-600">
              <IonTitle className="text-white">Family Members</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={closeModal} className="text-white">
                  <IonIcon icon={close} slot="icon-only" />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <div className="space-y-4">
              {familyMembers.map((member, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center space-x-4">
                    <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center">
                      <IonIcon icon={personCircleOutline} className="text-purple-600 text-2xl" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 text-lg">{member.name}</h3>
                      <p className="text-gray-600">{member.relation} • {member.age}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </IonContent>
        </IonModal>

        {/* Dietary Plan Modal */}
        <IonModal isOpen={showModal === 'dietaryPlan'} onDidDismiss={closeModal}>
          <IonHeader>
            <IonToolbar className="bg-gradient-to-r from-green-600 to-teal-600">
              <IonTitle className="text-white">Weekly Dietary Plan</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={closeModal} className="text-white">
                  <IonIcon icon={close} slot="icon-only" />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <div className="space-y-4">
              {dietaryPlan.map((plan, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-800 text-lg">{plan.day}</h3>
                    <div className="flex items-center space-x-1 text-green-600">
                      <IonIcon icon={nutritionOutline} />
                      <span className="text-sm font-medium">{plan.calories} cal</span>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{plan.meals}</p>
                </div>
              ))}
            </div>
          </IonContent>
        </IonModal>

        {/* Recent Tests Modal */}
        <IonModal isOpen={showModal === 'recentTests'} onDidDismiss={closeModal}>
          <IonHeader>
            <IonToolbar className="bg-gradient-to-r from-orange-600 to-red-600">
              <IonTitle className="text-white">Test Results</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={closeModal} className="text-white">
                  <IonIcon icon={close} slot="icon-only" />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <div className="space-y-4">
              {recentTests.map((test, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-800 text-lg">{test.name}</h3>
                    <div className="flex items-center space-x-2">
                      {test.critical && (
                        <IonBadge color="danger" className="text-xs">
                          Critical
                        </IonBadge>
                      )}
                      <IonBadge color={test.status === 'Completed' ? 'success' : 'warning'} className="capitalize">
                        {test.status}
                      </IonBadge>
                    </div>
                  </div>
                  <p className="text-gray-600">Date: {test.date}</p>
                  {test.status === 'Completed' && (
                    <IonButton size="small" color="primary" className="mt-2">
                      View Report
                    </IonButton>
                  )}
                </div>
              ))}
            </div>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
}