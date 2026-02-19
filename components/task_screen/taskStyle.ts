import { StyleSheet } from "react-native";

const taskStyle = StyleSheet.create({
    backButoon: {
        marginTop: 10, marginBottom: 20,
    },
    underline: {
        width: "100%", height: 1, marginBottom: 25, backgroundColor: "#E4E4E45C",
    },
    title: {
        fontSize: 25, fontWeight: "600", marginBottom: 25
    },
    progressContainer: {
        height: 19, backgroundColor: "#D0E9F7", borderRadius: 14, marginBottom: 25,
    },
    progressFill: {
        height: "100%", backgroundColor: "#5F9EDC", borderRadius: 14,
    },
    card: {
        backgroundColor: "#fff", borderRadius: 27, marginBottom: 40, elevation: 6,
        shadowColor: "#000000ad"
    },
    questionTitle: {
        fontSize: 15,
        fontWeight: 400,
        color: "#A9A2A2",
        marginBottom: 15,
        marginLeft: 15,
        marginTop: 15,
    },
    question: {
        fontSize: 20, fontWeight: 500, color: "#000", marginBottom: 20, marginLeft: 28,
    },
    selectedButton: {
        backgroundColor: "#63B0DA",
        borderRadius: 8,
        marginBottom: 15,
        width: 313,
        height: 41,
        borderWidth: 0.3,
        marginLeft: 26,
        alignItems: "center",
        flexDirection: "row"
    },
    selectedOption: {
        fontSize: 20, fontWeight: "500", color: "#FFFFFF", marginLeft: 17
    },
    selectedAns: {
        fontSize: 20, fontWeight: "500", color: "#FFFFFF", marginLeft: 95
    },
    defaultButton: {
        borderRadius: 8,
        marginBottom: 15,
        width: 313,
        height: 41,
        borderWidth: 0.3,
        marginLeft: 26,
        alignItems: "center",
        flexDirection: "row"
    },
    defaultOption: {
        fontSize: 20, fontWeight: "500", color: "#000000", marginLeft: 17
    },
    defaultAns: {
        fontSize: 20, fontWeight: "500", color: "#000000", marginLeft: 95
    },
    nextButton: {
        width: 146,
        height: 35,
        backgroundColor: "#3686B3",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        marginBottom: "100%"
    },
    next: {
        fontSize: 20, fontWeight: "600", color: "#FFFFFF",
    },
    previousButton: {
        width: 146,
        height: 35,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        marginBottom: "100%",
        borderWidth: 1,
        borderColor: "#3686B3"
    },
    previous: {
        fontSize: 20, fontWeight: "600", color: "#3686B3",
    }
});

export default taskStyle;