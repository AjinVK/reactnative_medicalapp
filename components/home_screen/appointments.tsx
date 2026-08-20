import { AppointmentCard, AppointmentData } from "@/components/ui/appointment-card";
import React from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    View
} from "react-native";

type AppointmentProps = {
    data?: AppointmentData[];
};

const DUMMY_APPOINTMENTS: AppointmentData[] = [
    {
        id: '1',
        doctorName: "Dr. Nazim Nasir",
        role: "Cardiologist",
        rating: "4.8",
        date: "09, Dec Tuesday",
        startTime: "05:00 PM",
        endTime: "05:30 PM",
        phoneNumber: "+966501617207",
    },
    {
        id: '2',
        doctorName: "Dr. Farha KKU",
        role: "Dermatologist",
        rating: "4.9",
        date: "10, Dec Wednesday",
        startTime: "10:00 AM",
        endTime: "10:30 AM",
        phoneNumber: "+966543763635",
    },
    {
        id: '3',
        doctorName: "Dr. Mohammed Tallat",
        role: "Neurologist",
        rating: "4.7",
        date: "11, Dec Thursday",
        startTime: "02:00 PM",
        endTime: "02:30 PM",
        phoneNumber: "+966547833145",
    },
    {
        id: '4',
        doctorName: "Dr. Nazim Nazeer Abha KKU",
        role: "Neurologist",
        rating: "4.7",
        date: "11, Dec Thursday",
        startTime: "02:00 PM",
        endTime: "02:30 PM",
        phoneNumber: "+966501617207",
    }
];

export default function Appointments({ data }: AppointmentProps) {
    const appointmentsList = data || DUMMY_APPOINTMENTS;

    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>Upcoming appointments</Text>

            <FlatList
                data={appointmentsList}
                keyExtractor={(item) => item.id.toString()}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                snapToAlignment="start"
                decelerationRate="fast"
                pagingEnabled={false}
                renderItem={({ item }) => (
                    <View style={styles.cardWrapper}>
                        <AppointmentCard appointment={item} />
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "600",
        marginBottom: 15,
        paddingHorizontal: 16,
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 10, // For shadow visibility
        gap: 16,
    },
    cardWrapper: {
        // Individual card container styling if needed
    },
});