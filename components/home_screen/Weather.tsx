// import React, { useCallback, useEffect, useRef, useState } from "react";
// import { View, Text, Image, TouchableOpacity } from "react-native";
// import * as Location from "expo-location";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// const log = (...args: any[]) => {
//     console.log("🌦️ WEATHER LOG:", ...args);
// };

// const WEATHER_CACHE_KEY = "weather_cache";

// const weatherIcons: Record<string, any> = {
//     Clear: require("@/assets/weather/sun.png"),
//     Clouds: require("@/assets/weather/cloudy.png"),
//     Rain: require("@/assets/weather/rain.png"),
//     Drizzle: require("@/assets/weather/rain.png"),
//     Thunderstorm: require("@/assets/weather/thunder.png"),
//     Snow: require("@/assets/weather/snow.png"),
//     Mist: require("@/assets/weather/wind.png"),
//     Smoke: require("@/assets/weather/wind.png"),
//     Haze: require("@/assets/weather/wind.png"),
//     Fog: require("@/assets/weather/wind.png"),
// };

// export const Weather = ({ iconSize = 27 }: any) => {
//     const [weather, setWeather] = useState("—");
//     const [temperature, setTemperature] = useState<number | null>(null);

//     const watcherRef = useRef<Location.LocationSubscription | null>(null);
//     const initializedRef = useRef(false);

//     /* ------------------------ WEATHER FETCH ------------------------ */

//     const fetchWeather = useCallback(async (lat: number, lon: number) => {
//         try {
//             log("Fetching weather:", lat, lon);

//             const res = await fetch(
//                 `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.EXPO_PUBLIC_WEATHER_API_KEY}`
//             );

//             if (!res.ok) throw new Error("Weather API failed");

//             const data = await res.json();

//             const rawWeather = data.weather?.[0]?.main ?? "—";
//             const normalizedWeather = rawWeather.replace(/\s+/g, "");
//             const newTemp = Math.round(data.main?.temp);

//             setWeather(normalizedWeather);
//             setTemperature(newTemp);

//             await AsyncStorage.setItem(
//                 WEATHER_CACHE_KEY,
//                 JSON.stringify({
//                     weather: normalizedWeather,
//                     temperature: newTemp,
//                 })
//             );
//         } catch (err) {
//             log("Weather fetch error:", err);
//             loadCachedWeather();
//         }
//     }, []);

//     /* ------------------------ CACHE ------------------------ */

//     const loadCachedWeather = async () => {
//         const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
//         if (!cached) return;

//         const parsed = JSON.parse(cached);
//         setWeather(parsed.weather);
//         setTemperature(parsed.temperature);
//         log("Using cached weather:", parsed);
//     };

//     /* ------------------------ LOCATION FLOW ------------------------ */

//     const startLocation = useCallback(async () => {
//         try {
//             // 1️⃣ Load last known location immediately
//             const lastKnown = await Location.getLastKnownPositionAsync();
//             if (lastKnown) {
//                 log("Last known location:", lastKnown.coords);
//                 fetchWeather(
//                     lastKnown.coords.latitude,
//                     lastKnown.coords.longitude
//                 );
//             }

//             // 2️⃣ Try fresh GPS with timeout
//             try {
//                 const current = await Promise.race([
//                     Location.getCurrentPositionAsync({
//                         accuracy: Location.Accuracy.Balanced,
//                     }),
//                     new Promise((_, reject) =>
//                         setTimeout(() => reject(new Error("GPS timeout")), 15000)
//                     ),
//                 ]) as Location.LocationObject;

//                 log("Current GPS location:", current.coords);
//                 fetchWeather(
//                     current.coords.latitude,
//                     current.coords.longitude
//                 );
//             } catch {
//                 log("GPS fix not available yet");
//             }

//             // 3️⃣ Start watcher (updates every minute / 50m)
//             watcherRef.current?.remove();
//             watcherRef.current = await Location.watchPositionAsync(
//                 {
//                     accuracy: Location.Accuracy.Low,
//                     distanceInterval: 50,
//                     timeInterval: 60000,
//                 },
//                 (loc) => {
//                     fetchWeather(
//                         loc.coords.latitude,
//                         loc.coords.longitude
//                     );
//                 }
//             );
//         } catch (err) {
//             log("Location error:", err);
//             loadCachedWeather();
//         }
//     }, [fetchWeather]);

//     /* ------------------------ PERMISSION HANDLER ------------------------ */

