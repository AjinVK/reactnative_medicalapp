import React, { useEffect, useRef, useCallback, useState } from "react";
import { View, Text, Image, TouchableOpacity, Platform, Alert, Linking } from "react-native";
import * as Location from "expo-location";
import AsyncStorage from "@react-native-async-storage/async-storage";

const WEATHER_CACHE_KEY = "weather_cache";

const weatherIcons: Record<string, any> = {
    "01d": require("@/assets/weather/sun.png"),
    "01n": require("@/assets/weather/moons.png"),
    "02d": require("@/assets/weather/few_cloud_sun.png"),
    "02n": require("@/assets/weather/few_cloud_moon.png"),
    "03d": require("@/assets/weather/scattered_clouds_day.png"),
    "03n": require("@/assets/weather/scattered_clouds_night.png"),
    "04d": require("@/assets/weather/cloudy.png"),
    "04n": require("@/assets/weather/cloudy_night.png"),
    "09d": require("@/assets/weather/rainy_day.png"),
    "09n": require("@/assets/weather/rain.png"),
    "10d": require("@/assets/weather/rainy_day.png"),
    "10n": require("@/assets/weather/rain.png"),
    "11d": require("@/assets/weather/thunder.png"),
    "11n": require("@/assets/weather/thunder.png"),
    "13d": require("@/assets/weather/snow.png"),
    "13n": require("@/assets/weather/snow.png"),
    "50d": require("@/assets/weather/wind.png"),
    "50n": require("@/assets/weather/wind.png"),
};

const log = (...args: any[]) => {
    if (__DEV__) {
        // console.log("🌦️ WEATHER:", ...args);
    }
};

