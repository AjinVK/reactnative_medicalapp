// import { useThemeColor } from "@/hooks/use-theme-color";
// import { useEffect, useState } from "react";
// import { Image, StatusBar, Text, TouchableOpacity, useColorScheme } from "react-native";
// import { Avatar } from "react-native-paper";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { ThemedView } from "../themed-view";
// import { IconSymbol } from "../ui/icon-symbol";
// import { router } from "expo-router";
// import * as Location from "expo-location";


// export default function Header() {
//     const scheme = useColorScheme();
//     const [imageUri, setImageUri] = useState<string | null>(null);
//     const day = new Date().toLocaleDateString("en-US", { weekday: "short" });
//     const [weather, setWeather] = useState("Loading...");
//     const [temperature, setTemperature] = useState(0);

//     const weatherIcons: Record<string, any> = {
//         Clear: require("@/assets/weather/sun.png"),
//         Clouds: require("@/assets/weather/cloudy.png"),
//         Rain: require("@/assets/weather/rain.png"),
//         Drizzle: require("@/assets/weather/rain.png"),
//         Thunderstorm: require("@/assets/weather/thunder.png"),
//         Snow: require("@/assets/weather/snow.png"),
//         Mist: require("@/assets/weather/wind.png"),
//         Smoke: require("@/assets/weather/wind.png"),
//         Haze: require("@/assets/weather/wind.png"),
//         Fog: require("@/assets/weather/wind.png"),
//     };

//     const weatherIcon =
//         weatherIcons[weather] ||
//         require("@/assets/images/wheather.png");

//     useEffect(() => {
//         let intervalId: ReturnType<typeof setInterval>;

//         const fetchWeather = async () => {
//             try {
//                 const { status } =
//                     await Location.requestForegroundPermissionsAsync();

//                 if (status !== "granted") return;

//                 const location = await Location.getCurrentPositionAsync({
//                     accuracy: Location.Accuracy.Low,
//                 });

//                 const { latitude, longitude } = location.coords;

//                 const res = await fetch(
//                     `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${process.env.EXPO_PUBLIC_WEATHER_API_KEY}`
//                 );

//                 const data = await res.json();
//                 if (data.cod !== 200) return;

//                 setWeather(data.weather[0].main);
//                 setTemperature(Math.round(data.main.temp));
//             } catch (error) {
//                 console.log("Weather error:", error);
//             }
//         };

//         fetchWeather();
//         intervalId = setInterval(fetchWeather, 1 * 60 * 1000);

//         return () => clearInterval(intervalId);
//     }, []);

//     const iconColor = useThemeColor(
//         {
//             // light: "#687076",
//             light: "#11181C",
//             dark: "#11181C",
//         },
//         "text"
//     );

//     const onSubmit = () => {
//         router.push("/screen/PatientHistoryPage");
//     }
//     return (
//         <ThemedView className="px-4">
//             <StatusBar translucent
//                 backgroundColor={scheme === "dark" ? "#1a1a1a" : "#ffffff"}
//                 barStyle={scheme === "dark" ? "light-content" : "dark-content"}
//             />
//             <SafeAreaView edges={["top"]}>
//                 <ThemedView className="flex-row items-center justify-between mt-2.5 mb-5">
//                     <ThemedView>
//                         <TouchableOpacity>
//                             <Avatar.Image
//                                 size={40}
//                                 source={{
//                                     uri: imageUri || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
//                                 }}
//                                 style={{ backgroundColor: "#3b82f6", }}
//                             />
//                         </TouchableOpacity>
//                     </ThemedView>

//                     <ThemedView className="flex-row items-center">
//                         <ThemedView className="mr-2">
//                             <Image
//                                 source={weatherIcon}
//                                 style={{ width: 30, height: 30 }}
//                                 resizeMode="contain"
//                             />
//                         </ThemedView>

