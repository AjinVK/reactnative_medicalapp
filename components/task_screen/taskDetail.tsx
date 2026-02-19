// import { SafeAreaView } from "react-native-safe-area-context";
// import { ThemedView } from "../themed-view";
// import { Text, TouchableOpacity, View, Animated, StyleSheet } from "react-native";
// import { IconSymbol } from "../ui/icon-symbol";
// import { useNavigation } from "expo-router";
// import taskStyle from "./taskStyle";
// import React, { useState, useRef, useEffect } from "react";


// const questions = [
//     {
//         id: 1,
//         text: "Do you feel any pain or symptoms?",
//         options: ["Yes", "No"],
//     },
//     {
//         id: 2,
//         text: "Do you have a headache?",
//         options: ["Yes", "No"],
//     },
// ];

// export default function TaskDetails() {
//     const navigation = useNavigation<any>();
//     const [currentQuestion, setCurrentQuestion] = useState(0);
//     const [selectedOption, setSelectedOption] = useState<number | null>(null);
//     const progress = useRef(new Animated.Value(0)).current;

//     const totalQuestions = questions.length;

//     useEffect(() => {
//         Animated.timing(progress, {
//             toValue: (currentQuestion + 1) / totalQuestions,
//             duration: 300,
//             useNativeDriver: false,
//         }).start();
//     }, [currentQuestion]);

//     const handleNext = () => {
//         if (currentQuestion < totalQuestions - 1) {
//             setSelectedOption(null);
//             setCurrentQuestion(prev => prev + 1);
//         }
//     };

//     const progressWidth = progress.interpolate({
//         inputRange: [0, 1],
//         outputRange: ["0%", "100%"],
//     });

//     return (
//         <ThemedView>
//             <SafeAreaView edges={["top"]} style={{ paddingHorizontal: 16 }}>
//                 <View style={taskStyle.backButoon}>
//                     <TouchableOpacity onPress={() => navigation.goBack()}>
//                         <IconSymbol name={"arrow-left.fill"} size={25} color={"black"} />
//                     </TouchableOpacity>
//                 </View>
//             </SafeAreaView>

//             <View style={taskStyle.underline}></View>

//             <View style={{ paddingHorizontal: 16 }}>
//                 <Text style={taskStyle.title}>We are here to know about your health condition</Text>

//                 <View style={taskStyle.progressContainer}>
//                     <Animated.View style={[taskStyle.progressFill, { width: progressWidth }]} />
//                 </View>

//                 <View style={taskStyle.card}>
//                     <Text style={taskStyle.questionTitle}>Question : 1/10</Text>
//                     <Text style={taskStyle.question}>Do you feel any pain or symptoms</Text>
//                     <TouchableOpacity>
//                         <View style={taskStyle.yesButton}>
//                             <Text style={taskStyle.optionA}>(A)</Text>
//                             <Text style={taskStyle.ansA}>Yes</Text>
//                         </View>
//                     </TouchableOpacity>
//                     <TouchableOpacity>
//                         <View style={taskStyle.noButton}>
//                             <Text style={taskStyle.optionB}>(B)</Text>
//                             <Text style={taskStyle.ansB}>No</Text>
//                         </View>
//                     </TouchableOpacity>
//                 </View>

//                 <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
//                     <TouchableOpacity style={taskStyle.nextButton}>
//                         <Text style={taskStyle.next}>Next</Text>
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         </ThemedView>
//     );
// }

import { ThemedView } from "../themed-view";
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
import taskStyle from "./taskStyle";
import React, { useState, useRef, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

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
        <ThemedView>
            <SafeAreaView edges={["top"]} style={{ paddingHorizontal: 16 }}>
                <View style={taskStyle.backButoon}>
                    {/* <TouchableOpacity onPress={() => navigation.goBack()}> */}
                    {/* <TouchableOpacity onPress={() => router.back()}> */}
                    <Pressable onPress={handleBack}>
                        <IconSymbol name={"arrow-left.fill"} size={25} color={"black"} />
                    </Pressable>
                    {/* </TouchableOpacity> */}
                </View>
            </SafeAreaView>

            <View style={taskStyle.underline}></View>

            <View style={{ paddingHorizontal: 16 }}>

                <Text style={taskStyle.title}>
                    We are here to know about your health condition
                </Text>

                <View style={taskStyle.progressContainer}>
                    <Animated.View
                        style={[taskStyle.progressFill, { width: progressWidth }]}
                    />
                </View>

                <Animated.View
                    style={{
                        transform: [{ translateX: slideAnim }],
                    }}
                >
                    <View style={taskStyle.card}>
                        <Text style={taskStyle.questionTitle}>
                            Question : {currentQuestion + 1}/{totalQuestions}
                        </Text>

                        <Text style={taskStyle.question}>
                            {questions[currentQuestion].text}
                        </Text>

                        {questions[currentQuestion].options.map((option, index) => {
                            const isSelected = selectedOption === index;

                            return (

                                <TouchableOpacity
                                    key={index}
                                    onPress={() => setSelectedOption(index)}
                                >
                                    <View style={isSelected ? taskStyle.selectedButton : taskStyle.defaultButton}>

                                        <Text
                                            style={isSelected ? taskStyle.selectedOption : taskStyle.defaultOption}
                                        >
                                            ({index === 0 ? "A" : "B"})
                                        </Text>

                                        <Text
                                            style={isSelected ? taskStyle.selectedAns : taskStyle.defaultAns}
                                        >
                                            {option}
                                        </Text>
                                    </View>
                                </TouchableOpacity>

                            );
                        })}
                        <View style={{ marginBottom: 50 }} />
                    </View>
                </Animated.View>

                {currentQuestion === 0 ? (
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            marginTop: 25,
                        }}
                    >
                        <TouchableOpacity
                            onPress={handleNext}
                            style={taskStyle.nextButton}
                        >
                            <Text style={taskStyle.next}>Next</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View
                        style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            marginTop: 25,
                            marginBottom: 20,
                        }}
                    >
                        <TouchableOpacity
                            onPress={handlePrevious}
                            style={taskStyle.previousButton}
                        >
                            <Text style={taskStyle.previous}>Previous</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={handleNext}
                            style={taskStyle.nextButton}
                        >
                            <Text style={taskStyle.next}>Next</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </ThemedView>
    );
}
