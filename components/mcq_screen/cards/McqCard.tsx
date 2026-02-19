import { IconSymbol } from "@/components/ui/icon-symbol";
import React from "react";
import { Pressable, Text, TouchableOpacity, View } from "react-native";
import mcqStyle from "../mcqStyle";

interface CommonCardProps {
    progress: number;
    progressContainerStyle: object;
    progressFillStyle: object;
    iconWrapperStyle: object;
    IconLeft: React.ComponentType;
    statusWrapperStyle: object;
    statusIcon: React.ReactNode;
    statusText: string;
    statusTextColor: string;
    title: string;
    time: string;
    bellColor: string;
    onPress: () => void;
    onCardPress: () => void;
}

const CommonCard = ({
    progress,
    progressContainerStyle,
    progressFillStyle,
    iconWrapperStyle,
    IconLeft,
    statusWrapperStyle,
    statusIcon,
    statusText,
    statusTextColor,
    title,
    time,
    bellColor,
    onPress,
    onCardPress
}: CommonCardProps) => {
    return (
        <View className="w-[177px] h-[206px] rounded-[9px] overflow-hidden bg-[white]"
            style={{ elevation: 4 }}
        >
            <Pressable className="active:opacity-70 flex-1" onPress={onCardPress}>
                <View style={progressContainerStyle}>
                    <View
                        style={[
                            progressFillStyle,
                            { width: `${progress * 100}%` },
                        ]}
                    />
                </View>

                <View className="p-[15px] flex-1">
                    <View className="flex-row items-center justify-between mb-[13px]">
                        <View style={iconWrapperStyle}>
                            <IconLeft />
                        </View>

                        <View style={statusWrapperStyle}>
                            {statusIcon}
                            <Text style={{ fontSize: 11, fontWeight: "500", color: statusTextColor }}>
                                {statusText}
                            </Text>
                        </View>
                    </View>

                    <Text className="text-[20px] font-semibold"
                        numberOfLines={3}
                        ellipsizeMode="tail">
                        {title}
                    </Text>

                    <TouchableOpacity
                        onPress={onPress}
                        className="flex-row items-center gap-3 mt-auto"
                    >
                        <View style={iconWrapperStyle}>
                            <IconSymbol name="bell.fill" size={19} color={bellColor} />
                        </View>

                        <Text className="text-[12px] text-[#929292] font-semibold">
                            {time}
                        </Text>
                    </TouchableOpacity>
                </View>
            </Pressable>
        </View>
    );
};

export default CommonCard;