//                         <ThemedView className="mr-4">
//                             <Text className="text-[14px] -mb-[3px]">
//                                 {day}
//                             </Text>

//                             <ThemedView className="flex-row items-center">
//                                 <Text className="text-[11px]">
//                                     {weather}
//                                 </Text>
//                                 <Text className="text-[15px]">
//                                     {temperature}°
//                                 </Text>
//                             </ThemedView>
//                         </ThemedView>

//                         <TouchableOpacity onPress={onSubmit}>
//                             <IconSymbol size={27} name="clock.arrow.circlepath" color={iconColor} />
//                         </TouchableOpacity>
//                     </ThemedView>
//                 </ThemedView>
//             </SafeAreaView >
//         </ThemedView >
//     );
// }

import { useThemeColor } from "@/hooks/use-theme-color";
import { router } from "expo-router";
import { useState } from "react";
import {
    StatusBar,
    TouchableOpacity,
    useColorScheme,
    View,
    Alert
} from "react-native";
import { Avatar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedView } from "../themed-view";
import { IconSymbol } from "../ui/icon-symbol";
import { Weather } from "./Weather";
import AuthService from "@/app/services/authService";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function Header() {
    const scheme = useColorScheme();
    const [imageUri, setImageUri] = useState<string | null>(null);
    const iconColor = useThemeColor({ light: "#11181C", dark: "#11181C" }, "text");

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: async () => {
                        await AuthService.logout();
                        router.replace("/(auth)/login");
                    }
                }
            ]
        );
    };

    return (
        <View className="px-4">
            <StatusBar translucent
                backgroundColor={scheme === "dark" ? "#1a1a1a" : "#ffffff"}
                barStyle={scheme === "dark" ? "light-content" : "dark-content"}
            />
            <SafeAreaView edges={["top"]}>
                <ThemedView className="flex-row items-center justify-between mt-2.5 mb-5">
                     {/* <TouchableOpacity>
                        <Avatar.Image
                            size={40}
                            source={{
                                uri:
                                    imageUri ||
                                    "https://cdn-icons-png.flaticon.com/512/149/149071.png",
                            }}
                            style={{ backgroundColor: "#3b82f6" }}
                        /> */}
                    <TouchableOpacity onPress={handleLogout}>
                        {/* <IconSymbol size={26} name="logout" color="#ef4444" /> */}
                        <MaterialCommunityIcons name="logout" size={26} color="#ef4444" />
                    </TouchableOpacity>

                    <ThemedView className="flex-row items-center">
                        <Weather />

                        <TouchableOpacity
                            onPress={() => router.push("/screen/PatientHistoryPage")}
                        >
                            <IconSymbol size={27} name="clock.arrow.circlepath" color={iconColor} />
                        </TouchableOpacity>
                    </ThemedView>
                </ThemedView>
            </SafeAreaView>
        </View>
    );
}

// import { useThemeColor } from "@/hooks/use-theme-color";
// import { useEffect, useState, useCallback, useRef } from "react";
// import {
//     AppState,
//     Image,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import { Avatar } from "react-native-paper";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { ThemedView } from "../themed-view";
// import { IconSymbol } from "../ui/icon-symbol";
// import { router } from "expo-router";
// import * as Location from "expo-location";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import * as TaskManager from 'expo-task-manager';
// import * as BackgroundFetch from 'expo-background-fetch';

// const WEATHER_CACHE_KEY = "weather_cache";
// const TEMP_CHANGE_THRESHOLD = 1;
// const BACKGROUND_FETCH_TASK = 'BACKGROUND_WEATHER_FETCH';
// const LOCATION_TASK_NAME = 'LOCATION_WEATHER_TASK';

// const fetchWeatherWithLocation = async (
//     coords: { latitude: number; longitude: number },
// ) => {
//     const res = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?lat=${coords.latitude}&lon=${coords.longitude}&units=metric&appid=${process.env.EXPO_PUBLIC_WEATHER_API_KEY}`
//     );

