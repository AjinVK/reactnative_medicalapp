import { StyleSheet } from "react-native";

const educationalStyle = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: "600",
        marginBottom: 20,
    },
    row: {
        flexDirection: "row",
        alignItems: "flex-start",
        width: "100%",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    stepContainer: {
        alignItems: "center",
        flex: 1, 
        minWidth: 60, 
    },
    progressRow: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
        justifyContent: "center",
        position: "relative", 
    },
    circle: {
        width: 34,
        height: 34,
        borderRadius: 17,
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2,
    },
    line: {
        position: "absolute", 
        height: 3,
        borderRadius: 2,
        top: 16, 
        left: "50%", 
        right: "-50%", 
        backgroundColor: "#E5E7EB", 
    },
    activeLine: {
        backgroundColor: "#0FC24B",
    },
    stepLabel: {
        marginTop: 8, 
        fontSize: 10,
        fontWeight: "500",
        textAlign: "center",
        width: 60, 
    },
    stepNumber: {
        fontWeight: "700",
        fontSize: 14,
    },
});

export default educationalStyle;