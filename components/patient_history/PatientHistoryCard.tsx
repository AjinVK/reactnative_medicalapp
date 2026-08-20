import { Entypo } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeIn, FadeOut, LinearTransition } from "react-native-reanimated";

interface Medication {
    label: string;
    value?: string;
    dose: string;
    days: number;
    startDate: string;
    endDate: string;
}

export interface TimelineItem {
    id: string;
    date: string;
    title: string;
    hospital: string;
    doctor: string;
    desc: string;
    color: string;
    notes?: string;
    medications?: Medication[];
    age?: number;
    gender?: string;
    bloodGroup?: string;
    height?: number;
    weight?: number;
}

// --- Reusable Sub-Components ---

const DetailField = ({
    label,
    value,
}: {
    label: string;
    value: string | number | undefined;
}) => (
    <View className="w-1/2 mb-3">
        <Text className="text-[9px] text-[#9BA1A6] uppercase tracking-wider">
            {label}
        </Text>
        <Text className="text-[11px] font-semibold text-[#1A1A1A]">
            {value ?? "N/A"}
        </Text>
    </View>
);

const MedicationCard = ({ med }: { med: Medication }) => (
    <View className="bg-white border border-[#F0F3F6] rounded-xl p-3 mb-3">
        <View className="flex-row justify-between items-center mb-2">
            <Text className="text-[11px] font-bold text-[#1E6B8D]">
                {med.label}
            </Text>
            <View className="bg-[#E7F3F8] px-2 py-0.5 rounded">
                <Text className="text-[9px] font-bold text-[#1E6B8D]">
                    {med.dose}
                </Text>
            </View>
        </View>
        <View className="flex-row justify-between">
            <View className="flex-row items-center">
                <Ionicons name="calendar-outline" size={10} color="#7A7A7A" />
                <Text className="text-[9px] text-[#7A7A7A] ml-1">
                    {med.days} days
                </Text>
            </View>
            <Text className="text-[9px] text-[#9BA1A6]">
                {med.startDate} - {med.endDate}
            </Text>
        </View>
    </View>
);

const TimelineIndicator = ({
    isFirst,
    isLast,
    color,
}: {
    isFirst: boolean;
    isLast: boolean;
    color: string;
}) => (
    <View className="items-center mr-[11px] self-stretch">
        {!isFirst && <View style={styles.lineTop} />}
        <View
            className="p-[4px] rounded-full"
            style={{ backgroundColor: color }}
        >
            <Entypo name="star" size={10} color="white" />
        </View>
        {!isLast && <View style={styles.lineBottom} />}
    </View>
);

const PatientHistoryCard = ({
    item,
    isFirst,
    isLast,
    isExpanded,
    onToggle,
}: {
    item: TimelineItem;
    isFirst: boolean;
    isLast: boolean;
    isExpanded: boolean;
    onToggle: () => void;
}) => {
    return (
        <Animated.View
            layout={LinearTransition.springify().damping(22).stiffness(100)}
            className="px-2 mt-[22px]"
        >
            <View className="flex-row">
                <Text className="text-[12px] mr-[11px] mt-[2px] w-[55px] font-semibold">
                    {item.date}
                </Text>

                <TimelineIndicator isFirst={isFirst} isLast={isLast} color={item.color} />

                <View className="flex-1">
                    <Text className="text-[12px] font-semibold">{item.desc}</Text>

                    <View
                        className="bg-white rounded-xl p-[14px] border-l-[3px] mt-[10px]"
                        style={{
                            borderLeftColor: item.color,
                            elevation: 4,
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 4 },
                            shadowRadius: 8,
                            shadowOpacity: 0.1,
                        }}
                    >
                        {/* Header Info */}
                        <View className="flex-row justify-between items-start">
                            <View className="flex-1">
                                <Text className="text-[12px] font-bold text-[#1A1A1A] mb-[2px]">
                                    Dr. {item.doctor}
                                </Text>
                                <Text className="text-[10px] text-[#7A7A7A] font-medium mb-[8px]">
                                    {item.hospital}
                                </Text>
                            </View>
                            {/* <View
                                className="px-2 py-1 rounded-full"
                                style={{ backgroundColor: item.color + "15" }}
                            >
                                <Text
                                    className="text-[9px] font-bold"
                                    style={{ color: item.color }}
                                >
                                    {item.gender}
                                </Text>
                            </View> */}
                        </View>

                        {/* Notes - Always Visible */}
                        {!!item.notes && (
                            <View className="bg-[#F8F9FB] p-3 rounded-lg border border-[#EDF0F3] mb-[4px]">
                                <Text className="text-[11px] font-bold text-[#2D3142] mb-[4px]">
                                    Notes
                                </Text>
                                <Text className="text-[10px] text-[#4F5D75] leading-[15px]">
                                    {item.notes}
                                </Text>
                            </View>
                        )}

                        {/* Expandable Content */}
                        {isExpanded && (
                            <Animated.View
                                entering={FadeIn.duration(300)}
                                exiting={FadeOut.duration(150)}
                            >
                                <View className="pt-2 mt-2 border-t border-[#F0F0F0]">
                                    {/* <View className="mb-[15px]">
                                        <Text className="text-[11px] font-bold text-[#2D3142] mb-[8px]">
                                            Patient Profile
                                        </Text>
                                        <View className="flex-row flex-wrap">
                                            <DetailField label="Age" value={`${item.age} yrs`} />
                                            <DetailField label="Blood" value={item.bloodGroup} />
                                            <DetailField label="Height" value={`${item.height} cm`} />
                                            <DetailField label="Weight" value={`${item.weight} kg`} />
                                        </View>
                                    </View> */}

                                    {item.medications && item.medications.length > 0 && (
                                        <View>
                                            <Text className="text-[11px] font-bold text-[#2D3142] mb-[8px]">
                                                Prescriptions
                                            </Text>
                                            {item.medications.map((med, idx) => (
                                                <MedicationCard key={idx} med={med} />
                                            ))}
                                        </View>
                                    )}
                                </View>
                            </Animated.View>
                        )}

                        {/* Toggle Button */}
                        <TouchableOpacity
                            onPress={onToggle}
                            activeOpacity={0.7}
                            className="mt-2 py-2 flex-row items-center justify-center border-t border-[#F0F0F0]"
                        >
                            <Text
                                className="text-[10px] font-bold mr-1"
                                style={{ color: item.color }}
                            >
                                {isExpanded ? "View less" : "View more"}
                            </Text>
                            <Ionicons
                                name={isExpanded ? "chevron-up" : "chevron-down"}
                                size={12}
                                color={item.color}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Animated.View>
    );
};

export default PatientHistoryCard;

const styles = StyleSheet.create({
    lineTop: {
        width: 2,
        flex: 1,
        backgroundColor: "#E6E6E6",
    },
    lineBottom: {
        width: 2,
        flex: 1,
        backgroundColor: "#E6E6E6",
        marginBottom: -26,
    },
});
