import StarIcon from "@/assets/images/star.svg";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
    FlatList,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";

type AppointmentProps = {
    rating?: number | string;
    views?: number | string;
};

const VIDEO_DATA = [
    {
        id: "1",
        videoId: "fXQJ6eZsAWY",
        title: "How to treat asthma patient",
        views: 1250,
        rating: 4.5,
    },
    {
        id: "2",
        videoId: "kXYiU_JCYtU",
        title: "Asthma precautions and tips",
        views: 890,
        rating: 4.2,
    },
    {
        id: "3",
        videoId: "l482T0yNkeo",
        title: "Breathing exercises for asthma",
        views: 760,
        rating: 4.8,
    },
];

const knowMore = () => {
    router.push("/screen/EducationalPage");
};

// Card dimensions
const CARD_THUMB_HEIGHT = 108;
const CARD_HEIGHT = 190;

export default function VideoSection({}: AppointmentProps) {
    const [seeAll, setSeeAll] = useState(false);
    const { width: screenWidth } = useWindowDimensions();

    // Responsive card width: ~45% of screen, capped for larger screens
    const CARD_WIDTH = Math.min(Math.floor(screenWidth * 0.45), 200);

    const renderItem = ({ item }: any) => (
        /**
         * iOS shadow fix:
         * - Outer View carries the shadow props (no overflow: hidden, otherwise
         *   iOS clips the shadow).
         * - Inner View has overflow: hidden + borderRadius to clip the content.
         */
        <View
            style={[
                styles.cardShadow,
                { width: CARD_WIDTH, height: CARD_HEIGHT },
            ]}
        >
            <View style={[styles.cardInner, { width: CARD_WIDTH, height: CARD_HEIGHT }]}>
                {/* Thumbnail */}
                <View style={{ height: CARD_THUMB_HEIGHT }}>
                    <YoutubePlayer
                        height={CARD_THUMB_HEIGHT}
                        play={false}
                        videoId={item.videoId}
                    />
                </View>

                {/* Body */}
                <View style={styles.cardBody}>
                    {/* Stats row */}
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <IconSymbol size={16} name="eye.outline" color="#898989" />
                            <Text style={styles.statText}>{item.views} Views</Text>
                        </View>

                        <View style={styles.statItem}>
                            <StarIcon width={15} height={15} />
                            <Text style={styles.statText}>{item.rating}</Text>
                        </View>
                    </View>

                    {/* Title */}
                    <Text
                        numberOfLines={2}
                        ellipsizeMode="tail"
                        style={styles.cardTitle}
                    >
                        {item.title}
                    </Text>

                    {/* Know more */}
                    <Pressable
                        onPress={knowMore}
                        style={styles.knowMoreRow}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                        <Text style={styles.knowMoreText}>Know more</Text>
                        {/* Use style instead of className on third-party components */}
                        <Ionicons
                            name="arrow-forward"
                            size={10}
                            color="#1E6B8D"
                            style={styles.knowMoreIcon}
                        />
                    </Pressable>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            {/* <View style={styles.header}>
                <Text style={styles.sectionTitle}>Videos</Text>
                <TouchableOpacity
                    onPress={() => setSeeAll(!seeAll)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                    <Text style={styles.seeAllText}>
                        {seeAll ? "See Less" : "See All"}
                    </Text>
                </TouchableOpacity>
            </View> */}

            <FlatList
                data={VIDEO_DATA}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                // nestedScrollEnabled fixes gesture conflicts inside a vertical
                // ScrollView on Android; iOS handles this automatically.
                nestedScrollEnabled
                contentContainerStyle={styles.listContent}
                ItemSeparatorComponent={() => (
                    <View style={styles.separator} />
                )}
                // Improves scroll performance on iOS
                decelerationRate={Platform.OS === "ios" ? "normal" : "fast"}
                // Prevents FlatList from measuring incorrectly inside ScrollView
                scrollEventThrottle={16}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "600",
        color: "#111",
    },
    seeAllText: {
        fontSize: 12,
        color: "#3B82F6",
    },
    listContent: {
        paddingBottom: 20,
        // Extra right padding so the last card isn't flush with the edge
        paddingRight: 16,
    },
    separator: {
        width: 12,
    },

    // --- Card ---
    // Outer: shadow only (no overflow:hidden — iOS clips shadows otherwise)
    cardShadow: {
        borderRadius: 12,
        backgroundColor: "#fff",
        // iOS shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
        // Android elevation
        elevation: 3,
    },
    // Inner: clips content without breaking shadow
    cardInner: {
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#fff",
    },
    cardBody: {
        paddingHorizontal: 8,
        paddingVertical: 7,
        flex: 1,
    },
    statsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 5,
    },
    statItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    statText: {
        fontSize: 10,
        marginLeft: 3,
        color: "#898989",
    },
    cardTitle: {
        fontSize: 12,
        fontWeight: "600",
        color: "#111",
    },
    knowMoreRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        marginTop: "auto",
    },
    knowMoreText: {
        fontSize: 10,
        color: "#1E6B8D",
        fontWeight: "500",
        marginRight: 3,
    },
    knowMoreIcon: {
        // Replaces the broken `className="relative top-[1px]"` on Ionicons
        position: "relative",
        top: 1,
    },
});
