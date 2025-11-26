import { StyleSheet, View, Pressable } from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { BlurView } from "expo-blur";
import { Feather } from "@expo/vector-icons";
import { Avatar } from "../components/Avatar";
import { ThemedText } from "../components/ThemedText";
import { RootStackParamList } from "../navigation/RootNavigator";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../hooks/useTheme";

type RoutePropType = RouteProp<RootStackParamList, "IncomingCall">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, "IncomingCall">;

export default function IncomingCallScreen() {
  const route = useRoute<RoutePropType>();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();

  const handleAccept = () => {
    navigation.replace("ActiveCall", {
      callId: route.params.callerId,
      contactName: route.params.callerName,
      isVideo: route.params.isVideo,
    });
  };

  const handleDecline = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <BlurView intensity={100} tint={isDark ? "dark" : "light"} style={StyleSheet.absoluteFill} />
      
      <View style={[styles.content, { paddingTop: insets.top + Spacing["5xl"] }]}>
        <Avatar name={route.params.callerName} size={120} />
        <ThemedText style={styles.callerName}>{route.params.callerName}</ThemedText>
        <ThemedText style={[styles.callType, { color: theme.gray }]}>
          {route.params.isVideo ? "Incoming video call..." : "Incoming voice call..."}
        </ThemedText>
      </View>

      <View style={[styles.actions, { paddingBottom: insets.bottom + Spacing["5xl"] }]}>
        <Pressable
          onPress={handleDecline}
          style={({ pressed }) => [
            styles.actionButton,
            styles.declineButton,
            { opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Feather name="phone" size={32} color="#FFFFFF" style={{ transform: [{ rotate: "135deg" }] }} />
        </Pressable>

        <Pressable
          onPress={handleAccept}
          style={({ pressed }) => [
            styles.actionButton,
            styles.acceptButton,
            { opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Feather name="phone" size={32} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: "center",
  },
  callerName: {
    ...Typography.title,
    fontSize: 32,
    marginTop: Spacing["3xl"],
    marginBottom: Spacing.md,
  },
  callType: {
    ...Typography.headline,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: Spacing["5xl"],
  },
  actionButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  acceptButton: {
    backgroundColor: "#25D366",
  },
  declineButton: {
    backgroundColor: "#FF3B30",
  },
});
