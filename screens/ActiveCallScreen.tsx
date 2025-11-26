import { useState, useEffect } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { Avatar } from "../components/Avatar";
import { ThemedText } from "../components/ThemedText";
import { RootStackParamList } from "../navigation/RootNavigator";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../hooks/useTheme";

type RoutePropType = RouteProp<RootStackParamList, "ActiveCall">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ActiveCall">;

export default function ActiveCallScreen() {
  const route = useRoute<RoutePropType>();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleEndCall = () => {
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.content, { paddingTop: insets.top + Spacing["5xl"] }]}>
        {route.params.isVideo ? (
          <View style={styles.videoContainer}>
            <View style={styles.remoteVideo}>
              <ThemedText style={[styles.videoPlaceholder, { color: theme.gray }]}>
                Remote video
              </ThemedText>
            </View>
            <View style={styles.localVideo}>
              <ThemedText style={[styles.videoPlaceholder, { color: theme.gray }]}>You</ThemedText>
            </View>
          </View>
        ) : (
          <>
            <Avatar name={route.params.contactName} size={120} />
            <ThemedText style={styles.contactName}>{route.params.contactName}</ThemedText>
          </>
        )}
        <ThemedText style={[styles.duration, { color: theme.gray }]}>
          {formatDuration(duration)}
        </ThemedText>
      </View>

      <View style={[styles.controls, { paddingBottom: insets.bottom + Spacing["3xl"] }]}>
        <View style={styles.controlsRow}>
          <Pressable
            onPress={() => setIsMuted(!isMuted)}
            style={({ pressed }) => [
              styles.controlButton,
              { backgroundColor: isMuted ? theme.primary : theme.backgroundSecondary },
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Feather
              name={isMuted ? "mic-off" : "mic"}
              size={24}
              color={isMuted ? "#FFFFFF" : theme.text}
            />
          </Pressable>

          {route.params.isVideo ? (
            <Pressable
              onPress={() => setIsVideoOff(!isVideoOff)}
              style={({ pressed }) => [
                styles.controlButton,
                { backgroundColor: isVideoOff ? theme.primary : theme.backgroundSecondary },
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Feather
                name={isVideoOff ? "video-off" : "video"}
                size={24}
                color={isVideoOff ? "#FFFFFF" : theme.text}
              />
            </Pressable>
          ) : null}

          <Pressable
            onPress={() => setIsSpeaker(!isSpeaker)}
            style={({ pressed }) => [
              styles.controlButton,
              { backgroundColor: isSpeaker ? theme.primary : theme.backgroundSecondary },
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Feather
              name="volume-2"
              size={24}
              color={isSpeaker ? "#FFFFFF" : theme.text}
            />
          </Pressable>
        </View>

        <Pressable
          onPress={handleEndCall}
          style={({ pressed }) => [
            styles.endCallButton,
            { opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Feather name="phone" size={32} color="#FFFFFF" style={{ transform: [{ rotate: "135deg" }] }} />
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
  videoContainer: {
    flex: 1,
    width: "100%",
  },
  remoteVideo: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
  },
  localVideo: {
    position: "absolute",
    top: Spacing["3xl"],
    right: Spacing.lg,
    width: 120,
    height: 160,
    backgroundColor: "#2A2A2A",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  videoPlaceholder: {
    ...Typography.body,
  },
  contactName: {
    ...Typography.title,
    fontSize: 28,
    marginTop: Spacing["3xl"],
  },
  duration: {
    ...Typography.headline,
    marginTop: Spacing.md,
  },
  controls: {
    alignItems: "center",
  },
  controlsRow: {
    flexDirection: "row",
    gap: Spacing.xl,
    marginBottom: Spacing["3xl"],
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  endCallButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#FF3B30",
    justifyContent: "center",
    alignItems: "center",
  },
});
