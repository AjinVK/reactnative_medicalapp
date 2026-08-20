// import { IconSymbol } from "@/components/ui/icon-symbol";
// import React from "react";
// import { Pressable, Text, TouchableOpacity, View } from "react-native";

// interface CommonCardProps {
//     progress: number;
//     progressContainerStyle: object;
//     progressFillStyle: object;
//     iconWrapperStyle: object;
//     IconLeft: React.ComponentType;
//     statusWrapperStyle: object;
//     statusIcon: React.ReactNode;
//     statusText: string;
//     statusTextColor: string;
//     title: string;
//     time: string;
//     bellColor: string;
//     onPress: () => void;
//     onCardPress: () => void;
// }

// const CommonCard = ({
//     progress,
//     progressContainerStyle,
//     progressFillStyle,
//     iconWrapperStyle,
//     IconLeft,
//     statusWrapperStyle,
//     statusIcon,
//     statusText,
//     statusTextColor,
//     title,
//     time,
//     bellColor,
//     onPress,
//     onCardPress
// }: CommonCardProps) => {
//     return (
//         <View
//             className="w-[177px] h-[206px] rounded-[9px] overflow-hidden bg-[white]"
//             style={{ elevation: 4 }}
//         >
//             <Pressable className="active:opacity-70 flex-1" onPress={onCardPress}>
//                 <View style={progressContainerStyle}>
//                     <View
//                         style={[
//                             progressFillStyle,
//                             { width: `${progress * 100}%` },
//                         ]}
//                     />
//                 </View>

//                 <View className="p-[15px] flex-1">
//                     <View className="flex-row items-center justify-between mb-[13px]">
//                         <View style={iconWrapperStyle}>
//                             <IconLeft />
//                         </View>

//                         <View style={statusWrapperStyle}>
//                             {statusIcon}
//                             <Text style={{ fontSize: 11, fontWeight: "500", color: statusTextColor }}>
//                                 {statusText}
//                             </Text>
//                         </View>
//                     </View>

//                     <Text className="text-[20px] font-semibold"
//                         numberOfLines={3}
//                         ellipsizeMode="tail">
//                         {title}
//                     </Text>

//                     <TouchableOpacity
//                         onPress={onPress}
//                         className="flex-row items-center gap-3 mt-auto"
//                     >
//                         <View style={iconWrapperStyle}>
//                             <IconSymbol name="bell.fill" size={19} color={bellColor} />
//                         </View>

//                         <Text className="text-[12px] text-[#929292] font-semibold">
//                             {time}
//                         </Text>
//                     </TouchableOpacity>
//                 </View>
//             </Pressable>
//         </View>

//     );
// };

// export default CommonCard;

import { IconSymbol } from "@/components/ui/icon-symbol";
import React, { useEffect, useRef } from "react";
import {
    Pressable,
    Text,
    TouchableOpacity,
    View,
    Animated,
    Easing,
} from "react-native";

interface CommonCardProps {
    progress: number; 
    index: number; 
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
    index,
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
    onCardPress,
}: CommonCardProps) => {

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(30)).current;
    const progressAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const delay = index * 150;
        // Don't reset to 0 if it's already animating or we just want it to fill up from its current position
        // progressAnim.setValue(0); // Removing this makes it smoothly animate from the old value to the new one!

        Animated.parallel([
            Animated.timing(progressAnim, {
                toValue: progress,
                duration: 900,
                delay: index === 0 ? 0 : delay, // if progress changes, we might want no delay or original delay
                easing: Easing.out(Easing.cubic), 
                useNativeDriver: false, 
            }),

            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                delay,
                useNativeDriver: true,
            }),

            Animated.timing(translateY, {
                toValue: 0,
                duration: 500,
                delay,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }),
        ]).start();
    }, [progress]);
    // useEffect(() => {
    //     const delay = index * 200;

    //     Animated.parallel([
    //         Animated.spring(progressAnim, {
    //             toValue: progress,
    //             friction: 6,
    //             tension: 70,
    //             useNativeDriver: false,
    //         }),

    //         Animated.timing(fadeAnim, {
    //             toValue: 1,
    //             duration: 500,
    //             delay,
    //             useNativeDriver: true,
    //         }),

    //         Animated.timing(translateY, {
    //             toValue: 0,
    //             duration: 500,
    //             delay,
    //             useNativeDriver: true,
    //         }),
    //     ]).start();
    // }, []);

    const animatedWidth = progressAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ["0%", "100%"],
    });
    return (
        <View
            style={{
                width: 177,
                height: 206,
                borderRadius: 9,
                backgroundColor: "white",
                elevation: 4,         // Android shadow
                shadowColor: "#000",  // iOS shadow
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.12,
                shadowRadius: 6,
            }}
        >
            {/* Inner view clips content to rounded corners without clipping the outer shadow */}
            <View style={{ flex: 1, borderRadius: 9, overflow: "hidden" }}>
                <Pressable className="flex-1 active:opacity-70" onPress={onCardPress}>

                <View style={progressContainerStyle}>
                    <Animated.View
                        style={[
                            progressFillStyle,
                            { width: animatedWidth },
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
                            <Text
                                style={{
                                    fontSize: 11,
                                    fontWeight: "500",
                                    color: statusTextColor,
                                }}
                            >
                                {statusText}
                            </Text>
                        </View>
                    </View>

                    <Text
                        className="text-[20px] font-semibold"
                        numberOfLines={3}
                        ellipsizeMode="tail"
                    >
                        {title}
                    </Text>

                    <TouchableOpacity
                        onPress={onPress}
                        className="flex-row items-center gap-3 mt-auto"
                    >
                        <View style={iconWrapperStyle}>
                            <IconSymbol
                                name="bell.fill"
                                size={19}
                                color={bellColor}
                            />
                        </View>

                        <Text className="text-[12px] text-[#929292] font-semibold">
                            {time}
                        </Text>
                    </TouchableOpacity>
                </View>
            </Pressable>
            </View>
        </View>
    );
};

export default CommonCard;
