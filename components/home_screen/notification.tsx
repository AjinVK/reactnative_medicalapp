import BellFilledIcon from "@/assets/images/alert-fill.svg";
import BellRegularIcon from "@/assets/images/alert-regular.svg";
import MedicationFilledIcon from "@/assets/images/maki_doctor-filled.svg";
import MedicationIcon from "@/assets/images/maki_doctor.svg";
import { ThemedView } from "@/components/themed-view";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import PatientHistoryService from "@/app/services/patientHistoryService";

export default function Notification() {
    const [selectedTab, setSelectedTab] = useState<"alert" | "medication">("alert");
    const [medications, setMedications] = useState<any[]>([]);
    const [selectedMedication, setSelectedMedication] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const isAlertSelected = selectedTab === "alert";
    const isMedicationSelected = selectedTab === "medication";

    useEffect(() => {
        if (isMedicationSelected) {
            fetchMedications();
        }
    }, [isMedicationSelected]);

    const fetchMedications = async () => {
        try {
            setLoading(true);
            const patientId = await AsyncStorage.getItem("patient_id");
            if (!patientId) {
                // console.log("No patient_id found");
                setLoading(false);
                return;
            }

            const response = await PatientHistoryService.getPatientHistoryById(patientId);
            if (response.success && response.data) {
                const allMeds: any[] = [];
                response.data.forEach((item: any) => {
                    try {
                        const details = item.details ? JSON.parse(item.details) : {};
                        if (details.medications && Array.isArray(details.medications)) {
                            const conditionName = typeof item.medical_conditions === "object"
                                ? item.medical_conditions?.name
                                : item.medical_conditions || "Unknown Condition";
                            
                            const medsWithCondition = details.medications.map((med: any) => ({
                                ...med,
                                conditionName
                            }));
                            allMeds.push(...medsWithCondition);
                        }
                    } catch (e) {
                        console.error("Error parsing patient history item details:", e);
                    }
                });
                setMedications(allMeds);
                if (allMeds.length > 0) {
                    setSelectedMedication(allMeds[0]);
                }
            }
        } catch (error) {
            console.error("Error fetching medications:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ThemedView style={styles.wrapper}>
            {/*
             * iOS shadow fix: outer View has shadow, inner clips content.
             * elevation-only on a rounded View with no iOS shadow props = invisible on iOS.
             */}
            <View style={styles.cardShadow}>
                <View style={styles.cardInner}>
                    {/* Banner */}
                        <View style={[styles.bannerContent, isMedicationSelected && { justifyContent: "center" }]}>
                            <View style={[styles.bannerText, isMedicationSelected && { marginRight: 0, alignItems: "center" }]}>
                                {isMedicationSelected && loading ? (
                                    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", paddingVertical: 20 }}>
                                        <ActivityIndicator size="small" color="#1E3A5F" />
                                    </View>
                                ) : isMedicationSelected && selectedMedication ? (
                                    <View style={styles.medDetailCard}>
                                        {selectedMedication.conditionName ? (
                                            <Text style={{ textAlign: "center", fontSize: 14, fontWeight: "bold", color: "#1E3A5F", marginBottom: 5 }}>
                                                {selectedMedication.conditionName}
                                            </Text>
                                        ) : null}
                                        <View style={styles.medFormRow}>
                                            <Text style={styles.medFormLabel}>Medication</Text>
                                            <Text style={styles.medFormValue} numberOfLines={1}>{selectedMedication.label}</Text>
                                        </View>
                                        {/* <View style={styles.medDivider} /> */}
                                        <View style={styles.medFormRow}>
                                            <Text style={styles.medFormLabel}>Dosage</Text>
                                            <Text style={styles.medFormValue}>{selectedMedication.dose}</Text>
                                        </View>
                                        {/* <View style={styles.medDivider} /> */}
                                        <View style={styles.medFormRow}>
                                            <Text style={styles.medFormLabel}>Duration</Text>
                                            <Text style={styles.medFormValue}>{selectedMedication.days} Days</Text>
                                        </View>
                                        {/* <View style={styles.medDivider} /> */}
                                        <View style={styles.medFormRow}>
                                            <Text style={styles.medFormLabel}>Period</Text>
                                            <Text style={styles.medFormValue}>{selectedMedication.startDate} - {selectedMedication.endDate}</Text>
                                        </View>
                                    </View>
                                ) : (
                                    <>
                                        <Text style={styles.greeting}>HI" Good morning</Text>
                                        <Text style={styles.subText}>
                                            Welcome to our special health meeting and your health is
                                            very important to us
                                        </Text>
                                    </>
                                )}
                                {!isMedicationSelected && (
                                    <Pressable className="mt-5"
                                        style={({ pressed }) => [
                                            styles.viewButtonPressable,
                                            pressed && { opacity: 0.7 },
                                        ]}
                                    >
                                        <View style={styles.viewButtonShadow}>
                                            <Text style={styles.viewButtonText}>View</Text>
                                        </View>
                                    </Pressable>
                                )}
                            </View>

                            {!isMedicationSelected && (
                                <View>
                                    <Image
                                        source={require("@/assets/images/doctors.png")}
                                        style={styles.doctorImage}
                                        resizeMode="contain"
                                    />
                                </View>
                            )}
                        </View>

                    {/* Tab row */}
                    <View className="flex-row">
                        <Pressable
                            onPress={() => setSelectedTab("alert")}
                            className="flex-1"
                        >
                            <View
                                className={`h-7 w-full items-center justify-center flex-row ${isAlertSelected ? "bg-[#E8F7FFD4]" : "bg-[#FFF]"}`}
                            >
                                {isAlertSelected ? (
                                    <BellFilledIcon width={14} height={14} />
                                ) : (
                                    <BellRegularIcon width={14} height={14} />
                                )}
                                <Text
                                    className={`ml-1 ${isAlertSelected ? "text-blue-700 font-bold" : "text-black"}`}
                                >
                                    Alert
                                </Text>
                                {/* <View className="w-1.5 h-1.5 bg-red-500 rounded-full ml-1 -mt-2" /> */}
                            </View>
                        </Pressable>

                        <Pressable
                            onPress={() => setSelectedTab("medication")}
                            className="flex-1"
                        >
                            <View className={`h-7 w-full items-center justify-center flex-row ${isMedicationSelected ? "bg-[#E8F7FFD4]" : "bg-[#FFF]"}`}>
                                    {isMedicationSelected ? (
                                        <MedicationFilledIcon width={14} height={14}/>
                                    ) : (
                                        <MedicationIcon width={14} height={14}/>
                                    )}
                                    <Text className={`ml-1 ${isMedicationSelected ? "text-blue-700 font-bold" : "text-black"}`}>
                                        Medication
                                    </Text>
                            </View>
                        </Pressable>
                    </View>

                </View>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        paddingHorizontal: 16,
    },

    // --- Card shadow/clip split (iOS fix) ---
    cardShadow: {
        borderRadius: 9,
        marginBottom: 20,
        backgroundColor: "#D1EBFA",
        // iOS shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        // Android
        elevation: 3,
    },
    cardInner: {
        borderRadius: 9,
        overflow: "hidden",
    },

    // Banner
    bannerContent: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 15,
        minHeight: 165, // Keep height consistent across tabs
    },
    bannerText: {
        flex: 1,
        marginRight: 10,
    },
    greeting: {
        fontSize: 20,
        marginBottom: 7,
        fontWeight: "600",
        color: "#000",
    },
    subText: {
        fontSize: 13,
        color: "#414141",
        lineHeight: 16,
    },

    // "View" button — iOS shadow fix
    viewButtonPressable: {
        marginTop: 19,
    },
    viewButtonShadow: {
        borderRadius: 6,
        alignItems: "center",
        justifyContent: "center",
        height: 24,
        width: 65,
        backgroundColor: "#fff",
        // iOS shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.15,
        shadowRadius: 3,
        // Android
        elevation: 3,
    },
    viewButtonText: {
        fontWeight: "500",
        fontSize: 13,
        color: "#000",
    },

    doctorImage: {
        width: 150,
        height: 150,
        marginTop: -10,
    },

    // Tabs
    tabRow: {
        flexDirection: "row",
    },
    tabPressable: {
        flex: 1,
    },
    tabContent: {
        flexDirection: "row",
        alignItems: "center",
    },
    tabIcon: {
        marginRight: 7,
    },
    alertBadge: {
        width: 6,
        height: 6,
        borderRadius: 4,
        backgroundColor: "#FF0000",
        marginLeft: 3,
        marginTop: -10,
    },

    // Medication Detail Form Layout
    medDetailCard: {
        width: "100%",
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    medFormRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 6,
    },
    medFormLabel: {
        fontSize: 11,
        fontWeight: "600",
        color: "#78909C",
        flex: 1,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    medFormValue: {
        fontSize: 13,
        fontWeight: "700",
        color: "#1E3A5F",
        flex: 2,
        textAlign: "right",
    },
    // medDivider: {
    //     height: 0.5,
    //     backgroundColor: "rgba(30, 107, 141, 0.2)",
    //     width: "100%",
    // },
});