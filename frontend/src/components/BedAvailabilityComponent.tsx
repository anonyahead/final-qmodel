// import React, { useState } from "react";
// import {
//   IonContent,
//   IonPage,
//   IonCol,
//   IonRow,
//   IonGrid,
//   IonText,
//   IonCard,
//   IonCardContent,
//   IonSearchbar,
//   IonList,
//   IonSelect,
//   IonSelectOption,
//   IonHeader,
//   IonToolbar,
//   IonButtons,
//   IonBackButton,
//   IonTitle,
// } from "@ionic/react";
// import "../theme/tailwind.css";

// const BedAvailabilityComponent: React.FC = () => {
//   const beds: {
//     Hospital: {
//       [key: string]: {
//         ward: string[];
//         floor: { [key: string]: number[] };
//         bed: { [key: string]: { [key: number]: boolean } };
//       };
//     };
//   } = {
//     Hospital: {
//       abc: {
//         ward: ["OPD", "ICU", "General"],
//         floor: {
//           OPD: [1, 2],
//           ICU: [1, 3],
//           General: [2, 3],
//         },
//         bed: {
//           OPD: {
//             101: true,
//             102: true,
//             103: false,
//             201: true,
//             202: false,
//           },
//           ICU: {
//             105: true,
//             106: false,
//             305: true,
//             306: true,
//           },
//           General: {
//             209: true,
//             2010: true,
//             309: false,
//             3010: true,
//           },
//         },
//       },
//       xyz: {
//         ward: ["OPD", "ICU", "General"],
//         floor: {
//           OPD: [1],
//           ICU: [2, 3],
//           General: [1, 3],
//         },
//         bed: {
//           OPD: {
//             101: true,
//             102: false,
//           },
//           ICU: {
//             205: true,
//             207: false,
//             305: true,
//           },
//           General: {
//             109: true,
//             3010: false,
//           },
//         },
//       },
//     },
//   };

//   const [searchText, setSearchText] = useState("");
//   const [selectedHospital, setSelectedHospital] = useState<string | null>(null);
//   const [selectedWard, setSelectedWard] = useState<string | null>(null);
//   const [selectedFloor, setSelectedFloor] = useState<number | null>(null);

//   const filteredHospitals = Object.keys(beds.Hospital).filter((hospital) =>
//     hospital.toLowerCase().includes(searchText.toLowerCase())
//   );

//   const floorsForWard =
//     selectedHospital && selectedWard
//       ? beds.Hospital[selectedHospital].floor[selectedWard]
//       : [];

//   return (
//     <IonPage>
//       <IonHeader>
//         <IonToolbar>
//           <IonButtons slot="start">
//             <IonBackButton defaultHref="/landing"></IonBackButton>
//           </IonButtons>
//           <IonTitle>Bed Availability</IonTitle>
//         </IonToolbar>
//       </IonHeader>
//       <IonContent className="ion-padding">
//         {/* Search Bar */}
//         <IonSearchbar
//           value={searchText}
//           onIonInput={(e) => setSearchText(e.detail.value!)}
//           placeholder="Search Hospital"
//         />

//         {/* Hospital List and Ward Selector */}
//         <IonList>
//           <IonSelect
//             value={selectedHospital}
//             placeholder="Select Hospital"
//             onIonChange={(e) => setSelectedHospital(e.detail.value)}
//           >
//             {filteredHospitals.map((hospital) => (
//               <IonSelectOption key={hospital} value={hospital}>
//                 {hospital}
//               </IonSelectOption>
//             ))}
//           </IonSelect>
//         </IonList>

//         {selectedHospital && (
//           <IonList>
//             <IonSelect
//               value={selectedWard}
//               placeholder="Select Ward"
//               onIonChange={(e) => {
//                 setSelectedWard(e.detail.value);
//                 setSelectedFloor(null); // Reset floor on new ward selection
//               }}
//             >
//               {beds.Hospital[
//                 selectedHospital as keyof typeof beds.Hospital
//               ].ward.map((ward) => (
//                 <IonSelectOption key={ward} value={ward}>
//                   {ward}
//                 </IonSelectOption>
//               ))}
//             </IonSelect>
//           </IonList>
//         )}

