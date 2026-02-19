import BellFilledIcon from "@/assets/images/alert-fill.svg";
import BellRegularIcon from "@/assets/images/alert-regular.svg";
import MedicationFilledIcon from "@/assets/images/maki_doctor-filled.svg";
import MedicationIcon from "@/assets/images/maki_doctor.svg";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { default as notificationStyle } from './styles/notificationStyle';

export default function Notification() {
    const [selectedTab, setSelectedTab] = useState<"alert" | "medication">("alert");
    const isAlertSelected = selectedTab === "alert";
    const isMedicationSelected = selectedTab === "medication";

    const cardBg = useThemeColor(
        { light: "#D1EBFA", dark: "#D1EBFA" },
        "background"
    );

    return (
        <ThemedView className="px-4">

            <View className="rounded-[9px] bg-[#D1EBFA] mb-[20px]"
                style={{ elevation: 3 }}
            >
                <View className="p-[15px]">
                    <View className="flex-row items-center justify-between">
                        <View className="flex-1 mr-[10px]">
                            <Text className="text-[20px] mb-[7px] font-semibold text-[#000]">
                                HI" Good morning
                            </Text>
                            <Text className="text-[13px] text-[#414141] leading-[16px]">
                                Welcome to our special health meeting and your health is very important to us
                            </Text>
                            <Pressable
                                className="mt-[19px] rounded-md items-center justify-center h-[24px] w-[65px] bg-[#fff] px-[5px] active:opacity-70"
                                style={{ elevation: 3 }}
                            >
                                <Text className="font-medium text-[13px] text-[#000]">
                                    View
                                </Text>
                            </Pressable>
                        </View>

                        <View>
                            <Image
                                source={require("@/assets/images/doctors.png")}
                                // className="w-[150px] h-[150px] -mt-[10px]"
                                style={{ width: 150, height: 150, marginTop: -10, }}
                                resizeMode="contain"
                            />
                        </View>
                    </View>
                </View>

                <View className="flex-row">
                    <Pressable
                        className="active:opacity-70"
                        onPress={() => setSelectedTab("alert")}
                        // onPress={() => setSelectedTab(isAlertSelected ? null : "alert")}
                        style={[
                            notificationStyle.alertButton,
                            isAlertSelected && { backgroundColor: "#E8F7FFD4" },
                        ]}
                    >
                        <View className="flex-row items-center">
                            {isAlertSelected ? (
                                <BellFilledIcon width={14} height={14} style={{ marginRight: 7 }} />
                            ) : (
                                <BellRegularIcon width={14} height={14} style={{ marginRight: 7 }} />
                            )}
                            <Text
                                style={[
                                    notificationStyle.alertTextDefault,
                                    isAlertSelected && notificationStyle.alertTextSelected,
                                ]}>Alert</Text>
                            <View className="w-[6px] h-[6px] rounded-[4px] bg-[#FF0000] ml-[3px] -mt-[10px]" />
                        </View>
                    </Pressable>

                    <Pressable
                        className="active:opacity-70"
                        onPress={() => setSelectedTab("medication")}
                        // onPress={() => setSelectedTab(isMedicationSelected ? null : "medication")}
                        style={[
                            notificationStyle.medicationButton,
                            isMedicationSelected && { backgroundColor: "#E8F7FFD4" },
                        ]}
                    >
                        <View className="flex-row items-center"
                        // style={{ flexDirection: "row", alignItems: "center" }}
                        >
                            {isMedicationSelected ? (
                                <MedicationFilledIcon width={14} height={14} style={{ marginRight: 7 }} />
                            ) : (
                                <MedicationIcon width={14} height={14} style={{ marginRight: 7 }} />
                            )}
                            <Text
                                style={[
                                    notificationStyle.alertTextDefault,
                                    isMedicationSelected && notificationStyle.alertTextSelected,
                                ]}>Medication</Text>
                            {/* <View style={notificationStyle.alertBadge} /> */}
                        </View>
                    </Pressable>
                </View>
            </View>
        </ThemedView>
    );
}