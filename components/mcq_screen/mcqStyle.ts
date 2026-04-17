import { StyleSheet } from "react-native";

const mcqStyle = StyleSheet.create({
    progressContainer: {
        height: 6,
        width: "100%",
        backgroundColor: "#ECECEC",
        // borderRadius: 3,
        borderTopRightRadius: 7,
        borderTopLeftRadius: 7,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#89E2EC",
    },
    progressContainerOne: {
        height: 6,
        width: "100%",
        backgroundColor: "#ECECEC",
        // borderRadius: 3,
        borderTopRightRadius: 7,
        borderTopLeftRadius: 7,
        overflow: "hidden",
    },
    progressFillOne: {
        height: "100%",
        backgroundColor: "#D667C9",
    },
    graph: {
        width: 35,
        paddingVertical: 6,
        borderRadius: 9,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#EBFBFD",
    },
    check: {
        width: 56,
        paddingVertical: 4,
        backgroundColor: "#EBFBFD",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        borderRadius: 25
    },
    medical: {
        width: 35,
        paddingVertical: 6,
        borderRadius: 9,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F9E4F6",
    },
    clock: {
        width: 56,
        paddingVertical: 4,
        backgroundColor: "#F9E4F6",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        borderRadius: 25
    },
});

export default mcqStyle;