import GraphIcon from "@/assets/images/graph-outline.svg";
import MedicalIcon from "@/assets/images/image-medical.svg";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter, useLocalSearchParams } from "expo-router";
import React, { useState, useEffect } from "react";
import { FlatList, Modal, Platform, Pressable, Text, TouchableOpacity, View, DeviceEventEmitter } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "../ui/icon-symbol";
import CommonCard from "./cards/McqCard";
import ProgressCard from "./cards/ProgressCard";
import mcqStyle from "./mcqStyle";

import * as Notifications from "expo-notifications";

export default function McqPage() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const navigation = useNavigation<any>();
    const [reminderTimes, setReminderTimes] = useState<Record<string, Date>>({});
    const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
    const [showPicker, setShowPicker] = useState(false);
    const [tempTime, setTempTime] = useState<Date>(new Date());

    const [cardList, setCardList] = useState([
        {
            id: "1",
            title: "Morning symptoms questionnaire",
            IconLeft: GraphIcon,
            progress: 1,
            iconWrapperStyle: mcqStyle.graph,
            statusWrapperStyleDone: mcqStyle.check,
            statusWrapperStyleTodo: mcqStyle.check,
            progressContainerStyle: mcqStyle.progressContainer,
            progressFillStyle: mcqStyle.progressFill,
            bellColor: "#24A8B8",
            color: "#24A8B8",
        },
        {
            id: "2",
            title: "Blood sugar level monitoring",
            IconLeft: MedicalIcon,
            progress: 0.5,
            iconWrapperStyle: mcqStyle.medical,
            statusWrapperStyleDone: mcqStyle.clock,
            statusWrapperStyleTodo: mcqStyle.clock,
            progressContainerStyle: mcqStyle.progressContainerOne,
            progressFillStyle: mcqStyle.progressFillOne,
            bellColor: "#D064C3",
            color: "#D064C3",
        },
    ]);

    const [overallProgress, setOverallProgress] = useState(60);

    useEffect(() => {
        if (params.completed === "true") {
            setCardList(prevCards => {
                const updatedCards = prevCards.map(card =>
                    card.id === "2" ? { ...card, progress: 1 } : card
                );
                
                const newOverall = Math.round(
                    (updatedCards.reduce((acc, card) => acc + card.progress, 0) / updatedCards.length) * 100
                );
                setOverallProgress(newOverall);
                return updatedCards;
            });
            router.setParams({ completed: undefined });
        }
    }, [params.completed]);

    useEffect(() => {
        const subscription = DeviceEventEmitter.addListener('TaskCompleted', () => {
            setCardList(prevCards => {
                const updatedCards = prevCards.map(card =>
                    card.id === "2" ? { ...card, progress: 1 } : card
                );
                
                const newOverall = Math.round(
                    (updatedCards.reduce((acc, card) => acc + card.progress, 0) / updatedCards.length) * 100
                );
                setOverallProgress(newOverall);
                return updatedCards;
            });
        });

        return () => subscription.remove();
    }, []);

    useEffect(() => {
        const setupNotifications = async () => {
            const { status } =
                await Notifications.requestPermissionsAsync();

            if (status !== "granted") {
                alert("Notification permission not granted!");
            }

            if (Platform.OS === "android") {
                await Notifications.setNotificationChannelAsync(
                    "reminders",
                    {
                        name: "Reminders",
                        importance:
                            Notifications.AndroidImportance.MAX,
                        sound: "default",
                        vibrationPattern: [0, 250, 250, 250],
                        lockscreenVisibility:
                            Notifications.AndroidNotificationVisibility
                                .PUBLIC,
                    }
                );
            }
        };

        setupNotifications();
    }, []);

    const handleBack = () => {
        if (navigation.canGoBack()) {
            router.back();
        } else {
            router.replace("/(tabs)");
        }
    };

    const scheduleNotification = async (selectedTime: Date, cardId: string) => {
        const now = new Date();
        const scheduledDate = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate(),
            selectedTime.getHours(),
            selectedTime.getMinutes(),
            0,
            0
        );

        if (scheduledDate <= now) {
            scheduledDate.setDate(scheduledDate.getDate() + 1);
        }

        setReminderTimes((prev) => ({
            ...prev,
            [cardId]: selectedTime,
        }));

        await Notifications.scheduleNotificationAsync({
            content: {
                title: "Reminder ⏰",
                body: "Time to complete your task!",
                sound: true,
                data: { cardId: cardId },
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: scheduledDate,
            },
        });
    };

    const handleConfirmIOS = async () => {
        setShowPicker(false);
        if (selectedCardId && tempTime) {
            await scheduleNotification(tempTime, selectedCardId);
        }
    };

    const handleAndroidChange = async (event: any, selectedTime?: Date) => {
        setShowPicker(false);
        if (event.type === 'set' && selectedTime && selectedCardId) {
            await scheduleNotification(selectedTime, selectedCardId);
        }
    };

    useEffect(() => {
        const subscription = Notifications.addNotificationReceivedListener(
            (notification) => {
                const data = notification.request.content.data as { cardId?: string };

                if (data?.cardId) {
                    setReminderTimes((prev) => {
                        const updated = { ...prev };
                        delete updated[data.cardId!];
                        return updated;
                    });
                }
            }
        );

        return () => subscription.remove();
    }, []);



    const renderCard = ({ item, index }: any) => {
        const isDone = item.progress >= 1;
        const timeForCard = reminderTimes[item.id];
        const formattedTime = timeForCard
            ? timeForCard.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
            })
            : "Set Time";

        return (
            <CommonCard
                progress={item.progress}
                index={index}  
                progressContainerStyle={item.progressContainerStyle}
                progressFillStyle={item.progressFillStyle}
                IconLeft={item.IconLeft}
                iconWrapperStyle={item.iconWrapperStyle}
                statusWrapperStyle={isDone ? item.statusWrapperStyleDone : item.statusWrapperStyleTodo}
                statusIcon={
                    isDone ? (
                        <IconSymbol size={15} name="checkmark" color={item.color} />
                    ) : (
                        <IconSymbol size={15} name="clock" color={item.color} />
                    )
                }
                statusText={isDone ? "Done" : "To Do"}
                statusTextColor={item.color}
                title={item.title}
                time={formattedTime}
                bellColor={item.bellColor}
                onPress={async () => {
                    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    const currentTime = item.id && reminderTimes[item.id] ? reminderTimes[item.id] : new Date();
                    setTempTime(currentTime);
                    setSelectedCardId(item.id);
                    setShowPicker(true);
                }}
                onCardPress={() => {
                    if (item.id === "2") router.push("/screen/TaskPage")
                }}
            />
        );
    };

    return (
        <SafeAreaView className="bg-white flex-1">
            <View className="mb-5 px-4 mt-2.5">
                <Pressable className="active:opacity-70" onPress={handleBack}>
                    <IconSymbol name={"arrow-left.fill"} size={25} color={"black"} />
                </Pressable>
            </View>

            <View className="w-full h-[1px] bg-[#E4E4E45C] mb-3" />

            <LinearGradient
                colors={["#FFFFFF", "#FCFCFC"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                className="mb-5"
            >
                <View className="px-4">
                    <Text className="text-[35px] font-bold my-5">
                        Hello, how are you feeling today?
                    </Text>
                    <Text className="text-[15px] font-medium text-[#999292] mb-5">
                        YOUR QUESTIONNAIRES
                    </Text>
                </View>

                <View className="mb-[30px]">
                    <FlatList
                        data={cardList}
                        renderItem={renderCard}
                        keyExtractor={(item) => item.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{
                            paddingHorizontal: 12,
                            gap: 14, marginBottom: 30
                        }}
                    />
                </View>
            </LinearGradient>

            <View className="flex-row justify-between px-4 mb-5">
                <Text className="text-[15px] font-medium text-[#999292] mb-5">
                    YOUR PROGRESS THIS WEEK
                </Text>
                <TouchableOpacity>
                    <IconSymbol name={"dots.fill"} color={"#706666"} size={19} />
                </TouchableOpacity>
            </View>

            <View className="px-4">
                <ProgressCard
                    title="Diabetes control"
                    subtitle="You are on track"
                    percentage={60}
                    color="#6351B5"
                />
            </View>

            {Platform.OS === "ios" ? (
                <Modal
                    transparent={true}
                    animationType="slide"
                    visible={showPicker}
                    onRequestClose={() => setShowPicker(false)}
                >
                    <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <View className="bg-white rounded-t-3xl p-5 pb-8">
                            <View className="flex-row justify-between items-center border-b border-gray-200 pb-4 mb-4">
                                <TouchableOpacity onPress={() => setShowPicker(false)}>
                                    <Text className="text-[#007AFF] text-[17px]">Cancel</Text>
                                </TouchableOpacity>
                                <Text className="text-[17px] font-semibold">Select Time</Text>
                                <TouchableOpacity onPress={handleConfirmIOS}>
                                    <Text className="text-[#007AFF] text-[17px] font-semibold">Done</Text>
                                </TouchableOpacity>
                            </View>
                            <DateTimePicker
                                value={tempTime}
                                mode="time"
                                display="spinner"
                                onChange={(_, selectedTime) => {
                                    if (selectedTime) setTempTime(selectedTime);
                                }}
                            />
                        </View>
                    </View>
                </Modal>
            ) : (
                showPicker && (
                    <DateTimePicker
                        value={tempTime}
                        mode="time"
                        display="default"
                        onChange={handleAndroidChange}
                    />
                )
            )}
        </SafeAreaView>
    );
}