export const Weather = ({ iconSize = 27 }: any) => {
    const [weather, setWeather] = useState<string>("—");
    const [temperature, setTemperature] = useState<number | null>(null);
    const [iconCode, setIconCode] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const watcherRef = useRef<Location.LocationSubscription | null>(null);
    const initializedRef = useRef(false);

    const loadCachedWeather = useCallback(async () => {
        try {
            const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
            if (cached) {
                const parsed = JSON.parse(cached);
                setWeather(parsed.weather);
                setTemperature(parsed.temperature);
                setIconCode(parsed.iconCode);
                setLastUpdated(parsed.lastUpdated);
                return true;
            }
        } catch (err) {
            log("Cache load error:", err);
        }
        return false;
    }, []);

    const fetchWeather = useCallback(async (lat: number, lon: number) => {
        const apiKey = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
        if (!apiKey) {
            log("Weather API key missing");
            return;
        }

        try {
            log(`Fetching weather for lat: ${lat}, lon: ${lon}`);
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
            );

            if (!res.ok) {
                const errorText = await res.text();
                log("Weather API failed with status:", res.status, errorText);
                throw new Error("Weather API failed");
            }

            const data = await res.json();
            log("Raw weather API response:", data);

            const rawWeather = data.weather?.[0]?.main ?? "—";
            const normalizedWeather = rawWeather.replace(/\s+/g, "");
            const newTemp = Math.round(data.main?.temp);
            const newIconCode = data.weather?.[0]?.icon;
            const now = new Date().toISOString();
            
            log("Parsed weather:", { normalizedWeather, newTemp, newIconCode });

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
            log("Fetch weather error:", err);
            await loadCachedWeather();
        }
    }, [loadCachedWeather]);

    const startLocation = useCallback(async () => {
        if (isLoading) return;
        setIsLoading(true);

        try {
            // 1. Check if location services are enabled
            const enabled = await Location.hasServicesEnabledAsync();
            if (!enabled) {
                log("Location services disabled");
                await loadCachedWeather();
                setIsLoading(false);
                return;
            }

            // 2. Try last known location first (fast)
            const lastKnown = await Location.getLastKnownPositionAsync();
            if (lastKnown) {
                log("Using last known location");
                fetchWeather(lastKnown.coords.latitude, lastKnown.coords.longitude);
            }

            // 3. Get current position with timeout (reliable on iOS)
            const current = await Promise.race([
                Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced,
                }),
                //  new Promise<null>((_, reject) =>
                //     setTimeout(() => reject(new Error("Timeout")), 10000)
                new Promise<null>((resolve) =>
                    setTimeout(() => resolve(null), 10000)
                ),
                // ]) as Location.LocationObject;
            ]) as Location.LocationObject | null;

            if (current) {
                log("Using fresh GPS location");
                fetchWeather(current.coords.latitude, current.coords.longitude);
            }

            // 4. Start watcher for updates
            watcherRef.current?.remove();
            watcherRef.current = await Location.watchPositionAsync(
                {
                    accuracy: Location.Accuracy.Low,
                    distanceInterval: 1000, // Update every 1km
                    timeInterval: 300000, // Or every 5 minutes
                },
                (loc) => {
                    log("Watcher position update");
                    fetchWeather(loc.coords.latitude, loc.coords.longitude);
                }
            );
        } catch (err) {
            log("Location process error:", err);
            await loadCachedWeather();
        } finally {
            setIsLoading(false);
        }
    }, [fetchWeather, loadCachedWeather, isLoading]);

    useEffect(() => {
        if (initializedRef.current) return;
        initializedRef.current = true;

        // Try to load cache immediately for instant UI
        loadCachedWeather();

        // Check permission and start if granted
        Location.getForegroundPermissionsAsync().then((perm) => {
            if (perm.status === "granted") {
                startLocation();
            }
        });

        return () => {
            watcherRef.current?.remove();
            watcherRef.current = null;
        };
    }, [startLocation, loadCachedWeather]);

    const handlePress = async () => {
        let { status } = await Location.getForegroundPermissionsAsync();
        
        if (status !== "granted") {
            const { status: newStatus } = await Location.requestForegroundPermissionsAsync();
            status = newStatus;
        }

        if (status === "granted") {
            const enabled = await Location.hasServicesEnabledAsync();
            if (!enabled) {
                if (Platform.OS === "android") {
                    try {
                        await Location.enableNetworkProviderAsync();
                        await startLocation();
                    } catch (e) {
                        log("Could not enable network provider", e);
                        Alert.alert(
                            "Location Services Disabled",
                            "Please enable your device's location services to get the weather."
                        );
                    }
                } else {
                    Alert.alert(
                        "Location Services Disabled",
                        "Please enable location services in your device settings to get the weather."
                    );
                }
                return;
            }
            await startLocation();
        } else {
            log("Permission denied by user");
            Alert.alert(
                "Permission Denied",
                "Location permission is needed to fetch the weather. Please enable it in your app settings.",
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Open Settings", onPress: () => Linking.openSettings() }
                ]
            );
        }
    };

    // Day / Night and Weather Icon logic based on OpenWeatherMap icon code
    //  let iconSource;
    // if (weather === "Clear") {
    //     iconSource = iconCode?.includes("n") 
    //         ? require("@/assets/weather/moon.png") 
    //         : require("@/assets/weather/sun.png");
    // } else {
    //     iconSource = weatherIcons[weather] || require("@/assets/images/weather.png");
    // }
    const iconSource = iconCode && weatherIcons[iconCode] 
        ? weatherIcons[iconCode] 
        : require("@/assets/images/weather.png");

    const day = new Date().toLocaleDateString("en-US", { weekday: "short" });

    return (
        <TouchableOpacity
            onPress={handlePress}
            disabled={isLoading}
            className="flex-row items-center"
            style={{ opacity: isLoading ? 0.7 : 1 }}
        >
            <Image
                source={iconSource}
                style={{ width: iconSize, height: iconSize }}
                resizeMode="contain"
            />

            <View className="ml-2 mr-4">
                <Text 
                    className="text-[14px] font-medium" 
                    style={{ marginBottom: Platform.OS === 'ios' ? -1 : -3 }}
                >
                    {day}
                </Text>

                <View className="flex-row items-center">
                    <Text className="text-[11px] text-gray-600 mr-1">{weather}</Text>
                    {temperature !== null && (
                        <Text className="text-[13px] font-semibold">{temperature}°</Text>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
};