import { FlatList, StatusBar, StyleSheet, Text, View } from "react-native";
import Sos from "./home_screen/sos";
import { ThemedView } from "./themed-view";
import Header from "./home_screen/header";
import Notification from "./home_screen/notification";
import Appointments from "./home_screen/appointments";
import HealthCheck from "./home_screen/healthCheck";
import Chart from "./home_screen/chart";
import EducationDetails from "./home_screen/educationDetails";
import Videos from "./home_screen/videos";

export default function ClientDashBoard() {
    const sections = [
        { key: "header", component: <Header /> },
        { key: "notification", component: <Notification /> },
        { key: "appointments", component: <Appointments rating={"3.8"} doctorName={"Dr. Strange"} role={"Pulmonologist Specialist"} /> },
        { key: "healthCheck", component: <HealthCheck /> },
        { key: "chart", component: <Chart /> },
        { key: "educationalDetails", component: <EducationDetails /> },
        { key: "videos", component: <Videos rating={"4.0"} views={"200"} /> },
    ];

    return (
        <>
            <View style={{ flex: 1 }}>
                <Sos />
                <StatusBar translucent barStyle="dark-content" />
                <FlatList
                    data={sections}
                    keyExtractor={(item) => item.key}
                    renderItem={({ item }) => <ThemedView>{item.component}</ThemedView>}
                    showsVerticalScrollIndicator={false} />
            </View>
        </>
    );
}