//     const data = await res.json();
//     if (data.cod !== 200) throw new Error(data.message);

//     const weather = data.weather[0].main;
//     const temperature = Math.round(data.main.temp);

//     await AsyncStorage.setItem(
//         WEATHER_CACHE_KEY,
//         JSON.stringify({ weather, temperature, timestamp: Date.now() })
//     );

//     return { weather, temperature };
// };

// TaskManager.defineTask(BACKGROUND_FETCH_TASK, async () => {
//     try {
//         const { status } = await Location.getForegroundPermissionsAsync();
//         if (status === 'granted') {
//             const lastLocation = await Location.getLastKnownPositionAsync();
//             if (lastLocation) {
//                 await fetchWeatherWithLocation(lastLocation.coords);
//                 console.log('Background weather updated');
//                 return BackgroundFetch.BackgroundFetchResult.NewData;
//             }
//         }
//         return BackgroundFetch.BackgroundFetchResult.NoData;
//     } catch {
//         return BackgroundFetch.BackgroundFetchResult.Failed;
//     }
// });

// TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }: any) => {
//     if (error) return;
//     if (data?.locations?.length) {
//         const latest = data.locations[data.locations.length - 1];
//         await fetchWeatherWithLocation(latest.coords);
//         console.log('Weather updated from location change');
//     }
// });

// export default function Header() {
//     const [imageUri, setImageUri] = useState<string | null>(null);
//     const [weather, setWeather] = useState("Loading...");
//     const [temperature, setTemperature] = useState<number | null>(null);
//     const [locationPermission, setLocationPermission] = useState<boolean | null>(null);

//     const isRefreshing = useRef(false);
//     const lastFetchTime = useRef(0);

//     const day = new Date().toLocaleDateString("en-US", { weekday: "short" });

//     const weatherIcons: Record<string, any> = {
//         Clear: require("@/assets/weather/sun.png"),
//         Clouds: require("@/assets/weather/cloudy.png"),
//         Rain: require("@/assets/weather/rain.png"),
//         Drizzle: require("@/assets/weather/rain.png"),
//         Thunderstorm: require("@/assets/weather/thunder.png"),
//         Snow: require("@/assets/weather/snow.png"),
//         Mist: require("@/assets/weather/wind.png"),
//         Smoke: require("@/assets/weather/wind.png"),
//         Haze: require("@/assets/weather/wind.png"),
//         Fog: require("@/assets/weather/wind.png"),
//     };

//     const weatherIcon =
//         weatherIcons[weather] || require("@/assets/images/wheather.png");

//     const fetchFreshWeather = useCallback(async () => {
//         const now = Date.now();
//         if (isRefreshing.current || now - lastFetchTime.current < 60_000) return;

//         isRefreshing.current = true;
//         try {
//             const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low });
//             const { weather, temperature } = await fetchWeatherWithLocation(location.coords);
//             setWeather(weather);
//             setTemperature(temperature);
//             lastFetchTime.current = Date.now();
//         } catch (err) {
//             console.log("Weather fetch error:", err);
//             const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
//             if (cached) {
//                 const parsed = JSON.parse(cached);
//                 setWeather(parsed.weather || "Unavailable");
//                 setTemperature(parsed.temperature);
//             } else {
//                 setWeather("Unavailable");
//                 setTemperature(null);
//             }
//         } finally {
//             isRefreshing.current = false;
//         }
//     }, []);

//     const requestPermissionAndFetch = useCallback(async () => {
//         const { status: currentStatus } = await Location.getForegroundPermissionsAsync();
//         let finalStatus = currentStatus;

//         if (currentStatus !== "granted") {
//             const { status: requestedStatus } = await Location.requestForegroundPermissionsAsync();
//             finalStatus = requestedStatus;
//         }

//         setLocationPermission(finalStatus === "granted");

//         if (finalStatus !== "granted") {
//             setWeather("Enable Location");
//             setTemperature(null);