//     const ensurePermissionAndStart = useCallback(async () => {
//         const existing = await Location.getForegroundPermissionsAsync();

//         if (existing.status !== "granted") {
//             const req = await Location.requestForegroundPermissionsAsync();
//             if (req.status !== "granted") {
//                 log("Permission denied");
//                 loadCachedWeather();
//                 return;
//             }
//         }

//         await startLocation();
//     }, [startLocation]);

//     /* ------------------------ LIFECYCLE ------------------------ */

//     useEffect(() => {
//         if (initializedRef.current) return;
//         initializedRef.current = true;

//         log("Weather mounted");
//         ensurePermissionAndStart();

//         return () => {
//             watcherRef.current?.remove();
//             watcherRef.current = null;
//         };
//     }, [ensurePermissionAndStart]);

//     /* ------------------------ UI ------------------------ */

//     const iconSource =
//         weatherIcons[weather] ||
//         require("@/assets/images/weather.png");

//     const day = new Date().toLocaleDateString("en-US", {
//         weekday: "short",
//     });

//     return (
//         <TouchableOpacity
//             onPress={ensurePermissionAndStart}
//             className="flex-row items-center"
//         >
//             <Image
//                 source={iconSource}
//                 style={{ width: iconSize, height: iconSize }}
//                 resizeMode="contain"
//             />

//             <View className="ml-2 mr-4">
//                 <Text className="text-[14px] -mb-[3px]">{day}</Text>

//                 <View className="flex-row items-center">
//                     <Text className="text-[11px] mr-1">{weather}</Text>
//                     {temperature !== null && (
//                         <Text className="text-[13px]">
//                             {temperature}°
//                         </Text>
//                     )}
//                 </View>
//             </View>
//         </TouchableOpacity>
//     );
// };


// import React, { useEffect, useRef, useCallback, useState } from "react";
// import { View, Text, Image, TouchableOpacity } from "react-native";
// import * as Location from "expo-location";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// const log = (...args: any[]) => {
//     console.log("🌦️ WEATHER LOG:", ...args);
// };

// const WEATHER_CACHE_KEY = "weather_cache";

// const weatherIcons: Record<string, any> = {
//     Clear: require("@/assets/weather/sun.png"),
//     Clouds: require("@/assets/weather/cloudy.png"),
//     Rain: require("@/assets/weather/rain.png"),
//     Drizzle: require("@/assets/weather/rain.png"),
//     Thunderstorm: require("@/assets/weather/thunder.png"),
//     Snow: require("@/assets/weather/snow.png"),
//     Mist: require("@/assets/weather/wind.png"),
//     Smoke: require("@/assets/weather/wind.png"),
//     Haze: require("@/assets/weather/wind.png"),
//     Fog: require("@/assets/weather/wind.png"),
// };

// // const weatherIconSizes: Record<string, number> = {
// //     Clouds: 27,
// //     Clear: 27,
// //     Rain: 27,
// //     Thunderstorm: 27,
// //     Snow: 27,
// //     Mist: 27,
// // };

// export const Weather = ({ iconSize = 27 }: any) => {
//     const [weather, setWeather] = useState<string>("—");
//     const [temperature, setTemperature] = useState<number | null>(null);
//     const watcherRef = useRef<Location.LocationSubscription | null>(null);
//     const initializedRef = useRef(false);
//     // const currentSize = weatherIconSizes[weather] || iconSize;

//     const fetchWeather = useCallback(async (lat: number, lon: number) => {
//         try {
//             log("Fetching weather:", lat, lon);

//             const res = await fetch(
//                 `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.EXPO_PUBLIC_WEATHER_API_KEY}`
//             );

//             const raw = await res.text();
//             log("API Response:", raw);

//             if (!res.ok) throw new Error("Weather API failed");

//             const data = JSON.parse(raw);

//             const rawWeather = data.weather?.[0]?.main ?? "—";
//             const normalizedWeather = rawWeather.replace(/\s+/g, "");
//             const newTemp = Math.round(data.main?.temp);

//             setWeather(normalizedWeather);
//             setTemperature(newTemp);

//             await AsyncStorage.setItem(
//                 WEATHER_CACHE_KEY,
//                 JSON.stringify({
//                     weather: normalizedWeather,
//                     temperature: newTemp,
//                 })
//             );
//         } catch (err) {
//             log("Weather fetch error:", err);

//             const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
//             if (cached) {
//                 const parsed = JSON.parse(cached);
//                 setWeather(parsed.weather);
//                 setTemperature(parsed.temperature);
//             }
//         }
//     }, []);

