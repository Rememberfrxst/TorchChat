import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainTabNavigator from "./MainTabNavigator";
import ChatScreen from "@/screens/ChatScreen";
import ContactPickerScreen from "@/screens/ContactPickerScreen";
import IncomingCallScreen from "@/screens/IncomingCallScreen";
import ActiveCallScreen from "@/screens/ActiveCallScreen";

export type RootStackParamList = {
  MainTabs: undefined;
  Chat: { chatId: string; contactName: string; contactAvatar?: string };
  ContactPicker: undefined;
  IncomingCall: { callerId: string; callerName: string; isVideo: boolean };
  ActiveCall: { callId: string; contactName: string; isVideo: boolean };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen 
        name="ContactPicker" 
        component={ContactPickerScreen}
        options={{ presentation: "modal" }}
      />
      <Stack.Screen 
        name="IncomingCall" 
        component={IncomingCallScreen}
        options={{ presentation: "fullScreenModal" }}
      />
      <Stack.Screen 
        name="ActiveCall" 
        component={ActiveCallScreen}
        options={{ presentation: "fullScreenModal" }}
      />
    </Stack.Navigator>
  );
}
