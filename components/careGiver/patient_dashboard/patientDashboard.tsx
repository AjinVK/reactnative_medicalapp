import { StatusBar, View } from "react-native";
import { FlatList } from "react-native";
import PatientDashboardHeader from "./header";
import Chart from "@/components/home_screen/chart";
import HealthDetails from "./healthDetails";

export default function PatientDashboard() {
    const sections = [
        { key: "header", component: <PatientDashboardHeader /> },
        { key: "chart", component: <Chart /> },
        { key: "healthDetails", component: <HealthDetails /> },
    ];

    return (
        <>
            <StatusBar translucent barStyle="dark-content" />
            <View className="h-full bg-[#fff]">
                <FlatList
                    data={sections}
                    keyExtractor={(item) => item.key}
                    renderItem={({ item }) => <View>{item.component}</View>}
                    showsVerticalScrollIndicator={false} />
            </View>
        </>
    );
}