//             const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
//             if (cached) {
//                 const parsed = JSON.parse(cached);
//                 setWeather(parsed.weather || "Enable Location");
//                 setTemperature(parsed.temperature);
//             }
//             return;
//         }

//         const isRegistered = await TaskManager.isTaskRegisteredAsync(BACKGROUND_FETCH_TASK);
//         if (!isRegistered) {
//             await BackgroundFetch.registerTaskAsync(BACKGROUND_FETCH_TASK, {
//                 minimumInterval: 5 * 60,
//                 stopOnTerminate: false,
//                 startOnBoot: true,
//             });

//         }

//         const isLocationRegistered = await TaskManager.isTaskRegisteredAsync(LOCATION_TASK_NAME);
//         if (!isLocationRegistered) {
//             await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
//                 accuracy: Location.Accuracy.Low,
//                 distanceInterval: 1000,
//                 timeInterval: 10 * 60 * 1000,
//                 foregroundService: {
//                     notificationTitle: 'Weather Updates',
//                     notificationBody: 'Updating weather based on your location',
//                     notificationColor: '#3b82f6',
//                 },
//                 showsBackgroundLocationIndicator: true,
//             });
//         }

//         fetchFreshWeather();
//     }, [fetchFreshWeather]);

//     useEffect(() => {
//         const loadCache = async () => {
//             const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
//             if (cached) {
//                 const parsed = JSON.parse(cached);
//                 setWeather(parsed.weather || "Loading...");
//                 setTemperature(parsed.temperature);
//             }
//         };

//         loadCache();
//         requestPermissionAndFetch();

//         const subscription = AppState.addEventListener("change", (state) => {
//             if (state === "active") fetchFreshWeather();
//         });

//         return () => subscription.remove();
//     }, [requestPermissionAndFetch, fetchFreshWeather]);

//     const handleWeatherPress = useCallback(() => {
//         if (locationPermission === false) {
//             alert("Please enable location services in your device settings to get weather updates.");
//         } else {
//             fetchFreshWeather();
//         }
//     }, [locationPermission, fetchFreshWeather]);

//     const iconColor = useThemeColor({ light: "#11181C", dark: "#11181C" }, "text");

//     return (
//         <View className="px-4">
//             <SafeAreaView edges={["top"]}>
//                 <ThemedView className="flex-row items-center justify-between mt-2.5 mb-5">
//                     <TouchableOpacity>
//                         <Avatar.Image
//                             size={40}
//                             source={{
//                                 uri: imageUri || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
//                             }}
//                             style={{ backgroundColor: "#3b82f6" }}
//                         />
//                     </TouchableOpacity>

//                     <ThemedView className="flex-row items-center">
//                         <TouchableOpacity
//                             onPress={handleWeatherPress}
//                             className="flex-row items-center"
//                         >
//                             <Image
//                                 source={weatherIcon}
//                                 style={{ width: 27, height: 27 }}
//                                 resizeMode="contain"
//                             />
//                         </TouchableOpacity>

//                         <ThemedView className="ml-2 mr-4">
//                             <Text className="text-[14px] -mb-[3px]">{day}</Text>

//                             <ThemedView className="flex-row items-center">
//                                 <Text className={`text-[11px] mr-1 ${weather === "Enable Location" || weather === "Unavailable" ? "text-gray-500" : ""}`}>
//                                     {weather}
//                                 </Text>
//                                 {temperature !== null && <Text className="text-[15px]">{temperature}°</Text>}
//                             </ThemedView>
//                         </ThemedView>

//                         <TouchableOpacity onPress={() => router.push("/screen/PatientHistoryPage")}>
//                             <IconSymbol size={27} name="clock.arrow.circlepath" color={iconColor} />
//                         </TouchableOpacity>
//                     </ThemedView>
//                 </ThemedView>
//             </SafeAreaView>
//         </View>
//     );
// }
