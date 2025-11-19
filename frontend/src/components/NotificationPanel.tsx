// import React, { useState, useEffect } from 'react';
// import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonItem, IonLabel, IonBadge, IonIcon, IonAvatar, IonList, IonItemSliding, IonItemOptions, IonItemOption, IonChip, IonButton, IonButtons, IonBackButton
// } from '@ionic/react';
// import { notificationsOutline, alertCircleOutline, calendarOutline, informationCircleOutline, personOutline, medkitOutline,person
// } from 'ionicons/icons';

// // Import Tailwind CSS
// import '../theme/tailwind.css';

// type NotificationType = 'emergency' | 'appointment' | 'general' | 'lab' | 'medication';

// interface Notification {
//   id: number;
//   type: NotificationType;
//   title: string;
//   description: string;
//   time: string;
//   read: boolean;
// }

// const UserNotificationCenter: React.FC = () => {
//   const [notifications, setNotifications] = useState<Notification[]>([
//     {
//       id: 1,
//       type: "emergency",
//       title: "Emergency Alert",
//       description: "There's a scheduled fire drill in your building tomorrow at 10:00 AM.",
//       time: "2 minutes ago",
//       read: false
//     },
//     {
//       id: 2,
//       type: "appointment",
//       title: "Appointment Reminder",
//       description: "Your check-up with Dr. Smith is tomorrow at 2:00 PM in Room 305.",
//       time: "1 hour ago",
//       read: false
//     },
//     {
//       id: 3,
//       type: "general",
//       title: "New COVID-19 Guidelines",
//       description: "Updated visitor policies are now in effect. Please check the website for details.",
//       time: "3 hours ago",
//       read: false
//     },
//     {
//       id: 4,
//       type: "lab",
//       title: "Lab Results Available",
//       description: "Your recent blood work results are now available in your patient portal.",
//       time: "Yesterday",
//       read: true
//     },
//     {
//       id: 5,
//       type: "medication",
//       title: "Medication Reminder",
//       description: "Remember to take your evening dose of Lisinopril.",
//       time: "2 days ago",
//       read: true
//     }
//   ]);

//   const [filter, setFilter] = useState<NotificationType | 'all'>('all');
//   const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>(notifications);
//   const [unreadCount, setUnreadCount] = useState<number>(0);

//   useEffect(() => {
//     if (filter === 'all') {
//       setFilteredNotifications(notifications);
//     } else {
//       setFilteredNotifications(notifications.filter(n => n.type === filter));
//     }
//     setUnreadCount(notifications.filter(n => !n.read).length);
//   }, [filter, notifications]);

//   const getIcon = (type: NotificationType) => {
//     switch (type) {
//       case "emergency":
//         return alertCircleOutline;
//       case "appointment":
//         return calendarOutline;
//       case "general":
//         return informationCircleOutline;
//       case "lab":
//         return personOutline;
//       case "medication":
//         return medkitOutline;
//       default:
//         return notificationsOutline;
//     }
//   };

//   const getBadgeColor = (type: NotificationType) => {
//     switch (type) {
//       case "emergency":
//         return "danger";
//       case "appointment":
//         return "primary";
//       case "general":
//         return "medium";
//       case "lab":
//         return "secondary";
//       case "medication":
//         return "success";
//       default:
//         return "medium";
//     }
//   };

//   const markAsRead = (id: number) => {
//     setNotifications(notifications.map(notif => 
//       notif.id === id ? { ...notif, read: true } : notif
//     ));
//   };

//   const categories: (NotificationType | 'all')[] = ['all', 'emergency', 'appointment', 'general', 'lab', 'medication'];

//   return (
//     <IonPage>
//       <IonHeader>
//         <IonToolbar>
//         <IonButtons slot="start">
//           <IonBackButton defaultHref="/landing"></IonBackButton>
//         </IonButtons>
//           <IonTitle>Notification</IonTitle>
//         </IonToolbar>
//       </IonHeader>
//       <IonContent fullscreen className="ion-padding">

//         <IonCard className="mb-4">
//           <IonCardHeader>
//             <IonCardTitle className="text-lg font-semibold">Filters</IonCardTitle>
//           </IonCardHeader>
//           <IonCardContent>
//             <div className="flex flex-wrap gap-2">
//               {categories.map((category) => (
//                 <IonChip
//                   key={category}
//                   color={filter === category ? getBadgeColor(category as NotificationType) : 'medium'}
//                   outline={filter !== category}
//                   onClick={() => setFilter(category)}
//                   className="capitalize"
//                 >
//                   <IonIcon icon={getIcon(category as NotificationType)} />
//                   <IonLabel>{category}</IonLabel>
//                 </IonChip>
//               ))}
//             </div>
//           </IonCardContent>
//         </IonCard>

