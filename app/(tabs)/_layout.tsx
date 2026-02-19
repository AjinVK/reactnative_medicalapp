// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { IconSymbol } from '@/components/ui/icon-symbol';
// import ModalScreen from '../modal';

// const Tab = createBottomTabNavigator();
// export default function TabLayout() {

//   return (

//     <Tab.Navigator screenOptions={{ headerShown: false }}>
//       <Tab.Screen name="DashBoard" component={ModalScreen} options={{
//         title: 'Home',
//         tabBarIcon: ({ color }) => <IconSymbol size={24} name="house.fill" color={color} />,
//       }}
//       />
//     </Tab.Navigator>

//   );
// }


import { router, Tabs } from "expo-router";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useEffect, useState } from "react";
import { HapticTab } from "@/components/haptic-tab";

export default function TabLayout() {

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: (props) => <HapticTab {...props} />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={20} name="home.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
