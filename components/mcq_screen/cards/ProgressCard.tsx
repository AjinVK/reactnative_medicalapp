import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, Text, View } from "react-native";
import mcqStyle from "../mcqStyle";

interface ProgressCardProps {
    title: string;
    subtitle: string;
    percentage: number;
    color?: string;
}

export default function ProgressCard({
    title,
    subtitle,
    percentage,
    color = "#6351B5",
}: ProgressCardProps) {
    const animatedValue = useRef(new Animated.Value(0)).current;
    const [displayValue, setDisplayValue] = useState(0);

    // useEffect(() => {
    //     Animated.timing(animatedValue, {
    //         toValue: percentage,
    //         duration: 1200,
    //         easing: Easing.out(Easing.cubic),
    //         useNativeDriver: false,
    //     }).start();

    //     animatedValue.addListener(({ value }) => {
    //         setDisplayValue(Math.round(value));
    //     });

    //     return () => animatedValue.removeAllListeners();
    // }, [percentage]);

    useEffect(() => {
        animatedValue.setValue(0);

        Animated.timing(animatedValue, {
            toValue: percentage,
            duration: 1200,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        }).start();

        const listener = animatedValue.addListener(({ value }) => {
            setDisplayValue(Math.round(value));
        });

        return () => animatedValue.removeListener(listener);
    }, [percentage]);

    return (
        <View
            className="py-7 border-[0.3px] border-gray-200 mb-[100%] items-center bg-white rounded-lg"
            style={{
                // Android
                elevation: 4,
                // iOS
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.12,
                shadowRadius: 6,
            }}
        // style={{ elevation: 4, marginBottom: "100%" }}
        >
            <View className="flex-row items-center">
                <View>
                    <Text className="text-[20px] font-semibold mb-[2px]">
                        {title}
                    </Text>
                    <Text className="font-semibold text-[#C2BDBD]">
                        {subtitle}
                    </Text>
                </View>

                <View className="ml-[55px]">
                    <Text className="text-[50px] font-semibold text-"
                        style={{ color }}
                    >
                        {displayValue}%
                    </Text>
                </View>
            </View>
        </View>
    );
}
