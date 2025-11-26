import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Avatar } from "./Avatar";
import { Typography, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface ContactListItemProps {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  onPress: () => void;
}

export function ContactListItem({ name, phone, avatar, onPress }: ContactListItemProps) {
  const { theme } = useTheme();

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
        <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
          {name}
        </Text>
        <Text style={[styles.phone, { color: theme.gray }]} numberOfLines={1}>
          {phone}
        </Text>
      </View>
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
  phone: {
    ...Typography.subheadline,
  },
});
