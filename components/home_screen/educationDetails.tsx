// import { ThemedText } from "@/components/themed-text";
// import { ThemedView } from "@/components/themed-view";
// import educationalStyle from "./styles/educationalStyle";
// import { Animated, Dimensions, Text, View } from "react-native";
// import { useEffect, useRef, useState } from "react";

// export default function EducationDetails() {
//     const progress = useRef(new Animated.Value(0)).current;
//     const slideAnim = useRef(new Animated.Value(0)).current;
//     const [step, setStep] = useState(1);
//     const { width } = Dimensions.get("window");

//     const totalSteps = 5;
//     const stepTitles = [
//         "step 1", "step 2", "step 3", "step 4", "step 5",
//     ];

//     const circleSize = 34;
//     const lineWidth = (width - 32 - circleSize * totalSteps) / (totalSteps - 1);

//     useEffect(() => {
//         Animated.timing(progress, {
//             toValue: step / stepTitles.length,
//             duration: 300,
//             useNativeDriver: false,
//         }).start();
//     }, [step]);

//     return (
//         <>
//             <ThemedView style={{ paddingHorizontal: 16 }}>
//                 <ThemedText style={educationalStyle.title}>Educational details</ThemedText>



//                 <View style={educationalStyle.row}>
//                     {[1, 2, 3, 4, 5].map((s, index) => {
//                         const isActive = s <= step;
//                         return (
//                             <View key={s} style={{ alignItems: "center" }}>
//                                 <Animated.View
//                                     style={[
//                                         educationalStyle.circle,
//                                         { backgroundColor: isActive ? "#0FC24B" : "#E5E7EB" }]}
//                                 >
//                                     <Text style={[
//                                         educationalStyle.stepNumber,
//                                         { color: isActive ? "#fff" : "#9CA3AF" }]}>
//                                         {s}
//                                     </Text>
//                                 </Animated.View>
//                                 <Text
//                                     style={[
//                                         educationalStyle.stepLabel,
//                                         { color: isActive ? "#0FC24B" : "#94a3b8" }]}
//                                 >
//                                     {stepTitles[s - 1]}
//                                 </Text>
//                                 {index !== 3 && (
//                                     <View
//                                         style={[
//                                             educationalStyle.line,
//                                             { backgroundColor: s < step ? "#0FC24B" : "#E5E7EB" }]}
//                                     />
//                                 )}
//                             </View>
//                         );
//                     })}
//                 </View>
//             </ThemedView>
//         </>
//     );
// }

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useEffect, useRef, useState } from "react";
import { Animated, View } from "react-native";
import educationalStyle from "./styles/educationalStyle";

export default function EducationDetails() {
    const [step, setStep] = useState(1);
    const totalSteps = 5;
    const progressAnim = useRef(new Animated.Value(step / totalSteps)).current;

    useEffect(() => {
        Animated.timing(progressAnim, {
            toValue: step / totalSteps,
            duration: 400,
            useNativeDriver: false,
        }).start();
    }, [step]);

    const progressWidth = progressAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ["0%", "100%"],
    });

    return (
        <ThemedView style={{ paddingHorizontal: 16 }}>
            <ThemedText style={educationalStyle.title}>
                Educational details
            </ThemedText>

            {/* <View style={educationalStyle.progressHeader}>
                <ThemedText style={educationalStyle.stepCounter}>
                    Step {step} of {totalSteps}
                </ThemedText>
                <ThemedText style={educationalStyle.stepPercent}>
                    {Math.round((step / totalSteps) * 100)}%
                </ThemedText>
            </View> */}

            <View style={educationalStyle.trackBar}>
                <Animated.View
                    style={[educationalStyle.fillBar, { width: progressWidth }]}
                />
            </View>
        </ThemedView>
    );
}