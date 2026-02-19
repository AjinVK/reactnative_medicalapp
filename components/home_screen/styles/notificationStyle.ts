import { StyleSheet } from "react-native";

const notificationStyle = StyleSheet.create({
    card: {
        borderRadius: 9,
        elevation: 3,
        marginBottom: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 600,
        color: "#000",
        marginBottom: 7,
    },
    content: {
        fontSize: 13,
        color: "#414141",
        lineHeight: 16,
    },
    // viewButton: {
    //     width: 65,
    //     backgroundColor: "#fff",
    //     paddingVertical: 5,
    //     borderRadius: 6,
    //     alignItems: "center",
    //     justifyContent: "center",
    //     elevation: 3,
    // },
    // pressed: {
    //     opacity: 0.8,
    // },
    // viewButtonText: {
    //     color: "#000",
    //     fontWeight: "500",
    //     fontSize: 13,
    // },
    alertButton: {
        flex: 1,
        height: 28,
        backgroundColor: "#fff",
        borderRightWidth: 1,
        borderColor: "#E4E4E4",
        borderBottomLeftRadius: 9,
        alignItems: "center",
        justifyContent: "center",
    },
    alertTextSelected: {
        fontSize: 14,
        fontWeight: "800",
        color: "#0022FF"
    },
    alertTextDefault: {
        fontSize: 14,
        fontWeight: "500",
        color: "#000000ff",
    },
    alertBadge: {
        width: 6,
        height: 6,
        borderRadius: 4,
        backgroundColor: "#FF0000",
        marginLeft: 3,
        marginTop: -10,
    },
    medicationButton: {
        flex: 1,
        height: 28,
        backgroundColor: "#fff",
        borderLeftWidth: 1,
        borderColor: "#E4E4E4",
        borderBottomRightRadius: 9,
        alignItems: "center",
        justifyContent: "center",
    },
    medicationTextSelected: {
        fontSize: 14,
        fontWeight: "800",
        color: "#0022FF"
    },
    medicationTextDefault: {
        fontSize: 14,
        fontWeight: "400",
        color: "#000000ff"
    },
});

export default notificationStyle;