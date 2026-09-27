import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import Toast from "react-native-toast-message";

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export interface FetchOptions {
    method?: HttpMethod;
    headers?: Record<string, string>;
    body?: any;
    token?: string;
    isMultipart?: boolean;
}

// api.ts
export async function fetchAPI<T>(
    endpoint: string,
    options: FetchOptions = {}
): Promise<T> {
    const { method = 'GET', headers = {}, body, token, isMultipart = false, } = options;

    const fetchHeaders: Record<string, string> = {
        ...headers,
    };

    if (!isMultipart) {
        fetchHeaders["Content-Type"] = "application/json";
    }

    const storedToken = await AsyncStorage.getItem("token");
    if (storedToken || token) {
        fetchHeaders['Authorization'] = `Bearer ${token || storedToken}`;
    }

    const fetchOptions: RequestInit = {
        method,
        headers: fetchHeaders,
        // body: body ? JSON.stringify(body) : undefined,
        body: body
            ? isMultipart
                ? body
                : JSON.stringify(body)
            : undefined,
    };

    const response = await fetch(endpoint, fetchOptions);

    if (!response.ok) {
        // A 401 on an auth route (login/register) just means "wrong credentials",
        // not an expired session. Clearing storage and redirecting there would
        // replace the current screen, so it is skipped.
        const isAuthRoute = /\/auth\/(login|register)/.test(endpoint);

        if (response.status === 401 && !isAuthRoute) {
            // Token expired or invalid
            await AsyncStorage.removeItem("token");
            await AsyncStorage.removeItem("auth_token");
            await AsyncStorage.removeItem("user_id");
            await AsyncStorage.removeItem("userId");
            await AsyncStorage.removeItem("patient_id");
            await AsyncStorage.removeItem("user_role");
            
            Toast.show({
                type: 'error',
                text1: 'Session Expired',
                text2: 'Please log in again.',
                position: 'top',
            });

            router.replace("/(auth)/login");
        }

        const errorText = await response.text();
        throw new Error(
            `HTTP error! Status: ${response.status}, Message: ${errorText}`
        );
    }

    const data = await response.json();
    return data as T;
}
