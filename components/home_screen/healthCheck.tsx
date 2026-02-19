import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useNavigation } from "@react-navigation/native";
import { Pressable, Text, View } from "react-native";
import healthCheckStyle from "./styles/healthCheckStyle";
import { router } from "expo-router";

export default function HealthCheck() {
    const navigation = useNavigation<any>();

    return (
        <View style={{ paddingHorizontal: 16 }}>
            <Text style={healthCheckStyle.title}>Health check</Text>

            {/* <Pressable onPress={() => navigation.navigate("mcqPage")}> */}
            <Pressable onPress={() => router.push("/screen/MCQPage")}>
                <View style={healthCheckStyle.card}>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <Text style={healthCheckStyle.mcqText}>How about you feel now ?</Text>
                        <IconSymbol size={24} name={"arrow-right.fill"} color={"black"} />
                    </View>
                </View>
            </Pressable>
        </View>
    );
}