//     const startLocation = useCallback(async () => {
//         try {
//             //          const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
//             // if (cached) {
//             //   const parsed = JSON.parse(cached);
//             //   setWeather(parsed.weather);
//             //   setTemperature(parsed.temperature);
//             //   log("Using cached weather:", parsed);
//             // }
//             const lastKnown = await Location.getLastKnownPositionAsync();
//             if (lastKnown) {
//                 log("Using last known location:", lastKnown.coords);
//                 fetchWeather(
//                     lastKnown.coords.latitude,
//                     lastKnown.coords.longitude
//                 );
//             }

//             const getCurrentPositionWithTimeout = async (
//                 timeoutMs: number = 15000
//             ): Promise<Location.LocationObject> => {
//                 return Promise.race([
//                     Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
//                     new Promise<Location.LocationObject>((_, reject) =>
//                         setTimeout(() => reject(new Error("GPS timeout")), timeoutMs)
//                     ),
//                 ]) as Promise<Location.LocationObject>;
//             };

//             try {
//                 const current = await getCurrentPositionWithTimeout(15000);
//                 log("Using current GPS location:", current.coords);
//                 fetchWeather(current.coords.latitude, current.coords.longitude);
//             }
//             catch (gpsErr) {
//                 log("GPS fix not available yet, will use last known location only");
//             }

//             watcherRef.current?.remove();
//             watcherRef.current = await Location.watchPositionAsync(
//                 {
//                     accuracy: Location.Accuracy.Low,
//                     distanceInterval: 50,
//                     timeInterval: 60000,
//                 },
//                 (loc) => {
//                     fetchWeather(
//                         loc.coords.latitude,
//                         loc.coords.longitude
//                     );
//                 }
//             );
//         } catch (err) {
//             log("Location error:", err);

//             const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
//             if (cached) {
//                 const parsed = JSON.parse(cached);
//                 setWeather(parsed.weather);
//                 setTemperature(parsed.temperature);
//             }
//         }
//     }, [fetchWeather]);

//     useEffect(() => {
//         if (initializedRef.current) return;
//         initializedRef.current = true;

//         log("Weather mounted");

//         Location.getForegroundPermissionsAsync().then((perm) => {
//             log("Permission on mount:", perm.status);
//             if (perm.status === "granted") {
//                 startLocation();
//             }
//         });

//         return () => {
//             watcherRef.current?.remove();
//             watcherRef.current = null;
//         };
//     }, [startLocation]);

//     const handlePress = async () => {
//         log("Weather clicked");

//         const { status } =
//             await Location.requestForegroundPermissionsAsync();

//         log("Permission after click:", status);

//         if (status === "granted") {
//             await startLocation();
//         }
//     };

//     const iconSource =
//         weatherIcons[weather] ||
//         require("@/assets/images/weather.png");

//     const day = new Date().toLocaleDateString("en-US", {
//         weekday: "short",
//     });

//     return (
//         <TouchableOpacity
//             onPress={handlePress}
//             className="flex-row items-center"
//         >
//             <Image
//                 source={iconSource}
//                 style={{ width: iconSize, height: iconSize }}
//                 // style={{ width: currentSize, height: currentSize }}
//                 resizeMode="contain"
//             />

//             <View className="ml-2 mr-4">
//                 <Text className="text-[14px] -mb-[3px]">{day}</Text>

//                 <View className="flex-row items-center">
//                     <Text className="text-[11px] mr-1">{weather}</Text>
//                     {temperature !== null && (
//                         <Text className="text-[13px]">{temperature}°</Text>
//                     )}
//                 </View>
//             </View>
//         </TouchableOpacity>
//     );
// };

