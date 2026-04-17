import {
    Text,
    TouchableOpacity,
    View,
    Animated,
    Easing,
    Pressable,
} from "react-native";
import { IconSymbol } from "../ui/icon-symbol";
import { router, useNavigation, useRouter } from "expo-router";
import React, { useState, useRef, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const questions = [
    {
        id: 1,
        text: "Do you feel any pain or symptoms?",
        options: ["Yes", "No"],
    },
    {
        id: 2,
        text: "Do you have a headache?",
        options: ["Yes", "No"],
    },
    {
        id: 3,
        text: "Do you feel any pain or symptoms?",
        options: ["Yes", "No"],
    },
    {
        id: 4,
        text: "Do you have a headache?",
        options: ["Yes", "No"],
    },
];

export default function TaskDetails() {
    const router = useRouter();
    const navigation = useNavigation<any>();

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [direction, setDirection] = useState<"next" | "prev">("next");

    const handleBack = () => {
        if (navigation.canGoBack()) {
            router.back();
        } else {
            router.replace("/(tabs)");
        }
    };

    const progress = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(0)).current;

    const totalQuestions = questions.length;

    const runSlide = () => {
        slideAnim.setValue(direction === "next" ? 300 : -300);

        Animated.timing(slideAnim, {
            toValue: 0,
            duration: 350,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start();
    };

    useEffect(() => {
        Animated.timing(progress, {
            toValue: (currentQuestion + 1) / totalQuestions,
            duration: 300,
            useNativeDriver: false,
        }).start();

        runSlide();
    }, [currentQuestion]);

    const handleNext = () => {
        if (currentQuestion < totalQuestions - 1) {
            setDirection("next");
            setSelectedOption(null);
            setCurrentQuestion(prev => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 0) {
            setDirection("prev");
            setSelectedOption(null);
            setCurrentQuestion(prev => prev - 1);
        }
    };

    const progressWidth = progress.interpolate({
        inputRange: [0, 1],
        outputRange: ["0%", "100%"],
    });

    return (
        <SafeAreaView className="bg-white flex-1">
            <View className="mt-2.5 px-4 mb-5">
                <Pressable onPress={handleBack}>
                    <IconSymbol name={"arrow-left.fill"} size={25} color={"black"} />
                </Pressable>
            </View>

            <View className="w-full bg-[#e4e4e45c] h-[1px] mb-6" />

            <View className="px-4">
                <Text className="text-[25px] font-semibold mb-6">
                    We are here to know about your health condition
                </Text>

                <View className="h-[19px] bg-[#D0E9F7] rounded-full mb-6">
                    <Animated.View
                        className="h-full bg-[#5F9EDC] rounded-full"
                        style={{ width: progressWidth }}
                    />
                </View>

                <Animated.View
                    style={{
                        transform: [{ translateX: slideAnim }],
                    }}
                >
                    <View className="bg-white rounded-3xl shadow-lg mb-10 border border-[#e4e4e45c]">
                        <Text className="text-[15px] text-[#A9A2A2] ml-5 my-4">
                            Question : {currentQuestion + 1}/{totalQuestions}
                        </Text>

                        <Text className="text-[20px] font-medium mb-5 mx-7">
                            {questions[currentQuestion].text}
                        </Text>

                        {questions[currentQuestion].options.map((option, index) => {
                            const isSelected = selectedOption === index;

                            return (
                                <TouchableOpacity
                                    key={index}
                                    onPress={() => setSelectedOption(index)}
                                >
                                    <View
                                        className={isSelected ?
                                            "bg-[#63B0DA] rounded-lg mb-4 flex-row items-center pl-5 py-2 mx-6 border-[0.3px]"
                                            : "rounded-lg mb-4 flex-row items-center pl-5 py-2 mx-6 border-[0.3px]"}
                                    >
                                        <Text
                                            className={isSelected ?
                                                "text-[20px] font-medium  text-white"
                                                : "text-[20px] font-medium  text-black"}
                                        >
                                            ({index === 0 ? "A" : "B"})
                                        </Text>

                                        <Text
                                            className={isSelected ?
                                                "text-[20px] font-medium ml-[95px] text-white"
                                                : "text-[20px] font-medium ml-[95px] text-black"}
                                        >
                                            {option}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            );
                        })}
                        <View className="mb-12" />
                    </View>
                </Animated.View>

                {currentQuestion === 0 ? (
                    <View className="flex-row items-center justify-center mt-6">
                        <TouchableOpacity
                            onPress={handleNext}
                            className="bg-[#3686B3] rounded-lg py-1.5 px-10"
                        >
                            <Text className="text-[20px] font-semibold text-white">Next</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View className="flex-row justify-between mt-6">
                        <TouchableOpacity
                            onPress={handlePrevious}
                            className="mb-[100%] border rounded-lg border-[#3686B3] py-1.5 px-10"
                        >
                            <MaterialCommunityIcons name="arrow-u-left-top" size={22} color="#3686B3" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={handleNext}
                            className="bg-[#3686B3] rounded-lg py-1.5 px-10 mb-[100%]"
                        >
                            <Text className="text-[20px] font-semibold text-white">Next</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
}
