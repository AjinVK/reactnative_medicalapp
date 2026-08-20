import {
    Text, TouchableOpacity, View, Animated, Easing,
    Pressable, DeviceEventEmitter, StyleSheet,
} from "react-native";
import { IconSymbol } from "../ui/icon-symbol";
import { useNavigation, useRouter } from "expo-router";
import React, { useState, useRef, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Ionicons } from "@expo/vector-icons";

const questions = [
    { id: 1, text: "Do you feel any pain or symptoms?", options: ["Yes", "No"] },
    { id: 2, text: "Do you have a headache?", options: ["Yes", "No"] },
    { id: 3, text: "Are you experiencing any fatigue?", options: ["Yes", "No"] },
    { id: 4, text: "Do you have a headache?", options: ["Yes", "No"] },
];

const OPTION_LABELS = ["A", "B", "C", "D"];
const BRAND = "#2563EB";
const BRAND_LIGHT = "#E8F4FA";

export default function TaskDetails() {
    const router = useRouter();
    const navigation = useNavigation<any>();

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [direction, setDirection] = useState<"next" | "prev">("next");

    const handleBack = () => {
        if (navigation.canGoBack()) router.back();
        else router.replace("/(tabs)");
    };

    const progress = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(0)).current;
    const cardOpacity = useRef(new Animated.Value(1)).current;

    const totalQuestions = questions.length;
    const progressPercent = Math.round(((currentQuestion + 1) / totalQuestions) * 100);

    const runSlide = () => {
        slideAnim.setValue(direction === "next" ? 350 : -350);
        cardOpacity.setValue(0);

        Animated.parallel([
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 380,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.timing(cardOpacity, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();
    };

    useEffect(() => {
        Animated.timing(progress, {
            toValue: (currentQuestion + 1) / totalQuestions,
            duration: 400,
            easing: Easing.out(Easing.ease),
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

    const isLast = currentQuestion === totalQuestions - 1;
    const canProceed = selectedOption !== null;

    return (
        <SafeAreaView className="bg-white flex-1">
            {/* Header */}
            <View className="mt-2.5 px-4 mb-5">
                <Pressable onPress={handleBack}>
                    <IconSymbol name={"arrow-left.fill"} size={25} color={"black"} />
                </Pressable>
            </View>

            <View className="w-full bg-[#e4e4e45c] h-[1px] mb-6" />

            <View className="px-4 pt-5 flex-1">
                {/* Section Label */}
                <Text className="uppercase text-xs font-semibold text-blue-700 tracking-widest mb-2">DAILY ASSESSMENT</Text>
                <Text 
                className="text-2xl font-bold mb-5 leading-8"
                >
                    We are here to know about your health condition
                </Text>

                {/* Progress Bar */}
                <View className="flex-row items-center mb-5 gap-2.5"
                >
                    <View className="flex-1 h-2 rounded-full bg-blue-100">
                        <Animated.View className="h-full bg-blue-700 rounded-full"
                        style={{width: progressWidth }} />
                    </View>
                    <Text className="text-sm font-semibold text-blue-700">{progressPercent}%</Text>
                </View>

                {/* Question Card */}
                <Animated.View
                    style={[
                        styles.card,
                        { transform: [{ translateX: slideAnim }], opacity: cardOpacity },
                    ]}
                >
                    <View style={styles.cardHeader}>
                        <View style={styles.qNumberBadge}>
                            <Text style={styles.qNumberText}>Q{currentQuestion + 1}</Text>
                        </View>
                        <Text style={styles.questionText}>
                            {questions[currentQuestion].text}
                        </Text>
                    </View>

                    <View style={styles.optionsList}>
                        {questions[currentQuestion].options.map((option, index) => {
                            const isSelected = selectedOption === index;
                            return (
                                <TouchableOpacity
                                    key={index}
                                    onPress={() => setSelectedOption(index)}
                                    activeOpacity={0.8}
                                >
                                    <View style={[
                                        styles.optionRow,
                                        isSelected && styles.optionRowSelected,
                                    ]}>
                                        <View style={[
                                            styles.optionLetter,
                                            isSelected && styles.optionLetterSelected,
                                        ]}>
                                            <Text style={[
                                                styles.optionLetterText,
                                                isSelected && styles.optionLetterTextSelected,
                                            ]}>
                                                {OPTION_LABELS[index]}
                                            </Text>
                                        </View>
                                        <Text style={[
                                            styles.optionText,
                                            isSelected && styles.optionTextSelected,
                                        ]}>
                                            {option}
                                        </Text>
                                        {isSelected && (
                                            <Ionicons
                                                name="checkmark-circle"
                                                size={20}
                                                color="#fff"
                                                style={{ marginLeft: "auto", marginRight: 4 }}
                                            />
                                        )}
                                    </View>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </Animated.View>

                {/* Navigation Buttons */}
                <View style={styles.navRow}>
                    {currentQuestion > 0 && (
                        <TouchableOpacity onPress={handlePrevious} style={styles.prevBtn}>
                            <Ionicons name="arrow-back" size={20} color={BRAND} />
                            <Text style={styles.prevBtnText}>Back</Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        onPress={() => {
                            if (canProceed) {
                                if (isLast) {
                                    DeviceEventEmitter.emit("TaskCompleted");
                                    router.back();
                                } else {
                                    handleNext();
                                }
                            }
                        }}
                        disabled={!canProceed}
                        style={[
                            styles.nextBtn,
                            !canProceed && styles.nextBtnDisabled,
                            currentQuestion === 0 && { flex: 1 },
                        ]}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.nextBtnText}>
                            {isLast ? "Submit" : "Next"}
                        </Text>
                        {!isLast && <Ionicons name="arrow-forward" size={18} color="#fff" />}
                        {isLast && <Ionicons name="checkmark" size={18} color="#fff" />}
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: "#1E6B8D",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 4,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 20,
        gap: 12,
    },
    qNumberBadge: {
        backgroundColor: "#EAF3FF",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        marginTop: 2,
    },
    qNumberText: {
        fontSize: 12,
        fontWeight: "800",
        color: "#2563EB",
    },
    questionText: {
        flex: 1,
        fontSize: 18,
        fontWeight: "700",
        color: "#1A2B40",
        lineHeight: 26,
    },
    optionsList: {
        gap: 10,
    },
    optionRow: {
        flexDirection: "row",
        alignItems: "center",
        padding: 14,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: "#E5EDF5",
        backgroundColor: "#FAFCFF",
        gap: 14,
    },
    optionRowSelected: {
        backgroundColor: "#2563EB",
        borderColor: "#2563EB",
    },
    optionLetter: {
        width: 34,
        height: 34,
        borderRadius: 10,
        backgroundColor: "#EAF3FF",
        alignItems: "center",
        justifyContent: "center",
    },
    optionLetterSelected: {
        backgroundColor: "rgba(255,255,255,0.25)",
    },
    optionLetterText: {
        fontSize: 14,
        fontWeight: "800",
        color: "#2563EB",
    },
    optionLetterTextSelected: {
        color: "#fff",
    },
    optionText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#1A2B40",
    },
    optionTextSelected: {
        color: "#fff",
    },
    navRow: {
        flexDirection: "row",
        gap: 12,
        marginTop: 4,
    },
    prevBtn: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: "#2563EB",
        backgroundColor: "#fff",
        gap: 6,
    },
    prevBtnText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#2563EB",
    },
    nextBtn: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 14,
        borderRadius: 16,
        backgroundColor: "#2563EB",
        gap: 8,
        shadowColor: "#2563EB",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    nextBtnDisabled: {
        backgroundColor: "#DBEAFE",
        shadowOpacity: 0,
        elevation: 0,
    },
    nextBtnText: {
        fontSize: 16,
        fontWeight: "700",
        color: "#fff",
    },
});