//         <IonCard>
//           <IonCardHeader>
//             <IonCardTitle className="text-lg font-semibold">Your Notifications</IonCardTitle>
//             <IonCardSubtitle className="text-sm text-gray-500">Stay updated with your health information</IonCardSubtitle>
//           </IonCardHeader>
//           <IonCardContent>
//             <IonList>
//               {filteredNotifications.map((notification) => (
//                 <IonItemSliding key={notification.id}>
//                   <IonItem className={`${notification.read ? 'bg-white' : 'bg-blue-50'} rounded-lg mb-2`}>
//                     <IonIcon icon={getIcon(notification.type)} slot="start" color={getBadgeColor(notification.type)} className="text-2xl" />
//                     <IonLabel>
//                       <h2 className={`${notification.read ? 'font-normal' : 'font-bold'}`}>{notification.title}</h2>
//                       <p className="text-sm text-gray-600">{notification.description}</p>
//                       <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
//                     </IonLabel>
//                     <IonBadge color={getBadgeColor(notification.type)} slot="end" className="capitalize">{notification.type}</IonBadge>
//                     {!notification.read && (
//                       <IonButton
//                         fill="clear"
//                         size="small"
//                         onClick={() => markAsRead(notification.id)}
//                         className="ml-2"
//                       >
           
//                       </IonButton>
//                     )}
//                   </IonItem>
//                   <IonItemOptions side="end">
//                     {!notification.read && (
//                       <IonItemOption onClick={() => markAsRead(notification.id)} color="success">
    
//                       </IonItemOption>
//                     )}
//                   </IonItemOptions>
//                 </IonItemSliding>
//               ))}
//             </IonList>
//           </IonCardContent>
//         </IonCard>
//       </IonContent>
//     </IonPage>
//   );
// };

// export default UserNotificationCenter;

import React, { useState, useEffect } from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, 
  IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, 
  IonItem, IonLabel, IonBadge, IonIcon, IonList, IonChip, 
  IonButton, IonButtons, IonBackButton, IonGrid, IonRow, IonCol,
  IonAvatar
} from '@ionic/react';
import { 
  notificationsOutline, alertCircleOutline, calendarOutline, 
  informationCircleOutline, personOutline, medkitOutline,
  checkmarkCircle, time, filter, eye, eyeOff, trash
} from 'ionicons/icons';

import '../theme/tailwind.css';

type NotificationType = 'emergency' | 'appointment' | 'general' | 'lab' | 'medication';

interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  description: string;
  time: string;
  read: boolean;
}