//         {selectedHospital && selectedWard && floorsForWard.length > 0 && (
//           <IonList>
//             <IonSelect
//               value={selectedFloor}
//               placeholder="Select Floor"
//               onIonChange={(e) => setSelectedFloor(e.detail.value)}
//             >
//               {floorsForWard.map((floor) => (
//                 <IonSelectOption key={floor} value={floor}>
//                   Floor {floor}
//                 </IonSelectOption>
//               ))}
//             </IonSelect>
//           </IonList>
//         )}

//         {selectedHospital && selectedWard && selectedFloor && (
//           <>
//             {/* Availability Scale */}
//             <IonCard className="mb-4">
//               <IonCardContent>
//                 <IonGrid>
//                   <IonRow>
//                     <IonCol
//                       size="6"
//                       className="flex items-center justify-center"
//                     >
//                       <div className="w-6 h-6 bg-green-500 mr-2" />
//                       <IonText>Available (Green)</IonText>
//                     </IonCol>
//                     <IonCol
//                       size="6"
//                       className="flex items-center justify-center"
//                     >
//                       <div className="w-6 h-6 bg-red-500 mr-2" />
//                       <IonText>Not Available (Red)</IonText>
//                     </IonCol>
//                   </IonRow>
//                 </IonGrid>
//               </IonCardContent>
//             </IonCard>

//             {/* Bed Availability Grid */}
//             <IonCard>
//               <IonCardContent>
//                 <IonText className="font-bold text-lg">
//                   {selectedWard} Ward - Bed Availability on Floor{" "}
//                   {selectedFloor}
//                 </IonText>
//                 <IonGrid>
//                   <IonRow>
//                     {Object.entries(
//                       beds.Hospital[selectedHospital].bed[selectedWard]
//                     )
//                       .filter(
//                         ([room]) =>
//                           Math.floor(Number(room) / 100) === selectedFloor
//                       )
//                       .map(([room, available]) => (
//                         <IonCol size="3" key={room} className="text-center">
//                           <div
//                             className={`w-full h-20 rounded-md ${
//                               available ? "bg-green-500" : "bg-red-500"
//                             } flex items-center justify-center text-white`}
//                           >
//                             <IonText>Room {room}</IonText>
//                           </div>
//                         </IonCol>
//                       ))}
//                   </IonRow>
//                 </IonGrid>
//               </IonCardContent>
//             </IonCard>
//           </>
//         )}
//       </IonContent>
//     </IonPage>
//   );
// };

// export default BedAvailabilityComponent;
import React, { useState } from "react";
import {
  IonContent,
  IonPage,
  IonCol,
  IonRow,
  IonGrid,
  IonText,
  IonCard,
  IonCardContent,
  IonSearchbar,
  IonList,
  IonSelect,
  IonSelectOption,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonBadge,
  IonChip,
  IonIcon,
  IonButton,
} from "@ionic/react";
import { bed, location, layers, refresh, alertCircle, checkmarkCircle } from "ionicons/icons";
import "../theme/tailwind.css";

