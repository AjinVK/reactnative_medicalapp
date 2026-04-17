import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useState } from "react";
import { Image, ImageBackground, Linking, Pressable, Text, View } from "react-native";
import StarIcon from "@/assets/images/star.svg";
import CalendarIcon from "@/assets/images/calendar-outline.svg";

type AppointmentProps = {
    rating: number | string;
    doctorName: string;
    role: string;
};

export default function Appointments({ rating, doctorName, role, }: AppointmentProps) {
    const [imageUri, setImageUri] = useState<string | null>(null);

    // const [rating, setRating] = useState<number | string>(initialRating);
    // const [doctorName, setDoctorName] = useState<string>(initialDoctorName);
    // const [role, setRole] = useState<string>(initialRole);

    const date = new Date("2025-12-09");
    const formattedDate = `${date.getDate()}, ${date.toLocaleString("en-US", {
        month: "short",
    })} ${date.toLocaleString("en-US", { weekday: "long" })}`;

    const formatTime = (d: Date) =>
        d.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
    const startTime = new Date();
    startTime.setHours(17, 0, 0, 0);
    const endTime = new Date(startTime);
    endTime.setMinutes(endTime.getMinutes() + 30);

    const phoneNumber = "9876543210";

    const onContactPress = () => {
        Linking.openURL(`tel:${phoneNumber}`);
    };

    return (
        <View className="px-4">
            <Text className="text-[20px] font-semibold mb-5">Upcoming appointments</Text>

            <View className="w-full rounded-[9px] mb-5 bg-[#D1EBFA] overflow-hidden"
                style={{ elevation: 3 }}
            >
                <ImageBackground
                    source={require("@/assets/images/backgroundImage.png")}
                    // className="flex-1 w-full rounded-[9px] mb-5 p-[10px] bg-[#D1EBFA] overflow-hidden"
                    className="w-full p-[10px] overflow-hidden"
                    style={{ minHeight: 120 }}
                    imageStyle={{
                        borderRadius: 9,
                        resizeMode: "cover",
                    }}
                >
                    <View className="absolute inset-0 bg-[rgba(233,247,255,0.86)]" />

                    <View className="p-[5px] relative">
                        <View className="flex-row justify-between">
                            <View className="flex-row">
                                <View>
                                    <Image
                                        source={{
                                            uri: imageUri || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
                                        }}
                                        className="w-[49px] h-[52px] rounded-[4px] bg-[#E9F7FF]"
                                        resizeMode="cover"
                                    />
                                    <ThemedView
                                        className="w-[41px] h-[17px] rounded-[10px] flex-row justify-center items-center -mt-[10px] ml-[4px]"
                                    >
                                        <StarIcon width={11} height={11} style={{ marginRight: 2 }} />
                                        <Text className="text-[12px] font-normal">{rating}</Text>
                                    </ThemedView>
                                </View>

                                <View className="ml-[13px]">
                                    <Text className="text-[20px] font-medium">{doctorName}</Text>
                                    <Text className="text-[14px] text-[#969696] mt-[3px] font-medium">{role}</Text>
                                </View>
                            </View>

                            <Pressable
                                onPress={onContactPress}
                                className="w-[29px] h-[29px] rounded-3xl items-center justify-center bg-[#2396D9] active:opacity-70"
                            >
                                <IconSymbol size={16} name={"phone.outline"} color={"white"} />
                            </Pressable>
                        </View>

                        <View className="fw-full h-[1px] mt-[9px] bg-[#AAE0FF]" />

                        <View className="flex-row justify-between">
                            <View className="mt-[12px]">
                                <View className="flex-row items-center">
                                    <View className="w-[26px] h-[26px] items-center justify-center bg-[#8FD4FB] rounded-3xl ">
                                        <CalendarIcon width={18} height={18} />
                                    </View>

                                    <View className="ml-[6px]">
                                        <Text className="text-[11px] font-medium">Date</Text>
                                        <Text className="text-[11px] font-medium text-[#1A83BF]">{formattedDate}</Text>
                                    </View>
                                </View>
                                <Pressable
                                    className="px-14 py-2.5 bg-[#3BA8E7] rounded-3xl mt-[13px] items-center justify-center active:opacity-70"
                                    // className="w-[155px] h-[33px] bg-[#3BA8E7] rounded-3xl px-[10px] mt-[13px] items-center justify-center active:opacity-70"
                                >
                                    <Text className="text-[#fff] font-semibold text-[12px]">View profile</Text>
                                </Pressable>
                            </View>

                            <View className="mt-[12px]">
                                <View className="flex-row items-center">
                                    <View className="w-[26px] h-[26px] items-center justify-center bg-[#8FD4FB] rounded-3xl">
                                        <IconSymbol size={18} name={"clock.outline"} color={"#1577AE"} />
                                    </View>

                                    <View className="ml-[6px]">
                                        <Text className="text-[11px] font-medium">Time</Text>
                                        <Text className="text-[11px] font-medium text-[#1A83BF]">
                                            {formatTime(startTime)} - {formatTime(endTime)}
                                        </Text>
                                    </View>
                                </View>
                                <Pressable
                                    className="px-14 py-2.5 bg-[#3BA8E7] rounded-3xl mt-[13px] items-center justify-center active:opacity-70"
                                >
                                    <Text className="text-white font-semibold text-[12px]">Re-Schedule</Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        </View>
    );
}