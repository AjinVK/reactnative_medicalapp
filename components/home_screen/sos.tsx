import { Alert, Pressable, StyleSheet, Text } from "react-native";
import * as Haptics from "expo-haptics";
import * as Linking from "expo-linking";

const SOS_NUMBER = "112";

export default function Sos() {
    const handlePress = async () => {
        Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Error
        );

        const url = `tel:${SOS_NUMBER}`;

        const supported = await Linking.canOpenURL(url);

        if (!supported) {
            Alert.alert("Error", "Calling is not supported on this device");
            return;
        }

        await Linking.openURL(url);
    };

    return (
        <Pressable
            onPressIn={handlePress}
            style={styles.sosButton}
        >
            <Text className="text-[14px] text-[#fff] font-extrabold">SOS</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    sosButton: {
        position: "absolute",
        left: 20,
        top: "70%",
        transform: [{ translateY: -32 }],
        width: 50,
        height: 50,
        borderRadius: 100,
        backgroundColor: "#FF3B3B",
        justifyContent: "center",
        alignItems: "center",
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 6,
        zIndex: 999,
    },
});