const BedAvailabilityComponent: React.FC = () => {
  const beds: {
    Hospital: {
      [key: string]: {
        ward: string[];
        floor: { [key: string]: number[] };
        bed: { [key: string]: { [key: number]: boolean } };
      };
    };
  } = {
    Hospital: {
      abc: {
        ward: ["OPD", "ICU", "General"],
        floor: {
          OPD: [1, 2],
          ICU: [1, 3],
          General: [2, 3],
        },
        bed: {
          OPD: {
            101: true,
            102: true,
            103: false,
            201: true,
            202: false,
          },
          ICU: {
            105: true,
            106: false,
            305: true,
            306: true,
          },
          General: {
            209: true,
            2010: true,
            309: false,
            3010: true,
          },
        },
      },
      xyz: {
        ward: ["OPD", "ICU", "General"],
        floor: {
          OPD: [1],
          ICU: [2, 3],
          General: [1, 3],
        },
        bed: {
          OPD: {
            101: true,
            102: false,
          },
          ICU: {
            205: true,
            207: false,
            305: true,
          },
          General: {
            109: true,
            3010: false,
          },
        },
      },
    },
  };

  const [searchText, setSearchText] = useState("");
  const [selectedHospital, setSelectedHospital] = useState<string | null>(null);
  const [selectedWard, setSelectedWard] = useState<string | null>(null);
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);

  const filteredHospitals = Object.keys(beds.Hospital).filter((hospital) =>
    hospital.toLowerCase().includes(searchText.toLowerCase())
  );

  const floorsForWard =
    selectedHospital && selectedWard
      ? beds.Hospital[selectedHospital].floor[selectedWard]
      : [];

  // Calculate available beds
  const getAvailableBedsCount = () => {
    if (!selectedHospital || !selectedWard || !selectedFloor) return 0;
    
    const wardBeds = beds.Hospital[selectedHospital].bed[selectedWard];
    return Object.entries(wardBeds)
      .filter(([room, available]) => 
        Math.floor(Number(room) / 100) === selectedFloor && available
      ).length;
  };

  const getTotalBedsCount = () => {
    if (!selectedHospital || !selectedWard || !selectedFloor) return 0;
    
    const wardBeds = beds.Hospital[selectedHospital].bed[selectedWard];
    return Object.entries(wardBeds)
      .filter(([room]) => Math.floor(Number(room) / 100) === selectedFloor)
      .length;
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="bg-gradient-to-r from-blue-600 to-purple-600">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/landing" className="text-white" />
          </IonButtons>
          <IonTitle className="text-white">Bed Availability</IonTitle>
          <IonButtons slot="end">
            <IonButton fill="clear" className="text-white">
              <IonIcon icon={refresh} slot="icon-only" />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding bg-gray-50">
        {/* Header Stats */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-3 rounded-xl">
                <IonIcon icon={bed} className="text-blue-600 text-2xl" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Real-time Bed Status</h1>
                <p className="text-gray-600">Check availability across hospitals</p>
              </div>
            </div>
            <IonBadge color="success" className="text-sm">
              Live
            </IonBadge>
          </div>

          {/* Quick Stats */}
          {selectedHospital && selectedWard && selectedFloor && (
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-green-50 rounded-lg p-3 text-center border border-green-200">
                <p className="text-2xl font-bold text-green-600">{getAvailableBedsCount()}</p>
                <p className="text-sm text-green-700">Available Beds</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-3 text-center border border-blue-200">
                <p className="text-2xl font-bold text-blue-600">{getTotalBedsCount()}</p>
                <p className="text-sm text-blue-700">Total Beds</p>
              </div>
            </div>
          )}
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
          <IonSearchbar
            value={searchText}
            onIonInput={(e) => setSearchText(e.detail.value!)}
            placeholder="Search hospitals by name..."
            className="custom-searchbar"
          />
        </div>

        {/* Selection Cards */}
        <div className="space-y-4 mb-6">
          {/* Hospital Selection */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-purple-100 p-2 rounded-lg">
                <IonIcon icon={location} className="text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Select Hospital</h3>
                <p className="text-sm text-gray-600">Choose a healthcare facility</p>
              </div>
            </div>
            <IonSelect
              value={selectedHospital}
              placeholder="Choose Hospital"
              onIonChange={(e) => setSelectedHospital(e.detail.value)}
              className="custom-select"
            >
              {filteredHospitals.map((hospital) => (
                <IonSelectOption key={hospital} value={hospital}>
                  <div className="flex items-center space-x-2">
                    <IonIcon icon={location} className="text-blue-500" />
                    <span>{hospital.toUpperCase()} Hospital</span>
                  </div>
                </IonSelectOption>
              ))}
            </IonSelect>
          </div>

          {/* Ward Selection */}
          {selectedHospital && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <IonIcon icon={layers} className="text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Select Ward Type</h3>
                  <p className="text-sm text-gray-600">Choose department/ward</p>
                </div>
              </div>
              <IonSelect
                value={selectedWard}
                placeholder="Select Ward"
                onIonChange={(e) => {
                  setSelectedWard(e.detail.value);
                  setSelectedFloor(null);
                }}
                className="custom-select"
              >
                {beds.Hospital[
                  selectedHospital as keyof typeof beds.Hospital
                ].ward.map((ward) => (
                  <IonSelectOption key={ward} value={ward}>
                    {ward} Ward
                  </IonSelectOption>
                ))}
              </IonSelect>
            </div>
          )}

          {/* Floor Selection */}
          {selectedHospital && selectedWard && floorsForWard.length > 0 && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-green-100 p-2 rounded-lg">
                  <IonIcon icon={layers} className="text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Select Floor</h3>
                  <p className="text-sm text-gray-600">Choose floor level</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {floorsForWard.map((floor) => (
                  <IonChip
                    key={floor}
                    outline={selectedFloor !== floor}
                    color={selectedFloor === floor ? "primary" : "medium"}
                    onClick={() => setSelectedFloor(floor)}
                    className="cursor-pointer"
                  >
                    Floor {floor}
                  </IonChip>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bed Availability Display */}
        {selectedHospital && selectedWard && selectedFloor && (
          <div className="space-y-4">
            {/* Legend */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <h4 className="font-semibold text-gray-800 mb-3">Status Legend</h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Occupied</span>
                </div>
                <div className="flex items-center space-x-2">
                  <IonIcon icon={checkmarkCircle} className="text-green-500 text-lg" />
                  <span className="text-sm text-gray-600">Ready</span>
                </div>
              </div>
            </div>

            {/* Bed Grid */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    {selectedWard} Ward - Floor {selectedFloor}
                  </h3>
                  <p className="text-gray-600">{selectedHospital.toUpperCase()} Hospital</p>
                </div>
                <IonBadge color={getAvailableBedsCount() > 0 ? "success" : "danger"}>
                  {getAvailableBedsCount() > 0 ? "Available" : "Full"}
                </IonBadge>
              </div>

              <IonGrid>
                <IonRow className="gap-3 justify-center">
                  {Object.entries(
                    beds.Hospital[selectedHospital].bed[selectedWard]
                  )
                    .filter(
                      ([room]) =>
                        Math.floor(Number(room) / 100) === selectedFloor
                    )
                    .map(([room, available]) => (
                      <IonCol size="auto" key={room}>
                        <div
                          className={`w-20 h-20 rounded-xl flex flex-col items-center justify-center transition-all duration-300 ${
                            available 
                              ? "bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg" 
                              : "bg-gradient-to-br from-red-500 to-red-600 text-white shadow-lg"
                          } hover:scale-105 cursor-pointer`}
                        >
                          <IonText className="font-bold text-sm">Room</IonText>
                          <IonText className="font-bold text-lg">{room}</IonText>
                          <div className="flex items-center space-x-1 mt-1">
                            <IonIcon 
                              icon={available ? checkmarkCircle : alertCircle} 
                              className="text-xs" 
                            />
                            <IonText className="text-xs">
                              {available ? "Free" : "Taken"}
                            </IonText>
                          </div>
                        </div>
                      </IonCol>
                    ))}
                </IonRow>
              </IonGrid>

              {/* Summary */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
                  <span>Available: <strong className="text-green-600">{getAvailableBedsCount()}</strong></span>
                  <span>Occupied: <strong className="text-red-600">{getTotalBedsCount() - getAvailableBedsCount()}</strong></span>
                  <span>Total: <strong className="text-blue-600">{getTotalBedsCount()}</strong></span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!selectedHospital && (
          <div className="text-center py-12">
            <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <IonIcon icon={bed} className="text-blue-500 text-2xl" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Select a Hospital</h3>
            <p className="text-gray-600">Choose a hospital to view bed availability</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default BedAvailabilityComponent;