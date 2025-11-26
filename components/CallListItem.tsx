import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Avatar } from "./Avatar";
import { Typography, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface CallListItemProps {
  id: string;
  name: string;
  avatar?: string;
  callType: "incoming" | "outgoing" | "missed";
  isVideo: boolean;
  timestamp: string;
  onPress: () => void;
  onInfoPress: () => void;
}

export function CallListItem({
  name,
  avatar,
  callType,
  isVideo,
  timestamp,
  onPress,
  onInfoPress,
}: CallListItemProps) {
  const { theme } = useTheme();

  const getCallIcon = () => {
    const iconName = isVideo ? "video" : "phone";
    const color = callType === "missed" ? theme.red : theme.gray;
    return <Feather name={iconName} size={16} color={color} />;
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: pressed ? theme.backgroundDefault : "transparent" },
      ]}
    >
      <Avatar name={name} avatar={avatar} size={48} />
      <View style={styles.content}>
        <Text
          style={[
            styles.name,
            { color: callType === "missed" ? theme.red : theme.text },
          ]}
          numberOfLines={1}
        >
          {name}
        </Text>
        <View style={styles.callInfo}>
          {getCallIcon()}
          <Text style={[styles.timestamp, { color: theme.gray }]}>{timestamp}</Text>
        </View>
      </View>
      <Pressable onPress={onInfoPress} style={styles.infoButton}>
        <Feather name="info" size={20} color={theme.primary} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: Spacing.md,
    alignItems: "center",
  },
  content: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  name: {
    ...Typography.headline,
    marginBottom: Spacing.xs,
  },
  callInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  timestamp: {
    ...Typography.subheadline,
  },
  infoButton: {
    padding: Spacing.sm,
  },
});
