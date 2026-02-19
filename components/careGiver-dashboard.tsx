import { FlatList, StatusBar, View } from "react-native";
import { ThemedView } from "./themed-view";
import Header from "./careGiver/home_screen/header";
import Notification from "./careGiver/home_screen/notification";
import PatientList from "./careGiver/home_screen/patientList";

export default function CareGiverDashBoard() {
    const sections = [
        { key: "header", component: <Header /> },
        { key: "notification", component: <Notification /> },
        { key: "patientList", component: <PatientList /> },
    ];

    return (
        <>
            <StatusBar translucent barStyle="dark-content" />
            <View className="h-full bg-[#fff]">
                <FlatList
                    data={sections}
                    keyExtractor={(item) => item.key}
                    renderItem={({ item }) => <ThemedView>{item.component}</ThemedView>}
                    showsVerticalScrollIndicator={false} />
            </View>
        </>
    );
}