const UserNotificationCenter: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: "emergency",
      title: "Emergency Alert",
      description: "There's a scheduled fire drill in your building tomorrow at 10:00 AM.",
      time: "2 minutes ago",
      read: false
    },
    {
      id: 2,
      type: "appointment",
      title: "Appointment Reminder",
      description: "Your check-up with Dr. Smith is tomorrow at 2:00 PM in Room 305.",
      time: "1 hour ago",
      read: false
    },
    {
      id: 3,
      type: "general",
      title: "New COVID-19 Guidelines",
      description: "Updated visitor policies are now in effect. Please check the website for details.",
      time: "3 hours ago",
      read: false
    },
    {
      id: 4,
      type: "lab",
      title: "Lab Results Available",
      description: "Your recent blood work results are now available in your patient portal.",
      time: "Yesterday",
      read: true
    },
    {
      id: 5,
      type: "medication",
      title: "Medication Reminder",
      description: "Remember to take your evening dose of Lisinopril.",
      time: "2 days ago",
      read: true
    }
  ]);

  const [filter, setFilter] = useState<NotificationType | 'all'>('all');
  const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>(notifications);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  useEffect(() => {
    if (filter === 'all') {
      setFilteredNotifications(notifications);
    } else {
      setFilteredNotifications(notifications.filter(n => n.type === filter));
    }
    setUnreadCount(notifications.filter(n => !n.read).length);
  }, [filter, notifications]);

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case "emergency":
        return alertCircleOutline;
      case "appointment":
        return calendarOutline;
      case "general":
        return informationCircleOutline;
      case "lab":
        return personOutline;
      case "medication":
        return medkitOutline;
      default:
        return notificationsOutline;
    }
  };

  const getBadgeColor = (type: NotificationType) => {
    switch (type) {
      case "emergency":
        return "danger";
      case "appointment":
        return "primary";
      case "general":
        return "medium";
      case "lab":
        return "secondary";
      case "medication":
        return "success";
      default:
        return "medium";
    }
  };

  const getTypeColor = (type: NotificationType) => {
    switch (type) {
      case "emergency":
        return "bg-red-100 text-red-800 border-red-200";
      case "appointment":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "general":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "lab":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "medication":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const categories: (NotificationType | 'all')[] = ['all', 'emergency', 'appointment', 'general', 'lab', 'medication'];

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="bg-gradient-to-r from-blue-600 to-purple-600">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/landing" className="text-white" />
          </IonButtons>
          <IonTitle className="text-white">Notifications</IonTitle>
          <IonButtons slot="end">
            {unreadCount > 0 && (
              <IonBadge color="light" className="text-blue-600">
                {unreadCount} New
              </IonBadge>
            )}
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="ion-padding bg-gray-50">
        {/* Header Stats */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-3 rounded-xl">
                <IonIcon icon={notificationsOutline} className="text-blue-600 text-2xl" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Notification Center</h1>
                <p className="text-gray-600">Stay updated with your health information</p>
              </div>
            </div>
            {unreadCount > 0 && (
              <IonButton fill="outline" size="small" onClick={markAllAsRead}>
                <IonIcon icon={checkmarkCircle} slot="start" />
                Mark All Read
              </IonButton>
            )}
          </div>

          {/* Quick Stats */}
          <IonGrid>
            <IonRow>
              <IonCol size="6">
                <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-2xl font-bold text-blue-600">{notifications.length}</p>
                  <p className="text-sm text-blue-700">Total</p>
                </div>
              </IonCol>
              <IonCol size="6">
                <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-2xl font-bold text-red-600">{unreadCount}</p>
                  <p className="text-sm text-red-700">Unread</p>
                </div>
              </IonCol>
            </IonRow>
          </IonGrid>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <IonIcon icon={filter} className="text-gray-600" />
              <h3 className="font-semibold text-gray-800">Filter by Category</h3>
            </div>
            <IonBadge color="medium" className="text-xs">
              {filter === 'all' ? 'All' : filter}
            </IonBadge>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <div
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all duration-200 ${
                  filter === category 
                    ? getTypeColor(category as NotificationType).replace('bg-', 'bg-').replace('text-', 'text-')
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setFilter(category)}
              >
                <div className="flex items-center space-x-2">
                  <IonIcon icon={getIcon(category as NotificationType)} className="text-sm" />
                  <span className="capitalize">{category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">
                Your Notifications
                {filter !== 'all' && (
                  <span className="text-sm font-normal text-gray-600 ml-2">
                    ({filteredNotifications.length} {filter})
                  </span>
                )}
              </h3>
              <IonButton fill="clear" size="small" color="medium">
                <IonIcon icon={time} slot="start" />
                Recent
              </IonButton>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-12">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IonIcon icon={notificationsOutline} className="text-gray-400 text-2xl" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">No Notifications</h3>
                <p className="text-gray-600">You're all caught up!</p>
              </div>
            ) : (
              filteredNotifications.map((notification) => (
                <div 
                  key={notification.id}
                  className={`p-4 transition-all duration-200 hover:bg-gray-50 ${
                    !notification.read ? 'bg-blue-50 border-l-4 border-blue-500' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    {/* Icon */}
                    <div className={`p-3 rounded-xl ${
                      notification.read ? 'bg-gray-100' : 'bg-white shadow-sm border border-gray-200'
                    }`}>
                      <IonIcon 
                        icon={getIcon(notification.type)} 
                        className={`text-xl ${
                          notification.read ? 'text-gray-400' : `text-${getBadgeColor(notification.type)}`
                        }`} 
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className={`font-semibold truncate ${
                          notification.read ? 'text-gray-600' : 'text-gray-800'
                        }`}>
                          {notification.title}
                        </h4>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                            getTypeColor(notification.type)
                          }`}>
                            {notification.type}
                          </span>
                          {!notification.read && (
                            <IonBadge color="primary" className="text-xs">
                              New
                            </IonBadge>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-2 leading-relaxed">
                        {notification.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center space-x-1">
                            <IonIcon icon={time} className="text-xs" />
                            <span>{notification.time}</span>
                          </span>
                          {!notification.read && (
                            <button 
                              onClick={() => markAsRead(notification.id)}
                              className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium"
                            >
                              <IonIcon icon={eye} className="text-xs" />
                              <span>Mark Read</span>
                            </button>
                          )}
                        </div>
                        
                        {notification.read && (
                          <div className="flex items-center space-x-1 text-green-600 text-xs">
                            <IonIcon icon={checkmarkCircle} />
                            <span>Read</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {filteredNotifications.length > 0 && (
            <div className="border-t border-gray-200 p-4 bg-gray-50">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>
                  Showing {filteredNotifications.length} of {notifications.length} notifications
                </span>
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-1 hover:text-gray-800">
                    <IonIcon icon={trash} className="text-xs" />
                    <span>Clear All</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default UserNotificationCenter;