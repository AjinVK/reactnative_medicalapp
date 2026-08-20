import CalendarIcon from "@/assets/images/calendar-outline.svg";
import StarIcon from "@/assets/images/star.svg";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import React from "react";
import {
    Dimensions,
    Image,
    ImageBackground,
    Linking,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = SCREEN_WIDTH * 0.85;

export type AppointmentData = {
    id: string | number;
    doctorName: string;
    role: string;
    rating: string | number;
    imageUri?: string;
    date: string;
    startTime: string;
    endTime: string;
    phoneNumber: string;
};

interface AppointmentCardProps {
    appointment: AppointmentData;
    onPress?: () => void;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, onPress }) => {
    const {
        doctorName,
        role,
        rating,
        imageUri,
        date,
        startTime,
        endTime,
        phoneNumber,
    } = appointment;

    const onContactPress = () => {
        const url = Platform.OS === "ios" ? `telprompt:${phoneNumber}` : `tel:${phoneNumber}`;
        Linking.canOpenURL(url)
            .then((supported) => {
                if (supported) {
                    return Linking.openURL(url);
                } else {
                    return Linking.openURL(`tel:${phoneNumber}`);
                }
            })
            .catch((err) => console.error("An error occurred", err));
    };

    return (
        <View style={styles.cardShadow}>
            <View style={styles.cardInner}>
                <ImageBackground
                    source={require("@/assets/images/backgroundImage.png")}
                    style={styles.imageBg}
                    imageStyle={styles.imageBgImage}
                >
                    <View style={styles.overlay} pointerEvents="none" />

                    <View style={styles.cardContent}>
                        <View style={styles.doctorRow}>
                            <View style={styles.doctorLeft}>
                                <View>
                                    <Image
                                        source={{
                                            uri: imageUri || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
                                        }}
                                        style={styles.avatar}
                                        resizeMode="cover"
                                    />
                                    <ThemedView style={styles.ratingBadge}>
                                        <StarIcon width={11} height={11} style={{ marginRight: 2 }} />
                                        <Text style={styles.ratingText}>{rating}</Text>
                                    </ThemedView>
                                </View>

                                <View style={styles.doctorInfo}>
                                    <Text style={styles.doctorName} numberOfLines={1}>{doctorName}</Text>
                                    <Text style={styles.doctorRole}>{role}</Text>
                                </View>
                            </View>

                            <Pressable
                                onPress={onContactPress}
                                style={({ pressed }) => [
                                    styles.callButtonPressable,
                                    pressed && { opacity: 0.7 },
                                ]}
                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                            >
                                <View style={styles.callButton}>
                                    <IconSymbol size={16} name="phone" color="white" />
                                </View>
                            </Pressable>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.detailsRow}>
                            <View style={styles.detailColumn}>
                                <View style={styles.detailItem}>
                                    <View style={styles.iconCircle}>
                                        <CalendarIcon width={18} height={18} />
                                    </View>
                                    <View style={styles.detailText}>
                                        <Text style={styles.detailLabel}>Date</Text>
                                        <Text style={styles.detailValue}>{date}</Text>
                                    </View>
                                </View>
                            </View>

                            <View style={styles.detailColumn}>
                                <View style={styles.detailItem}>
                                    <View style={styles.iconCircle}>
                                        <IconSymbol size={18} name="clock" color="#1577AE" />
                                    </View>
                                    <View style={styles.detailText}>
                                        <Text style={styles.detailLabel}>Time</Text>
                                        <Text style={styles.detailValue}>
                                            {startTime} - {endTime}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardShadow: {
        width: CARD_WIDTH,
        borderRadius: 9,
        backgroundColor: "#D1EBFA",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
        elevation: 3,
        marginVertical: 5,
    },
    cardInner: {
        borderRadius: 9,
        overflow: "hidden",
    },
    imageBg: {
        width: "100%",
        minHeight: 120,
        padding: 10,
    },
    imageBgImage: {
        borderRadius: 9,
        resizeMode: "cover",
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(233,247,255,0.86)",
    },
    cardContent: {
        padding: 5,
    },
    doctorRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    doctorLeft: {
        flexDirection: "row",
        flex: 1,
    },
    avatar: {
        width: 49,
        height: 52,
        borderRadius: 4,
        backgroundColor: "#E9F7FF",
    },
    ratingBadge: {
        width: 41,
        height: 17,
        borderRadius: 10,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: -10,
        marginLeft: 4,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: "400",
    },
    doctorInfo: {
        marginLeft: 13,
        flex: 1,
    },
    doctorName: {
        fontSize: 20,
        fontWeight: "500",
    },
    doctorRole: {
        fontSize: 14,
        color: "#969696",
        marginTop: 3,
        fontWeight: "500",
    },
    callButtonPressable: {
        zIndex: 1,
    },
    callButton: {
        width: 29,
        height: 29,
        borderRadius: 100,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#2396D9",
    },
    divider: {
        height: 1,
        marginTop: 9,
        backgroundColor: "#AAE0FF",
    },
    detailsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 12,
    },
    detailColumn: {
        flex: 1,
        marginTop: 12,
    },
    detailItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconCircle: {
        width: 26,
        height: 26,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#8FD4FB",
        borderRadius: 100,
    },
    detailText: {
        marginLeft: 6,
    },
    detailLabel: {
        fontSize: 11,
        fontWeight: "500",
    },
    detailValue: {
        fontSize: 11,
        fontWeight: "500",
        color: "#1A83BF",
    },
});
