import { StyleSheet } from "react-native";

const educationalStyle = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: "600",
        marginBottom: 16,
    },
    progressHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    stepCounter: {
        fontSize: 13,
        fontWeight: "500",
        color: "#6B7280",
    },
    stepPercent: {
        fontSize: 13,
        fontWeight: "700",
        color: "#0FC24B",
    },
    trackBar: {
        width: "100%",
        height: 8,
        backgroundColor: "#E5E7EB",
        borderRadius: 100,
        overflow: "hidden",
        marginBottom: 20,
    },
    fillBar: {
        height: "100%",
        backgroundColor: "#0FC24B",
        borderRadius: 100,
    },
});

export default educationalStyle;