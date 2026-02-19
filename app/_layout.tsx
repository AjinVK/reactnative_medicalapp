// import DashBoard from '@/components/dashBoard';
// import MCQPage from '@/components/mcq_screen/MCQDetail';
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import 'react-native-reanimated';
// import "@/global.css";
// import TaskDetails from '@/components/task_screen/taskDetail';

// const Stack = createNativeStackNavigator();

// export default function RootLayout() {

//   return (
//     <>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>        
//         <Stack.Screen name="dashboard" component={DashBoard} />
//         <Stack.Screen name="mcqPage" component={MCQPage} />
//         <Stack.Screen name="taskDetail" component={TaskDetails} />
//       </Stack.Navigator>
//     </>
//   );
// }

import { Stack } from "expo-router";
import "react-native-reanimated";
import "@/global.css";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Toast from "react-native-toast-message";

import { useEffect } from "react";
import { Platform, Alert } from "react-native";
import * as Notifications from "expo-notifications";
import * as Location from "expo-location";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  useEffect(() => {
    const requestPermissions = async () => {
      try {
        const notificationStatus =
          await Notifications.requestPermissionsAsync();

        if (notificationStatus.status !== "granted") {
          Alert.alert(
            "Notification Permission",
            "Notifications are required for reminders."
          );
        }

        if (Platform.OS === "android") {
          await Notifications.setNotificationChannelAsync("default", {
            name: "default",
            importance: Notifications.AndroidImportance.MAX,
            sound: "default",
            vibrationPattern: [0, 250, 250, 250],
          });
        }

        const locationStatus =
          await Location.requestForegroundPermissionsAsync();

        if (locationStatus.status !== "granted") {
          Alert.alert(
            "Location Permission",
            "Location access is required for this feature."
          );
        }

      } catch (error) {
        console.log("Permission error:", error);
      }
    };

    requestPermissions();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
      <Toast />
    </GestureHandlerRootView>
  );
}