import React, { useEffect, useRef, useCallback, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import * as Location from "expo-location";
import AsyncStorage from "@react-native-async-storage/async-storage";

const WEATHER_CACHE_KEY = "weather_cache";

const weatherIcons: Record<string, any> = {
    Clouds: require("@/assets/weather/cloudy.png"),
    Rain: require("@/assets/weather/rain.png"),
    Drizzle: require("@/assets/weather/rain.png"),
    Thunderstorm: require("@/assets/weather/thunder.png"),
    Snow: require("@/assets/weather/snow.png"),
    Mist: require("@/assets/weather/wind.png"),
    Smoke: require("@/assets/weather/wind.png"),
    Haze: require("@/assets/weather/wind.png"),
    Fog: require("@/assets/weather/wind.png"),
};

export const Weather = ({ iconSize = 27 }: any) => {
    const [weather, setWeather] = useState<string>("—");
    const [temperature, setTemperature] = useState<number | null>(null);
    const [iconCode, setIconCode] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState<string | null>(null);

    const watcherRef = useRef<Location.LocationSubscription | null>(null);
    const initializedRef = useRef(false);

    const fetchWeather = useCallback(async (lat: number, lon: number) => {
        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.EXPO_PUBLIC_WEATHER_API_KEY}`
            );

            if (!res.ok) throw new Error("Weather API failed");

            const data = await res.json();

            const rawWeather = data.weather?.[0]?.main ?? "—";
            const normalizedWeather = rawWeather.replace(/\s+/g, "");
            const newTemp = Math.round(data.main?.temp);
            const newIconCode = data.weather?.[0]?.icon;
            const now = new Date().toISOString();

            setWeather(normalizedWeather);
            setTemperature(newTemp);
            setIconCode(newIconCode);
            setLastUpdated(now);

            await AsyncStorage.setItem(
                WEATHER_CACHE_KEY,
                JSON.stringify({
                    weather: normalizedWeather,
                    temperature: newTemp,
                    iconCode: newIconCode,
                    lastUpdated: now,
                })
            );
        } catch (err) {
            const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
            if (cached) {
                const parsed = JSON.parse(cached);
                setWeather(parsed.weather);
                setTemperature(parsed.temperature);
                setIconCode(parsed.iconCode);
                setLastUpdated(parsed.lastUpdated);
            }
        }
    }, []);

    const startLocation = useCallback(async () => {
        try {
            const lastKnown = await Location.getLastKnownPositionAsync();

            if (lastKnown) {
                fetchWeather(
                    lastKnown.coords.latitude,
                    lastKnown.coords.longitude
                );
            }

            const current = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            });

            fetchWeather(
                current.coords.latitude,
                current.coords.longitude
            );

            watcherRef.current?.remove();

            watcherRef.current = await Location.watchPositionAsync(
                {
                    accuracy: Location.Accuracy.Low,
                    distanceInterval: 50,
                    timeInterval: 60000,
                },
                (loc) => {
                    fetchWeather(
                        loc.coords.latitude,
                        loc.coords.longitude
                    );
                }
            );
        } catch (err) {
            const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
            if (cached) {
                const parsed = JSON.parse(cached);
                setWeather(parsed.weather);
                setTemperature(parsed.temperature);
                setIconCode(parsed.iconCode);
                setLastUpdated(parsed.lastUpdated);
            }
        }
    }, [fetchWeather]);

    useEffect(() => {
        if (initializedRef.current) return;
        initializedRef.current = true;

        Location.getForegroundPermissionsAsync().then((perm) => {
            if (perm.status === "granted") {
                startLocation();
            }
        });

        return () => {
            watcherRef.current?.remove();
            watcherRef.current = null;
        };
    }, [startLocation]);

    const handlePress = async () => {
        const { status } =
            await Location.requestForegroundPermissionsAsync();

        if (status === "granted") {
            await startLocation();
        }
    };

    // 🌞🌙 DAY / NIGHT ICON LOGIC
    let iconSource;

    if (weather === "Clear") {
        if (iconCode?.includes("n")) {
            iconSource = require("@/assets/weather/moon.png");
        } else {
            iconSource = require("@/assets/weather/sun.png");
        }
    } else {
        iconSource =
            weatherIcons[weather] ||
            require("@/assets/images/weather.png");
    }

    const day = new Date().toLocaleDateString("en-US", {
        weekday: "short",
    });

    // const formattedTime = lastUpdated
    //     ? new Date(lastUpdated).toLocaleTimeString([], {
    //           hour: "2-digit",
    //           minute: "2-digit",
    //       })
    //     : null;

    return (
        <TouchableOpacity
            onPress={handlePress}
            className="flex-row items-center"
        >
            <Image
                source={iconSource}
                style={{ width: iconSize, height: iconSize }}
                resizeMode="contain"
            />

            <View className="ml-2 mr-4">
                <Text className="text-[14px] -mb-[3px]">{day}</Text>

                <View className="flex-row items-center">
                    <Text className="text-[11px] mr-1">{weather}</Text>
                    {temperature !== null && (
                        <Text className="text-[13px]">{temperature}°</Text>
                    )}
                </View>

                {/* {formattedTime && (
                    <Text className="text-[10px] text-gray-500">
                        Updated {formattedTime}
                    </Text>
                )} */}
            </View>
        </TouchableOpacity>
    );
};