import StarIcon from "@/assets/images/star.svg";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { FlatList, Pressable, Text, TouchableOpacity, View } from "react-native";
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
    router.push("/screen/EducationalPage")
}

export default function VideoSection({ }: AppointmentProps) {
    const [seeAll, setSeeAll] = useState(false);

    const renderItem = ({ item }: any) => (
        <View className="px-1">
            <View
                className="w-[167px] h-[190px] bg-[white] rounded-[12px] overflow-hidden"
                style={{
                    elevation: 3,
                }}
            >
                <View style={{ height: 108 }}>
                    <YoutubePlayer
                        height={108}
                        play={false}
                        videoId={item.videoId}
                    />
                </View>

                <View className="px-[8px] py-[7px] flex-1">
                    <View className="mb-[5px] flex-row justify-between">
                        <View className="flex-row items-center">
                            <IconSymbol size={16} name="eye.outline" color="#898989" />
                            <Text className="text-[10px] ml-[3px] text-[#898989]">
                                {item.views} Views
                            </Text>
                        </View>

                        <View className="flex-row items-center">
                            <StarIcon width={15} height={15} />
                            <Text className="text-[10px] ml-[4px] text-[#898989]">
                                {item.rating}
                            </Text>
                        </View>
                    </View>

                    <Text
                        numberOfLines={2}
                        ellipsizeMode="tail"
                        className="text-[12px] font-semibold"
                    >
                        {item.title}
                    </Text>

                    <Pressable
                        onPress={knowMore}
                        className="flex-row justify-end mt-auto items-center"
                    >
                        <Text className="text-[10px] text-[#1E6B8D] font-medium mr-[3px]">
                            Know more
                        </Text>
                        <Ionicons name="arrow-forward" className="relative top-[1px]" size={10} color="#1E6B8D" />
                    </Pressable>
                </View>
            </View>
        </View>

    );

    return (
        <View className="px-4 mb-[20px]">
            <View className="flex-row items-center justify-between mb-[20px]">
                <Text className="text-[20px] font-semibold">
                    Videos
                </Text>

                <TouchableOpacity onPress={() => setSeeAll(!seeAll)}>
                    <Text className="text-[12px] text-[#3B82F6]">
                        {seeAll ? "See Less" : "See All"}
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={VIDEO_DATA}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: 20,
                }}
                ItemSeparatorComponent={() => (
                    <View style={{ width: 16 }} />
                )}
            />
        </View>
    );
}
