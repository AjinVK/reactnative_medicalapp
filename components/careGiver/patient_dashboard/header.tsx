import { IconSymbol } from "@/components/ui/icon-symbol";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { Avatar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PatientDashboardHeader() {
    const { image, name } = useLocalSearchParams<{
        image?: string;
        name?: string;
    }>();

    const patientHistory = () => {
        router.push("/screen/PatientHistoryPage");
    }

    return (
        <SafeAreaView className="mt-[10px] mb-[20px]">
            <View className="px-4">
                <View className="flex-row items-center justify-between">
                    <Pressable onPress={() => router.push("/screen/PatientProfilePage")} className="active:opacity-70">
                        <Avatar.Image
                            size={40}
                            source={{
                                uri: image ?? "https://cdn-icons-png.flaticon.com/512/149/149071.png",
                            }}
                            style={{ backgroundColor: "white" }} />
                    </Pressable>

                    <Text className="text-[20px] font-semibold">{name ?? "Patient Name"}</Text>

                    <TouchableOpacity onPress={patientHistory}>
                        <IconSymbol name={"history.fill"} color={"black"} size={26} />
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView >
    );
}