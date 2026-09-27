import PatientHistoryService from "@/app/services/patientHistoryService";
import { IconSymbol } from "@/components/ui/icon-symbol";
import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PatientHistoryCard, { TimelineItem } from "./PatientHistoryCard";

const PatientHistory = () => {
    const params = useLocalSearchParams();

    const [history, setHistory] = useState<TimelineItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

    const toggleExpand = (id: string) => {
        setExpandedItems((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    useEffect(() => {
        const loadHistory = async () => {
            try {
                setLoading(true);

                const { patientId: paramId } = params;

                const storedPatientId = await AsyncStorage.getItem("patient_id");

                const targetId = paramId || storedPatientId;

                // console.log("PatientHistory - Target ID:", targetId);

                if (!targetId) {
                    console.error("No patient ID found");
                    setLoading(false);
                    return;
                }

                await fetchPatientHistory(targetId as string);
            } catch (error) {
                console.error("Load history error:", error);
                setLoading(false);
            }
        };

        loadHistory();
    }, [params.patientId]);

    const getColorByGender = (gender: string) => {
        switch (gender?.toLowerCase()) {
            case "male":
                return "#6ACA60";

            case "female":
                return "#6567D5";

            default:
                return "#E1AE41";
        }
    };

    const fetchPatientHistory = async (patientId: string) => {
        try {
            // console.log("Fetching history for:", patientId);

            const response =
                await PatientHistoryService.getPatientHistoryById(patientId);

            // console.log(
            //     "PatientHistory Response:",
            //     JSON.stringify(response, null, 2)
            // );

            if (response.success && response.data) {
                const mappedData: TimelineItem[] = response.data.map(
                    (item: any) => {
                        let parsedDetails: any = {};

                        try {
                            parsedDetails = item.details
                                ? JSON.parse(item.details)
                                : {};
                        } catch {
                            // console.log("Details parse error");
                        }

                        return {
                            id: item._id,

                            date: new Date(
                                item.createdAt
                            ).toLocaleDateString(),

                            title:
                                item.action?.toUpperCase() ||
                                "Medical Record",

                            hospital:
                                item.address || "Unknown Address",

                            doctor:
                                item.caregiver_name ||
                                item.caregiver_id?.name ||
                                "Assigned Doctor",

                            desc:
                                typeof item.medical_conditions === "object"
                                    ? item.medical_conditions.name
                                    : item.medical_conditions ||
                                    "No medical condition",

                            color: getColorByGender(item.gender),

                            notes:
                                parsedDetails.notes || "",

                            medications:
                                parsedDetails.medications || [],

                            age: item.age,
                            gender: item.gender,
                            bloodGroup:
                                typeof item.bloodGroup === "object"
                                    ? item.bloodGroup.name
                                    : item.bloodGroup,
                            height: item.height,
                            weight: item.weight,
                        };
                    }
                );

                // console.log(
                //     "Mapped History:",
                //     JSON.stringify(mappedData, null, 2)
                // );

                setHistory(mappedData);
            }
        } catch (error) {
            console.error("Fetch history error:", error);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item, index }: any) => {
        const isFirst = index === 0;
        const isLast = index === history.length - 1;
        const isExpanded = expandedItems.has(item.id);

        return (
            <PatientHistoryCard
                item={item}
                isFirst={isFirst}
                isLast={isLast}
                isExpanded={isExpanded}
                onToggle={() => toggleExpand(item.id)}
            />
        );
    };

    if (loading) {
        return (
            <SafeAreaView className="flex-1 justify-center items-center bg-white">
                <ActivityIndicator size="large" />
            </SafeAreaView>
        );
    }

    if (!loading && history.length === 0) {
        return (
            <SafeAreaView className="flex-1 bg-white px-4">
                <View className="flex-row justify-between mt-[10px] mb-5">
                    <View className="flex-row items-center">
                        <TouchableOpacity
                            onPress={() => router.back()}
                        >
                            <IconSymbol
                                name={"arrow-left.fill"}
                                size={25}
                                color={"black"}
                            />
                        </TouchableOpacity>

                        <Text className="text-[20px] font-semibold ml-[16px]">
                            Patient history
                        </Text>
                    </View>
                </View>

                <View className="w-full h-[1px] bg-[#E4E4E45C]" />

                <View className="flex-1 justify-center items-center">
                    <Text className="text-gray-400 text-[14px]">
                        No history found for this patient
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-white px-4">
            {/* HEADER */}
            <View className="flex-row justify-between mt-[10px] mb-5">
                <View className="flex-row items-center">
                    <TouchableOpacity
                        onPress={() => router.back()}
                    >
                        <IconSymbol
                            name={"arrow-left.fill"}
                            size={25}
                            color={"black"}
                        />
                    </TouchableOpacity>

                    <Text className="text-[20px] font-semibold ml-[16px]">
                        Patient history
                    </Text>
                </View>

                <Ionicons
                    name="search"
                    size={24}
                    color="black"
                />
            </View>

            <View className="w-full h-[1px] bg-[#E4E4E45C]" />

            {/* LIST */}
            <FlatList
                data={history}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: 40,
                }}
            />
        </SafeAreaView>
    );
};

export default PatientHistory;


// import PatientHistoryService from "@/app/services/patientHistoryService";
// import { IconSymbol } from "@/components/ui/icon-symbol";
// import { Entypo } from "@expo/vector-icons";
// import Ionicons from "@expo/vector-icons/Ionicons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { router, useLocalSearchParams } from "expo-router";
// import React, { useEffect, useState } from "react";
// import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// interface TimelineItem {
//     id: string;
//     date: string;
//     title: string;
//     hospital: string;
//     doctor: string;
//     desc: string;
//     color: string;
// }

// const PatientHistory = () => {
//     const params = useLocalSearchParams();
//     const [history, setHistory] = useState<TimelineItem[]>([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const loadHistory = async () => {
//             try {
//                 setLoading(true);

//                 // Try to get patientId from params first, then fallback to userId in AsyncStorage
//                 const { patientId: paramId } = params;
//                 const storedUserId = await AsyncStorage.getItem("userId");
//                 const targetId = paramId || storedUserId;

//                 console.log("PatientHistory - Target ID:", targetId);
//                 console.log("PatientHistory - Param ID:", paramId);
//                 console.log("PatientHistory - Stored User ID:", storedUserId);

//                 if (!targetId) {
//                     console.error("PatientHistory - No Patient ID or User ID found");
//                     setLoading(false);
//                     return;
//                 }

//                 await fetchPatientHistory(targetId as string);
//             } catch (error) {
//                 console.error("PatientHistory - Error loading user ID:", error);
//                 setLoading(false);
//             }
//         };

//         loadHistory();
//     }, [params.patientId]);

//     const getColorByGender = (gender: string) => {
//         switch (gender) {
//             case "male":
//                 return "#6ACA60";
//             case "female":
//                 return "#6567D5";
//             default:
//                 return "#E1AE41";
//         }
//     };

//     const fetchPatientHistory = async (patientId: string) => {
//         try {
//             console.log("PatientHistory - Fetching history for:", patientId);
//             const response = await PatientHistoryService.getPatientHistoryById(patientId);

//             console.log("PatientHistory - API Full Response:", JSON.stringify(response, null, 2));

//             if (response.success && response.data) {
//                 console.log(`PatientHistory - Found ${response.data.length} records`);
//                 const mappedData: TimelineItem[] = response.data.map((item: any) => ({
//                     id: item._id,
//                     date: new Date(item.createdAt).toLocaleDateString(),
//                     title: item.details || "Medical Record",
//                     hospital: item.address || "Unknown Hospital",
//                     doctor: item.caregiver_id?.name || item.caregiver_name || "Assigned Doctor",
//                     desc: item.medical_conditions || "No description available",
//                     color: getColorByGender(item.gender),
//                 }));

//                 console.log("PatientHistory - Mapped Data:", JSON.stringify(mappedData, null, 2));
//                 setHistory(mappedData);
//             } else {
//                 console.warn("PatientHistory - API returned success:false or no data:", response.message);
//             }
//         } catch (error) {
//             console.error("PatientHistory - Fetch Error:", error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const renderItem = ({ item, index }: any) => {
//         const isFirst = index === 0;
//         const isLast = index === history.length - 1;

//         return (
//             <View className="px-2 mt-[22px]">
//                 <View className="flex-row">
//                     <Text className="text-[12px] mr-[11px] mt-[2px]">{item.date}</Text>

//                     <View className="items-center mr-[11px] self-stretch">
//                         {!isFirst && <View style={styles.lineTop} />}

//                         <View
//                             className="p-[4px] rounded-full"
//                             style={{ backgroundColor: item.color }}
//                         >
//                             <Entypo name="star" size={10} color="white" />
//                         </View>

//                         {!isLast && <View style={styles.lineBottom} />}
//                     </View>

//                     <View className="flex-1">
//                         <Text className="text-[12px] font-semibold">{item.title}</Text>

//                         <View
//                             className="bg-white rounded-lg p-[11px] border-l-[2px] mt-[10px]"
//                             style={{
//                                 borderLeftColor: item.color, elevation: 3,
//                                 shadowColor: "#000",
//                                 shadowOffset: {
//                                     width: 0,
//                                     height: 2,
//                                 },
//                                 shadowRadius: 6,
//                                 shadowOpacity: 0.1,
//                             }}
//                         >
//                             <Text className="text-[10px] font-medium mb-[2px]">{item.hospital}</Text>
//                             <Text className="text-[10px] text-[#BBBABA] font-medium mb-[6px]">{item.doctor}</Text>
//                             <Text className="text-[9px] text-[#010101] font-light mb-[15px]">{item.desc}</Text>

//                             <Pressable
//                                 className="ml-auto w-[52px] px-[7px] py-[4px] bg-[#FAFAFA] items-center rounded-[5px] active:opacity-70"
//                                 style={{ elevation: 3 }}
//                             >
//                                 <Text className="text-[8px] font-normal text-[#ACACAC]">View more</Text>
//                             </Pressable>
//                         </View>
//                     </View>
//                 </View>
//             </View>
//         );
//     };

//     if (loading) {
//         return (
//             <SafeAreaView className="flex-1 justify-center items-center bg-white">
//                 <ActivityIndicator size="large" />
//             </SafeAreaView>
//         );
//     }

//     if (!loading && history.length === 0) {
//         return (
//             <SafeAreaView className="flex-1 bg-white px-4">
//                 <View className="flex-row justify-between mt-[10px] mb-5">
//                     <View className="flex-row items-center">
//                         <TouchableOpacity onPress={() => router.back()}>
//                             <IconSymbol name={"arrow-left.fill"} size={25} color={"black"} />
//                         </TouchableOpacity>
//                         <Text className="text-[20px] font-semibold ml-[16px]">
//                             Patient history
//                         </Text>
//                     </View>
//                 </View>

//                 <View className="w-full h-[1px] bg-[#E4E4E45C]" />

//                 <View className="flex-1 justify-center items-center">
//                     <Text className="text-gray-400 text-[14px]">
//                         No history found for this patient
//                     </Text>
//                 </View>
//             </SafeAreaView>
//         );
//     }

//     return (
//         <SafeAreaView className="flex-1 bg-[white] px-4">
//             <View className="flex-row justify-between mt-[10px] mb-5">
//                 <View className="flex-row items-center">
//                     <TouchableOpacity onPress={() => router.back()}>
//                         <IconSymbol name={"arrow-left.fill"} size={25} color={"black"} />
//                     </TouchableOpacity>
//                     <Text className="text-[20px] font-semibold ml-[16px]">Patient history</Text>
//                 </View>

//                 <Ionicons name="search" size={24} color="black" />
//             </View>

//             <View className="w-full h-[1px] bg-[#E4E4E45C]" />

//             <FlatList
//                 data={history}
//                 keyExtractor={(item) => item.id}
//                 renderItem={renderItem}
//                 showsVerticalScrollIndicator={false}
//                 contentContainerStyle={{ paddingBottom: 40 }}
//             />
//         </SafeAreaView>
//     )
// }

// export default PatientHistory;

// const styles = StyleSheet.create({
//     lineTop: {
//         // width: 2,
//         // flex: 1,
//         // backgroundColor: "#E6E6E6",
//     },
//     lineBottom: {
//         width: 2,
//         flex: 1,
//         backgroundColor: "#E6E6E6",
//         marginBottom: -26
//     },
// }); 